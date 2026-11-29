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
    --solo A,B                     hornea y exporta solo esas mallas (p. ej. Mobiliario_malla,Lonas_malla);
                                   las demás se usan para la luz pero sus .glb y atlas no se tocan
    --sin-exportar                 no escribe archivos
    --entorno                      no hornea: renderiza entorno.webp (panorama equirectangular 1024 × 512 desde el
                                   frente del tablero de sombras, con la misma luz) para los reflejos de las
                                   herramientas héroe (lote 2.6)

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
corte de casa de muñecas no debe hornearse como exterior) y el portón abierto (sin paneles):
  · cielo frío entrando por el portón (área grande + cielo del mundo): la luz principal del piso;
  · luz suave por las 3 ventanas altas (sus vidrios son transparentes al hornear);
  · foco cálido en la lámpara sobre la mesa; rebote tenue desde el techo.
Atlas = luz (DIFFUSE) × contacto (AO de 35 cm) × variación (pase EMIT: veta y poro de la madera, manchas
suaves del piso = piso.MANCHAS), con curva de tono TONO. Se guarda dividido entre su intensidad (sRGB, para
no perder los oscuros); el valor va en los extras del nodo raíz (intensidad_luz, lightmap) y ver.html lo usa
como lightMapIntensity (× π en MeshBasicMaterial).
Lote 2.10b «Entrada estilo Ghibli»: sol de tarde cálido entrando por el portón (SOL) y cielo azul violeta (MUNDO,
CIELO) que tiñe de frío las sombras; el rebote cálido sale del piso asoleado (REBOTE, el cielo que rebota en el techo, va frío). En la Entrada y el exterior el pase de variación es
«pincel» (trazos y manchas procedurales, sin foto: madera, concreto, follaje y lo demás; material_pincel).
Paquete «exterior» (exterior.py → exterior.glb + exterior-luz.webp, sin gemela de lejos) y mallas «viento_<paquete>»
(viento.py): se hornean con su paquete y se separan después por el atributo «viento»; se exportan aparte a
fuentes/.viento/ con sus atributos (_PIVOTE, _PESO, _PIEZA, _FASE) y comprimir.sh las vuelve a meter (viento-glb.mjs).
.blend de trabajo (fuera del repo): Documents/codice-blender/taller/rincon.blend
"""
import bpy, os, sys, runpy, importlib
from math import radians
from mathutils import Vector, Matrix

sys.dont_write_bytecode = True
try:
    AQUI = os.path.dirname(os.path.abspath(__file__))
except NameError:
    AQUI = os.getcwd()
if AQUI not in sys.path:
    sys.path.insert(0, AQUI)
import comun
importlib.reload(comun)
import escala as E
importlib.reload(E)

ETAPAS = ["piezas", "uv", "horneado"]
# Mallas horneadas: px del atlas y archivo de luz de cada una.
ATLAS = {"Cascaron_malla": 2048, "Mobiliario_malla": 2048, "Lonas_malla": 1024, "Herramientas_malla": 512,
         "Rincon_malla": 1024, "Detalle_malla": 2048, "Exterior_malla": 1024}
LUZ = {"Cascaron_malla": "garaje-luz.webp", "Mobiliario_malla": "mobiliario-luz.webp", "Lonas_malla": "lonas-luz.webp",
       "Herramientas_malla": "herramientas-luz.webp", "Rincon_malla": "rincon-mesa-luz.webp",
       "Detalle_malla": "mesa-detalle-luz.webp", "Exterior_malla": "exterior-luz.webp"}
# Lote 2.3: scripts del mobiliario (cada construir() devuelve {"fijo", "lonas", "herramientas"}).
MOBILIARIO = ["banco.py", "tablero-sombras.py", "muro.py", "anaquel.py", "pizarron.py", "macetas.py", "llantas.py",
              "lonas.py", "tapanco-estantes.py", "entrada.py"]
ESCALA_UV_PISO = 0.45             # el parche de piso de la mesa de detalle gasta menos atlas que la mesa
FRANJA = 0.975                   # u desde donde empieza la franja reservada (lo que brilla)
MUESTRAS = 1024
MESA = E.MESA                    # centro de la mesa (lote 2.7: escala.py)
LAMPARA = E.LAMPARA              # justo sobre el centro; la ménsula la une al larguero (y = 0)
EMISIVOS = ("foco", "vidrio_ventana", "corte")   # «corte»: remate de los muros, claro como en una maqueta
MADERAS = ("madera", "madera_bisel", "madera_canto", "madera_oscura")   # las cerchas son de acero: sin veta
# Luces. Cielo: área del tamaño del claro del portón, afuera, mirando hacia adentro y un poco abajo.
# Lote 2.7: las mismas luces, puestas según el cuarto de 10 × 5 (escala.py).
CIELO = {"color": (0.66, 0.74, 1.0), "potencia": 500.0, "tam": (E.CLARO_ANCHO, E.CLARO_ALTO),   # portón más chico: más potencia
         "pos": (E.X1 + 1.6, 0.0, 2.25), "mira": (-1.0, 0.0, -0.6)}
VENTANA = {"color": (0.86, 0.92, 1.0), "potencia": 280.0, "y": E.Y1 + 0.7, "mira": (0.0, -1.0, -0.7)}
LUZ_CALIDA = {"color": (1.0, 0.70, 0.42), "potencia": 110.0, "radio": 0.015}   # el rincón cálido
REBOTE = {"color": (0.90, 0.94, 1.0), "potencia": 330.0, "tam": (8.5, 4.2), "pos": (0.0, 0.0, 3.75)}   # sobre las cerchas
TECHO = 3.9                      # oclusor del techo (arriba de cerchas y rebote)
MUNDO = {"color": (0.50, 0.58, 0.95), "fuerza": 1.4}         # el cielo de afuera: azul violeta (sombras frías)
# Lote 2.10b: sol de tarde, bajo y cálido, que entra por el portón (viene de +x y un poco del frente, −y).
# Lote 2.10c: el sol casi no entraba (los paneles del portón se quedaban en el horneado, ver «portón abierto» abajo).
# Con el portón de verdad abierto y fuerza 36, el piso al sol queda ~2.7 veces más claro que la sombra junto a él antes
# de la curva de tono (medido en garaje-luz.webp deshaciendo sRGB, intensidad y TONO; con 31 daba ~2.4).
SOL = {"color": (1.0, 0.72, 0.46), "fuerza": 36.0, "angulo": 3.0, "azimut": 28.0, "elevacion": 22.0}
PINCEL = ("Detalle_entrada_malla", "Exterior_malla")         # pase de variación «pincel» en lugar de veta/manchas
FOLLAJE = ("hoja", "hoja_oscura", "hoja_clara", "copa", "copa_clara", "copa_oscura", "bugambilia", "bugambilia_clara",
           "hiedra", "hiedra_clara", "pasto", "pasto_oscuro", "sanse_borde")
CONCRETOS = ("concreto", "concreto_canto", "banqueta", "asfalto", "barda", "barda_remate", "muro", "muro_canto",
             "tierra_jardin", "terracota", "barro_oscuro")
AO_DISTANCIA, AO_FUERZA = 0.35, 0.65
TONO = (1.0, 4.0)                # curva de tono del atlas: A·x / (1 + x/B)
VETA = (0.91, 1.09)              # veta ±9 % (multiplica la luz de la madera)
PORO = (0.96, 1.03)              # poro fino encima de la veta
PERFORADO = (0.025, 0.14, 0.45)  # tablero: paso de 2.5 cm, radio relativo del agujero, oscuridad del agujero
CALIDAD_WEBP = 80                # atlas: calidad 80 (misma resolución); ~40 % menos peso que 90
CALIDAD_POR_ATLAS = {"mesa-detalle-luz.webp": 72}   # lote 2.7: la mesa más grande pasaba de 300 KB a calidad 80
TOPE_PAQUETE = 300 * 1024        # lote 2.8: detalle-<zona>-luz.webp baja de calidad (80 → 60) hasta caber
# Lote 2.8: un paquete de cerca por zona (gemelo de Mobiliario_<zona>); sus lonas comparten atlas (Detalle_<zona>_lonas).
for _z in E.ZONAS:
    ATLAS[f"Detalle_{_z}_malla"] = ATLAS[f"Detalle_{_z}_lonas"] = 2048
    LUZ[f"Detalle_{_z}_malla"] = f"detalle-{_z}-luz.webp"
ATLAS["Detalle_entrada_malla"] = ATLAS["Detalle_entrada_lonas"] = 1536   # la más extendida (2.10b: con hiedra, bici…)
# Lote 2.10b: el exterior se hornea a pleno sol; se lleva su percentil 90 a esta exposición (como la del interior).
EXPOSICION_P90 = {"Exterior_malla": 1.0}
EXPOSICION = 0.7                 # lote 2.10b: con el sol de tarde, el resto del interior más bajo (el rayo se lee)
BLEND = os.path.join(os.path.expanduser("~"), "Documents", "codice-blender", "taller", "rincon.blend")
# Calcas: color → cara de abajo de la que toman la luz (tan delgadas que una isla propia sale de 1 px).
CALCAS = {"junta": "concreto", "tapete_linea": "tapete"}
# Sonda: exposición horneada (color final = albedo × valor) en puntos fijos (x, y de Blender).
SONDA = {"piso_porton": ("concreto", 4.0, -0.8), "piso_centro": ("concreto", 0.0, -1.0),
         "piso_fondo": ("concreto", -3.5, -0.6), "piso_bajo_tapanco": ("concreto", -4.2, 1.4),
         "piso_bajo_mesa": ("concreto", 1.45, -0.25), "piso_halo": ("concreto", 1.6, -1.3), "tapanco": ("madera_oscura", -4.0, 1.2),
         "mesa_foco": ("madera", 1.25, -0.2), "mesa_orilla": ("madera", 0.6, -0.8),
         "tapete": ("tapete", 2.12, -0.3), "banco": ("madera", -0.2, 1.95), "tapanco_libros": ("madera", -4.0, 2.3),
         # lote 2.10c: razón sol / sombra en el piso, a 1 m del portón: dentro de la mancha de sol (y de -1.47 a 2.53
         # en x = 4) y junto a ella, en la sombra del muro de la entrada (mismo concreto, misma malla)
         "sol_piso": ("concreto", 4.0, 0.3), "sombra_piso": ("concreto", 4.0, -2.2)}


DET = None                       # módulo mesa-detalle.py (lo carga main)


def args():
    etapa, exportar = comun.leer_args(ETAPAS)
    g = sys.modules["__main__"].__dict__
    muestras = g.get("MUESTRAS", MUESTRAS)
    solo = g.get("SOLO")
    if "--" in sys.argv:
        a = sys.argv[sys.argv.index("--") + 1:]
        if "--muestras" in a:
            muestras = int(a[a.index("--muestras") + 1])
        if "--solo" in a:
            solo = a[a.index("--solo") + 1].split(",")
    return etapa, exportar, muestras, set(solo) if solo else None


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
    grupo = me.attributes.get("grupo")
    if grupo is not None and DET is not None:
        # Mesa de detalle: el parche de piso (grupo GRUPO_PISO) se encoge antes de empacar: más atlas para la mesa.
        bpy.ops.object.mode_set(mode="OBJECT")
        me = ob.data
        g = [0] * len(me.polygons)
        me.attributes["grupo"].data.foreach_get("value", g)
        uvd = me.uv_layers["lightmap"].data
        for p in me.polygons:
            if g[p.index] == DET["GRUPO_PISO"]:
                for li in p.loop_indices:
                    uvd[li].uv = uvd[li].uv * ESCALA_UV_PISO
        bpy.ops.object.mode_set(mode="EDIT")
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
    from math import cos as _c, sin as _s
    a, e = radians(SOL["azimut"]), radians(SOL["elevacion"])
    sl = bpy.data.lights.new("Sol", "SUN")
    sl.color, sl.energy, sl.angle = SOL["color"], SOL["fuerza"], radians(SOL["angulo"])
    so = bpy.data.objects.new("Sol", sl)
    so.rotation_euler = Vector((-_c(e) * _c(a), _c(e) * _s(a), -_s(e))).to_track_quat("-Z", "Y").to_euler()
    col.objects.link(so)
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
    x0, x1, y0, y1, t = E.X0 - 0.4, E.X1 + 0.9, E.Y0 - 0.4, E.Y1 + 0.4, TECHO
    xe = E.X1 + 0.55                                                     # muro de la entrada 55 cm afuera del marco
    P.rango(x0, x1, y0, y1, t, t + 0.15, "muro")                        # techo (arriba de cerchas y rebote)
    P.rango(x0, x1, y0, E.Y0 - 0.15, -0.12, t, "muro")                  # muro largo del frente
    P.rango(xe, xe + 0.2, y0, -h - 0.2, -0.12, t, "muro")
    P.rango(xe, xe + 0.2, h + 0.2, y1, -0.12, t, "muro")
    P.rango(xe, xe + 0.2, -h - 0.2, h + 0.2, claro_alto + 0.25, t, "muro")
    P.rango(E.X1, xe, E.Y1, y1, -0.12, t, "muro")                       # cierres a los lados
    P.rango(E.X1, xe, y0, E.Y0 - 0.15, -0.12, t, "muro")
    P.rango(x0, E.X1 + 0.4, E.Y1, y1, E.ALTO, t, "muro")                # remate del muro largo
    P.rango(x0, E.X0, y0, y1, E.ALTO, t, "muro")                        # remate del muro corto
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


def material_madera_detalle(det):
    """Pase «variación» de la madera de la mesa de detalle (lote 2.5; det = módulo mesa-detalle.py):
    veta más rica (dos escalas, distinta en cada tabla), tablas de TABLAS con su junta, cantos gastados más claros
    (más al frente) y las MARCAS viejas sobre la cubierta (anillo de taza, rayón, mancha de tinta)."""
    m, nt, em, pos = material_emision("madera_detalle_horneado")
    L = nt.links.new
    V = lambda op, a, b=None, **kw: _vm(nt, op, a, b, **kw)
    M = lambda op, a, b=None: _m(nt, op, a, b)
    mx, my = det["MESA"]
    loc = V("SUBTRACT", pos, (mx, my, 0.0))
    xyz = nodo(nt, "ShaderNodeSeparateXYZ")
    L(loc, xyz.inputs[0])
    X, Y, Z = xyz.outputs["X"], xyz.outputs["Y"], xyz.outputs["Z"]
    # Tablas a lo largo de x: índice, tono propio y junta.
    tabla = M("FLOOR", M("DIVIDE", M("ADD", Y, det["MEDIA"][1]), det["TABLAS"]))
    azar = nodo(nt, "ShaderNodeTexWhiteNoise", noise_dimensions="1D")
    L(tabla, azar.inputs["W"])
    tono = _rango(nt, azar.outputs["Value"], 0, 1, 0.95, 1.05)
    fr = M("FRACT", M("DIVIDE", M("ADD", Y, det["MEDIA"][1]), det["TABLAS"]))
    junta_d = M("MULTIPLY", M("MINIMUM", fr, M("SUBTRACT", 1.0, fr)), det["TABLAS"])
    junta = _rango(nt, junta_d, 0.0, 0.0022, 0.70, 1.0, suave=True)
    # Veta: bandas finas (como material_veta, más contraste) × figura ancha; desfasada en cada tabla.
    comb = nodo(nt, "ShaderNodeCombineXYZ")
    L(M("MULTIPLY", tabla, 0.37), comb.inputs["Z"])
    vtab = V("ADD", loc, comb.outputs[0])
    onda = nodo(nt, "ShaderNodeTexWave", wave_type="BANDS", bands_direction="Y")
    onda.inputs["Scale"].default_value = 38.0
    onda.inputs["Distortion"].default_value = 8.0
    onda.inputs["Detail"].default_value = 4.0
    L(vtab, onda.inputs["Vector"])
    estira = nodo(nt, "ShaderNodeMapping")
    estira.inputs["Scale"].default_value = (0.35, 7.0, 7.0)
    L(vtab, estira.inputs["Vector"])
    ruido = nodo(nt, "ShaderNodeTexNoise")
    ruido.inputs["Scale"].default_value = 3.0
    ruido.inputs["Detail"].default_value = 3.0
    L(estira.outputs[0], ruido.inputs["Vector"])
    mezcla = nodo(nt, "ShaderNodeMath", operation="MULTIPLY_ADD")
    L(onda.outputs["Fac"], mezcla.inputs[0])
    mezcla.inputs[1].default_value = 0.55
    L(ruido.outputs["Fac"], mezcla.inputs[2])
    veta = _rango(nt, mezcla.outputs[0], 0.55, 1.05, 0.87, 1.11)
    figura = nodo(nt, "ShaderNodeTexWave", wave_type="BANDS", bands_direction="Y")
    figura.inputs["Scale"].default_value = 6.0
    figura.inputs["Distortion"].default_value = 4.0
    L(vtab, figura.inputs["Vector"])
    fig = _rango(nt, figura.outputs["Fac"], 0.0, 1.0, 0.96, 1.04)
    fino = nodo(nt, "ShaderNodeMapping")
    fino.inputs["Scale"].default_value = (0.12, 1.0, 1.0)
    L(pos, fino.inputs["Vector"])
    poro = nodo(nt, "ShaderNodeTexNoise")
    poro.inputs["Scale"].default_value = 320.0
    poro.inputs["Detail"].default_value = 0.0
    L(fino.outputs[0], poro.inputs["Vector"])
    por = _rango(nt, poro.outputs["Fac"], 0.35, 0.65, PORO[0], PORO[1])
    # Cantos gastados: cerca de la orilla de la cubierta (2 × 1 m), más al frente (y < 0), deshecho con ruido.
    dx = M("SUBTRACT", det["MEDIA"][0], M("ABSOLUTE", X))
    dy = M("SUBTRACT", det["MEDIA"][1], M("ABSOLUTE", Y))
    cerca = _rango(nt, M("MINIMUM", dx, dy), 0.0, det["DESGASTE"]["canto"], 1.0, 0.0, suave=True)
    r_canto = nodo(nt, "ShaderNodeTexNoise")
    r_canto.inputs["Scale"].default_value = 22.0
    r_canto.inputs["Detail"].default_value = 3.0
    L(loc, r_canto.inputs["Vector"])
    irreg = _rango(nt, r_canto.outputs["Fac"], 0.35, 0.65, 0.3, 1.0)
    lado = _rango(nt, Y, -0.1, 0.1, det["DESGASTE"]["frente"], det["DESGASTE"]["fondo"])
    gasto = M("MULTIPLY", M("MULTIPLY", cerca, irreg), lado)
    aclara = M("ADD", 1.0, M("MULTIPLY", gasto, det["DESGASTE"]["aclara"] - 1.0))
    # Marcas: solo en la cara de arriba de la cubierta.
    arriba = M("GREATER_THAN", Z, det["H"] - 0.004)
    mk = det["MARCAS"]
    xy = V("MULTIPLY", loc, (1.0, 1.0, 0.0))
    t = mk["taza"]
    d_taza = V("LENGTH", V("SUBTRACT", xy, (*t["c"], 0.0)), out="Value")
    aro = _rango(nt, M("ABSOLUTE", M("SUBTRACT", d_taza, t["r"])), 0.0, t["ancho"], 1.0, 0.0, suave=True)
    r_aro = nodo(nt, "ShaderNodeTexNoise")
    r_aro.inputs["Scale"].default_value = 55.0
    L(loc, r_aro.inputs["Vector"])
    aro = M("MULTIPLY", M("MULTIPLY", aro, _rango(nt, r_aro.outputs["Fac"], 0.38, 0.6, 0.15, 1.0)), arriba)
    s = mk["rayon"]
    p0, p1 = Vector((*s["p0"], 0)), Vector((*s["p1"], 0))
    d = p1 - p0
    p = V("SUBTRACT", xy, tuple(p0))
    tt = M("MINIMUM", M("MAXIMUM", M("DIVIDE", V("DOT_PRODUCT", p, tuple(d), out="Value"), d.dot(d)), 0.0), 1.0)
    proy = nodo(nt, "ShaderNodeVectorMath", operation="SCALE")
    proy.inputs[0].default_value = tuple(d)
    L(tt, proy.inputs["Scale"])
    d_ray = V("LENGTH", V("SUBTRACT", p, proy.outputs[0]), out="Value")
    q = M("SUBTRACT", M("MULTIPLY", tt, 2.0), 1.0)
    afila = M("SUBTRACT", 1.0, M("MULTIPLY", q, q))   # se adelgaza en las puntas
    raya = M("MULTIPLY", M("MULTIPLY", _rango(nt, d_ray, 0.0, s["ancho"], 1.0, 0.0, suave=True), afila), arriba)
    aclara = M("MULTIPLY", aclara, M("ADD", 1.0, M("MULTIPLY", raya, s["aclara"] - 1.0)))
    k = mk["tinta"]
    r_t = nodo(nt, "ShaderNodeTexNoise")
    r_t.inputs["Scale"].default_value = 40.0
    L(loc, r_t.inputs["Vector"])
    desvio = V("SCALE", V("SUBTRACT", r_t.outputs["Color"], (0.5, 0.5, 0.5)), None, escala=0.02)
    xy_t = V("MULTIPLY", V("ADD", xy, desvio), (1.0, 1.0, 0.0))
    d_t = V("LENGTH", V("SUBTRACT", xy_t, (*k["c"], 0.0)), out="Value")
    mancha = _rango(nt, d_t, k["r"] * 0.7, k["r"], 1.0, 0.0, suave=True)
    (gc, gr) = k["gota"]
    d_g = V("LENGTH", V("SUBTRACT", xy, (*gc, 0.0)), out="Value")
    tinta = M("MULTIPLY", M("MAXIMUM", mancha, _rango(nt, d_g, gr * 0.6, gr, 1.0, 0.0, suave=True)), arriba)
    # Junta todo: escalar × colores de las marcas.
    esc = M("MULTIPLY", M("MULTIPLY", M("MULTIPLY", veta, fig), M("MULTIPLY", tono, por)), M("MULTIPLY", junta, aclara))
    col = _mezcla(nt, esc, aro, t["color"], 0.9)
    col = _mezcla(nt, col, tinta, k["color"], 1.0)
    L(col, em.inputs["Color"])
    return m


def _vm(nt, op, a, b=None, out=0, escala=None):
    n = nodo(nt, "ShaderNodeVectorMath", operation=op)
    for i, x in enumerate((a, b)):
        if x is None:
            continue
        if isinstance(x, (tuple, list)):
            n.inputs[i].default_value = x
        else:
            nt.links.new(x, n.inputs[i])
    if escala is not None:
        n.inputs["Scale"].default_value = escala
    return n.outputs[out]


def _m(nt, op, a, b=None):
    n = nodo(nt, "ShaderNodeMath", operation=op)
    for i, x in enumerate((a, b)):
        if x is None:
            continue
        if isinstance(x, (int, float)):
            n.inputs[i].default_value = x
        else:
            nt.links.new(x, n.inputs[i])
    return n.outputs[0]


def _rango(nt, x, a, b, c, d, suave=False):
    n = nodo(nt, "ShaderNodeMapRange", interpolation_type="SMOOTHSTEP" if suave else "LINEAR")
    nt.links.new(x, n.inputs["Value"])
    n.inputs["From Min"].default_value = a
    n.inputs["From Max"].default_value = b
    n.inputs["To Min"].default_value = c
    n.inputs["To Max"].default_value = d
    n.clamp = True
    return n.outputs["Result"]


def _mezcla(nt, base, fac, color, fuerza):
    """base (escalar o color) × mezcla(1, color, fac·fuerza)."""
    f = _m(nt, "MULTIPLY", fac, fuerza)
    mz = nodo(nt, "ShaderNodeMix", data_type="RGBA")
    nt.links.new(f, mz.inputs["Factor"])
    mz.inputs[6].default_value = (1, 1, 1, 1)
    mz.inputs[7].default_value = (*color, 1)
    mul = nodo(nt, "ShaderNodeVectorMath", operation="MULTIPLY")
    if base.type == "VALUE":
        cb = nodo(nt, "ShaderNodeCombineXYZ")
        for i in range(3):
            nt.links.new(base, cb.inputs[i])
        base = cb.outputs[0]
    nt.links.new(base, mul.inputs[0])
    nt.links.new(mz.outputs[2], mul.inputs[1])
    return mul.outputs[0]


PINCEL_CLASES = {   # A: manchas (Voronoi suave), B: trazos (ruido estirado y girado), escalas, tinte frío↔cálido
    "general": {"A": 0.035, "B": 0.03, "mancha": 9.0, "trazo": (3.0, 3.0, 16.0), "giro": (0.5, 0.3, 0.8), "tinte": 0.025},
    "madera": {"A": 0.03, "B": 0.075, "mancha": 6.0, "trazo": (0.7, 14.0, 14.0), "giro": (0.0, 0.0, 0.0), "tinte": 0.02},
    "concreto": {"A": 0.06, "B": 0.025, "mancha": 3.5, "trazo": (2.0, 2.0, 10.0), "giro": (0.7, 0.2, 0.5), "tinte": 0.035},
    "follaje": {"A": 0.16, "B": 0.04, "mancha": 6.0, "trazo": (4.0, 4.0, 12.0), "giro": (0.3, 0.6, 0.2), "tinte": 0.08},
}


def material_pincel(clase):
    """Pase «variación» pintado (lote 2.10b): manchas de pincel de borde suave (Voronoi «Smooth F1», un valor por
    mancha) + trazos (ruido estirado en una diagonal) + un tinte que va de frío a cálido (ruido muy grande; en el
    follaje, las masas claras más amarillas). Color = valor × tinte: el atlas lleva el color de la pincelada."""
    d = PINCEL_CLASES[clase]
    m, nt, em, pos = material_emision("pincel_" + clase)
    L = nt.links.new
    vor = nodo(nt, "ShaderNodeTexVoronoi", feature="SMOOTH_F1")
    vor.inputs["Scale"].default_value = d["mancha"]
    vor.inputs["Smoothness"].default_value = 1.0
    vor.inputs["Randomness"].default_value = 1.0
    L(pos, vor.inputs["Vector"])
    gris = nodo(nt, "ShaderNodeRGBToBW")
    L(vor.outputs["Color"], gris.inputs[0])
    mp = nodo(nt, "ShaderNodeMapping")
    mp.inputs["Rotation"].default_value = d["giro"]
    mp.inputs["Scale"].default_value = d["trazo"]
    L(pos, mp.inputs["Vector"])
    tr = nodo(nt, "ShaderNodeTexNoise")
    tr.inputs["Scale"].default_value = 1.0
    tr.inputs["Detail"].default_value = 2.0
    tr.inputs["Distortion"].default_value = 0.6
    L(mp.outputs[0], tr.inputs["Vector"])
    a = _m(nt, "SUBTRACT", gris.outputs[0], 0.5)
    a = _m(nt, "MULTIPLY", a, 2 * d["A"])
    b = _m(nt, "SUBTRACT", tr.outputs["Fac"], 0.5)
    b = _m(nt, "MULTIPLY", b, 2 * d["B"])
    val = _m(nt, "ADD", _m(nt, "ADD", a, b), 1.0)
    lento = nodo(nt, "ShaderNodeTexNoise")
    lento.inputs["Scale"].default_value = 0.45
    lento.inputs["Detail"].default_value = 1.0
    L(pos, lento.inputs["Vector"])
    t = lento.outputs["Fac"]
    if clase == "follaje":
        t = _m(nt, "ADD", _m(nt, "MULTIPLY", t, 0.4), _m(nt, "MULTIPLY", gris.outputs[0], 0.6))
    k = d["tinte"]
    mez = nodo(nt, "ShaderNodeMix", data_type="RGBA")
    mez.inputs["A"].default_value = (1 - k * 1.3, 1 - k * 0.5, 1 + k * 0.6, 1)       # frío
    mez.inputs["B"].default_value = (1 + k * 0.9, 1 + k * 0.6, 1 - k * 1.6, 1)       # cálido
    L(t, mez.inputs["Factor"])
    fin = nodo(nt, "ShaderNodeVectorMath", operation="SCALE")
    L(mez.outputs["Result"], fin.inputs[0])
    L(val, fin.inputs["Scale"])
    L(fin.outputs[0], em.inputs["Color"])
    return m


def material_perforado():
    """Pase «variación» del tablero perforado: puntos oscuros cada PERFORADO[0] m (en x y z: el tablero es vertical)."""
    m, nt, em, pos = material_emision("perforado_horneado")
    L = nt.links.new
    esc = nodo(nt, "ShaderNodeVectorMath", operation="MULTIPLY")
    L(pos, esc.inputs[0])
    esc.inputs[1].default_value = (1 / PERFORADO[0], 1 / PERFORADO[0], 1 / PERFORADO[0])
    fr = nodo(nt, "ShaderNodeVectorMath", operation="FRACTION")
    L(esc.outputs[0], fr.inputs[0])
    cen = nodo(nt, "ShaderNodeVectorMath", operation="SUBTRACT")
    L(fr.outputs[0], cen.inputs[0])
    cen.inputs[1].default_value = (0.5, 0.5, 0.5)
    xz = nodo(nt, "ShaderNodeVectorMath", operation="MULTIPLY")
    L(cen.outputs[0], xz.inputs[0])
    xz.inputs[1].default_value = (1, 0, 1)
    d = nodo(nt, "ShaderNodeVectorMath", operation="LENGTH")
    L(xz.outputs[0], d.inputs[0])
    r = nodo(nt, "ShaderNodeMapRange", interpolation_type="SMOOTHSTEP")
    L(d.outputs["Value"], r.inputs["Value"])
    r.inputs["From Min"].default_value = PERFORADO[1]
    r.inputs["From Max"].default_value = PERFORADO[1] + 0.08
    r.inputs["To Min"].default_value = PERFORADO[2]
    r.inputs["To Max"].default_value = 1.0
    L(r.outputs["Result"], em.inputs["Color"])
    return m


def material_corcho():
    """Pase «variación» del corcho: grano fino de dos escalas."""
    m, nt, em, pos = material_emision("corcho_horneado")
    L = nt.links.new
    fino = nodo(nt, "ShaderNodeTexNoise")
    fino.inputs["Scale"].default_value = 180.0
    fino.inputs["Detail"].default_value = 2.0
    L(pos, fino.inputs["Vector"])
    r = nodo(nt, "ShaderNodeMapRange")
    L(fino.outputs["Fac"], r.inputs["Value"])
    r.inputs["From Min"].default_value = 0.3
    r.inputs["From Max"].default_value = 0.7
    r.inputs["To Min"].default_value = 0.82
    r.inputs["To Max"].default_value = 1.08
    L(r.outputs["Result"], em.inputs["Color"])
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


def pase(ob, mats, indices, img, tipo, margin=8, **kw):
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
    bpy.ops.object.bake(type=tipo, uv_layer="lightmap", margin=margin, use_clear=True, target="IMAGE_TEXTURES", **kw)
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
    perforado = set(caras_de(ob, "tablero"))
    corcho = set(caras_de(ob, "corcho"))
    idx_var = [1 if t else (2 if p.index in madera else (3 if p.index in perforado else (4 if p.index in corcho else 0)))
               for p, t in zip(me.polygons, idx_luz)]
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
    if ob.name in PINCEL:
        fol = set(i for c in FOLLAJE for i in caras_de(ob, c))
        con = set(i for c in CONCRETOS for i in caras_de(ob, c))
        idx_p = [1 if t else (2 if p.index in madera else (3 if p.index in fol else (4 if p.index in con else 0)))
                 for p, t in zip(me.polygons, idx_luz)]
        pase(ob, [material_pincel("general"), transp, material_pincel("madera"), material_pincel("follaje"),
                  material_pincel("concreto")], idx_p, img_var, "EMIT")
    else:
        veta = material_madera_detalle(DET) if ob.name == "Detalle_malla" else material_veta()
        pase(ob, [material_manchas(manchas), transp, veta, material_perforado(), material_corcho()], idx_var,
             img_var, "EMIT")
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
    if ob.name in EXPOSICION_P90:
        lum = final.reshape(-1, 4)[:, :3].mean(axis=1)
        final *= EXPOSICION_P90[ob.name] / float(np.percentile(lum[lum > 1e-4], 90))
    else:
        final *= EXPOSICION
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
    guarda WebP (CALIDAD_WEBP). Devuelve la intensidad."""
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
    calidades = [CALIDAD_POR_ATLAS.get(nombre, CALIDAD_WEBP)]
    if nombre.startswith("detalle-"):
        calidades = list(range(CALIDAD_WEBP, 59, -4))
    for q in calidades:
        try:
            im.save(filepath=ruta, quality=q)
        except TypeError:
            im.save()
        if not nombre.startswith("detalle-") or os.path.getsize(ruta) <= TOPE_PAQUETE:
            break
    CALIDAD_USADA[nombre] = q
    return round(k, 4)


