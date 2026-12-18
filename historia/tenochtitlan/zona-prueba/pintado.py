# Render con aspecto pintado de la zona de prueba, con la paleta de la vista aérea pintada (sin IA: todo en Blender).
#   blender -b -P maqueta.py -- --solo=ninguna --guardar=zona-prueba/zona.blend
#   blender -b zona-prueba/zona.blend -P zona-prueba/pintado.py [-- --antes=<color.png del render de antes>]
# 1. Paleta: en la pintura aérea (pagina/img/aerea-pintada-1920.webp) toma, para cada tipo de la máscara de esa misma
#    cámara (referencias/7-aerea-diagonal/mascara.png), la mediana del color pintado lejos de las orillas. Los tipos que
#    la aérea no tiene (techo de paja, azotea, patio…) salen de esos colores con una regla escrita abajo. Todo va a
#    zona-prueba/paleta-aerea.json.
# 2. Materiales del kit (plantilla/modelos/kit/npr.py, toon pintado con pincel, papel y sombras de color), sol de tarde y
#    cielo frío (kit/luz.py), biseles en las casas de la zona y ahuejotes de tarjetas pintadas (kit/follaje.py) en
#    lugar de las cajas.
# 3. Render de la cámara de la zona → zona-prueba/img/pintado-maqueta.webp (y copias webp de las guías para comparar).
import bpy, colorsys, json, math, os, random, sys
import numpy as np
from mathutils import Vector

AQUI = os.path.dirname(os.path.abspath(__file__)); TEN = os.path.dirname(AQUI); REPO = os.path.dirname(os.path.dirname(TEN))
sys.path.insert(0, os.path.join(REPO, "plantilla", "modelos", "kit"))
import npr, luz, follaje, pintado as pin
ARGS = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
arg = lambda k, d=None: next((a.split("=", 1)[1] for a in ARGS if a.startswith("--" + k + "=")), d)
D = json.load(open(os.path.join(TEN, "datos.json"), encoding="utf-8"))
ZONA = next(e for e in D["elementos"] if e["forma"] == "barrio con detalle")
VISTA = json.load(open(os.path.join(AQUI, "vista.json"), encoding="utf-8"))["vistas"][0]
IMG = os.path.join(AQUI, "img"); os.makedirs(IMG, exist_ok=True)

# ---------------- 1 · Paleta de la aérea pintada ----------------
def leer(ruta):   # → (alto, ancho, 3) en sRGB 0-255, fila 0 arriba
    im = bpy.data.images.load(ruta, check_existing=False); w, h = im.size
    px = np.empty(w * h * 4, dtype=np.float32); im.pixels.foreach_get(px); bpy.data.images.remove(im)
    return (px.reshape(h, w, 4)[::-1, :, :3] * 255.0)

pint = leer(os.path.join(TEN, "pagina", "img", "aerea-pintada-1920.webp"))
masc = np.rint(leer(os.path.join(TEN, "referencias", "7-aerea-diagonal", "mascara.png"))).astype(np.int32)
if masc.shape[:2] != pint.shape[:2]:   # la máscara se lleva al tamaño de la pintura (vecino más cercano)
    yi = (np.arange(pint.shape[0]) * masc.shape[0] / pint.shape[0]).astype(int); xi = (np.arange(pint.shape[1]) * masc.shape[1] / pint.shape[1]).astype(int)
    masc = masc[yi][:, xi]
clave = masc[..., 0] * 65536 + masc[..., 1] * 256 + masc[..., 2]
lejos = np.ones(clave.shape, dtype=bool)   # lejos de las orillas: los 8 vecinos a 2 px son del mismo tipo
for dy in (-2, 0, 2):
    for dx in (-2, 0, 2):
        lejos &= np.roll(np.roll(clave, dy, 0), dx, 1) == clave
