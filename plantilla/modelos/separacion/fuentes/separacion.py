"""Separación de mezclas en tres niveles (docs/fidelidad/separacion-deluxe.md): embudo con papel, soporte, vaso, cápsula,
tripié, agitador y pinzas en UN paquete por nivel, separacion-{ligera,alta,deluxe}.glb.

El esqueleto es el de hoy: corre los siete scripts de siempre (embudo.py, soporte.py…) sin tocarlos, hasta que cada uno
arma sus partes, y encima pone los colores y detalles del nivel. Cada pieza cuelga de su nodo («embudo», «soporte»…) en su
propio origen, con los mismos nombres, padres y pivotes que su .glb suelto (lo comprueba revisar-piezas.mjs): en el
paquete están encimadas y la página pone cada una en su lugar.

    bash plantilla/modelos/balanza/fuentes/exportar-niveles.sh separacion        (la balanza, la probeta y el mechero van aparte)
"""
import math
import os
import random
import runpy
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
MODELOS = os.path.join(AQUI, "..", "..")
sys.path.insert(0, os.path.join(MODELOS, "balanza", "fuentes"))
import comun_c as c  # noqa: E402

import bmesh  # noqa: E402
import bpy  # noqa: E402
from mathutils import Matrix, Vector  # noqa: E402

NIVEL = os.environ["NIVEL"]
ARGS = sys.argv[sys.argv.index("--") + 1:]
REDONDEO = {"ligera": 0.6, "alta": 1.0, "deluxe": 1.6}[NIVEL]
PIEZAS = ("vaso", "embudo", "soporte", "capsula", "tripie", "agitador", "pinzas")


# ---------------------------------------------------------------- 1. las siete piezas, con sus scripts de siempre
class Armada(Exception):
    pass


def una_vez(crear):
    """Un material por nombre aunque lo pidan varios scripts (metal_carro, agua, sal… son los mismos)."""
    return lambda nombre, *a, **k: bpy.data.materials.get(nombre) or crear(nombre, *a, **k)


def armar(nombre):
    raiz = bpy.data.objects.new(nombre, None)
    c.sc.collection.objects.link(raiz)
    for ob in c.PARTES.values():
        if ob.parent is None:
            c.colgar_de(ob, raiz)
    PARTES.update(c.PARTES)
    raices.append(raiz)
    raise Armada


def curva(p, n=4):
    """El perfil por los mismos puntos, sin esquinas (Catmull-Rom): la gota salía como polígono."""
    q = [p[0], *p, p[-1]]
    f = lambda a, b, d, e, t: 0.5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - e) * t * t + (3 * b - a - 3 * d + e) * t ** 3)
    return [tuple(max(0.0, f(*v, j / n)) if i == 0 else f(*v, j / n) for i, v in enumerate(zip(*q[k:k + 4])))
            for k in range(len(p) - 1) for j in range(n)] + [p[-1]]


PARTES, raices = {}, []
c.iniciar()
_torneado = c.torneado
c.torneado = lambda nombre, perfil, lados, *a, **k: _torneado(nombre, curva(perfil) if nombre == "gota" else perfil,
                                                              lados if lados < 16 else round(lados * REDONDEO), *a, **k)
# curvas que no pasan por torneado: solera de las pinzas y perfiles de vidrio y porcelana
_rect, _catmull = c.rect_redondo, c.catmull
c.catmull = lambda pts, pasos: _catmull(pts, pasos if NIVEL == "deluxe" else 4)
c.toon, c.metal, c.vidrio, c.plano = (una_vez(f) for f in (c.toon, c.metal, c.vidrio, c.plano))
c.iniciar = lambda: (c.PARTES.clear(), c.CONTORNO.clear())
c.armar = armar
for pieza in PIEZAS:
    if pieza == "pinzas":                                 # solo aquí: la base del soporte también usa rect_redondo
        c.rect_redondo = lambda w, h, r, seg: _rect(w, h, r, {"ligera": 1, "alta": 2}.get(NIVEL, seg))
    try:
        runpy.run_path(os.path.join(MODELOS, pieza, "fuentes", pieza + ".py"))
    except Armada:
        pass
P = PARTES
assert len(raices) == len(PIEZAS), raices

