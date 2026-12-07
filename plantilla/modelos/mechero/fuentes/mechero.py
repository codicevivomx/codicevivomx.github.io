"""Mechero de Bunsen sencillo, con collarín regulador de aire (referencia: Humboldt H-5835, gas LP), en NPR del taller.

Datos (../datos.json; de nivel «fragmento», por confirmar): 137 mm de alto, tubo de Ø 11 mm, oliva estriada de
7.9 mm, base niquelada. Estimado: base de Ø 80 mm, tubo de Ø interior 9 mm, collarín de 20 mm con dos ventanas
opuestas. Incluye la manguera de látex y la llave del gas de la mesa (ahí se enciende y se apaga). Sin marca.

Mundo: Z arriba, usuario en −Y, eje del tubo en x = y = 0, entrada de gas hacia +X, base en z = 0.
Partes `mechero_*`. Estado del .glb: collarín cerrado (0°), llave cerrada (palanca cruzada) y las tres flamas
presentes (la página las oculta al arrancar y las escala): azul = cono externo + cono interno; amarilla = luminosa.

    bash ../../balanza/fuentes/exportar.sh mechero
"""
import math
import os
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, "..", "..", "balanza", "fuentes"))
import comun_c as c  # noqa: E402

import bmesh  # noqa: E402
import bpy  # noqa: E402
from mathutils import Matrix, Vector  # noqa: E402

formas, npr = c.formas, c.npr
CARPETA = os.path.dirname(AQUI)
CAPTURAS = os.path.join(CARPETA, "capturas")
c.iniciar()
M = c.M


def flama(nombre, hx, alfa):
    """Flama: emisión plana translúcida. Tipo nuevo para el kit («flama»: aditiva y animada); hoy npr.js la pinta opaca."""
    m, nt = npr._nuevo(nombre)
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (*npr.lin(hx), 1)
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
    return c._extras(m, "flama", hx)


M["manguera"] = c.toon("latex_ambar", "C98A3A", papel=0.0)
M["laton"] = c.toon("laton", "C9A227", papel=0.0)
M["flama_azul"] = flama("flama_azul", "5FA8FF", 0.42)
M["flama_cono"] = flama("flama_cono", "8FF0E0", 0.85)
M["flama_amarilla"] = flama("flama_amarilla", "FFC83D", 0.8)

# ---------------------------------------------------------------- medidas
ALTO = 0.137                  # dato (fragmento)
R_TUBO, RI_TUBO = 0.0055, 0.0045          # Ø 11 mm (dato) y Ø interior 9 mm (estimado)
R_BASE = 0.040                # estimado
Z_CUBO = 0.034                # tapa del cubo de la base: ahí asientan el tubo y el collarín
Z_OLIVA = 0.0245
R_OLIVA = 0.00395             # Ø 7.9 mm (dato)
COL = (Z_CUBO + 0.0004, Z_CUBO + 0.0204)          # collarín: 20 mm
VENT = (0.0392, 0.0512)       # ventanas del collarín y orificios de aire del tubo (z)
MEDIO = math.radians(35)      # medio ancho angular de cada ventana
LLAVE = Vector((0.200, 0.230, 0.0))               # llave del gas de la mesa
Z_SALIDA = 0.055


def suavizar_por_angulo(ob, grados=40):
    me = ob.data
    formas._suave(me)
    if hasattr(me, "set_sharp_from_angle"):
        me.set_sharp_from_angle(angle=math.radians(grados))
    return ob


def oliva_estriada(nombre, largo, mat, dientes=4, d0=0.0):
    """Oliva estriada a lo largo de +Z local (0 → largo): cuello y dientes de sierra de Ø 7.9 mm."""
    perfil = [(0.0, d0), (0.0052, d0), (0.0052, d0 + 0.0052), (0.0031, d0 + 0.0060)]
    z = d0 + 0.0085
    paso = (largo - 0.0015 - z) / dientes
    for k in range(dientes):
        perfil += [(0.0031, z + k * paso), (R_OLIVA, z + k * paso + 0.0006), (0.0031, z + (k + 1) * paso)]
    perfil += [(0.0031, largo - 0.0006), (0.0024, largo), (0.0, largo)]
    return c.torneado(nombre, perfil, 28, mat, abajo=False, arriba=False)


