# hornear.py — prueba de concepto: el recinto sagrado en 3D con las vistas pintadas proyectadas sobre la maqueta.
#
#   blender -b historia/tenochtitlan/maqueta.blend -P historia/tenochtitlan/prueba-3d/fuentes/hornear.py -- <carpeta de trabajo>
#
# La carpeta de trabajo (fuera del repo) la prepara fuentes/preparar.sh: por vista, <vista>.rgb (pintada, 8 bits RGB) y
# <vista>.z16 (profundidad.png de la maqueta, gris de 16 bits), y vistas.json (tamaños y cámaras).
# Qué hace:
#   1. Junta en una malla lo que cae en el recinto y su orilla (sin personas ni objetos sueltos) y la recorta a esa caja.
#   2. Le da coordenadas de textura en dos atlas: «suelo» (caras grandes y planas) y «edificios» (lo demás), para que
#      el templo no pierda detalle frente a la plaza.
#   3. Por cada punto de textura busca en qué vistas pintadas se ve (profundidad de la maqueta desde esa cámara) y
#      toma la vista más de frente y más cercana; cerca de las uniones mezcla las dos mejores.
#   4. Mide, con puntos repartidos por área, qué parte de la superficie que se puede ver desde fuera quedó sin pintar,
#      de qué lado está y desde qué cámaras nuevas se cubriría más.
#   5. Deja en la carpeta de trabajo: recinto.glb (sin comprimir), suelo.rgb, edificios.rgb, *-falta.gray y reporte.json.
# No hace render: solo cuentas (numpy) y rayos (BVH). Aun así se corre con el semáforo porque ocupa la máquina.
import bpy, bmesh, json, math, os, sys, time
import numpy as np
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree

T0 = time.time()
TRABAJO = sys.argv[sys.argv.index("--") + 1]
V = json.load(open(os.path.join(TRABAJO, "vistas.json"), encoding="utf-8"))
CAJA = V["caja"]            # [x0, y0, x1, y1] en metros de la maqueta
TEX = V["textura"]          # lado de cada atlas, en puntos
FUERA = {"persona", "mercancia", "puesto", "objeto", "canoa", "vegetacion"}   # no se proyecta sobre figuras: en cada pintada están en otro lugar
print("HORNEAR caja", CAJA, "textura", TEX)

# ---------- 1. La malla del recinto ----------
dg = bpy.context.evaluated_depsgraph_get()
bm = bmesh.new()
capa_ob = bm.faces.layers.int.new("objeto")
nombres = []
x0, y0, x1, y1 = CAJA
# las cáscaras de color (pintura encimada a unos centímetros de la pieza) van al final: al quitar caras encimadas (abajo)
# se queda la pieza de abajo y se va la cáscara, que para proyectar es la misma forma
def es_cascara(ob): return (ob.get("tipo") or "").startswith("pintura") or ob.get("tipo") == "estuco" or ob.name.endswith(("_color", "_franjas"))
for ob in sorted(bpy.data.collections["Maqueta"].all_objects, key=lambda o: (es_cascara(o), o.name)):
    if ob.type != "MESH" or ob.hide_render or ob.get("tipo") in FUERA: continue
    esquinas = [ob.matrix_world @ Vector(c) for c in ob.bound_box]
    if max(c.x for c in esquinas) < x0 or min(c.x for c in esquinas) > x1 or max(c.y for c in esquinas) < y0 or min(c.y for c in esquinas) > y1: continue
    me = ob.evaluated_get(dg).to_mesh()
    antes = len(bm.faces)
    bm.from_mesh(me); ob.evaluated_get(dg).to_mesh_clear()
    bm.verts.ensure_lookup_table(); bm.faces.ensure_lookup_table()
    nuevos = bm.faces[antes:]
    vs = {v for f in nuevos for v in f.verts}
    bmesh.ops.transform(bm, matrix=ob.matrix_world, verts=list(vs))
    for f in nuevos: f[capa_ob] = len(nombres)
    nombres.append(ob.name)
print("objetos", len(nombres), "caras", len(bm.faces))
# recorte a la caja (las piezas grandes, como la isla, llegan lejos)
for co, no in (((x0, 0, 0), (-1, 0, 0)), ((x1, 0, 0), (1, 0, 0)), ((0, y0, 0), (0, -1, 0)), ((0, y1, 0), (0, 1, 0))):
    bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=co, plane_no=no, clear_outer=True)
