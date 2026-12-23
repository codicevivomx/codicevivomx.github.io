"""esculturas.py — las serpientes, esculpidas por volúmenes (campo de distancia en numpy, malla con OpenVDB).

Referencia de la forma: cabezas mexicas de basalto del Templo Mayor (LLA2011, INAH681): bloque compacto, fauces abiertas con
colmillos curvos, lengua que baja al piso, ojo redondo bajo una ceja gruesa. Mitad norte con anillos; mitad sur con escamas y
plumas (LLGL2014, tabla 6). El reparto de los restos de color es supuesto.
Ejes de la cabeza: f al frente (0 atrás, 1.35 en el hocico), y de lado, z arriba. Metros.
"""
import numpy as np, openvdb as vdb
from malla import MAT, fbm2, unit
MAT.update(p_rojo=18, p_ocre=19, p_azul=20, p_blanco=21, p_negro=22)

def smin(a, b, k): h = np.maximum(k - np.abs(a - b), 0) / k; return np.minimum(a, b) - h * h * k * .25
def smax(a, b, k): return -smin(-a, -b, k)
def segmentos(P, puntos, radios, aplasta=None):
    """Tubo por una línea quebrada, con radio que cambia."""
    d = np.full(P.shape[:-1], 1e3, np.float32); q = np.asarray(puntos, np.float32); r = np.broadcast_to(radios, len(q))
    for a, b, ra, rb in zip(q[:-1], q[1:], r[:-1], r[1:]):
        ab = b - a; t = np.clip(((P - a) @ ab) / max(float(ab @ ab), 1e-9), 0, 1); v = P - a - t[..., None] * ab
        if aplasta is not None: v = v * np.asarray(aplasta, np.float32)
        d = np.minimum(d, np.sqrt((v * v).sum(-1)) - (ra + (rb - ra) * t))
    return d
def poligono(u, v, pts):
    p = np.asarray(pts, np.float32); d = np.full(u.shape, 1e6, np.float32); s = np.ones(u.shape, np.float32)
    for i in range(len(p)):
        a, b = p[i], p[i - 1]; e = b - a; wx, wy = u - a[0], v - a[1]; t = np.clip((wx * e[0] + wy * e[1]) / (e @ e), 0, 1)
        d = np.minimum(d, (wx - e[0] * t) ** 2 + (wy - e[1] * t) ** 2)
        c1, c2, c3 = v >= a[1], v < b[1], e[0] * wy > e[1] * wx; cambia = (c1 & c2 & c3) | (~c1 & ~c2 & ~c3); s = np.where(cambia, -s, s)
    return s * np.sqrt(d)
def extruye(d2, y, hw, r): w = np.abs(y) - hw + r; d = d2 + r; return np.minimum(np.maximum(d, w), 0) + np.hypot(np.maximum(d, 0), np.maximum(w, 0)) - r
def caja(P, c, h, r=0.0): q = np.abs(P - np.asarray(c, np.float32)) - np.asarray(h, np.float32) + r; return np.sqrt((np.maximum(q, 0) ** 2).sum(-1)) + np.minimum(q.max(-1), 0) - r
def elipse(P, c, r): q = (P - np.asarray(c, np.float32)) / np.asarray(r, np.float32); k = np.sqrt((q * q).sum(-1)); return (k - 1) * min(r)

ARRIBA = [(0, .36), (0, .90), (.16, .945), (.40, .955), (.60, .93), (.76, .845), (.90, .795), (1.04, .80), (1.17, .855), (1.27, .905), (1.36, .87), (1.375, .765), (1.335, .655), (1.27, .60), (1.12, .585), (.94, .605), (.76, .585), (.58, .47), (.46, .36)]
ABAJO = [(0, 0), (0, .42), (.46, .38), (.60, .245), (.82, .185), (1.02, .185), (1.15, .235), (1.235, .225), (1.27, .13), (1.22, .03), (1.10, 0)]
def curva(p, n=6):
    """Pasa una línea suave por los puntos (Catmull-Rom)."""
    p = np.asarray(p, float); q = np.r_[p[:1] * 2 - p[1:2], p, p[-1:] * 2 - p[-2:-1]]; t = np.linspace(0, 1, n, endpoint=False)[:, None]; o = []
    for a, b, c, d in zip(q[:-3], q[1:-2], q[2:-1], q[3:]): o.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return np.r_[np.concatenate(o), p[-1:]]