# ---------------------------------------------------------------- base, entrada de gas y boquilla
def hacer_base():
    perfil = [(0.0, 0.0), (R_BASE - 0.0015, 0.0), (R_BASE, 0.0015), (R_BASE, 0.0038), (0.0375, 0.0066), (0.0250, 0.0102), (0.0135, 0.0136),
              (0.0098, 0.0162), (0.0085, 0.0195), (0.0085, Z_CUBO - 0.0008), (0.0077, Z_CUBO), (0.0, Z_CUBO)]
    b = c.torneado("base", perfil, 64, M["metal"], abajo=False, arriba=False)
    # tres nervios bajos en el domo (silueta y agarre): la base no es un plato liso
    nervios = []
    for k in range(3):
        a = math.radians(90 + 120 * k)
        d = Vector((math.cos(a), math.sin(a), 0))
        nervios.append(c.tubo(f"nervio_{k}", [d * 0.0105 + Vector((0, 0, 0.0150)), d * 0.022 + Vector((0, 0, 0.0108)), d * 0.036 + Vector((0, 0, 0.0066))],
                              [0.0024, 0.0026, 0.0022], M["metal"], lados=10))
    gas = c.grabado("txt_gas", "GAS LP", 0.0042, Matrix.Translation((0, -0.0305, 0.0090)) @ Matrix.Rotation(math.radians(16), 4, "X"), M["grabado_negro"])
    base = c.unir([b] + nervios + [gas], "mechero_base")
    c.parte(base, "mechero_base", 0.0011)

    ol = oliva_estriada("oliva", 0.0375, M["acero"])
    ol.matrix_world = c.hacia((1, 0, 0), (0.0086, 0, Z_OLIVA))
    ol = c.unir([ol], "mechero_entrada_gas")
    c.parte(ol, "mechero_entrada_gas", 0.0006, piv=(0.0086, 0, Z_OLIVA))

    # boquilla (esprea): pieza de latón con su orificio, dentro del arranque del tubo
    esp = c.torneado("esprea", [(0.0, Z_CUBO + 0.0001), (0.0030, Z_CUBO + 0.0001), (0.0030, Z_CUBO + 0.0040), (0.0019, Z_CUBO + 0.0056),
                                (0.0019, Z_CUBO + 0.0078), (0.0008, Z_CUBO + 0.0084), (0.0, Z_CUBO + 0.0084)], 20, M["laton"], abajo=False, arriba=False)
    hoyo = c.torneado("esprea_orificio", [(0.0, Z_CUBO + 0.00848), (0.0005, Z_CUBO + 0.00848)], 10, M["grabado_negro"], abajo=False, arriba=False)
    esp = c.unir([esp, hoyo], "mechero_esprea")
    c.parte(esp, "mechero_esprea", 0.0004, piv=(0, 0, Z_CUBO + 0.0084))
    for n in ("mechero_entrada_gas", "mechero_esprea"):
        c.colgar_de(c.PARTES[n], base)


# ---------------------------------------------------------------- tubo (cañón) con sus orificios de aire
def parche(z0, z1, phi, medio, r):
    n = max(2, round(medio / math.radians(7)))
    q = []
    for k in range(-n, n):
        a0, a1 = phi + medio * k / n, phi + medio * (k + 1) / n
        p0, p1 = (r * math.cos(a0), r * math.sin(a0)), (r * math.cos(a1), r * math.sin(a1))
        q.append(((*p0, z0), (*p1, z0), (*p1, z1), (*p0, z1)))
    return q


def hacer_canon():
    z0 = Z_CUBO + 0.0002
    perfil = [(R_TUBO, z0), (R_TUBO, ALTO - 0.0006), (R_TUBO - 0.0003, ALTO), (RI_TUBO + 0.0002, ALTO), (RI_TUBO, ALTO - 0.0006),
              (RI_TUBO, z0), (R_TUBO, z0)]
    tubo = c.torneado("canon", perfil, 48, M["cromo"], abajo=False, arriba=False)
    suavizar_por_angulo(tubo)
    # orificios de aire: dos, opuestos, al frente y atrás (dibujados oscuros; se ven por las ventanas del collarín)
    quads = parche(VENT[0], VENT[1], math.radians(-90), MEDIO, R_TUBO + 0.00008) + parche(VENT[0], VENT[1], math.radians(90), MEDIO, R_TUBO + 0.00008)
    hoyos = c.cuadros("orificios_aire", quads, M["grabado_negro"])
    cn = c.unir([tubo, hoyos], "mechero_canon")
    c.parte(cn, "mechero_canon", 0.0008, piv=(0, 0, z0))