CALIDAD_USADA = {}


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


def separar_attr(ob, atributo, valor, nombre, col):
    """Saca a otra malla las caras con atributo == valor (valor None: las que tengan cualquier valor > 0)."""
    import bmesh
    nuevo = ob.copy()
    nuevo.data = ob.data.copy()
    nuevo.name = nuevo.data.name = nombre
    col.objects.link(nuevo)
    for o, quitar in ((ob, True), (nuevo, False)):
        bm = bmesh.new()
        bm.from_mesh(o.data)
        capa = bm.faces.layers.int.get(atributo)
        dentro = (lambda f: f[capa] > 0) if valor is None else (lambda f: f[capa] == valor)
        bmesh.ops.delete(bm, geom=[f for f in bm.faces if dentro(f) == quitar], context="FACES")
        bm.to_mesh(o.data)
        bm.free()
    return nuevo


def mascara(sc, ob):
    """Islas de «ob» en su atlas (emisión blanca con margen de 2 px): para juntar dos horneados en un atlas."""
    import numpy as np
    m, nt, em, _ = material_emision("mascara_horneado")
    em.inputs["Color"].default_value = (1, 1, 1, 1)
    vl = bpy.context.view_layer
    for o in vl.objects:
        o.select_set(False)
    ob.select_set(True)
    vl.objects.active = ob
    tam = ATLAS[ob.name]
    sc.cycles.samples = 1
    img = atlas(ob.name + "_mascara", tam)
    pase(ob, [m], [0] * len(ob.data.polygons), img, "EMIT", margin=2)
    a = np.empty(tam * tam * 4, dtype=np.float32)
    img.pixels.foreach_get(a)
    return a