leyenda = json.load(open(os.path.join(TEN, "referencias", "leyenda.json"), encoding="utf-8"))["mascara"]
AEREA, CUENTA = {}, {}
for k, tipo in leyenda.items():
    r, g, b = (int(c) for c in k.split(",")); sel = lejos & (clave == r * 65536 + g * 256 + b)
    if sel.sum() >= 150:
        AEREA[tipo] = [round(float(np.median(pint[..., i][sel]))) for i in range(3)]; CUENTA[tipo] = int(sel.sum())

def hsv(c): return colorsys.rgb_to_hsv(*(x / 255 for x in c))
def rgb(h, s, v): return [round(x * 255) for x in colorsys.hsv_to_rgb(h % 1, min(1, max(0, s)), min(1, max(0, v)))]
def escala(c, f): return [min(255, round(x * f)) for x in c]
base = lambda *ts: next((AEREA[t] for t in ts if t in AEREA), [190, 170, 130])
isla, casa, templo, plat = base("isla", "calle"), base("casa", "isla"), base("templo", "plataforma"), base("plataforma", "templo")
h_, s_, v_ = hsv(isla)
REGLA = {   # tipos que la aérea no tiene: de dónde sale su color
    "techo_paja": (rgb(0.105, max(s_ * 1.35, 0.38), v_ * 0.92), "tono de paja (38°) con el valor del suelo de la aérea y algo más de saturación"),
    "azotea":     (escala(templo, 1.02), "estuco del templo de la aérea"),
    "cimiento":   (escala(plat, 0.8), "plataforma de la aérea, 20 % más oscura"),
    "patio":      (escala(isla, 1.03), "suelo de la isla de la aérea"),
    "altar":      (templo, "estuco del templo de la aérea"),
    "temazcal":   (escala(casa, 0.9), "casa de la aérea, 10 % más oscura"),
    "embarcadero": (escala(plat, 0.85), "plataforma de la aérea, 15 % más oscura"),
    "hueco":      (escala(casa, 0.35), "casa de la aérea, muy oscura"),
}
for t, alts in (("canal", ("agua",)), ("cultivo", ("chinampa",)), ("chinampa", ("cultivo",)), ("calle", ("isla",)), ("orilla", ("isla",)), ("calzada", ("calle",)),
                ("dique", ("calzada",)), ("puente", ("dique", "calzada")), ("canoa", ("dique", "calzada")), ("persona", ("casa",)), ("acueducto", ("plataforma",)),
                ("mercancia", ("casa",)), ("puesto", ("casa",)), ("objeto", ("casa",)), ("estuco", ("templo",)), ("pintura_roja", ("templo",)), ("pintura_azul", ("templo",))):
    alt = next((a for a in alts if a in AEREA), None)
    if t not in AEREA and alt: REGLA[t] = (AEREA[alt], "como «%s» de la aérea" % alt)
if "arbol" not in AEREA:   # la aérea no deja ver árboles sueltos: verde del cultivo, más oscuro y más frío
    v_ = AEREA.get("chinampa") or AEREA.get("cultivo") or [100, 120, 70]; hh, ss, vv = hsv(v_)
    REGLA["arbol"] = (rgb(hh + 0.03, ss * 1.1, vv * 0.8), "verde de las chinampas de la aérea, 20 % más oscuro y algo más frío")
