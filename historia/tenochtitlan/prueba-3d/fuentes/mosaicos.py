# Mosaicos del recorrido 3D (prueba-3d/RECORRIDO.md): la ciudad en cuadros de 500 × 500 m, cada uno con tres niveles,
# más un fondo común (lago y orilla de tierra firme). Sin pintar todavía: cada vértice lleva el color plano de su tipo
# (el de color.png; gris = sin fuente). Cuando Higgsfield pinte, la pintura se proyecta sobre estas mismas mallas.
#
#   cerca  (nodos de 125 m)        la maqueta tal cual, sin gente ni objetos sueltos, sin caras hacia abajo, sin las vigas
#                                   bajo las azoteas y con los surcos solo por arriba. Solo en los mosaicos a menos de
#                                   300 m de la cámara de alguna de las 11 paradas; ciudad.js cambia nodo por nodo.
#   medio  (hasta 1.5 km)           cada manzana es una caja con el piso de los patios arriba y, encima, un techo por solar
#                                   (altura, tamaño, giro y tono propios; paja o azotea según la parte de azoteas de su
#                                   distancia; 7 % sin techo: huerta o hueco); cada tira de chinampa, su verde; la isla
#                                   sin cortes de canal; templos, plataformas, calzadas y acueducto como están. En los
#                                   mosaicos con parada también va en nodos de 125 m.
#   lejos  (> 1.5 km)               la isla en un plano con el tono de los techos, una placa por barrio de chinampas,
#                                   calzadas y acueducto, y una caja por cada edificio de más de 3 m.
#
#   blender -b historia/tenochtitlan/maqueta.blend -P historia/tenochtitlan/prueba-3d/fuentes/mosaicos.py -- <carpeta>
# Deja en <carpeta>: fondo.glb, m_<ix>_<iy>_<nivel>.glb y mosaicos.json (cuántos triángulos tiene cada uno).
# Después, fuentes/armar-mosaicos.mjs los comprime (meshopt) a prueba-3d/ciudad/.
import ast, bpy, bmesh, json, math, os, struct, sys, time
import numpy as np

T0 = time.time()
TEN = os.path.dirname(bpy.data.filepath)
SAL = (sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else [os.path.join(TEN, "prueba-3d", "ciudad-crudo")])[0]
os.makedirs(SAL, exist_ok=True)
D = json.load(open(os.path.join(TEN, "datos.json"), encoding="utf-8"))
LADO = 500.0; R_CERCA = 300.0

# la paleta de color.png, leída de maqueta.py (sin ejecutarlo)
_arbol = ast.parse(open(os.path.join(TEN, "maqueta.py"), encoding="utf-8").read())
def _const(nombre): return next(ast.literal_eval(n.value) for n in _arbol.body if isinstance(n, ast.Assign) and getattr(n.targets[0], "id", "") == nombre)
PALETA, GRIS, COLOR_SUPUESTO = _const("PALETA"), _const("GRIS"), _const("COLOR_SUPUESTO")
def coincide(pre, nombre):   # la misma regla que maqueta.py
    return nombre.endswith(pre[1:]) if pre[:1] == "*" else (pre[1:] in nombre) if pre[:1] == "~" else nombre.startswith(pre)
def color_supuesto(nombre, tipo):
    for pre, tipos, c in COLOR_SUPUESTO:
        if coincide(pre, nombre) and tipo in tipos: return PALETA[c or tipo]
    return None
VIDA = {"persona", "mercancia", "objeto", "puesto", "canoa"}   # van pintados, no en 3D (RECORRIDO.md)
FONDO_T = {"agua", "orilla"}                                  # el fondo común
SOLO_CERCA = {"cultivo", "arbol", "calle", "puente", "hueco"}   # surcos, árboles, callecitas, puentes y vanos: en «medio» no se distinguen
SUELO_T = {"isla"}                                            # en medio y lejos, la isla va sin cortes (de datos.json)
BARRIOS = {e["id"] for e in D["elementos"] if e.get("forma") in ("patrón urbano", "barrio con detalle") and e["id"].startswith("barrio")}   # palacios y mercado: como edificios
PARADAS = np.array([p["camara"]["pos"][:2] for p in D["viaje"]["pasos"]], dtype=np.float64)

def a_gltf(P): return np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1)   # maqueta (X este, Y norte, Z arriba) → glTF (Y arriba)

