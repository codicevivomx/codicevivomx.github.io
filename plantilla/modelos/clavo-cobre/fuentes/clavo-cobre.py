"""«El clavo y el cobre»: tubo de ensayo de 18 × 150 mm con borde (referencia: PYREX 9800-18) en una gradilla de
5 lugares, clavo común de 2 in recargado adentro, disolución de sulfato de cobre, capa de óxido (sin lijar), capa de
cobre que se forma, polvo de cobre en el fondo y un cuadro de lija. NPR del taller. Datos en ../datos.json. Sin marca.

Mundo: Z arriba, usuario en −Y, eje del tubo en x = y = 0, base de la gradilla en z = 0.
Partes `clavo_cobre_*`. El color de la disolución lo pone la página (sustancias.json, «sulfato_de_cobre»).

    bash ../../balanza/fuentes/exportar.sh clavo-cobre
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
c.iniciar()
M = v.materiales_vidrio(c.M)
M["sulfato"] = c.vidrio("sulfato_de_cobre", "00CEF2", alfa=0.50)          # 0.5 mol/L en el tubo (color-sulfato.mjs)
M["sulfato"]["cv_tipo"] = "liquido"
M["hierro"] = c.metal("hierro_lijado", 0.45, "A3A5AB")
M["oxido"] = c.toon("oxido", "B5652F", papel=1.0, giro_sombra=0.03, sat_sombra=1.0, sombra=0.72)
M["cobre"] = c.toon("cobre_depositado", "93483A", papel=0.8, giro_sombra=0.03, sat_sombra=1.05, sombra=0.70)
M["lija"] = c.toon("lija", "6B5A4C", papel=1.0, giro_sombra=0.02, sat_sombra=1.0, sombra=0.75)
M["lija_dorso"] = c.toon("lija_dorso", "D9C8A2", papel=0.8, giro_sombra=0.02, sat_sombra=1.0, sombra=0.78)

DE, LARGO, PARED = D["tubo_m"]["valor"]
RE, RI = DE / 2, DE / 2 - PARED
CL_L, CL_D, CL_C = D["clavo_m"]["valor"]
INCL = math.radians(D["inclinacion_del_clavo_grados"]["valor"])
CAPA = D["capa_de_cobre_m"]["valor"]
GR_L, GR_A, GR_H = D["gradilla_m"]["valor"]
Z_BASE = 0.0062                               # fondo del tubo: 0.2 mm sobre la base de la gradilla (6 mm), para que no se corten
Z_PLACA = 0.058                               # placa de arriba de la gradilla
HUECOS = [-0.050, -0.025, 0.0, 0.025, 0.050]  # el tubo va en el del centro

# solo el fondo redondo se suaviza: con un punto de control lejano (la boca) la curva se pasa por abajo
EXT =v.suavizar([(0.0, 0.0), (RE * 0.72, RE * 0.30), (RE, RE), (RE, 2 * RE)], 6) + [(RE, LARGO - 0.0012), (RE + 0.0007, LARGO - 0.0006), (RE + 0.0002, LARGO)]
INT = v.suavizar([(0.0, PARED), (RI * 0.72, PARED + RI * 0.30), (RI, PARED + RI), (RI, PARED + 2 * RI)], 6) + [(RI, LARGO - 0.0012), (RI, LARGO)]


def hacer_tubo():
    t = v.recipiente("tubo", EXT, INT, M["vidrio"], lados=48)
    t.data.transform(Matrix.Translation((0, 0, Z_BASE)))
    tubo = c.unir([t], "clavo_cobre_tubo")
    c.parte(tubo, "clavo_cobre_tubo", None, piv=(0, 0, Z_BASE))      # sin contorno: en un tubo tan angosto su cáscara tapa el clavo
    liq = v.molde_interior("liquido", INT, M["sulfato"], z_hasta=LARGO - 0.003, holgura=0.0003)
    liq.data.transform(Matrix.Translation((0, 0, Z_BASE)))
    li = c.unir([liq], "clavo_cobre_liquido")
    li.visible_shadow = False
    c.parte(li, "clavo_cobre_liquido", None, piv=(0, 0, Z_BASE + PARED))
    c.colgar_de(li, tubo)


def marco_clavo():
    """Punta del clavo cerca del fondo, del lado −x; recargado hacia +x."""
    punta = Vector((-0.0032, 0.0, Z_BASE + PARED + 0.0024))
    return Matrix.Translation(punta) @ Matrix.Rotation(INCL, 4, "Y")


def perfil_clavo(extra=0.0, hasta_cabeza=True):
    r = CL_D / 2 + extra
    rc = CL_C / 2 + extra
    p = [(0.0, -extra), (r * 0.55, 0.0012), (r, 0.0040), (r, CL_L - 0.0014)]
    if hasta_cabeza:
        p += [(rc, CL_L - 0.0010), (rc, CL_L - 0.0002 + extra), (rc - 0.0004, CL_L + extra), (0.0, CL_L + extra)]
    else:
        p += [(r, CL_L - 0.0010), (0.0, CL_L - 0.0010)]
    return p


def hacer_clavo():
    m = marco_clavo()
    cl = c.torneado("clavo", perfil_clavo(), 16, M["hierro"], abajo=False, arriba=False, marco=m)
    clavo = c.unir([cl], "clavo_cobre_clavo")
    c.parte(clavo, "clavo_cobre_clavo", 0.0004, piv=m.translation)
    c.colgar_de(clavo, c.PARTES["clavo_cobre_tubo"])
    ox = c.torneado("oxido", perfil_clavo(0.00008), 16, M["oxido"], abajo=False, arriba=False, marco=m)
    oxido = c.unir([ox], "clavo_cobre_oxido")
    c.parte(oxido, "clavo_cobre_oxido", None, piv=m.translation)
    c.colgar_de(oxido, clavo)
    cu = c.torneado("cobre", perfil_clavo(CAPA), 16, M["cobre"], abajo=False, arriba=False, marco=m)
    cobre = c.unir([cu], "clavo_cobre_cobre")
    c.parte(cobre, "clavo_cobre_cobre", None, piv=m.translation)
    c.colgar_de(cobre, clavo)


def hacer_polvo():
    """Montoncito de cobre en el fondo redondo, del lado contrario a la punta del clavo."""
    bm = bmesh.new()
    import random
    rnd = random.Random(5)
    z0 = Z_BASE + PARED
    for _ in range(26):
        a = rnd.uniform(0, 2 * math.pi)
        rr = rnd.uniform(0.0, RI * 0.40)
        x, y = 0.0022 + rr * math.cos(a) * 0.6, rr * math.sin(a)
        zf = z0 + RI - math.sqrt(max(RI * RI - x * x - y * y, 0)) + 0.0012
        s = rnd.uniform(0.00045, 0.0008)
        res = bmesh.ops.create_icosphere(bm, subdivisions=1, radius=s)
        for vt in res["verts"]:
            vt.co = Vector((vt.co.x + x, vt.co.y + y, vt.co.z * 0.55 + zf))
    polvo = c.malla("polvo", bm, M["cobre"], suave=False)
    p = c.unir([polvo], "clavo_cobre_polvo")
    c.parte(p, "clavo_cobre_polvo", None, piv=(0.0022, 0, z0))
    c.colgar_de(p, c.PARTES["clavo_cobre_tubo"])


def placa(nombre, z0, z1, radio_hueco):
    pl = c.losa(nombre, GR_L, GR_A, 0.004, [(0.0, z0), (0.0, z1)], M["crema"])
    if radio_hueco:
        for i, x in enumerate(HUECOS):
            h = bpy.data.meshes.new(f"h{i}")
            bm = bmesh.new()
            bmesh.ops.create_cone(bm, cap_ends=True, segments=40, radius1=radio_hueco, radius2=radio_hueco, depth=0.04)
            bm.to_mesh(h)
            bm.free()
            ob = bpy.data.objects.new(f"hueco{i}", h)
            c.sc.collection.objects.link(ob)
            ob.location = (x, 0, (z0 + z1) / 2)
            ob.hide_render = True                     # (oculto en la vista, el booleano no lo evalúa)
            mod = pl.modifiers.new(f"b{i}", "BOOLEAN")
            mod.operation, mod.object, mod.solver = "DIFFERENCE", ob, "EXACT"
    return pl


def hacer_gradilla():
    base = c.losa("gr_base", GR_L, GR_A, 0.004, [(0.0, 0.0), (0.0, 0.006)], M["crema"])
    arriba = placa("gr_placa", Z_PLACA, Z_PLACA + 0.004, 0.0105)
    lados = [c.losa(f"gr_lado{k}", 0.006, GR_A, 0.002, [(0.0, 0.0055), (0.0, Z_PLACA + 0.0005)], M["crema"], c=(s * (GR_L / 2 - 0.003), 0.0))
             for k, s in enumerate((-1, 1))]
    gr = c.unir([base, arriba] + lados, "clavo_cobre_gradilla")
    c.parte(gr, "clavo_cobre_gradilla", 0.0008, piv=(0, 0, 0))
    for o in [o for o in bpy.data.objects if o.name.startswith("hueco")]:
        bpy.data.objects.remove(o)


def hacer_lija():
    x0, y0 = 0.020, -0.050
    w, h = D["lija_m"]["valor"]
    dorso = c.losa("lija_dorso", w, h, 0.001, [(0.0, 0.0), (0.0, 0.0003)], M["lija_dorso"], c=(x0, y0))
    cara = c.losa("lija_cara", w - 0.0004, h - 0.0004, 0.001, [(0.0, 0.0003), (0.0, 0.0006)], M["lija"], c=(x0, y0))
    li = c.unir([dorso, cara], "clavo_cobre_lija")
    li.rotation_euler = (0, 0, 0)
    c.parte(li, "clavo_cobre_lija", 0.0004, piv=(x0, y0, 0))


hacer_tubo()
hacer_clavo()
hacer_polvo()
hacer_gradilla()
hacer_lija()
P = c.PARTES
c.choques(permitidos=[("clavo_cobre_liquido", "clavo_cobre_clavo"), ("clavo_cobre_liquido", "clavo_cobre_oxido"), ("clavo_cobre_liquido", "clavo_cobre_cobre"),
                      ("clavo_cobre_liquido", "clavo_cobre_polvo"), ("clavo_cobre_clavo", "clavo_cobre_oxido"), ("clavo_cobre_clavo", "clavo_cobre_cobre"),
                      ("clavo_cobre_oxido", "clavo_cobre_cobre")])
raiz, heroe, cuenta = c.armar("clavo_cobre")
mesa = c.mesa()

# pose de revisión: 15 mL de sulfato de cobre; clavo lijado (sin óxido) y recién metido (sin cobre todavía)
z15 = v.altura_de(INT, 15)
nivel = v.molde_interior("nivel_15", INT, M["sulfato"], z_hasta=z15, holgura=0.0003)
nivel.location.z = Z_BASE
for n in ("clavo_cobre_liquido", "clavo_cobre_oxido", "clavo_cobre_cobre", "clavo_cobre_polvo"):
    P[n].hide_render = True
vista = [o for n, o in P.items() if n != "clavo_cobre_liquido"]
c.render(vista, os.path.join(CAPTURAS, "frente.jpg"), 900, (0.0, -1.0, 0.10))
c.render(vista, os.path.join(CAPTURAS, "isometrico.jpg"), 1100, c.revision.DIR_TALLER)
c.render(vista, os.path.join(CAPTURAS, "isometrico-400.jpg"), 400, c.revision.DIR_TALLER)
c.portada(vista, [mesa], os.path.join(CARPETA, "portada.webp"), alto=1100)
c.revision.render_silueta(vista, [mesa, nivel] + [P[n] for n in ("clavo_cobre_liquido", "clavo_cobre_oxido", "clavo_cobre_cobre", "clavo_cobre_polvo")],
                          os.path.join(CAPTURAS, "silueta-400.png"), 400)
cerca = [P["clavo_cobre_tubo"], P["clavo_cobre_clavo"]]
c.render(cerca, os.path.join(CAPTURAS, "cerca-al-meterlo.jpg"), 900, (0.3, -1.0, 0.25))
# después: el clavo cubierto de cobre, polvo en el fondo y la disolución más clara (0.1 mol/L)
#   (bajo el líquido cian el cobre se ve gris, como la arena del vaso: en la página el clavo se pinta apenas teñido)
aclarado = c.vidrio("sulfato_0_1", "A6F4FF", alfa=0.22)
nivel.data.materials[0] = aclarado
P["clavo_cobre_cobre"].hide_render = P["clavo_cobre_polvo"].hide_render = False
c.render(cerca, os.path.join(CAPTURAS, "cerca-despues.jpg"), 900, (0.3, -1.0, 0.25))
nivel.data.materials[0] = M["sulfato"]
# el clavo sacado y acostado en la mesa: con cobre (después) y con óxido (sin lijar)
clavo = P["clavo_cobre_clavo"]
dentro = clavo.matrix_world.copy()
clavo.matrix_world = Matrix.Translation((-0.030, -0.095, CL_C / 2 + 0.0002)) @ Matrix.Rotation(math.pi / 2 - INCL, 4, "Y")   # la malla ya trae los 8° de inclinación
bpy.context.view_layer.update()
afuera = [clavo, P["clavo_cobre_lija"]]
c.render(afuera, os.path.join(CAPTURAS, "clavo-con-cobre.jpg"), 900, (0.2, -1.0, 0.8))
P["clavo_cobre_cobre"].hide_render = P["clavo_cobre_polvo"].hide_render = True
P["clavo_cobre_oxido"].hide_render = False
c.render(afuera, os.path.join(CAPTURAS, "clavo-sin-lijar.jpg"), 900, (0.2, -1.0, 0.8))
P["clavo_cobre_oxido"].hide_render = True
clavo.hide_render = False
c.render(afuera, os.path.join(CAPTURAS, "clavo-lijado.jpg"), 900, (0.2, -1.0, 0.8))
clavo.matrix_world = dentro
bpy.context.view_layer.update()

c.informe(cuenta, heroe)
print("NIVELES", json.dumps(v.tabla_niveles(INT, [0, 2, 5, 10, 15, 20, 25])))
print("CAPACIDAD_AL_BORDE_ML", round(v.volumen_hasta(INT, LARGO) * 1e6, 1))
cabeza = marco_clavo() @ Vector((0, 0, CL_L))
vol_fe = math.pi * (CL_D / 2) ** 2 * CL_L * 1e6
print("DATO", json.dumps({"z_nivel_15": round(Z_BASE + z15, 4), "cabeza_del_clavo": [round(x, 4) for x in cabeza], "z_fondo_interior": round(Z_BASE + PARED, 4),
                          "clavo_cm3": round(vol_fe, 3), "clavo_g": round(vol_fe * 7.87, 2)}))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "clavo-cobre-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "clavo-cobre.glb"))