def linea2(u, v, pts, w):
    """Distancia a una línea en el plano, con medio ancho variable."""
    q = np.asarray(pts, np.float32); w = np.interp(np.linspace(0, 1, len(q)), np.linspace(0, 1, len(np.atleast_1d(w))), np.atleast_1d(w)); d = np.full(u.shape, 9.0, np.float32); eje = d.copy()
    for a, b, wa, wb in zip(q[:-1], q[1:], w[:-1], w[1:]):
        e = b - a; t = np.clip(((u - a[0]) * e[0] + (v - a[1]) * e[1]) / max(float(e @ e), 1e-9), 0, 1); k = np.hypot(u - a[0] - t * e[0], v - a[1] - t * e[1]); m = k - (wa + (wb - wa) * t); eje = np.where(m < d, k / (wa + (wb - wa) * t), eje); d = np.minimum(d, m)
    return d, eje
def espiral(c, r0, r1, a0, a1, n=26): a = np.linspace(a0, a1, n); r = np.linspace(r0, r1, n); return np.stack([c[0] + r * np.cos(a), c[1] + r * np.sin(a)], 1)
def cabeza(P, lado="n", centro=False):
    """Devuelve distancia y clase de color por punto (se usa la simetría: |y|). Se talla como la piedra: un bloque y, encima,
    cintas planas de arista viva con su línea incisa."""
    f, y, z = P[..., 0], P[..., 1], P[..., 2]; ay = np.abs(y); f = f + .17 * np.clip(ay / .33, 0, 1.3) ** 2.2 * np.clip((f - .72) / .5, 0, 1) + .05 * np.clip((z - .74) / .2, 0, 1) ** 2 * np.clip((f - 1.1) / .2, 0, 1)   # el hocico se redondea en planta y hacia arriba
    S = np.stack([f, ay, z], -1); T = lambda pts, r, ap=None: segmentos(S, pts, r, ap)
    hw = .425 - .105 * np.clip((f - .50) / .85, 0, 1) ** 1.25 - .085 * np.clip((z - .62) / .38, 0, 1) ** 1.6 - .03 * np.clip((.20 - z) / .20, 0, 1) ** 2
    fuera = ay - hw                                                                                        # qué tanto sale de la cara lateral
    d = smax(poligono(f, z, ARRIBA), fuera, .045); d = np.minimum(d, smax(poligono(f, z, ABAJO), fuera + .01, .045))
    nucleo = smax(poligono(f, z, [(.30, .14), (.30, .62), (1.08, .66), (1.16, .60), (1.10, .42), (1.16, .20), (1.05, .14)]), fuera + .085, .02)
    nucleo = smax(nucleo, -caja(S, (1.16, 0, .41), (.25, .235, .15), .05), .02)
    col = np.zeros(f.shape, np.int8); masas = [("basalto", d, .012)]; pon = lambda nombre, e, k=.007: masas.append((nombre, e, k))
    def cinta(nombre, pts, w, alto, surco=.45, hondo=.10):
        """Cinta en relieve sobre la cara lateral: tapa plana, arista viva y una línea incisa al centro."""
        q, eje = linea2(f, z, pts, w); e = smax(smax(q, fuera - alto, .012), -fuera - hondo, .01)
        if surco: e = smax(e, -np.hypot((eje - surco) * float(np.mean(w)), (fuera - alto)) + .0085, .004)
        pon(nombre, e)
    pon("p_rojo", nucleo)
    # labio de una pieza alrededor de la boca, que remata en voluta detrás de la comisura
    cinta("p_rojo", curva([(1.33, .625), (1.24, .572), (1.12, .557), (.94, .577), (.78, .560), (.64, .475), (.545, .405), (.575, .310), (.68, .238), (.84, .200), (1.02, .200), (1.15, .250), (1.235, .262)]), [.036, .036, .038, .040, .042, .042, .040, .036, .034, .032], .036)
    cinta("p_rojo", np.r_[curva([(.60, .395), (.545, .43), (.50, .47)]), espiral((.445, .40), .078, .018, .9, -4.6)], [.030, .034, .032, .024, .018], .030, 0)
    fr = lambda q0, q1, alto, f0: smax(smax(np.abs(z - (q0 + q1) / 2) - (q1 - q0) / 2, ay - .30, .02), np.abs(f - f0) - alto, .012)
    pon("p_rojo", fr(.600, .668, .05, 1.330)); pon("p_rojo", fr(.205, .262, .05, 1.225))
    # colmillos y dientes
    pon("p_blanco", T(curva([(1.215, .272, .62), (1.275, .285, .52), (1.265, .285, .41), (1.195, .28, .325), (1.09, .275, .305)], 4), [.060, .064, .064, .060, .054, .048, .042, .034, .026, .018, .010, .010, .008, .008, .008, .006, .004]))
    pon("p_blanco", T(curva([(1.01, .325, .60), (1.035, .335, .52), (1.01, .335, .44), (.935, .33, .385)], 4), [.050, .052, .050, .046, .042, .038, .032, .026, .020, .015, .010, .006, .004]))
    pon("p_blanco", T(curva([(1.11, .30, .22), (1.145, .305, .32), (1.105, .30, .405)], 4), [.046, .046, .043, .038, .032, .026, .018, .010, .004]))
    for q, a in ((.895, .50), (.800, .49), (.710, .455)): pon("p_blanco", caja(S, (q, .318, a + .05), (.041, .050, .072), .012))
    for q in (.052, .160): pon("p_blanco", caja(S, (1.285, q, .572), (.040, .048, .060), .012))
    for q in (.76, .865, .970): pon("p_blanco", caja(S, (q, .315, .235), (.044, .050, .052), .012))
    for q in (.055, .165): pon("p_blanco", caja(S, (1.185, q, .275), (.040, .048, .045), .012))
    # lengua ancha y plana que baja al piso y se parte en dos
    le = curva([(.50, .27), (.80, .262), (1.08, .300), (1.265, .295), (1.385, .20), (1.425, .07), (1.43, -.05)]); q, _ = linea2(f, z, le, .030); an_ = np.interp(f, [.5, 1.2, 1.36, 1.46], [.125, .125, .145, .165]); parte = -(ay - np.clip((.15 - z) / .15, 0, 1) * .070)
    lengua = smax(smax(q, ay - an_, .015), np.where(f > 1.3, parte, -1), .012); lengua = smax(lengua, -np.maximum(np.abs(ay - (an_ - .035)) - .006, -(q + .012)), .003); lengua = smax(lengua, -np.maximum(ay - .009, -(q + .016)), .003); pon("p_rojo", lengua)
    for sx in (1,): pon("p_rojo", caja(S, (1.47, .150, .030), (.075, .055, .032), .014))
    # ojo: disco con anillo inciso, párpado en cinta y ceja gruesa que remata en voluta
    ro = np.hypot(f - .715, z - .735); pon("p_blanco", smax(ro - .092, fuera - .030 + ro * ro * 2.6, .010)); pon("p_negro", smax(ro - .042, fuera - .040 + ro * ro * 4, .006))
    pon("p_ocre", smax(smax(np.abs(ro - .112) - .021, fuera - .034, .008), -fuera - .08, .01))
    cinta("p_azul", np.r_[curva([(.415, .705), (.43, .80), (.50, .895), (.62, .945), (.76, .925), (.86, .855)]), espiral((.862, .772), .083, .020, 1.5, -4.4)], [.040, .048, .054, .056, .054, .046, .038, .028, .020], .062, .42, .16)
    # hocico levantado: placa de la nariz con sus orificios en voluta y tres pliegues
    cinta("p_ocre", espiral((1.255, .765), .080, .022, 3.6, -2.6), [.026, .024, .018], .030, 0)
    # nariz: lomo angosto al centro, que baja en punta sobre el labio, y dos orificios de anillo
    pon("basalto", smax(smax(ay - np.interp(z, [.64, .72, .84, .92], [.012, .040, .052, .040]), np.abs(z - .775) - .145, .02), np.abs(f - 1.335) - .070, .016))
    rn = np.hypot(ay - .158, (z - .770) * 1.05); pon("p_ocre", smax(np.abs(rn - .056) - .022, f - 1.400, .012)); hoyo = smax(rn - .036, 1.335 - f, .006)
    pon("basalto", smax(linea2(ay, z, curva([(.085, .895), (.16, .868), (.245, .80), (.262, .715)]), .016)[0], np.abs(f - 1.36) - .036, .010))
    for q0 in (.905, .985, 1.065): cinta("basalto", curva([(q0, .795), (q0 - .02, .74), (q0 - .035, .665)]), .024, .020, 0); pon("basalto", smax(smax(np.abs(f - q0) - .024, poligono(f, z, ARRIBA) - .020, .010), fuera, .02))
    d = masas[0][1].copy(); mejor = d.copy()
    for nombre, e, k in masas[1:]: d = smin(d, e, k); col = np.where(e < mejor + .002, MAT[nombre], col); mejor = np.minimum(mejor, e)
    d = smax(d, -hoyo, .006); col = np.where(col == 0, MAT["basalto"], col)
    # nuca: plumas y escamas (sur), anillos de piedra verde (norte), en relieve, por arriba y por los lados
    arriba = np.interp(f, [0, .16, .40, .60, .76], [.90, .945, .955, .93, .845]); per = np.where(z > arriba - .06 - .1 * ay, .40 - ay, .40 + (arriba - z)); piel = np.abs(d) < .06; libre = col == MAT["basalto"]
    if centro or lado == "s":
        zona = np.clip((.70 - f) / .04, 0, 1) if centro else np.clip((.70 - f) / .04, 0, 1) * np.clip((f - .335) / .02, 0, 1)
        rel = escamas(f / .13, per / .15) * .022 * zona * (z > .10)
        if not centro:
            for i, t in enumerate(np.linspace(-.02, 1.20, 9)):                                           # plumas: hojas largas con su nervio
                u = (per - t) + .06 * (.34 - f) * (t - .5); l = np.clip((f + .02) / .36, 0, 1); an2 = .074 * np.clip(1 - np.maximum(l - .72, 0) ** 2 / .0784, 0, 1) ** .5; m = np.clip((an2 - np.abs(u)) / .010, 0, 1) * (f < .345); rel = np.maximum(rel, m * (.030 - .016 * (np.abs(u) < .009) - .008 * (np.abs(np.mod(l * 7 - np.abs(u) * 26, 1) - .5) < .10) * (np.abs(u) > .012)))
                col = np.where(piel & (m > .4) & libre, MAT["p_azul"] if i % 2 else MAT["p_rojo"], col)
    else:
        rel = escamas(f / .13, per / .15) * .016 * np.clip((.70 - f) / .04, 0, 1) * (z > .10)
        for (cf, ct) in ((.12, .02), (.12, .34), (.12, .66), (.12, .98), (.31, .18), (.31, .82), (.31, 1.10)):
            q = np.hypot(f - cf, per - ct); rel = np.where(q < .100, .034 * np.clip((.094 - q) / .008, 0, 1) - .030 * np.clip((.040 - q) / .008, 0, 1) - .010 * (np.abs(q - .068) < .006), rel)
            col = np.where(piel & (q < .096) & (q > .036) & libre, MAT["p_azul"], col)
    d = d - rel * libre * np.clip((-fuera + .05) / .02, 0, 1)
    d = np.maximum(d, -z)                                                                                  # asienta en el piso
    return d.astype(np.float32), col

