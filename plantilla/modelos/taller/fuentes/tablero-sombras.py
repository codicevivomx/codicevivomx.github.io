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
  · 3 herramientas REALES en 3D, colgadas de su gancho, cada una sobre su silueta (lote 2.6): cronómetro analógico
    de bolsillo (30 s por vuelta), computadora de salto de muñeca (velocidad vertical en m/s; sustituye al
    velocímetro de aguja) y altímetro analógico de muñeca 0-4 000 m. La geometría y las medidas reales salen de
    herramientas.py (la misma que usa la versión héroe, herramientas-heroe.py: se cambian sin salto).
    Van aparte (herramientas-tablero.glb, objetos «cronometro», «computadora», «altimetro», origen en
    herramientas.origen()) porque son tocables. Escala de maqueta: ESCALA_REAL = 1.75× su tamaño real, centradas en
    su lugar y separadas SEPARACION del tablero para que proyecten sombra (relieve frente a las siluetas planas).
Ejes de Blender: el muro del fondo está en y = 3 (= z −3 de three); la cara del tablero mira a −y.
"""
import bpy, os, sys, importlib
from math import radians, sin, cos, pi
from mathutils import Vector, Matrix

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
import herramientas as H
importlib.reload(H)
import detalle as D
importlib.reload(D)

CX, CZ = E.TABLERO                           # lote 2.7: escala.py (tablero de 3.2 × 1.35)
ANCHO, ALTO = E.TABLERO_TAM
Y_MURO = E.Y1
Y_CARA = Y_MURO - 0.032                      # cara del tablero (separado del muro por listones)
COLS, FILAS = 4, 3
REALES = {(0, 1): "cronometro", (1, 2): "computadora", (2, 0): "altimetro"}   # (fila desde arriba, columna)
ESCALA_REAL = E.ESCALA_HERRAMIENTAS          # herramientas reales: 2.1× (es maqueta de juguete)
S_SILUETA = (E.TABLERO_TAM[0] / 4) / 0.675   # las 9 siluetas pintadas crecen con su lugar (antes 0.675 m)
SEPARACION = 0.02                            # holgura extra entre la herramienta y el tablero (sombra horneada)
GRUPO = {"cronometro": 2, "computadora": 3, "altimetro": 4}   # atributo «grupo» (rincon.py separa por él)
GRUPO_AGUJA = 10                             # la aguja suelta lleva GRUPO + GRUPO_AGUJA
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
def herramienta(nombre, col, x, z):
    """Versión de lejos (herramientas.py, detalle=False) puesta en su lugar del tablero; con aguja suelta si tiene."""
    P, A = comun.Pieza(), comun.Pieza()
    H.CONSTRUIR[nombre](P, False, A) if nombre in H.CON_AGUJA else H.CONSTRUIR[nombre](P, False)
    obs = [comun.marcar(H.a_tablero(P.objeto(nombre, col), x, z, Y_CARA, SEPARACION), GRUPO[nombre])]
    if nombre in H.CON_AGUJA:
        a = H.a_tablero(A.objeto(nombre + "_aguja", col), x, z, Y_CARA, SEPARACION)
        obs.append(comun.marcar(a, GRUPO[nombre] + GRUPO_AGUJA))
    return obs


def pivote_aguja(nombre):
    f, c = next(k for k, v in REALES.items() if v == nombre)
    x, z = celda(f, c)
    return H.pivote_aguja(nombre, x, z, Y_CARA, SEPARACION)


def huella(P, nombre, x, z):
    """Silueta pintada de la herramienta: su huella real × ESCALA_REAL, 12 mm más grande alrededor."""
    for forma in H.HUELLA[nombre]:
        if forma[0] == "disco":
            disco(P, x, z, forma[1] * ESCALA_REAL + 0.012, 28)
        else:
            w, h = forma[1] * ESCALA_REAL / 2 + 0.012, forma[2] * ESCALA_REAL / 2 + 0.012
            placa(P, x - w, x + w, z - h, z + h)


def origen(nombre):
    """Origen de la herramienta (el mismo en herramientas-tablero.glb y en herramientas-heroe.glb)."""
    f, c = next(k for k, v in REALES.items() if v == nombre)
    x, z = celda(f, c)
    return H.origen(x, z, Y_CARA, SEPARACION)


def ganchos_sueltos(P):
    """De cerca: ganchos J vacíos en las esquinas de los lugares (donde el tablero se ve con sus agujeros)."""
    w, h = ANCHO / COLS, ALTO / FILAS
    for c in range(1, COLS):
        x = CX - ANCHO / 2 + c * w
        for z in (CZ + ALTO / 2 - 0.07, CZ - ALTO / 2 + 0.05, CZ + h / 2 - 0.02):
            D.gancho_j(P, (x, Y_CARA, z), "metal", largo=0.06, alto=0.03, grosor=0.007)


def construir(col, detalle=False):
    """detalle=True (lote 2.8, paquete «herramientas»): siluetas con borde pintado y ganchos J sueltos.
    Las herramientas reales no cambian (tienen su propio paquete: herramientas-heroe.glb)."""
    P = comun.Pieza()
    tablero(P)
    if detalle:
        ganchos_sueltos(P)
    nombres = iter(SILUETAS)
    herramientas = []
    for f in range(FILAS):
        for c in range(COLS):
            x, z = celda(f, c)
            real = REALES.get((f, c))
            if not real:
                T = comun.Pieza()
                nombre = next(nombres)
                silueta(T, nombre, x, z)
                comun.incrustar(P, T, comun.en_punto((x, Y_CARA, z), (S_SILUETA, 1.0, S_SILUETA)))
                if detalle:                                  # borde pintado: la misma silueta un poco más grande, detrás
                    B = comun.Pieza()
                    silueta(B, nombre, x, z)
                    B.mats = ["silueta_borde" if m == "silueta" else m for m in B.mats]
                    comun.incrustar(P, B, Matrix.Translation((0, 0.0006, 0)) @
                                    comun.en_punto((x, Y_CARA, z), (S_SILUETA * 1.07, 1.0, S_SILUETA * 1.07)))
                continue
            alto = H.TOPE[real] * ESCALA_REAL + 0.012                                # gancho justo arriba
            P.viga((x, Y_CARA, z + alto), (x, Y_CARA - 0.08, z + alto + 0.025), 0.014, 0.014, "metal", bisel=0.003)
            huella(P, real, x, z)                                                    # su silueta (asoma alrededor)
            herramientas += herramienta(real, col, x, z)
    return {"fijo": [P.objeto("Tablero_sombras", col)], "herramientas": herramientas}


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = comun.correr("Taller_tablero", construir)
