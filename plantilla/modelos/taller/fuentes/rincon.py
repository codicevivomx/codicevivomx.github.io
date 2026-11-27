"""
rincon.py — Arma, hornea y exporta el rincón de la mesa del taller (Taller Códice Vivo, lote 2.1 «look dev»).

Regenerar (rincon-mesa.glb + rincon-mesa-luz.webp + paleta.png en plantilla/modelos/taller/):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/diorama.py    # primero: su sombra se hornea
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/rincon.py
    bash plantilla/modelos/taller/fuentes/comprimir.sh
    bash plantilla/modelos/taller/fuentes/captura.sh                               # rincon-mesa.png
Opciones (después de "--"):
    --etapa <piezas|uv|horneado>   hasta esa etapa (piezas: solo une; uv: + UV «lightmap»; horneado: todo)
    --muestras N                   muestras de Cycles al hornear (1024 por omisión)
    --sin-exportar                 no escribe archivos

En vivo (MCP de Blender) se ejecuta este mismo archivo con ETAPA / EXPORTAR / MUESTRAS en el namespace.
Todo se arma en la escena «Taller»; no toca otras escenas.

Piezas: piso.py, mesa.py y lampara-colgante.py (cada una con su construir()). Se funden en UNA malla con
UN material (static batching): 1 llamada de dibujo.
  · UV «paleta» (TEXCOORD_0): color base desde paleta.png (256 px, una celda por color).
  · UV «lightmap» (TEXCOORD_1): luz horneada con Cycles en un atlas de 2048 px (rincon-mesa-luz.webp).
    La franja derecha del atlas (u > 0.975) queda reservada: ahí caen las caras del foco, que se pintan
    de luz plena (el foco «brilla» sin material emisivo aparte).
Luz: foco cálido y fuerte dentro de la pantalla (radio chico: sombra nítida de la mesa en el piso) + luz de
área fría por la diagonal del frente (el portón; da el brillo del canto redondo de la cubierta) + rebote y
ambiente bajos (contraste). El diorama (diorama-caida-libre.glb) se pone en el tapete solo para que proyecte su
sombra; no se hornea ni se exporta aquí.
Atlas = luz (DIFFUSE) × contacto (AO de 35 cm: patas, travesaños, bajo la repisa) × variación (pase EMIT:
veta procedural de la madera y las manchas suaves del piso, piso.MANCHAS), con curva de tono TONO.
El atlas se guarda dividido entre INTENSIDAD (en sRGB, para no perder los oscuros); el valor va en los
extras del nodo «Rincon» (intensidad_luz) y ver.html lo usa como lightMapIntensity (× π en MeshBasicMaterial).
.blend de trabajo (fuera del repo): Documents/codice-blender/taller/rincon.blend
"""
import bpy, os, sys, runpy, importlib
from math import radians
from mathutils import Vector

sys.dont_write_bytecode = True
try:
    AQUI = os.path.dirname(os.path.abspath(__file__))
except NameError:
    AQUI = os.getcwd()
if AQUI not in sys.path:
    sys.path.insert(0, AQUI)
import comun
importlib.reload(comun)

NOMBRE = "rincon-mesa"
ETAPAS = ["piezas", "uv", "horneado"]
ATLAS = 2048
FRANJA = 0.975                   # u desde donde empieza la franja reservada del foco
MUESTRAS = 1024
LUZ_CALIDA = {"color": (1.0, 0.76, 0.50), "potencia": 38.0, "radio": 0.015}   # radio chico: sombra nítida
# Portón en la diagonal del frente (+X, -Y): ilumina los dos cantos que ve la cámara (brillo del bisel).
LUZ_FRIA = {"color": (0.70, 0.82, 1.0), "potencia": 90.0, "tam": (2.6, 2.0),
            "pos": (2.7, -2.7, 1.5), "mira": (-0.69, 0.69, -0.22)}
# Rebote de los muros del garaje (irán en -X y +Y): área tenue y baja que aclara bajo la mesa.
REBOTE = {"color": (0.95, 0.90, 0.84), "potencia": 25.0, "tam": (3.0, 1.2), "pos": (-3.0, 0.4, 0.6),
          "giro_y": radians(-90)}
