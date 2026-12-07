"""Prisma equilátero de vidrio (referencia: Eisco PH0556B, 38 × 38 mm, 60°) con su montaje de mesa para descomponer
la luz: caja de luz con rendija corrediza, pantalla blanca, haz y abanico de colores. NPR del taller. Sin marca.

El abanico NO se dibuja a ojo: se calcula con la ley de Snell en las dos caras con los índices del vidrio crown de
OpenStax (../datos.json → modelo_3d.indices), con el prisma en desviación mínima para el amarillo. Los ángulos salen
en la línea DATO y se copian a los JSON. Sin exagerar: la separación rojo–violeta es de ≈ 1.4°.

Mundo: Z arriba, usuario en −Y, mesa en z = 0. El haz viaja hacia +X; el centro del prisma es el origen; el vértice
del prisma apunta al usuario y la luz se desvía hacia el fondo (+Y), donde está la pantalla, de cara al usuario.
Partes `prisma_*`. Estado del .glb: rendija de 1 mm, prisma en desviación mínima, pantalla a 0.40 m.

    bash ../../balanza/fuentes/exportar.sh prisma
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


def luz(nombre, hx, alfa=0.62, fuerza=1.25):
    """Luz: emisión plana translúcida. Tipo nuevo para el kit («luz»: aditiva); hoy npr.js la pinta opaca."""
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


COLORES = ["rojo", "naranja", "amarillo", "verde", "azul", "violeta"]
HEX = D["colores_hex"]
M["vidrio"] = c.vidrio("vidrio_claro", "D6EAF7", alfa=0.30)
M["esmerilado"] = c.toon("vidrio_esmerilado", "DCE7EC", papel=0.6, giro_sombra=0.03, sat_sombra=1.0, sombra=0.86)
M["cartulina"] = c.toon("cartulina_blanca", "FBFAF4", tipo="pantalla", papel=0.5, giro_sombra=0.03, sat_sombra=1.0, sombra=0.84)
M["luz_blanca"] = luz("luz_blanca", HEX["blanco"], 0.70)
M["luz_foco"] = luz("luz_foco", "FFE9A8", 0.95, fuerza=1.6)
for _k in COLORES:
    M["luz_" + _k] = luz("luz_" + _k, HEX[_k], 0.72)
    M["mancha_" + _k] = luz("mancha_" + _k, HEX[_k], 0.97, fuerza=1.35)

# ---------------------------------------------------------------- óptica (2D, vista desde arriba: x, y)
LADO, ALTO = D["prisma_lado_m"], D["prisma_largo_m"]
A = math.radians(D["prisma_angulo_grados"])
N = {k: D["indices"][k][1] for k in COLORES}
N_POSE = N[D["color_de_pose"]]
I_MIN = math.asin(N_POSE * math.sin(A / 2))               # incidencia de desviación mínima para el color de pose
D_POSE = 2 * I_MIN - A
R_CIRC = LADO / math.sqrt(3)
PHI_VERT = D_POSE / 2 - math.pi / 2                         # dirección del vértice de refracción (apunta al usuario)
VERT = [Vector((R_CIRC * math.cos(PHI_VERT + k * 2 * math.pi / 3), R_CIRC * math.sin(PHI_VERT + k * 2 * math.pi / 3))) for k in range(3)]
CARAS = [(VERT[k], VERT[(k + 1) % 3]) for k in range(3)]   # antihorario: la normal exterior es (dy, −dx)
Y_HAZ = ((VERT[2] + VERT[0]) / 2).y                         # el haz entra por el centro de la cara de entrada


def desviacion(i, n):
    """Desviación total (rad) por Snell en las dos caras; None si hay reflexión total en la segunda."""
    r1 = math.asin(math.sin(i) / n)
    s = n * math.sin(A - r1)
    return None if s >= 1 else i + math.asin(s) - A


def refractar(d, normal, n1, n2):
    nn = normal if d.dot(normal) < 0 else -normal
    eta, ci = n1 / n2, -d.dot(nn)
    k = 1 - eta * eta * (1 - ci * ci)
    return None if k < 0 else (eta * d + (eta * ci - math.sqrt(k)) * nn).normalized()


def cruce(o, d, a, b):
    e = b - a
    den = d.x * e.y - d.y * e.x
    if abs(den) < 1e-12:
        return None
    t = ((a.x - o.x) * e.y - (a.y - o.y) * e.x) / den
    s = ((a.x - o.x) * d.y - (a.y - o.y) * d.x) / den
    return t if t > 1e-7 and 0 <= s <= 1 else None


def trazar(n, o=None, d=Vector((1.0, 0.0))):
    """Rayo por el prisma: (punto de entrada, punto de salida, dirección de salida)."""
    o = o or Vector((-0.2, Y_HAZ))
    t, cara = min((cruce(o, d, a, b), k) for k, (a, b) in enumerate(CARAS) if cruce(o, d, a, b))
    p1 = o + d * t
    a, b = CARAS[cara]
    d1 = refractar(d, Vector(((b - a).y, -(b - a).x)).normalized(), 1.0, n)
    t2, cara2 = min((cruce(p1, d1, a, b), k) for k, (a, b) in enumerate(CARAS) if k != cara and cruce(p1, d1, a, b))
    p2 = p1 + d1 * t2
    a, b = CARAS[cara2]
    d2 = refractar(d1, Vector(((b - a).y, -(b - a).x)).normalized(), n, 1.0)
    assert d2 is not None, "reflexión total en la pose"
    return p1, p2, d2


RAYOS = {k: trazar(N[k]) for k in COLORES}
P_ENT, P_SAL, U = RAYOS[D["color_de_pose"]]                 # U: dirección del rayo de pose al salir
T = Vector((-U.y, U.x))                                     # horizontal de la pantalla (hacia donde cae el violeta)
L = D["distancia_pantalla_m"]
P_PANT = P_SAL + U * L                                      # punto de la pantalla donde cae el color de pose
ABERTURA = D["rendija_abertura_m"]
Z_HAZ, H_HAZ = D["haz_z_m"], D["haz_alto_m"]
Z0, Z1 = Z_HAZ - H_HAZ / 2, Z_HAZ + H_HAZ / 2


def en_pantalla(k):
    p2, d2 = RAYOS[k][1], RAYOS[k][2]
    return p2 + d2 * ((P_PANT - p2).dot(U) / d2.dot(U))


POS = {k: (en_pantalla(k) - P_PANT).dot(T) for k in COLORES}

# ---------------------------------------------------------------- prisma
def hacer_prisma():
    pts = [(p.x, p.y) for p in VERT]
    cuerpo = formas.prisma_gordito("vidrio", pts, 0.0, ALTO, M["vidrio"], bisel=D["prisma_bisel_m"] / ALTO)
    cuerpo.visible_shadow = False
    k = 1 - 0.0022 / (R_CIRC / 2)                            # bases esmeriladas, metidas 2.2 mm de la orilla
    bases = []
    for z, orden in ((ALTO + 0.00012, (0, 1, 2)), (0.00035, (0, 1, 2))):
        bm = bmesh.new()
        bm.faces.new([bm.verts.new((VERT[i].x * k, VERT[i].y * k, z)) for i in orden])
        bases.append(c.malla("base_esmerilada", bm, M["esmerilado"], suave=False, recalc=False))
        bases[-1].visible_shadow = False
    pr = c.unir([cuerpo] + bases, "prisma_prisma")
    pr.visible_shadow = False
    c.parte(pr, "prisma_prisma", None, piv=(0, 0, 0))


# ---------------------------------------------------------------- caja de luz, interruptor y rendija
CL, CW, CH = D["caja_de_luz_m"]
XF = -D["frente_de_la_caja_al_prisma_m"]                    # cara del frente de la caja
VW, VH = D["ventana_m"]
Y_FIJA = Y_HAZ + ABERTURA / 2                               # orilla fija de la ventana (lado del fondo)
Y_VENT = Y_FIJA - VW / 2                                    # centro de la ventana
YC = Y_HAZ - 0.004                                          # centro de la caja
Z_PISO, ZC = 0.002, 0.002 + CH / 2
PW, PH, PT = D["placa_m"]
X_PLACA = (XF + 0.0003, XF + 0.0003 + PT)


def anillo_x(x, w, h, r, yc, zc, seg=3):
    return [Vector((x, yc + a, zc + b)) for a, b in c.rect_redondo(w, h, max(r, 0.0004), seg)]


def hacer_fuente():
    x0 = XF - CL
    bm = bmesh.new()
    c.loft(bm, [anillo_x(x0, CW - 0.006, CH - 0.006, 0.003, YC, ZC), anillo_x(x0 + 0.003, CW, CH, 0.006, YC, ZC),
                anillo_x(XF - 0.002, CW, CH, 0.006, YC, ZC), anillo_x(XF, CW - 0.004, CH - 0.004, 0.004, YC, ZC),
                anillo_x(XF, VW, VH, 0.0012, Y_VENT, Z_HAZ), anillo_x(XF - 0.060, VW, VH, 0.0012, Y_VENT, Z_HAZ)])
    caja = c.malla("caja", bm, M["crema"])
    if hasattr(caja.data, "set_sharp_from_angle"):
        caja.data.set_sharp_from_angle(angle=math.radians(40))
    piezas = [caja]
    # foco pequeño al fondo de la ventana, con su casquillo
    eje = c.hacia((1, 0, 0), (XF - 0.058, Y_VENT, Z_HAZ))
    piezas.append(c.torneado("casquillo", [(0.0, 0.0), (0.0032, 0.0), (0.0032, 0.010), (0.0, 0.010)], 16, M["acero"], abajo=False, arriba=False, marco=eje))
    piezas.append(c.torneado("foco", [(0.0, 0.0102), (0.0026, 0.0102), (0.0042, 0.0135), (0.0048, 0.0170), (0.0040, 0.0205), (0.0022, 0.0228), (0.0, 0.0236)], 20,
                             M["luz_foco"], abajo=False, arriba=False, marco=eje))
    # carriles de la placa corrediza (arriba y abajo de la ventana) y patas
    zp0, zp1 = Z_HAZ - PH / 2, Z_HAZ + PH / 2
    for z in (zp0 - 0.0003 - 0.002, zp1 + 0.0003 + 0.002):
        piezas.append(c.caja("carril", (0.0045, CW - 0.004, 0.004), (XF + 0.0045 / 2 - 0.0005, YC, z), M["negro"], bisel=0.22))
    for sx in (x0 + 0.014, XF - 0.014):
        for sy in (-1, 1):
            piezas.append(c.torneado("pata", [(0.0, 0.0), (0.0050, 0.0), (0.0055, 0.0008), (0.0055, Z_PISO + 0.0004), (0.0, Z_PISO + 0.0004)], 16, M["negro"],
                                     abajo=False, arriba=False, marco=Matrix.Translation((sx, YC + sy * (CW / 2 - 0.012), 0))))
    # rejillas de ventilación impresas arriba
    zt = Z_PISO + CH + 0.00012
    quads = []
    for k in range(5):
        x = x0 + 0.022 + k * 0.007
        quads.append(((x, YC - 0.014, zt), (x + 0.0028, YC - 0.014, zt), (x + 0.0028, YC + 0.014, zt), (x, YC + 0.014, zt)))
    piezas.append(c.cuadros("ventilas", quads, M["grabado_negro"]))
    # interruptor de balancín arriba de la caja (apagado en el .glb): marco fijo y tecla aparte
    xi, zi = XF - 0.022, Z_PISO + CH
    piezas.append(c.caja("int_marco", (0.018, 0.012, 0.0022), (xi, YC, zi + 0.0011 - 0.0002), M["negro"], bisel=0.25))
    f2 = c.unir(piezas, "prisma_fuente")
    c.parte(f2, "prisma_fuente", 0.0011, piv=(XF - CL / 2, YC, 0))
    tecla = c.caja("tecla", (0.013, 0.008, 0.003), (xi, YC, zi + 0.0022 + 0.0003 + 0.0015), M["grabado_blanco"], bisel=0.3)
    tecla = c.unir([tecla], "prisma_interruptor")
    c.parte(tecla, "prisma_interruptor", 0.0005, piv=(xi, YC, zi + 0.0022 + 0.0003))
    c.colgar_de(tecla, f2)


def hacer_rendija():
    y1 = Y_HAZ - ABERTURA / 2                                 # orilla de la placa que forma la rendija
    y0 = y1 - PW
    placa = c.caja("placa", (PT, PW, PH), ((X_PLACA[0] + X_PLACA[1]) / 2, (y0 + y1) / 2, Z_HAZ), M["negro"], bisel=0.12, seg=2)
    pestana = c.caja("pestana", (0.011, 0.0042, PH + 0.007), (X_PLACA[1] + 0.0055 - 0.0003, y0 + 0.0021, Z_HAZ), M["coral"], bisel=0.3)
    r = c.unir([placa, pestana], "prisma_rendija")
    c.parte(r, "prisma_rendija", 0.0006, piv=(X_PLACA[0], y1, Z_HAZ))


# ---------------------------------------------------------------- pantalla
SW, SH, ST = D["pantalla_m"]


def hacer_pantalla():
    # marco local: la cara que recibe la luz es y = 0 y mira a −Y; se gira para que mire al prisma
    marco = Matrix.Translation((P_PANT.x, P_PANT.y, 0)) @ Matrix.Rotation(math.atan2(U.y, U.x) - math.pi / 2, 4, "Z")
    carton = c.caja("cartulina", (SW, ST, SH), (0, ST / 2, 0.006 + SH / 2), M["cartulina"], bisel=0.12, seg=2)
    base = c.caja("base", (0.090, 0.044, 0.012), (0, ST / 2, 0.006), M["negro"], bisel=0.22)
    for o in (carton, base):
        o.matrix_world = marco @ Matrix.Translation(o.location)
    p = c.unir([carton, base], "prisma_pantalla")
    c.parte(p, "prisma_pantalla", 0.0010, piv=(P_PANT.x, P_PANT.y, 0))


# ---------------------------------------------------------------- haz, abanico y mancha
def tira(nombre, p, q, ancho, mat, z0=None, z1=None, corte_p=None, corte_q=None):
    """Lámina de luz de pie (la imagen de la rendija) de p a q (2D), de `ancho`, entre z0 y z1.
    corte_p / corte_q: dirección (2D) del corte de cada extremo (paralelo a la cara del prisma o a la pantalla)."""
    z0, z1 = Z0 if z0 is None else z0, Z1 if z1 is None else z1
    d = (q - p).normalized()
    perp = Vector((-d.y, d.x))
    an = []
    for e, corte in ((p, corte_p), (q, corte_q)):
        f = perp if corte is None else corte.normalized()
        s = f * (ancho / 2) / f.dot(perp)
        an.append([Vector((a.x, a.y, z)) for a, z in ((e - s, z0), (e + s, z0), (e + s, z1), (e - s, z1))])
    bm = bmesh.new()
    c.loft(bm, an)
    ob = c.malla(nombre, bm, mat, suave=False)
    ob.visible_shadow = False
    return ob


def hacer_luz():
    haz = tira("haz", Vector((X_PLACA[1] + 0.0004, Y_HAZ)), P_ENT - Vector((0.0003, 0)), ABERTURA, M["luz_blanca"], corte_q=VERT[0] - VERT[2])
    haz = c.unir([haz], "prisma_haz")
    haz.visible_shadow = False
    c.parte(haz, "prisma_haz", None, piv=(X_PLACA[1], Y_HAZ, Z_HAZ))

    tiras = []
    for k in COLORES:
        p1, p2, d2 = RAYOS[k]
        d1 = (p2 - p1).normalized()
        tiras.append(tira("dentro_" + k, p1 + d1 * 0.0004, p2 - d1 * 0.0004, 0.0006, M["luz_" + k], Z0 + 0.0002, Z1 - 0.0002,
                          corte_p=VERT[0] - VERT[2], corte_q=VERT[1] - VERT[0]))
        tiras.append(tira("fuera_" + k, p2 + d2 * 0.0004, en_pantalla(k) - d2 * 0.0006, 0.0006, M["luz_" + k], corte_p=VERT[1] - VERT[0], corte_q=T))
    esp = c.unir(tiras, "prisma_espectro")
    esp.visible_shadow = False
    c.parte(esp, "prisma_espectro", None, piv=(P_SAL.x, P_SAL.y, Z_HAZ))

    # franja sobre la pantalla: una banda por color, con las fronteras a la mitad entre colores vecinos
    orden = sorted(COLORES, key=lambda k: POS[k])
    bordes = [POS[orden[0]] - ABERTURA / 2] + [(POS[a] + POS[b]) / 2 for a, b in zip(orden, orden[1:])] + [POS[orden[-1]] + ABERTURA / 2]
    bandas = []
    o = P_PANT - U * 0.00015
    for k, s0, s1 in zip(orden, bordes, bordes[1:]):
        a, b = o + T * s0, o + T * s1
        bandas.append(c.cuadros("banda_" + k, [((b.x, b.y, Z0), (a.x, a.y, Z0), (a.x, a.y, Z1), (b.x, b.y, Z1))], M["mancha_" + k]))
        bandas[-1].visible_shadow = False
    man = c.unir(bandas, "prisma_mancha")
    man.visible_shadow = False
    c.parte(man, "prisma_mancha", None, piv=(P_PANT.x, P_PANT.y, Z_HAZ))
    c.colgar_de(man, c.PARTES["prisma_pantalla"])
    return bordes


hacer_prisma()
hacer_fuente()
hacer_rendija()
hacer_pantalla()
BORDES = hacer_luz()

P = c.PARTES
c.choques()
raiz, heroe, cuenta = c.armar("prisma")
mesa = c.mesa()

LUCES = [P[n] for n in ("prisma_haz", "prisma_espectro", "prisma_mancha")]
solidos = [o for o in heroe if o not in LUCES]
DIR_ISO = (-0.55, -1.0, 0.85)                               # desde el frente-izquierda: se ve la cara iluminada de la pantalla
c.render(heroe, os.path.join(CAPTURAS, "frente.jpg"), 1500, (0.0, -1.0, 0.16))
c.render(heroe, os.path.join(CAPTURAS, "isometrico.jpg"), 1500, DIR_ISO)
c.render(heroe, os.path.join(CAPTURAS, "isometrico-400.jpg"), 400, DIR_ISO)
c.render([P["prisma_prisma"], v.marca((-0.045, Y_HAZ, 0.0)), v.marca((0.06, 0.035, 0.03))], os.path.join(CAPTURAS, "cerca-prisma.jpg"), 1200, (-0.15, -0.6, 1.0))
c.render([P["prisma_mancha"], v.marca((P_PANT.x, P_PANT.y, 0.0)), v.marca((P_PANT.x - T.x * 0.03, P_PANT.y - T.y * 0.03, 0.04)),
          v.marca((P_PANT.x + T.x * 0.03, P_PANT.y + T.y * 0.03, 0.04))], os.path.join(CAPTURAS, "cerca-mancha.jpg"), 1100, (-U.x, -U.y, 0.25))
c.render([P["prisma_rendija"], v.marca((XF - 0.03, YC + 0.03, 0.055)), v.marca((XF + 0.03, Y_HAZ, 0.0))], os.path.join(CAPTURAS, "cerca-rendija.jpg"), 1100, (1.0, -0.75, 0.55))
c.revision.render_silueta(solidos, [mesa] + LUCES, os.path.join(CAPTURAS, "silueta-400.png"), 400)
c.portada(heroe, [mesa], os.path.join(CARPETA, "portada.webp"), alto=900, direccion=Vector(DIR_ISO).normalized())

c.informe(cuenta, heroe)
g = math.degrees
desv = {k: desviacion(I_MIN, N[k]) for k in COLORES}
print("DATO", json.dumps({
    "angulo_de_incidencia_grados": round(g(I_MIN), 3),
    "desviacion_grados": {k: round(g(desv[k]), 3) for k in COLORES},
    "separacion_rojo_violeta_grados": round(g(desv["violeta"] - desv["rojo"]), 3),
    "distancia_pantalla_m": L,
    "posicion_en_pantalla_mm_desde_el_amarillo": {k: round(POS[k] * 1000, 2) for k in COLORES},
    "separacion_rojo_violeta_en_pantalla_mm": round((POS["violeta"] - POS["rojo"]) * 1000, 2),
    "ancho_de_la_mancha_mm": round((BORDES[-1] - BORDES[0]) * 1000, 2),
    "exageracion_del_dibujo": 1}))
print("DATO", json.dumps({
    "vertice_del_prisma_grados_blender": round(g(PHI_VERT), 3),
    "vertices_xy_m": [[round(p.x, 5), round(p.y, 5)] for p in VERT],
    "y_del_haz_m": round(Y_HAZ, 5), "z_del_haz_m": [round(Z0, 4), round(Z1, 4)],
    "entrada_xy_m": [round(P_ENT.x, 5), round(P_ENT.y, 5)], "salida_xy_m": [round(P_SAL.x, 5), round(P_SAL.y, 5)],
    "direccion_de_salida_xy": [round(U.x, 5), round(U.y, 5)], "pantalla_xy_m": [round(P_PANT.x, 5), round(P_PANT.y, 5)],
    "frente_de_la_caja_x_m": XF, "cara_de_la_placa_x_m": round(X_PLACA[1], 5), "orilla_fija_y_m": round(Y_FIJA, 5),
    "reflexion_total_si_incidencia_menor_grados": {k: round(g(math.asin(max(-1.0, min(1.0, N[k] * math.sin(A - math.asin(1 / N[k])))))), 2) for k in ("rojo", "violeta")}}))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "prisma-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "prisma.glb"))