def escribir_glb(ruta, grupos):
    """GLB mínimo: un nodo con su malla por grupo (nombre, P, C, I); POSITION (float32), COLOR_0 (RGBA uint8
    normalizado) e índices uint32. Un solo material para todos."""
    pad = lambda b: b + b"\0" * ((4 - len(b) % 4) % 4)
    cuerpo = b""; vistas, acc, nodos, mallas = [], [], [], []
    def vista(b, objetivo):
        nonlocal cuerpo
        vistas.append({"buffer": 0, "byteOffset": len(cuerpo), "byteLength": len(b), "target": objetivo}); cuerpo += pad(b); return len(vistas) - 1
    for nombre, P, C, I in grupos:
        P = a_gltf(np.asarray(P, dtype=np.float64)).astype(np.float32); C = np.asarray(C, dtype=np.uint8); I = np.asarray(I, dtype=np.uint32).ravel()
        a0 = len(acc)
        acc.append({"bufferView": vista(P.tobytes(), 34962), "componentType": 5126, "count": len(P), "type": "VEC3", "min": P.min(0).tolist(), "max": P.max(0).tolist()})
        acc.append({"bufferView": vista(C.tobytes(), 34962), "componentType": 5121, "normalized": True, "count": len(C), "type": "VEC4"})
        acc.append({"bufferView": vista(I.tobytes(), 34963), "componentType": 5125, "count": len(I), "type": "SCALAR"})
        mallas.append({"primitives": [{"attributes": {"POSITION": a0, "COLOR_0": a0 + 1}, "indices": a0 + 2, "material": 0}]})
        nodos.append({"mesh": len(mallas) - 1, "name": nombre})
    js = {"asset": {"version": "2.0", "generator": "maqueta Tenochtitlan · mosaicos.py"}, "scene": 0, "scenes": [{"nodes": list(range(len(nodos)))}],
          "nodes": nodos, "materials": [{"name": "maqueta", "pbrMetallicRoughness": {"baseColorFactor": [1, 1, 1, 1], "metallicFactor": 0, "roughnessFactor": 1}}],
          "meshes": mallas, "buffers": [{"byteLength": len(cuerpo)}], "bufferViews": vistas, "accessors": acc}
    jb = json.dumps(js, separators=(",", ":")).encode(); jb += b" " * ((4 - len(jb) % 4) % 4)
    with open(ruta, "wb") as f:
        f.write(struct.pack("<III", 0x46546C67, 2, 12 + 8 + len(jb) + 8 + len(cuerpo)))
        f.write(struct.pack("<II", len(jb), 0x4E4F534A) + jb + struct.pack("<II", len(cuerpo), 0x004E4942) + cuerpo)

SUB = 125.0   # en los mosaicos con parada, «cerca» y «medio» van en nodos de 125 m: la página decide nodo por nodo
class Lote:
    """Acumula triángulos (posiciones del mundo, color por vértice) de un mosaico y nivel. Lo de «base» (suelo, calzadas,
    plataformas: lo que se recorta al cuadro) va en el nodo «suelo»; lo demás, en nodos de SUB m por su centro."""
    def __init__(s): s.P, s.C, s.I, s.B, s.n = [], [], [], [], 0
    def agrega(s, P, I, C, base=False):
        if not len(I): return
        s.P.append(P); s.C.append(C); s.I.append(I + s.n); s.B.append(np.full(len(I), base)); s.n += len(P)
    def tris(s): return sum(len(i) for i in s.I)
    def guardar(s, ruta, partir):
        P, C, I, B = np.concatenate(s.P), np.concatenate(s.C), np.concatenate(s.I), np.concatenate(s.B)
        if not partir:
            escribir_glb(ruta, [("todo", P, C, I)]); return s.tris(), ["todo"]
        cen = P[I].mean(1); SX, SY = np.floor(cen[:, 0] / SUB).astype(int), np.floor(cen[:, 1] / SUB).astype(int)
        clave = np.where(B, -10**6, SX * 10000 + SY); grupos = []
        for k in np.unique(clave):
            sel = clave == k; u, inv = np.unique(I[sel].ravel(), return_inverse=True)
            nombre = "suelo" if k == -10**6 else "s_%d_%d" % (SX[sel][0], SY[sel][0])
            grupos.append((nombre, P[u], C[u], inv.reshape(-1, 3)))
        escribir_glb(ruta, grupos); return s.tris(), [g_[0] for g_ in grupos]

LOTES = {}
POR_TIPO = {}   # triángulos de «cerca» por tipo (para ver qué pesa)
def lote(ix, iy, nivel): return LOTES.setdefault((ix, iy, nivel), Lote())

def color_de(ob):
    c = (color_supuesto(ob.name, ob.get("tipo")) or GRIS) if ob.get("gris") else PALETA.get(ob.get("tipo"), GRIS)
    return np.array([*c, 255], dtype=np.uint8)

