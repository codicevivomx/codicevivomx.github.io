"""Renders isométricos de la mesa de un sub-simulador de microscopio (técnica C): la célula vegetal o el paramecio.

Mismo estilo que la hoja del microscopio deluxe de C (plantilla/modelos/microscopio/fuentes/hoja-deluxe.py, de donde
salen metal_bandas y vidrio_hoja): materiales de kit/npr.py por cv_tipo, sol de tarde, cielo frío y tinta #3A2716 con
Freestyle (silueta gruesa, aristas finas; los rótulos y los líquidos de adentro van sin arista).

Un solo ángulo (cámara ortográfica fija) y dos encuadres: «mesa» (todo) y «acción» (la laminilla de cerca). Las
piezas que se mueven se rinden solas, con fondo transparente, a la escala de «acción»; escena.json dice dónde va cada
capa y cómo se pasa de milímetros a pixeles (la proyección es lineal: mover una pieza es mover su capa). Los tres niveles de la página salen de estos mismos renders a distinta resolución (hacer-niveles.mjs).

    blender -b <sub-celula.blend> -P render.py -- <carpeta de salida> [ancho en px, 1648] [capas: base,gotero,…]
"""
import json
import math
import os
import sys

import bpy
from mathutils import Matrix, Vector

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, "..", "..", "kit"))
import luz  # noqa: E402
import npr  # noqa: E402

ARGS = sys.argv[sys.argv.index("--") + 1:]
SALIDA = ARGS[0]
ANCHO = int(ARGS[1]) if len(ARGS) > 1 else 1648
SOLO = ARGS[2].split(",") if len(ARGS) > 2 else None
TINTA = "3A2716"
CANTO = "5FAE85"                                         # el canto del vidrio (vidrio_canto, 4E9C74) un punto más claro: es una línea fina sobre la platina oscura
MM = 0.001
os.makedirs(SALIDA, exist_ok=True)
sc = bpy.context.scene


# ---------------------------------------------------------------- materiales ilustrados (como hoja-deluxe.py de C)
def plano(nombre, hx):
    m, nt = npr._nuevo(nombre)
    rgb = nt.nodes.new("ShaderNodeRGB")
    rgb.outputs[0].default_value = (*npr.lin(hx), 1)
    return npr._salida(m, rgb.outputs[0])


def metal_bandas(nombre, hx, pos, gris):
    m, nt = npr._nuevo(nombre)
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(tc.outputs["Reflection"], sep.inputs[0])
    t = npr._mat(nt, "MULTIPLY_ADD", sep.outputs["Z"], 0.5, 0.5)
    rampa = nt.nodes.new("ShaderNodeValToRGB")
    rampa.color_ramp.interpolation = "CONSTANT"
    el = rampa.color_ramp.elements
    while len(el) < len(pos):
        el.new(0.99)
    tinte = npr.lin(hx)
    tinte = [c / max(tinte) for c in tinte]
    for e, p, g in zip(el, pos, gris):
        e.position = p
        e.color = (*[g * c for c in tinte], 1)
    nt.links.new(t, rampa.inputs[0])
    return npr._salida(m, rampa.outputs["Color"])


def transparentar(m, opacidad):
    nt = m.node_tree
    out = next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL")
    src = out.inputs["Surface"].links[0].from_socket
    mix, tr = nt.nodes.new("ShaderNodeMixShader"), nt.nodes.new("ShaderNodeBsdfTransparent")
    mix.inputs[0].default_value = 1.0 - opacidad
    nt.links.new(src, mix.inputs[1])
    nt.links.new(tr.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs["Surface"])
    try:
        m.surface_render_method = "BLENDED"
    except AttributeError:
        m.blend_method = "BLEND"
    return m


