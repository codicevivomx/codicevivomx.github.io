"""
lonas.py — Fuente de verdad de lo «próximamente», bajo lona: banco de robótica y mesa de química con campana
(Taller Códice Vivo, lote 2.3 «mobiliario»).

Solo la pieza (para revisarla):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/lonas.py
La salida la hace rincon.py: los muebles van al mobiliario (horneados como si no hubiera lona, para que al
destaparlos ya traigan su luz) y las lonas a lonas.glb (un material). En vivo se ejecuta este mismo archivo.
Arma la escena «Taller_lonas»; no toca otras escenas.

  · Robótica: banco de 1.65 × 0.68 × 1.0 m en x -3.2, z 2.1 de three (= y -2.1 de Blender), bajo manta cruda.
  · Química: mesa de laboratorio a lo largo de Z en x -5.55, z 0.9 de three (0.75 × 1.8 m) con campana de
    extracción y su ducto que sube al remate del muro; todo bajo manta cruda (el ducto asoma).
Cada lona lleva una etiqueta menta de «próximamente» colgada de un cordón, del lado que ve la cámara.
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
import detalle as D
importlib.reload(D)
from mathutils import Vector
import escala as E
importlib.reload(E)

ROBOTICA = (*E.ROBOTICA, 1.9, 0.8, 0.95)              # x, y del centro, largo (x), fondo (y), alto (lote 2.7)
QUIMICA = (*E.QUIMICA, 0.85, 1.55, 0.95)              # x, y del centro, fondo (x), largo (y), alto
CAMPANA_ALTO = 2.15


def robotica(P):
    cx, cy, l, f, h = ROBOTICA
    x0, x1, y0, y1 = cx - l / 2, cx + l / 2, cy - f / 2, cy + f / 2
    P.rango(x0, x1, y0, y1, h - 0.06, h, "lamina", bisel=0.02)
    for x in (x0 + 0.06, x1 - 0.06):
        for y in (y0 + 0.06, y1 - 0.06):
            P.rango(x - 0.035, x + 0.035, y - 0.035, y + 0.035, 0, h - 0.06, "metal_oscuro", bisel=0.01, sin_abajo=True)
    P.rango(x0 + 0.06, x1 - 0.06, y0 + 0.06, y1 - 0.06, 0.2, 0.235, "lamina", bisel=0.008)
    P.rango(cx - 0.38, cx + 0.14, cy - 0.2, cy + 0.2, h, h + 0.24, "caja_azul", bisel=0.025)    # un robot en caja
    return (x0, x1, y0, y1, h + 0.24)


def quimica(P):
    cx, cy, f, l, h = QUIMICA
    x0, x1, y0, y1 = cx - f / 2, cx + f / 2, cy - l / 2, cy + l / 2
    P.rango(x0, x1, y0, y1, h - 0.06, h, "gris", bisel=0.02)                                   # cubierta
    P.rango(x0 + 0.04, x1 - 0.04, y0 + 0.04, y1 - 0.04, 0, h - 0.06, "crema", bisel=0.02, sin_abajo=True)   # gabinete
    P.rango(x0 + 0.05, x1 - 0.2, y0 + 0.18, y1 - 0.18, h, CAMPANA_ALTO, "crema", bisel=0.03)   # campana
    P.rango(x1 - 0.21, x1 - 0.19, y0 + 0.24, y1 - 0.24, h + 0.22, CAMPANA_ALTO - 0.22, "vidrio_puerta")   # ventana
    P.tronco((cx - 0.15, cy, CAMPANA_ALTO), 0.12, 0.12, E.ALTO - CAMPANA_ALTO, 14, "metal")    # ducto
    return (x0, x1, y0, y1, CAMPANA_ALTO)


EW, EH = 0.22, 0.15                     # etiqueta: ancho × alto (juguete)


def etiqueta(L, x, y, z, eje, detalle=False):
    """Etiqueta menta colgada de un cordón; eje: hacia dónde mira ("-y" o "+x"). De cerca dice «PRONTO» a mano."""
    renglones = ((0.12, 0.04), (0.09, 0.07))                                    # «letras»: ancho, bajada
    if eje == "-y":
        L.rango(x - EW / 2, x + EW / 2, y - 0.005, y, z - EH, z, "etiqueta", bisel=0.003)
        if detalle:
            D.escribir(L, "PRONTO", (x - EW / 2 + 0.018, y - 0.0052, z - 0.07), (1, 0, 0), (0, 0, 1), 0.04, "tinta",
                       grosor=0.0008, semilla=1)
            D.garabato(L, (x - EW / 2 + 0.02, y - 0.0052, z - EH + 0.018), (1, 0, 0), (0, 0, 1), EW * 0.7, 0.014,
                       "tinta", semilla=2)
        else:
            for w, b in renglones:
                L.rango(x - w / 2, x + w / 2, y - 0.0065, y - 0.005, z - b - 0.012, z - b, "tinta")
        L.viga((x, y + 0.003, z + 0.09), (x, y - 0.002, z), 0.005, 0.005, "tinta")      # cordón
    else:
        L.rango(x, x + 0.005, y - EW / 2, y + EW / 2, z - EH, z, "etiqueta", bisel=0.003)
        if detalle:
            D.escribir(L, "PRONTO", (x + 0.0052, y - EW / 2 + 0.018, z - 0.07), (0, 1, 0), (0, 0, 1), 0.04, "tinta",
                       grosor=0.0008, semilla=3)
            D.garabato(L, (x + 0.0052, y - EW / 2 + 0.02, z - EH + 0.018), (0, 1, 0), (0, 0, 1), EW * 0.7, 0.014,
                       "tinta", semilla=4)
        else:
            for w, b in renglones:
                L.rango(x + 0.005, x + 0.0065, y - w / 2, y + w / 2, z - b - 0.012, z - b, "tinta")
        L.viga((x - 0.003, y, z + 0.09), (x + 0.002, y, z), 0.005, 0.005, "tinta")


def amarre_robotica(L, x, y0, y1, zt):
    """Mecate por encima de la lona, de un lado al otro, con nudo y punta colgando al frente."""
    a, b = y0 - 0.06, y1 + 0.06
    pts = [(x, a, zt - 0.28), (x, a, zt + 0.03), (x, y0 - 0.02, zt + 0.07), (x, (y0 + y1) / 2, zt + 0.055),
           (x, y1 + 0.02, zt + 0.07), (x, b, zt + 0.03), (x, b, zt - 0.28)]
    D.cuerda(L, pts, 0.007, "cuerda", cerrada=False)
    L.esfera((x, a - 0.004, zt - 0.28), 0.016, "cuerda", seg=8, anillos=6)                 # nudo
    D.cuerda(L, [(x, a - 0.006, zt - 0.29), (x + 0.02, a - 0.012, zt - 0.4), (x + 0.01, a - 0.01, zt - 0.5)], 0.006,
             "cuerda", cerrada=False)


def amarre_quimica(L, x0, x1, y0, y1, z):
    """Mecate rodeando la lona alta de química a la altura z (cuadro cerrado) con nudo."""
    e = 0.07
    D.cuerda(L, [(x0 - e, y0 - e, z), (x1 + e, y0 - e, z), (x1 + e, y1 + e, z), (x0 - e, y1 + e, z)], 0.007, "cuerda")
    L.esfera((x1 + e + 0.004, y0 + 0.25, z), 0.016, "cuerda", seg=8, anillos=6)


def construir(col, detalle=False):
    """Lonas en dos mallas con nombre (lote 2.8): Lona_robotica y Lona_quimica.
    detalle=True (paquete «proximamente»): más pliegues, amarres de mecate, etiqueta escrita y una caja asomando."""
    P = comun.Pieza()
    L1, L2 = comun.Pieza(), comun.Pieza()
    x0, x1, y0, y1, zt = robotica(P)
    if detalle:
        L1.lona(x0, x1, y0, y1, zt + 0.04, 0.12, "lona", semilla=1, cortes=12, pliegue=0.022)
        for xa in (x0 + 0.38, x1 - 0.38):
            amarre_robotica(L1, xa, y0, y1, zt + 0.04)
        P.rango(x1 - 0.32, x1 + 0.03, y0 - 0.13, y0 + 0.14, 0, 0.22, "carton", bisel=0.01)          # caja asomando
        P.rango(x1 - 0.2, x1 + 0.03, y0 - 0.1305, y0 - 0.13, 0.1, 0.13, "papel")                    # cinta
    else:
        L1.lona(x0, x1, y0, y1, zt + 0.04, 0.12, "lona", semilla=1)          # 4 cm de holgura sobre la caja
    etiqueta(L1, x0 + 0.36, y0 - 0.075, zt - 0.06, "-y", detalle)
    x0, x1, y0, y1, zt = quimica(P)
    if detalle:
        L2.lona(x0, x1, y0, y1, zt, 0.1, "lona", cortes=14, semilla=2, pliegue=0.022)
        for z in (0.98, 1.72):
            amarre_quimica(L2, x0, x1, y0, y1, z)
    else:
        L2.lona(x0, x1, y0, y1, zt, 0.1, "lona", cortes=6, semilla=2)
    etiqueta(L2, x1 + 0.075, y0 + 0.42, 1.45, "+x", detalle)
    return {"fijo": [P.objeto("Bajo_lona", col)],
            "lonas": [comun.marcar(L1.objeto("Lona_robotica", col), 1), comun.marcar(L2.objeto("Lona_quimica", col), 1)]}


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = comun.correr("Taller_lonas", construir)
