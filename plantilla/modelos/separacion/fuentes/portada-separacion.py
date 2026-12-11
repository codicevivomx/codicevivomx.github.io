"""Portada de «Separación de mezclas» (qui-3): la mesa de la práctica pintada en Blender (NPR del carril C), nunca una
captura de la página. Arma la escena con las piezas ya modeladas (los .blend NPR que deja cada script en %TEMP%\\carril-C)
en los mismos lugares que la página (separacion.js → LUGAR), con el filtro armado y la cápsula sobre el tripié.

    "C:/Program Files/Blender Foundation/Blender 5.2/blender.exe" -b --factory-startup -P plantilla/modelos/separacion/fuentes/portada-separacion.py
    node plantilla/modelos/kit/limpiar-portada.mjs plantilla/modelos/separacion/portada.webp
    node plantilla/modelos/separacion/fuentes/copiar-a-la-pagina.mjs

Requiere haber corrido antes los scripts de cada pieza (dejan <id>-npr.blend). Página: x a la derecha, y arriba, z hacia el
alumno → Blender: (x, −z, y).
"""
import math
import os
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, "..", "..", "balanza", "fuentes"))
import bpy  # noqa: E402

import comun_c as c  # noqa: E402

SALIDA = os.path.abspath(os.path.join(AQUI, "..", "portada.webp"))


def b(x, y, z):                     # página → Blender
    return (x, -z, y)


ALTURA_ANILLO, EMBUDO_ANILLO, TELA_Y = 0.185, 0.1122, 0.2125   # separacion.js: el tallo dentro del vaso, junto a la pared
SOPORTE = (-0.05, 0, 0)
PIEZAS = [   # (blend, posición en la página, giro en y) · sin la probeta: en 3/4 tapaba los brazos de la balanza
    ("balanza", (-0.36, 0, -0.10), 0),
    ("soporte", SOPORTE, 0),
    ("embudo", (SOPORTE[0], ALTURA_ANILLO - EMBUDO_ANILLO, 0), 0),
    ("vaso", (SOPORTE[0] + 0.033, 0.021, 0), math.pi),            # el del filtrado, sobre la base del soporte
    ("vaso", (0.07, 0, 0.13), 0),                                   # el de la mezcla
    ("agitador", (0.066, 0.004, 0.128), 0),
    ("tripie", (0.22, 0, -0.03), 0),
    ("mechero", (0.22, 0, -0.03), 0),
    ("capsula", (0.22, TELA_Y, -0.03), 0),
    ("pinzas", (0.30, 0, 0.14), math.pi),
]


def anexar(id):
    """Trae el árbol del objeto raíz `id` desde su .blend NPR (con materiales y contornos); devuelve la raíz."""
    with bpy.data.libraries.load(os.path.join(c.TEMP, f"{id}-npr.blend")) as (src, dst):
        dst.objects = list(src.objects)
    nuevos = [o for o in dst.objects if o]
    raiz = next(o for o in nuevos if o.name.split(".")[0] == id and o.parent is None and o.type == "EMPTY")
    arbol = {raiz} | set(raiz.children_recursive)
    for o in nuevos:
        if o in arbol:
            c.sc.collection.objects.link(o)
        else:
            bpy.data.objects.remove(o, do_unlink=True)
    return raiz, [o for o in arbol if o.type == "MESH"]


c.iniciar()
heroe = []
raices = {}
for id, pos, giro in PIEZAS:
    raiz, mallas = anexar(id)
    raiz.location = b(*pos)
    raiz.rotation_euler = (0, 0, giro)
    raices.setdefault(id, []).append(raiz)
    heroe += mallas
# el anillo a la altura del embudo; el papel filtro dentro; el agitador inclinado dentro del vaso de la mezcla
an = bpy.data.objects.get("soporte_anillo")
if an:
    an.location.z = ALTURA_ANILLO
for n in ("soporte_tela", "soporte_pinza", "soporte_pinza_mariposa"):
    o = bpy.data.objects.get(n)
    if o:
        o.hide_render = True
p = bpy.data.objects.get("embudo_papel")
if p:
    p.hide_render = False
raices["agitador"][0].rotation_euler = (math.radians(-6), math.radians(17), 0)
for o in bpy.data.objects:                       # sólidos y flamas apagados: la mesa antes de encender
    if any(k in o.name for k in ("_flama", "_arena", "_sal", "_residuo", "_gota", "_liquido", "_menisco")):
        o.hide_render = True
bpy.context.view_layer.update()
heroe = [o for o in heroe if not o.hide_render]
c.portada(heroe, [], SALIDA, alto=1200, direccion=c.revision.DIR_TALLER)
print("LISTO", SALIDA, len(heroe), "mallas")
