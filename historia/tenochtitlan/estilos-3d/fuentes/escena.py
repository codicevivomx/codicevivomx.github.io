"""escena.py — pasa la geometría maestra a Blender: mallas, sol, cielo, sierra y cámara del recorrido. Lo usan arcilla.py y hornear.py."""
import bpy, json, math, pathlib, numpy as np
AQUI = pathlib.Path(__file__).resolve().parent
SOL0 = (244.6, 11.9); SOL1 = (246.0, 9.1)                    # azimut y alto de sol.mjs, al inicio y al final
def dir_sol(az, alto):                                        # hacia el sol, en el marco del templo (azimut 95.6 = +x)
    a, h = math.radians(95.6 - az), math.radians(alto); return np.array([math.cos(h) * math.cos(a), math.cos(h) * math.sin(a), math.sin(h)])
def limpia(): bpy.ops.wm.read_factory_settings(use_empty=True)
def malla(nombre, V, F, N=None, mat=None):
    me = bpy.data.meshes.new(nombre); me.vertices.add(len(V)); me.vertices.foreach_set("co", np.asarray(V, "f4").ravel()); me.loops.add(F.size); me.loops.foreach_set("vertex_index", np.asarray(F, "i4").ravel()); me.polygons.add(len(F)); me.polygons.foreach_set("loop_start", np.arange(0, F.size, 3, "i4"))
    me.update(calc_edges=True); me.validate()
    if N is not None: me.polygons.foreach_set("use_smooth", np.ones(len(me.polygons), bool)); me.normals_split_custom_set_from_vertices(np.asarray(N, "f4").tolist())
    ob = bpy.data.objects.new(nombre, me); bpy.context.scene.collection.objects.link(ob)
    if mat: me.materials.append(mat)
    return ob
def material(nombre, color, rug=.95, espec=.2):
    m = bpy.data.materials.new(nombre); m.use_nodes = True; p = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED"); p.inputs["Base Color"].default_value = (*color, 1); p.inputs["Roughness"].default_value = rug; p.inputs["Specular IOR Level"].default_value = espec; return m
def carga(obra, quita=()):
    z = np.load(f"{obra}/modelo.npz"); M = {}
    for k in z.files: a, b = k.rsplit("/", 1); M.setdefault(a, {})[b] = z[k]
    return {k: v for k, v in M.items() if k not in quita}
def sierra(mat):
    """Relieve real al oriente, baja con la curvatura de la Tierra."""
    from entorno import lee_png16
    r = json.loads((AQUI / "../../relieve/relieve.json").read_text("utf8")); H = lee_png16(AQUI / "../../relieve/relieve.png")[..., 0].astype(float) - r["nivel_lago_msnm"]; h, w = H.shape
    X = r["x0"] + np.arange(w) * r["paso_m"]; Y = r["y1"] - np.arange(h) * r["paso_m"]; c = X > 9000; X, H = X[c], H[:, c]; XX, YY = np.meshgrid(X, Y); d2 = XX ** 2 + YY ** 2; Z = H - d2 / (2 * 6371000) * .87 - 1.3; Z = np.where(H < 15, -60, Z); g = math.radians(5.6)
    V = np.stack([XX * math.cos(g) - YY * math.sin(g), XX * math.sin(g) + YY * math.cos(g), Z], -1).reshape(-1, 3); n, m = XX.shape; i = np.arange(n * m).reshape(n, m); a, b, c_, d = i[1:, :-1], i[1:, 1:], i[:-1, 1:], i[:-1, :-1]; F = np.concatenate([np.stack([a, b, c_], -1).reshape(-1, 3), np.stack([a, c_, d], -1).reshape(-1, 3)]); return malla("sierra", V, F, None, mat)
