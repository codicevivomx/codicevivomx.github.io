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
import detalle as D
importlib.reload(D)
import random

POS = E.PIZARRON[:2]                 # lote 2.7: escala.py
GIRO = radians(E.PIZARRON[2])        # la cara (+x local) mira a +x y un poco a −y (hacia la cámara)
ESCALA = 1.2                         # juguete: pizarrón al 120 % (con marco y ruedas gorditos)
W, H, Z0 = 1.95, 1.1, 0.8


def gis_de_cerca(P, hw, xg):
    """Lote 2.8: fórmula escrita a mano, diagrama de tramos (5, 15 y 25 m en cada segundo), gis, borrador y polvo."""
    up, der = (0, 0, 1), (0, 1, 0)                     # en la cara (+x local): arriba = z, derecha = +y
    zb = Z0 + 0.8
    D.escribir(P, "v = g·t", (xg, -0.78, zb), der, up, 0.085, "gis", ancho=0.008, grosor=0.0015, semilla=3)
    D.escribir(P, "g = 10 m/s", (xg, -0.78, zb - 0.13), der, up, 0.05, "gis", ancho=0.0055, grosor=0.0015, semilla=4)
    # Tramos de la caída: posiciones a 0, 1, 2 y 3 s (0, 5, 20 y 45 m), escala 1.1 cm por metro.
    ylin, ztop, k = -0.62, Z0 + 0.6, 0.0105
    D.trazo(P, (xg, ylin, ztop + 0.02), (xg, ylin, ztop - 45 * k - 0.02), (1, 0, 0), 0.005, 0.0015, "gis")
    for i, (c, tramo) in enumerate(((0, None), (5, 5), (20, 15), (45, 25))):
        z = ztop - c * k
        D.trazo(P, (xg, ylin - 0.025, z), (xg, ylin + 0.025, z), (1, 0, 0), 0.004, 0.0015, "gis")
        P.tronco((xg, ylin - 0.07, z), 0.014, 0.014, 0.0015, 12, "gis", eje="X")                      # la bolita
        D.escribir(P, f"{i} s", (xg, ylin - 0.2, z - 0.015), der, up, 0.03, "gis", ancho=0.004, grosor=0.0015,
                   semilla=10 + i)
        if tramo:
            zm = ztop - (c - tramo / 2) * k
            D.trazo(P, (xg, ylin + 0.05, z + tramo * k - 0.005), (xg, ylin + 0.065, zm), (1, 0, 0), 0.0035, 0.0015, "gis")
            D.trazo(P, (xg, ylin + 0.065, zm), (xg, ylin + 0.05, z + 0.005), (1, 0, 0), 0.0035, 0.0015, "gis")
            D.escribir(P, f"{tramo} m", (xg, ylin + 0.085, zm - 0.018), der, up, 0.038, "gis", ancho=0.0045,
                       grosor=0.0015, semilla=20 + i)
    # Repisa: tres gises (blanco, amarillo, rosa), borrador de madera con fieltro y polvo.
    for j, (y, m, lg) in enumerate(((-0.42, "gis", 0.07), (-0.3, "nota_amarilla", 0.05), (-0.22, "nota_coral", 0.035))):
        P.tronco((0.035, y, Z0 + 0.006), 0.0055, 0.0055, lg, 8, m, eje="Y")
    P.rango(0.022, 0.058, 0.22, 0.36, Z0, Z0 + 0.012, "fieltro", bisel=0.002)
    P.rango(0.022, 0.058, 0.22, 0.36, Z0 + 0.012, Z0 + 0.036, "madera_bisel", bisel=0.006)
    rnd = random.Random(9)
    for k_p in range(14):                                           # polvo en la repisa y abajo de lo escrito
        y = rnd.uniform(-0.65, 0.65)
        P.rango(0.016, 0.055, y, y + rnd.uniform(0.03, 0.09), Z0 + 0.0004, Z0 + 0.0009, "polvo_gis")
    for k_p in range(6):                                            # borrones: apenas más claros que la pizarra
        y, z = rnd.uniform(-0.8, -0.1), rnd.uniform(Z0 + 0.05, Z0 + 0.25)
        P.rango(0.0152, 0.0156, y, y + rnd.uniform(0.06, 0.16), z, z + rnd.uniform(0.02, 0.05), "pizarra_polvo")


def construir(col, detalle=False):
    """detalle=True (lote 2.8, paquete «pizarron»): escritura a mano, diagrama, gis, borrador y polvo.
    Marco y repisa de aluminio en las dos versiones."""
    P = comun.Pieza()
    hw = W / 2
    P.rango(-0.015, 0.015, -hw, hw, Z0, Z0 + H, "pizarra")
    e = 0.03
    for a, b, c, d in ((-hw - e, hw + e, Z0 - e, Z0), (-hw - e, hw + e, Z0 + H, Z0 + H + e),
                       (-hw - e, -hw, Z0, Z0 + H), (hw, hw + e, Z0, Z0 + H)):
        P.rango(-0.026, 0.026, a, b, c, d, "aluminio", bisel=0.01, segmentos=2 if detalle else 1)
    if detalle:                                                                    # ceja interior del perfil
        for a, b, c, d in ((-hw, hw, Z0, Z0 + 0.008), (-hw, hw, Z0 + H - 0.008, Z0 + H),
                           (-hw, -hw + 0.008, Z0, Z0 + H), (hw - 0.008, hw, Z0, Z0 + H)):
            P.rango(0.015, 0.019, a, b, c, d, "metal_oscuro")
    P.rango(0.015, 0.06, -0.7, 0.7, Z0 - 0.02, Z0, "aluminio", bisel=0.004)          # repisa del gis
    if not detalle:
        P.rango(0.03, 0.05, -0.4, -0.32, Z0, Z0 + 0.012, "gis")                   # gis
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
    if detalle:
        gis_de_cerca(P, hw, xg)
    else:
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
