"""
banco.py — Fuente de verdad del banco corrido de trabajo (Taller Códice Vivo, lote 2.3 «mobiliario»).

Solo la pieza (para revisarla):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/banco.py
La salida la hace rincon.py (mobiliario.glb, horneado). En vivo (MCP de Blender) se ejecuta este mismo archivo.
Arma la escena «Taller_banco»; no toca otras escenas.

Banco contra el muro del fondo: centro en x 0, z -2.6 de three (= y 2.6 de Blender), 3.75 × 0.68 m, 0.9 m de
alto. Cubierta de madera con canto redondo, estructura de tubo metálico (6 patas, bastidor y entrepaño bajo).
Encima: tornillo de banco, caja de herramientas y dos botes.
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
import bmesh
from math import sin, cos, pi
from mathutils import Vector

# Lote 2.7 «escala de juguete»: cubierta de 8.5 cm con canto redondo de 3.5 cm, patas de 8 cm, objetos al 130 %.
CENTRO = E.BANCO
LARGO, FONDO, ALTO, G = 3.2, 0.8, 0.92, 0.085
K = E.JUGUETE


def trapo(P, x, y_canto, z_cubierta):
    """Trapo de franela doblado sobre el canto del frente: una parte arriba y otra colgando, con pliegues."""
    tmp = bmesh.new()
    n_x, perfil = 9, [(0.17, 0.0), (0.09, 0.0), (0.02, -0.002), (-0.012, -0.02), (-0.018, -0.08), (-0.014, -0.15)]
    filas = []
    for i in range(n_x):
        t = i / (n_x - 1)
        xx = x - 0.11 + 0.22 * t
        pl = 0.006 * sin(t * 2 * pi * 2.3)
        filas.append([tmp.verts.new((xx, y_canto + dy + pl * (dz < 0), z_cubierta + 0.003 + dz + abs(pl) * (dz == 0)))
                      for dy, dz in perfil])
    for i in range(n_x - 1):
        for j in range(len(perfil) - 1):
            f = tmp.faces.new((filas[i][j], filas[i][j + 1], filas[i + 1][j + 1], filas[i + 1][j]))   # normal hacia afuera
            f.material_index = P.mi("trapo")
            f.smooth = True
    P._agregar(tmp)


def cajonera(P, x0, y0, zb, detalle):
    """Dos cajones colgados bajo la cubierta, entre la pata izquierda y la del centro; jaladeras de acero."""
    w, z1, z0 = 0.42, zb - 0.075, zb - 0.3
    P.rango(x0, x0 + 2 * w, y0 + 0.07, y0 + 0.62, z0, z1, "madera_oscura", bisel=0.012, mat_canto="madera_canto")
    for k in range(2):
        xa = x0 + k * w
        P.rango(xa + 0.012, xa + w - 0.012, y0 + 0.06, y0 + 0.07, z0 + 0.012, z1 - 0.012, "madera", bisel=0.008,
                mat_canto="madera_canto")
        jx, jz = xa + w / 2, (z0 + z1) / 2 + 0.02
        if not detalle:
            P.rango(jx - 0.06, jx + 0.06, y0 + 0.04, y0 + 0.06, jz - 0.008, jz + 0.008, "metal")
            continue
        # Jaladera de arco (gastada al centro, donde se agarra) y sus dos tornillos.
        for s in (-1, 1):
            P.viga((jx + s * 0.06, y0 + 0.06, jz), (jx + s * 0.055, y0 + 0.035, jz), 0.012, 0.012, "metal")
            D.tornillo_hex(P, (jx + s * 0.06, y0 + 0.06, jz), (0, -1, 0), 0.005, 0.003, "acero_gastado")
        P.viga((jx - 0.058, y0 + 0.034, jz), (jx + 0.058, y0 + 0.034, jz), 0.012, 0.012, "metal")
        P.viga((jx - 0.025, y0 + 0.0335, jz), (jx + 0.025, y0 + 0.0335, jz), 0.0125, 0.0125, "acero_gastado")
        P.rango(xa + w / 2 - 0.045, xa + w / 2 + 0.045, y0 + 0.0595, y0 + 0.06, z1 - 0.06, z1 - 0.035, "papel")  # etiqueta
        D.escribir(P, ("BROCAS", "LIJAS")[k][:6], (xa + w / 2 - 0.04, y0 + 0.0594, z1 - 0.057), (1, 0, 0), (0, 0, 1),
                   0.016, "tinta", grosor=0.0005, semilla=40 + k)


def construir(col, detalle=False):
    """detalle=True (lote 2.8, paquete «herramientas»): tornillo de banco detallado, caja con broches, brochas y
    lápices en los botes, trapo y jaladeras gastadas. La cajonera va en las dos versiones (gemelas)."""
    P = comun.Pieza()
    cx, cy = CENTRO
    x0, x1, y0, y1 = cx - LARGO / 2, cx + LARGO / 2, cy - FONDO / 2, cy + FONDO / 2
    P.rango(x0, x1, y0, y1, ALTO - G, ALTO, "madera", bisel=0.035, segmentos=4, mat_canto="madera_canto",
            mat_bisel="madera_bisel")
    zb = ALTO - G
    d = 0.1
    for x in (x0 + d, cx, x1 - d):                                            # 6 patas robustas
        for y in (y0 + d, y1 - d):
            P.rango(x - 0.04, x + 0.04, y - 0.04, y + 0.04, 0, zb, "metal_oscuro", bisel=0.015, sin_abajo=True)
    for z, h in ((zb - 0.07, 0.07), (0.15, 0.055)):                           # bastidor y travesaños
        for y in (y0 + d, y1 - d):
            P.rango(x0 + d, x1 - d, y - 0.025, y + 0.025, z, z + h, "metal_oscuro", bisel=0.008)
        for x in (x0 + d, x1 - d):
            P.rango(x - 0.025, x + 0.025, y0 + d, y1 - d, z, z + h, "metal_oscuro", bisel=0.008)
    P.rango(x0 + 0.12, x1 - 0.12, y0 + 0.12, y1 - 0.12, 0.205, 0.245, "madera_oscura", bisel=0.012,
            mat_canto="madera_canto")
    cajonera(P, x0 + d + 0.06, y0, zb, detalle)
    if detalle:
        trapo(P, cx - 0.25, y0, ALTO)
    T = comun.Pieza()                         # lo de encima se arma a escala real y se agranda K sobre su base
    P_final, P = P, T
    # Tornillo de banco (a la izquierda, en el canto del frente).
    tx = x0 + 0.5
    P.rango(tx - 0.11, tx + 0.11, y0 + 0.02, y0 + 0.24, ALTO, ALTO + 0.03, "tornillo_banco", bisel=0.004)   # base
    P.rango(tx - 0.08, tx + 0.08, y0 + 0.10, y0 + 0.22, ALTO + 0.03, ALTO + 0.15, "tornillo_banco", bisel=0.005)  # mordaza fija
    P.rango(tx - 0.08, tx + 0.08, y0 - 0.02, y0 + 0.05, ALTO + 0.05, ALTO + 0.15, "tornillo_banco", bisel=0.005)  # móvil
    P.rango(tx - 0.075, tx + 0.075, y0 + 0.05, y0 + 0.10, ALTO + 0.13, ALTO + 0.15, "metal")                   # quijadas
    P.tronco((tx, y0 - 0.02, ALTO + 0.09), 0.012, 0.012, 0.20, 8, "metal", eje="Y")                            # husillo
    P.tronco((tx - 0.12, y0 - 0.05, ALTO + 0.09), 0.008, 0.008, 0.24, 8, "metal", eje="X")                     # palanca
    if detalle:
        for k in range(7):                                                  # quijadas estriadas (las dos)
            zq = ALTO + 0.135 + k * 0.0022
            for yq in (y0 + 0.098, y0 + 0.052):
                P.rango(tx - 0.074, tx + 0.074, yq - 0.002, yq + 0.002, zq, zq + 0.0011, "acero_gastado")
        for k in range(9):                                                  # rosca del husillo
            P.toro((tx, y0 - 0.015 + k * 0.016, ALTO + 0.09), 0.0125, 0.0022, "metal", n=12, m=4, eje="Y")
        for s in (-1, 1):                                                   # bolas de la palanca
            P.esfera((tx + s * 0.12, y0 - 0.05, ALTO + 0.09), 0.013, "metal", seg=10, anillos=6)
        P.tronco((tx, y0 - 0.05, ALTO + 0.09), 0.018, 0.018, 0.03, 12, "metal_oscuro", eje="Y")                   # cubo
        for sx in (-1, 1):
            for sy in (0.04, 0.2):
                D.tornillo_hex(T, (tx + sx * 0.09, y0 + sy, ALTO + 0.03), (0, 0, 1), 0.008, 0.005, "acero_gastado")
        P.tronco((tx + 0.13, y0 + 0.13, ALTO), 0.02, 0.02, 0.025, 10, "metal_oscuro")                           # traba del giro
        P.viga((tx + 0.13, y0 + 0.13, ALTO + 0.018), (tx + 0.2, y0 + 0.11, ALTO + 0.022), 0.008, 0.008, "metal")
    comun.incrustar(P_final, T, comun.en_punto((tx, y0 + 0.12, ALTO), K))
    # Caja de herramientas (roja) y dos botes.
    bx = cx + 0.7
    P.rango(bx - 0.26, bx + 0.26, cy - 0.12, cy + 0.12, ALTO, ALTO + 0.18, "caja_herr", bisel=0.008)
    P.rango(bx - 0.265, bx + 0.265, cy - 0.125, cy + 0.125, ALTO + 0.18, ALTO + 0.23, "caja_herr", bisel=0.01)
    P.rango(bx - 0.27, bx + 0.27, cy - 0.128, cy + 0.128, ALTO + 0.175, ALTO + 0.19, "metal_oscuro")          # bisagra
    for s in (-1, 1):
        P.rango(bx + s * 0.11 - 0.012, bx + s * 0.11 + 0.012, cy - 0.01, cy + 0.01, ALTO + 0.23, ALTO + 0.28, "metal_oscuro")
    P.rango(bx - 0.122, bx + 0.122, cy - 0.012, cy + 0.012, ALTO + 0.27, ALTO + 0.29, "metal_oscuro", bisel=0.005)  # asa
    for k, (dx, r, h, m) in enumerate(((0.5, 0.045, 0.14, "caja_azul"), (0.62, 0.035, 0.10, "advertencia"))):
        P.tronco((bx + dx, cy + 0.12, ALTO), r, r, h, 24 if detalle else 14, m)
        P.tronco((bx + dx, cy + 0.12, ALTO + h), r * 0.95, r * 0.95, 0.006, 24 if detalle else 14, "metal")
    if detalle:
        for s in (-1, 1):                                                   # broches de la caja
            P.rango(bx + s * 0.17 - 0.018, bx + s * 0.17 + 0.018, cy - 0.132, cy - 0.124, ALTO + 0.15, ALTO + 0.2,
                    "metal", bisel=0.002)
            P.rango(bx + s * 0.17 - 0.01, bx + s * 0.17 + 0.01, cy - 0.136, cy - 0.131, ALTO + 0.175, ALTO + 0.21,
                    "acero_gastado", bisel=0.002)
        for k in range(5):                                                  # bisagra de piano (nudillos)
            P.tronco((bx - 0.24 + k * 0.12, cy + 0.128, ALTO + 0.18), 0.006, 0.006, 0.1, 8, "metal_oscuro", eje="X")
        # Brochas (cerdas arriba) en el bote azul y lápices en el amarillo.
        for j, (ddx, ddy, alto, ancho) in enumerate(((-0.012, 0.0, 0.2, 0.034), (0.015, 0.012, 0.18, 0.026),
                                                     (0.004, -0.016, 0.17, 0.02))):
            bxx, byy = bx + 0.5 + ddx, cy + 0.12 + ddy
            inc = Vector((ddx, ddy, 1)).normalized()
            p0 = Vector((bxx, byy, ALTO + 0.03))
            p1 = p0 + inc * (alto - 0.07)
            P.viga(p0, p1, 0.012, 0.009, "madera_bisel")
            p2 = p1 + inc * 0.025
            P.viga(p1, p2, ancho * 0.9, 0.011, "aluminio")
            P.viga(p2, p2 + inc * 0.045, ancho, 0.013, "cerda")
        for j, (ddx, ddy, col_l) in enumerate(((-0.01, 0.008, "libro_1"), (0.012, -0.004, "caja_herr"),
                                               (0.0, -0.014, "hoja"), (0.01, 0.014, "caja_azul"))):
            bxx, byy = bx + 0.62 + ddx, cy + 0.12 + ddy
            inc = Vector((ddx * 3, ddy * 3, 1)).normalized()
            p0 = Vector((bxx, byy, ALTO + 0.02))
            p1 = p0 + inc * 0.15
            P.viga(p0, p1, 0.007, 0.007, col_l)
            P.viga(p1, p1 + inc * 0.016, 0.005, 0.005, "madera_bisel")
            P.viga(p1 + inc * 0.016, p1 + inc * 0.021, 0.002, 0.002, "tinta")
    comun.incrustar(P_final, T, comun.en_punto((bx, cy, ALTO), K))
    return {"fijo": [P_final.objeto("Banco", col)]}


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = comun.correr("Taller_banco", construir)