def separar_grupo(ob, grupo, nombre, col):
    """Saca a otra malla las caras marcadas con ese grupo (atributo «grupo», comun.marcar)."""
    import bmesh
    nuevo = ob.copy()
    nuevo.data = ob.data.copy()
    nuevo.name = nuevo.data.name = nombre
    col.objects.link(nuevo)
    for o, quitar in ((ob, True), (nuevo, False)):
        bm = bmesh.new()
        bm.from_mesh(o.data)
        capa = bm.faces.layers.int.get("grupo")
        fuera = [f for f in bm.faces if (f[capa] == grupo) == quitar]
        bmesh.ops.delete(bm, geom=fuera, context="FACES")
        bm.to_mesh(o.data)
        bm.free()
    return nuevo


def poner_origen(ob, c):
    """Origen en c (coordenadas de mundo) sin mover la malla."""
    ob.data.transform(Matrix.Translation(-c))
    ob.location = c


def centrar_origen(ob):
    """Origen al centro de su caja (las herramientas se tocan y se mueven desde su centro)."""
    vs = [v.co for v in ob.data.vertices]
    c = sum(vs, Vector()) / len(vs)
    lo = Vector([min(v[i] for v in vs) for i in range(3)])
    hi = Vector([max(v[i] for v in vs) for i in range(3)])
    c = (lo + hi) / 2
    ob.data.transform(Matrix.Translation(-c))
    ob.location = c


