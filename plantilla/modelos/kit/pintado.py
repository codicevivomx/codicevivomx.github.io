"""Texturas pintadas por código, solo con numpy (el Python de Blender no trae Pillow).

Se pinta en sRGB (0-1) en un lienzo con la fila 0 arriba; `a_imagen` voltea y lo guarda con bpy.data.images.
Formas: hoja en gota, bráctea (papel, casi corazón), hoja de hiedra (corazón con lóbulos, para la prueba 2).
Cada forma lleva: tono base, mitad sombreada a un lado del nervio, filo claro (si le da la luz), nervio y una
sombra pintada sobre lo que ya estaba debajo (da profundidad al racimo sin contorno).
"""
import ast
import math
import os
import random

import numpy as np

# comun.py del taller: relativo al kit dentro del repo (plantilla/modelos/kit → ../taller/fuentes); si el kit corre
# fuera del repo (laboratorio), CODICE_REPO o la ruta de siempre.
_AQUI = os.path.dirname(os.path.abspath(__file__))
COMUN = os.path.normpath(os.path.join(_AQUI, "..", "taller", "fuentes", "comun.py"))
if not os.path.exists(COMUN):
    REPO = os.environ.get("CODICE_REPO", os.path.join(os.path.expanduser("~"), "Documents", "biblioteca-infografias"))
    COMUN = os.path.join(REPO, "plantilla", "modelos", "taller", "fuentes", "comun.py")


# ---------------------------------------------------------------- paleta (solo lectura del repo)
def paleta():
    """TALLER + AL_FINAL de comun.py, leídos con ast (sin ejecutar ni modificar el archivo)."""
    arbol = ast.parse(open(COMUN, encoding="utf-8").read())
    out = {}
    for n in arbol.body:
        if isinstance(n, ast.Assign) and any(getattr(t, "id", None) in ("TALLER", "AL_FINAL") for t in n.targets):
            out.update(ast.literal_eval(n.value))
    return out


def srgb(h):
    h = h.lstrip("#")
    return np.array([int(h[k:k + 2], 16) / 255 for k in (0, 2, 4)], dtype=np.float32)


def mezcla(a, b, t):
    return (np.asarray(a, np.float32) * (1 - t) + np.asarray(b, np.float32) * t).astype(np.float32)


FRIO = srgb("5A5C9E")    # azul violeta del cielo de tarde: tiñe las sombras
CALIDO = srgb("FFD9A0")  # ámbar del sol: tiñe las luces


def tres_tonos(base_hex, clara_hex=None, oscura_hex=None, sombra=0.78):
    """Sombra fría, medio, luz cálida: cambio de tono, no solo de brillo.
    sombra: brillo de la sombra (0.9 para colores saturados como el magenta: más oscuro se vuelve rojo vino)."""
    base = srgb(base_hex)
    clara = srgb(clara_hex) if clara_hex else base
    osc = srgb(oscura_hex) if oscura_hex else base
    sombra = mezcla(osc * sombra, FRIO, 0.28 if sombra < 0.85 else 0.18)
    luz = mezcla(clara * 1.04, CALIDO, 0.16)
    return [np.clip(sombra, 0, 1), base, np.clip(luz, 0, 1)]


# ---------------------------------------------------------------- lienzo y formas
class Lienzo:
    def __init__(s, lado):
        s.n = lado
        s.rgb = np.zeros((lado, lado, 3), np.float32)
        s.a = np.zeros((lado, lado), np.float32)


def _perfil_gota(u):
    u = np.clip(u, 0, 1)
    return np.maximum(np.sin(np.pi * u), 0) ** 0.75 * (1.05 - 0.35 * u)


def _perfil_bractea(u):
    # ancha y redonda cerca de la base, punta suave: bráctea de bugambilia
    u = np.clip(u, 0, 1)
    return np.maximum(np.sin(np.pi * u ** 0.8), 0) ** 0.55 * (1.12 - 0.42 * u)


def _perfil_corazon(u):
    # hoja de hiedra: base ancha con dos lóbulos (se hace con la escotadura en _forma) y punta
    u = np.clip(u, 0, 1)
    return np.maximum(np.sin(np.pi * u ** 0.65), 0) ** 0.5 * (1.18 - 0.55 * u)


PERFILES = {"gota": _perfil_gota, "bractea": _perfil_bractea, "corazon": _perfil_corazon}


