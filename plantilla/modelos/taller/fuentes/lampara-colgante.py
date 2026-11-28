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

ETAPAS = ["pantalla", "foco", "cable"]
Z_BOCA, Z_CIMA = 2.00, 2.23        # boca de la pantalla a 1.10 m sobre la cubierta (0.90)
R_BOCA, R_CIMA = 0.23, 0.065
LAMINA = 0.004
Z_GANCHO = 3.80                    # cara de abajo del larguero (cerchas.py: cumbrera 3.9 − 0.10)
MENSULA = 0.20                     # del cable al larguero, hacia +y (rincon.py: larguero en y = 0, mesa en y = −0.2)
N = 24
FOCO = (0.0, 0.0, 2.085)           # centro del foco
R_FOCO = 0.048


def construir(col, etapa=ETAPAS[-1]):
    n = ETAPAS.index(etapa)
    P = comun.Pieza()
    h = Z_CIMA - Z_BOCA
    # Pantalla: cono exterior, cono interior y el labio de la boca (anillo plano).
    P.tronco((0, 0, Z_BOCA), R_BOCA, R_CIMA, h, N, "esmalte", tapa0=False, tapa1=True)
    P.tronco((0, 0, Z_BOCA + 0.002), R_BOCA - LAMINA, R_CIMA - LAMINA, h - 0.004, N, "crema",
             tapa0=False, tapa1=True, invertir=True)
    P.tronco((0, 0, Z_BOCA - 0.006), R_BOCA + 0.004, R_BOCA + 0.004, 0.008, N, "esmalte",
             tapa0=False, tapa1=False)                                # labio enrollado
    P.tronco((0, 0, Z_CIMA), 0.03, 0.026, 0.05, 12, "metal", tapa1=True)         # cuello
    P.tronco((0, 0, Z_CIMA + 0.05), 0.012, 0.012, 0.02, 8, "metal_oscuro")       # prensacable
    if n >= 1:
        P.tronco((0, 0, FOCO[2] + R_FOCO * 0.6), 0.022, 0.022, Z_CIMA - FOCO[2] - R_FOCO * 0.6, 12,
                 "metal_oscuro", tapa1=False)                         # socket
        P.esfera(FOCO, R_FOCO, "foco", seg=12, anillos=8, escala=(1, 1, 1.1))
    if n >= 2:
        z0 = Z_CIMA + 0.07
        P.tronco((0, 0, z0), 0.0035, 0.0035, Z_GANCHO - 0.05 - z0, 6, "tinta", tapa0=False, tapa1=False)
        P.caja((0, MENSULA / 2, Z_GANCHO - 0.04), (0.03, MENSULA + 0.03, 0.02), "metal_oscuro", bisel=0.003)  # ménsula
        P.caja((0, MENSULA, Z_GANCHO - 0.02), (0.05, 0.12, 0.04), "metal_oscuro", bisel=0.004)               # abrazadera
    return P.objeto("Lampara", col)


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
