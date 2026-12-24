"""hornear.py — la luz común a los tres estilos, con Cycles.  blender -b -P hornear.py -- <obra> [calidad 0..1]

Cuatro capas:  sol0 y sol1 (cuánto sol llega al inicio y al final, sin el ángulo de la cara), oclusión corta, cielo + rebote (color) y fuego de los braseros.
Las piezas con atlas se hornean en su imagen; las demás, un punto por vértice con una malla sonda de triangulitos que no hace sombra."""
import sys, pathlib, time; sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import bpy; from escena import *; import templo as T
from malla import unit
a = sys.argv[sys.argv.index("--") + 1:]; obra = a[0]; Q = float(a[1]) if len(a) > 1 else 1.0; t0 = time.time()
# color propio de cada material, para el rebote (lineal)
ALB = {0: (.74, .70, .62), 1: (.72, .68, .60), 2: (.50, .10, .05), 3: (.62, .66, .68), 4: (.10, .10, .10), 5: (.05, .16, .32), 6: (.52, .28, .06), 7: (.46, .43, .38), 8: (.16, .08, .04), 9: (.38, .28, .13), 10: (.55, .48, .38), 11: (.24, .18, .12), 12: (.06, .13, .03), 13: (.14, .13, .13), 14: (.30, .28, .26),
       15: (.02, .015, .012), 16: (.50, .45, .38), 17: (.62, .58, .50), 18: (.34, .05, .03), 19: (.44, .22, .04), 20: (.04, .14, .28), 21: (.64, .62, .56), 22: (.02, .02, .02), 23: (.05, .16, .30), 24: (.46, .26, .05), 25: (.05, .07, .09), 26: (.05, .10, .03)}
limpia(); M = carga(obra); s = cycles(64, 64, 64); s.cycles.use_denoising = False; s.cycles.use_adaptive_sampling = False; s.render.bake.margin = 3; s.render.bake.margin_type = "EXTEND"; s.render.bake.use_clear = False
ALA = dict(T=["templo"], S=["plataforma", "plaza"]); LADO = 2048
def mat(nombre, lado):
    m = bpy.data.materials.new(nombre); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); o = nt.nodes.new("ShaderNodeOutputMaterial"); d = nt.nodes.new("ShaderNodeBsdfDiffuse"); c = nt.nodes.new("ShaderNodeVertexColor"); c.layer_name = "alb"; nt.links.new(c.outputs[0], d.inputs["Color"]); nt.links.new(d.outputs[0], o.inputs["Surface"])
    n = nt.nodes.new("ShaderNodeCombineXYZ"); im = bpy.data.images.new(nombre, lado, lado, alpha=False, float_buffer=True); im.colorspace_settings.name = "Non-Color"; i = nt.nodes.new("ShaderNodeTexImage"); i.image = im; nt.nodes.active = i; i.select = True; return dict(m=m, d=d, n=n, im=im, nt=nt, lado=lado)
def pinta(ob, q, uvl=None):
    me = ob.data; col = me.color_attributes.new("alb", "FLOAT_COLOR", "POINT"); A = np.array([ALB[int(k)] for k in q["D"][:, 0]]); col.data.foreach_set("color", np.c_[A, np.ones(len(A))].astype("f4").ravel())
    if uvl is not None:
        me.uv_layers.new(name="luz"); li = np.empty(len(me.loops), "i4"); me.loops.foreach_get("vertex_index", li); me.uv_layers["luz"].data.foreach_set("uv", uvl[li].astype("f4").ravel())
mats = {k: mat(k, LADO) for k in ALA}; resto = [k for k in M if k not in sum(ALA.values(), []) and k not in ("cabezas-lejos", "cabezas-media", "arboles")]; nv = sum(len(M[k]["V"]) for k in resto + ["cabezas-lejos", "cabezas-media", "arboles"]); LV = int(np.ceil(np.sqrt(nv)) * 2 + 2); mats["V"] = mat("V", LV); neutro = mat("neutro", 4); obs = {}
for k, q in M.items():
    if k in ("cabezas-lejos", "cabezas-media", "arboles"): continue
    g = next((g for g, v in ALA.items() if k in v), None); obs[k] = ob = malla(k, q["V"], q["F"], q["N"], (mats[g] if g else neutro)["m"]); pinta(ob, q, q["uvl"] if g else None)
