# La portada del mechero (24 dic, etapa 1 de la pieza modelo): el laboratorio en penumbra y la flama amarilla, que es la única luz.
# Es la MISMA toma con la que empieza la página (TOMA y poseEntrada en interactivos/mechero/mechero.js) y los mismos objetos: se los
# pide a la página portada.mjs, así al tocar «Empezar» la imagen se funde con el 3D sin brincar.
#   node plantilla/modelos/mechero/fuentes/portada.mjs        (pide turno exclusivo: abre Chrome y luego Blender)
# Una imagen hecha en Blender (Cycles), nunca una captura de la página (docs/lecciones.md).
import base64, json, math, os, sys
import bpy
import numpy as np
from mathutils import Vector, Matrix

ARGS = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
BOCA = 0.1372                                          # m: la boca del tubo sobre la mesa
# cuántos metros se ven de alto, a qué altura de la imagen cae la mesa, cuánto va a la derecha, y la franja que dejan las dos filas
TOMAS = {"portada": dict(px=(1080, 1920), alto=0.52, mesa=0.70, lado=0.0, a=0.0775, b=0.9125),
         "portada-ancha": dict(px=(2112, 960), alto=0.44, mesa=0.83, lado=0.105, a=0.092, b=0.898)}
AZIMUT, ELEVACION, FOV = 55, 11, 30
HOLLIN, LUZ, HALO = 230.0, 2.6, 1.5                    # brillo de la flama, watts que alumbran y resplandor en el aire
bl = lambda v: Vector((v[0], -v[2], v[1]))             # de la página (y arriba) a Blender (z arriba)


def nodos(mat):
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    return nt


class N:                                               # cuentas con nodos, escritas como cuentas
    def __init__(s, nt): s.nt = nt
    def nodo(s, tipo, **k):
        n = s.nt.nodes.new(tipo)
        for a, v in k.items(): setattr(n, a, v)
        return n
    def une(s, a, b):
        if isinstance(a, (int, float)): b.default_value = a
        elif isinstance(a, (tuple, list)): b.default_value = a
        else: s.nt.links.new(a, b)
    def m(s, op, *xs, clamp=False):
        n = s.nodo("ShaderNodeMath", operation=op, use_clamp=clamp)
        for i, x in enumerate(xs): s.une(x, n.inputs[i])
        return n.outputs[0]
    def suave(s, x, a, b):                             # smoothstep(a, b, x), también al revés
        inv = a > b
        n = s.nodo("ShaderNodeMapRange", interpolation_type="SMOOTHSTEP")
        s.une(x, n.inputs["Value"])
        n.inputs["From Min"].default_value, n.inputs["From Max"].default_value = (b, a) if inv else (a, b)
        n.inputs["To Min"].default_value, n.inputs["To Max"].default_value = (1, 0) if inv else (0, 1)
        return n.outputs["Result"]


