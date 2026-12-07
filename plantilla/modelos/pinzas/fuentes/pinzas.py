"""Pinzas para crisol con arco, de 241 mm (referencia: Eisco CH0729B: 9.5 in de largo, 3.25 in de ancho cerradas,
puntas rectas estriadas de 23 mm, arco para objetos de 25 mm o más). NPR del taller. Datos en ../datos.json. Sin marca.

Mundo: Z arriba, usuario en −Y. Acostadas en la mesa; el remache es x = y = 0 y las puntas van hacia +X.
Partes `pinzas_*`: dos brazos de solera de acero que giran en Z sobre el remache (origen de los dos nodos).
Abrir θ grados = girar el brazo A −θ/2 y el brazo B +θ/2. En reposo (θ = 0) las puntas casi se tocan.

    bash ../../balanza/fuentes/exportar.sh pinzas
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
DC = json.load(open(os.path.join(CARPETA, "..", "capsula", "datos.json"), encoding="utf-8"))["modelo_3d"]
c.iniciar()
M = v.materiales_vidrio(c.M)
M["niquel"] = c.metal("acero_niquelado", 0.50, "BFC1C6")
M["porcelana"] = c.toon("porcelana", "F7F4EC", papel=0.15, giro_sombra=0.06, sat_sombra=1.0, sombra=0.80)

LARGO = D["largo_m"]["valor"]
ANCHO = D["ancho_cerradas_m"]["valor"]
PUNTA = D["largo_de_punta_m"]["valor"]
CLARO = D["claro_del_arco_m"]["valor"]
XP = D["del_remache_a_la_punta_m"]["valor"]
W, G = D["solera_m"]["valor"]
RO = D["radio_del_ojo_m"]["valor"]
POSE = D["apertura_de_la_pose_grados"]["valor"]

HOLG = 0.0003
Z_B = G / 2 + 0.0002                                       # el brazo B va pegado a la mesa
Z_A = Z_B + G + HOLG                                       # el A pasa por encima en el cruce
X_OJO = -(LARGO - XP) + RO + W / 2                         # centro del ojo: el borde de atrás queda a LARGO − XP del remache
Y_OJO = ANCHO / 2 - RO - W / 2                             # … y el de afuera, a ANCHO / 2 del eje
Y_PUNTA = W / 2 + HOLG                                     # las puntas cerradas casi se tocan
Y_ARCO = CLARO / 2 + W / 2                                 # el arco deja un claro de 25 mm entre los dos brazos
SECCION = c.rect_redondo(W, G, G * 0.42, 3)


def ruta(s, alto):
    """Eje de un brazo. s = +1: mango en +Y y punta en −Y (brazo A); s = −1, el espejo (brazo B).
    alto(x) = altura del centro de la solera."""
    d = Vector((-X_OJO, Y_OJO)).normalized()               # del centro del ojo hacia el remache
    ux, uy = X_OJO + RO * d.x, Y_OJO - RO * d.y            # donde el mango llega al ojo
    m = uy / ux                                            # pendiente del mango (pasa por el remache)
    ctrl = [(ux, uy), (ux * 0.72, uy * 0.72), (ux * 0.44, uy * 0.44), (ux * 0.18, uy * 0.18), (0.0, 0.0),
            (0.012, 0.012 * m), (0.024, 0.024 * m - 0.0006), (0.033, -Y_ARCO * 0.74), (0.041, -Y_ARCO), (0.049, -Y_ARCO * 0.80),
            (0.0565, -Y_ARCO * 0.42), (XP - PUNTA, -Y_PUNTA), (XP - PUNTA * 0.5, -Y_PUNTA), (XP, -Y_PUNTA)]
    pts = c.catmull([(x, y, 0.0) for x, y in ctrl], 6)
    return [Vector((p.x, s * p.y, alto(p.x))) for p in pts]


def alto_a(x):
    """El brazo A baja al nivel del B fuera del cruce (un escalón suave a cada lado)."""
    t = min(1.0, max(0.0, (abs(x) - 0.026) / 0.016))
    t = t * t * (3 - 2 * t)
    return Z_A + (Z_B - Z_A) * t


def ojo(s, z):
    pts = [Vector((X_OJO + RO * math.cos(a), s * Y_OJO + RO * math.sin(a), z)) for a in (2 * math.pi * k / 40 for k in range(40))]
    an = []
    for i, p in enumerate(pts):                            # anillo cerrado de solera
        t = (pts[(i + 1) % 40] - pts[i - 1]).normalized()
        u = t.cross(Vector((0, 0, 1))).normalized()
        an.append([p + u * a + Vector((0, 0, b)) for a, b in SECCION])
    import bmesh
    bm = bmesh.new()
    vs = [[bm.verts.new(q) for q in a] for a in an]
    n = len(vs[0])
    for i in range(40):
        for k in range(n):
            bm.faces.new((vs[i][k], vs[i][(k + 1) % n], vs[(i + 1) % 40][(k + 1) % n], vs[(i + 1) % 40][k]))
    return c.malla("ojo", bm, M["niquel"])


def estrias(s, z):
    """Estrías de la punta: rayitas en la cara que muerde (la de adentro)."""
    y = s * (-Y_PUNTA + W / 2 + 0.00006) * 1.0
    q = []
    for k in range(9):
        x = XP - PUNTA + 0.003 + k * 0.0022
        q.append(((x, y, z - G * 0.32), (x + 0.0007, y, z - G * 0.32), (x + 0.0007, y, z + G * 0.32), (x, y, z + G * 0.32))[::(1 if s > 0 else -1)])
    return c.cuadros("estrias", q, M["grabado_negro"])


def brazo(nombre, s, alto, z_ojo, remache):
    obs = [c.barrido("solera", ruta(s, alto), SECCION, M["niquel"]), ojo(s, z_ojo), estrias(s, Z_B)]
    if remache:                                            # cabeza del remache, encima del brazo de arriba
        obs.append(c.torneado("remache", [(0.0, Z_A + G / 2 - 0.0002), (0.0034, Z_A + G / 2 - 0.0002), (0.0034, Z_A + G / 2 + 0.0004), (0.0022, Z_A + G / 2 + 0.0011),
                                          (0.0, Z_A + G / 2 + 0.0012)], 20, M["acero"], abajo=False, arriba=False))
    b = c.unir(obs, nombre)
    c.parte(b, nombre, 0.0005, piv=(0, 0, Z_B))
    return b


A = brazo("pinzas_brazo_a", +1, alto_a, Z_B, True)
B = brazo("pinzas_brazo_b", -1, lambda x: Z_B, Z_B, False)
P = c.PARTES
c.choques()                                                # cerradas (θ = 0): nada se toca


def abrir(grados):
    A.rotation_euler = (0, 0, math.radians(-grados / 2))
    B.rotation_euler = (0, 0, math.radians(grados / 2))
    bpy.context.view_layer.update()


abrir(POSE)
print("ABIERTAS", POSE)
c.choques()
raiz, heroe, cuenta = c.armar("pinzas")
mesa = c.mesa()

c.render(heroe, os.path.join(CAPTURAS, "desde-arriba.jpg"), 1200, (0.0, -0.25, 1.0))
c.render(heroe, os.path.join(CAPTURAS, "isometrico.jpg"), 1200, c.revision.DIR_TALLER)
c.render(heroe, os.path.join(CAPTURAS, "isometrico-400.jpg"), 400, c.revision.DIR_TALLER)
c.render([v.marca((-0.02, -0.07, 0)), v.marca((XP + 0.006, 0.07, 0)), v.marca((-0.02, 0.07, 0.0)), v.marca((XP + 0.006, -0.07, 0.0))], os.path.join(CAPTURAS, "cerca-arco.jpg"), 1100, (0.35, -1.0, 1.0))
c.revision.render_silueta(heroe, [mesa], os.path.join(CAPTURAS, "silueta-400.png"), 400)
c.portada(heroe, [mesa], os.path.join(CARPETA, "portada.webp"), alto=700)
abrir(0)
c.render(heroe, os.path.join(CAPTURAS, "cerradas.jpg"), 1200, (0.0, -0.25, 1.0))
# pose de uso: las pinzas de pie toman la cápsula por el borde (una punta por dentro y otra por fuera)
RC, HC, PC = DC["diametro_exterior_m"]["valor"] / 2, DC["altura_m"]["valor"], DC["grosor_de_pared_m"]["valor"]
ext, inte, _ = v.capsula_ajustada(RC, HC, PC, DC["grosor_de_fondo_m"]["valor"], DC["radio_del_asiento_m"]["valor"], DC["capacidad_al_borde_mL"]["valor"])
cap = v.recipiente("pose_capsula", ext, inte, M["porcelana"])
cap.visible_shadow = True
c.npr.agregar_contorno(cap, 0.0010)
HONDO = 0.005                                              # las puntas bajan 5 mm por el borde
toma = math.degrees(2 * math.asin((PC / 2 + W / 2 + 0.0004 - Y_PUNTA) / XP))             # abre lo justo para abrazar la pared
abrir(toma)
# de pie sobre el borde derecho: x local (hacia las puntas) → abajo; y local → radial; la cara del remache, al usuario
de_pie = Matrix(((0, 1, 0, RC - PC / 2 - 0.0003), (0, 0, -1, 0), (-1, 0, 0, HC - HONDO + XP), (0, 0, 0, 1)))
raiz.matrix_world = de_pie @ Matrix.Translation((0, 0, -Z_B))
bpy.context.view_layer.update()
mesa.scale = (3, 3, 1)
c.render(heroe + [cap], os.path.join(CAPTURAS, "tomando-la-capsula.jpg"), 900, (0.35, -1.0, 0.55))
mesa.scale = (1, 1, 1)
raiz.matrix_world = Matrix.Identity(4)
abrir(0)

c.informe(cuenta, heroe)
print("DATO", json.dumps({"z_brazo_b": round(Z_B, 5), "z_brazo_a_en_el_cruce": round(Z_A, 5), "centro_del_ojo": [round(X_OJO, 4), round(Y_OJO, 4)],
                          "claro_entre_puntas_cerradas_mm": round((2 * Y_PUNTA - W) * 1000, 2), "entre_puntas_mm_por_grado": round(2 * XP * math.sin(math.radians(0.5)) * 1000, 3),
                          "apertura_para_tomar_la_capsula_grados": round(toma, 1)}))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "pinzas-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "pinzas.glb"))