ENTORNO = {"tam": (1024, 512), "muestras": 256, "calidad": 85, "frente": 0.25, "exposicion": -1.3}   # frente: m delante del tablero


def render_entorno(sc, aux, g_casc, foco, ocultar):
    """Panorama equirectangular desde el centro del tablero de sombras (25 cm al frente), con oclusores (techo y
    muros: un garaje cerrado) y la luz del horneado; portón abierto. Mirando a +x de Blender (= +x de three) y con
    la derecha hacia −y: es la convención de EquirectangularReflectionMapping de three.js."""
    tab = pieza("tablero-sombras.py")
    oclusores(aux, g_casc["CLARO_ANCHO"], g_casc["CLARO_ALTO"])
    luces(sc, aux, foco, g_casc["VENTANAS"], g_casc["V_ALFEIZAR"], g_casc["V_ALTO"], g_casc["V_ANCHO"])
    for o in ocultar:
        o.hide_render = True
    cam = bpy.data.cameras.new("Entorno")
    cam.type = "PANO"
    try:
        cam.panorama_type = "EQUIRECTANGULAR"
    except AttributeError:
        cam.cycles.panorama_type = "EQUIRECTANGULAR"
    ob = bpy.data.objects.new("Entorno", cam)
    aux.objects.link(ob)
    ob.location = (tab["CX"], tab["Y_CARA"] - ENTORNO["frente"], tab["CZ"])
    ob.rotation_euler = (radians(90), 0, radians(-90))       # mira a +x, arriba +z
    sc.camera = ob
    try:
        sc.render.engine = "CYCLES"
    except TypeError as e:
        print("motor:", e)
    dispositivo = gpu(sc)
    sc.cycles.samples = ENTORNO["muestras"]
    sc.cycles.use_denoising = True
    sc.render.resolution_x, sc.render.resolution_y = ENTORNO["tam"]
    sc.render.resolution_percentage = 100
    sc.view_settings.view_transform = "Standard"
    sc.view_settings.exposure = ENTORNO["exposicion"]          # sin quemar los blancos (es un LDR)
    sc.render.image_settings.file_format = "WEBP"
    sc.render.image_settings.quality = ENTORNO["calidad"]
    sc.render.image_settings.color_mode = "RGB"
    ruta = os.path.join(comun.SALIDA, "entorno.webp")
    sc.render.filepath = ruta
    bpy.ops.render.render(write_still=True)
    info = {"entorno": ruta, "dispositivo": dispositivo, "bytes": os.path.getsize(ruta)}
    print("RINCON", info)
    return info


