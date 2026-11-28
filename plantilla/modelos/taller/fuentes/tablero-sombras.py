"""
tablero-sombras.py — Fuente de verdad del tablero de sombras sobre el banco y sus 3 herramientas reales
(Taller Códice Vivo, lote 2.3 «mobiliario»).

Solo la pieza (para revisarla):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/tablero-sombras.py
La salida la hace rincon.py. En vivo (MCP de Blender) se ejecuta este mismo archivo.
Arma la escena «Taller_tablero»; no toca otras escenas.

Tablero perforado de 2.7 × 1.2 m en el muro del fondo, centrado en x 0 y a 1.7 m (marco de madera). Las
perforaciones no son geometría: rincon.py las hornea como puntos (pase de variación, color «tablero»).
12 lugares en 4 × 3 (knolling):
  · 9 SILUETAS pintadas (placas de 2 mm color «silueta», horneadas con el tablero): martillo, llave, desarmador,
    pinzas, serrucho, escuadra, nivel, flexómetro y tijeras.
  · 3 herramientas REALES en 3D, colgadas de su gancho, cada una sobre su silueta: cronómetro de bolsillo,
    velocímetro de aguja y altímetro de muñeca (colores de plantilla/modelos/mesa/inst-*.webp).
    Van aparte (herramientas-tablero.glb, objetos «cronometro», «velocimetro», «altimetro», origen en su
    centro) porque serán tocables. Escala de maqueta: ESCALA_REAL = 1.75× su tamaño real, centradas en su lugar
    y separadas SEPARACION del tablero para que proyecten sombra (relieve frente a las siluetas planas).
Ejes de Blender: el muro del fondo está en y = 3 (= z −3 de three); la cara del tablero mira a −y.
"""
import bpy, os, sys, importlib
from math import radians, sin, cos, pi
from mathutils import Vector

sys.dont_write_bytecode = True
try:
    AQUI = os.path.dirname(os.path.abspath(__file__))
except NameError:
    AQUI = os.getcwd()
if AQUI not in sys.path:
    sys.path.insert(0, AQUI)
import comun
importlib.reload(comun)

CX, CZ = 0.0, 1.7
ANCHO, ALTO = 2.7, 1.2
Y_MURO = 3.0
Y_CARA = Y_MURO - 0.032                      # cara del tablero (separado del muro por listones)
COLS, FILAS = 4, 3
REALES = {(0, 1): "cronometro", (1, 2): "velocimetro", (2, 0): "altimetro"}   # (fila desde arriba, columna)
ESCALA_REAL = 1.75                           # herramientas reales: 1.75× (es maqueta)
SEPARACION = 0.02                            # holgura extra entre la herramienta y el tablero (sombra horneada)
SILUETAS = ["martillo", "llave", "desarmador", "pinzas", "serrucho", "escuadra", "nivel", "flexometro", "tijeras"]


def celda(f, c):
    w, h = ANCHO / COLS, ALTO / FILAS
    return CX - ANCHO / 2 + (c + 0.5) * w, CZ + ALTO / 2 - (f + 0.5) * h


def tablero(P):
    x0, x1, z0, z1 = CX - ANCHO / 2, CX + ANCHO / 2, CZ - ALTO / 2, CZ + ALTO / 2
    for z in (z0 + 0.1, CZ, z1 - 0.1):                                         # listones
        P.rango(x0 + 0.05, x1 - 0.05, Y_CARA + 0.012, Y_MURO, z - 0.03, z + 0.03, "madera_canto", sin=("+y",))
    P.rango(x0, x1, Y_CARA, Y_CARA + 0.012, z0, z1, "tablero", sin=("+y",))
    e = 0.04                                                                    # marco
    for a, b, c, d in ((x0 - e, x1 + e, z0 - e, z0), (x0 - e, x1 + e, z1, z1 + e), (x0 - e, x0, z0, z1), (x1, x1 + e, z0, z1)):
        P.rango(a, b, Y_CARA - 0.006, Y_MURO, c, d, "madera", mat_canto="madera_canto", sin=("+y",))


def placa(P, a, b, c, d):
    """Rectángulo de silueta (x de a a b, z de c a d) pintado sobre el tablero."""
    P.rango(a, b, Y_CARA - 0.002, Y_CARA, c, d, "silueta", sin=("+y",))


def trazo(P, p0, p1, ancho):
    """Trazo recto de silueta entre dos puntos (x, z) del tablero."""
    y = Y_CARA - 0.001
    P.viga((p0[0], y, p0[1]), (p1[0], y, p1[1]), 0.002, ancho, "silueta")


