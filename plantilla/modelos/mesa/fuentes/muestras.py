"""Muestras de la mesa del laboratorio, para que Gato elija (22 dic 2026). Solo son imágenes: ninguna página las usa.
Tres mesas con la misma estructura metálica (acero mate, resina oscura mate, laminado claro), con los mismos instrumentos
deluxe, la misma luz y los mismos dos encuadres. Todo modelado aquí; los instrumentos son los .blend deluxe de C.

    blender -b <microscopio-deluxe.blend> -P muestras.py -- <carpeta de salida> <carpeta de los .blend> [escala, 1] [mesas, todas: acero,resina,laminado]

23 dic: pared blanca fría y piso gris claro (el tono crema no gustó); en la vertical la cámara va más cerca y el microscopio
queda separado de la balanza. MEDIR=1 solo dice dónde queda cada instrumento en pantalla, sin renderizar.

Por cada encuadre (ancho 16:9 y vertical 9:16) deja: fondo-<v>.png (pared y estante, que muestras.mjs desenfoca),
<mesa>-<v>.png (mesa e instrumentos, sin fondo) y mascara-<v>.png (rojo, verde y azul: microscopio, balanza y mechero), con
la que muestras.mjs mide cuánto se separa cada instrumento de lo que tiene atrás.
"""
import math
import os
import sys

ARGV = sys.argv[sys.argv.index("--") + 1:]
SALIR, LAB, ESC = os.path.abspath(ARGV[0]), ARGV[1], float(ARGV[2]) if len(ARGV) > 2 else 1.0
PEDIDAS = ARGV[3].split(",") if len(ARGV) > 3 else ["acero", "resina", "laminado"]
os.makedirs(SALIR, exist_ok=True)
import bpy
from mathutils import Vector

AQUI_M = os.path.dirname(os.path.abspath(__file__))
HOJA = os.path.join(AQUI_M, "..", "..", "microscopio", "fuentes", "hoja-deluxe.py")
for inst in ("balanza", "mechero"):
    with bpy.data.libraries.load(os.path.join(LAB, inst, f"{inst}-deluxe.blend")) as (de, a):
        a.objects = list(de.objects)
    for o in a.objects:
        if o and o.type in ("MESH", "EMPTY"):
            bpy.context.scene.collection.objects.link(o)
bpy.context.view_layer.update()

# los materiales ilustrados, la luz y la tinta son los de la hoja deluxe: se corre su primera mitad tal cual
sys.argv = ["x", "--", os.path.join(SALIR, "x.webp"), "720"]
codigo = open(HOJA, encoding="utf-8").read().split("# ---------------------------------------------------------------- cámara y cuadros")[0]
exec(compile(codigo.replace("os.path.abspath(__file__)", repr(os.path.abspath(HOJA))), HOJA, "exec"))


def bajo(o, *nombres):
    while o:
        if any(o.name == n or o.name.startswith(n + ".") for n in nombres):
            return True
        o = o.parent
    return False


FUERA = ("micro_funda", "micro_papel_seda", "micro_caja_laminillas", "micro_aceite", "balanza_vidrio_reloj", "balanza_espatula",
         "balanza_frasco_sal", "mechero_flama_azul", "mechero_flama_cono", "mechero_flama_amarilla", "mechero_manguera_grieta")
INST = {"microscopio": ((-0.38, -0.12, 0.0035), 12), "balanza": ((0.04, 0.12, 0), 0), "mechero": ((0.31, -0.08, 0), 0)}
MALLAS = {}
for n, (pos, giro) in INST.items():
    r = bpy.data.objects[n]
    r.location = pos
    r.rotation_mode = "XYZ"
    r.rotation_euler = (0, 0, math.radians(giro))
    MALLAS[n] = [o for o in bpy.data.objects if o.type == "MESH" and bajo(o, n)]
    for o in MALLAS[n]:
        if bajo(o, *FUERA):
            o.hide_render = True
    MALLAS[n] = [o for o in MALLAS[n] if not o.hide_render and o.data.polygons]
bpy.context.view_layer.update()


