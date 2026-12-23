"""templo.py — el Templo Mayor, etapa VII: medidas y piezas. Los supuestos están en ../plan.md."""
import numpy as np
from malla import Malla, ruido1, ruido2, fbm2, unit, MAT

# ---------- medidas (datos.json y plan.md) ----------
BX, BY = 83.6 / 2, 78 / 2            # medias bases: oriente-poniente y norte-sur
R = 0.07 * 2                          # retroceso por cuerpo, sobre la media base
CUERPOS, ALTO = 4, 45.0
ZP = 1.1                              # plataforma
CAPILLA = 10.7                        # capilla con techo y almenas
HP = ALTO - ZP - CAPILLA; HB = HP / CUERPOS; ZC = ZP + HP   # pirámide, cuerpo, cima
TALUD = np.radians(76); CORRE = HB / np.tan(TALUD)
REM, SAL = .18, .09                   # remate: alto y cuánto sale
NP_, HUELLA = 108, .25; PERALTE = HP / NP_
CX = BX * (1 - R * (CUERPOS - 1)) - CORRE; CY = BY * (1 - R * (CUERPOS - 1)) - CORRE   # media cima
XT = -CX; XF = XT - NP_ * HUELLA      # escalinata: borde de arriba y primer peralte
YI, YE, AL = 1.0, 17.0, 2.0           # cada tramo va de y=1 a y=17, con alfardas de 2 m
OFF = .55                             # la alfarda sobre la línea de los cantos
ZD, HD = ZC + .75, 4.2                # dado: hasta dónde sube y su alto
XPL = -BX - 16.0; PAS = 2.4; GRADAS, GHU, GLARGO = 4, .35, 44.0    # plataforma
FC, WC = 6.0, 14.0                    # capillas: del borde a la fachada; planta de 14 × 14
MURO, CORN, TECHO, ALM = 4.75, .5, 4.35, 1.1
PEND = PERALTE / HUELLA
def z_alf(x): return ZP + PERALTE + (x - XF) * PEND + OFF         # cara de arriba de la alfarda

LADOS = {"o": ((-1, 0), (0, -1)), "n": ((0, 1), (-1, 0)), "s": ((0, -1), (1, 0)), "e": ((1, 0), (0, 1))}

