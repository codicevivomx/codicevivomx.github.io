"""Hoja de render deluxe de un instrumento (microscopio, balanza, mechero, separación o estereoscopio), para que Gato apruebe el estilo (docs/tlahcuilo.md §2 y §7).

Estilo ilustrado de Tlahcuilo en Eevee: materiales de kit/npr.py (3 tonos pintados; metal en bandas con brillo
dibujado) y tinta del códice (#3A2716) con Freestyle: silueta gruesa, aristas finas. El moleteado y el grabado no
llevan arista de tinta (si no, se vuelven una mancha); su silueta sí.

    blender -b <microscopio-deluxe.blend> -P hoja-deluxe.py -- <salida.webp> [ancho de cada cuadro, 720] [cuadros: taller,luz,…]

Los cuadros de cada instrumento están en <instrumento>/fuentes/cuadros-hoja.py (el del microscopio, abajo; el de la
balanza, sus 18 con escalas y jinetes de cerca). El instrumento sale del nodo raíz del .blend.

Dieciocho cuadros (CUADROS; el tercer argumento escoge cuáles): frente, lado, 3/4 del taller, revólver y objetivos; macro
y micro con el anillo de tensión, carro, los cuatro objetivos, sus puntas desde abajo y el ocular de cerca (para leer el grabado); tope de la
platina, zona de la luz, iris con el portafiltros abierto y la laminilla con cebolla y con frotis de mejilla, y el frasco de aceite.
"""
import math
import os
import sys

import bpy
import numpy as np
from mathutils import Matrix, Vector

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, "..", "..", "kit"))
import luz  # noqa: E402
import npr  # noqa: E402

ARGS = sys.argv[sys.argv.index("--") + 1:]
SALIDA = ARGS[0]
ANCHO = int(ARGS[1]) if len(ARGS) > 1 else 720
ALTO = round(ANCHO * 1.2)
TINTA, PAPEL = "3A2716", "EFE3C8"
# hoja de niveles (hoja-niveles.sh): el nivel va al principio de cada rótulo y los cuadros se quedan en su carpeta
NIVEL_TITULO = os.environ.get("HOJA_NIVEL", "")
GUARDAR = os.environ.get("HOJA_GUARDAR") == "1"
sc = bpy.context.scene
RAIZ = next(n for n in ("microscopio", "balanza", "mechero", "separacion", "estereoscopio") if n in bpy.data.objects)

# ---------------------------------------------------------------- materiales ilustrados (por cv_tipo)
def plano(nombre, hx):
    """Color sin luz (led encendido, rótulos)."""
    m, nt = npr._nuevo(nombre)
    rgb = nt.nodes.new("ShaderNodeRGB")
    rgb.outputs[0].default_value = (*npr.lin(hx), 1)
    return npr._salida(m, rgb.outputs[0])


def metal_bandas(nombre, hx, pos, gris):
    """Cromo ilustrado (docs/tlahcuilo.md, «Para A»): escalones duros según la z del reflejo, en el gris de cada parada
    y teñidos con cv_hex. Las bandas siguen el torneado de cada pieza."""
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
    return npr._salida(m, rampa.outputs["Color"])      # sin brillo de sol: en el 4× y el 100× salía como punto blanco


