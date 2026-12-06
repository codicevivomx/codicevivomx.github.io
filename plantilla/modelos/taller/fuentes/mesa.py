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

Lote 2.7 «escala de juguete»: mesa de 2.4 × 1.25 × 0.95 m centrada en el origen, cubierta de roble claro de 9 cm con
canto redondo de 3.5 cm (4 segmentos), patas cortas y robustas de tubo de 9 cm con bisel de 2 cm, bastidor y entrepaño
gruesos, tapete de corte verde de 110 × 75 cm con retícula (las líneas siguen a 10 cm: el tapete es real).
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
L, A, H = 2.4, 1.25, 0.95          # largo (x), ancho (y), alto
G = 0.09                           # grueso de la cubierta (juguete: gordita)
BISEL, SEG = 0.035, 4              # canto redondo de la cubierta
PATA, DENTRO = 0.09, 0.13          # tubo cuadrado y distancia del canto de la cubierta al eje de la pata
PERFIL = (0.05, 0.08)              # bastidor: grueso, alto
Z_TRAV, TRAV = 0.17, (0.05, 0.06)  # travesaños del entrepaño: altura del centro, grueso, alto
TAPETE = (0.52, 0.05, 1.10, 0.75)  # centro x, centro y, largo, ancho
G_TAPETE = 0.003
Z_TAPETE = H + G_TAPETE            # cara de arriba del tapete: ahí se apoya el diorama


def construir(col, etapa=ETAPAS[-1]):
    n = ETAPAS.index(etapa)
    P = comun.Pieza()
    P.caja((0, 0, H - G / 2), (L, A, G), "madera", bisel=BISEL, mat_canto="madera_canto", segmentos=SEG,
           mat_bisel="madera_bisel")                       # canto redondo que atrapa la luz
    px, py = L / 2 - DENTRO, A / 2 - DENTRO
    z_bajo = H - G                                            # cara de abajo de la cubierta
    if n >= 1:
        for sx in (-1, 1):
            for sy in (-1, 1):
                P.caja((sx * px, sy * py, (z_bajo - 0.018) / 2 + 0.018), (PATA, PATA, z_bajo - 0.018),
                       "metal_oscuro", bisel=0.02)
                P.caja((sx * px, sy * py, 0.009), (0.12, 0.12, 0.018), "tinta", bisel=0.008,
                       sin_abajo=True)   # regatón
    if n >= 2:
        # Bastidor bajo la cubierta y travesaños del entrepaño (perfil de 4 × 3 cm).
        for z, (g, alto) in ((z_bajo - PERFIL[1] / 2, PERFIL), (Z_TRAV, TRAV)):
            for sy in (-1, 1):
                P.caja((0, sy * py, z), (2 * px - PATA, g, alto), "metal_oscuro", bisel=0.008)
            for sx in (-1, 1):
                P.caja((sx * px, 0, z), (g, 2 * py - PATA, alto), "metal_oscuro", bisel=0.008)
        P.caja((0, 0, Z_TRAV + TRAV[1] / 2 + 0.02), (2 * px - 0.02, 2 * py - 0.02, 0.04), "madera_oscura",
               bisel=0.012, mat_canto="madera_canto")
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
