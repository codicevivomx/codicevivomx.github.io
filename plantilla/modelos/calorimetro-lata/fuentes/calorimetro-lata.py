"""Calorímetro de lata con alimento (montaje escolar): lata de refresco de 355 mL sin etiqueta, abierta y con la
lengüeta levantada; portamuestras de corcho con aguja; cacahuate clavado en la punta; trozo de nuez; pantalla de
cartón con puerta. NPR del taller. Datos en ../datos.json. Sin marca.

Mundo: Z arriba, usuario en −Y, base del corcho en el origen (x = y = 0 es el eje del montaje), mesa en z = 0.
Partes `calorimetro_lata_*`. La lata cuelga a 3 cm sobre el cacahuate (la sostiene la pinza del soporte, otra pieza).

    bash ../../balanza/fuentes/exportar.sh calorimetro-lata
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

formas = c.formas
CARPETA = os.path.dirname(AQUI)
CAPTURAS = os.path.join(CARPETA, "capturas")
D = json.load(open(os.path.join(CARPETA, "datos.json"), encoding="utf-8"))["modelo_3d"]
c.iniciar()
M = v.materiales_vidrio(c.M)
M["aluminio"] = c.toon("aluminio_lata", "C8CBD1", papel=0.25, giro_sombra=0.02, sat_sombra=1.0, sombra=0.70)    # mate: el reflejo del metal parecía un agujero
M["corcho"] = c.toon("corcho", "B98A5C", papel=1.0, giro_sombra=0.03, sat_sombra=1.0, sombra=0.75)
M["carton"] = c.toon("carton", "C9AE84", papel=1.0, giro_sombra=0.02, sat_sombra=1.0, sombra=0.78)
M["cacahuate"] = c.toon("cacahuate", "E2BE8E", papel=0.6, giro_sombra=0.05, sat_sombra=1.1, sombra=0.62)
M["nuez"] = c.toon("nuez", "B9895B", papel=0.8, giro_sombra=0.04, sat_sombra=1.05, sombra=0.74)

R_LATA = D["lata_m"]["valor"][0] / 2
H_LATA = D["lata_m"]["valor"][1]
R_TAPA = D["lata_tapa_diametro_m"]["valor"] / 2
G = D["lata_lamina_m"]["valor"]
DOMO = D["lata_domo_m"]["valor"]
CO_R0, CO_R1, CO_H = D["corcho_m"]["valor"][0] / 2, D["corcho_m"]["valor"][1] / 2, D["corcho_m"]["valor"][2]
AG_R, AG_L = D["aguja_m"]["valor"][0] / 2, D["aguja_m"]["valor"][1]
CA = [x / 2 for x in D["cacahuate_m"]["valor"]]
NU = [x / 2 for x in D["nuez_m"]["valor"]]
PA_D, PA_H, PA_G = D["pantalla_m"]["valor"]
SEP = D["distancia_cacahuate_lata_m"]["valor"]

Z_AG0 = CO_H - 0.015                         # la aguja entra 15 mm en el corcho
Z_AG1 = Z_AG0 + AG_L                         # punta
Z_CA = Z_AG1 - 0.0020                        # centro del cacahuate: la punta de la aguja queda 2 mm arriba del centro
Z_LATA = Z_CA + CA[2] + SEP                  # fondo (anillo de apoyo) de la lata
Z_TAPA = H_LATA - 0.0042                     # panel de la tapa, hundido bajo el borde engargolado
NIVEL_PISO = DOMO + G + 0.0005               # el agua se cuenta desde arriba del domo (el surco del anillo, ≈ 8 mL, no)

EXT = [(0.0, DOMO), (0.012, DOMO - 0.0015), (0.020, 0.0040), (0.0245, 0.0006), (0.0255, 0.0), (0.0266, 0.0006), (0.0300, 0.0040),
       (R_LATA - 0.0005, 0.0090), (R_LATA, 0.0130), (R_LATA, 0.1030), (R_LATA - 0.0015, 0.1090), (R_LATA - 0.0045, 0.1150),
       (R_TAPA, 0.1195), (R_TAPA + 0.0005, 0.1210), (R_TAPA + 0.0009, H_LATA)]
INT_MALLA = [(0.0, DOMO + G), (0.012, DOMO - 0.0015 + G), (0.020, 0.0040 + G), (0.0245, 0.0006 + G), (0.0255, G), (0.0266, 0.0006 + G),
             (0.0300 - G, 0.0040 + G), (R_LATA - 0.0005 - G, 0.0090), (R_LATA - G, 0.0130), (R_LATA - G, 0.1030), (R_LATA - 0.0015 - G, 0.1090),
             (R_LATA - 0.0045 - G, 0.1150), (R_TAPA - G, 0.1195), (R_TAPA + 0.0005 - G, 0.1210), (R_TAPA + 0.0002, H_LATA)]
INT_AGUA = [(0.0, NIVEL_PISO), (R_LATA - G - 0.0004, NIVEL_PISO), (R_LATA - G, 0.0130), (R_LATA - G, 0.1030), (R_LATA - 0.0015 - G, 0.1090),
            (R_LATA - 0.0045 - G, 0.1150), (R_TAPA - G - 0.0004, Z_TAPA - 0.0008)]


def celdas(nombre, eje_j, a_dentro, a_fuera, punto, hueco, mat, na=144):
    """Lámina por celdas (ángulo i × franja j) con huecos: punto(i, valor_j, lado) da el vértice; lado 0 = dentro, 1 = fuera."""
    bm = bmesh.new()
    den = [[bm.verts.new(punto(i, x, 0)) for x in eje_j] for i in range(na)]
    fue = [[bm.verts.new(punto(i, x, 1)) for x in eje_j] for i in range(na)]
    nr = len(eje_j) - 1

    def h(i, j):
        return 0 <= j < nr and hueco(i % na, j)

    for i in range(na):
        k = (i + 1) % na
        for j in range(nr):
            if h(i, j):
                continue
            bm.faces.new((fue[i][j], fue[i][j + 1], fue[k][j + 1], fue[k][j]))
            bm.faces.new((den[i][j], den[k][j], den[k][j + 1], den[i][j + 1]))
            if j == 0 or h(i, j - 1):
                bm.faces.new((den[i][j], fue[i][j], fue[k][j], den[k][j]))
            if j == nr - 1 or h(i, j + 1):
                bm.faces.new((den[i][j + 1], den[k][j + 1], fue[k][j + 1], fue[i][j + 1]))
            if h(i - 1, j):
                bm.faces.new((den[i][j], den[i][j + 1], fue[i][j + 1], fue[i][j]))
            if h(i + 1, j):
                bm.faces.new((den[k][j], fue[k][j], fue[k][j + 1], den[k][j + 1]))
    ob = c.malla(nombre, bm, mat)
    if hasattr(ob.data, "set_sharp_from_angle"):
        ob.data.set_sharp_from_angle(angle=math.radians(40))
    return ob


def angulo(i, na=144):
    return 2 * math.pi * i / na


def frente(i, medio_grados, na=144):
    """¿La celda i cae dentro de ± medio_grados alrededor de −Y (el frente)?"""
    a = (angulo(i + 0.5, na) + math.pi / 2 + math.pi) % (2 * math.pi) - math.pi
    return abs(a) < math.radians(medio_grados)


def elipsoide(nombre, semi, centro, mat, deformar=None, u=28, w=18):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=u, v_segments=w, radius=1.0)
    for vt in bm.verts:
        x, y, z = vt.co.x * semi[0], vt.co.y * semi[1], vt.co.z * semi[2]
        if deformar:
            x, y, z = deformar(x, y, z)
        vt.co = Vector((centro[0] + x, centro[1] + y, centro[2] + z))
    return c.malla(nombre, bm, mat)


def hacer_lata():
    cuerpo = v.recipiente("lata_cuerpo", EXT, INT_MALLA, M["aluminio"], lados=72)
    cuerpo.visible_shadow = True
    # tapa: panel hundido con la boca abierta al frente, y la pared que sube al borde engargolado
    radios = [0.0045, 0.0120, 0.0220, R_TAPA - 0.0003]
    tapa = celdas("lata_tapa", radios, None, None,
                  lambda i, r, lado: (r * math.cos(angulo(i)), r * math.sin(angulo(i)), Z_TAPA + 0.0004 * lado),
                  lambda i, j: j == 1 and frente(i, 26), M["aluminio"])
    pared = c.torneado("lata_tapa_pared", [(R_TAPA - 0.0003, Z_TAPA + 0.0004), (R_TAPA + 0.0002, H_LATA - 0.0003)], 72, M["aluminio"],
                       abajo=False, arriba=False)
    remache = c.torneado("lata_remache", [(0.0, Z_TAPA + 0.0004), (0.0022, Z_TAPA + 0.0004), (0.0022, Z_TAPA + 0.0012), (0.0, Z_TAPA + 0.0014)], 20,
                         M["aluminio"], abajo=False, arriba=False)
    # lengüeta doblada hacia arriba (por su anillo pasa una varilla para colgar la lata), detrás del remache
    leng = formas.toro("lata_lengueta", 0.0052, 0.0010, (0, 0, 0), M["aluminio"], n=32, m=8)
    leng.matrix_world = Matrix.Translation((0, 0.0030, Z_TAPA + 0.0014 + 0.0052 * 1.65)) @ Matrix.Rotation(math.radians(90), 4, "X") @ \
        Matrix.Diagonal((1.0, 1.65, 1.0, 1.0))
    lata = c.unir([cuerpo, tapa, pared, remache, leng], "calorimetro_lata_lata")
    lata.data.transform(Matrix.Translation((0, 0, Z_LATA)))
    c.parte(lata, "calorimetro_lata_lata", 0.0010, piv=(0, 0, Z_LATA))

    agua = v.molde_interior("liquido", INT_AGUA, M["agua"], holgura=0.00025)
    agua.data.transform(Matrix.Translation((0, 0, Z_LATA)))
    liq = c.unir([agua], "calorimetro_lata_liquido")
    liq.visible_shadow = False
    c.parte(liq, "calorimetro_lata_liquido", None, piv=(0, 0, Z_LATA + NIVEL_PISO))
    c.colgar_de(liq, lata)


def hacer_portamuestras():
    co = c.torneado("corcho", [(0.0, 0.0), (CO_R0 - 0.0010, 0.0), (CO_R0, 0.0010), (CO_R1, CO_H - 0.0010), (CO_R1 - 0.0010, CO_H), (0.0, CO_H)], 40,
                    M["corcho"], abajo=False, arriba=False)
    corcho = c.unir([co], "calorimetro_lata_corcho")
    c.parte(corcho, "calorimetro_lata_corcho", 0.0008, piv=(0, 0, 0))

    ag = c.torneado("aguja", [(0.0, Z_AG0), (AG_R, Z_AG0 + 0.0004), (AG_R, Z_AG1 - 0.0030), (0.0, Z_AG1)], 10, M["cromo"], abajo=False, arriba=False)
    aguja = c.unir([ag], "calorimetro_lata_aguja")
    c.parte(aguja, "calorimetro_lata_aguja", 0.0003, piv=(0, 0, CO_H))
    c.colgar_de(aguja, corcho)

    def rinon(x, y, z):                       # cacahuate: un poco arriñonado y con la punta del germen más angosta
        k = 1.0 - 0.12 * (x / CA[0])
        x, y, z = x, y * k, z * k - 9.0 * (x * x) * (1 if z < 0 else 0.4)
        a = math.radians(28)                  # inclinado en la aguja: se ve su forma de grano
        return x * math.cos(a) - z * math.sin(a), y, x * math.sin(a) + z * math.cos(a)
    ca = elipsoide("cacahuate", CA, (0, 0, Z_CA), M["cacahuate"], rinon)
    cac = c.unir([ca], "calorimetro_lata_cacahuate")
    c.parte(cac, "calorimetro_lata_cacahuate", 0.0006, piv=(0, 0, Z_CA))
    c.colgar_de(cac, aguja)


def hacer_nuez():
    x0, y0 = 0.090, -0.035

    def rugosa(x, y, z):                      # medio trozo de nuez: plana abajo, con surcos
        z = max(z, -0.0005)
        a = math.atan2(y, x)
        f = 1.0 + 0.10 * math.sin(7 * a) * math.cos(9 * x / NU[0]) + 0.06 * math.sin(13 * y / NU[1])
        return x * f, y * f, (z + 0.0005) * (0.85 + 0.25 * math.sin(5 * a) ** 2)
    nu = elipsoide("nuez", NU, (x0, y0, 0.0), M["nuez"], rugosa, u=40, w=24)
    n = c.unir([nu], "calorimetro_lata_nuez")
    c.parte(n, "calorimetro_lata_nuez", 0.0006, piv=(x0, y0, 0))


def hacer_pantalla():
    r1 = PA_D / 2
    r0 = r1 - PA_G
    zs = [0.0, 0.055, PA_H]
    pa = celdas("pantalla", zs, None, None,
                lambda i, z, lado: ((r0 if lado == 0 else r1) * math.cos(angulo(i)), (r0 if lado == 0 else r1) * math.sin(angulo(i)), z),
                lambda i, j: j == 0 and frente(i, 30), M["carton"])
    p = c.unir([pa], "calorimetro_lata_pantalla")
    c.parte(p, "calorimetro_lata_pantalla", 0.0010, piv=(0, 0, 0))


hacer_lata()
hacer_portamuestras()
hacer_nuez()
hacer_pantalla()
P = c.PARTES
c.choques(permitidos=[("calorimetro_lata_corcho", "calorimetro_lata_aguja"), ("calorimetro_lata_aguja", "calorimetro_lata_cacahuate")])
raiz, heroe, cuenta = c.armar("calorimetro_lata")
mesa = c.mesa()

# pose de revisión: montaje con 100 mL de agua en la lata
z_100 = v.altura_de(INT_AGUA, 100)
nivel = v.molde_interior("nivel_100", INT_AGUA, M["agua"], z_hasta=z_100)
nivel.location.z = Z_LATA
P["calorimetro_lata_liquido"].hide_render = True
vista = [o for n, o in P.items() if n != "calorimetro_lata_liquido"]
c.render(vista, os.path.join(CAPTURAS, "frente.jpg"), 900, (0.0, -1.0, 0.10))
c.render(vista, os.path.join(CAPTURAS, "isometrico.jpg"), 1100, c.revision.DIR_TALLER)
c.render(vista, os.path.join(CAPTURAS, "isometrico-400.jpg"), 400, c.revision.DIR_TALLER)
c.render([P["calorimetro_lata_lata"]], os.path.join(CAPTURAS, "tapa-y-lengueta.jpg"), 900, (0.25, -0.6, 1.0))
c.revision.render_silueta(vista, [mesa, nivel, P["calorimetro_lata_liquido"]], os.path.join(CAPTURAS, "silueta-400.png"), 400)
# sin pantalla: se ve el cacahuate en la aguja, a 3 cm del fondo de la lata
P["calorimetro_lata_pantalla"].hide_render = True
c.render([P["calorimetro_lata_corcho"], P["calorimetro_lata_aguja"], P["calorimetro_lata_cacahuate"], P["calorimetro_lata_lata"]],
         os.path.join(CAPTURAS, "sin-pantalla.jpg"), 1000, (0.3, -1.0, 0.35))
c.render([P["calorimetro_lata_corcho"], P["calorimetro_lata_aguja"], P["calorimetro_lata_cacahuate"]], os.path.join(CAPTURAS, "cerca-portamuestras.jpg"), 900,
         (0.4, -1.0, 0.5))
P["calorimetro_lata_pantalla"].hide_render = False
# portada: las piezas en la mesa (la lata parada a la izquierda, la pantalla atrás a la derecha)
nivel.hide_render = True
P["calorimetro_lata_lata"].location = (-0.075, 0.035, 0.0)
P["calorimetro_lata_pantalla"].location = (0.070, 0.080, 0.0)
bpy.context.view_layer.update()
c.portada(vista, [mesa], os.path.join(CARPETA, "portada.webp"), alto=1000)
c.render(vista, os.path.join(CAPTURAS, "piezas-en-la-mesa.jpg"), 1100, c.revision.DIR_TALLER)
P["calorimetro_lata_lata"].location = (0, 0, Z_LATA)
P["calorimetro_lata_pantalla"].location = (0, 0, 0)
bpy.context.view_layer.update()

c.informe(cuenta, heroe)
print("NIVELES", json.dumps(v.tabla_niveles(INT_AGUA, [0, 25, 50, 75, 100, 150, 200, 250, 300, 350])))
print("CAPACIDAD_AL_BORDE_ML", round(v.volumen_hasta(INT_AGUA, INT_AGUA[-1][1]) * 1e6, 1))
vol_ca = 4 / 3 * math.pi * CA[0] * CA[1] * CA[2] * 1e6
print("DATO", json.dumps({"z_lata": round(Z_LATA, 4), "z_tapa_lata": round(Z_LATA + Z_TAPA, 4), "z_borde_lata": round(Z_LATA + H_LATA, 4),
                          "z_piso_agua": round(Z_LATA + NIVEL_PISO, 4), "z_cacahuate": round(Z_CA, 4), "z_punta_aguja": round(Z_AG1, 4),
                          "cacahuate_cm3": round(vol_ca, 2), "boca_centro_xy": [0.0, round(-0.017, 3)]}))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "calorimetro-lata-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "calorimetro-lata.glb"))
