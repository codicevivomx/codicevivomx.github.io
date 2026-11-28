"""
pizarron.py — Fuente de verdad del pizarrón verde con ruedas (Taller Códice Vivo, lote 2.3 «mobiliario»).

Solo la pieza (para revisarla):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/pizarron.py
La salida la hace rincon.py. En vivo (MCP de Blender) se ejecuta este mismo archivo.
Arma la escena «Taller_pizarron»; no toca otras escenas.

Pizarra verde de 1.95 × 1.1 m (de 0.8 a 1.9 m) con marco de aluminio sobre un bastidor de dos postes, patas y
4 ruedas, en x -1.9, z 0.5 de three (= y -0.5 de Blender), girado 20° para mirar hacia la entrada. Un par de
trazos de gis (v = g·t y una parábola de puntos).
"""
import bpy, os, sys, importlib
from math import radians, sin, cos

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

POS = E.PIZARRON[:2]                 # lote 2.7: escala.py
GIRO = radians(E.PIZARRON[2])        # la cara (+x local) mira a +x y un poco a −y (hacia la cámara)
ESCALA = 1.2                         # juguete: pizarrón al 120 % (con marco y ruedas gorditos)
W, H, Z0 = 1.95, 1.1, 0.8


def construir(col):
    P = comun.Pieza()
    hw = W / 2
    P.rango(-0.015, 0.015, -hw, hw, Z0, Z0 + H, "pizarra")
    e = 0.03
    for a, b, c, d in ((-hw - e, hw + e, Z0 - e, Z0), (-hw - e, hw + e, Z0 + H, Z0 + H + e),
                       (-hw - e, -hw, Z0, Z0 + H), (hw, hw + e, Z0, Z0 + H)):
        P.rango(-0.026, 0.026, a, b, c, d, "cromo", bisel=0.01)
    P.rango(0.015, 0.06, -0.7, 0.7, Z0 - 0.02, Z0, "cromo")                      # repisa del gis
    P.rango(0.03, 0.05, -0.4, -0.32, Z0, Z0 + 0.012, "gis")                       # gis
    for s in (-1, 1):                                                              # bastidor
        y = s * (hw + 0.06)
        P.rango(-0.025, 0.025, y - 0.025, y + 0.025, 0.1, Z0 + H + 0.1, "cercha", bisel=0.008)
        P.rango(-0.32, 0.32, y - 0.025, y + 0.025, 0.08, 0.13, "cercha", bisel=0.008)
        P.rango(-0.025, 0.025, y - 0.03, y + 0.03 * s, Z0 + H / 2 - 0.03, Z0 + H / 2 + 0.03, "metal_oscuro")  # perilla
        for x in (-0.3, 0.3):
            P.tronco((x, y - 0.03, 0.04), 0.04, 0.04, 0.06, 14, "tinta", eje="Y")   # rueda
    P.rango(-0.02, 0.02, -hw - 0.06, hw + 0.06, 0.22, 0.25, "cercha")                # travesaño
    # Gis: «v = g·t» y una parábola de puntos.
    xg = 0.017
    def trazo(y0, z0, y1, z1, a=0.008):
        P.viga((xg, y0, z0), (xg, y1, z1), 0.002, a, "gis")
    zb = Z0 + 0.8
    trazo(-0.75, zb + 0.08, -0.71, zb); trazo(-0.71, zb, -0.67, zb + 0.08)        # v
    trazo(-0.62, zb + 0.05, -0.55, zb + 0.05); trazo(-0.62, zb + 0.025, -0.55, zb + 0.025)   # =
    trazo(-0.48, zb + 0.08, -0.43, zb + 0.08); trazo(-0.48, zb + 0.08, -0.48, zb); trazo(-0.48, zb, -0.43, zb)
    trazo(-0.43, zb, -0.43, zb + 0.04); trazo(-0.45, zb + 0.04, -0.43, zb + 0.04)  # g
    trazo(-0.39, zb + 0.04, -0.385, zb + 0.04, 0.01)                              # ·
    trazo(-0.33, zb, -0.33, zb + 0.1); trazo(-0.36, zb + 0.07, -0.30, zb + 0.07)  # t
    for k in range(9):
        t = k / 8
        y, z = 0.05 + 0.75 * t, Z0 + 0.2 + 0.7 * (1 - (2 * t - 1) ** 2)
        P.tronco((xg - 0.001, y, z), 0.012, 0.012, 0.002, 8, "gis", eje="X")
    ob = P.objeto("Pizarron", col)
    ob.scale = (ESCALA, ESCALA, ESCALA)
    ob.location = (*POS, 0)
    ob.rotation_euler = (0, 0, GIRO)
    return {"fijo": [ob]}


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = comun.correr("Taller_pizarron", construir)
