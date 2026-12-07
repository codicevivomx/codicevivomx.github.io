"""Termómetro de laboratorio de líquido rojo, −10 a 110 °C, división 1 °C, 305 × 6.5 mm, inmersión parcial de 76 mm
(referencia: Brannan LAB010). NPR del taller. Datos en ../datos.json. Sin marca.

Mundo: Z arriba, usuario en −Y (la escala mira al usuario). La PUNTA DEL BULBO es el origen; sube por +Z.
Partes `termometro_*`: cuerpo (vidrio, fondo blanco y escala), bulbo, columna (se escala en Z: origen en la boca
del bulbo; a escala 1 llega a 110 °C) y tapa con ojal.
    altura de la lectura:  z(T) = Z_M10 + (T + 10) × MM_C        escala de la columna = (z(T) − Z_COL) / (z(110) − Z_COL)

    bash ../../balanza/fuentes/exportar.sh termometro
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
from mathutils import Matrix, Vector  # noqa: E402

formas = c.formas
CARPETA = os.path.dirname(AQUI)
CAPTURAS = os.path.join(CARPETA, "capturas")
D = json.load(open(os.path.join(CARPETA, "datos.json"), encoding="utf-8"))["modelo_3d"]
c.iniciar()
M = v.materiales_vidrio(c.M)
M["rojo"] = c.plano("liquido_rojo", "D4202A")                       # la columna se ve siempre nítida (es lo que se lee)
M["fondo"] = c.plano("fondo_blanco", "F4F2EA")
M["tapa"] = c.toon("tapa_azul", "3E6FB0", papel=0.0)

L = D["largo_m"]["valor"]
R = D["diametro_m"]["valor"] / 2
Z_INM = D["linea_de_inmersion_m"]["valor"]
Z_M10, Z_110 = D["altura_de_menos_10_m"]["valor"], D["altura_de_110_m"]["valor"]
RB, LB = D["bulbo_m"]["valor"][0] / 2, D["bulbo_m"]["valor"][1]
MM_C = (Z_110 - Z_M10) / 120
Z_COL = LB + 0.0010                                                 # boca del bulbo: de ahí sale la columna
R_COL = 0.00075
Y_COL = -0.0013                                                     # el capilar va hacia el frente; el fondo blanco, detrás
FRENTE = math.radians(-90)


def z_de(t):
    return Z_M10 + (t + 10) * MM_C


def arco(z, medio, alto, r, centro=math.radians(-12)):
    n = max(2, round(medio / math.radians(10)))
    q = []
    for k in range(-n, n):
        a0, a1 = FRENTE + centro + medio * k / n, FRENTE + centro + medio * (k + 1) / n
        p0, p1 = (r * math.cos(a0), r * math.sin(a0)), (r * math.cos(a1), r * math.sin(a1))
        q.append(((*p0, z - alto / 2), (*p1, z - alto / 2), (*p1, z + alto / 2), (*p0, z + alto / 2)))
    return q


def numero_vertical(cuerpo, alto, z, phi, mat, r):
    """Número impreso «de pie» a lo largo del vástago (se lee girando la cabeza, como en los termómetros reales):
    el ancho del texto corre hacia arriba y su alto envuelve el vidrio."""
    me = c.texto_malla(cuerpo, alto, mat)
    for ve in me.vertices:
        a = phi - ve.co.y / r
        ve.co = Vector((r * math.cos(a), r * math.sin(a), z + ve.co.x))
    ob = bpy.data.objects.new("n_" + cuerpo, me)
    c.sc.collection.objects.link(ob)
    return ob


def hacer_cuerpo():
    # vidrio macizo: bulbo un poco más angosto, cuello y vástago
    perfil = [(0.0, 0.0), (RB * 0.6, 0.0006), (RB, 0.0030), (RB, LB - 0.0020), (RB - 0.0003, LB), (R, LB + 0.0040), (R, L - 0.0100), (R - 0.0006, L - 0.0085), (0.0, L - 0.0085)]
    vid = c.torneado("vidrio", perfil, 28, M["vidrio"], abajo=False, arriba=False)
    vid.visible_shadow = False
    # fondo blanco: franja dentro del vidrio, detrás del capilar (media caña)
    rf = R - 0.0007
    q = []
    n = 10
    z0, z1 = Z_INM - 0.012, L - 0.012
    for k in range(n):
        a0, a1 = math.radians(90 - 80 + 160 * k / n), math.radians(90 - 80 + 160 * (k + 1) / n)
        q.append(((rf * math.cos(a0), rf * math.sin(a0), z0), (rf * math.cos(a1), rf * math.sin(a1), z0),
                  (rf * math.cos(a1), rf * math.sin(a1), z1), (rf * math.cos(a0), rf * math.sin(a0), z1)))
    fondo = c.cuadros("fondo", q, M["fondo"])
    # escala: cada 1 °C; media cada 5; larga y con número cada 10. Línea de inmersión a 76 mm (anillo completo)
    re = R + 0.00008
    rayas = []
    for t in range(-10, 111):
        if t % 10 == 0:
            rayas += arco(z_de(t), math.radians(32), 0.00030, re)
        elif t % 5 == 0:
            rayas += arco(z_de(t), math.radians(24), 0.00024, re)
        else:
            rayas += arco(z_de(t), math.radians(17), 0.00020, re)
    rayas += arco(Z_INM, math.radians(180), 0.00035, re, centro=0.0)
    obs = [vid, fondo, c.cuadros("rayas", rayas, M["grabado_negro"])]
    for t in range(-10, 111, 10):
        obs.append(numero_vertical(str(t).replace("-", "−"), 0.0019, z_de(t) + 0.0001, FRENTE + math.radians(46), M["grabado_negro"], re))
    obs.append(numero_vertical("°C", 0.0024, z_de(110) + 0.0090, FRENTE + math.radians(20), M["grabado_negro"], re))
    obs.append(numero_vertical("76 mm", 0.0017, Z_INM - 0.0060, FRENTE + math.radians(20), M["grabado_negro"], re))
    cu = c.unir(obs, "termometro_cuerpo")
    cu.visible_shadow = False
    c.parte(cu, "termometro_cuerpo", None, piv=(0, 0, 0))


def hacer_liquido():
    # depósito rojo dentro del bulbo
    bul = c.torneado("bulbo", [(0.0, 0.0007), (RB * 0.5, 0.0011), (RB - 0.0006, 0.0032), (RB - 0.0006, LB - 0.0024), (R_COL, LB + 0.0008), (0.0, LB + 0.0008)], 20,
                     M["rojo"], abajo=False, arriba=False)
    bu = c.unir([bul], "termometro_bulbo")
    bu.visible_shadow = False
    c.parte(bu, "termometro_bulbo", None, piv=(0, 0, LB / 2))
    c.colgar_de(bu, c.PARTES["termometro_cuerpo"])
    # columna: del bulbo a 110 °C a escala 1 (la página la escala en Z)
    col = c.torneado("columna", [(0.0, Z_COL), (R_COL, Z_COL), (R_COL, z_de(110)), (0.0, z_de(110))], 10, M["rojo"], abajo=False, arriba=False,
                     marco=Matrix.Translation((0, Y_COL, 0)))
    co = c.unir([col], "termometro_columna")
    co.visible_shadow = False
    c.parte(co, "termometro_columna", None, piv=(0, Y_COL, Z_COL))
    c.colgar_de(co, c.PARTES["termometro_cuerpo"])


def hacer_tapa():
    # tapa hexagonal (no rueda) con ojal para colgar
    z0 = L - 0.0120
    pts = [(0.0058 * math.cos(math.radians(60 * k)), 0.0058 * math.sin(math.radians(60 * k))) for k in range(6)]
    hexa = formas.prisma_gordito("tapa_hex", pts, z0 + 0.0040, L + 0.0010, M["tapa"], bisel=0.12)
    faldon = c.torneado("tapa_faldon", [(R + 0.0003, z0), (R + 0.0014, z0), (R + 0.0016, z0 + 0.0042), (R + 0.0003, z0 + 0.0042), (R + 0.0003, z0)], 20, M["tapa"],
                        abajo=False, arriba=False)
    ojal = formas.toro("ojal", 0.0030, 0.0009, (0, 0, L + 0.0036), M["tapa"], n=24, m=8)
    ojal.rotation_euler = (math.radians(90), 0, 0)
    tp = c.unir([hexa, faldon, ojal], "termometro_tapa")
    c.parte(tp, "termometro_tapa", 0.0004, piv=(0, 0, L))
    c.colgar_de(tp, c.PARTES["termometro_cuerpo"])


hacer_cuerpo()
hacer_liquido()
hacer_tapa()
P = c.PARTES
c.choques(permitidos=[("termometro_cuerpo", "termometro_tapa"), ("termometro_cuerpo", "termometro_bulbo"), ("termometro_cuerpo", "termometro_columna"),
                      ("termometro_bulbo", "termometro_columna")])
raiz, heroe, cuenta = c.armar("termometro")
mesa = c.mesa()
mesa.hide_render = True


def marcar(t):
    P["termometro_columna"].scale.z = (z_de(t) - Z_COL) / (z_de(110) - Z_COL)
    bpy.context.view_layer.update()


marcar(23)                                           # pose de revisión: 23 °C (temperatura ambiente)
c.render(heroe, os.path.join(CAPTURAS, "frente.jpg"), 300, (0.0, -1.0, 0.0))
c.render([v.marca((-0.006, 0, z_de(8))), v.marca((0.008, 0, z_de(42)))], os.path.join(CAPTURAS, "cerca-lectura.jpg"), 700, (0.0, -1.0, 0.0))
c.render([v.marca((-0.008, 0, -0.002)), v.marca((0.010, 0, Z_M10 + 0.012))], os.path.join(CAPTURAS, "cerca-bulbo.jpg"), 500, (0.25, -1.0, 0.1))
c.render([v.marca((-0.008, 0, z_de(96))), v.marca((0.010, 0, L + 0.008))], os.path.join(CAPTURAS, "cerca-tapa.jpg"), 500, (0.25, -1.0, 0.25))
c.revision.render_silueta(heroe, [mesa], os.path.join(CAPTURAS, "silueta-400.png"), 200)
# acostado en la mesa (así se guarda): la tapa hexagonal no lo deja rodar
mesa.hide_render = False
raiz.rotation_euler = (0, math.radians(90), math.radians(15))
raiz.location = (-0.15, 0, 0.0052)
bpy.context.view_layer.update()
c.render(heroe, os.path.join(CAPTURAS, "isometrico.jpg"), 1400, c.revision.DIR_TALLER)
c.render(heroe, os.path.join(CAPTURAS, "isometrico-400.jpg"), 400, c.revision.DIR_TALLER)
c.portada(heroe, [mesa], os.path.join(CARPETA, "portada.webp"), alto=600)
raiz.rotation_euler = (0, 0, 0)
raiz.location = (0, 0, 0)
marcar(110)                                          # estado del .glb: columna a escala 1 (110 °C)
c.informe(cuenta, heroe)
print("DATO", json.dumps({"mm_por_grado": round(MM_C * 1000, 4), "z_columna": round(Z_COL, 4), "z_menos_10": Z_M10, "z_110": Z_110, "z_0": round(z_de(0), 5), "z_100": round(z_de(100), 5)}))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "termometro-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "termometro.glb"))
