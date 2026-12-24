"""lago.py — geometría del cuadro 1: la ciudad vista desde el lago, al norponiente, a 2 050 m del Templo Mayor.
  python lago.py <obra>       (Python de Blender)      deja <obra>/lago.npz
Lugares y contornos: ../../datos.json. Casas, árboles, tules y canoa: formas supuestas (../plan.md)."""
import sys; from base import *
import templo as T, entorno as E
from entorno import L, D, dentro, lugar
SOL_ = "sol" in sys.argv[2:]                                     # «sol»: encuadre de prueba con el brillo del sol sobre el agua, desde el nororiente
RUMBO, DIST, OJO = (40.0, 1530.0, 2.1) if SOL_ else (304.0, 2050.0, 1.9)     # del templo al ojo: azimut, distancia; ojo sobre el agua
a = np.radians(RUMBO); CAM = L(np.array([np.sin(a), np.cos(a)]) * DIST); ADE = unit(-CAM); DER = np.array([ADE[1], -ADE[0]])
def P(dist, lado, z=0.0): return np.r_[CAM + ADE * dist + DER * lado, ZL + z]
def angulo(p): d = np.asarray(p)[..., :2] - CAM; return np.degrees(np.arctan2(d @ DER, d @ ADE))
def lejos(p): return np.linalg.norm(np.asarray(p)[..., :2] - CAM, axis=-1)
g = np.random.default_rng(1519)

def tules(M, c, rx, ry, n, alto, fuera=0):
    """Mata de tule: cañas redondas sin hojas (Schoenoplectus) y unas pocas espadañas (Typha) con su espiga café."""
    for i in range(n):
        q = np.sqrt(g.random()); t = g.random() * 2 * np.pi; x, y = c[0] + rx * q * np.cos(t), c[1] + ry * q * np.sin(t); orilla = q ** 3; h = alto * g.uniform(.62, 1.05) * (1 - .30 * orilla); s = g.random()
        d = g.normal(0, 1, 2); d = unit(d) * h * (g.uniform(.02, .16) + .20 * orilla * g.random()); d += np.array([.05, .03]) * h; seco = g.random() < .16; k = 6 if fuera < 1 else 4; f = np.linspace(0, 1, k); z = -.45 + (h + .45) * f; b = P(x, y); u = np.c_[b[0] + d[0] * f ** 2.1, b[1] + d[1] * f ** 2.1, ZL + z]
        if g.random() < .09: u[-2:, 2] -= [h * .10, h * .42]; u[-1, :2] += d * .9           # caña doblada
        tubo(M, u, np.linspace(.0085, .0032, k) * g.uniform(.8, 1.35), "tule_seco" if seco else "tule", 3, s, np.clip((z + .45) / (h + .45), 0, 1))
        if g.random() < .34 and not seco:                                                     # inflorescencia: un manojito café casi en la punta
            e = u[-1]; tubo(M, np.array([e + [0, 0, -.03], e + [d[0] * .10 + .01, d[1] * .10, .05], e + [d[0] * .22 + .03, d[1] * .2, .03]]), [.010, .017, .004], "espiga", 3, s)
    for i in range(int(n * .34)):                                                            # espadañas: hoja en cinta, arqueada
        q = np.sqrt(g.random()); t = g.random() * 2 * np.pi; b = P(c[0] + rx * q * np.cos(t), c[1] + ry * q * np.sin(t)); h = alto * g.uniform(.6, 1.0); s = g.random()
        for j in range(3):
            w = g.random() * 2 * np.pi; d = np.array([np.cos(w), np.sin(w)]) * h * g.uniform(.10, .42); f = np.linspace(0, 1, 7); C = np.c_[b[0] + d[0] * f ** 1.7, b[1] + d[1] * f ** 1.7, ZL - .4 + (h + .4) * (f - .16 * f ** 5 * g.uniform(0, 2.2))]; an = np.array([-np.sin(w + .6), np.cos(w + .6), 0]); r = .0095 * np.clip((1 - f ** 3) * 1.1, .08, 1); M.rejilla(np.stack([C - an * r[:, None], C + an * r[:, None]], 1), "tule", um=[-1, 1], vm=f * h, grado=np.repeat(f[:, None], 2, 1), semilla=s)
        if g.random() < .17:
            H = h * 1.04; e = np.array([[b[0], b[1], ZL - .3], [b[0] + .02, b[1], ZL + H * .6], [b[0] + .05, b[1] + .02, ZL + H]]); tubo(M, e, .005, "tule", 3, s); tubo(M, np.array([e[2] + [0, 0, -.02], e[2] + [.002, 0, .01], e[2] + [.008, .003, .13], e[2] + [.009, .003, .16]]), [.004, .010, .010, .003], "espiga", 5, s)

