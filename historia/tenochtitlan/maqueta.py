# Maqueta de Tenochtitlan en noviembre de 1519 (fase 1, sin IA).
#   blender -b -P maqueta.py                 arma la maqueta, guarda maqueta.blend y hace todos los renders
#   blender -b -P maqueta.py -- --sin-renders   solo arma y guarda
# Lee datos.json (única fuente de verdad): aquí no hay ninguna medida del lugar escrita a mano.
# Lo marcado «sin_fuente» va en gris. Figuras simples, sin texturas, un color por tipo.
# Fase 1c: detalle (peldaños, alfardas, capillas, cabezas de serpiente, puentes, caños, surcos, árboles) y
# escala humana (personas, cargadores, canoas). En color.png las caras se aclaran u oscurecen según hacia
# dónde miran (sin sombras arrojadas) para que el detalle se lea; las caras de arriba llevan el color exacto.
#   blender -b -P maqueta.py -- --solo=7-aerea-diagonal,4-frente-templo-mayor,corte,etapas   solo esos renders
#   blender -b -P maqueta.py -- --solo=ninguna --sin-guardar --extra=prueba-3d/vistas-nuevas.json
#       cámaras de una lista (las que propone la prueba 3D para pintar más) → referencias/nuevas/<id>/
import bpy, bmesh, json, math, os, sys, time
T0 = time.time()
from mathutils import Vector, Matrix, Quaternion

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
    "acueducto":  (150, 128, 98),     # terraplén del acueducto: tierra, como las calzadas (CF1997: terraplén). Antes gris violeta (revisión de A, R2)
    "dique":      (120, 96, 72),
    "calle":      (178, 156, 118),
    "persona":    (120, 72, 48),
    "canoa":      (110, 80, 50),
    "arbol":      (70, 110, 60),
    "puente":     (140, 105, 70),
    "cultivo":    (140, 170, 90),
    # pintura de las capillas del Templo Mayor (color con fuente; la forma de las capillas sigue sin medida)
    "pintura_roja": (170, 52, 40),
    "pintura_azul": (58, 104, 168),
    "estuco":       (240, 236, 226),
    "hueco":        (96, 96, 96),     # puertas: gris oscuro (existen; su tamaño no tiene fuente)
    # objetos del tema (pasada anti-IA): casi todos van en gris, porque su forma no tiene fuente
    "mercancia":  (176, 120, 60),
    "puesto":     (214, 190, 120),
    "objeto":     (130, 120, 110),
    # zona con detalle (barrio con detalle): partes de la casa
    "techo_paja": (196, 164, 98),     # zacate seco
    "azotea":     (232, 224, 204),    # losa y pretil encalados
    "cimiento":   (150, 138, 122),    # cimiento de piedra y plataformas bajas
    "patio":      (210, 196, 162),    # piso apisonado del patio
    "altar":      (226, 206, 176),
    "temazcal":   (184, 150, 116),
    "embarcadero": (156, 146, 128),
    "cerro":      (128, 136, 120),    # cerro cercano (Chapultepec): el color del relieve (supuesto)
    "relieve":    (128, 136, 120),    # sierras y volcanes (supuesto: verde grisáceo de lejanía; la forma es del modelo de elevación)
}
GRIS = (150, 150, 150)
# Color supuesto (arquitectura.md, «Color supuesto»): la forma sigue sin fuente (guía «sin_fuente»), pero el color.png y el
# 3D usan este color en vez del gris. (prefijo del nombre, tipos, tipo de PALETA o None = el de su propio tipo)
COLOR_SUPUESTO = [
    ("", ["arbol"], None),                                                     # árboles y ahuejotes: copa verde
    ("", ["calle"], None),                                                     # calles: tierra apisonada (revisión de A, B3)
    ("palacio_", ["casa"], "azotea"),                                          # palacios: muros encalados
    ("palacio_", ["plataforma", "cimiento", "patio"], None),
    ("barrio_nobles", ["casa"], "azotea"),                                     # casas de nobles: cal y canto
    ("barrios_detalle_nobles", ["casa"], "azotea"),
    ("barrios_detalle_nobles", ["azotea", "cimiento", "patio", "altar", "temazcal", "techo_paja"], None),
    ("~_casas_azotea_", ["casa"], "azotea"),                                   # muros de las casas de azotea: encalados (revisión de A, B6)
    ("acueducto_", ["acueducto"], "azotea"),                                   # caños de argamasa (Cortés): blanco de cal (revisión de A, B4)
    ("*_escalinata", ["templo"], None),                                       # escalinatas estucadas como el cuerpo del templo (revisión de A, B8)
    # recinto ceremonial (revisión de A, R1): aplanado de cal (LL2019 p. 209, el Templo Mayor), color crema supuesto
    ("templo_mayor_plataforma", ["plataforma"], "templo"),
    ("templo_mayor_alfardas", ["templo"], None),
    ("coatepantli", ["plataforma"], "templo"),
    ("templo_ehecatl", ["templo"], None),
    ("calmecac", ["plataforma"], "templo"),
    ("juego_pelota", ["plataforma"], "templo"),
    ("cuauhxicalco", ["plataforma"], "templo"),
    ("edificio_", ["plataforma"], "templo"),
    ("adoratorio_recinto_", ["templo"], None),
    ("templo_rojo_", ["plataforma"], "pintura_roja"),                         # «Templos Rojos» (LL1993, p. 79-80): su nombre viene de su pintura roja
    ("tzompantli_postes", ["plataforma"], "puente"),                           # postes de madera (INAH): el color de la madera de los puentes
]
def coincide(pre, nombre):   # «*fin»: termina en; «~parte»: contiene; si no, empieza con
    return nombre.endswith(pre[1:]) if pre[:1] == "*" else (pre[1:] in nombre) if pre[:1] == "~" else nombre.startswith(pre)
def color_supuesto(nombre, tipo):
    for pre, tipos, c in COLOR_SUPUESTO:
        if coincide(pre, nombre) and tipo in tipos: return PALETA[c or tipo]
    return None
CIELO = (222, 228, 232)
# mascara.png: un color por tipo, muy distintos entre sí (para pintar por zonas); cielo negro.
MASCARA = {
    "agua": (0, 0, 255), "orilla": (128, 128, 0), "isla": (255, 255, 0), "calzada": (255, 128, 0),
    "templo": (255, 0, 0), "plataforma": (255, 0, 255), "casa": (0, 255, 0), "canal": (0, 255, 255),
    "chinampa": (0, 128, 0), "acueducto": (128, 0, 255), "dique": (128, 64, 0), "calle": (255, 192, 128),
    "persona": (255, 255, 255), "canoa": (128, 0, 0), "arbol": (0, 255, 128), "puente": (128, 128, 128), "cultivo": (192, 255, 0),
    "pintura_roja": (255, 0, 0), "pintura_azul": (255, 0, 0), "estuco": (255, 0, 0),   # en la máscara son «templo»
    "hueco": (0, 255, 0),   # en la máscara, «casa»
    "mercancia": (255, 0, 128), "puesto": (0, 128, 255), "objeto": (128, 128, 255),
    "techo_paja": (255, 200, 120), "azotea": (192, 0, 192), "cimiento": (96, 96, 0), "patio": (255, 224, 192),
    "altar": (255, 64, 64), "temazcal": (64, 192, 64), "embarcadero": (192, 192, 64), "relieve": (64, 0, 128),
    "cerro": (64, 0, 128),   # en la máscara, «relieve»
}
# guia.png: un color plano por CLASE de cosa, para que quien pinte (una IA) no confunda una persona con una caja.
# No lleva sombra ni gris: una persona es magenta tenga o no fuente su forma. «sin_fuente» es solo para construcciones.
GUIA = {
    "persona":    ((255, 0, 255),   "Una persona (de pie, sentada, cargando o remando). Nunca es una caja, un poste ni una estatua."),
    "puesto":     ((255, 128, 0),   "Petate tendido en el suelo donde se vende. No es un edificio ni una mesa."),
    "mercancia":  ((255, 255, 0),   "Mercancía o carga: ollas, cestos, montones de grano, mantas dobladas, esteras enrolladas, bultos."),
    "objeto":     ((0, 255, 255),   "Utensilio: metate, comal sobre tres piedras, remo o leña apilada."),
    "canoa":      ((128, 0, 0),     "Canoa de un solo tronco."),
    "agua":       ((0, 0, 255),     "Agua: lago o canal."),
    "vegetacion": ((0, 160, 0),     "Vegetación: chinampa, cultivo o árbol (en la maqueta los árboles son cajas altas: son árboles, no torres)."),
    "muro":       ((255, 255, 255), "Construcción con fuente: templo, plataforma, casa, acueducto."),
    "puerta":     ((64, 64, 64),    "Vano de puerta."),
    "suelo":      ((150, 100, 50),  "Suelo: isla, plaza, calle, calzada, orilla o dique."),
    "madera":     ((96, 56, 16),    "Vigas de madera: de un puente o las que asoman bajo una azotea."),
    "techo_paja": ((255, 170, 200),  "Techo de paja (zacate) a dos o cuatro aguas, sobre una casa de adobe. Es paja: no tejas, ni madera, ni lámina."),
    "sin_fuente": ((128, 128, 128), "Construcción cuya forma no tiene fuente: píntala sobria, sin relieves, esculturas ni adornos."),
    "relieve":    ((96, 128, 96),   "Sierra o volcán, del modelo de elevación (INEGI y SRTM): respeta su silueta; no agregues ni quites picos, ni subas montañas."),
    "cielo":      ((190, 220, 255), "Cielo."),
}
GUIA_DE = {"agua": "agua", "canal": "agua", "orilla": "suelo", "isla": "suelo", "calzada": "suelo", "calle": "suelo", "dique": "suelo",
           "templo": "muro", "plataforma": "muro", "casa": "muro", "acueducto": "muro", "pintura_roja": "muro", "pintura_azul": "muro", "estuco": "muro",
           "hueco": "puerta", "chinampa": "vegetacion", "arbol": "vegetacion", "cultivo": "vegetacion", "persona": "persona", "canoa": "canoa",
           "puente": "madera", "mercancia": "mercancia", "puesto": "puesto", "objeto": "objeto",
           "techo_paja": "techo_paja", "azotea": "muro", "cimiento": "muro", "patio": "suelo", "altar": "muro", "temazcal": "muro", "embarcadero": "suelo", "relieve": "relieve", "cerro": "relieve"}
def guia_de(ob):
    c = GUIA_DE.get(ob.get("tipo"), "sin_fuente")
    if c == "muro" and ob.dimensions.z < 0.6: return "suelo"   # una plataforma baja (plaza, banqueta) es piso, no muro
    return "sin_fuente" if c == "muro" and ob.get("gris") else c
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
    if len(bm.faces) > 3: bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])   # normales hacia afuera (el color depende de ellas)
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

def franja(bm, linea, ancho, z0, z1, desplazamiento=0, rectas=False):
    # una caja por tramo, alargada medio ancho en cada punta para cerrar las esquinas
    # (rectas=True: las dos puntas de la línea quedan al ras, para dejar huecos exactos)
    n = len(linea) - 1
    for i, (a, b) in enumerate(zip(linea[:-1], linea[1:])):
        dx, dy = b[0] - a[0], b[1] - a[1]
        L = math.hypot(dx, dy)
        if L < 0.01: continue
        ux, uy = dx / L, dy / L
        ea = 0 if (rectas and i == 0) else ancho / 2
        eb = 0 if (rectas and i == n - 1) else ancho / 2
        nx, ny = -uy * desplazamiento, ux * desplazamiento
        cx, cy = (a[0] + b[0]) / 2 + nx + ux * (eb - ea) / 2, (a[1] + b[1]) / 2 + ny + uy * (eb - ea) / 2
        caja_local(bm, 0, 0, L + ea + eb, ancho, z0, z1, (cx, cy), math.degrees(math.atan2(dy, dx)))

def caja_P(bm, P, xa, xb, ya, yb, za, zb):
    # caja entre dos esquinas, en el marco que da P(x, y, z) → punto del mundo
    v = [bm.verts.new(P(x, y, z_)) for z_ in (za, zb) for (x, y) in ((xa, ya), (xb, ya), (xb, yb), (xa, yb))]
    for f in ((0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)): bm.faces.new([v[i] for i in f])

