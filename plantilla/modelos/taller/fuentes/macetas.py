"""
macetas.py — Fuente de verdad de las macetas del alféizar (siembra de botánica) (Taller Códice Vivo, lote 2.3).

Solo la pieza (para revisarla):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/macetas.py
La salida la hace rincon.py. En vivo (MCP de Blender) se ejecuta este mismo archivo.
Arma la escena «Taller_macetas»; no toca otras escenas.

Tres macetas de barro en el alféizar interior de las ventanas de x 0.75 (dos) y x 3.75 (una), a 2.6 m:
una mata redonda, un cactus y una planta de hojas largas. Hojas low-poly (caras planas).
"""
import bpy, bmesh, os, sys, importlib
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

Z_ALFEIZAR, Y = 2.6, 2.955
MACETAS = [(0.42, "mata"), (1.08, "cactus"), (3.45, "hojas")]


def bola(P, c, r, mat):
    tmp = bmesh.new()
    bmesh.ops.create_icosphere(tmp, subdivisions=1, radius=r)
    for v in tmp.verts:
        v.co += Vector(c)
    for f in tmp.faces:
        f.material_index = P.mi(mat)
        f.smooth = False
    P._agregar(tmp)


def maceta(P, x, tipo):
    z = Z_ALFEIZAR
    P.tronco((x, Y, z), 0.036, 0.05, 0.085, 12, "terracota", tapa0=False)
    P.tronco((x, Y, z + 0.075), 0.053, 0.053, 0.018, 12, "terracota", tapa0=False)   # borde
    P.tronco((x, Y, z + 0.082), 0.047, 0.047, 0.002, 12, "tierra", tapa0=False)
    zt = z + 0.085
    if tipo == "mata":
        for dx, dy, dz, r, m in ((0, 0, 0.06, 0.06, "hoja"), (0.04, -0.02, 0.04, 0.042, "hoja_oscura"),
                                 (-0.035, 0.01, 0.045, 0.045, "hoja_oscura"), (0.01, -0.03, 0.1, 0.035, "hoja")):
            bola(P, (x + dx, Y + dy, zt + dz), r, m)
    elif tipo == "cactus":
        P.tronco((x, Y, zt), 0.028, 0.024, 0.13, 8, "hoja_oscura")
        P.tronco((x + 0.025, Y, zt + 0.05), 0.012, 0.01, 0.05, 6, "hoja_oscura")
        P.tronco((x - 0.026, Y, zt + 0.07), 0.011, 0.009, 0.04, 6, "hoja_oscura")
        bola(P, (x, Y, zt + 0.135), 0.012, "coral")                                   # flor
    else:
        for k in range(6):
            a = 2 * pi * k / 6 + 0.3
            P.viga((x, Y, zt), (x + 0.07 * cos(a), Y + 0.04 * sin(a), zt + 0.16 + 0.03 * (k % 2)), 0.004, 0.022,
                   "hoja" if k % 2 else "hoja_oscura")


def construir(col):
    P = comun.Pieza()
    for x, tipo in MACETAS:
        maceta(P, x, tipo)
    return {"fijo": [P.objeto("Macetas", col)]}


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = comun.correr("Taller_macetas", construir)