def transparentar(m, opacidad):
    """El material tapa solo «opacidad» (0–1): el resto deja ver lo de atrás (la tinta dibuja sus orillas)."""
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
    """Vidrio de verdad en la hoja: lo de atrás pasa teñido con el color del vidrio (sobre negro se ve casi negro; con
    luz atrás, del color del vidrio), una capa de su tono (opacidad² × 0.6: casi nada en el vidrio claro, más en el canto y en lo teñido) y encima solo sus brillos: el reflejo
    del sol y las orillas rasantes. Sin caras de atrás (no se apilan capas lechosas)."""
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
    # reflejo de la ventana en las caras de arriba: dos franjas en diagonal (coordenadas del objeto), como se pinta
    # el vidrio plano
    tc = nt.nodes.new("ShaderNodeTexCoord")
    so = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(tc.outputs["Object"], so.inputs[0])
    sn = nt.nodes.new("ShaderNodeSeparateXYZ")
    geo = nt.nodes.new("ShaderNodeNewGeometry")
    nt.links.new(geo.outputs["Normal"], sn.inputs[0])
    t = npr._mat(nt, "MULTIPLY_ADD", so.outputs["X"], 0.7, so.outputs["Y"])           # metros, en diagonal
    franja = lambda a_, b_: npr._mat(nt, "MULTIPLY", npr._escalon(nt, t, a_, 0.0006),
                                     npr._mat(nt, "SUBTRACT", 1.0, npr._escalon(nt, t, b_, 0.0006)))
    reflejo = npr._mat(nt, "MULTIPLY", npr._mat(nt, "ADD", franja(-0.004, 0.0015), franja(0.004, 0.0055)),
                       npr._mat(nt, "MULTIPLY", npr._escalon(nt, sn.outputs["Z"], 0.6, 0.1), 0.45))
    brillo = npr._mat(nt, "MAXIMUM", brillo, reflejo)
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
        if not m or m.name in hechos.values():
            continue
        if m.name not in hechos:
            tipo, hx, gris = m.get("cv_tipo", "toon"), m.get("cv_hex", "BBBBBB"), float(m.get("cv_gris", 0) or 0)
            if tipo == "metal" and "cv_bandas_pos" in m:
                n = metal_bandas(m.name + "_npr", hx, list(m["cv_bandas_pos"]), list(m["cv_bandas_gris"]))
            elif tipo == "metal":
                n = npr.material_metal_pintado(m.name + "_npr", gris=max(0.3, gris))
            elif tipo in ("led", "flama", "plano"):  # sin luz, como en la página: la flama (su cv_opacidad, más abajo) y los grabados
                n = plano(m.name + "_npr", hx)
            elif tipo == "vidrio":
                n = npr.material_toon(m.name + "_npr", hex_base=hx, papel=0.0, temblor=0.015, giro_sombra=0.0,
                                      sat_sombra=1.0, borde=0.0)      # vidrio teñido: su tono parejo, sin ir a rosa
            elif m.get("cv_parejo"):                 # anillo de color: el mismo tono en luz y sombra (sin ir a rosa)
                n = npr.material_toon(m.name + "_npr", hex_base=hx, papel=float(m.get("cv_grano", 0.0)),
                                      temblor=float(m.get("cv_temblor", 0.09)), giro_sombra=0.0, sat_sombra=1.0,
                                      sombra=0.62, luz=1.05, borde=0.0)
            else:                                    # papel limpio: grano y temblor de cv_grano / cv_temblor
                n = npr.material_toon(m.name + "_npr", hex_base=hx, papel=float(m.get("cv_grano", 0.0)),
                                      temblor=float(m.get("cv_temblor", 0.09)))
            if tipo == "vidrio":
                vidrio_hoja(n, hx, float(m.get("cv_opacidad", 0.45)), float(m.get("cv_brillo", 1)))
            elif "cv_opacidad" in m:
                transparentar(n, float(m["cv_opacidad"]))
            n["cv_moleteado"] = m.get("cv_moleteado", 0)
            hechos[m.name] = n
        s.material = hechos[m.name]

# ---------------------------------------------------------------- escena: luz, papel y tinta
npr.preparar_eevee()
luz.sol_tarde(fuerza=4.5, desde=(-0.6, -1.0), elevacion=38)
luz.cielo_frio(fondo=tuple(npr.lin(PAPEL)))
sc.render.film_transparent = False


