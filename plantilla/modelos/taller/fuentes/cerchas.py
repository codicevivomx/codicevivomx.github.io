"""
cerchas.py — Fuente de verdad de las cerchas (armaduras) del garaje-taller (Taller Códice Vivo, lote 2.2).

Solo la pieza (para revisarla):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/cerchas.py
Opciones (después de "--"):
    --etapa <cerchas|larguero>   construye hasta esa etapa
La salida la hace rincon.py: las cerchas se hornean junto con el cascarón (mismo atlas, garaje-luz.webp) y
después se separan por su color («cercha») a cerchas.glb, con UN solo material: la página las desvanece.

En vivo (MCP de Blender) se ejecuta este mismo archivo con ETAPA en el namespace.
Arma la escena «Taller_cerchas»; no toca otras escenas.

Cuatro cerchas tipo rey en x = -4.5, -1.5, 1.5, 4.5 (ejes de Blender): tirante a 3.2 m, cumbrera a 3.9 m,
pendolón, dos diagonales y pares que llegan a los bordes (y = ±3). Larguero central a lo largo de X bajo la
cumbrera (cara de abajo en 3.74: de ahí cuelga la lámpara).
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

ETAPAS = ["cerchas", "larguero"]
XS = [-4.5, -1.5, 1.5, 4.5]
Y_BORDE = 3.0
Z_TIRANTE, Z_CUMBRERA = 3.2, 3.9
ANCHO, ALTO = 0.08, 0.15
LARGUERO = (0.10, 0.16)                   # ancho, alto (cara de abajo en Z_CUMBRERA − 0.16 = 3.74)


def construir(col, etapa=ETAPAS[-1]):
    n = ETAPAS.index(etapa)
    P = comun.Pieza()
    zt, zc = Z_TIRANTE, Z_CUMBRERA
    for x in XS:
        P.viga((x, -Y_BORDE, zt), (x, Y_BORDE, zt), ANCHO, ALTO, "cercha")                 # tirante
        for s in (-1, 1):
            P.viga((x, s * Y_BORDE, zt + 0.02), (x, 0, zc), ANCHO, ALTO, "cercha")         # par
            P.viga((x, 0, zt), (x, s * Y_BORDE / 2, (zt + zc) / 2 + 0.02), ANCHO * 0.8, ALTO * 0.7, "cercha")  # diagonal
        P.viga((x, 0, zt), (x, 0, zc), ANCHO, ALTO * 0.8, "cercha")                          # pendolón
    if n >= 1:
        a, h = LARGUERO
        P.rango(-6.0, 6.0, -a / 2, a / 2, zc - h, zc, "cercha")
    return P.objeto("Cerchas", col)


def main():
    etapa, _ = comun.leer_args(ETAPAS)
    sc = comun.preparar_escena("Taller_cerchas")
    col = comun.coleccion(sc, "Taller_cerchas")
    ob = construir(col, etapa)
    info = {"etapa": etapa, "triangulos": comun.triangulos(ob)}
    print("CERCHAS", info)
    return info


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = main()
