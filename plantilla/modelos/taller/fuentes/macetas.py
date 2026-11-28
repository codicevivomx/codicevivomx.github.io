"""
macetas.py — Fuente de verdad de las macetas del alféizar (Taller Códice Vivo, lotes 2.3, 2.7 y 2.8).

Solo la pieza (para revisarla):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/macetas.py
La salida la hace rincon.py (lejos: mobiliario.glb; cerca: detalle-<zona>.glb). Arma la escena «Taller_macetas».

Tres macetas de barro en los alféizares (escala.MACETAS), al 130 % (escala de juguete): maceta con borde, plato y
tierra, y una planta real en cada una:
  · suculenta en roseta (hojas carnosas en espiral),
  · cactus de costillas con espinas y una flor coral,
  · sansevieria (lengua de suegra) de hojas largas con borde amarillo.
construir(col, detalle=False): detalle=True es la versión de cerca (más lados, espinas, bordes de hoja); la de lejos
es la misma planta con menos caras. Cada planta es un objeto suelto «planta_k» (pivote en su base: base_planta(x)),
con la misma posición en las dos versiones. Cada objeto lleva su zona (ob["zona"]: escala.ZONA_MACETA).
"""
import bpy, bmesh, os, sys, importlib, random
from math import radians, sin, cos, pi
from mathutils import Vector, Matrix

sys.dont_write_bytecode = True
try:
    AQUI = os.path.dirname(os.path.abspath(__file__))
except NameError:
    AQUI = os.getcwd()
if AQUI not in sys.path:
    sys.path.insert(0, AQUI)
import comun
importlib.reload(comun)
import escala as E
importlib.reload(E)

Z_ALFEIZAR, Y = E.V_ALFEIZAR, E.Y1 - 0.06
MACETAS = E.MACETAS
K = E.JUGUETE
GRUPO_PLANTA = 20                    # atributo «grupo»: planta_k lleva GRUPO_PLANTA + k (rincon.py la separa)
PLATO, ALTO_MACETA = 0.012, 0.085    # medidas reales (m) antes de agrandar K


def base_planta(x):
    """Pivote de la planta: centro de la tierra (ya agrandada K)."""
    return (x, Y, Z_ALFEIZAR + (PLATO + ALTO_MACETA) * K)