# ---------------- mallas de la maqueta (evaluadas: con los cortes de canal ya aplicados) ----------------
dg = bpy.context.evaluated_depsgraph_get()
def malla(ob):
    """→ V (n, 3) del mundo, lista de polígonos como (inicio, total) y los índices de vértice de cada lazo."""
    ev = ob.evaluated_get(dg); me = ev.to_mesh()
    nv = len(me.vertices); V = np.empty(nv * 3, dtype=np.float64); me.vertices.foreach_get("co", V); V = V.reshape(-1, 3)
    M = np.array(ob.matrix_world); V = V @ M[:3, :3].T + M[:3, 3]
    npol = len(me.polygons); ls = np.empty(npol, dtype=np.int64); lt = np.empty(npol, dtype=np.int64)
    me.polygons.foreach_get("loop_start", ls); me.polygons.foreach_get("loop_total", lt)
    vi = np.empty(len(me.loops), dtype=np.int64); me.loops.foreach_get("vertex_index", vi)
    ev.to_mesh_clear()
    return V, ls, lt, vi

def triangulos_simples(V, ls, lt, vi, sel):
    """Polígonos de 3 o 4 vértices (convexos) en abanico → (índices de triángulo sobre V)."""
    out = []
    for k in (3, 4):
        s_ = sel & (lt == k)
        if not s_.any(): continue
        q = vi[ls[s_][:, None] + np.arange(k)[None]]
        out.append(q[:, [0, 1, 2]])
        if k == 4: out.append(q[:, [0, 2, 3]])
    return np.concatenate(out) if out else np.zeros((0, 3), dtype=np.int64)

def no_se_ve(V, ls, lt, vi):
    """Caras hacia abajo: la cámara del recorrido nunca baja de los techos (la más baja va a 14 m), nadie las ve."""
    a, b, c = V[vi[ls]], V[vi[ls + 1]], V[vi[ls + 2]]
    n = np.cross(b - a, c - a); nz = n[:, 2] / np.maximum(np.linalg.norm(n, axis=1), 1e-12)
    return nz < -0.9

def solo_arriba(V, ls, vi):
    """Caras que miran hacia arriba: en los surcos (10 cm de alto) los lados no se ven ni de cerca."""
    a, b, c = V[vi[ls]], V[vi[ls + 1]], V[vi[ls + 2]]
    n = np.cross(b - a, c - a); return n[:, 2] / np.maximum(np.linalg.norm(n, axis=1), 1e-12) > 0.5

def compactar(V, T):
    u, inv = np.unique(T.ravel(), return_inverse=True)
    return V[u], inv.reshape(-1, 3)

def recortar(ob, x0, y0, x1, y1):
    """Malla grande recortada al cuadro con bmesh (bisect): → (V, T) triangulados."""
    bm = bmesh.new()
    if ob.modifiers: bm.from_object(ob, dg)   # con los cortes de canal (modificadores) aplicados
    else: bm.from_mesh(ob.data)
    bm.transform(ob.matrix_world)
    for co, no in (((x0, 0, 0), (-1, 0, 0)), ((x1, 0, 0), (1, 0, 0)), ((0, y0, 0), (0, -1, 0)), ((0, y1, 0), (0, 1, 0))):
        g = bm.verts[:] + bm.edges[:] + bm.faces[:]
        bmesh.ops.bisect_plane(bm, geom=g, plane_co=co, plane_no=no, clear_outer=True)
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    V = np.array([v.co[:] for v in bm.verts], dtype=np.float64); idx = {v: i for i, v in enumerate(bm.verts)}
    T = np.array([[idx[v] for v in f.verts] for f in bm.faces], dtype=np.int64).reshape(-1, 3); bm.free()
    return V, T

def cuadros_de(x0, y0, x1, y1):
    return [(ix, iy) for ix in range(int(math.floor(x0 / LADO)), int(math.floor(x1 / LADO)) + 1) for iy in range(int(math.floor(y0 / LADO)), int(math.floor(y1 / LADO)) + 1)]

def rect_dist(ix, iy, p):   # distancia de puntos p (n, 2) al cuadro
    dx = np.maximum(np.maximum(ix * LADO - p[:, 0], 0), p[:, 0] - (ix + 1) * LADO); dy = np.maximum(np.maximum(iy * LADO - p[:, 1], 0), p[:, 1] - (iy + 1) * LADO)
    return np.hypot(dx, dy)

def es_cerca(ix, iy): return bool((rect_dist(ix, iy, PARADAS) < R_CERCA).any())