def disco(P, x, z, r, n=16):
    P.tronco((x, Y_CARA - 0.002, z), r, r, 0.002, n, "silueta", eje="Y", tapa1=False)


def silueta(P, nombre, x, z):
    if nombre == "martillo":
        trazo(P, (x, z - 0.15), (x, z + 0.08), 0.035); placa(P, x - 0.09, x + 0.09, z + 0.08, z + 0.13)
    elif nombre == "llave":
        trazo(P, (x - 0.15, z - 0.07), (x + 0.15, z + 0.07), 0.032)
        disco(P, x - 0.16, z - 0.075, 0.04); disco(P, x + 0.16, z + 0.075, 0.035)
    elif nombre == "desarmador":
        trazo(P, (x, z - 0.15), (x, z - 0.03), 0.04); trazo(P, (x, z - 0.03), (x, z + 0.15), 0.012)
    elif nombre == "pinzas":
        trazo(P, (x - 0.05, z - 0.15), (x + 0.01, z + 0.05), 0.024)
        trazo(P, (x + 0.05, z - 0.15), (x - 0.01, z + 0.05), 0.024)
        trazo(P, (x, z + 0.04), (x, z + 0.14), 0.03); disco(P, x, z + 0.03, 0.022)
    elif nombre == "serrucho":
        P.viga((x - 0.20, Y_CARA - 0.001, z + 0.02), (x + 0.12, Y_CARA - 0.001, z - 0.02), 0.002, 0.10, "silueta")
        placa(P, x + 0.12, x + 0.22, z - 0.07, z + 0.05)
    elif nombre == "escuadra":
        trazo(P, (x - 0.12, z - 0.12), (x + 0.12, z - 0.12), 0.035); trazo(P, (x - 0.12, z - 0.12), (x - 0.12, z + 0.14), 0.035)
    elif nombre == "nivel":
        placa(P, x - 0.24, x + 0.24, z - 0.025, z + 0.025)
    elif nombre == "flexometro":
        placa(P, x - 0.06, x + 0.06, z - 0.06, z + 0.06); disco(P, x + 0.06, z - 0.045, 0.012)
    elif nombre == "tijeras":
        trazo(P, (x - 0.02, z - 0.06), (x + 0.03, z + 0.14), 0.016); trazo(P, (x + 0.02, z - 0.06), (x - 0.03, z + 0.14), 0.016)
        disco(P, x - 0.035, z - 0.085, 0.032); disco(P, x + 0.035, z - 0.085, 0.032)


def gancho(P, x, z):
    P.viga((x, Y_CARA, z), (x, Y_CARA - 0.05, z + 0.02), 0.008, 0.008, "metal")


# ---------------------------------------------------------------- herramientas reales (miran a −y)
def cronometro(col, x, z):
    P = comun.Pieza()
    y = Y_CARA - 0.03
    P.tronco((x, y, z), 0.068, 0.068, 0.022, 28, "cromo", eje="Y")                       # caja
    P.toro((x, y, z), 0.064, 0.006, "cromo", n=28, m=6, eje="Y")                         # bisel
    P.tronco((x, y - 0.002, z), 0.058, 0.058, 0.002, 28, "crema", eje="Y", tapa1=False)  # carátula
    for k in range(12):
        a = 2 * pi * k / 12
        r0, r1 = (0.044, 0.054) if k % 3 else (0.040, 0.054)
        P.viga((x + r0 * sin(a), y - 0.004, z + r0 * cos(a)), (x + r1 * sin(a), y - 0.004, z + r1 * cos(a)),
               0.002, 0.004 if k % 3 else 0.006, "tinta")
    P.viga((x, y - 0.006, z), (x + 0.03, y - 0.006, z + 0.025), 0.002, 0.005, "tinta")   # horario
    P.viga((x, y - 0.007, z), (x - 0.012, y - 0.007, z + 0.048), 0.002, 0.003, "coral")  # segundero
    P.tronco((x, y - 0.008, z), 0.005, 0.005, 0.004, 10, "coral", eje="Y")
    P.tronco((x, y + 0.011, z + 0.066), 0.008, 0.008, 0.016, 10, "cromo")               # corona
    P.toro((x, y + 0.011, z + 0.095), 0.014, 0.003, "cromo", n=14, m=5, eje="Y")         # argolla
    return comun.marcar(P.objeto("cronometro", col), 2)


