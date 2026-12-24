"""entorno.py — lo que rodea al templo: plaza, edificios cercanos, ciudad simplificada, chinampas, lago, orillas y la sierra.

Las posiciones y medidas salen de ../../datos.json (mundo: x al este, y al norte, plaza en z = 1.3) y se giran 5.6° al marco del templo.
Solo se modela lo que la cámara ve: de la plaza hacia el oriente. Los supuestos están en ../plan.md.
"""
import json, pathlib, struct, zlib, numpy as np
from malla import Malla, ruido1, ruido2, fbm2, unit, MAT
from templo import lado, XPL, BY, PAS, GLARGO, LADOS

AQUI = pathlib.Path(__file__).resolve().parent; D = {e["id"]: e for e in json.loads((AQUI / "../../datos.json").read_text("utf8"))["elementos"]}
G = np.radians(5.6); CG, SG = np.cos(G), np.sin(G)
def L(p): p = np.asarray(p, float); return np.stack([p[..., 0] * CG - p[..., 1] * SG, p[..., 0] * SG + p[..., 1] * CG], -1)
def lugar(i): return L(np.array(D[i]["posicion"][:2]))
ZI, ZL = -.3, -1.3                       # suelo de la isla y agua, desde el piso de la plaza

def basamento(P, c, lx, ly, h, mat="estuco", cuerpos=1, esc=(), ancho=None, tal=.22, mete=.9, z0=0, paso=2.2, s=0, remate="estuco", per=.28):
    """Basamento con talud, remate y escalinatas con alfardas. esc: caras con escalera."""
    hb = h / cuerpos; rem = min(.22, hb * .3)
    for k in range(cuerpos):
        a, b = lx / 2 - k * mete, ly / 2 - k * mete; hs = hb - rem; d = tal * hs
        for q in "onse":
            A, B = (a, b) if q in "oe" else (b, a); z = z0 + k * hb
            lado(P, q, A, B, [(0, 0, 0), (d, d, hs)], z, mat, None, paso, centro=c, s=s + k, radio=.05, vm0=z, semilla=ruido1(s * 3.3, 4))
            lado(P, q, A, B, [(d, d, hs), (d - .08, d - .08, hs), (d - .08, d - .08, hb - .03), (d - .04, d - .04, hb), (mete + d, mete + d, hb)], z, remate, None, paso, centro=c, s=s + k, radio=.04, filas_gasto=(2, 3), vm0=z + hs, semilla=ruido1(s * 3.3, 4))
    a, b = lx / 2 - (cuerpos - 1) * mete - .5, ly / 2 - (cuerpos - 1) * mete - .5; t = np.linspace(-1, 1, 5); X, Y = np.meshgrid(t * a, t * b)
    P.rejilla(np.stack([c[0] + X, c[1] + Y, np.full(X.shape, z0 + h)], -1), "calizo", um=t * a, vm=t * b, grado=1, semilla=.5)
    for q in esc: escalera(P, c, lx if q in "oe" else ly, h, ancho or min(lx, ly) * .45, q, z0, tal, per, per * .96)
def escalera(P, c, prof, h, w, cara, z0=0, tal=.22, per=.28, hue=.27, alf=.8):
    O, U = (np.array(q, float) for q in LADOS[cara]); n = max(2, int(round(h / per))); per = h / n; ini = prof / 2 + n * hue * .55
    pt = lambda o, u, z: np.concatenate([np.array(c) + O * o + U * u, [z]])
    um = np.array([-w / 2, 0, w / 2])
    for i in range(n):
        o0 = ini - i * hue; z = z0 + i * per; f = [[pt(o0, u, zz) for u in um] for zz in (z, z + per)]; P.rejilla(np.array(f), "escalon", um=um, vm=[i * .55, i * .55 + per], grado=[[0] * 3, [1] * 3], gasto=[[0] * 3, [1] * 3], semilla=(i + .5) / n)
        f = [[pt(o, u, z + per) for u in um] for o in (o0, o0 - hue - .01)]; P.rejilla(np.array(f), "escalon", um=um, vm=[i * .55 + per, i * .55 + .55], grado=[[1] * 3, [.05] * 3], gasto=[[1] * 3, [0] * 3], semilla=(i + .5) / n)
    for sg in (-1, 1):
        u0, u1 = sorted((sg * w / 2, sg * (w / 2 + alf))); top = [(ini + .25, z0), (ini + .25, z0 + per + .3), (ini - (n - 1) * hue, z0 + h + .3), (ini - n * hue - .4, z0 + h + .3)]
        P.rejilla(np.array([[pt(o, u, z) for u in (u0, u1)] for o, z in top]), "estuco", gasto=[[.3, .3], [1, 1], [1, 1], [0, 0]], grado=[[0, 0], [.2, .2], [1, 1], [1, 1]], semilla=.3)
        for uu, inv in ((u0, False), (u1, True)):
            Q = np.array([[pt(o, uu, zz) for o in (ini - n * hue - .4, ini - (n - 1) * hue, ini + .25)] for zz in (0, 1)]); Q[0, :, 2] = z0; Q[1, :, 2] = [z0 + h + .3, z0 + h + .3, z0 + per + .3]
            P.rejilla(Q if inv else Q[:, ::-1], "estuco", grado=[[0] * 3, [1] * 3], semilla=.3)