def caja(nombre, a, b, mat, col=None, bisel=0.0):
    x0, y0, z0 = a
    x1, y1, z1 = b
    me = bpy.data.meshes.new(nombre)
    me.from_pydata([(x, y, z) for z in (z0, z1) for x, y in ((x0, y0), (x1, y0), (x1, y1), (x0, y1))], [],
                   [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)])
    me.materials.append(mat)
    o = bpy.data.objects.new(nombre, me)
    (col or sc.collection).objects.link(o)
    if bisel:
        m = o.modifiers.new("bisel", "BEVEL")
        m.width, m.segments = bisel, 3
    return o


def toon(nombre, hx, **k):
    return npr.material_toon(nombre, hex_base=hx, **{"papel": 0.0, "temblor": 0.02, "giro_sombra": 0.0, "sat_sombra": 1.0, "borde": 0.0, "sombra": 0.72, "luz": 1.0, **k})


# ---------------------------------------------------------------- las tres mesas: misma forma, cambia la cubierta
ANCHO_M, FONDO_M, GRUESO = 1.36, 0.62, 0.03
CUBIERTAS = {
    "acero": dict(cubierta=toon("acero_mate", "AEB3B7", sombra=0.7), canto=toon("acero_canto", "8F959B")),
    "resina": dict(cubierta=toon("resina_mate", "2F3336", sombra=0.6), canto=toon("resina_canto", "24282B")),
    "laminado": dict(cubierta=toon("laminado_claro", "E9E4D8", sombra=0.74), canto=toon("laminado_canto", "CFC6B4")),
}
MESAS = {}
tubo = toon("estructura", "7F868D", sombra=0.55, luz=1.1)
X, Y = ANCHO_M / 2, FONDO_M / 2
tapa = caja("mesa_cubierta", (-X, -Y, -GRUESO), (X, Y, 0), CUBIERTAS["acero"]["cubierta"], bisel=0.003)
tapa.data.materials.append(CUBIERTAS["acero"]["canto"])
for p in tapa.data.polygons:
    p.material_index = 0 if p.index == 1 else 1
P = 0.04                                                    # patas de tubo cuadrado, faldón y travesaño
for i, (sx, sy) in enumerate(((-1, -1), (1, -1), (1, 1), (-1, 1))):
    x, y = sx * (X - 0.05), sy * (Y - 0.05)
    caja(f"mesa_pata{i}", (x - P / 2, y - P / 2, -0.86), (x + P / 2, y + P / 2, -GRUESO), tubo, bisel=0.003)
for sy in (-1, 1):
    y = sy * (Y - 0.05)
    caja(f"mesa_faldon{sy}", (-X + 0.07, y - 0.012, -GRUESO - 0.055), (X - 0.07, y + 0.012, -GRUESO), tubo, bisel=0.002)
for sx in (-1, 1):
    x = sx * (X - 0.05)
    caja(f"mesa_lado{sx}", (x - 0.012, -Y + 0.07, -GRUESO - 0.055), (x + 0.012, Y - 0.07, -GRUESO), tubo, bisel=0.002)
MESA_OBJ = [o for o in bpy.data.objects if o.name.startswith("mesa_")]


def poner_mesa(n):
    for i, k in enumerate(("cubierta", "canto")):
        tapa.data.materials[i] = CUBIERTAS[n][k]


# sombra de contacto: una mancha suave bajo cada apoyo (además de la sombra del sol)
def material_contacto(fuerza=0.42):
    m, nt = npr._nuevo("contacto")
    out = next(x for x in nt.nodes if x.type == "OUTPUT_MATERIAL") if any(x.type == "OUTPUT_MATERIAL" for x in nt.nodes) else nt.nodes.new("ShaderNodeOutputMaterial")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    lon = nt.nodes.new("ShaderNodeVectorMath")
    lon.operation = "LENGTH"
    nt.links.new(tc.outputs["Object"], lon.inputs[0])
    mr = nt.nodes.new("ShaderNodeMapRange")
    mr.interpolation_type = "SMOOTHSTEP"
    mr.inputs["From Min"].default_value, mr.inputs["From Max"].default_value = 0.62, 1.0
    mr.inputs["To Min"].default_value, mr.inputs["To Max"].default_value = fuerza, 0.0
    nt.links.new(lon.outputs["Value"], mr.inputs["Value"])
    tr, em, mix = nt.nodes.new("ShaderNodeBsdfTransparent"), nt.nodes.new("ShaderNodeEmission"), nt.nodes.new("ShaderNodeMixShader")
    em.inputs["Color"].default_value = (0.012, 0.012, 0.018, 1)
    nt.links.new(mr.outputs["Result"], mix.inputs[0])
    nt.links.new(tr.outputs[0], mix.inputs[1])
    nt.links.new(em.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs["Surface"])
    m.surface_render_method = "BLENDED"
    return m