# ---------------------------------------------------------------- collarín: manga con dos ventanas reales
def manga_ventanas(nombre, ri, ro, z0, z1, ventanas, mat, na=72):
    """Manga (tubo de pared gruesa) con ventanas rectangulares recortadas: [(phi_centro, medio_angulo, za, zb)]."""
    zs = sorted({z0, z1, *[v[2] for v in ventanas], *[v[3] for v in ventanas]})
    paso = 2 * math.pi / na

    def hueco(i, j):
        if j < 0 or j >= len(zs) - 1:
            return False
        a, z = (i % na + 0.5) * paso, (zs[j] + zs[j + 1]) / 2
        for phi, medio, za, zb in ventanas:
            d = (a - phi + math.pi) % (2 * math.pi) - math.pi
            if abs(d) < medio and za < z < zb:
                return True
        return False

    bm = bmesh.new()
    fuera = [[bm.verts.new((ro * math.cos(i * paso), ro * math.sin(i * paso), z)) for z in zs] for i in range(na)]
    dentro = [[bm.verts.new((ri * math.cos(i * paso), ri * math.sin(i * paso), z)) for z in zs] for i in range(na)]
    for i in range(na):
        k = (i + 1) % na
        for j in range(len(zs) - 1):
            if hueco(i, j):
                continue
            bm.faces.new((fuera[i][j], fuera[k][j], fuera[k][j + 1], fuera[i][j + 1]))
            bm.faces.new((dentro[i][j], dentro[i][j + 1], dentro[k][j + 1], dentro[k][j]))
            if hueco(i - 1, j):
                bm.faces.new((fuera[i][j], fuera[i][j + 1], dentro[i][j + 1], dentro[i][j]))
            if hueco(i + 1, j):
                bm.faces.new((fuera[k][j], dentro[k][j], dentro[k][j + 1], fuera[k][j + 1]))
            if hueco(i, j - 1) or j == 0:
                bm.faces.new((fuera[i][j], dentro[i][j], dentro[k][j], fuera[k][j]))
            if hueco(i, j + 1) or j == len(zs) - 2:
                bm.faces.new((fuera[i][j + 1], fuera[k][j + 1], dentro[k][j + 1], dentro[i][j + 1]))
    return suavizar_por_angulo(c.malla(nombre, bm, mat))


def hacer_collarin():
    ri, ro = R_TUBO + 0.0004, R_TUBO + 0.0024
    # cerrado en el .glb: las ventanas quedan a los lados (±X), a 90° de los orificios del tubo (frente y atrás)
    manga = manga_ventanas("collarin", ri, ro, COL[0], COL[1], [(0.0, MEDIO, *VENT), (math.pi, MEDIO, *VENT)], M["acero"])
    # dos cordones moleteados (arriba y abajo) para agarrarlo
    cordones = []
    for z in (COL[0] + 0.0022, COL[1] - 0.0022):
        cordones.append(formas.toro("cordon", ro + 0.0002, 0.0011, (0, 0, z), M["acero"], n=48, m=10))
    col = c.unir([manga] + cordones, "mechero_collarin")
    c.parte(col, "mechero_collarin", 0.0007, piv=(0, 0, COL[0]))
    c.colgar_de(col, c.PARTES["mechero_canon"])


