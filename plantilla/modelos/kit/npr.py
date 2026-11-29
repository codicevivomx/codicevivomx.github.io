"""NPR pintado (ilustración con toque de pincel) para Eevee.

La forma de caricatura pide un render de ilustración, no PBR. Pero 3 tonos con corte duro quedan planos, tipo
vector; este módulo les da el toque de pintura:
  1. Orilla de pincel: el paso luz/sombra es una transición suave y su borde tiembla con ruido (coordenadas de
     pantalla: el temblor tiene el mismo tamaño en una pieza de 5 cm que en una barda de 2 m).
  2. Sombras de color saturadas: la sombra gira el tono hacia el azul por el camino corto y sube la saturación
     (magenta → carmesí violeta, verde → verde azulado, naranja → rojo), no se deslava con gris lavanda.
     El metal recibe además rebote cálido del piso en las caras que miran abajo.
  3. Luz de borde: filo cálido de sol en la orilla rasante, solo del lado de la luz.
  4. Papel: grano fino + manchas grandes de variación dentro de cada tono (sin fotos, todo procedural).
  5. Contorno (inverted hull): color = versión oscura del color de la pieza; grueso en la sombra y fino en la luz
     (peso por vértice según la normal contra el sol).
Shader to RGB solo existe en Eevee. Colores en lineal.
"""
import colorsys
import math

import bpy
from mathutils import Vector

import pintado

AZUL = 0.64            # tono hacia el que gira la sombra (camino corto en el círculo de color)
CALIDO = (1.0, 0.78, 0.5)
REBOTE = (0.62, 0.42, 0.26)


def lin(h):
    return [((c / 12.92) if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4) for c in pintado.srgb(h)]


def preparar_eevee():
    sc = bpy.context.scene
    for motor in ("BLENDER_EEVEE_NEXT", "BLENDER_EEVEE"):
        try:
            sc.render.engine = motor
            break
        except TypeError:
            continue
    try:
        sc.view_settings.view_transform = "Standard"     # tonos tal cual, sin curva fílmica
    except TypeError:
        pass
    ee = sc.eevee
    for attr, val in (("taa_render_samples", 64), ("use_shadows", True), ("shadow_ray_count", 2),
                      ("shadow_step_count", 8)):
        if hasattr(ee, attr):
            setattr(ee, attr, val)
    return sc.render.engine


# ---------------------------------------------------------------- nodos de ayuda
def _sock(nt, valor, entrada):
    if isinstance(valor, bpy.types.NodeSocket):
        nt.links.new(valor, entrada)
    elif isinstance(valor, (tuple, list)):
        entrada.default_value = (*valor[:3], 1) if len(entrada.default_value) == 4 else valor
    else:
        entrada.default_value = valor


def _mix(nt, a, b, fac, modo="MIX"):
    m = nt.nodes.new("ShaderNodeMix")
    m.data_type = "RGBA"
    m.blend_type = modo
    m.clamp_result = True
    _sock(nt, a, m.inputs[6])
    _sock(nt, b, m.inputs[7])
    _sock(nt, fac, m.inputs[0])
    return m.outputs[2]


def _mat(nt, op, a, b=0.0, c=None, clamp=False):
    n = nt.nodes.new("ShaderNodeMath")
    n.operation = op
    n.use_clamp = clamp
    _sock(nt, a, n.inputs[0])
    _sock(nt, b, n.inputs[1])
    if c is not None:
        _sock(nt, c, n.inputs[2])
    return n.outputs[0]


def _escalon(nt, valor, umbral, suave):
    mr = nt.nodes.new("ShaderNodeMapRange")
    mr.interpolation_type = "SMOOTHSTEP"
    mr.inputs["From Min"].default_value = umbral - suave
    mr.inputs["From Max"].default_value = umbral + suave
    _sock(nt, valor, mr.inputs["Value"])
    return mr.outputs["Result"]