def vidrio_hoja(m, hx, opacidad, sol=1.0):
    nt = m.node_tree
    out = next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL")
    em = out.inputs["Surface"].links[0].from_node
    col = em.inputs["Color"].links[0].from_socket
    gl = nt.nodes.new("ShaderNodeBsdfGlossy")
    gl.inputs["Roughness"].default_value = 0.08
    s2 = nt.nodes.new("ShaderNodeShaderToRGB")
    nt.links.new(gl.outputs[0], s2.inputs[0])
    bw = nt.nodes.new("ShaderNodeRGBToBW")
    nt.links.new(s2.outputs["Color"], bw.inputs[0])
    lw = nt.nodes.new("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.3
    brillo = npr._mat(nt, "MAXIMUM", npr._mat(nt, "MULTIPLY", npr._escalon(nt, bw.outputs[0], 0.95, 0.04), sol),
                      npr._mat(nt, "MULTIPLY", npr._escalon(nt, lw.outputs["Facing"], 0.8, 0.06), 0.55))
    nt.links.new(npr._mix(nt, col, (1.0, 1.0, 1.0), brillo), em.inputs["Color"])
    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
    tr.inputs["Color"].default_value = (*npr.lin(hx), 1)
    mix = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(npr._mat(nt, "MAXIMUM", opacidad * opacidad * 0.6, brillo), mix.inputs[0])
    nt.links.new(tr.outputs[0], mix.inputs[1])
    nt.links.new(em.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs["Surface"])
    m.use_backface_culling = True
    try:
        m.surface_render_method = "BLENDED"
    except AttributeError:
        m.blend_method = "BLEND"
    return m


hechos = {}
for ob in [o for o in bpy.data.objects if o.type == "MESH"]:
    for s in ob.material_slots:
        m = s.material
        if not m or m.name in [x.name for x in hechos.values()]:
            continue
        if m.name not in hechos:
            tipo, hx = m.get("cv_tipo", "toon"), m.get("cv_hex", "BBBBBB")
            if tipo == "metal" and "cv_bandas_pos" in m:
                n = metal_bandas(m.name + "_npr", hx, list(m["cv_bandas_pos"]), list(m["cv_bandas_gris"]))
            elif tipo == "metal":
                n = npr.material_metal_pintado(m.name + "_npr", gris=max(0.3, float(m.get("cv_gris", 0) or 0)))
            elif tipo in ("led", "plano"):
                n = plano(m.name + "_npr", hx)
            elif tipo in ("vidrio", "liquido"):
                n = npr.material_toon(m.name + "_npr", hex_base=hx, papel=0.0, temblor=0.015, giro_sombra=0.0,
                                      sat_sombra=1.0, borde=0.0)
                vidrio_hoja(n, hx, float(m.get("cv_opacidad", 0.45)), float(m.get("cv_brillo", 1)))
            elif m.get("cv_parejo"):
                n = npr.material_toon(m.name + "_npr", hex_base=hx, papel=0.0, temblor=0.015, giro_sombra=0.0,
                                      sat_sombra=1.0, sombra=0.72, luz=1.05, borde=0.0)
            else:
                n = npr.material_toon(m.name + "_npr", hex_base=hx, papel=float(m.get("cv_grano", 0.0)),
                                      temblor=float(m.get("cv_temblor", 0.09)))
                if "cv_opacidad" in m:
                    transparentar(n, float(m["cv_opacidad"]))
            hechos[m.name] = n
        s.material = hechos[m.name]

# ---------------------------------------------------------------- luz y tinta
npr.preparar_eevee()
luz.sol_tarde(fuerza=4.5, desde=(-0.6, -1.0), elevacion=38)
luz.cielo_frio(fondo=(1, 1, 1))
sc.render.film_transparent = True
sc.render.image_settings.file_format = "PNG"
sc.render.image_settings.color_mode = "RGBA"

sin_aristas = bpy.data.collections.new("sin_aristas")
sc.collection.children.link(sin_aristas)
# el vidrio de la pipeta lleva su propia tinta, fina y gris azulada (con la sepia gruesa el tubo eran dos hilos negros)
tinta_vidrio = bpy.data.collections.new("tinta_vidrio")
sc.collection.children.link(tinta_vidrio)
for ob in [o for o in bpy.data.objects if o.type == "MESH" and o.name == "gotero_vidrio"]:
    for c in list(ob.users_collection):
        c.objects.unlink(ob)
    tinta_vidrio.objects.link(ob)
# La laminilla y el cubreobjetos no llevan tinta sepia: su borde es el canto verdoso del vidrio, completo y fino, como
# en las hojas del microscopio deluxe de C (con la sepia gruesa eran un marco café, y sobre la platina oscura se perdía).
tinta_canto = bpy.data.collections.new("tinta_canto")
sc.collection.children.link(tinta_canto)
for ob in [o for o in bpy.data.objects if o.type == "MESH" and o.name in ("laminilla", "cubre")]:
    for c in list(ob.users_collection):
        c.objects.unlink(ob)
    tinta_canto.objects.link(ob)
for ob in [o for o in bpy.data.objects if o.type == "MESH" and o.name not in tinta_canto.objects]:
    mats = [s.material.name for s in ob.material_slots if s.material]
    if any(n.startswith(("grabado", "etiqueta", "papel_mojado", "liquido", "muestra", "led", "brillo")) for n in mats) and "vidrio_frasco_npr" not in mats:
        for c in list(ob.users_collection):
            c.objects.unlink(ob)
        sin_aristas.objects.link(ob)

for ob in [o for o in bpy.data.objects if o.type == "MESH" and o.name not in sin_aristas.objects and o.name not in tinta_vidrio.objects and o.name not in tinta_canto.objects]:
    mol = ob.data.attributes.get("moleteado")
    grabado = {i for i, s_ in enumerate(ob.material_slots) if s_.material and s_.material.name.startswith("grabado")}
    planas = [p.index for p in ob.data.polygons if (mol and mol.data[p.index].value) or p.material_index in grabado]
    if not planas or len(planas) == len(ob.data.polygons):
        continue
    for i in planas:
        ob.data.polygons[i].use_smooth = False
    bpy.ops.object.select_all(action="DESELECT")
    bpy.context.view_layer.objects.active = ob
    ob.select_set(True)
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="DESELECT")
    bpy.ops.object.mode_set(mode="OBJECT")
    for i in planas:
        ob.data.polygons[i].select = True
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.separate(type="SELECTED")
    bpy.ops.object.mode_set(mode="OBJECT")
    for o in bpy.context.selected_objects:
        if o is not ob:
            for c in list(o.users_collection):
                c.objects.unlink(o)
            sin_aristas.objects.link(o)