def luz(az, alto, fuerza=5.0, cielo=1.0, temp=(1.0, .72, .46)):
    d = dir_sol(az, alto); l = bpy.data.lights.new("sol", "SUN"); l.energy = fuerza; l.angle = math.radians(.6); l.color = temp; o = bpy.data.objects.new("sol", l); bpy.context.scene.collection.objects.link(o)
    from mathutils import Vector; o.rotation_euler = Vector(d).to_track_quat("Z", "Y").to_euler()
    w = bpy.data.worlds.new("cielo"); bpy.context.scene.world = w; w.use_nodes = True; nt = w.node_tree; bg = next(n for n in nt.nodes if n.type == "BACKGROUND"); bg.inputs["Strength"].default_value = cielo
    # cielo propio: cenit azul, horizonte cálido del lado del sol y rosado enfrente (medidas a ojo de tardes de noviembre en el valle)
    tc = nt.nodes.new("ShaderNodeTexCoord"); sep = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(tc.outputs["Generated"], sep.inputs[0]); up = nt.nodes.new("ShaderNodeMapRange"); up.inputs[1].default_value = -.05; up.inputs[2].default_value = 1; nt.links.new(sep.outputs[2], up.inputs[0])
    dot = nt.nodes.new("ShaderNodeVectorMath"); dot.operation = "DOT_PRODUCT"; nt.links.new(tc.outputs["Generated"], dot.inputs[0]); q = d * [1, 1, 0]; q /= np.linalg.norm(q); dot.inputs[1].default_value = q; lad = nt.nodes.new("ShaderNodeMapRange"); lad.inputs[1].default_value = -1; lad.inputs[2].default_value = 1; nt.links.new(dot.outputs["Value"], lad.inputs[0])
    def rampa(ps):
        r = nt.nodes.new("ShaderNodeValToRGB"); e = r.color_ramp.elements
        while len(e) < len(ps): e.new(.5)
        for x, (p, c) in zip(e, ps): x.position = p; x.color = (*c, 1)
        nt.links.new(up.outputs[0], r.inputs[0]); return r
    opuesto = rampa([(0, (.42, .36, .40)), (.06, (.52, .43, .46)), (.16, (.36, .42, .60)), (.40, (.17, .29, .56)), (1, (.07, .16, .42))]); lado = rampa([(0, (1.1, .62, .30)), (.06, (1.5, .92, .48)), (.18, (.85, .70, .56)), (.42, (.24, .36, .58)), (1, (.07, .16, .42))])
    mx = nt.nodes.new("ShaderNodeMix"); mx.data_type = "RGBA"; ent = [i for i in mx.inputs if i.type == "RGBA"]; nt.links.new(lad.outputs[0], mx.inputs[0]); nt.links.new(opuesto.outputs[0], ent[0]); nt.links.new(lado.outputs[0], ent[1]); nt.links.new(next(o for o in mx.outputs if o.type == "RGBA"), bg.inputs["Color"]); return o
def cycles(muestras, an, al):
    s = bpy.context.scene; s.render.engine = "CYCLES"; s.cycles.samples = muestras; s.cycles.use_denoising = True; s.cycles.max_bounces = 6; s.cycles.diffuse_bounces = 4; s.render.resolution_x, s.render.resolution_y = an, al; s.render.resolution_percentage = 100
    p = bpy.context.preferences.addons["cycles"].preferences
    for t in ("OPTIX", "CUDA"):
        try: p.compute_device_type = t; p.get_devices(); break
        except TypeError: continue
    for d in p.devices: d.use = d.type != "CPU"
    s.cycles.device = "GPU"; s.render.use_persistent_data = True; return s
def camara(seg, an, al):
    m = json.loads((AQUI / "../recorrido.json").read_text("utf8"))["muestras"][int(round(seg * 10))]; k = min(1, max(0, (an / al - .4615) / (1.7778 - .4615))); return camara_en(m[:3], [b + (a - b) * k for a, b in zip(m[3:6], m[8:11])], fov_de(m, an / al))
def fov_de(m, asp): k = min(1, max(0, (asp - .4615) / (1.7778 - .4615))); return m[7] + (m[6] - m[7]) * k
def camara_en(p, q, fov):
    from mathutils import Vector
    s = bpy.context.scene; c = s.camera
    if not c: c = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); s.collection.objects.link(c); s.camera = c
    c.data.sensor_fit = "VERTICAL"; c.data.angle_y = math.radians(fov); c.data.clip_start = .05; c.data.clip_end = 2e5; c.location = p; c.rotation_euler = (Vector(q) - Vector(p)).to_track_quat("-Z", "Y").to_euler(); return c