def sin_sombra_proyectada(m):
    """Copia del toon cuya luz sale solo de la normal y el sol (sin sombras de otras piezas): en el brazo, de cerca,
    las sombras del condensador y del carro salían como manchas cafés de orilla borrosa."""
    n = m.copy()
    n.name = m.name + "_limpio"
    nt = n.node_tree
    sol = next(o for o in bpy.data.objects if o.type == "LIGHT" and o.data.type == "SUN")
    hacia_sol = sol.matrix_world.to_3x3() @ Vector((0, 0, 1))
    for bw in [x for x in nt.nodes if x.type == "RGBTOBW" and x.inputs[0].links
               and x.inputs[0].links[0].from_node.type == "SHADERTORGB"]:
        geo = nt.nodes.new("ShaderNodeNewGeometry")
        dot = nt.nodes.new("ShaderNodeVectorMath")
        dot.operation = "DOT_PRODUCT"
        nt.links.new(geo.outputs["Normal"], dot.inputs[0])
        dot.inputs[1].default_value = hacia_sol
        # como el Shader to RGB: sol (4.5 × coseno) + cielo (~0.9)
        lum = npr._mat(nt, "MULTIPLY_ADD", npr._mat(nt, "MAXIMUM", dot.outputs["Value"], 0.0), 4.5, 0.9)
        for ln in list(bw.outputs[0].links):
            nt.links.new(lum, ln.to_socket)
    return n


# lo que no lleva arista fina: caras planas (moleteado y grabado) en su propio objeto, en la colección «sin_aristas»
sin_aristas = bpy.data.collections.new("sin_aristas")
sc.collection.children.link(sin_aristas)
for ob in [o for o in bpy.data.objects if o.type == "MESH"]:
    mol = ob.data.attributes.get("moleteado")
    # (el moleteado de la balanza no trae el atributo: basta el extra cv_moleteado de su material)
    grabado = {i for i, s_ in enumerate(ob.material_slots) if s_.material
               and (s_.material.name.startswith("grabado") or s_.material.get("cv_moleteado"))}
    # el grabado del modelo de detalle tampoco lleva tinta (sus letras se volvían café sobre negro)
    planas = [p.index for p in ob.data.polygons if (mol and mol.data[p.index].value) or p.material_index in grabado]
    if not planas:
        continue
    propias = ob.data.attributes.get("custom_normal")   # normales del .glb (importar-glb.py): mandan sobre use_smooth
    for i in planas:                               # como las pintará Tlahcuilo (flatShading con cv_moleteado)
        ob.data.polygons[i].use_smooth = False
        if propias and propias.data_type == "FLOAT_VECTOR":
            for k in ob.data.polygons[i].loop_indices:
                propias.data[k].vector = ob.data.polygons[i].normal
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
            # hija de su pieza: si quedara hermana, al mover la pieza la copia se quedaba (las flechas de los jinetes
            # de la balanza se veían en el 0)
            o.parent = ob
            o.matrix_parent_inverse.identity()
            o.matrix_basis.identity()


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


# el moleteado y el grabado sin tinta (sus pirámides la volvían una mancha oscura): la silueta la da la perilla de abajo
juego("silueta", 2.6, ("select_silhouette", "select_border", "select_external_contour"), sin_aristas)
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
sin_aristas.objects.link(rot)
rot.data.materials.append(mat_rotulo)
rot.parent = cam
me_f = bpy.data.meshes.new("fondo_rotulo")
me_f.from_pydata([(0, 0, 0), (1, 0, 0), (1, 1, 0), (0, 1, 0)], [], [(0, 1, 2, 3)])
me_f.materials.append(plano("fondo_rotulo", PAPEL))
fondo_rot = bpy.data.objects.new("fondo_rotulo", me_f)
sin_aristas.objects.link(fondo_rot)
fondo_rot.parent = cam


def nodos(*nombres):
    """Mallas con caras bajo esos nodos (y sus hijos), en las dos colecciones (la que quedó vacía al separar sus caras
    planas no cuenta: su origen, en un .glb importado, cae lejos y desencuadraba el cuadro)."""
    def bajo(o, n):
        while o:
            if o.name == n or o.name.startswith(n + "."):     # la copia sin tinta (.001) de una parte malla
                return True
            o = o.parent
        return False
    return [o for o in bpy.data.objects if o.type == "MESH" and o.data.polygons and any(bajo(o, n) for n in nombres)]


_limpio = {}
for ob in nodos("micro_brazo", "micro_base"):
    for s in ob.material_slots:
        if s.material and s.material.name.startswith("crema"):
            if s.material.name not in _limpio:
                _limpio[s.material.name] = sin_sombra_proyectada(s.material)
            s.material = _limpio[s.material.name]


