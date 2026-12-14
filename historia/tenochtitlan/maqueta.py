# Maqueta de Tenochtitlan en noviembre de 1519 (fase 1, sin IA).
#   blender -b -P maqueta.py                 arma la maqueta, guarda maqueta.blend y hace todos los renders
#   blender -b -P maqueta.py -- --sin-renders   solo arma y guarda
# Lee datos.json (única fuente de verdad): aquí no hay ninguna medida del lugar escrita a mano.
# Lo marcado «sin_fuente» va en gris. Figuras simples, sin texturas, un color plano por tipo.
import bpy, bmesh, json, math, os, sys
from mathutils import Vector, Matrix

AQUI = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(AQUI, "datos.json"), encoding="utf-8"))
ARGS = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []

# ---------------- Paleta (color plano por tipo; la misma en todos los renders) ----------------
# color.png: tonos tierra/agua legibles; gris = sin fuente. Valores sRGB 0-255.
PALETA = {
    "agua":       (92, 140, 168),
    "orilla":     (168, 158, 120),
    "isla":       (196, 184, 150),
    "calzada":    (150, 128, 98),
    "templo":     (226, 214, 190),
    "plataforma": (212, 196, 160),
    "casa":       (205, 170, 130),
    "canal":      (70, 118, 150),
    "chinampa":   (110, 150, 80),
    "acueducto":  (120, 110, 150),
    "dique":      (120, 96, 72),
}
GRIS = (150, 150, 150)
CIELO = (222, 228, 232)
# mascara.png: un color por tipo, muy distintos entre sí (para pintar por zonas); cielo negro.
MASCARA = {
    "agua": (0, 0, 255), "orilla": (128, 128, 0), "isla": (255, 255, 0), "calzada": (255, 128, 0),
    "templo": (255, 0, 0), "plataforma": (255, 0, 255), "casa": (0, 255, 0), "canal": (0, 255, 255),
    "chinampa": (0, 128, 0), "acueducto": (128, 0, 255), "dique": (128, 64, 0),
}
GRIS_ETAPAS = [(110, 110, 110), (125, 125, 125), (140, 140, 140), (155, 155, 155), (170, 170, 170), (185, 185, 185), (200, 200, 200)]

def lin(c):  # sRGB 0-255 → lineal 0-1
    def f(v):
        v = v / 255
        return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
    return (f(c[0]), f(c[1]), f(c[2]), 1)

# ---------------- Escena limpia ----------------
bpy.ops.wm.read_factory_settings(use_empty=True)
ESC = bpy.context.scene
ESC.name = "Maqueta"
ESC.unit_settings.system = "METRIC"
COL = bpy.data.collections.new("Maqueta"); ESC.collection.children.link(COL)
GUIAS = bpy.data.collections.new("Guias"); ESC.collection.children.link(GUIAS)

def objeto(nombre, bm, col, tipo, gris=False, extra=None):
    me = bpy.data.meshes.new(nombre)
    bm.normal_update(); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(nombre, me)
    col.objects.link(ob)
    ob["tipo"] = tipo; ob["gris"] = bool(gris)
    for k, v in (extra or {}).items(): ob[k] = v
    return ob

def area2(p):
    return sum(p[i][0] * p[(i + 1) % len(p)][1] - p[(i + 1) % len(p)][0] * p[i][1] for i in range(len(p))) / 2

def prisma(bm, pts, z0, z1):
    pts = [tuple(p) for p in pts]
    if len(pts) > 1 and pts[0] == pts[-1]: pts = pts[:-1]
    if area2(pts) < 0: pts = pts[::-1]
    abajo = [bm.verts.new((x, y, z0)) for x, y in pts]
    arriba = [bm.verts.new((x, y, z1)) for x, y in pts]
    bm.faces.new(arriba)
    bm.faces.new(abajo[::-1])
    n = len(pts)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((abajo[i], abajo[j], arriba[j], arriba[i]))

def transformar(p, pos, rot):
    c, s = math.cos(math.radians(rot)), math.sin(math.radians(rot))
    return (pos[0] + p[0] * c - p[1] * s, pos[1] + p[0] * s + p[1] * c)

def caja_local(bm, cx, cy, lx, ly, z0, z1, pos=(0, 0), rot=0):
    esq = [(cx - lx / 2, cy - ly / 2), (cx + lx / 2, cy - ly / 2), (cx + lx / 2, cy + ly / 2), (cx - lx / 2, cy + ly / 2)]
    prisma(bm, [transformar(p, pos, rot) for p in esq], z0, z1)

