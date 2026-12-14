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
        franja(bm, m["linea"], m["ancho"], z0, z1, m.get("desplazamiento", 0))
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
    for ob in list(COL.objects) + list(GUIAS.objects):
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

# ---------------- Guardar ----------------
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(AQUI, "maqueta.blend"), compress=True)
print("MAQUETA", len(COL.objects), "objetos")

if "--sin-renders" in ARGS:
    sys.exit(0)
