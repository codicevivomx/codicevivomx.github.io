"""
detalle.py — Piezas chicas para los paquetes de cerca (Taller Códice Vivo, lote 2.8 «pasada de detalle»).

Sin fotos ni marcas: todo es geometría. Escritura «a mano» con una tipografía de trazos propia (letras de palo,
con un temblor leve y determinista), garabatos de nota, tornillos, ganchos, cuerda, chinchetas y el dibujo de banda
de una llanta. Cada función agrega a una comun.Pieza.
"""
import bmesh, random
from math import cos, sin, pi, atan2
from mathutils import Vector, Matrix

# Tipografía de trazos: caja de 0.6 × 1 (minúsculas con x-altura 0.6). Cada letra: lista de polilíneas.
_S = [(0.6, 0.85), (0.45, 1), (0.15, 1), (0, 0.85), (0, 0.62), (0.15, 0.5), (0.45, 0.5), (0.6, 0.38), (0.6, 0.15),
      (0.45, 0), (0.15, 0), (0, 0.15)]
_P = [(0, 0), (0, 1), (0.45, 1), (0.6, 0.85), (0.6, 0.62), (0.45, 0.5), (0, 0.5)]
_6 = [(0.55, 0.95), (0.3, 1), (0.1, 0.85), (0, 0.5), (0, 0.2), (0.15, 0), (0.45, 0), (0.6, 0.2), (0.6, 0.4),
      (0.45, 0.55), (0.15, 0.55), (0, 0.4)]
LETRAS = {
    "A": [[(0, 0), (0.3, 1), (0.6, 0)], [(0.1, 0.35), (0.5, 0.35)]],
    "B": [[(0, 0), (0, 1), (0.42, 1), (0.55, 0.88), (0.55, 0.62), (0.42, 0.5), (0, 0.5)],
          [(0.42, 0.5), (0.6, 0.38), (0.6, 0.12), (0.45, 0), (0, 0)]],
    "C": [[(0.6, 0.85), (0.45, 1), (0.15, 1), (0, 0.8), (0, 0.2), (0.15, 0), (0.45, 0), (0.6, 0.15)]],
    "D": [[(0, 0), (0, 1), (0.35, 1), (0.6, 0.75), (0.6, 0.25), (0.35, 0), (0, 0)]],
    "E": [[(0.6, 1), (0, 1), (0, 0), (0.6, 0)], [(0, 0.5), (0.45, 0.5)]],
    "F": [[(0.6, 1), (0, 1), (0, 0)], [(0, 0.5), (0.45, 0.5)]],
    "G": [[(0.6, 0.85), (0.45, 1), (0.15, 1), (0, 0.8), (0, 0.2), (0.15, 0), (0.45, 0), (0.6, 0.2), (0.6, 0.45),
           (0.35, 0.45)]],
    "H": [[(0, 0), (0, 1)], [(0.6, 0), (0.6, 1)], [(0, 0.5), (0.6, 0.5)]],
    "I": [[(0.3, 0), (0.3, 1)], [(0.1, 1), (0.5, 1)], [(0.1, 0), (0.5, 0)]],
    "L": [[(0, 1), (0, 0), (0.55, 0)]],
    "M": [[(0, 0), (0, 1), (0.3, 0.5), (0.6, 1), (0.6, 0)]],
    "N": [[(0, 0), (0, 1), (0.6, 0), (0.6, 1)]],
    "O": [[(0.15, 0), (0, 0.2), (0, 0.8), (0.15, 1), (0.45, 1), (0.6, 0.8), (0.6, 0.2), (0.45, 0), (0.15, 0)]],
    "P": [_P],
    "R": [_P, [(0.3, 0.5), (0.6, 0)]],
    "S": [_S],
    "T": [[(0, 1), (0.6, 1)], [(0.3, 1), (0.3, 0)]],
    "U": [[(0, 1), (0, 0.2), (0.15, 0), (0.45, 0), (0.6, 0.2), (0.6, 1)]],
    "V": [[(0, 1), (0.3, 0), (0.6, 1)]],
    "0": [[(0.15, 0), (0.02, 0.2), (0.02, 0.8), (0.15, 1), (0.45, 1), (0.58, 0.8), (0.58, 0.2), (0.45, 0), (0.15, 0)]],
    "1": [[(0.15, 0.8), (0.35, 1), (0.35, 0)], [(0.15, 0), (0.55, 0)]],
    "2": [[(0, 0.8), (0.15, 1), (0.45, 1), (0.6, 0.8), (0.6, 0.6), (0, 0), (0.6, 0)]],
    "3": [[(0, 0.85), (0.15, 1), (0.45, 1), (0.6, 0.85), (0.6, 0.62), (0.45, 0.5), (0.2, 0.5)],
          [(0.45, 0.5), (0.6, 0.38), (0.6, 0.15), (0.45, 0), (0.15, 0), (0, 0.15)]],
    "4": [[(0.45, 0), (0.45, 1), (0, 0.3), (0.6, 0.3)]],
    "5": [[(0.6, 1), (0.05, 1), (0, 0.55), (0.4, 0.6), (0.6, 0.4), (0.6, 0.15), (0.45, 0), (0.15, 0), (0, 0.15)]],
    "6": [_6],
    "7": [[(0, 1), (0.6, 1), (0.2, 0)]],
    "8": [[(0.3, 0.5), (0.08, 0.62), (0.08, 0.88), (0.3, 1), (0.52, 0.88), (0.52, 0.62), (0.3, 0.5), (0.04, 0.38),
           (0.04, 0.12), (0.3, 0), (0.56, 0.12), (0.56, 0.38), (0.3, 0.5)]],
    "9": [[(0.6 - x, 1 - y) for x, y in _6]],
    "m": [[(0, 0), (0, 0.6)], [(0, 0.45), (0.12, 0.6), (0.25, 0.6), (0.3, 0.45), (0.3, 0)],
          [(0.3, 0.45), (0.42, 0.6), (0.55, 0.6), (0.6, 0.45), (0.6, 0)]],
    "s": [[(x * 0.85, y * 0.6) for x, y in _S]],
    "g": [[(0.55, 0.5), (0.4, 0.6), (0.15, 0.6), (0, 0.45), (0, 0.3), (0.15, 0.15), (0.4, 0.15), (0.55, 0.3)],
          [(0.55, 0.6), (0.55, -0.15), (0.4, -0.3), (0.1, -0.3)]],
    "t": [[(0.25, 0.9), (0.25, 0.1), (0.35, 0), (0.5, 0.05)], [(0.05, 0.6), (0.5, 0.6)]],
    "v": [[(0, 0.6), (0.3, 0), (0.6, 0.6)]],
    "=": [[(0.05, 0.3), (0.55, 0.3)], [(0.05, 0.55), (0.55, 0.55)]],
    "·": [[(0.26, 0.42), (0.34, 0.42)]],
    "-": [[(0.1, 0.45), (0.5, 0.45)]],
    ".": [[(0.24, 0.0), (0.32, 0.0)]],
    "/": [[(0, 0), (0.6, 1)]],
    ":": [[(0.26, 0.15), (0.34, 0.15)], [(0.26, 0.55), (0.34, 0.55)]],
    "x": [[(0, 0), (0.6, 0.6)], [(0, 0.6), (0.6, 0)]],
}


