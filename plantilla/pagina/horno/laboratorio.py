# Hornea la luz de la mañana del laboratorio y modela el patio que se ve por la ventana. Todo es propio: se modela aquí, por código.
#   blender -b -P plantilla/pagina/horno/laboratorio.py -- <carpeta con salon.bin> <salida> [cuarto] [fuera] [borrador]      (con el semáforo; ver LEEME.md)
# Mundo de la página: x a la derecha, y arriba, z hacia quien mira. En Blender: (x, -z, y).
import bpy, json, math, random, sys, os
import numpy as np
from mathutils import Vector, Matrix, noise
arg = sys.argv[sys.argv.index("--") + 1:]; ENT, SAL = arg[0], arg[1]; HACE = [a for a in arg[2:] if a != "borrador"] or ["cuarto", "fuera"]; BORRADOR = "borrador" in arg
PISO, MUEBLE, REPISA, MESA = -1.75, -0.85, -0.3, -1.75 + 0.335 * 1.45
FRENTE = (-4.3, -1.75, 8.6, 4.05); W = (1.22, 0.24, 0.78, 1.0)                                    # iguales que en cuarto.js
SUP = {"piso": ((-4.3, -0.85, 8.6, 4.05), PISO, (0, 0, 1024, 482)), "alfeizar": ((0.77, -0.95, 0.9, 0.3), W[1] - W[3] / 2 + 0.014, (0, 488, 288, 96)), "mesa": ((-0.8875, 0.8725, 1.775, 0.935), MESA + 0.0012, (0, 592, 512, 270)), "repisa": ((-0.75, -0.45, 1.5, 0.95), REPISA + 0.0012, (528, 592, 480, 304)), "cubierta": ((0.8, -0.84, 2.3, 0.5), MUEBLE, (0, 912, 1024, 96))}
SOL = Vector((0.84, -0.34, -0.42)).normalized()                                                   # por dónde viaja la luz, en el mundo de la página
B = lambda x, y, z: Vector((x, -z, y))
lin = lambda h: tuple(((v / 12.92) if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4) for v in (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)))

def limpia():
    bpy.ops.wm.read_factory_settings(use_empty=True); e = bpy.context.scene; e.render.engine = "CYCLES"; e.cycles.use_denoising = True
    try:
        p = bpy.context.preferences.addons["cycles"].preferences; p.compute_device_type = "OPTIX"; p.get_devices()
        for d in p.devices: d.use = d.type != "CPU"
        e.cycles.device = "GPU"
    except Exception as x: print("sin GPU:", x)
    e.view_settings.view_transform = "Standard"; e.view_settings.look = "None"; e.render.image_settings.file_format = "OPEN_EXR"; e.render.image_settings.color_depth = "32"
    e.world = bpy.data.worlds.new("m"); e.world.use_nodes = True; e.cycles.max_bounces = 8; e.cycles.sample_clamp_indirect = 4; e.cycles.transparent_max_bounces = 48; e.cycles.caustics_reflective = e.cycles.caustics_refractive = False; return e

def pinta(img):      # deja la imagen como arreglo, con el primer renglón arriba
    a = np.empty(img.size[0] * img.size[1] * 4, np.float32); img.pixels.foreach_get(a); return a.reshape(img.size[1], img.size[0], 4)[::-1].copy()
def toma(e, cam, w, h, n, muestras, transparente=False):
    e.camera = cam; e.render.resolution_x, e.render.resolution_y, e.render.resolution_percentage = w, h, 100; e.cycles.samples = max(16, muestras // 6) if BORRADOR else muestras; e.render.film_transparent = transparente
    e.render.image_settings.color_mode = "RGBA"; e.render.filepath = os.path.join(SAL, n + ".exr"); bpy.ops.render.render(write_still=True); i = bpy.data.images.load(e.render.filepath); i.colorspace_settings.name = "Non-Color"; a = pinta(i); bpy.data.images.remove(i); return a
def guarda(a, n, srgb=True):
    a = np.clip(a, 0, 1).astype(np.float32); a = a if a.shape[2] == 4 else np.dstack([a, np.ones(a.shape[:2], np.float32)])
    if srgb: a[..., :3] = np.where(a[..., :3] <= 0.0031308, a[..., :3] * 12.92, 1.055 * np.power(np.maximum(a[..., :3], 1e-9), 1 / 2.4) - 0.055)
    i = bpy.data.images.new(n, a.shape[1], a.shape[0], alpha=True, float_buffer=False); i.colorspace_settings.name = "Non-Color"; i.alpha_mode = "CHANNEL_PACKED"; i.pixels.foreach_set(a[::-1].ravel()); i.filepath_raw = os.path.join(SAL, n + ".png"); i.file_format = "PNG"; i.save(); print("guardada", n)
def difumina(a, s):
    r = int(s * 3) + 1; k = np.exp(-0.5 * (np.arange(-r, r + 1) / s) ** 2); k /= k.sum()
    for eje in (0, 1): a = np.apply_along_axis(lambda v: np.convolve(np.pad(v, r, "edge"), k, "valid"), eje, a)
    return a.astype(np.float32)

def rellena(a, cajas):
    """Lo que en la página tapa otra forma (el hueco, el alféizar) se pinta con lo de alrededor, para que no se asome una orilla negra o blanca."""
    h, w = a.shape[:2]; m = np.ones((h, w, 1), np.float32)
    for x0, y0, x1, y1 in cajas: m[max(0, int((1 - (y1 - FRENTE[1]) / FRENTE[3]) * h)):int((1 - (y0 - FRENTE[1]) / FRENTE[3]) * h) + 1, max(0, int((x0 - FRENTE[0]) / FRENTE[2] * w)):int((x1 - FRENTE[0]) / FRENTE[2] * w) + 1] = 0
    o, peso = np.zeros_like(a), np.zeros_like(m)
    for s in (2, 7, 24, 70): b, c = difumina(m, s), difumina(a * m, s); k = np.clip(b * 4, 0, 1) * (1 - peso); o += c / np.maximum(b, 1e-4) * k; peso += k
    return a * m + (o / np.maximum(peso, 1e-4)) * (1 - m)

# ---------------------------------------------------------------- materiales y formas
MATS = {}
def material(n, color="#ffffff", rugoso=0.6, metal=0.0, atributo=False, emite=0, ruido=0.0, escala=20, relieve=0.0, brillo=0.5, estira=(1, 1, 1)):
    if n in MATS: return MATS[n]
    m = bpy.data.materials.new(n); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = rugoso; b.inputs["Metallic"].default_value = metal; b.inputs["Specular IOR Level"].default_value = brillo
    c = lin(color) + (1,); b.inputs["Base Color"].default_value = c
    if atributo: a = N.new("ShaderNodeVertexColor"); a.layer_name = "color"; L.new(a.outputs["Color"], b.inputs["Base Color"])
    if ruido or relieve:
        co = N.new("ShaderNodeNewGeometry"); mp = N.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = estira; L.new(co.outputs["Position"], mp.inputs["Vector"]); t = N.new("ShaderNodeTexNoise"); t.inputs["Scale"].default_value = escala; t.inputs["Detail"].default_value = 5; L.new(mp.outputs["Vector"], t.inputs["Vector"])
        if ruido: r = N.new("ShaderNodeMapRange"); r.inputs["From Min"].default_value = 0.3; r.inputs["From Max"].default_value = 0.7; r.inputs["To Min"].default_value = 1 - ruido; r.inputs["To Max"].default_value = 1 + ruido; L.new(t.outputs["Fac"] if "Fac" in t.outputs else t.outputs[0], r.inputs["Value"]); v = N.new("ShaderNodeVectorMath"); v.operation = "SCALE"; v.inputs[0].default_value = c[:3]; L.new(r.outputs["Result"], v.inputs["Scale"]); L.new(v.outputs["Vector"], b.inputs["Base Color"])
        if relieve: u = N.new("ShaderNodeBump"); u.inputs["Strength"].default_value = relieve; u.inputs["Distance"].default_value = 0.004; L.new(t.outputs["Fac"] if "Fac" in t.outputs else t.outputs[0], u.inputs["Height"]); L.new(u.outputs["Normal"], b.inputs["Normal"])
    if emite: b.inputs["Emission Color"].default_value = c; b.inputs["Emission Strength"].default_value = emite
    MATS[n] = m; return m
def malla(n, v, f, mat, suave=False):
    m = bpy.data.meshes.new(n); m.from_pydata([tuple(p) for p in v], [], f); m.update(); o = bpy.data.objects.new(n, m); bpy.context.collection.objects.link(o)
    if mat: m.materials.append(mat)
    if suave: m.polygons.foreach_set("use_smooth", [True] * len(m.polygons))
    return o
def caja(x, y, z, w, h, d, mat, bisel=0.006, n="caja"):
    v = [B(x + a * w / 2, y + b * h / 2, z + c * d / 2) for a in (-1, 1) for b in (-1, 1) for c in (-1, 1)]; o = malla(n, v, [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)], mat)
    bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT"); bpy.ops.mesh.normals_make_consistent(); bpy.ops.object.mode_set(mode="OBJECT"); o.select_set(False)
    if bisel: b = o.modifiers.new("b", "BEVEL"); b.width = min(bisel, w * 0.3, h * 0.3, d * 0.3); b.segments = 3
    return o
