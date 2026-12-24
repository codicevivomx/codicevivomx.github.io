"""ciudad.py — la ciudad por donde pasa el vuelo: orilla con muelles, canales de agua, manzanas de solares con patio, casas de azotea y jacales de zacate, árboles, casas de nobles, palacios y calzadas.
  python ciudad.py <obra> traza0…3|orilla|centro|oriente0…1       (Python de Blender)      deja <obra>/ciudad-<parte>.npz
Con fuente (arquitectura.md §1–§4, §8 y datos.json): solares cercados de 100 a 500 m² con una o varias casas hacia el patio; zacate en las orillas y azoteas hacia el centro; calles mitad tierra y mitad agua; canales de 0.4 a 2.2 m (hasta 8 m en Tlatelolco);
embarcadero de 4.8 × 3.1 m con gradas; casas «altas y bajas». Todo lo demás es supuesto: la traza de 17 m, cada casa, su alto, los árboles, el canal de entrada de 6 m y su puente.
Cada pieza se arma una sola vez, con el detalle que pide el punto más cercano del vuelo (`cerca`, en píxeles por metro)."""
import sys; from base import *
import entorno as E, ruta as R, lago as La
from entorno import L, D, dentro, ZI
from ruta import YC, BOCA, PUENTE, canal_y
g = np.random.default_rng(1521); LOTE, CALLE, CANAL, ANCHO = 17.0, 3.0, 1.6, 6.0       # canal de barrio de 1.6 m (dentro de los 0.4 a 2.2 m de la fuente); el de entrada, de 6 m
T_, V_ = R.ruta(); OJO, MIRA = V_[:, :3], unit(V_[:, 3:6] - V_[:, :3]); PXM = 360 / np.tan(np.radians(V_[:, 6] / 2)); MED = np.degrees(np.arctan(np.tan(np.radians(V_[:, 6] / 2)) * np.hypot(1, 16 / 9)))
def cerca(p, z=2.0):
    """Lo más grande que se ve este punto en todo el vuelo, en píxeles por metro (cuadro de 720). Lo que solo se alcanza a ver volteando la cámara cuenta menos."""
    v = np.array([p[0], p[1], z]) - OJO; d = np.linalg.norm(v, axis=1); an = np.degrees(np.arccos(np.clip((v * MIRA).sum(1) / d, -1, 1))); w = np.where(an < MED + 3, 1.0, np.clip(1 - (an - MED - 3) / 55, 0, 1) * .6); return float((PXM / np.maximum(d, 1) * w).max())
NOB = (-423.0, 346.0, -350.0, 300.0); REC = L(D["recinto_sagrado"]["medidas"]["poligono"]); CR = REC.mean(0); PAL = L(D["palacio_moctezuma"]["medidas"]["poligono"]); AXA = L(D["palacio_axayacatl"]["medidas"]["poligono"]); ISLA = L(D["isla_tenochtitlan"]["medidas"]["poligono"])
CALZ = [(L(D[k]["medidas"]["linea"][:2]), D[k]["medidas"].get("ancho", 11)) for k in ("calzada_tlacopan", "calzada_tepeyac", "calzada_iztapalapa")]
def orilla_x(y): return np.interp(y, [378, 878], [-1360, -1283]) + 1.6 * np.sin(y * .11) + 1.1 * np.sin(y * .31 + 1)
def d_seg(p, s): a, b = s; t = np.clip(((p - a) @ (b - a)) / ((b - a) @ (b - a)), 0, 1); return np.linalg.norm(p - a - (b - a) * t)
def W(x, y):
    """La traza es recta (la del Templo Mayor) y hacia la orilla se tuerce un poco: supuesto."""
    x, y = np.asarray(x, float), np.asarray(y, float); f = np.clip((-470 - x) / 260, 0, 1); return np.stack([x + f * 3.2 * np.sin(y / 71 + 1.3), y + (canal_y(x) - YC) * np.exp(-np.abs(y - YC) / 80) + f * 3.0 * np.sin(x / 83 + .4) * np.clip(np.abs(y - YC) / 60, 0, 1)], -1)
def giro(x, y): a, b = W(x - 6, y), W(x + 6, y); return np.degrees(np.arctan2(b[1] - a[1], b[0] - a[0]))

# ---------- piezas ----------
def local(c, gi): a = np.radians(gi); R_ = np.array([[np.cos(a), -np.sin(a)], [np.sin(a), np.cos(a)]]); return lambda x, y, z: np.r_[np.array([x, y]) @ R_.T + c, z]
def quad(M, a, b, c, d, mat, s, grado=((0, 0), (1, 1)), gasto=0): M.rejilla(np.array([[a, b], [d, c]]), mat, grado=grado, gasto=gasto, semilla=s)
LADO = dict(s=(0, -1), n=(0, 1), e=(1, 0), o=(-1, 0))
def puerta(M, f, w, fo, lado, z, px, an=.95, al=1.75, corre=0.0):
    ox, oy = LADO[lado]; m = (w if ox else fo) / 2; u = np.array([-oy, ox]); o = np.array([ox, oy]); p = lambda k, off, zz: f(*(o * (m + off) + u * (k + corre)), zz)
    if px < 10: quad(M, p(-an / 2, .03, z), p(an / 2, .03, z), p(an / 2, .03, z + al), p(-an / 2, .03, z + al), "oscuro", .5); return
    quad(M, p(-an / 2, .015, z), p(an / 2, .015, z), p(an / 2, .015, z + al), p(-an / 2, .015, z + al), "oscuro", .5)
    for k, a_, zz, h in ((-an / 2 - .09, .18, z, al), (an / 2 + .09, .18, z, al), (0, an + .56, z + al, .20)):               # jambas y dintel de madera
        c = p(k, .02, zz); M.caja((c[0], c[1], zz), (.16, a_, h) if ox else (a_, .16, h), "viga", giro=f.gi, semilla=g.random(), caras="onse")