def forma(L, cx, cy, largo, ancho, ang, color, perfil="gota", filo=0.0, nervio=0.0, sombra=0.18,
          rnd=None, venas=0.0, base_oscura=0.12):
    """Pinta una hoja/bráctea. (cx, cy) = base; ang = dirección hacia la punta (rad, 0 = derecha, y hacia abajo).
    filo: cuánto se aclara la orilla (0-1); nervio: contraste del nervio; sombra: oscurece lo que ya estaba debajo."""
    rnd = rnd or random.Random(0)
    r = int(largo * 1.6) + 3
    x0, x1 = max(0, int(cx - r)), min(L.n, int(cx + r) + 1)
    y0, y1 = max(0, int(cy - r)), min(L.n, int(cy + r) + 1)
    if x0 >= x1 or y0 >= y1:
        return
    ys, xs = np.mgrid[y0:y1, x0:x1].astype(np.float32)
    ca, sa = math.cos(ang), math.sin(ang)
    fase, fase2 = rnd.uniform(0, 6.28), rnd.uniform(0, 6.28)

    def dentro(dx, dy, esc=1.0):
        u = ((xs - cx - dx) * ca + (ys - cy - dy) * sa) / (largo * esc)
        v = (-(xs - cx - dx) * sa + (ys - cy - dy) * ca) / (largo * esc)
        if perfil == "corazon":
            # corazón de verdad: curva (X²+Y²-1)³ - X²Y³ ≤ 0, escotadura en la base (u≈0.11), punta en u=1.
            # Se angosta hacia la punta (hiedra: punta marcada) y lleva orilla irregular.
            sx = (0.5 * ancho / largo) / 1.14
            Y = 1.25 - 2.25 * u
            X = v / sx * (1 + 0.28 * np.clip(-Y, 0, 1)) * (1 + 0.06 * np.sin(u * 9 + fase) + 0.03 * np.sin(u * 23 + fase2))
            q = X * X + Y * Y - 1
            f = q ** 3 - X * X * Y ** 3
            gx = 6 * X * q * q - 2 * X * Y ** 3
            gy = 6 * Y * q * q - 3 * X * X * Y * Y
            d = np.clip(-f / (np.sqrt(gx * gx + gy * gy) + 1e-6), 0, 2) * sx      # distancia a la orilla (en v)
            m = f <= 0
            return m, u, v, np.abs(v) + d
        w = PERFILES[perfil](np.clip(u, 0, 1)) * (0.5 * ancho / largo)   # medio ancho
        w = w * (1 + 0.07 * np.sin(u * 9 + fase) + 0.04 * np.sin(u * 23 + fase2))   # orilla irregular
        m = (u >= 0) & (u <= 1) & (np.abs(v) <= w)
        return m, u, v, w

    # sombra pintada sobre lo de abajo (desplazada hacia abajo-derecha, más grande)
    if sombra > 0:
        ms, _, _, _ = dentro(largo * 0.05, largo * 0.09, 1.08)
        ms &= L.a[y0:y1, x0:x1] > 0
        L.rgb[y0:y1, x0:x1][ms] = mezcla(L.rgb[y0:y1, x0:x1][ms], FRIO * 0.5, sombra)

    m, u, v, w = dentro(0, 0)
    if not m.any():
        return
    col = np.broadcast_to(np.asarray(color, np.float32), (*m.shape, 3)).copy()
    t = np.clip(u, 0, 1)[..., None]
    col *= (1 - base_oscura) + base_oscura * t                          # base más oscura, punta más clara
    lado = (v < 0)[..., None]
    col = np.where(lado, col * 0.9, col)                                 # mitad a la sombra del nervio
    orilla = np.clip(1 - (w - np.abs(v)) / (w + 1e-6) / 0.22, 0, 1)[..., None]
    if filo > 0:
        col = mezcla(col, np.clip(col * 1.25 + 0.06, 0, 1), orilla * filo * (v > 0)[..., None])
    if nervio > 0:
        grueso = 0.03 if perfil == "corazon" else 0.045
        nv = (np.abs(v) < grueso * (ancho / largo) * (1.2 - u)) & (u < 0.86) & (u > (0.11 if perfil == "corazon" else 0))
        col = np.where(nv[..., None], col * (1 + nervio), col)
        if perfil == "corazon":   # dos nervios laterales que abren desde la base
            for s_ in (-1, 1):
                lat = np.abs(v - s_ * (u - 0.11) * 0.55 * (ancho / largo)) < 0.02 * (ancho / largo)
                lat &= (u > 0.11) & (u < 0.55)
                col = np.where(lat[..., None], col * (1 + nervio * 0.6), col)
    if venas > 0:   # papel de la bráctea: venas finas desde la base
        vv = 0.5 + 0.5 * np.cos(v / (w + 1e-6) * 7.0 + u * 2.0)
        col = col * (1 - venas * vv[..., None] * t)
    col = np.clip(col, 0, 1)
    L.rgb[y0:y1, x0:x1][m] = col[m]
    L.a[y0:y1, x0:x1][m] = 1.0


def punto(L, cx, cy, r, color):
    ys, xs = np.mgrid[0:L.n, 0:L.n]
    m = (xs - cx) ** 2 + (ys - cy) ** 2 <= r * r
    L.rgb[m] = color
    L.a[m] = 1.0


def _contorno_irregular(rnd):
    f1, f2, a1, a2 = rnd.uniform(0, 6.28), rnd.uniform(0, 6.28), rnd.uniform(0.08, 0.14), rnd.uniform(0.04, 0.08)
    return lambda th: 1 + a1 * math.sin(3 * th + f1) + a2 * math.sin(5 * th + f2)


def _contorno_lobulado(rnd, caida=0.42):
    """Orilla lobulada que escurre hacia abajo (y crece hacia abajo en el lienzo): 2-3 lóbulos colgantes de
    largo distinto. Nada de óvalo parejo: la masa se lee como algo que cae, no como hortensia."""
    f = [rnd.uniform(0, 6.28) for _ in range(3)]
    a1, a2, a3 = rnd.uniform(0.07, 0.11), rnd.uniform(0.05, 0.08), rnd.uniform(0.03, 0.05)
    # lenguas colgantes: ángulo (π/2 = abajo), largo y ancho distintos
    k = rnd.choice((2, 3, 3))
    centros = sorted(rnd.uniform(-0.75, 0.75) for _ in range(k))
    lenguas = [(math.pi / 2 + c, caida * rnd.uniform(0.6, 1.4), rnd.uniform(0.16, 0.26)) for c in centros]

    def r(th):
        base = 1 + a1 * math.sin(3 * th + f[0]) + a2 * math.sin(6 * th + f[1]) + a3 * math.sin(11 * th + f[2])
        for t0, A, w in lenguas:
            d = (th - t0 + math.pi) % (2 * math.pi) - math.pi
            base += A * math.exp(-(d / w) ** 2)
        return base
    r.lenguas = lenguas
    return r


def _a_lo_largo_de_lenguas(rnd, cx, cy, rx, ry, contorno, por_lengua=5):
    """Puntos sobre cada lengua colgante (de la base a la punta, alternando de lado): la orilla por ángulo deja
    a las lenguas angostas casi sin elementos y se les ve el borde liso."""
    pts = []
    for t0, A, w in getattr(contorno, "lenguas", []):
        for j in range(por_lengua):
            f = 0.85 + (contorno(t0) - 0.9) * (j + 0.5) / por_lengua
            th = t0 + (w * 0.35 if j % 2 else -w * 0.35) * (1 - j / por_lengua)
            pts.append((cx + math.cos(th) * rx * f, cy + math.sin(th) * ry * f))
    return sorted(pts, key=lambda p: -p[1])


