"""Vaso de precipitados de 250 mL, forma baja con pico (referencia: PYREX 1000-250), en NPR del taller.

Datos reales en ../datos.json (medidas, intervalo graduado, tolerancia). Las rayas se colocan a la altura donde el
interior MODELADO contiene ese volumen (la tabla sale impresa como NIVELES y se copia al JSON de datos).
Sin marca ni logotipo.

Mundo: Z arriba, usuario en −Y (la escala mira al usuario), pico hacia −X, base en z = 0.
Partes `vaso_*`: cuerpo (con la escala), líquido = interior completo (la página lo recorta al nivel), arena y sal.

    bash ../../balanza/fuentes/exportar.sh vaso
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

# ---------------------------------------------------------------- medidas (de datos.json)
R = D["diametro_exterior_m"]["valor"] / 2
ALTO = D["altura_m"]["valor"]
PARED = D["grosor_de_pared_m"]["valor"]
FONDO = D["grosor_de_fondo_m"]["valor"]
MARCAS = D["marcas_mL"]["valor"]                 # p. ej. 25, 50 … 200
NUMEROS = D["numeros_mL"]["valor"]
RI = R - PARED
FRENTE = math.radians(-90)
ALTO_ARENA = 0.0065                              # ≈ 20 g asentados
Z_AR = FONDO + 0.0006 + ALTO_ARENA               # superficie de la arena
R_AR = RI - 0.0006
# el vidrio no vela la arena (en la captura se veía gris): baja su opacidad donde la cámara mira el sedimento;
# arriba del agua, 0.12 (antes 0.26: el borde salía blanco lechoso, docs/fidelidad.md)
bpy.data.materials.remove(M["vidrio"])            # mismo nombre de material en el .glb
M["vidrio"] = v.sobre_sedimento("vidrio_claro", R_AR, FONDO, Z_AR, hx="D6EAF7", alfa=0.12, alfa_sed=0.04, tipo="vidrio")

EXT = [(0.0, 0.0), (R - 0.0070, 0.0), (R - 0.0030, 0.0008), (R - 0.0008, 0.0030), (R, 0.0065), (R, ALTO - 0.0075),
       (R + 0.0006, ALTO - 0.0035), (R + 0.0020, ALTO - 0.0008), (R + 0.0024, ALTO)]
INT = [(0.0, FONDO), (RI - 0.0070, FONDO), (RI - 0.0030, FONDO + 0.0008), (RI - 0.0008, FONDO + 0.0030), (RI, FONDO + 0.0065),
       (RI, ALTO - 0.0075), (RI + 0.0006, ALTO - 0.0035), (RI + 0.0016, ALTO - 0.0010), (R + 0.0014, ALTO)]


def hacer_cuerpo():
    ob = v.recipiente("cuerpo", EXT, INT, M["vidrio"])
    v.hacer_pico(ob, ALTO - 0.016, ALTO, math.pi, 0.0085, sigma_grados=20, baja=0.0012)
    quads = []
    for ml in MARCAS:
        z = v.altura_de(INT, ml)
        quads += v.raya(EXT, z, FRENTE, math.radians(15 if ml in NUMEROS else 9), 0.0006)
    obs = [ob, c.cuadros("rayas", quads, M["grabado_blanco"])]
    for ml in NUMEROS:                               # escala directa (derecha) e inversa (izquierda): doble escala
        z = v.altura_de(INT, ml) + 0.0002
        obs.append(v.texto_pared(f"n_{ml}", str(ml), 0.0050, EXT, FRENTE + math.radians(31), z, M["grabado_blanco"]))
        obs.append(v.texto_pared(f"i_{ml}", str(250 - ml), 0.0050, EXT, FRENTE - math.radians(31), z, M["grabado_blanco"]))
    obs.append(c.cuadros("zona_rotular", v.parche(EXT, ALTO * 0.36, ALTO * 0.62, FRENTE + math.radians(86), math.radians(22)), M["grabado_blanco"]))
    for txt, z, alto in ((D["leyenda"]["valor"][0], ALTO - 0.0105, 0.0056), (D["leyenda"]["valor"][1], ALTO - 0.0172, 0.0036)):
        obs.append(v.texto_pared("ley_" + txt, txt, alto, EXT, FRENTE, z, M["grabado_blanco"]))
    cu = c.unir(obs, "vaso_cuerpo")
    cu.visible_shadow = False
    c.parte(cu, "vaso_cuerpo", None, piv=(0, 0, 0))


def hacer_contenido():
    liq = c.unir([v.molde_interior("liquido", INT, M["agua"])], "vaso_liquido")
    liq.visible_shadow = False
    c.parte(liq, "vaso_liquido", None, piv=(0, 0, FONDO))
    ar = c.unir([v.monticulo("arena", INT, ALTO_ARENA, M["arena"], holgura=0.0006)], "vaso_arena")
    c.parte(ar, "vaso_arena", None, piv=(0, 0, FONDO))
    sal = c.unir([v.monticulo("sal", INT, 0.0016, M["sal"], semilla=11, holgura=0.0009)], "vaso_sal")
    c.parte(sal, "vaso_sal", None, piv=(0, 0, FONDO))


hacer_cuerpo()
hacer_contenido()
P = c.PARTES
c.choques(permitidos=[("vaso_liquido", "vaso_arena"), ("vaso_liquido", "vaso_sal"), ("vaso_arena", "vaso_sal")])
raiz, heroe, cuenta = c.armar("vaso")
mesa = c.mesa()

# pose de revisión: 150 mL de agua con arena asentada (el líquido completo y la sal no se renderizan)
# el agua va de la arena hacia arriba y, como el vidrio, se aclara donde la cámara ve la arena: se ve ocre, no gris
M["agua_arena"] = v.sobre_sedimento("agua_sobre_arena", R_AR, FONDO, Z_AR)
nivel = v.molde_sobre("nivel_150", INT, M["agua_arena"], Z_AR, v.altura_de(INT, 150))
for n in ("vaso_liquido", "vaso_sal"):
    P[n].hide_render = True
vista = [P["vaso_cuerpo"]]
c.render(vista, os.path.join(CAPTURAS, "frente.jpg"), 900, (0.0, -1.0, 0.08))
c.render(vista, os.path.join(CAPTURAS, "isometrico.jpg"), 1000, c.revision.DIR_TALLER)
c.render(vista, os.path.join(CAPTURAS, "isometrico-400.jpg"), 400, c.revision.DIR_TALLER)
c.render([v.marca((-0.03, 0, ALTO * 0.2)), v.marca((0.03, 0, ALTO * 0.95))], os.path.join(CAPTURAS, "cerca-escala.jpg"), 1000, (0.15, -1.0, 0.12))
c.portada(vista, [mesa], os.path.join(CARPETA, "portada.webp"), alto=1000)
# después de evaporar: sin líquido ni arena, queda la costra de sal
nivel.hide_render = True
P["vaso_arena"].hide_render = True
P["vaso_sal"].hide_render = False
c.render(vista, os.path.join(CAPTURAS, "sal-al-evaporar.jpg"), 900, (0.2, -1.0, 0.9))
c.revision.render_silueta(vista, [mesa, nivel] + [P[n] for n in ("vaso_liquido", "vaso_arena", "vaso_sal")], os.path.join(CAPTURAS, "silueta-400.png"), 400)
P["vaso_sal"].hide_render = True

c.informe(cuenta, heroe)
print("NIVELES", json.dumps(v.tabla_niveles(INT, list(range(0, 301, 25)))))
print("CAPACIDAD_AL_BORDE_ML", round(v.volumen_hasta(INT, ALTO) * 1e6, 1))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "vaso-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "vaso.glb"))