bmesh.ops.triangulate(bm, faces=bm.faces[:])
bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=0.0005)
bm.faces.ensure_lookup_table()
flojas = [f for f in bm.faces if f.calc_area() < 1e-6]
if flojas: bmesh.ops.delete(bm, geom=flojas, context="FACES")
bm.normal_update(); bm.faces.ensure_lookup_table()
capa_ob = bm.faces.layers.int["objeto"]
print("tras el recorte: caras", len(bm.faces), "área %.0f m²" % sum(f.calc_area() for f in bm.faces))

# caras encimadas: si una cara coincide (centro y tres puntos a menos de 12 cm, paralela) con una de un objeto anterior,
# se quita. Dos capas en el mismo lugar se pelean al dibujar (rayas) y gastan atlas dos veces.
def puntos_de(f):
    c = f.calc_center_median(); return [c] + [c.lerp(v.co, 0.8) for v in f.verts]
quitar = []; hechas = []
for k in range(len(nombres)):
    mias = [f for f in bm.faces if f[capa_ob] == k]
    if hechas:
        arbol_previo = BVHTree.FromPolygons([v.co.copy() for f in hechas for v in f.verts], [(3 * i, 3 * i + 1, 3 * i + 2) for i in range(len(hechas))])
        for f in mias:
            ok = True
            for p in puntos_de(f):
                r = arbol_previo.find_nearest(p, 0.12)
                if r[0] is None or abs(r[1].dot(f.normal)) < 0.9: ok = False; break
            if ok: quitar.append(f)
    fuera = set(quitar); hechas += [f for f in mias if f not in fuera]
encimadas = {}
for f in quitar: encimadas[nombres[f[capa_ob]]] = encimadas.get(nombres[f[capa_ob]], 0) + 1
area_quitada = sum(f.calc_area() for f in quitar)
bmesh.ops.delete(bm, geom=quitar, context="FACES"); bm.faces.ensure_lookup_table()
print("caras encimadas quitadas", len(quitar), "(%.0f m²)" % area_quitada, encimadas)

# caras que nadie ve: desde ningún punto de la cara sale un rayo al cielo (los mismos 12 rumbos de la medida, abajo).
# Van a un tercer material de color liso; así el atlas de edificios se gasta solo en lo que se puede ver.
RUMBOS = [Vector((math.cos(math.radians(a)) * math.cos(math.radians(e)), math.sin(math.radians(a)) * math.cos(math.radians(e)), math.sin(math.radians(e)))) for e, n, a0 in ((8, 6, 0), (35, 4, 20), (70, 2, 45)) for a in [a0 + 360 / n * i for i in range(n)]]
arbol_todo = BVHTree.FromBMesh(bm)
import random as _r; _r.seed(1519)
def se_ve(f):
    vs = [v.co for v in f.verts]; n = f.normal
    ps = puntos_de(f) + [vs[0] + (vs[1] - vs[0]) * a + (vs[2] - vs[0]) * b for a, b in ((x, y) for x, y in ((_r.random(), _r.random()) for _ in range(min(24, int(f.calc_area() / 6)))) if x + y <= 1)]
    for p in ps:
        o = p + n * 0.06
        for d in RUMBOS:
            if d.dot(n) > 0.05 and arbol_todo.ray_cast(o, d, 2500)[0] is None: return True
    return False
bm.faces.index_update()
oculta = {f.index for f in bm.faces if not se_ve(f)}
print("caras que nadie ve", len(oculta), "(%.0f m²)" % sum(f.calc_area() for f in bm.faces if f.index in oculta))

# dos materiales: suelo (caras grandes y horizontales, mirando arriba) y edificios
me = bpy.data.meshes.new("recinto");
for f in bm.faces: f.material_index = 2 if f.index in oculta else 0 if (f.normal.z > 0.98 and f.calc_area() > 150) else 1
bm.to_mesh(me)
ob_de_cara = np.array([f[capa_ob] for f in bm.faces], dtype=np.int32)
bm.free()
ob = bpy.data.objects.new("recinto", me); bpy.context.scene.collection.objects.link(ob)
for n in ("suelo", "edificios", "oculto"): me.materials.append(bpy.data.materials.new(n))