VIENTO_JSON = {}                 # paquete → [{"pieza", "nombre", "amplitud"}] (lo da cada script)
# Lote 2.10c: tarjetas de follaje del kit por paquete (zona o «exterior»). No se hornean (luz normal de la página);
# durante el horneado se ven solo con su paquete (para que su sombra caiga donde debe) y después cuelgan del nodo
# viento_<paquete> con sus atributos de viento (la página busca el viento solo en ese nodo).
FOLLAJE_KIT = {}
VIENTO_OB = {}                   # nombre del .glb → malla viento_<paquete>
VIENTO_DIR = os.path.join(AQUI, ".viento")


def exportar_con_viento(sc, r, nombre):
    """Exporta el .glb sin su malla de viento y la malla de viento sola (con sus atributos propios) a
    fuentes/.viento/<nombre>-viento.glb; comprimir.sh la vuelve a meter, sin cuantizar, en el .glb comprimido."""
    vo = VIENTO_OB.get(nombre)
    if vo is None:
        comun.exportar_glb(sc, r, os.path.join(comun.SALIDA, nombre + ".glb"))
        return
    vo.parent = None
    comun.exportar_glb(sc, r, os.path.join(comun.SALIDA, nombre + ".glb"))
    os.makedirs(VIENTO_DIR, exist_ok=True)
    # Con sus hijas (tarjetas del kit, lote 2.10c) y el atlas del follaje en WebP: esta malla no pasa por gltfpack.
    comun.exportar_glb(sc, vo, os.path.join(VIENTO_DIR, nombre + "-viento.glb"), export_attributes=True,
                       export_image_format="WEBP", export_image_quality=80)
    vo.parent = r
    vo.matrix_parent_inverse = Matrix.Identity(4)


