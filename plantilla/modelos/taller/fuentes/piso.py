"""
piso.py — Fuente de verdad de la losa de concreto del garaje-taller (Taller Códice Vivo, lotes 2.1-2.2).

Solo la pieza (para revisarla):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/piso.py
Opciones (después de "--"):
    --etapa <losa|junta>   construye hasta esa etapa
La salida (rincon-mesa.glb, horneado, PNG) la hace rincon.py, que llama a construir() de este archivo.

En vivo (MCP de Blender) se ejecuta este mismo archivo con ETAPA en el namespace.
Arma la escena «Taller_piso»; no toca otras escenas.

Losa de 12 × 6 × 0.12 m (x de -6 a 6, y de -3 a 3 en Blender = z de 3 a -3 en three) con la cara de arriba en
z = 0, cantos con bisel de 1 cm y una junta de control a lo ancho.
Las manchas NO son geometría: MANCHAS las lee rincon.py y las hornea como oscurecimiento suave y difuso
(distancia con ruido, sin borde recortado ni textura fotográfica).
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

ETAPAS = ["losa", "junta"]
LARGO, ANCHO, GRUESO = E.LARGO, E.ANCHO, 0.12        # lote 2.7: 10 × 5 (escala.py)
# Manchas (agua y aceite viejos): centro (x, y), radio, alargamiento en y, cuánto oscurecen (0-1).
# El borde se deshace con ruido: forma irregular suave.
MANCHAS = [((3.30, -1.05), 0.50, 0.75, 0.050),      # aceite donde se estaciona, cerca del portón
           ((0.20, -1.75), 0.40, 0.85, 0.040),
           ((-1.70, 0.60), 0.45, 0.70, 0.045),
           ((-3.90, -1.55), 0.32, 0.80, 0.035)]
JUNTA_X = -0.45


def construir(col, etapa=ETAPAS[-1]):
    n = ETAPAS.index(etapa)
    P = comun.Pieza()
    P.caja((0, 0, -GRUESO / 2), (LARGO, ANCHO, GRUESO), "concreto", bisel=0.01, mat_canto="concreto_canto",
           sin_abajo=True)
    if n >= 1:   # junta de control a lo ancho (las losas del garaje irán cortadas cada ~3 m)
        P.caja((JUNTA_X, 0, 0.0012), (0.008, ANCHO - 0.03, 0.0024), "junta")
    return P.objeto("Piso", col)


def main():
    etapa, _ = comun.leer_args(ETAPAS)
    sc = comun.preparar_escena("Taller_piso")
    col = comun.coleccion(sc, "Taller_piso")
    ob = construir(col, etapa)
    info = {"etapa": etapa, "triangulos": comun.triangulos(ob)}
    print("PISO", info)
    return info


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = main()