def _puntos_ovalo(rnd, n, cx, cy, rx, ry, dmin, contorno, intentos=4000):
    pts = []
    for _ in range(intentos):
        if len(pts) >= n:
            break
        th, rr = rnd.uniform(0, 6.283), math.sqrt(rnd.random())
        k = contorno(th)
        x, y = cx + math.cos(th) * rx * rr * k, cy + math.sin(th) * ry * rr * k
        if all((x - px) ** 2 + (y - py) ** 2 >= dmin * dmin for px, py in pts):
            pts.append((x, y))
    return pts


def nucleo(L, cx, cy, rx, ry, contorno, color):
    """Masa interior oscura e irregular: el racimo se lee como bulto con orilla de hojas, no como confeti."""
    ys, xs = np.mgrid[0:L.n, 0:L.n].astype(np.float32)
    th = np.arctan2((ys - cy) / ry, (xs - cx) / rx)
    k = np.vectorize(contorno)(th)
    m = ((xs - cx) / rx) ** 2 + ((ys - cy) / ry) ** 2 <= k * k
    sombra = np.clip(np.asarray(color, np.float32) * 0.82, 0, 1)
    L.rgb[m] = sombra
    L.a[m] = 1.0


def _angulo_hoja(x, y, cx, cy, rx, ry, rnd):
    """Dirección de una hoja: en la orilla apunta hacia afuera; adentro cae con la gravedad (hacia abajo) con
    mucho azar. Si todas apuntaran al centro el racimo se vería como roseta o estrella."""
    r = math.hypot((x - cx) / rx, (y - cy) / ry)
    afuera = math.atan2(y - cy, x - cx)
    abajo = math.pi / 2 + rnd.uniform(-1.3, 1.3)
    t = np.clip((r - 0.45) / 0.45, 0, 1)
    a = math.atan2((1 - t) * math.sin(abajo) + t * math.sin(afuera), (1 - t) * math.cos(abajo) + t * math.cos(afuera))
    return a + rnd.uniform(-0.5, 0.5)


def _tono_por_posicion(x, y, cx, cy, rx, ry):
    """0 = sombra (centro y abajo), 1 = luz (orilla de arriba)."""
    arriba = np.clip(0.5 - (y - cy) / (2 * ry), 0, 1)
    radial = np.clip(math.hypot((x - cx) / rx, (y - cy) / ry), 0, 1)
    return 0.6 * arriba + 0.4 * radial


def _elegir(tonos, t, rnd):
    t = t + rnd.uniform(-0.12, 0.12)
    return tonos[0] if t < 0.38 else (tonos[1] if t < 0.68 else tonos[2])


# ---------------------------------------------------------------- racimos (masas de color)
# Regla: se pintan MASAS de color, no elementos sueltos. El interior del racimo es casi un solo tono pintado
# (degradado luz arriba → sombra fría abajo, con toques de bajo contraste); las hojas y flores individuales
# solo van en la orilla de la silueta, que es donde el ojo las lee.
def masa(L, cx, cy, rx, ry, contorno, tonos, rnd, toques=10):
    """Interior pintado: degradado de 3 tonos (luz arriba, sombra abajo) + manchas suaves de pincel."""
    ys, xs = np.mgrid[0:L.n, 0:L.n].astype(np.float32)
    th = np.arctan2((ys - cy) / ry, (xs - cx) / rx)
    k = np.vectorize(contorno)(th).astype(np.float32)
    r = np.sqrt(((xs - cx) / rx) ** 2 + ((ys - cy) / ry) ** 2) / k
    m = r <= 1.0
    t = np.clip(0.5 - (ys - cy) / (2 * ry) * 1.1, 0, 1) * 0.75                  # 1 arriba, 0 abajo
    # grumos: 3-5 sub-masas con su propia luz arriba (masas dentro de la masa, como gouache)
    for _ in range(rnd.randint(3, 5)):
        bx, by = cx + rnd.uniform(-0.55, 0.55) * rx, cy + rnd.uniform(-0.6, 0.35) * ry
        brx, bry = rnd.uniform(0.3, 0.45) * rx, rnd.uniform(0.25, 0.38) * ry
        cg = _contorno_irregular(rnd)
        thg = np.arctan2((ys - by) / bry, (xs - bx) / brx)
        rg = np.sqrt(((xs - bx) / brx) ** 2 + ((ys - by) / bry) ** 2) / np.vectorize(cg)(thg)
        dentro = np.clip((1.0 - rg) * 6, 0, 1)                                # orilla suave de 2-3 px
        luz_g = np.clip(0.5 - (ys - by) / (2 * bry), 0, 1)                    # luz arriba del grumo
        t = t * (1 - dentro) + np.maximum(t, 0.25 + 0.6 * luz_g) * dentro
    for _ in range(toques):                                                     # pinceladas suaves
        bx, by = cx + rnd.uniform(-rx, rx) * 0.8, cy + rnd.uniform(-ry, ry) * 0.8
        br = rnd.uniform(0.1, 0.25) * rx
        t = t + rnd.uniform(-0.08, 0.08) * np.exp(-((xs - bx) ** 2 + (ys - by) ** 2) / (2 * br * br))
    t = np.clip(t, 0, 1)
    t = 0.5 * t + 0.5 * np.round(t * 3) / 3                                     # bandas suaves: pintado, no aerógrafo
    t = t[..., None]
    s, md, lz = (np.asarray(c, np.float32) for c in tonos)
    col = np.where(t < 0.5, mezcla(s, md, np.clip(t / 0.5, 0, 1)), mezcla(md, lz, np.clip((t - 0.5) / 0.5, 0, 1)))
    L.rgb[m] = col[m]
    L.a[m] = 1.0
    return col   # para teñir los toques interiores