def escribir_zonas(ancla_pos, g_mesa, g_lamp, tab, g_mac):
    """zonas.json: puntos clave en ejes de three (la página saca de aquí sus encuadres)."""
    import json
    T = lambda x, y, z: E.a_three(x, y, z)
    g_piz = pieza("pizarron.py")
    g_lon = pieza("lonas.py")
    g_tap = pieza("tapanco-estantes.py")
    g_muro = pieza("muro.py")
    mx, my = MESA
    piz_z = (g_piz["Z0"] + g_piz["H"] / 2) * g_piz["ESCALA"]
    rob, qui = g_lon["ROBOTICA"], g_lon["QUIMICA"]
    lib = g_tap["LIBROS"]
    cor = g_muro["CORCHO"]
    a = T(E.X0 - E.GRUESO, E.Y0, 0.0)
    b = T(E.X1 + 0.06, E.Y1 + E.GRUESO, E.ALTO)
    herr = {}
    for nombre in tab["REALES"].values():
        o = tab["origen"](nombre)
        herr[nombre] = T(*o)
    zonas = {
        "nota": "Lote 2.7 «escala de juguete». Ejes de three.js (y arriba; el muro del fondo en z = %.1f). "
                "Generado por fuentes/rincon.py desde fuentes/escala.py: no editar a mano." % (-E.Y1),
        "garaje": {"min": [min(a[i], b[i]) for i in range(3)], "max": [max(a[i], b[i]) for i in range(3)],
                   "muros": E.ALTO, "tirante": E.Z_TIRANTE, "cumbrera": E.Z_CUMBRERA},
        "mesa": T(mx, my, g_mesa["H"]),
        "ancla_diorama": T(*ancla_pos),
        "tablero": T(tab["CX"], tab["Y_CARA"], tab["CZ"]),
        "herramientas": herr,
        "pizarron": T(*g_piz["POS"], piz_z),
        "biblioteca": T(lib[0], lib[1], g_tap["PISO"] + lib[3] / 2),
        "historia": T(*E.HISTORIA, g_tap["PISO"] + 0.5),
        "proximamente": {"robotica": T(rob[0], rob[1], rob[4] + 0.2), "quimica": T(qui[0], qui[1], qui[4] + 0.4)},
        "porton": T(E.X1, 0.0, E.CLARO_ALTO / 2),
        "nota_viento": "Lote 2.10b: cada paquete con «viento» trae la malla «malla_viento» con atributos por vértice "
                       "(_pivote vec3 en el espacio local de la malla, _peso 0-1, _pieza = índice en «viento», _fase 0-1). "
                       "amplitud: metros de vaivén con _peso = 1.",
        "corcho": T(cor[0], E.Y1, cor[1]),
        "paquetes": {z: {"archivo": f"detalle-{z}.glb", "luz": f"detalle-{z}-luz.webp", "lejos": f"Mobiliario_{z}",
                         "lona": E.LONA_DE_ZONA.get(z, []),
                         "plantas": [f"planta_{k}" for k in range(1, len(E.ZONA_MACETA) + 1) if E.ZONA_MACETA[k - 1] == z],
                         **({"malla_viento": f"viento_{z}", "viento": VIENTO_JSON[z]} if z in VIENTO_JSON else {})}
                     for z in E.ZONAS},
        "animables": {
            "lampara_colgante": T(LAMPARA[0], LAMPARA[1], g_lamp["PIVOTE_Z"]),
            "plantas": {f"planta_{k}": T(*g_mac["base_planta"](x)) for k, (x, _) in enumerate(g_mac["MACETAS"], start=1)},
            "agujas": {n + "_aguja": T(*tab["pivote_aguja"](n)) for n in tab["H"].CON_AGUJA},
        },
    }
    if "exterior" in VIENTO_JSON:          # lote 2.10b: paquete sin gemela de lejos (nada que ocultar)
        zonas["paquetes"]["exterior"] = {"archivo": "exterior.glb", "luz": "exterior-luz.webp", "lejos": None,
                                         "lona": [], "plantas": [], "malla_viento": "viento_exterior",
                                         "viento": VIENTO_JSON["exterior"]}
    ruta = os.path.join(comun.SALIDA, "zonas.json")
    with open(ruta, "w", encoding="utf-8") as f:
        json.dump(zonas, f, ensure_ascii=False, indent=2)
    return ruta