def lado(M, cara, a, b, perfil, z0, mat, dens, paso=1.6, corte=None, radio=.09, centro=(0, 0), s=0, onda=0.0, filas_gasto=(), semilla=.5, vm0=0.0, pica=.05):
    """Una cara de un cuerpo rectangular. perfil: [(mete_a, mete_b, z)] de abajo a arriba; a, b: medias medidas hacia afuera y a lo largo.
    corte=(u0, u1): solo ese tramo (metros a lo largo); None en un extremo = llega a la esquina, con canto redondeado y gastado."""
    O, U = (np.array(q, float) for q in LADOS[cara]); u0, u1 = corte or (None, None); pf = np.array(perfil, float)
    seg = np.diff(pf, axis=0); nseg = np.stack([seg[:, 2], seg[:, 0]], -1); ln = np.linalg.norm(nseg, axis=1, keepdims=True); nseg = nseg / np.maximum(ln, 1e-9)
    nr = np.zeros((len(pf), 2)); nr[:-1] += nseg * ln; nr[1:] += nseg * ln; nr = unit(nr)              # normal de cada fila, pesada por largo
    ini, fin = -b if u0 is None else u0, b if u1 is None else u1
    t = np.linspace(0, 1, max(2, int(round((fin - ini) / paso)) + 1)); esq0, esq1 = u0 is None, u1 is None
    V, NN, UU = [], [], []
    for i, (da, db, z) in enumerate(pf):
        A, B = a - da, b - db; r = radio * (1 + 1.6 * max(0, ruido1(z * 1.7 + 9, s + 3) - .45)) if esq0 or esq1 else 0
        lo, hi = (-(B - r) if esq0 else u0), ((B - r) if esq1 else u1)
        u = lo + (hi - lo) * t; o = np.full_like(u, A); ang = np.zeros_like(u)
        for esq, sg in ((esq0, -1), (esq1, 1)):
            if not esq: continue
            an = np.array([np.pi / 4, np.pi / 8]) if sg < 0 else np.array([np.pi / 8, np.pi / 4])
            uu, oo, aa = sg * (B - r + r * np.sin(an)), A - r + r * np.cos(an), sg * an
            if sg < 0: u, o, ang = np.r_[uu, u], np.r_[oo, o], np.r_[aa, ang]
            else: u, o, ang = np.r_[u, uu], np.r_[o, oo], np.r_[ang, aa]
        dz = np.zeros_like(u)
        if onda: o = o + onda * (fbm2(u * .23, np.full_like(u, z * .31), s + 5) - .5) * 2 * (0 < i < len(pf) - 1)
        if i in filas_gasto:                                      # canto mordido
            c = np.maximum(0, ruido1(u * .9, s + 31) - .55) * 1.3 * pica + np.maximum(0, ruido1(u * 2.7, s + 32) - .7) * pica; o -= c; dz = -c * .7
        h = O[None] * np.cos(ang)[:, None] + U[None] * np.sin(ang)[:, None]
        xy = np.array(centro) + O * o[:, None] + U * u[:, None]
        V.append(np.c_[xy, z0 + z + dz]); NN.append(np.c_[h * nr[i, 0], np.full(len(u), nr[i, 1])]); UU.append(u)
    vm = vm0 + np.r_[0, np.cumsum(np.linalg.norm(seg, axis=1))]
    H = pf[:, 2]; g = (H - H.min()) / max(np.ptp(H), 1e-6); n = len(UU[0])
    ga = np.zeros((len(pf), n)); ga[list(filas_gasto)] = 1
    if esq0: ga[:, :2] = np.maximum(ga[:, :2], .8)
    if esq1: ga[:, -2:] = np.maximum(ga[:, -2:], .8)
    M.rejilla(np.stack(V), mat, N=np.stack(NN), um=np.stack(UU), vm=vm, dens=dens, gasto=ga, grado=np.repeat(g[:, None], n, 1), semilla=semilla)

def x_cuerpo_oeste(z):
    """x de la cara poniente de la pirámide a la altura z (para no dibujar lo que queda dentro)."""
    k = np.clip(np.floor((z - ZP) / HB), 0, CUERPOS - 1); return -(BX * (1 - R * k) - np.clip((z - ZP) - k * HB, 0, HB) / HB * CORRE)
def z_cuerpo_oeste(x):
    z = np.full(np.shape(x), ZP, float)
    for k in range(CUERPOS):
        b0 = -BX * (1 - R * k); z = np.where(x >= b0, np.maximum(z, ZP + k * HB + np.clip((x - b0) / CORRE, 0, 1) * HB), z)
    return z

def cuerpos(M):
    for k in range(CUERPOS):
        a0, b0, z = BX * (1 - R * k), BY * (1 - R * k), ZP + k * HB; hs = HB - REM; ds = CORRE * hs / HB
        tal = [(ds * q, ds * q, hs * q) for q in (0, .03, .33, .66, 1)]
        dr = ds - SAL
        for c, dens, paso in (("o", 16, 1.3), ("n", 11, 1.9), ("s", 7, 2.6)):
            a, b = (a0, b0) if c in "oe" else (b0, a0); ra, rb = (BX * R, BY * R) if c in "oe" else (BY * R, BX * R)
            rem = [(ds, ds, hs), (dr, dr, hs), (dr, dr, HB - .05), (dr + .02, dr + .02, HB - .015), (dr + .06, dr + .06, HB)] + ([(ra, rb, HB)] if k < 3 else [(dr + 1.0, dr + 1.0, HB)])
            tramos = [(None, -YE + .02), (YE - .02, None), (-YI - .02, YI + .02)] if c == "o" else [None]
            for j, tr in enumerate(tramos):
                sm = 40 * k + 7 * j + ord(c)
                lado(M, c, a, b, tal, z, "estuco", dens, paso, tr, s=sm, onda=.035, semilla=(k + .5) / 4, pica=.05)
                lado(M, c, a, b, rem, z, "estuco", dens, paso * .7 if c == "o" else paso, tr, s=sm + 3, filas_gasto=(2, 3, 4), semilla=(k + .5) / 4, vm0=HB / np.sin(TALUD), pica=.07)
    # piso de la cima
    d = 1.0 - SAL; x = np.linspace(-CX + d, CX - d, 12); y = np.linspace(-CY + d, CY - d, 12); X, Y = np.meshgrid(x, y)
    M.rejilla(np.stack([X, Y, np.full(X.shape, ZC)], -1), "estuco", um=x, vm=y, dens=8, grado=1, semilla=.9)

