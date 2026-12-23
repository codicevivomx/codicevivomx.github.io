"""Modelos de la mesa de los sub-simuladores de microscopio (carril B): «celula» (cebolla) y «paramecio» (agua de charco).

Nació como la escena compartida del look-dev C contra B de la célula (20-22 dic 2026); desde el 21 dic solo se usa para
los renders (técnica C) y arma la mesa de la pieza que se le pida.

Una sola escena de Blender para las dos versiones (docs/look-dev-sub.md): la versión C la usa como renders isométricos
(fuentes/render.py) y la versión B como GLB en la página (kit/npr.js). Mismos nodos «sub_*» y mismos nombres.

Look deluxe de las hojas del microscopio de C (docs/fidelidad/microscopio-deluxe-hoja.webp, docs/tlahcuilo.md «Para A»):
materiales con extras cv_tipo, cv_hex, cv_opacidad, cv_bandas_pos y cv_bandas_gris; los valores del metal, del vidrio de
la laminilla y del canto verdoso son los de plantilla/modelos/microscopio/fuentes/armar-deluxe.py.

Medidas en mm (reales; lo que no tiene ficha va «verificar»): laminilla 75 × 25 × 1, cubreobjetos 22 × 22 × 0.17 (las
de armar-deluxe.py), frasco gotero cuadrado de 30 mL (34 × 34 × 62: verificar), gotero de 85 mm (verificar), tira de
papel filtro de 40 × 8 (verificar). Origen: centro del cubreobjetos, sobre la platina (z = 0); +x a la derecha, −y al
frente (hacia la cámara).

    blender -b -P modelos.py -- <salida.glb o «-»> [<salida.blend>] [<microscopio-deluxe.blend de C> o «-»] [celula | paramecio]
"""
import math
import os
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, "..", "..", "kit"))
import formas  # noqa: E402

ARGS = sys.argv[sys.argv.index("--") + 1:]
SALIDA = ARGS[0]
BLEND = ARGS[1] if len(ARGS) > 1 else None
PIEZA = ARGS[3] if len(ARGS) > 3 else "celula"
DELUXE = ARGS[2] if len(ARGS) > 2 and ARGS[2] != "-" else os.path.expanduser("~/Documents/codice-blender/laboratorio/pruebas/microscopio/microscopio-deluxe.blend")
MM = 0.001

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

# ---------------------------------------------------------------- materiales (extras cv_* como el microscopio deluxe)
BANDAS_CARRO = ([0.0, 0.44, 0.52, 0.60, 0.74], [0.22, 0.09, 0.78, 0.20, 0.55])
M = {}


