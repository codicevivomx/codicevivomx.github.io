"""
muro.py — Fuente de verdad de lo que va colgado en el muro del fondo: corcho de progreso y tablero eléctrico
(Taller Códice Vivo, lote 2.3 «mobiliario»).

Solo la pieza (para revisarla):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/muro.py
La salida la hace rincon.py. En vivo (MCP de Blender) se ejecuta este mismo archivo.
Arma la escena «Taller_muro»; no toca otras escenas.

  · Corcho de progreso: x 4.65, centro a 1.65 m, 1.5 × 1.0 m, marco de madera, 3 notas y chinches. La textura
    del corcho sale en el horneado (pase de variación, color «corcho»).
  · Tablero eléctrico (siembra): caja de breakers en x 3.15, centro a 1.4 m, con 3 tubos conduit que suben
    hasta el remate del muro (3.4 m), por la izquierda de la ventana.
Muro del fondo en y = 3 de Blender (= z −3 de three).
"""
import bpy, os, sys, importlib
from math import radians, sin, cos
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
import escala as E
importlib.reload(E)
import detalle as D
importlib.reload(D)

Y = E.Y1                                  # lote 2.7: escala.py
CORCHO = (*E.CORCHO, 1.25, 0.95)          # x, z del centro, ancho, alto
BREAKERS = (*E.BREAKERS, 0.5, 0.66)
NOTAS = [(-0.36, 0.17, 0.25, 0.22, -6, "nota_amarilla", "coral"), (0.06, 0.2, 0.27, 0.2, 4, "nota_menta", "caja_azul"),
         (0.34, -0.17, 0.29, 0.25, -3, "nota_coral", "advertencia")]   # dx, dz, ancho, alto, giro°, papel, chinche
# Lote 2.8 (de cerca): lo que dice cada nota, escrito a mano (renglones de arriba abajo).
TEXTOS = [["GIS", "PILAS AA"], ["v = g·t", "g = 10"], ["SALTO 3", "5 15 25 m"]]
CHINCHETAS_SUELTAS = [(-0.5, -0.32, "menta"), (-0.12, -0.36, "coral"), (0.52, 0.36, "caja_azul")]   # dx, dz, color
BREAKERS_FILAS, BREAKERS_POR_FILA = 2, 5
ETIQUETAS_BREAKERS = ["LUZ", "CONTACTOS", "PORTON", "TALLER", "BOMBA", "FOCOS", "LAMPARA", "PC", "RESERVA", "GENERAL"]


def corcho(P, detalle=False):
    cx, cz, w, h = CORCHO
    P.rango(cx - w / 2, cx + w / 2, Y - 0.02, Y, cz - h / 2, cz + h / 2, "corcho", sin=("+y",))
    e = 0.055
    for a, b, c, d in ((cx - w / 2 - e, cx + w / 2 + e, cz - h / 2 - e, cz - h / 2),
                       (cx - w / 2 - e, cx + w / 2 + e, cz + h / 2, cz + h / 2 + e),
                       (cx - w / 2 - e, cx - w / 2, cz - h / 2, cz + h / 2), (cx + w / 2, cx + w / 2 + e, cz - h / 2, cz + h / 2)):
        P.rango(a, b, Y - 0.04, Y, c, d, "madera", mat_canto="madera_canto", bisel=0.015, sin=("+y",))
    yn = Y - 0.022
    for dx, dz, nw, nh, giro, papel, chinche in NOTAS:
        x, z = cx + dx, cz + dz
        g = radians(giro)
        p0 = (x - nw / 2 * cos(g), yn, z - nw / 2 * sin(g))
        p1 = (x + nw / 2 * cos(g), yn, z + nw / 2 * sin(g))
        P.viga(p0, p1, 0.002, nh, papel)
        top = (x - nh * 0.4 * sin(g), z + nh * 0.4 * cos(g))
        if not detalle:
            for k in range(3):                                                     # renglones (de lejos)
                off = nh * (0.18 - 0.16 * k)
                q0 = (p0[0] + 0.03 * cos(g) - off * sin(g), yn - 0.0012, p0[2] + 0.03 * sin(g) + off * cos(g))
                q1 = (p1[0] - 0.05 * cos(g) - off * sin(g), yn - 0.0012, p1[2] - 0.05 * sin(g) + off * cos(g))
                P.viga(q0, q1, 0.0005, 0.006, "tinta")
            P.tronco((top[0], yn - 0.014, top[1]), 0.013, 0.013, 0.012, 12, chinche, eje="Y")
            continue
        # De cerca: escrito a mano sobre el papel girado (u a lo largo, v hacia arriba) y chincheta de plástico.
        k_n = NOTAS.index((dx, dz, nw, nh, giro, papel, chinche))
        u, v = Vector((cos(g), 0, sin(g))), Vector((-sin(g), 0, cos(g)))
        for r, texto in enumerate(TEXTOS[k_n]):
            alto = nh * 0.17
            o = Vector((x, yn - 0.0011, z)) - u * (nw / 2 - 0.022) + v * (nh * 0.12 - r * nh * 0.3)
            D.escribir(P, texto, o, u, v, alto, "tinta", grosor=0.0008, semilla=k_n * 10 + r)
        D.garabato(P, Vector((x, yn - 0.0011, z)) - u * (nw / 2 - 0.022) - v * (nh * 0.38), u, v, nw * 0.6, nh * 0.06,
                   "tinta", semilla=k_n)
        D.chincheta(P, (top[0], yn - 0.001, top[1]), (0, -1, 0), chinche)
    if detalle:
        for dx, dz, color in CHINCHETAS_SUELTAS:
            D.chincheta(P, (cx + dx, Y - 0.021, cz + dz), (0, -1, 0), color)


