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
import escala as E
importlib.reload(E)

# Lote 2.7 «escala de juguete»: cubierta de 8.5 cm con canto redondo de 3.5 cm, patas de 8 cm, objetos al 130 %.
CENTRO = E.BANCO
LARGO, FONDO, ALTO, G = 3.2, 0.8, 0.92, 0.085
K = E.JUGUETE


def construir(col):
    P = comun.Pieza()
    cx, cy = CENTRO
    x0, x1, y0, y1 = cx - LARGO / 2, cx + LARGO / 2, cy - FONDO / 2, cy + FONDO / 2
    P.rango(x0, x1, y0, y1, ALTO - G, ALTO, "madera", bisel=0.035, segmentos=4, mat_canto="madera_canto",
            mat_bisel="madera_bisel")
    zb = ALTO - G
    d = 0.1
    for x in (x0 + d, cx, x1 - d):                                            # 6 patas robustas
        for y in (y0 + d, y1 - d):
            P.rango(x - 0.04, x + 0.04, y - 0.04, y + 0.04, 0, zb, "metal_oscuro", bisel=0.015, sin_abajo=True)
    for z, h in ((zb - 0.07, 0.07), (0.15, 0.055)):                           # bastidor y travesaños
        for y in (y0 + d, y1 - d):
            P.rango(x0 + d, x1 - d, y - 0.025, y + 0.025, z, z + h, "metal_oscuro", bisel=0.008)
        for x in (x0 + d, x1 - d):
            P.rango(x - 0.025, x + 0.025, y0 + d, y1 - d, z, z + h, "metal_oscuro", bisel=0.008)
    P.rango(x0 + 0.12, x1 - 0.12, y0 + 0.12, y1 - 0.12, 0.205, 0.245, "madera_oscura", bisel=0.012,
            mat_canto="madera_canto")
    T = comun.Pieza()                         # lo de encima se arma a escala real y se agranda K sobre su base
    P_final, P = P, T
    # Tornillo de banco (a la izquierda, en el canto del frente).
    tx = x0 + 0.5
    P.rango(tx - 0.11, tx + 0.11, y0 + 0.02, y0 + 0.24, ALTO, ALTO + 0.03, "tornillo_banco", bisel=0.004)   # base
    P.rango(tx - 0.08, tx + 0.08, y0 + 0.10, y0 + 0.22, ALTO + 0.03, ALTO + 0.15, "tornillo_banco", bisel=0.005)  # mordaza fija
    P.rango(tx - 0.08, tx + 0.08, y0 - 0.02, y0 + 0.05, ALTO + 0.05, ALTO + 0.15, "tornillo_banco", bisel=0.005)  # móvil
    P.rango(tx - 0.075, tx + 0.075, y0 + 0.05, y0 + 0.10, ALTO + 0.13, ALTO + 0.15, "metal")                   # quijadas
    P.tronco((tx, y0 - 0.02, ALTO + 0.09), 0.012, 0.012, 0.20, 8, "metal", eje="Y")                            # husillo
    P.tronco((tx - 0.12, y0 - 0.05, ALTO + 0.09), 0.008, 0.008, 0.24, 8, "metal", eje="X")                     # palanca
    comun.incrustar(P_final, T, comun.en_punto((tx, y0 + 0.12, ALTO), K))
    # Caja de herramientas (roja) y dos botes.
    bx = cx + 0.7
    P.rango(bx - 0.26, bx + 0.26, cy - 0.12, cy + 0.12, ALTO, ALTO + 0.18, "caja_herr", bisel=0.008)
    P.rango(bx - 0.265, bx + 0.265, cy - 0.125, cy + 0.125, ALTO + 0.18, ALTO + 0.23, "caja_herr", bisel=0.01)
    P.rango(bx - 0.27, bx + 0.27, cy - 0.128, cy + 0.128, ALTO + 0.175, ALTO + 0.19, "metal_oscuro")          # bisagra
    for s in (-1, 1):
        P.rango(bx + s * 0.11 - 0.012, bx + s * 0.11 + 0.012, cy - 0.01, cy + 0.01, ALTO + 0.23, ALTO + 0.28, "metal_oscuro")
    P.rango(bx - 0.122, bx + 0.122, cy - 0.012, cy + 0.012, ALTO + 0.27, ALTO + 0.29, "metal_oscuro", bisel=0.005)  # asa
    for k, (dx, r, h, m) in enumerate(((0.5, 0.045, 0.14, "caja_azul"), (0.62, 0.035, 0.10, "advertencia"))):
        P.tronco((bx + dx, cy + 0.12, ALTO), r, r, h, 14, m)
        P.tronco((bx + dx, cy + 0.12, ALTO + h), r * 0.95, r * 0.95, 0.006, 14, "metal")
    comun.incrustar(P_final, T, comun.en_punto((bx, cy, ALTO), K))
    return {"fijo": [P_final.objeto("Banco", col)]}


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = comun.correr("Taller_banco", construir)