# ---------- 2. Coordenadas de textura: un atlas por material ----------
for o in bpy.context.selected_objects: o.select_set(False)
bpy.context.view_layer.objects.active = ob; ob.select_set(True)
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_mode(type="FACE")
for mi in (0, 1):
    bpy.ops.mesh.select_all(action="DESELECT")
    ob.active_material_index = mi; bpy.ops.object.material_slot_select()
    bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=0.0015, area_weight=0.0, correct_aspect=True, scale_to_bounds=False)
bpy.ops.object.mode_set(mode="OBJECT")
me = ob.data
nt = len(me.polygons)
vco = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", vco); vco = vco.reshape(-1, 3)
tri = np.empty(nt * 3, np.int32); me.polygons.foreach_get("vertices", tri); tri = tri.reshape(-1, 3)
uv = np.empty(len(me.loops) * 2, np.float32); me.uv_layers.active.data.foreach_get("uv", uv); uv = uv.reshape(-1, 3, 2)
mat = np.empty(nt, np.int32); me.polygons.foreach_get("material_index", mat)
nor = np.empty(nt * 3, np.float32); me.polygons.foreach_get("normal", nor); nor = nor.reshape(-1, 3)
P3 = vco[tri]                                            # (nt, 3, 3)
area = 0.5 * np.linalg.norm(np.cross(P3[:, 1] - P3[:, 0], P3[:, 2] - P3[:, 0]), axis=1)
print("triángulos", nt, "· suelo %.0f m² · edificios %.0f m² · %.1f s" % (area[mat == 0].sum(), area[mat == 1].sum(), time.time() - T0))

# ---------- 3. Las vistas: cámara, pintada y profundidad ----------
def camara(c):
    pos, mira = np.array(c["pos"], np.float64), np.array(c["mira"], np.float64)
    f = mira - pos; f /= np.linalg.norm(f)
    der = np.cross(f, [0, 0, 1.0]); der /= np.linalg.norm(der); arr = np.cross(der, f)
    a = math.radians(c.get("alabeo_grados", 0) or 0)     # giro sobre el eje de la vista (solo la vista calcada de la foto)
    if a: der, arr = der * math.cos(a) + arr * math.sin(a), arr * math.cos(a) - der * math.sin(a)
    return pos, f, der, arr, c["lente_mm"] / c["sensor_mm"]
VISTAS = []
for v in V["vistas"]:
    w, h = v["pintada"]["ancho"], v["pintada"]["alto"]
    pint = np.fromfile(os.path.join(TRABAJO, v["id"] + ".rgb"), np.uint8).reshape(h, w, 3)
    z = np.fromfile(os.path.join(TRABAJO, v["id"] + ".z16"), np.uint16).reshape(1080, 1920).astype(np.float32)
    lo, hi = v["rango_m"]
    metros = np.where(z > 0, hi - (z - 1) / 65534 * (hi - lo), 1e9).astype(np.float32)   # 0 = cielo
    # orillas de la profundidad: ahí la pintada no coincide al punto con la maqueta, así que pesa menos
    cerca = metros.copy(); lejos = np.where(metros > 1e8, 0, metros)
    for dy in range(-3, 4):
        for dx in range(-3, 4):
            r = np.roll(np.roll(metros, dy, 0), dx, 1); cerca = np.minimum(cerca, r); lejos = np.maximum(lejos, np.where(r > 1e8, 0, r))
    orilla = ((lejos - cerca) > 0.04 * cerca + 0.8) | (metros > 1e8)
    VISTAS.append({"id": v["id"], "cam": camara(v["camara"]), "pint": pint, "metros": metros, "orilla": orilla, "w": w, "h": h})
    print("vista", v["id"], w, "x", h, "profundidad %.0f a %.0f m" % (lo, hi))