def azotea(M, c, gi, w, fo, h, s, px, z=ZI, puertas="s", pret=.36):
    """Cuarto de azotea plana: muros de cal, pretil, vigas que asoman, puerta con dintel y caño."""
    f = local(c, gi); f_ = lambda *a: f(*a); f_.gi = gi; a, b = w / 2, fo / 2; q = .05 if px > 5 else 0
    if px < 5.5: M.caja((c[0], c[1], z), (w, fo, h), "casa_cal", giro=gi, semilla=s); return
    M.caja((c[0], c[1], z), (w, fo, h), "casa_cal", giro=gi, semilla=s, techo=False, inclina=(q, q), sub=(2, 2) if px > 12 else (1, 1)); a -= q; b -= q; e = .24; zt, zr = z + h, z + h - pret
    A = [(-a, -b), (a, -b), (a, b), (-a, b)]; B = [(-a + e, -b + e), (a - e, -b + e), (a - e, b - e), (-a + e, b - e)]
    for i in range(4): j = (i + 1) % 4; quad(M, f(*A[i], zt), f(*A[j], zt), f(*B[j], zt), f(*B[i], zt), "casa_cal", s, grado=1, gasto=1); quad(M, f(*B[j], zr), f(*B[i], zr), f(*B[i], zt), f(*B[j], zt), "casa_cal", s, grado=((.6, .6), (1, 1)))
    quad(M, *(f(*k, zr) for k in B), "azotea", s, grado=1)
    for l in puertas: puerta(M, f_, w, fo, l, z, px, corre=g.uniform(-.2, .2) * (fo if l in "oe" else w))
    if px > 11:
        n = max(3, int(w / .62))
        for sg in (-1, 1):
            for i in range(n): p = f(-a + (i + .5) * 2 * a / n, sg * (b + .05), 0); M.caja((p[0], p[1], zr - .22), (.12, .26, .12), "viga", giro=gi, semilla=g.random(), caras="onse")
        k = g.uniform(-.3, .3) * w; p = f(k, -b - .22, 0); M.caja((p[0], p[1], zr - .05), (.15, .52, .09), "viga", giro=gi, semilla=.3)
def jacal(M, c, gi, w, fo, h, s, px, z=ZI, puertas="s"):
    """Jacal: muro bajo y techo de zacate de cuatro aguas, con alero grueso."""
    f = local(c, gi); f_ = lambda *a: f(*a); f_.gi = gi; M.caja((c[0], c[1], z), (w, fo, h), "casa_cal" if s > .30 else "casa", giro=gi, semilla=s, techo=False); al = .48; a, b = w / 2 + al, fo / 2 + al; zb = z + h - .26; k = zb + min(a, b) * 1.12; r = max(abs(a - b), .15)
    c0, c1 = ((-r, 0), (r, 0)) if a > b else ((0, -r), (0, r)); E_ = [(-a, -b), (a, -b), (a, b), (-a, b)]; ar = [(c0, c1), (c1, c1), (c1, c0), (c0, c0)] if a > b else [(c0, c0), (c0, c1), (c1, c1), (c1, c0)]; n = 5 if px > 9 else 3 if px > 4 else 2; t = np.linspace(0, 1, n)
    for i in range(4):
        A, B = f(*E_[i], zb), f(*E_[(i + 1) % 4], zb); C_, D_ = f(*ar[i][0], k), f(*ar[i][1], k); m = np.linspace(0, 1, 5 if px > 9 else 2); q = np.stack([(A * (1 - v) + C_ * v) * (1 - m)[:, None] + (B * (1 - v) + D_ * v) * m[:, None] for v in t]); q[..., 2] += (.16 * np.sin(np.pi * t) if n > 2 else 0 * t)[:, None]; M.rejilla(q, "paja", grado=t[:, None] * np.ones(len(m)), semilla=s)
        if px > 4: quad(M, A - [0, 0, .20], B - [0, 0, .20], B, A, "paja", s, grado=0, gasto=1)
    if px > 7: p = f(0, 0, 0); M.caja((p[0], p[1], k - .16), (2 * r + .5, .34, .24) if a > b else (.34, 2 * r + .5, .24), "paja", giro=gi, semilla=s, caras="onse", grado=1)
    if px > 3:
        for l in puertas: puerta(M, f_, w, fo, l, z, px)
def barda(M, f, gi, a, b, h, s, px, entra, z=ZI):
    """Cerca del solar con su entrada."""
    for l, (x0, y0, x1, y1) in dict(s=(-a, -b, a, -b), e=(a, -b, a, b), n=(a, b, -a, b), o=(-a, b, -a, -b)).items():
        tr = [(0, 1)] if l != entra else [(0, .42), (.42 + 1.5 / (2 * (a if l in "ns" else b)), 1)]
        for t0, t1 in tr:
            p, q = np.array([x0 + (x1 - x0) * t0, y0 + (y1 - y0) * t0]), np.array([x0 + (x1 - x0) * t1, y0 + (y1 - y0) * t1])
            if px < 5: A, B = f(*p, z), f(*q, z); C_, D_ = f(*q, z + h), f(*p, z + h); quad(M, A, B, C_, D_, "barda", s); quad(M, B, A, D_, C_, "barda", s); continue
            c = f(*((p + q) / 2), z); lg = np.linalg.norm(q - p) + (.3 if l in "ns" else -.3); M.caja((c[0], c[1], z), (lg, .3, h) if l in "ns" else (.3, lg, h), "barda", giro=gi, semilla=s, sub=(3, 1) if px > 14 else (1, 1))