sc.render.use_freestyle = True
sc.render.line_thickness_mode = "ABSOLUTE"
sc.render.line_thickness = ANCHO / 900
vl = sc.view_layers[0]
vl.use_freestyle = True
fs = vl.freestyle_settings
fs.crease_angle = math.radians(128)
for ls in list(fs.linesets):
    fs.linesets.remove(ls)


# Las cuatro orillas de arriba del cubreobjetos van marcadas: su silueta de atrás y de la izquierda queda 4 micras
# debajo de la franja verde del canto y la tinta la daba por tapada (solo salían la de abajo y la de la derecha).
for ob in [o for o in tinta_canto.objects if o.name == "cubre"]:
    me = ob.data
    xs, ys, zs = ([v.co[i] for v in me.vertices] for i in range(3))
    lados = ((0, min(xs)), (0, max(xs)), (1, min(ys)), (1, max(ys)))
    marcas = []
    for e in me.edges:
        a, b = me.vertices[e.vertices[0]].co, me.vertices[e.vertices[1]].co
        arriba = min(a[2], b[2]) > max(zs) - 1e-7
        marcas.append(arriba and any(abs(a[i] - k) < 1e-7 and abs(b[i] - k) < 1e-7 for i, k in lados))
    at = me.attributes.get("freestyle_edge") or me.attributes.new("freestyle_edge", "BOOLEAN", "EDGE")
    at.data.foreach_set("value", marcas)
    print(f"cubreobjetos: {sum(marcas)} aristas marcadas para la tinta")

sin_tinta_sepia = bpy.data.collections.new("sin_tinta_sepia")   # lo que no lleva la tinta sepia: sin aristas y el vidrio fino
sc.collection.children.link(sin_tinta_sepia)
for ob in list(sin_aristas.objects) + list(tinta_vidrio.objects) + list(tinta_canto.objects):
    sin_tinta_sepia.objects.link(ob)