def trazo(P, a, b, n, ancho, grosor, mat):
    """Trazo recto de a a b sobre un plano de normal n: caja de «ancho» en el plano y «grosor» hacia n."""
    a, b, n = Vector(a), Vector(b), Vector(n).normalized()
    d = b - a
    L = d.length
    if L < 1e-6:
        d, L = n.orthogonal(), 1e-4
    x = d.normalized()
    z = x.cross(n).normalized()
    tmp = bmesh.new()
    bmesh.ops.create_cube(tmp, size=1.0)
    m = (a + b) / 2 + n * grosor / 2
    for v in tmp.verts:
        v.co = m + x * v.co.x * (L + ancho * 0.6) + n * v.co.y * grosor + z * v.co.z * ancho
    for f in tmp.faces:
        f.material_index = P.mi(mat)
        f.smooth = False
    P._agregar(tmp)


def escribir(P, texto, origen, u, v, alto, mat, ancho=None, grosor=0.0012, temblor=0.06, semilla=0):
    """Escribe «texto» a mano: origen (abajo a la izquierda), u (a la derecha) y v (hacia arriba) en el plano."""
    rnd = random.Random(semilla)
    o, u, v = Vector(origen), Vector(u).normalized(), Vector(v).normalized()
    n = u.cross(v).normalized()
    ancho = ancho or alto * 0.11
    x = 0.0
    for ch in texto:
        if ch == " ":
            x += 0.55 * alto
            continue
        for linea in LETRAS.get(ch, LETRAS.get(ch.upper(), [])):
            pts = [o + u * (x + (px + rnd.uniform(-temblor, temblor) * 0.5) * alto)
                   + v * ((py + rnd.uniform(-temblor, temblor) * 0.5) * alto) for px, py in linea]
            for p0, p1 in zip(pts, pts[1:]):
                trazo(P, p0, p1, n, ancho, grosor, mat)
        x += 0.8 * alto + rnd.uniform(-0.04, 0.04) * alto
    return x


