"""
tapanco-estantes.py — Fuente de verdad de los estantes del tapanco (Taller Códice Vivo, lote 2.3 «mobiliario»).

Solo la pieza (para revisarla):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/tapanco-estantes.py
La salida la hace rincon.py (el estante va al mobiliario; la manta a lonas.glb). En vivo se ejecuta este archivo.
Arma la escena «Taller_tapanco»; no toca otras escenas.

Sobre el piso del tapanco (2.1 m):
  · Estante de libros contra el muro del fondo: x -4.9, z -2.75 de three (= y 2.75), 2.1 × 1.0 × 0.38 m,
    3 tablas con libros de colores (algunos recargados).
  · Estante de historia (próximamente) contra el muro corto en x -5.75, z -1.0 (= y 1.0), con una manta encima.
"""
import bpy, os, sys, importlib, random
from mathutils import Vector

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
import detalle as D
importlib.reload(D)

PISO = E.TAPANCO[4]                               # lote 2.7: escala.py
LIBROS = (*E.LIBROS, 1.6, 0.85, 0.42)             # x, y del centro, ancho (x), alto, fondo (y)
HISTORIA = (*E.HISTORIA, 0.42, 1.0, 0.95)         # x, y del centro, fondo (x), ancho (y), alto
COLORES = [f"libro_{k}" for k in range(1, 9)]
TITULOS = ["FISICA", "CALCULO", "HISTORIA", "MAPAS", "ATLAS", "POEMAS", "CUENTOS", "OPTICA", "MOTORES", "SUELOS"]
BANQUITO = (-3.72, 1.7)                           # banquito de madera en el tapanco (las dos versiones)


def lomo(P, x, a, yf, z, alto, k):
    """De cerca: franjas en el lomo y, en los anchos, el título escrito de abajo hacia arriba."""
    r2 = random.Random(1000 + k)
    m = r2.choice(("oro", "papel"))
    for zz in (z + alto * 0.1, z + alto * 0.86):
        P.rango(x + 0.002, x + a - 0.002, yf - 0.0012, yf, zz, zz + 0.006, m)
    if a > 0.045 and r2.random() < 0.55:
        t = r2.choice(TITULOS)
        letra = min(a * 0.5, 0.02, (alto * 0.62) / (len(t) * 0.8))
        D.escribir(P, t, (x + a / 2 + letra / 2, yf - 0.0011, z + alto * 0.2), (0, 0, 1), (-1, 0, 0), letra, m,
                   grosor=0.0005, semilla=k)


def sujetalibros(P, x, y1, z):
    """Sujetalibros de lámina doblada en L."""
    P.rango(x, x + 0.06, y1 - 0.15, y1 - 0.04, z, z + 0.003, "acero_gastado")
    P.rango(x, x + 0.003, y1 - 0.15, y1 - 0.04, z, z + 0.13, "acero_gastado", bisel=0.001)


def lampara_lectura(P, x, y, z):
    """Lámpara de lectura de brazo, sobre el estante (base, dos tramos, pantalla cónica)."""
    P.tronco((x, y, z), 0.055, 0.05, 0.02, 20, "caja_azul")
    a, b, c = Vector((x, y, z + 0.02)), Vector((x + 0.06, y - 0.02, z + 0.24)), Vector((x + 0.17, y - 0.05, z + 0.3))
    P.viga(a, b, 0.012, 0.012, "metal")
    P.viga(b, c, 0.012, 0.012, "metal")
    P.esfera(b, 0.014, "metal_oscuro", seg=8, anillos=5)
    P.tronco((c.x, c.y, c.z - 0.075), 0.06, 0.025, 0.075, 20, "caja_azul", tapa0=False)
    P.esfera((c.x, c.y, c.z - 0.06), 0.022, "foco", seg=8, anillos=6)