def juego(nombre, grosor, tipos, color=TINTA, solo=None):
    ls = fs.linesets.new(nombre)
    ls.select_by_visibility, ls.visibility, ls.select_by_edge_types = True, "VISIBLE", True
    for t in ("select_silhouette", "select_border", "select_crease", "select_external_contour", "select_edge_mark"):
        setattr(ls, t, t in tipos)
    ls.select_by_collection = True
    ls.collection, ls.collection_negation = (solo, "INCLUSIVE") if solo else (sin_tinta_sepia, "EXCLUSIVE")
    st = ls.linestyle
    st.color, st.thickness, st.caps = npr.lin(color), grosor, "ROUND"


juego("silueta", 2.6, ("select_silhouette", "select_border", "select_external_contour"))
juego("aristas", 0.9, ("select_crease",))
juego("vidrio", 1.1, ("select_silhouette", "select_border", "select_external_contour"), color="6F8E99", solo=tinta_vidrio)
juego("canto", 1.5, ("select_silhouette", "select_external_contour", "select_edge_mark"), color=CANTO, solo=tinta_canto)

# ---------------------------------------------------------------- cámara fija (un solo ángulo, dos encuadres)
# «mesa»: todo lo que se usa. «acción»: la laminilla de cerca (la página se acerca sola cuando llevas el gotero o el
# papel a la platina). Las piezas que se mueven se rinden solas, a la escala de «acción», cada una con su ancla (el
# pixel donde queda el origen de su nodo): mover una pieza es mover su capa, porque la proyección es lineal.
DIR = Vector((0.55, -1.0, 0.92)).normalized()           # desde el frente, un poco a la derecha y arriba
cam = bpy.data.objects.new("cam_sub", bpy.data.cameras.new("cam_sub"))
sc.collection.objects.link(cam)
sc.camera = cam
cam.data.type, cam.data.clip_start, cam.data.clip_end = "ORTHO", 0.01, 50
cam.rotation_euler = (-DIR).to_track_quat("-Z", "Y").to_euler()
bpy.context.view_layer.update()
ROT = cam.matrix_world.to_3x3()
EJE_X, EJE_Y = ROT @ Vector((1, 0, 0)), ROT @ Vector((0, 1, 0))
MALLAS = [o for o in bpy.data.objects if o.type == "MESH"]
dg = bpy.context.evaluated_depsgraph_get()
plano_de = lambda p: (p.dot(EJE_X), p.dot(EJE_Y))       # metros en el plano de la cámara


def caja_de(objs, extra=()):
    pts = [o.matrix_world @ Vector(c) for o in objs for c in o.evaluated_get(dg).bound_box] + list(extra)
    us, vs = [plano_de(p)[0] for p in pts], [plano_de(p)[1] for p in pts]
    return min(us), max(us), min(vs), max(vs)


def bajo(o, nombre):
    while o:
        if o.name == nombre:
            return True
        o = o.parent
    return False


def de(*nombres):
    return [o for o in MALLAS if any(bajo(o, n) for n in nombres)]


def cuadro43(u0, u1, v0, v1, margen):
    w, h = (u1 - u0) * margen, (v1 - v0) * margen
    w, h = max(w, h * 4 / 3), max(h, w * 3 / 4)
    return (u0 + u1) / 2, (v0 + v1) / 2, w, h


# mesa: todo menos la mesa (se sale del cuadro), con aire arriba para el gotero levantado y a la derecha para los usados
N_ = lambda n: bpy.data.objects[n].matrix_world.translation
TIPOS = [o.name[len("sub_frasco_"):] for o in bpy.data.objects if o.type == "EMPTY" and o.name.startswith("sub_frasco_") and not o.name.endswith("_liquido")]
TIPOS.sort(key=lambda t: bpy.data.objects["sub_frasco_" + t].matrix_world.translation.x, reverse=True)   # de derecha a izquierda
PRIMERO = min(TIPOS, key=lambda t: (bpy.data.objects["sub_frasco_" + t].matrix_world.translation - bpy.data.objects["sub_gotero"].matrix_world.translation).length)
cu, cv, MW, MH = cuadro43(*caja_de(de("sub_laminilla", *["sub_frasco_" + t for t in TIPOS], "sub_tarro_charco", "sub_papel_pila", "micro_carro", "micro_condensador"),
                                   [Vector((x * MM, 0, 92 * MM)) for x in (-50, 30)] + [N_("sub_papel_usados") + Vector((0.045, 0, 0))]
                                   + [Vector((x * MM, -80 * MM, N_("sub_papel_pila").z)) for x in (-66, 68)]), 1.05)