def cuarto(P, c, lx, ly, h, z0, giro=0.0, mat="estuco", puerta="o", s=.5):
    P.caja((c[0], c[1], z0), (lx, ly, h), mat, giro=giro, bisel=.06, semilla=s, sub=(3, 1)); P.caja((c[0], c[1], z0 + h - .02), (lx + .24, ly + .24, .26), "estuco", giro=giro, bisel=.04, semilla=s)
    a = np.radians(giro); O, U = (np.array(q, float) for q in LADOS[puerta]); d = (lx if puerta in "oe" else ly) / 2 + .02; w = 1.1; R = np.array([[np.cos(a), -np.sin(a)], [np.sin(a), np.cos(a)]])
    f = np.array([[np.r_[np.array(c) + R @ (O * d + U * u), z] for u in (-w, w)] for z in (z0, z0 + min(2.3, h * .7))]); P.rejilla(f, "oscuro")

def edificios(P):
    # Ehécatl: rectángulo al oriente, círculo al poniente, templo circular y techo cónico
    c = lugar("templo_ehecatl"); cx, cy = c
    basamento(P, (cx + 1, cy), 20, 34, 6, cuerpos=2, esc="e", ancho=14, mete=1.1, s=11)
    P.revolucion((cx - 9, cy, 0), [(10.2, 0), (9.6, 2.78), (9.75, 2.78), (9.75, 3), (8.9, 3), (8.4, 5.78), (8.55, 5.78), (8.55, 6), (6, 6)], "estuco", lados=28, arco=(np.pi * .45, np.pi * 1.55), semilla=.4, gasto=np.array([0, 0, .5, 1, 0, 0, .5, 1, 0])[:, None] * np.ones(29))
    t = (cx - 6, cy); P.revolucion((*t, 6), [(6.3, 0), (6.3, .5), (6.05, .55), (5.95, 5.4), (6.3, 5.45), (6.3, 6), (5.8, 6)], "estuco", lados=30, semilla=.6, gasto=np.array([0, 1, 0, 0, .4, 1, 0])[:, None] * np.ones(31))
    P.revolucion((*t, 6), [(6.15, 5.6), (6.95, 5.35), (6.9, 5.75), (4.7, 8.2), (2.4, 10.9), (.55, 13.0), (.5, 13.45), (.02, 13.6)], "paja", lados=30, semilla=.5, gasto=np.array([0, 0, 1, .2, .2, .3, 1, 1])[:, None] * np.ones(31))
    f = np.array([[[t[0] + 6.08, t[1] + u, z] for u in (-1.3, 1.3)] for z in (6, 9.4)]); P.rejilla(f, "oscuro")
    # juego de pelota: dos muros largos con banqueta y los cabezales
    c = lugar("juego_pelota"); m = D["juego_pelota"]["medidas"]; lx, ly = m["largo_ex"], m["ancho_ny"]; cal = m["ancho_callejon"]; cab = m["largo_cabezal"]
    for sg in (-1, 1):
        w = (ly - cal) / 2; basamento(P, (c[0], c[1] + sg * (cal / 2 + w / 2)), lx - 2 * cab, w, 3, esc="ns"[sg > 0 and 0 or 1], ancho=8, s=21 + sg); P.caja((c[0], c[1] + sg * (cal / 2 - .9), 0), (lx - 2 * cab, 1.8, .9), "estuco", bisel=.06, sub=(4, 1))
        basamento(P, (c[0] + sg * (lx / 2 + .6), c[1]), 1.6, ly, 2.2, s=25 + sg, tal=.1, mete=.4)
        for q in (-1, 1): basamento(P, (c[0] + sg * (lx / 2 - cab / 2), c[1] + q * (ly / 2 - .8)), cab, 1.6, 2.2, s=28, tal=.1, mete=.4)
    # tzompantli: plataforma y su empalizada de postes, vacía
    c = lugar("tzompantli"); m = D["tzompantli"]["medidas"]; basamento(P, c, m["ancho_ex"], m["largo_ny"], m["alto"], s=31, tal=.05, esc="e", ancho=10, mete=.5); P_ = m["postes"]
    ys = np.arange(-m["largo_ny"] / 2 + 1, m["largo_ny"] / 2 - .9, P_["cada"] * 2)                       # se dibuja uno de cada dos postes
    for y in ys: P.caja((c[0], c[1] + y, m["alto"]), (P_["diametro"], P_["diametro"], P_["alto"]), "madera", semilla=ruido1(y * 7, 3), sub=(1, 2))
    for k in range(P_["varas"]): P.caja((c[0], c[1], m["alto"] + .7 + k * (P_["alto"] - 1) / (P_["varas"] - 1)), (P_["vara_grueso"], ys[-1] - ys[0] + .8, P_["vara_grueso"]), "madera", semilla=.2 + k * .1, caras="ow", techo=False)
    c = lugar("calmecac"); m = D["calmecac"]["medidas"]; lx, ly, h = m["largo_ex"], m["ancho_ny"], m["alto"]; basamento(P, c, lx, ly, h, s=41, esc="s", ancho=12, tal=.08)
    for q in np.linspace(-1, 1, 11): almena(P, (c[0] + q * (lx / 2 - 1.2), c[1] + ly / 2 - .9), h, m["almenas"]["alto"], 90)
    for sg in (-1, 1): cuarto(P, (c[0], c[1] + sg * 5.2 + .4), 27, 3.4, 3, h, s=.35 + sg * .1, puerta="s")
    # Casa de las Águilas: planta en L; los cuartos de encima son un volumen supuesto
    c = lugar("casa_aguilas"); m = D["casa_aguilas"]["medidas"]; lx, ly, ala, h = m["largo_ex"], m.get("ancho_ny", 32), m["ala"], 2.0
    basamento(P, (c[0], c[1] + ly / 2 - ala / 2), lx, ala, h, esc="s", ancho=9, s=51, tal=.10); basamento(P, (c[0] + lx / 2 - ala / 2, c[1] - ala / 2), ala, ly - ala, h, esc="o", ancho=8, s=52, tal=.10)
    cuarto(P, (c[0] - 3, c[1] + ly / 2 - ala / 2 + 1.6), lx - 12, 6.5, 3.4, h, s=.2, puerta="s"); cuarto(P, (c[0] + lx / 2 - ala / 2 + 1.6, c[1] - ala / 2), 6.5, ly - ala - 5, 3.4, h, s=.7)
    for i, k, mt, es, s in (("edificio_a", 1, "estuco", "oe", 61), ("edificio_b", 1, "estuco", "o", 62), ("templo_rojo_norte", 1, "rojo", "e", 63), ("templo_rojo_sur", 1, "rojo", "e", 64)):
        m = D[i]["medidas"]; basamento(P, lugar(i), m["largo_ex"], m["ancho_ny"], m["alto"], mt, k, es, 4.0, s=s, tal=.16, paso=1.6)
    c = lugar("templo_rojo_norte"); almenas_(P, c, 12, 8, 2.5); c = lugar("templo_rojo_sur"); almenas_(P, c, 12, 8, 2.5)
    c = L(D["cuauhxicalco"]["medidas"]["poligono"]).mean(0); r = 8.22; P.revolucion((*c, 0), [(r, 0), (r - .12, 2.12), (r + .02, 2.12), (r + .02, 2.33), (r - .03, 2.37), (.02, 2.37)], "estuco", lados=40, semilla=.5, gasto=np.array([0, 0, .5, 1, 1, 0])[:, None] * np.ones(41))
    escalera(P, c, 2 * r - .5, 2.37, 5, "o")
    for i in range(1, 9): basamento(P, lugar(f"adoratorio_recinto_{i}"), 14, 14, 4, cuerpos=2, esc="o", ancho=5.5, s=70 + i, mete=1.2, paso=5, per=.4)