def piedras(M):
    """Piedras saledizas en los taludes: hileras alternadas, cada una distinta."""
    g = np.random.default_rng(1487); n = 0
    for k in range(CUERPOS):
        a0, b0, z0 = BX * (1 - R * k), BY * (1 - R * k), ZP + k * HB
        for c in "ons":
            a, b = (a0, b0) if c in "oe" else (b0, a0); O, U = (np.array(q, float) for q in LADOS[c])
            for f, zf in enumerate(np.arange(1.35, HB - .8, 1.62)):
                d = CORRE * zf / HB; L = b - d - 1.1
                for u in np.arange(-L + (f % 2) * 1.15, L, 2.3):
                    u += g.uniform(-.12, .12)
                    if c == "o" and abs(u) < YE + .5: continue
                    if g.random() < .05: continue
                    w, h, s = g.uniform(.24, .34), g.uniform(.2, .28), g.uniform(.2, .3); zz = z0 + zf + g.uniform(-.06, .06); q = g.uniform(.72, .88)
                    ctr = np.r_[O * (a - d) + U * u, zz]; Un, On, Z = np.r_[U, 0], np.r_[O, 0], np.array([0, 0, 1.0]); tl = On * -(CORRE / HB) + Z
                    e = lambda x, y, t: ctr + Un * x * w / 2 + tl * y * h / 2 + On * t
                    B = [e(-1, -1, -.05), e(1, -1, -.05), e(1, 1, -.05), e(-1, 1, -.05)]; T = [e(-q, -q, s), e(q, -q, s * .97), e(q, q, s * .9), e(-q, q, s * .92)]
                    sm = g.random()
                    M.rejilla(np.array([[T[0], T[1]], [T[3], T[2]]]), "piedra", um=[u - w / 2, u + w / 2], vm=[zz, zz + h], gasto=.6, grado=.8, semilla=sm)
                    for i in range(4): M.rejilla(np.array([[B[i], B[(i + 1) % 4]], [T[i], T[(i + 1) % 4]]]), "piedra", um=[u, u + w], vm=[zz, zz + s], grado=[[0, 0], [1, 1]], semilla=sm)
                    n += 1
    return n

