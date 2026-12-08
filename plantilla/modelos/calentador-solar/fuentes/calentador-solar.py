"""Calentador solar escolar: dos latas de conserva No. 300 (300 × 407) sin tapa, una pintada de negro mate y otra de
blanco mate, con agua, cada una con una tapa de plástico transparente sujeta con liga y un agujero para el
termómetro (la pieza termometro, otro .glb). NPR del taller. Datos en ../datos.json. Sin marca.

Mundo: Z arriba, usuario en −Y, mesa en z = 0; la lata negra en x = −0.05 y la blanca en x = +0.05.
Partes `calentador_solar_*`.

    bash ../../balanza/fuentes/exportar.sh calentador-solar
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
from mathutils import Matrix  # noqa: E402

formas = c.formas
CARPETA = os.path.dirname(AQUI)
CAPTURAS = os.path.join(CARPETA, "capturas")
D = json.load(open(os.path.join(CARPETA, "datos.json"), encoding="utf-8"))["modelo_3d"]
c.iniciar()
M = v.materiales_vidrio(c.M)
M["pintura_negra"] = c.toon("pintura_negra", "26272C", papel=0.7, sombra=0.62, luz=1.45, borde=0.35)
M["pintura_blanca"] = c.toon("pintura_blanca", "F3F1EA", papel=0.4, giro_sombra=0.05, sat_sombra=1.0, sombra=0.80)
M["plastico"] = c.vidrio("plastico_transparente", "E4F2F8", alfa=0.20)
M["liga"] = c.toon("liga", "C9A27A", papel=0.5, giro_sombra=0.03, sat_sombra=1.0, sombra=0.72)
M["letra_blanca"], M["letra_negra"] = c.M["grabado_blanco"], c.M["grabado_negro"]

R_SEAM = D["lata_m"]["valor"][0] / 2
ALTO = D["lata_m"]["valor"][1]
R = D["cuerpo_radio_m"]["valor"]
G = D["lamina_m"]["valor"]
HUNDIDO = D["fondo_hundido_m"]["valor"]
R_HOYO = D["agujero_de_la_tapa_m"]["valor"]
SEP = D["separacion_m"]["valor"]
X = {"negra": -SEP / 2, "blanca": SEP / 2}
COSTILLAS = [0.030, 0.034, 0.038, 0.074, 0.078, 0.082]


def perfil_exterior():
    p = [(0.0, HUNDIDO), (R_SEAM - 0.0030, HUNDIDO), (R_SEAM - 0.0024, 0.0005), (R_SEAM - 0.0012, 0.0), (R_SEAM, 0.0012), (R_SEAM, 0.0050),
         (R, 0.0068)]
    for zc in COSTILLAS:                                     # costillas: la lámina se mete 0.4 mm
        p += [(R, zc - 0.0016), (R - 0.0004, zc), (R, zc + 0.0016)]
    p += [(R, ALTO - 0.0068), (R_SEAM, ALTO - 0.0050), (R_SEAM, ALTO - 0.0008), (R_SEAM - 0.0008, ALTO)]
    return p


def perfil_interior():
    p = [(0.0, HUNDIDO + G), (R_SEAM - 0.0030 - G, HUNDIDO + G), (R - G, HUNDIDO + 0.004)]
    for zc in COSTILLAS:
        p += [(R - G, zc - 0.0016), (R - 0.0004 - G, zc), (R - G, zc + 0.0016)]
    p += [(R - G, ALTO - 0.0068), (R_SEAM - 0.0016, ALTO - 0.0008), (R_SEAM - 0.0016, ALTO)]
    return p


EXT, INT = perfil_exterior(), perfil_interior()
INT_AGUA = [(0.0, HUNDIDO + G), (R_SEAM - 0.0039 - G, HUNDIDO + G), (R - G - 0.0005, HUNDIDO + 0.0050), (R - G - 0.0005, ALTO - 0.006)]   # el agua no entra en las costillas


def hacer_lata(color):
    x0 = X[color]
    mat = M["pintura_" + color]
    cuerpo = v.recipiente("lata_" + color, EXT, INT, mat, lados=72)
    cuerpo.visible_shadow = True
    letra = c.grabado_cilindro("letra_" + color, color.upper(), 0.0085, R - 0.0002, -math.pi / 2, 0.055, Matrix.Identity(4),
                               M["letra_blanca" if color == "negra" else "letra_negra"], sep=0.00030)
    ob = c.unir([cuerpo, letra], f"calentador_solar_lata_{color}")
    ob.data.transform(Matrix.Translation((x0, 0, 0)))
    c.parte(ob, f"calentador_solar_lata_{color}", 0.0010, piv=(x0, 0, 0))

    agua = v.molde_interior("agua_" + color, INT_AGUA, M["agua"], holgura=0.0003)
    agua.data.transform(Matrix.Translation((x0, 0, 0)))
    a = c.unir([agua], f"calentador_solar_agua_{color}")
    a.visible_shadow = False
    c.parte(a, f"calentador_solar_agua_{color}", None, piv=(x0, 0, HUNDIDO + G))
    c.colgar_de(a, ob)

    # tapa: plástico estirado sobre la boca, que baja por fuera y lo aprieta una liga; agujero al centro
    pl = c.torneado("plastico_" + color, [(R_HOYO, ALTO + 0.0012), (R_SEAM - 0.004, ALTO + 0.0010), (R_SEAM - 0.0004, ALTO + 0.0006),
                                         (R_SEAM + 0.0006, ALTO - 0.0004), (R_SEAM + 0.0007, ALTO - 0.0045), (R + 0.0012, ALTO - 0.0105),
                                         (R + 0.0016, ALTO - 0.0150)], 72, M["plastico"],
                    abajo=False, arriba=False)
    liga = formas.toro("liga_" + color, R + 0.0028, 0.0011, (0, 0, ALTO - 0.0112), M["liga"], n=64, m=8)
    tapa = c.unir([pl, liga], f"calentador_solar_tapa_{color}")
    tapa.data.transform(Matrix.Translation((x0, 0, 0)))
    c.parte(tapa, f"calentador_solar_tapa_{color}", None, piv=(x0, 0, ALTO))
    c.colgar_de(tapa, ob)


hacer_lata("negra")
hacer_lata("blanca")
P = c.PARTES
c.choques()
raiz, heroe, cuenta = c.armar("calentador_solar")
mesa = c.mesa()

# pose de revisión: 300 mL de agua en cada lata
z300 = v.altura_de(INT_AGUA, 300)
niveles = []
for color in ("negra", "blanca"):
    n = v.molde_interior("nivel_" + color, INT_AGUA, M["agua"], z_hasta=z300, holgura=0.0003)
    n.location.x = X[color]
    niveles.append(n)
    P[f"calentador_solar_agua_{color}"].hide_render = True
vista = [o for k, o in P.items() if "_agua_" not in k]
c.render(vista, os.path.join(CAPTURAS, "frente.jpg"), 1000, (0.0, -1.0, 0.10))
c.render(vista, os.path.join(CAPTURAS, "isometrico.jpg"), 1100, c.revision.DIR_TALLER)
c.render(vista, os.path.join(CAPTURAS, "isometrico-400.jpg"), 400, c.revision.DIR_TALLER)
c.portada(vista, [mesa], os.path.join(CARPETA, "portada.webp"), alto=900)
c.revision.render_silueta(vista, [mesa] + niveles + [P["calentador_solar_agua_negra"], P["calentador_solar_agua_blanca"]],
                          os.path.join(CAPTURAS, "silueta-400.png"), 400)
c.render([P["calentador_solar_lata_negra"], P["calentador_solar_tapa_negra"]], os.path.join(CAPTURAS, "cerca-tapa.jpg"), 900, (0.2, -0.6, 1.0))
# sin tapas: se ve el agua
P["calentador_solar_tapa_negra"].hide_render = P["calentador_solar_tapa_blanca"].hide_render = True
c.render(vista, os.path.join(CAPTURAS, "sin-tapas.jpg"), 1100, (0.3, -1.0, 0.9))
P["calentador_solar_tapa_negra"].hide_render = P["calentador_solar_tapa_blanca"].hide_render = False

c.informe(cuenta, heroe)
print("NIVELES", json.dumps(v.tabla_niveles(INT_AGUA, [0, 50, 100, 150, 200, 250, 300, 350, 400])))
print("CAPACIDAD_AL_BORDE_ML", round(v.volumen_hasta(INT, ALTO) * 1e6, 1), "AGUA_HASTA_ML", round(v.volumen_hasta(INT_AGUA, INT_AGUA[-1][1]) * 1e6, 1))
print("DATO", json.dumps({"z_nivel_300": round(z300, 4), "z_tapa": round(ALTO + 0.001, 4), "x_latas": [X["negra"], X["blanca"]], "hoyo_radio": R_HOYO}))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "calentador-solar-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "calentador-solar.glb"))
