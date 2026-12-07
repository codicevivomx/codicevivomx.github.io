"""Multímetro digital escolar de perilla (disposición del Steren MUL-005: 20 posiciones, bornes 10A / VΩmA / COM;
tamaño de la familia DT830, de otro fabricante: 139 × 78 × 40 mm). NPR del taller. Datos en ../datos.json. Sin marca.

Mundo: Z arriba, usuario en −Y. El multímetro va ACOSTADO sobre la mesa, con la carátula hacia arriba y la pantalla
del lado +Y; centro del cuerpo en x = y = 0, base en z = 0. Partes `multimetro_*`.
Estado del .glb: perilla en OFF (flecha hacia +Y), clavija negra en COM y roja en VΩmA, puntas acostadas a la derecha.
Los cables (clavija → punta) y los dígitos de la pantalla los dibuja la página: aquí solo salen en las capturas
(objetos de pose, sin padre: no se exportan).

    bash ../../balanza/fuentes/exportar.sh multimetro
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

CARPETA = os.path.dirname(AQUI)
CAPTURAS = os.path.join(CARPETA, "capturas")
D = json.load(open(os.path.join(CARPETA, "datos.json"), encoding="utf-8"))["modelo_3d"]
c.iniciar()
M = c.M
M["rojo"] = c.toon("rojo_punta", "B3261E", papel=0.0, giro_sombra=0.0, sat_sombra=1.0, sombra=0.72)
M["lcd"] = c.plano("lcd", "B9C4A9")
M["lcd"]["cv_tipo"] = "pantalla"                      # tipo nuevo para el kit: la página dibuja ahí los dígitos

W, L, ALTO = D["cuerpo_m"]["valor"]
ZT = D["alto_de_la_caja_m"]["valor"]                  # cara de arriba de la caja
XK, YK = D["perilla_centro_m"]["valor"]
RK = D["perilla_radio_m"]["valor"]
PASO = math.radians(D["paso_grados"]["valor"])
POS = D["posiciones"]["valor"]
BORNES = D["bornes_m"]["valor"]
RB = D["borne_radio_m"]["valor"]
PW, PH = D["pantalla_m"]["valor"]
PY = D["pantalla_centro_y_m"]["valor"]
ZG = ZT + 0.00015                                     # altura de lo impreso sobre la carátula
Z_B0, Z_B1 = ZT + 0.0002, ZT + 0.0062                 # collar de los bornes
Z_K0 = ZT + 0.0004                                    # asiento de la perilla
SUELTOS = []                                          # objetos de pose (no se exportan)


# ---------------------------------------------------------------- impresos
def rotulo(txt, alto, x, y, z=ZG, mat=None, ancla="C", respaldo=None):
    """Texto plano sobre la carátula, centrado (o anclado por su orilla) en (x, y). Devuelve (objeto, ancho, alto)."""
    mat = mat or M["grabado_blanco"]
    me = c.texto_malla(txt, alto, mat)
    if len(me.vertices) == 0 and respaldo:            # la fuente no trae ese signo
        bpy.data.meshes.remove(me)
        me = c.texto_malla(respaldo, alto, mat)
    xs, ys = [p.co.x for p in me.vertices], [p.co.y for p in me.vertices]
    w, h = max(xs) - min(xs), max(ys) - min(ys)
    cx, cy = (max(xs) + min(xs)) / 2, (max(ys) + min(ys)) / 2
    dx = {"C": 0.0, "D": -w / 2, "I": w / 2}[ancla]
    me.transform(Matrix.Translation((x - cx + dx, y - cy, z)))
    ob = bpy.data.objects.new("rotulo", me)
    c.sc.collection.objects.link(ob)
    return ob, w, h


def linea(p0, p1, ancho, z=ZG):
    p0, p1 = Vector(p0), Vector(p1)
    d = (p1 - p0).normalized()
    n = Vector((-d.y, d.x)) * ancho / 2
    return tuple((q.x, q.y, z) for q in (p0 - n, p1 - n, p1 + n, p0 + n))


def polilinea(pts, ancho, z=ZG):
    return [linea(a, b, ancho, z) for a, b in zip(pts, pts[1:])]


def signo_cd(x, y, w, z=ZG):
    """Símbolo de corriente directa: raya continua y, debajo, tres rayitas."""
    q = [linea((x - w / 2, y + 0.0006), (x + w / 2, y + 0.0006), 0.00038, z)]
    for k in range(3):
        a = x - w / 2 + k * w * 0.38
        q.append(linea((a, y - 0.0004), (a + w * 0.24, y - 0.0004), 0.00038, z))
    return q


def direccion(k):
    a = math.radians(90) - PASO * k
    return Vector((math.cos(a), math.sin(a)))


def leyendas():
    """Todo lo impreso en la carátula (blanco sobre negro), como una sola lista de objetos."""
    obs, quads = [], []
    C = Vector((XK, YK))
    r_punto, r_txt = RK + 0.0022, RK + 0.0040
    for k, txt in enumerate(POS):
        d = direccion(k)
        p = C + d * r_punto
        t = Vector((-d.y, d.x))
        quads.append(tuple((q.x, q.y, ZG) for q in (p - d * 0.00055, p - t * 0.00055, p + d * 0.00055, p + t * 0.00055)))
        if txt == "#cuadrada":
            o = C + d * (r_txt + 0.0020)
            quads += polilinea([o + Vector(q) * 0.001 for q in ((-2.2, -1.0), (-1.1, -1.0), (-1.1, 1.0), (0.2, 1.0), (0.2, -1.0), (1.5, -1.0), (1.5, 1.0), (2.2, 1.0))], 0.00038)
            continue
        if txt == "#diodo":
            o = C + d * (r_txt + 0.0026)
            quads += polilinea([o + Vector(q) * 0.001 for q in ((-2.4, -0.6), (-0.9, -0.6))], 0.00038)
            quads += polilinea([o + Vector(q) * 0.001 for q in ((0.9, -0.6), (2.4, -0.6))], 0.00038)
            quads.append(tuple(((o.x + a * 0.001), (o.y + b * 0.001), ZG) for a, b in ((-0.9, -1.6), (0.75, -0.7), (0.75, -0.5), (-0.9, 0.4))))
            quads.append(linea(o + Vector((0.0009, -0.0016)), o + Vector((0.0009, 0.0004)), 0.00038))
            ob, _, _ = rotulo(")))", 0.0019, o.x, o.y + 0.0017)
            obs.append(ob)
            continue
        alto = 0.0030 if txt in ("OFF", "10A") else 0.0027
        ob, w, h = rotulo(txt, alto, 0, 0, respaldo=txt.replace("µ", "u"))
        cen = C + d * (r_txt + abs(d.x) * w / 2 + abs(d.y) * h / 2)
        ob.data.transform(Matrix.Translation((cen.x, cen.y, 0)))
        obs.append(ob)
    # nombres de los grupos de escalas
    for txt, x, y, cd in (("V", 0.0300, 0.0290, False), ("V", -0.0325, 0.0290, True), ("A", 0.0330, 0.0222, True)):
        ob, w, h = rotulo(txt, 0.0036, XK + x, YK + y)
        obs.append(ob)
        if cd:
            quads += signo_cd(XK + x + w / 2 + 0.0022, YK + y, 0.0030)
        else:
            ob2, _, _ = rotulo("~", 0.0040, XK + x + w / 2 + 0.0020, YK + y)
            obs.append(ob2)
    obs.append(rotulo("Ω", 0.0038, XK - 0.0170, YK - 0.0322, respaldo="ohm")[0])
    # bornes: nombre grande y aviso chico, a la izquierda de cada uno
    xr = BORNES["10a"][0] - RB - 0.0016
    for clave, grande, chico in (("10a", "10A", "sin fusible · 10 s máx"), ("vma", "VΩmA", "fusible 200 mA"), ("com", "COM", "común")):
        y = BORNES[clave][1]
        ob, w, h = rotulo(grande, 0.0032, xr, y + 0.0012, ancla="D", respaldo=grande.replace("Ω", "ohm"))
        obs.append(ob)
        obs.append(rotulo(chico, 0.0019, xr, y - 0.0028, ancla="D", respaldo=chico.replace("·", "-"))[0])
    obs.append(rotulo("MULTÍMETRO DIGITAL", 0.0023, -0.0370, -0.0605, ancla="I")[0])
    obs.append(rotulo("solo pilas: nunca el contacto", 0.0018, -0.0370, -0.0640, ancla="I")[0])
    obs.append(c.cuadros("signos", quads, M["grabado_blanco"]))
    return obs


# ---------------------------------------------------------------- cuerpo, pantalla y bornes
def hacer_cuerpo():
    caja = c.losa("caja", W, L, 0.008, [(0.0030, 0.0), (0.0008, 0.0022), (0.0, 0.0050), (0.0, ZT - 0.0030), (0.0006, ZT - 0.0008), (0.0020, ZT)], M["negro"], seg=5)
    marco = c.losa("marco_pantalla", 0.0700, 0.0300, 0.0040, [(0.0, ZT - 0.0006), (0.0, ZT + 0.0022), (0.0010, ZT + 0.0030)], M["crema"], c=(0.0, PY), seg=4)
    hfe = c.torneado("hfe", [(0.0, ZT - 0.0002), (0.0050, ZT - 0.0002), (0.0050, ZT + 0.0012), (0.0042, ZT + 0.0018), (0.0, ZT + 0.0018)], 24, M["metal"],
                     abajo=False, arriba=False, marco=Matrix.Translation((-0.0270, -0.0330, 0)))
    hoyos = []
    for k in range(8):
        a = math.radians(45 * k)
        p = Vector((-0.0270 + 0.0030 * math.cos(a), -0.0330 + 0.0030 * math.sin(a)))
        hoyos.append(tuple((p.x + dx, p.y + dy, ZT + 0.00192) for dx, dy in ((-0.0005, -0.0005), (0.0005, -0.0005), (0.0005, 0.0005), (-0.0005, 0.0005))))
    cuerpo = c.unir([caja, marco, hfe, c.cuadros("hfe_hoyos", hoyos, M["grabado_negro"])] + leyendas(), "multimetro_cuerpo")
    c.parte(cuerpo, "multimetro_cuerpo", 0.0011, piv=(0, 0, 0))

    lcd = c.caja("lcd", (PW, PH, 0.0010), (0.0, PY, ZT + 0.0037), M["lcd"], bisel=0.25)
    lcd = c.unir([lcd], "multimetro_pantalla")
    c.parte(lcd, "multimetro_pantalla", 0.0006, piv=(0.0, PY, ZT + 0.0042))
    c.colgar_de(lcd, cuerpo)

    for clave in ("10a", "vma", "com"):
        x, y = BORNES[clave]
        collar = c.torneado("collar", [(0.0026, Z_B0), (RB, Z_B0), (RB, Z_B1 - 0.0008), (RB - 0.0008, Z_B1), (0.0030, Z_B1), (0.0026, Z_B1 - 0.0005), (0.0026, Z_B0)], 28,
                            M["metal"], abajo=False, arriba=False, marco=Matrix.Translation((x, y, 0)))
        fondo = c.torneado("fondo", [(0.0, Z_B0 + 0.0001), (0.0025, Z_B0 + 0.0001)], 16, M["grabado_negro"], abajo=False, arriba=False, marco=Matrix.Translation((x, y, 0)))
        b = c.unir([collar, fondo], f"multimetro_borne_{clave}")
        c.parte(b, f"multimetro_borne_{clave}", 0.0006, piv=(x, y, Z_B1))
        c.colgar_de(b, cuerpo)


def hacer_perilla():
    z1 = Z_K0 + 0.0058
    disco = c.torneado("disco", [(0.0, Z_K0), (RK - 0.0012, Z_K0), (RK, Z_K0 + 0.0012), (RK, Z_K0 + 0.0040), (RK - 0.0018, z1), (0.0, z1)], 56, M["crema"],
                       abajo=False, arriba=False, marco=Matrix.Translation((XK, YK, 0)))
    z_top = ALTO - 0.0002
    barra = c.caja("barra", (0.0090, 2 * RK - 0.0030, z_top - z1 + 0.0006), (XK, YK, (z_top + z1 - 0.0006) / 2), M["coral"], bisel=0.3)
    y0 = YK + RK - 0.0085
    flecha = c.cuadros("flecha", [((XK - 0.0024, y0, z_top + 0.00012), (XK + 0.0024, y0, z_top + 0.00012), (XK + 0.0003, y0 + 0.0048, z_top + 0.00012),
                                   (XK - 0.0003, y0 + 0.0048, z_top + 0.00012))], M["grabado_blanco"])
    per = c.unir([disco, barra, flecha], "multimetro_perilla")
    c.parte(per, "multimetro_perilla", 0.0009, piv=(XK, YK, Z_K0))
    c.colgar_de(per, c.PARTES["multimetro_cuerpo"])


# ---------------------------------------------------------------- clavijas y puntas
Z_CLAV = Z_B1 + 0.0004                                # arranque de la funda de la clavija
LARGO_CLAV = 0.028


def hacer_clavija(color, clave):
    x, y = BORNES[clave]
    r = D["clavija_diametro_m"]["valor"] / 2 - 0.0001
    perno = c.torneado("perno", [(0.0, Z_B0 + 0.0008), (r - 0.0004, Z_B0 + 0.0008), (r, Z_B0 + 0.0014), (r, Z_CLAV + 0.001), (0.0, Z_CLAV + 0.001)], 14, M["cromo"],
                       abajo=False, arriba=False, marco=Matrix.Translation((x, y, 0)))
    funda = c.torneado("funda", [(0.0, Z_CLAV), (0.0042, Z_CLAV), (0.0047, Z_CLAV + 0.0012), (0.0045, Z_CLAV + 0.0170), (0.0030, Z_CLAV + 0.0210), (0.0024, Z_CLAV + LARGO_CLAV - 0.0006),
                                 (0.0018, Z_CLAV + LARGO_CLAV), (0.0, Z_CLAV + LARGO_CLAV)], 20, M[color], abajo=False, arriba=False, marco=Matrix.Translation((x, y, 0)))
    nombre = f"multimetro_clavija_{'roja' if color == 'rojo' else 'negra'}"
    ob = c.unir([perno, funda], nombre)
    c.parte(ob, nombre, 0.0007, piv=(x, y, Z_B1))
    return Vector((x, y, Z_CLAV + LARGO_CLAV))


LP = D["punta_largo_m"]["valor"]
LM, DM = D["punta_metal_m"]["valor"]
INCL = math.atan((0.0065 - 0.0044) / (0.100 - 0.029))
Z_PUNTA = 0.029 * math.sin(INCL) + 0.0065 * math.cos(INCL) + 0.0001
Y_PUNTA = 0.0550


def hacer_punta(color, x):
    eje = Vector((0.0, -math.cos(INCL), -math.sin(INCL)))          # de la punta metálica hacia el cable
    marco = c.hacia(eje, (x, Y_PUNTA, Z_PUNTA))
    rm = DM / 2
    metal = c.torneado("metal", [(0.0, 0.0), (0.0005, 0.0003), (rm, 0.0030), (rm, LM + 0.002), (0.0, LM + 0.002)], 12, M["cromo"], abajo=False, arriba=False, marco=marco)
    mango = c.torneado("mango", [(rm + 0.0002, LM), (0.0030, LM + 0.0012), (0.0036, 0.0270), (0.0065, 0.0280), (0.0065, 0.0298), (0.0042, 0.0312), (0.0046, 0.0600),
                                 (0.0044, 0.1000), (0.0030, 0.1040), (0.0024, LP - 0.0006), (0.0018, LP), (0.0, LP)], 20, M[color], abajo=False, arriba=False, marco=marco)
    nombre = f"multimetro_punta_{'roja' if color == 'rojo' else 'negra'}"
    ob = c.unir([metal, mango], nombre)
    c.parte(ob, nombre, 0.0007, piv=(x, Y_PUNTA, Z_PUNTA))
    return Vector((x, Y_PUNTA, Z_PUNTA)) + eje * LP


def cable_pose(nombre, ctrl, color):
    ob = c.tubo(nombre, c.catmull(ctrl, 8), 0.0017, M[color], lados=8)
    SUELTOS.append(ob)
    return ob


# ---------------------------------------------------------------- armar
hacer_cuerpo()
hacer_perilla()
TOPE_N = hacer_clavija("negro", "com")
TOPE_R = hacer_clavija("rojo", "vma")
COLA_R = hacer_punta("rojo", 0.0580)
COLA_N = hacer_punta("negro", 0.0760)

P = c.PARTES
c.choques()
raiz, heroe, cuenta = c.armar("multimetro")
mesa = c.mesa()

# pose de las capturas: perilla en 20 V⎓ (posición 17), lectura de ejemplo y cables
K_POSE = 17
P["multimetro_perilla"].rotation_euler.z = -PASO * K_POSE
up = Vector((0, 0, 1))
cable_pose("cable_rojo", [TOPE_R, TOPE_R + up * 0.010, (0.0420, -0.0560, 0.0690), (0.0540, -0.0760, 0.0450), (0.0640, -0.0930, 0.0150), (0.0600, -0.0800, 0.0048),
                          COLA_R + Vector((0, -0.006, 0)), COLA_R], "rojo")
cable_pose("cable_negro", [TOPE_N, TOPE_N + up * 0.010, (0.0340, -0.0800, 0.0700), (0.0560, -0.1100, 0.0400), (0.0780, -0.1150, 0.0120), (0.0780, -0.0850, 0.0048),
                           COLA_N + Vector((0, -0.006, 0)), COLA_N], "negro")
lectura, _, _ = rotulo("1.52", 0.0125, PW / 2 - 0.004, PY, z=ZT + 0.00435, mat=M["grabado_negro"], ancla="D")
SUELTOS.append(lectura)
bpy.context.view_layer.update()

ARRIBA = (0.0, -0.30, 1.0)
c.render(heroe, os.path.join(CAPTURAS, "frente.jpg"), 1100, ARRIBA)
c.render(heroe, os.path.join(CAPTURAS, "isometrico.jpg"), 1300, c.revision.DIR_TALLER)
c.render(heroe, os.path.join(CAPTURAS, "isometrico-400.jpg"), 400, c.revision.DIR_TALLER)
zona = [v.marca((XK - 0.040, YK - 0.036, ZT)), v.marca((XK + 0.040, YK + 0.036, ZT))]
c.render(zona, os.path.join(CAPTURAS, "cerca-perilla.jpg"), 1600, (0.0, -0.12, 1.0))
zona = [v.marca((-0.004, -0.072, ZT)), v.marca((0.046, -0.022, ZT + 0.036))]
c.render(zona, os.path.join(CAPTURAS, "cerca-bornes.jpg"), 1400, (-0.25, -0.75, 1.0))
c.revision.render_silueta(heroe, [mesa] + SUELTOS, os.path.join(CAPTURAS, "silueta-400.png"), 400)
c.portada(heroe, [mesa], os.path.join(CARPETA, "portada.webp"), alto=1100)
P["multimetro_perilla"].rotation_euler.z = 0.0
bpy.context.view_layer.update()

c.informe(cuenta, heroe)
print("DATO", json.dumps({"z_caratula": ZT, "perilla_pivote": [XK, YK, round(Z_K0, 4)], "boca_de_los_bornes_z": round(Z_B1, 4),
                          "cola_clavija_roja": [round(q, 4) for q in TOPE_R], "cola_clavija_negra": [round(q, 4) for q in TOPE_N],
                          "cola_punta_roja": [round(q, 4) for q in COLA_R], "cola_punta_negra": [round(q, 4) for q in COLA_N],
                          "punta_inclinacion_grados": round(math.degrees(INCL), 2), "pantalla_z": round(ZT + 0.0042, 4)}))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "multimetro-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "multimetro.glb"))