ALTO = round(ANCHO * 3 / 4)
PPM = ANCHO / MW                                         # pixeles por metro en «mesa»
MESA_U0, MESA_V1 = cu - MW / 2, cv + MH / 2              # esquina de arriba a la izquierda del cuadro «mesa»
# acción: la laminilla ocupa el 70 % del ancho y queda abajo del centro (arriba va el gotero, de 85 mm)
lu0, lu1, lv0, lv1 = caja_de(de("sub_laminilla"))
# caben: la laminilla, el gotero inclinado con la punta en la orilla izquierda del cubreobjetos (hasta su bulbo, que es
# de donde lo lleva el dedo) y la tira de papel puesta en la orilla derecha
INCL, HACIA = math.radians(32), Vector((-0.5, -0.866, 0)).normalized()
EJE_INCL = Vector((0, 0, 1)).cross(HACIA).normalized()
_bulbo = Matrix.Rotation(INCL, 3, EJE_INCL) @ Vector((0, 0, 85))
_giro = bpy.data.objects["sub_papel"].rotation_euler.z
_extra = [Vector((-11.6, 0, 14)) * MM + (_bulbo + d) * MM for d in (Vector((-9, 0, 0)), Vector((9, 0, 0)), Vector((0, 0, 9)))]
_extra.append(Vector((11.2 + 42 * math.cos(_giro), -1 + 42 * math.sin(_giro), 1.3)) * MM)
au0, au1, av0, av1 = caja_de(de("sub_laminilla"), _extra)
au, av, AW, AH = cuadro43(au0, au1, av0, av1, 1.07)
ESCALA = MW / AW                                         # cuántas veces se acerca
GROSOR = ANCHO / 900
TINTA_CERCA = ESCALA ** 0.5                                # de cerca la tinta engorda, pero menos que el dibujo


def rendir(ruta, objs, uc, vc, w, h, px_w, px_h, grosor):
    for o in MALLAS:
        o.hide_render = o not in objs
    cam.location = EJE_X * uc + EJE_Y * vc + DIR * 5
    cam.data.ortho_scale = max(w, h)
    sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = px_w, px_h, 100
    sc.render.line_thickness = grosor
    sc.render.filepath = ruta
    bpy.ops.render.render(write_still=True)


def a_px(p_mm):
    """Punto del mundo (mm) → pixel del cuadro «mesa» (origen arriba a la izquierda)."""
    u, v = plano_de(Vector(p_mm) * MM)
    return [(u - MESA_U0) * PPM, (MESA_V1 - v) * PPM]


