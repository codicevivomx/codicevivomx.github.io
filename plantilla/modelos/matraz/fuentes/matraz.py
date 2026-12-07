"""Matraz Erlenmeyer de 250 mL, boca angosta con borde reforzado (referencia: PYREX 4980-250), en NPR del taller.

Datos reales en ../datos.json. Las rayas (50 a 200 mL, cada 25) van a la altura donde el interior MODELADO contiene
ese volumen: en un cono las rayas NO quedan a la misma distancia (arriba están más separadas). Sin marca.

Mundo: Z arriba, usuario en −Y (la escala mira al usuario), base en z = 0.
Partes `matraz_*`: cuerpo (con la escala) y líquido = interior completo (la página lo recorta al nivel).

    bash ../../balanza/fuentes/exportar.sh matraz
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

RB = D["diametro_de_la_base_m"]["valor"] / 2
ALTO = D["altura_m"]["valor"]
RC = D["diametro_exterior_del_cuello_m"]["valor"] / 2
ZH = D["altura_del_hombro_m"]["valor"]
PARED = D["grosor_de_pared_m"]["valor"]
FONDO = D["grosor_de_fondo_m"]["valor"]
MARCAS, NUMEROS = D["marcas_mL"]["valor"], D["numeros_mL"]["valor"]
FRENTE = math.radians(-90)

# exterior: base con esquina redonda, cono, hombro suave, cuello recto y borde reforzado (cordón)
EXT = [(0.0, 0.0), (RB - 0.0090, 0.0), (RB - 0.0035, 0.0012), (RB - 0.0006, 0.0048), (RB, 0.0095), (RB - 0.0016, 0.0150),
       (RC + 0.0048, ZH - 0.0100), (RC + 0.0014, ZH - 0.0030), (RC, ZH + 0.0040), (RC, ALTO - 0.0075), (RC + 0.0006, ALTO - 0.0058),
       (RC + 0.0022, ALTO - 0.0042), (RC + 0.0026, ALTO - 0.0022), (RC + 0.0018, ALTO)]
p = PARED
INT = [(0.0, FONDO), (RB - 0.0090 - p, FONDO), (RB - 0.0035 - p, FONDO + 0.0012), (RB - 0.0006 - p, FONDO + 0.0045), (RB - p, 0.0098),
       (RB - 0.0016 - p, 0.0152), (RC + 0.0048 - p, ZH - 0.0098), (RC + 0.0014 - p, ZH - 0.0028), (RC - p, ZH + 0.0040),
       (RC - p, ALTO - 0.0040), (RC - p + 0.0006, ALTO)]


def hacer_cuerpo():
    ob = v.recipiente("cuerpo", EXT, INT, M["vidrio"])
    quads = []
    for ml in MARCAS:
        z = v.altura_de(INT, ml)
        quads += v.raya(EXT, z, FRENTE, math.radians(13 if ml in NUMEROS else 8) * RB / v.radio_en(EXT, z) * 0.8, 0.0006)
    obs = [ob, c.cuadros("rayas", quads, M["grabado_blanco"])]
    for ml in NUMEROS:
        z = v.altura_de(INT, ml)
        dphi = 0.0215 / v.radio_en(EXT, z)                           # el número queda a 21 mm de la raya, medido sobre el vidrio
        obs.append(v.texto_pared(f"n_{ml}", str(ml), 0.0050, EXT, FRENTE + dphi, z + 0.0002, M["grabado_blanco"]))
    obs.append(c.cuadros("zona_rotular", v.parche(EXT, 0.030, 0.056, FRENTE + math.radians(82), math.radians(20)), M["grabado_blanco"]))
    for txt, z, alto in ((D["leyenda"]["valor"][0], ZH - 0.0015, 0.0052), (D["leyenda"]["valor"][1], ZH - 0.0085, 0.0034)):
        obs.append(v.texto_pared("ley_" + txt, txt, alto, EXT, FRENTE, z, M["grabado_blanco"]))
    cu = c.unir(obs, "matraz_cuerpo")
    cu.visible_shadow = False
    c.parte(cu, "matraz_cuerpo", None, piv=(0, 0, 0))


def hacer_contenido():
    liq = c.unir([v.molde_interior("liquido", INT, M["agua"])], "matraz_liquido")
    liq.visible_shadow = False
    c.parte(liq, "matraz_liquido", None, piv=(0, 0, FONDO))


hacer_cuerpo()
hacer_contenido()
P = c.PARTES
c.choques()
raiz, heroe, cuenta = c.armar("matraz")
mesa = c.mesa()

nivel = v.molde_interior("nivel_125", INT, M["agua"], z_hasta=v.altura_de(INT, 125))       # pose de revisión: 125 mL
P["matraz_liquido"].hide_render = True
vista = [P["matraz_cuerpo"]]
c.render(vista, os.path.join(CAPTURAS, "frente.jpg"), 900, (0.0, -1.0, 0.08))
c.render(vista, os.path.join(CAPTURAS, "isometrico.jpg"), 1000, c.revision.DIR_TALLER)
c.render(vista, os.path.join(CAPTURAS, "isometrico-400.jpg"), 400, c.revision.DIR_TALLER)
c.render([v.marca((-0.04, 0, 0.012)), v.marca((0.04, 0, ZH + 0.004))], os.path.join(CAPTURAS, "cerca-escala.jpg"), 1000, (0.12, -1.0, 0.15))
c.render([v.marca((-0.026, 0, ZH - 0.004)), v.marca((0.026, 0, ALTO + 0.002))], os.path.join(CAPTURAS, "cerca-boca.jpg"), 900, (0.2, -1.0, 0.5))
c.revision.render_silueta(vista, [mesa, nivel, P["matraz_liquido"]], os.path.join(CAPTURAS, "silueta-400.png"), 400)
c.portada(vista, [mesa], os.path.join(CARPETA, "portada.webp"), alto=1100)

c.informe(cuenta, heroe)
print("NIVELES", json.dumps(v.tabla_niveles(INT, list(range(0, 301, 25)))))
print("CAPACIDAD_AL_BORDE_ML", round(v.volumen_hasta(INT, ALTO) * 1e6, 1), "AL_HOMBRO_ML", round(v.volumen_hasta(INT, ZH) * 1e6, 1))
print("DATO boca interior mm", round((RC - PARED) * 2000, 1))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "matraz-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "matraz.glb"))