def cuadro(nombre, titulo, objs, direccion, margen=0.1, zoom=1.0, ocultar=()):
    # lo de la mesa sale solo en las vistas completas y en su propio cuadro
    ocultar = tuple(ocultar) + tuple(o for o in MESA if o not in objs)
    d = Vector(direccion).normalized()
    cam.rotation_euler = (-d).to_track_quat("-Z", "Y").to_euler()
    pts = []
    dg = bpy.context.evaluated_depsgraph_get()
    for o in objs:
        pts += [o] if isinstance(o, Vector) else [o.matrix_world @ Vector(c) for c in o.evaluated_get(dg).bound_box]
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
    rot.data.body = f"{NIVEL_TITULO} · {titulo}" if NIVEL_TITULO else titulo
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


def hacer_piso():
    """La mesa (z −3.5 mm, donde se apoyan las patas de hule, el cable y lo que está en la mesa), del color del papel:
    solo se ven las sombras de contacto. Sin ella, en el 3/4 el cable y la clavija se leían flotando (revisión del
    21 dic)."""
    me = bpy.data.meshes.new("piso")
    z = -0.0035 if RAIZ == "microscopio" else -0.0003      # la balanza y el mechero apoyan en z = 0 (0.3 mm: en el mismo plano se comía la tinta)
    L = 40.0                       # su orilla, fuera de cuadro aun en la vista de frente (casi rasante)
    me.from_pydata([(-L, -L, z), (L, -L, z), (L, L, z), (-L, L, z)], [], [(0, 1, 2, 3)])
    me.materials.append(npr.material_toon("piso_npr", hex_base=PAPEL, papel=0.0, temblor=0.0, borde=0.0, luz=1.0,
                                          sombra=0.8, giro_sombra=0.0, sat_sombra=1.0))
    return bpy.data.objects.new("piso", me)


PISO = hacer_piso()


def con_piso(*a, **k):
    """Un cuadro de vista completa con la mesa puesta (no entra en el encuadre: es más grande que el cuadro)."""
    sc.collection.objects.link(PISO)
    pool, sc.eevee.shadow_pool_size = sc.eevee.shadow_pool_size, "2048"   # con 512, la sombra larga se cortaba en seco
    r = cuadro(*a, **k)
    sc.eevee.shadow_pool_size = pool
    sc.collection.objects.unlink(PISO)
    return r


# los cuadros (y TODO, MESA y lo que usen) son de cada instrumento: <instrumento>/fuentes/cuadros-hoja.py
exec(open(os.path.join(AQUI, "..", "..", RAIZ, "fuentes", "cuadros-hoja.py"), encoding="utf-8").read())
SOLO = ARGS[2].split(",") if len(ARGS) > 2 else list(CUADROS)
rutas = [f() for k, f in CUADROS.items() if k in SOLO]

# ---------------------------------------------------------------- pegar en la rejilla (4 columnas) sobre papel
imgs = [bpy.data.images.load(r) for r in rutas]
arr = [np.array(i.pixels[:], np.float32).reshape(ALTO, ANCHO, 4) for i in imgs]
sep = ANCHO // 30
COL = 4
FILAS = -(-len(arr) // COL)
W, H = ANCHO * COL + sep * (COL + 1), ALTO * FILAS + sep * (FILAS + 1)
fondo = [*[c / 255 for c in bytes.fromhex(PAPEL)], 1.0]
out = np.empty((H, W, 4), np.float32)
out[:] = fondo
for k, a in enumerate(arr):
    fila, col = divmod(k, COL)
    y0 = H - sep - (fila + 1) * ALTO - fila * sep         # las imágenes de Blender van de abajo arriba
    x0 = sep + col * (ANCHO + sep)
    out[y0:y0 + ALTO, x0:x0 + ANCHO] = a
hoja = bpy.data.images.new("hoja", W, H, alpha=False)
hoja.pixels.foreach_set(out.ravel())
hoja.filepath_raw = SALIDA
hoja.file_format = "WEBP" if SALIDA.endswith(".webp") else "PNG"
sc.render.image_settings.quality = 88
hoja.save()
for r in rutas if not GUARDAR else ():
    os.remove(r)
print("HOJA", SALIDA, W, "×", H)