def material(nombre, tipo, hx, **extras):
    m = bpy.data.materials.new(nombre)
    m.use_nodes = True
    bsdf = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    rgb = [int(hx[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    lin = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb]
    bsdf.inputs["Base Color"].default_value = (*lin, 1)
    bsdf.inputs["Roughness"].default_value = 0.6
    op = extras.get("cv_opacidad")
    if tipo in ("vidrio", "liquido") and op is not None:
        bsdf.inputs["Alpha"].default_value = max(0.08, op)
        try:
            m.surface_render_method = "BLENDED"
        except AttributeError:
            m.blend_method = "BLEND"
    m["cv_tipo"], m["cv_hex"] = tipo, hx
    for k, v in extras.items():
        m[k] = v
    M[nombre] = m
    return m


material("negro_mate", "toon", "2B2D33", cv_grano=0.25, cv_temblor=0.015)
material("metal_carro", "metal", "C9CDD3", cv_gris=0.5, cv_bandas_pos=BANDAS_CARRO[0], cv_bandas_gris=BANDAS_CARRO[1])
material("vidrio_laminilla", "vidrio", "F3F7F5", cv_opacidad=0.12)
material("vidrio_canto", "vidrio", "4E9C74", cv_opacidad=0.75)
material("brillo_vidrio", "vidrio", "FFFFFF", cv_opacidad=0.5)
material("brillo_pipeta", "plano", "FFFFFF")
material("esmerilado", "toon", "F3F1EA", cv_grano=0.25, cv_temblor=0.015)
material("muestra_cebolla_morada", "vidrio", "A6418F", cv_opacidad=0.7)   # epidermis de cebolla morada, sin teñir
material("led", "plano", "EEF4FF")                                       # la luz que sube por la platina
material("vidrio_frasco", "vidrio", "EAF4F1", cv_opacidad=0.16)
material("vidrio_gotero", "vidrio", "DDF1F6", cv_opacidad=0.24)                 # el tubo de la pipeta: se ve, casi transparente
# El agua con sal, la de la llave y la destilada son casi incoloras y se ven iguales: se distinguen por la etiqueta del
# frasco, no por el color (revisión del coordinador, 21 dic). Un material por frasco, con los mismos valores.
AGUA = ("E4EEF1", 0.3)
material("liquido_sal", "liquido", AGUA[0], cv_opacidad=AGUA[1])
material("liquido_llave", "liquido", AGUA[0], cv_opacidad=AGUA[1])
material("liquido_destilada", "liquido", AGUA[0], cv_opacidad=AGUA[1])
material("liquido_levadura", "liquido", "E58A9E", cv_opacidad=0.6)      # levadura teñida de rojo, en agua
material("liquido_metil", "liquido", "EEF0E6", cv_opacidad=0.62)        # metilcelulosa: espesa, blancuzca, casi sin color
material("liquido_charco", "liquido", "B5BD7C", cv_opacidad=0.55)       # agua de charco: verdosa
material("muestra_charco", "vidrio", "A9BC6E", cv_opacidad=0.3)
material("hoja_charco", "toon", "5E7F3A", cv_parejo=1, cv_grano=0.0, cv_temblor=0.015)
material("hule_coral", "coral", "E8604C", cv_grano=0.0, cv_temblor=0.015, cv_parejo=1)   # el coral del kit (bulbo del gotero)
material("tapa_negra", "toon", "2B2D33", cv_grano=0.25, cv_temblor=0.015)
material("papel_filtro", "toon", "FBF8F0", cv_grano=0.25, cv_temblor=0.015)
material("papel_mojado", "toon", "A9C0CF", cv_parejo=1, cv_grano=0.0, cv_temblor=0.015)
material("etiqueta", "toon", "FFFFFF", cv_grano=0.0, cv_temblor=0.015)
material("grabado_negro", "plano", "2B2D33")                                # rótulos planos, sin tinta
material("mesa", "toon", "F2EEE6", cv_grano=0.25, cv_temblor=0.015)

# ---------------------------------------------------------------- ayuda
def nodo(nombre, padre=None, en=(0, 0, 0)):
    e = bpy.data.objects.new(nombre, None)
    sc.collection.objects.link(e)
    e.empty_display_size = 0.005
    e.location = Vector(en) * MM
    e.parent = padre
    return e


def malla(nombre, padre, armar, mats, suave=False):
    """Malla hija de un nodo. armar(bm) escribe en mm; material_index según `mats`."""
    bm = bmesh.new()
    armar(bm)
    for v in bm.verts:
        v.co *= MM
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(nombre)
    bm.to_mesh(me)
    bm.free()
    for m in mats:
        me.materials.append(M[m])
    if suave:
        for p in me.polygons:
            p.use_smooth = True
    ob = bpy.data.objects.new(nombre, me)
    sc.collection.objects.link(ob)
    ob.parent = padre
    return ob


def caja(bm, x0, x1, y0, y1, z0, z1, m_cara=0, m_canto=None):
    m_canto = m_cara if m_canto is None else m_canto
    v = [bm.verts.new((x, y, z)) for z in (z0, z1) for y in (y0, y1) for x in (x0, x1)]
    for idx, mi in (((0, 2, 3, 1), m_cara), ((4, 5, 7, 6), m_cara), ((0, 1, 5, 4), m_canto), ((2, 6, 7, 3), m_canto),
                    ((0, 4, 6, 2), m_canto), ((1, 3, 7, 5), m_canto)):
        bm.faces.new([v[i] for i in idx]).material_index = mi


def placa(bm, x0, x1, y0, y1, z0, z1, r, mi=0, pasos=6):
    """Caja de esquinas redondas (radio r en planta)."""
    pts = []
    for cx, cy, a0 in ((x1 - r, y1 - r, 0), (x0 + r, y1 - r, 90), (x0 + r, y0 + r, 180), (x1 - r, y0 + r, 270)):
        for k in range(pasos + 1):
            a = math.radians(a0 + 90 * k / pasos)
            pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    ab = [bm.verts.new((x, y, z0)) for x, y in pts]
    ar = [bm.verts.new((x, y, z1)) for x, y in pts]
    bm.faces.new(ar).material_index = mi
    bm.faces.new(list(reversed(ab))).material_index = mi
    n = len(pts)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((ab[i], ab[j], ar[j], ar[i])).material_index = mi


def torno(bm, perfil, lados=48, mi=0, cx=0.0, cy=0.0, tapas=(True, True), sx=1.0, sy=1.0):
    """Sólido de revolución sobre z. perfil = [(radio, z)] de abajo hacia arriba. sx, sy aplastan la sección."""
    an = [[bm.verts.new((cx + r * sx * math.cos(2 * math.pi * i / lados), cy + r * sy * math.sin(2 * math.pi * i / lados), z))
           for i in range(lados)] for r, z in perfil]
    for a, b in zip(an, an[1:]):
        for i in range(lados):
            j = (i + 1) % lados
            bm.faces.new((a[i], a[j], b[j], b[i])).material_index = mi
    if tapas[0]:
        bm.faces.new(list(reversed(an[0]))).material_index = mi
    if tapas[1]:
        bm.faces.new(an[-1]).material_index = mi


def biselar(ob, ancho_mm, segmentos=3):
    formas.biselar(ob, ancho_mm * MM, segmentos)
    return ob


def texto(nombre, padre, cuerpo, alto_mm, en, rot):
    """Rótulo en negrita, plano, convertido a malla (como el grabado de los objetivos)."""
    cu = bpy.data.curves.new(nombre, "FONT")
    cu.body, cu.size, cu.align_x, cu.align_y = cuerpo, alto_mm * MM, "CENTER", "CENTER"
    cu.space_line = 0.9
    ob = bpy.data.objects.new(nombre, cu)
    sc.collection.objects.link(ob)
    bpy.context.view_layer.objects.active = ob
    ob.select_set(True)
    bpy.ops.object.convert(target="MESH")
    ob = bpy.context.view_layer.objects.active
    ob.select_set(False)
    ob.data.materials.append(M["grabado_negro"])
    ob.parent, ob.location, ob.rotation_euler = padre, Vector(en) * MM, rot
    return ob


RAIZ = nodo("sub_celula")

# ---------------------------------------------------------------- el microscopio del alumno (el deluxe de C) y la mesa
# La platina mecánica es la del microscopio deluxe (carro, vernier, pinza de laminilla, condensador, brazo y base): se
# traen sus objetos del .blend de trabajo de C (lo arma plantilla/modelos/microscopio/fuentes/exportar-deluxe.sh), con
# sus nodos micro_* y sus materiales cv_*. No se copia el .glb porque va comprimido (meshopt) y Blender no lo abre.
# Se quita lo que no va en esta práctica (su laminilla de muestra, el aceite, la caja, el papel seda y la funda), se
# gira el revólver al 40× y se sube la platina lo que falte (0.6 mm) para dejarlo a 0.6 mm del cubreobjetos (distancia de
# trabajo del 40×: verificar contra la ficha del objetivo).
with bpy.data.libraries.load(DELUXE) as (src, dst):
    dst.objects = list(src.objects)
for o in dst.objects:
    sc.collection.objects.link(o)


def bajo(o, nombre):
    while o:
        if o.name == nombre:
            return True
        o = o.parent
    return False


for o in [o for o in bpy.data.objects if any(bajo(o, n) for n in ("micro_aceite", "micro_caja_laminillas", "micro_papel_seda",
                                                                 "micro_funda", "micro_laminilla"))]:
    bpy.data.objects.remove(o)
for m in bpy.data.materials:                             # los del deluxe entran a la tabla con su nombre
    M.setdefault(m.name, m)


def caja_mundo(nombre):
    bpy.context.view_layer.update()
    pts = [o.matrix_world @ Vector(c) for o in bpy.data.objects if o.type == "MESH" and bajo(o, nombre) for c in o.bound_box]
    return [min(p[i] for p in pts) / MM for i in range(3)], [max(p[i] for p in pts) / MM for i in range(3)]


LAM_Z = 120.2                                            # cara de abajo de la laminilla en el deluxe (mm sobre la mesa)
rev = bpy.data.objects["micro_revolver"]
rev.matrix_basis = rev.matrix_basis @ Matrix.Rotation(math.pi, 4, "Z")   # el 40× al eje óptico (media vuelta del revólver)
punta = caja_mundo("micro_objetivo_40x")[0][2]
SUBE = (LAM_Z + 1.2 + 0.6) - punta                       # laminilla 1 + cubre 0.2 + 0.6 de distancia de trabajo
bpy.data.objects["micro_platina"].location.z -= SUBE * MM
print(f"   revólver en 40×: punta a {punta:.1f} mm; la platina sube {-SUBE:.1f} mm")
LAM_Z -= SUBE
MESA_Z = -LAM_Z - 4.8                                    # la mesa: bajo las patas de la base
micro = nodo("sub_microscopio", RAIZ, (0, 0, -LAM_Z))
bpy.data.objects["microscopio"].parent = micro
mesa = nodo("sub_mesa", RAIZ)
biselar(malla("mesa", mesa, lambda bm: placa(bm, -720, 720, -620, 620, MESA_Z - 6, MESA_Z, 10), ["mesa"]), 1.2)   # más grande que el cuadro
platina = nodo("sub_platina", RAIZ)                      # el centro del cubreobjetos sobre la platina (origen de la práctica)

# ---------------------------------------------------------------- laminilla, cubreobjetos y piel de cebolla morada
lam = nodo("sub_laminilla", RAIZ)
if PIEZA == "paramecio":
    lam["cv_movil"] = 1                                  # las perillas del carro la mueven: render.py la rinde en su propia capa


def _laminilla(bm):
    caja(bm, -37.5, 37.5, -12.5, 12.5, 0.0, 1.0, 0, 1)
    c = 0.9                                                                  # el verde del canto, visto desde arriba
    for x0, x1, y0, y1 in ((-37.5, 37.5, -12.5, -12.5 + c), (-37.5, 37.5, 12.5 - c, 12.5), (-37.5, -37.5 + c, -12.5 + c, 12.5 - c),
                           (37.5 - c, 37.5, -12.5 + c, 12.5 - c)):
        bm.faces.new([bm.verts.new((x, y, 1.003)) for x, y in ((x0, y0), (x1, y0), (x1, y1), (x0, y1))]).material_index = 1
    bm.faces.new([bm.verts.new((x, y, 1.005)) for x, y in ((18, -12.5), (37.5, -12.5), (37.5, 12.5), (18, 12.5))]).material_index = 2


malla("laminilla", lam, _laminilla, ["vidrio_laminilla", "vidrio_canto", "esmerilado"])


def _brillos(bm):                                                            # brillos del vidrio: dos franjas sesgadas, sin tinta
    for x0, ancho in ((-33.0, 4.2), (-26.5, 1.4)):
        bm.faces.new([bm.verts.new((x, y, 1.004)) for x, y in ((x0, -11.6), (x0 + ancho, -11.6), (x0 + ancho + 7, 11.6), (x0 + 7, 11.6))])


malla("laminilla_brillo", lam, _brillos, ["brillo_vidrio"])
texto("laminilla_rotulo", lam, "cebolla" if PIEZA == "celula" else "charco", 3.4, (27.7, 0, 1.02), (0, 0, math.radians(8)))   # escrito a lápiz en el esmerilado

ceb = nodo("sub_cebolla", lam, (0, 0, 1.01))


def _cebolla(bm):
    """Pedacito de epidermis de unos 9 × 6.5 mm, de orilla irregular (se arranca con pinzas), girado 12°."""
    g = math.radians(12)
    borde = []
    for k in range(56):
        a = 2 * math.pi * k / 56
        ca, sa = math.cos(a), math.sin(a)
        r = 1 / (abs(ca) ** 4 + abs(sa) ** 4) ** 0.25                       # casi rectángulo de esquinas redondas
        r *= 1 + 0.07 * math.sin(3 * a + 0.7) + 0.05 * math.sin(7 * a + 2.1) + 0.03 * math.sin(13 * a)
        x, y = 4.6 * r * ca, 3.3 * r * sa
        borde.append((x * math.cos(g) - y * math.sin(g), x * math.sin(g) + y * math.cos(g)))
    c0 = bm.verts.new((0, 0, 0))
    vs = [bm.verts.new((x, y, 0)) for x, y in borde]
    for p, q in zip(vs, vs[1:] + vs[:1]):
        bm.faces.new((c0, p, q))


malla("cebolla", ceb, _cebolla, ["muestra_cebolla_morada" if PIEZA == "celula" else "muestra_charco"])   # en «paramecio» es la gota de agua de charco

cub = nodo("sub_cubre", lam, (0, 0, 1.03))
def _cubre(bm):
    caja(bm, -11, 11, -11, 11, 0, 0.17, 0, 1)
    c = 0.55                                                                 # su orilla, vista desde arriba: la práctica pide llevar ahí el gotero y el papel
    for x0, x1, y0, y1 in ((-11, 11, -11, -11 + c), (-11, 11, 11 - c, 11), (-11, -11 + c, -11 + c, 11 - c), (11 - c, 11, -11 + c, 11 - c)):
        bm.faces.new([bm.verts.new((x, y, 0.174)) for x, y in ((x0, y0), (x1, y0), (x1, y1), (x0, y1))]).material_index = 1


malla("cubre", cub, _cubre, ["vidrio_laminilla", "vidrio_canto"])

# el charquito de la orilla izquierda y la gota que cae: la página los escala y los mueve
charco = nodo("sub_charco", lam, (-11.6, 0, 1.0))
malla("charco", charco, lambda bm: torno(bm, [(2.6, 0.0), (2.3, 0.45), (1.2, 0.8), (0.02, 0.9)], 24, 0, tapas=(True, False), sy=1.5),
      ["liquido_llave"], suave=True)
gota = nodo("sub_gota", RAIZ, (-11.6, 0, 12))
malla("gota", gota, lambda bm: torno(bm, [(0.02, -1.5), (1.0, -1.1), (1.35, 0.0), (0.9, 1.1), (0.02, 2.4)], 16, 0, tapas=(False, False)),
      ["liquido_llave"], suave=True)

# ---------------------------------------------------------------- frascos (cuadrados, de 30 mL) con su nivel
def frasco(nombre, x, y, liquido, rotulo):
    n = nodo(nombre, RAIZ, (x, y, MESA_Z))

    def vidrio(bm):
        placa(bm, -17, 17, -17, 17, 0, 44, 5)
        torno(bm, [(9.5, 44), (9.5, 49), (8.0, 51), (8.0, 58), (9.2, 58.6), (9.2, 61.5), (8.0, 62)], 32, 0, tapas=(False, False))
    biselar(malla(nombre + "_vidrio", n, vidrio, ["vidrio_frasco"]), 1.2)
    nl = nodo(nombre + "_liquido", n, (0, 0, 2.0))                           # la página escala z: 1 = lleno (30 mm)
    malla(nombre + "_liquido_malla", nl, lambda bm: placa(bm, -15.2, 15.2, -15.2, 15.2, 0, 30, 4), [liquido])
    malla(nombre + "_etiqueta", n, lambda bm: caja(bm, -13, 13, -17.25, -17.2, 9, 31), ["etiqueta"])
    texto(nombre + "_rotulo", n, rotulo, 4.6, (0, -17.3, 20), (math.radians(90), 0, 0))
    return n


# el primero es donde descansa el gotero al empezar
FRASCOS = {
    "celula": [("sal", (-108, -98), "liquido_sal", "AGUA\nCON SAL"), ("llave", (-64, -116), "liquido_llave", "AGUA DE\nLA LLAVE")],
    "paramecio": [("metil", (-20, -134), "liquido_metil", "METIL-\nCELULOSA"), ("levadura", (-64, -116), "liquido_levadura", "LEVADURA\nTEÑIDA"), ("sal", (-108, -98), "liquido_sal", "AGUA\nCON SAL"),
                  ("destilada", (-152, -80), "liquido_destilada", "AGUA\nDESTILADA")],
}[PIEZA]
for tipo, xy, liq, rot in FRASCOS:
    frasco("sub_frasco_" + tipo, *xy, liq, rot)
FR_SAL = FRASCOS[0][1]

if PIEZA == "paramecio":
    # El tarro con el agua del charco, de donde salió la gota de la laminilla («nada aparece de la nada»): tarro de
    # vidrio de boca ancha de 64 × 78 mm (verificar), con agua verdosa, hojas en el fondo y su etiqueta.
    tarro = nodo("sub_tarro_charco", RAIZ, (-150, 6, MESA_Z))
    biselar(malla("tarro_vidrio", tarro, lambda bm: torno(bm, [(30, 0), (32, 3), (32, 60), (27, 68), (27, 75), (29, 76), (29, 78), (27, 78.5)], 40, 0, tapas=(True, False)),
                  ["vidrio_frasco"], suave=True), 0.8)
    malla("tarro_agua", tarro, lambda bm: torno(bm, [(29.5, 2.5), (30.5, 5), (30.5, 52)], 40, 0), ["liquido_charco"], suave=True)

    def _hojas(bm):
        for k, (x, y, g, l) in enumerate(((-9, 4, 0.4, 17), (8, -3, 2.1, 14), (2, 10, 3.6, 12), (-3, -11, 5.2, 15), (12, 9, 1.2, 10))):
            pts = [(l * 0.5 * math.cos(a) * (1 - 0.35 * math.cos(a)), l * 0.2 * math.sin(a)) for a in [2 * math.pi * i / 10 for i in range(10)]]
            bm.faces.new([bm.verts.new((x + px * math.cos(g) - py * math.sin(g), y + px * math.sin(g) + py * math.cos(g), 3.2 + 0.5 * k)) for px, py in pts])
    malla("tarro_hojas", tarro, _hojas, ["hoja_charco"])

    def _etiqueta_tarro(bm):                               # etiqueta curva, del lado de la cámara
        a0 = math.atan2(-1, 0.55)
        fil = [[bm.verts.new((32.25 * math.cos(a0 + da), 32.25 * math.sin(a0 + da), z)) for z in (22, 42)] for da in [math.radians(d) for d in range(-26, 27, 4)]]
        for p, q in zip(fil, fil[1:]):
            bm.faces.new((p[0], q[0], q[1], p[1]))
    malla("tarro_etiqueta", tarro, _etiqueta_tarro, ["etiqueta"])
    _a = math.atan2(-1, 0.55)
    texto("tarro_rotulo", tarro, "AGUA DE\nCHARCO", 5.2, (32.9 * math.cos(_a), 32.9 * math.sin(_a), 32), (math.radians(90), 0, _a + math.pi / 2))

# ---------------------------------------------------------------- gotero (origen en la punta), bulbo suelto y apretado
# Pipeta de vidrio de 7 mm (verificar): tubo casi transparente con un tinte frío, punta estirada con la boca pulida al
# fuego, canto engrosado donde entra el hule y un brillo largo. Su tinta va fina y gris (render.py, «tinta_vidrio»): con
# la tinta sepia gruesa el tubo se veía como dos hilos negros. Bulbo de hule redondo; apretado, se aplasta entre los dedos.
got = nodo("sub_gotero", RAIZ, (FR_SAL[0], FR_SAL[1], MESA_Z + 6))
VIDRIO_GOT = [(0.95, 0), (1.2, 0.5), (1.05, 1.3), (1.3, 7), (3.3, 17), (3.5, 50.2), (4.5, 51.2), (4.8, 52.4), (4.5, 53.6), (3.6, 54), (3.6, 56)]
malla("gotero_vidrio", got, lambda bm: torno(bm, VIDRIO_GOT, 24, 0, tapas=(False, False)), ["vidrio_gotero"], suave=True)


def _brillo_gotero(bm):                                                      # brillo largo del lado de la luz, pegado al tubo
    a0, a1 = math.radians(212), math.radians(238)
    fil = []
    for r, z in ((3.32, 19), (3.52, 26), (3.52, 47)):
        fil.append([bm.verts.new(((r + 0.04) * math.cos(a), (r + 0.04) * math.sin(a), z)) for a in (a0, a1)])
    for p, q in zip(fil, fil[1:]):
        bm.faces.new((p[0], p[1], q[1], q[0]))


malla("gotero_brillo", got, _brillo_gotero, ["brillo_pipeta"])
gl = nodo("sub_gotero_liquido", got, (0, 0, 1.0))                             # la página escala z: 1 = 10 gotas (36 mm)
malla("gotero_liquido_malla", gl, lambda bm: torno(bm, [(0.6, 0), (0.9, 5), (2.7, 15), (2.7, 36)], 16, 0), ["liquido_llave"], suave=True)
def curva(perfil, n=2):
    """Perfil más fino: Catmull-Rom entre los puntos (para que el hule no salga de aristas)."""
    out = []
    P = [perfil[0]] + list(perfil) + [perfil[-1]]
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        for k in range(n):
            t = k / n
            out.append(tuple(0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t * t
                                    + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t ** 3) for j in (0, 1)))
    return [(max(0.05, r), z) for r, z in out] + [perfil[-1]]


# cuello corto arriba del canto del vidrio (que se queda a la vista) y una bola de 17 mm (verificar): redondo, no de cacahuate
BULBO = [(4.4, 54), (4.7, 55), (4.7, 58), (5.0, 60), (6.8, 62.4), (8.1, 66), (8.5, 70), (8.2, 74), (7.0, 77.6), (5.0, 80), (2.5, 81.3), (0.05, 81.7)]
bs = nodo("sub_gotero_bulbo", got)
malla("gotero_bulbo", bs, lambda bm: torno(bm, curva(BULBO), 32, 0, tapas=(True, True)), ["hule_coral"], suave=True)
ba = nodo("sub_gotero_bulbo_apretado", got)
# apretado entre el pulgar y el índice: la bola se aplasta (más angosta de frente, más ancha de canto) y baja un poco
APRETADO = [(r, z if z < 60 else 60 + (z - 60) * 0.93) for r, z in BULBO]
_aplasta = lambda z: 1.0 if z < 60 else 1.0 - 0.42 * math.sin(math.pi * min(1.0, (z - 60) / 20.2)) ** 0.8
malla("gotero_bulbo_apretado", ba, lambda bm: torno(bm, [(r * _aplasta(z), z) for r, z in curva(APRETADO)], 32, 0, tapas=(True, True), sy=1.0), ["hule_coral"], suave=True)
bm_ap = bpy.data.objects["gotero_bulbo_apretado"].data
for v in bm_ap.vertices:                                                      # de canto se ensancha lo que de frente se angosta
    z = v.co.z / MM
    if z > 60:
        v.co.y *= 1.0 + 0.28 * math.sin(math.pi * min(1.0, (z - 60) / 20.2))

# ---------------------------------------------------------------- papel filtro: la tira que se usa (origen en la punta) y la pila
# la tira llega en diagonal desde el frente: a la derecha del cubreobjetos está la pinza de la laminilla
GIRO_PAPEL = math.radians(-38)
pap = nodo("sub_papel", RAIZ, (72, -110, MESA_Z + 0.3))
pap.rotation_euler.z = GIRO_PAPEL


def tira(bm, largo=40.0, ancho=8.0, z=0.0, mi=0, comba=1.2, segs=8):
    """Tira que sale de la punta (x = 0) hacia +x, con una comba suave de papel."""
    fil = [(bm.verts.new((largo * k / segs, -ancho / 2, z + comba * 4 * (k / segs) * (1 - k / segs))),
            bm.verts.new((largo * k / segs, ancho / 2, z + comba * 4 * (k / segs) * (1 - k / segs)))) for k in range(segs + 1)]
    for a, b in zip(fil, fil[1:]):
        bm.faces.new((a[0], b[0], b[1], a[1])).material_index = mi


sol_ = lambda ob: (ob.modifiers.new("grosor", "SOLIDIFY"), setattr(ob.modifiers["grosor"], "thickness", 0.25 * MM))
sol_(malla("papel", pap, lambda bm: tira(bm), ["papel_filtro"], suave=True))
pm = nodo("sub_papel_mojado", pap, (0, 0, 0.16))                              # la página escala x: 0 seco → 1 empapado
malla("papel_mojado_malla", pm, lambda bm: tira(bm, z=0.0), ["papel_mojado"], suave=True)
pila = nodo("sub_papel_pila", RAIZ, (72, -110, MESA_Z))
pila.rotation_euler.z = GIRO_PAPEL
for k, (dx, dy, g) in enumerate(((0, 0, 0.0), (1.5, 1.0, 0.05), (-1.0, 2.2, -0.04))):
    o = malla(f"papel_pila_{k}", pila, lambda bm: tira(bm, comba=0.0), ["papel_filtro"])
    o.location, o.rotation_euler = Vector((dx, dy + 14, 0.1 + 0.3 * k)) * MM, (0, 0, g)
    sol_(o)
usados = nodo("sub_papel_usados", RAIZ, (122, -100, MESA_Z))                   # aquí deja la página los empapados

# ---------------------------------------------------------------- cuenta, .blend y .glb
bpy.context.view_layer.update()
dg = bpy.context.evaluated_depsgraph_get()
total = 0
print("== triángulos por nodo")
for n in [o for o in bpy.data.objects if o.type == "EMPTY" and o.name.startswith("sub_")]:
    tri = 0
    for o in n.children:
        if o.type == "MESH":
            me = o.evaluated_get(dg).to_mesh()
            me.calc_loop_triangles()
            tri += len(me.loop_triangles)
    if tri:
        print(f"   {n.name}: {tri}")
    total += tri
print(f"   TOTAL: {total} triángulos")

if BLEND:
    bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(BLEND))
if SALIDA != "-":
  bpy.ops.export_scene.gltf(filepath=os.path.abspath(SALIDA), export_format="GLB", export_extras=True, export_apply=True,
                          export_yup=True, export_cameras=False, export_lights=False)
if SALIDA != "-":
    print(f"   GLB: {os.path.getsize(SALIDA) / 1024:.0f} KB (sin gltfpack)")
