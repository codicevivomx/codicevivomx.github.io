"""
rincon.py — Arma, hornea y exporta el garaje-taller con su rincón de la mesa (Taller Códice Vivo, lotes 2.1-2.2).

Regenerar (en plantilla/modelos/taller/):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/diorama.py    # primero: su sombra se hornea
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/rincon.py
    bash plantilla/modelos/taller/fuentes/comprimir.sh
    bash plantilla/modelos/taller/fuentes/captura.sh                               # garaje.png + rincon-mesa.png
Opciones (después de "--"):
    --etapa <piezas|uv|horneado>   hasta esa etapa (piezas: solo une; uv: + UV «lightmap»; horneado: todo)
    --muestras N                   muestras de Cycles al hornear (1024 por omisión)
    --sin-exportar                 no escribe archivos

En vivo (MCP de Blender) se ejecuta este mismo archivo con ETAPA / EXPORTAR / MUESTRAS en el namespace.
Todo se arma en la escena «Taller»; no toca otras escenas. Ejes de Blender (Z arriba); en three.js z = −y.

Salidas:
  · garaje-cascaron.glb: piso.py + cascaron.py en UNA malla con UN material (1 llamada de dibujo).
  · cerchas.glb: cerchas.py, una malla y un material (la página las desvanece). Se hornean junto con el
    cascarón (mismo atlas: garaje-luz.webp) y se separan después por su color «cercha».
  · rincon-mesa.glb: mesa.py + lampara-colgante.py (mesa centrada en MESA, lámpara sobre su centro colgada
    del larguero con una ménsula),
    atlas rincon-mesa-luz.webp, nodo «ancla_diorama» sobre el tapete.
  · porton.glb: porton.py, 6 paneles cerrados (porton_panel_1…6) sin lightmap.
Cada malla horneada lleva:
  · UV «paleta» (TEXCOORD_0): color base desde paleta.png (256 px, una celda por color).
  · UV «lightmap» (TEXCOORD_1): luz horneada con Cycles (atlas de 2048 px el garaje, 1024 la mesa). La franja derecha del atlas
    (u > 0.975) es para lo que «brilla» (foco, vidrio de las ventanas): se pinta de luz plena.
Luz (Cycles), con techo, muro del frente y muro de la entrada INVISIBLES (oclusores solo para hornear: el
corte de casa de muñecas no debe hornearse como exterior) y el portón abierto:
  · cielo frío entrando por el portón (área grande + cielo del mundo): la luz principal del piso;
  · luz suave por las 3 ventanas altas (sus vidrios son transparentes al hornear);
  · foco cálido en la lámpara sobre la mesa; rebote tenue desde el techo.
Atlas = luz (DIFFUSE) × contacto (AO de 35 cm) × variación (pase EMIT: veta y poro de la madera, manchas
suaves del piso = piso.MANCHAS), con curva de tono TONO. Se guarda dividido entre su intensidad (sRGB, para
no perder los oscuros); el valor va en los extras del nodo raíz (intensidad_luz, lightmap) y ver.html lo usa
como lightMapIntensity (× π en MeshBasicMaterial).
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

ETAPAS = ["piezas", "uv", "horneado"]
ATLAS = {"Cascaron_malla": 2048, "Rincon_malla": 1024}   # px del atlas de cada malla (la mesa sola no pide más)
FRANJA = 0.975                   # u desde donde empieza la franja reservada (lo que brilla)
MUESTRAS = 1024
MESA = (1.8, -0.2)               # centro de la mesa (= x 1.8, z 0.2 en three), lejos del portón
LAMPARA = MESA                   # justo sobre el centro; la ménsula la une al larguero (y = 0)
EMISIVOS = ("foco", "vidrio_ventana", "corte")   # «corte»: remate de los muros, claro como en una maqueta
MADERAS = ("madera", "madera_bisel", "madera_canto", "madera_oscura")   # las cerchas son de acero: sin veta
# Luces. Cielo: área del tamaño del claro del portón, afuera, mirando hacia adentro y un poco abajo.
CIELO = {"color": (0.78, 0.87, 1.0), "potencia": 2600.0, "tam": (4.8, 2.7), "pos": (7.6, 0.0, 2.6),
         "mira": (-1.0, 0.0, -0.6)}
VENTANA = {"color": (0.86, 0.92, 1.0), "potencia": 220.0, "y": 3.7, "mira": (0.0, -1.0, -0.7)}
LUZ_CALIDA = {"color": (1.0, 0.70, 0.42), "potencia": 110.0, "radio": 0.015}   # el rincón cálido
REBOTE = {"color": (1.0, 0.95, 0.88), "potencia": 250.0, "tam": (10.0, 5.0), "pos": (0.0, 0.0, 4.3)}   # sobre las cerchas
MUNDO = {"color": (0.62, 0.72, 0.88), "fuerza": 1.4}         # el cielo de afuera (solo entra por el portón)
AO_DISTANCIA, AO_FUERZA = 0.35, 0.65
TONO = (1.0, 4.0)                # curva de tono del atlas: A·x / (1 + x/B)
VETA = (0.91, 1.09)              # veta ±9 % (multiplica la luz de la madera)
PORO = (0.96, 1.03)              # poro fino encima de la veta
BLEND = os.path.join(os.path.expanduser("~"), "Documents", "codice-blender", "taller", "rincon.blend")
# Calcas: color → cara de abajo de la que toman la luz (tan delgadas que una isla propia sale de 1 px).
CALCAS = {"junta": "concreto", "tapete_linea": "tapete"}
# Sonda: exposición horneada (color final = albedo × valor) en puntos fijos (x, y de Blender).
SONDA = {"piso_porton": ("concreto", 4.8, -1.0), "piso_centro": ("concreto", 0.0, -1.2),
         "piso_fondo": ("concreto", -4.6, -1.8), "piso_bajo_tapanco": ("concreto", -5.0, 1.6),
         "piso_bajo_mesa": ("concreto", 1.65, -0.1), "piso_halo": ("concreto", 1.8, -1.1), "tapanco": ("madera_oscura", -4.8, 1.5),
         "mesa_foco": ("madera", 1.35, -0.05), "mesa_orilla": ("madera", 0.9, -0.6),
         "tapete": ("tapete", 1.85, -0.35)}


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


def caras_de(ob, color):
    """Índices de las caras cuyo UV «paleta» cae en la celda de ese color."""
    me = ob.data
    u0, v0 = comun.uv_celda(comun.PALETA[color])
    uv = me.uv_layers["paleta"].data
    return [p.index for p in me.polygons
            if abs(uv[p.loop_start].uv[0] - u0) < 1e-4 and abs(uv[p.loop_start].uv[1] - v0) < 1e-4]


def caras_calca(ob):
    return [i for c in CALCAS for i in caras_de(ob, c)]


def caras_emisivas(ob):
    return [i for c in EMISIVOS for i in caras_de(ob, c)]


def afin(me, cara, uv):
    """Mapeo afín (x, y) → UV de una cara horizontal rectangular."""
    import numpy as np
    li3 = list(cara.loop_indices)[:3]
    M = np.array([[me.vertices[me.loops[l].vertex_index].co.x, me.vertices[me.loops[l].vertex_index].co.y, 1]
                  for l in li3])
    return np.linalg.solve(M, np.array([uv(l) for l in li3]))


def uv_lightmap(ob):
    """UV «lightmap»: islas por planos (smart project), empacadas y encogidas a u < FRANJA.
    Lo que brilla va a la franja; las calcas no llevan isla: toman el UV de la cara de abajo."""
    import numpy as np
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
    bpy.ops.uv.smart_project(angle_limit=radians(60), island_margin=0.003, area_weight=0.0,
                             correct_aspect=True, scale_to_bounds=False)
    try:
        bpy.ops.uv.pack_islands(rotate=True, margin=0.002)
    except RuntimeError as e:
        print("pack_islands:", e)
    bpy.ops.object.mode_set(mode="OBJECT")
    me = ob.data
    lm = me.uv_layers["lightmap"]        # al salir del modo edición las referencias viejas ya no sirven
    datos = [0.0] * (len(me.loops) * 2)
    lm.data.foreach_get("uv", datos)
    for i in range(0, len(datos), 2):
        datos[i] *= FRANJA - 0.006
    for p in caras_emisivas(ob):
        for li in me.polygons[p].loop_indices:
            datos[2 * li], datos[2 * li + 1] = (1 + FRANJA) / 2, 0.5
    for calca, base in CALCAS.items():
        caras = caras_de(ob, calca)
        if not caras:
            continue
        cara = max((me.polygons[i] for i in caras_de(ob, base) if me.polygons[i].normal.z > 0.9),
                   key=lambda q: q.area)
        A = afin(me, cara, lambda l: (datos[2 * l], datos[2 * l + 1]))
        for p in caras:
            for li in me.polygons[p].loop_indices:
                co = me.vertices[me.loops[li].vertex_index].co
                datos[2 * li], datos[2 * li + 1] = np.array([co.x, co.y, 1.0]) @ A
    lm.data.foreach_set("uv", datos)
    me.uv_layers.active = me.uv_layers["paleta"]
    me.uv_layers["paleta"].active_render = True


def gpu(sc):
    try:
        prefs = bpy.context.preferences.addons["cycles"].preferences
        for tipo in ("OPTIX", "CUDA", "HIP", "ONEAPI", "METAL"):
            try:
                prefs.compute_device_type = tipo
            except TypeError:
                continue
            prefs.get_devices()
            if [d for d in prefs.devices if d.type == tipo]:
                for d in prefs.devices:
                    d.use = d.type == tipo
                sc.cycles.device = "GPU"
                return tipo
    except Exception as e:
        print("GPU:", e)
    sc.cycles.device = "CPU"
    return "CPU"


def area(col, nombre, d, tam, pos, mira):
    l = bpy.data.lights.new(nombre, "AREA")
    l.shape = "RECTANGLE"
    l.size, l.size_y = tam
    l.color = d["color"]
    l.energy = d["potencia"]
    o = bpy.data.objects.new(nombre, l)
    o.location = pos
    o.rotation_euler = Vector(mira).to_track_quat("-Z", "Y").to_euler()
    col.objects.link(o)
    return o


def luces(sc, col, foco, ventanas, alfeizar, alto_v, ancho_v):
    area(col, "Cielo", CIELO, CIELO["tam"], CIELO["pos"], CIELO["mira"])
    for k, x in enumerate(ventanas):
        area(col, f"Ventana_{k + 1}", VENTANA, (ancho_v, alto_v), (x, VENTANA["y"], alfeizar + alto_v / 2 + 0.3),
             VENTANA["mira"])
    area(col, "Rebote", REBOTE, REBOTE["tam"], REBOTE["pos"], (0, 0, -1))
    pt = bpy.data.lights.new("FocoCalido", "POINT")
    pt.color = LUZ_CALIDA["color"]
    pt.energy = LUZ_CALIDA["potencia"]
    pt.shadow_soft_size = LUZ_CALIDA["radio"]
    o = bpy.data.objects.new("FocoCalido", pt)
    o.location = foco
    col.objects.link(o)
    w = sc.world or bpy.data.worlds.new("Taller")
    sc.world = w
    w.use_nodes = True
    bg = next(n for n in w.node_tree.nodes if n.type == "BACKGROUND")
    bg.inputs["Color"].default_value = (*MUNDO["color"], 1)
    bg.inputs["Strength"].default_value = MUNDO["fuerza"]


def oclusores(col, claro_ancho, claro_alto):
    """Techo, muro del frente, muro de la entrada (con el claro del portón) y el remate de los muros hasta
    el techo: solo para hornear como interior. No se exportan."""
    P = comun.Pieza()
    h = claro_ancho / 2
    P.rango(-6.4, 6.4, -3.4, 3.4, 4.5, 4.65, "muro")                     # techo (arriba de cerchas y rebote)
    P.rango(-6.4, 6.4, -3.4, -3.15, -0.12, 4.5, "muro")                  # muro largo del frente
    P.rango(6.08, 6.3, -3.4, -h - 0.2, -0.12, 4.5, "muro")               # muro de la entrada
    P.rango(6.08, 6.3, h + 0.2, 3.4, -0.12, 4.5, "muro")
    P.rango(6.08, 6.3, -h - 0.2, h + 0.2, claro_alto + 0.25, 4.5, "muro")
    P.rango(-6.4, 6.4, 3.0, 3.4, 3.4, 4.5, "muro")                       # remate del muro largo
    P.rango(-6.4, -6.0, -3.4, 3.4, 3.4, 4.5, "muro")                     # remate del muro corto
    return P.objeto("Oclusores", col)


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


# ---------------------------------------------------------------- materiales de horneado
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
    pos = nt.nodes.new("ShaderNodeTexCoord").outputs["Object"]     # las mallas están en el origen: = mundo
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
    """Pase «variación» de la madera: bandas finas a lo largo de X (veta) deshechas con ruido alargado,
    entre VETA[0] y VETA[1], por un poro fino (rayitas de 1-3 mm) entre PORO[0] y PORO[1]."""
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


def poner(ob, mats, indices):
    me = ob.data
    me.materials.clear()
    for m in mats:
        me.materials.append(m)
    me.polygons.foreach_set("material_index", indices)


def indices_luz(ob):
    """1 = transparente al hornear: lo que brilla no tapa la luz y las calcas no tapan lo de abajo."""
    tr = set(caras_emisivas(ob) + caras_calca(ob))
    return [1 if p.index in tr else 0 for p in ob.data.polygons]


def pase(ob, mats, indices, img, tipo, **kw):
    """Un horneado de la malla con estos materiales por cara, al atlas «img»."""
    poner(ob, mats, indices)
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


def atlas(nombre, tam):
    img = bpy.data.images.get(nombre)
    if img:
        bpy.data.images.remove(img)
    return bpy.data.images.new(nombre, tam, tam, alpha=False, float_buffer=True)


def hornear(sc, ob, mat_final, muestras, manchas):
    """Tres pases al UV «lightmap» de «ob» que se multiplican:
    luz (DIFFUSE directo + indirecto) × contacto (AO, AO_FUERZA) × variación (veta, poro y manchas).
    Las demás mallas horneables deben estar ya con [final, transparente] (preparar)."""
    import numpy as np
    me = ob.data
    transp = material_transparente()
    madera = set(i for c in MADERAS for i in caras_de(ob, c))
    idx_luz = indices_luz(ob)
    idx_var = [1 if t else (2 if p.index in madera else 0) for p, t in zip(me.polygons, idx_luz)]
    # Mientras hornea, las calcas van a la franja reservada (si no, escriben su negro sobre lo de abajo).
    lm = me.uv_layers["lightmap"]
    uv_lm = [0.0] * (len(me.loops) * 2)
    lm.data.foreach_get("uv", uv_lm)
    tmp = list(uv_lm)
    for p in caras_calca(ob):
        for li in me.polygons[p].loop_indices:
            tmp[2 * li], tmp[2 * li + 1] = (1 + FRANJA) / 2, 0.25
    lm.data.foreach_set("uv", tmp)
    vl = bpy.context.view_layer
    for o in vl.objects:
        o.select_set(False)
    ob.select_set(True)
    vl.objects.active = ob
    tam = ATLAS[ob.name]
    print(f"horneando {ob.name}: {tam} px, {muestras} muestras…", flush=True)
    sc.cycles.samples = muestras
    img = atlas(ob.name + "_luz", tam)
    pase(ob, [mat_final, transp], idx_luz, img, "DIFFUSE", pass_filter={"DIRECT", "INDIRECT"})
    img_ao = atlas(ob.name + "_ao", tam)
    pase(ob, [mat_final, transp], idx_luz, img_ao, "AO")
    sc.cycles.samples = 16                                       # la variación es emisión pura
    img_var = atlas(ob.name + "_variacion", tam)
    pase(ob, [material_manchas(manchas), transp, material_veta()], idx_var, img_var, "EMIT")
    sc.cycles.samples = muestras
    lm.data.foreach_set("uv", uv_lm)
    poner(ob, [mat_final, transp], idx_luz)
    n = tam * tam * 4
    a, b, c = (np.empty(n, dtype=np.float32) for _ in range(3))
    img.pixels.foreach_get(a)
    img_ao.pixels.foreach_get(b)
    img_var.pixels.foreach_get(c)
    contacto = 1.0 - AO_FUERZA * (1.0 - np.clip(b, 0, 1))
    final = a * contacto * c
    final = TONO[0] * final / (1.0 + final / TONO[1])
    final[3::4] = 1.0
    img.pixels.foreach_set(final)
    return img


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
        caras = [me.polygons[i] for i in caras_de(ob, color) if me.polygons[i].normal.z > 0.9]
        if not caras:
            continue
        cara = max(caras, key=lambda q: q.area)
        xs = [me.vertices[i].co.x for i in cara.vertices]
        ys = [me.vertices[i].co.y for i in cara.vertices]
        if not (min(xs) <= x <= max(xs) and min(ys) <= y <= max(ys)):
            continue                                   # el punto no cae en esta malla
        u, v = np.array([x, y, 1.0]) @ afin(me, cara, lambda l: lm[l].uv[:])
        out[clave] = round(float(px[int(v * n), int(u * n), :3].mean()), 3)
    return out


def guardar_atlas(img, ruta):
    """Divide entre la intensidad (percentil 99.5 → 0.95), pinta la franja de lo que brilla, codifica sRGB y
    guarda WebP. Devuelve la intensidad."""
    import numpy as np
    n = img.size[0]
    px = np.empty(n * n * 4, dtype=np.float32)
    img.pixels.foreach_get(px)
    px = px.reshape(n, n, 4)
    rgb = px[..., :3]
    lum = rgb @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)
    k = float(np.percentile(lum[lum > 1e-4], 99.5)) / 0.95
    rgb = np.clip(rgb / k, 0, 1)
    rgb[:, int(FRANJA * n):, :] = min(1.0, 1.3 / k)
    srgb = np.where(rgb <= 0.0031308, rgb * 12.92, 1.055 * np.power(rgb, 1 / 2.4) - 0.055)
    out = np.ones((n, n, 4), dtype=np.float32)
    out[..., :3] = srgb
    nombre = os.path.basename(ruta)
    im = bpy.data.images.get(nombre) or bpy.data.images.new(nombre, n, n, alpha=False)
    im.colorspace_settings.name = "sRGB"
    im.pixels.foreach_set(out.ravel())
    im.filepath_raw = ruta
    im.file_format = "WEBP"
    try:
        im.save(filepath=ruta, quality=90)
    except TypeError:
        im.save()
    return round(k, 4)


def separar(ob, color, nombre, col):
    """Saca a otra malla las caras de un color (con sus dos UV)."""
    import bmesh
    caras = set(caras_de(ob, color))
    nuevo = ob.copy()
    nuevo.data = ob.data.copy()
    nuevo.name = nuevo.data.name = nombre
    col.objects.link(nuevo)
    for o, quitar in ((ob, True), (nuevo, False)):
        bm = bmesh.new()
        bm.from_mesh(o.data)
        bm.faces.ensure_lookup_table()
        fuera = [f for f in bm.faces if (f.index in caras) == quitar]
        bmesh.ops.delete(bm, geom=fuera, context="FACES")
        bm.to_mesh(o.data)
        bm.free()
    return nuevo


def raiz(col, nombre, hijos, extras=None):
    r = bpy.data.objects.new(nombre, None)
    col.objects.link(r)
    for h in hijos:
        h.parent = r
    for k, v in (extras or {}).items():
        r[k] = v
    return r


def main():
    etapa, exportar, muestras = args()
    n = ETAPAS.index(etapa)
    sc = comun.preparar_escena("Taller")
    vl = sc.view_layers[0]
    col_g = comun.coleccion(sc, "Garaje")
    col_r = comun.coleccion(sc, "Rincon")
    col_p = comun.coleccion(sc, "Porton")
    aux = comun.coleccion(sc, "Taller_horneado")
    for o in [o for o in bpy.data.objects if o.type == "LIGHT" and not o.users_collection]:
        bpy.data.objects.remove(o)
    g_piso, g_casc, g_cer = pieza("piso.py"), pieza("cascaron.py"), pieza("cerchas.py")
    g_mesa, g_lamp, g_port = pieza("mesa.py"), pieza("lampara-colgante.py"), pieza("porton.py")

    # Garaje: piso + cascarón + cerchas en una malla (las cerchas se separan después de hornear).
    garaje = comun.unir([g_piso["construir"](col_g), g_casc["construir"](col_g), g_cer["construir"](col_g)],
                        "Cascaron_malla")
    # Rincón: mesa en MESA y lámpara colgada del larguero en LAMPARA.
    mesa = g_mesa["construir"](col_r)
    mesa.location = (*MESA, 0)
    lamp = g_lamp["construir"](col_r)
    lamp.location = (*LAMPARA, 0)
    rincon = comun.unir([mesa, lamp], "Rincon_malla")
    img_pal = comun.escribir_paleta(os.path.join(comun.SALIDA, "paleta.png"))
    mat_g = comun.material_paleta("garaje", img_pal)
    mat_r = comun.material_paleta("rincon", img_pal)
    comun.a_paleta(garaje, mat_g)
    comun.a_paleta(rincon, mat_r)
    # Portón (cerrado, para exportar).
    paneles = g_port["construir"](col_p)
    mat_p = comun.material_paleta("porton", img_pal)
    for p in paneles:
        comun.a_paleta(p, mat_p)
    cx, cy = g_mesa["TAPETE"][:2]
    ancla_pos = Vector((MESA[0] + cx, MESA[1] + cy, g_mesa["Z_TAPETE"]))
    foco = Vector((LAMPARA[0], LAMPARA[1], 0)) + Vector(g_lamp["FOCO"])
    info = {"etapa": etapa}
    k_g = k_r = None
    if n >= 1:
        uv_lightmap(garaje)
        uv_lightmap(rincon)
    if n >= 2:
        # Escena de horneado: portón abierto, oclusores, luces y la sombra del diorama.
        for p in g_port["construir"](aux, abierto=True, prefijo="porton_abierto_"):
            comun.a_paleta(p, mat_p)
        oclusores(aux, g_casc["CLARO_ANCHO"], g_casc["CLARO_ALTO"])
        luces(sc, aux, foco, g_casc["VENTANAS"], g_casc["V_ALFEIZAR"], g_casc["V_ALTO"], g_casc["V_ANCHO"])
        sombra_diorama(aux, ancla_pos)
        try:
            sc.render.engine = "CYCLES"
        except TypeError as e:
            print("motor:", e)
        info["dispositivo"] = gpu(sc)
        sc.cycles.use_denoising = False
        sc.render.bake.margin = 8
        sc.render.bake.use_clear = True
        sc.world.light_settings.distance = AO_DISTANCIA
        transp = material_transparente()
        poner(garaje, [mat_g, transp], indices_luz(garaje))
        poner(rincon, [mat_r, transp], indices_luz(rincon))
        vl.update()
        img_g = hornear(sc, garaje, mat_g, muestras, g_piso["MANCHAS"])
        img_r = hornear(sc, rincon, mat_r, muestras, g_piso["MANCHAS"])
        for ob, m in ((garaje, mat_g), (rincon, mat_r)):
            poner(ob, [m], [0] * len(ob.data.polygons))
        info["sonda"] = {**sondear(garaje, img_g), **sondear(rincon, img_r)}
        if exportar:
            k_g = guardar_atlas(img_g, os.path.join(comun.SALIDA, "garaje-luz.webp"))
            k_r = guardar_atlas(img_r, os.path.join(comun.SALIDA, "rincon-mesa-luz.webp"))
    cerchas = separar(garaje, "cercha", "Cerchas_malla", col_g)
    ext_g = {"intensidad_luz": k_g, "lightmap": "garaje-luz.webp"} if k_g else {}
    r_casc = raiz(col_g, "Cascaron", [garaje], ext_g)
    r_cer = raiz(col_g, "Cerchas", [cerchas], ext_g)
    r_rin = raiz(col_r, "Rincon", [rincon],
                 {"intensidad_luz": k_r, "lightmap": "rincon-mesa-luz.webp"} if k_r else {})
    ancla = bpy.data.objects.new("ancla_diorama", None)
    col_r.objects.link(ancla)
    ancla.parent = r_rin
    ancla.location = ancla_pos
    r_por = raiz(col_p, "Porton", paneles)
    vl.update()
    dg = vl.depsgraph
    tri = {"cascaron": comun.triangulos(garaje, dg), "cerchas": comun.triangulos(cerchas, dg),
           "rincon": comun.triangulos(rincon, dg), "porton": sum(comun.triangulos(p, dg) for p in paneles)}
    info.update(triangulos=tri, total=sum(tri.values()), intensidad=(k_g, k_r))
    if exportar:
        for r, nombre in ((r_casc, "garaje-cascaron"), (r_cer, "cerchas"), (r_rin, "rincon-mesa"),
                          (r_por, "porton")):
            comun.exportar_glb(sc, r, os.path.join(comun.SALIDA, nombre + ".glb"))
        info["exportado"] = comun.SALIDA
        if bpy.app.background:
            os.makedirs(os.path.dirname(BLEND), exist_ok=True)
            bpy.ops.wm.save_as_mainfile(filepath=BLEND, copy=True)
    print("RINCON", info)
    return info


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = main()
