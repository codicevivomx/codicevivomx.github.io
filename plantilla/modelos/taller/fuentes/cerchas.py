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

Cuatro cerchas de ACERO tipo rey en x = -4.5, -1.5, 1.5, 4.5 (ejes de Blender): tubo cuadrado de 7 cm (5 cm las
diagonales) pintado gris azulado («cercha»), biseles mínimos. Tirante a 3.2 m, cumbrera a 3.9 m, pendolón, dos
diagonales y pares que llegan a los bordes (y = ±3). Larguero central de 8 × 10 cm a lo largo de X bajo la
cumbrera (cara de abajo en 3.80: de ahí cuelga la lámpara con su ménsula). Ligeras: el ojo va a la mesa.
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

ETAPAS = ["cerchas", "larguero"]
XS = E.CERCHAS_X                          # lote 2.7: escala.py
Y_BORDE = E.Y1
Z_TIRANTE, Z_CUMBRERA = E.Z_TIRANTE, E.Z_CUMBRERA
TUBO, TUBO_DIAG, BISEL = 0.085, 0.06, 0.012   # juguete: tubos más gorditos
LARGUERO = E.LARGUERO                     # ancho, alto (cara de abajo en E.Z_GANCHO)


def construir(col, etapa=ETAPAS[-1]):
    n = ETAPAS.index(etapa)
    P = comun.Pieza()
    zt, zc = Z_TIRANTE, Z_CUMBRERA
    for x in XS:
        P.viga((x, -Y_BORDE, zt), (x, Y_BORDE, zt), TUBO, TUBO, "cercha", bisel=BISEL)                 # tirante
        for s in (-1, 1):
            P.viga((x, s * Y_BORDE, zt + 0.02), (x, 0, zc - 0.02), TUBO, TUBO, "cercha", bisel=BISEL)  # par
            P.viga((x, 0, zt), (x, s * Y_BORDE / 2, (zt + zc) / 2), TUBO_DIAG, TUBO_DIAG, "cercha",
                   bisel=BISEL)                                                                        # diagonal
        P.viga((x, 0, zt), (x, 0, zc), TUBO, TUBO, "cercha", bisel=BISEL)                             # pendolón
    if n >= 1:
        a, h = LARGUERO
        P.rango(E.X0, E.X1, -a / 2, a / 2, zc - h, zc, "cercha", bisel=BISEL)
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
