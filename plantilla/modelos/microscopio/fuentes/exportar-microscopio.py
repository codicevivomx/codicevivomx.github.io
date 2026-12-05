"""Exporta el microscopio aprobado (laboratorio, 3 dic) a plantilla/modelos/microscopio/microscopio.glb.

    blender -b <laboratorio>/pruebas/microscopio/microscopio-npr.blend -P exportar-microscopio.py
    npx --yes gltfpack@1.3.0 -i microscopio.glb -o microscopio.glb -cc -kn -km -ke   (lo hace exportar.sh)

1. Portada fija (regla «3D solo al tocar»): render NPR del .blend en 3/4 con fondo transparente →
   plantilla/interactivos/microscopio-demo/portada.webp.
2. Deja solo el árbol «microscopio» (fuera mesa y cronómetro), quita los contornos (la página los dibuja) y cambia
   cada material NPR por uno simple con su color base y extras {cv_tipo, cv_gris}: la página arma el NPR en three.js.
   Nombres «micro_*» y pivotes (origen de cada nodo) sin cambio; Blender Z arriba → glTF Y arriba.

Versión con detalle (exportar-detalle.sh): MICRO_GLB=<ruta del .glb> y MICRO_SIN_PORTADA=1 (la portada no cambia).
"""
import os
import sys

import bpy

AQUI = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(AQUI, "..", "..", "..", ".."))
sys.path.insert(0, os.path.join(REPO, "plantilla", "modelos", "kit"))
import revision  # noqa: E402

SALIDA_GLB = os.environ.get("MICRO_GLB") or os.path.join(REPO, "plantilla", "modelos", "microscopio", "microscopio.glb")
SIN_PORTADA = os.environ.get("MICRO_SIN_PORTADA") == "1"
PORTADA = os.path.join(REPO, "plantilla", "interactivos", "microscopio-demo", "portada.webp")
os.makedirs(os.path.dirname(PORTADA), exist_ok=True)

raiz = bpy.data.objects["microscopio"]


def bajo(o):
    while o is not None:
        if o is raiz:
            return True
        o = o.parent
    return False


micro = [o for o in bpy.data.objects if bajo(o) and o.type == "MESH"]
otros = [o for o in bpy.data.objects if not bajo(o) and o.type in ("MESH", "EMPTY")]

# ---------------------------------------------------------------- 1. portada
sc = bpy.context.scene
if not SIN_PORTADA:
    for o in otros:
        o.hide_render = True
    sc.render.film_transparent = True
    revision.camara_juego(micro, 720, direccion=revision.DIR_TALLER)
    sc.render.image_settings.file_format = "WEBP"
    sc.render.image_settings.color_mode = "RGBA"
    sc.render.image_settings.quality = 82
    sc.render.filepath = PORTADA
    bpy.ops.render.render(write_still=True)

# ---------------------------------------------------------------- 2. limpiar y exportar
for o in otros:
    bpy.data.objects.remove(o, do_unlink=True)
for o in [o for o in bpy.data.objects if o.type not in ("MESH", "EMPTY")]:
    bpy.data.objects.remove(o, do_unlink=True)

# color base (sRGB) y tipo de cada material; el metal lleva además su gris (lineal) para las bandas del matcap
MATS = {
    "crema_toon": ("FFF4D6", "toon", 0), "negro_mate": ("2B2D33", "toon", 0), "coral_interruptor": ("D9694F", "coral", 0),
    "banda_4x": ("D9432C", "toon", 0), "banda_10x": ("E8C547", "toon", 0), "banda_40x": ("6FAEDD", "toon", 0),
    "banda_100x": ("F1F0EA", "toon", 0),
    "cromo_objetivos": ("C3C4C8", "metal", 0.55), "metal_pintado": ("ADAEB3", "metal", 0.42),
    "metal_carro": ("95969C", "metal", 0.30),
    "grabado_blanco": ("F1F0EA", "plano", 0), "grabado_negro": ("1C1C21", "plano", 0),
    "surco_revolver": ("34363D", "plano", 0), "lente": ("16263D", "plano", 0), "led": ("FFE9B0", "led", 0),
    "vidrio_laminilla": ("D6EAF7", "vidrio", 0),
    # versión con detalle (prueba_npr_microscopio_detalle.py)
    "hule_toon": ("1F2024", "toon", 0), "crema_gastado": ("FFFAEE", "toon", 0), "negro_gastado": ("4A4D55", "toon", 0),
    "grabado_crema": ("CDBE98", "plano", 0),
}


def lineal(hx):
    c = [int(hx[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c]


hechos = set()
for o in micro:
    for md in [m for m in o.modifiers if m.type == "SOLIDIFY"]:
        o.modifiers.remove(md)
    me = o.data
    for i in reversed(range(len(me.materials))):         # ranuras del contorno (solo las usaba el solidify)
        m = me.materials[i]
        if m is None or m.name.startswith("contorno"):
            me.materials.pop(index=i)
    for m in me.materials:
        if m.name in hechos:
            continue
        hx, tipo, gris = MATS[m.name.split(".")[0]]
        nt = m.node_tree
        nt.nodes.clear()
        bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
        out = nt.nodes.new("ShaderNodeOutputMaterial")
        nt.links.new(bsdf.outputs[0], out.inputs["Surface"])
        bsdf.inputs["Base Color"].default_value = (*lineal(hx), 1.0)
        bsdf.inputs["Roughness"].default_value = 1.0
        if tipo == "vidrio":
            bsdf.inputs["Alpha"].default_value = 0.3
        for k in list(m.keys()):
            del m[k]
        m["cv_tipo"], m["cv_hex"], m["cv_gris"] = tipo, hx, gris
        hechos.add(m.name)

os.makedirs(os.path.dirname(SALIDA_GLB), exist_ok=True)
bpy.ops.export_scene.gltf(filepath=SALIDA_GLB, export_format="GLB", export_yup=True, export_apply=True,
                          export_extras=True, export_cameras=False, export_lights=False, export_texcoords=False,
                          export_normals=True, export_materials="EXPORT")
print("PARTES", sorted(o.name for o in micro))
print("LISTO", SALIDA_GLB)