def banquito(P, detalle):
    """Banquito de madera de patas abiertas (asiento a 38 cm)."""
    x, y = BANQUITO
    z = PISO + 0.38
    P.rango(x - 0.17, x + 0.17, y - 0.17, y + 0.17, z - 0.04, z, "madera", bisel=0.015, segmentos=2 if detalle else 1,
            mat_canto="madera_canto", mat_bisel="madera_bisel")
    for sx in (-1, 1):
        for sy in (-1, 1):
            P.viga((x + sx * 0.12, y + sy * 0.12, z - 0.04), (x + sx * 0.17, y + sy * 0.17, PISO), 0.035, 0.035,
                   "madera_canto", bisel=0.006)
    for sx, sy, ex, ey in ((-1, -1, 1, -1), (-1, 1, 1, 1), (-1, -1, -1, 1), (1, -1, 1, 1)):
        P.viga((x + sx * 0.145, y + sy * 0.145, PISO + 0.14), (x + ex * 0.145, y + ey * 0.145, PISO + 0.14), 0.02, 0.02,
               "madera_canto")


def estante_libros(P, detalle=False):
    rnd = random.Random(5)
    n_libro = 0
    cx, cy, w, h, f = LIBROS
    x0, x1, y0, y1 = cx - w / 2, cx + w / 2, cy - f / 2, cy + f / 2
    for x in (x0, x1 - 0.04):
        P.rango(x, x + 0.04, y0, y1, PISO, PISO + h, "madera", mat_canto="madera_canto", bisel=0.012)
    P.rango(x0, x1, y1 - 0.01, y1, PISO, PISO + h, "madera_canto", sin=("+y",))           # fondo
    tablas = [PISO + 0.04, PISO + 0.32, PISO + 0.6, PISO + h - 0.035]
    for z in tablas:
        P.rango(x0 + 0.04, x1 - 0.04, y0, y1 - 0.01, z - 0.035, z, "madera", mat_canto="madera_canto", bisel=0.01)
    for z, z_sig in zip(tablas[:3], tablas[1:]):
        x = x0 + 0.04
        while x < x1 - 0.12:
            if rnd.random() < 0.07:                                                       # hueco
                x += 0.12
                continue
            a = rnd.uniform(0.03, 0.062)
            alto = rnd.uniform(0.17, min(0.235, z_sig - z - 0.045))
            fondo = rnd.uniform(0.22, 0.3)
            P.rango(x, x + a, y1 - 0.03 - fondo, y1 - 0.03, z, z + alto, rnd.choice(COLORES), sin=("-z", "+y"))
            if detalle:
                lomo(P, x, a, y1 - 0.03 - fondo, z, alto, n_libro)
            n_libro += 1
            x += a + 0.002
        if rnd.random() < 0.8:                                                           # uno recargado
            P.viga((x + 0.005, y1 - 0.16, z), (x + 0.1, y1 - 0.16, z + 0.2), 0.24, 0.045, rnd.choice(COLORES))
            if detalle and x + 0.2 < x1 - 0.04:
                sujetalibros(P, x + 0.13, y1, z)
        elif detalle:
            sujetalibros(P, x + 0.005, y1, z)
    if detalle:
        lampara_lectura(P, x1 - 0.25, y0 + 0.14, PISO + h)


def estante_historia(P):
    cx, cy, f, w, h = HISTORIA
    x0, x1, y0, y1 = cx - f / 2, cx + f / 2, cy - w / 2, cy + w / 2
    P.rango(x0, x1, y0, y1, PISO, PISO + h, "madera_oscura", mat_canto="madera_canto", bisel=0.03)
    return (x0, x1, y0, y1, PISO + h)


def construir(col, detalle=False):
    """detalle=True (lote 2.8, paquete «biblioteca»): lomos con títulos, sujetalibros, lámpara de lectura y manta con
    pliegues más hondos. El banquito va en las dos versiones."""
    P = comun.Pieza()
    L = comun.Pieza()
    estante_libros(P, detalle)
    banquito(P, detalle)
    x0, x1, y0, y1, zt = estante_historia(P)
    if detalle:
        L.lona(x0, x1, y0, y1, zt + 0.03, PISO + 0.25, "manta", holgura=0.04, cortes=12, semilla=3, pliegue=0.022)   # +3 cm: los pliegues hondos no deben dejar asomar la tapa
    else:
        L.lona(x0, x1, y0, y1, zt, PISO + 0.25, "manta", holgura=0.03, cortes=4, semilla=3)
    return {"fijo": [P.objeto("Estantes_tapanco", col)], "lonas": [comun.marcar(L.objeto("Manta_historia", col), 1)]}


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = comun.correr("Taller_tapanco", construir)