def franja(bm, linea, ancho, z0, z1, desplazamiento=0):
    # una caja por tramo, alargada medio ancho en cada punta para cerrar las esquinas
    for a, b in zip(linea[:-1], linea[1:]):
        dx, dy = b[0] - a[0], b[1] - a[1]
        L = math.hypot(dx, dy)
        if L < 0.01: continue
        ux, uy = dx / L, dy / L
        nx, ny = -uy * desplazamiento, ux * desplazamiento
        cx, cy = (a[0] + b[0]) / 2 + nx, (a[1] + b[1]) / 2 + ny
        caja_local(bm, 0, 0, L + ancho, ancho, z0, z1, (cx, cy), math.degrees(math.atan2(dy, dx)))

def cuna(bm, pts_abajo, pts_arriba):
    # rampa: 4 puntos abajo (z bajo) y 4 arriba; caras por índice
    v = [bm.verts.new(p) for p in pts_abajo + pts_arriba]
    for f in ((0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)):
        try: bm.faces.new([v[i] for i in f])
        except ValueError: pass

FONDO = -1.0  # todo lo que está en el lago baja hasta aquí (por debajo del agua)

# ---------------- Constructores por forma ----------------
def hacer(e):
    t, m, gris = e["tipo"], e["medidas"], e["sin_fuente"]
    pos, rot = e["posicion"], e["orientacion_grados"]
    extra = {"id": e["id"], "certeza": e["certeza"]}
    forma = e["forma"]
    if e["id"] == "lago":
        bm = bmesh.new()
        bm.faces.new([bm.verts.new((x, y, m["z"])) for x, y in m["poligono"]])
        return [objeto(e["id"], bm, COL, t, gris, extra)]
    if forma == "polígono":
        bm = bmesh.new()
        if t in ("isla", "orilla"): z0, z1 = FONDO, m["z"]
        elif m.get("alto"): z0, z1 = m["z"], m["z"] + m["alto"]
        else: z0, z1 = (D_ISLA_Z if m["z"] > D_ISLA_Z else FONDO), m["z"]
        prisma(bm, m["poligono"], z0, z1)
        return [objeto(e["id"], bm, COL, t, gris, extra)]
    if forma == "polilínea con ancho":
        bm = bmesh.new()
        if t == "canal":   # canal sobre la isla: lámina de agua apenas encima del suelo
            z0, z1 = m["z"], max(m["z"], D_ISLA_Z) + 0.03
        else:
            z0 = FONDO if m["z"] <= 0 else m["z"] - (m["z"] - FONDO)
            z1 = m["z"] + m.get("alto", 0) if m.get("alto") else m["z"]
            if t == "acueducto" and m["z"] > 0: z0 = m["z"]
            if e["id"] == "coatepantli": z0 = m["z"]
        for linea in m.get("lineas") or [m["linea"]]:
            franja(bm, linea, m["ancho"], z0, z1, m.get("desplazamiento", 0))
        return [objeto(e["id"], bm, COL, t, gris, extra)]
    if forma == "caja":
        bm = bmesh.new()
        lx = m.get("ancho_ex") or m.get("largo_ex") or m.get("ancho")
        ly = m.get("largo_ny") or m.get("ancho_ny") or m.get("largo")
        caja_local(bm, 0, 0, lx, ly, m["z"], m["z"] + m["alto"], pos, rot)
        return [objeto(e["id"], bm, COL, t, gris, extra)]
    if forma == "pirámide escalonada":
        return piramide(e, extra)
    if forma == "plataforma con adosamiento circular":
        bm = bmesh.new()
        n = m["cuerpos"]; h = m["alto"] / n
        for k in range(n):
            f = 1 - 0.1 * k
            caja_local(bm, 0, 0, m["fondo_ex"] * f, m["largo_ny"] * f, m["z"] + k * h, m["z"] + (k + 1) * h, pos, rot)
        # el círculo, atrás (al poniente): la fachada mira al oriente
        cx, cy = transformar((-m["fondo_ex"] / 2, 0), pos, rot)
        r = m["diametro_circular"] / 2
        prisma(bm, [(cx + r * math.cos(a * math.pi / 24), cy + r * math.sin(a * math.pi / 24)) for a in range(48)], m["z"], m["z"] + m["alto"])
        return [objeto(e["id"], bm, COL, t, gris, extra)]
    if forma == "cancha en I":
        bm = bmesh.new()
        largo, ancho, callejon, cab = m["largo_ex"], m["ancho_ny"], m["ancho_callejon"], m["largo_cabezal"]
        # piso en I: callejón + dos cabezales
        caja_local(bm, 0, 0, largo - 2 * cab, callejon, m["z"], m["z"] + 0.15, pos, rot)
        for sx in (-1, 1):
            caja_local(bm, sx * (largo / 2 - cab / 2), 0, cab, ancho, m["z"], m["z"] + 0.15, pos, rot)
        # muros (banquetas) a los lados del callejón
        anchob = (ancho - callejon) / 2
        for sy in (-1, 1):
            caja_local(bm, 0, sy * (callejon / 2 + anchob / 2), largo - 2 * cab, anchob, m["z"], m["z"] + m["alto_muros"], pos, rot)
        return [objeto(e["id"], bm, COL, t, gris, extra)]
    if forma == "patrón" and t == "casa":
        return patron_casas(e, extra)
    if forma == "patrón" and t == "chinampa":
        return patron_chinampas(e, extra)
    raise ValueError("forma sin constructor: " + forma + " (" + e["id"] + ")")