def plano(x0, y0, x1, y1, z, mat, n="plano"): return malla(n, [B(x0, y0, z), B(x1, y0, z), B(x1, y1, z), B(x0, y1, z)], [(0, 1, 2, 3)], mat)
def torno(perfil, x, y, z, mat, n=40, aplana=1.0):
    v, f, k = [], [], len(perfil)
    for i in range(n):
        a = i / n * math.tau
        for r, h in perfil: v.append(B(x + r * math.sin(a), y + h, z + r * math.cos(a) * aplana))
    for i in range(n):
        for j in range(k - 1): f.append((i * k + j, ((i + 1) % n) * k + j, ((i + 1) % n) * k + j + 1, i * k + j + 1))
    return malla("torno", v, f, mat, True)
def tubo(puntos, r, mat, cerrado=False):
    c = bpy.data.curves.new("tubo", "CURVE"); c.dimensions = "3D"; c.bevel_depth = r; c.bevel_resolution = 5; s = c.splines.new("NURBS" if len(puntos) > 2 else "POLY"); s.points.add(len(puntos) - 1); s.use_endpoint_u = True; s.use_cyclic_u = cerrado; c.use_fill_caps = True
    for q, p in zip(s.points, puntos): q.co = (*B(*p), 1)
    o = bpy.data.objects.new("tubo", c); c.materials.append(mat); bpy.context.collection.objects.link(o); return o
def camara(n, pos, rot, ancho, cerca=0.01, lejos=50):
    c = bpy.data.cameras.new(n); c.type = "ORTHO"; c.ortho_scale = ancho; c.clip_start, c.clip_end = cerca, lejos; o = bpy.data.objects.new(n, c); o.location = pos; o.rotation_euler = rot; bpy.context.collection.objects.link(o); return o
def area(pos, hacia, w, h, watts, color=(1, 1, 1)):
    l = bpy.data.lights.new("area", "AREA"); l.shape = "RECTANGLE"; l.size, l.size_y, l.energy, l.color = w, h, watts, color; o = bpy.data.objects.new("area", l); o.location = pos; o.rotation_euler = (hacia - pos).to_track_quat("-Z", "Y").to_euler(); o.visible_camera = False; o.visible_glossy = True; bpy.context.collection.objects.link(o); return o
def sol(watts, angulo, color=(1, 0.96, 0.9)):
    l = bpy.data.lights.new("sol", "SUN"); l.energy, l.angle, l.color = watts, angulo, color; o = bpy.data.objects.new("sol", l); o.rotation_euler = B(*SOL).to_track_quat("-Z", "Y").to_euler(); bpy.context.collection.objects.link(o); return o
def fondo(e, color, fuerza): b = e.world.node_tree.nodes["Background"]; b.inputs[0].default_value = (*color, 1); b.inputs[1].default_value = fuerza