# el vidrio de un frasco (todos son iguales), para pintarlo encima del gotero que descansa en cada uno
FRENTES = {"frasco-frente": "sub_frasco_" + PRIMERO}
# En el paramecio las perillas del carro mueven la laminilla (modelos.py la marca con cv_movil): sale de «base» y va en
# su capa. Para que el objetivo, la pinza y lo demás la sigan tapando, la capa es un recorte del cuadro completo: se
# rinde el recuadro con ella («laminilla-con») y su máscara («laminilla-mascara»: la laminilla opaca y lo fijo como
# hueco, «holdout») y hacer-niveles.mjs se queda con el color de la primera donde la segunda tiene alfa. Antes se
# recortaba por diferencia con el cuadro sin laminilla y se perdía casi todo el borde: vidrio claro sobre platina oscura.
LAM_MOVIL = bool(bpy.data.objects["sub_laminilla"].get("cv_movil"))
# Con la laminilla va el carro entero (barra con su regla, pinza y las dos perillas): es el que la empuja. En el deluxe
# de C el nodo «micro_carro» se mueve completo en los dos ejes (demo.js: micro_carro.position.set(carroX, 0, −carroY)).
LAMINILLA = [o for o in de("sub_laminilla", "micro_carro") if not bajo(o, "sub_charco")] if LAM_MOVIL else []
SUELTOS = de("sub_gotero", "sub_papel", "sub_gota", "sub_charco") + LAMINILLA
FIJOS = [o for o in MALLAS if o not in SUELTOS]
# capa: (objetos, nodo del ancla)
PIEZAS = {
    "gotero": ([o for o in de("sub_gotero") if not bajo(o, "sub_gotero_bulbo_apretado") and not bajo(o, "sub_gotero_liquido")], "sub_gotero"),
    "gotero-apretado": ([o for o in de("sub_gotero") if not bajo(o, "sub_gotero_bulbo") and not bajo(o, "sub_gotero_liquido")], "sub_gotero"),
    "gotero-llevado": ([o for o in de("sub_gotero") if not bajo(o, "sub_gotero_bulbo_apretado") and not bajo(o, "sub_gotero_liquido")], "sub_gotero"),
    "gotero-llevado-apretado": ([o for o in de("sub_gotero") if not bajo(o, "sub_gotero_bulbo") and not bajo(o, "sub_gotero_liquido")], "sub_gotero"),
    "papel": ([o for o in de("sub_papel") if not bajo(o, "sub_papel_mojado")], "sub_papel"),
    "papel-mojado": (de("sub_papel_mojado"), "sub_papel"),
    "gota": (de("sub_gota"), "sub_gota"),
    "charco": (de("sub_charco"), "sub_charco"),
}
for t in TIPOS:                                         # el líquido del gotero, del color del frasco de donde se llenó
    PIEZAS[f"gotero-liquido-{t}"] = (de("sub_gotero_liquido"), "sub_gotero")
    PIEZAS[f"gotero-llevado-liquido-{t}"] = (de("sub_gotero_liquido"), "sub_gotero")
LIQ_GOTERO = bpy.data.objects["gotero_liquido_malla"]
for capa, nodo_ in FRENTES.items():                      # el vidrio del frasco, para pintarlo encima del gotero guardado
    PIEZAS[capa] = ([o for o in de(nodo_) if o.name.endswith("_vidrio")], nodo_)

escena = {"ancho": ANCHO, "alto": ALTO, "px_por_mm": round(PPM * MM, 4), "escala_accion": round(ESCALA, 4), "capas": {}}
quiere = lambda n: not SOLO or n in SOLO
if quiere("base"):
    rendir(os.path.join(SALIDA, "base.png"), FIJOS, cu, cv, MW, MH, ANCHO, ALTO, GROSOR)
if quiere("todo"):                                       # todo junto (el gotero en su frasco), para la hoja y «B meta»
    rendir(os.path.join(SALIDA, "todo.png"), [o for o in MALLAS if not bajo(o, "sub_gotero_bulbo_apretado") and not bajo(o, "sub_gota")],
           cu, cv, MW, MH, ANCHO, ALTO, GROSOR)
if quiere("base-accion"):
    rendir(os.path.join(SALIDA, "base-accion.png"), FIJOS, au, av, AW, AH, ANCHO, ALTO, GROSOR * TINTA_CERCA)