AMBIENTE = {"color": (0.60, 0.62, 0.66), "fuerza": 0.60}
AO_DISTANCIA, AO_FUERZA = 0.35, 0.65     # contacto: patas, travesaños, bajo la repisa y el diorama
# Curva de tono del atlas: A·x / (1 + x/B). Deja un foco fuerte (sombra nítida de la mesa en el piso)
# sin quemar la cubierta que tiene justo abajo.
TONO = (1.0, 4.0)
VETA = (0.91, 1.09)                      # veta ±9 % (multiplica la luz de la madera)
PORO = (0.96, 1.03)                      # poro fino encima de la veta
BLEND = os.path.join(os.path.expanduser("~"), "Documents", "codice-blender", "taller", "rincon.blend")


def args():
    etapa, exportar = comun.leer_args(ETAPAS)
    g = sys.modules["__main__"].__dict__
    muestras = g.get("MUESTRAS", MUESTRAS)
    if "--" in sys.argv:
        a = sys.argv[sys.argv.index("--") + 1:]
        if "--muestras" in a:
            muestras = int(a[a.index("--muestras") + 1])
    return etapa, exportar, muestras


def pieza(archivo):
    return runpy.run_path(os.path.join(AQUI, archivo), init_globals={"SOLO_DEFINIR": True})


def uv_lightmap(ob):
    """UV «lightmap»: islas por planos (smart project), empacadas y encogidas a u < FRANJA.
    Las calcas (junta, retícula del tapete) no llevan isla: toman el UV de la cara de abajo."""
    me = ob.data
    calcas = set(caras_calca(ob))
    lm = me.uv_layers.get("lightmap") or me.uv_layers.new(name="lightmap")
    me.uv_layers.active = lm
    vl = bpy.context.view_layer
    for o in vl.objects:
        o.select_set(False)
    ob.select_set(True)
    vl.objects.active = ob
    vs_calca = {v for i in calcas for v in me.polygons[i].vertices}    # las calcas no comparten vértices
    for p in me.polygons:
        p.select = p.index not in calcas
    for e in me.edges:
        e.select = e.vertices[0] not in vs_calca
    for v in me.vertices:
        v.select = v.index not in vs_calca
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.uv.smart_project(angle_limit=radians(60), island_margin=0.004, area_weight=0.0,
                             correct_aspect=True, scale_to_bounds=False)
    try:
        bpy.ops.uv.pack_islands(rotate=True, margin=0.003)
    except RuntimeError as e:
        print("pack_islands:", e)
    bpy.ops.object.mode_set(mode="OBJECT")
    me = ob.data
    lm = me.uv_layers["lightmap"]        # al salir del modo edición las referencias viejas ya no sirven
    foco = caras_de(ob, "foco")
    assert foco, "sin caras del foco"
    datos = [0.0] * (len(me.loops) * 2)
    lm.data.foreach_get("uv", datos)
    for i in range(0, len(datos), 2):
        datos[i] *= FRANJA - 0.006
    for p in foco:
        for li in me.polygons[p].loop_indices:
            datos[2 * li], datos[2 * li + 1] = (1 + FRANJA) / 2, 0.5
    # Calcas: UV = el de la cara de abajo (losa o tapete: rectángulos, así que el mapeo afín es exacto).
    import numpy as np
    for calca, base in CALCAS.items():
        cara = max((me.polygons[i] for i in caras_de(ob, base) if me.polygons[i].normal.z > 0.9),
                   key=lambda q: q.area)
        li3 = list(cara.loop_indices)[:3]
        M = np.array([[me.vertices[me.loops[l].vertex_index].co.x, me.vertices[me.loops[l].vertex_index].co.y, 1]
                      for l in li3])
        A = np.linalg.solve(M, np.array([[datos[2 * l], datos[2 * l + 1]] for l in li3]))
        for p in caras_de(ob, calca):
            for li in me.polygons[p].loop_indices:
                co = me.vertices[me.loops[li].vertex_index].co
                datos[2 * li], datos[2 * li + 1] = np.array([co.x, co.y, 1.0]) @ A
    lm.data.foreach_set("uv", datos)
    me.uv_layers.active = me.uv_layers["paleta"]
    me.uv_layers["paleta"].active_render = True