def escalinata(M, cerca=26):
    """Los dos tramos. Cada peldaño: peralte, canto redondeado y gastado al centro, huella."""
    for sy in (-1, 1):
        y0, y1 = (YI + AL, YE - AL) if sy > 0 else (-YE + AL, -YI - AL)
        for (i0, i1, cols, det) in ((0, cerca, 35, True), (cerca, NP_, 9, False)):
            u = np.linspace(-y1, -y0, cols); filas, vm, gra, gas, sem, uu = [], [], [], [], [], []
            for i in range(i0, i1):
                x, z = XF + i * HUELLA, ZP + i * PERALTE
                centro = np.exp(-(((u + (y0 + y1) / 2) / 3.6) ** 2))                                   # por donde más se sube
                blq = np.floor((u + 50 + (i % 2) * .35 + ruido1(i * 1.3, 5) * .3) / .70)               # sillares de unos 70 cm
                jd = (ruido1(blq * 3.1 + i * 7.7, 8) - .5) * (.012 if det else .006)
                b = .028 + .030 * centro * ruido1(u * .8 + i * 3.3, 11) + .03 * np.maximum(0, ruido1(u * 2.1 + i * 9.1, 12) - .72)
                hun = .010 * centro
                v0 = i * (HUELLA + PERALTE)
                pf = [(0, 0, 0, 0), (0, PERALTE - 1, 1, .75), (.3, PERALTE - .3, 1, 1), (1, PERALTE, 1, 1), (None, PERALTE, 0, .05)]
                for q, (dx, dz, ga, gr) in enumerate(pf):
                    if q == 0: X, Z = x + jd, np.full_like(u, z)
                    elif q == 1: X, Z = x + jd, z + PERALTE - b
                    elif q == 2: X, Z = x + jd + b * .3, z + PERALTE - b * .3 - hun * .6
                    elif q == 3: X, Z = x + jd + b, np.full_like(u, z + PERALTE) - hun
                    else: X, Z = np.full_like(u, x + HUELLA + .012), np.full_like(u, z + PERALTE)
                    filas.append(np.stack([np.broadcast_to(X, u.shape), -u, Z], -1)); vm.append(v0 + [0, PERALTE - .04, PERALTE - .015, PERALTE + .02, PERALTE + HUELLA - 1e-3][q])
                    gas.append(np.full_like(u, ga)); gra.append(np.full_like(u, gr)); sem.append(np.full_like(u, (i + .5) / 128))
            P = np.stack(filas); m = len(P)
            # normales por tramo: peralte plano, canto suave, huella plana
            N = np.zeros_like(P); N[0::5] = (-1, 0, 0); N[1::5] = (-.98, 0, .18); N[2::5] = (-.72, 0, .69); N[3::5] = (-.16, 0, .98); N[4::5] = (0, 0, 1)
            # la huella termina donde empieza el peralte siguiente: se separa en trozos para que el rincón quede duro
            for i in range(i1 - i0):
                r = slice(i * 5, i * 5 + 5); M.rejilla(P[r], "escalon", N=N[r], um=u, vm=np.array(vm[r]), dens=(9, 18), gasto=np.stack(gas[r]), grado=np.stack(gra[r]), semilla=np.stack(sem[r]))

def _tira(M, linea, y0, y1, s, mat, dens, vm0=0, bis=.045, paso=1.5, normal=None):
    """Cara de arriba de la alfarda siguiendo una línea (x, z), con los dos cantos gastados."""
    L = np.array(linea, float); lar = np.r_[0, np.cumsum(np.linalg.norm(np.diff(L, axis=0), axis=1))]; n = max(2, int(lar[-1] / paso) + 1)
    q = np.linspace(0, lar[-1], n); X, Z = np.interp(q, lar, L[:, 0]), np.interp(q, lar, L[:, 1]); T = unit(np.stack([np.gradient(X), np.gradient(Z)], -1)); nx, nz = -T[:, 1], T[:, 0]
    filas, NN = [], []; ys = -np.array([y1, y1 - .01, y1 - bis, (y0 + y1) / 2 + .5, (y0 + y1) / 2 - .5, y0 + bis, y0 + .01, y0]); hun = np.array([.30, bis * .8, 0, 0, 0, 0, bis * .8, .30])
    ny = np.array([1, .8, .12, 0, 0, -.12, -.8, -1.0]); nn = np.sqrt(1 - ny ** 2)
    for i in range(n):
        c = np.maximum(0, ruido1(q[i] * .8 + np.array([0, 0, 0, 40, 40, 80, 80, 80]), s) - .6) * .10 * np.array([0, 1, 1, 0, 0, 1, 1, 0]); e = hun + c
        filas.append(np.stack([X[i] - nx[i] * e, -ys, Z[i] - nz[i] * e], -1)); NN.append(np.stack([nx[i] * nn, ny, nz[i] * nn], -1))
    g = np.broadcast_to(np.array([.6, 1, .9, 0, 0, .9, 1, .6]), (n, 8))
    M.rejilla(np.stack(filas), mat, N=np.stack(NN), um=np.array([-y1 - .3, -y1 - .02, -y1 + .03, *ys[3:5], -y0 - .03, -y0 + .02, -y0 + .3]), vm=vm0 + q, dens=dens, gasto=g, grado=np.repeat((q / max(lar[-1], 1e-6))[:, None], 8, 1), semilla=.3)