def _ruido(nt, escala, detalle=4.0, distorsion=0.0):
    """Ruido en coordenadas de pantalla (Window): mismo tamaño de pincelada en todas las piezas."""
    tc = nt.nodes.new("ShaderNodeTexCoord")
    n = nt.nodes.new("ShaderNodeTexNoise")
    n.inputs["Scale"].default_value = escala
    n.inputs["Detail"].default_value = detalle
    if "Distortion" in n.inputs:
        n.inputs["Distortion"].default_value = distorsion
    nt.links.new(tc.outputs["Window"], n.inputs["Vector"])
    return n.outputs["Fac"]


def _luz(nt, escala=1 / 4.5):
    """Luz que recibe la superficie (sol + sombras + cielo) vía Shader to RGB, normalizada: ~1 al sol."""
    d = nt.nodes.new("ShaderNodeBsdfDiffuse")
    d.inputs["Color"].default_value = (1, 1, 1, 1)
    s2 = nt.nodes.new("ShaderNodeShaderToRGB")
    nt.links.new(d.outputs[0], s2.inputs[0])
    bw = nt.nodes.new("ShaderNodeRGBToBW")
    nt.links.new(s2.outputs["Color"], bw.inputs[0])
    return _mat(nt, "MULTIPLY", bw.outputs[0], escala)


def _girar_tono(nt, color, objetivo, cuanto, sat_mul, sat_mas, val_mul):
    """Color → HSV, gira el tono hacia `objetivo` por el camino corto, ajusta saturación y valor."""
    sep = nt.nodes.new("ShaderNodeSeparateColor")
    sep.mode = "HSV"
    _sock(nt, color, sep.inputs[0])
    h, s, v = sep.outputs[0], sep.outputs[1], sep.outputs[2]
    d = _mat(nt, "SUBTRACT", _mat(nt, "FRACT", _mat(nt, "ADD", _mat(nt, "SUBTRACT", objetivo, h), 0.5)), 0.5)
    h2 = _mat(nt, "FRACT", _mat(nt, "MULTIPLY_ADD", d, cuanto, h))
    s2 = _mat(nt, "MULTIPLY_ADD", s, sat_mul, sat_mas, clamp=True)
    v2 = _mat(nt, "MULTIPLY", v, val_mul)
    com = nt.nodes.new("ShaderNodeCombineColor")
    com.mode = "HSV"
    for sk, val in zip(com.inputs, (h2, s2, v2)):
        nt.links.new(val, sk)
    return com.outputs[0]