def piramide(e, extra):
    m, pos, rot = e["medidas"], e["posicion"], e["orientacion_grados"]
    n, r = m["cuerpos"], m["retroceso_por_cuerpo"]
    h = m["alto"] / n
    z = m["z"]
    obs = []
    bm = bmesh.new()
    for k in range(n):
        f = 1 - 2 * r * k
        caja_local(bm, 0, 0, m["base_ex"] * f, m["base_ny"] * f, z + k * h, z + (k + 1) * h, pos, rot)
    obs.append(objeto(e["id"], bm, COL, "templo", e["sin_fuente"], {**extra, "etapa": e.get("etapa", "")}))
    ftop = 1 - 2 * r * (n - 1)
    tx, ty = m["base_ex"] * ftop, m["base_ny"] * ftop
    es = m.get("escalinata")
    if es:  # doble escalinata en la fachada poniente: sus medidas no tienen fuente (gris)
        bm = bmesh.new()
        wr = (es["ancho_total"] - es["separacion"]) / 2
        x0, x1 = -m["base_ex"] / 2 - es["salida"], -tx / 2
        for sy in (-1, 1):
            yc = sy * (es["separacion"] / 2 + wr / 2)
            y0, y1 = yc - wr / 2, yc + wr / 2
            P = lambda x, y, zz: (*transformar((x, y), pos, rot), zz)
            cuna(bm, [P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)],
                     [P(x0, y0, z), P(x1, y0, z + m["alto"]), P(x1, y1, z + m["alto"]), P(x0, y1, z)])
        obs.append(objeto(e["id"] + "_escalinata", bm, COL, "templo", True, {**extra, "parte": "escalinata", "etapa": e.get("etapa", "")}))
    ca = m.get("capillas")
    if ca:  # dos capillas: sur Huitzilopochtli, norte Tláloc (medidas sin fuente: gris)
        bm = bmesh.new()
        for sy in (-1, 1):
            caja_local(bm, tx / 2 - ca["fondo"] / 2 - 2, sy * ty / 4, ca["fondo"], ca["frente"], z + m["alto"], z + m["alto"] + ca["alto"], pos, rot)
        obs.append(objeto(e["id"] + "_capillas", bm, COL, "templo", True, {**extra, "parte": "capillas", "etapa": e.get("etapa", "")}))
    return obs

def rejilla(zona):
    xs = [p[0] for p in zona]; ys = [p[1] for p in zona]
    return min(xs), min(ys), max(xs), max(ys)

