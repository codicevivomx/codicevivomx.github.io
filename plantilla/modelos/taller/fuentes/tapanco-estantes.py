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

PISO = E.TAPANCO[4]                               # lote 2.7: escala.py
LIBROS = (*E.LIBROS, 1.6, 0.85, 0.42)             # x, y del centro, ancho (x), alto, fondo (y)
HISTORIA = (*E.HISTORIA, 0.42, 1.0, 0.95)         # x, y del centro, fondo (x), ancho (y), alto
COLORES = [f"libro_{k}" for k in range(1, 9)]


def estante_libros(P):
    rnd = random.Random(5)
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
            x += a + 0.002
        if rnd.random() < 0.8:                                                           # uno recargado
            P.viga((x + 0.005, y1 - 0.16, z), (x + 0.1, y1 - 0.16, z + 0.2), 0.24, 0.045, rnd.choice(COLORES))


def estante_historia(P):
    cx, cy, f, w, h = HISTORIA
    x0, x1, y0, y1 = cx - f / 2, cx + f / 2, cy - w / 2, cy + w / 2
    P.rango(x0, x1, y0, y1, PISO, PISO + h, "madera_oscura", mat_canto="madera_canto", bisel=0.03)
    return (x0, x1, y0, y1, PISO + h)


def construir(col):
    P = comun.Pieza()
    L = comun.Pieza()
    estante_libros(P)
    x0, x1, y0, y1, zt = estante_historia(P)
    L.lona(x0, x1, y0, y1, zt, PISO + 0.25, "manta", holgura=0.03, cortes=4, semilla=3)
    return {"fijo": [P.objeto("Estantes_tapanco", col)], "lonas": [comun.marcar(L.objeto("Manta_historia", col), 1)]}


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = comun.correr("Taller_tapanco", construir)
