"""Agitador de vidrio: varilla maciza de 200 × 6 mm con puntas redondeadas (referencia: Eisco CH0754). NPR del taller.

Mundo: Z arriba. La punta de abajo es el origen y la varilla sube por +Z (la página la inclina y la mueve).
Una sola parte: `agitador_varilla`.

    bash ../../balanza/fuentes/exportar.sh agitador
"""
import json
import math
import os
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, "..", "..", "balanza", "fuentes"))
import comun_c as c  # noqa: E402
import vidrio_c as v  # noqa: E402

import bpy  # noqa: E402

CARPETA = os.path.dirname(AQUI)
CAPTURAS = os.path.join(CARPETA, "capturas")
D = json.load(open(os.path.join(CARPETA, "datos.json"), encoding="utf-8"))["modelo_3d"]
c.iniciar()
M = v.materiales_vidrio(c.M)
M["vidrio_macizo"] = c.vidrio("vidrio_macizo", "CFE6F5", alfa=0.42)        # macizo: se ve un poco más que el vidrio hueco

L, R = D["largo_m"]["valor"], D["diametro_m"]["valor"] / 2
perfil = [(R * math.sin(math.radians(a)), R - R * math.cos(math.radians(a))) for a in range(0, 91, 15)]
perfil += [(R * math.cos(math.radians(a)), L - R + R * math.sin(math.radians(a))) for a in range(0, 91, 15)]
ob = c.torneado("varilla", perfil, 24, M["vidrio_macizo"], abajo=False, arriba=False)
ob.visible_shadow = False
ob = c.unir([ob], "agitador_varilla")
c.parte(ob, "agitador_varilla", None, piv=(0, 0, 0))

P = c.PARTES
c.choques()
raiz, heroe, cuenta = c.armar("agitador")
mesa = c.mesa()

# pose de revisión: recostado sobre la mesa (así se deja: no rueda lejos si se apoya en algo) y de pie
raiz.rotation_euler = (0, math.radians(90), math.radians(20))
raiz.location = (-0.09, 0, R)
bpy.context.view_layer.update()
c.render(heroe, os.path.join(CAPTURAS, "isometrico.jpg"), 1000, c.revision.DIR_TALLER)
c.render(heroe, os.path.join(CAPTURAS, "isometrico-400.jpg"), 400, c.revision.DIR_TALLER)
c.render([v.marca((-0.092, 0.004, 0)), v.marca((-0.06, -0.012, 0.012))], os.path.join(CAPTURAS, "cerca-punta.jpg"), 900, (0.3, -1.0, 0.6))
c.portada(heroe, [mesa], os.path.join(CARPETA, "portada.webp"), alto=500)
raiz.rotation_euler = (0, 0, 0)
raiz.location = (0, 0, 0)
bpy.context.view_layer.update()
mesa.hide_render = True
c.render(heroe, os.path.join(CAPTURAS, "frente.jpg"), 260, (0.0, -1.0, 0.0))
c.revision.render_silueta(heroe, [mesa], os.path.join(CAPTURAS, "silueta-400.png"), 200)
c.informe(cuenta, heroe)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "agitador-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "agitador.glb"))
