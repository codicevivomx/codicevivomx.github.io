"""arcilla.py — la escena en un solo gris con la luz final.  blender -b -P arcilla.py -- <obra> <salida> [seg:ancho:alto …]"""
import sys, pathlib, time; sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import bpy; from escena import *
a = sys.argv[sys.argv.index("--") + 1:]; obra, sal, vistas = a[0], a[1], a[2:] or ["2:1280:720", "17:1280:720", "30:720:1280"]
t = time.time(); limpia(); g = material("arcilla", (.52, .51, .50)); ag = material("agua", (.10, .12, .14), .12, .5); M = carga(obra, ("cabezas-lejos", "cabezas-media", "arboles"))
for k, q in M.items(): malla(k, q["V"], q["F"], q["N"], ag if k == "agua" else g)
sierra(g); s = cycles(140, 1280, 720); luz(*SOL1, 5.0)
s.view_settings.view_transform = "AgX"; s.view_settings.exposure = -.2
# aire: el gris se aclara con la distancia
s.view_layers[0].use_pass_mist = True; s.world.mist_settings.start = 60; s.world.mist_settings.depth = 60000; s.world.mist_settings.falloff = "LINEAR"
print("escena lista", round(time.time() - t, 1))
for v in vistas:
    seg, an, al = v.split(":"); s.render.resolution_x, s.render.resolution_y = int(an), int(al); camara(float(seg), int(an), int(al)); s.render.filepath = f"{sal}/arcilla-{seg}-{an}.png"; s.render.image_settings.file_format = "PNG"; bpy.ops.render.render(write_still=True); print("listo", v, round(time.time() - t, 1), flush=True)