def escamas(a, b):
    """Escamas encimadas: cada una es una hoja en U; la de adelante tapa a la de atrás. Devuelve 0 a 1."""
    r = np.zeros_like(a); listo = np.zeros(a.shape, bool)
    for k in (1, 0, -1):
        fila = np.floor(a) + k; off = np.mod(fila, 2) * .5; q = np.hypot(a - fila + .12, (b - off - np.round(b - off)) * 1.62) / .84; dentro = (q < 1) & ~listo & (a >= fila - .12)
        r = np.where(dentro, np.clip((1 - q) / .09, 0, 1) * (.50 + .50 * q) - .22 * (np.abs(b - off - np.round(b - off)) < .05), r); listo |= dentro
    return r
def rejilla(lo, hi, h):
    ax = [np.arange(a, b + h, h, dtype=np.float32) for a, b in zip(lo, hi)]; return np.stack(np.meshgrid(*ax, indexing="ij"), -1), np.asarray(lo, float)
def a_malla(d, col, lo, h, adapt):
    g = vdb.FloatGrid(1.0); g.copyFromArray(np.clip(d / h, -3, 3)); p, t, q = g.convertToPolygons(isovalue=0.0, adaptivity=adapt)
    F = np.concatenate([np.asarray(t, int).reshape(-1, 3), np.asarray(q, int).reshape(-1, 4)[:, [0, 1, 2]], np.asarray(q, int).reshape(-1, 4)[:, [0, 2, 3]]]) if len(q) else np.asarray(t, int)
    p = np.asarray(p, float); V = lo + p * h; G = np.stack(np.gradient(d, h), -1); i = np.clip(p.astype(int), 0, np.array(d.shape) - 2); fr = p - i; N = 0   # normal: gradiente del campo fino
    for a in (0, 1):
        for b in (0, 1):
            for c in (0, 1): N = N + G[i[:, 0] + a, i[:, 1] + b, i[:, 2] + c] * (np.abs(1 - a - fr[:, 0]) * np.abs(1 - b - fr[:, 1]) * np.abs(1 - c - fr[:, 2]))[:, None]
    N = unit(N); fn = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); ar = np.linalg.norm(fn, axis=1) > 1e-10; F, fn = F[ar], fn[ar]
    if (fn * N[F].mean(1)).sum() < 0: F = F[:, ::-1]
    F = F[~(V[F][..., 2] < .004).all(1)]                                                                     # el asiento no se ve
    usa, inv = np.unique(F, return_inverse=True); V, N, p = V[usa], N[usa], p[usa]; F = inv.reshape(-1, 3); r = np.clip(np.round(p).astype(int), 0, np.array(d.shape) - 1)
    return V, N, F, col[r[:, 0], r[:, 1], r[:, 2]]
