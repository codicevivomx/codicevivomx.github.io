"""Matcaps NPR del kit: esfera de frente, 256 px, fondo transparente → plantilla/modelos/taller/matcap-<material>.webp

blender --background --factory-startup --python plantilla/modelos/kit/matcaps.py

Un matcap guarda en una imagen cómo se ve un material desde la cámara (luz incluida), para que la página lo pinte
con MeshMatcapMaterial sin Shader to RGB ni luces: es el camino portátil del NPR pintado de npr.py.
Luz: sol de tarde desde arriba a la izquierda y al frente (relativa a la cámara, como debe ser en un matcap) +
cielo frío de relleno. Materiales: metal pintado, plástico coral, plástico menta, hule negro, papel de carátula.
"""
import math
import os
import sys

KIT = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, KIT)
SALIDA = os.path.normpath(os.path.join(KIT, "..", "taller"))

import bpy  # noqa: E402
from mathutils import Vector  # noqa: E402

import luz  # noqa: E402
import npr  # noqa: E402
import revision  # noqa: E402

revision.limpiar()
sc = bpy.context.scene
npr.preparar_eevee()
luz.cielo_frio()
luz.sol_tarde(desde=(-0.55, -1.0), elevacion=35)
sc.render.film_transparent = True
sc.render.resolution_x = sc.render.resolution_y = 256
sc.render.resolution_percentage = 100
sc.render.image_settings.file_format = "WEBP"
sc.render.image_settings.color_mode = "RGBA"
sc.render.image_settings.quality = 90

bpy.ops.mesh.primitive_uv_sphere_add(segments=96, ring_count=48, radius=1.0)
esfera = bpy.context.active_object
bpy.ops.object.shade_smooth()

cam = bpy.data.objects.new("camara_matcap", bpy.data.cameras.new("camara_matcap"))
sc.collection.objects.link(cam)
cam.data.type = "ORTHO"
cam.data.ortho_scale = 2.0                  # la esfera llena el cuadro (matcap)
cam.location = (0, -10, 0)
cam.rotation_euler = Vector((0, 1, 0)).to_track_quat("-Z", "Y").to_euler()
sc.camera = cam

MATERIALES = {
    # metal pintado: bandas grises, banda oscura limpia y brillo blanco; sin grano (no es mate)
    "metal-pintado": lambda: npr.material_metal_pintado("mc_metal"),
    # plásticos lisos: sin grano de papel
    "coral": lambda: npr.material_toon("mc_coral", "D9694F", papel=0.0),
    "menta": lambda: npr.material_toon("mc_menta", "3FBF8C", papel=0.0),
    # hule negro: casi negro azulado, sombra suave, luz de borde tenue, sin grano
    "hule-negro": lambda: npr.material_toon("mc_hule", "2B2D33", papel=0.0, sombra=0.62, luz=1.45, borde=0.35),
    # papel de carátula: crema con grano de papel (mate) y sin luz de borde
    "papel-caratula": lambda: npr.material_toon("mc_papel", "F6E6C2", papel=1.0, borde=0.0, umbrales=(0.12, 0.35)),
}

for nombre, hacer in MATERIALES.items():
    m = hacer()
    esfera.data.materials.clear()
    esfera.data.materials.append(m)
    ruta = os.path.join(SALIDA, f"matcap-{nombre}.webp")
    sc.render.filepath = ruta
    bpy.ops.render.render(write_still=True)
    print("MATCAP", nombre, round(os.path.getsize(ruta) / 1024, 1), "KB")
print("LISTO")
