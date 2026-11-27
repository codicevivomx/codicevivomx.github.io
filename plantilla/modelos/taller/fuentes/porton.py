"""
porton.py — Fuente de verdad de los paneles del portón seccional (Taller Códice Vivo, lote 2.2).

Solo la pieza (para revisarla):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/porton.py
Opciones (después de "--"):
    --abierto   arma los paneles en la posición abierta (sobre los rieles horizontales)
La salida (porton.glb) la hace rincon.py: construir(col) con el portón cerrado; para hornear usa una copia
abierta (prefijo «porton_abierto_»: no se exporta) para que la luz del cielo entre por el claro.

En vivo (MCP de Blender) se ejecuta este mismo archivo con ABIERTO en el namespace.
Arma la escena «Taller_porton»; no toca otras escenas.

Seis paneles horizontales de 4.8 × 0.45 m (porton_panel_1 abajo … porton_panel_6 arriba), cada uno un
objeto con el origen en su centro, para animar que suben. Marco, rieles y tambor están en el cascarón.
Cada panel lleva en sus extras las dos posiciones en ejes de three.js (+Y arriba):
    cerrado_pos [x, y, z] · abierto_pos [x, y, z] · abierto_rot [rx, ry, rz] (Euler XYZ, radianes)
Abierto: el panel queda horizontal sobre los rieles (z = 2.85 m), el de arriba más adentro.
Sin lightmap (se mueven): la página los dibuja con el color de la paleta y una luz sencilla.
"""
import bpy, os, sys, importlib
from math import radians, pi

sys.dont_write_bytecode = True
try:
    AQUI = os.path.dirname(os.path.abspath(__file__))
except NameError:
    AQUI = os.getcwd()
if AQUI not in sys.path:
    sys.path.insert(0, AQUI)
import comun
importlib.reload(comun)

N_PANELES = 6
ANCHO, ALTO_CLARO = 4.8, 2.7
H = ALTO_CLARO / N_PANELES          # 0.45 m
GRUESO = 0.045
X_PLANO = 5.82                      # plano de los paneles cerrados (detrás del marco, delante de los rieles)
Z_RIEL = 2.85                       # altura de los paneles abiertos


def a_three(v):
    """Blender (x, y, z) → three.js (x, z, -y)."""
    return [round(v[0], 4), round(v[2], 4), round(-v[1], 4)]


def panel(k, col, nombre):
    P = comun.Pieza()
    P.caja((0, 0, 0), (GRUESO, ANCHO, H - 0.006), "porton", bisel=0.004)
    for s in (-1, 1):                                         # dos ranuras por cara
        for z in (-0.1, 0.1):
            P.caja((s * (GRUESO / 2 + 0.002), 0, z), (0.004, ANCHO - 0.12, 0.022), "porton_ranura")
    if k == 1:                                                 # jaladera
        P.caja((GRUESO / 2 + 0.015, 0, -0.08), (0.03, 0.28, 0.03), "metal_oscuro", bisel=0.004)
    return P.objeto(nombre, col)


def posiciones(k):
    cerrado = (X_PLANO, 0.0, (k - 0.5) * H)
    abierto = (X_PLANO - 0.25 - (k - 1) * H, 0.0, Z_RIEL)     # el 1 queda junto a la entrada
    return cerrado, abierto


def construir(col, abierto=False, prefijo="porton_panel_"):
    obs = []
    for k in range(1, N_PANELES + 1):
        ob = panel(k, col, f"{prefijo}{k}")
        cerrado, ab = posiciones(k)
        ob.location = ab if abierto else cerrado
        ob.rotation_euler = (0, radians(90), 0) if abierto else (0, 0, 0)
        ob["cerrado_pos"] = a_three(cerrado)
        ob["abierto_pos"] = a_three(ab)
        ob["abierto_rot"] = [0.0, 0.0, round(-pi / 2, 5)]     # 90° sobre Y de Blender = −90° sobre Z de three
        obs.append(ob)
    return obs


def main():
    g = sys.modules["__main__"].__dict__
    abierto = g.get("ABIERTO", "--abierto" in sys.argv)
    sc = comun.preparar_escena("Taller_porton")
    col = comun.coleccion(sc, "Taller_porton")
    obs = construir(col, abierto)
    info = {"abierto": abierto, "triangulos": sum(comun.triangulos(o) for o in obs), "paneles": len(obs)}
    print("PORTON", info)
    return info


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = main()