def velocimetro(col, x, z):
    P = comun.Pieza()
    y = Y_CARA - 0.04
    P.tronco((x, y, z), 0.09, 0.09, 0.035, 32, "carcasa", eje="Y")                       # caja
    P.toro((x, y - 0.002, z), 0.084, 0.007, "cromo", n=32, m=6, eje="Y")                # bisel
    P.tronco((x, y - 0.002, z), 0.078, 0.078, 0.002, 32, "carcasa_borde", eje="Y", tapa1=False)
    for k in range(9):                                                                  # 0 … 80 km/h en 270°
        a = radians(-135 + 270 * k / 8)
        P.viga((x + 0.058 * sin(a), y - 0.004, z + 0.058 * cos(a)), (x + 0.072 * sin(a), y - 0.004, z + 0.072 * cos(a)),
               0.002, 0.006, "crema")
    a = radians(40)
    P.viga((x, y - 0.007, z), (x + 0.066 * sin(a), y - 0.007, z + 0.066 * cos(a)), 0.002, 0.006, "coral")  # aguja
    P.tronco((x, y - 0.009, z), 0.009, 0.009, 0.006, 12, "cromo", eje="Y")
    P.rango(x - 0.02, x + 0.02, y + 0.02, y + 0.035, z - 0.11, z - 0.08, "metal_oscuro")  # abrazadera
    for s in (-1, 1):
        P.tronco((x + s * 0.06, y - 0.005, z - 0.06), 0.004, 0.004, 0.003, 6, "cromo", eje="Y")   # tornillos
    return comun.marcar(P.objeto("velocimetro", col), 3)


def altimetro(col, x, z):
    P = comun.Pieza()
    y = Y_CARA - 0.025
    P.rango(x - 0.02, x + 0.02, y + 0.004, y + 0.012, z + 0.04, z + 0.105, "tinta", bisel=0.002)  # correa de arriba
    P.rango(x - 0.02, x + 0.02, y + 0.004, y + 0.012, z - 0.105, z - 0.04, "tinta", bisel=0.002)  # correa de abajo
    P.rango(x - 0.042, x + 0.042, y - 0.012, y + 0.008, z - 0.05, z + 0.05, "carcasa", bisel=0.006)
    P.rango(x - 0.038, x + 0.038, y - 0.015, y - 0.012, z - 0.046, z + 0.046, "menta")              # marco
    P.rango(x - 0.03, x + 0.03, y - 0.017, y - 0.015, z - 0.025, z + 0.035, "lcd")                  # pantalla
    for k in range(3):                                                                               # dígitos
        P.rango(x - 0.022 + k * 0.016, x - 0.012 + k * 0.016, y - 0.018, y - 0.017, z + 0.0, z + 0.022, "tinta")
    for s in (-1, 1):
        for dz in (-0.02, 0.02):
            P.rango(x + s * 0.042 - 0.004, x + s * 0.042 + 0.004, y - 0.006, y + 0.002, z + dz - 0.006, z + dz + 0.006,
                    "cromo")
    return comun.marcar(P.objeto("altimetro", col), 4)


def a_maqueta(ob, x, z):
    """Escala la herramienta ESCALA_REAL× desde su centro sobre el tablero y la despega SEPARACION."""
    piv = Vector((x, Y_CARA, z))
    for v in ob.data.vertices:
        v.co = piv + (v.co - piv) * ESCALA_REAL + Vector((0, -SEPARACION, 0))
    return ob


def construir(col):
    P = comun.Pieza()
    tablero(P)
    nombres = iter(SILUETAS)
    herramientas = []
    for f in range(FILAS):
        for c in range(COLS):
            x, z = celda(f, c)
            real = REALES.get((f, c))
            if not real:
                silueta(P, next(nombres), x, z)
                continue
            alto = {"cronometro": 0.11, "velocimetro": 0.1, "altimetro": 0.1}[real] * ESCALA_REAL
            P.viga((x, Y_CARA, z + alto), (x, Y_CARA - 0.07, z + alto + 0.02), 0.01, 0.01, "metal")   # gancho
            r = {"cronometro": 0.075, "velocimetro": 0.098, "altimetro": 0.06}[real] * ESCALA_REAL
            disco(P, x, z, r + 0.012, 28)                                            # su silueta (asoma alrededor)
            h = {"cronometro": cronometro, "velocimetro": velocimetro, "altimetro": altimetro}[real](col, x, z)
            herramientas.append(a_maqueta(h, x, z))
    return {"fijo": [P.objeto("Tablero_sombras", col)], "herramientas": herramientas}


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = comun.correr("Taller_tablero", construir)
