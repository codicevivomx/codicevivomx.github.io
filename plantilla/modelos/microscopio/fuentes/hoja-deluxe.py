"""Hoja de render del microscopio deluxe, para que Gato apruebe el estilo (docs/tlahcuilo.md §2 y §7).

Estilo ilustrado de Tlahcuilo en Eevee: materiales de kit/npr.py (3 tonos pintados; metal en bandas con brillo
dibujado) y tinta del códice (#3A2716) con Freestyle: silueta gruesa, aristas finas. El moleteado y el grabado no
llevan arista de tinta (si no, se vuelven una mancha); su silueta sí.

    blender -b <microscopio-deluxe.blend> -P hoja-deluxe.py -- <salida.webp> [ancho de cada cuadro, 720]

Seis cuadros: frente, lado, 3/4 del taller; detalle del revólver y los objetivos, del macro y el micro, y del carro.
"""
import math
import os
import sys

import bpy
import numpy as np
from mathutils import Vector

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, "..", "..", "kit"))
import luz  # noqa: E402
import npr  # noqa: E402

ARGS = sys.argv[sys.argv.index("--") + 1:]
SALIDA = ARGS[0]
ANCHO = int(ARGS[1]) if len(ARGS) > 1 else 720
ALTO = round(ANCHO * 1.2)
TINTA, PAPEL = "3A2716", "EFE3C8"
sc = bpy.context.scene

# ---------------------------------------------------------------- materiales ilustrados (por cv_tipo)
def plano(nombre, hx):
    """Color sin luz (led encendido, rótulos)."""
    m, nt = npr._nuevo(nombre)
    rgb = nt.nodes.new("ShaderNodeRGB")
    rgb.outputs[0].default_value = (*npr.lin(hx), 1)
    return npr._salida(m, rgb.outputs[0])


hechos = {}
for ob in [o for o in bpy.data.objects if o.type == "MESH"]:
    for s in ob.material_slots:
        m = s.material
        if not m or m.name in hechos.values():
            continue
        if m.name not in hechos:
            tipo, hx, gris = m.get("cv_tipo", "toon"), m.get("cv_hex", "BBBBBB"), float(m.get("cv_gris", 0) or 0)
            if tipo == "metal":
                n = npr.material_metal_pintado(m.name + "_npr", gris=max(0.3, gris))
            elif tipo == "led":
                n = plano(m.name + "_npr", hx)
            else:
                n = npr.material_toon(m.name + "_npr", hex_base=hx, papel=0.4 if tipo in ("toon", "coral") else 0.0)
            hechos[m.name] = n
        s.material = hechos[m.name]

# ---------------------------------------------------------------- escena: luz, papel y tinta
npr.preparar_eevee()
luz.sol_tarde(fuerza=4.5, desde=(-0.6, -1.0), elevacion=38)
luz.cielo_frio(fondo=tuple(npr.lin(PAPEL)))
sc.render.film_transparent = False

# lo que no lleva arista fina: caras planas (moleteado y grabado) en su propio objeto, en la colección «sin_aristas»
sin_aristas = bpy.data.collections.new("sin_aristas")
sc.collection.children.link(sin_aristas)
for ob in [o for o in bpy.data.objects if o.type == "MESH"]:
    mol = ob.data.attributes.get("moleteado")
    planas = [p.index for p in ob.data.polygons if mol and mol.data[p.index].value]
    if not planas:
        continue
    for i in planas:                               # como las pintará Tlahcuilo (flatShading con cv_moleteado)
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

rotulos = bpy.data.collections.new("rotulos")
sc.collection.children.link(rotulos)

sc.render.use_freestyle = True
sc.render.line_thickness_mode = "ABSOLUTE"
sc.render.line_thickness = ANCHO / 720
vl = sc.view_layers[0]
vl.use_freestyle = True
fs = vl.freestyle_settings
fs.crease_angle = math.radians(128)
for ls in list(fs.linesets):
    fs.linesets.remove(ls)


def juego(nombre, grosor, tipos, excluir):
    ls = fs.linesets.new(nombre)
    ls.select_by_visibility = True
    ls.visibility = "VISIBLE"
    ls.select_by_edge_types = True
    for t in ("select_silhouette", "select_border", "select_crease", "select_external_contour"):
        setattr(ls, t, t in tipos)
    ls.select_by_collection = True
    ls.collection = excluir
    ls.collection_negation = "EXCLUSIVE"
    st = ls.linestyle
    st.color = npr.lin(TINTA)
    st.thickness = grosor
    st.caps = "ROUND"
    return ls


juego("silueta", 2.6, ("select_silhouette", "select_border", "select_external_contour"), rotulos)
juego("aristas", 0.9, ("select_crease",), sin_aristas)

# ---------------------------------------------------------------- cámara y cuadros
cam = bpy.data.objects.new("cam_hoja", bpy.data.cameras.new("cam_hoja"))
sc.collection.objects.link(cam)
sc.camera = cam
cam.data.type = "ORTHO"
cam.data.clip_end = 50
sc.render.resolution_x, sc.render.resolution_y = ANCHO, ALTO
mat_rotulo = plano("rotulo", TINTA)
cu = bpy.data.curves.new("rotulo", "FONT")
rot = bpy.data.objects.new("rotulo", cu)
rotulos.objects.link(rot)
rot.data.materials.append(mat_rotulo)
rot.parent = cam
me_f = bpy.data.meshes.new("fondo_rotulo")
me_f.from_pydata([(0, 0, 0), (1, 0, 0), (1, 1, 0), (0, 1, 0)], [], [(0, 1, 2, 3)])
me_f.materials.append(plano("fondo_rotulo", PAPEL))
fondo_rot = bpy.data.objects.new("fondo_rotulo", me_f)
rotulos.objects.link(fondo_rot)
fondo_rot.parent = cam