def rampa_pintada(nt, base, umbrales=(0.24, 0.62), suave=0.07, temblor=0.09, sombra=0.5, luz=1.12,
                  giro_sombra=0.11, sat_sombra=1.18, borde=0.55, rebote=0.0, papel=1.0, tonos=None):
    """3 tonos pintados a partir de `base` (socket o color lineal). Devuelve el socket de color.
    tonos: (sombra, medio, luz) explícitos (para el metal) en lugar de derivarlos de base.
    papel: grano de papel/pincel (1 en superficies mate: papel, yeso, madera, follaje; 0 en metal y plástico).
    giro_sombra / sat_sombra: cuánto gira el tono de la sombra hacia el azul y cuánto se satura (bajarlos en
    colores cálidos claros como la barda, que si no se van a rojo)."""
    l = _luz(nt)
    # 1. orilla de pincel: la luz se desplaza con ruido antes del escalón suave
    tiembla = _mat(nt, "MULTIPLY", _mat(nt, "SUBTRACT", _ruido(nt, 14.0, 6.0, 0.6), 0.5), temblor * 2)
    lt = _mat(nt, "ADD", l, tiembla)
    s1, s2 = _escalon(nt, lt, umbrales[0], suave), _escalon(nt, lt, umbrales[1], suave)
    if tonos:
        c_sombra, c_medio, c_luz = tonos
    else:
        c_medio = base
        # 2. sombra de color: gira hacia el azul y se satura; no se mezcla con gris
        c_sombra = _girar_tono(nt, base, AZUL, giro_sombra, sat_sombra, 0.05, sombra)
        c_luz = _girar_tono(nt, base, 0.09, 0.06, 0.95, 0.0, luz)      # luz: un poco hacia el ámbar
    if rebote:
        geo = nt.nodes.new("ShaderNodeNewGeometry")
        sep = nt.nodes.new("ShaderNodeSeparateXYZ")
        nt.links.new(geo.outputs["Normal"], sep.inputs[0])
        abajo = _escalon(nt, _mat(nt, "MULTIPLY", sep.outputs["Z"], -1.0), 0.25, 0.3)
        c_sombra = _mix(nt, c_sombra, REBOTE, _mat(nt, "MULTIPLY", abajo, rebote))
    color = _mix(nt, _mix(nt, c_sombra, c_medio, s1), c_luz, s2)
    # 3. luz de borde: orilla rasante y del lado del sol
    if borde:
        lw = nt.nodes.new("ShaderNodeLayerWeight")
        lw.inputs["Blend"].default_value = 0.5
        rasante = _escalon(nt, lw.outputs["Facing"], 0.62, 0.08)
        al_sol = _escalon(nt, l, 0.55, 0.12)
        color = _mix(nt, color, _mix(nt, c_luz, CALIDO, 0.55, "SCREEN"), _mat(nt, "MULTIPLY", _mat(nt, "MULTIPLY", rasante, al_sol), borde))
    # 4. papel: grano fino + manchas grandes
    if papel:
        grano = _mat(nt, "MULTIPLY", _mat(nt, "SUBTRACT", _ruido(nt, 420.0, 2.0), 0.5), 0.05 * papel)
        manchas = _mat(nt, "MULTIPLY", _mat(nt, "SUBTRACT", _ruido(nt, 4.5, 1.2), 0.5), 0.035 * papel)
        f = _mat(nt, "ADD", _mat(nt, "ADD", grano, manchas), 1.0)
        mul = nt.nodes.new("ShaderNodeVectorMath")
        mul.operation = "SCALE"
        nt.links.new(color, mul.inputs[0])
        nt.links.new(f, mul.inputs["Scale"])
        color = mul.outputs[0]
    return color


# ---------------------------------------------------------------- materiales
def _nuevo(nombre):
    m = bpy.data.materials.get(nombre)
    if m:
        bpy.data.materials.remove(m)
    m = bpy.data.materials.new(nombre)
    nt = pintado._nodos(m)
    for n in [n for n in nt.nodes if n.type != "OUTPUT_MATERIAL"]:
        nt.nodes.remove(n)
    return m, nt


def _salida(m, color, alfa=None):
    nt = m.node_tree
    out = next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL")
    em = nt.nodes.new("ShaderNodeEmission")
    nt.links.new(color, em.inputs["Color"])
    sh = em.outputs[0]
    if alfa is not None:
        tr = nt.nodes.new("ShaderNodeBsdfTransparent")
        mz = nt.nodes.new("ShaderNodeMixShader")
        nt.links.new(alfa, mz.inputs[0])
        nt.links.new(tr.outputs[0], mz.inputs[1])
        nt.links.new(sh, mz.inputs[2])
        sh = mz.outputs[0]
        for attr, val in (("surface_render_method", "DITHERED"), ("blend_method", "CLIP")):
            try:
                setattr(m, attr, val)
            except Exception:
                pass
    nt.links.new(sh, out.inputs["Surface"])
    m.use_backface_culling = False
    return m


def _coord_objeto(nt):
    return nt.nodes.new("ShaderNodeTexCoord").outputs["Object"]


def _ruido_obj(nt, escala, detalle=6.0, distorsion=0.0):
    n = nt.nodes.new("ShaderNodeTexNoise")
    n.inputs["Scale"].default_value = escala
    n.inputs["Detail"].default_value = detalle
    if "Distortion" in n.inputs:
        n.inputs["Distortion"].default_value = distorsion
    nt.links.new(_coord_objeto(nt), n.inputs["Vector"])
    return n.outputs["Fac"]


