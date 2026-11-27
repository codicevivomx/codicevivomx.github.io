"""
mesa.py — Fuente de verdad de la mesa de trabajo del rincón (Taller Códice Vivo, lote 2.1).
(No confundir con plantilla/modelos/mesa/fuentes/mesa.py, que hace los objetos pre-renderizados de la lámina.)

Solo la pieza (para revisarla):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/mesa.py
Opciones (después de "--"):
    --etapa <cubierta|patas|bastidor|tapete>   construye hasta esa etapa
La salida (rincon-mesa.glb, horneado, PNG) la hace rincon.py, que llama a construir() de este archivo.

En vivo (MCP de Blender) se ejecuta este mismo archivo con ETAPA en el namespace.
Arma la escena «Taller_mesa»; no toca otras escenas.

Mesa de 2 × 1 × 0.9 m centrada en el origen: cubierta de roble claro de 4.5 cm con canto redondo de 1.8 cm (3 segmentos), patas de
tubo cuadrado de 5 cm, bastidor y entrepaño abajo, tapete de corte verde de 90 × 60 cm con retícula.
TAPETE (centro) es donde rincon.py pone el diorama (nodo «ancla_diorama»).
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

ETAPAS = ["cubierta", "patas", "bastidor", "tapete"]
L, A, H = 2.0, 1.0, 0.90           # largo (x), ancho (y), alto
G = 0.045                          # grueso de la cubierta
PATA, DENTRO = 0.05, 0.08          # tubo cuadrado y distancia del canto de la cubierta al eje de la pata
TAPETE = (0.42, 0.04, 0.90, 0.60)  # centro x, centro y, largo, ancho
G_TAPETE = 0.003
Z_TAPETE = H + G_TAPETE            # cara de arriba del tapete: ahí se apoya el diorama


def construir(col, etapa=ETAPAS[-1]):
    n = ETAPAS.index(etapa)
    P = comun.Pieza()
    P.caja((0, 0, H - G / 2), (L, A, G), "madera", bisel=0.018, mat_canto="madera_canto", segmentos=3,
           mat_bisel="madera_bisel")                       # canto redondo que atrapa la luz
    px, py = L / 2 - DENTRO, A / 2 - DENTRO
    z_bajo = H - G                                            # cara de abajo de la cubierta
    if n >= 1:
        for sx in (-1, 1):
            for sy in (-1, 1):
                P.caja((sx * px, sy * py, (z_bajo - 0.012) / 2 + 0.012), (PATA, PATA, z_bajo - 0.012),
                       "metal_oscuro", bisel=0.004)
                P.caja((sx * px, sy * py, 0.006), (0.07, 0.07, 0.012), "tinta", bisel=0.003,
                       sin_abajo=True)   # regatón
    if n >= 2:
        # Bastidor bajo la cubierta y travesaños del entrepaño (perfil de 4 × 3 cm).
        for z, alto in ((z_bajo - 0.03, 0.06), (0.16, 0.04)):
            for sy in (-1, 1):
                P.caja((0, sy * py, z), (2 * px - PATA, 0.03, alto), "metal_oscuro", bisel=0.003)
            for sx in (-1, 1):
                P.caja((sx * px, 0, z), (0.03, 2 * py - PATA, alto), "metal_oscuro", bisel=0.003)
        P.caja((0, 0, 0.16 + 0.02 + 0.0125), (2 * px - 0.02, 2 * py - 0.02, 0.025), "madera_oscura",
               bisel=0.006, mat_canto="madera_canto")
    if n >= 3:
        cx, cy, tl, ta = TAPETE
        P.caja((cx, cy, H + G_TAPETE / 2), (tl, ta, G_TAPETE), "tapete")
        z = Z_TAPETE + 0.0006
        m = 0.03                                               # margen de la retícula
        k = 1
        while -tl / 2 + m + 0.1 * k < tl / 2 - m + 1e-6:        # líneas cada 10 cm
            P.caja((cx - tl / 2 + m + 0.1 * k, cy, z), (0.0025, ta - 2 * m, 0.0012), "tapete_linea")
            k += 1
        k = 1
        while -ta / 2 + m + 0.1 * k < ta / 2 - m + 1e-6:
            P.caja((cx, cy - ta / 2 + m + 0.1 * k, z), (tl - 2 * m, 0.0025, 0.0012), "tapete_linea")
            k += 1
        for sx in (-1, 1):                                       # marco de la retícula
            P.caja((cx + sx * (tl / 2 - m), cy, z), (0.004, ta - 2 * m + 0.004, 0.0012), "tapete_linea")
        for sy in (-1, 1):
            P.caja((cx, cy + sy * (ta / 2 - m), z), (tl - 2 * m + 0.004, 0.004, 0.0012), "tapete_linea")
    return P.objeto("Mesa", col)


def main():
    etapa, _ = comun.leer_args(ETAPAS)
    sc = comun.preparar_escena("Taller_mesa")
    col = comun.coleccion(sc, "Taller_mesa")
    ob = construir(col, etapa)
    info = {"etapa": etapa, "triangulos": comun.triangulos(ob)}
    print("MESA", info)
    return info


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = main()