# ---------------------------------------------------------------- flamas (origen en la boca del tubo)
def hacer_flamas():
    z = ALTO + 0.0002
    defs = {
        "mechero_flama_azul": ("flama_azul", [(0.0046, 0.0), (0.0062, 0.006), (0.0075, 0.018), (0.0072, 0.035), (0.0052, 0.055), (0.0025, 0.072), (0.0, 0.082)], 0.0),
        "mechero_flama_cono": ("flama_cono", [(0.0040, 0.0004), (0.0038, 0.008), (0.0029, 0.018), (0.0014, 0.027), (0.0, 0.032)], 0.0),
        "mechero_flama_amarilla": ("flama_amarilla", [(0.0046, 0.0), (0.0078, 0.008), (0.0105, 0.028), (0.0098, 0.055), (0.0066, 0.085), (0.0029, 0.108), (0.0, 0.122)], 0.0045),
    }
    for nombre, (mat, perfil, ladeo) in defs.items():
        fino = []                                             # perfil suavizado (silueta de gota, sin quiebres)
        pts = c.catmull([(r, h, 0) for r, h in perfil], 4)
        fino = [(max(p.x, 0.0), p.y) for p in pts]
        ob = c.torneado(nombre, fino, 32, M[mat], abajo=False, arriba=False)
        alto = perfil[-1][1]
        for v in ob.data.vertices:                            # la luminosa se ladea y ondula un poco (no es un cono perfecto)
            t = v.co.z / alto
            v.co.x += ladeo * t * t + ladeo * 0.35 * math.sin(t * 7.0) * t
            v.co.y += ladeo * 0.3 * math.sin(t * 5.0 + 1.0) * t
        ob.matrix_world = Matrix.Translation((0, 0, z))
        f = c.unir([ob], nombre)
        f.visible_shadow = False
        c.parte(f, nombre, None, piv=(0, 0, z))
        c.colgar_de(f, c.PARTES["mechero_canon"])


# ---------------------------------------------------------------- manguera hueca (entra en las dos olivas)
def hacer_manguera():
    ro, ri = 0.0064, 0.0045
    ctrl = [(0.019, 0.0, Z_OLIVA), (0.052, 0.0, Z_OLIVA), (0.088, 0.004, 0.0150), (0.120, 0.030, 0.0070), (0.150, 0.075, 0.0066),
            (0.180, 0.118, 0.0120), (0.195, 0.148, 0.0320), (LLAVE.x, 0.166, 0.0480), (LLAVE.x, 0.178, Z_SALIDA - 0.0005),
            (LLAVE.x, 0.186, Z_SALIDA), (LLAVE.x, 0.2105, Z_SALIDA)]
    pasos = 7
    ruta = c.catmull(ctrl, pasos)
    # tramos rectos exactos sobre las olivas (primer y último tramo)
    for k in range(pasos + 1):
        ruta[k] = Vector(ctrl[0]).lerp(Vector(ctrl[1]), k / pasos)
        ruta[len(ruta) - 1 - k] = Vector(ctrl[-1]).lerp(Vector(ctrl[-2]), k / pasos)
    bm = bmesh.new()
    fuera = formas.tubo(bm, ruta, [ro] * len(ruta), lados=14, tapa=False)
    dentro = formas.tubo(bm, ruta, [ri] * len(ruta), lados=14, tapa=False)
    for a, b in ((fuera[0], dentro[0]), (fuera[-1], dentro[-1])):
        for k in range(14):
            j = (k + 1) % 14
            bm.faces.new((a[k], a[j], b[j], b[k]))
    man = c.malla("manguera", bm, M["manguera"])
    man = c.unir([man], "mechero_manguera")
    c.parte(man, "mechero_manguera", 0.0008, piv=ctrl[0])


# ---------------------------------------------------------------- llave del gas de la mesa (un cuarto de vuelta)
def hacer_llave():
    x, y = LLAVE.x, LLAVE.y
    cuerpo = c.torneado("llave_cuerpo", [(0.0, 0.0), (0.0170, 0.0), (0.0170, 0.0030), (0.0150, 0.0048), (0.0085, 0.0058), (0.0080, 0.0400),
                                         (0.0105, 0.0440), (0.0125, 0.0500), (0.0125, 0.0600), (0.0105, 0.0660), (0.0060, 0.0690),
                                         (0.0060, 0.0718), (0.0, 0.0718)], 40, M["metal"], abajo=False, arriba=False,
                        marco=Matrix.Translation((x, y, 0)))
    sal = oliva_estriada("llave_salida", 0.0400, M["acero"], d0=0.0118)
    sal.matrix_world = c.hacia((0, -1, 0), (x, y, Z_SALIDA))
    ll = c.unir([cuerpo, sal], "mechero_llave_gas")
    c.parte(ll, "mechero_llave_gas", 0.0010, piv=(x, y, 0))
    # palanca coral: cruzada respecto a la salida = cerrada (así va en el .glb); gira 90° para abrir
    eje = c.torneado("palanca_eje", [(0.0, 0.0720), (0.0072, 0.0720), (0.0078, 0.0735), (0.0078, 0.0790), (0.0066, 0.0802), (0.0, 0.0802)], 24,
                     M["coral"], abajo=False, arriba=False, marco=Matrix.Translation((x, y, 0)))
    mango = c.caja("palanca_mango", (0.046, 0.0105, 0.0062), (x + 0.0215, y, 0.0762), M["coral"], bisel=0.3)
    pal = c.unir([eje, mango], "mechero_llave_palanca")
    c.parte(pal, "mechero_llave_palanca", 0.0008, piv=(x, y, 0.0720))
    c.colgar_de(pal, ll)