def _escalar(nt, color, factor):
    vm = nt.nodes.new("ShaderNodeVectorMath")
    vm.operation = "SCALE"
    _sock(nt, color, vm.inputs[0])
    _sock(nt, factor, vm.inputs["Scale"])
    return vm.outputs[0]


def material_toon(nombre, hex_base=None, imagen=None, uv=None, alfa_recorte=False, tinte=None,
                  aplanado=0.0, humedad=0.0, gastado=0.0, gastado_arriba=True, **kw):
    """Toon pintado: color de la paleta (hex) o de una imagen (con su UV y alfa recortado opcional).
    aplanado: textura de aplanado de yeso (manchas de llana, coordenadas de objeto), 0-1.
    humedad: altura (m, mundo) hasta donde sube una mancha de humedad suave de orilla irregular.
    gastado: el color se gasta en las orillas rasantes y deja ver metal (aro, botones), 0-1."""
    m, nt = _nuevo(nombre)
    alfa = None
    if imagen is not None:
        tx = nt.nodes.new("ShaderNodeTexImage")
        tx.image = imagen
        if uv:
            u = nt.nodes.new("ShaderNodeUVMap")
            u.uv_map = uv
            nt.links.new(u.outputs[0], tx.inputs[0])
        base = tx.outputs["Color"]
        if tinte:
            base = _mix(nt, base, tinte, 1.0, "MULTIPLY")
        if alfa_recorte:
            alfa = _mat(nt, "ROUND", tx.outputs["Alpha"])
    else:
        base = tuple(lin(hex_base))
        m["hex"] = hex_base
    if gastado:
        lw = nt.nodes.new("ShaderNodeLayerWeight")
        lw.inputs["Blend"].default_value = 0.5
        orilla = _escalon(nt, lw.outputs["Facing"], 0.78, 0.05)
        manchas = _escalon(nt, _ruido(nt, 38.0, 3.0, 0.4), 0.55, 0.06)
        f = _mat(nt, "MULTIPLY", orilla, manchas)
        if gastado_arriba:   # solo la orilla de arriba (donde se agarra): normal del mundo hacia +Z
            geo = nt.nodes.new("ShaderNodeNewGeometry")
            sep = nt.nodes.new("ShaderNodeSeparateXYZ")
            nt.links.new(geo.outputs["Normal"], sep.inputs[0])
            f = _mat(nt, "MULTIPLY", f, _escalon(nt, sep.outputs["Z"], 0.55, 0.15))
        base = _mix(nt, base, (0.42, 0.42, 0.45), _mat(nt, "MULTIPLY", f, gastado))
    color = rampa_pintada(nt, base, **kw)
    # aplanado y humedad van DESPUÉS de la rampa, sobre el color final: en colores claros el tono de luz se
    # recorta a 1 y se comería la variación si se aplicara a la base
    if aplanado:
        llana = _mat(nt, "ADD", _mat(nt, "MULTIPLY", _mat(nt, "SUBTRACT", _ruido_obj(nt, 2.6, 8.0, 1.8), 0.5), 0.6 * aplanado), 1.0)
        poro = _mat(nt, "ADD", _mat(nt, "MULTIPLY", _mat(nt, "SUBTRACT", _ruido_obj(nt, 60.0, 2.0), 0.5), 0.2 * aplanado), 1.0)
        color = _escalar(nt, _escalar(nt, color, llana), poro)
    if humedad:
        geo = nt.nodes.new("ShaderNodeNewGeometry")
        sep = nt.nodes.new("ShaderNodeSeparateXYZ")
        nt.links.new(geo.outputs["Position"], sep.inputs[0])
        orilla = _mat(nt, "MULTIPLY_ADD", _mat(nt, "SUBTRACT", _ruido_obj(nt, 1.6, 4.0, 0.8), 0.5), humedad * 0.7, humedad)
        mr = nt.nodes.new("ShaderNodeMapRange")
        mr.interpolation_type = "SMOOTHSTEP"
        nt.links.new(sep.outputs["Z"], mr.inputs["Value"])
        nt.links.new(_mat(nt, "SUBTRACT", orilla, humedad * 0.35), mr.inputs[1])     # From Min (float)
        nt.links.new(_mat(nt, "ADD", orilla, humedad * 0.1), mr.inputs[2])           # From Max (float)
        f = _mat(nt, "MULTIPLY", _mat(nt, "SUBTRACT", 1.0, mr.outputs["Result"]), 0.9)
        color = _mix(nt, color, _girar_tono(nt, color, AZUL, 0.05, 1.12, 0.03, 0.62), f)
    return _salida(m, color, alfa)