def _orilla(rnd, n, cx, cy, rx, ry, contorno, r0=0.78, r1=1.02, solo_arriba=None):
    """Puntos repartidos en el anillo de la orilla (de abajo hacia arriba para el orden de pintado)."""
    pts = []
    for _ in range(n * 3):
        if len(pts) >= n:
            break
        th = rnd.uniform(0, 6.283)
        if solo_arriba is not None and (math.sin(th) < 0) != solo_arriba:   # y crece hacia abajo
            continue
        rr = rnd.uniform(r0, r1) * contorno(th)
        pts.append((cx + math.cos(th) * rx * rr, cy + math.sin(th) * ry * rr))
    return sorted(pts, key=lambda p: -p[1])


def manchas_verdes(L, cx, cy, rx, ry, contorno, tonos_hoja, rnd, n=5, abajo=0.15):
    """Manchas chicas de hojas verdes DENTRO de una masa de otro color (20-30 % del área): 3-4 hojas juntas por
    mancha, con más probabilidad hacia abajo. El verde asoma en la masa, no forma bultos aparte."""
    for _ in range(n):
        for _ in range(20):
            th, rr = rnd.uniform(0, 6.283), math.sqrt(rnd.random()) * 0.72
            if rnd.random() < 0.5 + abajo * math.sin(th):
                break
        k = contorno(th)
        x, y = cx + math.cos(th) * rx * rr * k, cy + math.sin(th) * ry * rr * k
        for _ in range(rnd.randint(3, 4)):
            lg = L.n * rnd.uniform(0.075, 0.105)
            forma(L, x + rnd.uniform(-1, 1) * lg * 0.35, y + rnd.uniform(-1, 1) * lg * 0.3, lg, lg * 0.6,
                  math.pi / 2 + rnd.uniform(-1.3, 1.3), _elegir(tonos_hoja, rnd.uniform(0.5, 0.85), rnd),
                  "gota", filo=0.35, nervio=0.08, sombra=0.12, rnd=rnd)


def _centro_masa(lado):
    """Centro y radios de la masa dentro de su celda: corrida hacia arriba para dejar lugar a los lóbulos que caen."""
    return lado * 0.5, lado * 0.37, lado * 0.25, lado * 0.29   # más alta que ancha: se lee como caída


def textura_racimo_hojas(semilla, lado=512, tonos=None, n=46, flores=0, tonos_flor=None, interior=6):
    """Masa verde pintada, lobulada y que escurre hacia abajo; hojas en gota solo en la orilla (y unas pocas a
    bajo contraste adentro). flores > 0: manchas de flores dentro de la parte de arriba (racimo de transición)."""
    rnd = random.Random(semilla)
    P = paleta()
    tonos = tonos or tres_tonos(P["copa"], P["copa_clara"], P["copa_oscura"])
    L = Lienzo(lado)
    cx, cy, rx, ry = _centro_masa(lado)
    cont = _contorno_lobulado(rnd)
    col = masa(L, cx, cy, rx * 0.86, ry * 0.86, cont, tonos, rnd)
    for _ in range(interior):
        x, y = cx + rnd.uniform(-0.5, 0.5) * rx, cy + rnd.uniform(-0.5, 0.6) * ry
        lg = lado * rnd.uniform(0.1, 0.13)
        cm = col[int(y), int(x)]
        forma(L, x, y, lg, lg * 0.6, math.pi / 2 + rnd.uniform(-1.2, 1.2),
              np.clip(mezcla(cm, cm * 1.15 + 0.02, 0.6), 0, 1), "gota", filo=0.2, nervio=0.04, sombra=0.05, rnd=rnd)
    rm, rym = rx * 0.86, ry * 0.86
    if flores:
        tonos_flor = tonos_flor or tres_tonos(P["bugambilia"], P["bugambilia_clara"], P["bugambilia"], sombra=0.9)
        for _ in range(flores):
            x, y = cx + rnd.uniform(-0.6, 0.6) * rx, cy + rnd.uniform(-0.75, 0.1) * ry
            _flor(L, x, y, lado * rnd.uniform(0.07, 0.09), _elegir(tonos_flor, 0.6, rnd), rnd)
    for x, y in _orilla(rnd, n, cx, cy, rm, rym, cont, 0.8, 1.0):   # tapa la orilla lisa de la masa
        t = _tono_por_posicion(x, y, cx, cy, rx, ry)
        largo = lado * rnd.uniform(0.10, 0.14)
        tono = np.clip(mezcla(col[min(lado - 1, int(y)), int(x)], _elegir(tonos, t, rnd), 0.45), 0, 1)
        forma(L, x, y, largo, largo * rnd.uniform(0.55, 0.65), _angulo_hoja(x, y, cx, cy, rm, rym, rnd),
              tono, "gota", filo=0.7 if t > 0.55 else 0.2, nervio=0.08, sombra=0.08, rnd=rnd)
    for x, y in _a_lo_largo_de_lenguas(rnd, cx, cy, rm, rym, cont):
        largo = lado * rnd.uniform(0.09, 0.12)
        tono = np.clip(mezcla(col[min(lado - 1, int(y)), int(x)], _elegir(tonos, 0.3, rnd), 0.45), 0, 1)
        forma(L, x, y, largo, largo * 0.6, math.pi / 2 + rnd.uniform(-0.7, 0.7), tono, "gota", filo=0.3,
              nervio=0.08, sombra=0.1, rnd=rnd)
    return L