def proyecta(vis, P, N):
    """Puntos P (n, 3) con normal N → (peso, u, v) en la imagen de la vista; peso 0 = no se ve desde ahí."""
    pos, f, der, arr, k = vis["cam"]
    d = P.astype(np.float64) - pos
    zv = d @ f
    with np.errstate(divide="ignore", invalid="ignore"):
        u = 0.5 + (d @ der) / zv * k
        w_ = 0.5 - (d @ arr) / zv * k * 16 / 9
    dentro = (zv > 0.5) & (u > 0.004) & (u < 0.996) & (w_ > 0.004) & (w_ < 0.996)
    u = np.where(dentro, u, 0.5); w_ = np.where(dentro, w_, 0.5)
    ix = np.minimum(1919, (u * 1920).astype(np.int32)); iy = np.minimum(1079, (w_ * 1080).astype(np.int32))
    visto = dentro & (zv <= vis["metros"][iy, ix] * 1.012 + 0.6)
    dist = np.linalg.norm(d, axis=1)
    cos = -np.einsum("ij,ij->i", d, N.astype(np.float64)) / np.maximum(dist, 1e-6)
    visto &= cos > 0.12
    borde = np.clip(np.minimum(np.minimum(u, 1 - u), np.minimum(w_, 1 - w_)) / 0.05, 0, 1)
    densidad = k * 1920 / np.maximum(zv, 1.0)             # puntos de imagen por metro, de frente
    peso = np.where(visto, np.clip(cos, 0, 1) ** 1.5 * np.minimum(densidad, 14.0) * borde * np.where(vis["orilla"][iy, ix], 0.08, 1.0), 0.0)
    return peso.astype(np.float32), u.astype(np.float32), w_.astype(np.float32)

def color_de(vis, u, v):
    """Color de la pintada en (u, v) de la vista (0-1 de 16:9). La pintada se escaló a lo ancho y le sobra un poco arriba y abajo."""
    w, h = vis["w"], vis["h"]; sobra = (h - w * 9 / 16) / 2
    x = np.clip(u * w - 0.5, 0, w - 1.001); y = np.clip(v * (w * 9 / 16) + sobra - 0.5, 0, h - 1.001)
    xi, yi = x.astype(np.int32), y.astype(np.int32); fx, fy = (x - xi)[:, None], (y - yi)[:, None]
    p = vis["pint"]
    return (p[yi, xi] * (1 - fx) * (1 - fy) + p[yi, xi + 1] * fx * (1 - fy) + p[yi + 1, xi] * (1 - fx) * fy + p[yi + 1, xi + 1] * fx * fy).astype(np.float32)