PALETA = {**{t: c for t, (c, _) in REGLA.items()}, **AEREA}
json.dump({"nota": "Generado por zona-prueba/pintado.py. «aerea»: mediana del color pintado (sRGB) de cada tipo de la máscara en la vista aérea pintada, lejos de las orillas; «pixeles»: cuántos. «derivados»: tipos que la aérea no tiene y su regla.",
           "aerea": AEREA, "pixeles": CUENTA, "derivados": {t: {"color": c, "regla": r} for t, (c, r) in REGLA.items() if t not in AEREA}},
          open(os.path.join(AQUI, "paleta-aerea.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("PALETA", json.dumps(PALETA))

# ---------------- 2 · Materiales, luz, biseles y árboles ----------------
hexa = lambda c: "%02X%02X%02X" % tuple(int(x) for x in c)
APLANADO = {"casa": 0.7, "azotea": 0.8, "cimiento": 0.6, "patio": 0.5, "isla": 0.5, "calle": 0.5, "templo": 0.7, "plataforma": 0.7, "techo_paja": 0.9,
            "temazcal": 0.7, "altar": 0.6, "embarcadero": 0.6, "chinampa": 0.4, "cultivo": 0.4, "calzada": 0.5, "orilla": 0.4}
MATS = {}
def material(tipo):
    if tipo not in MATS:
        c = PALETA.get(tipo) or PALETA.get("isla")
        frio = tipo in ("agua", "canal", "chinampa", "cultivo", "arbol")
        # colores cálidos claros (arena, adobe, paja, estuco): sombra poco honda, casi sin giro ni saturación, como en la
        # aérea; si no, el kit los lleva a rojo (lo advierte npr.rampa_pintada)
        kw = {} if frio else {"sombra": 0.74, "giro_sombra": 0.035, "sat_sombra": 0.92, "luz": 1.08, "umbrales": (0.16, 0.5)}
        MATS[tipo] = npr.material_toon("pint_" + tipo, hex_base=hexa(c), aplanado=APLANADO.get(tipo, 0.3), **kw)
    return MATS[tipo]
objs = [o for o in bpy.data.objects if o.type == "MESH" and o.get("tipo") and o.get("tipo") != "guia" and not o.hide_render]
for o in objs:
    o.data.materials.clear(); o.data.materials.append(material(o["tipo"]))
for o in objs:   # biseles: las construcciones de la zona atrapan luz en la orilla
    if o.name.startswith(ZONA["id"]) and o["tipo"] in ("casa", "azotea", "cimiento", "temazcal", "altar", "plataforma"):
        b = o.modifiers.new("bisel", "BEVEL"); b.width = 0.07; b.segments = 2; b.limit_method = "ANGLE"

# ahuejotes de tarjetas pintadas en lugar de las cajas (solo los que ve la cámara, a menos de 1.3 km)
cam_p, cam_m = Vector(VISTA["pos"]), Vector(VISTA["mira"]); adelante = (cam_m - cam_p).normalized()
copa_hex = hexa(PALETA.get("arbol") or PALETA.get("chinampa"))
tonos = pin.tres_tonos(copa_hex, hexa(escala(PALETA.get("arbol") or PALETA["chinampa"], 1.25)), hexa(escala(PALETA.get("arbol") or PALETA["chinampa"], 0.6)))
lienzos = [pin.textura_racimo_hojas(s, lado=256, tonos=tonos, n=40) for s in (11, 12, 13, 14)]
A, celdas = pin.atlas(lienzos, columnas=2)
mat_copa = pin.material_tarjetas("follaje_ahuejote", pin.a_imagen(A, "atlas_ahuejote"))
proto = bpy.data.collections.new("ahuejote"); bpy.context.scene.collection.children.link(proto)
# ahuejote: copa alta y angosta (columnar), de 1 m de alto en el prototipo; se escala con la altura de cada árbol
elip = [((0, 0, 0.62), (0.11, 0.11, 0.26)), ((0.02, 0.01, 0.42), (0.13, 0.12, 0.2)), ((-0.01, 0.02, 0.82), (0.08, 0.08, 0.15))]
copa = follaje.copa_tarjetas("ahuejote_copa", elip, celdas, mat_copa, 1519, densidad=2.4, tam=(0.07, 0.12), col=proto)
me = bpy.data.meshes.new("ahuejote_tronco"); import bmesh; bm = bmesh.new()
bmesh.ops.create_cone(bm, cap_ends=True, segments=6, radius1=0.022, radius2=0.012, depth=0.7, matrix=__import__("mathutils").Matrix.Translation((0, 0, 0.35)))
bm.to_mesh(me); bm.free(); tr = bpy.data.objects.new("ahuejote_tronco", me); proto.objects.link(tr); tr.data.materials.append(material("dique"))
bpy.context.view_layer.layer_collection.children["ahuejote"].exclude = True   # fuera de la capa, pero visible en las copias (hide_render las escondería)
inst = bpy.data.collections.new("ahuejotes"); bpy.context.scene.collection.children.link(inst); n_inst = 0
for o in [o for o in objs if o["tipo"] == "arbol"]:
    me = o.data; n = len(me.vertices)
    if not n or n % 8: continue
    co = np.empty(n * 3, dtype=np.float64); me.vertices.foreach_get("co", co); co = co.reshape(-1, 8, 3)
    c = co.mean(1); z0, z1 = co[:, :, 2].min(1), co[:, :, 2].max(1)
    pos = {}
    for (x, y, _), a, b in zip(c, z0, z1):   # tronco y copa de un mismo árbol comparten x, y
        k = (round(x, 1), round(y, 1)); lo, hi = pos.get(k, (a, b)); pos[k] = (min(lo, a), max(hi, b))
    rnd = random.Random(7)
    for (x, y), (a, b) in pos.items():
        d = Vector((x, y, a)) - cam_p
        if d.length > 1300 or d.normalized().dot(adelante) < 0.6: continue
        e = bpy.data.objects.new("ahuejote", None); e.instance_type = "COLLECTION"; e.instance_collection = proto
        h = (b - a) * rnd.uniform(0.92, 1.08); e.location = (x, y, a); e.scale = (h * 1.15, h * 1.15, h); e.rotation_euler = (0, 0, rnd.uniform(0, 6.28))
        inst.objects.link(e); n_inst += 1
    o.hide_render = True
print("AHUEJOTES", n_inst)

npr.preparar_eevee()
sc = bpy.context.scene
sol = luz.sol_tarde(fuerza=3.2, desde=(-0.5, -0.35), elevacion=34, angulo=1.0)
sol.data.color = (1.0, 0.94, 0.84)   # casi blanco y cálido: la cara al sol queda del color de la aérea (el ámbar del kit la volvía rosa)
cielo = PALETA.get("cielo") or [200, 214, 228]
luz.cielo_frio(fuerza=1.0, fondo=tuple(npr.lin(hexa(cielo))), fondo_fuerza=1.0)
for at, v in (("use_gtao", True), ("gtao_distance", 3.0)):
    if hasattr(sc.eevee, at): setattr(sc.eevee, at, v)

# ---------------- 3 · Render de la cámara de la zona ----------------
cd = bpy.data.cameras.new("zona"); cd.lens = VISTA["lente_mm"]; cd.sensor_width = 36; cd.clip_start = 1; cd.clip_end = 30000
cam = bpy.data.objects.new("zona", cd); sc.collection.objects.link(cam)
cam.location = cam_p; cam.rotation_euler = (cam_m - cam_p).to_track_quat("-Z", "Y").to_euler(); sc.camera = cam
sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = 1920, 1080, 100
sc.render.image_settings.file_format = "PNG"; ruta_png = os.path.join(AQUI, "pintado-maqueta.png"); sc.render.filepath = ruta_png
bpy.ops.render.render(write_still=True)

def a_webp(origen, destino, calidad=82):
    im = bpy.data.images.load(origen, check_existing=False)
    s2 = bpy.data.scenes.new("tmp_webp") if "tmp_webp" not in bpy.data.scenes else bpy.data.scenes["tmp_webp"]
    s2.render.image_settings.file_format = "WEBP"; s2.render.image_settings.quality = calidad
    s2.view_settings.view_transform = "Standard"
    im.save_render(destino, scene=s2); bpy.data.images.remove(im)
a_webp(ruta_png, os.path.join(IMG, "pintado-maqueta.webp")); os.remove(ruta_png)
G = os.path.join(TEN, "referencias", "nuevas", VISTA["id"])
for f in ("color", "guia", "bordes", "mascara"):
    if os.path.exists(os.path.join(G, f + ".png")): a_webp(os.path.join(G, f + ".png"), os.path.join(IMG, "guia-" + f + ".webp"))
if arg("antes"): a_webp(arg("antes"), os.path.join(IMG, "antes-color.webp"))
print("PINTADO listo:", os.listdir(IMG))