def _flor(L, x, y, largo, color, rnd, contraste=1.0):
    """Una flor de bugambilia: 3 brácteas de papel a 120° (en escorzo: la flor casi nunca se ve de frente,
    se ve como campana de lado) y a veces la florecita crema al centro."""
    a0 = rnd.uniform(0, 6.283)
    phi = rnd.uniform(0, 6.283)              # eje del escorzo
    k_esc = rnd.uniform(0.45, 1.0)           # 1 = de frente, 0.45 = muy de lado
    cp, sp = math.cos(phi), math.sin(phi)
    orden = []
    for k in range(3):
        a = a0 + k * 2.094 + rnd.uniform(-0.25, 0.25)
        dx, dy = math.cos(a), math.sin(a)
        p, q = dx * cp + dy * sp, -dx * sp + dy * cp       # al marco del escorzo
        q *= k_esc
        dx, dy = p * cp - q * sp, p * sp + q * cp
        orden.append((dy, math.atan2(dy, dx), math.hypot(dx, dy)))
    for _, a, f in sorted(orden):            # las de abajo primero
        col = np.clip(color * rnd.uniform(0.95, 1.05), 0, 1)
        lg = largo * rnd.uniform(0.9, 1.1) * (0.55 + 0.45 * f)
        forma(L, x + math.cos(a) * largo * 0.12, y + math.sin(a) * largo * 0.12, lg,
              largo * rnd.uniform(0.66, 0.76), a, col, "bractea", filo=0.55 * contraste, nervio=0.08 * contraste,
              sombra=0.14 * contraste, rnd=rnd, venas=0.08 * contraste, base_oscura=0.22 * contraste)
    if contraste > 0.5 and rnd.random() < 0.6:
        punto(L, x, y, max(1.2, largo * 0.07), srgb("F4ECD6"))


def textura_racimo_flores(semilla, lado=512, n=40, hojas=2, tonos=None, tonos_hoja=None, interior=7, verdes=5):
    """Masa magenta pintada, lobulada y que escurre hacia abajo: brácteas sueltas solo en la orilla, unas pocas a
    bajo contraste adentro, manchas chicas de hojas verdes asomando dentro (20-30 %) y hojas atrás abajo."""
    rnd = random.Random(semilla)
    P = paleta()
    tonos = tonos or tres_tonos(P["bugambilia"], P["bugambilia_clara"], P["bugambilia"], sombra=0.9)
    tonos_hoja = tonos_hoja or tres_tonos(P["copa"], P["copa_clara"], P["copa_oscura"])
    L = Lienzo(lado)
    cx, cy, rx, ry = _centro_masa(lado)
    cont = _contorno_lobulado(rnd)
    for x, y in _orilla(rnd, hojas, cx, cy, rx * 0.86, ry * 0.86, cont, 0.85, 1.0, solo_arriba=False):   # hojas atrás
        largo = lado * rnd.uniform(0.12, 0.15)
        forma(L, x, y, largo, largo * 0.6, _angulo_hoja(x, y, cx, cy, rx, ry, rnd), _elegir(tonos_hoja, 0.62, rnd),
              "gota", filo=0.3, nervio=0.1, rnd=rnd)
    col = masa(L, cx, cy, rx * 0.86, ry * 0.86, cont, tonos, rnd)
    for _ in range(interior):
        x, y = cx + rnd.uniform(-0.5, 0.5) * rx, cy + rnd.uniform(-0.5, 0.6) * ry
        cm = col[int(y), int(x)]
        _flor(L, x, y, lado * rnd.uniform(0.07, 0.09), np.clip(cm * 1.1 + 0.02, 0, 1), rnd, contraste=0.35)
    manchas_verdes(L, cx, cy, rx * 0.86, ry * 0.86, cont, tonos_hoja, rnd, n=verdes)
    rm, rym = rx * 0.86, ry * 0.86
    for x, y in _orilla(rnd, n, cx, cy, rm, rym, cont, 0.85, 1.02):   # tapa la orilla lisa de la masa
        t = _tono_por_posicion(x, y, cx, cy, rx, ry)
        tono = np.clip(mezcla(col[min(lado - 1, int(y)), int(x)], _elegir(tonos, t, rnd), 0.5), 0, 1)
        _flor(L, x, y, lado * rnd.uniform(0.065, 0.085), tono, rnd)
    for x, y in _a_lo_largo_de_lenguas(rnd, cx, cy, rm, rym, cont):
        tono = np.clip(mezcla(col[min(lado - 1, int(y)), int(x)], _elegir(tonos, 0.4, rnd), 0.5), 0, 1)
        _flor(L, x, y, lado * rnd.uniform(0.06, 0.075), tono, rnd)
    return L


def textura_ramillete(semilla, lado=512, racimos=3, tonos=None, tonos_hoja=None):
    """Punta colgante: un tallito que baja desde arriba al centro y 2-3 racimos chicos escalonados (alternan de
    lado, más chicos hacia abajo). La tarjeta cuelga de la punta de la rama: el tallo pintado la continúa."""
    rnd = random.Random(semilla)
    P = paleta()
    tonos = tonos or tres_tonos(P["bugambilia"], P["bugambilia_clara"], P["bugambilia"], sombra=0.9)
    tonos_hoja = tonos_hoja or tres_tonos(P["copa"], P["copa_clara"], P["copa_oscura"])
    tallo = tres_tonos(P["tronco"])
    L = Lienzo(lado)
    fase = rnd.uniform(0, 6.28)
    largo_tallo = 0.86
    xs_t = lambda t: lado * (0.5 + 0.035 * math.sin(t * 2.6 + fase))
    for k in range(70):                                   # tallo que se adelgaza
        t = k / 69 * largo_tallo
        punto(L, xs_t(t), t * lado, lado * (0.016 - 0.009 * t / largo_tallo), tallo[1] if k % 7 else tallo[2])
    lado_ini = rnd.choice((-1, 1))
    for j in range(racimos):
        t = 0.30 + (largo_tallo - 0.30) * j / max(1, racimos - 1)
        esc = 1.0 - 0.22 * j
        sx = lado_ini * (1 if j % 2 == 0 else -1)
        cx, cy = xs_t(t) + sx * lado * 0.09 * esc, t * lado - lado * 0.02
        for h in range(2):                                # dos hojas que salen del tallo
            a = math.pi / 2 - sx * rnd.uniform(0.5, 1.1) + (h - 0.5) * 0.6
            lg = lado * 0.14 * esc
            forma(L, xs_t(t), t * lado - lado * 0.05, lg, lg * 0.6, a, _elegir(tonos_hoja, 0.58 + 0.3 * h, rnd),
                  "gota", filo=0.4, nervio=0.1, sombra=0.1, rnd=rnd)
        r = lado * 0.10 * esc
        flores_pts = [(cx + rnd.uniform(-r, r), cy + rnd.uniform(-r * 0.8, r * 0.8)) for _ in range(rnd.randint(4, 5))]
        for x, y in sorted(flores_pts, key=lambda p: -p[1]):
            _flor(L, x, y, lado * 0.085 * esc, _elegir(tonos, _tono_por_posicion(x, y, cx, cy, r, r), rnd), rnd)
    return L