def hoja(P, base, direccion, largo, ancho, grueso, mat, seg=8):
    """Hoja carnosa: elipsoide alargado desde «base» en «direccion»."""
    d = Vector(direccion).normalized()
    tmp = bmesh.new()
    bmesh.ops.create_uvsphere(tmp, u_segments=seg, v_segments=max(4, seg // 2 + 1), radius=0.5)
    R = d.to_track_quat("X", "Z").to_matrix().to_4x4()
    M = Matrix.Translation(Vector(base) + d * largo * 0.5) @ R @ Matrix.Diagonal((largo, ancho, grueso, 1))
    tmp.transform(M)
    for f in tmp.faces:
        f.material_index = P.mi(mat)
        f.smooth = True
    P._agregar(tmp)


def maceta(P, x, detalle):
    n = 24 if detalle else 12
    z = Z_ALFEIZAR
    P.tronco((x, Y, z), 0.058, 0.062, PLATO, n, "barro_oscuro", tapa0=False)                    # plato
    P.tronco((x, Y, z + PLATO * 0.7), 0.054, 0.054, 0.002, n, "barro_oscuro", tapa0=False)       # fondo del plato
    z += PLATO
    P.tronco((x, Y, z), 0.036, 0.048, ALTO_MACETA - 0.016, n, "terracota", tapa0=False, tapa1=False)
    P.tronco((x, Y, z + ALTO_MACETA - 0.018), 0.054, 0.054, 0.018, n, "terracota", tapa0=False)  # borde
    if detalle:
        P.toro((x, Y, z + ALTO_MACETA), 0.052, 0.0035, "terracota", n=n, m=6)                     # labio redondo
    P.tronco((x, Y, z + ALTO_MACETA - 0.004), 0.048, 0.048, 0.002, n, "tierra", tapa0=False)
    if detalle:                                                                                   # terrones
        rnd = random.Random(int(x * 100))
        for k in range(7):
            a, r = rnd.uniform(0, 2 * pi), rnd.uniform(0.01, 0.04)
            P.esfera((x + r * cos(a), Y + r * sin(a), z + ALTO_MACETA - 0.002), 0.005, "tierra", seg=6, anillos=4,
                     escala=(1, 1, 0.5))


def suculenta(Q, x, zt, detalle):
    anillos = [(0.0, 7, 0.042, 25), (0.4, 7, 0.034, 45), (0.8, 5, 0.024, 65)] if detalle else [(0.0, 6, 0.04, 35)]
    for k, (desfase, n, largo, inclin) in enumerate(anillos):
        for i in range(n):
            a = 2 * pi * (i + desfase) / n
            d = Vector((cos(a) * cos(radians(inclin)), sin(a) * cos(radians(inclin)), sin(radians(inclin))))
            hoja(Q, (x, Y, zt + 0.004 + k * 0.006), d, largo, largo * 0.5, largo * 0.22,
                 "hoja_clara" if k % 2 == 0 else "hoja", seg=8 if detalle else 6)


def cactus(Q, x, zt, detalle):
    """Columna de 8 costillas con cúpula; dos brazos; espinas y flor coral."""
    costillas = 8
    n = costillas * (4 if detalle else 2)
    pisos = 8 if detalle else 4
    def columna(cx, cy, z0, alto, r, inclina=0.0):
        tmp = bmesh.new()
        anillos = []
        for j in range(pisos + 1):
            t = j / pisos
            rr = r * (1 - 0.35 * t ** 4)                                     # cúpula al final
            zz = z0 + alto * t
            anillos.append([tmp.verts.new((cx + inclina * t * alto + rr * (1 + 0.13 * cos(costillas * 2 * pi * i / n)) * cos(2 * pi * i / n),
                                            cy + rr * (1 + 0.13 * cos(costillas * 2 * pi * i / n)) * sin(2 * pi * i / n), zz))
                            for i in range(n)])
        tope = tmp.verts.new((cx + inclina * alto, cy, z0 + alto + r * 0.25))
        for j in range(pisos):
            for i in range(n):
                f = tmp.faces.new((anillos[j][i], anillos[j][(i + 1) % n], anillos[j + 1][(i + 1) % n], anillos[j + 1][i]))
                f.material_index = Q.mi("hoja_oscura")
                f.smooth = True
        for i in range(n):
            f = tmp.faces.new((anillos[-1][i], anillos[-1][(i + 1) % n], tope))
            f.material_index = Q.mi("hoja_oscura")
            f.smooth = True
        Q._agregar(tmp)
        if detalle:                                                          # espinas en las costillas
            for j in range(1, pisos):
                t = j / pisos
                for c in range(costillas):
                    a = 2 * pi * (c + 0.5 * (j % 2)) / costillas
                    rr = r * (1 - 0.35 * t ** 4) * 1.13
                    p = Vector((cx + inclina * t * alto + rr * cos(a), cy + rr * sin(a), z0 + alto * t))
                    d = Vector((cos(a), sin(a), 0.35)).normalized()
                    Q.viga(p, p + d * 0.007, 0.0009, 0.0009, "espina")
    columna(x, Y, zt, 0.13, 0.027)
    columna(x + 0.026, Y, zt + 0.05, 0.05, 0.012, inclina=0.25)
    columna(x - 0.027, Y, zt + 0.07, 0.04, 0.011, inclina=-0.25)
    # Flor coral en la punta.
    zf = zt + 0.13 + 0.008
    for i in range(6 if detalle else 4):
        a = 2 * pi * i / (6 if detalle else 4)
        hoja(Q, (x, Y, zf), (cos(a), sin(a), 0.8), 0.016, 0.008, 0.003, "coral", seg=6)
    Q.esfera((x, Y, zf + 0.006), 0.004, "advertencia", seg=6, anillos=4)


def sansevieria(Q, x, zt, detalle):
    """Hojas largas en abanico, un poco curvas y con punta; borde amarillo en la versión de cerca."""
    rnd = random.Random(7)
    hojas = 7 if detalle else 5
    pisos = 6 if detalle else 3
    for k in range(hojas):
        a = 2 * pi * k / hojas + rnd.uniform(-0.2, 0.2)
        alto = rnd.uniform(0.17, 0.23)
        ancho = rnd.uniform(0.018, 0.024)
        ab = (cos(a), sin(a))
        lado = Vector((-ab[1], ab[0], 0))
        tmp = bmesh.new()
        izq, der = [], []
        for j in range(pisos + 1):
            t = j / pisos
            w = ancho * (1 - t ** 2.2) * (0.6 + 0.4 * sin(pi * min(t * 1.3, 1)))
            c = Vector((x + ab[0] * (0.006 + 0.03 * t ** 1.6), Y + ab[1] * (0.006 + 0.03 * t ** 1.6), zt + alto * t))
            izq.append(tmp.verts.new(c - lado * w))
            der.append(tmp.verts.new(c + lado * w))
        for j in range(pisos):
            f = tmp.faces.new((izq[j], der[j], der[j + 1], izq[j + 1]))
            f.material_index = Q.mi("hoja_oscura" if k % 2 else "hoja")
            f.smooth = True
        orillas = [[v.co.copy() for v in izq], [v.co.copy() for v in der]]
        Q._agregar(tmp)
        if detalle:                                                          # borde amarillo (las dos orillas)
            for s in orillas:
                for j in range(pisos - 1):
                    Q.viga(s[j], s[j + 1], 0.0015, 0.002, "sanse_borde")


PLANTAS = {"suculenta": suculenta, "cactus": cactus, "sansevieria": sansevieria}


def construir(col, detalle=False):
    obs = []
    for k, (x, tipo) in enumerate(MACETAS, start=1):
        zona = E.ZONA_MACETA[k - 1]
        T, Q = comun.Pieza(), comun.Pieza()
        maceta(T, x, detalle)
        PLANTAS[tipo](Q, x, Z_ALFEIZAR + PLATO + ALTO_MACETA, detalle)
        Tk, Qk = comun.Pieza(), comun.Pieza()
        comun.incrustar(Tk, T, comun.en_punto((x, Y, Z_ALFEIZAR), K))
        comun.incrustar(Qk, Q, comun.en_punto((x, Y, Z_ALFEIZAR), K))
        m = Tk.objeto(f"Maceta_{k}", col)
        m["zona"] = zona
        p = comun.marcar(Qk.objeto(f"planta_{k}", col), GRUPO_PLANTA + k)
        p["zona"] = zona
        obs += [m, p]
    return {"fijo": obs}


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = comun.correr("Taller_macetas", construir)