CONTACTO_M = material_contacto()                           # uno para las tres: npr._nuevo borra el que ya tenga ese nombre


def mancha(nombre, cx, cy, rx, ry):
    me = bpy.data.meshes.new(nombre)
    me.from_pydata([(-1, -1, 0), (1, -1, 0), (1, 1, 0), (-1, 1, 0)], [], [(0, 1, 2, 3)])
    me.materials.append(CONTACTO_M)
    o = bpy.data.objects.new(nombre, me)
    sin_aristas.objects.link(o)
    o.location, o.scale, o.rotation_euler = (cx, cy, 0.0004), (rx, ry, 1), (0, 0, 0)
    o.visible_shadow = False
    return o


def apoyo(n, alto=0.02):
    """Centro y medidas de lo que toca la mesa (vértices a menos de «alto»), en los ejes del mundo."""
    dg = bpy.context.evaluated_depsgraph_get()
    pts = [o.matrix_world @ v.co for o in MALLAS[n] if not bajo(o, "mechero_manguera", "mechero_llave_gas", "mechero_caja_cerillos", "mechero_cerillo")
           for v in o.evaluated_get(dg).data.vertices]
    pts = [p for p in pts if p.z < alto and abs(p.x - INST[n][0][0]) < 0.3 and abs(p.y - INST[n][0][1]) < 0.13]
    xs, ys = [p.x for p in pts], [p.y for p in pts]
    return (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2, (max(xs) - min(xs)) / 2, (max(ys) - min(ys)) / 2


CONTACTO = []
for n in INST:
    cx, cy, rx, ry = apoyo(n)
    CONTACTO.append(mancha("contacto_" + n, cx + 0.006, cy - 0.004, rx * 1.35 + 0.012, ry * 1.35 + 0.012))

# ---------------------------------------------------------------- fondo: pared clara, luz de ventana y un estante de metal
fondo = bpy.data.collections.new("fondo")
sin_aristas.children.link(fondo)
YP = 1.75
caja("f_pared", (-16, YP, -1), (6, YP + 0.02, 3), plano("pared", "E9EDF1"), fondo)
caja("f_piso", (-16, -4, -0.88), (6, YP, -0.86), plano("piso", "C6CBD0"), fondo)
caja("f_zoclo", (-16, YP - 0.012, -0.86), (6, YP, -0.77), plano("zoclo", "D6DBE0"), fondo)
for i in range(2):                                          # el sol de la ventana en la pared: dos hojas de vidrio, inclinadas
    for j in range(2):
        x, z = -1.35 + i * 0.36, 0.25 + j * 0.44
        me = bpy.data.meshes.new("f_ventana")
        me.from_pydata([(x, YP - 0.004, z), (x + 0.32, YP - 0.004, z - 0.10), (x + 0.32, YP - 0.004, z + 0.30), (x, YP - 0.004, z + 0.40)], [], [(0, 1, 2, 3)])
        me.materials.append(bpy.data.materials.get("ventana") or plano("ventana", "F8FAFC"))
        fondo.objects.link(bpy.data.objects.new("f_ventana", me))
g_est, g_fr = plano("estante", "BFC5CA"), plano("estante_sombra", "D3D8DC")
EX0, EX1 = 0.10, 1.35
for z in (0.10, 0.50, 0.90):
    caja("f_tabla", (EX0, YP - 0.34, z), (EX1, YP - 0.02, z + 0.022), g_est, fondo)
    caja("f_tabla_s", (EX0, YP - 0.03, z - 0.05), (EX1, YP - 0.01, z), g_fr, fondo)
for x in (EX0, EX1 - 0.03):
    caja("f_poste", (x, YP - 0.35, -0.9), (x + 0.03, YP - 0.32, 1.3), g_est, fondo)
for x, z, an, al, hx in ((0.22, 0.122, 0.10, 0.17, "CFD6D6"), (0.36, 0.122, 0.08, 0.13, "C9D3DE"), (0.95, 0.122, 0.22, 0.11, "CDD3D9"), (0.30, 0.522, 0.24, 0.14, "D3D9DF"),
                         (0.72, 0.522, 0.08, 0.20, "CBD4D3"), (0.84, 0.522, 0.08, 0.15, "D6D9D6"), (1.10, 0.522, 0.12, 0.10, "CBD6D4")):
    caja("f_cosa", (x, YP - 0.27, z), (x + an, YP - 0.12, z + al), plano("cosa_" + hx, hx), fondo)
FONDO = list(fondo.objects)

# ---------------------------------------------------------------- cámaras y cuadros
luz.sol_tarde(fuerza=4.5, desde=(-0.75, -0.75), elevacion=42, angulo=2.5)
cam = bpy.data.objects.new("cam_mesa", bpy.data.cameras.new("cam_mesa"))
sc.collection.objects.link(cam)
sc.camera = cam
cam.data.clip_end = 50
sc.eevee.shadow_pool_size = "2048"
sc.render.image_settings.file_format = "PNG"
sc.render.image_settings.color_mode = "RGBA"
VISTAS = {                                                 # (posición, a dónde mira, lente en mm, ancho, alto)
    "completa": ((0.10, -2.35, 0.78), (0.03, 0.0, 0.035), 50, 1920, 1080),
    "cerca": ((1.15, -0.65, 0.66), (-0.03, -0.03, 0.06), 42, 900, 1600),
}


def encuadrar(vista):
    p, t, lente, w, h = VISTAS[vista]
    cam.location = p
    cam.rotation_euler = (Vector(t) - Vector(p)).to_track_quat("-Z", "Y").to_euler()
    cam.data.lens, cam.data.sensor_fit, cam.data.sensor_width = lente, "HORIZONTAL" if w > h else "VERTICAL", 36
    cam.data.sensor_height = 36
    sc.render.resolution_x, sc.render.resolution_y = round(w * ESC), round(h * ESC)


def tomar(nombre, vista, visibles, tinta=True, transparente=True):
    encuadrar(vista)
    sc.render.use_freestyle = tinta
    sc.render.line_thickness = 0.72 * ESC
    sc.render.film_transparent = transparente
    todos = [o for o in bpy.data.objects if o.type == "MESH"]
    antes = {o: o.hide_render for o in todos}
    for o in todos:
        o.hide_render = antes[o] or o not in visibles
    sc.render.filepath = os.path.join(SALIR, f"{nombre}-{vista}.png")
    bpy.ops.render.render(write_still=True)
    for o in todos:
        o.hide_render = antes[o]
    print("CUADRO", nombre, vista)


if os.environ.get("MEDIR"):
    from bpy_extras.object_utils import world_to_camera_view
    for v in VISTAS:
        encuadrar(v)
        bpy.context.view_layer.update()
        for n, l in MALLAS.items():
            q = [world_to_camera_view(sc, cam, o.matrix_world @ Vector(e)) for o in l for e in o.bound_box]
            print("MEDIDA", v, n, *(f"{x:.2f}" for x in (min(p.x for p in q), max(p.x for p in q), min(p.y for p in q), max(p.y for p in q))))
    sys.exit()
instrumentos = {o for l in MALLAS.values() for o in l}
primero = instrumentos | set(MESA_OBJ) | set(CONTACTO)
for v in VISTAS:
    tomar("fondo", v, set(FONDO), tinta=False, transparente=False)
    for n in PEDIDAS:
        poner_mesa(n)
        tomar(n, v, primero)
# máscara: cada instrumento de un color parejo, sin tinta
for (n, l), hx in zip(MALLAS.items(), ("FF0000", "00FF00", "0000FF")):
    m = plano("mascara_" + n, hx)
    for o in l:
        for s in o.material_slots:
            s.material = m
for v in VISTAS:
    tomar("mascara", v, instrumentos, tinta=False)
