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

ROBOTICA = (-3.2, -2.1, 1.65, 0.68, 1.0)              # x, y del centro, largo (x), fondo (y), alto
QUIMICA = (-5.55, -0.9, 0.75, 1.8, 0.9)               # x, y del centro, fondo (x), largo (y), alto
CAMPANA_ALTO = 2.3


def robotica(P):
    cx, cy, l, f, h = ROBOTICA
    x0, x1, y0, y1 = cx - l / 2, cx + l / 2, cy - f / 2, cy + f / 2
    P.rango(x0, x1, y0, y1, h - 0.04, h, "lamina", bisel=0.005)
    for x in (x0 + 0.04, x1 - 0.04):
        for y in (y0 + 0.04, y1 - 0.04):
            P.rango(x - 0.02, x + 0.02, y - 0.02, y + 0.02, 0, h - 0.04, "metal_oscuro", sin_abajo=True)
    P.rango(x0 + 0.04, x1 - 0.04, y0 + 0.04, y1 - 0.04, 0.2, 0.225, "lamina")
    P.rango(cx - 0.3, cx + 0.1, cy - 0.15, cy + 0.15, h, h + 0.18, "caja_azul", bisel=0.01)     # un robot en caja
    return (x0, x1, y0, y1, h + 0.18)


def quimica(P):
    cx, cy, f, l, h = QUIMICA
    x0, x1, y0, y1 = cx - f / 2, cx + f / 2, cy - l / 2, cy + l / 2
    P.rango(x0, x1, y0, y1, h - 0.04, h, "gris", bisel=0.005)                                  # cubierta
    P.rango(x0 + 0.03, x1 - 0.03, y0 + 0.03, y1 - 0.03, 0, h - 0.04, "crema", sin_abajo=True)   # gabinete
    P.rango(x0 + 0.05, x1 - 0.2, y0 + 0.2, y1 - 0.2, h, CAMPANA_ALTO, "crema", bisel=0.01)     # campana
    P.rango(x1 - 0.21, x1 - 0.19, y0 + 0.22, y1 - 0.22, h + 0.25, CAMPANA_ALTO - 0.25, "vidrio_puerta")   # ventana
    P.tronco((cx - 0.15, cy, CAMPANA_ALTO), 0.1, 0.1, 3.4 - CAMPANA_ALTO, 12, "metal")         # ducto
    return (x0, x1, y0, y1, CAMPANA_ALTO)


EW, EH = 0.18, 0.12                     # etiqueta: ancho × alto


def etiqueta(L, x, y, z, eje):
    """Etiqueta menta de 18 × 12 cm colgada de un cordón; eje: hacia dónde mira ("-y" o "+x")."""
    renglones = ((0.12, 0.04), (0.09, 0.07))                                    # «letras»: ancho, bajada
    if eje == "-y":
        L.rango(x - EW / 2, x + EW / 2, y - 0.005, y, z - EH, z, "etiqueta", bisel=0.003)
        for w, b in renglones:
            L.rango(x - w / 2, x + w / 2, y - 0.0065, y - 0.005, z - b - 0.012, z - b, "tinta")
        L.viga((x, y + 0.003, z + 0.09), (x, y - 0.002, z), 0.005, 0.005, "tinta")      # cordón
    else:
        L.rango(x, x + 0.005, y - EW / 2, y + EW / 2, z - EH, z, "etiqueta", bisel=0.003)
        for w, b in renglones:
            L.rango(x + 0.005, x + 0.0065, y - w / 2, y + w / 2, z - b - 0.012, z - b, "tinta")
        L.viga((x - 0.003, y, z + 0.09), (x + 0.002, y, z), 0.005, 0.005, "tinta")


def construir(col):
    P = comun.Pieza()
    L = comun.Pieza()
    x0, x1, y0, y1, zt = robotica(P)
    L.lona(x0, x1, y0, y1, zt + 0.04, 0.12, "lona", semilla=1)          # 4 cm de holgura sobre la caja
    etiqueta(L, x0 + 0.32, y0 - 0.075, zt - 0.06, "-y")
    x0, x1, y0, y1, zt = quimica(P)
    L.lona(x0, x1, y0, y1, zt, 0.1, "lona", cortes=6, semilla=2)
    etiqueta(L, x1 + 0.075, y0 + 0.45, 1.45, "+x")
    return {"fijo": [P.objeto("Bajo_lona", col)], "lonas": [comun.marcar(L.objeto("Lonas_proximamente", col), 1)]}


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = comun.correr("Taller_lonas", construir)