objs = [o for o in bpy.data.collections["Maqueta"].objects if o.type == "MESH" and o.get("tipo") and o.get("tipo") != "relieve" and not o.hide_render]   # el relieve va aparte (relieve.glb)
fondo = Lote(); cuenta_obj = {"vida_fuera": 0}
for ob in objs:
    tipo = ob["tipo"]
    if tipo in VIDA: cuenta_obj["vida_fuera"] += 1; continue
    if tipo == "puente" and ob.name.startswith("barrios_detalle"): cuenta_obj["vigas_fuera"] = cuenta_obj.get("vigas_fuera", 0) + 1; continue   # vigas de 14 cm bajo las azoteas: en 3D no se distinguen
    V, ls, lt, vi = malla(ob)
    if not len(ls): continue
    col = color_de(ob); simple = bool((lt <= 4).all())
    xs, ys = V[:, 0], V[:, 1]
    if tipo in FONDO_T:   # al fondo común, entero
        if simple: T = triangulos_simples(V, ls, lt, vi, np.ones(len(ls), bool))
        else: V, T = recortar(ob, -1e6, -1e6, 1e6, 1e6)
        V2, T2 = compactar(V, T); fondo.agrega(V2, T2, np.repeat(col[None], len(V2), 0)); continue
    es_barrio = any(ob.name.startswith(b) for b in BARRIOS) or ob.get("id") in BARRIOS
    # extensión de cada polígono: los grandes (suelo, calzadas, plataformas) se recortan al cuadro; los chicos van enteros al cuadro de su centro
    pv = V[vi]; cen = np.add.reduceat(pv, ls) / lt[:, None]
    span = np.maximum(np.maximum.reduceat(pv[:, 0], ls) - np.minimum.reduceat(pv[:, 0], ls), np.maximum.reduceat(pv[:, 1], ls) - np.minimum.reduceat(pv[:, 1], ls))
    grande = (span > 60).any() or not simple
    niveles = ["cerca"] if (es_barrio or tipo in SUELO_T or tipo in SOLO_CERCA) else ["cerca", "medio"]
    if ob.name.startswith("pueblo_"): niveles = ["medio", "lejos"]   # pueblos de la orilla: se ven de lejos (revisión de A, C4)
    if grande:
        for (ix, iy) in cuadros_de(xs.min(), ys.min(), xs.max(), ys.max()):
            for nv_ in niveles:
                if nv_ == "cerca" and not es_cerca(ix, iy): continue
                Vr, Tr = recortar(ob, ix * LADO, iy * LADO, (ix + 1) * LADO, (iy + 1) * LADO)
                if len(Tr): lote(ix, iy, nv_).agrega(Vr, Tr, np.repeat(col[None], len(Vr), 0), base=True)
                if len(Tr) and nv_ == "cerca": POR_TIPO[tipo] = POR_TIPO.get(tipo, 0) + len(Tr)
        continue
    ve = ~no_se_ve(V, ls, lt, vi)
    if tipo == "cultivo": ve &= solo_arriba(V, ls, vi)
    IX, IY = np.floor(cen[:, 0] / LADO).astype(int), np.floor(cen[:, 1] / LADO).astype(int)
    for (ix, iy) in set(zip(IX[ve].tolist(), IY[ve].tolist())):
        sel = ve & (IX == ix) & (IY == iy)
        T = triangulos_simples(V, ls, lt, vi, sel); V2, T2 = compactar(V, T); C2 = np.repeat(col[None], len(V2), 0)
        for nv_ in niveles:
            if nv_ == "cerca" and not es_cerca(ix, iy): continue
            lote(ix, iy, nv_).agrega(V2, T2, C2)
            if nv_ == "cerca": POR_TIPO[ob.name.split(".")[0].rstrip("0123456789_")[:34] + "|" + tipo] = POR_TIPO.get(ob.name.split(".")[0].rstrip("0123456789_")[:34] + "|" + tipo, 0) + len(T2)
print("POR_TIPO", json.dumps(sorted(POR_TIPO.items(), key=lambda x: -x[1])[:30]))
print("MOSAICOS mallas en %.1f s" % (time.time() - T0))

# ---------------- medio y lejos: manzanas en caja, chinampas en placa, isla sin cortes ----------------
def dentro(px, py, pol):
    pol = np.asarray(pol, dtype=np.float64); x0, y0 = pol[:, 0], pol[:, 1]; x1, y1 = np.roll(x0, -1), np.roll(y0, -1); r = np.zeros(px.shape, dtype=bool)
    for a, b, c_, d in zip(x0, y0, x1, y1): r ^= ((b > py) != (d > py)) & (px < (c_ - a) * (py - b) / ((d - b) if d != b else 1e-12) + a)
    return r
def lejos_de(px, py, linea, margen):
    ok = np.ones(px.shape, dtype=bool)
    for (ax, ay), (bx, by) in zip(linea[:-1], linea[1:]):
        dx, dy = bx - ax, by - ay; L2 = dx * dx + dy * dy or 1e-12; t = np.clip(((px - ax) * dx + (py - ay) * dy) / L2, 0, 1)
        ok &= np.hypot(px - (ax + t * dx), py - (ay + t * dy)) > margen
    return ok
def libre(px, py, m):
    ok = dentro(px, py, m["zona"]); ex = m.get("excluir", {})
    for pol in ex.get("poligonos", []): ok &= ~dentro(px, py, pol)
    for l in ex.get("lineas", []): ok &= lejos_de(px, py, l["linea"], l["ancho"] / 2)
    return ok