x0, y0 = (au - AW / 2 - MESA_U0) * PPM, (MESA_V1 - (av + AH / 2)) * PPM
escena["capas"]["base"] = {"x": 0, "y": 0, "w": ANCHO, "h": ALTO, "px": [ANCHO, ALTO]}
escena["capas"]["base-accion"] = {"x": round(x0, 2), "y": round(y0, 2), "w": round(AW * PPM, 2), "h": round(AH * PPM, 2), "px": [ANCHO, ALTO]}
PPA = PPM * ESCALA                                       # pixeles por metro de las piezas sueltas
# El gotero se lleva inclinado 32° hacia el frente y la izquierda (así se mete bajo el revólver, como en la vida real); en
# su frasco descansa derecho. Las capas «gotero-llevado*» se rinden con el nodo inclinado; la punta (el ancla) no se mueve.
GOT = bpy.data.objects["sub_gotero"]
GOT_DERECHO = GOT.matrix_basis.copy()
for nombre, (objs, nodo_) in PIEZAS.items():
    GOT.matrix_basis = GOT_DERECHO @ Matrix.Rotation(INCL, 4, EJE_INCL) if "llevado" in nombre else GOT_DERECHO
    if "-liquido-" in nombre:
        LIQ_GOTERO.material_slots[0].material = bpy.data.objects[f"sub_frasco_{nombre.split('-liquido-')[1]}_liquido_malla"].material_slots[0].material
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    u0, u1, v0, v1 = caja_de(objs)
    m = 6 / PPA                                          # aire para la tinta
    u0, u1, v0, v1 = u0 - m, u1 + m, v0 - m, v1 + m
    pw, ph = max(2, round((u1 - u0) * PPA)), max(2, round((v1 - v0) * PPA))
    w, h = pw / PPA, ph / PPA
    if quiere(nombre):
        rendir(os.path.join(SALIDA, f"{nombre}.png"), objs, u0 + w / 2, v1 - h / 2, w, h, pw, ph, GROSOR * TINTA_CERCA)
    un, vn = plano_de(bpy.data.objects[nodo_].matrix_world.translation)
    # ancla: dónde queda el origen del nodo dentro de la imagen, en pixeles de «mesa» (la imagen mide w × h en esos pixeles)
    escena["capas"][nombre] = {"nodo": nodo_, "ancla": [round((un - u0) * PPM, 3), round((v1 - vn) * PPM, 3)],
                               "w": round(w * PPM, 3), "h": round(h * PPM, 3), "px": [pw, ph]}
    print(f"capa {nombre}: {pw} × {ph} px")

GOT.matrix_basis = GOT_DERECHO
bpy.context.view_layer.update()
if LAM_MOVIL:
    dg = bpy.context.evaluated_depsgraph_get()
    u0, u1, v0, v1 = caja_de(LAMINILLA)
    m = 14 / PPA                                         # aire para la tinta y la sombra
    u0, u1, v0, v1 = u0 - m, u1 + m, v0 - m, v1 + m
    pw, ph = max(2, round((u1 - u0) * PPA)), max(2, round((v1 - v0) * PPA))
    w, h = pw / PPA, ph / PPA
    if quiere("laminilla"):
        rendir(os.path.join(SALIDA, "laminilla-con.png"), FIJOS + LAMINILLA, u0 + w / 2, v1 - h / 2, w, h, pw, ph, GROSOR * TINTA_CERCA)
        opaco = plano("mascara_laminilla", "FFFFFF")
        hueco = transparentar(plano("mascara_hueco", "FFFFFF"), 0.0)   # el vidrio claro no tapa: debajo se ve la platina fija
        antes = [(o, [s_.material for s_ in o.material_slots]) for o in LAMINILLA]
        for o, _ in antes:
            for s_ in o.material_slots:
                s_.material = hueco if s_.material and s_.material.name.startswith("vidrio_laminilla") else opaco
        tapa, nt_ = npr._nuevo("mascara_tapa")           # lo fijo recorta la máscara y sigue tapando la tinta (is_holdout no la tapa)
        nt_.links.new(nt_.nodes.new("ShaderNodeHoldout").outputs[0], next(n for n in nt_.nodes if n.type == "OUTPUT_MATERIAL").inputs["Surface"])
        antes_f = [(o, [s_.material for s_ in o.material_slots]) for o in FIJOS]
        for o, _ in antes_f:
            for s_ in o.material_slots:
                s_.material = tapa
        sepia = [ls for ls in fs.linesets if ls.name in ("silueta", "aristas")]
        solo_movil, sin_movil = bpy.data.collections.new("tinta_movil"), bpy.data.collections.new("sin_tinta_fija")
        for o in LAMINILLA:                              # en la máscara solo cuenta la tinta de lo que se mueve
            sin_movil.objects.link(o)
            if o.name not in sin_tinta_sepia.objects:
                solo_movil.objects.link(o)
        for o in sin_tinta_sepia.objects:
            if o.name not in sin_movil.objects:
                sin_movil.objects.link(o)
        for ls in sepia:
            ls.collection, ls.collection_negation = solo_movil, "INCLUSIVE"
        rendir(os.path.join(SALIDA, "laminilla-mascara.png"), FIJOS + LAMINILLA, u0 + w / 2, v1 - h / 2, w, h, pw, ph, GROSOR * TINTA_CERCA)
        for ls in fs.linesets:                           # y la tinta de lo fijo que pisa la laminilla se le resta
            ls.show_render = ls.name != "canto"
        for ls in sepia:
            ls.collection, ls.collection_negation = sin_movil, "EXCLUSIVE"
        for o, _ in antes:
            for s_ in o.material_slots:
                s_.material = tapa
        rendir(os.path.join(SALIDA, "laminilla-tapa.png"), FIJOS + LAMINILLA, u0 + w / 2, v1 - h / 2, w, h, pw, ph, GROSOR * TINTA_CERCA)
        for ls in fs.linesets:
            ls.show_render = True
        for ls in sepia:
            ls.collection, ls.collection_negation = sin_tinta_sepia, "EXCLUSIVE"
        for o, mats_ in antes + antes_f:
            for s_, m_ in zip(o.material_slots, mats_):
                s_.material = m_
    un, vn = plano_de(bpy.data.objects["sub_laminilla"].matrix_world.translation)
    escena["capas"]["laminilla"] = {"nodo": "sub_laminilla", "ancla": [round((un - u0) * PPM, 3), round((v1 - vn) * PPM, 3)],
                                    "w": round(w * PPM, 3), "h": round(h * PPM, 3), "px": [pw, ph]}
    print(f"capa laminilla: {pw} × {ph} px")