# ---------------------------------------------------------------- armar
hacer_base()
hacer_canon()
hacer_collarin()
hacer_flamas()
hacer_manguera()
hacer_llave()

P = c.PARTES
c.choques(permitidos=[("mechero_flama_azul", "mechero_flama_amarilla"), ("mechero_flama_cono", "mechero_flama_amarilla"),
                      ("mechero_base", "mechero_esprea"), ("mechero_base", "mechero_entrada_gas")])
raiz, heroe, cuenta = c.armar("mechero")
mesa = c.mesa()
FLAMAS = ("mechero_flama_azul", "mechero_flama_cono", "mechero_flama_amarilla")


def pose(collarin, llave, visibles):
    P["mechero_collarin"].rotation_euler.z = math.radians(collarin)
    P["mechero_llave_palanca"].rotation_euler.z = math.radians(llave)
    for n in FLAMAS:
        P[n].hide_render = n not in visibles
    bpy.context.view_layer.update()


def marca(p):
    me = bpy.data.meshes.new("marca")
    me.from_pydata([p, p, p], [], [(0, 1, 2)])
    ob = bpy.data.objects.new("marca", me)
    c.sc.collection.objects.link(ob)
    ob.hide_render = True
    return ob


cuerpo = [P[n] for n in ("mechero_base", "mechero_canon", "mechero_collarin", "mechero_entrada_gas")]
# flama azul: collarín abierto (90°) y llave abierta (palanca en línea con la salida)
pose(90, 90, FLAMAS[:2])
c.render(heroe, os.path.join(CAPTURAS, "isometrico.jpg"), 1300, c.revision.DIR_TALLER)
c.render(heroe, os.path.join(CAPTURAS, "isometrico-400.jpg"), 400, c.revision.DIR_TALLER)
c.render(cuerpo + [P["mechero_flama_azul"]], os.path.join(CAPTURAS, "frente.jpg"), 700, (0.0, -1.0, 0.10))
c.render([P["mechero_collarin"], marca((0.05, 0, 0.012)), marca((-0.02, 0, 0.07))], os.path.join(CAPTURAS, "cerca-collarin-abierto.jpg"), 1100, (0.25, -1.0, 0.30))
c.render([P["mechero_flama_azul"], marca((0, 0, 0.125))], os.path.join(CAPTURAS, "cerca-flama-azul.jpg"), 500, (0.0, -1.0, 0.05))
c.render([P["mechero_llave_gas"], P["mechero_llave_palanca"]], os.path.join(CAPTURAS, "cerca-llave-abierta.jpg"), 800, (0.8, -1.0, 0.7))
# flama luminosa: collarín cerrado
pose(0, 90, FLAMAS[2:])
c.render(cuerpo + [P["mechero_flama_amarilla"]], os.path.join(CAPTURAS, "frente-flama-amarilla.jpg"), 700, (0.0, -1.0, 0.10))
c.render([P["mechero_collarin"], marca((0.05, 0, 0.012)), marca((-0.02, 0, 0.07))], os.path.join(CAPTURAS, "cerca-collarin-cerrado.jpg"), 1100, (0.25, -1.0, 0.30))
# apagado (estado del .glb): collarín cerrado, llave cerrada; para la silueta y la portada, sin flama
pose(0, 0, ())
c.render(heroe, os.path.join(CAPTURAS, "apagado.jpg"), 1100, (0.45, -1.0, 0.55))
c.revision.render_silueta(cuerpo, [mesa] + [P[n] for n in FLAMAS], os.path.join(CAPTURAS, "silueta-400.png"), 400)
c.portada(heroe, [mesa], os.path.join(CARPETA, "portada.webp"), alto=1200)
for n in FLAMAS:
    P[n].hide_render = False
c.informe(cuenta, heroe)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "mechero-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "mechero.glb"))