def lotes(m):   # la misma retícula que maqueta.py (patron_urbano / reticula)
    rot = m["orientacion_grados"]; c, s = math.cos(math.radians(rot)), math.sin(math.radians(rot))
    lu, lv = m["lote"]; nu, nv = m["manzana"]; su, sv = m["entre_manzanas_u"], m["entre_manzanas_v"]
    au, av = su["calle"] + su["canal"], sv["calle"] + sv["canal"]; Pu, Pv = nu * lu + au, nv * lv + av
    zona = np.asarray(m["zona"]); U = zona[:, 0] * c + zona[:, 1] * s; Vv = -zona[:, 0] * s + zona[:, 1] * c
    ou = m.get("origen_u", 0.0) % Pu; U = U - ou
    iu = np.arange(math.floor(U.min() / Pu) - 1, math.ceil(U.max() / Pu) + 1); iv = np.arange(math.floor(Vv.min() / Pv) - 1, math.ceil(Vv.max() / Pv) + 1)
    BU, BV, KU, KV = np.meshgrid(iu, iv, np.arange(nu), np.arange(nv), indexing="ij")
    u = (BU * Pu + au + (KU + 0.5) * lu).ravel() + ou; v = (BV * Pv + av + (KV + 0.5) * lv).ravel()
    a_mundo = lambda u_, v_: (u_ * c - v_ * s, u_ * s + v_ * c); ok = np.ones(u.shape, dtype=bool)
    for du_, dv_ in ((-.5, -.5), (.5, -.5), (.5, .5), (-.5, .5), (0, 0)):
        x, y = a_mundo(u + du_ * lu, v + dv_ * lv); ok &= libre(x, y, m)
    return u[ok], v[ok], BU.ravel()[ok], BV.ravel()[ok], a_mundo, rot

CAJA_T = np.array([[0, 1, 5], [0, 5, 4], [1, 2, 6], [1, 6, 5], [2, 3, 7], [2, 7, 6], [3, 0, 4], [3, 4, 7], [4, 5, 6], [4, 6, 7]])   # sin la cara de abajo
def caja(cx, cy, lx, ly, z0, z1, rot, c_abajo, c_arriba):
    r = math.radians(rot); c, s = math.cos(r), math.sin(r); du = np.array([-.5, .5, .5, -.5]) * lx; dv = np.array([-.5, -.5, .5, .5]) * ly
    X, Y = cx + du * c - dv * s, cy + du * s + dv * c
    V = np.concatenate([np.stack([X, Y, np.full(4, z0)], 1), np.stack([X, Y, np.full(4, z1)], 1)])
    C = np.array([[*c_abajo, 255]] * 4 + [[*c_arriba, 255]] * 4, dtype=np.uint8)
    return V, CAJA_T.copy(), C

DET = next((e for e in D["elementos"] if e.get("forma") == "barrio con detalle"), None)
AP = DET["medidas"]["azotea_parte"] if DET else None
def parte_azotea(x, y):
    if not AP: return 0.5
    dc = min(math.hypot(x - c[0], y - c[1]) for c in AP["centros"])
    return AP["maximo"] - (AP["maximo"] - AP["minimo"]) * min(1, max(0, (dc - AP["toda_hasta"]) / (AP["ninguna_desde"] - AP["toda_hasta"])))
mezcla = lambda a, b, t: tuple(int(round(a[i] * (1 - t) + b[i] * t)) for i in range(3))
TAPA_T = np.array([[0, 1, 2], [0, 2, 3]])
def tapa(cx, cy, lx, ly, z, rot, col):
    """Un techo plano (2 triángulos): en «medio» cada solar es una tapa sobre la caja de su manzana."""
    r_ = math.radians(rot); c, s = math.cos(r_), math.sin(r_); du = np.array([-.5, .5, .5, -.5]) * lx; dv = np.array([-.5, -.5, .5, .5]) * ly
    return np.stack([cx + du * c - dv * s, cy + du * s + dv * c, np.full(4, z)], 1), TAPA_T.copy(), np.array([[*col, 255]] * 4, dtype=np.uint8)
def tono(col, f): return tuple(int(max(0, min(255, round(v * f)))) for v in col)
def deformar_xy(x, y, DF, calzadas):
    """Retícula deformada lejos del centro (revisión de A, A5): desplazamiento suave, 0 hasta «desde» m del templo mayor
    más cercano, «amplitud» m desde «hasta» m, y 0 junto a las calzadas. x se mueve con y y y con x: las calles se tuercen
    unos grados (supuesto). La misma función en maqueta.py y prueba-3d/fuentes/mosaicos.py."""
    x = np.asarray(x, dtype=np.float64); y = np.asarray(y, dtype=np.float64)
    r = np.min([np.hypot(x - c[0], y - c[1]) for c in DF["centros"]], axis=0)
    paso = lambda t: (lambda q: q * q * (3 - 2 * q))(np.clip(t, 0, 1))
    w = paso((r - DF["desde"]) / (DF["hasta"] - DF["desde"]))
    dc = np.full(x.shape, 1e9)
    for l in calzadas:
        for (ax, ay), (bx, by) in zip(l[:-1], l[1:]):
            dx, dy = bx - ax, by - ay; t = np.clip(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy), 0, 1)
            dc = np.minimum(dc, np.hypot(x - (ax + t * dx), y - (ay + t * dy)))
    a0, a1 = DF["libre_calzada"]; w = w * paso((dc - a0) / (a1 - a0))
    A, (L1, L2), (f1, f2) = DF["amplitud"], DF["onda"], DF["fase"]
    return x + A * w * np.sin(2 * np.pi * y / L1 + f1), y + A * w * np.sin(2 * np.pi * x / L2 + f2)