def arbol(M, H, x, y, h, s, px, col=True, z=ZI):
    """Ahuejote (columna) o árbol de huerto (copa redonda). Hojas en ramilletes recortados, con la luz de una copa con cuerpo."""
    d = np.hypot(OJO[:, 0] - x, OJO[:, 1] - y); libre = 2.4 + h * (.12 if col else .42)
    if ((d < libre) & (OJO[:, 2] < z + h + 3)).any() or (h > 4 and abs(La.angulo([x, y])) < 1.75 and La.lejos([x, y]) < 1100): return      # nada en el camino de la cámara ni delante del templo en el primer cuadro
    if px < 3.2 and hasattr(H, "copas"):      # árbol que nunca se ve de cerca: una copa dispareja y nada más
        b_ = np.random.default_rng(int(s * 1e9) + 7); an_ = np.linspace(0, 2 * np.pi, 6) + s * 6; ql = np.array([.08, .52, 1.0]); r = h * (.16 if col else .46); wl = r * (np.array([.80, 1, .10]) if col else np.array([.62, 1, .22])); bo = b_.uniform(.72, 1.12, (3, 6)); bo[:, -1] = bo[:, 0]; wl = wl[:, None] * bo
        H.copas_lejos.rejilla(np.stack([x + wl * np.cos(an_), y + wl * np.sin(an_), np.repeat(z + h * ql[:, None], 6, 1)], -1), "verde", semilla=s); return
    a = np.random.default_rng(int(s * 1e9)); n = int(np.clip(px ** 1.1 * h * (.75 if col else .62), 4, 420)); r = h * ((.10 + .045 * s) if col else (.36 + .10 * s)); pie = .10 if col else .20; inc = a.normal(0, .012, 2) * h
    if px > 2.5 and h > 3: t = np.linspace(0, 1, 5 if px > 9 else 2); La.tubo(M, np.c_[x + inc[0] * t, y + inc[1] * t, z - .1 + h * (.7 if col else .5) * t], np.linspace(.026, .008, len(t)) * h, "corteza", 6 if px > 12 else 3, s)
    tam = h * (.62 if col else .95) * n ** (-.40 if col else -.36)
    i = np.arange(n); f = (i + a.random(n)) / n; an = i * 2.399 + a.random(n); q = f ** (.86 if col else .75); zf = pie + (.98 - pie) * q; co, se = np.cos(an), np.sin(an)
    w = r * np.minimum(q * 6, 1) ** .6 * np.sqrt(np.clip(1 - np.maximum((q - .24) / .80, 0) ** 2.4, .02, 1)) * (1 + .20 * np.sin(zf * 19 + s * 40 + an)) if col else r * np.sqrt(np.clip(1 - (2 * q - .95) ** 2 / 1.2, .04, 1)) * (1 + .16 * np.sin(an * 3 + s * 20)); rr = w * np.sqrt(a.uniform(.35, 1, n)); k_ = .35 if col else .9
    c = np.stack([x + rr * co + inc[0] * zf, y + rr * se + inc[1] * zf, z + h * zf], -1); L_ = tam * a.uniform(.85, 1.2, n) * ((1.12 - .42 * zf) if col else 1); W_ = L_ * (.62 if col else .85); nn = unit(np.stack([co, se, np.full(n, .30)], -1) + a.normal(0, .35, (n, 3))); up = unit(np.stack([co * k_, se * k_, np.ones(n)], -1) + a.normal(0, .18, (n, 3))); u = unit(np.cross(up, nn)); v = np.cross(nn, u); u, v = u * W_[:, None], v * L_[:, None]
    Nn = unit(np.stack([co, se, .25 + (.6 if col else 1.6) * (q - .4)], -1))
    if px > 5 and hasattr(H, "copas"):      # cuerpo sólido de la copa, solo para verla desde lejos: hojas de menos de un píxel no la llenan
        ql = np.array([0, .08, .22, .38, .55, .72, .88, 1.0]); an_ = np.linspace(0, 2 * np.pi, 10); b_ = np.random.default_rng(int(s * 1e9) + 7); wl = r * np.minimum(ql * 6, 1) ** .6 * np.sqrt(np.clip(1 - np.maximum((ql - .24) / .80, 0) ** 2.4, 0, 1)) if col else r * np.sqrt(np.clip(1 - (2 * ql - .95) ** 2 / 1.2, 0, 1)); wl[-1] = .02 * r
        bo = b_.uniform(.62, 1.10, (8, 10)); bo[:, -1] = bo[:, 0]; sz = b_.uniform(-.045, .045, (8, 10)); sz[:, -1] = sz[:, 0]; wl = wl[:, None] * bo; zl = pie + (.98 - pie) * ql[:, None] + sz      # orilla dispareja: de lejos se lee como follaje y no como cono
        H.copas.rejilla(np.stack([x + wl * np.cos(an_) + inc[0] * zl, y + wl * np.sin(an_) + inc[1] * zl, z + h * zl], -1), "verde", semilla=s)
    if px > 20: ramilletes(H, c, u / np.maximum(W_, 1e-6)[:, None], v / np.maximum(L_, 1e-6)[:, None], nn, Nn, W_, L_, zf, rr / max(r, .01), s, a, px); return
    k = a.integers(2, 4, n); u0, v0 = (k % 2) * .5, (k // 2) * .5; V = np.stack([c - u - v, c + u - v, c - u + v, c + u + v], 1).reshape(-1, 3); uv = np.stack([np.stack([u0 + d, v0 + e], -1) for e in (0, .5) for d in (0, .5)], 1).reshape(-1, 2); F = (np.array([[0, 1, 3], [0, 3, 2]])[None] + 4 * i[:, None, None]).reshape(-1, 3); e4 = lambda q: np.repeat(q, 4)
    H.suelta(V, F, "hoja", N=np.repeat(Nn, 4, 0), uvm=uv, gasto=e4(zf), grado=e4(.25 + .6 * rr / max(r, .01)), semilla=e4(np.clip(s * .5 + a.random(n) * .5, 0, 1)))

def ramilletes(H, c, u, v, nn, Nn, W_, L_, zf, rr, s, a, px):
    """Follaje de cerca: cada ramillete es una rama curva, doblada a lo largo como una teja y vencida en la punta; así tiene lomo, orillas y sombra propia."""
    n = len(c); W_ = W_ * 1.18; L_ = L_ * 1.10; nx, ny = (4, 4) if px > 45 else (3, 3); x = np.linspace(-1, 1, nx); y = np.linspace(-1, 1, ny); X, Y = np.meshgrid(x, y); X, Y = X.ravel(), Y.ravel(); teja, cae = a.uniform(.30, .62, n) * np.where(a.random(n) < .8, 1, -1), a.uniform(.10, .45, n); m = len(X)
    P = c[:, None] + u[:, None] * (W_[:, None] * X * (1 - .12 * np.abs(teja)[:, None] * X ** 2))[..., None] + v[:, None] * (L_[:, None] * Y)[..., None] + nn[:, None] * (-teja[:, None] * W_[:, None] * X ** 2 + cae[:, None] * L_[:, None] * ((Y + 1) / 2) ** 2 * .8)[..., None] - np.array([0, 0, 1.]) * (cae[:, None] * L_[:, None] * ((Y + 1) / 2) ** 2 * .7)[..., None]
    lo = nn[:, None] + u[:, None] * (2 * teja[:, None] * X)[..., None]; lo /= np.linalg.norm(lo, axis=-1, keepdims=True); lo *= np.sign((lo * Nn[:, None]).sum(-1, keepdims=True) + 1e-6); N = unit(Nn[:, None] * .75 + lo * .8); k = a.integers(0, 2, n); U = np.stack([k[:, None] * .5 + .25 + X * .245, .25 + Y * .245 + 0 * k[:, None]], -1); q = np.array([(j * nx + i, j * nx + i + 1, (j + 1) * nx + i + 1, (j + 1) * nx + i) for j in range(ny - 1) for i in range(nx - 1)]); F = (np.concatenate([q[:, [0, 1, 2]], q[:, [0, 2, 3]]])[None] + m * np.arange(n)[:, None, None]).reshape(-1, 3); e = lambda z: np.repeat(z, m)
    H.suelta(P.reshape(-1, 3), F, "hoja", N=N.reshape(-1, 3), uvm=U.reshape(-1, 2), gasto=e(zf), grado=np.clip((.22 + .62 * rr)[:, None] + .16 * (Y + 1) / 2 - .10 * X ** 2, 0, 1).ravel(), semilla=e(np.clip(s * .5 + a.random(n) * .5, 0, 1)))
def pasto(M, xs, lado):
    """Zacate y plantas de orilla en matas, junto a las estacas y al pie de las bardas."""
    for x in xs:
        k = g.integers(5, 10); al = g.uniform(.16, .46); p = W(x, YC + lado * (ANCHO / 2 + abs(g.normal(0, .55)) + .12)); an = g.uniform(0, 6.283, k); r = g.uniform(0, .13, k); b = np.c_[p[0] + r * np.cos(an), p[1] + r * np.sin(an), np.full(k, ZI - .02)]; o = np.c_[np.cos(an), np.sin(an)] * g.uniform(.12, .5, k)[:, None] * al; h = al * g.uniform(.6, 1.1, k); w = np.c_[-np.sin(an), np.cos(an)] * .011; t = [0, .55, 1]
        V = np.stack([np.stack([np.c_[b[:, :2] + o * f ** 1.6 + sg * w * (1 - f * .85), b[:, 2] + h * (f - .12 * f * f)] for sg in (-1, 1)], 1) for f in t], 1).reshape(k, 6, 3); N = np.repeat(unit(np.c_[o * .6, np.full(k, .5)])[:, None], 6, 1); F = (np.array([[0, 1, 3], [0, 3, 2], [2, 3, 5], [2, 5, 4]])[None] + 6 * np.arange(k)[:, None, None]).reshape(-1, 3); gr = np.tile([.34, .34, .62, .62, 1, 1], k)
        M.suelta(V.reshape(-1, 3), F, "tule", N=N.reshape(-1, 3), uvm=np.tile([[0, 0], [.01, 0], [0, .2], [.01, .2], [0, .4], [.01, .4]], (k, 1)), gasto=0, grado=gr, semilla=np.repeat(np.clip(g.random(k) * .75, 0, 1), 6))
# ---------- traza ----------
def solar(m, x, y, orilla, borde=False, esq=None):
    """Un solar cercado: de una a cuatro casas alrededor de un patio de tierra apisonada."""
    c = W(x, y); px = cerca(c); gi = giro(x, y); s = g.random(); f = local(c, gi); dc = np.linalg.norm(c); azo = np.interp(dc, [300, 1300], [.85, .52]); a, b = LOTE / 2 - g.uniform(.2, .9), LOTE / 2 - g.uniform(.2, .9); C, J, A, H = m["casas"], m["bardas"], m["arboles"], m["hojas"]; q = g.random(); lados = [l for l in "nsoe" if l != orilla]; g.shuffle(lados); alt = (.5 if g.random() < np.interp(dc, [400, 1100], [.5, .12]) else .15); z = ZI
    if q < .07:                                                      # solar vacío: huerta
        for k in range(3 if px > 2 else 1): p = f(g.uniform(-6, 6), g.uniform(-6, 6), 0); arbol(A, H, p[0], p[1], g.uniform(2.5, 5), g.random(), px, False)
        return
    if px < 1.75:                                                    # a más de 700 m: un bloque por solar
        w, fo = g.uniform(9, 14), g.uniform(5, 8); w, fo = (w, fo) if g.random() < .5 else (fo, w); p = f(g.uniform(-2, 2), g.uniform(-2, 2), 0)
        if g.random() < azo: C.caja((p[0], p[1], z), (w, fo, g.uniform(2.8, 4.2 + 1.8 * (g.random() < .3))), "casa_cal", giro=gi, semilla=s)
        else: jacal(C, p[:2], gi, w * .7, fo * .8, 2.2, s, 1)
        if g.random() < .22: p = f(g.uniform(-7, 7), g.uniform(-7, 7), 0); arbol(A, H, p[0], p[1], g.uniform(5, 9), g.random(), px, g.random() < .6)
        return
    if px > 2.2: barda(J, f, gi, a, b, g.uniform(1.5, 2.1), s, px, orilla)
    if px > 3: quad(m["suelo"], *(f(u * (a - .3), v * (b - .3), z + .03) for u, v in ((-1, -1), (1, -1), (1, 1), (-1, 1))), "patio", s, grado=.7)
    n = g.choice([1, 2, 3, 4], p=[.06, .34, .38, .22]); lados = (lados + [orilla])[:n]; ocup = []
    for i, l in enumerate(lados):
        largo, fondo = g.uniform(5.2, 9.5) if i == 0 else g.uniform(3.8, 7), g.uniform(3.3, 4.9); h = g.uniform(2.5, 3.4) + .5 * (dc < 700); m_ = (b if l in "ns" else a); of = m_ - fondo / 2 - (.05 if g.random() < .7 else g.uniform(.2, .8)); co = g.uniform(-1, 1) * max((a if l in "ns" else b) - largo / 2 - .1, 0); co = co if l != orilla else np.sign(co or 1) * (a - largo / 2 - .1)
        ox, oy = LADO[l]; p = np.array([ox * of + abs(oy) * co, oy * of + abs(ox) * co]); w, fo = (largo, fondo) if l in "ns" else (fondo, largo)
        if any(abs(p[0] - o[0]) < (w + o[2]) / 2 + .05 and abs(p[1] - o[1]) < (fo + o[3]) / 2 + .05 for o in ocup): continue
        ocup.append((*p, w, fo)); c_ = f(*p, 0)[:2]; ha = dict(n="s", s="n", e="o", o="e")[l]; zc = z + alt * (i == 0); k = gi + (g.uniform(-5, 5) if g.random() < .2 else 0); pu = ha + (l if (px > 6 and g.random() < .45) else "")
        if zc > z + .2: C.caja((c_[0], c_[1], z), (w + .7, fo + .7, zc - z), "estuco", giro=k, semilla=s)
        if g.random() < azo:
            azotea(C, c_, k, w, fo, h, g.random(), px, zc, pu)
            if (i == 0 and g.random() < np.interp(dc, [500, 1300], [.42, .30])) or (borde and i == 0 and g.random() < .2):      # cuarto alto, retirado (Cortés: casas «altas y bajas»)
                w2, f2 = (w * g.uniform(.45, .7), fo - .5) if w > fo else (w - .5, fo * g.uniform(.45, .7)); e = local(c_, k)(g.uniform(-.5, .5) * (w - w2 - .4) if w > fo else 0, g.uniform(-.5, .5) * (fo - f2 - .4) if fo >= w else 0, 0)[:2]; azotea(C, e, k, w2, f2, g.uniform(2.3, 2.9), g.random(), px, zc + h - .3, ha)
        else: jacal(C, c_, k, w - .4, fo - .3, g.uniform(2.0, 2.4), g.random(), px, zc, pu)
    lib = [(u, v) for u, v in ((g.uniform(-4, 4), g.uniform(-4, 4)) for _ in range(6)) if all(abs(u - o[0]) > o[2] / 2 + 1.2 or abs(v - o[1]) > o[3] / 2 + 1.2 for o in ocup)]
    if lib and g.random() < .52: p = f(*lib[0], 0); arbol(A, H, p[0], p[1], g.uniform(3.2, 6.2), g.random(), px, False)
def manzana(m, x0, x1, y0, y1, calle_s=True, frente=False):
    """Isleta de tierra entre canales: calle de tierra de un lado y solares del otro. El agua de los canales es la misma del lago."""
    nx = max(2, int((x1 - x0) / 9)); ny = 3; xs, ys = np.linspace(x0, x1, nx + 1), np.linspace(y0, y1, ny + 1); X, Y = np.meshgrid(xs, ys); P = W(X, Y)
    if frente: P[:, 0, 0] += np.array([g.uniform(-3, 5) for _ in range(ny + 1)]); P[:, 1, 0] = np.maximum(P[:, 1, 0], P[:, 0, 0] + 2)
    c = W((x0 + x1) / 2, (y0 + y1) / 2); px = cerca(c); S = m["suelo"]; S.rejilla(np.dstack([P, np.full(X.shape, ZI)]), "tierra", um=xs, vm=ys, grado=.8)
    for Q in (P[0], P[-1][::-1], P[::-1, 0], P[:, -1]):              # orillas: caen al agua
        k = len(Q); d = np.gradient(Q, axis=0); o = np.stack([d[:, 1], -d[:, 0]], -1); o /= np.linalg.norm(o, axis=1, keepdims=True); S.rejilla(np.stack([np.c_[Q + o * .5, np.full(k, ZL - .7)], np.c_[Q + o * .12, np.full(k, ZL + .1)], np.c_[Q, np.full(k, ZI)]]), "lodo" if px < 6 else "estacada", grado=np.array([0, .45, 1])[:, None] * np.ones(k), semilla=.4)
def traza(m, resto):
    global g
    xs = [NOB[0] - 6 - k * (4 * LOTE + CALLE + CANAL) for k in range(0, 15)]; paso = 2 * LOTE + CALLE + CANAL; filas = [(YC + ANCHO / 2 + j * paso, 1, j) for j in range(0, 7)] + [(YC - ANCHO / 2 - j * paso, -1, j) for j in range(0, 34)]
    for y_, sg, j in [q for i, q in enumerate(filas) if i % 4 == resto]:
        g = np.random.default_rng([1521, sg + 1, j])
        ya, yb = (y_, y_ + paso - CANAL) if sg > 0 else (y_ - paso + CANAL, y_); ym = (ya + yb) / 2; mete = g.uniform(-9, 10); xo = BOCA + 5 if j == 0 else float(orilla_x(ym)) + mete if ym > 330 else float(np.interp(ym, [-900, 60, 330], [-1880, -1700, -1372]))
        for k, xe in enumerate(xs):
            xw = xe - 4 * LOTE - CALLE; fr = False
            if xe < xo + 14: break
            if xw < xo + 12: xw = xo; fr = True
            q = W((xw + xe) / 2, ym)
            if cerca(q) < .55 or (ym < -380 and xe < -900): continue
            if any(d_seg(q, s) < w / 2 + 9 for s, w in CALZ[:1]) and False: continue
            manzana(m, xw, xe, ya, yb, frente=fr)
            if (k, sg, j) in BARRIO: templo_barrio(m, (xw + CALLE + xe) / 2, ym, *BARRIO[k, sg, j]); continue
            for i in range(4):
                x = xe - (i + .5) * LOTE
                if x - LOTE / 2 < xw + (0 if not fr else 1.0): continue
                for r in (0, 1):
                    y = (ya + CALLE + (r + .5) * LOTE) if sg > 0 else (yb - CALLE - (r + .5) * LOTE)
                    if min(d_seg(W(x, y), s) - w / 2 for s, w in CALZ) < 11: continue
                    solar(m, x, y, ("s" if sg > 0 else "n") if r == 0 else ("n" if sg > 0 else "s"), fr)
            arbolado(m, xw, xe, ya, yb, sg, j, fr)
def arbolado(m, xw, xe, ya, yb, sg, j, fr):
    """Ahuejotes en las orillas de los canales y en la ribera."""
    y0 = ya if sg > 0 else yb; x = xw + g.uniform(1, 9)
    while x < xe:
        p = W(x, y0 + sg * (1.7 if j == 0 else .7)); px = cerca(p, 5)
        if px > .8 and g.random() < (.80 if j == 0 else .42): arbol(m["arboles"], m["hojas"], p[0], p[1], g.uniform(6.5, 12), g.random(), min(px, 60 if j == 0 else 18))
        x += g.uniform(8, 15) if j == 0 else g.uniform(13, 34)
    if fr:
        for y in np.arange(ya + 2, yb, 5.5):
            if g.random() < .55: p = W(xw + g.uniform(1, 5), y + g.uniform(-2, 2)); arbol(m["arboles"], m["hojas"], *p, *((g.uniform(7, 12.5), g.random(), cerca(p, 5), True) if g.random() < .5 else (g.uniform(2.2, 4.2), g.random(), cerca(p, 5), False)))
BARRIO = {(9, 1, 1): (25, 8.6, .3), (10, -1, 2): (22, 7.2, .7), (7, -1, 6): (26, 9.4, .5), (6, 1, 3): (24, 8.0, .2)}      # manzanas con templo de barrio: columna, lado del canal, renglón → base, alto, semilla (supuesto; Cortés los menciona «por las colaciones y barrios»)
def templo_barrio(m, x, y, base, h, s):
    c = W(x, y); px = cerca(c, 6); M = m["casas"]; E.basamento(M, c, base, base, h, cuerpos=3, esc="o", ancho=base * .34, mete=base * .085, z0=ZI, paso=3, s=int(s * 90), per=.42); b = base * .40; cc = c + [base * .08, 0]; azotea(M, cc, 0, b, b * .9, 3.8, s, px, ZI + h, "o", .3); E.almenas_(M, cc, b, b * .9, ZI + h + 3.7)
    for _ in range(3): p = c + g.uniform(-15, 15, 2) * [1.6, .9]; arbol(m["arboles"], m["hojas"], *p, g.uniform(4, 7), g.random(), px, False) if np.abs(p - c).max() > base / 2 + 3 else None
def patio(M, m, c, gi, a, b, cr, h, z, px, puertas=True):
    """Casa de varios cuartos alrededor de un patio (nobles y palacios), sobre una plataforma baja."""
    M.caja((c[0], c[1], ZI), (2 * a + 1.2, 2 * b + 1.2, z - ZI), "estuco", giro=gi, semilla=.4); f = local(c, gi)
    for (dx, dy, w, fo, l) in ((0, b - cr / 2, 2 * a, cr, "s"), (0, -b + cr / 2, 2 * a, cr, "n"), (a - cr / 2, 0, cr, 2 * (b - cr), "o"), (-a + cr / 2, 0, cr, 2 * (b - cr), "e")): p = f(dx, dy, 0); azotea(M, p[:2], gi, w, fo, h + g.uniform(-.3, .5), g.random(), px, z, l if puertas and px > 1.2 else "")
    if px > 1 and g.random() < .8: p = f(g.uniform(-.3, .3) * (a - cr), g.uniform(-.3, .3) * (b - cr), 0); arbol(m["arboles"], m["hojas"], p[0], p[1], g.uniform(4, 6.5), g.random(), px, False, z)
def nobles(m):
    x0, x1, y0, y1 = NOB; rec = (REC - CR) * 1.10 + CR; paso, calle = 40.0, 7.0; px_ = lambda p: cerca(p, 4); S = m["suelo"]
    for i in range(9):
        for j in range(8):
            xa, ya = x0 + i * (2 * paso + calle), y0 + j * (2 * paso + calle); xb, yb = xa + 2 * paso + 3.8, ya + 2 * paso + 3.8
            c = np.array([(xa + xb) / 2, (ya + yb) / 2])
            if xa > x1 or ya > y1 or cerca(c) < .4: continue
            u = np.array([[xa, ya, ZI], [xb, ya, ZI], [xb, yb, ZI], [xa, yb, ZI]], float); quad(S, *u, "tierra", .5, grado=.8)
            for a_, b_ in zip(u, np.roll(u, -1, 0)): e = unit(b_ - a_); o = np.array([e[1], -e[0], 0]); quad(S, a_ + o * .3 - [0, 0, 1.6], b_ + o * .3 - [0, 0, 1.6], b_, a_, "lodo", .4)
            for q, r in ((0, 0), (1, 0), (0, 1), (1, 1)):
                p = np.array([xa + 5 + (q + .5) * paso, ya + 5 + (r + .5) * paso]); esq = p + np.array([[0, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]]) * 17
                if dentro(esq, rec).any() or dentro(esq, PAL).any() or dentro(esq, AXA).any() or min(d_seg(k, s) - w / 2 for s, w in CALZ for k in esq) < 3: continue
                patio(m["casas"], m, p, 0, 17.5 - g.uniform(0, 2), 17.5 - g.uniform(0, 2), g.uniform(5, 6.6), g.uniform(3.6, 4.4), ZI + .4, px_(p))
def palacios(m):
    a, b = PAL.min(0), PAL.max(0); n = ((b - a) / 60).round().astype(int)
    for i in range(n[0]):
        for j in range(n[1]):
            c = a + (b - a) * [(i + .5) / n[0], (j + .5) / n[1]]
            if dentro([c], PAL)[0]: patio(m["casas"], m, c, 0, 26, 26, 11, 6 + g.uniform(-.4, .6), ZI + .6, cerca(c, 5))
    c = AXA.mean(0); patio(m["casas"], m, c, 0, 40, 23, 8, 6, ZI + .5, cerca(c, 5))
def suelo_centro(m):
    """Piso alrededor del recinto (calles anchas) y calzadas; el agua no entra aquí."""
    S = m["suelo"]; rec = (REC - CR) * 1.10 + CR; quad(S, *np.c_[rec, np.full(4, ZI - .02)], "tierra", .5, grado=.8); S.caja(((PAL[:, 0].min() + PAL[:, 0].max()) / 2, (PAL[:, 1].min() + PAL[:, 1].max()) / 2, ZI - 1.3), (*(np.ptp(PAL, 0) + 8), 1.32), "tierra"); c = AXA.mean(0); S.caja((*c, ZI - 1.3), (92, 60, 1.32), "tierra")
    for (a, b), w in CALZ:
        d = unit(b - a); lg = min(np.linalg.norm(b - a), 1700); n = np.array([d[1], -d[0]]); t = np.linspace(-4, lg, int(lg / 40))[:, None]; p = a + d * t; k = np.full(len(t), 1.0); o = w / 2
        for q, r in (((o + .5, ZL - .6), (o, ZI + .12)), ((o, ZI + .12), (-o, ZI + .12)), ((-o, ZI + .12), (-o - .5, ZL - .6))): S.rejilla(np.stack([np.c_[p + n * r[0], k * r[1]], np.c_[p + n * q[0], k * q[1]]])[:, ::-1], "calizo" if q[1] == r[1] else "piedra", grado=.9)
def oriente(m, mitad):
    """Lo que se alcanza a ver detrás y a los lados del recinto, a más de 700 m."""
    paso, calle = 17.0, 3.0; ix, iy = np.meshgrid(np.arange(-24, 80), np.arange(-70, 48)); x = ix * paso + (ix // 4) * 4.6; y = iy * paso + (iy // 2) * 4.6; p = np.stack([x.ravel(), y.ravel()], -1); q = (np.array([NOB[0], NOB[2]]) - 8, np.array([NOB[1], NOB[3]]) + 8); ok = dentro(p, ISLA) & ~((p > q[0]) & (p < q[1])).all(1) & ~((p[:, 0] < NOB[0] - 2)); p = p[ok]
    for c in p[np.arange(len(p)) % 104 // 52 == mitad]:
        px = cerca(c)
        if px < .42 or (px < .75 and g.random() < .35) or min(d_seg(c, s) - w / 2 for s, w in CALZ) < 9: continue
        solar(m, c[0], c[1], "s")
    n = np.array([NOB[0] - 8, 0]); v = np.array([q_ for q_ in ISLA if q_[0] > -300 or q_[1] < -380]); S = m["suelo"]; v = v[np.argsort(np.arctan2(v[:, 1] + 300, v[:, 0] - 200))]
def lejos_piso(m):
    """Suelo de la isla donde ya no se distinguen los canales: al oriente, al norte y al sur de las casas de nobles."""
    S = m["suelo"]; x0, x1, y0, y1 = NOB
    for a in ([[x1 + 9, -1100], [1150, -1100], [1050, 760], [x1 + 9, 760]], [[x0 - 4, y1 + 40], [x1 + 9, y1 + 40], [x1 + 9, 760], [x0 - 4, 860]], [[x0 - 300, -1100], [x1 + 9, -1100], [x1 + 9, y0 - 6], [x0 - 300, y0 - 6]]): quad(S, *np.c_[np.array(a, float), np.full(4, ZI - .04)], "tierra", .5, grado=.8)

# ---------- orilla y canal ----------
def ribera(m):
    """Estacas, embarcaderos con gradas, canoas atracadas, tules de la orilla y puente de vigas."""
    B, C = m["ribera"], m["canoas"]
    for sg in (-1, 1):
        for x in np.arange(BOCA + 7, PUENTE + 60, .85):
            p = W(x + g.uniform(-.1, .1), YC + sg * (ANCHO / 2 - .10)); px = cerca(p, 0)
            if px < 6 and g.random() < .6: continue
            h = ZI + g.uniform(.05, .38); La.tubo(B, np.array([[*p, ZL - .5], [*(p + g.normal(0, .03, 2)), h]]), g.uniform(.05, .085), "viga", 5 if px > 25 else 4, g.random())
        for x in np.arange(BOCA + 7, PUENTE - 4, .85 * 5): a, b = W(x, YC + sg * (ANCHO / 2 - .19)), W(x + 4.4, YC + sg * (ANCHO / 2 - .19)); [La.tubo(B, np.array([[*a, z], [*b, z + g.uniform(-.04, .04)]]), .035, "viga", 4, g.random()) for z in (ZL + .35, ZL + .72)]
    for x, sg in ((-1302, -1), (-1262, 1), (-1216, -1), (-1181, 1)): embarcadero(B, *W(x, YC + sg * (ANCHO / 2)), 0 if sg > 0 else 180, 1)
    for x, sg in ((-1287, 1), (-1271, -1), (-1243, -1), (-1229, 1), (-1200, 1), (-1166, -1), (-1149, 1)): p = W(x, YC + sg * (ANCHO / 2 - .62)); La.canoa(C, np.r_[p, ZL], giro(x, YC) + g.uniform(-4, 4) + 180 * (g.random() < .5), fino=cerca(p, -1) > 40, s=g.random(), carga=g.random() < .6)
    for y in np.r_[np.arange(470, 690, 19), np.arange(716, 900, 21)]:
        y = y + g.uniform(-6, 6); x = float(orilla_x(y)); p = np.array([x - g.uniform(2, 7), y])
        if g.random() < .45: embarcadero(B, x - 1.0 + g.uniform(-1, 1), y, -90, 0)
        if g.random() < .8: La.canoa(C, np.r_[p - [2.0, g.uniform(2, 5)], ZL], 90 + g.uniform(-30, 30), fino=False, s=g.random())
    for i in range(26): y = g.uniform(560, 860); p = np.array([float(orilla_x(y)) - g.uniform(4, 22), y]); [tule_(m["tules_orilla"], p, 34) if abs(y - YC) > 9 else None]
    for sg in (-1, 1):
        for d, l in ((-6, 5.6), (-16, 7.5), (-29, 8.5)): tule_(m["tules_orilla"], np.array([BOCA + d, YC + sg * l]), 90)
    for sg in (-1, 1): pasto(m["tules_orilla"], g.uniform(BOCA + 7, PUENTE + 45, 620), sg)
    puente(B, PUENTE)
    n = len(OJO) - 1      # tular frente a la boca del canal: el vuelo le pasa por encima (la cámara va de 3.8 a 4.7 m sobre el agua y los tules no llegan a 2.2)
    for q in np.linspace(8.70, 9.98, 34): p = np.array([np.interp(q / 27.2 * n, np.arange(n + 1), OJO[:, e]) for e in (0, 1)]); tule_(m["tules_orilla"], p + np.array([.45, .89]) * g.uniform(1.0, 13) * g.choice([-1, 1]) + g.uniform(-2, 2, 2), 40)
def tule_(M, p, n): v = p - La.CAM; La.tules(M, (v @ La.ADE, v @ La.DER), g.uniform(1.8, 3.6), g.uniform(1.4, 3.0), n, 2.0, 1 if n > 60 else 2)
def embarcadero(M, x, y, gi, fino):
    """Embarcadero de piedra de 4.8 × 3.1 m con gradas que bajan al agua (INAH 170); su lugar es supuesto. gi: hacia dónde queda tierra (0 = norte)."""
    f = local((x, y), gi); p = f(0, .9, 0); M.caja((p[0], p[1], ZL - .5), (4.8, 1.5, ZI - ZL + .62), "piedra", giro=gi, semilla=g.random(), bisel=.05 if fino else 0, sub=(3, 1) if fino else (1, 1))
    for k in range(4): p = f(0, .15 - k * .34 + .0, 0); M.caja((p[0], p[1], ZL - .5), (3.1, .36, .5 + .95 - k * .27), "piedra", giro=gi, semilla=g.random(), bisel=.03 if fino else 0)
def puente(M, x):
    """Puente de vigas anchas sobre el canal (Cortés: «puentes de muy anchas y muy grandes vigas juntas»); lugar y medida supuestos."""
    for k in range(9): p = W(x + k * .36, YC); M.caja((p[0], p[1], ZI + .10), (.33, ANCHO + 3.0, .26), "viga", giro=giro(x, YC), semilla=g.random(), sub=(1, 3))
    for sg in (-1, 1): p = W(x + 1.5, YC + sg * (ANCHO / 2 + .35)); M.caja((p[0], p[1], ZL - .4), (3.8, 1.0, ZI - ZL + .5), "piedra", giro=giro(x, YC), semilla=.4)
PARTES = dict(**{f"traza{r}": (lambda m, r=r: traza(m, r),) for r in range(4)}, orilla=(ribera,), centro=(nobles, palacios, suelo_centro, lejos_piso), **{f"oriente{r}": (lambda m, r=r: oriente(m, r),) for r in range(2)})      # se arman por separado, cada una con su propio azar
def arma(parte):
    global g; g = np.random.default_rng([1521, *parte.encode()]); m = {k: Malla(k) for k in ("suelo", "casas", "bardas", "arboles", "hojas", "ribera", "canoas", "tules_orilla", "copas", "copas_lejos")}; m["hojas"].copas = m["copas"]; m["hojas"].copas_lejos = m["copas_lejos"]; [f(m) for f in PARTES[parte]]; return {k: v for k, v in m.items() if v.n}
MAT.update(azotea=45, patio=46, barda=47)
if __name__ == "__main__": import time; t = time.time(); guarda(f"{sys.argv[1]}/ciudad-{sys.argv[2]}.npz", arma(sys.argv[2])); print(round(time.time() - t, 1), "s")
