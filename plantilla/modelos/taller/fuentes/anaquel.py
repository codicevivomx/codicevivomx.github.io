"""
anaquel.py — Fuente de verdad del anaquel metálico con la PC vieja (Taller Códice Vivo, lote 2.3 «mobiliario»).

Solo la pieza (para revisarla):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/anaquel.py
La salida la hace rincon.py. En vivo (MCP de Blender) se ejecuta este mismo archivo.
Arma la escena «Taller_anaquel»; no toca otras escenas.

Anaquel de ángulo de acero (color de las cerchas) en x -2.25, z -2.7 de three (= y 2.7 de Blender):
1.5 × 1.75 × 0.45 m, 4 entrepaños con cajas de cartón y botes de colores. Arriba, siembra de informática:
PC vieja (monitor CRT beige con pantalla verde oscuro, gabinete y teclado).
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

# Lote 2.7 «escala de juguete»: anaquel de 1.8 × 2.0 × 0.5 con ángulos y entrepaños gruesos, cajas y PC más grandes.
CENTRO = E.ANAQUEL
ANCHO, ALTO, FONDO = 1.8, 2.0, 0.5
NIVELES = [0.14, 0.72, 1.3, 1.98]                # 4 entrepaños (el de arriba carga la PC)


def construir(col):
    P = comun.Pieza()
    rnd = random.Random(23)
    cx, cy = CENTRO
    x0, x1, y0, y1 = cx - ANCHO / 2, cx + ANCHO / 2, cy - FONDO / 2, cy + FONDO / 2
    for x in (x0 + 0.02, x1 - 0.02):                                          # 4 ángulos
        for y in (y0 + 0.02, y1 - 0.02):
            P.rango(x - 0.03, x + 0.03, y - 0.03, y + 0.03, 0, ALTO, "cercha", bisel=0.01, sin_abajo=True)
    for z in NIVELES:
        P.rango(x0, x1, y0, y1, z - 0.035, z, "gris", mat_canto="cercha", bisel=0.01)
    # Cajas en los 3 entrepaños de abajo.
    for z, z_sig in zip(NIVELES[:3], NIVELES[1:]):
        x = x0 + 0.06
        while x < x1 - 0.2:
            w = rnd.choice((0.34, 0.42, 0.48))
            h = min(z_sig - z - 0.08, rnd.uniform(0.3, 0.48))
            m = rnd.choice(("carton", "carton", "carton", "caja_azul", "coral", "menta"))
            if m == "carton":
                P.rango(x, x + w, y0 + 0.05, y1 - 0.04, z, z + h, m, bisel=0.012)
                P.rango(x + w * 0.3, x + w * 0.7, y0 + 0.048, y0 + 0.05, z + h * 0.55, z + h * 0.75, "crema")  # etiqueta
            else:
                P.rango(x, x + w, y0 + 0.05, y1 - 0.04, z, z + h * 0.8, m, bisel=0.025)
                P.rango(x - 0.008, x + w + 0.008, y0 + 0.042, y1 - 0.032, z + h * 0.8, z + h * 0.86, m, bisel=0.012)
            x += w + 0.04
    # PC vieja arriba (se arma a escala real y se agranda sobre el entrepaño).
    P_final, P = P, comun.Pieza()
    z = NIVELES[-1]
    mx, my = cx - 0.25, cy + 0.08
    P.rango(mx - 0.19, mx + 0.19, my - 0.2, my + 0.1, z, z + 0.33, "crt", bisel=0.02)             # monitor
    P.rango(mx - 0.13, mx + 0.13, my + 0.1, my + 0.18, z + 0.05, z + 0.28, "crt", bisel=0.03)      # cola del tubo
    P.rango(mx - 0.155, mx + 0.155, my - 0.205, my - 0.2, z + 0.05, z + 0.29, "tecla")            # bisel
    P.rango(mx - 0.13, mx + 0.13, my - 0.21, my - 0.205, z + 0.075, z + 0.265, "pantalla_crt")    # pantalla
    P.rango(mx - 0.1, mx - 0.03, my - 0.212, my - 0.21, z + 0.21, z + 0.22, "menta")              # «C:\>_»
    P.rango(mx + 0.13, mx + 0.15, my - 0.206, my - 0.2, z + 0.02, z + 0.035, "menta")             # foco de encendido
    P.rango(mx - 0.23, mx + 0.23, my - 0.36, my - 0.24, z, z + 0.03, "crt", bisel=0.008)          # teclado
    P.rango(mx - 0.21, mx + 0.21, my - 0.345, my - 0.255, z + 0.03, z + 0.036, "tecla")
    comun.incrustar(P_final, P, comun.en_punto((mx, my, z), (E.JUGUETE, 1.1, E.JUGUETE)))
    gx = cx + 0.5
    P.rango(gx - 0.1, gx + 0.1, cy - 0.2, cy + 0.2, z, z + 0.42, "crt", bisel=0.01)               # gabinete
    P.rango(gx - 0.07, gx + 0.07, cy - 0.205, cy - 0.2, z + 0.3, z + 0.34, "tecla")               # unidad de disquete
    comun.incrustar(P_final, P, comun.en_punto((gx, cy, z), (E.JUGUETE, 1.1, E.JUGUETE)))
    return {"fijo": [P_final.objeto("Anaquel", col)]}


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = comun.correr("Taller_anaquel", construir)