# Calcas: color → cara de abajo de la que toman la luz (son tan delgadas que una isla propia sale de 1 px).
CALCAS = {"junta": "concreto", "tapete_linea": "tapete"}


def caras_calca(ob):
    return [i for c in CALCAS for i in caras_de(ob, c)]


def caras_de(ob, color):
    """Índices de las caras cuyo UV «paleta» cae en la celda de ese color."""
    me = ob.data
    u0, v0 = comun.uv_celda(comun.PALETA[color])
    uv = me.uv_layers["paleta"].data
    return [p.index for p in me.polygons
            if abs(uv[p.loop_start].uv[0] - u0) < 1e-4 and abs(uv[p.loop_start].uv[1] - v0) < 1e-4]


def gpu(sc):
    try:
        prefs = bpy.context.preferences.addons["cycles"].preferences
        for tipo in ("OPTIX", "CUDA", "HIP", "ONEAPI", "METAL"):
            try:
                prefs.compute_device_type = tipo
            except TypeError:
                continue
            prefs.get_devices()
            gpus = [d for d in prefs.devices if d.type == tipo]
            if gpus:
                for d in prefs.devices:
                    d.use = d.type == tipo
                sc.cycles.device = "GPU"
                return tipo
    except Exception as e:
        print("GPU:", e)
    sc.cycles.device = "CPU"
    return "CPU"


def luces(sc, col, foco):
    pt = bpy.data.lights.new("FocoCalido", "POINT")
    pt.color = LUZ_CALIDA["color"]
    pt.energy = LUZ_CALIDA["potencia"]
    pt.shadow_soft_size = LUZ_CALIDA["radio"]
    o = bpy.data.objects.new("FocoCalido", pt)
    o.location = foco
    col.objects.link(o)
    ar = bpy.data.lights.new("Porton", "AREA")
    ar.shape = "RECTANGLE"
    ar.size, ar.size_y = LUZ_FRIA["tam"]
    ar.color = LUZ_FRIA["color"]
    ar.energy = LUZ_FRIA["potencia"]
    o = bpy.data.objects.new("Porton", ar)
    o.location = LUZ_FRIA["pos"]
    o.rotation_euler = Vector(LUZ_FRIA["mira"]).to_track_quat("-Z", "Y").to_euler()
    col.objects.link(o)
    rb = bpy.data.lights.new("Rebote", "AREA")
    rb.shape = "RECTANGLE"
    rb.size, rb.size_y = REBOTE["tam"]
    rb.color = REBOTE["color"]
    rb.energy = REBOTE["potencia"]
    o = bpy.data.objects.new("Rebote", rb)
    o.location = REBOTE["pos"]
    o.rotation_euler = (0, REBOTE["giro_y"], 0)
    col.objects.link(o)
    w = sc.world or bpy.data.worlds.new("Taller")
    sc.world = w
    w.use_nodes = True
    bg = next(n for n in w.node_tree.nodes if n.type == "BACKGROUND")
    bg.inputs["Color"].default_value = (*AMBIENTE["color"], 1)
    bg.inputs["Strength"].default_value = AMBIENTE["fuerza"]


def sombra_diorama(col, ancla):
    ruta = os.path.join(comun.SALIDA, "diorama-caida-libre.glb")
    if not os.path.exists(ruta):
        print("AVISO: falta diorama-caida-libre.glb (corre diorama.py antes); se hornea sin su sombra")
        return
    antes = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=ruta)
    nuevos = [o for o in bpy.data.objects if o not in antes]
    for o in nuevos:
        for c in list(o.users_collection):
            c.objects.unlink(o)
        col.objects.link(o)
        if o.parent is None:
            o.location = ancla


def nodo(nt, tipo, **kw):
    n = nt.nodes.new(tipo)
    for k, v in kw.items():
        setattr(n, k, v)
    return n