def canoa(M, c, giro, largo=5.2, ancho=.59, alto=.36, cala=.11, fino=True, s=.5, carga=True):
    """Canoa de un tronco ahuecado: 5.20 × 0.59 × 0.36 m, las medidas de la del Museo Nacional de Antropología. Los extremos se levantan un poco (supuesto)."""
    n, m = (34, 9) if fino else (10, 5); t = np.linspace(-1, 1, n); w = ancho / 2 * np.clip(1 - np.abs(t) ** 5.0, 0, 1) ** .55; w = np.maximum(w, .055); piso = .13 * np.abs(t) ** 6 + .05 * np.abs(t) ** 2.5; borda = alto + .10 * np.abs(t) ** 5; q = np.linspace(-1, 1, 2 * m + 1); ex = 2 / 3.4
    sx = np.sign(np.sin(q * np.pi / 2)) * np.abs(np.sin(q * np.pi / 2)) ** ex; sz = 1 - np.abs(np.cos(q * np.pi / 2)) ** ex; X = t * largo / 2; gi = np.radians(giro); R = np.array([[np.cos(gi), -np.sin(gi)], [np.sin(gi), np.cos(gi)]])
    def lleva(Q): o = Q.copy(); o[..., :2] = Q[..., :2] @ R.T + c[:2]; o[..., 2] = Q[..., 2] + c[2] - cala; return o
    onda = .006 * (fbm2(X[:, None] * 3.1, q[None] * 4, 7) - .5); fu = np.stack([np.broadcast_to(X[:, None], (n, len(q))), sx[None] * (w[:, None] + onda), piso[:, None] + sz[None] * (borda - piso)[:, None]], -1); gr = .055
    den = np.stack([np.broadcast_to(X[:, None] * (1 - .055), (n, len(q))), sx[None] * np.maximum(w - gr, .012)[:, None], np.minimum(piso + .075 + .10 * np.abs(t) ** 8, borda - .02)[:, None] + sz[None] * np.maximum(borda - piso - .075 - .10 * np.abs(t) ** 8, .02)[:, None]], -1)
    M.rejilla(lleva(fu), "canoa", um=q * .55, vm=X, grado=np.clip(fu[..., 2] / alto, 0, 1), semilla=s); M.rejilla(lleva(den)[:, ::-1], "canoa", um=q * .5 + 3, vm=X, grado=.35 + .5 * np.clip(den[..., 2] / alto, 0, 1), gasto=.2, semilla=s)
    for i, inv in ((0, False), (-1, True)):                                                  # el canto de la borda
        b = np.stack([lleva(fu)[:, i], lleva(den)[:, i]], 1); M.rejilla(b if not inv else b[:, ::-1], "canoa", um=[0, gr], vm=X, gasto=1, grado=1, semilla=s)
    for i, inv in ((0, True), (-1, False)):                                                  # testas
        b = np.stack([lleva(fu)[i], lleva(den)[i]], 0); M.rejilla(b if inv else b[::-1], "canoa", gasto=1, grado=.8, semilla=s)
    if not (fino and carga): return
    f = lambda x, y, z: lleva(np.array([[x, y, z]], float))[0]
    pe = np.array([[[x, y, .105 + .012 * np.sin(x * 9 + y * 5) + .05 * (abs(y) / .19) ** 4] for y in (-.19, -.1, 0, .1, .19)] for x in np.linspace(-1.3, .1, 9)]); M.rejilla(lleva(pe), "paja", um=np.linspace(-.2, .2, 5), vm=np.linspace(0, 1.4, 9), grado=.9, semilla=.3)          # petate
    for x, y, r, h in ((.55, .02, .20, .44), (1.02, -.03, .18, .38), (-.05, .03, .17, .34)):                        # dos cestos
        b = f(x, y, .09); M.revolucion(b, [(r * .72, 0), (r * .95, h * .5), (r, h * .96), (r * 1.05, h), (r * .92, h), (r * .86, h * .8), (.01, h * .74)], "paja", lados=14, semilla=.7, gasto=np.array([0, 0, .6, 1, 1, 0, 0])[:, None] * np.ones(15))
    e = np.array([f(-1.9, .16, .30), f(-.9, .12, .40), f(.25, -.10, .42), f(1.0, -.20, .40)]); tubo(M, e, [.016, .017, .017, .018], "viga", 6, .4); h0, h1 = f(-1.9, .16, .30), f(-2.55, .20, .27); lat = np.r_[R @ [0, 1], 0]; M.rejilla(np.array([[h0 - lat * .02, h0 + lat * .02], [h0 * .7 + h1 * .3 - lat * .075, h0 * .7 + h1 * .3 + lat * .075], [h1 - lat * .07, h1 + lat * .07]]), "viga", gasto=.6, grado=1, semilla=.4)     # remo

