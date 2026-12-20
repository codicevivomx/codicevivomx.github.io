"""Tubo de ensayo con borde (Kimble 65042-16150: 16 × 150 mm, pared 0.8–1.0 mm, 24 mL), pinza de madera tipo pinza de
ropa (Eisco CH0726A: 7.5 in, tubos de 11 a 19 mm, madera y resorte de metal) y gradilla de madera (verificar), en NPR
del taller. Datos y fuentes en ../datos.json. Sin marca ni logotipo.

Mundo: Z arriba, usuario en −Y. Partes `tubo_*`:
  tubo_vidrio   pivote en el centro del fondo, a lo largo de +Z (en la gradilla)
  tubo_agua     hijo del vidrio: el agua (un tercio), pivote en el fondo (la página la escala en Z al bajar el nivel)
  tubo_pinza    los dos brazos y el resorte; pivote en el centro de las mordazas (donde va el eje del tubo), mango hacia +X
  tubo_gradilla pivote en el centro de su base

    bash ../../balanza/fuentes/exportar.sh tubo-ensayo
"""
import json
import math
import os
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, "..", "..", "balanza", "fuentes"))
import comun_c as c  # noqa: E402
import vidrio_c as v  # noqa: E402

import bmesh  # noqa: E402
import bpy  # noqa: E402
from mathutils import Matrix, Vector  # noqa: E402

CARPETA = os.path.dirname(AQUI)
CAPTURAS = os.path.join(CARPETA, "capturas")
D = json.load(open(os.path.join(CARPETA, "datos.json"), encoding="utf-8"))["modelo_3d"]
val = lambda k: D[k]["valor"]  # noqa: E731
c.iniciar()
M = v.materiales_vidrio(c.M)
# madera de la pinza y la gradilla (el mismo tono que la pinza del alambre en la página: C89B62); cantos gastados más claros
M["madera"] = c.toon("madera_toon", "C89B62", papel=0.45, giro_sombra=0.06, sat_sombra=1.05)
M["madera_gastado"] = c.toon("madera_gastado", "DDB98A", papel=0.35, giro_sombra=0.06, sat_sombra=1.05)

R = val("tubo_diametro_exterior_m") / 2
LARGO = val("tubo_largo_m")
PARED = val("tubo_pared_m")
BORDE = val("tubo_borde_m")
GX, GY, GZ = val("gradilla_m")
HUECO_X = -GX / 2 + GX * 1.5 / 6               # el lugar del tubo en la gradilla (el segundo de seis)


# ---------------------------------------------------------------- tubo y agua
def perfil_tubo():
    ext, inn = [], []
    for k in range(9):                                # fondo semiesférico
        a = math.pi / 2 * k / 8
        ext.append((R * math.sin(a), R * (1 - math.cos(a))))
        inn.append(((R - PARED) * math.sin(a), PARED + (R - PARED) * (1 - math.cos(a))))
    ext += [(R, LARGO - 2 * BORDE), (R + BORDE * 0.9, LARGO - BORDE * 1.2), (R + BORDE, LARGO - BORDE * 0.4), (R + BORDE * 0.4, LARGO)]
    inn += [(R - PARED, LARGO - BORDE), (R - PARED * 0.7, LARGO)]
    return ext, inn


EXT, INT = perfil_tubo()
vid = v.recipiente("vidrio", EXT, INT, M["vidrio"], lados=40)
vid = c.unir([vid], "tubo_vidrio")
c.parte(vid, "tubo_vidrio", 0.0006, piv=(0, 0, 0))
z_agua = v.altura_de(INT, val("agua_mL"))
agua = c.unir([v.molde_interior("agua", INT, M["agua"], z_hasta=z_agua, holgura=0.0003, lados=32)], "tubo_agua")
agua.visible_shadow = False
c.parte(agua, "tubo_agua", None, piv=(0, 0, 0))


# ---------------------------------------------------------------- pinza de madera (tipo pinza de ropa)
L = val("pinza_largo_m")
GROSOR, ALTO = val("pinza_seccion_m")
FULCRO = L * 0.62                                  # donde el resorte junta los brazos (verificar en la foto: ≈ 3/5)


def brazo(signo):
    """Un brazo visto desde arriba (plano XY), extruido en Z. Mordaza cóncava en x = 0 (abraza el tubo de radio R)."""
    ruta = []
    for k in range(13):                            # mordaza: medio círculo hacia afuera del eje de la pinza
        a = math.pi * k / 12
        ruta.append((-R * math.cos(a), signo * (0.0004 + R * 0.92 * math.sin(a))))
    ruta.append((R + 0.006, signo * 0.0004))
    ruta.append((FULCRO, signo * 0.0004))
    ruta.append((L, signo * (0.0004 + (L - FULCRO) * 0.07)))       # detrás del resorte los brazos se abren en V
    exterior = [(L, signo * (0.0004 + (L - FULCRO) * 0.07 + GROSOR * 0.9)), (FULCRO + 0.012, signo * (GROSOR + 0.0012)),
                (FULCRO - 0.004, signo * (GROSOR + 0.0006)), (0.03, signo * (R * 0.92 + 0.003)), (-R - 0.004, signo * (R * 0.6 + 0.002))]
    pts = ruta + exterior
    bm = bmesh.new()
    if signo < 0:
        pts = list(reversed(pts))
    abajo = [bm.verts.new((x, y, -ALTO / 2)) for x, y in pts]
    arriba = [bm.verts.new((x, y, ALTO / 2)) for x, y in pts]
    bm.faces.new(list(reversed(abajo)))
    bm.faces.new(arriba)
    n = len(pts)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((abajo[i], abajo[j], arriba[j], arriba[i]))
    ob = c.malla(f"brazo_{signo}", bm, M["madera"], suave=False)
    bv = ob.modifiers.new("bisel", "BEVEL")
    bv.width, bv.segments, bv.limit_method = 0.0008, 2, "ANGLE"
    c.aplicar(ob)
    c.gastar(ob, "madera", "madera_gastado")
    # ranura donde se asienta el resorte (como en la pinza de ropa real)
    return ob