def almena(P, c, z, h, giro=0): P.caja((c[0], c[1], z), (.45, 1.15, h * .55), "estuco", giro=giro, bisel=.05); P.caja((c[0], c[1], z + h * .55), (.4, .6, h * .45), "estuco", giro=giro, bisel=.05)
def almenas_(P, c, lx, ly, z):
    for q in np.linspace(-1, 1, 5): almena(P, (c[0] - lx / 2 + .9, c[1] + q * (ly / 2 - 1.1)), z, .9)

def limite(P):
    """Plataforma perimetral del recinto: tres gradas de cada lado."""
    m = D["coatepantli"]["medidas"]; lin = m["lineas"]; H, W, hu = m["alto"], m["ancho"], 1.2; n = 3; pf = []
    for k in range(n): pf += [(-W / 2 + k * hu, k * H / n), (-W / 2 + k * hu, (k + 1) * H / n)]
    pf += [(-x, z) for x, z in pf[::-1]]; pf = np.array(pf)
    for i, l in enumerate(lin):
        a, b = L(l[0]), L(l[-1]); e = unit(b - a); nn = np.array([e[1], -e[0]]); s = np.linspace(0, np.linalg.norm(b - a), max(2, int(np.linalg.norm(b - a) / 9)))
        for j in range(len(pf) - 1):       # cada cara aparte, para que la arista quede dura
            Q = np.array([[np.r_[a + e * u + nn * pf[k, 0], pf[k, 1]] for u in s] for k in (j, j + 1)]); vert = pf[j, 0] == pf[j + 1, 0]
            P.rejilla(Q[:, ::-1], "estuco" if vert else "calizo", um=s[::-1] + i * 31, vm=[pf[j].sum(), pf[j].sum() + np.linalg.norm(pf[j + 1] - pf[j])], grado=[[0], [1]] * np.ones(len(s)) if vert else 1, gasto=[[0], [1]] * np.ones(len(s)) if vert else .2, semilla=.5)
        for u, sg in ((s[0], 1), (s[-1], -1)):
            for k in range(n): q = W / 2 - k * hu; Q = np.array([[np.r_[a + e * u + nn * x * sg, z] for x in (-q, q)] for z in (k * H / n, (k + 1) * H / n)]); P.rejilla(Q, "estuco", grado=[[0, 0], [1, 1]])