def patron_casas(e, extra):
    m = e["medidas"]
    x0, y0, x1, y1 = rejilla(m["zona"])
    paso, cada, cw, z = m["lote"], m["canales_cada"], m["canal_ancho"], m["z"]
    bm_c, bm_k = bmesh.new(), bmesh.new()
    nx, ny = int((x1 - x0) // paso), int((y1 - y0) // paso)
    for i in range(nx):
        for j in range(ny):
            cx, cy = x0 + (i + 0.5) * paso, y0 + (j + 0.5) * paso
            caja_local(bm_c, cx, cy, paso - 3, paso - 3, z, z + m["alto_casa"])
    for i in range(0, nx + 1, cada):   # canales S-N
        caja_local(bm_k, x0 + i * paso, (y0 + y1) / 2, cw, y1 - y0, z, z + 0.03)
    for j in range(0, ny + 1, cada):   # canales E-O
        caja_local(bm_k, (x0 + x1) / 2, y0 + j * paso, x1 - x0, cw, z, z + 0.03)
    return [objeto(e["id"], bm_c, COL, "casa", e["sin_fuente"], extra),
            objeto(e["id"] + "_canales", bm_k, COL, "canal", False, {**extra, "parte": "canales"})]

def patron_chinampas(e, extra):
    m = e["medidas"]
    x0, y0, x1, y1 = rejilla(m["zona"])
    L, A, cw = m["largo"], m["ancho"], m["canal_ancho"]
    cuadro = L + cw
    cp = m["canal_principal"]["ancho"]
    ym = (y0 + y1) / 2
    bm = bmesh.new()
    nx, ny = int((x1 - x0) // cuadro), int((y1 - y0) // cuadro)
    tiras = int(cuadro // (A + cw))
    for i in range(nx):
        for j in range(ny):
            qx, qy = x0 + i * cuadro, y0 + j * cuadro
            if qy < ym + cp / 2 and qy + cuadro > ym - cp / 2: continue  # el canal principal E-O
            for k in range(tiras):
                off = cw / 2 + k * (A + cw) + A / 2
                if (i + j) % 2 == 0:   # tiras E-O
                    caja_local(bm, qx + cuadro / 2, qy + off, L, A, FONDO, m["z"] + m["alto"])
                else:                  # tiras N-S
                    caja_local(bm, qx + off, qy + cuadro / 2, A, L, FONDO, m["z"] + m["alto"])
    return [objeto(e["id"], bm, COL, "chinampa", e["sin_fuente"], extra)]

# la altura de la isla (para láminas de canal encima)
D_ISLA_Z = next(e for e in D["elementos"] if e["tipo"] == "isla")["medidas"]["z"]

OBJ = {}
for e in D["elementos"]:
    for ob in hacer(e):
        OBJ[ob.name] = ob

# La zona de chinampas es agua con camellones: se quita de la isla (booleano)
def hueco_en_isla(zona_id):
    z = next(e for e in D["elementos"] if e["id"] == zona_id)
    x0, y0, x1, y1 = rejilla(z["medidas"]["zona"])
    bm = bmesh.new(); caja_local(bm, (x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0, FONDO - 1, 50)
    me = bpy.data.meshes.new("hueco_" + zona_id); bm.to_mesh(me); bm.free()
    cort = bpy.data.objects.new("hueco_" + zona_id, me)
    for isla in [o for o in COL.objects if o.get("tipo") == "isla"]:
        mod = isla.modifiers.new("hueco", "BOOLEAN"); mod.operation = "DIFFERENCE"; mod.object = cort; mod.solver = "EXACT"
        with bpy.context.temp_override(object=isla, active_object=isla):
            bpy.ops.object.modifier_apply(modifier="hueco")
    bpy.data.objects.remove(cort)
hueco_en_isla("zona_chinampas")

# ---------------- Guías: regla de 100 m y flecha al norte (colección aparte) ----------------
pl = D["planta"]
gx = pl["centro"][0] - pl["ancho_m"] / 2 + 150
gy = pl["centro"][1] - pl["ancho_m"] * 9 / 32 + 150
bm = bmesh.new()
caja_local(bm, gx + 50, gy, 100, 8, 60, 61)              # barra de 100 m
for k in range(0, 101, 50): caja_local(bm, gx + k, gy, 1.5, 20, 60, 61)  # marcas a 0, 50 y 100 m
objeto("regla_100m", bm, GUIAS, "guia", False, {"nota": "100 m"})
bm = bmesh.new()
v = [bm.verts.new(p) for p in ((gx - 40, gy + 20, 60), (gx - 20, gy + 20, 60), (gx - 30, gy + 80, 60))]
bm.faces.new(v)
caja_local(bm, gx - 30, gy + 10, 4, 20, 60, 60.5)
objeto("flecha_norte", bm, GUIAS, "guia", False)

# ---------------- Materiales ----------------
def emision(nombre, rgba):
    m = bpy.data.materials.new(nombre); m.use_nodes = True
    nt = m.node_tree; nt.nodes.clear()
    em = nt.nodes.new("ShaderNodeEmission"); em.inputs["Color"].default_value = rgba; em.inputs["Strength"].default_value = 1
    out = nt.nodes.new("ShaderNodeOutputMaterial"); nt.links.new(em.outputs[0], out.inputs["Surface"])
    return m

def mat_color(ob):
    if ob.get("tipo") == "guia": return emision("guia", lin((20, 20, 20)))
    if ob.get("gris"):
        et = ob.get("etapa", "")
        orden = ["I", "II", "III", "IVa", "IVb", "V", "VI"]
        c = GRIS_ETAPAS[orden.index(et)] if et in orden else GRIS
    else:
        c = PALETA[ob["tipo"]]
    return emision("c_" + ob["tipo"] + ("_gris" if ob.get("gris") else ""), lin(c))

MATS = {}
def material(clave, fn):
    if clave not in MATS: MATS[clave] = fn()
    return MATS[clave]

def pintar(modo):
    """modo: color | mascara | profundidad | bordes"""
    for ob in list(COL.objects) + list(GUIAS.objects) + (list(CORTE.objects) if "CORTE" in globals() else []):
        if ob.type != "MESH": continue
        if modo == "color":
            et = ob.get("etapa", "")
            clave = ("color", ob.get("tipo"), bool(ob.get("gris")), et if ob.get("gris") else "")
            m = material(clave, lambda ob=ob: mat_color(ob))
        elif modo == "mascara":
            m = material(("mascara", ob.get("tipo")), lambda ob=ob: emision("m_" + ob["tipo"], lin(MASCARA.get(ob["tipo"], (255, 255, 255)))))
        elif modo == "profundidad":
            m = material(("prof",), mat_profundidad)
        else:
            m = material(("blanco",), lambda: emision("blanco", (1, 1, 1, 1)))
        ob.data.materials.clear(); ob.data.materials.append(m)

def mat_profundidad():
    m = bpy.data.materials.new("profundidad"); m.use_nodes = True
    nt = m.node_tree; nt.nodes.clear()
    cam = nt.nodes.new("ShaderNodeCameraData")
    em = nt.nodes.new("ShaderNodeEmission"); em.inputs["Strength"].default_value = 1
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    nt.links.new(cam.outputs["View Z Depth"], em.inputs["Color"]); nt.links.new(em.outputs[0], out.inputs["Surface"])
    return m

pintar("color")

# ---------------- Mundo y ajustes de render ----------------
MUNDO = bpy.data.worlds.new("Mundo"); ESC.world = MUNDO; MUNDO.use_nodes = True
def cielo(rgba):
    bg = MUNDO.node_tree.nodes.get("Background") or MUNDO.node_tree.nodes.new("ShaderNodeBackground")
    bg.inputs["Color"].default_value = rgba; bg.inputs["Strength"].default_value = 1
    out = MUNDO.node_tree.nodes.get("World Output") or MUNDO.node_tree.nodes.new("ShaderNodeOutputWorld")
    if not bg.outputs[0].links: MUNDO.node_tree.links.new(bg.outputs[0], out.inputs["Surface"])
cielo(lin(CIELO))
ESC.render.engine = "BLENDER_EEVEE"
ESC.render.resolution_x, ESC.render.resolution_y, ESC.render.resolution_percentage = 1920, 1080, 100
ESC.view_settings.view_transform = "Standard"
ESC.view_settings.look = "None"
ESC.render.film_transparent = False

ESC.render.dither_intensity = 0          # sin ruido: la máscara debe tener colores exactos

# ---------------- Cámaras fijas (datos.json → camaras) ----------------
CAMS = bpy.data.collections.new("Camaras"); ESC.collection.children.link(CAMS)

def mirar(pos, mira):
    return (Vector(mira) - Vector(pos)).to_track_quat("-Z", "Y")

def datos_camara(nombre, lente, sensor, alto):
    cd = bpy.data.cameras.new(nombre)
    cd.lens, cd.sensor_width, cd.sensor_fit = lente, sensor, "HORIZONTAL"
    cd.clip_start = max(0.3, alto / 50)   # cerca de 0 solo a pie: menos parpadeo de caras a lo lejos
    cd.clip_end = 30000
    return cd

def poner_camara(c):
    ob = bpy.data.objects.new(c["id"], datos_camara(c["id"], c["lente_mm"], c["sensor_mm"], c["pos"][2]))
    CAMS.objects.link(ob)
    ob.location = c["pos"]; ob.rotation_mode = "QUATERNION"; ob.rotation_quaternion = mirar(c["pos"], c["mira"])
    return ob

CAM = {c["id"]: poner_camara(c) for c in D["camaras"]}

# ---------------- Recorridos: cámara animada entre dos vistas (datos.json → recorridos) ----------------
# Pasa por los puntos «paso»; los cuadros se reparten según la distancia recorrida. La mira y la lente
# se interpolan entre la vista de salida y la de llegada.
def poner_recorrido(r):
    a, b = next(c for c in D["camaras"] if c["id"] == r["desde"]), next(c for c in D["camaras"] if c["id"] == r["hasta"])
    puntos = [a["pos"]] + r["paso"] + [b["pos"]]
    tramos = [(Vector(q) - Vector(p)).length for p, q in zip(puntos[:-1], puntos[1:])]
    total = sum(tramos)
    ob = bpy.data.objects.new("recorrido-" + r["id"], datos_camara("recorrido-" + r["id"], a["lente_mm"], a["sensor_mm"], min(a["pos"][2], b["pos"][2])))
    CAMS.objects.link(ob); ob.rotation_mode = "QUATERNION"
    hecho, q_ant = 0.0, None
    for i, p in enumerate(puntos):
        if i: hecho += tramos[i - 1]
        f = hecho / total
        cuadro = 1 + round(f * (r["cuadros"] - 1))
        mira = Vector(a["mira"]).lerp(Vector(b["mira"]), f)
        q = mirar(p, mira)
        if q_ant is not None and q_ant.dot(q) < 0: q.negate()   # el camino corto entre giros
        q_ant = q
        ob.location = p; ob.rotation_quaternion = q
        ob.keyframe_insert("location", frame=cuadro); ob.keyframe_insert("rotation_quaternion", frame=cuadro)
        ob.data.lens = a["lente_mm"] + (b["lente_mm"] - a["lente_mm"]) * f
        ob.data.keyframe_insert("lens", frame=cuadro)
    return ob

REC = {r["id"]: poner_recorrido(r) for r in D["recorridos"]}

# ---------------- Templo Mayor en corte (datos.json → corte) ----------------
# Un plano vertical N-S por el centro del templo (gira con él) quita la mitad poniente. Cada etapa interior se
# corta «desfase_por_etapa_m» más al poniente que la que la cubre, para que asome su contorno. El corte se hace
# sobre copias (bisección y tapa en cada cuerpo, que son convexos) que viven en la colección «Corte», apagada;
# en los renders de corte se apagan las piezas enteras y se encienden las copias.
CORTE = bpy.data.collections.new("Corte"); ESC.collection.children.link(CORTE)
CORTE.hide_render = True
ct = D["corte"]
tm = next(e for e in D["elementos"] if e["id"] == ct["elemento"])
ORDEN_ETAPAS = ["I", "II", "III", "IVa", "IVb", "V", "VI", "VII"]   # VII = la última, la que vieron los españoles
def poner_corte():
    piezas = [o for o in COL.objects if o.name.startswith(ct["elemento"])]
    r = math.radians(tm["orientacion_grados"]); n = Vector((math.cos(r), math.sin(r), 0))   # hacia el oriente del templo
    for o in piezas:
        k = len(ORDEN_ETAPAS) - 1 - ORDEN_ETAPAS.index(o.get("etapa") or "VII")   # 0 = exterior
        d = k * ct["desfase_por_etapa_m"]
        bm = bmesh.new(); bm.from_mesh(o.data)
        res = bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], dist=1e-4,
                                     plane_co=Vector((tm["posicion"][0], tm["posicion"][1], 0)) - n * d, plane_no=n, clear_inner=True)
        bmesh.ops.holes_fill(bm, edges=[e for e in bm.edges if e.is_boundary], sides=0)
        c = objeto("corte_" + o.name, bm, CORTE, o["tipo"], o["gris"], {k_: o[k_] for k_ in o.keys() if k_ not in ("tipo", "gris")})
        c["corte_desfase_m"] = d
    return piezas
PIEZAS_CORTE = poner_corte()
def con_corte(si):
    for o in PIEZAS_CORTE: o.hide_render = si
    CORTE.hide_render = not si

# ---------------- Planta (cenital ortográfica) ----------------
pd_ = bpy.data.cameras.new("planta"); pd_.type = "ORTHO"; pd_.ortho_scale = pl["ancho_m"]; pd_.clip_start = 1; pd_.clip_end = pl["altura"] + 100
PLANTA = bpy.data.objects.new("planta", pd_); CAMS.objects.link(PLANTA)
PLANTA.location = (pl["centro"][0], pl["centro"][1], pl["altura"])

# Rótulos de las guías (texto, en la colección de guías)
def rotulo(texto, x, y, alto, col):
    cu = bpy.data.curves.new("rotulo_" + texto, "FONT"); cu.body = texto; cu.size = alto
    ob = bpy.data.objects.new("rotulo_" + texto, cu); col.objects.link(ob); ob.location = (x, y, 60)
    ob.data.materials.append(emision("rotulo", lin((20, 20, 20))))
    return ob
rotulo("100 m", gx + 110, gy - 12, 40, GUIAS)
rotulo("N", gx - 42, gy + 90, 40, GUIAS)
GUIAS.hide_render = True   # apagadas en los renders finales; solo se encienden para planta.png

# ---------------- Guardar ----------------
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(AQUI, "maqueta.blend"), compress=True)
print("MAQUETA", len(COL.objects), "objetos")

if "--sin-renders" in ARGS:
    sys.exit(0)

# =====================================================================================
# Renders (partes 3 y 4): por vista, 4 tipos en referencias/<vista>/
#   color.png        colores planos por tipo, sin sombras (gris = sin fuente)
#   profundidad.png  16 bits gris; 65535 = lo más cercano, 1 = lo más lejano, 0 = cielo; rango en info.json
#   bordes.png       líneas Freestyle negras sobre blanco
#   mascara.png      un color por tipo (MASCARA), cielo negro
# =====================================================================================
import numpy as np, struct, zlib
REF = os.path.join(AQUI, "referencias")
VL = ESC.view_layers[0]
SOLO = [a.split("=", 1)[1].split(",") for a in ARGS if a.startswith("--solo=")]
SOLO = SOLO[0] if SOLO else None   # para pruebas: --solo=1-aerea-oeste,planta

def png16(ruta, gris):   # PNG gris de 16 bits (sin dependencias)
    h, w = gris.shape
    filas = np.zeros((h, 1 + 2 * w), dtype=np.uint8)
    filas[:, 1:] = gris.astype(">u2").view(np.uint8).reshape(h, 2 * w)
    trozo = lambda t, d: struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xffffffff)
    with open(ruta, "wb") as f:
        f.write(b"\x89PNG\r\n\x1a\n" + trozo(b"IHDR", struct.pack(">IIBBBBB", w, h, 16, 0, 0, 0, 0))
                + trozo(b"IDAT", zlib.compress(filas.tobytes(), 6)) + trozo(b"IEND", b""))