# ---------------------------------------------------------------- 2. colores de la ficha (extras que leen npr.js y la hoja)
# las bandas son las de la balanza y el mechero: la página admite cuatro juegos en total
INOX = ([0.0, 0.42, 0.52, 0.62, 0.80], [0.40, 0.32, 0.74, 0.56, 0.66])
CROMO = ([0.0, 0.40, 0.50, 0.56, 0.66, 0.76, 0.88], [0.30, 0.10, 1.00, 0.22, 0.90, 0.35, 0.80])
ACERO = ([0.0, 0.42, 0.51, 0.58, 0.70, 0.82], [0.32, 0.14, 0.95, 0.28, 0.80, 0.45])
for nombre, hx, bandas in (("hierro_galvanizado", "B9BAB8", INOX), ("acero_niquelado", "CFCFCB", CROMO),
                           ("cromo_pulido", "C9CAC9", CROMO), ("metal_carro", "9B9B98", ACERO)):
    m = bpy.data.materials[nombre]
    m["cv_hex"], m["cv_bandas_pos"], m["cv_bandas_gris"] = hx, *bandas
for nombre, cv in (("vidrio_claro", dict(cv_hex="F1F7F6", cv_opacidad=0.2)), ("vidrio_macizo", dict(cv_hex="E3F0EF", cv_opacidad=0.35)),
                   ("agua", dict(cv_hex="E9F3F6", cv_opacidad=0.10)), ("sal", dict(cv_hex="FAF9F5", cv_temblor=0.015)),
                   ("porcelana", dict(cv_hex="FAF8F2", cv_temblor=0.015)), ("papel_filtro", dict(cv_hex="F7F4EC", cv_temblor=0.02)),
                   ("grabado_crema", dict(cv_hex="D8CDAE")), ("tela_alambre", dict(cv_moleteado=1))):
    for k, v in cv.items():
        bpy.data.materials[nombre][k] = v


def nuevo(nombre, hx, tipo="toon", **cv):
    m = c.toon(nombre, hx, tipo=tipo, papel=0.0)
    for k, v in cv.items():
        m[k] = v
    return m


# cilindros verticales: en bandas salían de un solo gris (visto en el mechero); van en tono pintado parejo
VARILLA = nuevo("varilla_cromada", "C6C7C5", cv_parejo=1, cv_temblor=0.015)
PATA = nuevo("pata_acero", "A3A4A2", cv_parejo=1, cv_temblor=0.015)
SIN_ESMALTE = nuevo("porcelana_sin_esmalte", "E9E5DB", cv_grano=0.5)
ARENA_GRANO = nuevo("arena_grano", "C99C5E", cv_moleteado=1)
SAL_GRANO = nuevo("sal_grano", "ECEBE7", cv_moleteado=1)
DOBLEZ = nuevo("grabado_doblez", "BDB39C", tipo="plano")


def repintar(parte, de, a, regla=lambda p: True):
    """Las caras de `parte` con el material `de` que cumplen regla(cara) pasan al material a."""
    me = P[parte].data
    i = [m.name for m in me.materials].index(de)
    if a.name not in [m.name for m in me.materials]:
        me.materials.append(a)
    j, n = [m.name for m in me.materials].index(a.name), 0
    for p in me.polygons:
        if p.material_index == i and regla(p):
            p.material_index, n = j, n + 1
    assert n, f"{parte}: ninguna cara de {de}"


repintar("soporte_varilla", "cromo_pulido", VARILLA)
repintar("tripie_cuerpo", "metal_carro", PATA)
for n in ("pinzas_brazo_a", "pinzas_brazo_b"):            # en los brazos planos una banda se leía como mancha
    repintar(n, "acero_niquelado", VARILLA)
# «The dish is fully glazed except for the outside base» (Eisco CH0071C, fuente C1)
repintar("capsula_cuerpo", "porcelana", SIN_ESMALTE, lambda p: p.normal.z < -0.99 and p.center.z < 0.0002)


# ---------------------------------------------------------------- 3. detalles
def sumar(parte, *obs):
    """Une mallas (en coordenadas de la pieza) a una parte, sin mover su pivote ni sus hijos."""
    ob = P[parte]
    inv = ob.matrix_world.inverted()
    for o in obs:
        c.aplicar(o)
        o.data.transform(inv)
        o.matrix_world = ob.matrix_world
    with bpy.context.temp_override(active_object=ob, selected_editable_objects=[ob, *obs], selected_objects=[ob, *obs]):
        bpy.ops.object.join()