DF = (DET or {}).get("medidas", {}).get("deformar")
CALZ = [x["medidas"]["linea"] for x in D["elementos"] if x["tipo"] == "calzada" and "linea" in x["medidas"]]
def agrega_medio(ix, iy, V, T, C):   # el nivel medio de los barrios, con la misma deformación que la maqueta
    if DF: V = V.copy(); V[:, 0], V[:, 1] = deformar_xy(V[:, 0], V[:, 1], DF, CALZ)
    lote(ix, iy, "medio").agrega(V, T, C)
MV = (DET or {}).get("medidas", {}).get("medio", {"alto": [0.15, 1.3], "frente": [0.55, 0.95], "fondo": [0.35, 0.75], "giro": 6, "tono": 0.07, "hueco": 0.07})
for ie, e in enumerate(D["elementos"]):
    if e.get("forma") != "patrón urbano" or not e["id"].startswith("barrio_"): continue
    m = e["medidas"]; u, v, BU, BV, a_mundo, rot = lotes(m); lu, lv = m["lote"]
    for (bu, bv) in sorted(set(zip(BU.tolist(), BV.tolist()))):
        s_ = (BU == bu) & (BV == bv); u0, u1, v0, v1 = u[s_].min() - lu / 2, u[s_].max() + lu / 2, v[s_].min() - lv / 2, v[s_].max() + lv / 2
        cx, cy = a_mundo((u0 + u1) / 2, (v0 + v1) / 2); ix, iy = int(math.floor(cx / LADO)), int(math.floor(cy / LADO))
        if m["contenido"] == "chinampa":
            Vb, Tb, Cb = caja(cx, cy, u1 - u0 - 1, v1 - v0 - 1, -0.5, m["chinampa"]["alto"], rot, PALETA["chinampa"], PALETA["chinampa"])
            agrega_medio(ix, iy, Vb, Tb, Cb)
            for k_, (uu, vv) in enumerate(zip(u[s_], v[s_])):   # cada tira con su cultivo: verde de distinto tono
                rng = np.random.default_rng([1519, ie, bu + 100000, bv + 100000, k_])
                x_, y_ = a_mundo(uu, vv); Vt, Tt, Ct = tapa(x_, y_, lu * rng.uniform(.7, .92), lv * .92, m["chinampa"]["alto"] + .05, rot, tono(PALETA["cultivo"], rng.uniform(.82, 1.1)))
                agrega_medio(ix, iy, Vt, Tt, Ct)
        else:
            # la manzana es una caja con el piso de los patios arriba; cada solar, un techo de altura, tamaño, giro y
            # color propios (paja o azotea según la parte de azoteas de su distancia), o nada si es hueco o huerta
            z = m["z"]; nob = "nobles" in e["id"]; zt = z + (3.0 if nob else 2.0)
            Vb, Tb, Cb = caja(cx, cy, u1 - u0 - 1.5, v1 - v0 - 1.5, z, zt, rot, PALETA["casa"], PALETA["patio"])
            agrega_medio(ix, iy, Vb, Tb, Cb)
            for k_, (uu, vv) in enumerate(zip(u[s_], v[s_])):
                rng = np.random.default_rng([1519, ie, bu + 100000, bv + 100000, k_]); x_, y_ = a_mundo(uu, vv)
                if rng.random() < MV["hueco"]:
                    if rng.random() < .6:
                        Vt, Tt, Ct = tapa(x_, y_, lu * .7, lv * .7, zt + .05, rot, tono(PALETA["cultivo"], rng.uniform(.85, 1.05))); agrega_medio(ix, iy, Vt, Tt, Ct)
                    continue
                az = nob or rng.random() < parte_azotea(x_, y_)
                fu, fv = lu * rng.uniform(*MV["frente"]), lv * rng.uniform(*MV["fondo"])
                lado = 1 if rng.random() < .5 else -1; vv2 = vv + lado * (lv - fv) / 2 * rng.uniform(.6, 1); uu2 = uu + (lu - fu) / 2 * rng.uniform(-1, 1)
                x2, y2 = a_mundo(uu2, vv2)
                Vt, Tt, Ct = tapa(x2, y2, fu, fv, zt + rng.uniform(*MV["alto"]), rot + rng.uniform(-MV["giro"], MV["giro"]),
                                  tono(PALETA["azotea" if az else "techo_paja"], 1 + rng.uniform(-MV["tono"], MV["tono"])))
                agrega_medio(ix, iy, Vt, Tt, Ct)