def ajustes(modo):
    exacto = modo in ("mascara", "profundidad")
    ESC.eevee.taa_render_samples = 1 if exacto else 16
    ESC.render.filter_size = 0.0 if exacto else 1.5
    ESC.render.use_freestyle = modo == "bordes"
    VL.use_freestyle = modo == "bordes"
    fmt = ESC.render.image_settings
    if modo == "profundidad":
        fmt.file_format = "OPEN_EXR"; fmt.color_depth = "32"; fmt.color_mode = "RGB"
    else:
        fmt.file_format = "PNG"; fmt.color_depth = "8"; fmt.color_mode = "RGB"
    cielo({"color": lin(CIELO), "bordes": (1, 1, 1, 1)}.get(modo, (0, 0, 0, 1)))
    pintar(modo)

def freestyle():
    fs = VL.freestyle_settings
    ls = fs.linesets[0] if len(fs.linesets) else fs.linesets.new("bordes")
    ls.select_by_visibility = True; ls.visibility = "VISIBLE"
    ls.select_silhouette = ls.select_border = ls.select_crease = True
    fs.crease_angle = math.radians(134)
    if ls.linestyle is None: ls.linestyle = bpy.data.linestyles.new("bordes")
    ls.linestyle.color = (0, 0, 0); ls.linestyle.thickness = 1.5
    ESC.render.line_thickness_mode = "ABSOLUTE"