# ---------------------------------------------------------------- el cuarto
def bata(x, tela, r):
    """Una bata colgada: hombros que caen del gancho y pliegues que se abren hacia abajo."""
    n, k, v, f = 72, 46, [], []
    for j in range(k):
        t = j / (k - 1); y = -0.31 - 0.63 * t; ancho = 0.05 + 0.062 * min(1, t * 5) ** 0.7 + 0.04 * t; fondo_ = 0.035 + 0.03 * t
        for i in range(n):
            a = i / n * math.tau; p = 1 + (0.03 + 0.17 * t) * math.sin(a * 7 + 2.2 * math.sin(t * 2 + r) + r * 3) * (0.5 + 0.5 * noise.noise((a * 2, t * 2, r * 9))); frente = max(0, math.cos(a)); u = math.sin(a) * ancho * p
            v.append(B(x + u + 0.012 * t * math.sin(r * 5), y + 0.01 * math.sin(a * 3 + r) * t, -0.77 + math.cos(a) * fondo_ * p - 0.012 * frente * math.exp(-(u / 0.012) ** 2) * (t > 0.1)))
    for j in range(k - 1):
        for i in range(n): f.append((j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i))
    malla("bata", v, f, tela, True)
    for s in (1, -1):      # mangas, y solapas del cuello
        q, F = [], []
        for j in range(24):
            t = j / 23; cx, cy, cz = x + s * (0.088 + 0.045 * t ** 0.8), -0.36 - 0.43 * t, -0.755 + 0.03 * math.sin(t * 2.5)
            for i in range(20): a = i / 20 * math.tau; w = 0.03 * (1 + 0.12 * math.sin(a * 3 + t * 9 + r)) * (1 - 0.1 * t); q.append(B(cx + math.sin(a) * w, cy, cz + math.cos(a) * w))
        for j in range(23):
            for i in range(20): F.append((j * 20 + i, j * 20 + (i + 1) % 20, (j + 1) * 20 + (i + 1) % 20, (j + 1) * 20 + i))
        malla("manga", q, F, tela, True)
        o = malla("solapa", [B(x + s * 0.004, -0.5, -0.708), B(x + s * 0.052, -0.42, -0.714), B(x + s * 0.05, -0.36, -0.722), B(x + s * 0.02, -0.325, -0.735), B(x + s * 0.028, -0.4, -0.712)], [(0, 1, 2, 3, 4)], tela); g = o.modifiers.new("g", "SOLIDIFY"); g.thickness = 0.005
        caja(x + s * 0.062, -0.76, -0.69, 0.052, 0.062, 0.006, tela, 0.003)
    caja(x + 0.052, -0.53, -0.697, 0.044, 0.05, 0.006, tela, 0.003); boton = material("boton", "#8fa0b2", 0.4)
    for i in range(4): torno([(0, 0), (0.0045, 0), (0.0045, 0.002), (0, 0.003)], x + 0.004, -0.54 - 0.09 * i, -0.7, boton, 12)