def escalera(bm, bma, P, xa, xb, yc, ancho, za, zb, peralte, wa=0, so=0):
    """Peldaños de xa (pie) a xb (arriba), centrados en yc, en bm; alfardas de ancho «wa» a los lados, en bma."""
    H = zb - za; N = max(1, round(H / peralte)); dx, dz = (xb - xa) / N, H / N
    for i in range(N):
        x_ = xa + i * dx
        caja_P(bm, P, min(x_, xb), max(x_, xb), yc - ancho / 2 + wa, yc + ancho / 2 - wa, za + i * dz, za + (i + 1) * dz)
    if wa:
        for sa in (-1, 1):
            ya = yc + sa * (ancho / 2 - wa / 2)
            cuna(bma, [P(xa, ya - wa / 2, za), P(xb, ya - wa / 2, za), P(xb, ya + wa / 2, za), P(xa, ya + wa / 2, za)],
                      [P(xa, ya - wa / 2, za + so), P(xb, ya - wa / 2, zb + so), P(xb, ya + wa / 2, zb + so), P(xa, ya + wa / 2, za + so)])
    return N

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
            if t == "calzada": z1 += 0.02   # 2 cm sobre la isla: al mismo nivel, la isla (ya cortada por los canales) se le encimaba a manchas
        G = m.get("gradas", 1)   # gradas: franjas cada vez más angostas, una sobre otra
        for linea in m.get("lineas") or [m["linea"]]:
            for g in range(G):
                franja(bm, linea, m["ancho"] - 2 * g * m.get("huella", 0), z0 if g == 0 else z0 + (z1 - z0) * g / G, z0 + (z1 - z0) * (g + 1) / G,
                       m.get("desplazamiento", 0), m.get("puntas_rectas", False))
        return [objeto(e["id"], bm, COL, t, gris, extra)]
    if forma == "piezas":   # cajas sueltas (puentes)
        pz = m["piezas"]
        return [mallas_cajas(e["id"], COL, t, gris, [p["c"][0] for p in pz], [p["c"][1] for p in pz], [p["lx"] for p in pz], [p["ly"] for p in pz],
                             [p["z0"] for p in pz], [p["z1"] for p in pz], [p["rot"] for p in pz], extra)]
    if forma == "caños":    # dos caños de argamasa lado a lado; uno lleva agua
        bm, bma = bmesh.new(), bmesh.new()
        w, h, mu, sep = m["cano_ancho"], m["cano_alto"], m["muro"], m["separacion"]
        z0 = m["z"]; d0 = m.get("desplazamiento", 0)
        # cuerpo macizo de argamasa con los dos canales arriba (revisión de A, R2: con piso de 30 cm y paredes delgadas se leía
        # como carretera). Medidas de Cortés en metros, supuesto: «dos pasos» de ancho y «casi un estado» de alto cada caño.
        fondo = z0 + m["agua_alto"] - 0.3   # piso de los canales (supuesto): el agua llena 0.3 m hasta agua_alto
        franja(bm, m["linea"], 2 * w + sep, z0, fondo, d0, True)           # cuerpo: los dos caños y la separación, macizos
        franja(bm, m["linea"], sep, fondo, z0 + h, d0, True)               # pared de en medio
        for lado in (-1, 1):
            dc = d0 + lado * (w + sep) / 2
            franja(bm, m["linea"], mu, fondo, z0 + h, dc + lado * (w - mu) / 2, True)   # pared de afuera
            if lado == 1: franja(bma, m["linea"], w - mu, fondo, z0 + m["agua_alto"], dc - mu / 2, True)   # agua: el hueco del canal
        return [objeto(e["id"], bm, COL, t, gris, extra), objeto(e["id"] + "_agua", bma, COL, "canal", False, {**extra, "parte": "agua"})]   # el agua sí tiene fuente (Cortés: un caño lleno y otro vacío): va en su color
    if forma == "pueblo":   # casas sueltas en tierra firme: [x, y, frente, fondo, alto, giro]
        a = np.array(m["casas"], dtype=np.float64)
        return [mallas_cajas(e["id"], COL, t, gris, a[:, 0], a[:, 1], a[:, 2], a[:, 3], np.full(len(a), m["z"]), m["z"] + a[:, 4], a[:, 5], extra)]
    if forma == "cerro":    # domo bajo (coseno): anillos de 16 pasos y 24 rumbos, base al nivel del suelo
        bm = bmesh.new(); cx, cy = m["centro"]; R_, H = m["radio"], m["alto"]; N, A = 16, 24
        cima = bm.verts.new((cx, cy, m["z"] + H)); anillos = []
        for i in range(1, N + 1):
            r = R_ * i / N; z = m["z"] + H * 0.5 * (1 + math.cos(math.pi * i / N))
            anillos.append([bm.verts.new((cx + r * math.cos(2 * math.pi * k / A), cy + r * math.sin(2 * math.pi * k / A), z)) for k in range(A)])
        for k in range(A): bm.faces.new((cima, anillos[0][k], anillos[0][(k + 1) % A]))
        for i in range(N - 1):
            a, b = anillos[i], anillos[i + 1]
            for k in range(A): bm.faces.new((a[k], b[k], b[(k + 1) % A], a[(k + 1) % A]))
        ob = objeto(e["id"], bm, COL, t, gris, extra)
        for pg in ob.data.polygons: pg.use_smooth = True
        return [ob]
    if forma == "figuras":
        return figuras(e["id"], m["clase"], m["puntos"], gris, {**extra, "etapa": e.get("etapa", "")})
    if forma == "caja":
        bm = bmesh.new()
        lx = m.get("ancho_ex") or m.get("largo_ex") or m.get("ancho")
        ly = m.get("largo_ny") or m.get("ancho_ny") or m.get("largo")
        caja_local(bm, 0, 0, lx, ly, m["z"], m["z"] + m["alto"], pos, rot)
        obs = [objeto(e["id"], bm, COL, t, gris, extra)]
        P = lambda x, y, zz: (*transformar((x, y), pos, rot), zz)
        zt = m["z"] + m["alto"]
        po = m.get("postes")
        if po:   # tzompantli: postes en línea a lo largo y varas entre ellos (alto sin fuente: gris)
            bm = bmesh.new(); d = po["diametro"]; n = int((ly - 2) // po["cada"]) + 1
            for fila in range(po["filas"]):
                xf = (fila - (po["filas"] - 1) / 2) * 3
                for i in range(n):
                    y = -(n - 1) * po["cada"] / 2 + i * po["cada"]
                    caja_P(bm, P, xf - d / 2, xf + d / 2, y - d / 2, y + d / 2, zt, zt + po["alto"])
                for k in range(po["varas"]):
                    zv = zt + po["alto"] * (k + 1.5) / (po["varas"] + 1)
                    caja_P(bm, P, xf - po["vara_grueso"] / 2, xf + po["vara_grueso"] / 2, -(n - 1) * po["cada"] / 2, (n - 1) * po["cada"] / 2, zv, zv + po["vara_grueso"])
            obs.append(objeto(e["id"] + "_postes", bm, COL, t, True, {**extra, "parte": "postes y varas"}))
        ap = m.get("aposentos")
        if ap:   # calmécac: filas de aposentos, almenas arriba y escalinata al sur (todo en gris)
            bm = bmesh.new(); n = int((lx - 2) // ap["frente"])
            yN = ly / 2 - 0.5 - ap["fondo"] / 2
            for fila in range(ap["filas"]):
                yc = yN - fila * (ap["fondo"] + ap["patio"])
                for i in range(n):
                    xc = -(n - 1) * ap["frente"] / 2 + i * ap["frente"]
                    caja_P(bm, P, xc - ap["frente"] / 2 + 0.1, xc + ap["frente"] / 2 - 0.1, yc - ap["fondo"] / 2, yc + ap["fondo"] / 2, zt, zt + ap["alto"])
                al = m.get("almenas")
                if al:
                    na = int((lx - 2) // al["cada"])
                    for i in range(na):
                        xc = -(na - 1) * al["cada"] / 2 + i * al["cada"]
                        caja_P(bm, P, xc - al["ancho"] / 2, xc + al["ancho"] / 2, yc - ap["fondo"] / 2, yc - ap["fondo"] / 2 + al["grueso"], zt + ap["alto"], zt + ap["alto"] + al["alto"])
            es = m.get("escalinata")
            if es: escalera(bm, bm, lambda x, y, zz: P(y, x, zz), -ly / 2 - es["salida"], -ly / 2, 0, es["ancho"], m["z"], zt, 0.3)
            obs.append(objeto(e["id"] + "_aposentos", bm, COL, t, True, {**extra, "parte": "aposentos, almenas y escalinata"}))
        return obs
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
        obs = [objeto(e["id"], bm, COL, t, gris, extra)]
        P = lambda x, y, zz: (*transformar((x, y), pos, rot), zz)
        tc, zt = m.get("templo_circular"), m["z"] + m["alto"]
        if tc:   # templo circular arriba, con techo cónico y puerta al oriente (medidas sin fuente: gris)
            bm = bmesh.new(); r = tc["diametro"] / 2; S = 32
            ang = [2 * math.pi * a / S for a in range(S)]
            prisma(bm, [(cx + r * math.cos(a), cy + r * math.sin(a)) for a in ang], zt, zt + tc["alto"])
            punta = bm.verts.new((cx, cy, zt + tc["alto"] + tc["techo_conico_alto"]))
            alero = [bm.verts.new((cx + 1.12 * r * math.cos(a), cy + 1.12 * r * math.sin(a), zt + tc["alto"])) for a in ang]
            for i in range(S): bm.faces.new((alero[i], alero[(i + 1) % S], punta))
            bm.faces.new(alero[::-1])
            xl = -m["fondo_ex"] / 2
            caja_P(bm, P, xl + r - 0.3, xl + r + 0.6, -tc["puerta_ancho"] / 2 - 0.4, tc["puerta_ancho"] / 2 + 0.4, zt, zt + tc["puerta_alto"] + 0.4)
            obs.append(objeto(e["id"] + "_templo", bm, COL, t, True, {**extra, "parte": "templo circular y techo"}))
        es = m.get("escalinata")
        if es:   # escalinata con alfardas en la fachada oriente
            bm = bmesh.new()
            escalera(bm, bm, P, m["fondo_ex"] / 2 + es["salida"], m["fondo_ex"] * (1 - 0.1 * (n - 1)) / 2, 0, es["ancho"], m["z"], zt, 0.3, es["alfarda_ancho"], 0.3)
            obs.append(objeto(e["id"] + "_escalinata", bm, COL, t, True, {**extra, "parte": "escalinata"}))
        return obs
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
        obs = [objeto(e["id"], bm, COL, t, gris, extra)]
        mw = m.get("muro_exterior")
        if mw:   # muro que cierra los dos cabezales: así el hueco de la cancha se lee como una I (sin fuente: gris)
            bm = bmesh.new()
            for sx in (-1, 1):
                caja_local(bm, sx * (largo / 2 + mw / 2), 0, mw, ancho + 2 * mw, m["z"], m["z"] + m["alto_muros"], pos, rot)
                for sy in (-1, 1):
                    caja_local(bm, sx * (largo / 2 - cab / 2), sy * (ancho / 2 + mw / 2), cab, mw, m["z"], m["z"] + m["alto_muros"], pos, rot)
            obs.append(objeto(e["id"] + "_muros", bm, COL, t, True, {**extra, "parte": "muros de los cabezales"}))
        return obs
    if forma == "planta en L":   # ala norte a todo lo largo (E-O) y ala oriente (N-S) debajo de ella
        bm = bmesh.new()
        L_, A_, w = m["largo_ex"], m["ancho_ny"], m["ala"]
        caja_local(bm, 0, A_ / 2 - w / 2, L_, w, m["z"], m["z"] + m["alto"], pos, rot)
        caja_local(bm, L_ / 2 - w / 2, -w / 2, w, A_ - w, m["z"], m["z"] + m["alto"], pos, rot)
        return [objeto(e["id"], bm, COL, t, gris, extra)]
    if forma == "plataforma con pasillos":   # frente poniente ancho y pasillos angostos al norte, sur y oriente
        bm = bmesh.new()
        EX, NY = m["norte"][0], m["frente_poniente"][0]
        z0, z1 = m["z"], m["z"] + m["alto"]
        wp, wn, ws, wo = m["frente_poniente"][1], m["norte"][1], m["sur"][1], m["oriente"][1]
        caja_local(bm, -EX / 2 + wp / 2, 0, wp, NY, z0, z1, pos, rot)
        caja_local(bm, EX / 2 - wo / 2, 0, wo, NY, z0, z1, pos, rot)
        caja_local(bm, 0, NY / 2 - wn / 2, EX, wn, z0, z1, pos, rot)
        caja_local(bm, 0, -NY / 2 + ws / 2, EX, ws, z0, z1, pos, rot)
        return [objeto(e["id"], bm, COL, t, gris, {**extra, "etapa": e.get("etapa", "")})]
    if forma == "patrón urbano":
        return patron_urbano(e, extra)
    if forma == "barrio con detalle":   # se arma después de los barrios (les quita el contenido de los solares de la zona)
        return []
    if forma == "patrón" and t == "casa":
        return patron_casas(e, extra)
    if forma == "patrón" and t == "chinampa":
        return patron_chinampas(e, extra)
    raise ValueError("forma sin constructor: " + forma + " (" + e["id"] + ")")

def piramide(e, extra):
    m, pos, rot = e["medidas"], e["posicion"], e["orientacion_grados"]
    n, r = m["cuerpos"], m["retroceso_por_cuerpo"]
    # «alto» es el total, con capillas y almenas; los cuerpos se reparten «alto_piramide», que arranca sobre la plataforma
    z = m["z"]; et = e.get("etapa", ""); zp = z + m.get("plataforma", {}).get("alto", 0); h = m.get("alto_piramide", m["alto"]) / n
    ex = lambda parte: {**extra, "parte": parte, "etapa": et}
    P = lambda x, y, zz: (*transformar((x, y), pos, rot), zz)
    obs = []
    bm = bmesh.new()
    for k in range(n):
        f = 1 - 2 * r * k
        caja_local(bm, 0, 0, m["base_ex"] * f, m["base_ny"] * f, zp + k * h if k else z, zp + (k + 1) * h, pos, rot)
    obs.append(objeto(e["id"], bm, COL, "templo", e["sin_fuente"], {**extra, "etapa": et}))
    ftop = 1 - 2 * r * (n - 1)
    tx, ty = m["base_ex"] * ftop, m["base_ny"] * ftop
    bx, by, cima = m["base_ex"], m["base_ny"], zp + n * h
    pl = m.get("plataforma")
    zb = z + (pl["alto"] if pl else 0)   # donde arranca la escalinata
    if pl:   # plataforma alrededor de la base: ancha al poniente, pasillos en los otros lados, gradas al frente (gris)
        bm = bmesh.new(); wp, wq, hu, G = pl["frente_poniente"], pl["pasillo"], pl["huella"], pl["gradas"]
        caja_P(bm, P, -bx / 2 - wp, -bx / 2, -by / 2 - wq, by / 2 + wq, z, zb)
        caja_P(bm, P, bx / 2, bx / 2 + wq, -by / 2 - wq, by / 2 + wq, z, zb)
        for sy in (-1, 1): caja_P(bm, P, -bx / 2, bx / 2, sy * by / 2, sy * (by / 2 + wq), z, zb)
        xw = -bx / 2 - wp
        for g in range(1, G):
            caja_P(bm, P, xw - g * hu, xw - (g - 1) * hu, -pl["escalinata_largo"] / 2, pl["escalinata_largo"] / 2, z, z + pl["alto"] * (G - g) / G)
        obs.append(objeto(e["id"] + "_plataforma", bm, COL, "plataforma", True, ex("plataforma")))
    es = m.get("escalinata")
    if es:  # doble escalinata en la fachada poniente, con peldaños y alfardas: sus medidas no tienen fuente (gris)
        bm, bma = bmesh.new(), bmesh.new()
        wr = (es["ancho_total"] - es["separacion"]) / 2
        x0, x1 = -bx / 2 - es["salida"], -tx / 2
        wa = es.get("alfarda_ancho", 0)
        for sy in (-1, 1):
            N = escalera(bm, bma, P, x0, x1, sy * (es["separacion"] / 2 + wr / 2), wr, zb, cima, es.get("peralte") or (cima - zb), wa, es.get("alfarda_sobre", 0))
        obs.append(objeto(e["id"] + "_escalinata", bm, COL, "templo", True, {**ex("escalinata"), "peldanos": N, "z_pie": zb, "peralte_real": (cima - zb) / N}))
        if wa: obs.append(objeto(e["id"] + "_alfardas", bma, COL, "templo", True, ex("alfardas")))
        cb = m.get("cabezas")
        if cb:   # cabezas de serpiente al pie de las cuatro alfardas (fuente para la etapa VII; tamaño de las de la IVb)
            bm = bmesh.new()
            for sy in (-1, 1):
                yc = sy * (es["separacion"] / 2 + wr / 2)
                for sa in (-1, 1):
                    ya = yc + sa * (wr / 2 - wa / 2)
                    caja_P(bm, P, x0 - cb["largo"], x0, ya - cb["ancho"] / 2, ya + cb["ancho"] / 2, zb, zb + cb["alto"])
            obs.append(objeto(e["id"] + "_cabezas", bm, COL, "templo", e["sin_fuente"], ex("cabezas de serpiente al pie de las alfardas")))
            # las de los costados y de atrás, y las serpientes de la plataforma: lugar y medidas de la etapa IVb (gris)
            bm = bmesh.new(); a2, l2, hc = cb["ancho"] / 2, cb["largo"], cb["alto"]
            for sy in (-1, 1):
                caja_P(bm, P, -a2, a2, sy * by / 2, sy * (by / 2 + l2), zb, zb + hc)
                caja_P(bm, P, bx / 2, bx / 2 + l2, sy * by / 4 - a2, sy * by / 4 + a2, zb, zb + hc)
            sp = m.get("serpientes_plataforma")
            if sp and pl:
                xs = -bx / 2 - pl["frente_poniente"] + 1.2; yi = pl["escalinata_largo"] / 2 + 1
                for sy in (-1, 1):
                    caja_P(bm, P, xs - sp["cuerpo_ancho"] / 2, xs + sp["cuerpo_ancho"] / 2, sy * (yi + l2), sy * (yi + l2 + sp["cuerpo_largo"]), zb, zb + sp["cuerpo_alto"])
                    caja_P(bm, P, xs - a2, xs + a2, sy * yi, sy * (yi + l2), zb, zb + hc)
                if sp.get("cabeza_central"): caja_P(bm, P, xs - l2 / 2, xs + l2 / 2, -a2, a2, zb, zb + hc)
            obs.append(objeto(e["id"] + "_serpientes", bm, COL, "templo", True, ex("serpientes de la plataforma y cabezas laterales")))
    ca = m.get("capillas")
    if ca:  # dos capillas: sur Huitzilopochtli, norte Tláloc; muros con puerta al poniente, cornisa, techo alto y almenas (gris)
        bm = bmesh.new()
        F, Fo, A, w = ca["frente"], ca["fondo"], ca["alto"], ca.get("muro")
        for sy in (-1, 1):
            cx, cy = tx / 2 - Fo / 2 - ca.get("atras", 2), sy * ty / 4
            if not w:
                caja_local(bm, cx, cy, Fo, F, cima, cima + A, pos, rot); continue
            pa, ph, co = ca["puerta_ancho"], ca["puerta_alto"], ca["cornisa"]
            xa, xb, ya, yb = cx - Fo / 2, cx + Fo / 2, cy - F / 2, cy + F / 2
            caja_P(bm, P, xb - w, xb, ya, yb, cima, cima + A)                       # muro de atrás (oriente)
            caja_P(bm, P, xa, xb - w, ya, ya + w, cima, cima + A)                   # costados
            caja_P(bm, P, xa, xb - w, yb - w, yb, cima, cima + A)
            caja_P(bm, P, xa, xa + w, ya + w, cy - pa / 2, cima, cima + A)          # jambas
            caja_P(bm, P, xa, xa + w, cy + pa / 2, yb - w, cima, cima + A)
            caja_P(bm, P, xa, xa + w, cy - pa / 2, cy + pa / 2, cima + ph, cima + A)  # dintel
            caja_P(bm, P, xa - co, xb + co, ya - co, yb + co, cima + A, cima + A + co)   # cornisa
            zt = cima + A + co; zt2 = zt + ca["techo_alto"]
            caja_P(bm, P, xa, xb, ya, yb, zt, zt2)                                   # techo
            al = ca["almenas"]; g = al["ancho"] / 2
            nf = max(1, int((F - al["ancho"]) // al["cada"]) + 1); no = max(1, int((Fo - al["ancho"]) // al["cada"]) + 1)
            for i in range(nf):
                y = cy - (nf - 1) * al["cada"] / 2 + i * al["cada"]
                for xq in (xa, xb - g): caja_P(bm, P, xq, xq + g, y - g, y + g, zt2, zt2 + al["alto"])
            for i in range(1, no - 1):
                x = cx - (no - 1) * al["cada"] / 2 + i * al["cada"]
                for yq in (ya, yb - g): caja_P(bm, P, x - g, x + g, yq, yq + g, zt2, zt2 + al["alto"])
        obs.append(objeto(e["id"] + "_capillas", bm, COL, "templo", True, ex("capillas")))
        col_ = ca.get("color") if e["id"] == "templo_mayor" and w else None
        if col_:   # color de las capillas (etapa VII): la del sur roja; la del norte, estuco blanco con franjas verticales azules.
            # Láminas de 5 cm pegadas por fuera a muros y techo; cornisa y almenas se quedan en gris.
            g = 0.05; co = ca["cornisa"]; pa, ph = ca["puerta_ancho"], ca["puerta_alto"]
            for sy, tipo_, lado in ((-1, "pintura_roja", "sur"), (1, "estuco", "norte")):
                cx, cy = tx / 2 - Fo / 2 - ca.get("atras", 2), sy * ty / 4
                xa, xb, ya, yb = cx - Fo / 2, cx + Fo / 2, cy - F / 2, cy + F / 2
                zt = cima + A + co; zt2 = zt + ca["techo_alto"]
                caras = [(xb, xb + g, ya, yb, cima, cima + A), (xa, xb, ya - g, ya, cima, cima + A), (xa, xb, yb, yb + g, cima, cima + A),
                         (xa - g, xa, ya, cy - pa / 2, cima, cima + A), (xa - g, xa, cy + pa / 2, yb, cima, cima + A), (xa - g, xa, cy - pa / 2, cy + pa / 2, cima + ph, cima + A),
                         (xa - g, xb + g, ya - g, yb + g, zt + 0.02, zt2 - 0.02)]
                bm = bmesh.new()
                for c_ in caras: caja_P(bm, P, *c_)
                obs.append(objeto(e["id"] + "_capilla_" + lado + "_color", bm, COL, tipo_, False, ex("color de la capilla " + lado)))
                if lado == "norte":
                    bm = bmesh.new(); fa, fc = col_["franja_ancho"], col_["franja_cada"]
                    for z0_, z1_ in ((cima, cima + A), (zt + 0.02, zt2 - 0.02)):
                        k_ = 0
                        while ya + 0.5 + k_ * fc + fa <= yb - 0.3:   # caras poniente y oriente
                            y0_ = ya + 0.5 + k_ * fc; k_ += 1
                            if z0_ == cima and abs((y0_ + fa / 2) - cy) < pa / 2 + fa / 2: caja_P(bm, P, xa - 2 * g, xa - g, y0_, y0_ + fa, cima + ph, z1_)
                            else: caja_P(bm, P, xa - 2 * g, xa - g, y0_, y0_ + fa, z0_, z1_)
                            caja_P(bm, P, xb + g, xb + 2 * g, y0_, y0_ + fa, z0_, z1_)
                        k_ = 0
                        while xa + 0.5 + k_ * fc + fa <= xb - 0.3:   # costados norte y sur
                            x0_ = xa + 0.5 + k_ * fc; k_ += 1
                            caja_P(bm, P, x0_, x0_ + fa, ya - 2 * g, ya - g, z0_, z1_); caja_P(bm, P, x0_, x0_ + fa, yb + g, yb + 2 * g, z0_, z1_)
                    obs.append(objeto(e["id"] + "_capilla_norte_franjas", bm, COL, "pintura_azul", False, ex("franjas azules de la capilla norte")))
    return obs

# ---------------- Figuras para la escala humana (medidas en datos.json → figuras) ----------------
# Formas simples de los objetos del tema (todo cajas; un octágono son dos cajas, una girada 45°).
# Cada parte: (dx, dy, lx, ly, z0, z1[, giro°]) en el marco de la pieza (x al frente).
def _oct(dx, dy, d, z0, z1): return [(dx, dy, d * 0.92, d * 0.92, z0, z1), (dx, dy, d * 0.92, d * 0.92, z0, z1, 45)]
def _monton(dx, dy, d, z0, alto): return _oct(dx, dy, d, z0, z0 + alto * 0.4) + _oct(dx, dy, d * 0.68, z0 + alto * 0.4, z0 + alto * 0.75) + _oct(dx, dy, d * 0.34, z0 + alto * 0.75, z0 + alto)
FORMAS = {
    "olla":   _oct(0, 0, 0.36, 0, 0.26) + _oct(0, 0, 0.2, 0.26, 0.33) + _oct(0, 0, 0.27, 0.33, 0.36),            # panza, cuello y boca
    "maiz":   _monton(0, 0, 0.7, 0, 0.3),                                                                        # montón de grano
    "cacao":  _oct(0, 0, 0.44, 0, 0.3) + _oct(0, 0, 0.5, 0.3, 0.33) + _monton(0, 0, 0.4, 0.33, 0.12),            # cesto colmado
    "cesto":  _oct(0, 0, 0.42, 0, 0.34) + _oct(0, 0, 0.48, 0.34, 0.38),                                          # cesto con su borde
    "mantas": [(0, 0, 0.62, 0.46, 0, 0.06), (0.01, 0.01, 0.58, 0.44, 0.06, 0.12), (0, -0.01, 0.62, 0.46, 0.12, 0.18), (0.01, 0, 0.58, 0.44, 0.18, 0.24), (0, 0, 0.62, 0.46, 0.24, 0.3)],   # mantas dobladas, apiladas
    "estera": [(0, -0.2, 1.3, 0.18, 0, 0.18), (0, 0.0, 1.3, 0.18, 0, 0.18), (0, 0.2, 1.3, 0.18, 0, 0.18), (0, -0.1, 1.3, 0.18, 0.18, 0.36), (0, 0.1, 1.3, 0.18, 0.18, 0.36)],               # esteras (petates) enrolladas
    "petate": [(0, 0, 1.8, 1.2, 0, 0.03)],                                                                        # petate tendido
    # metate: losa inclinada (dos escalones) sobre tres patas, con su mano encima
    "metate": [(-0.2, 0, 0.08, 0.26, 0, 0.13), (0.2, 0.1, 0.07, 0.07, 0, 0.08), (0.2, -0.1, 0.07, 0.07, 0, 0.08), (-0.13, 0, 0.28, 0.32, 0.12, 0.19), (0.14, 0, 0.28, 0.32, 0.08, 0.15), (-0.02, 0, 0.08, 0.38, 0.19, 0.25)],
    # comal: disco sobre tres piedras
    "comal":  [(0.22, 0, 0.16, 0.16, 0, 0.17), (-0.11, 0.19, 0.16, 0.16, 0, 0.17), (-0.11, -0.19, 0.16, 0.16, 0, 0.17)] + _oct(0, 0, 0.66, 0.17, 0.2),
    # leña: palos apilados contra la barda (tres abajo, dos en medio, uno arriba)
    "lena":   [(0, -0.2, 1.1, 0.12, 0, 0.12), (0.03, 0, 1.0, 0.12, 0, 0.12), (-0.02, 0.2, 1.1, 0.12, 0, 0.12), (0, -0.1, 1.05, 0.12, 0.12, 0.24), (0.02, 0.1, 0.95, 0.12, 0.12, 0.24), (0, 0, 1.0, 0.12, 0.24, 0.36)],
}
TIPO_FORMA = {"petate": "puesto", "metate": "objeto", "comal": "objeto", "lena": "objeto"}   # las demás son «mercancia»

def repetir(nombre, tipo, gris, X, Y, Z, R, partes, extra):
    """Las mismas partes repetidas en cada punto (X, Y, Z, rumbo R°), en una sola malla."""
    X, Y, Z, R = (np.asarray(a, dtype=np.float64) for a in (X, Y, Z, R))
    cr, sr = np.cos(np.radians(R)), np.sin(np.radians(R))
    return mallas_cajas(nombre, COL, tipo, gris,
                        np.concatenate([X + p[0] * cr - p[1] * sr for p in partes]), np.concatenate([Y + p[0] * sr + p[1] * cr for p in partes]),
                        np.concatenate([np.full(len(X), p[2]) for p in partes]), np.concatenate([np.full(len(X), p[3]) for p in partes]),
                        np.concatenate([Z + p[4] for p in partes]), np.concatenate([Z + p[5] for p in partes]),
                        np.concatenate([R + (p[6] if len(p) > 6 else 0) for p in partes]), extra)

def figuras(nombre, clase, pts, gris, extra):
    """pts: [x, y, z, rumbo°]. Figuras de cajas, pero con cuerpo: dos piernas, torso, brazos, cuello y cabeza.
    persona: de pie; cargador: inclinado, con la carga a la espalda; sentado: en el suelo; comerciante: sentado ante su
    petate con mercancía; canoa: casco con puntas, dos personas sentadas y un remo; remero: canoa con un remero de pie en
    la popa, su remo y un bulto. Cada cosa sale con su tipo (persona, canoa, mercancia, puesto, objeto) para la guía.
    Las demás clases son objetos sueltos de FORMAS (olla, cesto, metate…)."""
    F = D["figuras"]; pts = np.asarray(pts, dtype=np.float64).reshape(-1, 4)
    X, Y, Z, R = pts.T
    ex = {**extra, "clase": clase}
    cajas = lambda nom, tipo, partes: repetir(nom, tipo, gris, X, Y, Z, R, partes, ex)
    if clase in FORMAS: return [cajas(nombre, TIPO_FORMA.get(clase, "mercancia"), FORMAS[clase])]
    p = F["persona"]; h, a, fo, cab = p["alto"], p["ancho"], p["fondo"], p["cabeza"]
    br = a * 0.4 + 0.075   # a qué distancia del eje va cada brazo
    def persona(dx=0, dy=0, dz=0):
        return [(dx, dy - a * 0.2, fo * 0.8, a * 0.3, dz, dz + 0.48 * h), (dx, dy + a * 0.2, fo * 0.8, a * 0.3, dz, dz + 0.48 * h),      # piernas
                (dx, dy, fo, a * 0.8, dz + 0.48 * h, dz + h - cab - 0.08),                                                            # torso
                (dx, dy - br, 0.11, 0.11, dz + 0.45 * h, dz + h - cab - 0.1), (dx, dy + br, 0.11, 0.11, dz + 0.45 * h, dz + h - cab - 0.1),   # brazos
                (dx, dy, 0.1, 0.1, dz + h - cab - 0.08, dz + h - cab), (dx, dy, cab, cab, dz + h - cab, dz + h)]                       # cuello y cabeza
    if clase == "persona": return [cajas(nombre, "persona", persona())]
    if clase == "cargador":   # el cuerpo se va hacia adelante por tramos y la carga queda sobre la espalda, con los brazos al frente
        c = F["carga"]; i = 0.13
        cuerpo = [(0, -a * 0.2, fo * 0.8, a * 0.3, 0, 0.48 * h), (0, a * 0.2, fo * 0.8, a * 0.3, 0, 0.48 * h),
                  (i, 0, fo, a * 0.8, 0.48 * h, 0.66 * h), (2 * i, 0, fo, a * 0.8, 0.66 * h, h - cab - 0.12),
                  (2 * i + 0.14, -br, 0.3, 0.1, 0.6 * h, 0.6 * h + 0.1), (2 * i + 0.14, br, 0.3, 0.1, 0.6 * h, 0.6 * h + 0.1),
                  (2.9 * i, 0, 0.1, 0.1, h - cab - 0.2, h - cab - 0.12), (3.2 * i, 0, cab, cab, h - cab - 0.14, h - 0.14)]
        carga = [(i - (fo + c["fondo"]) / 2, 0, c["fondo"], c["ancho"], c["a_la_altura"], c["a_la_altura"] + c["alto"])]
        return [cajas(nombre, "persona", cuerpo), cajas(nombre + "_carga", "mercancia", carga)]
    def sentado(dx=0, dy=0, dz=0):   # sentado en el suelo: piernas al frente, torso, antebrazos sobre las piernas, cuello y cabeza
        return [(dx + 0.27, dy - 0.11, 0.5, 0.15, dz, dz + 0.15), (dx + 0.27, dy + 0.11, 0.5, 0.15, dz, dz + 0.15),
                (dx, dy, fo, a * 0.8, dz, dz + 0.62),
                (dx + 0.14, dy - br, 0.32, 0.1, dz + 0.3, dz + 0.4), (dx + 0.14, dy + br, 0.32, 0.1, dz + 0.3, dz + 0.4),
                (dx, dy, 0.1, 0.1, dz + 0.62, dz + 0.7), (dx + 0.02, dy, cab, cab, dz + 0.7, dz + 0.7 + cab)]
    if clase == "sentado": return [cajas(nombre, "persona", sentado())]
    if clase == "comerciante":   # sentado ante su petate, con tres bultos de mercancía
        mov = lambda partes, dx, dy: [(q[0] + dx, q[1] + dy, *q[2:]) for q in partes]
        sube = lambda partes: [(q[0], q[1], q[2], q[3], q[4] + 0.03, q[5] + 0.03, *q[6:]) for q in partes]
        return [cajas(nombre, "persona", sentado()), cajas(nombre + "_puesto", "puesto", [(1.0, 0, 0.9, 1.1, 0, 0.03)]),
                cajas(nombre + "_mercancia", "mercancia", sube(mov(FORMAS["olla"], 0.8, -0.3) + mov(FORMAS["cesto"], 1.05, 0.25) + mov(FORMAS["olla"], 1.25, -0.2)))]
    c = F["canoa"]; L, w, hc, pu = c["largo"], c["ancho"], c["alto"], c["punta"]
    casco = [(0, 0, L - 2 * pu, w, -0.12, hc - 0.12), (L / 2 - pu / 2, 0, pu, w * 0.5, -0.05, hc - 0.05), (-L / 2 + pu / 2, 0, pu, w * 0.5, -0.05, hc - 0.05)]
    if clase == "remero":   # de pie en la popa, un poco inclinado, con los brazos hacia el remo; adelante, un bulto
        xr = -L / 2 + pu + 0.45; yr = -(w / 2 + 0.12)
        gente = [(xr, -a * 0.2, fo * 0.8, a * 0.3, 0.02, 0.02 + 0.48 * h), (xr, a * 0.2, fo * 0.8, a * 0.3, 0.02, 0.02 + 0.48 * h),
                 (xr + 0.08, 0, fo, a * 0.8, 0.02 + 0.48 * h, 0.02 + h - cab - 0.1),
                 (xr + 0.2, -br - 0.04, 0.3, 0.1, 0.62 * h, 0.62 * h + 0.1), (xr + 0.2, br - 0.3, 0.1, 0.36, 0.72 * h, 0.72 * h + 0.1),
                 (xr + 0.14, 0, 0.1, 0.1, 0.02 + h - cab - 0.1, 0.02 + h - cab - 0.03), (xr + 0.18, 0, cab, cab, 0.02 + h - cab - 0.04, 0.02 + h - 0.04)]
        remo = [(xr + 0.3, yr, 0.06, 0.06, -0.35, 1.45), (xr + 0.3, yr, 0.08, 0.2, -0.6, -0.35)]
        return [cajas(nombre, "canoa", casco), cajas(nombre + "_gente", "persona", gente), cajas(nombre + "_remo", "objeto", remo),
                cajas(nombre + "_carga", "mercancia", [(L / 4, 0, 0.7, w * 0.7, 0.02, 0.42)])]
    gente = []
    for i in range(c["personas"]): gente += sentado(-L / 4 + i * L / 2 / max(1, c["personas"] - 1) - 0.2, 0, 0.05)
    remo = [(0.1, w / 2 + 0.1, 1.5, 0.07, hc - 0.02, hc + 0.03), (0.95, w / 2 + 0.1, 0.4, 0.18, hc - 0.02, hc + 0.02)]   # remo tendido en la borda
    return [cajas(nombre, "canoa", casco), cajas(nombre + "_gente", "persona", gente), cajas(nombre + "_remo", "objeto", remo)]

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

def surcos_y_arboles(nombre, k, cu, cv, largo_v, A, alto, rot, extra, gris_arbol=True):
    """Sobre tiras de chinampa (centros cu, cv en el marco girado «rot»; largo a lo largo de v): camellones de
    cultivo a lo largo de cada tira y un ahuejote en la punta de una de cada «cada_tiras»."""
    c, s = math.cos(math.radians(rot)), math.sin(math.radians(rot)); obs = []
    cu, cv, largo_v = np.asarray(cu, dtype=np.float64), np.asarray(cv, dtype=np.float64), np.asarray(largo_v, dtype=np.float64)
    su = k.get("surcos")
    if su and len(cu):
        n = su["por_tira"]; off = (np.arange(n) - (n - 1) / 2) * (A / n)
        U = (cu[:, None] + off[None]).ravel(); V = np.repeat(cv, n); LV = np.repeat(largo_v - 0.6, n)
        obs.append(mallas_cajas(nombre + "_surcos", COL, "cultivo", False, U * c - V * s, U * s + V * c, np.full(len(U), su["ancho"]), LV, alto, alto + su["alto"], rot, {**extra, "parte": "surcos"}))
    ar = k.get("arboles")
    if ar and len(cu):
        sel = np.arange(len(cu)) % ar["cada_tiras"] == 0
        U = cu[sel]; V = cv[sel] - largo_v[sel] / 2 + ar["copa"] / 2
        x, y = U * c - V * s, U * s + V * c; n = len(x)
        # tronco y copa; con «copa_base» la copa va en dos tramos (ancha abajo, angosta arriba)
        zc = alto + ar["tronco_alto"]; zm = zc + (ar["alto"] - ar["tronco_alto"]) * ar.get("copa_base_hasta", 0); cb = ar.get("copa_base", ar["copa"])
        tramos = [(ar["tronco"], alto, zc), (cb, zc, zm), (ar["copa"], zm, alto + ar["alto"])] if zm > zc else [(ar["tronco"], alto, zc), (ar["copa"], zc, alto + ar["alto"])]
        k_ = len(tramos); lado_ = np.concatenate([np.full(n, t_[0]) for t_ in tramos])
        obs.append(mallas_cajas(nombre + "_arboles", COL, "arbol", gris_arbol, np.tile(x, k_), np.tile(y, k_), lado_, lado_,
                                np.concatenate([np.full(n, t_[1]) for t_ in tramos]), np.concatenate([np.full(n, t_[2]) for t_ in tramos]), rot, {**extra, "parte": "ahuejotes"}))
    return obs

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
    eo, ns = [], []   # tiras E-O y N-S (centros), para los surcos y los árboles
    for i in range(nx):
        for j in range(ny):
            qx, qy = x0 + i * cuadro, y0 + j * cuadro
            if qy < ym + cp / 2 and qy + cuadro > ym - cp / 2: continue  # el canal principal E-O
            for k in range(tiras):
                off = cw / 2 + k * (A + cw) + A / 2
                if (i + j) % 2 == 0:   # tiras E-O
                    caja_local(bm, qx + cuadro / 2, qy + off, L, A, FONDO, m["z"] + m["alto"]); eo.append((qx + cuadro / 2, qy + off))
                else:                  # tiras N-S
                    caja_local(bm, qx + off, qy + cuadro / 2, A, L, FONDO, m["z"] + m["alto"]); ns.append((qx + off, qy + cuadro / 2))
    obs = [objeto(e["id"], bm, COL, "chinampa", e["sin_fuente"], extra)]
    al = m["z"] + m["alto"]
    if ns: obs += surcos_y_arboles(e["id"] + "_ns", m, [p[0] for p in ns], [p[1] for p in ns], np.full(len(ns), L), A, al, 0, extra)
    if eo:   # las E-O: el mismo constructor en un marco girado 90° (u = y, v = −x)
        obs += surcos_y_arboles(e["id"] + "_eo", m, [p[1] for p in eo], [-p[0] for p in eo], np.full(len(eo), L), A, al, 90, extra)
    return obs

# ---------------- Barrios: patrón urbano repetido sobre un polígono (vectorizado con numpy) ----------------
# Retícula girada «orientacion_grados» con origen en el centro del Templo Mayor (todas las zonas comparten
# la misma retícula). Manzanas de nu × nv lotes; entre manzanas, una franja de calle y una de canal.
# Un lote entra si sus cuatro esquinas caen dentro de la zona y fuera de lo excluido.
import numpy as np

def mallas_cajas(nombre, col, tipo, gris, cx, cy, lx, ly, z0, z1, rot, extra=None):
    """Muchas cajas en una sola malla. cx, cy, lx, ly: arreglos; z0, z1: número o arreglo; rot en grados."""
    cx, cy, lx, ly = (np.asarray(a, dtype=np.float64) for a in (cx, cy, lx, ly))
    n = len(cx)
    me = bpy.data.meshes.new(nombre)
    if n:
        rr = np.radians(np.broadcast_to(np.asarray(rot, dtype=np.float64), (n,)))   # un giro para todas o uno por caja
        c, s = np.cos(rr)[:, None], np.sin(rr)[:, None]
        du = np.array([-.5, .5, .5, -.5]); dv = np.array([-.5, -.5, .5, .5])
        u, v = lx[:, None] * du, ly[:, None] * dv
        X, Y = cx[:, None] + u * c - v * s, cy[:, None] + u * s + v * c
        Z0 = np.broadcast_to(np.asarray(z0, dtype=np.float64), (n,))[:, None].repeat(4, 1)
        Z1 = np.broadcast_to(np.asarray(z1, dtype=np.float64), (n,))[:, None].repeat(4, 1)
        V = np.concatenate([np.stack([X, Y, Z0], -1), np.stack([X, Y, Z1], -1)], 1).reshape(-1, 3)
        caras = np.array([(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)])
        F = (caras[None] + 8 * np.arange(n)[:, None, None]).reshape(-1)
        me.vertices.add(len(V)); me.vertices.foreach_set("co", V.astype(np.float32).ravel())
        me.loops.add(len(F)); me.loops.foreach_set("vertex_index", F.astype(np.int32))
        me.polygons.add(6 * n)
        me.polygons.foreach_set("loop_start", (np.arange(6 * n) * 4).astype(np.int32))
        me.polygons.foreach_set("loop_total", np.full(6 * n, 4, dtype=np.int32))
        me.update(); me.validate()
    ob = bpy.data.objects.new(nombre, me); col.objects.link(ob)
    ob["tipo"] = tipo; ob["gris"] = bool(gris)
    for k, v_ in (extra or {}).items(): ob[k] = v_
    return ob

def mallas_techos(nombre, col, tipo, gris, cx, cy, lx, ly, z0, z1, rot, alero=0.0, extra=None):
    """Muchos techos a dos aguas en una sola malla: la cumbrera corre a lo largo de lx, a la altura z1; el alero sale del muro."""
    cx, cy, lx, ly = (np.asarray(a, dtype=np.float64) for a in (cx, cy, lx, ly)); n = len(cx)
    me = bpy.data.meshes.new(nombre)
    if n:
        rr = np.radians(np.broadcast_to(np.asarray(rot, dtype=np.float64), (n,))); c, s = np.cos(rr)[:, None], np.sin(rr)[:, None]
        hx, hy = (lx / 2 + alero)[:, None], (ly / 2 + alero)[:, None]
        u = hx * np.array([-1, 1, 1, -1, -1, 1]); v = hy * np.array([-1, -1, 1, 1, 0, 0])
        Z = np.concatenate([np.full((n, 4), 1.0) * np.broadcast_to(np.asarray(z0, dtype=np.float64), (n,))[:, None], np.full((n, 2), float(z1))], 1)
        V = np.stack([cx[:, None] + u * c - v * s, cy[:, None] + u * s + v * c, Z], -1).reshape(-1, 3)
        caras = [(0, 1, 5, 4), (2, 3, 4, 5), (3, 0, 4), (1, 2, 5), (3, 2, 1, 0)]   # dos aguas, dos hastiales y la base
        F = np.concatenate([np.array(f)[None] + 6 * np.arange(n)[:, None] for f in caras], 1).reshape(-1)
        tot = np.tile(np.array([len(f) for f in caras], dtype=np.int32), n)
        me.vertices.add(len(V)); me.vertices.foreach_set("co", V.astype(np.float32).ravel())
        me.loops.add(len(F)); me.loops.foreach_set("vertex_index", F.astype(np.int32))
        me.polygons.add(len(tot))
        me.polygons.foreach_set("loop_start", (np.cumsum(tot) - tot).astype(np.int32)); me.polygons.foreach_set("loop_total", tot)
        me.update(); me.validate()
    ob = bpy.data.objects.new(nombre, me); col.objects.link(ob)
    ob["tipo"] = tipo; ob["gris"] = bool(gris)
    for k, v_ in (extra or {}).items(): ob[k] = v_
    return ob

CORTES_CANAL = []   # por barrio: (x, y, lx, ly, rot) de cada corrida de canal hundido; se cortan de la isla después de armar todo

def unir_tramos(a, b, la, lb):
    """Une en corridas los tramos contiguos. a: coordenada fija (se agrupa por ella); b: centro a lo largo; la: ancho;
    lb: largo. Devuelve (a, b, la, lb) de cada corrida."""
    orden = np.lexsort((b, np.round(a, 3))); a, b, la, lb = a[orden], b[orden], la[orden], lb[orden]
    sal = []; i = 0; n = len(a)
    while i < n:
        ini, fin = b[i] - lb[i] / 2, b[i] + lb[i] / 2; j = i + 1
        while j < n and abs(a[j] - a[i]) < 1e-3 and abs((b[j] - lb[j] / 2) - fin) < 1e-3:
            fin = b[j] + lb[j] / 2; j += 1
        sal.append((a[i], (ini + fin) / 2, la[i], fin - ini)); i = j
    return np.array(sal, dtype=np.float64).reshape(-1, 4).T

def dentro(px, py, pol):   # punto en polígono (rayos), vectorizado
    pol = np.asarray(pol, dtype=np.float64); x0, y0 = pol[:, 0], pol[:, 1]; x1, y1 = np.roll(x0, -1), np.roll(y0, -1)
    r = np.zeros(px.shape, dtype=bool)
    for a, b, c_, d in zip(x0, y0, x1, y1):
        cruza = ((b > py) != (d > py)) & (px < (c_ - a) * (py - b) / ((d - b) if d != b else 1e-12) + a)
        r ^= cruza
    return r

def lejos_de(px, py, linea, margen):   # True si el punto está a más de «margen» de la polilínea
    ok = np.ones(px.shape, dtype=bool)
    for (ax, ay), (bx, by) in zip(linea[:-1], linea[1:]):
        dx, dy = bx - ax, by - ay; L2 = dx * dx + dy * dy or 1e-12
        t = np.clip(((px - ax) * dx + (py - ay) * dy) / L2, 0, 1)
        ok &= np.hypot(px - (ax + t * dx), py - (ay + t * dy)) > margen
    return ok

def libre(px, py, m, holgura=0.0):
    ok = dentro(px, py, m["zona"])
    ex = m.get("excluir", {})
    for pol in ex.get("poligonos", []): ok &= ~dentro(px, py, pol)
    for l in ex.get("lineas", []): ok &= lejos_de(px, py, l["linea"], l["ancho"] / 2 + holgura)
    return ok

def patron_urbano(e, extra):
    m = e["medidas"]; rot = m["orientacion_grados"]; c, s = math.cos(math.radians(rot)), math.sin(math.radians(rot))
    a_mundo = lambda u, v: (u * c - v * s, u * s + v * c)
    lu, lv = m["lote"]; nu, nv = m["manzana"]
    su, sv = m["entre_manzanas_u"], m["entre_manzanas_v"]   # franjas N-S (entre columnas) y E-O (entre filas)
    au, av = su["calle"] + su["canal"], sv["calle"] + sv["canal"]
    Pu, Pv = nu * lu + au, nv * lv + av
    zona = np.asarray(m["zona"]); U = zona[:, 0] * c + zona[:, 1] * s; Vv = -zona[:, 0] * s + zona[:, 1] * c
    ou = m.get("origen_u", 0.0) % Pu; U = U - ou   # «origen_u»: la retícula se cuenta desde ahí (si no, desde 0)
    iu = np.arange(math.floor(U.min() / Pu) - 1, math.ceil(U.max() / Pu) + 1)
    iv = np.arange(math.floor(Vv.min() / Pv) - 1, math.ceil(Vv.max() / Pv) + 1)
    # lotes
    BU, BV, KU, KV = np.meshgrid(iu, iv, np.arange(nu), np.arange(nv), indexing="ij")
    u = (BU * Pu + au + (KU + 0.5) * lu).ravel() + ou; v = (BV * Pv + av + (KV + 0.5) * lv).ravel()
    ok = np.ones(u.shape, dtype=bool)
    for du_, dv_ in ((-.5, -.5), (.5, -.5), (.5, .5), (-.5, .5), (0, 0)):
        x, y = a_mundo(u + du_ * lu, v + dv_ * lv); ok &= libre(x, y, m)
    u, v = u[ok], v[ok]
    obs = []
    z = m["z"]
    gris_de = lambda parte: bool(e["sin_fuente"] or parte in m.get("partes_sin_fuente", []))
    if m["contenido"] == "casa":
        k = m["casa"]; cr, al, ret = k["crujia"], k["alto"], k.get("retiro", 0)
        wu, wv = lu - 2 * ret, lv - 2 * ret
        todos_u, todos_v = u, v   # la barda, las calles y los canales son de todos los solares
        jc = k.get("jacales")
        if jc and len(u):   # lejos del centro, jacales en lugar de casas de azotea
            x, y = a_mundo(u, v); d = np.hypot(x - jc["centro"][0], y - jc["centro"][1])
            rng = np.random.default_rng(1521 + len(u))
            es = rng.random(len(u)) < np.clip((d - jc["desde"]) / (jc["todos_desde"] - jc["desde"]), 0, 1)
            uj, vj = u[es], v[es]; u, v = u[~es], v[~es]
            cuantos = rng.choice(jc["por_solar"], size=len(uj))
            lugar = np.argsort(rng.random((len(uj), 4)), axis=1)   # en qué cuarto del solar va cada jacal
            ju, jv, jr = [], [], []
            for j in range(max(jc["por_solar"])):
                sel = cuantos > j; q = lugar[sel, j]
                ju.append(uj[sel] + np.where(q % 2 == 0, -1, 1) * wu / 4); jv.append(vj[sel] + np.where(q < 2, -1, 1) * wv / 4)
                jr.append(rot + 90.0 * rng.integers(0, 2, size=int(sel.sum())))
            ju, jv, jr = np.concatenate(ju), np.concatenate(jv), np.concatenate(jr)
            x, y = a_mundo(ju, jv); nj = len(ju)
            obs.append(mallas_cajas(e["id"] + "_jacales", COL, "casa", gris_de("jacales"), x, y, np.full(nj, jc["frente"]), np.full(nj, jc["fondo"]), z, z + jc["muro"], jr, {**extra, "parte": "jacales"}))
            obs.append(mallas_techos(e["id"] + "_jacales_techo", COL, "casa", gris_de("jacales"), x, y, np.full(nj, jc["frente"]), np.full(nj, jc["fondo"]), z + jc["muro"], z + jc["cumbrera"], jr, jc["alero"], {**extra, "parte": "jacales"}))
        if k.get("patio", True):   # crujías alrededor de un patio: norte, sur (enteras), oriente y poniente
            cu = np.concatenate([u, u, u + wu / 2 - cr / 2, u - wu / 2 + cr / 2])
            cv = np.concatenate([v + wv / 2 - cr / 2, v - wv / 2 + cr / 2, v, v])
            lx = np.concatenate([np.full(len(u), wu)] * 2 + [np.full(len(u), cr)] * 2)
            ly = np.concatenate([np.full(len(u), cr)] * 2 + [np.full(len(u), wv - 2 * cr)] * 2)
            if k.get("crujias"):   # cada solar con 2, 3 o 4 crujías, al azar con semilla fija
                rng = np.random.default_rng(1519 + len(u))
                cuantas = rng.choice(k["crujias"], size=len(u))
                orden = np.argsort(np.argsort(rng.random((len(u), 4)), axis=1), axis=1)   # lugar de cada crujía en el sorteo
                deja = (orden < cuantas[:, None]).T.ravel()                                  # mismo orden que cu: norte, sur, oriente, poniente
                cu, cv, lx, ly = cu[deja], cv[deja], lx[deja], ly[deja]
            pt = k.get("puerta")
            if pt:   # una puerta por crujía, en la cara que da al patio (gris oscuro: su tamaño no tiene fuente)
                esEO = lx < ly
                # la cara al patio: en norte/sur, hacia el centro del solar en v; en oriente/poniente, en u
                cen_u = np.concatenate([u, u, u, u]); cen_v = np.concatenate([v, v, v, v])
                if k.get("crujias"): cen_u, cen_v = cen_u[deja], cen_v[deja]
                su_ = np.sign(cen_u - cu); sv_ = np.sign(cen_v - cv)
                pu_ = np.where(esEO, cu + su_ * (cr / 2 + 0.03), cu); pv_ = np.where(esEO, cv, cv + sv_ * (cr / 2 + 0.03))
                x, y = a_mundo(pu_, pv_)
                obs.append(mallas_cajas(e["id"] + "_puertas", COL, "hueco", False, x, y, np.where(esEO, 0.08, pt["ancho"]), np.where(esEO, pt["ancho"], 0.08), z, z + pt["alto"], rot, {**extra, "parte": "puertas"}))
            bd = k.get("barda")
            if bd:   # barda del solar
                u, v, u_, v_ = todos_u, todos_v, u, v
                b = bd["ancho"]; x, y = a_mundo(np.concatenate([u, u, u + wu / 2 - b / 2, u - wu / 2 + b / 2]), np.concatenate([v + wv / 2 - b / 2, v - wv / 2 + b / 2, v, v]))
                obs.append(mallas_cajas(e["id"] + "_bardas", COL, "casa", gris_de("casas"), x, y, np.concatenate([np.full(len(u), wu)] * 2 + [np.full(len(u), b)] * 2),
                                        np.concatenate([np.full(len(u), b)] * 2 + [np.full(len(u), wv)] * 2), z, z + bd["alto"], rot, {**extra, "parte": "bardas"}))
                u, v = u_, v_
        else:
            cu, cv, lx, ly = u, v, np.full(len(u), wu), np.full(len(u), wv)
        x, y = a_mundo(cu, cv)
        obs.append(mallas_cajas(e["id"], COL, k.get("tipo", "casa"), gris_de("casas"), x, y, lx, ly, z, z + al, rot, extra))
        gen = k.get("generos")
        if gen and len(u):   # puestos del mercado: sobre cada petate, mercancía del género de su pasillo y su vendedor sentado
            bv_ = np.floor((v - av) / Pv); kv_ = np.floor(((v - av) - bv_ * Pv) / lv)     # fila de la manzana: 0 da al pasillo de abajo (−v)
            pasillo = (bv_ + kv_).astype(int); cara = np.where(kv_ < 0.5, -1.0, 1.0)    # hacia dónde mira el puesto (en v)
            rumbo = rot + 90.0 * cara
            for gi, g in enumerate(gen):
                s_ = (pasillo % len(gen)) == gi
                if not s_.any(): continue
                for j, du_ in enumerate((-wu * 0.3, 0.0, wu * 0.3)):
                    xg, yg = a_mundo(u[s_] + du_, v[s_] + cara[s_] * (wv * 0.18 + 0.12 * (j % 2)))
                    obs.append(repetir("%s_%s_%d" % (e["id"], g, j), TIPO_FORMA.get(g, "mercancia"), True, xg, yg, np.full(len(xg), z + al), rumbo[s_], FORMAS[g], {**extra, "parte": "mercancia", "genero": g}))
            xv, yv = a_mundo(u, v - cara * (wv / 2 - 0.4))
            obs += figuras(e["id"] + "_vendedores", "sentado", np.stack([xv, yv, np.full(len(xv), z + al), rumbo], 1), True, {**extra, "parte": "vendedores"})
        u, v = todos_u, todos_v
    else:   # chinampas: tiras a lo largo de v, separadas por canalitos; casa opcional en el extremo norte
        k = m["chinampa"]; A, cw, al = k["ancho"], k["canal"], k["alto"]
        casa = k.get("casa"); fondo = casa["fondo"] if casa else 0
        n_t = max(1, int((lu + cw) // (A + cw)))
        off = (np.arange(n_t) - (n_t - 1) / 2) * (A + cw)
        cu = (u[:, None] + off[None]).ravel(); cv = np.repeat(v - fondo / 2, n_t)
        x, y = a_mundo(cu, cv)
        obs.append(mallas_cajas(e["id"], COL, "chinampa", gris_de("chinampas"), x, y, np.full(len(cu), A), np.full(len(cu), lv - fondo - cw), FONDO, al, rot, extra))
        if casa:
            x, y = a_mundo(u, v + lv / 2 - fondo / 2)
            obs.append(mallas_cajas(e["id"] + "_solar", COL, "isla", gris_de("solares"), x, y, np.full(len(u), lu), np.full(len(u), fondo), FONDO, z, rot, {**extra, "parte": "solar"}))
            x, y = a_mundo(u, v + lv / 2 - fondo / 2)
            obs.append(mallas_cajas(e["id"] + "_casas", COL, "casa", gris_de("casas"), x, y, np.full(len(u), casa["frente"]), np.full(len(u), casa["fondo_casa"]), z, z + casa["alto"], rot, {**extra, "parte": "casas"}))
        obs += surcos_y_arboles(e["id"], k, cu, cv, np.full(len(cu), lv - fondo - cw), A, al, rot, extra)
        cada = m.get("canoas_cada")
        if cada and au > 0 and len(u):   # canoas en el canal entre grupos de chinampas
            sel = np.arange(len(u)) % cada == 0
            x, y = a_mundo(u[sel] - lu / 2 - au / 2, v[sel])
            obs += figuras(e["id"] + "_canoas", "canoa", np.stack([x, y, np.zeros(len(x)), np.full(len(x), rot + 90.0)], 1), True, {**extra, "parte": "canoas"})
    # franjas entre manzanas (calle y canal), en trozos que se quedan solo donde hay lugar
    if m["contenido"] == "casa":
        bloques = set(zip(np.floor((u - ou - au) / Pu).astype(int), np.floor((v - av) / Pv).astype(int)))
        piezas = {"calle": ([], [], [], []), "canal": ([], [], [], [])}
        for bu, bv in bloques:
            u0, v0 = bu * Pu + ou, bv * Pv
            # franja N-S al poniente de la manzana: [canal][calle]; franja E-O al sur: [canal][calle]
            for tipo_, ancho_, desde in (("canal", su["canal"], 0), ("calle", su["calle"], su["canal"])):
                if ancho_ > 0:
                    for j in range(nv):
                        p = piezas[tipo_]; p[0].append(u0 + desde + ancho_ / 2); p[1].append(v0 + av + (j + .5) * lv); p[2].append(ancho_); p[3].append(lv)
                    p = piezas[tipo_]; p[0].append(u0 + desde + ancho_ / 2); p[1].append(v0 + av / 2); p[2].append(ancho_); p[3].append(av)
            for tipo_, ancho_, desde in (("canal", sv["canal"], 0), ("calle", sv["calle"], sv["canal"])):
                if ancho_ > 0:
                    for i in range(nu):
                        p = piezas[tipo_]; p[0].append(u0 + au + (i + .5) * lu); p[1].append(v0 + desde + ancho_ / 2); p[2].append(lu); p[3].append(ancho_)
        for tipo_, (pu, pv, plx, ply) in piezas.items():
            pu, pv, plx, ply = map(np.array, (pu, pv, plx, ply))
            if not len(pu): continue
            x, y = a_mundo(pu, pv); ok = libre(x, y, m)
            dz = 0.03 if tipo_ == "canal" else 0.02
            za, zb = z, z + dz
            if tipo_ == "canal" and m.get("canal_hundido"):   # el canal corta la isla: su agua queda al nivel del lago
                za, zb = FONDO, m["canal_hundido"]["z_agua"]; dz = zb - z
                # lo que se corta de la isla: corridas largas que no se tocan entre sí (los canales E-O paran 2 cm antes
                # del canal N-S al que llegan), para que el corte sea un sólido limpio
                ns = ok & (ply > plx); eo = ok & ~(ply > plx)
                a1, b1, la1, lb1 = unir_tramos(pu[ns], pv[ns], plx[ns], ply[ns]); x1, y1 = a_mundo(a1, b1)
                a2, b2, la2, lb2 = unir_tramos(pv[eo], pu[eo], ply[eo], plx[eo]); x2, y2 = a_mundo(b2, a2)
                CORTES_CANAL.append((np.concatenate([x1, x2]), np.concatenate([y1, y2]), np.concatenate([la1, lb2 - 0.04]), np.concatenate([lb1, la2]), rot))
            obs.append(mallas_cajas(e["id"] + "_" + tipo_ + "s", COL, tipo_, gris_de(tipo_ + "s"),
                                    x[ok], y[ok], plx[ok], ply[ok], za, zb, rot, {**extra, "parte": tipo_ + "s"}))
            cada = m.get("canoas_cada" if tipo_ == "canal" else "personas_cada")
            if cada:   # canoas en los canales y gente en las calles, una cada tantos tramos
                sel = np.flatnonzero(ok)[::cada]
                giro = np.where(ply[sel] > plx[sel], 90.0, 0.0) + rot + (np.arange(len(sel)) % 2) * 180.0
                pts = np.stack([x[sel], y[sel], np.full(len(sel), z + dz), giro], 1)
                obs += figuras(e["id"] + ("_canoas" if tipo_ == "canal" else "_gente"), "canoa" if tipo_ == "canal" else "persona", pts, True, {**extra, "parte": "canoas" if tipo_ == "canal" else "personas"})
        pu = m.get("puentes")
        if pu and su["canal"] > 0 and sv["calle"] > 0:   # puente de vigas donde la calle E-O cruza el canal N-S
            bl = np.array(sorted(bloques), dtype=np.float64)
            x, y = a_mundo(bl[:, 0] * Pu + ou + su["canal"] / 2, bl[:, 1] * Pv + sv["canal"] + sv["calle"] / 2); ok = libre(x, y, m)
            obs.append(mallas_cajas(e["id"] + "_puentes", COL, "puente", gris_de("puentes"), x[ok], y[ok], np.full(int(ok.sum()), su["canal"] + 0.8), np.full(int(ok.sum()), sv["calle"]),
                                    z + 0.03, z + pu["grueso"], rot, {**extra, "parte": "puentes"}))
    print("BARRIO", e["id"], len(u), "lotes;", ", ".join("%s %d" % (o.name[len(e["id"]):] or "base", len(o.data.polygons) // 6) for o in obs))
    return obs

# ---------------- Barrio con detalle (datos.json → forma «barrio con detalle»; catálogo en arquitectura.md) ----------------
# En las manzanas de los barrios listados cuyo centro cae en la zona, quita el contenido de los solares del patrón
# (casas, bardas, puertas, jacales) y pone cercados con casas sueltas de una pieza (paja o azotea), patio, altar,
# temazcal; en los solares de nobles, crujías de azotea sobre plataforma; en las chinampas, jacal en el solar y canoas;
# un templo de barrio y embarcaderos en la orilla. Calles, canales, puentes y el sorteo del resto de la ciudad no cambian.

def reticula(m):
    """Lo que patron_urbano usa para su retícula: giro, pasos, orígenes y lotes (u, v) que entran en el barrio."""
    rot = m["orientacion_grados"]; c, s = math.cos(math.radians(rot)), math.sin(math.radians(rot))
    lu, lv = m["lote"]; nu, nv = m["manzana"]; su, sv = m["entre_manzanas_u"], m["entre_manzanas_v"]
    au, av = su["calle"] + su["canal"], sv["calle"] + sv["canal"]; Pu, Pv = nu * lu + au, nv * lv + av
    zona = np.asarray(m["zona"]); U = zona[:, 0] * c + zona[:, 1] * s; Vv = -zona[:, 0] * s + zona[:, 1] * c
    ou = m.get("origen_u", 0.0) % Pu; U = U - ou
    iu = np.arange(math.floor(U.min() / Pu) - 1, math.ceil(U.max() / Pu) + 1); iv = np.arange(math.floor(Vv.min() / Pv) - 1, math.ceil(Vv.max() / Pv) + 1)
    BU, BV, KU, KV = np.meshgrid(iu, iv, np.arange(nu), np.arange(nv), indexing="ij")
    u = (BU * Pu + au + (KU + 0.5) * lu).ravel() + ou; v = (BV * Pv + av + (KV + 0.5) * lv).ravel()
    a_mundo = lambda u_, v_: (u_ * c - v_ * s, u_ * s + v_ * c)
    ok = np.ones(u.shape, dtype=bool)
    for du_, dv_ in ((-.5, -.5), (.5, -.5), (.5, .5), (-.5, .5), (0, 0)):
        x, y = a_mundo(u + du_ * lu, v + dv_ * lv); ok &= libre(x, y, m)
    return {"rot": rot, "c": c, "s": s, "lu": lu, "lv": lv, "nu": nu, "nv": nv, "au": au, "av": av, "Pu": Pu, "Pv": Pv, "ou": ou,
            "u": u[ok], "v": v[ok], "ku": KU.ravel()[ok], "kv": KV.ravel()[ok], "a_mundo": a_mundo}

def manzana_en_zona(R, x, y, zona):
    """Para puntos del mundo: True si la manzana (de la retícula R) donde caen tiene su centro dentro de la zona."""
    u = x * R["c"] + y * R["s"]; v = -x * R["s"] + y * R["c"]
    bu = np.floor((u - R["ou"]) / R["Pu"]); bv = np.floor(v / R["Pv"])
    cx, cy = R["a_mundo"](bu * R["Pu"] + R["ou"] + R["Pu"] / 2, bv * R["Pv"] + R["Pv"] / 2)
    return dentro(cx, cy, zona)

def quitar_piezas(ob, k, quitar):
    """Quita de una malla hecha de piezas de k vértices seguidos (cajas: 8, techos: 6) las piezas cuyo centro cumple «quitar(x, y)»."""
    me = ob.data; nv = len(me.vertices)
    if not nv or nv % k: return 0
    co = np.empty(nv * 3, dtype=np.float64); me.vertices.foreach_get("co", co); co = co.reshape(-1, k, 3)
    cen = co.mean(1); fuera = quitar(cen[:, 0], cen[:, 1]); deja = ~fuera
    if not fuera.any(): return 0
    np_ = len(me.polygons); ls = np.empty(np_, dtype=np.int32); lt = np.empty(np_, dtype=np.int32)
    me.polygons.foreach_get("loop_start", ls); me.polygons.foreach_get("loop_total", lt)
    vi = np.empty(len(me.loops), dtype=np.int32); me.loops.foreach_get("vertex_index", vi)
    pieza = vi[ls] // k; pdeja = deja[pieza]
    nuevo = (np.cumsum(deja) - 1) * k   # primer vértice nuevo de cada pieza que se queda
    lazos = np.flatnonzero(np.repeat(pdeja, lt))   # los lazos van en orden de polígono (loop_start creciente)
    vi_n = nuevo[vi[lazos] // k] + vi[lazos] % k; lt_n = lt[pdeja]
    V = co[deja].reshape(-1, 3)
    me.clear_geometry()
    me.vertices.add(len(V)); me.vertices.foreach_set("co", V.astype(np.float32).ravel())
    me.loops.add(len(vi_n)); me.loops.foreach_set("vertex_index", vi_n.astype(np.int32))
    me.polygons.add(len(lt_n)); me.polygons.foreach_set("loop_start", (np.cumsum(lt_n) - lt_n).astype(np.int32)); me.polygons.foreach_set("loop_total", lt_n.astype(np.int32))
    me.update(); me.validate()
    return int(fuera.sum())

def mallas_tejado(nombre, tipo, gris, cx, cy, lx, ly, z0, z1, cum, rot, extra=None):
    """Techos de paja: base lx × ly (ya con alero) en z0, cumbrera a lo largo de lx en z1, de media longitud «cum»
    (cum = lx/2: dos aguas; menos: cuatro aguas). 6 vértices por techo, como mallas_techos."""
    cx, cy, lx, ly, z0, z1, cum, rot = (np.asarray(a, dtype=np.float64) for a in (cx, cy, lx, ly, z0, z1, cum, rot)); n = len(cx)
    me = bpy.data.meshes.new(nombre)
    if n:
        rr = np.radians(rot); c, s = np.cos(rr)[:, None], np.sin(rr)[:, None]
        hx, hy, r = (lx / 2)[:, None], (ly / 2)[:, None], cum[:, None]
        u = np.concatenate([hx * np.array([-1, 1, 1, -1]), r * np.array([-1, 1])], 1); v = np.concatenate([hy * np.array([-1, -1, 1, 1]), np.zeros((n, 2))], 1)
        Z = np.concatenate([np.repeat(z0[:, None], 4, 1), np.repeat(z1[:, None], 2, 1)], 1)
        V = np.stack([cx[:, None] + u * c - v * s, cy[:, None] + u * s + v * c, Z], -1).reshape(-1, 3)
        caras = [(0, 1, 5, 4), (2, 3, 4, 5), (3, 0, 4), (1, 2, 5), (3, 2, 1, 0)]
        F = np.concatenate([np.array(f)[None] + 6 * np.arange(n)[:, None] for f in caras], 1).reshape(-1)
        tot = np.tile(np.array([len(f) for f in caras], dtype=np.int32), n)
        me.vertices.add(len(V)); me.vertices.foreach_set("co", V.astype(np.float32).ravel())
        me.loops.add(len(F)); me.loops.foreach_set("vertex_index", F.astype(np.int32))
        me.polygons.add(len(tot)); me.polygons.foreach_set("loop_start", (np.cumsum(tot) - tot).astype(np.int32)); me.polygons.foreach_set("loop_total", tot)
        me.update(); me.validate()
    ob = bpy.data.objects.new(nombre, me); COL.objects.link(ob)
    ob["tipo"] = tipo; ob["gris"] = bool(gris)
    for k_, v_ in (extra or {}).items(): ob[k_] = v_
    return ob

class Piezas:
    """Junta cajas y techos (en coordenadas de la retícula u, v) por (tipo, parte) y al final los pasa al mundo.
    «a»: giro propio de la pieza en grados (se suma al de la retícula)."""
    def __init__(s): s.cajas, s.techos = {}, {}
    def caja(s, tipo, parte, u, v, lu, lv, z0, z1, a=0.0):
        s.cajas.setdefault((tipo, parte), []).append((u, v, lu, lv, z0, z1, a))
    def techo(s, tipo, parte, u, v, lu, lv, z0, z1, cum, gira, a=0.0):   # gira: la cumbrera corre a lo largo de v
        s.techos.setdefault((tipo, parte), []).append((u, v, lu, lv, z0, z1, cum, gira, a))
    def mallas(s, nombre, R, gris_de, extra):
        obs = []
        for (tipo, parte), L in s.cajas.items():
            a = np.array(L, dtype=np.float64); x, y = R["a_mundo"](a[:, 0], a[:, 1])
            obs.append(mallas_cajas("%s_%s_%s" % (nombre, parte, tipo), COL, tipo, gris_de(parte), x, y, a[:, 2], a[:, 3], a[:, 4], a[:, 5], R["rot"] + a[:, 6], {**extra, "parte": parte}))
        for (tipo, parte), L in s.techos.items():
            a = np.array(L, dtype=np.float64); x, y = R["a_mundo"](a[:, 0], a[:, 1]); g = a[:, 7] > 0.5
            lx = np.where(g, a[:, 3], a[:, 2]); ly = np.where(g, a[:, 2], a[:, 3])   # el largo del techo va con la cumbrera
            obs.append(mallas_tejado("%s_%s_%s" % (nombre, parte, tipo), tipo, gris_de(parte), x, y, lx, ly, a[:, 4], a[:, 5], a[:, 6], R["rot"] + 90.0 * g + a[:, 8], {**extra, "parte": parte}))
        return obs

class Marco:
    """Marco propio de una pieza girada «a» grados alrededor de (u, v): p(dx, dy) → (u, v) de la retícula."""
    def __init__(s, u, v, a=0.0):
        s.u, s.v, s.a = u, v, a; r = math.radians(a); s.c, s.s = math.cos(r), math.sin(r)
    def p(s, dx, dy): return s.u + dx * s.c - dy * s.s, s.v + dx * s.s + dy * s.c

def caja_m(P, F, tipo, parte, dx, dy, lx, ly, z0, z1):
    u, v = F.p(dx, dy); P.caja(tipo, parte, u, v, lx, ly, z0, z1, F.a)

def casa_suelta(P, rng, M, u, v, frente, fondo, z, lado, azotea, parte="casas", a=0.0, cerca=False):
    """Casa de una pieza con el frente (largo) a lo largo del lado del cercado y la puerta hacia el patio.
    lado: hacia dónde queda el patio visto desde la casa: (du, dv) unitario. a: giro de la casa (grados).
    cerca: muros con grosor, puerta abierta con dintel, escalón, alero grueso (paja) o vigas que asoman (azotea).
    Devuelve dónde queda la puerta por fuera (u, v), para poner ahí la vida del patio."""
    du, dv = lado; a_lo_largo_u = dv != 0   # con el patio al norte o al sur, el frente corre a lo largo de u
    lu, lv = (frente, fondo) if a_lo_largo_u else (fondo, frente)
    F = Marco(u, v, a); ci = M["casa"]["cimiento"]; C = M["cerca"]; pt = M["puerta"]
    caja_m(P, F, "cimiento", parte, 0, 0, lu + 0.1, lv + 0.1, z, z + ci["alto"])
    h = rng.uniform(*(M["azotea"] if azotea else M["paja"])["muro"])
    od = rng.uniform(-0.25, 0.25) * (frente - 1.2)   # dónde va la puerta a lo largo del frente
    if a_lo_largo_u: px, py, nx, ny = od, dv * lv / 2, 0, dv          # puerta en la cara y = ±lv/2, mirando a ±v
    else: px, py, nx, ny = du * lu / 2, od, du, 0
    if not cerca:
        caja_m(P, F, "casa", parte, 0, 0, lu, lv, z, z + h)
        caja_m(P, F, "hueco", parte, px + nx * 0.04, py + ny * 0.04, 0.08 if nx else pt["ancho"], pt["ancho"] if nx else 0.08, z, z + pt["alto"])
    else:
        t = C["muro"]; g = pt["ancho"]
        for (sx, sy) in ((0, 1), (0, -1), (1, 0), (-1, 0)):
            if sy: cx_, cy_, L_, along_x = 0.0, sy * (lv / 2 - t / 2), lu, True
            else: cx_, cy_, L_, along_x = sx * (lu / 2 - t / 2), 0.0, lv - 2 * t, False
            if (sx, sy) == (nx, ny):   # el muro de la puerta: dos tramos, el vano y el dintel
                d0 = od if along_x else od
                l1 = (d0 - g / 2) + L_ / 2; l2 = L_ / 2 - (d0 + g / 2)
                for (c_, l_) in ((-L_ / 2 + l1 / 2, l1), (L_ / 2 - l2 / 2, l2)):
                    if l_ > 0.05:
                        if along_x: caja_m(P, F, "casa", parte, c_, cy_, l_, t, z, z + h)
                        else: caja_m(P, F, "casa", parte, cx_, c_, t, l_, z, z + h)
                if along_x: caja_m(P, F, "casa", parte, d0, cy_, g + 0.02, t, z + pt["alto"], z + h)
                else: caja_m(P, F, "casa", parte, cx_, d0, t, g + 0.02, z + pt["alto"], z + h)
            elif along_x: caja_m(P, F, "casa", parte, cx_, cy_, L_, t, z, z + h)
            else: caja_m(P, F, "casa", parte, cx_, cy_, t, L_, z, z + h)
        # adentro, oscuro: la sombra del cuarto que se ve por el vano (para la guía es «puerta»)
        caja_m(P, F, "hueco", parte, px - nx * (t + 0.35), py - ny * (t + 0.35), 0.08 if nx else g + 0.3, g + 0.3 if nx else 0.08, z, z + pt["alto"])
        e0, e1 = C["escalon"]   # escalón de piedra en la puerta, por fuera
        caja_m(P, F, "cimiento", parte, px + nx * e0 / 2, py + ny * e0 / 2, e0 if nx else g + 0.5, g + 0.5 if nx else e0, z, z + e1)
    if azotea:
        k = M["azotea"]; w = k["vuelo"]; caja_m(P, F, "azotea", parte, 0, 0, lu + 2 * w, lv + 2 * w, z + h, z + h + k["losa"])
        pr = k["pretil"]; zt = z + h + k["losa"]; b = pr["ancho"]
        for (pu_, pv_, pl, pw) in ((0, (lv + 2 * w - b) / 2, lu + 2 * w, b), (0, -(lv + 2 * w - b) / 2, lu + 2 * w, b), ((lu + 2 * w - b) / 2, 0, b, lv + 2 * w - 2 * b), (-(lu + 2 * w - b) / 2, 0, b, lv + 2 * w - 2 * b)):
            caja_m(P, F, "azotea", parte, pu_, pv_, pl, pw, zt, zt + pr["alto"])
        if cerca:   # vigas (morillos) que asoman bajo la losa en los dos lados largos
            vg = C["viga"]; largo_x = lu >= lv; L_ = lu if largo_x else lv; n_ = max(2, int(L_ / vg["cada"]))
            for j in range(n_):
                d = -L_ / 2 + (j + 0.5) * L_ / n_
                for sgn in (-1, 1):
                    if largo_x: caja_m(P, F, "puente", parte, d, sgn * (lv / 2 + vg["sale"] / 2 - 0.05), vg["lado"], vg["sale"] + 0.1, z + h - vg["lado"] - 0.02, z + h - 0.02)
                    else: caja_m(P, F, "puente", parte, sgn * (lu / 2 + vg["sale"] / 2 - 0.05), d, vg["sale"] + 0.1, vg["lado"], z + h - vg["lado"] - 0.02, z + h - 0.02)
    else:
        k = M["paja"]; al = k["alero"]; corto = min(lu, lv) + 2 * al; largo = max(lu, lv) + 2 * al
        alto = corto / 2 * rng.uniform(*k["pendiente"])
        cum = largo / 2 if rng.random() > k["a_cuatro_aguas"] else max(0.3, largo / 2 - corto / 2 * 0.9)
        z0 = z + h - 0.1; uu, vv = F.p(0, 0)
        P.techo("techo_paja", parte, uu, vv, lu + 2 * al, lv + 2 * al, z0, z0 + alto, cum, 1.0 if lv > lu else 0.0, a)
        if cerca:   # orilla gruesa de la paja: una banda bajo el alero, todo alrededor
            e = 0.22; LU, LV = lu + 2 * al, lv + 2 * al
            for (dx, dy, lx_, ly_) in ((0, LV / 2 - e / 2, LU, e), (0, -LV / 2 + e / 2, LU, e), (LU / 2 - e / 2, 0, e, LV - 2 * e), (-LU / 2 + e / 2, 0, e, LV - 2 * e)):
                caja_m(P, F, "techo_paja", parte, dx, dy, lx_, ly_, z0 - 0.2, z0 + 0.02)
    return F.p(px + nx * 1.1, py + ny * 1.1)

def temazcal(P, rng, M, u, v, z, gira, hacia=1, a=0.0):
    t = M["temazcal"]; L, A = t["largo"], t["ancho"]; lu, lv = (A, L) if gira else (L, A); F = Marco(u, v, a)
    caja_m(P, F, "temazcal", "temazcales", 0, 0, lu, lv, z, z + t["alto"])
    P.techo("temazcal", "temazcales", u, v, lu + 0.1, lv + 0.1, z + t["alto"] - 0.05, z + t["alto"] + t["boveda"], (L + 0.1) / 2 - 0.4, 1.0 if gira else 0.0, a)
    h = t["hornillo"]; off = hacia * (L / 2 + h["lado"] / 2)
    if gira: caja_m(P, F, "temazcal", "temazcales", 0, off, h["lado"], h["lado"], z, z + h["alto"])
    else: caja_m(P, F, "temazcal", "temazcales", off, 0, h["lado"], h["lado"], z, z + h["alto"])

class Ocupado:
    """Rectángulos ocupados dentro de un solar (u0, v0, u1, v1), para que casas, temazcal y altar no se encimen."""
    def __init__(s, lim): s.lim = lim; s.r = []
    def cabe(s, u0, v0, u1, v1, holgura=0.5):
        a, b, c, d = s.lim
        if u0 < a or v0 < b or u1 > c or v1 > d: return False
        return all(u1 + holgura <= p[0] or p[2] + holgura <= u0 or v1 + holgura <= p[1] or p[3] + holgura <= v0 for p in s.r)
    def pon(s, u0, v0, u1, v1): s.r.append((u0, v0, u1, v1))

def extension(fr, fo, a, a_lo_largo_u):   # medio largo en u y en v de una casa girada «a» (su caja envolvente)
    c, s_ = abs(math.cos(math.radians(a))), abs(math.sin(math.radians(a)))
    lu, lv = (fr, fo) if a_lo_largo_u else (fo, fr)
    return (lu * c + lv * s_) / 2 + 0.15, (lu * s_ + lv * c) / 2 + 0.15

def solar_cercado(P, rng, M, u0, v0, u1, v1, z, calle, p_az, cerca, vida, n_max=None):
    """Un cercado en el rectángulo (u0, v0)-(u1, v1) de la retícula, con la entrada en el lado «calle» (−1 sur, 1 norte),
    casas sueltas alrededor de un patio irregular, temazcal, altar y vida (lista: (clase, u, v, z, rumbo relativo))."""
    cc = M["cercado"]; b = cc["ancho"]; hc = rng.uniform(*cc["alto"]); g = cc["entrada"]
    uc = (u0 + u1) / 2; W = u1 - u0; H = v1 - v0
    ge = uc + rng.uniform(-(W / 2 - g - 0.6), W / 2 - g - 0.6)   # dónde va la entrada a lo largo del lado de la calle
    vc_calle = v1 - b / 2 if calle > 0 else v0 + b / 2; vc_fondo = v0 + b / 2 if calle > 0 else v1 - b / 2
    l1 = (ge - g / 2) - u0; l2 = u1 - (ge + g / 2)
    P.caja("casa", "cercados", u0 + l1 / 2, vc_calle, l1, b, z, z + hc); P.caja("casa", "cercados", u1 - l2 / 2, vc_calle, l2, b, z, z + hc)
    P.caja("casa", "cercados", uc, vc_fondo, W, b, z, z + hc)
    P.caja("casa", "cercados", u0 + b / 2, (v0 + v1) / 2, b, H - 2 * b, z, z + hc); P.caja("casa", "cercados", u1 - b / 2, (v0 + v1) / 2, b, H - 2 * b, z, z + hc)
    if cerca:   # jambas de la entrada, un poco más altas que la barda
        for s_ in (-1, 1): P.caja("casa", "cercados", ge + s_ * (g / 2 + 0.22), vc_calle, 0.45, 0.45, z, z + hc + 0.25)
    a_, b_, c_, d_ = u0 + b, v0 + b, u1 - b, v1 - b   # adentro
    # patio irregular: un rectángulo recortado al azar en cada lado y el paso desde la entrada
    rc = M["patio"]["recorte"]; pa = [a_ + rng.uniform(*rc), b_ + rng.uniform(*rc), c_ - rng.uniform(*rc), d_ - rng.uniform(*rc)]
    zp = z + M["patio"]["alto"]
    if pa[2] - pa[0] > 1 and pa[3] - pa[1] > 1: P.caja("patio", "patios", (pa[0] + pa[2]) / 2, (pa[1] + pa[3]) / 2, pa[2] - pa[0], pa[3] - pa[1], z, zp)
    if calle > 0: P.caja("patio", "patios", ge, (pa[3] + d_) / 2, g + 0.4, max(0.2, d_ - pa[3]), z, zp)
    else: P.caja("patio", "patios", ge, (b_ + pa[1]) / 2, g + 0.4, max(0.2, pa[1] - b_), z, zp)
    O = Ocupado((a_, b_, c_, d_))
    O.pon(ge - g / 2 - 0.3, d_ - 2.6 if calle > 0 else b_, ge + g / 2 + 0.3, d_ if calle > 0 else b_ + 2.6)   # el paso de la entrada queda libre
    k = M["casa"]; n = int(rng.choice(k["por_solar"], p=k["pesos"]))
    if n_max: n = min(n, n_max)
    lados = [(0, -calle), (1, 0), (-1, 0)]; rng.shuffle(lados); lados.append((0, calle))   # al final, el lado de la calle (junto a la entrada)
    puertas = []
    for (du, dv) in lados:
        if len(puertas) >= n: break
        for intento in range(6):
            fr = rng.uniform(*k["frente"]) * (1 - 0.12 * intento); fo = rng.uniform(*k["fondo"])
            a = (rng.choice([-1, 1]) * rng.uniform(*k["giro"]["grados"])) if rng.random() < k["giro"]["parte"] else 0.0
            sep = rng.uniform(0, k["despegada"]["hasta"]) if rng.random() < k["despegada"]["parte"] else 0.0
            eu, ev = extension(fr, fo, a, dv != 0)
            if dv:
                cv_ = (d_ - ev - sep) if dv > 0 else (b_ + ev + sep); lim = (c_ - a_) / 2 - eu
                if lim <= 0: continue
                cu_ = (a_ + c_) / 2 + rng.uniform(-lim, lim)
            else:
                cu_ = (c_ - eu - sep) if du > 0 else (a_ + eu + sep); lim = (d_ - b_) / 2 - ev
                if lim <= 0: continue
                cv_ = (b_ + d_) / 2 + rng.uniform(-lim, lim)
            if O.cabe(cu_ - eu, cv_ - ev, cu_ + eu, cv_ + ev):
                O.pon(cu_ - eu, cv_ - ev, cu_ + eu, cv_ + ev)
                az_ = rng.random() < p_az   # las casas de azotea van en su propia parte: sus muros, encalados (Color supuesto)
                puertas.append(casa_suelta(P, rng, M, cu_, cv_, fr, fo, z, (-du, -dv), az_, "casas_azotea" if az_ else "casas", a, cerca)); break
    t = M["temazcal"]
    if rng.random() < t["parte"]:   # en un rincón del lado de la calle, lejos de la entrada
        lado_t = 1 if ge < uc else -1; tu = uc + lado_t * ((c_ - a_) / 2 - t["largo"] / 2 - 1.0); tv = (d_ - t["ancho"] / 2 - 0.2) if calle > 0 else (b_ + t["ancho"] / 2 + 0.2)
        if O.cabe(tu - t["largo"] / 2 - 1.0, tv - t["ancho"] / 2, tu + t["largo"] / 2 + 1.0, tv + t["ancho"] / 2, 0.3):
            O.pon(tu - t["largo"] / 2 - 1.0, tv - t["ancho"] / 2, tu + t["largo"] / 2 + 1.0, tv + t["ancho"] / 2); temazcal(P, rng, M, tu, tv, z, False, -lado_t)
    def suelto(lado, holgura=0.3):   # un lugar libre en el patio para algo de «lado» × «lado»
        for _ in range(8):
            pu_, pv_ = rng.uniform(a_ + lado, c_ - lado), rng.uniform(b_ + lado, d_ - lado)
            if O.cabe(pu_ - lado / 2, pv_ - lado / 2, pu_ + lado / 2, pv_ + lado / 2, holgura): O.pon(pu_ - lado / 2, pv_ - lado / 2, pu_ + lado / 2, pv_ + lado / 2); return pu_, pv_
        return None
    al = M["altar_patio"]
    if rng.random() < al["parte"]:
        q = suelto(al["lado"] + 0.6)
        if q: P.caja("altar", "altares", q[0], q[1], al["lado"], al["lado"], z, z + al["alto"])
    # vida del patio: metate y comal junto a una puerta, ollas y leña, gente
    V = M["vida"]
    if puertas:
        pu_, pv_ = puertas[int(rng.integers(len(puertas)))]
        if rng.random() < V["metate"]: vida.append(("metate", pu_, pv_, zp, rng.uniform(0, 360)))
        if rng.random() < V["comal"]:
            pu2, pv2 = puertas[int(rng.integers(len(puertas)))]; vida.append(("comal", pu2 + rng.uniform(-0.8, 0.8), pv2 + rng.uniform(-0.8, 0.8), zp, 0.0))
    for _ in range(int(rng.integers(V["ollas"][0], V["ollas"][1] + 1))):
        q = suelto(0.5, 0.1)
        if q: vida.append(("olla", q[0], q[1], zp, 0.0))
    if rng.random() < V["lena"]:   # leña apilada contra la barda del fondo
        lu_ = rng.uniform(a_ + 1, c_ - 1); lv_ = (b_ + 0.35) if calle > 0 else (d_ - 0.35)
        if O.cabe(lu_ - 0.6, lv_ - 0.3, lu_ + 0.6, lv_ + 0.3, 0.0): O.pon(lu_ - 0.6, lv_ - 0.3, lu_ + 0.6, lv_ + 0.3); vida.append(("lena", lu_, lv_, zp, 0.0))
    if rng.random() < V["gente"]:
        for _ in range(int(rng.integers(1, V["gente_max"] + 1))):
            q = suelto(0.8, 0.2)
            if q: vida.append(("sentado" if rng.random() < .55 else "persona", q[0], q[1], zp, 90.0 * int(rng.integers(0, 4)) + rng.uniform(-20, 20)))

def solar_hueco(P, rng, M, u, v, w, z, arboles, R):
    """Solar sin casas: huerta con camellones o tierra con un árbol."""
    if rng.random() < M["hueco"]["huerta"]:
        n_ = int(rng.integers(4, 8)); paso = (w - 2) / n_
        for j in range(n_): P.caja("cultivo", "huertas", u - (w - 2) / 2 + (j + 0.5) * paso, v, paso * 0.55, w - 2.5, z, z + 0.2)
    arboles.append(R["a_mundo"](u + rng.uniform(-w / 4, w / 4), v + rng.uniform(-w / 4, w / 4)))

def templos_de_barrio(R, m, celda):
    """Manzanas (bu, bv) que llevan templo de barrio: por cada celda de «celda» m del mundo, la manzana completa
    (todos sus solares en el barrio) más cerca de un punto de la celda movido al azar (semilla fija por celda, para que
    no salgan en cuadrícula), si está a menos de 0.35 celda.
    Usa todos los solares del barrio, no solo los de la zona: así no cambia con el tamaño de la zona."""
    bu = np.floor((R["u"] - R["ou"]) / R["Pu"]).astype(int); bv = np.floor(R["v"] / R["Pv"]).astype(int)
    llaves, cuenta = np.unique(np.stack([bu, bv], 1), axis=0, return_counts=True)
    llaves = llaves[cuenta == R["nu"] * R["nv"]]
    if not len(llaves): return set()
    cx, cy = R["a_mundo"](llaves[:, 0] * R["Pu"] + R["ou"] + R["Pu"] / 2, llaves[:, 1] * R["Pv"] + R["Pv"] / 2)
    ix, iy = np.floor(cx / celda), np.floor(cy / celda); sal = set()
    for c in set(zip(ix.tolist(), iy.tolist())):
        rc = np.random.default_rng([1519, int(c[0]) + 1000, int(c[1]) + 1000]); px_, py_ = (c[0] + rc.uniform(.2, .8)) * celda, (c[1] + rc.uniform(.2, .8)) * celda
        s_ = (ix == c[0]) & (iy == c[1]); d = np.hypot(cx[s_] - px_, cy[s_] - py_)
        j = int(np.argmin(d))
        if d[j] < 0.35 * celda: sal.add(tuple(int(q) for q in llaves[s_][j]))
    return sal

def templo_barrio(P, M, R, bu, bv, z):
    tb = M["templo_barrio"]; lu, lv = R["lu"], R["lv"]
    u0 = bu * R["Pu"] + R["ou"] + R["au"]; v0 = bv * R["Pv"] + R["av"]
    W, H = R["nu"] * lu, R["nv"] * lv; uc, vc = u0 + W / 2, v0 + H / 2
    P.caja("patio", "templo_barrio", uc, vc, W, H, z, z + 0.15)                       # plaza
    zb = z + 0.15; cuerpos = tb["cuerpos"]
    for lado_, alto_ in cuerpos: P.caja("plataforma", "templo_barrio", uc, vc, lado_, lado_, zb, zb + alto_); zb += alto_
    esc = tb["escalera"]; base = cuerpos[0][0]; npel = 10; huella = 0.45; hp = (zb - z - 0.15) / npel
    for j in range(npel):   # escalinata al poniente, peldaño por peldaño
        lj = huella * (npel - j); P.caja("plataforma", "templo_barrio", uc - base / 2 - lj / 2, vc, lj, esc, z + 0.15 + j * hp, z + 0.15 + (j + 1) * hp)
    al, an, alt = tb["adoratorio"]; P.caja("casa", "templo_barrio", uc + 0.5, vc, an, al, zb, zb + alt)
    P.caja("hueco", "templo_barrio", uc + 0.5 - an / 2 - 0.04, vc, 0.08, 1.2, zb, zb + 1.9)
    P.techo("techo_paja", "templo_barrio", uc + 0.5, vc, an + 0.9, al + 0.9, zb + alt - 0.1, zb + alt + 2.6, max(0.3, (al + 0.9) / 2 - 1.0), 1.0)

def ahuejotes_de_tiras(rng, M, m, R, u, v, z_tira, arboles_ch):
    """Ahuejotes en la orilla de las tiras de un solar de chinampa: en algunas orillas, uno cada 3 a 9 m y de 5.5 a 11 m."""
    k = m["chinampa"]; A, cw = k["ancho"], k["canal"]; fondo = k["casa"]["fondo"] if k.get("casa") else 0
    ah = M["chinampa"]["ahuejotes"]; lu, lv = R["lu"], R["lv"]
    n_t = max(1, int((lu + cw) // (A + cw))); Lc = lv - fondo - cw; vc = v - fondo / 2
    for off in (np.arange(n_t) - (n_t - 1) / 2) * (A + cw):
        for sgn in (-1, 1):
            if rng.random() >= ah["orilla"]: continue
            t = -Lc / 2 + rng.uniform(0.4, ah["separacion"][0])
            while t < Lc / 2 - 0.3:
                arboles_ch.append((*R["a_mundo"](u + off + sgn * (A / 2 - 0.2), vc + t), z_tira, rng.uniform(*ah["alto"])))
                t += rng.uniform(*ah["separacion"])

def embarcaderos(P, M, m, R, en, z, vida):
    """Al final de cada calle E-O de las casas, si más allá hay agua o chinampas: muelle de piedra con escalones y canoas."""
    em = M["embarcadero"]; sv_ = m["entre_manzanas_v"]; L, A, ne = em["largo"], em["ancho"], em["escalones"]
    islas = [x["medidas"]["poligono"] for x in D["elementos"] if x["tipo"] == "isla"]
    chin = [x["medidas"]["zona"] for x in D["elementos"] if x.get("forma") == "patrón urbano" and x["medidas"].get("contenido") == "chinampa"]
    bu = np.floor((R["u"] - R["ou"]) / R["Pu"]).astype(int); bv = np.floor(R["v"] / R["Pv"]).astype(int)
    for fila in np.unique(bv):
        s_ = bv == fila; vs = fila * R["Pv"] + sv_["canal"] + sv_["calle"] / 2
        for sgn, ue in ((1, R["u"][s_].max() + R["lu"] / 2), (-1, R["u"][s_].min() - R["lu"] / 2)):
            xm, ym = R["a_mundo"](np.array([ue + sgn * 6.0]), np.array([vs]))
            fuera = not any(dentro(xm, ym, pol)[0] for pol in islas) or any(dentro(xm, ym, pol)[0] for pol in chin)
            xe, ye = R["a_mundo"](np.array([ue]), np.array([vs]))
            if not fuera or not en(xe, ye)[0]: continue
            for j in range(ne):   # muelle de piedra con escalinata que baja al agua, hacia afuera
                paso = L / ne; zt = z - j * (z - 0.15) / ne
                P.caja("embarcadero", "embarcaderos", ue + sgn * paso * (j + 0.5), vs, paso, A, -0.5, zt)
            for j in range(em["canoas"]):
                vida.append(("canoa" if j else "remero", ue + sgn * (L / 2 + 0.6), vs + (1 if j else -1) * (A / 2 + 0.55), 0.0, 0.0 if sgn > 0 else 180.0))

def barrio_detalle(e):
    M = e["medidas"]; zona = M["zona"]
    extra = {"id": e["id"], "certeza": e["certeza"]}; sinf = set(e.get("partes_sin_fuente", []))
    gris_de = lambda parte: parte in sinf
    C = M["cerca"]; camaras = np.array([p["camara"]["pos"][:2] for p in D.get("viaje", {}).get("pasos", [])], dtype=np.float64).reshape(-1, 2)
    cerca_de = lambda x, y: bool(len(camaras)) and float(np.min(np.hypot(camaras[:, 0] - x, camaras[:, 1] - y))) < C["radio"]
    ap = M["azotea_parte"]; centros = np.array(ap["centros"], dtype=np.float64)
    def parte_azotea(x, y):
        dc = float(np.min(np.hypot(centros[:, 0] - x, centros[:, 1] - y)))
        return ap["maximo"] - (ap["maximo"] - ap["minimo"]) * min(1, max(0, (dc - ap["toda_hasta"]) / (ap["ninguna_desde"] - ap["toda_hasta"])))
    obs = []; figs = []; arboles = []; arboles_ch = []; cuenta = {"cerca": 0, "lejos": 0, "huecos": 0, "dobles": 0, "templos": 0}
    for ib, bid in enumerate(M["barrios"]):
        b = next(x for x in D["elementos"] if x["id"] == bid); m = b["medidas"]; R = reticula(m); z = m["z"]
        en = lambda x, y, R=R: manzana_en_zona(R, x, y, zona)
        es_chin = m["contenido"] == "chinampa"
        partes = [(bid + "_casas", 8), (bid + "_arboles", 8)] if es_chin else [(bid, 8), (bid + "_puertas", 8), (bid + "_bardas", 8), (bid + "_jacales", 8), (bid + "_jacales_techo", 6)]
        quitadas = {n: quitar_piezas(OBJ[n], k, en) for n, k in partes if n in OBJ}
        x, y = R["a_mundo"](R["u"], R["v"]); sel = en(x, y)
        U, V, KU, KV = R["u"][sel], R["v"][sel], R["ku"][sel], R["kv"][sel]
        P = Piezas(); lu, lv = R["lu"], R["lv"]; vida = []
        BU = np.floor((U - R["ou"]) / R["Pu"]).astype(int); BV = np.floor(V / R["Pv"]).astype(int)
        templos = templos_de_barrio(R, m, M["templo_barrio"]["celda"]) if bid.startswith("barrio_casas") else set()
        hechas = set()
        for i in range(len(U)):
            u, v = float(U[i]), float(V[i]); bu, bv = int(BU[i]), int(BV[i])
            if (bu, bv) not in hechas:   # primera vez que se ve la manzana: templo y canoas del canal
                hechas.add((bu, bv)); rm = np.random.default_rng([M["semilla"], ib, bu + 100000, bv + 100000, 7])
                if (bu, bv) in templos: templo_barrio(P, M, R, bu, bv, z); cuenta["templos"] += 1
                su = m["entre_manzanas_u"]
                if not es_chin and su["canal"] > 0:
                    za = m["canal_hundido"]["z_agua"] if m.get("canal_hundido") else z + 0.03
                    for _ in range(int(rm.integers(M["vida"]["canoas_manzana"][0], M["vida"]["canoas_manzana"][1] + 1))):
                        vida.append(("canoa" if rm.random() < .6 else "remero", bu * R["Pu"] + R["ou"] + su["canal"] / 2, bv * R["Pv"] + R["av"] + rm.uniform(2, R["nv"] * lv - 2), za, 90.0 + 180.0 * (rm.random() < .5)))
            if (bu, bv) in templos: continue
            rng = np.random.default_rng([M["semilla"], ib, bu + 100000, bv + 100000, int(KU[i]), int(KV[i])])   # un sorteo por solar: igual en la zona o en la ciudad
            xw, yw = R["a_mundo"](u, v); cerca = cerca_de(xw, yw); cuenta["cerca" if cerca else "lejos"] += 1
            if es_chin:   # jacal (o dos, o ninguno) en el solar del extremo norte, fuera de fila; temazcal, árbol, canoa
                k = m["chinampa"]["casa"]; vs = v + lv / 2 - k["fondo"] / 2; ch = M["chinampa"]
                r_ = rng.random(); n_ = 0 if r_ < ch["ninguna"] else (2 if r_ < ch["ninguna"] + ch["dos"] else 1)
                us_ = [u + rng.uniform(-ch["mover"][0], ch["mover"][0])] if n_ == 1 else ([u - rng.uniform(3.5, 5), u + rng.uniform(3.5, 5)] if n_ == 2 else [])
                for uu in us_:
                    fr, fo = rng.uniform(*M["casa"]["frente"]), rng.uniform(*M["casa"]["fondo"])
                    if n_ == 2: fr = min(fr, 5.5)
                    d_ = casa_suelta(P, rng, M, uu, vs + rng.uniform(-ch["mover"][1], ch["mover"][1]) * 0.6, fr, fo, z, (0, -1), False, "casas_chinampa", rng.uniform(-ch["giro"], ch["giro"]), cerca)
                    if rng.random() < M["vida"]["lena"] * 0.6: vida.append(("lena", d_[0] + rng.uniform(1.2, 2), d_[1], z, 0.0))
                    if rng.random() < M["vida"]["gente"] * 0.6: vida.append(("persona", d_[0] + rng.uniform(-1, 1), d_[1] - 0.6, z, -90.0 + rng.uniform(-30, 30)))
                if n_ < 2 and rng.random() < M["temazcal"]["parte"]: temazcal(P, rng, M, u + (6.0 if (not us_ or us_[0] < u) else -6.0), vs, z, True)
                if rng.random() < 0.5: arboles.append(R["a_mundo"](u + rng.uniform(-6, 6), vs + rng.uniform(-3, 3)))
                ahuejotes_de_tiras(rng, M, m, R, u, v, m["chinampa"]["alto"], arboles_ch)
                if KU[i] == 0 and rng.random() < 0.6:
                    vida.append(("remero" if rng.random() < .5 else "canoa", u - lu / 2 - R["au"] / 2, v + rng.uniform(-lv / 3, lv / 3), 0.0, 90.0 + 180.0 * (rng.random() < .5)))
                continue
            if bid == "barrio_nobles":   # crujías de azotea sobre plataforma, alrededor del patio, con árboles
                k = M["nobles"]; ret = m["casa"]["retiro"]; w = lu - 2 * ret; zp = z + k["plataforma"]
                P.caja("cimiento", "nobles", u, v, w, w, z, zp); P.caja("patio", "nobles", u, v, w - 1, w - 1, zp, zp + 0.05)
                cr = rng.uniform(*k["crujia"])
                calle = -1 if KV[i] == 0 else 1
                for (lado_, du, dv) in (("n", 0, 1), ("s", 0, -1), ("e", 1, 0), ("o", -1, 0)):
                    if dv != calle and rng.random() < k["sin_crujia"]:   # ese lado es jardín con su barda
                        if dv: P.caja("casa", "nobles", u, v + dv * (w / 2 - 0.2), w, 0.4, zp, zp + 2.2)
                        else: P.caja("casa", "nobles", u + du * (w / 2 - 0.2), v, 0.4, w, zp, zp + 2.2)
                        for _ in range(2): arboles.append(R["a_mundo"](u + du * (w / 2 - 3) + rng.uniform(-4, 4) * (1 - abs(du)), v + dv * (w / 2 - 3) + rng.uniform(-4, 4) * (1 - abs(dv))))
                        continue
                    h = rng.uniform(*k["alto"]); largo = w if dv else w - 2 * cr
                    pu_, pv_ = u + du * (w / 2 - cr / 2), v + dv * (w / 2 - cr / 2)
                    trozos = [(pu_, pv_, largo)]
                    if dv == calle:   # entrada al centro del lado que da a la calle
                        g = 4.0; l2 = (largo - g) / 2; trozos = [(pu_ - (g / 2 + l2 / 2), pv_, l2), (pu_ + (g / 2 + l2 / 2), pv_, l2)]
                        if cerca:   # dos escalones para subir a la plataforma
                            for j_ in range(2): P.caja("cimiento", "nobles", pu_, v + dv * (w / 2 + 0.3 + 0.35 * (1 - j_)), g, 0.35 * (j_ + 1) + 0.25, z, z + k["plataforma"] * (j_ + 1) / 2)
                    for (tu, tv, tl) in trozos:
                        lu_, lv_ = (tl, cr) if dv else (cr, tl)
                        P.caja("casa", "nobles", tu, tv, lu_, lv_, zp, zp + h)
                        P.caja("azotea", "nobles", tu, tv, lu_ + 0.2, lv_ + 0.2, zp + h, zp + h + 0.25)
                        for f_ in (-0.25, 0.25):   # dos puertas hacia el patio
                            if dv: P.caja("hueco", "nobles", tu + f_ * tl, tv - dv * (cr / 2 + 0.04), 1.1, 0.08, zp, zp + 2.1)
                            else: P.caja("hueco", "nobles", tu - du * (cr / 2 + 0.04), tv + f_ * tl, 0.08, 1.1, zp, zp + 2.1)
                        pr = 0.2   # pretil
                        P.caja("azotea", "nobles", tu, tv + (lv_ / 2), lu_ + 0.2, pr, zp + h + 0.25, zp + h + 0.6); P.caja("azotea", "nobles", tu, tv - (lv_ / 2), lu_ + 0.2, pr, zp + h + 0.25, zp + h + 0.6)
                        P.caja("azotea", "nobles", tu + (lu_ / 2), tv, pr, lv_, zp + h + 0.25, zp + h + 0.6); P.caja("azotea", "nobles", tu - (lu_ / 2), tv, pr, lv_, zp + h + 0.25, zp + h + 0.6)
                for _ in range(int(rng.integers(k["arboles"][0], k["arboles"][1] + 1))):
                    arboles.append(R["a_mundo"](u + rng.uniform(-(w / 2 - cr - 2), w / 2 - cr - 2), v + rng.uniform(-(w / 2 - cr - 2), w / 2 - cr - 2)))
                if rng.random() < 0.5: P.caja("altar", "altares", u, v, 1.4, 1.4, zp, zp + 1.0)
                for _ in range(int(rng.integers(0, 4))): vida.append(("persona" if rng.random() < .6 else "sentado", u + rng.uniform(-4, 4), v + rng.uniform(-4, 4), zp + 0.05, rng.uniform(0, 360)))
                continue
            # casa común: un cercado (a veces dos, a veces el solar vacío) con retiro distinto en cada lado
            calle = -1 if KV[i] == 0 else 1     # fila de abajo da a la calle del sur; la de arriba, a la del norte
            if rng.random() < M["hueco"]["parte"]:
                cuenta["huecos"] += 1; solar_hueco(P, rng, M, u, v, lu, z, arboles, R); continue
            rt = M["cercado"]["retiro"]; r4 = [rng.uniform(*rt) for _ in range(4)]   # oeste, sur, este, norte
            u0, v0, u1, v1 = u - lu / 2 + r4[0], v - lv / 2 + r4[1], u + lu / 2 - r4[2], v + lv / 2 - r4[3]
            if calle > 0: v1 = v + lv / 2 - min(r4[3], 0.6)    # del lado de la calle, la barda casi en el límite
            else: v0 = v - lv / 2 + min(r4[1], 0.6)
            p_az = parte_azotea(xw, yw)
            if rng.random() < M["cercado"]["doble"]:   # dos cercados angostos en el mismo solar
                cuenta["dobles"] += 1; um = (u0 + u1) / 2 + rng.uniform(-1, 1)
                solar_cercado(P, rng, M, u0, v0, um - 0.15, v1, z, calle, p_az, cerca, vida, 2)
                solar_cercado(P, rng, M, um + 0.15, v0, u1, v1, z, calle, p_az, cerca, vida, 2)
            else:
                solar_cercado(P, rng, M, u0, v0, u1, v1, z, calle, p_az, cerca, vida)
        if bid.startswith("barrio_casas"): embarcaderos(P, M, m, R, en, z, vida)
        obs += P.mallas(e["id"] + "_" + bid.replace("barrio_", ""), R, gris_de, extra)
        for (cl, u_, v_, z_, r_) in vida:   # la vida va al mundo con el giro de la retícula
            xw, yw = R["a_mundo"](u_, v_); figs.append((cl, xw, yw, z_, R["rot"] + r_))
        print("DETALLE", bid, len(U), "solares en la zona; quitadas:", quitadas)
    print("DETALLE cuenta", cuenta)
    if arboles:   # árboles de patio y de huerta (cajas: tronco y copa)
        a = np.array(arboles); n = len(a); bz = 1.0 + 0.45
        obs.append(mallas_cajas(e["id"] + "_arboles", COL, "arbol", gris_de("arboles"), np.tile(a[:, 0], 2), np.tile(a[:, 1], 2),
                                np.concatenate([np.full(n, 0.3), np.full(n, 3.2)]), np.concatenate([np.full(n, 0.3), np.full(n, 3.2)]),
                                np.concatenate([np.full(n, bz - 0.45), np.full(n, bz + 1.6)]), np.concatenate([np.full(n, bz + 1.8), np.full(n, bz + 5.0)]), 0.0, {**extra, "parte": "arboles"}))
    if arboles_ch:   # ahuejotes: tronco, copa ancha abajo y angosta arriba, todo escalado con el alto de cada uno
        ar = next(x for x in D["elementos"] if x["id"] == "barrio_chinampas_oriente")["medidas"]["chinampa"]["arboles"]
        a = np.array(arboles_ch); n = len(a); X, Y, Z0, Hh = a.T; f = Hh / ar["alto"]
        zc = Z0 + ar["tronco_alto"] * f; zm = zc + (Hh - ar["tronco_alto"] * f) * ar.get("copa_base_hasta", 0.5)
        lado = np.concatenate([np.full(n, ar["tronco"]), ar.get("copa_base", ar["copa"]) * np.sqrt(f), ar["copa"] * np.sqrt(f)])
        obs.append(mallas_cajas(e["id"] + "_ahuejotes", COL, "arbol", gris_de("ahuejotes"), np.tile(X, 3), np.tile(Y, 3), lado, lado,
                                np.concatenate([Z0, zc, zm]), np.concatenate([zc, zm, Z0 + Hh]), np.tile(np.mod(np.arange(n) * 37.0, 90.0), 3), {**extra, "parte": "ahuejotes"}))
    for clase in sorted(set(f_[0] for f_ in figs)):
        pts = [(p[1], p[2], p[3], p[4]) for p in figs if p[0] == clase]
        parte = "canoas" if clase in ("canoa", "remero") else ("personas" if clase in ("sentado", "persona") else "vida")
        obs += figuras("%s_%s" % (e["id"], clase), clase, pts, gris_de(parte), {**extra, "parte": parte})
    return obs

# la altura de la isla (para láminas de canal encima)
D_ISLA_Z = next(e for e in D["elementos"] if e["tipo"] == "isla")["medidas"]["z"]

OBJ = {}
for e in D["elementos"]:
    for ob in hacer(e):
        OBJ[ob.name] = ob
for e in D["elementos"]:   # zonas con detalle: después de todos los barrios
    if e["forma"] == "barrio con detalle":
        t_ = time.time()
        for ob in barrio_detalle(e): OBJ[ob.name] = ob
        print("DETALLE %s en %.1f s" % (e["id"], time.time() - t_))

# La zona de chinampas es agua con camellones: se quita de la isla (booleano)
def hueco_en_isla(zona_id):
    z = next(e for e in D["elementos"] if e["id"] == zona_id)
    bm = bmesh.new(); prisma(bm, z["medidas"]["zona"], FONDO - 1, 50)
    me = bpy.data.meshes.new("hueco_" + zona_id); bm.to_mesh(me); bm.free()
    cort = bpy.data.objects.new("hueco_" + zona_id, me)
    for isla in [o for o in COL.objects if o.get("tipo") == "isla"]:
        mod = isla.modifiers.new("hueco", "BOOLEAN"); mod.operation = "DIFFERENCE"; mod.object = cort; mod.solver = "EXACT"
        with bpy.context.temp_override(object=isla, active_object=isla):
            bpy.ops.object.modifier_apply(modifier="hueco")
    bpy.data.objects.remove(cort)
for e in D["elementos"]:   # zonas de chinampas: agua con camellones, se quitan de la isla
    if e["forma"] == "patrón" and e["tipo"] == "chinampa" or e["forma"] == "patrón urbano" and e["medidas"]["contenido"] == "chinampa":
        hueco_en_isla(e["id"])

# Canales hundidos: las corridas de canal de cada barrio se cortan de la isla (un corte por barrio). El agua del canal
# ya está puesta, al nivel del lago.
for c in CORTES_CANAL:
    t_ = time.time()
    cort = mallas_cajas("corte_canales", COL, "canal", False, c[0], c[1], c[2], c[3], FONDO - 1, 50, c[4])
    COL.objects.unlink(cort)
    for isla in [OBJ[e["id"]] for e in D["elementos"] if e["tipo"] == "isla" and e["id"] in OBJ]:
        antes = len(isla.data.polygons)
        mod = isla.modifiers.new("canales", "BOOLEAN"); mod.operation = "DIFFERENCE"; mod.object = cort
        try: mod.solver = "MANIFOLD"   # el rápido (Blender 4.5 o más nuevo); si no está, el exacto
        except TypeError: mod.solver = "EXACT"
        with bpy.context.temp_override(object=isla, active_object=isla):
            bpy.ops.object.modifier_apply(modifier="canales")
        print("CANALES", isla.name, "caras %d -> %d" % (antes, len(isla.data.polygons)))
    print("CANALES hundidos: %d corridas cortadas de la isla en %.1f s" % (len(cort.data.polygons) // 6, time.time() - t_))
    bpy.data.objects.remove(cort)

# ---------------- Relieve: sierras y volcanes de la Cuenca (relieve/relieve.png, de fuentes/relieve.mjs; INEGI y SRTM) ----------------
# Rejilla de 250 m. Se baja el nivel del lago (relieve.json → nivel_lago_msnm) y lo que queda a menos de 15 m (el fondo del
# valle, hoy ciudad) no se dibuja dentro del rectángulo del lago de la maqueta: ahí mandan lago, orilla e isla. Sombreado suave: sin aristas de rejilla en
# bordes.png. No va en profundidad.png (cuenta como cielo), para no perder precisión en la ciudad.
def hacer_relieve():
    RJ = json.load(open(os.path.join(AQUI, "relieve", "relieve.json"), encoding="utf-8"))
    img = bpy.data.images.load(os.path.join(AQUI, "relieve", "relieve.png")); img.colorspace_settings.name = "Non-Color"
    W, H = RJ["ancho"], RJ["alto"]
    Zm = np.array(img.pixels[:], dtype=np.float64).reshape(H, W, -1)[::-1, :, 0] * 65535 - RJ["nivel_lago_msnm"]; bpy.data.images.remove(img)
    print("RELIEVE máximo %.0f m sobre el lago (el Popocatépetl, %d msnm en el modelo)" % (Zm.max(), RJ["picos"][0]["msnm_modelo"]))
    I_, J_ = np.meshgrid(np.arange(W), np.arange(H)); X = RJ["x0"] + I_ * RJ["paso_m"]; Y = RJ["y1"] - J_ * RJ["paso_m"]
    V = np.stack([X.ravel(), Y.ravel(), np.maximum(Zm, -5).ravel()], 1)
    k = (J_[:-1, :-1] * W + I_[:-1, :-1]).ravel()
    Q = np.stack([k, k + W, k + W + 1, k + 1], 1)
    lag = np.array(next(e for e in D["elementos"] if e["tipo"] == "agua")["medidas"]["poligono"]); lx0, ly0 = lag.min(0); lx1, ly1 = lag.max(0)
    cx_, cy_ = V[Q, 0].mean(1), V[Q, 1].mean(1); fuera = (cx_ < lx0) | (cx_ > lx1) | (cy_ < ly0) | (cy_ > ly1)
    Q = Q[(Zm.ravel()[Q] >= 15).any(1) | fuera]   # un cuadro se queda si alguna esquina sube 15 m o más, o si está fuera del lago
    me = bpy.data.meshes.new("relieve"); me.from_pydata(V.tolist(), [], Q.tolist())
    me.validate(); me.update()
    me.shade_smooth() if hasattr(me, "shade_smooth") else me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    ob = bpy.data.objects.new("relieve", me); COL.objects.link(ob); ob["tipo"] = "relieve"; ob["gris"] = False
    ob["fuente"] = RJ["fuente"]; ob["licencia"] = RJ["datos_y_licencia"]
    import bmesh as _bm   # quita los vértices sueltos (los del fondo del valle)
    b = _bm.new(); b.from_mesh(me); _bm.ops.delete(b, geom=[v for v in b.verts if not v.link_faces], context="VERTS"); b.to_mesh(me); b.free()
    print("RELIEVE", len(me.polygons), "cuadros")
    return ob
OBJ["relieve"] = hacer_relieve()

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

LUZ = Vector((-0.5, -0.35, 0.8)).normalized()   # desde arriba y el suroeste: solo aclara u oscurece cada cara
def emision_sombreada(nombre, rgba):
    """Color por cara = color · (0.78 + 0.28 · normal·LUZ), con tope 1: las caras de arriba llevan el color exacto;
    las verticales bajan entre 8 % (poniente) y 36 % (oriente). No hay sombras arrojadas."""
    m = bpy.data.materials.new(nombre); m.use_nodes = True
    nt = m.node_tree; nt.nodes.clear()
    geo_ = nt.nodes.new("ShaderNodeNewGeometry")
    dot = nt.nodes.new("ShaderNodeVectorMath"); dot.operation = "DOT_PRODUCT"; dot.inputs[1].default_value = LUZ
    f = nt.nodes.new("ShaderNodeMath"); f.operation = "MULTIPLY_ADD"; f.inputs[1].default_value = 0.28; f.inputs[2].default_value = 0.78; f.use_clamp = True
    esc = nt.nodes.new("ShaderNodeVectorMath"); esc.operation = "SCALE"; esc.inputs[0].default_value = rgba[:3]
    em = nt.nodes.new("ShaderNodeEmission"); em.inputs["Strength"].default_value = 1
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    nt.links.new(geo_.outputs["Normal"], dot.inputs[0]); nt.links.new(dot.outputs["Value"], f.inputs[0])
    nt.links.new(f.outputs[0], esc.inputs["Scale"]); nt.links.new(esc.outputs[0], em.inputs["Color"]); nt.links.new(em.outputs[0], out.inputs["Surface"])
    return m

def por_peldano(nt, ob):
    """Nodo que vale 1 en los peldaños nones y 0 en los pares (por la altura): sirve para que se distingan."""
    geo_ = nt.nodes.new("ShaderNodeNewGeometry"); sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    a = nt.nodes.new("ShaderNodeMath"); a.operation = "MULTIPLY_ADD"
    a.inputs[1].default_value = 1 / (2 * ob["peralte_real"]); a.inputs[2].default_value = -(ob["z_pie"] + 0.01) / (2 * ob["peralte_real"])
    fr = nt.nodes.new("ShaderNodeMath"); fr.operation = "FRACT"
    gt = nt.nodes.new("ShaderNodeMath"); gt.operation = "GREATER_THAN"; gt.inputs[1].default_value = 0.5
    nt.links.new(geo_.outputs["Position"], sep.inputs[0]); nt.links.new(sep.outputs["Z"], a.inputs[0]); nt.links.new(a.outputs[0], fr.inputs[0]); nt.links.new(fr.outputs[0], gt.inputs[0])
    return gt

def mat_color(ob):
    if ob.get("tipo") == "guia": return emision("guia", lin((20, 20, 20)))
    cs = color_supuesto(ob.name, ob.get("tipo")) if ob.get("gris") else None
    if cs:
        c = cs
    elif ob.get("gris"):
        et = ob.get("etapa", "")
        orden = ["I", "II", "III", "IVa", "IVb", "V", "VI"]
        c = GRIS_ETAPAS[orden.index(et)] if et in orden else GRIS
    else:
        c = PALETA[ob["tipo"]]
    m = emision_sombreada("c_" + ob["tipo"] + ("_gris" if ob.get("gris") and not cs else ""), lin(c))
    if ob.get("peldanos"):   # peldaños: uno sí y uno no, 12 % más oscuro (desde abajo solo se ven los peraltes)
        nt = m.node_tree; gt = por_peldano(nt, ob)
        f = next(n for n in nt.nodes if n.type == "MATH" and n.operation == "MULTIPLY_ADD" and n.use_clamp)
        esc = next(n for n in nt.nodes if n.type == "VECT_MATH" and n.operation == "SCALE")
        k = nt.nodes.new("ShaderNodeMath"); k.operation = "MULTIPLY_ADD"; k.inputs[1].default_value = -0.12; k.inputs[2].default_value = 1
        mul = nt.nodes.new("ShaderNodeMath"); mul.operation = "MULTIPLY"
        nt.links.new(gt.outputs[0], k.inputs[0]); nt.links.new(f.outputs[0], mul.inputs[0]); nt.links.new(k.outputs[0], mul.inputs[1]); nt.links.new(mul.outputs[0], esc.inputs["Scale"])
    return m

MATS = {}
def material(clave, fn):
    if clave not in MATS: MATS[clave] = fn()
    return MATS[clave]

def pintar(modo):
    """modo: color | mascara | profundidad | bordes"""
    for ob in list(COL.objects) + list(GUIAS.objects) + (list(CORTE.objects) if "CORTE" in globals() else []):
        if ob.type != "MESH": continue
        if ob.get("tipo") == "relieve": ob.hide_render = modo == "profundidad"   # cuenta como cielo en la profundidad
        if modo == "color":
            et = ob.get("etapa", "")
            clave = ("color", ob.get("tipo"), bool(ob.get("gris")), et if ob.get("gris") else "", ob.name if ob.get("peldanos") else "", color_supuesto(ob.name, ob.get("tipo")) if ob.get("gris") else None)
            m = material(clave, lambda ob=ob: mat_color(ob))
        elif modo == "mascara":
            m = material(("mascara", ob.get("tipo")), lambda ob=ob: emision("m_" + ob["tipo"], lin(MASCARA.get(ob["tipo"], (255, 255, 255)))))
        elif modo == "guia":
            g_ = guia_de(ob); m = material(("guia", g_), lambda g_=g_: emision("g_" + g_, lin(GUIA[g_][0])))
        elif modo == "profundidad":
            m = material(("prof",), mat_profundidad)
        elif modo == "normales":
            m = material(("normales", ob.name if ob.get("peldanos") else ""), lambda ob=ob: mat_normales(ob))
        else:
            m = material(("blanco",), lambda: emision("blanco", (1, 1, 1, 1)))
        ob.data.materials.clear(); ob.data.materials.append(m)

def mat_normales(ob=None):   # normal de mundo → color 0.5 + 0.5·n (para sacar bordes de quiebre)
    m = bpy.data.materials.new("normales"); m.use_nodes = True
    nt = m.node_tree; nt.nodes.clear()
    geo_ = nt.nodes.new("ShaderNodeNewGeometry")
    vm = nt.nodes.new("ShaderNodeVectorMath"); vm.operation = "MULTIPLY_ADD"
    vm.inputs[1].default_value = (0.5, 0.5, 0.5); vm.inputs[2].default_value = (0.5, 0.5, 0.5)
    em = nt.nodes.new("ShaderNodeEmission"); em.inputs["Strength"].default_value = 1
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    nt.links.new(geo_.outputs["Normal"], vm.inputs[0]); nt.links.new(vm.outputs[0], em.inputs["Color"]); nt.links.new(em.outputs[0], out.inputs["Surface"])
    if ob is not None and ob.get("peldanos"):
        # escalinata: en los peldaños nones se escribe la normal «hacia arriba» para que bordes.png marque una
        # línea por peldaño aunque desde abajo solo se vean los peraltes (todos con la misma normal)
        gt = por_peldano(nt, ob); mix = nt.nodes.new("ShaderNodeMix"); mix.data_type = "VECTOR"
        mix.inputs["A"].default_value = (0.5, 0.5, 0.5); mix.inputs["B"].default_value = (0.5, 0.5, 1.0)
        nt.links.new(vm.outputs[0], mix.inputs["A"]); nt.links.new(gt.outputs[0], mix.inputs["Factor"]); nt.links.new(mix.outputs["Result"], em.inputs["Color"])
    return m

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
    cd.clip_end = 120000   # el Popocatépetl está a 70 km
    return cd

def poner_camara(c):
    ob = bpy.data.objects.new(c["id"], datos_camara(c["id"], c["lente_mm"], c["sensor_mm"], c["pos"][2]))
    CAMS.objects.link(ob)
    ob.location = c["pos"]; ob.rotation_mode = "QUATERNION"
    # «alabeo_grados»: giro sobre el eje de la vista (solo la vista calcada de la foto del Zócalo lo usa)
    ob.rotation_quaternion = mirar(c["pos"], c["mira"]) @ Quaternion((0, 0, 1), math.radians(c.get("alabeo_grados", 0)))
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

# ---------------- Lugares (vista cercana) y viaje: vuelo de cada parada a la siguiente (datos.json → lugares, viaje) ----------------
# La cámara viaja de la cámara de una parada a la de la siguiente, con arranque y frenado suaves; la mira y la lente
# cambian al mismo paso y, en los vuelos largos, sube en arco («arco_m»). Lleva una clave por cuadro (no depende de las
# curvas de Blender).
LUG = {l["id"]: poner_camara({"id": "lugar-" + l["id"], **l["camara"]}) for l in D.get("lugares", [])}
PASOS = D.get("viaje", {}).get("pasos", [])
VIA = {p["id"]: poner_camara({**p["camara"], "id": "viaje-" + p["id"]}) for p in PASOS}
def poner_vuelo(p):
    a, b, n = next(q for q in PASOS if q["id"] == p["vuelo"]["desde"])["camara"], p["camara"], p["vuelo"]["cuadros"]
    ob = bpy.data.objects.new("vuelo-" + p["id"], datos_camara("vuelo-" + p["id"], a["lente_mm"], a["sensor_mm"], a["pos"][2]))
    CAMS.objects.link(ob); ob.rotation_mode = "QUATERNION"
    q_ant = None
    for k in range(n):
        t = k / (n - 1); s = t * t * t * (t * (6 * t - 15) + 10)   # 0 → 1 con velocidad y aceleración cero en los extremos
        pos = Vector(a["pos"]).lerp(Vector(b["pos"]), s); mira = Vector(a["mira"]).lerp(Vector(b["mira"]), s)
        pos.z += p["vuelo"].get("arco_m", 0) * math.sin(math.pi * s) ** 2
        q = mirar(pos, mira)
        if q_ant is not None and q_ant.dot(q) < 0: q.negate()
        q_ant = q
        ob.location = pos; ob.rotation_quaternion = q
        ob.data.lens = a["lente_mm"] * (b["lente_mm"] / a["lente_mm"]) ** s
        ob.data.clip_start = max(0.3, pos.z / 50); ob.data.clip_end = 120000
        ob.keyframe_insert("location", frame=k + 1); ob.keyframe_insert("rotation_quaternion", frame=k + 1)
        ob.data.keyframe_insert("lens", frame=k + 1); ob.data.keyframe_insert("clip_start", frame=k + 1)
    return ob
VUELO = {p["id"]: poner_vuelo(p) for p in PASOS if p.get("vuelo")}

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
# Las etapas I a VI quedan dentro de la VII: en los renders normales se apagan (solo se ven en el corte y en los
# cuadros de etapas). En el corte, de las etapas interiores solo entra la pirámide (y la plataforma de la IVb).
INTERIORES = {o.name for o in COL.objects if o.name.startswith(ct["elemento"]) and (o.get("etapa") or "VII") != "VII"}
for n_ in INTERIORES: COL.objects[n_].hide_render = True
def poner_corte():
    piezas = [o for o in COL.objects if o.name.startswith(ct["elemento"]) and not (o.name in INTERIORES and o.get("parte"))]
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
    for o in PIEZAS_CORTE: o.hide_render = si or o.name in INTERIORES
    CORTE.hide_render = not si

# ---------------- Cuadros clave de las etapas del Templo Mayor (datos.json → etapas) ----------------
ETAPAS_CAM = poner_camara({"id": "etapas", **D["etapas"]["camara"]})
def con_etapa(n):   # deja a la vista solo la etapa «n» del Templo Mayor (None: como estaba)
    for o in COL.objects:
        if o.name.startswith(ct["elemento"]):
            o.hide_render = (o.name in INTERIORES) if n is None else (o.get("etapa") or "VII") != n

# ---------------- Planta (cenital ortográfica) ----------------
pd_ = bpy.data.cameras.new("planta"); pd_.type = "ORTHO"; pd_.ortho_scale = pl["ancho_m"]; pd_.clip_start = 1; pd_.clip_end = pl["altura"] + 100
PLANTA = bpy.data.objects.new("planta", pd_); CAMS.objects.link(PLANTA)
PLANTA.location = (pl["centro"][0], pl["centro"][1], pl["altura"])

# ---------------- Retícula deformada lejos del centro (revisión de A, A5) ----------------
import numpy as np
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
DET_ = next((x for x in D["elementos"] if x.get("forma") == "barrio con detalle"), None)
DF_ = DET_ and DET_["medidas"].get("deformar")
if DF_:
    cal_ = [x["medidas"]["linea"] for x in D["elementos"] if x["tipo"] == "calzada" and "linea" in x["medidas"]]
    hechas_ = set(); n_ = 0
    for ob in list(COL.objects):
        if ob.type != "MESH" or not (ob.name.startswith("barrio") or ob.name.startswith("isla_")) or ob.data.name in hechas_: continue
        hechas_.add(ob.data.name); me = ob.data; co = np.empty(len(me.vertices) * 3); me.vertices.foreach_get("co", co); co = co.reshape(-1, 3)
        Mw = np.array(ob.matrix_world); W = co @ Mw[:3, :3].T + Mw[:3, 3]
        W[:, 0], W[:, 1] = deformar_xy(W[:, 0], W[:, 1], DF_, cal_)
        co = (W - Mw[:3, 3]) @ np.linalg.inv(Mw[:3, :3]).T; me.vertices.foreach_set("co", co.ravel()); me.update(); n_ += 1
    print("DEFORMAR", n_, "mallas")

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
if "--sin-guardar" not in ARGS:   # --sin-guardar: para renders sueltos (p. ej. --extra) sin reescribir maqueta.blend
    GUARDAR = [x.split("=", 1)[1] for x in ARGS if x.startswith("--guardar=")]   # --guardar=<ruta>: otra ruta (p. ej. la zona de prueba)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(AQUI, GUARDAR[0] if GUARDAR else "maqueta.blend"), compress=True)
print("MAQUETA", len(COL.objects), "objetos;", sum(len(o.data.polygons) for o in COL.objects if o.type == "MESH"), "caras; armado en %.1f s" % (time.time() - T0))

if "--sin-renders" in ARGS:
    sys.exit(0)

# =====================================================================================
# Renders (partes 3 y 4): por vista, 4 tipos en referencias/<vista>/
#   color.png        colores planos por tipo, sin sombras (gris = sin fuente)
#   profundidad.png  16 bits gris; 65535 = lo más cercano, 1 = lo más lejano, 0 = cielo; rango en info.json
#   bordes.png       líneas blancas sobre negro (como las espera quien pinta), sacadas de la imagen: cambio de tipo (máscara), quiebre de normal (> ~25°)
#                    o salto/arista en la profundidad (Freestyle tardaba más de 8 min por vista con la ciudad llena)
#   mascara.png      un color por tipo (MASCARA), cielo negro
#   guia.png         un color plano por clase de cosa (GUIA): persona, puesto, mercancía, objeto, canoa, agua, vegetación,
#                    construcción con fuente, puerta, suelo, madera, construcción sin fuente y cielo. Leyenda: referencias/leyenda.json
# =====================================================================================
import numpy as np, struct, zlib
REF = os.path.join(AQUI, "referencias")
VL = ESC.view_layers[0]
SOLO = [a.split("=", 1)[1].split(",") for a in ARGS if a.startswith("--solo=")]
SOLO = SOLO[0] if SOLO else None   # para pruebas: --solo=1-aerea-oeste,planta

# leyenda de mascara.png y guia.png (la lee revisar-pintada.py y va al prompt de quien pinte)
_masc = {}
for _t, _c in MASCARA.items(): _masc.setdefault("%d,%d,%d" % _c, _t)
os.makedirs(REF, exist_ok=True)
json.dump({"nota": "Generado por maqueta.py. mascara.png: un color por tipo (cielo negro). guia.png: un color plano por clase de cosa, sin sombra.",
           "mascara": {"0,0,0": "cielo", **_masc},
           "guia": {k: {"color": list(v[0]), "que_es": v[1]} for k, v in GUIA.items()},
           "guia_de_cada_tipo": {**GUIA_DE, "(construcción en gris)": "sin_fuente"}},
          open(os.path.join(REF, "leyenda.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

def png16(ruta, gris):   # PNG gris de 16 bits (sin dependencias)
    h, w = gris.shape
    filas = np.zeros((h, 1 + 2 * w), dtype=np.uint8)
    filas[:, 1:] = gris.astype(">u2").view(np.uint8).reshape(h, 2 * w)
    trozo = lambda t, d: struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xffffffff)
    with open(ruta, "wb") as f:
        f.write(b"\x89PNG\r\n\x1a\n" + trozo(b"IHDR", struct.pack(">IIBBBBB", w, h, 16, 0, 0, 0, 0))
                + trozo(b"IDAT", zlib.compress(filas.tobytes(), 6)) + trozo(b"IEND", b""))

def ajustes(modo):
    exacto = modo in ("mascara", "guia", "profundidad", "normales")
    ESC.eevee.taa_render_samples = 1 if exacto else 16
    ESC.render.filter_size = 0.0 if exacto else 1.5
    ESC.render.use_freestyle = False
    fmt = ESC.render.image_settings
    if modo in ("profundidad", "normales"):
        fmt.file_format = "OPEN_EXR"; fmt.color_depth = "32"; fmt.color_mode = "RGB"
    else:
        fmt.file_format = "PNG"; fmt.color_depth = "8"; fmt.color_mode = "RGB"
    cielo({"color": lin(CIELO), "bordes": (1, 1, 1, 1), "guia": lin(GUIA["cielo"][0])}.get(modo, (0, 0, 0, 1)))
    pintar(modo)

def png8(ruta, gris):   # PNG gris de 8 bits (sin dependencias)
    h, w = gris.shape
    filas = np.zeros((h, 1 + w), dtype=np.uint8); filas[:, 1:] = gris
    trozo = lambda t, d: struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xffffffff)
    with open(ruta, "wb") as f:
        f.write(b"\x89PNG\r\n\x1a\n" + trozo(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 0, 0, 0, 0))
                + trozo(b"IDAT", zlib.compress(filas.tobytes(), 6)) + trozo(b"IEND", b""))

def leer(ruta, res, canales=3):
    img = bpy.data.images.load(ruta)
    px = np.array(img.pixels[:], dtype=np.float32).reshape(res[1], res[0], 4)[::-1, :, :canales]
    bpy.data.images.remove(img)
    return px

def bordes(prof, normales, mascara):
    """Líneas donde cambia la máscara (tipo), donde se quiebra la normal (> ~25°) o donde la inversa de la
    profundidad no es lineal (saltos y aristas; en un plano 1/z es lineal en pantalla)."""
    e = np.zeros(prof.shape, dtype=bool)
    hay = prof > 0
    w = np.where(hay, 1.0 / np.maximum(prof, 1e-6), 0.0)
    for eje in (0, 1):
        a = lambda k: np.roll(w, k, axis=eje)
        seg = np.abs(a(1) - 2 * w + a(-1)) > 0.02 * np.maximum(w, 1e-9)
        e |= seg & hay
        e |= hay != np.roll(hay, 1, axis=eje)
        n2 = np.roll(normales, 1, axis=eje)
        dot = ((normales - .5) * (n2 - .5)).sum(-1) / 0.25
        e |= (dot < 0.9) & hay & np.roll(hay, 1, axis=eje)
        e |= np.abs(mascara - np.roll(mascara, 1, axis=eje)).sum(-1) > 0.05
    e[0, :] = e[-1, :] = False; e[:, 0] = e[:, -1] = False
    return np.where(e, 255, 0).astype(np.uint8)   # línea blanca, fondo negro

TIEMPOS = {}
def render_vista(cam, carpeta, info, cuadro=1, res=(1920, 1080)):
    t_ = time.time()
    _render_vista(cam, carpeta, info, cuadro, res)
    TIEMPOS[carpeta] = round(time.time() - t_, 1)

def _render_vista(cam, carpeta, info, cuadro=1, res=(1920, 1080)):
    os.makedirs(os.path.join(REF, carpeta), exist_ok=True)
    ESC.camera = cam; ESC.frame_set(cuadro)
    ESC.render.resolution_x, ESC.render.resolution_y = res
    for modo in ("color", "mascara", "guia", "profundidad", "normales"):
        ajustes(modo)
        ruta = os.path.join(REF, carpeta, modo + (".exr" if modo in ("profundidad", "normales") else ".png"))
        ESC.render.filepath = ruta
        bpy.ops.render.render(write_still=True)
        if modo == "normales":
            nor = leer(ruta, res); os.remove(ruta)
            masc = leer(os.path.join(REF, carpeta, "mascara.png"), res)
            png8(os.path.join(REF, carpeta, "bordes.png"), bordes(px, nor, masc))
        if modo == "profundidad":
            px = leer(ruta, res)[:, :, 0]; os.remove(ruta)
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
    if quiere(c["id"]): render_vista(CAM[c["id"]], c["id"], {"vista": c["nombre"], "pos": c["pos"], "mira": c["mira"], "lente_mm": c["lente_mm"], "no_inventar": D["anti_ia"]["comun"] + (c.get("no_inventar") or [])})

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

# Fase 1c · cuadros clave del Templo Mayor creciendo, etapa por etapa (referencias/etapas/<n>-<etapa>/)
if quiere("etapas"):
    et_ = D["etapas"]
    for i, n in enumerate(et_["orden"]):
        con_etapa(n)
        e_ = next(e for e in D["elementos"] if e["tipo"] == "templo" and e.get("etapa") == n and e["id"].startswith(ct["elemento"]))
        render_vista(ETAPAS_CAM, "%s/%d-%s" % (et_["carpeta"], i + 1, n), {"vista": "Templo Mayor, etapa " + n, "etapa": n, "nombre": e_["nombre"], "sin_fuente": e_["sin_fuente"],
                     "pos": et_["camara"]["pos"], "mira": et_["camara"]["mira"], "lente_mm": et_["camara"]["lente_mm"]})
    con_etapa(None)

# Lugares: la vista de llegada completa (referencias/lugares/<id>/) y los cuadros del vuelo, solo en color
# (vuelos-cuadros/<id>/NNN.png, no se suben: pagina/fuentes/construir.mjs hace con ellos los videos de la página).
#   --solo=lugares   las vistas de llegada      --solo=vuelos   todos los vuelos      --solo=vuelo-<id>   uno
vu_ = D.get("vuelos", {})
for l in D.get("lugares", []):
    if quiere("lugares") or quiere("lugar-" + l["id"]):
        render_vista(LUG[l["id"]], "%s/%s" % (vu_["carpeta"], l["id"]), {"vista": l["nombre"], "pos": l["camara"]["pos"], "mira": l["camara"]["mira"], "lente_mm": l["camara"]["lente_mm"]})
# Paradas cercanas (datos.json → cercanas): vistas a la altura de la gente, con figuras con postura, para pintar.
#   --solo=cercanas   todas      --solo=cercana-<id>   una
for c in D.get("cercanas", []):
    if quiere("cercanas") or quiere("cercana-" + c["id"]):
        render_vista(poner_camara({"id": "cercana-" + c["id"], **c["camara"]}), "cercanas/" + c["id"], {"vista": c["nombre"], "pos": c["camara"]["pos"], "mira": c["camara"]["mira"], "lente_mm": c["camara"]["lente_mm"], "no_inventar": D["anti_ia"]["comun"] + (c.get("no_inventar") or [])})
# Vistas extra: --extra=<json: {"vistas": [{id, nombre, pos, mira, lente_mm, no_inventar}]}> → referencias/nuevas/<id>/ (mismos cinco archivos)
for a_ in ARGS:
    if a_.startswith("--extra="):
        for c in json.load(open(os.path.join(AQUI, a_.split("=", 1)[1]), encoding="utf-8"))["vistas"]:
            render_vista(poner_camara({"sensor_mm": 36, **c}), "nuevas/" + c["id"], {"vista": c["nombre"], "pos": c["pos"], "mira": c["mira"], "lente_mm": c["lente_mm"], "no_inventar": D["anti_ia"]["comun"] + (c.get("no_inventar") or [])})

# Revisión: --revision=<carpeta> → color de cada parada del viaje (NN-<id>.webp), la vista aérea completa y la zona de
# prueba, a 1280 × 720, para comparar antes y después de un cambio de la maqueta (revision/LEEME.md).
REVISION_EXTRA = [{"id": "aerea-completa", "pos": [300, -3300, 2600], "mira": [0, 150, 0], "lente_mm": 24},
                  {"id": "zona-prueba-oriente", "pos": [860, -120, 45], "mira": [520, 0, 2], "lente_mm": 28},
                  {"id": "zona-cerca", "pos": [712, 40, 16], "mira": [650, 75, 1], "lente_mm": 28},      # a 200 m de la cámara de «chinampas»: lleva el detalle cercano
                  {"id": "zona-patios", "pos": [560, -60, 60], "mira": [520, -10, 1], "lente_mm": 28}]   # lejos de las paradas: forma simple
for a_ in ARGS:
    if a_.startswith("--revision="):
        sal_ = os.path.join(AQUI, a_.split("=", 1)[1]); os.makedirs(sal_, exist_ok=True)
        ajustes("color"); ESC.render.resolution_x, ESC.render.resolution_y = 1280, 720
        lista_ = [("%02d-%s" % (i + 1, p["id"]), VIA[p["id"]]) for i, p in enumerate(PASOS)]
        lista_ += [(c["id"], poner_camara({"sensor_mm": 36, **c, "id": "rev-" + c["id"]})) for c in REVISION_EXTRA]
        fmt_ = ESC.render.image_settings; fmt_.file_format = "WEBP"; fmt_.quality = 80; fmt_.color_mode = "RGB"
        for nom_, cam_ in lista_:
            ESC.camera = cam_; ESC.frame_set(1); ESC.render.filepath = os.path.join(sal_, nom_ + ".webp")
            bpy.ops.render.render(write_still=True); print("REVISION", nom_)
        ESC.render.resolution_x, ESC.render.resolution_y = 1920, 1080

for p in PASOS:   # el vuelo que llega a cada parada del viaje (la primera no tiene)
    if p.get("vuelo") and (quiere("vuelos") or quiere("vuelo-" + p["id"])):
        t_ = time.time(); n_ = p["vuelo"]["cuadros"]
        carpeta = os.path.join(AQUI, "vuelos-cuadros", p["id"]); os.makedirs(carpeta, exist_ok=True)
        for viejo in os.listdir(carpeta):   # cuadros de un vuelo anterior más largo: fuera (la carpeta no se sube)
            if viejo.endswith(".png") and int(viejo[:3]) > n_: os.remove(os.path.join(carpeta, viejo))
        ESC.camera = VUELO[p["id"]]; ESC.render.resolution_x, ESC.render.resolution_y = vu_["resolucion"]
        ajustes("color")
        for k in range(1, n_ + 1):
            ESC.frame_set(k); ESC.render.filepath = os.path.join(carpeta, "%03d.png" % k)
            bpy.ops.render.render(write_still=True)
        TIEMPOS["vuelo-" + p["id"]] = round(time.time() - t_, 1)
        print("VUELO", p["id"], n_, "cuadros en %.1f s" % (time.time() - t_))
ESC.frame_set(1); ESC.render.resolution_x, ESC.render.resolution_y = 1920, 1080

# Etiquetas del viaje: cada punto (metros) proyectado con la cámara de su parada → lugar en la imagen (0-1 desde arriba
# a la izquierda). «dentro»: cae en el cuadro; «tapado»: algo lo cubre desde la cámara a más de 15 m del punto (más cerca es la cara visible de la misma pieza, en el mismo lugar de la imagen); «delante_m»: cuánto antes pega el rayo; «toca»: qué pieza se ve ahí.
if PASOS and (quiere("etiquetas") or quiere("vuelos")):
    from bpy_extras.object_utils import world_to_camera_view
    bpy.context.view_layer.update(); dg_ = bpy.context.evaluated_depsgraph_get()
    sale = {"nota": "Generado por maqueta.py (--solo=etiquetas): lugar en la imagen de cada punto de datos.json → viaje, proyectado con la cámara de su parada. x, y de 0 a 1 desde arriba a la izquierda.", "pasos": []}
    for p in PASOS:
        cam = VIA[p["id"]]; o = cam.matrix_world.translation; ets = []
        for et in p["etiquetas"]:
            P_ = Vector(et["punto"]); v = world_to_camera_view(ESC, cam, P_); d = P_ - o
            hit, loc, _n, _i, ob_, _m = ESC.ray_cast(dg_, o, d.normalized())
            ets.append({"id": et["id"], "x": round(v.x, 4), "y": round(1 - v.y, 4), "dentro": bool(v.z > 0 and 0.02 < v.x < 0.98 and 0.03 < v.y < 0.97),
                        "tapado": bool(hit and (loc - o).length < d.length - 15), "delante_m": round(d.length - (loc - o).length, 1) if hit else 0, "toca": ob_.name if hit else "", "distancia_m": round(d.length, 1)})
            print("ETIQUETA", p["id"], ets[-1])
        sale["pasos"].append({"id": p["id"], "etiquetas": ets})
    os.makedirs(os.path.join(REF, D["viaje"]["carpeta"]), exist_ok=True)
    json.dump(sale, open(os.path.join(REF, D["viaje"]["carpeta"], "etiquetas.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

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
    for i, c in enumerate([c for c in D["camaras"] if not c["id"].startswith("7-")]):   # las seis vistas de la fase 1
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
print("TIEMPOS", json.dumps(TIEMPOS))
print("RENDERS LISTOS en %.1f s (todo el script: %.1f s)" % (sum(TIEMPOS.values()), time.time() - T0))