def textura_hoja(semilla, lado=256, tonos=None):
    """Una sola hoja de hiedra (corazón con nervio) para tarjetas chicas."""
    rnd = random.Random(semilla)
    P = paleta()
    tonos = tonos or tres_tonos(P["hiedra"], P["hiedra_clara"], P["hiedra"])
    L = Lienzo(lado)
    forma(L, lado * 0.5, lado * 0.92, lado * 0.82, lado * 0.9, -math.pi / 2, tonos[1], "corazon",
          filo=0.6, nervio=0.18, sombra=0, rnd=rnd)
    return L


def _tonos_hiedra():
    P = paleta()
    return tres_tonos(P["hiedra"], P["hiedra_clara"], P["hiedra"], sombra=0.86)


def _hoja_corazon(L, x, y, largo, ang, color, rnd, filo=0.55, sombra=0.1):
    """Hoja de hiedra: corazón ancho con nervio claro; base en (x, y), punta hacia ang."""
    forma(L, x, y, largo, largo * rnd.uniform(0.85, 1.0), ang, color, "corazon", filo=filo, nervio=0.16,
          sombra=sombra, rnd=rnd, base_oscura=0.15)


def textura_hojas_sueltas(semilla, lado=512, tonos=None):
    """Celda con 4 hojas de corazón sueltas (una por cuadrante, tonos distintos), base abajo, punta arriba.
    Para el detalle de la orilla y las tiras: la hoja individual va solo donde el ojo la lee."""
    rnd = random.Random(semilla)
    tonos = tonos or _tonos_hiedra()
    L = Lienzo(lado)
    q = lado / 2
    colores = [tonos[2], tonos[1], tonos[0], mezcla(tonos[2], srgb("C9C35A"), 0.25)]   # luz, medio, sombra, amarillenta
    for i, col in enumerate(colores):
        f, c = divmod(i, 2)
        _hoja_corazon(L, c * q + q * 0.5, f * q + q * 0.9, q * 0.78, -math.pi / 2 + rnd.uniform(-0.12, 0.12), col, rnd,
                      sombra=0)
    return L


def textura_racimo_hiedra(semilla, lado=512, tonos=None, n=34, interior=8, caida=0.35):
    """Masa de hiedra: masa verde lobulada pintada casi de un tono, hojas de corazón solo en la orilla
    (teñidas con la masa) y unas pocas a bajo contraste adentro."""
    rnd = random.Random(semilla)
    tonos = tonos or _tonos_hiedra()
    L = Lienzo(lado)
    cx, cy, rx, ry = _centro_masa(lado)
    cont = _contorno_lobulado(rnd, caida)
    col = masa(L, cx, cy, rx * 0.86, ry * 0.86, cont, tonos, rnd)
    for _ in range(interior):
        x, y = cx + rnd.uniform(-0.5, 0.5) * rx, cy + rnd.uniform(-0.5, 0.6) * ry
        cm = col[int(y), int(x)]
        _hoja_corazon(L, x, y, lado * rnd.uniform(0.09, 0.12), math.pi / 2 + rnd.uniform(-1.2, 1.2),
                      np.clip(mezcla(cm, cm * 1.15 + 0.02, 0.6), 0, 1), rnd, filo=0.2, sombra=0.05)
    rm, rym = rx * 0.86, ry * 0.86
    for x, y in (_orilla(rnd, n, cx, cy, rm, rym, cont, 0.8, 1.0) + _a_lo_largo_de_lenguas(rnd, cx, cy, rm, rym, cont, 4)):
        t = _tono_por_posicion(x, y, cx, cy, rx, ry)
        tono = np.clip(mezcla(col[min(lado - 1, int(y)), int(x)], _elegir(tonos, t, rnd), 0.5), 0, 1)
        _hoja_corazon(L, x, y, lado * rnd.uniform(0.10, 0.13), _angulo_hoja(x, y, cx, cy, rm, rym, rnd), tono, rnd,
                      filo=0.7 if t > 0.55 else 0.25)
    return L