def material_pieza(col, sup, mol):
    metal, rug, luz, veta = sup
    m = bpy.data.materials.new("m_%02x%02x%02x" % tuple(int(c * 255) for c in col))
    nt = nodos(m); n = N(nt)
    b = n.nodo("ShaderNodeBsdfPrincipled"); o = n.nodo("ShaderNodeOutputMaterial"); nt.links.new(b.outputs[0], o.inputs[0])
    b.inputs["Base Color"].default_value = (*col, 1)
    b.inputs["Metallic"].default_value = metal
    b.inputs["Roughness"].default_value = rug
    if luz > 0.5:                                      # el látex deja pasar la luz
        b.inputs["Subsurface Weight"].default_value = 0.8
        b.inputs["Subsurface Radius"].default_value = (1, 0.45, 0.15)
        b.inputs["Subsurface Scale"].default_value = 0.006
    if metal > 0.5:                                    # el torno deja un rayado muy fino
        r = n.nodo("ShaderNodeTexNoise"); r.inputs["Scale"].default_value = 900
        n.une(n.m("ADD", rug - 0.04, n.m("MULTIPLY", r.outputs[0], 0.08)), b.inputs["Roughness"])
    if mol > 0.5:                                      # el moleteado del collarín
        a = n.nodo("ShaderNodeAttribute", attribute_name="local"); s = n.nodo("ShaderNodeSeparateXYZ"); nt.links.new(a.outputs["Vector"], s.inputs[0])
        h = n.m("SINE", n.m("MULTIPLY", n.m("ARCTAN2", s.outputs[2], s.outputs[0]), 40.0))
        bu = n.nodo("ShaderNodeBump"); bu.inputs["Strength"].default_value = 0.6; bu.inputs["Distance"].default_value = 0.0006
        nt.links.new(h, bu.inputs["Height"]); nt.links.new(bu.outputs[0], b.inputs["Normal"])
    if veta > 0:
        a = n.nodo("ShaderNodeAttribute", attribute_name="local"); mp = n.nodo("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (60, 700, 700)
        t = n.nodo("ShaderNodeTexNoise"); nt.links.new(a.outputs["Vector"], mp.inputs[0]); nt.links.new(mp.outputs[0], t.inputs[0])
        mx = n.nodo("ShaderNodeMix", data_type="RGBA"); n.une(n.m("MULTIPLY", n.suave(t.outputs[0], 0.45, 0.7), 0.55 * veta), mx.inputs[0])
        mx.inputs[6].default_value = (*col, 1); mx.inputs[7].default_value = (*(c * 0.45 for c in col), 1); nt.links.new(mx.outputs[2], b.inputs["Base Color"])
    return m


def piezas(archivo):
    de = lambda s, t, k: np.frombuffer(base64.b64decode(s), dtype=t).reshape(-1, k)
    mats = {}
    for i, x in enumerate(json.load(open(archivo, encoding="utf8"))):
        p, no, c, s, l = (de(x[k], np.float32, n) for k, n in (("p", 3), ("n", 3), ("c", 3), ("s", 4), ("l", 3)))
        tri = de(x["i"], np.uint32, 3)
        if not len(tri): continue
        me = bpy.data.meshes.new(x["nombre"] or f"pieza{i}")
        me.from_pydata([bl(v) for v in p], [], tri.tolist())
        at = me.attributes.new("local", "FLOAT_VECTOR", "POINT"); at.data.foreach_set("vector", l.astype(np.float32).ravel())
        ve = {}
        for j, t in enumerate(tri):
            k = (tuple(np.round(c[t[0]], 4)), tuple(np.round(s[t[0]], 3)))
            if k not in ve:
                if k not in mats:
                    met, rug, pasa, mol = map(float, k[1])
                    veta = 1.0 if (met < 0.5 and rug > 0.7) else 0.0
                    mats[k] = material_pieza([float(v) for v in k[0]], (met, max(0.12, rug), pasa, veta), mol)
                ve[k] = len(me.materials); me.materials.append(mats[k])
            me.polygons[j].material_index = ve[k]
        me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
        me.normals_split_custom_set_from_vertices([bl(v) for v in no])
        me.update()
        bpy.context.collection.objects.link(bpy.data.objects.new(me.name, me))


def mesa():
    bpy.ops.mesh.primitive_circle_add(radius=2.39, vertices=96, fill_type="NGON")       # la misma mesa redonda de la página
    m = bpy.data.materials.new("resina"); nt = nodos(m); n = N(nt)
    b = n.nodo("ShaderNodeBsdfPrincipled"); o = n.nodo("ShaderNodeOutputMaterial"); nt.links.new(b.outputs[0], o.inputs[0])
    b.inputs["Base Color"].default_value = (0.032, 0.041, 0.058, 1)
    t = n.nodo("ShaderNodeTexNoise"); t.inputs["Scale"].default_value = 26; t.inputs["Detail"].default_value = 6
    n.une(n.m("ADD", 0.13, n.m("MULTIPLY", n.suave(t.outputs[0], 0.35, 0.75), 0.13)), b.inputs["Roughness"])       # marcas de trapo
    bpy.context.object.data.materials.append(m)


def laboratorio(imagen):                               # la misma pared, en el mismo lugar que en luz.js
    R, B, ALTO, Y0, n = 2.4, 0, 3.6, 0.3, 96
    vs, fs, uv = [], [], []
    for i in range(n + 1):
        th = 2 * math.pi * i / n
        for y in (Y0 - ALTO / 2, Y0 + ALTO / 2):
            vs.append(bl((R * math.sin(th), y, R * math.cos(th)))); uv.append((i / n * 4 + 1.247, (y - Y0 + 0.9) / 1.77))
    for i in range(n): fs.append((2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1))
    me = bpy.data.meshes.new("laboratorio"); me.from_pydata(vs, [], fs)
    capa = me.uv_layers.new()
    for li in me.loops: capa.data[li.index].uv = uv[li.vertex_index]
    m = bpy.data.materials.new("laboratorio"); nt = nodos(m); q = N(nt)
    im = q.nodo("ShaderNodeTexImage", extension="MIRROR"); im.image = bpy.data.images.load(imagen)
    e = q.nodo("ShaderNodeEmission"); o = q.nodo("ShaderNodeOutputMaterial")
    g = q.nodo("ShaderNodeNewGeometry"); z = q.nodo("ShaderNodeSeparateXYZ"); nt.links.new(g.outputs["Position"], z.inputs[0])
    q.une(q.m("MULTIPLY", 0.62, q.m("ADD", 0.3, q.m("MULTIPLY", 0.7, q.suave(z.outputs[2], -0.1, 0.9)))), e.inputs[1])       # más oscura abajo, como FS_FONDO
    gris = q.nodo("ShaderNodeHueSaturation"); gris.inputs["Saturation"].default_value = 0.4; nt.links.new(im.outputs[0], gris.inputs["Color"])
    t = q.nodo("ShaderNodeMix", data_type="RGBA", blend_type="MULTIPLY"); t.inputs[0].default_value = 1; t.inputs[7].default_value = (0.62, 0.82, 1.35, 1)
    nt.links.new(gris.outputs[0], t.inputs[6]); nt.links.new(t.outputs[2], e.inputs[0]); nt.links.new(e.outputs[0], o.inputs[0])
    me.materials.append(m)
    ob = bpy.data.objects.new("laboratorio", me); bpy.context.collection.objects.link(ob)
    ob.visible_diffuse = False                         # se ve y se refleja, pero la penumbra la pone el mundo


def ventana():                                         # la única otra luz: la ventana, lejos, con su cruceta; hace la orilla azul del metal
    d = bl((-0.707, 0.354, 0.612)).normalized(); der = d.cross(Vector((0, 0, 1))).normalized(); arr = der.cross(d)
    m = bpy.data.materials.new("ventana"); nt = nodos(m); n = N(nt); e = n.nodo("ShaderNodeEmission"); o = n.nodo("ShaderNodeOutputMaterial")
    e.inputs[0].default_value = (0.42, 0.62, 1, 1); e.inputs[1].default_value = 2.6; nt.links.new(e.outputs[0], o.inputs[0])
    for i in (-1, 1):
        for j in (-1, 1):
            c = d * 2.2 + der * i * 0.36 + arr * j * 0.55
            me = bpy.data.meshes.new("vidrio"); w, h = 0.33 * der, 0.52 * arr
            me.from_pydata([c - w - h, c + w - h, c + w + h, c - w + h], [], [(0, 1, 2, 3)]); me.materials.append(m)
            ob = bpy.data.objects.new("vidrio", me); bpy.context.collection.objects.link(ob); ob.visible_camera = False


def flama():                                           # un volumen que brilla: lengua de hollín, base azul y la zona oscura junto a la boca
    ALTO, R = 0.15, 0.0125
    bpy.ops.mesh.primitive_cylinder_add(radius=0.032, depth=0.178, location=(0, 0, BOCA + 0.0895), vertices=48)
    ob = bpy.context.object; ob.name = "flama"
    m = bpy.data.materials.new("flama"); nt = nodos(m); n = N(nt); ob.data.materials.append(m)
    g = n.nodo("ShaderNodeNewGeometry"); s = n.nodo("ShaderNodeSeparateXYZ"); nt.links.new(g.outputs["Position"], s.inputs[0])
    x, y, z = s.outputs; h = n.m("DIVIDE", n.m("SUBTRACT", z, BOCA), ALTO)
    lad = n.m("MULTIPLY", n.m("POWER", n.m("MAXIMUM", h, 0.0), 1.5), 0.0052)
    x = n.m("ADD", x, n.m("MULTIPLY", lad, n.m("SINE", n.m("ADD", n.m("MULTIPLY", h, 6.4), 0.6))))
    y = n.m("ADD", y, n.m("MULTIPLY", lad, n.m("SINE", n.m("ADD", n.m("MULTIPLY", h, 5.1), 2.1))))
    r = n.m("SQRT", n.m("ADD", n.m("MULTIPLY", x, x), n.m("MULTIPLY", y, y)))
    ru = n.nodo("ShaderNodeTexNoise"); mp = n.nodo("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (95, 95, 34)
    nt.links.new(g.outputs["Position"], mp.inputs[0]); nt.links.new(mp.outputs[0], ru.inputs[0]); ru.inputs["Detail"].default_value = 2.5
    r = n.m("MULTIPLY", r, n.m("ADD", 1.0, n.m("MULTIPLY", n.m("SUBTRACT", ru.outputs[0], 0.5), n.m("MULTIPLY", n.suave(h, 0.2, 0.95), 1.5))))
    cu = n.nodo("ShaderNodeFloatCurve"); n.une(h, cu.inputs[1]); cv = cu.mapping.curves[0]
    pts = [(0, 0.42), (0.08, 0.56), (0.2, 0.86), (0.32, 1), (0.5, 0.88), (0.68, 0.62), (0.84, 0.33), (0.95, 0.12), (1, 0)]
    cv.points[0].location, cv.points[1].location = pts[0], pts[-1]
    for p in pts[1:-1]: cv.points.new(*p)
    cu.mapping.update()
    q = n.m("DIVIDE", r, n.m("MAXIMUM", n.m("MULTIPLY", cu.outputs[0], R), 1e-5))
    hollin = n.m("MULTIPLY", n.suave(q, 1.0, 0.35), n.m("MULTIPLY", n.suave(h, 0.05, 0.2), n.suave(h, 1.01, 0.8)))
    co = n.nodo("ShaderNodeValToRGB"); nt.links.new(hollin, co.inputs[0]); e = co.color_ramp.elements
    e[0].color = (1, 0.13, 0.006, 1); e[1].color = (1, 0.74, 0.07, 1); e.new(0.35).color = (1, 0.36, 0.008, 1)
    e1 = n.nodo("ShaderNodeEmission"); nt.links.new(co.outputs[0], e1.inputs[0]); n.une(n.m("MULTIPLY", hollin, HOLLIN), e1.inputs[1])
    azul = n.m("MULTIPLY", n.m("MULTIPLY", n.suave(q, 1.1, 0.95), n.suave(q, 0.55, 0.95)), n.m("MULTIPLY", n.suave(h, 0.0, 0.015), n.suave(h, 0.24, 0.04)))
    e2 = n.nodo("ShaderNodeEmission"); e2.inputs[0].default_value = (0.05, 0.16, 1, 1); n.une(n.m("MULTIPLY", azul, 150.0), e2.inputs[1])
    su = n.nodo("ShaderNodeAddShader"); o = n.nodo("ShaderNodeOutputMaterial"); nt.links.new(e1.outputs[0], su.inputs[0]); nt.links.new(e2.outputs[0], su.inputs[1]); nt.links.new(su.outputs[0], o.inputs["Volume"])


def luz_de_la_flama():                                 # lo que alumbra va aparte de lo que se ve: con una sola cosa, o la flama sale blanca o el cuarto sale negro
    for h, w in ((0.03, 0.5), (0.07, 0.8), (0.11, 0.4)):
        l = bpy.data.lights.new("flama", "POINT"); l.color = (1, 0.50, 0.17); l.energy = w * LUZ; l.shadow_soft_size = 0.011
        ob = bpy.data.objects.new("luz", l); ob.location = (0, 0, BOCA + h); bpy.context.collection.objects.link(ob); ob.visible_camera = False
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.17, location=(0, 0, BOCA + 0.065)); ob = bpy.context.object; ob.visible_glossy = ob.visible_diffuse = False
    m = bpy.data.materials.new("halo"); nt = nodos(m); n = N(nt); ob.data.materials.append(m)
    c = n.nodo("ShaderNodeTexCoord"); r = n.nodo("ShaderNodeVectorMath", operation="LENGTH"); nt.links.new(c.outputs["Object"], r.inputs[0])
    e = n.nodo("ShaderNodeEmission"); e.inputs[0].default_value = (1, 0.42, 0.10, 1); o = n.nodo("ShaderNodeOutputMaterial")
    n.une(n.m("MULTIPLY", HALO, n.m("POWER", n.suave(r.outputs[1], 0.17, 0.0), 3.0)), e.inputs[1]); nt.links.new(e.outputs[0], o.inputs["Volume"])


def camara(T):
    W, H = T["px"]; az, el = math.radians(AZIMUT), math.radians(ELEVACION)
    di = Vector((math.sin(az) * math.cos(el), math.sin(el), math.cos(az) * math.cos(el))); der = Vector((math.cos(az), 0, -math.sin(az))); arr = di.cross(der)
    medio = (T["a"] + T["b"]) / 2; t = arr * ((T["mesa"] - medio) * T["alto"]) - der * T["lado"]
    D = T["alto"] * (T["b"] - T["a"]) / 2 / math.tan(math.radians(FOV) / 2); p = t + di * D
    c = bpy.data.cameras.new("camara"); ob = bpy.data.objects.new("camara", c); bpy.context.collection.objects.link(ob)
    M = Matrix((bl(der), bl(arr), bl(di))).transposed().to_4x4(); M.translation = bl(p); ob.matrix_world = M
    c.sensor_fit = "VERTICAL"; c.sensor_height = 24; c.lens = 12 / (T["alto"] / 2 / D); c.shift_y = medio - 0.5; c.clip_start = 0.01
    c.dof.use_dof = True; c.dof.focus_distance = D; c.dof.aperture_fstop = 5.6
    return ob


def armar(escena, pared):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene; s.render.engine = "CYCLES"; s.cycles.use_denoising = True; s.cycles.volume_step_rate = 0.4; s.cycles.max_bounces = 8; s.cycles.volume_bounces = 0
    pr = bpy.context.preferences.addons["cycles"].preferences
    for tipo in ("OPTIX", "CUDA"):
        try:
            pr.compute_device_type = tipo; pr.get_devices()
            for d in pr.devices: d.use = d.type == tipo
            s.cycles.device = "GPU"; break
        except TypeError: pass
    s.view_settings.view_transform = "AgX"; s.view_settings.look = "AgX - Medium High Contrast"; s.view_settings.exposure = 0
    w = bpy.data.worlds.new("penumbra"); s.world = w; w.use_nodes = True
    w.node_tree.nodes["Background"].inputs[0].default_value = (0.035, 0.05, 0.085, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 1
    piezas(escena); mesa(); laboratorio(pared); ventana(); flama(); luz_de_la_flama()


def hacer(nombre, salida, escala=1.0, muestras=192):
    T = TOMAS[nombre]; s = bpy.context.scene
    s.camera = camara(T); s.render.resolution_x, s.render.resolution_y = T["px"]; s.render.resolution_percentage = int(100 * escala); s.cycles.samples = muestras
    s.render.image_settings.file_format = "WEBP"; s.render.image_settings.quality = 82; s.render.image_settings.color_mode = "RGB"; s.render.filepath = salida; bpy.ops.render.render(write_still=True)


if __name__ == "__main__" and ARGS:
    escena, pared, carpeta = ARGS[:3]
    armar(escena, pared)
    for n in TOMAS: hacer(n, os.path.join(carpeta, n + ".webp"))