def material_caratula(nombre, imagen, uv, papel_hex="F6E9C8", umbral_tinta=0.6, **kw):
    """Carátula: el PAPEL lleva la pintura (rampa, pincel, papel); la IMPRESIÓN (marcas y números) se queda
    fuera de la rampa, nítida, con su color original (negro y rojo). Máscara = la textura oscura."""
    m, nt = _nuevo(nombre)
    tx = nt.nodes.new("ShaderNodeTexImage")
    tx.image = imagen
    u = nt.nodes.new("ShaderNodeUVMap")
    u.uv_map = uv
    nt.links.new(u.outputs[0], tx.inputs[0])
    bw = nt.nodes.new("ShaderNodeRGBToBW")
    nt.links.new(tx.outputs["Color"], bw.inputs[0])
    tinta = _mat(nt, "SUBTRACT", 1.0, _escalon(nt, bw.outputs[0], umbral_tinta, 0.08))
    papel = rampa_pintada(nt, tuple(lin(papel_hex)), borde=0.0, **kw)
    impresion = _mix(nt, tx.outputs["Color"], (0.0, 0.0, 0.0), 0.25)       # un poco más profunda, nítida
    m["hex"] = papel_hex
    return _salida(m, _mix(nt, papel, impresion, tinta))


def material_metal_pintado(nombre, gris=0.42, brillo=1.5, rebote=0.55, banda=0.85):
    """Metal pintado de mucho contraste: casi sin gris medio (sombra oscura y luz clara, el medio angosto),
    rebote cálido del piso, brillo BLANCO de forma dibujada (especular del sol recortado) y una banda oscura
    fuerte y LIMPIA pegada al brillo (sin temblor de pincel: es el filo del cromo). Sin entorno."""
    m, nt = _nuevo(nombre)
    g = gris
    tonos = ((g * 0.30, g * 0.32, g * 0.44), (g, g, g * 1.04), (min(1, g * 2.0), min(1, g * 2.0), min(1, g * 1.97)))
    color = rampa_pintada(nt, None, umbrales=(0.34, 0.5), suave=0.04, temblor=0.06, rebote=rebote, tonos=tonos,
                          borde=0.45, papel=0.0)          # metal: sin grano (el grano solo en superficies mate)
    gl = nt.nodes.new("ShaderNodeBsdfGlossy")
    gl.inputs["Roughness"].default_value = 0.3
    s2 = nt.nodes.new("ShaderNodeShaderToRGB")
    nt.links.new(gl.outputs[0], s2.inputs[0])
    bw = nt.nodes.new("ShaderNodeRGBToBW")
    nt.links.new(s2.outputs["Color"], bw.inputs[0])
    gt = bw.outputs[0]
    alto = _escalon(nt, gt, brillo, 0.03)
    cerca = _escalon(nt, gt, banda, 0.02)
    color = _mix(nt, color, (0.008, 0.008, 0.014), _mat(nt, "MULTIPLY", cerca, _mat(nt, "SUBTRACT", 1.0, alto)))
    color = _mix(nt, color, (1.0, 1.0, 1.0), alto)
    m["hex"] = "8A8E96"
    return _salida(m, color)