# la isla sin cortes de canal (de datos.json), recortada a cada cuadro. En «lejos» lleva el tono de los techos (paja y
# azotea revueltos) y las chinampas son una placa por barrio: así cabe en unos pocos triángulos por cuadro.
TECHOS = mezcla(PALETA["techo_paja"], PALETA["azotea"], 0.4); TONO_LEJOS = mezcla(PALETA["casa"], TECHOS, 0.6)
def plano(nombre, pol, z, col_medio, col_lejos, niveles):
    me = bpy.data.meshes.new(nombre); bm = bmesh.new()
    vs = [bm.verts.new((p[0], p[1], z)) for p in pol]; bm.faces.new(vs); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(nombre, me); bpy.context.scene.collection.objects.link(ob)
    xs, ys = [p[0] for p in pol], [p[1] for p in pol]
    for (ix, iy) in cuadros_de(min(xs), min(ys), max(xs), max(ys)):
        Vr, Tr = recortar(ob, ix * LADO, iy * LADO, (ix + 1) * LADO, (iy + 1) * LADO)
        if not len(Tr): continue
        for nv_ in niveles: lote(ix, iy, nv_).agrega(Vr, Tr, np.repeat(np.array([*(col_medio if nv_ == "medio" else col_lejos), 255], dtype=np.uint8)[None], len(Vr), 0), base=True)
for e in D["elementos"]:
    if e.get("forma") == "patrón urbano" and e["medidas"].get("contenido") == "chinampa" and e["id"].startswith("barrio_"):
        plano("chin_" + e["id"], e["medidas"]["zona"], e["medidas"]["chinampa"]["alto"], PALETA["chinampa"], PALETA["chinampa"], ("lejos",))
for e in D["elementos"]:
    if e["tipo"] != "isla": continue
    plano("isla_plana_" + e["id"], e["medidas"]["poligono"], e["medidas"]["z"], PALETA["isla"], TONO_LEJOS, ("medio", "lejos"))
# lejos: calzadas, diques y acueducto enteros; una caja por cada edificio de más de 3 m
for ob in objs:
    tipo = ob["tipo"]
    if tipo in VIDA or tipo in FONDO_T or tipo in SUELO_T or any(ob.name.startswith(b) for b in BARRIOS) or ob.get("id") in BARRIOS: continue
    V, ls, lt, vi = malla(ob)
    if not len(ls): continue
    col = color_de(ob)
    if tipo in ("calzada", "dique", "acueducto"):
        for (ix, iy) in cuadros_de(V[:, 0].min(), V[:, 1].min(), V[:, 0].max(), V[:, 1].max()):
            Vr, Tr = recortar(ob, ix * LADO, iy * LADO, (ix + 1) * LADO, (iy + 1) * LADO)
            if len(Tr): lote(ix, iy, "lejos").agrega(Vr, Tr, np.repeat(col[None], len(Vr), 0))
    elif tipo not in SOLO_CERCA and V[:, 2].max() - V[:, 2].min() > 3:
        x0, y0, z0 = V.min(0); x1, y1, z1 = V.max(0); cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        Vb, Tb, Cb = caja(cx, cy, x1 - x0, y1 - y0, z0, z1, 0.0, tuple(col[:3]), tuple(col[:3]))
        lote(int(math.floor(cx / LADO)), int(math.floor(cy / LADO)), "lejos").agrega(Vb, Tb, Cb)