def alfardas(M, P):
    x1 = XF + (ZD - HD - ZP - PERALTE - OFF) / PEND; xf = XF - .42; zf = z_alf(xf)            # x1: pie del dado
    for y0, y1 in ((YI, YI + AL), (YE - AL, YE), (-YI - AL, -YI), (-YE, -YE + AL)):
        s = int(y0 * 3 + 200)
        _tira(M, [(xf, ZP - .02), (xf, zf)], y0, y1, s, "estuco", 18)
        _tira(M, [(xf, zf), (x1, ZD - HD)], y0, y1, s + 1, "estuco", 16, vm0=2)
        _tira(M, [(x1, ZD - HD), (x1 + .34, ZD)], y0, y1, s + 2, "estuco", 18, vm0=50)
        _tira(M, [(x1 + .34, ZD), (XT + .5, ZD)], y0, y1, s + 3, "estuco", 14, vm0=56, paso=.9)
        # costados: del canto de arriba a lo que haya abajo (peldaños por dentro, cuerpos por fuera)
        for yy, sg in ((y0, -1), (y1, 1)):
            dentro = abs(yy) in (YI + AL, YE - AL)
            xs = np.unique(np.r_[np.linspace(xf, x1, 26), np.linspace(x1, x1 + .34, 3), np.linspace(x1 + .34, XT + .5, 6), [-BX * (1 - R * k) for k in range(4)], [-BX * (1 - R * k) + CORRE for k in range(4)]]); xs = xs[(xs >= xf) & (xs <= XT + .5)]
            top = np.where(xs <= x1, z_alf(xs), np.minimum(ZD, ZD - HD + (xs - x1) / .34 * HD)) - .28 * np.where(xs > x1 + .3, 1, .8)
            base = np.maximum(ZP, z_alf(xs) - OFF - .55) if dentro else z_cuerpo_oeste(xs); base = np.minimum(np.where(xs > XT, ZC, base), top - .01)
            f = np.linspace(0, 1, 3 if dentro else 5)[:, None]; Z = base[None] * (1 - f) + top[None] * f; X = np.broadcast_to(xs, Z.shape); Y = np.full(Z.shape, yy)
            # visto desde afuera: hacia el norte (sg=1) la derecha es −x
            um = xs if sg < 0 else -xs
            M.rejilla(np.stack([X, Y, Z], -1), "estuco", um=um, vm=Z, dens=8 if not dentro else (7, 12), voltear=sg > 0, grado=np.clip((Z - base) / 6, 0, 1), semilla=.3) if sg < 0 else \
                M.rejilla(np.stack([X, Y, Z], -1)[:, ::-1], "estuco", um=-xs[::-1], vm=Z[:, ::-1], dens=8 if not dentro else (7, 12), grado=np.clip((Z - base) / 6, 0, 1)[:, ::-1], semilla=.3)
        # moldura doble del dado (basalto): dos franjas salidas de 15 cm
        ym, w = (y0 + y1) / 2, AL
        for dz in (.12, .46):
            z = ZD - HD + dz; xm = x1 + .34 * dz / HD
            P.caja((xm + .55, ym, z), (1.32, w + .24, .17), "moldura", bisel=.03, caras="ons", semilla=.4)
        P.caja((x1 + .34 + (XT - x1 - .34) / 2 + .1, ym, ZD - .02), (XT - x1 + .1, w + .16, .16), "moldura", bisel=.03, caras="onse", semilla=.6)