# ---------- 4. Cada atlas: puntos de textura → lugar en el mundo → color ----------
def atlas(mi, nombre):
    t1 = time.time()
    pos = np.zeros((TEX, TEX, 3), np.float32); cara = np.full((TEX, TEX), -1, np.int32)
    for t in np.nonzero(mat == mi)[0]:
        a, b, c = uv[t] * TEX
        xa, xb = max(0, int(math.floor(min(a[0], b[0], c[0])))), min(TEX - 1, int(math.ceil(max(a[0], b[0], c[0]))))
        ya, yb = max(0, int(math.floor(min(a[1], b[1], c[1])))), min(TEX - 1, int(math.ceil(max(a[1], b[1], c[1]))))
        den = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1])
        if abs(den) < 1e-9 or xb < xa or yb < ya: continue
        xs = np.arange(xa, xb + 1, dtype=np.float32) + 0.5; ys = np.arange(ya, yb + 1, dtype=np.float32) + 0.5
        X, Y = np.meshgrid(xs, ys)
        l0 = ((b[1] - c[1]) * (X - c[0]) + (c[0] - b[0]) * (Y - c[1])) / den
        l1 = ((c[1] - a[1]) * (X - c[0]) + (a[0] - c[0]) * (Y - c[1])) / den
        l2 = 1 - l0 - l1
        m = (l0 >= -0.02) & (l1 >= -0.02) & (l2 >= -0.02)   # un pelo de más: sin huecos en las costuras
        if not m.any(): continue
        sub = pos[ya:yb + 1, xa:xb + 1]; sc = cara[ya:yb + 1, xa:xb + 1]
        p = l0[..., None] * P3[t, 0] + l1[..., None] * P3[t, 1] + l2[..., None] * P3[t, 2]
        sub[m] = p[m]; sc[m] = t
    idx = np.nonzero(cara.ravel() >= 0)[0]
    Pt = pos.reshape(-1, 3)[idx]; Nt = nor[cara.ravel()[idx]]
    del pos
    metros_por_punto = math.sqrt(area[mat == mi].sum() / max(1, len(idx)))
    print("atlas", nombre, "puntos", len(idx), "de", TEX * TEX, "· %.3f m por punto · %.1f s" % (metros_por_punto, time.time() - t1))
    mejor = np.zeros(len(idx), np.float32); segundo = np.zeros(len(idx), np.float32)
    cm = np.zeros((len(idx), 3), np.float32); cs = np.zeros((len(idx), 3), np.float32); de = np.full(len(idx), -1, np.int8)
    for k, vis in enumerate(VISTAS):
        for i0 in range(0, len(idx), 2_000_000):          # por tandas, para no llenar la memoria
            s = slice(i0, i0 + 2_000_000)
            w_, u, v = proyecta(vis, Pt[s], Nt[s])
            col = color_de(vis, u, v)
            gana = w_ > mejor[s]; sigue = ~gana & (w_ > segundo[s])
            segundo[s] = np.where(gana, mejor[s], np.where(sigue, w_, segundo[s]))
            cs[s] = np.where(gana[:, None], cm[s], np.where(sigue[:, None], col, cs[s]))
            cm[s] = np.where(gana[:, None], col, cm[s]); mejor[s] = np.where(gana, w_, mejor[s])
            de[s] = np.where(gana, k, de[s])
    # uniones difuminadas: donde la segunda vista pesa casi lo mismo que la primera, se mezclan
    r = np.where(mejor > 0, segundo / np.maximum(mejor, 1e-9), 0)
    mezcla = np.clip((r - 0.55) / 0.45, 0, 1)[:, None] * 0.5
    color = cm * (1 - mezcla) + cs * mezcla
    pintado = mejor > 0
    img = np.zeros((TEX * TEX, 3), np.float32); hay = np.zeros(TEX * TEX, bool); falta = np.zeros(TEX * TEX, np.uint8)
    img[idx[pintado]] = color[pintado]; hay[idx[pintado]] = True; falta[idx[~pintado]] = 255
    medio = color[pintado].mean(axis=0) if pintado.any() else np.array([128, 128, 128], np.float32)
    # lo que no se pintó (y el margen entre islas) toma el color de lo pintado más cercano, corriéndolo punto a punto
    img = img.reshape(TEX, TEX, 3); hay = hay.reshape(TEX, TEX)
    for _ in range(48):
        if hay.all(): break
        suma = np.zeros_like(img); cuenta = np.zeros((TEX, TEX), np.float32)
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
            suma += np.roll(np.roll(img * hay[..., None], dy, 0), dx, 1); cuenta += np.roll(np.roll(hay, dy, 0), dx, 1)
        nuevo = ~hay & (cuenta > 0)
        img[nuevo] = suma[nuevo] / cuenta[nuevo][:, None]; hay |= nuevo
    gris = medio.mean() * 0.6 + medio * 0.4                # lo que sigue sin color: el tono medio, apagado
    img[~hay] = gris
    np.clip(img, 0, 255).astype(np.uint8)[::-1].tofile(os.path.join(TRABAJO, nombre + ".rgb"))   # la fila 0 de la imagen es v = 1
    falta.reshape(TEX, TEX)[::-1].tofile(os.path.join(TRABAJO, nombre + "-falta.gray"))
    por_vista = {VISTAS[k]["id"]: round(float((de == k).sum()) / max(1, len(idx)) * 100, 1) for k in range(len(VISTAS))}
    print("atlas", nombre, "pintado %.1f %% de sus puntos · por vista" % (pintado.mean() * 100), por_vista, "· %.1f s" % (time.time() - t1))
    return {"color_medio": [round(float(c)) for c in medio], "puntos": int(len(idx)), "metros_por_punto": round(metros_por_punto, 3), "pintado_pct_de_puntos": round(float(pintado.mean()) * 100, 1), "por_vista_pct": por_vista}
REP = {"atlas": {"suelo": atlas(0, "suelo"), "edificios": atlas(1, "edificios")}}