def cuarto(e):
    D = json.load(open(os.path.join(ENT, "salon.json"))); crudo = np.fromfile(os.path.join(ENT, "salon.bin"), np.uint8); n = D["vertices"] * 24; P = crudo[:n].view(np.float32).reshape(-1, 6); I = crudo[n:].view(np.uint32).reshape(-1, 3)
    pl = material("pagina", rugoso=0.6, atributo=True); de = 0
    for k, M in enumerate(D["mallas"]):
        T = I[de // 3:M["hasta"] // 3]; de = M["hasta"]
        if M["vidrio"] or not len(T): continue
        u, inv = np.unique(T, return_inverse=True); V = P[u]; m = bpy.data.meshes.new("p%d" % k); m.from_pydata(np.stack([V[:, 0], -V[:, 2], V[:, 1]], 1).tolist(), [], inv.reshape(-1, 3).tolist()); a = m.color_attributes.new("color", "FLOAT_COLOR", "POINT"); a.data.foreach_set("color", np.hstack([V[:, 3:], np.ones((len(V), 1), np.float32)]).astype(np.float32).ravel()); m.materials.append(pl); m.update()
        o = bpy.data.objects.new("pagina", m); bpy.context.collection.objects.link(o); o.visible_camera = False
    # ---- el cascarón: techo, muros y la pared del fondo, con aplanado arriba y azulejo abajo
    blanco = material("muro", "#d5dfe9", 0.8); X0, X1, Z1, Y1 = -4.65, 4.8, 5.6, 2.9
    for q in ([(X0, Y1, -0.85), (X1, Y1, -0.85), (X1, Y1, Z1), (X0, Y1, Z1)], [(X1, PISO, -0.85), (X1, PISO, Z1), (X1, Y1, Z1), (X1, Y1, -0.85)], [(X0, PISO, Z1), (X1, PISO, Z1), (X1, Y1, Z1), (X0, Y1, Z1)]): malla("cascaron", [B(*p) for p in q], [(0, 1, 2, 3)], blanco).visible_camera = False
    # el muro de la izquierda, con sus ventanas: por ahí entra el sol. No se ve, pero dibuja la luz en la pared, la mesa y el piso
    claros = [(0.5, 1.8, 0.53, 2.63), (3.05, 4.85, -0.67, 2.03)]; cortes = sorted({-0.85, Z1, *[z for c in claros for z in c[:2]]})
    for a, b in zip(cortes, cortes[1:]):
        c = next((c for c in claros if c[0] == a), None)
        for y0, y1 in ([(PISO, c[2]), (c[3], Y1)] if c else [(PISO, Y1)]): malla("muro", [B(X0, y0, a), B(X0, y0, b), B(X0, y1, b), B(X0, y1, a)], [(0, 1, 2, 3)], blanco).visible_camera = False
        if c:
            for z in np.linspace(a, b, 4)[1:-1]: caja(X0, (c[2] + c[3]) / 2, z, 0.05, c[3] - c[2], 0.045, blanco).visible_camera = False
            caja(X0, c[2] + (c[3] - c[2]) * 0.62, (a + b) / 2, 0.05, 0.045, b - a, blanco).visible_camera = False
            area(B(X0 - 0.12, (c[2] + c[3]) / 2, (a + b) / 2), B(0, -0.6, (a + b) / 2), b - a, c[3] - c[2], 62, (0.93, 0.97, 1))
    vx, vy, vw, vh = W; yeso = material("yeso", "#d6dfe7", 0.75, ruido=0.028, escala=2.6, relieve=0.12); x0, x1 = FRENTE[0] - 0.6, FRENTE[0] + FRENTE[2] + 0.6
    for a in ((x0, -0.7, vx - vw / 2, 2.9), (vx + vw / 2, -0.7, x1, 2.9), (vx - vw / 2, -0.7, vx + vw / 2, vy - vh / 2), (vx - vw / 2, vy + vh / 2, vx + vw / 2, 2.9)): plano(*a, -0.85, yeso)
    plano(vx - vw / 2, vy - vh / 2, vx + vw / 2, vy + vh / 2, -1.02, material("afuera", "#cfe8fb", 1, emite=1.0)); area(B(vx, vy, -0.99), B(vx, vy - 0.35, 1), vw, vh, 30, (0.9, 0.96, 1))
    marco = material("marco", "#e6edf4", 0.35); [caja(vx + s * (vw / 2 - 0.016), vy, -0.965, 0.032, vh, 0.03, marco, 0.007) for s in (-1, 1)]; [caja(vx, vy + s * (vh / 2 - 0.016), -0.965, vw, 0.032, 0.03, marco, 0.007) for s in (-1, 1)]; caja(vx, vy, -0.963, 0.026, vh - 0.05, 0.026, marco, 0.007); caja(vx, vy + 0.1, -0.964, vw - 0.05, 0.026, 0.026, marco, 0.007); caja(vx, vy - vh / 2 - 0.004, -0.8, vw + 0.12, 0.036, 0.3, marco, 0.009)
    R = random.Random(4); az = [material("azulejo%d" % i, c, 0.16, brillo=0.6) for i, c in enumerate(("#93bccb", "#9ac2cf", "#8cb6c6", "#a3c8d3"))]; plano(x0, PISO, x1, -0.7, -0.853, material("junta", "#c3d3dc", 0.9)); T = 0.16; x = x0
    while x < x1:
        y = PISO
        while y < -0.75: h = min(T, -0.72 - y); caja(x + T / 2, y + h / 2, -0.853, T - 0.006, h - 0.006, 0.012, R.choice(az), 0.0035); y += T
        x += T
    caja((x0 + x1) / 2, -0.705, -0.845, x1 - x0, 0.034, 0.024, material("cenefa", "#dbe7f0", 0.3), 0.008); caja((x0 + x1) / 2, PISO + 0.045, -0.842, x1 - x0, 0.09, 0.02, material("zoclo", "#4a5a6c", 0.5), 0.005)
    # ---- pizarrón
    px, py = -1.2, 0.3; al = material("aluminio", "#c3cedA".lower(), 0.32, 0.85); g = bpy.data.materials.new("pizarra"); g.use_nodes = True; t = g.node_tree.nodes.new("ShaderNodeTexImage"); t.image = bpy.data.images.load(os.path.join(ENT, "gis.png")); g.node_tree.links.new(t.outputs["Color"], g.node_tree.nodes["Principled BSDF"].inputs["Base Color"]); g.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.55
    o = plano(px - 0.41, py - 0.305, px + 0.41, py + 0.305, -0.828, g); u = o.data.uv_layers.new(); u.data.foreach_set("uv", [0, 0, 1, 0, 1, 1, 0, 1])
    for a in ((px, py + 0.318, 0.88, 0.034), (px, py - 0.318, 0.88, 0.034), (px - 0.424, py, 0.034, 0.65), (px + 0.424, py, 0.034, 0.65)): caja(a[0], a[1], -0.825, a[2], a[3], 0.05, al, 0.008)
    caja(px, py - 0.345, -0.785, 0.56, 0.012, 0.085, al, 0.004)
    for c, x in (("#f4f8fc", -0.13), ("#8fd8a8", -0.05), ("#f6c7de", 0.02)): tubo([(px + x, py - 0.332, -0.765), (px + x + 0.05, py - 0.332, -0.762)], 0.0068, material("gis" + c, c, 0.9))
    caja(px + 0.18, py - 0.322, -0.775, 0.1, 0.034, 0.045, material("borrador", "#39414e", 0.8), 0.008)
    # ---- reloj (las manecillas las mueve la página)
    neg = material("negro", "#2b3440", 0.35); torno([(0, 0), (0.146, 0), (0.15, 0.012), (0.146, 0.034), (0.132, 0.034), (0.128, 0.018), (0, 0.018)], 0, 0, 0, neg, 64); o = bpy.context.collection.objects[-1]; o.data.transform(Matrix.Translation(B(-1.2, 0.83, -0.85)) @ Matrix.Rotation(math.pi / 2, 4, "X"))
    torno([(0, 0.0185), (0.128, 0.0185), (0.128, 0.019), (0, 0.019)], 0, 0, 0, material("caratula", "#f4f8fc", 0.4), 64); o = bpy.context.collection.objects[-1]; o.data.transform(Matrix.Translation(B(-1.2, 0.83, -0.85)) @ Matrix.Rotation(math.pi / 2, 4, "X"))
    for i in range(12): a = i * math.tau / 12; l = 0.026 if i % 3 == 0 else 0.013; o = caja(0, 0.112 - l / 2, 0, 0.009 if i % 3 == 0 else 0.005, l, 0.002, neg, 0); o.data.transform(Matrix.Translation(B(-1.2, 0.83, -0.829)) @ Matrix.Rotation(a, 4, "Y"))
    # ---- batas, extintor, botiquín, letreros
    caja(-2.1, -0.29, -0.835, 0.62, 0.06, 0.024, al, 0.008); tela = [material("tela%d" % i, c, 0.95, relieve=0.25, escala=240) for i, c in enumerate(("#eef4fa", "#dfe9f3"))]
    for x, i in ((-2.24, 0), (-1.97, 1)): tubo([(x, -0.29, -0.83), (x, -0.3, -0.76), (x, -0.27, -0.735)], 0.009, neg); bata(x, tela[i], 0.7 + i)
    rojo = material("rojo", "#d3202f", 0.22, brillo=0.7); ex = -1.66
    torno([(0, 0), (0.058, 0), (0.066, 0.012), (0.068, 0.3), (0.06, 0.345), (0.036, 0.375), (0.024, 0.385), (0.024, 0.41), (0, 0.41)], ex, -1.42, -0.77, rojo, 48); torno([(0, 0.41), (0.027, 0.41), (0.027, 0.44), (0, 0.44)], ex, -1.42, -0.77, al, 24); caja(ex + 0.012, -0.975, -0.765, 0.1, 0.016, 0.026, neg, 0.005); caja(ex - 0.022, -0.962, -0.765, 0.022, 0.036, 0.022, neg, 0.003); caja(ex + 0.02, -0.947, -0.765, 0.105, 0.014, 0.026, neg, 0.005)
    tubo([(ex - 0.02, -0.985, -0.75), (ex - 0.09, -0.99, -0.735), (ex - 0.1, -1.08, -0.73), (ex - 0.086, -1.2, -0.725)], 0.0095, neg); torno([(0.0, 0), (0.017, 0), (0.011, 0.07), (0, 0.07)], ex - 0.084, -1.27, -0.725, neg, 20); caja(ex, -1.23, -0.703, 0.075, 0.11, 0.004, material("papel", "#f2f6fa", 0.7), 0.001)
    for i, c in enumerate(("#2b3440", "#8fa0b2", "#8fa0b2")): caja(ex, -1.195 - 0.028 * i, -0.7, 0.052, 0.009, 0.002, material("tinta" + c, c), 0)
    caja(ex, -0.83, -0.843, 0.15, 0.15, 0.008, rojo, 0.004); bl = material("letrero", "#f4f8fc", 0.5); torno([(0, 0), (0.021, 0), (0.021, 0.068), (0.012, 0.08), (0, 0.08)], ex + 0.012, -0.872, -0.838, bl, 20, 0.2); caja(ex - 0.018, -0.8, -0.837, 0.035, 0.008, 0.004, bl, 0)
    cx, cy = 1.92, 0.1; lam = material("lamina", "#eaf1f7", 0.3, brillo=0.6); ver = material("verde", "#1f8f5f", 0.45); caja(cx, cy, -0.79, 0.36, 0.32, 0.11, lam, 0.018); caja(cx, cy, -0.735, 0.335, 0.295, 0.006, lam, 0.012); caja(cx, cy, -0.729, 0.14, 0.044, 0.006, ver, 0.004); caja(cx, cy, -0.7285, 0.044, 0.14, 0.006, ver, 0.004); caja(cx + 0.148, cy, -0.727, 0.012, 0.06, 0.018, al, 0.004)
    caja(2.32, -0.42, -0.843, 0.18, 0.18, 0.008, ver, 0.006); caja(2.32, -0.42, -0.838, 0.1, 0.032, 0.004, bl, 0.001); caja(2.32, -0.42, -0.838, 0.032, 0.1, 0.004, bl, 0.001)
    caja(2.75, 0.18, -0.843, 0.42, 0.56, 0.006, bl, 0.002)      # una lámina de la tabla periódica: solo cuadros de color, sin letras
    tonos = ["#4d86d6", "#46b0a0", "#7d6fd8", "#5fb7e2", "#8fa5bb", "#3f6fb0"]
    for f_, col in [(f_, c_) for f_ in range(7) for c_ in range(18)]:
        if (f_ == 0 and 0 < col < 17) or (f_ in (1, 2) and 1 < col < 12): continue
        caja(2.75 - 0.187 + col * 0.022, 0.4 - f_ * 0.0255, -0.839, 0.0195, 0.0225, 0.002, material("t" + tonos[(0 if col < 2 else 1 if col < 12 else 2 + col % 4)], tonos[(0 if col < 2 else 1 if col < 12 else 2 + col % 4)], 0.6), 0)
    for f_, col in [(f_, c_) for f_ in range(2) for c_ in range(14)]: caja(2.75 - 0.143 + col * 0.022, 0.195 - f_ * 0.0255, -0.839, 0.0195, 0.0225, 0.002, material("t#5fb7e2", "#5fb7e2"), 0)
    for i in range(4): caja(2.75 - 0.06 * (i == 3), 0.09 - 0.032 * i, -0.839, 0.3 - 0.12 * (i == 3), 0.008, 0.002, material("renglon", "#a9b7c6"), 0)
    # ---- el mueble: puertas con sombra entre ellas, jaladeras y cubierta
    m0, m1 = 0.8, 3.1; cuerpo = material("mueble", "#d3dee7", 0.38, ruido=0.012, escala=6); caja((m0 + m1) / 2, (MUEBLE - 0.04 + PISO + 0.09) / 2, -0.61, m1 - m0, MUEBLE - 0.13 - PISO, 0.46, material("sombra", "#6d8093", 0.7), 0); caja((m0 + m1) / 2, PISO + 0.045, -0.63, m1 - m0 - 0.04, 0.09, 0.42, neg, 0); caja((m0 + m1) / 2, MUEBLE - 0.022, -0.595, m1 - m0, 0.043, 0.51, material("cubierta", "#3b4553", 0.25, brillo=0.7), 0.007)
    for i in range(4):
        x = m0 + 0.2875 + i * 0.575; caja(x, -1.3, -0.372, 0.557, 0.61, 0.02, cuerpo, 0.007); caja(x, -0.955, -0.372, 0.557, 0.062, 0.02, cuerpo, 0.007); y = -1.045 if i % 2 == 0 else -1.045; s = 0.2 if i % 2 == 0 else -0.2
        tubo([(x + s, y, -0.36), (x + s, y, -0.335), (x + s, y - 0.12, -0.335), (x + s, y - 0.12, -0.36)], 0.0065, al); tubo([(x - 0.06, -0.955, -0.36), (x - 0.06, -0.955, -0.338), (x + 0.06, -0.955, -0.338), (x + 0.06, -0.955, -0.36)], 0.006, al)
    # ---- luz: el sol de la mañana por la izquierda, el cielo por las ventanas y un poco de lámparas de techo
    fondo(e, (0.6, 0.75, 1), 0.0); area(B(-0.2, 2.4, 1.6), B(-0.2, -1, 1.6), 4.6, 2.6, 76, (0.98, 0.99, 1)); area(B(0.2, 1.4, 5.2), B(0, -0.3, -0.85), 5.5, 2.2, 60, (0.97, 0.985, 1)); S = sol(5.6, math.radians(1.1))
    fr = camara("frente", B(FRENTE[0] + FRENTE[2] / 2, FRENTE[1] + FRENTE[3] / 2, 3), (math.pi / 2, 0, 0), FRENTE[2]); ANCHO, ALTO = 2048, 964; r = {}
    listo = set(bpy.data.objects)
    rec = {}
    for n_, (m, y, i) in SUP.items():
        o = malla("recibe_" + n_, [B(m[0], y + 0.0004, m[1]), B(m[0] + m[2], y + 0.0004, m[1]), B(m[0] + m[2], y + 0.0004, m[1] + m[3]), B(m[0], y + 0.0004, m[1] + m[3])], [(0, 1, 2, 3)], material("recibe", "#cdcdcd", 1.0, brillo=0)); o.visible_camera = False; rec[n_] = o
    malla("piso", [B(X0, PISO, -0.85), B(X1, PISO, -0.85), B(X1, PISO, Z1), B(X0, PISO, Z1)], [(0, 1, 2, 3)], material("loseta", "#8f9fae", 0.5)).visible_camera = False
    caja(0, MESA - 0.026, 1.34, 1.78, 0.05, 0.94, neg, 0).visible_camera = False
    for prende in (False, True):
        S.hide_render = not prende; r["frente", prende] = toma(e, fr, ANCHO, ALTO, "frente%d" % prende, 220)[..., :3]
        v = [o for o in listo if o.type in ("MESH", "CURVE") and o.visible_camera]
        for o in v: o.visible_camera = False
        for n_, (m, y, i) in SUP.items():
            rec[n_].visible_camera = True; c = camara(n_, B(m[0] + m[2] / 2, y + 3, m[1] + m[3] / 2), (0, 0, 0), max(m[2], m[3])); r[n_, prende] = toma(e, c, i[2], i[3], n_ + str(int(prende)), 260)[..., :3]; rec[n_].visible_camera = False
        for o in v: o.visible_camera = True
    frente = r["frente", False]; solF = np.clip((r["frente", True].mean(2) - frente.mean(2)) / np.maximum(frente.mean(2), 0.03) / 1.9, 0, 1)
    luz = np.ones((1024, 1024, 3), np.float32) * 0.4; solS = np.zeros((1024, 1024), np.float32); blancoR = lin("#cdcdcd")[0]
    for n_, (m, y, i) in SUP.items():
        a, b = r[n_, False] / blancoR, r[n_, True] / blancoR; print(n_, "luz media", a.mean((0, 1)), "sol", (b - a).mean()); luz[i[1]:i[1] + i[3], i[0]:i[0] + i[2]] = a / 1.6; solS[i[1]:i[1] + i[3], i[0]:i[0] + i[2]] = np.clip((b.mean(2) - a.mean(2)) / np.maximum(a.mean(2), 0.03) / 1.9 * (1.7 if n_ == "mesa" else 1), 0, 1)      # la resina es oscura: sin ese empujón el sol no se le nota
    tapa = [*[(a, b, c, d) for a, c in ((vx - vw / 2 + 0.032, vx - 0.013), (vx + 0.013, vx + vw / 2 - 0.032)) for b, d in ((vy - vh / 2 + 0.032, vy + 0.087), (vy + 0.113, vy + vh / 2 - 0.032))], (0.792, PISO, 0.835, MUEBLE + 0.005)]; frente = rellena(frente, tapa); solF = rellena(solF[..., None], tapa)[..., 0]
    print("frente", frente.mean((0, 1)), "sol máx", solF.max()); guarda(frente, "frente"); guarda(luz, "luz"); f = np.clip((np.arange(512) + 0.5) / 512 * ALTO - 0.5, 0, ALTO - 1).astype(int); chico = np.vstack([(solF[:, ::2] * 0.5 + solF[:, 1::2] * 0.5)[f], solS]); guarda(np.repeat(chico[..., None], 3, 2), "sol", False)      # en grises, el frente arriba y lo acostado abajo: en canales de color, al comprimir se mezclaban

# ---------------------------------------------------------------- lo que se ve por la ventana: cielo, árboles y patio, cada uno en su imagen
def follaje(n, centros, hojas, tam, mat, r):
    """Hojas de verdad (dobladas por la nervadura) repartidas en masas; las normales miran hacia afuera de la masa, para que la luz la lea como volumen."""
    v, f = [], []
    for (c, radio) in centros:
        k = int(hojas * radio ** 2)
        for _ in range(k):
            d = Vector((r.gauss(0, 1), r.gauss(0, 1), r.gauss(0, 1))).normalized(); p = Vector(c) + Vector((d.x * radio, d.y * radio, d.z * radio * 0.78)) * r.uniform(0.62, 1.06) ** 0.6; s = tam * r.uniform(0.6, 1.35)
            eje = (d + Vector((r.gauss(0, 0.6), r.gauss(0, 0.6), r.gauss(-0.25, 0.5)))).normalized(); lado = eje.cross(Vector((r.gauss(0, 1), r.gauss(0, 1), r.gauss(0, 1)))).normalized(); arr = lado.cross(eje); i = len(v)
            v += [p, p + eje * s * 0.45 + lado * s * 0.24 + arr * s * 0.07, p + eje * s, p + eje * s * 0.45 - lado * s * 0.24 + arr * s * 0.07]; f += [(i, i + 1, i + 2), (i, i + 2, i + 3)]
    return malla(n, v, f, mat)
def hoja(n, a, b, luz=0.35):
    m = bpy.data.materials.new(n); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; s = N["Principled BSDF"]; s.inputs["Roughness"].default_value = 0.5; s.inputs["Specular IOR Level"].default_value = 0.3; g = N.new("ShaderNodeNewGeometry"); r = N.new("ShaderNodeValToRGB"); r.color_ramp.elements[0].color = (*lin(a), 1); r.color_ramp.elements[1].color = (*lin(b), 1); L.new(g.outputs["Random Per Island"], r.inputs["Fac"]); L.new(r.outputs["Color"], s.inputs["Base Color"])
    t = N.new("ShaderNodeBsdfTranslucent"); L.new(r.outputs["Color"], t.inputs["Color"]); x = N.new("ShaderNodeMixShader"); x.inputs["Fac"].default_value = luz; L.new(s.outputs[0], x.inputs[1]); L.new(t.outputs[0], x.inputs[2]); L.new(x.outputs[0], N["Material Output"].inputs["Surface"]); return m
def rama(p, d, largo, r, nivel, R, puntas, mat):
    q = [p]; 
    for i in range(5): d = (d + Vector((R.gauss(0, 0.12), R.gauss(0, 0.12), 0.05))).normalized(); q.append(q[-1] + d * largo / 5)
    c = bpy.data.curves.new("rama", "CURVE"); c.dimensions = "3D"; c.bevel_depth = 1; c.bevel_resolution = 3; s = c.splines.new("POLY"); s.points.add(5)
    for i, (k, a) in enumerate(zip(s.points, q)): k.co = (*a, 1); k.radius = r * (1 - 0.45 * i / 5)
    o = bpy.data.objects.new("rama", c); c.materials.append(mat); bpy.context.collection.objects.link(o)
    if nivel == 0: puntas.append(q[-1]); return
    for i in range(3 if nivel > 1 else 4):
        a = i * 2.4 + R.uniform(0, 1.5); ab = 0.62 + R.uniform(-0.12, 0.2); lat = d.orthogonal().normalized(); lat.rotate(Matrix.Rotation(a, 3, d)); rama(q[-1 - (i == 2)], (d * math.cos(ab) + lat * math.sin(ab)).normalized(), largo * R.uniform(0.62, 0.78), r * 0.55, nivel - 1, R, puntas, mat)

def fuera(e):
    # la ventana mide 0.78 × 1; cada imagen cubre 1/0.72 veces eso, para que haya de dónde recorrerse
    AN, AL = (640, 820); k = 1.0 if not BORRADOR else 0.6; w, h = int(AN * k), int(AL * k)
    cam = bpy.data.cameras.new("c"); cam.sensor_fit = "VERTICAL"; cam.angle = math.radians(38); co = bpy.data.objects.new("c", cam); co.location = (0, 0, 1.7); co.rotation_euler = (math.radians(96), 0, 0); bpy.context.collection.objects.link(co)
    S = sol(6.2, math.radians(1.5), (1, 0.95, 0.86)); S.rotation_euler = Vector((0.62, 0.42, -0.66)).to_track_quat("-Z", "Y").to_euler()
    def visible(L):
        for o in bpy.data.objects:
            if o.type in ("MESH", "CURVE"): o.visible_camera = o in L
    # ---- patio: piso de piedra con sombras de árbol, jardinera, seto, bardita y macetas
    R = random.Random(11); piedra = [material("p%d" % i, c, 0.8, ruido=0.1, escala=5) for i, c in enumerate(("#8496aa", "#90a1b3", "#7a8da2", "#99a9ba"))]; antes = set(bpy.data.objects); y = 4.2
    malla("base", [(-14, 2, -0.02), (14, 2, -0.02), (14, 30, -0.02), (-14, 30, -0.02)], [(0, 1, 2, 3)], material("junta2", "#8494a6", 0.95))
    while y < 13.5:
        l = R.uniform(0.7, 1.0); x = -8 + R.uniform(-0.6, 0)
        while x < 8: a = R.uniform(0.8, 1.5); caja(x + a / 2, 0, -(y + l / 2), a - 0.03, 0.06, l - 0.03, R.choice(piedra), 0.02); x += a
        y += l
    muro = material("bardita", "#b4c4d4", 0.85, ruido=0.05, escala=3); tapa = material("tapa", "#8fa3b7", 0.7, ruido=0.06, escala=6); tierra = material("tierra", "#46505a", 1); seto = hoja("seto", "#2f7d46", "#6fb84f"); claro_ = hoja("claro", "#4c9a55", "#a4d468"); mor = hoja("mor", "#7a5be0", "#b79af0", 0.45); ros = hoja("ros", "#e0487a", "#ff8fb0", 0.45)
    caja(0, 0.24, -11.2, 17, 0.48, 1.1, muro, 0.03); caja(0, 0.5, -11.2, 17.1, 0.07, 1.22, tapa, 0.02); follaje("seto", [((x + R.uniform(-0.1, 0.1), 11.2 + R.uniform(-0.15, 0.15), 0.86 + R.uniform(-0.06, 0.1)), R.uniform(0.42, 0.56)) for x in np.arange(-8, 8, 0.42)], 2600, 0.1, seto, R)
    [caja(x, 0.82, -11.25, 0.5, 0.62 + 0.1 * math.sin(x * 2.3), 0.5, material("adentro", "#24543a", 1), 0.1) for x in np.arange(-8, 8, 0.46)]; follaje("flores", [((x + R.uniform(-0.2, 0.2), 10.75 + R.uniform(-0.1, 0.1), 0.66 + R.uniform(0, 0.12)), 0.15) for x in np.arange(-8, 8, 0.62)], 1900, 0.075, mor, R)
    caja(-2.3, 0.2, -7.2, 1.7, 0.4, 1.7, muro, 0.03); caja(-2.3, 0.42, -7.2, 1.82, 0.07, 1.82, tapa, 0.02); follaje("mata", [((-2.3 + R.uniform(-0.55, 0.55), 7.2 + R.uniform(-0.55, 0.55), 0.62 + R.uniform(0, 0.16)), R.uniform(0.24, 0.36)) for _ in range(12)], 2200, 0.12, claro_, R); follaje("rosas", [((-2.3 + R.uniform(-0.7, 0.7), 6.6 + R.uniform(-0.1, 0.5), 0.68 + R.uniform(0, 0.16)), 0.1) for _ in range(9)], 2600, 0.07, ros, R)
    banca = material("banca", "#4f86c6", 0.45); [caja(1.35, 0.44, -8.3 + 0.13 * i, 1.7, 0.04, 0.1, banca, 0.012) for i in range(4)]; [caja(1.35 + s * 0.68, 0.21, -8.1, 0.07, 0.42, 0.42, tapa, 0.015) for s in (-1, 1)]; [caja(1.35, 0.62 + 0.14 * i, -8.42, 1.7, 0.1, 0.035, banca, 0.012) for i in range(2)]
    for x, y_, s, m in ((0.3, 6.3, 1.0, claro_), (2.55, 7.0, 1.2, seto)):
        torno([(0, 0), (0.16 * s, 0), (0.23 * s, 0.36 * s), (0.25 * s, 0.36 * s), (0.25 * s, 0.42 * s), (0.2 * s, 0.42 * s), (0.19 * s, 0.38 * s), (0, 0.38 * s)], x, 0, -y_, material("maceta", "#2f6fc0", 0.35)); V, F = [], []
        for i in range(26):      # agave: pencas gruesas que se abren
            a, el, l = i * 2.4, 0.35 + 1.05 * (i / 26), s * (0.62 - 0.012 * i); d = Vector((math.cos(a) * math.cos(el), math.sin(a) * math.cos(el), math.sin(el))); lado = Vector((-math.sin(a), math.cos(a), 0)); b0 = Vector((x, y_, 0.4 * s)); n = len(V)
            for t in np.linspace(0, 1, 7): c = b0 + d * l * t + Vector((0, 0, -0.16 * l * t * t)); g = 0.062 * s * (0.75 + 1.1 * t) * (1 - t) ** 0.55 + 0.001; V += [c - lado * g + Vector((0, 0, g * 0.35)), c, c + lado * g + Vector((0, 0, g * 0.35))]
            for j in range(6): b = n + j * 3; F += [(b, b + 1, b + 4, b + 3), (b + 1, b + 2, b + 5, b + 4)]
        malla("agave", V, F, m, True)
    patio = set(bpy.data.objects) - antes
    # ---- árboles: un fresno a la izquierda, una jacaranda a la derecha y arbolado más lejos
    antes = set(bpy.data.objects); corteza = material("corteza", "#67748a", 0.95, ruido=0.2, escala=14, relieve=0.8, estira=(1, 1, 0.25)); ver = hoja("fresno", "#2f8a4a", "#93cf5a", 0.4); jac = hoja("jacaranda", "#8f6fd6", "#cdb4f2", 0.5); lej = hoja("lejos", "#5fae7c", "#a3d79a", 0.4)
    for x, y_, alto, m, sem, hz, tam in ((-2.35, 12.6, 1.95, ver, 5, 2300, 0.15), (2.75, 13.6, 1.75, jac, 8, 2300, 0.13)):
        q = []; rama(Vector((x, y_, 0)), Vector((0.05, 0, 1)), alto, 0.17, 3, random.Random(sem), q, corteza); R = random.Random(sem); cs = [(p + Vector((R.gauss(0, 0.12), R.gauss(0, 0.12), 0.1)), R.uniform(0.34, 0.62)) for p in q]; print("puntas", len(q)); follaje("copa", cs, hz, tam, m, R)
        if m is jac: follaje("copa2", [(p + Vector((0, 0, -0.2)), 0.3) for p, _ in cs[::4]], 700, 0.16, ver, R)
    R = random.Random(2); follaje("arbolado", [((x + R.uniform(-0.6, 0.6), 27 + R.uniform(-2, 2), 1.6 + 0.9 * noise.noise((x * 0.3, 0, 0)) + R.uniform(-0.3, 0.7)), R.uniform(1.0, 1.7)) for x in np.arange(-13, 13, 0.85)], 900, 0.24, lej, R); follaje("bajo", [((x + R.uniform(-0.4, 0.4), 26 + R.uniform(-1, 1), R.uniform(-0.6, 0.5)), R.uniform(1.1, 1.5)) for x in np.arange(-13, 13, 0.9)], 1200, 0.26, lej, R)
    arboles = set(bpy.data.objects) - antes
    fondo(e, lin("#c9e0f5"), 0.95)
    visible(arboles); a = toma(e, co, w, h, "arboles", 200, True); visible(patio); p = toma(e, co, w, h, "patio", 200, True)
    for n_, im, s in (("arboles", a, 1.1), ("patio", p, 2.0)):      # el fondo se pinta con el color de la orilla, para que al reducirla no salga un filo
        al = im[..., 3:4]; c = im[..., :3] / np.maximum(al, 1e-3); s *= k
        acum, peso = np.zeros_like(c), np.zeros_like(al)
        for g in (1, 4, 14): b = difumina(al, g); q = difumina(im[..., :3], g); acum += q * (1 - peso); peso = peso + b * (1 - peso)
        rell = acum / np.maximum(peso, 1e-3); c = np.where(al > 0.98, c, c * al + rell * (1 - al)); pm = difumina(np.dstack([c * al, al]), s); al2 = pm[..., 3:4]; col = np.where(al2 > 0.02, pm[..., :3] / np.maximum(al2, 0.02), rell); print(n_, "luz", (col * al2).sum() / al2.sum() / 3); guarda(np.dstack([col, al2]), n_)
    # ---- cielo: un azul que se aclara hacia el horizonte y nubes de volumen, alumbradas por el mismo sol
    for o in list(bpy.data.objects):
        if o.type in ("MESH", "CURVE"): bpy.data.objects.remove(o)
    fondo(e, lin("#a8cdf2"), 1.25); m = bpy.data.materials.new("nube"); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; N.remove(N["Principled BSDF"]); v = N.new("ShaderNodeVolumePrincipled"); v.inputs["Color"].default_value = (1, 1, 1, 1); v.inputs["Anisotropy"].default_value = 0.35; L.new(v.outputs[0], N["Material Output"].inputs["Volume"])
    g = N.new("ShaderNodeNewGeometry"); suma = None
    def nodo(op, a, b=None):
        q = N.new("ShaderNodeMath"); q.operation = op
        for i, x in enumerate((a, b)):
            if x is None: continue
            if isinstance(x, (int, float)): q.inputs[i].default_value = x
            else: L.new(x, q.inputs[i])
        return q.outputs[0]
    # las masas: cúmulos con base plana. x, alto y tamaño, en metros a 60 m
    bolas = [(-11, 13.5, 4.2), (-7.0, 15.4, 5.4), (-2.6, 14.0, 4.4), (1.0, 12.6, 3.0), (6.8, 21.4, 2.8), (10.0, 23.0, 4.0), (13.8, 21.6, 3.2), (5.6, 7.2, 2.2), (8.6, 8.6, 3.2), (12.2, 7.6, 2.8)]; bases = [11.2] * 4 + [19.4] * 3 + [5.8] * 3; xyz = N.new("ShaderNodeSeparateXYZ"); L.new(g.outputs["Position"], xyz.inputs[0])
    for (x, z, r), base in zip(bolas, bases):
        d = N.new("ShaderNodeVectorMath"); d.operation = "DISTANCE"; L.new(g.outputs["Position"], d.inputs[0]); d.inputs[1].default_value = (x, 60, z); q = nodo("MINIMUM", nodo("SUBTRACT", 1, nodo("DIVIDE", d.outputs["Value"], r)), nodo("MULTIPLY", nodo("SUBTRACT", xyz.outputs[2], base), 0.8)); suma = q if suma is None else nodo("MAXIMUM", suma, q)
    t = N.new("ShaderNodeTexNoise"); t.inputs["Scale"].default_value = 0.42; t.inputs["Detail"].default_value = 7; t.inputs["Roughness"].default_value = 0.58; L.new(g.outputs["Position"], t.inputs["Vector"]); t2 = N.new("ShaderNodeTexNoise"); t2.inputs["Scale"].default_value = 1.7; t2.inputs["Detail"].default_value = 4; L.new(g.outputs["Position"], t2.inputs["Vector"])
    f = nodo("ADD", nodo("ADD", suma, nodo("MULTIPLY", nodo("SUBTRACT", t.outputs[0], 0.5), 2.1)), nodo("MULTIPLY", nodo("SUBTRACT", t2.outputs[0], 0.5), 0.62)); L.new(nodo("MULTIPLY", nodo("MINIMUM", nodo("MAXIMUM", nodo("MULTIPLY", nodo("SUBTRACT", f, 0.2), 2.6), 0), 1), 1.5), v.inputs["Density"])
    caja(0, 17, -60, 44, 28, 13, m, 0)
    e.cycles.volume_max_steps = 256; e.cycles.volume_bounces = 6; e.cycles.max_bounces = 10; S.data.energy = 5.5; n_ = toma(e, co, w, h, "cielo", 256, True); al = n_[..., 3:4]; y = np.linspace(0, 1, h)[:, None, None]
    ar, me, ab = np.array(lin("#3f8fe0")), np.array(lin("#86c0f2")), np.array(lin("#dceffb")); az = np.where(y < 0.5, ar + (me - ar) * (y / 0.5), me + (ab - me) * np.minimum(1, (y - 0.5) / 0.28)); print("nube", (n_[..., :3].sum() / max(al.sum(), 1) / 3)); c = n_[..., :3] + az * (1 - al)
    c = c + (np.array(lin("#dceffb")) - c) * np.clip((y - 0.46) / 0.4, 0, 1) * 0.4; guarda(difumina(c.astype(np.float32), 0.7 * k), "cielo")      # el aire: lo que está cerca del horizonte se aclara

os.makedirs(SAL, exist_ok=True)
for q in HACE:
    MATS.clear(); e = limpia(); (cuarto if q == "cuarto" else fuera)(e); bpy.ops.wm.save_as_mainfile(filepath=os.path.join(SAL, q + ".blend"))
print("LISTO")