def resorte():
    """Resorte de alambre de acero: 3 vueltas alrededor del eje Y (cruza los dos brazos) sobre el fulcro, con sus patas."""
    pts = []
    vueltas, r, alambre = 3, 0.0032, 0.0006
    for k in range(vueltas * 16 + 1):
        a = 2 * math.pi * k / 16
        pts.append((FULCRO + r * math.cos(a), -0.004 + 0.008 * k / (vueltas * 16), ALTO / 2 + r + r * math.sin(a)))
    patas = [c.tubo("pata_a", [(FULCRO + r, 0.004, ALTO / 2 + r), (FULCRO + 0.03, GROSOR * 0.7, ALTO / 2 + 0.0005)], alambre, M["acero"], lados=6),
             c.tubo("pata_b", [(FULCRO + r, -0.004, ALTO / 2 + r), (FULCRO + 0.03, -GROSOR * 0.7, ALTO / 2 + 0.0005)], alambre, M["acero"], lados=6)]
    return [c.tubo("espiral", pts, alambre, M["acero"], lados=6)] + patas


pinza = c.unir([brazo(1), brazo(-1)] + resorte(), "tubo_pinza")
c.parte(pinza, "tubo_pinza", 0.0008, piv=(0, 0, 0))
pinza.location = (0.0, -0.075, ALTO / 2)           # acostada en la mesa, frente a la gradilla


# ---------------------------------------------------------------- gradilla de madera (verificar)
def gradilla():
    tabla = 0.008
    base = c.caja("g_base", (GX, GY, tabla), (0, 0, tabla / 2), M["madera"], bisel=0.12)
    arriba = c.caja("g_arriba", (GX, GY, tabla), (0, 0, GZ - tabla / 2), M["madera"], bisel=0.12)
    lados = [c.caja(f"g_lado{s}", (tabla, GY, GZ - 2 * tabla), (s * (GX / 2 - tabla / 2), 0, GZ / 2), M["madera"], bisel=0.12) for s in (-1, 1)]
    for i in range(6):                             # seis huecos en la tabla de arriba, asientos en la base
        x = -GX / 2 + GX * (i + 0.5) / 6
        for ob, z, rr, prof in ((arriba, GZ - tabla / 2, R + 0.0022, tabla * 1.4), (base, tabla, R + 0.0012, tabla * 0.6)):
            bpy.ops.mesh.primitive_cylinder_add(vertices=20, radius=rr, depth=prof, location=(x, 0, z))
            hueco = bpy.context.active_object
            md = ob.modifiers.new("h", "BOOLEAN"); md.operation = "DIFFERENCE"; md.object = hueco  # noqa: E702
            c.aplicar(ob)
            bpy.data.objects.remove(hueco, do_unlink=True)
    obs = [base, arriba] + lados
    for o in obs:
        c.aplicar(o)
        c.gastar(o, "madera", "madera_gastado")
    return obs


g = c.unir(gradilla(), "tubo_gradilla")
c.parte(g, "tubo_gradilla", 0.0009, piv=(0, 0, 0))
vid.location = (HUECO_X, 0, 0.008 * 0.7 + 0.0001)          # en el asiento de la base
agua.location = vid.location
c.colgar_de(agua, vid)

P = c.PARTES
c.choques(permitidos=[("tubo_vidrio", "tubo_agua")])
raiz, heroe, cuenta = c.armar("tubo-ensayo")
mesa = c.mesa()
c.render(heroe, os.path.join(CAPTURAS, "frente.jpg"), 900, (0.0, -1.0, 0.15))
c.render(heroe, os.path.join(CAPTURAS, "isometrico.jpg"), 1000, c.revision.DIR_TALLER)
c.render([pinza], os.path.join(CAPTURAS, "pinza-de-cerca.jpg"), 900, (0.25, -0.6, 0.8))
c.portada(heroe, [mesa], os.path.join(CARPETA, "portada.webp"), alto=800)
c.informe(cuenta, heroe)
print("DATO", json.dumps({"z_agua": round(z_agua, 4), "capacidad_mL": round(v.volumen_hasta(INT, LARGO) * 1e6, 1)}))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "tubo-ensayo-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "tubo-ensayo.glb"))
