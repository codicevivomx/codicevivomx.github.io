"""Prueba 2 del kit: hiedra trepando un poste de 2.4 m y colgando de un cabezal.

blender --background --factory-startup --python prueba_hiedra.py
Salida: pruebas/hiedra/ (.blend, .glb, atlas) y capturas/hiedra/ (grande, 400 px, silueta).
"""
import json
import os
import sys

KIT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))            # plantilla/modelos/kit
# salidas (.blend, .glb, atlas, capturas) FUERA del repo, en el laboratorio
LAB = os.environ.get("CODICE_LAB", os.path.join(os.path.expanduser("~"), "Documents", "codice-blender", "laboratorio"))
sys.path.insert(0, KIT)

import bpy  # noqa: E402

import formas  # noqa: E402
import hiedra  # noqa: E402
import pintado  # noqa: E402
import revision  # noqa: E402

SALIDA = os.path.join(LAB, "pruebas", "hiedra")
CAPTURAS = os.path.join(LAB, "capturas", "hiedra")
os.makedirs(SALIDA, exist_ok=True)
os.makedirs(CAPTURAS, exist_ok=True)

ALTO, LADO = 2.4, 0.22          # poste
CAB_LARGO, CAB_ALTO = 1.4, 0.2  # cabezal (sale hacia -X desde la cara exterior del poste)
F = -LADO / 2                   # cara de enfrente (la que ve la cámara)

sc, suelo, disp = revision.escena_prueba()
P = pintado.paleta()
m_poste = pintado.material_color("poste", P["poste"], variacion=0.5, escala=4)
poste = formas.caja_gordita("poste", (LADO, LADO, ALTO - CAB_ALTO), (0, 0, (ALTO - CAB_ALTO) / 2), m_poste, bisel=0.15)
cabezal = formas.caja_gordita("cabezal", (CAB_LARGO, LADO, CAB_ALTO), (LADO / 2 - CAB_LARGO / 2, 0, ALTO - CAB_ALTO / 2),
                              m_poste, bisel=0.15)

zc = ALTO - CAB_ALTO
guia = [(0.03, F, 0.0), (-0.02, F, 0.6), (0.04, F, 1.2), (-0.01, F, 1.8), (0.0, F, zc - 0.05),
        (-0.25, F, ALTO - 0.08), (-0.6, F, ALTO - 0.1), (-1.05, F, ALTO - 0.12)]
colgar = [((-0.08, F, zc), 0.6), ((-0.2, F, zc), 0.95), ((-0.33, F, zc), 0.45), ((-0.45, F, zc), 1.15),
          ((-0.58, F, zc), 0.7), ((-0.7, F, zc), 0.38), ((-0.83, F, zc), 0.85), ((-0.98, F, zc), 0.5),
          ((-1.13, F, zc), 0.3)]
h = hiedra.crecer_hiedra("hiedra", [poste, cabezal], guia, colgar, semilla=11,
                         img_ruta=os.path.join(SALIDA, "atlas_hiedra.png"))
planta = [h["tallos"], h["follaje"]]
pieza = [poste, cabezal] + planta

revision.render_juego(pieza, os.path.join(CAPTURAS, "grande.png"), 1080, muestras=96)
revision.render_juego(pieza, os.path.join(CAPTURAS, "celular-400.png"), 400, muestras=48)
revision.render_silueta(planta, [poste, cabezal, suelo], os.path.join(CAPTURAS, "silueta-400.png"), 400)
print("VALORES_FOLLAJE", revision.valores_follaje(pieza, [h["follaje"]], [poste, cabezal, suelo, h["tallos"]], os.path.join(CAPTURAS, "celular-400.png")))

print("ATLAS_WEBP_KB", {"1024": pintado.guardar_webp(h["imagen"], os.path.join(SALIDA, "atlas_hiedra_1024.webp"), None, 80),
                        "512": pintado.guardar_webp(h["imagen"], os.path.join(SALIDA, "atlas_hiedra_512.webp"), 512, 80)})
print("TARJETAS", len(h["follaje"].data.polygons))
print("CUENTA_PLANTA", json.dumps(revision.contar(planta)))
print("CUENTA_POSTE", json.dumps(revision.contar([poste, cabezal])))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(SALIDA, "hiedra.blend"))
for o in bpy.data.objects:
    o.select_set(o in planta)
pintado.apagar_ambiente([s.material for o in planta for s in o.material_slots])
bpy.ops.export_scene.gltf(filepath=os.path.join(SALIDA, "hiedra.glb"), use_selection=True, export_format="GLB",
                          export_image_format="WEBP", export_image_quality=80, export_extras=True)
print("GLB_KB", round(os.path.getsize(os.path.join(SALIDA, "hiedra.glb")) / 1024))
print("LISTO")