freestyle()

def render_vista(cam, carpeta, info, cuadro=1, res=(1920, 1080)):
    os.makedirs(os.path.join(REF, carpeta), exist_ok=True)
    ESC.camera = cam; ESC.frame_set(cuadro)
    ESC.render.resolution_x, ESC.render.resolution_y = res
    for modo in ("color", "mascara", "profundidad", "bordes"):
        ajustes(modo)
        ruta = os.path.join(REF, carpeta, modo + (".exr" if modo == "profundidad" else ".png"))
        ESC.render.filepath = ruta
        bpy.ops.render.render(write_still=True)
        if modo == "profundidad":
            img = bpy.data.images.load(ruta)
            px = np.array(img.pixels[:], dtype=np.float32).reshape(res[1], res[0], 4)[::-1, :, 0]
            bpy.data.images.remove(img); os.remove(ruta)
            hay = px > 0
            dmin, dmax = float(px[hay].min()), float(px[hay].max())
            g = np.zeros(px.shape, dtype=np.uint16)
            g[hay] = np.round(1 + (dmax - px[hay]) / max(dmax - dmin, 1e-6) * 65534).astype(np.uint16)
            png16(os.path.join(REF, carpeta, "profundidad.png"), g)
            info["profundidad"] = {"rango_m": [round(dmin, 2), round(dmax, 2)], "medida": "distancia sobre el eje de la cámara (Z de vista)", "precision": "Eevee guarda la emisión en media coma flotante: el error es de ~1/2048 de la distancia (0.15 m a 300 m)",
                                   "codigo": "valor = 1 + (max - d) / (max - min) · 65534; 65535 = más cerca, 1 = más lejos, 0 = cielo"}
    info["resolucion"] = list(res)
    json.dump(info, open(os.path.join(REF, carpeta, "info.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("RENDER", carpeta, info.get("profundidad", {}).get("rango_m"))

def quiere(nombre): return SOLO is None or nombre in SOLO

# Parte 3 · las seis vistas
for c in D["camaras"]:
    if quiere(c["id"]): render_vista(CAM[c["id"]], c["id"], {"vista": c["nombre"], "pos": c["pos"], "mira": c["mira"], "lente_mm": c["lente_mm"]})

# Parte 4 · cuadro inicial y final de cada recorrido
for r in D["recorridos"]:
    if not quiere(r["id"]): continue
    for cual, cuadro in (("inicio", 1), ("final", r["cuadros"])):
        render_vista(REC[r["id"]], "recorrido-" + r["id"] + "/" + cual, {"recorrido": r["nombre"], "cuadro": cuadro, "de": r["cuadros"]}, cuadro)

# Parte 4 · vista 4 con el Templo Mayor en corte (la vista 4 sin corte es referencias/4-frente-templo-mayor/)
if quiere("corte"):
    con_corte(True)
    c4 = D["camaras"][3]
    render_vista(CAM[c4["id"]], c4["id"] + "-corte", {"vista": c4["nombre"] + ", Templo Mayor en corte N-S", "corte": ct})
    con_corte(False)

# Planta con la regla de 100 m
if quiere("planta"):
    GUIAS.hide_render = False
    ESC.camera = PLANTA; ESC.render.resolution_x, ESC.render.resolution_y = pl["resolucion"]
    ajustes("color"); ESC.render.filepath = os.path.join(REF, "planta.png")
    bpy.ops.render.render(write_still=True)
    GUIAS.hide_render = True
    print("RENDER planta")

# Hoja de contacto: las seis vistas en color con su nombre (escena aparte)
if quiere("contacto"):
    H = bpy.data.scenes.new("Contacto"); H.render.engine = "BLENDER_EEVEE"
    H.view_settings.view_transform = "Standard"; H.render.dither_intensity = 0
    H.render.resolution_x, H.render.resolution_y = 1920, 860
    H.world = bpy.data.worlds.new("blanco"); H.world.use_nodes = True
    H.world.node_tree.nodes["Background"].inputs["Color"].default_value = (1, 1, 1, 1)
    hc = bpy.data.cameras.new("contacto"); hc.type = "ORTHO"; hc.ortho_scale = 1920
    hcam = bpy.data.objects.new("contacto", hc); H.collection.objects.link(hcam); hcam.location = (960, 430, 100); H.camera = hcam
    for i, c in enumerate(D["camaras"]):
        col_, fila = i % 3, i // 3
        x0, ytop = 10 + col_ * 640, 860 - fila * 430
        mat = bpy.data.materials.new("hoja_" + c["id"]); mat.use_nodes = True; nt = mat.node_tree; nt.nodes.clear()
        tex = nt.nodes.new("ShaderNodeTexImage"); tex.image = bpy.data.images.load(os.path.join(REF, c["id"], "color.png"))
        em = nt.nodes.new("ShaderNodeEmission"); out = nt.nodes.new("ShaderNodeOutputMaterial")
        nt.links.new(tex.outputs[0], em.inputs["Color"]); nt.links.new(em.outputs[0], out.inputs["Surface"])
        bpy.ops.mesh.primitive_plane_add(size=1)   # en la escena activa: se mueve a la hoja
        pl_ = bpy.context.active_object
        for cc in pl_.users_collection: cc.objects.unlink(pl_)
        H.collection.objects.link(pl_)
        pl_.scale = (620, 349, 1); pl_.location = (x0 + 310, ytop - 10 - 175, 0); pl_.data.materials.append(mat)
        cu = bpy.data.curves.new("t" + c["id"], "FONT"); cu.body = c["id"].split("-")[0] + " · " + c["nombre"]; cu.size = 26
        t = bpy.data.objects.new("t" + c["id"], cu); H.collection.objects.link(t); t.location = (x0 + 4, ytop - 10 - 349 - 40, 1)
        t.data.materials.append(emision("negro", (0, 0, 0, 1)))
    H.render.filepath = os.path.join(REF, "contacto.png")
    H.render.image_settings.file_format = "PNG"
    bpy.ops.render.render(write_still=True, scene=H.name)
    print("RENDER contacto")
print("RENDERS LISTOS")