def plaza(M):
    """Piso de la plaza en tres trozos: junto al templo con mucha luz por metro, alrededor con menos."""
    rec = L(D["recinto_sagrado"]["medidas"]["poligono"]); x0, y0 = rec.min(0) - 6; x1, y1 = rec.max(0) + 6; X = [x0, -104, XPL, 60, x1]; Y = [y0, -62, 74, y1]
    for i in range(4):
        for j in range(3):
            if i == 2 and j == 1: xs = np.linspace(X[i], X[i + 1], 20); zonas = [(-62, -(BY + PAS) + .1), (BY + PAS - .1, 74)]                # lo de abajo del templo no se dibuja
            else: zonas = [(Y[j], Y[j + 1])]
            for a, b in zonas:
                d = 8 if i == 1 and j == 1 else 3.6 if j == 1 or i in (1, 2) else 2; nx, ny = max(2, int((X[i + 1] - X[i]) / 9)), max(2, int((b - a) / 9)); x, y = np.linspace(X[i], X[i + 1], nx), np.linspace(a, b, ny); XX, YY = np.meshgrid(x, y)
                M.rejilla(np.stack([XX, YY, np.zeros(XX.shape)], -1), "laja", um=x, vm=y, dens=min(d, 2000 / max(b - a, X[i + 1] - X[i])), grado=1, semilla=.5)

