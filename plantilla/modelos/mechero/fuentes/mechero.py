"""Mechero de Bunsen sencillo, con collarín regulador de aire (referencia: Humboldt H-5835, gas LP), en NPR del taller.

Datos (../datos.json; de nivel «fragmento», por confirmar): 137 mm de alto, tubo de Ø 11 mm, oliva estriada de
7.9 mm, base niquelada. Estimado: base de Ø 80 mm, tubo de Ø interior 9 mm, collarín de 20 mm con dos ventanas
opuestas. Incluye la manguera de látex, la llave del gas de la mesa (cuatro tornillos en su brida) y la caja de
cerillos con un cerillo encima (el Guíame de mechero.json enciende con cerillo). Logo «amoxtli» bajo «GAS LP» (estándar §14).

Mundo: Z arriba, usuario en −Y, eje del tubo en x = y = 0, entrada de gas hacia +X, base en z = 0.
Partes `mechero_*`. Estado del .glb: collarín cerrado (0°), llave cerrada (palanca cruzada) y las tres flamas
presentes (la página las oculta al arrancar y las escala): azul = cono externo + cono interno; amarilla = luminosa.

    bash ../../balanza/fuentes/exportar.sh mechero             (mechero.glb, el de la página)
    bash ../../balanza/fuentes/exportar-niveles.sh mechero     (ligera, alta y deluxe: docs/fidelidad/mechero-deluxe.md)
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
# niveles de Tlahcuilo, como en balanza.py: NIVEL=ligera|alta|deluxe → -- <salida.glb> <trabajo.blend>. Sin NIVEL: mechero.glb
NIVEL = os.environ.get("NIVEL", "")
ARGS = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
REDONDEO = {"ligera": 0.6, "deluxe": 1.6}.get(NIVEL, 1.0)


def torneado(nombre, perfil, lados, *a, **k):
    """c.torneado con los lados del nivel (las piezas de pocos lados no cambian)."""
    return c.torneado(nombre, perfil, lados if lados < 16 else round(lados * REDONDEO), *a, **k)


c.iniciar()
M = c.M


def flama(nombre, hx, alfa, fuerza=1.0):
    """Flama: emisión plana translúcida. Tipo nuevo para el kit («flama»: aditiva y animada); hoy npr.js la pinta opaca."""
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
    return c._extras(m, "flama", hx)


M["manguera"] = c.toon("latex_ambar", "D2A662", papel=0.0, giro_sombra=0.04, sat_sombra=1.05, sombra=0.66)   # hule látex de laboratorio
M["laton"] = c.toon("laton", "C9A227", papel=0.0)
M["flama_azul"] = flama("flama_azul", "4F8DFF", 0.34)
M["flama_cono"] = flama("flama_cono", "B4FFF4", 0.95, fuerza=1.5)
M["flama_cono_filo"] = flama("flama_cono_filo", "2E6BE6", 0.55)
M["flama_amarilla"] = flama("flama_amarilla", "FFAE2B", 0.80, fuerza=1.25)
M["flama_nucleo"] = flama("flama_nucleo", "FFF2A6", 0.95, fuerza=1.7)
if NIVEL:   # colores de la ficha (docs/fidelidad/mechero-deluxe.md): base niquelada, tubo de aluminio. Bandas
    # neutras en lo torneado; en los cilindros verticales (tubo y collarín) no: dependen de la altura del reflejo, que ahí
    # es la misma en toda la pieza, y salían de un solo gris; van en tono pintado, gris parejo (sin virar a lavanda)
    M["metal"] = c.metal("zinc_niquelado", 0.6, "D6D2C8")
    M["acero"] = c.metal("acero_neutro", 0.30, "9B9B98")
    M["cromo"] = c.toon("aluminio_tubo", "CBCCCA", papel=0.0)
    M["collarin"] = c.toon("collarin_niquelado", "B9B8B3", papel=0.0)
    M["moleteado"] = c.toon("collarin_moleteado", "B9B8B3", papel=0.0)
    for clave in ("cromo", "collarin", "moleteado"):
        M[clave]["cv_parejo"], M[clave]["cv_temblor"] = 1, 0.015
    M["moleteado"]["cv_moleteado"] = 1
    for clave, pos, gris in (("metal", [0.0, 0.42, 0.52, 0.60, 0.72, 0.86], [0.34, 0.20, 0.92, 0.40, 0.72, 0.58]),
                             ("acero", [0.0, 0.42, 0.51, 0.58, 0.70, 0.82], [0.32, 0.14, 0.95, 0.28, 0.80, 0.45])):
        M[clave]["cv_bandas_pos"], M[clave]["cv_bandas_gris"] = pos, gris
    M["grabado_crema"] = c.plano("grabado_gris_oscuro", "55585F")            # «amoxtli» que se lea sobre el níquel
    for clave, op in (("flama_azul", 0.34), ("flama_cono", 0.95), ("flama_cono_filo", 0.55), ("flama_amarilla", 0.80), ("flama_nucleo", 0.95)):
        M[clave]["cv_opacidad"] = op

# ---------------------------------------------------------------- medidas
ALTO = 0.137                  # dato (fragmento)
R_TUBO, RI_TUBO = 0.00625, 0.0051        # Ø 12.5 mm y Ø interior 10.2 mm, estimados (verificar): con el Ø 11 del dato (fragmento)
#                                           el tubo se veía delgado contra las fotos (docs/fidelidad.md)
R_BASE = 0.045                # estimado (Ø 90 mm): base ancha y pedestal alto, como los mecheros escolares
if NIVEL:                     # medidas de la ficha: tubo Ø 11 (dato F0); base Ø 85 (Eisco CH0088ELP, equivalente; fragmento)
    R_TUBO, RI_TUBO, R_BASE = 0.0055, 0.0045, 0.0425
Z_CUBO = 0.034                # tapa del cubo de la base: ahí asientan el tubo y el collarín (antes 0.046: el tubo se veía corto;
#                               ahora mide 103 mm y el alto total sigue en 137 mm, dato)
Z_OLIVA = 0.0280
R_OLIVA = 0.00395             # Ø 7.9 mm (dato)
COL = (Z_CUBO + 0.0004, Z_CUBO + 0.0204)          # collarín: 20 mm
VENT = (Z_CUBO + 0.0052, Z_CUBO + 0.0172)       # ventanas del collarín y orificios de aire del tubo (z)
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
    return torneado(nombre, perfil, 28, mat, abajo=False, arriba=False)


def en_domo(nombre, cuerpo, alto, r0, mat, sep=0.0002):
    """Texto al frente del domo de la base, envuelto en su cono (de la orilla R_BASE − 3 mm a r = 28 mm), a `sep` de la cara."""
    r1, z1 = R_BASE - 0.0030, 0.0072
    m = (0.0118 - z1) / (r1 - 0.0280)
    cosa = 1 / math.hypot(1, m)
    me = c.texto_malla(cuerpo, alto, mat)
    for v in me.vertices:
        r_, a = r0 - v.co.y * cosa, math.radians(-90) + v.co.x / r0
        z = z1 + (r1 - r_) * m
        r_, z = r_ + sep * m * cosa, z + sep * cosa
        v.co = (r_ * math.cos(a), r_ * math.sin(a), z)
    ob = bpy.data.objects.new(nombre, me)
    c.sc.collection.objects.link(ob)
    return ob


# ---------------------------------------------------------------- base, entrada de gas y boquilla
def hacer_base():
    perfil = [(0.0, 0.0), (R_BASE - 0.0015, 0.0), (R_BASE, 0.0015), (R_BASE, 0.0042), (R_BASE - 0.0030, 0.0072), (0.0280, 0.0118), (0.0165, 0.0160),
              (0.0120, 0.0200), (0.0100, 0.0250), (0.0095, Z_CUBO - 0.0010), (0.0087, Z_CUBO), (0.0, Z_CUBO)]
    b = torneado("base", perfil, 64, M["metal"], abajo=False, arriba=False)
    # tres nervios bajos en el domo (silueta y agarre): la base no es un plato liso
    nervios = []
    for k in range(3):
        a = math.radians(90 + 120 * k)
        d = Vector((math.cos(a), math.sin(a), 0))
        nervios.append(c.tubo(f"nervio_{k}", [d * 0.0125 + Vector((0, 0, 0.0185)), d * 0.026 + Vector((0, 0, 0.0124)), d * (R_BASE - 0.004) + Vector((0, 0, 0.0074))],
                              [0.0026, 0.0028, 0.0023], M["metal"], lados=10))
    gas = c.grabado("txt_gas", "GAS LP", 0.0044, Matrix.Translation((0, -0.0345, 0.0101)) @ Matrix.Rotation(math.radians(18), 4, "X"), M["grabado_negro"])
    # §14: logo de la familia, abajo de «GAS LP», en la misma pendiente del domo
    marca_logo = c.logo(None, 0.0034, Matrix.Translation((0, -0.0395, 0.0084)) @ Matrix.Rotation(math.radians(18), 4, "X"))
    if NIVEL:                                             # pegados al domo: planos, sus puntas quedaban 0.3 mm en el aire
        for o in (gas, marca_logo):
            bpy.data.objects.remove(o)
        gas = en_domo("txt_gas", "GAS LP", 0.0044, 0.0322, M["grabado_negro"])
        marca_logo = en_domo("logo", "amoxtli", 0.0034, 0.0370, M["grabado_crema"])
    gas = c.unir([gas, marca_logo], "txt_gas")
    base = c.unir([b] + nervios + [gas], "mechero_base")
    c.parte(base, "mechero_base", 0.0011)

    ol = oliva_estriada("oliva", 0.0375, M["acero"])
    ol.matrix_world = c.hacia((1, 0, 0), (0.0100, 0, Z_OLIVA))
    ol = c.unir([ol], "mechero_entrada_gas")
    c.parte(ol, "mechero_entrada_gas", 0.0006, piv=(0.0100, 0, Z_OLIVA))

    # boquilla (esprea): pieza de latón con su orificio, dentro del arranque del tubo
    esp = torneado("esprea", [(0.0, Z_CUBO + 0.0001), (0.0030, Z_CUBO + 0.0001), (0.0030, Z_CUBO + 0.0040), (0.0019, Z_CUBO + 0.0056),
                                (0.0019, Z_CUBO + 0.0078), (0.0008, Z_CUBO + 0.0084), (0.0, Z_CUBO + 0.0084)], 20, M["laton"], abajo=False, arriba=False)
    hoyo = torneado("esprea_orificio", [(0.0, Z_CUBO + 0.00848), (0.0005, Z_CUBO + 0.00848)], 10, M["grabado_negro"], abajo=False, arriba=False)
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
    if NIVEL:                                             # orificios de aire de verdad: por ellos se ve la esprea
        tubo = manga_ventanas("canon", RI_TUBO, R_TUBO, z0, ALTO - 0.0008, [(s * math.pi / 2, MEDIO, *VENT) for s in (-1, 1)], M["cromo"])
        boca = torneado("canon_boca", [(R_TUBO, ALTO - 0.0008), (R_TUBO - 0.0003, ALTO), (RI_TUBO + 0.0002, ALTO), (RI_TUBO, ALTO - 0.0008)],
                        72, M["cromo"], abajo=False, arriba=False)
        cn = c.unir([tubo, boca], "mechero_canon")
        c.parte(cn, "mechero_canon", 0.0008, piv=(0, 0, z0))
        return
    perfil = [(R_TUBO, z0), (R_TUBO, ALTO - 0.0006), (R_TUBO - 0.0003, ALTO), (RI_TUBO + 0.0002, ALTO), (RI_TUBO, ALTO - 0.0006),
              (RI_TUBO, z0), (R_TUBO, z0)]
    tubo = torneado("canon", perfil, 48, M["cromo"], abajo=False, arriba=False)
    suavizar_por_angulo(tubo)
    # orificios de aire: dos, opuestos, al frente y atrás (dibujados oscuros; se ven por las ventanas del collarín)
    quads = parche(VENT[0], VENT[1], math.radians(-90), MEDIO, R_TUBO + 0.00008) + parche(VENT[0], VENT[1], math.radians(90), MEDIO, R_TUBO + 0.00008)
    hoyos = c.cuadros("orificios_aire", quads, M["grabado_negro"])
    cn = c.unir([tubo, hoyos], "mechero_canon")
    c.parte(cn, "mechero_canon", 0.0008, piv=(0, 0, z0))


# ---------------------------------------------------------------- collarín: manga con dos ventanas reales
def manga_ventanas(nombre, ri, ro, z0, z1, ventanas, mat, na=72):
    """Manga (tubo de pared gruesa) con ventanas rectangulares recortadas: [(phi_centro, medio_angulo, za, zb)]."""
    na = 4 * round(na * REDONDEO / 4)                     # múltiplo de 4: las ventanas quedan centradas en los ejes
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


def anillo_moleteado(nombre, ri, ro, z0, z1, dientes):
    """Anillo con crestas rectas de verdad para los dedos (caras planas, cv_moleteado), en los tres niveles."""
    bm = bmesh.new()
    n = 2 * dientes
    ang = [2 * math.pi * k / n for k in range(n)]
    aro = lambda r, z: [bm.verts.new((q * math.cos(a), q * math.sin(a), z)) for q, a in zip(r, ang)]
    fuera = [ro if k % 2 else ro - 0.0005 for k in range(n)]
    a, b, d, e = aro([ri] * n, z0), aro(fuera, z0), aro(fuera, z1), aro([ri] * n, z1)
    for k in range(n):
        j = (k + 1) % n
        for p, q in ((a, b), (b, d), (d, e)):
            bm.faces.new((p[k], p[j], q[j], q[k]))
    return c.malla(nombre, bm, M["moleteado"], suave=False)


def hacer_collarin():
    ri, ro = R_TUBO + 0.0004, R_TUBO + 0.0038
    # cerrado en el .glb: las ventanas quedan a los lados (±X), a 90° de los orificios del tubo (frente y atrás)
    manga = manga_ventanas("collarin", ri, ro, COL[0], COL[1], [(0.0, MEDIO, *VENT), (math.pi, MEDIO, *VENT)], M["collarin" if NIVEL else "acero"])
    # dos cordones moleteados (arriba y abajo) para agarrarlo
    cordones = []
    for z in (COL[0] + 0.0022, COL[1] - 0.0022):
        cordones.append(formas.toro("cordon", ro + 0.0002, 0.0011, (0, 0, z), M["acero"], n=48, m=10))
    if NIVEL:
        for o in cordones:
            bpy.data.objects.remove(o)
        cordones = [anillo_moleteado(f"cordon_{k}", ro - 0.0002, ro + 0.0011, za, zb, 48)   # las mismas crestas en los tres: con menos se notaba el cambio
                    for k, (za, zb) in enumerate(((COL[0] + 0.0004, COL[0] + 0.0044), (COL[1] - 0.0026, COL[1] - 0.0004)))]
    col = c.unir([manga] + cordones, "mechero_collarin")
    c.parte(col, "mechero_collarin", 0.0007, piv=(0, 0, COL[0]))
    c.colgar_de(col, c.PARTES["mechero_canon"])


# ---------------------------------------------------------------- flamas (origen en la boca del tubo)
def gota(nombre, perfil, mat, lados=32):
    """Sólido de revolución con el perfil suavizado (silueta de gota, sin quiebres)."""
    pts = c.catmull([(r, h, 0) for r, h in perfil], 5)
    return torneado(nombre, [(max(p.x, 0.0), p.y) for p in pts], lados, M[mat], abajo=False, arriba=False)


def ondular(ob, alto, ladeo, ondas, fase=0.0):
    """Lengua de fuego: se ladea y serpentea más hacia la punta (la base sigue centrada en la boca)."""
    for v in ob.data.vertices:
        t = max(0.0, v.co.z / alto)
        v.co.x += ladeo * (0.55 * t * t + 0.75 * math.sin(t * ondas + fase) * t ** 1.3)
        v.co.y += ladeo * 0.45 * math.sin(t * ondas * 0.8 + 1.3 + fase) * t ** 1.3


def hacer_flamas():
    z = ALTO + 0.0002
    rb = RI_TUBO + 0.0001
    # AZUL (con aire): corta y recta; cono externo tenue y cono interno brillante, bien marcado
    azul = gota("fa", [(rb, 0.0), (rb + 0.0016, 0.005), (rb + 0.0026, 0.015), (rb + 0.0020, 0.030), (rb * 0.72, 0.045), (rb * 0.30, 0.056), (0.0, 0.062)], "flama_azul")
    cono = gota("fc", [(rb - 0.0006, 0.0004), (rb - 0.0008, 0.006), (rb * 0.66, 0.014), (rb * 0.30, 0.022), (0.0, 0.027)], "flama_cono")
    filo = gota("fcf", [(rb - 0.0002, 0.0002), (rb - 0.0004, 0.006), (rb * 0.75, 0.0148), (rb * 0.36, 0.0234), (0.0, 0.0290)], "flama_cono_filo")
    # AMARILLA (sin aire): alta, ondulada y luminosa; núcleo claro dentro de la lengua naranja
    ALT = 0.150
    ama = gota("fy", [(rb, 0.0), (rb + 0.0030, 0.008), (rb + 0.0068, 0.030), (rb + 0.0072, 0.060), (rb + 0.0048, 0.095), (rb * 0.62, 0.125), (rb * 0.22, 0.142), (0.0, ALT)],
               "flama_amarilla", lados=36)
    nuc = gota("fyn", [(rb - 0.0010, 0.0006), (rb + 0.0008, 0.010), (rb + 0.0030, 0.032), (rb + 0.0030, 0.058), (rb * 0.72, 0.086), (rb * 0.26, 0.104), (0.0, 0.114)],
               "flama_nucleo", lados=28)
    for o in (ama, nuc):
        ondular(o, ALT, 0.0085, 8.5)
    grupos = {"mechero_flama_azul": [azul], "mechero_flama_cono": [cono, filo], "mechero_flama_amarilla": [ama, nuc]}
    for nombre, obs in grupos.items():
        for o in obs:
            o.matrix_world = Matrix.Translation((0, 0, z))
        f = c.unir(obs, nombre)
        f.visible_shadow = False
        c.parte(f, nombre, None, piv=(0, 0, z))
        c.colgar_de(f, c.PARTES["mechero_canon"])


# ---------------------------------------------------------------- manguera hueca (entra en las dos olivas)
def hermite(ctrl, d0, d1, paso=0.0005):
    """Curva suave por los puntos; en los dos primeros y los dos últimos la tangente es d0 / d1 (recta sobre las olivas, sin quiebre)."""
    P = [Vector(p) for p in ctrl]
    n = len(P)
    T = []
    for i in range(n):
        largo = (P[min(i + 1, n - 1)] - P[max(i - 1, 0)]).length / (2 if 0 < i < n - 1 else 1)
        T.append(Vector(d0).normalized() * largo if i <= 1 else Vector(d1).normalized() * largo if i >= n - 2 else (P[i + 1] - P[i - 1]) / 2)
    out = []
    for i in range(n - 1):
        a, b, ta, tb = P[i], P[i + 1], T[i], T[i + 1]
        m = max(2, int((b - a).length / paso))
        for k in range(m):
            t = k / m
            out.append((2 * t ** 3 - 3 * t * t + 1) * a + (t ** 3 - 2 * t * t + t) * ta + (-2 * t ** 3 + 3 * t * t) * b + (t ** 3 - t * t) * tb)
    out.append(P[-1])
    return out


def por_largo(ruta, paso):
    """Remuestrea la ruta a pasos iguales de arco; devuelve (puntos, s de cada uno)."""
    s = [0.0]
    for p, q in zip(ruta, ruta[1:]):
        s.append(s[-1] + (q - p).length)
    out, ss, j = [], [], 0
    k = 0
    while k * paso <= s[-1] + 1e-9:
        x = min(k * paso, s[-1])
        while j < len(s) - 2 and s[j + 1] < x:
            j += 1
        u = (x - s[j]) / max(1e-9, s[j + 1] - s[j])
        out.append(ruta[j].lerp(ruta[j + 1], u))
        ss.append(x)
        k += 1
    if s[-1] - ss[-1] > paso * 0.3:
        out.append(ruta[-1].copy()); ss.append(s[-1])
    else:
        out[-1] = ruta[-1].copy(); ss[-1] = s[-1]
    return out, ss


def hacer_manguera():
    """15 dic (manos holograma, parte 2): hule estriado, curva suave sin tramos rectos fuera de las olivas, abrazadera de
    tornillo sinfín en cada boquilla y una grieta de verdad (hendidura con los labios abiertos) como nodo aparte que la
    página muestra solo si la manguera está agrietada."""
    ro, ri, estria, paso_e, lados = 0.0064, 0.0045, 0.00028, 0.0040, 16
    ctrl = [(0.0205, 0.0, Z_OLIVA), (0.054, 0.0, Z_OLIVA), (0.090, 0.004, 0.0170), (0.120, 0.030, 0.0070), (0.150, 0.075, 0.0066),
            (0.180, 0.118, 0.0120), (0.195, 0.148, 0.0320), (LLAVE.x, 0.166, 0.0480), (LLAVE.x, 0.186, Z_SALIDA), (LLAVE.x, 0.2105, Z_SALIDA)]
    por_estria = 4
    if NIVEL == "ligera":
        lados = 12                                        # con dos anillos por estría se veía lisa
    ruta, s = por_largo(hermite(ctrl, (1, 0, 0), (0, 1, 0)), paso_e / por_estria)
    L = s[-1]
    # estrías: una cresta cada 4 mm (cuatro anillos por estría); lisa en los 3 mm de cada punta (el corte del hule)
    radios = [ro + (estria * (0.5 - 0.5 * math.cos(2 * math.pi * x / paso_e)) if 0.003 < x < L - 0.003 else 0.0) for x in s]
    bm = bmesh.new()
    fuera = formas.tubo(bm, ruta, radios, lados=lados, tapa=False)
    adentro = ruta[::8] + ([ruta[-1]] if (len(ruta) - 1) % 8 else [])
    dentro = formas.tubo(bm, adentro, [ri] * len(adentro), lados=lados, tapa=False)
    for a, b in ((fuera[0], dentro[0]), (fuera[-1], dentro[-1])):
        for k in range(lados):
            j = (k + 1) % lados
            bm.faces.new((a[k], a[j], b[j], b[k]))
    man = c.malla("manguera", bm, M["manguera"])
    # abrazaderas: banda de acero sobre cada oliva con la cajita del tornillo arriba
    piezas = [man]
    for i, x in ((0, 0.010), (1, L - 0.009)):
        j = min(range(len(s)), key=lambda k: abs(s[k] - x))
        p, t = ruta[j], (ruta[min(j + 1, len(ruta) - 1)] - ruta[max(j - 1, 0)]).normalized()
        banda = formas.toro(f"abrazadera_{i}", ro + estria + 0.0005, 0.0006, (0, 0, 0), M["acero"], n=32, m=8)
        banda.matrix_world = c.hacia(t, p) @ Matrix.Diagonal((1, 1, 4.5, 1))
        arriba = Vector((0, 0, 1))
        med = (0.0055, 0.0042, 0.0032) if abs(t.x) > abs(t.y) else (0.0042, 0.0055, 0.0032)
        cajita = c.caja(f"abrazadera_caja_{i}", med, p + arriba * (ro + estria + 0.0016), M["acero"], bisel=0.25, seg=2)
        lado = t.cross(arriba).normalized()
        tor = c.tornillo(f"abrazadera_tornillo_{i}", p + arriba * (ro + estria + 0.0016) + lado * 0.0029, lado, r=0.0012)
        piezas += [banda, cajita, *tor]
    man = c.unir(piezas, "mechero_manguera")
    c.parte(man, "mechero_manguera", 0.0008, piv=ctrl[0])
    # la grieta: cruzada, en la cara de arriba del primer tramo curvo; hendidura oscura con dos labios de hule levantados
    xg = 0.062
    j = min(range(len(s)), key=lambda k: abs(s[k] - xg))
    p, t = ruta[j], (ruta[j + 1] - ruta[j - 1]).normalized()
    nz = (Vector((0, 0, 1)) - t * t.z).normalized()
    bz = t.cross(nz).normalized()
    R0 = ro + estria + 0.00008
    fondo, labios = bmesh.new(), bmesh.new()
    filas = []
    N, MAX = 15, math.radians(62)
    for k in range(N):
        f = -1 + 2 * k / (N - 1)
        phi = f * MAX
        d = nz * math.cos(phi) + bz * math.sin(phi)
        g = 0.00085 * (1 - f * f) ** 0.8 + 0.00004          # medio ancho de la abertura
        jag = 0.00022 * math.sin(7.3 * f + 0.6) + 0.00010 * math.sin(17.0 * f)   # el borde no es recto
        filas.append([p + t * (jag + sg * w) + d * (R0 + h) for sg, w, h in
                      ((-1, g + 0.0011, -0.00002), (-1, g, 0.00042), (-1, g * 0.35, 0.00002), (1, g * 0.35, 0.00002), (1, g, 0.00042), (1, g + 0.0011, -0.00002))])
    for bm_, cols in ((labios, (0, 4)), (fondo, (1, 2, 3))):
        vs = [[bm_.verts.new(q) for q in fila] for fila in filas]
        for a, b in zip(vs, vs[1:]):
            for col in cols:
                bm_.faces.new((a[col], a[col + 1], b[col + 1], b[col]))
    gri = c.unir([c.malla("grieta_fondo", fondo, M["negro"], suave=False), c.malla("grieta_labios", labios, M["manguera"])], "mechero_manguera_grieta")
    c.parte(gri, "mechero_manguera_grieta", 0.0003, piv=p)
    c.colgar_de(gri, c.PARTES["mechero_manguera"])


# ---------------------------------------------------------------- llave del gas de la mesa (un cuarto de vuelta)
def hacer_llave():
    x, y = LLAVE.x, LLAVE.y
    cuerpo = torneado("llave_cuerpo", [(0.0, 0.0), (0.0225, 0.0), (0.0225, 0.0030), (0.0172, 0.0030), (0.0150, 0.0048), (0.0085, 0.0058), (0.0080, 0.0400),
                                         (0.0105, 0.0440), (0.0125, 0.0500), (0.0125, 0.0600), (0.0105, 0.0660), (0.0060, 0.0690),
                                         (0.0060, 0.0718), (0.0, 0.0718)], 40, M["metal"], abajo=False, arriba=False,
                        marco=Matrix.Translation((x, y, 0)))
    sal = oliva_estriada("llave_salida", 0.0400, M["acero"], d0=0.0118)
    sal.matrix_world = c.hacia((0, -1, 0), (x, y, Z_SALIDA))
    # §14: la brida atornillada a la mesa (cuatro tornillos a la vista)
    tor = []
    for k in range(4):
        a = math.radians(45 + 90 * k)
        tor += c.tornillo(f"tornillo_llave_{k}", (x + 0.0198 * math.cos(a), y + 0.0198 * math.sin(a), 0.0030), (0, 0, 1), r=0.0016, giro=30 * k)
    ll = c.unir([cuerpo, sal, *tor], "mechero_llave_gas")
    c.parte(ll, "mechero_llave_gas", 0.0010, piv=(x, y, 0))
    # palanca coral: cruzada respecto a la salida = cerrada (así va en el .glb); gira 90° para abrir
    eje = torneado("palanca_eje", [(0.0, 0.0720), (0.0072, 0.0720), (0.0078, 0.0735), (0.0078, 0.0790), (0.0066, 0.0802), (0.0, 0.0802)], 24,
                     M["coral"], abajo=False, arriba=False, marco=Matrix.Translation((x, y, 0)))
    mango = c.caja("palanca_mango", (0.046, 0.0105, 0.0062), (x + 0.0215, y, 0.0762), M["coral"], bisel=0.3)
    pal = c.unir([eje, mango], "mechero_llave_palanca")
    c.parte(pal, "mechero_llave_palanca", 0.0008, piv=(x, y, 0.0720))
    c.colgar_de(pal, ll)


# ---------------------------------------------------------------- caja de cerillos y un cerillo, en la mesa
# Caja de cartón de las de la tienda (≈ 52 × 36 × 15 mm, estimado: verificar con la de la escuela), con la lija en los
# dos costados largos; un cerillo de madera acostado encima. La página toma el cerillo, lo raspa en la lija (flama hecha
# en la página) y lo lleva a la boca del tubo.
CAJA = Vector((0.115, -0.075, 0.0))                 # al frente, a la derecha del mechero
CJ = (0.052, 0.036, 0.015)
M["carton"] = c.toon("carton_cerillos", "F2E3B3", papel=0.45, giro_sombra=0.08, sat_sombra=1.1)
M["madera"] = c.toon("madera_cerillo", "E3C48E", papel=0.3, giro_sombra=0.06, sat_sombra=1.05)
M["cabeza"] = c.toon("cabeza_cerillo", "B5523B", papel=0.0, giro_sombra=0.0, sat_sombra=1.0, sombra=0.75)


def extras_del_tacto():
    """Lo que la página necesita para mover cada parte (radianes, giro en +z de Blender desde la pose del .glb: cerrado)."""
    c.PARTES["mechero_collarin"]["cv_giro_max"] = math.pi / 2         # 0: aire cerrado; máximo: ventanas alineadas
    c.PARTES["mechero_llave_palanca"]["cv_giro_max"] = math.pi / 2    # 0: gas cerrado; máximo: en línea con la salida


def hacer_cerillos():
    x, y, w, d, h = CAJA.x, CAJA.y, *CJ
    funda = c.caja("caja_funda", (w, d, h), (x, y, h / 2), M["carton"], bisel=0.12)
    lijas = [c.caja(f"caja_lija_{s}", (w - 0.006, 0.0006, h - 0.004), (x, y + s * (d / 2 + 0.0002), h / 2), M["negro"], bisel=0, seg=1)
             for s in (-1, 1)]
    # cajón un poco salido por la derecha (se ven las cabezas de los cerillos de adentro)
    cajon = c.caja("caja_cajon", (0.010, d - 0.003, h - 0.003), (x + w / 2 + 0.0035, y, h / 2), M["carton"], bisel=0.1)
    cabezas = []
    for k in range(5):
        cabezas.append(c.caja(f"cabeza_dentro_{k}", (0.0035, 0.0034, 0.0030), (x + w / 2 + 0.0066, y - 0.012 + k * 0.006, h - 0.0028),
                              M["cabeza"], bisel=0.45))
    etiqueta = c.grabado("caja_txt", "CERILLOS", 0.0052, Matrix.Translation((x - 0.002, y, h + 0.00012)), M["grabado_negro"])
    marca = c.logo(None, 0.0034, Matrix.Translation((x - 0.002, y - 0.009, h + 0.00012)))
    caja = c.unir([funda, *lijas, cajon, *cabezas, etiqueta, marca], "mechero_caja_cerillos")
    print("GASTADO caja_cerillos", c.gastar(caja, "carton", "crema_gastado"))
    c.parte(caja, "mechero_caja_cerillos", 0.0007, piv=(x, y, 0))
    # el cerillo: palito de 2.2 mm × 50 mm con su cabeza, acostado sobre la caja (origen en su centro)
    zc = h + 0.0013
    palo = c.caja("cerillo_palo", (0.046, 0.0022, 0.0022), (x - 0.002, y + 0.006, zc), M["madera"], bisel=0.2, seg=1)
    cab = torneado("cerillo_cabeza", [(0.0, 0.0), (0.0012, 0.0004), (0.0018, 0.0016), (0.0017, 0.0034), (0.0010, 0.0046), (0.0, 0.0050)], 12,
                     M["cabeza"], abajo=False, arriba=False, marco=c.hacia((1, 0, 0), (x + 0.0205, y + 0.006, zc)))
    ce = c.unir([palo, cab], "mechero_cerillo")
    c.parte(ce, "mechero_cerillo", 0.0005, piv=(x, y + 0.006, zc))


# ---------------------------------------------------------------- armar
hacer_base()
hacer_canon()
hacer_collarin()
hacer_flamas()
hacer_manguera()
hacer_llave()
hacer_cerillos()
if NIVEL:
    extras_del_tacto()

P = c.PARTES
c.choques(permitidos=[("mechero_flama_azul", "mechero_flama_amarilla"), ("mechero_flama_cono", "mechero_flama_amarilla"), ("mechero_flama_azul", "mechero_flama_cono"),
                      ("mechero_base", "mechero_esprea"), ("mechero_base", "mechero_entrada_gas"), ("mechero_caja_cerillos", "mechero_cerillo")])
raiz, heroe, cuenta = c.armar("mechero")
mesa = c.mesa()
if NIVEL:                                            # un nivel: sin capturas ni portada; el .blend queda como el .glb
    c.informe(cuenta, heroe)
    c.exportar_glb(raiz, ARGS[0])
    bpy.ops.wm.save_as_mainfile(filepath=ARGS[1])
    sys.exit(0)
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
c.render([P["mechero_collarin"], marca((0.055, 0, 0.020)), marca((-0.022, 0, 0.085))], os.path.join(CAPTURAS, "cerca-collarin-abierto.jpg"), 1100, (0.25, -1.0, 0.30))
c.render([P["mechero_flama_azul"], marca((0, 0, 0.125))], os.path.join(CAPTURAS, "cerca-flama-azul.jpg"), 500, (0.0, -1.0, 0.05))
c.render([P["mechero_llave_gas"], P["mechero_llave_palanca"]], os.path.join(CAPTURAS, "cerca-llave-abierta.jpg"), 800, (0.8, -1.0, 0.7))
c.render([P["mechero_caja_cerillos"], P["mechero_cerillo"]], os.path.join(CAPTURAS, "cerca-cerillos.jpg"), 900, (0.5, -1.0, 0.8))
# flama luminosa: collarín cerrado
pose(0, 90, FLAMAS[2:])
c.render(cuerpo + [P["mechero_flama_amarilla"]], os.path.join(CAPTURAS, "frente-flama-amarilla.jpg"), 700, (0.0, -1.0, 0.10))
c.render([P["mechero_collarin"], marca((0.055, 0, 0.020)), marca((-0.022, 0, 0.085))], os.path.join(CAPTURAS, "cerca-collarin-cerrado.jpg"), 1100, (0.25, -1.0, 0.30))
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
