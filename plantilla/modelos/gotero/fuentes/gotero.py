"""Frasco gotero de vidrio ámbar de 30 mL (78.8 × 33 mm, boca DIN 18) con su gotero: tapa de rosca, bulbo de hule y
pipeta de vidrio. NPR del taller. Datos en ../datos.json. Sin marca.

Mundo: Z arriba, usuario en −Y, eje en x = y = 0, base en z = 0.
Partes `gotero_*`: frasco, líquido = interior completo (la página lo recorta al nivel), tapa (con la pipeta; sale
hacia arriba), bulbo (se aprieta) y gota (en la punta de la pipeta; la página la repite).

    bash ../../balanza/fuentes/exportar.sh gotero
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
M["ambar"] = c.vidrio("vidrio_ambar", "A85A1C", alfa=0.62)
M["hule"] = c.toon("hule_bulbo", "2F3138", papel=0.0, sombra=0.62, luz=1.4)
M["etiqueta"] = c.toon("etiqueta", "F6F3EA", papel=0.6, giro_sombra=0.04, sat_sombra=1.0, sombra=0.82)

H = D["altura_del_frasco_m"]["valor"]
R = D["diametro_m"]["valor"] / 2
RN = D["diametro_de_la_boca_m"]["valor"] / 2
P_ = D["grosor_de_pared_m"]["valor"]
ZHOM = 0.050                                         # donde empieza el hombro
ZCUE = 0.060                                         # donde empieza el cuello
FRENTE = math.radians(-90)

EXT = [(0.0, 0.0), (R - 0.0040, 0.0), (R - 0.0012, 0.0010), (R, 0.0040), (R, ZHOM), (R - 0.0012, ZHOM + 0.0040), (RN + 0.0030, ZCUE - 0.0022),
       (RN, ZCUE + 0.0010), (RN, H - 0.0006), (RN - 0.0004, H)]
INT = [(0.0, P_ + 0.0005), (R - 0.0040 - P_, P_ + 0.0005), (R - P_ - 0.0006, P_ + 0.0026), (R - P_, 0.0062), (R - P_, ZHOM - 0.0006),
       (R - P_ - 0.0012, ZHOM + 0.0032), (RN - P_ + 0.0030, ZCUE - 0.0026), (RN - P_, ZCUE + 0.0006), (RN - P_, H - 0.0004), (RN - P_ + 0.0004, H)]
RPIP, Z_PUNTA = 0.0035, 0.0105                       # pipeta
Z_TAPA0, Z_TAPA1 = ZCUE + 0.0050, H + 0.0034         # tapa de rosca


def hacer_frasco():
    ob = v.recipiente("frasco", EXT, INT, M["ambar"])
    eti = c.cuadros("etiqueta", v.parche(EXT, 0.012, 0.042, FRENTE, math.radians(62), sep=0.00012, filas=2), M["etiqueta"])
    fr = c.unir([ob, eti], "gotero_frasco")
    fr.visible_shadow = False
    c.parte(fr, "gotero_frasco", 0.0006, piv=(0, 0, 0))
    liq = c.unir([v.molde_interior("liquido", INT, M["agua"], z_hasta=ZCUE)], "gotero_liquido")
    liq.visible_shadow = False
    c.parte(liq, "gotero_liquido", None, piv=(0, 0, P_ + 0.0005))


def hacer_gotero():
    # tapa de rosca hueca (no toca el cuello) con estrías dibujadas; por dentro baja la pipeta de vidrio
    ri, ro = RN + 0.0005, RN + 0.0026
    tapa = c.torneado("tapa", [(ri, Z_TAPA0), (ro - 0.0006, Z_TAPA0), (ro, Z_TAPA0 + 0.0008), (ro, Z_TAPA1 - 0.0012), (ro - 0.0012, Z_TAPA1), (RPIP + 0.0012, Z_TAPA1),
                               (RPIP + 0.0012, H + 0.0006), (ri, H + 0.0006), (ri, Z_TAPA0)], 40, M["negro"], abajo=False, arriba=False)
    estrias = []
    for k in range(28):
        a = 2 * math.pi * (k + 0.5) / 28
        d = (math.cos(a) * (ro + 0.00005), math.sin(a) * (ro + 0.00005))
        estrias.append(c.tubo(f"estria_{k}", [(d[0], d[1], Z_TAPA0 + 0.0014), (d[0], d[1], Z_TAPA1 - 0.0018)], 0.00022, c.plano("surco_tapa", "17181C"), lados=4, tapa=False))
    # pipeta: tubo de vidrio de pared delgada con punta afilada, abierta abajo
    pe = [(0.0012, Z_PUNTA), (0.0017, Z_PUNTA + 0.0040), (RPIP, Z_PUNTA + 0.0120), (RPIP, Z_TAPA1 + 0.0010)]
    pi = [(0.0006, Z_PUNTA), (0.0010, Z_PUNTA + 0.0040), (RPIP - 0.0008, Z_PUNTA + 0.0120), (RPIP - 0.0008, Z_TAPA1 + 0.0010)]
    pip = c.torneado("pipeta", pe + list(reversed(pi)) + [pe[0]], 20, M["vidrio"], abajo=False, arriba=False)
    pip.visible_shadow = False
    tp = c.unir([tapa] + estrias + [pip], "gotero_tapa")
    c.parte(tp, "gotero_tapa", 0.0006, piv=(0, 0, Z_TAPA0))

    # bulbo de hule: se monta sobre la tapa (su origen es la base del bulbo; al apretar se angosta)
    zb = Z_TAPA1 + 0.0002
    bul = c.torneado("bulbo", v.suavizar([(RPIP + 0.0016, zb), (RPIP + 0.0020, zb + 0.0030), (0.0074, zb + 0.0090), (0.0082, zb + 0.0160), (0.0068, zb + 0.0230),
                                         (0.0034, zb + 0.0272), (0.0, zb + 0.0282)], 4) + [(0.0, zb + 0.0282)], 28, M["hule"], abajo=False, arriba=False)
    bu = c.unir([bul], "gotero_bulbo")
    c.parte(bu, "gotero_bulbo", 0.0006, piv=(0, 0, zb))
    c.colgar_de(bu, tp)

    gota = c.torneado("gota", [(0.0, Z_PUNTA - 0.0052), (0.0011, Z_PUNTA - 0.0047), (0.0017, Z_PUNTA - 0.0036), (0.0016, Z_PUNTA - 0.0024), (0.0009, Z_PUNTA - 0.0010),
                               (0.0, Z_PUNTA - 0.0003)], 18, M["agua"], abajo=False, arriba=False)
    go = c.unir([gota], "gotero_gota")
    go.visible_shadow = False
    c.parte(go, "gotero_gota", None, piv=(0, 0, Z_PUNTA))
    c.colgar_de(go, tp)


hacer_frasco()
hacer_gotero()
P = c.PARTES
c.choques(permitidos=[("gotero_liquido", "gotero_tapa"), ("gotero_liquido", "gotero_gota")])
raiz, heroe, cuenta = c.armar("gotero")
mesa = c.mesa()

nivel = v.molde_interior("nivel_20", INT, M["agua"], z_hasta=v.altura_de(INT, 20))          # pose de revisión: 20 mL
P["gotero_liquido"].hide_render = True
P["gotero_gota"].hide_render = True
vista = [P["gotero_frasco"], P["gotero_tapa"], P["gotero_bulbo"]]
c.render(vista, os.path.join(CAPTURAS, "frente.jpg"), 700, (0.0, -1.0, 0.06))
c.render(vista, os.path.join(CAPTURAS, "isometrico.jpg"), 900, c.revision.DIR_TALLER)
c.render(vista, os.path.join(CAPTURAS, "isometrico-400.jpg"), 400, c.revision.DIR_TALLER)
c.revision.render_silueta(vista, [mesa, nivel, P["gotero_liquido"], P["gotero_gota"]], os.path.join(CAPTURAS, "silueta-400.png"), 400)
c.portada(vista, [mesa], os.path.join(CARPETA, "portada.webp"), alto=900)
# gotero fuera del frasco, con una gota en la punta
P["gotero_tapa"].location.z += 0.085
P["gotero_tapa"].location.x += 0.05
P["gotero_gota"].hide_render = False
bpy.context.view_layer.update()
c.render(vista + [P["gotero_gota"]], os.path.join(CAPTURAS, "gotero-fuera.jpg"), 900, (0.15, -1.0, 0.12))
P["gotero_tapa"].location.z -= 0.085
P["gotero_tapa"].location.x -= 0.05
bpy.context.view_layer.update()

c.informe(cuenta, heroe)
print("NIVELES", json.dumps(v.tabla_niveles(INT, [0, 5, 10, 15, 20, 25, 30])))
print("CAPACIDAD_AL_BORDE_ML", round(v.volumen_hasta(INT, H) * 1e6, 1), "AL_CUELLO_ML", round(v.volumen_hasta(INT, ZCUE) * 1e6, 1))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "gotero-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "gotero.glb"))