def granos(parte, n, lados, mat, semilla, cubos=False):
    """Cristales medio hundidos en la cara de arriba de un montón, repartidos por área."""
    ob, azar, bm = P[parte], random.Random(semilla), bmesh.new()
    me = ob.data
    caras = [p for p in me.polygons if p.normal.z > 0.5]
    for p in azar.choices(caras, [p.area for p in caras], k=n):
        pesos = [azar.random() for _ in p.vertices]
        lugar = sum((me.vertices[i].co * w for i, w in zip(p.vertices, pesos)), Vector()) / sum(pesos)
        lado = azar.uniform(*lados)
        giro = Matrix.Rotation(azar.uniform(0, 3), 4, "X") @ Matrix.Rotation(azar.uniform(0, 3), 4, "Z")
        marco = ob.matrix_world @ Matrix.Translation(lugar + Vector((0, 0, lado * 0.15))) @ giro
        if not cubos:                                     # arena: esquirlas de cuatro caras, que pesan la mitad
            q = [bm.verts.new(marco @ (Vector(v) * lado * 0.6)) for v in ((1, 1, 1), (1, -1, -1), (-1, 1, -1), (-1, -1, 1))]
            for t in ((0, 1, 2), (0, 2, 3), (0, 3, 1), (1, 3, 2)):
                bm.faces.new([q[i] for i in t])
        else:
            bmesh.ops.create_cube(bm, size=lado, matrix=marco)
    sumar(parte, c.malla(parte + "_granos", bm, mat))


def alisar(parte):
    """Sin picos: el ruido al azar de los montones dejaba agujas en el centro, y la tinta las dibujaba como rayos."""
    ob, bm = P[parte], bmesh.new()
    bm.from_mesh(ob.data)
    arriba = {v for f in bm.faces if f.normal.z > 0.2 for v in f.verts}
    polo = [v for v in arriba if math.hypot(v.co.x, v.co.y) < 1e-4]
    z = sum(v.co.z for v in polo) / len(polo)
    for v in polo:
        v.co = (0, 0, z)
    bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-6)
    r = max(math.hypot(v.co.x, v.co.y) for f in bm.faces if f.normal.z > 0.2 for v in f.verts)
    dentro = [v for v in bm.verts if math.hypot(v.co.x, v.co.y) < r * 0.97 and all(f.normal.z > 0.1 for f in v.link_faces)]
    for _ in range(6):
        bmesh.ops.smooth_vert(bm, verts=dentro, factor=0.5, use_axis_z=True)
    bm.to_mesh(ob.data)
    bm.free()


def hacer_granos():
    for n in ("vaso_arena", "embudo_residuo", "vaso_sal", "capsula_sal"):
        alisar(n)
    # tamaños un poco mayores que los reales (0.2–0.5 mm) para que se lean en el cel; los mismos granos en los tres niveles
    granos("vaso_arena", 420, (0.0006, 0.0011), ARENA_GRANO, 1)
    granos("embudo_residuo", 96, (0.0005, 0.0009), ARENA_GRANO, 2)
    granos("vaso_sal", 225, (0.0007, 0.0013), SAL_GRANO, 3, cubos=True)
    granos("capsula_sal", 190, (0.0007, 0.0014), SAL_GRANO, 4, cubos=True)


def hacer_dobleces():
    """Marcas de los dos dobleces del papel (LibreTexts, T1): cuatro generatrices a 90°, por fuera y por dentro."""
    ob = P["embudo_papel"]
    z_ap, t = ob.matrix_world.translation.z, math.tan(math.radians(30))
    z1 = max((ob.matrix_world @ v.co).z for v in ob.data.vertices)
    quads = []
    for k in range(4):
        a = math.radians(45 + 90 * k)                     # a 45° de las orillas del lado de tres capas
        rad, tan = Vector((math.cos(a), math.sin(a), 0)), Vector((-math.sin(a), math.cos(a), 0))
        capas = 0.0008 + 0.0005 / 0.5 if math.cos(a) > 0 else 0.0003 / 0.5        # lo que sube la cara de adentro (tres capas o una)
        za, zb = z_ap + 0.0060, z1 - 0.0009
        for sube, sep, s in ((0.0, 0.00012, 1), (capas, -0.00012, -1)):
            q = [rad * ((z - z_ap - sube) * t + sep) + tan * (d * 0.00022) + Vector((0, 0, z)) for d, z in ((-1, za), (1, za), (1, zb), (-1, zb))]
            quads.append(q[::s])
    sumar("embudo_papel", c.cuadros("dobleces", quads, DOBLEZ))


