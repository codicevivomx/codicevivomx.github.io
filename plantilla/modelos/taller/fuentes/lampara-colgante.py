"""
lampara-colgante.py — Fuente de verdad de la lámpara industrial colgante del rincón (Taller Códice Vivo, lote 2.1).

Solo la pieza (para revisarla):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/lampara-colgante.py
Opciones (después de "--"):
    --etapa <pantalla|foco|cable>   construye hasta esa etapa
La salida (rincon-mesa.glb, horneado, PNG) la hace rincon.py, que llama a construir() de este archivo.

En vivo (MCP de Blender) se ejecuta este mismo archivo con ETAPA en el namespace.
Arma la escena «Taller_lampara»; no toca otras escenas.

Pantalla cónica de lámina esmaltada (verde por fuera, crema por dentro, 46 cm de boca, a 1.1 m sobre la cubierta), foco a la vista,
cable vertical hasta una ménsula corta (MENSULA, hacia +y) que se abraza al larguero central de las cerchas
(cara de abajo en Z_GANCHO): así la lámpara queda justo sobre el centro de la mesa aunque el larguero vaya
20 cm atrás. Se arma con el cable en x = y = 0; rincon.py la mueve sobre la mesa. FOCO (relativo) es donde
rincon.py pone la luz cálida.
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

ETAPAS = ["pantalla", "foco", "cable"]
# Lote 2.7 «escala de juguete»: pantalla de 60 cm de boca (más grande y gordita), a 1.0 m sobre la cubierta (0.95).
Z_BOCA, Z_CIMA = 1.95, 2.25
R_BOCA, R_CIMA = 0.30, 0.085
LAMINA = 0.005
LABIO = 0.007                      # labio enrollado (radio de más)
Z_GANCHO = E.Z_GANCHO              # cara de abajo del larguero
MENSULA = -E.MESA[1]               # del cable al larguero (y = 0), hacia +y
N = 28
FOCO = (0.0, 0.0, 2.07)            # centro del foco
R_FOCO = 0.06
GRUPO_COLGANTE = 7                 # atributo «grupo»: rincon.py separa la parte que se mece («lampara_colgante»)
PIVOTE_Z = Z_GANCHO - 0.04         # pivote de la parte que se mece: donde el cable se une a la ménsula


def construir(col, etapa=ETAPAS[-1]):
    n = ETAPAS.index(etapa)
    P = comun.Pieza()
    h = Z_CIMA - Z_BOCA
    # Pantalla: cono exterior, cono interior y el labio de la boca (anillo plano).
    P.tronco((0, 0, Z_BOCA), R_BOCA, R_CIMA, h, N, "esmalte", tapa0=False, tapa1=True)
    P.tronco((0, 0, Z_BOCA + 0.002), R_BOCA - LAMINA, R_CIMA - LAMINA, h - 0.004, N, "crema",
             tapa0=False, tapa1=True, invertir=True)
    P.tronco((0, 0, Z_BOCA - 0.008), R_BOCA + LABIO, R_BOCA + LABIO, 0.011, N, "esmalte",
             tapa0=False, tapa1=False)                                # labio enrollado
    P.tronco((0, 0, Z_CIMA), 0.04, 0.034, 0.06, 14, "metal", tapa1=True)         # cuello
    P.tronco((0, 0, Z_CIMA + 0.06), 0.015, 0.015, 0.025, 10, "metal_oscuro")     # prensacable
    if n >= 1:
        P.tronco((0, 0, FOCO[2] + R_FOCO * 0.6), 0.028, 0.028, Z_CIMA - FOCO[2] - R_FOCO * 0.6, 12,
                 "metal_oscuro", tapa1=False)                         # socket
        P.esfera(FOCO, R_FOCO, "foco", seg=12, anillos=8, escala=(1, 1, 1.1))
    Q = None
    if n >= 2:
        z0 = Z_CIMA + 0.085
        P.tronco((0, 0, z0), 0.005, 0.005, PIVOTE_Z - z0, 6, "tinta", tapa0=False, tapa1=False)          # cable
        Q = comun.Pieza()                                                     # lo fijo: ménsula y abrazadera
        Q.caja((0, MENSULA / 2, Z_GANCHO - 0.04), (0.04, MENSULA + 0.04, 0.025), "metal_oscuro", bisel=0.006)
        Q.caja((0, MENSULA, Z_GANCHO - 0.02), (0.07, 0.15, 0.045), "metal_oscuro", bisel=0.01)
        Q.tronco((0, 0, PIVOTE_Z - 0.012), 0.012, 0.012, 0.012, 10, "metal_oscuro")                  # ojillo
    ob = comun.marcar(P.objeto("Lampara", col), GRUPO_COLGANTE)
    if Q:
        ob = comun.unir([ob, comun.marcar(Q.objeto("Lampara_mensula", col), 0)], "Lampara")
    return ob


def main():
    etapa, _ = comun.leer_args(ETAPAS)
    sc = comun.preparar_escena("Taller_lampara")
    col = comun.coleccion(sc, "Taller_lampara")
    ob = construir(col, etapa)
    info = {"etapa": etapa, "triangulos": comun.triangulos(ob)}
    print("LAMPARA", info)
    return info


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = main()