def main():
    etapa, exportar, muestras, solo = args()
    n = ETAPAS.index(etapa)
    toca = lambda nombre: solo is None or nombre in solo
    sc = comun.preparar_escena("Taller")
    vl = sc.view_layers[0]
    col_g = comun.coleccion(sc, "Garaje")
    col_r = comun.coleccion(sc, "Rincon")
    col_p = comun.coleccion(sc, "Porton")
    col_m = comun.coleccion(sc, "Mobiliario")
    aux = comun.coleccion(sc, "Taller_horneado")
    for o in [o for o in bpy.data.objects if o.type == "LIGHT" and not o.users_collection]:
        bpy.data.objects.remove(o)
    g_piso, g_casc, g_cer = pieza("piso.py"), pieza("cascaron.py"), pieza("cerchas.py")
    g_mesa, g_lamp, g_port = pieza("mesa.py"), pieza("lampara-colgante.py"), pieza("porton.py")

    # Garaje: piso + cascarón + cerchas en una malla (las cerchas se separan después de hornear).
    garaje = comun.unir([g_piso["construir"](col_g), g_casc["construir"](col_g), g_cer["construir"](col_g)],
                        "Cascaron_malla")
    # Rincón: mesa en MESA y lámpara sobre su centro.
    mesa = g_mesa["construir"](col_r)
    mesa.location = (*MESA, 0)
    lamp = g_lamp["construir"](col_r)
    lamp.location = (*LAMPARA, 0)
    rincon = comun.unir([mesa, lamp], "Rincon_malla")
    # Mesa de detalle (lote 2.5): misma mesa y lámpara en el mismo lugar + desgaste, objetos y parche de piso.
    global DET
    col_d = comun.coleccion(sc, "Detalle")
    DET = pieza("mesa-detalle.py")
    assert tuple(DET["MESA"]) == tuple(MESA), "mesa-detalle.MESA debe ser igual a rincon.MESA"
    r_det = DET["construir"](col_d)
    detalle = comun.unir(r_det["fijo"] + r_det["piso"], "Detalle_malla")
    # Mobiliario (lote 2.3): cada script devuelve {"fijo", "lonas", "herramientas"}.
    # Lote 2.8: cada pieza lleva su zona (atributo «zona») y cada lona su nombre (atributo «lona»): después de
    # hornear, Mobiliario_malla se parte en Mobiliario_<zona> y Lonas_malla en Lona_robotica, Lona_quimica y
    # Manta_historia.
    grupos = {"fijo": [], "lonas": [], "herramientas": []}
    for archivo in MOBILIARIO:
        for k, obs in pieza(archivo)["construir"](col_m).items():
            if k == "piezas":
                continue
            if k == "follaje":                                 # de lejos no hay tarjetas del kit (paquete de paleta)
                for o in obs:
                    bpy.data.objects.remove(o, do_unlink=True)
                continue
            k = "fijo" if k == "viento" else k                 # de lejos lo que se mece va fijo
            for o in obs:
                if k != "herramientas":
                    comun.marcar_attr(o, "zona", E.ZONAS.index(o.get("zona") or E.ZONA_DE[archivo]) + 1)
                if k == "lonas":
                    comun.marcar_attr(o, "lona", E.LONAS.index(o.name.split(".")[0]) + 1)
            grupos[k] += obs
    mobiliario = comun.unir(grupos["fijo"], "Mobiliario_malla")
    lonas = comun.unir(grupos["lonas"], "Lonas_malla")
    herr = comun.unir(grupos["herramientas"], "Herramientas_malla")
    # Paquetes de cerca (lote 2.8): las mismas piezas con detalle=True, filtradas por zona (gemelas exactas).
    col_z = comun.coleccion(sc, "Paquetes")
    paq = {}
    for zona in E.ZONAS:
        fijos, lons = [], []
        for archivo in MOBILIARIO:
            if E.ZONA_DE[archivo] not in (zona, None):
                continue
            for k, obs in pieza(archivo)["construir"](col_z, detalle=True).items():
                if k == "piezas":
                    VIENTO_JSON[zona] = obs
                    continue
                if k == "follaje":
                    FOLLAJE_KIT.setdefault(zona, []).extend(obs)
                    continue
                for o in obs:
                    if k == "herramientas" or (o.get("zona") or E.ZONA_DE[archivo]) != zona:
                        bpy.data.objects.remove(o, do_unlink=True)
                        continue
                    comun.marcar_attr(o, "lona", E.LONAS.index(o.name.split(".")[0]) + 1 if k == "lonas" else 0)
                    (lons if k == "lonas" else fijos).append(o)
        paq[zona] = comun.unir(fijos + lons, f"Detalle_{zona}_malla")
    zona_de = {ob: z for z, ob in paq.items()}
    # Exterior (lote 2.10b): paquete sin gemela de lejos; lo que se mece va en la misma malla hasta después de hornear.
    col_x = comun.coleccion(sc, "Exterior")
    r_ext = pieza("exterior.py")["construir"](col_x)
    VIENTO_JSON["exterior"] = r_ext["piezas"]
    FOLLAJE_KIT["exterior"] = r_ext.get("follaje", [])
    exterior = comun.unir(r_ext["fijo"] + r_ext["viento"], "Exterior_malla")

    img_pal = comun.escribir_paleta(os.path.join(comun.SALIDA, "paleta.png"))
    horneables = []                                       # (malla, material final)
    for ob, nombre in ((garaje, "garaje"), (mobiliario, "mobiliario"), (lonas, "lonas"), (herr, "herramientas"),
                       (rincon, "rincon"), (detalle, "detalle"), (exterior, "exterior")) + tuple(
                          (paq[z], "detalle_" + z) for z in E.ZONAS):
        m = comun.material_paleta(nombre, img_pal)
        comun.a_paleta(ob, m)
        horneables.append((ob, m))
    paneles = g_port["construir"](col_p)
    mat_p = comun.material_paleta("porton", img_pal)
    for p in paneles:
        comun.a_paleta(p, mat_p)
    cx, cy = g_mesa["TAPETE"][:2]
    ancla_pos = Vector((MESA[0] + cx, MESA[1] + cy, g_mesa["Z_TAPETE"]))
    foco = Vector((LAMPARA[0], LAMPARA[1], 0)) + Vector(g_lamp["FOCO"])
    info = {"etapa": etapa}
    if "--entorno" in sys.argv:
        return render_entorno(sc, aux, g_casc, foco, ocultar=[detalle, herr] + list(paneles) + list(paq.values()))
    ks = {}
    paq_lonas = {}
    if n >= 1:
        for ob, _ in horneables:
            uv_lightmap(ob)
        # Las lonas del paquete se separan DESPUÉS del UV (comparten el atlas del paquete; se hornean aparte).
        for z, ob in paq.items():
            if any(v.value > 0 for v in ob.data.attributes["lona"].data):
                paq_lonas[z] = separar_attr(ob, "lona", None, f"Detalle_{z}_lonas", col_z)
                zona_de[paq_lonas[z]] = z
    if n >= 2:
        # Escena de horneado: portón abierto (sin paneles: enrollados envolverían al tambor y lo dejarían negro;
        # arriba no tapan el claro), oclusores, luces y la sombra del diorama.
        ocl = oclusores(aux, g_casc["CLARO_ANCHO"], g_casc["CLARO_ALTO"])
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
        imgs, sonda = {}, {}
        import numpy as np
        mat_de = {ob: m for ob, m in horneables}
        mat_de.update({lon: mat_de[paq[z]] for z, lon in paq_lonas.items()})
        # Mobiliario sin cada zona: lo que alumbra al paquete de esa zona (su gemela de lejos no debe estar).
        sin_zona = {}
        if solo is None or any(paq[z].name in solo for z in E.ZONAS):
            import bmesh
            for z in E.ZONAS:
                copia = mobiliario.copy()
                copia.data = mobiliario.data.copy()
                copia.name = f"_sin_{z}"
                aux.objects.link(copia)
                bm = bmesh.new()
                bm.from_mesh(copia.data)
                capa = bm.faces.layers.int.get("zona")
                bmesh.ops.delete(bm, geom=[f for f in bm.faces if f[capa] == E.ZONAS.index(z) + 1], context="FACES")
                bm.to_mesh(copia.data)
                bm.free()
                sin_zona[z] = copia
                mat_de[copia] = mat_de[mobiliario]
        todos = list(mat_de)

        def visible(o2, ob):
            """Escena de horneado de «ob»: lonas fuera (salvo la propia), gemelas fuera, cada paquete con su
            mobiliario sin su zona (lote 2.7: fuera del render, no solo transparentes; el AO ignora materiales)."""
            if o2 is ob:
                return True
            pz = zona_de.get(ob)
            if o2 is lonas or o2 in paq_lonas.values() or o2 is detalle:
                return False
            if o2 is rincon:
                return ob is not detalle
            if o2 in zona_de:                                   # el fijo de un paquete: solo en su paquete
                return pz is not None and zona_de[o2] == pz
            if o2 is mobiliario:
                return pz is None
            if o2 in sin_zona.values():
                return pz is not None and sin_zona.get(pz) is o2
            return True

        def preparar(ob):
            ocl.hide_render = ob is exterior                    # el exterior se hornea a cielo abierto
            for o2 in todos:
                o2.hide_render = not visible(o2, ob)
                if o2 is not ob:
                    poner(o2, [mat_de[o2], transp], indices_luz(o2))
            for zf, fols in FOLLAJE_KIT.items():                # tarjetas del kit: con su paquete (el exterior, siempre)
                ver = zf == "exterior" or zona_de.get(ob) == zf
                for f in fols:
                    f.hide_render = not ver
            ob.hide_render = False
            vl.update()

        # Lote 2.10c: el portón se hornea ABIERTO, como dice el encabezado; hasta el lote 2.10b los paneles cerrados
        # quedaban en el render y tapaban el sol de tarde (por eso el rayo salía «sutil»). Se ocultan solo al hornear.
        for p_ in paneles:
            p_.hide_render = True
        for ob, m in horneables:
            if not toca(ob.name):
                continue
            preparar(ob)
            img = hornear(sc, ob, m, muestras, g_piso["MANCHAS"])
            sonda[ob.name] = sondear(ob, img)
            z = zona_de.get(ob)
            if z in paq_lonas:                                  # sus lonas, con el fijo del paquete visible
                lon = paq_lonas[z]
                preparar(lon)
                img_l = hornear(sc, lon, m, muestras, g_piso["MANCHAS"])
                msk = mascara(sc, lon)
                sc.cycles.samples = muestras
                tam = ATLAS[ob.name]
                a, b = (np.empty(tam * tam * 4, dtype=np.float32) for _ in range(2))
                img.pixels.foreach_get(a)
                img_l.pixels.foreach_get(b)
                c = np.repeat(np.clip(msk.reshape(-1, 4)[:, :1], 0, 1), 4, axis=1).ravel()
                fin = a * (1 - c) + b * c
                fin[3::4] = 1.0
                img.pixels.foreach_set(fin)
            imgs[ob.name] = img
        for p_ in paneles:
            p_.hide_render = False
        for o in sin_zona.values():
            del mat_de[o]
            bpy.data.objects.remove(o, do_unlink=True)
        for ob in mat_de:
            poner(ob, [mat_de[ob]], [0] * len(ob.data.polygons))
            ob.hide_render = False
        info["sonda"] = sonda
        if exportar:
            for ob, _ in horneables:
                if toca(ob.name):
                    ks[ob.name] = guardar_atlas(imgs[ob.name], os.path.join(comun.SALIDA, LUZ[ob.name]))
    cerchas = separar(garaje, "cercha", "Cerchas_malla", col_g)
    herramientas = []
    tab = pieza("tablero-sombras.py")
    for nombre, grupo in tab["GRUPO"].items():
        h = separar_grupo(herr, grupo, nombre, col_m)
        poner_origen(h, tab["origen"](nombre))      # el mismo que en herramientas-heroe.glb (lote 2.6)
        herramientas.append(h)
    # Agujas sueltas (lote 2.7): hijas de su herramienta, pivote en el centro de la carátula (giran en +z de three).
    agujas = []
    for h in herramientas:
        n_ag = h.name + "_aguja"
        if n_ag.split("_aguja")[0] in tab["H"].CON_AGUJA:
            a = separar_grupo(herr, tab["GRUPO"][h.name] + tab["GRUPO_AGUJA"], n_ag, col_m)
            poner_origen(a, tab["pivote_aguja"](h.name))
            a["eje"] = [0, 0, 1]
            agujas.append((a, h))
    bpy.data.objects.remove(herr, do_unlink=True)
    # Lámpara: la parte que se mece, con pivote en el techo (en las dos mesas gemelas).
    piv_lamp = Vector((LAMPARA[0], LAMPARA[1], g_lamp["PIVOTE_Z"]))
    lamp_r = separar_grupo(rincon, g_lamp["GRUPO_COLGANTE"], "lampara_colgante", col_r)
    poner_origen(lamp_r, piv_lamp)
    lamp_d = separar_grupo(detalle, g_lamp["GRUPO_COLGANTE"], "lampara_colgante_detalle", col_d)   # se exporta como lampara_colgante
    poner_origen(lamp_d, piv_lamp)
    # Plantas de las macetas: pivote en su base, para mecerse con el viento.
    g_mac = pieza("macetas.py")
    plantas = []
    for k, (x, _) in enumerate(g_mac["MACETAS"], start=1):
        p = separar_grupo(mobiliario, g_mac["GRUPO_PLANTA"] + k, f"planta_{k}", col_m)
        poner_origen(p, Vector(g_mac["base_planta"](x)))
        plantas.append(p)
    # Lote 2.8: mobiliario de lejos por zona y lonas con nombre (comparten su atlas).
    ext_mob = {"intensidad_luz": ks[mobiliario.name], "lightmap": LUZ[mobiliario.name]} if mobiliario.name in ks else {}
    ext_lon = {"intensidad_luz": ks[lonas.name], "lightmap": LUZ[lonas.name]} if lonas.name in ks else {}
    mob_zonas = [separar_attr(mobiliario, "zona", E.ZONAS.index(z) + 1, f"Mobiliario_{z}", col_m) for z in E.ZONAS]
    bpy.data.objects.remove(mobiliario, do_unlink=True)
    lonas_n = [separar_attr(lonas, "lona", k + 1, nombre, col_m) for k, nombre in enumerate(E.LONAS)]
    bpy.data.objects.remove(lonas, do_unlink=True)
    # Paquetes: plantas sueltas (mismo pivote que de lejos) y lonas con nombre; «_cerca» se quita al exportar.
    paquetes = {}
    for z in E.ZONAS:
        ob = paq[z]
        hijos = [ob]
        for k, (x, _) in enumerate(g_mac["MACETAS"], start=1):
            if E.ZONA_MACETA[k - 1] == z:
                p = separar_grupo(ob, g_mac["GRUPO_PLANTA"] + k, f"planta_{k}_cerca", col_z)
                poner_origen(p, Vector(g_mac["base_planta"](x)))
                hijos.append(p)
        va = ob.data.attributes.get("viento")
        if va is not None and any(v.value > 0 for v in va.data):
            VIENTO_OB[f"detalle-{z}"] = separar_attr(ob, "viento", None, f"viento_{z}", col_z)
            hijos.append(VIENTO_OB[f"detalle-{z}"])
        if z in paq_lonas:
            lon = paq_lonas[z]
            for k, nombre in enumerate(E.LONAS):
                if nombre in E.LONA_DE_ZONA.get(z, []):
                    hijos.append(separar_attr(lon, "lona", k + 1, nombre + "_cerca", col_z))
            bpy.data.objects.remove(lon, do_unlink=True)
        paquetes[z] = hijos
    piso_det = separar_grupo(detalle, DET["GRUPO_PISO"], "Piso_detalle", col_d)
    detalle.data.color_attributes.remove(detalle.data.color_attributes["alfa"])     # el alfa es solo del parche
    piso_det.data.color_attributes.active_color = piso_det.data.color_attributes["alfa"]

    def ext(ob):
        return {"intensidad_luz": ks[ob.name], "lightmap": LUZ[ob.name]} if ob.name in ks else {}
    ext_g = ext(garaje)
    raices = {
        "garaje-cascaron": raiz(col_g, "Cascaron", [garaje], ext_g),
        "cerchas": raiz(col_g, "Cerchas", [cerchas], ext_g),
        "mobiliario": raiz(col_m, "Mobiliario", mob_zonas + plantas, ext_mob),
        "lonas": raiz(col_m, "Lonas", lonas_n, ext_lon),
        "herramientas-tablero": raiz(col_m, "Herramientas", herramientas,
                                     {"intensidad_luz": ks.get("Herramientas_malla"),
                                      "lightmap": LUZ["Herramientas_malla"]} if ks else {}),
        "rincon-mesa": raiz(col_r, "Rincon", [rincon, lamp_r], ext(rincon)),
        "porton": raiz(col_p, "Porton", paneles),
        "mesa-detalle": raiz(col_d, "MesaDetalle", [detalle, piso_det, lamp_d], ext(detalle)),
    }
    for z in E.ZONAS:
        raices[f"detalle-{z}"] = raiz(col_z, f"Detalle_{z}", paquetes[z], ext(paq[z]))
    VIENTO_OB["exterior"] = separar_attr(exterior, "viento", None, "viento_exterior", col_x)
    raices["exterior"] = raiz(col_x, "Exterior", [exterior, VIENTO_OB["exterior"]], ext(exterior))
    tri_fol, dc_fol = {}, {}
    for zf, fols in FOLLAJE_KIT.items():                  # tarjetas del kit: hijas del nodo viento_<paquete>
        vo = VIENTO_OB["exterior" if zf == "exterior" else f"detalle-{zf}"]
        for f in fols:
            f.hide_render = False
            mw = f.matrix_world.copy()
            f.parent = vo
            f.matrix_parent_inverse = vo.matrix_world.inverted()
            f.matrix_world = mw
        dc_fol[zf] = len({m.name for f in fols for m in f.data.materials if m})
    vl.update()
    for zf, fols in FOLLAJE_KIT.items():
        tri_fol[zf] = sum(comun.triangulos(f, vl.depsgraph) for f in fols)
    for a, h in agujas:                                   # la aguja va dentro de su herramienta (se toca con ella)
        a.parent = h
        a.matrix_parent_inverse = Matrix.Translation(h.location).inverted()   # (matrix_world aún no se actualiza)
    ancla = bpy.data.objects.new("ancla_diorama", None)
    col_r.objects.link(ancla)
    ancla.parent = raices["rincon-mesa"]
    ancla.location = ancla_pos
    ancla_d = bpy.data.objects.new("ancla_diorama_detalle", None)     # se llama «ancla_diorama» al exportar
    col_d.objects.link(ancla_d)
    ancla_d.parent = raices["mesa-detalle"]
    ancla_d.location = ancla_pos
    vl.update()
    dg = vl.depsgraph
    tri = {"cascaron": comun.triangulos(garaje, dg), "cerchas": comun.triangulos(cerchas, dg),
           "mobiliario": sum(comun.triangulos(o, dg) for o in mob_zonas),
           "lonas": sum(comun.triangulos(o, dg) for o in lonas_n),
           "plantas": sum(comun.triangulos(p, dg) for p in plantas),
           "herramientas": sum(comun.triangulos(h, dg) for h in herramientas + [a for a, _ in agujas]),
           "rincon": comun.triangulos(rincon, dg) + comun.triangulos(lamp_r, dg),
           "porton": sum(comun.triangulos(p, dg) for p in paneles),
           "detalle": comun.triangulos(detalle, dg) + comun.triangulos(piso_det, dg) + comun.triangulos(lamp_d, dg)}
    info.update(triangulos=tri, total=sum(v for k, v in tri.items() if k != "detalle"), intensidad=ks,
                paquetes={z: sum(comun.triangulos(o, dg) for o in paquetes[z]) + tri_fol.get(z, 0) for z in E.ZONAS},
                exterior=comun.triangulos(exterior, dg) + comun.triangulos(VIENTO_OB["exterior"], dg) + tri_fol.get("exterior", 0),
                viento={k: comun.triangulos(o, dg) for k, o in VIENTO_OB.items()},
                follaje={"triangulos": tri_fol, "llamadas": dc_fol},
                llamadas={**{z: len(paquetes[z]) + dc_fol.get(z, 0) for z in E.ZONAS}, "exterior": 2 + dc_fol.get("exterior", 0)})
    fuente = {"garaje-cascaron": "Cascaron_malla", "cerchas": "Cascaron_malla", "mobiliario": "Mobiliario_malla",
              "lonas": "Lonas_malla", "herramientas-tablero": "Herramientas_malla", "rincon-mesa": "Rincon_malla",
              "porton": None, "mesa-detalle": "Detalle_malla", "exterior": "Exterior_malla",
              **{f"detalle-{z}": f"Detalle_{z}_malla" for z in E.ZONAS}}
    if exportar:
        for nombre, r in raices.items():
            if solo is not None and fuente[nombre] not in solo:
                continue                                   # no se horneó: su .glb y su atlas se quedan como están
            if nombre == "mesa-detalle":
                # Mismo nombre de ancla que en rincon-mesa.glb (en Blender no puede haber dos «ancla_diorama»).
                ancla.name, ancla_d.name = "ancla_diorama_rincon", "ancla_diorama"
                lamp_r.name, lamp_d.name = "lampara_colgante_rincon", "lampara_colgante"
                comun.exportar_glb(sc, r, os.path.join(comun.SALIDA, nombre + ".glb"), export_vertex_color="ACTIVE")
                ancla_d.name, ancla.name = "ancla_diorama_detalle", "ancla_diorama"
                lamp_d.name, lamp_r.name = "lampara_colgante_detalle", "lampara_colgante"
                continue
            if nombre.startswith("detalle-"):
                # Mismos nombres que de lejos (planta_k, Lona_*): la gemela de lejos se renombra mientras se exporta.
                cerca = [o for o in r.children if o.name.endswith("_cerca")]
                lejos = [bpy.data.objects[o.name[:-6]] for o in cerca if o.name[:-6] in bpy.data.objects]
                for o in lejos:
                    o.name = o.name + "_lejos"
                for o in cerca:
                    o.name = o.name[:-6]
                exportar_con_viento(sc, r, nombre)
                for o in cerca:
                    o.name = o.name + "_cerca"
                for o in lejos:
                    o.name = o.name[:-6]
                continue
            exportar_con_viento(sc, r, nombre)
        info["exportado"] = comun.SALIDA
        info["calidad"] = CALIDAD_USADA
        info["zonas"] = escribir_zonas(ancla_pos, g_mesa, g_lamp, tab, g_mac)
        info["viento_json"] = VIENTO_JSON
        if bpy.app.background:
            os.makedirs(os.path.dirname(BLEND), exist_ok=True)
            bpy.ops.wm.save_as_mainfile(filepath=BLEND, copy=True)
    print("RINCON", info)
    return info


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = main()