def hacer_mariposa(parte):
    """Tornillo de mariposa de verdad: vástago con rosca, cubo y dos alas redondeadas que se abren hacia afuera."""
    ob = P[parte]
    M0 = ob.matrix_world.copy()
    marco = M0 @ Matrix.Rotation(math.radians(90), 4, "Y")            # +Z local → +X: sale de la nuez
    acero = bpy.data.materials["metal_carro"]
    rosca = [(0.0, 0.0002), (0.0032, 0.0002)] + [(r, 0.0010 + 0.0011 * k + dz) for k in range(6) for r, dz in ((0.0027, 0.0), (0.0032, 0.0006))]
    cubo = [(0.0032, 0.0082), (0.0052, 0.0086), (0.0055, 0.0100), (0.0048, 0.0148), (0.0032, 0.0160), (0.0, 0.0162)]
    vast = c.torneado("vastago", rosca + cubo, 20, acero, abajo=False, arriba=False, marco=marco)
    alas = []
    for s in (-1, 1):
        disco = [(0.0, -0.0013), (0.0058, -0.0013), (0.0066, -0.0007), (0.0066, 0.0007), (0.0058, 0.0013), (0.0, 0.0013)]
        ala = c.torneado(f"ala_{s}", disco, 24, acero, abajo=False, arriba=False)
        # el disco, de canto en el plano YX del tornillo, estirado hacia afuera e inclinado 25°
        ala.matrix_world = (M0 @ Matrix.Translation((0.0148, s * 0.0092, 0)) @ Matrix.Rotation(math.radians(-25 * s), 4, "Z")
                            @ Matrix.Diagonal((0.92, 1.12, 1.0, 1.0)))
        alas.append(ala)
    ob.data.clear_geometry()
    sumar(parte, vast, *alas)


def hacer_tela(parte):
    """La tela de alambre de verdad (26 × 26 cuadros, se ve a través); en ligera, con alambres rectos."""
    ob = P[parte]
    me, mat = ob.data, bpy.data.materials["tela_alambre"]
    nombres = [m.name for m in me.materials]
    fuera = {nombres.index("tela_alambre"), nombres.index("grabado_negro")}
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.material_index in fuera], context="FACES")
    bm.to_mesh(me)
    bm.free()
    L, n, r = 0.125, 26, 0.00045
    paso, z0 = L / n, ob.matrix_world.translation.z + 0.0009       # el alambre de abajo, 0.05 mm arriba del anillo
    bm = bmesh.new()
    for eje in (0, 1):
        for i in range(n + 1):
            d = -L / 2 + i * paso
            anillos = []
            for j in ((0, n) if NIVEL == "ligera" else range(n + 1)):
                e, z = -L / 2 + j * paso, z0 + (r * 0.9 if (i + j + eje) % 2 else -r * 0.9)
                anillos.append([Vector((e, d + u, z + w) if eje == 0 else (d + u, e, z + w)) for u, w in ((-r, 0), (0, -r), (r, 0), (0, r))])
            c.loft(bm, anillos, False, False)
    alambres = c.malla("alambres", bm, mat)
    sumar(parte, alambres)


hacer_granos()
hacer_dobleces()
for parte in ("soporte_mariposa", "soporte_pinza_mariposa"):
    hacer_mariposa(parte)
hacer_tela("soporte_tela")
hacer_tela("tripie_tela")
c.choques([P[n] for n in P if n.startswith("soporte")])

# extras del tacto: cada brazo de las pinzas gira 37° (74° en total: 102 mm entre puntas, fuente P2)
for n in ("pinzas_brazo_a", "pinzas_brazo_b"):
    P[n].rotation_euler = (0, 0, 0)
    P[n]["cv_giro_max"] = math.radians(37)

raiz = bpy.data.objects.new("separacion", None)
c.sc.collection.objects.link(raiz)
for r in raices:
    r.parent = raiz
bpy.context.view_layer.update()
c.PARTES.update(P)
cuenta = c.revision.contar(list(P.values()))
cuenta["objetos"] = len(P)
c.informe(cuenta, list(P.values()))
c.exportar_glb(raiz, ARGS[0])
bpy.ops.wm.save_as_mainfile(filepath=ARGS[1])