# ---------- 5. Cuánto quedó sin pintar: puntos repartidos por área ----------
t1 = time.time()
rng = np.random.default_rng(1519)
NP = 150_000
elige = rng.choice(nt, NP, p=area / area.sum())
r1, r2 = np.sqrt(rng.random(NP, dtype=np.float32)), rng.random(NP, dtype=np.float32)
Q = (1 - r1)[:, None] * P3[elige, 0] + (r1 * (1 - r2))[:, None] * P3[elige, 1] + (r1 * r2)[:, None] * P3[elige, 2]
QN = nor[elige]
m2 = area.sum() / NP                                       # cada punto vale lo mismo
arbol = BVHTree.FromPolygons([tuple(p) for p in vco.tolist()], [tuple(t) for t in tri.tolist()])
# «se puede ver desde fuera»: desde el punto, algún rayo hacia el cielo sale sin chocar (12 rumbos, de casi rasante a casi vertical)
RUMBOS = [Vector((math.cos(math.radians(a)) * math.cos(math.radians(e)), math.sin(math.radians(a)) * math.cos(math.radians(e)), math.sin(math.radians(e)))) for e, n, a0 in ((8, 6, 0), (35, 4, 20), (70, 2, 45)) for a in [a0 + 360 / n * i for i in range(n)]]
visible = np.zeros(NP, bool)
for i in range(NP):
    n = Vector(QN[i]); o = Vector(Q[i]) + n * 0.06
    for d in RUMBOS:
        if d.dot(n) > 0.05 and arbol.ray_cast(o, d, 2500)[0] is None: visible[i] = True; break
pintado = np.zeros(NP, bool); cuantas = np.zeros(NP, np.int8)
for vis in VISTAS:
    w_, _, _ = proyecta(vis, Q, QN); pintado |= w_ > 0; cuantas += w_ > 0