bulbo = Matrix.Rotation(INCL, 3, EJE_INCL) @ Vector((0, 0, 70))      # dónde queda el bulbo (70 mm sobre la punta) al llevarlo
escena["gotero_llevado"] = [round(c, 3) for c in bulbo]
giro = bpy.data.objects["sub_papel"].rotation_euler.z
escena["frascos"] = [PRIMERO] + [t for t in TIPOS if t != PRIMERO]   # el primero: donde descansa el gotero al empezar
escena["papel_dir"] = [round(math.cos(giro), 5), round(math.sin(giro), 5)]
# mm → pixeles de «mesa»: p = origen + x·ex + y·ey + z·ez
o0 = a_px((0, 0, 0))
escena["origen"] = [round(c, 3) for c in o0]
for eje, v in (("ex", (1, 0, 0)), ("ey", (0, 1, 0)), ("ez", (0, 0, 1))):
    p = a_px(Vector(v) * 100)
    escena[eje] = [round((p[0] - o0[0]) / 100, 5), round((p[1] - o0[1]) / 100, 5)]
# dónde está cada nodo en la escena de Blender (mm): la versión C mueve las capas igual que la B mueve los nodos
escena["nodos"] = {o.name: [round(c / MM, 3) for c in o.matrix_world.translation]
                   for o in bpy.data.objects if o.type == "EMPTY" and o.name.startswith("sub_")}
escena["camara"] = {"dir": [round(c, 5) for c in DIR], "ancho_mm": round(MW / MM, 2), "alto_mm": round(MH / MM, 2),
                    "centro_mm": [round(c / MM, 2) for c in (EJE_X * cu + EJE_Y * cv)],
                    "accion": {"ancho_mm": round(AW / MM, 2), "centro_mm": [round(c / MM, 2) for c in (EJE_X * au + EJE_Y * av)]}}
if not SOLO:
    with open(os.path.join(SALIDA, "escena.json"), "w", encoding="utf-8") as f:
        json.dump(escena, f, ensure_ascii=False, indent=1)
print(json.dumps({k: v for k, v in escena.items() if k != "nodos"}))
