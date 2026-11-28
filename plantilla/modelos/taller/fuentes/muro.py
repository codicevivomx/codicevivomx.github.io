"""
muro.py — Fuente de verdad de lo que va colgado en el muro del fondo: corcho de progreso y tablero eléctrico
(Taller Códice Vivo, lote 2.3 «mobiliario»).

Solo la pieza (para revisarla):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/muro.py
La salida la hace rincon.py. En vivo (MCP de Blender) se ejecuta este mismo archivo.
Arma la escena «Taller_muro»; no toca otras escenas.

  · Corcho de progreso: x 4.65, centro a 1.65 m, 1.5 × 1.0 m, marco de madera, 3 notas y chinches. La textura
    del corcho sale en el horneado (pase de variación, color «corcho»).
  · Tablero eléctrico (siembra): caja de breakers en x 3.15, centro a 1.4 m, con 3 tubos conduit que suben
    hasta el remate del muro (3.4 m), por la izquierda de la ventana.
Muro del fondo en y = 3 de Blender (= z −3 de three).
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

Y = E.Y1                                  # lote 2.7: escala.py
CORCHO = (*E.CORCHO, 1.25, 0.95)          # x, z del centro, ancho, alto
BREAKERS = (*E.BREAKERS, 0.5, 0.66)
NOTAS = [(-0.36, 0.17, 0.25, 0.22, -6, "nota_amarilla", "coral"), (0.06, 0.2, 0.27, 0.2, 4, "nota_menta", "caja_azul"),
         (0.34, -0.17, 0.29, 0.25, -3, "nota_coral", "advertencia")]   # dx, dz, ancho, alto, giro°, papel, chinche


def corcho(P):
    cx, cz, w, h = CORCHO
    P.rango(cx - w / 2, cx + w / 2, Y - 0.02, Y, cz - h / 2, cz + h / 2, "corcho", sin=("+y",))
    e = 0.055
    for a, b, c, d in ((cx - w / 2 - e, cx + w / 2 + e, cz - h / 2 - e, cz - h / 2),
                       (cx - w / 2 - e, cx + w / 2 + e, cz + h / 2, cz + h / 2 + e),
                       (cx - w / 2 - e, cx - w / 2, cz - h / 2, cz + h / 2), (cx + w / 2, cx + w / 2 + e, cz - h / 2, cz + h / 2)):
        P.rango(a, b, Y - 0.04, Y, c, d, "madera", mat_canto="madera_canto", bisel=0.015, sin=("+y",))
    yn = Y - 0.022
    for dx, dz, nw, nh, giro, papel, chinche in NOTAS:
        x, z = cx + dx, cz + dz
        g = radians(giro)
        p0 = (x - nw / 2 * cos(g), yn, z - nw / 2 * sin(g))
        p1 = (x + nw / 2 * cos(g), yn, z + nw / 2 * sin(g))
        P.viga(p0, p1, 0.002, nh, papel)
        for k in range(3):                                                         # renglones escritos
            off = nh * (0.18 - 0.16 * k)
            q0 = (p0[0] + 0.03 * cos(g) - off * sin(g), yn - 0.0012, p0[2] + 0.03 * sin(g) + off * cos(g))
            q1 = (p1[0] - 0.05 * cos(g) - off * sin(g), yn - 0.0012, p1[2] - 0.05 * sin(g) + off * cos(g))
            P.viga(q0, q1, 0.0005, 0.006, "tinta")
        top = (x - nh * 0.4 * sin(g), z + nh * 0.4 * cos(g))
        P.tronco((top[0], yn - 0.014, top[1]), 0.013, 0.013, 0.012, 12, chinche, eje="Y")


def breakers(P):
    cx, cz, w, h = BREAKERS
    P.rango(cx - w / 2, cx + w / 2, Y - 0.13, Y, cz - h / 2, cz + h / 2, "lamina", bisel=0.02, sin=("+y",))
    P.rango(cx - w / 2 + 0.02, cx + w / 2 - 0.02, Y - 0.115, Y - 0.11, cz - h / 2 + 0.02, cz + h / 2 - 0.02, "gris")  # puerta
    P.rango(cx + w / 2 - 0.05, cx + w / 2 - 0.035, Y - 0.125, Y - 0.115, cz - 0.04, cz + 0.04, "metal_oscuro")       # chapa
    P.rango(cx - 0.12, cx + 0.12, Y - 0.117, Y - 0.115, cz + h / 2 - 0.09, cz + h / 2 - 0.05, "advertencia")          # aviso
    P.rango(cx - 0.03, cx + 0.03, Y - 0.118, Y - 0.116, cz + h / 2 - 0.085, cz + h / 2 - 0.055, "tinta")
    x_c = cx - w / 2 - 0.06
    for k, x in enumerate((x_c, x_c + 0.055, x_c + 0.11)):                    # conduit: sale arriba, sube al remate
        P.tronco((x, Y - 0.035, cz + h / 2 - 0.02), 0.016, 0.016, E.ALTO - (cz + h / 2 - 0.02), 10, "metal")
        for z in (2.05, 2.65):
            P.rango(x - 0.025, x + 0.025, Y - 0.06, Y, z, z + 0.03, "metal_oscuro")            # abrazaderas
    P.rango(x_c - 0.03, cx - w / 2, Y - 0.06, Y - 0.01, cz + h / 2 - 0.05, cz + h / 2, "metal")   # caja de paso


def construir(col):
    P = comun.Pieza()
    corcho(P)
    breakers(P)
    return {"fijo": [P.objeto("Muro_cosas", col)]}


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = comun.correr("Taller_muro", construir)