def textura_tira(semilla, lado=512, hojas=12, tonos=None):
    """Tira colgante de hiedra, tupida: hojas de corazón alternadas, más juntas y encimadas arriba (oscuras,
    de masa) que se separan, se achican y se aclaran hacia la punta. La tarjeta cuelga del cabezal; el tallo
    pintado sigue al de la malla."""
    rnd = random.Random(semilla)
    P = paleta()
    tonos = tonos or _tonos_hiedra()
    tallo = tres_tonos(P["tronco"])
    L = Lienzo(lado)
    fase = rnd.uniform(0, 6.28)
    xs_t = lambda t: lado * (0.5 + 0.05 * math.sin(t * 3.0 + fase))
    largo_tallo = 0.93
    for k in range(80):
        t = k / 79 * largo_tallo
        punto(L, xs_t(t), t * lado, lado * (0.011 - 0.006 * t / largo_tallo), tallo[1])
    for j in range(hojas):
        f = j / max(1, hojas - 1)
        t = 0.04 + (largo_tallo - 0.1) * f ** 1.35                 # juntas arriba, separadas abajo
        esc = 1.0 - 0.45 * f
        tono_t = 0.15 + 0.85 * f                                     # se aclaran hacia la punta
        encimadas = 2 if f < 0.3 else 1                              # arriba, encimadas a los dos lados
        for e in range(encimadas):
            lado_h = (1 if j % 2 == 0 else -1) * (1 if e == 0 else -1)
            ang = math.pi / 2 - lado_h * rnd.uniform(0.6, 1.2)      # hacia afuera y abajo
            col = _elegir(tonos, tono_t + rnd.uniform(-0.1, 0.1), rnd)
            _hoja_corazon(L, xs_t(t) + lado_h * lado * 0.01 * e, t * lado + e * lado * 0.02,
                          lado * 0.2 * esc * rnd.uniform(0.9, 1.08), ang, col, rnd, filo=0.35 + 0.35 * f)
    return L