def capillas(M, P):
    x0 = XT + FC; cx = x0 + WC / 2; h = WC / 2
    for sy, mat in ((-1, "rojo"), (1, "franjas")):
        c = (cx, sy * (YI + YE) / 2); s = 500 + sy; pa = 2.0; ph = 4.0
        zoc = [(-.16, -.16, 0), (-.16, -.16, .34), (-.13, -.13, .38), (0, 0, .40)]
        bat = .16; mur = [(0, 0, .40), (bat * .5, bat * .5, MURO * .5), (bat, bat, MURO)]
        cor = [(bat, bat, MURO), (bat - .16, bat - .16, MURO), (bat - .16, bat - .16, MURO + .16), (bat - .34, bat - .34, MURO + .2), (bat - .34, bat - .34, MURO + CORN - .04), (bat - .30, bat - .30, MURO + CORN), (.55, .55, MURO + CORN)]
        zt = MURO + CORN; t1 = 1.05
        tec = [(.45, .45, zt), (.45 + t1 * .33, .45 + t1 * .33, zt + TECHO * .33), (.45 + t1 * .66, .45 + t1 * .66, zt + TECHO * .66), (.45 + t1, .45 + t1, zt + TECHO)]
        rem = [(.45 + t1, .45 + t1, zt + TECHO), (.33 + t1, .33 + t1, zt + TECHO), (.33 + t1, .33 + t1, zt + TECHO + .2), (.36 + t1, .36 + t1, zt + TECHO + .23), (2.6 + t1, 2.6 + t1, zt + TECHO + .23)]
        for cara, d in (("o", 20), ("n", 13 if sy > 0 else 9), ("s", 9), ("e", 3)):
            tr = [(None, -pa), (pa, None)] if cara == "o" else [None]
            for q in tr:
                lado(M, cara, h, h, zoc, ZC, "moldura", d, 1.2, q, centro=c, s=s, filas_gasto=(1, 2), radio=.05)
                if cara == "o": lado(M, cara, h, h, [(0, 0, .40), (bat * ph / MURO, bat * ph / MURO, ph)], ZC, mat, d, 1.4, q, centro=c, s=s + 1, radio=.06, onda=.01)
                else: lado(M, cara, h, h, mur, ZC, mat, d, 1.6, q, centro=c, s=s + 1, radio=.06, onda=.015)
            if cara == "o": lado(M, cara, h, h, [(bat * ph / MURO, bat * ph / MURO, ph), (bat, bat, MURO)], ZC, mat, d, 1.4, centro=c, s=s + 1, radio=.06)
            lado(M, cara, h, h, cor, ZC, "estuco", d, 1.0, centro=c, s=s + 2, filas_gasto=(4, 5), radio=.05)
            lado(M, cara, h, h, tec, ZC, mat, d, 1.6, centro=c, s=s + 3, radio=.08, onda=.02, vm0=6)
            lado(M, cara, h, h, rem, ZC, "estuco", d, 1.0, centro=c, s=s + 4, filas_gasto=(2, 3), radio=.05)
        # almenas lisas con un escalón
        za = ZC + zt + TECHO + .22; r = h - (.33 + t1) - .30; ha = ALTO - za
        pos = [(q, 0) for q in np.linspace(-r, r, 7)]
        for i, (q, _) in enumerate(pos):
            for (dx, dy, gi) in ((-r, q, 0), (r, q, 0)) + (((q, -r, 90), (q, r, 90)) if 0 < i < 6 else ()):
                P.caja((c[0] + dx, c[1] + dy, za), (.46, 1.05, ha * .56), "estuco", giro=gi, bisel=.04, semilla=.2 + .1 * i, inclina=(.02, .05))
                P.caja((c[0] + dx, c[1] + dy, za + ha * .56), (.40, .56, ha * .44), "estuco", giro=gi, bisel=.05, semilla=.2 + .1 * i, inclina=(.02, .04))
        # entrada: jambas y dintel de madera, umbral y cuarto oscuro
        for sj in (-1, 1): P.caja((x0 + .30, c[1] + sj * (pa - .30), ZC), (.36, .60, ph - .42), "madera", bisel=.02, sub=(1, 3), semilla=.4 + sj * .1)
        P.caja((x0 + .26, c[1], ZC + ph - .42), (.46, 2 * pa + .5, .42), "madera", bisel=.03, sub=(6, 1), semilla=.7)
        P.caja((x0 - .1, c[1], ZC), (.9, 2 * pa - .3, .16), "moldura", bisel=.03, semilla=.5, sub=(4, 1))
        xi, xe, yi, yd = x0 + .45, x0 + 8, c[1] - pa - 1.5, c[1] + pa + 1.5; g = lambda a, b, m: np.linspace(a, b, m)
        X, Y = np.meshgrid(g(xi, xe, 5), g(yi, yd, 5)); P.rejilla(np.stack([X, Y, np.full(X.shape, ZC + .05)], -1), "oscuro")
        Y, Z = np.meshgrid(g(yd, yi, 6), g(ZC, ZC + MURO, 4)); P.rejilla(np.stack([np.full(Y.shape, xe), Y, Z], -1), "oscuro")
        for yy, inv in ((yi, True), (yd, False)):
            X, Z = np.meshgrid(g(xi, xe, 5), g(ZC, ZC + MURO, 4)); P.rejilla(np.stack([X, np.full(X.shape, yy), Z], -1), "oscuro", voltear=inv)

