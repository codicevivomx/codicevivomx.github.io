"""Tira de papel indicador universal de pH (7 mm de ancho) y su carta de colores del 1 al 14. NPR del taller.

Los 14 colores de la carta NO son de un fabricante (ninguno los publica): son una interpolación dentro de los
intervalos con fuente (rojo ≤ 3, naranja-amarillo 4–6, verde 7, azul 8–10, violeta ≥ 11). Ver ../datos.json.
Cada color es un material `ph_<n>` (extras cv_hex): la página toma de ahí el color para la zona mojada.

Mundo: Z arriba, usuario en −Y; todo acostado sobre la mesa. La punta que se moja de la tira es su origen.
Partes `tiras_ph_*`: tira, zona (cambia de color) y carta.

    bash ../../balanza/fuentes/exportar.sh tiras-ph
"""
import json
import os
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, "..", "..", "balanza", "fuentes"))
import comun_c as c  # noqa: E402
import vidrio_c as v  # noqa: E402

import bpy  # noqa: E402
from mathutils import Matrix  # noqa: E402

CARPETA = os.path.dirname(AQUI)
CAPTURAS = os.path.join(CARPETA, "capturas")
D = json.load(open(os.path.join(CARPETA, "datos.json"), encoding="utf-8"))["modelo_3d"]
c.iniciar()
M = c.M
SECO = D["color_del_papel_seco"]["valor"]
COLORES = D["colores_de_la_carta"]["valor"]
M["papel_ph"] = c.toon("papel_indicador", SECO, papel=0.8, giro_sombra=0.03, sat_sombra=1.0, sombra=0.8)
M["zona"] = c.plano("ph_zona", SECO)                       # la página le cambia el color
M["carton"] = c.toon("carta_carton", "F6F3EA", papel=0.6, giro_sombra=0.04, sat_sombra=1.0, sombra=0.82)
for n, hx in COLORES.items():
    M["ph_" + n] = c.plano("ph_" + n, hx)

W, L, ZONA = D["ancho_de_la_tira_m"]["valor"], D["largo_de_la_tira_m"]["valor"], D["zona_mojada_m"]["valor"]
CW, CH = D["carta_m"]["valor"]
G = 0.0002                                                 # grosor del papel
YT = -0.030                                                # la tira, delante de la carta
X0 = -L / 2


def hacer_tira():
    cuerpo = c.caja("tira", (L - ZONA, W, G), (X0 + ZONA + (L - ZONA) / 2, YT, G / 2), M["papel_ph"], bisel=0)
    t = c.unir([cuerpo], "tiras_ph_tira")
    c.parte(t, "tiras_ph_tira", 0.0004, piv=(X0, YT, 0))
    zona = c.caja("zona", (ZONA, W, G), (X0 + ZONA / 2, YT, G / 2), M["zona"], bisel=0)
    z = c.unir([zona], "tiras_ph_zona")
    c.parte(z, "tiras_ph_zona", None, piv=(X0, YT, 0))
    c.colgar_de(z, t)


def hacer_carta():
    yc, g = 0.020, 0.0008
    obs = [c.caja("carta", (CW, CH, g), (0, yc, g / 2), M["carton"], bisel=0.3, seg=2)]
    n = len(COLORES)
    paso = (CW - 0.012) / n
    zq = g + 0.00006
    for k, (num, _) in enumerate(COLORES.items()):
        x = -CW / 2 + 0.006 + paso * (k + 0.5)
        a, y0, y1 = paso / 2 - 0.0005, yc - 0.016, yc + 0.004
        obs.append(c.cuadros("campo_" + num, [((x - a, y0, zq), (x + a, y0, zq), (x + a, y1, zq), (x - a, y1, zq))], M["ph_" + num]))
        obs.append(c.grabado("n_" + num, num, 0.0052, Matrix.Translation((x, yc + 0.0085, zq)), M["grabado_negro"]))
    obs.append(c.grabado("titulo", "pH", 0.0050, Matrix.Translation((-CW / 2 + 0.012, yc + 0.0165, zq)), M["grabado_negro"]))
    for txt, x in (("ácido", -CW / 4), ("neutro", 0.0), ("básico", CW / 4)):
        obs.append(c.grabado("t_" + txt, txt, 0.0036, Matrix.Translation((x - (paso / 2 if txt == "neutro" else 0), yc + 0.0165, zq)), M["grabado_negro"]))
    ca = c.unir(obs, "tiras_ph_carta")
    c.parte(ca, "tiras_ph_carta", 0.0006, piv=(0, yc, 0))


hacer_tira()
hacer_carta()
P = c.PARTES
c.choques(permitidos=[("tiras_ph_tira", "tiras_ph_zona")])
raiz, heroe, cuenta = c.armar("tiras_ph")
mesa = c.mesa()

P["tiras_ph_zona"].data.materials[0] = M["ph_3"]            # pose de revisión: la tira marcó pH 3 (como el vinagre)
c.render(heroe, os.path.join(CAPTURAS, "arriba.jpg"), 1400, (0.0, -0.35, 1.0))
c.render(heroe, os.path.join(CAPTURAS, "isometrico.jpg"), 1200, c.revision.DIR_TALLER)
c.render(heroe, os.path.join(CAPTURAS, "isometrico-400.jpg"), 400, c.revision.DIR_TALLER)
c.render([P["tiras_ph_tira"], P["tiras_ph_zona"]], os.path.join(CAPTURAS, "cerca-tira.jpg"), 1100, (0.0, -0.5, 1.0))
c.portada(heroe, [mesa], os.path.join(CARPETA, "portada.webp"), alto=600)
c.revision.render_silueta(heroe, [mesa], os.path.join(CAPTURAS, "silueta-400.png"), 400)
P["tiras_ph_zona"].data.materials[0] = M["zona"]            # estado del .glb: tira seca
c.informe(cuenta, heroe)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "tiras-ph-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "tiras-ph.glb"))
