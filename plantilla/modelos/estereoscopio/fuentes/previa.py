"""Vista previa rápida del .glb (Workbench, colores del material) para revisar la geometría.

    blender -b --factory-startup -P previa.py -- <salida.png> [frente|lado|arriba|tres_cuartos] [glb]
"""
import math
import os
import sys

import bpy
from mathutils import Vector

args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
SALIDA = args[0] if args else os.path.join(os.environ.get("TEMP", "."), "estereo-previa.png")
VISTA = args[1] if len(args) > 1 else "tres_cuartos"
GLB = args[2] if len(args) > 2 else os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "estereoscopio.glb")

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=os.path.abspath(GLB))
sc = bpy.context.scene
sc.render.engine = "BLENDER_WORKBENCH"
sc.display.shading.light = "STUDIO"
sc.display.shading.color_type = "MATERIAL"
sc.display.shading.show_cavity = True
sc.display.shading.show_object_outline = True
sc.render.resolution_x, sc.render.resolution_y = 900, 1100
sc.world = bpy.data.worlds.new("w")
sc.world.color = (0.86, 0.85, 0.82)
for m in bpy.data.materials:
    if m.node_tree:
        b = next((n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED"), None)
        if b:
            m.diffuse_color = b.inputs["Base Color"].default_value

dirs = {"frente": (0, -1, 0.25), "lado": (1, 0, 0.2), "arriba": (0.001, -0.25, 1), "tres_cuartos": (0.75, -1, 0.6),
        "atras": (-0.6, 1, 0.5)}
d = Vector(dirs[VISTA]).normalized()
centro = Vector((0, 0, 0.135))
cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
sc.collection.objects.link(cam)
cam.data.lens = 60
cam.location = centro + d * 0.85
cam.rotation_euler = (centro - cam.location).to_track_quat("-Z", "Y").to_euler()
sc.camera = cam
sc.render.filepath = SALIDA
bpy.ops.render.render(write_still=True)
print("PREVIA", SALIDA)