falta = visible & ~pintado
print("puntos de medida: visibles %.0f m² de %.0f · sin pintar %.0f m² (%.1f %%) · %.1f s" % (visible.sum() * m2, NP * m2, falta.sum() * m2, falta.sum() / max(1, visible.sum()) * 100, time.time() - t1))
def lado(n):
    if n[2] > 0.7: return "arriba"
    if n[2] < -0.3: return "abajo"
    a = math.degrees(math.atan2(n[1], n[0])) % 360
    return ["oriente", "norte", "poniente", "sur"][int(((a + 45) % 360) // 90)]
lados = {}
for i in np.nonzero(visible)[0]:
    q = lados.setdefault(lado(QN[i]), [0, 0]); q[0] += 1; q[1] += bool(falta[i])
por_ob = {}
for i in np.nonzero(visible)[0]:
    nb = nombres[ob_de_cara[elige[i]]] if elige[i] < len(ob_de_cara) else "?"
    q = por_ob.setdefault(nb, [0, 0]); q[0] += 1; q[1] += bool(falta[i])
REP["medida"] = {
    "puntos": NP, "m2_por_punto": round(float(m2), 3),
    "superficie_total_m2": round(float(NP * m2)), "superficie_visible_m2": round(float(visible.sum() * m2)),
    "sin_pintar_m2": round(float(falta.sum() * m2)), "sin_pintar_pct_de_lo_visible": round(float(falta.sum()) / max(1, int(visible.sum())) * 100, 1),
    "visto_por_una_sola_vista_pct": round(float((visible & (cuantas == 1)).sum()) / max(1, int(visible.sum())) * 100, 1),
    "por_lado": {k: {"visible_m2": round(a * m2), "sin_pintar_m2": round(b * m2), "sin_pintar_pct": round(b / max(1, a) * 100, 1)} for k, (a, b) in sorted(lados.items())},
    "piezas_con_mas_sin_pintar": [{"pieza": k, "visible_m2": round(a * m2), "sin_pintar_m2": round(b * m2), "sin_pintar_pct": round(b / max(1, a) * 100, 1)} for k, (a, b) in sorted(por_ob.items(), key=lambda q: -q[1][1])[:12]],
    "nota": "«visible»: desde el punto sale al cielo al menos un rayo de 12 (elevaciones de 8°, 35° y 70°). «sin pintar»: ninguna de las vistas pintadas lo ve de frente (coseno > 0.12) y sin nada delante, según la profundidad de la maqueta.",
}

# ---------- 6. Desde dónde convendría pintar más: cámaras candidatas, elegidas de una en una ----------
t1 = time.time()
CENTRO = Vector(((x0 + x1) / 2, (y0 + y1) / 2, 8.0)); TM = Vector((0.0, 0.0, 25.0))
CAND = []
for nombre_, mira_, radio, alto, lente in (("alrededor del recinto, a 110 m de alto", CENTRO, 380, 110, 28), ("alrededor del recinto, a 40 m de alto", CENTRO, 330, 40, 28),
                                           ("alrededor del Templo Mayor, a 35 m de alto", TM, 150, 35, 28), ("a pie, mirando al Templo Mayor", TM, 120, 2.9, 24)):
    for a in range(0, 360, 30):
        p = Vector((mira_.x + radio * math.cos(math.radians(a)), mira_.y + radio * math.sin(math.radians(a)), alto))
        rumbo = ["oriente", "nororiente", "norte", "norponiente", "poniente", "surponiente", "sur", "suroriente"][int(((a + 22.5) % 360) // 45)]
        CAND.append({"nombre": "%s, desde el %s" % (nombre_, rumbo), "pos": [round(p.x, 1), round(p.y, 1), alto], "mira": [round(mira_.x, 1), round(mira_.y, 1), round(mira_.z, 1)], "lente_mm": lente, "sensor_mm": 36})
pend = np.nonzero(falta)[0]
ve = []
for c in CAND:
    pos, f, der, arr, k = camara(c)
    d = Q[pend].astype(np.float64) - pos; zv = d @ f
    with np.errstate(divide="ignore", invalid="ignore"):
        u = 0.5 + (d @ der) / zv * k; w_ = 0.5 - (d @ arr) / zv * k * 16 / 9
    dist = np.linalg.norm(d, axis=1); cos = -np.einsum("ij,ij->i", d, QN[pend].astype(np.float64)) / np.maximum(dist, 1e-6)
    ok = (zv > 0.5) & (u > 0.03) & (u < 0.97) & (w_ > 0.03) & (w_ < 0.97) & (cos > 0.25)
    o = Vector(pos)
    for j in np.nonzero(ok)[0]:
        q = Vector(Q[pend[j]]) + Vector(QN[pend[j]]) * 0.06; dd = q - o
        if arbol.ray_cast(o, dd.normalized(), dd.length - 0.1)[0] is not None: ok[j] = False
    ve.append(ok)
queda = np.ones(len(pend), bool); sugeridas = []
for _ in range(5):
    gana = max(range(len(CAND)), key=lambda i: int((ve[i] & queda).sum()))
    n = int((ve[gana] & queda).sum())
    if n * m2 < 0.01 * falta.sum() * m2: break
    sugeridas.append({**CAND[gana], "cubre_m2": round(n * m2), "cubre_pct_de_lo_sin_pintar": round(n / max(1, len(pend)) * 100, 1)})
    queda &= ~ve[gana]
REP["camaras_sugeridas"] = sugeridas
REP["quedaria_sin_pintar_pct_de_lo_visible"] = round(float(queda.sum()) / max(1, int(visible.sum())) * 100, 1)
print("cámaras sugeridas", json.dumps(sugeridas, ensure_ascii=False), "· %.1f s" % (time.time() - t1))

# ---------- 7. Salida ----------
REP["color_medio_suelo"] = REP["atlas"]["suelo"]["color_medio"]
REP["z_suelo"] = round(float(np.percentile(vco[:, 2], 5)), 2)
REP["malla"] = {"triangulos": int(nt), "objetos": len(nombres), "caja_m": CAJA, "textura": TEX, "caras_encimadas_quitadas": len(quitar), "encimadas_por_pieza": encimadas,
               "m2_encimados_quitados": round(area_quitada), "m2_ocultos": round(float(area[mat == 2].sum())), "triangulos_ocultos": int((mat == 2).sum())}
REP["color_oculto"] = REP["atlas"]["edificios"]["color_medio"]
REP["vistas"] = [v["id"] for v in VISTAS]
json.dump(REP, open(os.path.join(TRABAJO, "reporte.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
for o in bpy.context.selected_objects: o.select_set(False)
ob.select_set(True); bpy.context.view_layer.objects.active = ob
bpy.ops.export_scene.gltf(filepath=os.path.join(TRABAJO, "recinto.glb"), export_format="GLB", use_selection=True, export_apply=True, export_yup=True,
                          export_normals=False, export_texcoords=True, export_materials="EXPORT", export_cameras=False, export_lights=False)
print("HORNEADO LISTO en %.1f s" % (time.time() - T0))
