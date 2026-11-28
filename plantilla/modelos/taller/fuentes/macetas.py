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
import escala as E
importlib.reload(E)

# Lote 2.7: macetas al 130 % y cada planta como objeto suelto «planta_k» (pivote en su base, para mecerse).
Z_ALFEIZAR, Y = E.V_ALFEIZAR, E.Y1 - 0.06
MACETAS = E.MACETAS
K = E.JUGUETE
GRUPO_PLANTA = 20                    # atributo «grupo»: planta_k lleva GRUPO_PLANTA + k (rincon.py la separa)


def bola(P, c, r, mat):
    tmp = bmesh.new()
    bmesh.ops.create_icosphere(tmp, subdivisions=1, radius=r)
    for v in tmp.verts:
        v.co += Vector(c)
    for f in tmp.faces:
        f.material_index = P.mi(mat)
        f.smooth = False
    P._agregar(tmp)


def base_planta(x):
    """Pivote de la planta: centro de la tierra (ya agrandada K)."""
    return (x, Y, Z_ALFEIZAR + 0.085 * K)


def maceta(P, x, tipo, Q):
    """Maceta en P y su planta en Q (las dos a escala real; construir() las agranda K)."""
    z = Z_ALFEIZAR
    P.tronco((x, Y, z), 0.036, 0.05, 0.085, 14, "terracota", tapa0=False)
    P.tronco((x, Y, z + 0.075), 0.053, 0.053, 0.018, 14, "terracota", tapa0=False)   # borde
    P.tronco((x, Y, z + 0.082), 0.047, 0.047, 0.002, 14, "tierra", tapa0=False)
    P = Q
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
    plantas = []
    for k, (x, tipo) in enumerate(MACETAS, start=1):
        T, Q = comun.Pieza(), comun.Pieza()
        maceta(T, x, tipo, Q)
        comun.incrustar(P, T, comun.en_punto((x, Y, Z_ALFEIZAR), K))
        Qk = comun.Pieza()
        comun.incrustar(Qk, Q, comun.en_punto((x, Y, Z_ALFEIZAR), K))
        plantas.append(comun.marcar(Qk.objeto(f"planta_{k}", col), GRUPO_PLANTA + k))
    return {"fijo": [P.objeto("Macetas", col)] + plantas}


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = comun.correr("Taller_macetas", construir)