# ---------------- relieve: sierras y volcanes (relieve/relieve.png, INEGI y SRTM), rejilla de 1 km, en su propio archivo ----------------
# ciudad.js lo dibuja en una pasada aparte (otro plano lejano: llega a 120 km) y sin la niebla de la ciudad; la bruma de
# lejanía va en el color (de PALETA["relieve"] hacia el cielo, hasta 60 % a 90 km).
def relieve_glb(ruta, cada=4):
    RJ = json.load(open(os.path.join(TEN, "relieve", "relieve.json"), encoding="utf-8"))
    img = bpy.data.images.load(os.path.join(TEN, "relieve", "relieve.png")); img.colorspace_settings.name = "Non-Color"
    W, H = RJ["ancho"], RJ["alto"]
    Zm = np.array(img.pixels[:], dtype=np.float64).reshape(H, W, -1)[::-1, :, 0] * 65535 - RJ["nivel_lago_msnm"]; bpy.data.images.remove(img)
    Zm = Zm[::cada, ::cada]; h, w = Zm.shape; paso = RJ["paso_m"] * cada
    I_, J_ = np.meshgrid(np.arange(w), np.arange(h)); X = RJ["x0"] + I_ * paso; Y = RJ["y1"] - J_ * paso
    V = np.stack([X.ravel(), Y.ravel(), np.maximum(Zm, -5).ravel()], 1)
    k = (J_[:-1, :-1] * w + I_[:-1, :-1]).ravel(); Q = np.stack([k, k + w, k + w + 1, k + 1], 1)
    lag = np.array(next(e for e in D["elementos"] if e["tipo"] == "agua")["medidas"]["poligono"]); lx0, ly0 = lag.min(0); lx1, ly1 = lag.max(0)
    cx_, cy_ = V[Q, 0].mean(1), V[Q, 1].mean(1); fuera = (cx_ < lx0) | (cx_ > lx1) | (cy_ < ly0) | (cy_ > ly1)
    Q = Q[(Zm.ravel()[Q] >= 15).any(1) | fuera]
    T = np.concatenate([Q[:, [0, 1, 2]], Q[:, [0, 2, 3]]])   # hacia arriba: sur → oriente → norte es antihorario visto desde arriba
    V2, T2 = compactar(V, T)
    cielo = np.array(_const("CIELO"), dtype=np.float64); base_ = np.array(PALETA["relieve"], dtype=np.float64)
    f = np.clip(np.hypot(V2[:, 0], V2[:, 1]) / 90000, 0, 1)[:, None] * 0.6
    C = np.concatenate([np.round(base_ * (1 - f) + cielo * f), np.full((len(V2), 1), 255)], 1).astype(np.uint8)
    escribir_glb(ruta, [("relieve", V2, C, T2)])
    return {"archivo": os.path.basename(ruta), "tris": int(len(T2)), "paso_m": paso, "fuente": RJ["fuente"], "licencia": RJ["datos_y_licencia"]}

# ---------------- guardar ----------------
indice = {"nota": "Generado por prueba-3d/fuentes/mosaicos.py. Cuadros de %d m; «cerca» solo a menos de %d m de una parada. Triángulos por archivo." % (LADO, R_CERCA),
          "lado_m": LADO, "sub_m": SUB, "radio_cerca_m": R_CERCA, "medio_hasta_m": 1500, "fondo": {"archivo": "fondo.glb", "tris": fondo.guardar(os.path.join(SAL, "fondo.glb"), False)[0]}, "relieve": relieve_glb(os.path.join(SAL, "relieve.glb")), "mosaicos": []}
# Archivos compartidos: «lejos» de todos los mosaicos y «medio» de los que no tienen parada van en un solo archivo cada uno
# (lejos.glb, medio.glb), con un nodo por mosaico: la página los carga al empezar y los dibuja en una llamada (BatchedMesh).
# Los mosaicos con parada llevan su «cerca» y su «medio» en archivos propios, en nodos de 125 m.
por, COMP = {}, {"medio": [], "lejos": []}
for (ix, iy, nv_), L in sorted(LOTES.items()):
    if not L.I: continue
    d_ = por.setdefault((ix, iy), {"ix": ix, "iy": iy, "niveles": {}})
    if nv_ == "lejos" or (nv_ == "medio" and not es_cerca(ix, iy)):
        P_, C_, I_ = np.concatenate(L.P), np.concatenate(L.C), np.concatenate(L.I); nodo = "m_%d_%d" % (ix, iy)
        COMP[nv_].append((nodo, P_, C_, I_)); d_["niveles"][nv_] = {"archivo": nv_ + ".glb", "nodo": nodo, "tris": L.tris()}; continue
    nombre = "m_%d_%d_%s.glb" % (ix, iy, nv_)
    t, nodos = L.guardar(os.path.join(SAL, nombre), True)
    d_["niveles"][nv_] = {"archivo": nombre, "tris": t, "nodos": nodos}
    d_["paradas"] = [i for i in range(len(PARADAS)) if rect_dist(ix, iy, PARADAS[i:i + 1])[0] < R_CERCA]
for nv_, grupos in COMP.items(): escribir_glb(os.path.join(SAL, nv_ + ".glb"), grupos)
indice["compartidos"] = [nv_ + ".glb" for nv_ in COMP]
indice["mosaicos"] = list(por.values())
for nv_ in ("cerca", "medio", "lejos"):
    ts = [m["niveles"][nv_]["tris"] for m in indice["mosaicos"] if nv_ in m["niveles"]]
    indice["total_" + nv_] = {"mosaicos": len(ts), "tris": int(sum(ts)), "max_tris": int(max(ts)) if ts else 0}
json.dump(indice, open(os.path.join(SAL, "mosaicos.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("MOSAICOS", json.dumps({k: v for k, v in indice.items() if k.startswith("total") or k in ("fondo", "relieve")}), cuenta_obj, "en %.1f s" % (time.time() - T0))
