"""
banco.py — Fuente de verdad del banco corrido de trabajo (Taller Códice Vivo, lote 2.3 «mobiliario»).

Solo la pieza (para revisarla):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/banco.py
La salida la hace rincon.py (mobiliario.glb, horneado). En vivo (MCP de Blender) se ejecuta este mismo archivo.
Arma la escena «Taller_banco»; no toca otras escenas.

Banco contra el muro del fondo: centro en x 0, z -2.6 de three (= y 2.6 de Blender), 3.75 × 0.68 m, 0.9 m de
alto. Cubierta de madera con canto redondo, estructura de tubo metálico (6 patas, bastidor y entrepaño bajo).
Encima: tornillo de banco, caja de herramientas y dos botes.
"""
import bpy, os, sys, importlib

sys.dont_write_bytecode = True
try:
    AQUI = os.path.dirname(os.path.abspath(__file__))
except NameError:
    AQUI = os.getcwd()
if AQUI not in sys.path:
    sys.path.insert(0, AQUI)
import comun
importlib.reload(comun)

CENTRO = (0.0, 2.6)
LARGO, FONDO, ALTO, G = 3.75, 0.68, 0.90, 0.05


def construir(col):
    P = comun.Pieza()
    cx, cy = CENTRO
    x0, x1, y0, y1 = cx - LARGO / 2, cx + LARGO / 2, cy - FONDO / 2, cy + FONDO / 2
    P.rango(x0, x1, y0, y1, ALTO - G, ALTO, "madera", bisel=0.012, segmentos=2, mat_canto="madera_canto",
            mat_bisel="madera_bisel")
    zb = ALTO - G
    for x in (x0 + 0.06, cx, x1 - 0.06):                                      # 6 patas
        for y in (y0 + 0.06, y1 - 0.06):
            P.rango(x - 0.025, x + 0.025, y - 0.025, y + 0.025, 0, zb, "metal_oscuro", bisel=0.003, sin_abajo=True)
    for z, h in ((zb - 0.05, 0.05), (0.15, 0.04)):                             # bastidor y travesaños
        for y in (y0 + 0.06, y1 - 0.06):
            P.rango(x0 + 0.06, x1 - 0.06, y - 0.015, y + 0.015, z, z + h, "metal_oscuro", bisel=0.003)
        for x in (x0 + 0.06, x1 - 0.06):
            P.rango(x - 0.015, x + 0.015, y0 + 0.06, y1 - 0.06, z, z + h, "metal_oscuro", bisel=0.003)
    P.rango(x0 + 0.08, x1 - 0.08, y0 + 0.08, y1 - 0.08, 0.19, 0.215, "madera_oscura", mat_canto="madera_canto")
    # Tornillo de banco (a la izquierda, en el canto del frente).
    tx = x0 + 0.45
    P.rango(tx - 0.11, tx + 0.11, y0 + 0.02, y0 + 0.24, ALTO, ALTO + 0.03, "tornillo_banco", bisel=0.004)   # base
    P.rango(tx - 0.08, tx + 0.08, y0 + 0.10, y0 + 0.22, ALTO + 0.03, ALTO + 0.15, "tornillo_banco", bisel=0.005)  # mordaza fija
    P.rango(tx - 0.08, tx + 0.08, y0 - 0.02, y0 + 0.05, ALTO + 0.05, ALTO + 0.15, "tornillo_banco", bisel=0.005)  # móvil
    P.rango(tx - 0.075, tx + 0.075, y0 + 0.05, y0 + 0.10, ALTO + 0.13, ALTO + 0.15, "metal")                   # quijadas
    P.tronco((tx, y0 - 0.02, ALTO + 0.09), 0.012, 0.012, 0.20, 8, "metal", eje="Y")                            # husillo
    P.tronco((tx - 0.12, y0 - 0.05, ALTO + 0.09), 0.008, 0.008, 0.24, 8, "metal", eje="X")                     # palanca
    # Caja de herramientas (roja) y dos botes.
    bx = cx + 0.95
    P.rango(bx - 0.26, bx + 0.26, cy - 0.12, cy + 0.12, ALTO, ALTO + 0.18, "caja_herr", bisel=0.008)
    P.rango(bx - 0.265, bx + 0.265, cy - 0.125, cy + 0.125, ALTO + 0.18, ALTO + 0.23, "caja_herr", bisel=0.01)
    P.rango(bx - 0.27, bx + 0.27, cy - 0.128, cy + 0.128, ALTO + 0.175, ALTO + 0.19, "metal_oscuro")          # bisagra
    for s in (-1, 1):
        P.rango(bx + s * 0.11 - 0.012, bx + s * 0.11 + 0.012, cy - 0.01, cy + 0.01, ALTO + 0.23, ALTO + 0.28, "metal_oscuro")
    P.rango(bx - 0.122, bx + 0.122, cy - 0.012, cy + 0.012, ALTO + 0.27, ALTO + 0.29, "metal_oscuro", bisel=0.005)  # asa
    for k, (dx, r, h, m) in enumerate(((0.55, 0.045, 0.14, "caja_azul"), (0.68, 0.035, 0.10, "advertencia"))):
        P.tronco((bx + dx, cy + 0.12, ALTO), r, r, h, 14, m)
        P.tronco((bx + dx, cy + 0.12, ALTO + h), r * 0.95, r * 0.95, 0.006, 14, "metal")
    return {"fijo": [P.objeto("Banco", col)]}


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = comun.correr("Taller_banco", construir)
