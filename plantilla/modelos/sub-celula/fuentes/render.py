"""Renders isométricos de la escena del sub-simulador «Célula vegetal» (versión C del look-dev) y la hoja «B meta».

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
from mathutils import Vector

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, "..", "..", "kit"))
import luz  # noqa: E402
import npr  # noqa: E402

ARGS = sys.argv[sys.argv.index("--") + 1:]
SALIDA = ARGS[0]
ANCHO = int(ARGS[1]) if len(ARGS) > 1 else 1648
SOLO = ARGS[2].split(",") if len(ARGS) > 2 else None
TINTA = "3A2716"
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


def vidrio_hoja(m, hx, opacidad):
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
    brillo = npr._mat(nt, "MAXIMUM", npr._escalon(nt, bw.outputs[0], 0.95, 0.04),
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
            elif tipo in ("led", "plano"):
                n = plano(m.name + "_npr", hx)
            elif tipo in ("vidrio", "liquido"):
                n = npr.material_toon(m.name + "_npr", hex_base=hx, papel=0.0, temblor=0.015, giro_sombra=0.0,
                                      sat_sombra=1.0, borde=0.0)
                vidrio_hoja(n, hx, float(m.get("cv_opacidad", 0.45)))
            elif m.get("cv_parejo"):
                n = npr.material_toon(m.name + "_npr", hex_base=hx, papel=0.0, temblor=0.015, giro_sombra=0.0,
                                      sat_sombra=1.0, sombra=0.72, luz=1.05, borde=0.0)
            else:
                n = npr.material_toon(m.name + "_npr", hex_base=hx, papel=float(m.get("cv_grano", 0.0)),
                                      temblor=float(m.get("cv_temblor", 0.09)))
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
for ob in [o for o in bpy.data.objects if o.type == "MESH"]:
    mats = [s.material.name for s in ob.material_slots if s.material]
    if any(n.startswith(("grabado", "etiqueta", "papel_mojado", "liquido", "muestra", "led", "brillo")) for n in mats) and "vidrio_frasco_npr" not in mats:
        for c in list(ob.users_collection):
            c.objects.unlink(ob)
        sin_aristas.objects.link(ob)

sc.render.use_freestyle = True
sc.render.line_thickness_mode = "ABSOLUTE"
sc.render.line_thickness = ANCHO / 900
vl = sc.view_layers[0]
vl.use_freestyle = True
fs = vl.freestyle_settings
fs.crease_angle = math.radians(128)
for ls in list(fs.linesets):
    fs.linesets.remove(ls)


def juego(nombre, grosor, tipos):
    ls = fs.linesets.new(nombre)
    ls.select_by_visibility, ls.visibility, ls.select_by_edge_types = True, "VISIBLE", True
    for t in ("select_silhouette", "select_border", "select_crease", "select_external_contour"):
        setattr(ls, t, t in tipos)
    ls.select_by_collection, ls.collection, ls.collection_negation = True, sin_aristas, "EXCLUSIVE"
    st = ls.linestyle
    st.color, st.thickness, st.caps = npr.lin(TINTA), grosor, "ROUND"


juego("silueta", 2.6, ("select_silhouette", "select_border", "select_external_contour"))
juego("aristas", 0.9, ("select_crease",))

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
cu, cv, MW, MH = cuadro43(*caja_de([o for o in MALLAS if o.name != "mesa"],
                                   [Vector((x * MM, 0, 110 * MM)) for x in (-30, 30)] + [Vector((134 * MM, -70 * MM, -0.034))]), 1.06)
ALTO = round(ANCHO * 3 / 4)
PPM = ANCHO / MW                                         # pixeles por metro en «mesa»
MESA_U0, MESA_V1 = cu - MW / 2, cv + MH / 2              # esquina de arriba a la izquierda del cuadro «mesa»
# acción: la laminilla ocupa el 70 % del ancho y queda abajo del centro (arriba va el gotero, de 85 mm)
lu0, lu1, lv0, lv1 = caja_de(de("sub_laminilla"))
AW = (lu1 - lu0) / 0.70
AH = AW * 3 / 4
au, av = (lu0 + lu1) / 2, (lv0 + lv1) / 2 + AH * 0.20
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


FRENTES = {"frasco-sal-frente": "sub_frasco_sal", "frasco-llave-frente": "sub_frasco_llave"}
SUELTOS = de("sub_gotero", "sub_papel", "sub_gota", "sub_charco")
FIJOS = [o for o in MALLAS if o not in SUELTOS]
# capa: (objetos, nodo del ancla)
PIEZAS = {
    "gotero": ([o for o in de("sub_gotero") if not bajo(o, "sub_gotero_bulbo_apretado") and not bajo(o, "sub_gotero_liquido")], "sub_gotero"),
    "gotero-apretado": ([o for o in de("sub_gotero") if not bajo(o, "sub_gotero_bulbo") and not bajo(o, "sub_gotero_liquido")], "sub_gotero"),
    "gotero-liquido": (de("sub_gotero_liquido"), "sub_gotero"),
    "papel": ([o for o in de("sub_papel") if not bajo(o, "sub_papel_mojado")], "sub_papel"),
    "papel-mojado": (de("sub_papel_mojado"), "sub_papel"),
    "gota": (de("sub_gota"), "sub_gota"),
    "charco": (de("sub_charco"), "sub_charco"),
}
for capa, nodo_ in FRENTES.items():                      # el vidrio del frasco, para pintarlo encima del gotero guardado
    PIEZAS[capa] = ([o for o in de(nodo_) if "_liquido" not in o.name], nodo_)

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
for nombre, (objs, nodo_) in PIEZAS.items():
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