def plataforma(M):
    """Plataforma de 1.1 m: ancha al poniente, pasillos a los lados y cuatro gradas al frente."""
    a, b = -XPL, BY + PAS; pf = [(0, 0, 0), (.03, .03, ZP - .20)]; rm = [(.03, .03, ZP - .20), (-.05, -.05, ZP - .20), (-.05, -.05, ZP - .04), (-.03, -.03, ZP - .01), (.02, .02, ZP), (.6, .6, ZP)]
    L = GLARGO / 2
    for tr in ((None, -L), (L, None)):
        lado(M, "o", a, b, pf, 0, "estuco", 22, .9, tr, s=700); lado(M, "o", a, b, rm, 0, "calizo", 22, .8, tr, s=701, filas_gasto=(2, 3, 4), vm0=1.1)
    # norte y sur: del poniente hasta pasar el fondo del templo
    for c in "ns":
        O = 1 if c == "n" else -1; xs = np.linspace(XPL, BX + PAS, 60)
        for (y_, z_, mt, v0) in (((b, b - .03), (0, ZP - .2), "estuco", 0), ((b + .05, b + .05, b + .02, b - .6), (ZP - .2, ZP - .03, ZP, ZP), "calizo", 1.1)):
            P = np.stack([np.stack([xs, np.full(60, O * yy), np.full(60, zz)], -1) for yy, zz in zip(y_, z_)]); u = xs if O < 0 else -xs[::-1]
            M.rejilla(P if O < 0 else P[:, ::-1], mt, um=u, vm=v0 + np.r_[0, np.cumsum(np.hypot(np.diff(y_), np.diff(z_)))], dens=9, gasto=.3)
    # cara de arriba: frente (con más detalle junto a la escalinata) y pasillos
    def piso(x0, x1, y0, y1, d, nx, ny):
        x, y = np.linspace(x0, x1, nx), np.linspace(y0, y1, ny); X, Y = np.meshgrid(x, y); Z = ZP + .012 * (fbm2(X * .4, Y * .4, 90) - .5) * ((X > x0) & (X < x1) & (Y > y0) & (Y < y1))
        M.rejilla(np.stack([X, Y, Z], -1), "calizo", um=x, vm=y, dens=d, grado=1, semilla=.5)
    e = .6
    piso(XPL + e, XF, -L, L, 20, 14, 40)
    for s in (-1, 1): piso(XPL + e, -BX, *sorted((s * L, s * (b - e))), 12, 12, 16); piso(XF, -BX, *sorted((s * YE, s * L)), 14, 8, 6); piso(-BX, BX + PAS, *sorted((s * BY, s * (b - e))), 7, 40, 3)
    piso(XF, -BX, -YI, YI, 14, 8, 3)
    # gradas
    u = np.linspace(-L, L, 64); hg = ZP / GRADAS
    for g in range(GRADAS):
        x = XPL - (GRADAS - 1 - g) * GHU; z = g * hg; fin = x + GHU if g < GRADAS - 1 else XPL + e
        b_ = .025 + .02 * ruido1(u * .9 + g * 5, 71)
        P = np.stack([np.stack([np.broadcast_to(X, u.shape), -u, np.broadcast_to(Z, u.shape)], -1) for X, Z in ((x, z), (x, z + hg - b_), (x + b_ * .3, z + hg - b_ * .3), (x + b_, z + hg), (fin, z + hg))])
        N = np.zeros_like(P); N[0] = (-1, 0, 0); N[1] = (-.97, 0, .22); N[2] = (-.7, 0, .7); N[3] = (-.16, 0, .98); N[4] = (0, 0, 1)
        M.rejilla(P, "escalon", N=N, um=u, vm=80 + g * .7 + np.array([0, hg - .035, hg - .012, hg + .02, hg + fin - x]), dens=18, gasto=np.array([0, 1, 1, 1, 0.])[:, None] * np.ones(64), grado=np.array([0, .75, 1, 1, .05])[:, None] * np.ones(64), semilla=.95)
        for s in (-1, 1):   # tapas de los extremos
            if g < GRADAS - 1:
                X, Z = np.meshgrid([x, fin], [0, z + hg]); P = np.stack([X, np.full(X.shape, s * L), Z], -1); M.rejilla(P if s < 0 else P[:, ::-1], "escalon", dens=14, semilla=.95)