def textura_pincel(semilla, lado=256, base="EFE7D7", fuerza=0.06):
    """Trazos con dirección (para yeso/concreto horneado): lienzo opaco con manchas cálido/frío."""
    rnd = np.random.default_rng(semilla)
    L = Lienzo(lado)
    L.rgb[:] = srgb(base)
    L.a[:] = 1
    ruido = rnd.random((lado // 16, lado // 4)).astype(np.float32)
    ruido = np.kron(ruido, np.ones((16, 4), np.float32))[:lado, :lado]
    L.rgb = np.clip(L.rgb + (ruido[..., None] - 0.5) * fuerza * (CALIDO - FRIO), 0, 1)
    return L


# ---------------------------------------------------------------- atlas e imagen de Blender
def atlas(lienzos, columnas=2):
    """Junta lienzos del mismo lado en una rejilla. Devuelve (lienzo, rects UV [(u0, v0, u1, v1)] con v hacia arriba)."""
    n = lienzos[0].n
    filas = math.ceil(len(lienzos) / columnas)
    A = Lienzo(n)                       # rectangular: columnas × filas celdas (WebGL2 acepta lados no cuadrados)
    A.rgb = np.zeros((filas * n, columnas * n, 3), np.float32)
    A.a = np.zeros((filas * n, columnas * n), np.float32)
    A.n = None
    W, H = columnas * n, filas * n
    rects = []
    m = max(4, n // 128)                 # margen vacío: nada se sale a la celda vecina al filtrar
    for i, l in enumerate(lienzos):
        f, c = divmod(i, columnas)
        a = l.a.copy()
        a[:m, :] = a[-m:, :] = 0
        a[:, :m] = a[:, -m:] = 0
        A.rgb[f * n:(f + 1) * n, c * n:(c + 1) * n] = l.rgb
        A.a[f * n:(f + 1) * n, c * n:(c + 1) * n] = a
        rects.append((c * n / W, 1 - (f + 1) * n / H, (c + 1) * n / W, 1 - f * n / H))
    return A, rects


def _sangrar(L, pasos=6):
    """Extiende el color hacia lo transparente para que el filtrado no deje orillas oscuras."""
    rgb, a = L.rgb.copy(), L.a.copy()
    lleno = a > 0
    for _ in range(pasos):
        acc = np.zeros_like(rgb)
        cnt = np.zeros(a.shape, np.float32)
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            m = np.roll(lleno, (dy, dx), (0, 1))
            acc += np.roll(rgb, (dy, dx), (0, 1)) * m[..., None]
            cnt += m
        nuevo = (~lleno) & (cnt > 0)
        rgb[nuevo] = acc[nuevo] / cnt[nuevo][:, None]
        lleno = lleno | nuevo
    media = L.rgb[L.a > 0].mean(0) if (L.a > 0).any() else np.zeros(3)
    rgb[~lleno] = media
    return rgb


def a_imagen(L, nombre, ruta=None):
    """Lienzo → bpy.data.images (y PNG si se da ruta)."""
    import bpy
    alto, ancho = L.a.shape
    img = bpy.data.images.get(nombre)
    if img and tuple(img.size) != (ancho, alto):
        bpy.data.images.remove(img)
        img = None
    img = img or bpy.data.images.new(nombre, ancho, alto, alpha=True)
    rgba = np.dstack([_sangrar(L), L.a])[::-1].astype(np.float32)
    img.pixels.foreach_set(rgba.ravel())
    if ruta:
        os.makedirs(os.path.dirname(ruta), exist_ok=True)
        img.filepath_raw = ruta
        img.file_format = "PNG"
        img.save()
    img.alpha_mode = "STRAIGHT"
    return img


def guardar_webp(img, ruta, lado=None, calidad=80):
    """Copia comprimida (webp, con alfa) para medir el presupuesto; lado opcional para reducir."""
    import bpy
    w, h = img.size
    px = np.empty(w * h * 4, np.float32)
    img.pixels.foreach_get(px)
    cp = bpy.data.images.new(img.name + "_webp", w, h, alpha=True)
    cp.pixels.foreach_set(px)
    if lado and w != lado:                       # lado = nuevo ancho; el alto guarda la proporción
        cp.scale(lado, max(1, round(h * lado / w)))
    cp.filepath_raw = ruta
    cp.file_format = "WEBP"
    try:
        cp.save(filepath=ruta, quality=calidad)
    except TypeError:
        cp.save()
    import bpy
    bpy.data.images.remove(cp)
    return round(os.path.getsize(ruta) / 1024)


# ---------------------------------------------------------------- materiales
def _nodos(m):
    try:
        m.use_nodes = True
    except Exception:
        pass
    return m.node_tree


def _bsdf(nt):
    return next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")


def material_color(nombre, hex_base, variacion=0.0, rugosidad=0.85, escala=2.5):
    """Material de un color de la paleta. variacion > 0: manchas suaves cálido/frío (sustituto en el laboratorio de la
    variación que en el taller va horneada en el lightmap)."""
    import bpy
    m = bpy.data.materials.get(nombre) or bpy.data.materials.new(nombre)
    nt = _nodos(m)
    b = _bsdf(nt)
    base = srgb(hex_base)
    lin = lambda c: [((x / 12.92) if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4) for x in c] + [1.0]
    b.inputs["Roughness"].default_value = rugosidad
    if "Specular IOR Level" in b.inputs:
        b.inputs["Specular IOR Level"].default_value = 0.25
    if variacion <= 0:
        b.inputs["Base Color"].default_value = lin(base)
    else:
        calido = np.clip(mezcla(base * 1.04, CALIDO, 0.5 * variacion), 0, 1)
        frio = np.clip(mezcla(base * 0.95, FRIO, 0.35 * variacion), 0, 1)
        ruido = nt.nodes.new("ShaderNodeTexNoise")
        coords = nt.nodes.new("ShaderNodeTexCoord")
        nt.links.new(coords.outputs["Object"], ruido.inputs["Vector"])   # sin estirar en piezas delgadas
        ruido.inputs["Scale"].default_value = escala
        ruido.inputs["Detail"].default_value = 3.0
        rampa = nt.nodes.new("ShaderNodeValToRGB")
        rampa.color_ramp.elements[0].position = 0.35
        rampa.color_ramp.elements[0].color = lin(frio)
        rampa.color_ramp.elements[1].position = 0.65
        rampa.color_ramp.elements[1].color = lin(calido)
        nt.links.new(ruido.outputs["Fac"], rampa.inputs["Fac"])
        nt.links.new(rampa.outputs["Color"], b.inputs["Base Color"])
    m["hex"] = hex_base
    return m


def apagar_ambiente(materiales):
    """Antes de exportar: quita del árbol el ambiente de vista previa (el exportador tomaría el nodo Emission
    como emisivo del glTF)."""
    for m in materiales:
        if m and m.node_tree:
            for n in [n for n in m.node_tree.nodes if n.name == "ambiente_lab"]:
                m.node_tree.nodes.remove(n)


def material_tarjetas(nombre, img, translucidez=0.35, ambiente=0.3):
    """Contrato con la página: follaje_*, alpha recortado (Round → glTF alphaMode MASK, cutoff 0.5), doble cara,
    extra «translucidez» (0-1)."""
    import bpy
    m = bpy.data.materials.get(nombre) or bpy.data.materials.new(nombre)
    nt = _nodos(m)
    b = _bsdf(nt)
    tx = nt.nodes.new("ShaderNodeTexImage")
    tx.image = img
    tx.interpolation = "Linear"
    redondo = nt.nodes.new("ShaderNodeMath")
    redondo.operation = "ROUND"
    nt.links.new(tx.outputs["Color"], b.inputs["Base Color"])
    nt.links.new(tx.outputs["Alpha"], redondo.inputs[0])
    nt.links.new(redondo.outputs[0], b.inputs["Alpha"])
    b.inputs["Roughness"].default_value = 0.9
    if "Specular IOR Level" in b.inputs:
        b.inputs["Specular IOR Level"].default_value = 0.15
    # Translucidez: la hoja deja pasar luz (la cara de atrás y lo que está en sombra se ve verde/magenta
    # oscuro con color, nunca negro). Principled + Translucent, y todo recortado por el mismo alfa.
    # El exportador glTF toma color/alfa del Principled (que sigue en el árbol); como glTF no trae
    # translucidez difusa, va como dato extra del material para que la página la aplique en su shader.
    salida = next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL")
    trans = nt.nodes.new("ShaderNodeBsdfTranslucent")
    tinte = nt.nodes.new("ShaderNodeHueSaturation")          # luz que atraviesa: algo más saturada y clara
    tinte.inputs["Saturation"].default_value = 1.25
    tinte.inputs["Value"].default_value = 1.15
    nt.links.new(tx.outputs["Color"], tinte.inputs["Color"])
    nt.links.new(tinte.outputs["Color"], trans.inputs["Color"])
    mezcla_t = nt.nodes.new("ShaderNodeMixShader")
    mezcla_t.inputs[0].default_value = translucidez
    nt.links.new(b.outputs[0], mezcla_t.inputs[1])
    nt.links.new(trans.outputs[0], mezcla_t.inputs[2])
    # Ambiente de vista previa (solo laboratorio): en la página el cielo es luz hemisférica sin oclusión, así que
    # las cavidades del follaje no se van a negro; en Cycles sí. Esta emisión baja imita ese relleno.
    # apagar_ambiente() la pone en 0 antes de exportar: el .glb no lleva emisión.
    amb = nt.nodes.new("ShaderNodeEmission")
    amb.name = amb.label = "ambiente_lab"
    amb.inputs["Strength"].default_value = ambiente
    nt.links.new(tinte.outputs["Color"], amb.inputs["Color"])
    suma = nt.nodes.new("ShaderNodeAddShader")
    nt.links.new(mezcla_t.outputs[0], suma.inputs[0])
    nt.links.new(amb.outputs[0], suma.inputs[1])
    hueco = nt.nodes.new("ShaderNodeBsdfTransparent")
    corte = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(redondo.outputs[0], corte.inputs[0])
    nt.links.new(hueco.outputs[0], corte.inputs[1])
    nt.links.new(suma.outputs[0], corte.inputs[2])
    nt.links.new(corte.outputs[0], salida.inputs["Surface"])
    m["translucidez"] = translucidez
    m.use_backface_culling = False
    for attr, val in (("surface_render_method", "DITHERED"), ("blend_method", "CLIP")):
        try:
            setattr(m, attr, val)
        except Exception:
            pass
    return m
