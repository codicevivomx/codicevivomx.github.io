"""
llantas.py — Fuente de verdad de las llantas apiladas junto al portón (Taller Códice Vivo, lote 2.3).

Solo la pieza (para revisarla):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/llantas.py
La salida la hace rincon.py. En vivo (MCP de Blender) se ejecuta este mismo archivo.
Arma la escena «Taller_llantas»; no toca otras escenas.

Tres llantas acostadas, apiladas un poco chuecas, por dentro del portón en x 5.2, z 2.3 de three
(= y -2.3 de Blender). Toro aplanado de hule con la cara lateral un poco más clara.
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
import detalle as D
importlib.reload(D)

CENTRO = E.LLANTAS                   # lote 2.7: escala.py; llantas gorditas
R, TUBO, ALTO = 0.29, 0.135, 0.26
DESFASE = [(0.0, 0.0), (0.04, -0.025), (-0.025, 0.03)]


def construir(col, detalle=False):
    """detalle=True (lote 2.8): más lados y dibujo de banda (tacos en dos hileras alternadas)."""
    P = comun.Pieza()
    for k, (dx, dy) in enumerate(DESFASE):
        c = (CENTRO[0] + dx, CENTRO[1] + dy, ALTO / 2 + k * ALTO)
        P.toro(c, R, TUBO, "neumatico", n=40 if detalle else 24, m=14 if detalle else 10,
               escala_tubo=(1.0, ALTO / 2 / TUBO))
        if detalle:
            D.banda_llanta(P, c, R, TUBO * 0.96, ALTO * 0.9, "neumatico", n=30 + 2 * k)
    return {"fijo": [P.objeto("Llantas", col)]}


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = comun.correr("Taller_llantas", construir)