def breakers(P, detalle=False):
    """Centro de carga sin puerta (lote 2.8): fondo gris con 2 filas de 5 breakers y sus etiquetas.
    De lejos: dos tiras de breakers; de cerca: cada breaker con su palanca, etiqueta escrita a mano y tornillos."""
    cx, cz, w, h = BREAKERS
    yf = Y - 0.13
    P.rango(cx - w / 2, cx + w / 2, yf, Y, cz - h / 2, cz + h / 2, "lamina", bisel=0.02, sin=("+y",))
    P.rango(cx - w / 2 + 0.03, cx + w / 2 - 0.03, yf - 0.004, yf, cz - h / 2 + 0.03, cz + h / 2 - 0.03, "gris")   # fondo
    P.rango(cx - 0.12, cx + 0.12, yf - 0.006, yf - 0.004, cz + h / 2 - 0.09, cz + h / 2 - 0.05, "advertencia")    # aviso
    P.rango(cx - 0.03, cx + 0.03, yf - 0.007, yf - 0.006, cz + h / 2 - 0.085, cz + h / 2 - 0.055, "tinta")
    filas_z = [cz + 0.06, cz - 0.14]
    bw = (w - 0.12) / BREAKERS_POR_FILA
    for fz in filas_z:
        x0 = cx - w / 2 + 0.06
        if not detalle:
            P.rango(x0, x0 + bw * BREAKERS_POR_FILA, yf - 0.03, yf - 0.004, fz - 0.045, fz + 0.045, "breaker")
            continue
        P.rango(x0 - 0.005, x0 + bw * BREAKERS_POR_FILA + 0.005, yf - 0.01, yf - 0.004, fz - 0.05, fz + 0.05, "metal")  # riel
        for k in range(BREAKERS_POR_FILA):
            bx = x0 + (k + 0.5) * bw
            P.rango(bx - bw / 2 + 0.002, bx + bw / 2 - 0.002, yf - 0.03, yf - 0.01, fz - 0.045, fz + 0.045, "breaker",
                    bisel=0.003)
            arriba = (k + (fz < cz)) % 4 != 3                                       # uno abajo (apagado)
            P.rango(bx - 0.008, bx + 0.008, yf - 0.045, yf - 0.03, fz + (0.0 if arriba else -0.025),
                    fz + (0.025 if arriba else 0.0), "papel", bisel=0.002)                      # palanca
            i = filas_z.index(fz) * BREAKERS_POR_FILA + k
            P.rango(bx - bw / 2 + 0.004, bx + bw / 2 - 0.004, yf - 0.0045, yf - 0.004, fz - 0.085, fz - 0.058, "papel")
            D.escribir(P, ETIQUETAS_BREAKERS[i][:7], (bx - bw / 2 + 0.006, yf - 0.0046, fz - 0.08), (1, 0, 0), (0, 0, 1),
                       min(0.016, (bw - 0.012) / max(1, len(ETIQUETAS_BREAKERS[i][:7])) / 0.8), "tinta", grosor=0.0005,
                       semilla=i)
    if detalle:
        for sx in (-1, 1):
            for sz in (-1, 1):
                D.tornillo_hex(P, (cx + sx * (w / 2 - 0.018), yf, cz + sz * (h / 2 - 0.018)), (0, -1, 0), 0.006, 0.004,
                               "acero_gastado")
    x_c = cx - w / 2 - 0.06
    for k, x in enumerate((x_c, x_c + 0.055, x_c + 0.11)):                    # conduit: sale arriba, sube al remate
        P.tronco((x, Y - 0.035, cz + h / 2 - 0.02), 0.016, 0.016, E.ALTO - (cz + h / 2 - 0.02), 10, "metal")
        for z in (2.05, 2.65):
            P.rango(x - 0.025, x + 0.025, Y - 0.06, Y, z, z + 0.03, "metal_oscuro")            # abrazaderas
            if detalle:
                for s in (-1, 1):
                    D.tornillo_hex(P, (x + s * 0.019, Y - 0.06, z + 0.015), (0, -1, 0), 0.004, 0.003, "acero_gastado")
    P.rango(x_c - 0.03, cx - w / 2, Y - 0.06, Y - 0.01, cz + h / 2 - 0.05, cz + h / 2, "metal")   # caja de paso


def tornilleria_porton(P):
    """De cerca: pernos en la cara de adentro de los postes y del cabezal del portón (cascaron.porton)."""
    h = E.CLARO_ANCHO / 2
    xc = E.X1 - 0.14
    for s in (-1, 1):
        for z in [0.25 + 0.45 * k for k in range(int((E.CLARO_ALTO + 0.1) / 0.45) + 1)]:
            for dy in (0.05, 0.15):
                D.tornillo_hex(P, (xc, s * (h + dy), z), (-1, 0, 0), 0.009, 0.006, "acero_gastado", giro=0.3 * s)
        for z in (0.4, 1.2, 2.0):                                                # guías: remaches
            D.tornillo_hex(P, (E.X1 - 0.26, s * (h - 0.03), z), (-1, 0, 0), 0.006, 0.004, "acero_gastado")
    for y in [-h + 0.3 + 0.5 * k for k in range(int((2 * h - 0.6) / 0.5) + 1)]:
        D.tornillo_hex(P, (xc, y, E.CLARO_ALTO + 0.125), (-1, 0, 0), 0.009, 0.006, "acero_gastado")


def construir(col, detalle=False):
    P = comun.Pieza()
    corcho(P, detalle)
    breakers(P, detalle)
    if detalle:
        tornilleria_porton(P)
    return {"fijo": [P.objeto("Muro_cosas", col)]}


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = comun.correr("Taller_muro", construir)
