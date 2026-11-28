"""
porton.py — Fuente de verdad de los paneles del portón enrollable (Taller Códice Vivo, lote 2.2).

Solo la pieza (para revisarla):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/porton.py
Opciones (después de "--"):
    --abierto   arma los paneles en la posición abierta (enrollados en el tambor)
La salida (porton.glb) la hace rincon.py: construir(col) con el portón cerrado. Al hornear el claro va libre
(sin paneles: enrollados envolverían al tambor y lo dejarían negro).

En vivo (MCP de Blender) se ejecuta este mismo archivo con ABIERTO en el namespace.
Arma la escena «Taller_porton»; no toca otras escenas.

Seis paneles horizontales de 4.8 × 0.45 m (porton_panel_1 abajo … porton_panel_6 arriba), cada uno un
objeto con el origen en su centro, para animar que suben y se enrollan en el tambor (arriba de la entrada).
Marco, guías verticales y tambor están en el cascarón.
Cada panel lleva en sus extras las dos posiciones en ejes de three.js (+Y arriba):
    cerrado_pos [x, y, z] · abierto_pos [x, y, z] · abierto_rot [rx, ry, rz] (Euler XYZ, radianes)
Abierto: los 6 paneles forman el rollo alrededor del tambor (hexágono de lado 0.45 m, el 1 hacia la entrada).
Sin lightmap (se mueven): la página los dibuja con el color de la paleta y una luz sencilla.
"""
import bpy, os, sys, importlib
from math import radians, pi, tan, sin, cos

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

N_PANELES = 6
ANCHO, ALTO_CLARO = E.CLARO_ANCHO, E.CLARO_ALTO          # lote 2.7: escala.py
H = ALTO_CLARO / N_PANELES          # 0.45 m
GRUESO = 0.045
X_PLANO = E.X_PLANO_PORTON          # plano de los paneles cerrados (detrás del marco, entre las guías)
TAMBOR = E.TAMBOR[:2]               # eje del tambor (x, z)
APOTEMA = H / (2 * tan(pi / 6))     # rollo: hexágono de lado H alrededor del eje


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
    """Cerrado: en el plano del claro. Abierto: cara k del rollo, a φ = (k − 1)·60° del eje (0° = hacia la entrada)."""
    cerrado = (X_PLANO, 0.0, (k - 0.5) * H)
    phi = radians(60 * (k - 1))
    abierto = (TAMBOR[0] + APOTEMA * cos(phi), 0.0, TAMBOR[1] + APOTEMA * sin(phi))
    return cerrado, abierto, phi


def construir(col, abierto=False, prefijo="porton_panel_"):
    obs = []
    for k in range(1, N_PANELES + 1):
        ob = panel(k, col, f"{prefijo}{k}")
        cerrado, ab, phi = posiciones(k)
        ob.location = ab if abierto else cerrado
        ob.rotation_euler = (0, -phi, 0) if abierto else (0, 0, 0)   # la cara de afuera mira hacia fuera del rollo
        ob["cerrado_pos"] = a_three(cerrado)
        ob["abierto_pos"] = a_three(ab)
        ob["abierto_rot"] = [0.0, 0.0, round(phi, 5)]         # −φ sobre Y de Blender = +φ sobre Z de three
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