# sonda (deja la visibilidad de cámara: con todas apagadas Cycles la descarta y sale negra): un triángulo de 6 mm por vértice, metido hacia el centro de sus caras y 1.5 cm afuera
PV, PN, UV, ini = [], [], [], {}; n0 = 0; col = LV // 2
for k in resto + ["cabezas-lejos", "cabezas-media", "arboles"]:
    q = M[k]; V, N, F = q["V"].astype(float), q["N"].astype(float), q["F"].astype(int); c = V[F].mean(1); w = np.zeros((len(V), 3)); n = np.zeros(len(V))
    for j in range(3): np.add.at(w, F[:, j], c); np.add.at(n, F[:, j], 1)
    d = w / np.maximum(n, 1)[:, None] - V; l = np.linalg.norm(d, axis=1, keepdims=True); tope = .02 if "cabeza" in k else .08; p = V + d / np.maximum(l, 1e-6) * np.minimum(l * .35, tope) + N * (.008 if "cabeza" in k else .02)
    u = unit(np.cross(N, np.where(np.abs(N[:, 2:]) > .9, [[1.0, 0, 0]], [[0, 0, 1.0]]))); v = np.cross(N, u); PV.append(np.stack([p, p + u * .006, p + v * .006], 1).reshape(-1, 3)); PN.append(np.repeat(N, 3, 0)); i = n0 + np.arange(len(V)); x, y = (i % col) * 2, (i // col) * 2
    UV.append(np.stack([np.stack([x, y], -1), np.stack([x + 2, y], -1), np.stack([x, y + 2], -1)], 1).reshape(-1, 2) / LV); ini[k] = (n0, len(V)); n0 += len(V)
PV, PN, UV = map(np.concatenate, (PV, PN, UV)); obs["sonda"] = so = malla("sonda", PV, np.arange(len(PV)).reshape(-1, 3), PN, mats["V"]["m"]); pinta(so, dict(D=np.zeros((len(PV), 1))), UV)
for f in ("visible_diffuse", "visible_glossy", "visible_transmission", "visible_volume_scatter", "visible_shadow"): setattr(so, f, False)
sol = luz(*SOL0, np.pi, .0); sol.data.angle = math.radians(1.1); sol.data.color = (1, 1, 1); bg = next(n for n in s.world.node_tree.nodes if n.type == "BACKGROUND")
fue = [bpy.data.objects.new("fuego", bpy.data.lights.new("fuego", "POINT")) for _ in T.lista_braseros()]
for o, (x, y, z, _, e) in zip(fue, T.lista_braseros()): s.collection.objects.link(o); o.location = (x, y, z + 1.75 * e); o.data.shadow_soft_size = .28; o.data.energy = 0; o.data.color = (1, 1, 1)
obj_de = {**{g: v for g, v in ALA.items()}, "V": ["sonda"]}; SAL = {}
def hornea(capa, tipo, muestras, pf=None, normal=None):
    s.cycles.samples = max(8, int(muestras * Q))
    for g, m in mats.items():
        m["im"].generated_color = (0, 0, 0, 1); px = np.zeros(m["lado"] ** 2 * 4, "f4"); m["im"].pixels.foreach_set(px)
        l = [x for x in m["nt"].links if x.to_socket == m["d"].inputs["Normal"]]; [m["nt"].links.remove(x) for x in l]
        if normal is not None:
            for i in range(3): m["n"].inputs[i].default_value = float(normal[i])
            m["nt"].links.new(m["n"].outputs[0], m["d"].inputs["Normal"])
        for k in obj_de[g]:
            bpy.ops.object.select_all(action="DESELECT"); obs[k].select_set(True); bpy.context.view_layer.objects.active = obs[k]
            bpy.ops.object.bake(type=tipo, margin=0 if g == "V" else 3, use_clear=False, **(dict(pass_filter=pf) if pf else {}))
        m["im"].pixels.foreach_get(px); im = px.reshape(m["lado"], m["lado"], 4)[..., :3]; r = im.copy()
        if g == "V": v = np.arange(n0); r = im[(v // col) * 2, (v % col) * 2]
        SAL[f"{capa}/{g}"] = r.astype("f2")
    print(capa, round(time.time() - t0, 1), "s", {g: round(float(SAL[f"{capa}/{g}"].mean()), 3) for g in mats}, flush=True)
from mathutils import Vector
def pon_sol(p, f): sol.data.energy = f; sol.rotation_euler = Vector(dir_sol(*p)).to_track_quat("Z", "Y").to_euler()
for i, p in enumerate((SOL0, SOL1)): pon_sol(p, np.pi); hornea(f"sol{i}", "DIFFUSE", 64, {"DIRECT"}, dir_sol(*p))
s.world.light_settings.distance = 1.6; hornea("ao", "AO", 160)
sol.data.energy = 0
for o in fue: o.data.energy = 400
hornea("fuego", "DIFFUSE", 96, {"DIRECT", "INDIRECT"})
for o in fue: o.data.energy = 0
medio = (sum(x[0] for x in (SOL0, SOL1)) / 2, sum(x[1] for x in (SOL0, SOL1)) / 2); pon_sol(medio, 5.0); sol.data.color = (1.0, .72, .46); hornea("directo", "DIFFUSE", 96, {"DIRECT"}); bg.inputs["Strength"].default_value = 1.0; hornea("todo", "DIFFUSE", 420, {"DIRECT", "INDIRECT"})
assert all(SAL[f"{c}/V"].max() > 0 for c in ("sol0", "ao", "todo")), "la sonda salió negra"; SAL["ini"] = np.array([[k, *v] for k, v in ini.items()], dtype=object).astype(str); np.savez_compressed(f"{obra}/luz.npz", **SAL); print("horneado en", round(time.time() - t0, 1), "s", flush=True)