# ---------- lejos ----------
def dentro(p, pol):
    p, q = np.asarray(p), np.asarray(pol); r = np.zeros(len(p), bool)
    for a, b in zip(q, np.roll(q, -1, 0)): c = (a[1] > p[:, 1]) != (b[1] > p[:, 1]); r ^= c & (p[:, 0] < (b[0] - a[0]) * (p[:, 1] - a[1]) / (b[1] - a[1] + 1e-12) + a[0])
    return r
def suelo(M):
    for i in ("isla_tenochtitlan", "isla_tlatelolco"):
        q = L(D[i]["medidas"]["poligono"]); c = q.mean(0) if "tlat" in i else np.zeros(2)
        if "tlat" not in i: q = np.array([p for p in ([732, -1909] if p[0] > 1200 and p[1] < -1900 else [732, 520] if p[0] > 1200 else [983, 700] if p[0] > 1000 else p for p in q.tolist())])      # la orilla oriente es de chinampas: ahí el suelo firme termina antes y las tiras salen del agua
        n = len(q); V = np.c_[np.r_[[c], q], np.full(n + 1, ZI)]; F = [[0, k + 1, (k + 1) % n + 1] for k in range(n)]; a = V[1:]; b = np.roll(a, -1, 0)
        if np.cross(V[2, :2] - V[1, :2], V[0, :2] - V[1, :2]) < 0: F = [f[::-1] for f in F]
        M.suelta(V, F, "tierra", N=np.tile([0, 0, 1.0], (n + 1, 1)), uvm=V[:, :2])
        for p, s in zip(a, b):             # orilla en declive
            o = unit(np.array([(s - p)[1], -(s - p)[0], 0])); o = o if o[:2] @ (p[:2] - c) > 0 else -o; Q = np.array([[p + o * 5 - [0, 0, 1.2], s + o * 5 - [0, 0, 1.2]], [p, s]]); Q = Q if np.cross(Q[0, 1] - Q[0, 0], Q[1, 0] - Q[0, 0])[2] > 0 else Q[:, ::-1]; M.rejilla(Q, "tierra", grado=0)