def oscuro(hex_base, valor=0.28, sat=1.25):
    """Versión oscura del color de una pieza (para su contorno), en lineal."""
    r, g, b = pintado.srgb(hex_base)
    h, s, v = colorsys.rgb_to_hsv(float(r), float(g), float(b))
    r, g, b = colorsys.hsv_to_rgb(h, min(1.0, s * sat + 0.1), v * valor)
    return tuple(((c / 12.92) if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4) for c in (r, g, b))


def material_contorno(nombre="contorno", color=None, hex_base=None):
    if color is None:
        color = oscuro(hex_base) if hex_base else (0.045, 0.026, 0.018)
    m, nt = _nuevo(nombre)
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (*color, 1)
    nt.links.new(em.outputs[0], next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL").inputs["Surface"])
    m.use_backface_culling = True             # solo se ve la cáscara de atrás: el contorno
    if hasattr(m, "use_backface_culling_shadow"):
        m.use_backface_culling_shadow = True  # la cáscara no debe proyectar sombra sobre su propia pieza
    for attr in ("use_shadow", "shadow_method"):
        try:
            setattr(m, attr, False if attr == "use_shadow" else "NONE")
        except Exception:
            pass
    return m


def _dir_sol():
    sol = next((o for o in bpy.data.objects if o.type == "LIGHT" and o.data.type == "SUN"), None)
    return (sol.matrix_world.to_3x3() @ Vector((0, 0, 1))).normalized() if sol else Vector((0, 0, 1))


def agregar_contorno(ob, grosor, mat_contorno=None, fino_en_luz=0.35):
    """Inverted hull con color = versión oscura del color de la pieza (si no se da material) y grosor por
    vértice: completo en la sombra, `fino_en_luz` del grosor del lado del sol."""
    if not ob.data or not hasattr(ob.data, "materials"):
        return
    if mat_contorno is None:
        base = next((m for m in ob.data.materials if m and m.get("hex")), None)
        hx = base["hex"] if base else "5A4A40"
        mat_contorno = material_contorno(f"contorno_{ob.name}", hex_base=hx)
    if mat_contorno.name not in [m.name for m in ob.data.materials if m]:
        ob.data.materials.append(mat_contorno)
    idx = [m.name if m else "" for m in ob.data.materials].index(mat_contorno.name)
    bpy.context.view_layer.update()
    sol = _dir_sol()
    rot = ob.matrix_world.to_3x3()
    vg = ob.vertex_groups.get("grosor_contorno") or ob.vertex_groups.new(name="grosor_contorno")
    for v in ob.data.vertices:
        n = (rot @ v.normal).normalized()
        luz = max(0.0, n.dot(sol))
        vg.add([v.index], 1.0 - (1.0 - fino_en_luz) * min(1.0, luz * 1.4), "REPLACE")
    so = ob.modifiers.new("contorno", "SOLIDIFY")
    so.thickness = grosor
    so.offset = 1.0
    so.use_flip_normals = True
    so.use_rim = False
    so.vertex_group = vg.name
    so.thickness_vertex_group = fino_en_luz
    so.material_offset = idx
    so.material_offset_rim = idx


def convertir(objs, **kw):
    """Cambia los materiales del kit por toon pintado: los que tienen imagen la conservan (follaje con alfa
    recortado); los de color usan su «hex». Devuelve {nombre_viejo: material_nuevo}."""
    hechos = {}
    for ob in objs:
        for s in ob.material_slots:
            m = s.material
            if not m or m.name in [h.name for h in hechos.values()]:
                continue
            if m.name not in hechos:
                img = next((n.image for n in (m.node_tree.nodes if m.node_tree else []) if n.type == "TEX_IMAGE"), None)
                if img is not None:
                    nuevo = material_toon(m.name + "_toon", imagen=img, alfa_recorte=m.name.startswith("follaje"), **kw)
                else:
                    nuevo = material_toon(m.name + "_toon", hex_base=m.get("hex", "BBBBBB"), **kw)
                hechos[m.name] = nuevo
            s.material = hechos[m.name]
    return hechos