def talla(lado, h, adapt, centro=False):
    n = int(np.ceil(.48 / h)); P, lo = rejilla((-.03, 0, -.03), (1.56, n * h - h / 2, 1.06), h); d, col = cabeza(P, lado, centro); espejo = lambda q: np.concatenate([q[:, :0:-1], q], 1)
    d, col = espejo(d), espejo(col); lo = lo - [0, (P.shape[1] - 1) * h, 0]                          # se calcula media cabeza; la piedra gastada no es simétrica
    I, J, K = np.meshgrid(*[np.arange(q) * h for q in d.shape], indexing="ij", sparse=True); d = d + ((fbm2(I * 9 + K * 5, J * 9 - K * 7, 3) - .5) * .009 + (fbm2(I * 34 + K * 21, J * 34 + K * 13, 4, 2) - .5) * .003).astype(np.float32)
    return a_malla(d, col, lo, h, adapt)
def ondulante(h=.024, adapt=.25, largo=6.6):
    """Cuerpo que ondea a lo largo de y (0 = cuello, largo = cola con crótalos), de 0.6 × 0.6 m."""
    P, lo = rejilla((-.95, -.35, -.04), (.95, largo + .45, .66), h); x, y, z = P[..., 0], P[..., 1], P[..., 2]
    s = np.linspace(-.3, largo - .55, 70); amp = .46 * np.clip((s + .3) / .9, 0, 1) * np.clip((largo + .4 - s) / 1.6, .35, 1); cx = amp * np.sin((s + .3) * 2 * np.pi / 2.15); r = .30 * np.clip((largo + .5 - s) / 2.2, .55, 1)
    q = np.stack([cx, s, np.full_like(s, .27)], -1).astype(np.float32); d = np.full(x.shape, 9.0, np.float32); arc = np.zeros_like(d); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]; lat = np.zeros_like(d)
    for i in range(len(q) - 1):
        ab = q[i + 1] - q[i]; t = np.clip(((P - q[i]) @ ab) / (ab @ ab), 0, 1); v = P - q[i] - t[..., None] * ab; la = np.abs(v[..., 0] * ab[1] - v[..., 1] * ab[0]) / np.linalg.norm(ab); lo_ = (v[..., 0] * ab[0] + v[..., 1] * ab[1]) / np.linalg.norm(ab); e = (la ** 3 + np.abs(v[..., 2] * 1.06) ** 3 + np.abs(lo_) ** 3) ** (1 / 3) - (r[i] + (r[i + 1] - r[i]) * t); m = e < d
        d = np.where(m, e, d); arc = np.where(m, L[i] + t * (L[i + 1] - L[i]), arc); lat = np.where(m, (v[..., 0] * ab[1] - v[..., 1] * ab[0]) / np.linalg.norm(ab), lat)
    # escamas del lomo y banda del vientre
    ang = np.arctan2(lat, z - .27); rel = .034 * escamas(arc / .27, ang / .56)
    d = d - rel * (np.abs(ang) < 1.75); col = np.where(np.abs(ang) > 1.72, MAT["p_blanco"], 0)
    fin = q[-1]                                                                                              # crótalos
    for i in range(4): d = smin(d, elipse(P, (fin[0], fin[1] + .10 + i * .165, .20), (.20 - .02 * i, .10, .19 - .02 * i)), .02); col = np.where(y > fin[1] + .06, MAT["p_ocre"], col)
    d = np.maximum(d, -z) + (fbm2(x * 5, y * 5 + z * 4, 8) - .5) * .012
    return a_malla(d.astype(np.float32), col, lo, h, adapt)

if __name__ == "__main__":
    import sys, time
    for nom, fn in (("cabeza norte fina", lambda: talla("n", .008, .35)), ("cabeza sur fina", lambda: talla("s", .008, .35)), ("cabeza media", lambda: talla("n", .012, .55)), ("cabeza sencilla", lambda: talla("n", .020, .5)), ("ondulante", ondulante)):
        if len(sys.argv) > 2 and sys.argv[2] not in nom: continue
        t = time.time(); V, N, F, c = fn(); print(nom, len(V), "vértices", len(F), "triángulos", V.min(0).round(2), V.max(0).round(2), f"{time.time() - t:.1f} s")
        if len(sys.argv) > 1: np.savez(f"{sys.argv[1]}/{nom.replace(' ', '-')}.npz", V=V, N=N, F=F, c=c)
