"""Cápsula de porcelana de 80 mL, forma redonda con pico (referencia: Eisco CH0071C, Ø 80 × 30 mm), en NPR del taller.

Datos reales en ../datos.json. La curva del cuenco se ajusta hasta que al borde le quepan los 80 mL de la ficha.
Sin marca ni logotipo.

Mundo: Z arriba, usuario en −Y, pico hacia −X, base en z = 0.
Partes `capsula_*`: cuerpo, líquido = interior completo (la página lo recorta al nivel) y costra de sal.

    bash ../../balanza/fuentes/exportar.sh capsula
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
M["porcelana"] = c.toon("porcelana", "F7F4EC", papel=0.15, giro_sombra=0.06, sat_sombra=1.0, sombra=0.80)

R = D["diametro_exterior_m"]["valor"] / 2
ALTO = D["altura_m"]["valor"]
PARED = D["grosor_de_pared_m"]["valor"]
FONDO = D["grosor_de_fondo_m"]["valor"]
ASIENTO = D["radio_del_asiento_m"]["valor"]
EXT, INT, EXPONENTE = v.capsula_ajustada(R, ALTO, PARED, FONDO, ASIENTO, D["capacidad_al_borde_mL"]["valor"])
ALTO_SAL = 0.0070                                # ≈ 8 cm³: lo que abultan unos 10 g de sal en cristales (estimado)
PICO = dict(z_ini=ALTO - 0.011, z_borde=ALTO, phi=math.pi, empuje=0.0065, sigma_grados=15, baja=0.0)


def hacer_cuerpo():
    ob = v.recipiente("cuerpo", EXT, INT, M["porcelana"], lados=72)
    ob.visible_shadow = True
    v.hacer_pico(ob, **PICO)
    cu = c.unir([ob], "capsula_cuerpo")
    c.parte(cu, "capsula_cuerpo", 0.0010, piv=(0, 0, 0))


def hacer_contenido():
    liq = c.unir([v.molde_interior("liquido", INT, M["agua"], holgura=0.0003)], "capsula_liquido")
    liq.visible_shadow = False
    c.parte(liq, "capsula_liquido", None, piv=(0, 0, FONDO))
    sal = c.unir([v.monticulo("sal", INT, ALTO_SAL, M["sal"], semilla=7, holgura=0.0005)], "capsula_sal")
    c.parte(sal, "capsula_sal", None, piv=(0, 0, FONDO))


hacer_cuerpo()
hacer_contenido()
P = c.PARTES
c.choques(permitidos=[("capsula_liquido", "capsula_sal")])
raiz, heroe, cuenta = c.armar("capsula")
mesa = c.mesa()

# pose de revisión: 40 mL de filtrado (el líquido completo y la sal no se renderizan)
nivel = v.molde_interior("nivel_40", INT, M["agua"], z_hasta=v.altura_de(INT, 40), holgura=0.0003)
for n in ("capsula_liquido", "capsula_sal"):
    P[n].hide_render = True
vista = [P["capsula_cuerpo"]]
c.render(vista, os.path.join(CAPTURAS, "frente.jpg"), 900, (0.0, -1.0, 0.10))
c.render(vista, os.path.join(CAPTURAS, "isometrico.jpg"), 1000, c.revision.DIR_TALLER)
c.render(vista, os.path.join(CAPTURAS, "isometrico-400.jpg"), 400, c.revision.DIR_TALLER)
c.render(vista, os.path.join(CAPTURAS, "desde-arriba.jpg"), 900, (0.15, -0.5, 1.0))
c.portada(vista, [mesa], os.path.join(CARPETA, "portada.webp"), alto=800)
# después de evaporar: queda la costra de sal
nivel.hide_render = True
P["capsula_sal"].hide_render = False
c.render(vista, os.path.join(CAPTURAS, "sal-al-evaporar.jpg"), 900, (0.2, -1.0, 0.9))
c.revision.render_silueta(vista, [mesa, nivel] + [P[n] for n in ("capsula_liquido", "capsula_sal")], os.path.join(CAPTURAS, "silueta-400.png"), 400)
P["capsula_sal"].hide_render = True

c.informe(cuenta, heroe)
vol_ext = v.volumen_hasta(EXT, ALTO) * 1e6
vol_int = v.volumen_hasta(INT, ALTO) * 1e6
print("NIVELES", json.dumps(v.tabla_niveles(INT, [0, 10, 20, 30, 40, 50, 60, 70, 80])))
print("CAPACIDAD_AL_BORDE_ML", round(vol_int, 1))
print("DATO", json.dumps({"exponente": round(EXPONENTE, 3), "porcelana_cm3": round(vol_ext - vol_int, 1), "masa_estimada_g": round((vol_ext - vol_int) * 2.4, 1),
                          "radio_interior_boca": round(R - PARED, 4)}))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "capsula-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "capsula.glb"))