def nodos(*nombres):
    """Mallas bajo esos nodos (y sus hijos), en las dos colecciones."""
    def bajo(o, n):
        while o:
            if o.name == n:
                return True
            o = o.parent
        return False
    return [o for o in bpy.data.objects if o.type == "MESH" and any(bajo(o, n) for n in nombres)]


TODO = nodos("microscopio")


def cuadro(nombre, titulo, objs, direccion, margen=0.1, zoom=1.0, ocultar=()):
    d = Vector(direccion).normalized()
    cam.rotation_euler = (-d).to_track_quat("-Z", "Y").to_euler()
    pts = []
    dg = bpy.context.evaluated_depsgraph_get()
    for o in objs:
        pts += [o.matrix_world @ Vector(c) for c in o.evaluated_get(dg).bound_box]
    centro = sum(pts, Vector()) / len(pts)
    cam.location = centro + d * 20
    bpy.context.view_layer.update()
    inv = cam.matrix_world.inverted()
    loc = [inv @ p for p in pts]
    xs, ys = [p.x for p in loc], [p.y for p in loc]
    w, h = (max(xs) - min(xs)) * (1 + margen), (max(ys) - min(ys)) * (1 + margen)
    cam.location = cam.matrix_world @ Vector(((max(xs) + min(xs)) / 2, (max(ys) + min(ys)) / 2 + h * 0.04, 0))
    esc = max(h * 1.1, w * ALTO / ANCHO) / zoom              # vertical: ortho_scale es la altura del cuadro
    cam.data.ortho_scale = esc
    # rótulo arriba a la izquierda, en tinta
    mw, mh = esc / 2 * ANCHO / ALTO, esc / 2
    rot.data.body = titulo
    rot.data.size = esc * 0.04
    rot.location = (-mw + esc * 0.035, mh - esc * 0.06, -1)
    rot.rotation_euler = (0, 0, 0)
    bpy.context.view_layer.update()
    ancho_txt, pad = rot.dimensions.x, esc * 0.018           # recuadro de papel detrás del rótulo
    fondo_rot.scale = (ancho_txt + 2 * pad, esc * 0.04 + 2 * pad, 1)
    fondo_rot.location = (rot.location.x - pad, rot.location.y - pad - esc * 0.008, -1.001)
    for o in ocultar:
        o.hide_render = True
    ruta = os.path.join(os.path.dirname(SALIDA), f"_hoja-{nombre}.png")
    sc.render.image_settings.file_format = "PNG"
    sc.render.filepath = ruta
    bpy.ops.render.render(write_still=True)
    for o in ocultar:
        o.hide_render = False
    return ruta


rutas = [
    cuadro("frente", "Frente", TODO, (0, -1, 0.12)),
    cuadro("lado", "Lado", TODO, (1, 0, 0.12)),
    cuadro("taller", "3/4 (cámara del taller)", TODO, (1, -1, 0.95)),
    # en los detalles se quita lo que tapa (la platina bajo el revólver, el carro frente al macro)
    cuadro("revolver", "Revólver y objetivos (sin platina)", nodos("micro_revolver"), (0.35, -1, -0.28), margen=0.02,
           zoom=1.15, ocultar=nodos("micro_platina")),
    cuadro("perillas", "Macro y micro", nodos("micro_tornillo_macro", "micro_tornillo_micro"), (-0.6, -1, 0.15),
           margen=0.05),
    cuadro("carro", "Perillas del carro", nodos("micro_carro_perilla_x", "micro_carro_perilla_y"), (0.9, -0.8, 0.3),
           margen=0.5),
]

# ---------------------------------------------------------------- pegar en 3 × 2 sobre papel
imgs = [bpy.data.images.load(r) for r in rutas]
arr = [np.array(i.pixels[:], np.float32).reshape(ALTO, ANCHO, 4) for i in imgs]
sep = ANCHO // 30
W, H = ANCHO * 3 + sep * 4, ALTO * 2 + sep * 3
fondo = [*[c / 255 for c in bytes.fromhex(PAPEL)], 1.0]
out = np.empty((H, W, 4), np.float32)
out[:] = fondo
for k, a in enumerate(arr):
    fila, col = divmod(k, 3)
    y0 = H - sep - (fila + 1) * ALTO - fila * sep         # las imágenes de Blender van de abajo arriba
    x0 = sep + col * (ANCHO + sep)
    out[y0:y0 + ALTO, x0:x0 + ANCHO] = a
hoja = bpy.data.images.new("hoja", W, H, alpha=False)
hoja.pixels.foreach_set(out.ravel())
hoja.filepath_raw = SALIDA
hoja.file_format = "WEBP" if SALIDA.endswith(".webp") else "PNG"
sc.render.image_settings.quality = 88
hoja.save()
for r in rutas:
    os.remove(r)
print("HOJA", SALIDA, W, "×", H)
