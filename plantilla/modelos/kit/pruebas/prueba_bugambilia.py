"""Prueba 1 del kit: bugambilia en una barda de 2 × 1.2 m.

blender --background --factory-startup --python prueba_bugambilia.py
Salida: pruebas/bugambilia/ (.blend, .glb, textura) y capturas/bugambilia/ (grande, 400 px, silueta).
"""
import json
import os
import sys

KIT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))            # plantilla/modelos/kit
# salidas (.blend, .glb, atlas, capturas) FUERA del repo, en el laboratorio
LAB = os.environ.get("CODICE_LAB", os.path.join(os.path.expanduser("~"), "Documents", "codice-blender", "laboratorio"))
sys.path.insert(0, KIT)

import bpy  # noqa: E402

import flores  # noqa: E402
import formas  # noqa: E402
import pintado  # noqa: E402
import revision  # noqa: E402

SALIDA = os.path.join(LAB, "pruebas", "bugambilia")
CAPTURAS = os.path.join(LAB, "capturas", "bugambilia")
os.makedirs(SALIDA, exist_ok=True)
os.makedirs(CAPTURAS, exist_ok=True)

LARGO, ALTO, GROSOR = 2.0, 1.2, 0.20
REMATE = 0.07

sc, suelo, disp = revision.escena_prueba()
P = pintado.paleta()

# Barda: cuerpo + remate más ancho, con bisel y manchas suaves cálido/frío (en el taller van horneadas).
m_barda = pintado.material_color("barda", P["barda"], variacion=0.5, escala=3)
m_remate = pintado.material_color("barda_remate", P["barda_remate"], variacion=0.4, escala=5)
cuerpo = formas.caja_gordita("barda", (LARGO, GROSOR, ALTO - REMATE), (0, 0, (ALTO - REMATE) / 2), m_barda, bisel=0.15)
remate = formas.caja_gordita("barda_remate", (LARGO + 0.06, GROSOR + 0.06, REMATE), (0, 0, ALTO - REMATE / 2), m_remate, bisel=0.25)

b = flores.bugambilia("bugambilia", LARGO, ALTO, GROSOR, semilla=7,
                      img_ruta=os.path.join(SALIDA, "atlas_bugambilia.png"))
planta = [b["ramas"], b["follaje"]]
pieza = [cuerpo, remate] + planta

revision.render_juego(pieza, os.path.join(CAPTURAS, "grande.png"), 1080, muestras=96)
revision.render_juego(pieza, os.path.join(CAPTURAS, "celular-400.png"), 400, muestras=48)
revision.render_silueta(planta, [cuerpo, remate, suelo], os.path.join(CAPTURAS, "silueta-400.png"), 400)
print("VALORES_FOLLAJE", revision.valores_follaje(pieza, [b["follaje"]], [cuerpo, remate, suelo, b["ramas"]], os.path.join(CAPTURAS, "celular-400.png")))

cuenta = revision.contar(planta)
cuenta_barda = revision.contar([cuerpo, remate])
kb1024 = pintado.guardar_webp(b["imagen"], os.path.join(SALIDA, "atlas_bugambilia_1024.webp"), None, 80)
kb512 = pintado.guardar_webp(b["imagen"], os.path.join(SALIDA, "atlas_bugambilia_512.webp"), 512, 80)
print("ATLAS_WEBP_KB", {"1024": kb1024, "512": kb512})
print("TARJETAS", len(b["follaje"].data.polygons))
print("DISPOSITIVO", disp)
print("CUENTA_PLANTA", json.dumps(cuenta))
print("CUENTA_BARDA", json.dumps(cuenta_barda))

bpy.ops.wm.save_as_mainfile(filepath=os.path.join(SALIDA, "bugambilia.blend"))
# glb de la planta (para verificar alphaMode MASK y doble cara)
for o in bpy.data.objects:
    o.select_set(o in planta)
pintado.apagar_ambiente([s.material for o in planta for s in o.material_slots])
bpy.ops.export_scene.gltf(filepath=os.path.join(SALIDA, "bugambilia.glb"), use_selection=True, export_format="GLB",
                          export_image_format="WEBP", export_image_quality=80, export_extras=True)
print("GLB_KB", round(os.path.getsize(os.path.join(SALIDA, "bugambilia.glb")) / 1024))
print("LISTO")
