"""Espectroscopio escolar de mano: tubo de cartón con una rendija de 0.2 mm en un extremo y una rejilla de difracción
de 600 líneas/mm (dato del Eisco PH0595) en el extremo del ojo. Con sus fuentes de luz para comparar, cada una en su
base (foco de filamento, lámpara ahorradora y foco LED), y una hoja blanca de pie para mirar la luz del día
reflejada (nunca el Sol). NPR del taller. Datos en ../datos.json. Sin marca.

Mundo: Z arriba, usuario en −Y, mesa en z = 0. El espectroscopio va acostado al frente, con su eje en X: la rendija
en +X y la rejilla (el ojo) en −X. Las lámparas, en fila al fondo; la hoja, a la derecha.
Partes `espectroscopio_*`. El espectro que se ve por el ocular lo dibuja la página en 2D (no hay pieza).

    bash ../../balanza/fuentes/exportar.sh espectroscopio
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

formas, npr = c.formas, c.npr
CARPETA = os.path.dirname(AQUI)
CAPTURAS = os.path.join(CARPETA, "capturas")
D = {k: (x["valor"] if isinstance(x, dict) else x) for k, x in json.load(open(os.path.join(CARPETA, "datos.json"), encoding="utf-8"))["modelo_3d"].items()}
c.iniciar()
M = c.M


def luz(nombre, hx, alfa=0.9, fuerza=1.3):
    """Luz: emisión plana translúcida (tipo «luz», igual que en el prisma); hoy npr.js la pinta opaca."""
    m, nt = npr._nuevo(nombre)
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (*npr.lin(hx), 1)
    em.inputs["Strength"].default_value = fuerza
    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
    mz = nt.nodes.new("ShaderNodeMixShader")
    mz.inputs[0].default_value = alfa
    nt.links.new(tr.outputs[0], mz.inputs[1])
    nt.links.new(em.outputs[0], mz.inputs[2])
    nt.links.new(mz.outputs[0], next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL").inputs["Surface"])
    for attr, val in (("surface_render_method", "DITHERED"), ("blend_method", "HASHED")):
        try:
            setattr(m, attr, val)
        except Exception:
            pass
    m["hex"] = hx
    return c._extras(m, "luz", hx)


M["carton"] = c.toon("carton_kraft", "C89F6A", papel=1.0, giro_sombra=0.03, sat_sombra=1.0, sombra=0.74)
M["vidrio"] = c.vidrio("vidrio_claro", "D6EAF7", alfa=0.24)
M["rejilla"] = c.vidrio("rejilla_pelicula", "CFD8EE", alfa=0.55)
M["rejilla"]["cv_tipo"] = "rejilla"
M["blanco"] = c.toon("plastico_blanco", "F3F1EA", papel=0.2, giro_sombra=0.04, sat_sombra=1.0, sombra=0.80)
M["gris"] = c.toon("plastico_gris", "D4D6DA", papel=0.2, giro_sombra=0.04, sat_sombra=1.0, sombra=0.78)
M["tubos"] = c.toon("ahorradora_tubos", "FBFAF2", papel=0.0, giro_sombra=0.03, sat_sombra=1.0, sombra=0.86)
M["difusor"] = c.toon("led_difusor", "FDFCF6", papel=0.0, giro_sombra=0.03, sat_sombra=1.0, sombra=0.88)
M["filamento"] = luz("foco_filamento", "FFB54A", 0.98, fuerza=1.5)
M["hoja"] = c.toon("hoja_blanca", "FBFAF4", tipo="pantalla", papel=0.5, giro_sombra=0.03, sat_sombra=1.0, sombra=0.84)
TORNASOL = [c.plano("tornasol_" + n, hx) for n, hx in (("violeta", "C9B5F5"), ("azul", "A9CBFA"), ("verde", "B4EBC0"), ("amarillo", "F6EFA6"), ("rosa", "F7BFC4"))]

# ---------------------------------------------------------------- medidas
LT, RT, PARED = D["tubo_largo_m"], D["tubo_diametro_m"] / 2, D["tubo_pared_m"]
ZT = RT + 0.0022                                       # eje del tubo acostado: descansa en la mesa sobre sus dos tapas
CENTRO = Vector((0.0, -0.105, ZT))
EJE = c.hacia((1, 0, 0), CENTRO - Vector((LT / 2, 0, 0)))    # Z local = eje del tubo: 0 = extremo del ojo, LT = rendija
RC_I, RC_O = RT + 0.0004, RT + 0.0020                  # tapas: entran por fuera del tubo
R_VENT = D["rejilla_ventana_diametro_m"] / 2
REND, REND_DIB, REND_ALTO = D["rendija_ancho_m"], D["rendija_ancho_dibujado_m"], D["rendija_alto_m"]


def lazo(nombre, perfil, lados, mat, marco=None):
    return c.torneado(nombre, perfil + [perfil[0]], lados, mat, abajo=False, arriba=False, marco=marco)


def hacer_espectroscopio():
    tubo = lazo("tubo", [(RT - PARED, 0.0), (RT, 0.0), (RT, LT), (RT - PARED, LT)], 40, M["carton"], EJE)
    tubo = c.unir([tubo], "espectroscopio_tubo")
    c.parte(tubo, "espectroscopio_tubo", 0.0010, piv=CENTRO)

    # tapa de la rendija (extremo +X): vaso de cartulina negra y dos hojas de metal casi juntas
    z0, z1 = LT - 0.016, LT + 0.0004
    vaso = c.torneado("tapa", [(0.0, z1), (RC_I, z1), (RC_I, z0), (RC_O, z0), (RC_O, z1 + 0.0014), (RC_O - 0.0006, z1 + 0.002), (0.0, z1 + 0.002)], 40, M["negro"],
                      abajo=False, arriba=False, marco=EJE)
    piezas = [vaso]
    xh = z1 + 0.002                                     # cara de afuera de la tapa (z local)
    hojas = []
    for s in (-1, 1):                                   # s = −1: hoja fija (va con la tapa); s = +1: navaja corrediza (nodo aparte)
        h = c.caja("hoja_metal", (0.0100, REND_ALTO + 0.004, 0.0006), (s * (REND_DIB / 2 + 0.0050), 0, xh + 0.0002 + 0.0003), M["cromo"], bisel=0.15, seg=2)
        h.matrix_world = EJE @ Matrix.Rotation(math.radians(90), 4, "Z") @ Matrix.Translation(h.location)
        hojas.append(h)
    piezas.append(hojas[0])
    # la rendija: línea oscura entre las dos hojas (dibujada de 0.6 mm; el dato es 0.2 mm)
    q = [((-REND_DIB / 2, -REND_ALTO / 2, xh + 0.00012), (REND_DIB / 2, -REND_ALTO / 2, xh + 0.00012), (REND_DIB / 2, REND_ALTO / 2, xh + 0.00012),
          (-REND_DIB / 2, REND_ALTO / 2, xh + 0.00012))]
    ren = c.cuadros("rendija", q, M["grabado_negro"])
    ren.matrix_world = EJE @ Matrix.Rotation(math.radians(90), 4, "Z")
    piezas.append(ren)
    tapa = c.unir(piezas, "espectroscopio_tapa_rendija")
    c.parte(tapa, "espectroscopio_tapa_rendija", 0.0007, piv=CENTRO + Vector((LT / 2 + 0.0004, 0, 0)))
    c.colgar_de(tapa, tubo)
    nav = c.unir([hojas[1]], "espectroscopio_navaja")
    c.parte(nav, "espectroscopio_navaja", 0.0004, piv=CENTRO + Vector((LT / 2 + 0.0026, REND_DIB / 2, 0)))
    c.colgar_de(nav, tapa)

    # rejilla (extremo −X, el del ojo): aro coral con ventana y la película tornasol
    z0, z1 = 0.014, -0.0004
    aro = lazo("aro", [(R_VENT, z1 - 0.0022), (RC_O - 0.0006, z1 - 0.0022), (RC_O, z1 - 0.0016), (RC_O, z0), (RC_I, z0), (RC_I, z1), (R_VENT, z1)], 40, M["coral"], EJE)
    zp = z1 - 0.0011
    pel = c.torneado("pelicula", [(0.0, zp), (R_VENT, zp)], 32, M["rejilla"], abajo=False, arriba=False, marco=EJE)
    franjas = []
    for k, m in enumerate(TORNASOL):                    # brillo tornasol: franjas pastel inclinadas sobre la película
        s = (k - 2) * 0.0036
        medio = math.sqrt(max(R_VENT ** 2 - (abs(s) + 0.0009) ** 2, 0)) * 0.94
        f = c.cuadros("franja", [((s - 0.0008, -medio, zp - 0.0002), (s + 0.0008, -medio, zp - 0.0002), (s + 0.0008, medio, zp - 0.0002), (s - 0.0008, medio, zp - 0.0002))], m)
        f.matrix_world = EJE @ Matrix.Rotation(math.radians(25), 4, "Z")
        franjas.append(f)
    rej = c.unir([aro, pel] + franjas, "espectroscopio_rejilla")
    c.parte(rej, "espectroscopio_rejilla", 0.0007, piv=CENTRO - Vector((LT / 2 + 0.0004, 0, 0)))
    c.colgar_de(rej, tubo)


# ---------------------------------------------------------------- lámparas en su base
DL, HL = D["lampara_m"]
DB, HB = D["base_de_lampara_m"]
Z0 = HB + 0.006                                        # arranque del bulbo (arriba del casquillo)


def base(x, y):
    rb = DB / 2
    pie = c.torneado("pie", [(0.0, 0.0), (rb - 0.002, 0.0), (rb, 0.002), (rb, 0.012), (rb - 0.006, 0.017), (0.0185, 0.020), (0.0180, HB - 0.002), (0.0165, HB), (0.0, HB)], 40,
                     M["negro"], abajo=False, arriba=False, marco=Matrix.Translation((x, y, 0)))
    casq = c.torneado("casquillo", [(0.0, HB + 0.0002), (0.0132, HB + 0.0002), (0.0132, Z0), (0.0, Z0)], 24, M["cromo"], abajo=False, arriba=False,
                      marco=Matrix.Translation((x, y, 0)))
    return [pie, casq]


def bulbo(nombre, perfil, mat, x, y, lados=36):
    pts = v.suavizar([(r, Z0 + h) for r, h in perfil], 4)
    return c.torneado(nombre, pts, lados, mat, abajo=False, arriba=False, marco=Matrix.Translation((x, y, 0)))


def hacer_foco(x, y):
    r = DL / 2
    vid = bulbo("vidrio", [(0.0, 0.0002), (0.0128, 0.0002), (0.0134, 0.012), (0.0165, 0.028), (r * 0.78, 0.045), (r * 0.96, 0.060), (r, 0.070), (r * 0.95, 0.082), (r * 0.75, 0.093),
                           (r * 0.40, 0.099), (0.0, HL)], M["vidrio"], x, y)
    vid.visible_shadow = False
    o = Vector((x, y, Z0))
    pie = c.torneado("pie_vidrio", [(0.0, 0.0010), (0.0050, 0.0010), (0.0034, 0.020), (0.0022, 0.036), (0.0, 0.037)], 12, M["blanco"], abajo=False, arriba=False,
                     marco=Matrix.Translation(o))
    alambres = [c.tubo("soporte", [o + Vector((s * 0.0018, 0, 0.034)), o + Vector((s * 0.0070, 0, 0.048)), o + Vector((s * 0.0105, 0, 0.062))], 0.0005, M["acero"], lados=6)
                for s in (-1, 1)]
    zig = [o + Vector((-0.0105 + 0.021 * k / 14, 0.0012 * (-1) ** k, 0.0622)) for k in range(15)]
    fil = c.tubo("filamento", zig, 0.00055, M["filamento"], lados=6)
    f = c.unir(base(x, y) + [vid, pie, fil] + alambres, "espectroscopio_foco")
    c.parte(f, "espectroscopio_foco", None, piv=(x, y, 0))


def hacer_ahorradora(x, y):
    o = Vector((x, y, Z0))
    cuerpo = bulbo("balastro", [(0.0, 0.0002), (0.0130, 0.0002), (0.0190, 0.006), (0.0225, 0.015), (0.0225, 0.034), (0.0200, 0.039), (0.0, 0.040)], M["blanco"], x, y)
    us = []
    rr, rt, h0, h1 = 0.0125, 0.0046, 0.0385, 0.092
    for k in range(3):
        a0, a1 = math.radians(120 * k + 30), math.radians(120 * k + 90)
        p0, p1 = Vector((rr * math.cos(a0), rr * math.sin(a0), 0)), Vector((rr * math.cos(a1), rr * math.sin(a1), 0))
        mid, medio = (p0 + p1) / 2, (p1 - p0) / 2
        ruta = [o + p0 + Vector((0, 0, h0)), o + p0 + Vector((0, 0, h1))]
        ruta += [o + mid - medio * math.cos(t) + Vector((0, 0, h1 + medio.length * math.sin(t))) for t in [math.pi * j / 8 for j in range(1, 8)]]
        ruta += [o + p1 + Vector((0, 0, h1)), o + p1 + Vector((0, 0, h0))]
        us.append(c.tubo("tubo_u", ruta, rt, M["tubos"], lados=10))
    f = c.unir(base(x, y) + [cuerpo] + us, "espectroscopio_ahorradora")
    c.parte(f, "espectroscopio_ahorradora", 0.0010, piv=(x, y, 0))


def hacer_led(x, y):
    r = DL / 2
    cuerpo = c.torneado("disipador", [(0.0, Z0 + 0.0002), (0.0130, Z0 + 0.0002), (0.0160, Z0 + 0.005), (0.0235, Z0 + 0.030), (r * 0.94, Z0 + 0.046), (r * 0.97, Z0 + 0.050),
                                      (0.0, Z0 + 0.050)], 36, M["gris"], abajo=False, arriba=False, marco=Matrix.Translation((x, y, 0)))
    domo = c.torneado("domo", [(0.0, Z0 + 0.0503), (r * 0.96, Z0 + 0.0503)] + [(r * math.cos(t), Z0 + 0.056 + (HL - 0.056) * math.sin(t)) for t in [math.pi / 2 * j / 8 for j in range(9)]],
                      36, M["difusor"], abajo=False, arriba=False, marco=Matrix.Translation((x, y, 0)))
    f = c.unir(base(x, y) + [cuerpo, domo], "espectroscopio_led")
    c.parte(f, "espectroscopio_led", 0.0010, piv=(x, y, 0))


# ---------------------------------------------------------------- hoja blanca de pie
HW, HH, HT = D["hoja_m"]


def hacer_hoja(x, y, giro):
    marco = Matrix.Translation((x, y, 0)) @ Matrix.Rotation(math.radians(giro), 4, "Z")
    carton = c.caja("hoja", (HW, HT, HH), (0, HT / 2, 0.006 + HH / 2), M["hoja"], bisel=0.12, seg=2)
    pie = c.caja("pie", (0.090, 0.044, 0.012), (0, HT / 2, 0.006), M["negro"], bisel=0.22)
    for o in (carton, pie):
        o.matrix_world = marco @ Matrix.Translation(o.location)
    h = c.unir([carton, pie], "espectroscopio_hoja")
    c.parte(h, "espectroscopio_hoja", 0.0010, piv=(x, y, 0))


SEP = D["separacion_entre_lamparas_m"]
X_FOCO, X_AHO, X_LED, Y_LAMP = -0.5 * SEP - 0.09, 0.5 * SEP - 0.09, 1.5 * SEP - 0.09, 0.12
hacer_espectroscopio()
hacer_foco(X_FOCO, Y_LAMP)
hacer_ahorradora(X_AHO, Y_LAMP)
hacer_led(X_LED, Y_LAMP)
hacer_hoja(X_LED + 0.165, Y_LAMP + 0.02, -18)

P = c.PARTES
c.choques()
raiz, heroe, cuenta = c.armar("espectroscopio")
mesa = c.mesa()
TUBO = P["espectroscopio_tubo"]
mano = [TUBO, P["espectroscopio_tapa_rendija"], P["espectroscopio_navaja"], P["espectroscopio_rejilla"]]

c.render(heroe, os.path.join(CAPTURAS, "frente.jpg"), 1500, (0.0, -1.0, 0.18))
c.render(heroe, os.path.join(CAPTURAS, "isometrico.jpg"), 1500, c.revision.DIR_TALLER)
c.render(heroe, os.path.join(CAPTURAS, "isometrico-400.jpg"), 400, c.revision.DIR_TALLER)
c.render([P["espectroscopio_tapa_rendija"], P["espectroscopio_navaja"]], os.path.join(CAPTURAS, "cerca-rendija.jpg"), 900, (1.0, -0.45, 0.35))
c.render([P["espectroscopio_rejilla"]], os.path.join(CAPTURAS, "cerca-rejilla.jpg"), 900, (-1.0, -0.45, 0.35))
c.revision.render_silueta(heroe, [mesa], os.path.join(CAPTURAS, "silueta-400.png"), 400)
c.portada(heroe, [mesa], os.path.join(CARPETA, "portada.webp"), alto=900)
# pose de uso: el espectroscopio a la altura de la ahorradora, con la rendija hacia ella (eje en Y)
Z_USO = Z0 + 0.065
pose = (Vector((X_AHO, Y_LAMP - 0.045 - 0.06 - LT / 2, Z_USO)), math.radians(90))
loc0, rot0 = TUBO.location.copy(), TUBO.rotation_euler.z
TUBO.location, TUBO.rotation_euler.z = pose
bpy.context.view_layer.update()
otras = [P[n] for n in ("espectroscopio_foco", "espectroscopio_led", "espectroscopio_hoja")]      # solo en esta captura: que no estorben
for o in otras:
    o.hide_render = True
c.render(mano + [P["espectroscopio_ahorradora"]], os.path.join(CAPTURAS, "apuntando-ahorradora.jpg"), 1300, (1.0, -0.35, 0.40))
for o in otras:
    o.hide_render = False
TUBO.location, TUBO.rotation_euler.z = loc0, rot0
bpy.context.view_layer.update()

c.informe(cuenta, heroe)
print("DATO", json.dumps({
    "eje_del_tubo_z": round(ZT, 4), "centro_del_tubo": [round(x, 4) for x in CENTRO], "largo_con_tapas": round(LT + 2 * 0.0026, 4), "diametro_de_las_tapas": round(2 * RC_O, 4),
    "lamparas_xy": {"foco": [round(X_FOCO, 4), Y_LAMP], "ahorradora": [round(X_AHO, 4), Y_LAMP], "led": [round(X_LED, 4), Y_LAMP]},
    "alto_de_lampara_con_base": round(Z0 + HL, 4), "centro_luminoso_z": round(Z_USO, 4),
    "pose_de_uso": {"posicion": [round(x, 4) for x in pose[0]], "giro_z_grados": 90}}))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "espectroscopio-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "espectroscopio.glb"))