DENSO = 2.0                                                      # hojas por ahuejote, en veces
def ahuejote(M, H, x, y, h, s, hojas, z=E.ZI, forma="columna"):
    """Ahuejote (Salix bonplandiana): tronco corto, ramas casi verticales y copa angosta como columna. Hojas en cuadritos recortados. forma="bola": árbol frutal o mata de huerto."""
    col = forma == "columna"; r = h * ((.095 + .045 * s) if col else (.40 + .12 * s)); t = np.linspace(0, 1, 5); in_ = g.normal(0, .012, 2) * h; tr = np.c_[x + in_[0] * t, y + in_[1] * t, z + h * .62 * t]
    if h > 3: tubo(M, tr, np.linspace(.026, .010, 5) * h, "corteza", 5 if hojas > 60 else 3, s)
    pie = .10 if col else (.18 if h > 3 else 0)
    for _ in range(hojas): g.random(); g.random(); g.uniform(.30, 1); g.uniform(0, 1); g.normal(0, .35, 3); g.normal(0, .18, 3); g.integers(0, 4); g.random()       # gasta el mismo azar de siempre: el follaje puede cambiar sin que se mueva la ciudad
    azar, hojas = np.random.default_rng(int(s * 1e9)), int(hojas * (DENSO if col else 1.25))
    for i in range(hojas):
        f = (i + azar.random()) / hojas; zf = pie + .02 + (.98 - pie) * f ** (.86 if col else .8); an = i * 2.399 + azar.random(); q = (zf - pie) / (1 - pie)
        w = r * (min(q * 6, 1) ** .6) * np.sqrt(np.clip(1 - max((q - .24) / .80, 0) ** 2.4, .02, 1)) * (1 + .22 * np.sin(zf * 19 + s * 40 + an * 1.0)) if col else r * np.sqrt(np.clip(1 - (2 * q - .9) ** 2 / 1.25, .03, 1)) * (1 + .18 * np.sin(an * 3 + s * 20))
        rr = w * np.sqrt(azar.uniform(.30, 1)); c = np.array([x + rr * np.cos(an) + in_[0] * zf, y + rr * np.sin(an) + in_[1] * zf, z + h * zf]); L_ = (h * azar.uniform(.095, .140) * (1.12 - .42 * zf) if col else h * azar.uniform(.26, .36)) * (90 / max(hojas, 30)) ** (.42 if col else 0); W = L_ * (.52 if col else .75)
        n = unit(np.array([np.cos(an), np.sin(an), .35]) + azar.normal(0, .35, 3)); k_ = .30 if col else .9; up = unit(np.array([np.cos(an) * k_, np.sin(an) * k_, 1.0]) + azar.normal(0, .18, 3)); u = unit(np.cross(up, n)); v = np.cross(n, u); q_ = [[c - u * W - v * L_, c + u * W - v * L_], [c - u * W + v * L_, c + u * W + v * L_]]; nn = unit(np.array([np.cos(an), np.sin(an), .25 + (.5 if col else 1.3) * (zf - .4)])); k = azar.integers(0, 4)
        H.rejilla(np.array(q_), "hoja", N=np.tile(nn, (2, 2, 1)), um=[(k % 2) * .5, (k % 2) * .5 + .5], vm=[(k // 2) * .5, (k // 2) * .5 + .5], grado=np.full((2, 2), .25 + .75 * (rr / max(r, .01)) * .8), gasto=zf, semilla=np.clip(s * .5 + azar.random() * .5, 0, 1))

def puerta(M, cara, xc, yc, off, z, w=1.05, h=1.75):
    O, U = (np.array(q, float) for q in T.LADOS[cara]); b = np.array([xc, yc]); e = lambda o, u, zz: np.r_[b + O * o + U * u, zz]; M.rejilla(np.array([[e(off + .02, u, zz) for u in (-w / 2, w / 2)] for zz in (z, z + h)]), "oscuro", grado=[[0, 0], [1, 1]])
    M.caja((*(b + O * (off + .02)), z + h), (.22, w + .5, .17) if cara in "oe" else (w + .5, .22, .17), "viga", semilla=g.random(), caras="onse")
def casa(M, x, y, w, f, h, s, cerca, z=E.ZI, mat="casa_cal"):
    """Cuarto de azotea plana: muros de cal, pretil, puntas de viga, puerta y caño que escurre. Desde el lago solo se ven sus caras poniente y norte."""
    lados = "on" if cerca < 2 else "o" if False else "on"; M.caja((x, y, z), (w, f, h), mat, bisel=.07 if cerca < 1 else 0, semilla=s, caras=lados + ("s" if cerca < 1 else ""), sub=(3, 2) if cerca < 1 else (1, 1), inclina=(.05, .05))
    if cerca > 0: return
    zv = z + h - .62; n = int(f / .62)
    for i in range(n): M.caja((x - w / 2 - .02, y - f / 2 + (i + .5) * f / n, zv), (.22, .12, .12), "viga", semilla=g.random(), caras="ons", techo=True)
    if g.random() < .75: puerta(M, "o", x, y + g.uniform(-.25, .25) * f, w / 2, z)
    if g.random() < .5: puerta(M, "n", x + g.uniform(-.2, .2) * w, y, f / 2, z)
    if g.random() < .45: q = g.uniform(-.38, .38) * f; M.caja((x - w / 2 - .22, y + q, z + h - .46), (.5, .14, .08), "viga", semilla=.3, caras="ons")
def jacal(M, x, y, w, f, h, s, z=E.ZI):
    M.caja((x, y, z), (w, f, h * .72), "casa", semilla=s, caras="on", sub=(2, 1)); a_, b_ = w / 2 + .45, f / 2 + .45; zb = z + h * .66; k = z + h * 1.35; c0, c1 = ([x - w * .2, y, k], [x + w * .2, y, k]) if w > f else ([x, y + f * .2, k], [x, y - f * .2, k])
    A, B, C, De = [x - a_, y + b_, zb], [x - a_, y - b_, zb], [x + a_, y - b_, zb], [x + a_, y + b_, zb]
    caras = [([A, B], [c0, c1 if w <= f else c0]), ([De, A], [c1 if w > f else c0, c0]), ([B, C], [c1 if w <= f else c0, c1])]
    for ab, ar in caras: M.rejilla(np.array([ab, ar], float), "paja", grado=[[0, 0], [1, 1]], semilla=s)
def barda(M, x0, y0, x1, y1, h, s, z=E.ZI): cx, cy = (x0 + x1) / 2, (y0 + y1) / 2; M.caja((cx, cy, z), (max(abs(x1 - x0), .3), max(abs(y1 - y0), .3), h), "casa_cal", semilla=s, caras="ons", sub=(3, 1))

ABRE, HONDO = (25.0, 860) if SOL_ else (9.9, 1130)                # medio ángulo que abarca la ciudad y hasta dónde
def orilla_x(y): return np.interp(y, [19, 757, 917, 1459], [-1062, -983, -777, -255] if SOL_ else [0] * 4) * SOL_ + (not SOL_) * np.interp(y, [378, 878], [-1360, -1283]) + 1.6 * np.sin(y * .11) + 1.1 * np.sin(y * .31 + 1)
def templo_barrio(M, x, y, base, h, s):
    """Templo de barrio: Cortés los menciona «por las colaciones y barrios»; forma y lugar supuestos."""
    E.basamento(M, (x, y), base, base, h, cuerpos=3, esc="o", ancho=base * .34, mete=base * .085, z0=E.ZI, paso=3, s=int(s * 90), per=.42); b = base * .36; casa(M, x + base * .08, y, b, b * .9, 3.6, s, 0, z=E.ZI + h); E.almenas_(M, (x + base * .08, y), b, b * .9, E.ZI + h + 3.6)

def ciudad(C, A, H, J):
    """Barrio de la orilla: patios con cuartos de azotea plana alrededor, algunos de dos pisos, huertos y ahuejotes. La traza (17 m y calle cada cuatro) y cada casa son supuestas."""
    paso, calle = 17.0, 3.2; lotes = []
    for i in range(0, 34):
        for j in range(-18, 66 if SOL_ else 32):
            y = 300 + j * paso + (j // 2) * calle; x = orilla_x(y) + 15.5 + i * paso + (i // 4) * calle; p = np.array([x, y]); an, d = angulo(p), lejos(p)
            if abs(an) < ABRE and d < HONDO and (not SOL_ or i < 9): lotes.append((d, x, y, an, i, j))
    lotes.sort()
    for d, x, y, an, i, j in lotes:
        cerca = 0 if i < 2 else 1 if i < 5 else 2; centro = abs(an) < 2.0; q = g.random()
        if i > 6 and g.random() < .30: continue
        s = g.random(); fr = g.uniform(5.2, 9.4); fo = g.uniform(4.2, 5.8); h = g.uniform(2.6, 3.5) - (.35 if centro and i < 3 else 0)
        if i == 0: x += g.uniform(-2.5, 4)
        alto = g.random() < (.05 if centro else .26 if i < 9 else .12)                      # casa con cuarto alto, retirado (Cortés: casas «altas y bajas»)
        if q < .16 and not centro: jacal(C, x + g.uniform(-2, 2), y + g.uniform(-3, 3), 4.6, 5.6, 3.1, s)
        else:
            xc, yc = x + g.uniform(-2.6, -1), y + g.uniform(-2.4, 2.4); casa(C, xc, yc, fo, fr, h, s, cerca)
            if alto: w2 = fr * g.uniform(.45, .7); casa(C, xc + .5, yc + g.uniform(-.5, .5) * (fr - w2), fo * .72, w2, g.uniform(2.3, 2.8), g.random(), min(cerca, 1) if i else 0, z=E.ZI + h - .12)
        if g.random() < .62: casa(C, x + g.uniform(2.0, 4.4), y + g.uniform(-5.4, 5.4), g.uniform(4, 6.4), g.uniform(3.4, 4.8), h * g.uniform(.82, 1.08), g.random(), cerca)
        if i == 0:
            if g.random() < .30: barda(J, x - 7.6, y - 8, x - 7.6, y + g.uniform(-1, 8), g.uniform(1.1, 1.6), g.random())
            for k in range(g.integers(1, 4)): ahuejote(A, H, x - g.uniform(5.5, 12), y + g.uniform(-8, 8), g.uniform(1.2, 2.2), g.random(), 16, forma="bola")          # huerto a la orilla
        elif i < 3 and g.random() < .4: barda(J, x - 7.6, y - 8, x - 7.6, y + 8, g.uniform(1.3, 1.9), g.random())
        lado = min(1, abs(an) / 5)
        if abs(an) > (1.9 if i > 2 else 2.3) and i < 16 and g.random() < (.62 if i == 0 else .44 if i < 3 else .34 if i < 7 else .24): ahuejote(A, H, x + g.uniform(-9, -6) + (0 if i else -1.5), y + g.uniform(-7.5, 7.5), g.uniform(6, 13) * (.70 + .30 * lado), g.random(), 130 if i < 1 else 90 if i < 4 else 50 if i < 8 else 26)
        if i < 8 and g.random() < .22: ahuejote(A, H, x + g.uniform(-3, 6), y + g.uniform(-7, 7), g.uniform(3.6, 5.4), g.random(), 34 if i < 4 else 18, forma="bola")
    for an, d, b, h in ((-6.3, 742, 21, 6.4), (4.9, 836, 24, 7.6), (-3.4, 980, 26, 8.4)): p = CAM + (ADE * np.cos(np.radians(an)) + DER * np.sin(np.radians(an))) * d; templo_barrio(C, *p, b, h, abs(an) / 10)
def ribera(M, C, A):
    """Orilla: bordo de estacas y lodo, camino, canoas atracadas y embarcaderos con gradas."""
    ys = np.arange(560, 1300, 4.0) if SOL_ else np.arange(420, 960, 4.0); x = orilla_x(ys); n = len(ys); f = lambda dx, z: np.stack([x + dx, ys, np.full(n, z)], -1)[::-1]
    M.rejilla(np.stack([f(-1.6, ZL - .5), f(-.5, ZL + .05), f(-.35, ZL + .12)]), "lodo", grado=[[0], [.5], [.8]] * np.ones(n)); M.rejilla(np.stack([f(-.35, ZL - .2), f(-.22, E.ZI - .08)]), "estacada", um=-ys[::-1], vm=[0, 1.1], grado=[[0], [1]] * np.ones(n)); M.rejilla(np.stack([f(-.22, E.ZI - .08), f(.3, E.ZI), f(8, E.ZI)]), "tierra", grado=.8, gasto=[[1], [.3], [0]] * np.ones(n))
    for y in np.arange(620, 1240, 1.6) if SOL_ else np.arange(432, 940, 1.15): tubo(M, np.array([[orilla_x(y) - .42 + g.normal(0, .03), y + g.normal(0, .1), ZL - .4], [orilla_x(y) - .40, y, E.ZI + g.uniform(-.05, .28)]]), g.uniform(.045, .075), "viga", 4, g.random())
    for y in (720, 800, 861, 930, 988, 1040, 1100) if SOL_ else (520, 566, 611, 640, 668, 702, 731, 764, 812): canoa(C, np.array([orilla_x(y) - g.uniform(2.2, 4.2), y + g.uniform(-4, 4), ZL]), 90 + g.uniform(-24, 24), fino=False, s=g.random())
    for y in (880, 1010) if SOL_ else (590, 690, 752):                                                                # embarcadero de gradas (INAH 170: 4 escalones)
        for k in range(4): M.caja((orilla_x(y) - .5 - k * .42, y, ZL - .3), (.5, 3.1, 1.25 - k * .26), "estuco", semilla=.4, caras="ons", gasto=1) if False else M.caja((orilla_x(y) - .5 - k * .42, y, ZL - .3), (.46, 3.1, 1.25 - k * .26), "estuco", semilla=.4, caras="ons")

def frente_lejos(M):
    """Escalinatas y alfardas de la fachada poniente."""
    n = 12; xs = np.linspace(T.XF, T.XT, n); zs = np.linspace(T.ZP, T.ZC, n)
    for y0, y1 in ((T.YI + T.AL, T.YE - T.AL), (-T.YE + T.AL, -T.YI - T.AL)): M.rejilla(np.stack([np.stack([xs, np.full(n, y1), zs], -1), np.stack([xs, np.full(n, y0), zs], -1)], 1), "escalon", um=[-y1, -y0], vm=np.linspace(0, 108 * .557, n), grado=.6, gasto=0, semilla=.5)
    x1 = T.XF + (T.ZD - T.HD - T.ZP - T.PERALTE - T.OFF) / T.PEND; lin = np.array([[T.XF - .42, T.ZP], [T.XF - .42, T.z_alf(T.XF - .42)], [x1, T.ZD - T.HD], [x1 + .34, T.ZD], [T.XT + .5, T.ZD], [T.XT + .5, T.ZC]])
    for y0, y1 in ((T.YI, T.YI + T.AL), (T.YE - T.AL, T.YE), (-T.YI - T.AL, -T.YI), (-T.YE, -T.YE + T.AL)):
        for i in range(5): p, q = lin[i], lin[i + 1]; m = 5 if i == 1 else 2; X = np.linspace(p, q, m); M.rejilla(np.stack([np.stack([X[:, 0], np.full(m, y1), X[:, 1]], -1), np.stack([X[:, 0], np.full(m, y0), X[:, 1]], -1)], 1), "estuco", um=[-y1, -y0], grado=.7, gasto=.4, semilla=.3)
        X = np.linspace(T.XF - .42, T.XT + .5, 14); top = np.where(X <= x1, T.z_alf(X), T.ZD); bot = np.minimum(np.minimum(T.z_cuerpo_oeste(X), T.ZC) if y1 in (T.YE,) else np.maximum(T.ZP, T.z_alf(X) - T.OFF - .6), top - .05); M.rejilla(np.stack([np.stack([X, np.full(14, y1), bot], -1), np.stack([X, np.full(14, y1), top], -1)])[:, ::-1], "estuco", um=-X[::-1], grado=[[.2], [1]] * np.ones(14), semilla=.3)
def templo_lejos(M, atras=False):
    """Templo Mayor con las medidas de estilos-3d/fuentes/templo.py y menos caras: a 2 km cada peldaño es un píxel."""
    for k in range(T.CUERPOS):
        a0, b0, z = T.BX * (1 - T.R * k), T.BY * (1 - T.R * k), T.ZP + k * T.HB; hs = T.HB - T.REM; ds = T.CORRE * hs / T.HB; dr = ds - T.SAL
        for c in "on":
            a_, b_ = (a0, b0) if c == "o" else (b0, a0); ra, rb = (T.BX * T.R, T.BY * T.R) if c == "o" else (T.BY * T.R, T.BX * T.R)
            T.lado(M, c, a_, b_, [(0, 0, 0), (ds, ds, hs - .55)], z, "estuco", None, 6, semilla=(k + .5) / 4); T.lado(M, c, a_, b_, [(ds - .02, ds - .02, hs - .55), (dr - .04, dr - .04, hs - .5), (dr - .04, dr - .04, T.HB - .05), (dr + .06, dr + .06, T.HB)], z, "franja", None, 6, semilla=(k + .5) / 4); T.lado(M, c, a_, b_, [(dr + .06, dr + .06, T.HB), (ra if k < 3 else dr + 2, rb if k < 3 else dr + 2, T.HB)], z, "estuco", None, 8, semilla=.5)
    x = np.linspace(-T.CX, T.CX, 5); y = np.linspace(-T.CY, T.CY, 5); X, Y = np.meshgrid(x, y); M.rejilla(np.stack([X, Y, np.full(X.shape, T.ZC)], -1), "estuco", grado=1)
    for _ in () if atras else (0,): frente_lejos(M)
    x0 = -(T.XT + T.FC + T.WC) if atras else T.XT + T.FC; h = T.WC / 2
    for sy, mat in ((-1, "rojo"), (1, "franjas")):
        c = (x0 + h, sy * (T.YI + T.YE) / 2); zt = T.MURO + T.CORN; bat = .16; t1 = 1.05
        for q in "on":
            T.lado(M, q, h, h, [(0, 0, 0), (bat, bat, T.MURO)], T.ZC, mat, None, 3, centro=c, semilla=.5); T.lado(M, q, h, h, [(bat - .3, bat - .3, T.MURO), (bat - .34, bat - .34, zt), (.5, .5, zt)], T.ZC, "estuco", None, 5, centro=c, semilla=.5); T.lado(M, q, h, h, [(.45, .45, zt), (.45 + t1, .45 + t1, zt + T.TECHO)], T.ZC, mat, None, 3, centro=c, semilla=.5, vm0=6); T.lado(M, q, h, h, [(.3 + t1, .3 + t1, zt + T.TECHO), (.33 + t1, .33 + t1, zt + T.TECHO + .23), (3 + t1, 3 + t1, zt + T.TECHO + .23)], T.ZC, "estuco", None, 5, centro=c, semilla=.5)
        if not atras: M.rejilla(np.array([[[x0 - .05, c[1] + 2, T.ZC], [x0 - .05, c[1] - 2, T.ZC]], [[x0 + .1, c[1] + 2, T.ZC + 4], [x0 + .1, c[1] - 2, T.ZC + 4]]]), "oscuro")
        za = T.ZC + zt + T.TECHO + .22; r = h - (.33 + t1) - .3; ha = T.ALTO - za
        for i, q in enumerate(np.linspace(-r, r, 7)):
            for dx, dy, gi in ((-r, q, 0), (r, q, 0), (q, r, 90), (q, -r, 90)): M.caja((c[0] + dx, c[1] + dy, za), (.46, 1.05, ha * .56), "estuco", giro=gi); M.caja((c[0] + dx, c[1] + dy, za + ha * .56), (.4, .56, ha * .44), "estuco", giro=gi)
    for x, y, z, mono, esc in [] if atras else T.lista_braseros()[:4]: M.revolucion((x, y, z), [(.5 * esc, 0), (.28 * esc, .6), (.55 * esc, 1.15), (.5 * esc, 1.35), (.01, 1.3)], "brasero", lados=8)
def recinto(M):
    c = lugar("templo_ehecatl"); E.basamento(M, (c[0] + 1, c[1]), 20, 34, 6, cuerpos=2, ancho=14, mete=1.1, s=11, paso=6); M.revolucion((c[0] - 9, c[1], 0), [(10.2, 0), (9.6, 3), (8.9, 3), (8.4, 6), (6, 6)], "estuco", lados=20); t = (c[0] - 6, c[1])
    M.revolucion((*t, 6), [(6.3, 0), (6.05, .55), (5.95, 5.4), (6.3, 6), (5.8, 6)], "estuco", lados=22); M.revolucion((*t, 6), [(6.95, 5.35), (6.9, 5.75), (4.7, 8.2), (2.4, 10.9), (.5, 13.45), (.02, 13.6)], "paja", lados=22, grado=None) if False else M.revolucion((*t, 6), [(6.95, 5.35), (6.9, 5.75), (4.7, 8.2), (2.4, 10.9), (.5, 13.45), (.02, 13.6)], "paja", lados=22)
    c = lugar("calmecac"); m = D["calmecac"]["medidas"]; E.basamento(M, c, m["largo_ex"], m["ancho_ny"], m["alto"], s=41, tal=.08, paso=8)
    for sg in (-1, 1): E.cuarto(M, (c[0], c[1] + sg * 5.2 + .4), 27, 3.4, 3, m["alto"], s=.35, puerta="n")
    for q in np.linspace(-1, 1, 11): E.almena(M, (c[0] + q * (m["largo_ex"] / 2 - 1.2), c[1] + m["ancho_ny"] / 2 - .9), m["alto"], m["almenas"]["alto"], 90)
def sierra(M, na=200, nr=58, an=None, s=None):
    """Relieve real (relieve.json: INEGI y SRTM, 250 m) con la curvatura de la Tierra; rejilla en abanico desde el ojo, más tupida donde están los volcanes."""
    r = json.loads((HIST / "relieve/relieve.json").read_text("utf8")); Z = E.lee_png16(HIST / "relieve/relieve.png")[..., 0].astype(float) - r["nivel_lago_msnm"]
    an = np.radians(np.linspace(-29, 29, na) if SOL_ else np.linspace(-10.5, 10.5, na) if an is None else an); na = len(an); s = s if s is not None else np.linspace(6000, 46000, nr) if SOL_ else np.r_[np.linspace(9000, 36000, 8), np.linspace(39000, 52000, 11), np.linspace(52700, 62000, 15), np.linspace(62800, 72500, 13)]; nr = len(s); d = ADE[None] * np.cos(an)[:, None] + DER[None] * np.sin(an)[:, None]; XY = CAM + d[None] * s[:, None, None]; gi = np.radians(-5.6); w = np.stack([XY[..., 0] * np.cos(gi) - XY[..., 1] * np.sin(gi), XY[..., 0] * np.sin(gi) + XY[..., 1] * np.cos(gi)], -1)
    u, v = (w[..., 0] - r["x0"]) / r["paso_m"], (r["y1"] - w[..., 1]) / r["paso_m"]
    def cub(t): return np.stack([-.5 * t + t ** 2 - .5 * t ** 3, 1 - 2.5 * t ** 2 + 1.5 * t ** 3, .5 * t + 2 * t ** 2 - 1.5 * t ** 3, -.5 * t ** 2 + .5 * t ** 3], -1)
    def alto(u, v): i, j = np.floor(u).astype(int), np.floor(v).astype(int); a_, b_ = cub(u - i), cub(v - j); return sum(b_[..., m] * a_[..., n] * Z[np.clip(j + m - 1, 0, 380), np.clip(i + n - 1, 0, 460)] for m in range(4) for n in range(4))
    h = alto(u, v); e = .5; nx, ny = -(alto(u + e, v) - alto(u - e, v)) / (2 * e * 250), (alto(u, v + e) - alto(u, v - e)) / (2 * e * 250); N = np.stack([nx * np.cos(-gi) - ny * np.sin(-gi), nx * np.sin(-gi) + ny * np.cos(-gi), np.ones_like(nx)], -1); dist = s[:, None]; z = np.maximum(h, 0) - dist ** 2 / (2 * 6371000) * .87 + ZL
    M.rejilla(np.concatenate([XY, z[..., None]], -1), "sierra", N=N, um=np.arange(na), vm=np.arange(nr), grado=np.clip(h / 3400, 0, 1), semilla=.5); print("cumbre", h.max())

def arma_sol():
    """La ciudad vista por su orilla nororiente. Se arma volteada (x → −x) con las mismas piezas de la orilla poniente y al final se vuelve a voltear; el templo se ve por atrás, sin escalinata."""
    global CAM, ADE, DER, templo_barrio; m = {k: Malla(k) for k in ("tules", "canoa", "casas", "bardas", "arboles", "hojas", "ribera", "canoas-lejos", "templo", "sierra", "fondo")}; real = CAM.copy(), ADE.copy(), DER.copy()
    tules(m["tules"], (10.5, -3.3), 1.5, .8, 210, 2.0); tules(m["tules"], (13.5, -5.6), 1.6, .9, 150, 2.0); tules(m["tules"], (21, 8.8), 2.2, 1.2, 150, 2.0, 1); tules(m["tules"], (44, -15), 5, 2.0, 120, 2.1, 1); tules(m["tules"], (80, 24), 9, 3, 120, 2.1, 1)
    c = P(15.5, 1.2); gi = np.degrees(np.arctan2(ADE[1], ADE[0])) + 62; canoa(m["canoa"], c, gi, s=.42); s = np.array([2, 4, 7, 11, 16, 24, 40, 70, 130, 240, 420.0]); w = np.linspace(-32, 32, 33); prof = np.interp(s, [8, 45, 100, 180], [.55, .70, 1.3, 2.0]); X = np.stack([np.stack([P(q * np.cos(np.radians(k)), q * np.sin(np.radians(k)), -h_) for k in w]) for q, h_ in zip(s, prof)]); m["fondo"].rejilla(X[:, ::-1], "lodo", um=X[0, ::-1, 0], vm=s, grado=0); sierra(m["sierra"])
    CAM, ADE, DER = CAM * [-1, 1], ADE * [-1, 1], -DER * [-1, 1]; templo_barrio = lambda *a: None; ciudad(m["casas"], m["arboles"], m["hojas"], m["bardas"]); ribera(m["ribera"], m["canoas-lejos"], m["arboles"])
    templo_lejos(m["templo"], True); CAM, ADE, DER = real
    for k in ("casas", "bardas", "arboles", "hojas", "ribera", "canoas-lejos", "templo"):
        q = m[k].cerrar(); V, N, F = q["V"].copy(), q["N"].copy(), q["F"][:, ::-1]
        V[:, 0] *= -1; N[:, 0] *= -1; m[k] = dict(q, V=V, N=N, F=F)
    return m
def amarra(M):
    """La canoa del primer cuadro, atada a su estaca."""
    c = P(38.5, 2.1); gi = np.degrees(np.arctan2(ADE[1], ADE[0])) + 180 - 58; canoa(M, c, gi, s=.42); q = np.radians(gi); proa = c + np.r_[np.cos(q), np.sin(q), 0] * 2.55 + [0, 0, .30]; est = proa + np.r_[np.cos(q + .5), np.sin(q + .5), 0] * .95; est[2] = ZL
    tubo(M, np.array([est + [0, 0, -.9], est + [.01, .02, .4], est + [.03, .05, 1.02]]), [.045, .043, .038], "viga", 7, .8); t = np.linspace(0, 1, 9)[:, None]; cu = (est + [.02, .03, .62]) * (1 - t) + proa * t; cu[:, 2] -= (.26 * 4 * t * (1 - t))[:, 0]; tubo(M, cu, .012, "cuerda", 4, .5)
    for k in range(3): a_ = np.linspace(0, 2 * np.pi, 9); tubo(M, np.c_[est[0] + .02 + .052 * np.cos(a_), est[1] + .03 + .052 * np.sin(a_), np.full(9, ZL + .60 + k * .024)], .012, "cuerda", 4, .5)
def arma():
    if SOL_: return arma_sol()
    m = {k: Malla(k) for k in ("tules", "canoa", "casas", "bardas", "arboles", "hojas", "ribera", "canoas-lejos", "templo", "recinto", "suelo", "sierra", "fondo")}
    tules(m["tules"], (31, -3.75), 2.6, 1.15, 330, 2.25); tules(m["tules"], (36.5, -1.95), 1.5, .55, 90, 1.75); tules(m["tules"], (47, 6.7), 2.2, .9, 140, 2.0, 1); tules(m["tules"], (58, -7.6), 3.0, 1.4, 90, 2.1, 1); tules(m["tules"], (84, 11.2), 5, 1.8, 110, 2.1, 1)
    amarra(m["canoa"])
    ciudad(m["casas"], m["arboles"], m["hojas"], m["bardas"]); ribera(m["ribera"], m["canoas-lejos"], m["arboles"])
    for i in range(14): y = g.uniform(560, 800); d = orilla_x(y); q = np.array([d - g.uniform(2, 14), y]); v = q - CAM; tules(m["tules"], (v @ ADE, v @ DER), g.uniform(1.5, 3.5), g.uniform(3, 9), 34, 1.9, 2)
    templo_lejos(m["templo"]); recinto(m["recinto"]); sierra(m["sierra"])
    u = np.array([[-1366, 300], [-1277, 960], [300, 960], [300, 300]]); m["suelo"].suelta(np.c_[u, np.full(4, E.ZI)], [[0, 2, 1], [0, 3, 2]], "tierra", N=np.tile([0, 0, 1.0], (4, 1)), uvm=u); rec = L(D["recinto_sagrado"]["medidas"]["poligono"]); m["suelo"].suelta(np.c_[rec, np.zeros(4)], [[0, 1, 2], [0, 2, 3]], "laja", N=np.tile([0, 0, 1.0], (4, 1)), uvm=rec)
    s = np.array([8, 14, 22, 32, 45, 65, 100, 180, 320, 700.0]); w = np.linspace(-14, 14, 25); prof = np.interp(s, [8, 45, 100, 180], [.55, .70, 1.3, 2.0]); X = np.stack([np.stack([P(q * np.cos(np.radians(k)), q * np.sin(np.radians(k)), -h_ + .10 * (ruido2(q * .6, k * 3.0 * q / 30, 3) - .5)) for k in w]) for q, h_ in zip(s, prof)]); m["fondo"].rejilla(X[:, ::-1], "lodo", um=X[0, ::-1, 0], vm=s, grado=0)
    return m
if __name__ == "__main__":
    M = arma(); guarda(f"{sys.argv[1]}/{'lago-sol' if SOL_ else 'lago'}.npz", M); print("cámara", np.r_[CAM, ZL + OJO].round(2).tolist(), "mira", np.r_[ADE, 0].round(5).tolist())
