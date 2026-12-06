"""Bugambilia en NPR con la misma rampa de 3 tonos que el cronómetro (¿combinan?).

Misma construcción que prueba_bugambilia.py; materiales convertidos a toon (npr.convertir); contorno café en la
barda y las ramas (el follaje no: las tarjetas sacarían su orilla cuadrada, y en el escenario la página no pone
contorno). Eevee.
blender --background --factory-startup --python prueba_npr_bugambilia.py
"""
import os
import sys

KIT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))            # plantilla/modelos/kit
# salidas (.blend, .glb, atlas, capturas) FUERA del repo, en el laboratorio
LAB = os.environ.get("CODICE_LAB", os.path.join(os.path.expanduser("~"), "Documents", "codice-blender", "laboratorio"))
sys.path.insert(0, KIT)

import bpy  # noqa: E402

import flores  # noqa: E402
import formas  # noqa: E402
import npr  # noqa: E402
import pintado  # noqa: E402
import revision  # noqa: E402

CAPTURAS = os.path.join(LAB, "capturas", "npr")
os.makedirs(CAPTURAS, exist_ok=True)
LARGO, ALTO, GROSOR, REMATE = 2.0, 1.2, 0.20, 0.07

sc, suelo, disp = revision.escena_prueba()
npr.preparar_eevee()
P = pintado.paleta()
m_barda = pintado.material_color("barda", P["barda"])
m_remate = pintado.material_color("barda_remate", P["barda_remate"])
cuerpo = formas.caja_gordita("barda", (LARGO, GROSOR, ALTO - REMATE), (0, 0, (ALTO - REMATE) / 2), m_barda, bisel=0.15)
remate = formas.caja_gordita("barda_remate", (LARGO + 0.06, GROSOR + 0.06, REMATE), (0, 0, ALTO - REMATE / 2), m_remate, bisel=0.25)
b = flores.bugambilia("bugambilia", LARGO, ALTO, GROSOR, semilla=7,
                      img_ruta=os.path.join(LAB, "pruebas", "bugambilia", "atlas_bugambilia.png"))
pieza = [cuerpo, remate, b["ramas"], b["follaje"]]

npr.convertir(pieza)                       # el piso de laboratorio queda neutro (no es parte de la pieza)
# barda: textura de aplanado y una mancha de humedad suave abajo (orilla irregular, hasta ~38 cm)
cuerpo.material_slots[0].material = npr.material_toon("barda_aplanado", P["barda"], aplanado=1.0, humedad=0.38,
                                                      giro_sombra=0.05, sat_sombra=1.04)   # sombra menos roja
remate.material_slots[0].material = npr.material_toon("remate_aplanado", P["barda_remate"], aplanado=0.7,
                                                      giro_sombra=0.05, sat_sombra=1.04)

for ob, g in ((cuerpo, 0.01), (remate, 0.008), (b["ramas"], 0.004)):
    npr.agregar_contorno(ob, g)

revision.render_juego(pieza, os.path.join(CAPTURAS, "bugambilia-npr-grande.png"), 1080)
revision.render_juego(pieza, os.path.join(CAPTURAS, "bugambilia-npr-celular-400.png"), 400)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(LAB, "pruebas", "bugambilia", "bugambilia-npr.blend"))
print("LISTO")