def brasero(P, x, y, z, mono, s=.5, esc=1.0):
    """Brasero de mampostería con estuco, de cintura angosta (medida supuesta: 1.35 m). mono: lleva moño rojo (mitad sur)."""
    k = esc; pf = [(.50, 0), (.50, .10), (.46, .13), (.30, .52), (.27, .60), (.30, .68), (.52, 1.05), (.56, 1.12), (.56, 1.28), (.53, 1.33), (.42, 1.33), (.36, 1.18), (0.02, 1.14)]
    P.revolucion((x, y, z), [(r * k, h * k) for r, h in pf], "brasero", lados=18, semilla=s, gasto=np.array([0, .4, .4, 0, 0, 0, 0, .4, 1, 1, 1, .3, 0])[:, None] * np.ones(19))
    P.revolucion((x, y, z), [(r * k, h * k) for r, h in ((.29, .535), (.345, .55), (.345, .655), (.29, .67))], "rojo" if mono else "brasero", lados=14, semilla=s)
    if mono:   # dos lazos y dos caídas, al frente (poniente)
        for sg in (-1, 1):
            P.caja((x - .36 * k, y + sg * .20 * k, z + .49 * k), (.10 * k, .30 * k, .23 * k), "rojo", bisel=.05, semilla=s); P.caja((x - .37 * k, y + sg * .10 * k, z + .20 * k), (.07 * k, .15 * k, .31 * k), "rojo", bisel=.03, semilla=s)
        P.caja((x - .40 * k, y, z + .52 * k), (.12 * k, .14 * k, .17 * k), "rojo", bisel=.04, semilla=s)

def lista_braseros():
    """(x, y, z, moño, escala): sobre los cuatro dados, al pie de la escalinata y a los lados de las cabezas norte y sur."""
    x1 = XF + (ZD - HD - ZP - PERALTE - OFF) / PEND; xd = (x1 + .34 + XT) / 2 - .5
    B = [(xd, s * y, ZD + .14, s < 0, 1.15) for s in (-1, 1) for y in (YI + AL / 2, YE - AL / 2)]
    B += [(XF - 1.0, s * (YE + 1.9), ZP, s < 0, 1.0) for s in (-1, 1)]
    B += [(q, s * (BY + 1.15), ZP, s < 0, .95) for s in (-1, 1) for q in (-2.2, 2.2)]
    return B