def garabato(P, origen, u, v, largo, alto, mat, semilla=0, grosor=0.0008):
    """Renglón de letra corrida ilegible (notas de lejos o de relleno)."""
    rnd = random.Random(semilla)
    o, u, v = Vector(origen), Vector(u).normalized(), Vector(v).normalized()
    n = u.cross(v).normalized()
    pts, x = [], 0.0
    while x < largo:
        pts.append(o + u * x + v * (alto * (0.5 + 0.5 * sin(x / alto * 5.3 + rnd.uniform(0, 2))) * rnd.uniform(0.4, 1)))
        x += alto * rnd.uniform(0.25, 0.45)
    for p0, p1 in zip(pts, pts[1:]):
        trazo(P, p0, p1, n, alto * 0.12, grosor, mat)


def tornillo_hex(P, c, n, r, alto, mat, giro=0.0):
    """Cabeza hexagonal de tornillo apoyada en c, mirando a n."""
    n = Vector(n).normalized()
    a = n.orthogonal().normalized()
    b = n.cross(a)
    tmp = bmesh.new()
    pts = [Vector(c) + (a * cos(giro + pi * k / 3) + b * sin(giro + pi * k / 3)) * r for k in range(6)]
    v0 = [tmp.verts.new(p) for p in pts]
    v1 = [tmp.verts.new(p + n * alto) for p in pts]
    f = tmp.faces.new(v1)
    f.material_index = P.mi(mat)
    for k in range(6):
        q = tmp.faces.new((v0[k], v0[(k + 1) % 6], v1[(k + 1) % 6], v1[k]))
        q.material_index = P.mi(mat)
    bmesh.ops.recalc_face_normals(tmp, faces=tmp.faces[:])
    P._agregar(tmp)


def chincheta(P, c, n, color, r=0.012):
    """Chincheta de plástico de color: cuerpo cónico y cabeza redonda (mirando a n)."""
    n = Vector(n).normalized()
    c = Vector(c)
    eje = "Y" if abs(n.y) > 0.5 else ("X" if abs(n.x) > 0.5 else "Z")
    s = 1 if (n.y if eje == "Y" else n.x if eje == "X" else n.z) > 0 else -1
    if eje == "Y" and s < 0:                                     # tronco eje Y crece hacia +y: arrancar adelante
        P.tronco(c + n * 0.016, r * 0.55, r * 0.75, 0.012, 10, color, eje="Y")
        P.esfera(c + n * 0.018, r, color, seg=10, anillos=6, escala=(1, 0.55, 1))
    else:
        P.tronco(c, r * 0.75, r * 0.55, 0.012, 10, color, eje=eje)
        P.esfera(c + n * 0.016, r, color, seg=10, anillos=6, escala=(1, 1, 0.55) if eje == "Z" else (0.55, 1, 1))


def gancho_j(P, c, mat, largo=0.07, alto=0.035, grosor=0.006):
    """Gancho de tablero perforado (sale del tablero hacia −y y se dobla hacia arriba)."""
    c = Vector(c)
    p1 = c + Vector((0, -largo, 0.008))
    p2 = p1 + Vector((0, -0.006, alto))
    P.viga(c, p1, grosor, grosor, mat)
    P.viga(p1 - Vector((0, 0.002, 0.002)), p2, grosor, grosor, mat)
    P.viga(c, c + Vector((0, 0, 0.022)), grosor, grosor * 0.8, mat)          # la pata que entra al agujero


def cuerda(P, puntos, r, mat, cerrada=True):
    """Cuerda: tubitos de 6 lados entre puntos (con la torsión no importa: es mecate)."""
    pts = [Vector(p) for p in puntos] + ([Vector(puntos[0])] if cerrada else [])
    for a, b in zip(pts, pts[1:]):
        d = b - a
        if d.length < 1e-5:
            continue
        P.viga(a, b + d.normalized() * r * 0.5, r * 2, r * 2, mat)


def banda_llanta(P, c, R, tubo, alto, mat, n=28, filas=2):
    """Dibujo de banda: tacos en la cara de rodamiento de una llanta acostada (eje Z, centro c)."""
    c = Vector(c)
    for k in range(n):
        for f in range(filas):
            a = 2 * pi * (k + 0.5 * f) / n
            z = c.z + (f - (filas - 1) / 2) * alto * 0.42
            r = R + tubo * 0.98
            p = Vector((c.x + r * cos(a), c.y + r * sin(a), z))
            t = Vector((-sin(a), cos(a), 0))
            P.viga(p - t * 0.022, p + t * 0.022 + Vector((0, 0, alto * 0.12)), 0.018, alto * 0.28, mat)