def ciudad(M, ojo=(-190, 80, 45)):
    """Solares de 17 × 17 m en manzanas de 4 × 2, con casas de azotea y jacales. Solo la cuña que ve la cámara y las caras que mira."""
    g = np.random.default_rng(1519); isla, tlal, rec = (L(D[i]["medidas"]["poligono"]) for i in ("isla_tenochtitlan", "isla_tlatelolco", "recinto_sagrado")); pal = L(D["palacio_moctezuma"]["medidas"]["poligono"])
    paso, calle = 17.0, 3.0; xs = np.arange(-200, 1420); H, J = [], []
    ix, iy = np.meshgrid(np.arange(-10, 74), np.arange(-60, 62)); cx = ix * paso + (ix // 4) * calle; cy = iy * paso + (iy // 2) * calle; p = np.stack([cx.ravel(), cy.ravel()], -1); ce = rec.mean(0); amp = (rec - ce) * 1.07 + ce
    az = np.degrees(np.arctan2(p[:, 1] - ojo[1], p[:, 0] - ojo[0])); ok = (dentro(p, isla) | dentro(p, tlal)) & ~dentro(p, amp) & ~dentro(p, pal) & (np.abs(az) < 58) & ~((p[:, 0] > 720) & (p[:, 1] < 640) | (p[:, 0] > 900)); p = p[ok]; dist = np.hypot(p[:, 0] - ojo[0], p[:, 1] - ojo[1])
    for (x, y), d in zip(p, dist):
        noble = np.abs(x) < 390 and np.abs(y) < 330; n = 2 if noble or d < 620 else 1
        if d > 900 and g.random() < .30: continue
        for k in range(n):
            q = (k + g.uniform(.1, .3)) / n * 2 * np.pi; r = 5.2; hx, hy = x + r * np.cos(q) * .9, y + r * np.sin(q); w, f = (g.uniform(8, 12), g.uniform(5, 7)) if noble else (g.uniform(4.5, 7.5) * (1 + .5 * (d > 700)), g.uniform(3.6, 5)); w, f = (w, f) if g.random() < .5 else (f, w)
            casa(M, hx, hy, w, f, g.uniform(3.4, 4.6) if noble else g.uniform(2.5, 3.1), g.random(), paja=not noble and g.random() < .34, ojo=ojo)
        if g.random() < (.10 if noble else .17): copa(M, x + g.uniform(-6, 6), y + g.uniform(-6, 6), g.uniform(5, 9), g.random())
    # palacio de Moctezuma: crujías alrededor de patios
    a, b = pal.min(0), pal.max(0)
    for i in range(4):
        for j in range(6):
            c = a + (b - a) * [(i + .5) / 4, (j + .5) / 6]; sx, sy = (b - a) / [4, 6]
            if not dentro([c], pal)[0]: continue
            for dx, dy, w, f in ((0, sy * .34, sx * .9, 8), (0, -sy * .34, sx * .9, 8), (sx * .34, 0, 8, sy * .5), (-sx * .34, 0, 8, sy * .5)): casa(M, c[0] + dx, c[1] + dy, w, f, 5.0 if dy else 4.4, g.random(), ojo=ojo)
def casa(M, x, y, w, f, h, s, paja=False, ojo=(0, 0, 0)):
    """Solo las caras que ve la cámara: la del poniente, la del lado del ojo y el techo."""
    z = ZI; a, b = w / 2, f / 2; o, e, u, n = x - a, x + a, y - b, y + b; norte = y < ojo[1]; hm = h * .8 if paja else h; gr = [[0, 0], [1, 1]]
    M.rejilla([[[o, n, z], [o, u, z]], [[o, n, z + hm], [o, u, z + hm]]], "casa", grado=gr, semilla=s); l = [[e, n], [o, n]] if norte else [[o, u], [e, u]]; M.rejilla([[[*l[0], z], [*l[1], z]], [[*l[0], z + hm], [*l[1], z + hm]]], "casa", grado=gr, semilla=s)
    if not paja: M.rejilla([[[o, u, z + h], [e, u, z + h]], [[o, n, z + h], [e, n, z + h]]], "casa", grado=.9, gasto=1, semilla=s); return
    k = hm + min(a, b) * .9; al = .5; zb = z + hm - .3; c0, c1 = ([o + b * .5, y], [e - b * .5, y]) if w > f else ([x, u + a * .5], [x, n - a * .5]); O, E_, U, N_ = o - al, e + al, u - al, n + al
    if w > f: Q = [[[[O, N_, zb], [O, U, zb]], [[*c0, z + k], [*c0, z + k]]], [[[E_, N_, zb], [O, N_, zb]], [[*c1, z + k], [*c0, z + k]]] if norte else [[[O, U, zb], [E_, U, zb]], [[*c0, z + k], [*c1, z + k]]]]
    else: Q = [[[[O, N_, zb], [O, U, zb]], [[*c1, z + k], [*c0, z + k]]], [[[E_, N_, zb], [O, N_, zb]], [[*c1, z + k], [*c1, z + k]]] if norte else [[[O, U, zb], [E_, U, zb]], [[*c0, z + k], [*c0, z + k]]]]
    for q in Q: M.rejilla(q, "paja", grado=gr, semilla=s)
ARB = Malla("arboles")
def copa(M, x, y, h, s, z=ZI, ancho=.17):
    """Ahuejote lejano: un cuadro que mira a la cámara; el sombreador le recorta la copa."""
    r = h * ancho * (1 + .7 * s) * 1.25; d = unit(np.array([-190 - x, 80 - y])); t = np.array([-d[1], d[0]]); p = np.array([x, y]); f = lambda q, zz: np.r_[p + t * q * r, zz]
    ARB.rejilla([[f(-1, z), f(1, z)], [f(-1, z + h), f(1, z + h)]], "copa", N=np.tile(np.r_[d * .8, .6], (2, 2, 1)), um=[-1, 1], vm=[0, 1], grado=[[0, 0], [1, 1]], semilla=s)
def chinampas(M, ojo=(-190, 80, 45)):
    """Franja de chinampas en la orilla oriente: tiras de 16 × 2.25 m con agua entre ellas y ahuejotes en el borde."""
    g = np.random.default_rng(22); isla = L(D["isla_tenochtitlan"]["medidas"]["poligono"])
    for bx in range(0, 27):
        for by in range(-36, 34):
            x, y = 742 + bx * 19.5, by * 36.0; borde = np.interp(y, [-1300, -600, -100, 640, 1300], [1180, 1230, 1190, 1080, 1000]) + 40 * ruido1(by * .7, 3)
            if x > borde or abs(np.degrees(np.arctan2(y - ojo[1], x - ojo[0]))) > 50 or g.random() < .06: continue
            for k in range(2 if x < 860 else 1):                       # de lejos, cada cuatro tiras son un bloque con sus surcos en el material
                w = 15 if x < 860 else 31; q = g.random(); yy = y + (0 if x >= 860 else (k - .5) * 17); o, e, u, n = x - 8, x + 8, yy - w / 2, yy + w / 2; z = ZL + .55
                M.rejilla([[[o, u, z], [e, u, z]], [[o, n, z], [e, n, z]]], "verde" if q < .72 else "tierra", um=[o, e], vm=[u, n], grado=.5, gasto=1, semilla=q); M.rejilla([[[o, n, ZL - .2], [o, u, ZL - .2]], [[o, n, z], [o, u, z]]], "tierra", grado=0, semilla=q)
            for k in range(2 if g.random() < .35 else 1): copa(M, x + g.uniform(-9, -7), y + g.uniform(-16, 16), g.uniform(7, 11), g.random(), ZL + .3, .13)
def dique(M):
    """Albarradón: una línea baja en el lago, a unos 4 km."""
    a, b = (L(q) for q in D["albarradon_nezahualcoyotl"]["medidas"]["linea"][:2]); t = np.linspace(.28, .78, 14)[:, None]; p = a + (b - a) * t; z = lambda q: np.full(len(t), q)
    M.rejilla(np.stack([np.c_[p - [3.5, 0], z(ZL)], np.c_[p - [2.8, 0], z(ZL + 2)], np.c_[p + [2.8, 0], z(ZL + 2)]]), "tierra", grado=.4)
def agua(M):
    """Lago: una sola lámina en anillos alrededor de la isla (la ciudad estaba rodeada de agua); se funde con el horizonte."""
    r = np.array([330, 500, 760, 1050, 1500, 2300, 3800, 7000, 14000, 30000.0]); n = 38; t = np.radians(np.linspace(-126, 96, n)); P = np.stack([np.stack([-190 + q * np.cos(t), 80 + q * np.sin(t), np.full(len(t), ZL)], -1) for q in r]); M.suelta(P.reshape(-1, 3), np.concatenate([np.array([[i, i + n, i + n + 1], [i, i + n + 1, i + 1]]) + k * n for k in range(len(r) - 1) for i in range(n - 1)]), "agua", N=np.tile([0, 0, 1.0], (P.shape[0] * n, 1)), uvm=P.reshape(-1, 3)[:, :2])

def lee_png16(ruta):
    d = open(ruta, "rb").read(); i = 8; idat = b""
    while i < len(d):
        n, t = struct.unpack(">I4s", d[i:i + 8]); c = d[i + 8:i + 8 + n]; i += 12 + n
        if t == b"IHDR": w, h, bits, tipo = struct.unpack(">IIBB", c[:10])
        elif t == b"IDAT": idat += c
    ch = {0: 1, 2: 3, 4: 2, 6: 4}[tipo]; bp = ch * bits // 8; r = np.frombuffer(zlib.decompress(idat), np.uint8).reshape(h, w * bp + 1); o = np.zeros((h, w * bp), np.uint8); prev = np.zeros(w * bp, int)
    for y in range(h):
        f, l = r[y, 0], r[y, 1:].astype(int)
        if f == 0: q = l
        elif f == 2: q = (l + prev) & 255
        else:
            q = l.copy()
            for x in range(w * bp):
                a = q[x - bp] if x >= bp else 0; b = prev[x]; c = prev[x - bp] if x >= bp else 0; p = a + b - c; pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
                q[x] = (l[x] + (a if f == 1 else (a + b) // 2 if f == 3 else (a if pa <= pb and pa <= pc else b if pb <= pc else c))) & 255
        o[y] = q; prev = q
    return o.reshape(h, w, ch, bits // 8).astype(int) @ (np.array([256, 1]) if bits == 16 else np.array([1]))