def material_emision(nombre):
    m = bpy.data.materials.get(nombre) or bpy.data.materials.new(nombre)
    m.use_nodes = True
    nt = m.node_tree
    for n in list(nt.nodes):
        if n.type != "OUTPUT_MATERIAL":
            nt.nodes.remove(n)
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Strength"].default_value = 1.0
    nt.links.new(em.outputs[0], next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL").inputs[0])
    pos = nt.nodes.new("ShaderNodeTexCoord").outputs["Object"]     # la malla está en el origen: = mundo
    return m, nt, em, pos


def material_manchas(manchas):
    """Pase «variación» del piso: 1 − Σ oscurecimiento de cada mancha (caída suave, borde deshecho con ruido),
    solo en la cara de arriba de la losa (z = 0)."""
    m, nt, em, pos = material_emision("manchas_horneado")
    L = nt.links.new
    ruido = nodo(nt, "ShaderNodeTexNoise")
    ruido.inputs["Scale"].default_value = 2.2
    ruido.inputs["Detail"].default_value = 4.0
    L(pos, ruido.inputs["Vector"])
    centrado = nodo(nt, "ShaderNodeVectorMath", operation="SUBTRACT")
    L(ruido.outputs["Color"], centrado.inputs[0])
    centrado.inputs[1].default_value = (0.5, 0.5, 0.5)
    escala = nodo(nt, "ShaderNodeVectorMath", operation="SCALE")
    L(centrado.outputs[0], escala.inputs[0])
    escala.inputs["Scale"].default_value = 0.45
    p = nodo(nt, "ShaderNodeVectorMath", operation="ADD")
    L(pos, p.inputs[0])
    L(escala.outputs[0], p.inputs[1])
    suma = None
    for (cx, cy), r, alarg, fuerza in manchas:
        rel = nodo(nt, "ShaderNodeVectorMath", operation="SUBTRACT")
        L(p.outputs[0], rel.inputs[0])
        rel.inputs[1].default_value = (cx, cy, 0)
        esc = nodo(nt, "ShaderNodeVectorMath", operation="MULTIPLY")
        L(rel.outputs[0], esc.inputs[0])
        esc.inputs[1].default_value = (1 / r, 1 / (r * alarg), 0)
        d = nodo(nt, "ShaderNodeVectorMath", operation="LENGTH")
        L(esc.outputs[0], d.inputs[0])
        caida = nodo(nt, "ShaderNodeMapRange", interpolation_type="SMOOTHSTEP")
        L(d.outputs["Value"], caida.inputs["Value"])
        caida.inputs["From Min"].default_value = 0.15
        caida.inputs["From Max"].default_value = 1.0
        caida.inputs["To Min"].default_value = fuerza
        caida.inputs["To Max"].default_value = 0.0
        if suma is None:
            suma = caida.outputs["Result"]
        else:
            s = nodo(nt, "ShaderNodeMath", operation="ADD")
            L(suma, s.inputs[0])
            L(caida.outputs["Result"], s.inputs[1])
            suma = s.outputs[0]
    sep = nodo(nt, "ShaderNodeSeparateXYZ")
    L(pos, sep.inputs[0])
    arriba = nodo(nt, "ShaderNodeMath", operation="COMPARE")
    L(sep.outputs["Z"], arriba.inputs[0])
    arriba.inputs[1].default_value = 0.0
    arriba.inputs[2].default_value = 0.005
    osc = nodo(nt, "ShaderNodeMath", operation="MULTIPLY")
    L(suma, osc.inputs[0])
    L(arriba.outputs[0], osc.inputs[1])
    val = nodo(nt, "ShaderNodeMath", operation="SUBTRACT")
    val.inputs[0].default_value = 1.0
    L(osc.outputs[0], val.inputs[1])
    L(val.outputs[0], em.inputs["Color"])
    return m


def material_veta():
    """Pase «variación» de la madera: bandas finas a lo largo de X (veta de roble) deshechas con ruido
    alargado; multiplica la luz entre VETA[0] y VETA[1]."""
    m, nt, em, pos = material_emision("veta_horneado")
    L = nt.links.new
    onda = nodo(nt, "ShaderNodeTexWave", wave_type="BANDS", bands_direction="Y")
    onda.inputs["Scale"].default_value = 38.0
    onda.inputs["Distortion"].default_value = 7.0
    onda.inputs["Detail"].default_value = 3.0
    L(pos, onda.inputs["Vector"])
    estira = nodo(nt, "ShaderNodeMapping")
    estira.inputs["Scale"].default_value = (0.35, 7.0, 7.0)
    L(pos, estira.inputs["Vector"])
    ruido = nodo(nt, "ShaderNodeTexNoise")
    ruido.inputs["Scale"].default_value = 3.0
    ruido.inputs["Detail"].default_value = 2.0
    L(estira.outputs[0], ruido.inputs["Vector"])
    mezcla = nodo(nt, "ShaderNodeMath", operation="MULTIPLY_ADD")
    L(onda.outputs["Fac"], mezcla.inputs[0])
    mezcla.inputs[1].default_value = 0.55
    L(ruido.outputs["Fac"], mezcla.inputs[2])
    rango = nodo(nt, "ShaderNodeMapRange")
    L(mezcla.outputs[0], rango.inputs["Value"])
    rango.inputs["From Min"].default_value = 0.55
    rango.inputs["From Max"].default_value = 1.05
    rango.inputs["To Min"].default_value = VETA[0]
    rango.inputs["To Max"].default_value = VETA[1]
    # Poro fino: ruido muy alargado a lo largo de X (rayitas de 1-3 mm), multiplica entre PORO[0] y PORO[1].
    fino = nodo(nt, "ShaderNodeMapping")
    fino.inputs["Scale"].default_value = (0.12, 1.0, 1.0)
    L(pos, fino.inputs["Vector"])
    poro = nodo(nt, "ShaderNodeTexNoise")
    poro.inputs["Scale"].default_value = 320.0
    poro.inputs["Detail"].default_value = 0.0
    L(fino.outputs[0], poro.inputs["Vector"])
    rango_p = nodo(nt, "ShaderNodeMapRange")
    L(poro.outputs["Fac"], rango_p.inputs["Value"])
    rango_p.inputs["From Min"].default_value = 0.35
    rango_p.inputs["From Max"].default_value = 0.65
    rango_p.inputs["To Min"].default_value = PORO[0]
    rango_p.inputs["To Max"].default_value = PORO[1]
    junto = nodo(nt, "ShaderNodeMath", operation="MULTIPLY")
    L(rango.outputs["Result"], junto.inputs[0])
    L(rango_p.outputs["Result"], junto.inputs[1])
    L(junto.outputs[0], em.inputs["Color"])
    return m


def material_transparente():
    m = bpy.data.materials.get("transparente_horneado") or bpy.data.materials.new("transparente_horneado")
    m.use_nodes = True
    nt = m.node_tree
    for n in list(nt.nodes):
        if n.type != "OUTPUT_MATERIAL":
            nt.nodes.remove(n)
    tb = nt.nodes.new("ShaderNodeBsdfTransparent")
    nt.links.new(tb.outputs[0], next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL").inputs[0])
    return m


def pase(ob, mats, indices, img, tipo, **kw):
    """Un horneado de la malla con estos materiales por cara, al atlas «img»."""
    me = ob.data
    me.materials.clear()
    for m in mats:
        me.materials.append(m)
    me.polygons.foreach_set("material_index", indices)
    nodos = []
    for m in mats:
        t = m.node_tree.nodes.new("ShaderNodeTexImage")
        t.image = img
        for n in m.node_tree.nodes:
            n.select = False
        t.select = True
        m.node_tree.nodes.active = t
        nodos.append((m, t))
    bpy.ops.object.bake(type=tipo, uv_layer="lightmap", margin=8, use_clear=True, target="IMAGE_TEXTURES", **kw)
    for m, t in nodos:
        m.node_tree.nodes.remove(t)


def atlas(nombre):
    img = bpy.data.images.get(nombre)
    if img:
        bpy.data.images.remove(img)
    return bpy.data.images.new(nombre, ATLAS, ATLAS, alpha=False, float_buffer=True)


def hornear(sc, ob, muestras, manchas):
    """Tres pases al mismo UV «lightmap» que se multiplican:
    luz (DIFFUSE directo + indirecto) × contacto (AO, AO_FUERZA) × variación (veta de la madera y manchas)."""
    import numpy as np
    me = ob.data
    mat_final = me.materials[0]
    transp = material_transparente()
    # El foco no tapa su propia luz y las calcas no tapan lo de abajo: al hornear sus caras son transparentes.
    transparentes = set(caras_de(ob, "foco") + caras_calca(ob))
    madera = set(i for c in ("madera", "madera_bisel", "madera_canto", "madera_oscura") for i in caras_de(ob, c))
    idx_luz = [1 if p.index in transparentes else 0 for p in me.polygons]
    idx_var = [1 if p.index in transparentes else (2 if p.index in madera else 0) for p in me.polygons]
    # Mientras hornea, las calcas van a la franja reservada (si no, escriben su negro sobre lo de abajo).
    lm = me.uv_layers["lightmap"]
    uv_lm = [0.0] * (len(me.loops) * 2)
    lm.data.foreach_get("uv", uv_lm)
    tmp = list(uv_lm)
    for p in caras_calca(ob):
        for li in me.polygons[p].loop_indices:
            tmp[2 * li], tmp[2 * li + 1] = (1 + FRANJA) / 2, 0.25
    lm.data.foreach_set("uv", tmp)
    try:
        sc.render.engine = "CYCLES"
    except TypeError as e:
        print("motor:", e)
    disp = gpu(sc)
    sc.cycles.samples = muestras
    sc.cycles.use_denoising = False
    sc.render.bake.margin = 8
    sc.render.bake.use_clear = True
    sc.world.light_settings.distance = AO_DISTANCIA
    vl = bpy.context.view_layer
    for o in vl.objects:
        o.select_set(False)
    ob.select_set(True)
    vl.objects.active = ob
    print(f"horneando {ATLAS} px, {muestras} muestras en {disp}…", flush=True)
    img = atlas("lightmap_horneado")
    pase(ob, [mat_final, transp], idx_luz, img, "DIFFUSE", pass_filter={"DIRECT", "INDIRECT"})
    img_ao = atlas("ao_horneado")
    pase(ob, [mat_final, transp], idx_luz, img_ao, "AO")
    sc.cycles.samples = 16                                       # la variación es emisión pura
    img_var = atlas("variacion_horneado")
    pase(ob, [material_manchas(manchas), transp, material_veta()], idx_var, img_var, "EMIT")
    sc.cycles.samples = muestras
    lm.data.foreach_set("uv", uv_lm)
    me.materials.clear()
    me.materials.append(mat_final)
    me.polygons.foreach_set("material_index", [0] * len(me.polygons))
    n = ATLAS * ATLAS * 4
    a, b, c = (np.empty(n, dtype=np.float32) for _ in range(3))
    img.pixels.foreach_get(a)
    img_ao.pixels.foreach_get(b)
    img_var.pixels.foreach_get(c)
    contacto = 1.0 - AO_FUERZA * (1.0 - np.clip(b, 0, 1))
    final = a * contacto * c
    final = TONO[0] * final / (1.0 + final / TONO[1])
    final[3::4] = 1.0
    img.pixels.foreach_set(final)
    return img, disp


# Sonda: exposición horneada (color final = albedo × valor) en puntos fijos, para ajustar las luces.
SONDA = {"mesa_foco": ("madera", -0.45, 0.15), "mesa_orilla": ("madera", -0.9, -0.4),
         "tapete": ("tapete", 0.05, -0.15), "piso_porton": ("concreto", 1.7, -1.0),
         "piso_fondo": ("concreto", -1.6, 1.1), "piso_bajo_mesa": ("concreto", -0.2, 0.1),
         "piso_luz_foco": ("concreto", -0.6, -1.3), "piso_sombra_foco": ("concreto", -0.6, -0.6), "entrepano": ("madera_oscura", -0.5, 0.0)}


def sondear(ob, img):
    import numpy as np
    me = ob.data
    lm = me.uv_layers["lightmap"].data
    n = img.size[0]
    px = np.empty(n * n * 4, dtype=np.float32)
    img.pixels.foreach_get(px)
    px = px.reshape(n, n, 4)
    out = {}
    for clave, (color, x, y) in SONDA.items():
        cara = max((me.polygons[i] for i in caras_de(ob, color) if me.polygons[i].normal.z > 0.9), key=lambda q: q.area)
        li3 = list(cara.loop_indices)[:3]
        M = np.array([[me.vertices[me.loops[l].vertex_index].co.x, me.vertices[me.loops[l].vertex_index].co.y, 1]
                      for l in li3])
        A = np.linalg.solve(M, np.array([lm[l].uv[:] for l in li3]))
        u, v = np.array([x, y, 1.0]) @ A
        out[clave] = round(float(px[int(v * n), int(u * n), :3].mean()), 3)
    return out


def guardar_atlas(img, ruta):
    """Divide entre INTENSIDAD (percentil 99.5 → 0.95), pinta la franja del foco, codifica sRGB y guarda WebP."""
    import numpy as np
    n = ATLAS
    px = np.empty(n * n * 4, dtype=np.float32)
    img.pixels.foreach_get(px)
    px = px.reshape(n, n, 4)
    rgb = px[..., :3]
    lum = rgb @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)
    k = float(np.percentile(lum[lum > 1e-4], 99.5)) / 0.95
    rgb = np.clip(rgb / k, 0, 1)
    rgb[:, int(FRANJA * n):, :] = min(1.0, 1.3 / k)               # foco: luz plena
    srgb = np.where(rgb <= 0.0031308, rgb * 12.92, 1.055 * np.power(rgb, 1 / 2.4) - 0.055)
    out = np.ones((n, n, 4), dtype=np.float32)
    out[..., :3] = srgb
    im = bpy.data.images.get("rincon-mesa-luz") or bpy.data.images.new("rincon-mesa-luz", n, n, alpha=False)
    im.colorspace_settings.name = "sRGB"
    im.pixels.foreach_set(out.ravel())
    im.filepath_raw = ruta
    im.file_format = "WEBP"
    try:
        im.save(filepath=ruta, quality=90)
    except TypeError:
        im.save()
    return round(k, 4)


def main():
    etapa, exportar, muestras = args()
    n = ETAPAS.index(etapa)
    sc = comun.preparar_escena("Taller")
    vl = sc.view_layers[0]
    col = comun.coleccion(sc, "Rincon")
    aux = comun.coleccion(sc, "Rincon_horneado")
    for o in [o for o in bpy.data.objects if o.type == "LIGHT" and not o.users_collection]:
        bpy.data.objects.remove(o)
    g_mesa, g_lamp = pieza("mesa.py"), pieza("lampara-colgante.py")
    g_piso = pieza("piso.py")
    objs = [g_piso["construir"](col), g_mesa["construir"](col), g_lamp["construir"](col)]
    malla = comun.unir(objs, "Rincon_malla")
    img_pal = comun.escribir_paleta(os.path.join(comun.SALIDA, "paleta.png"))
    comun.a_paleta(malla, comun.material_paleta("rincon", img_pal))
    cx, cy = g_mesa["TAPETE"][:2]
    ancla_pos = Vector((cx, cy, g_mesa["Z_TAPETE"]))
    info = {"etapa": etapa}
    k, disp = None, None
    if n >= 1:
        uv_lightmap(malla)
    if n >= 2:
        luces(sc, aux, g_lamp["FOCO"])
        sombra_diorama(aux, ancla_pos)
        vl.update()
        img, disp = hornear(sc, malla, muestras, g_piso["MANCHAS"])
        info["sonda"] = sondear(malla, img)
        if exportar:
            k = guardar_atlas(img, os.path.join(comun.SALIDA, NOMBRE + "-luz.webp"))
    raiz = bpy.data.objects.new("Rincon", None)
    col.objects.link(raiz)
    malla.parent = raiz
    ancla = bpy.data.objects.new("ancla_diorama", None)
    col.objects.link(ancla)
    ancla.parent = raiz
    ancla.location = ancla_pos
    if k is not None:
        raiz["intensidad_luz"] = k
        raiz["lightmap"] = NOMBRE + "-luz.webp"
    vl.update()
    info.update(triangulos=comun.triangulos(malla, vl.depsgraph), vertices=len(malla.data.vertices),
                intensidad_luz=k, dispositivo=disp, uv=[u.name for u in malla.data.uv_layers])
    if exportar:
        ruta = os.path.join(comun.SALIDA, NOMBRE + ".glb")
        comun.exportar_glb(sc, raiz, ruta)
        info["exportado"] = ruta
        if bpy.app.background:
            os.makedirs(os.path.dirname(BLEND), exist_ok=True)
            bpy.ops.wm.save_as_mainfile(filepath=BLEND, copy=True)
    print("RINCON", info)
    return info


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = main()
