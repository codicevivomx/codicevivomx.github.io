# Cuadros de la hoja de la separación (18). No se corre solo: hoja-deluxe.py del microscopio lo ejecuta en sus globales
# (cuadro, con_piso, nodos, Vector, bpy…) cuando el .blend es el de la separación:
#     blender -b separacion-deluxe.blend -P plantilla/modelos/microscopio/fuentes/hoja-deluxe.py -- <salida.webp> [720] [cuadros]
# En el .blend las siete piezas están encimadas, cada una en su origen: cada cuadro pone en su lugar las que usa y
# esconde las demás. Los líquidos vienen completos (la página los recorta al nivel): aquí se cortan igual.
import bmesh

MESA = []
PIEZAS = ("embudo", "soporte", "vaso", "capsula", "tripie", "agitador", "pinzas")
MALLAS = {p: nodos(p) for p in PIEZAS}
DENTRO = nodos("embudo_liquido", "embudo_residuo", "embudo_gota", "vaso_liquido", "vaso_arena", "vaso_sal", "capsula_liquido", "capsula_sal")
PINZA = nodos("soporte_pinza")
lugar = lambda x=0.0, y=0.0, z=0.0: Matrix.Translation((x, y, z))
giro = lambda grados, eje: Matrix.Rotation(math.radians(grados), 4, eje)


def cortar(nombre, z, desde=None):
    """El líquido de una pieza hasta la altura z (en metros, en la pieza): el mismo corte plano que hace la página.
    desde: lo que queda abajo no se dibuja (el agua entre la arena y el vidrio volvía gris la arena)."""
    ob = bpy.data.objects[nombre] if bpy.data.objects[nombre].type == "MESH" else nodos(nombre)[0]
    copia = ob.copy()
    copia.data = ob.data.copy()
    sc.collection.objects.link(copia)
    raiz_ = bpy.data.objects[nombre.split("_")[0]]
    a_pieza = raiz_.matrix_world.inverted() @ ob.matrix_world
    bm_ = bmesh.new()
    bm_.from_mesh(copia.data)
    bm_.transform(a_pieza)
    corte = bmesh.ops.bisect_plane(bm_, geom=bm_.verts[:] + bm_.edges[:] + bm_.faces[:], plane_co=(0, 0, z), plane_no=(0, 0, 1), clear_outer=True)
    bmesh.ops.contextual_create(bm_, geom=[e for e in corte["geom_cut"] if isinstance(e, bmesh.types.BMEdge)])
    if desde is not None:
        bmesh.ops.bisect_plane(bm_, geom=bm_.verts[:] + bm_.edges[:] + bm_.faces[:], plane_co=(0, 0, desde), plane_no=(0, 0, 1), clear_inner=True)
    if "custom_normal" in copia.data.attributes:          # las normales del .glb ya no valen con el corte
        capa_ = bm_.loops.layers.float_vector.get("custom_normal")
        if capa_:
            bm_.loops.layers.float_vector.remove(capa_)
    bm_.transform(a_pieza.inverted())
    bm_.to_mesh(copia.data)
    bm_.free()
    return copia


def pose(hacer, nombre, titulo, objs, direccion, piezas, ver=(), liquidos=(), mover=(), ocultar=(), **k):
    """Un cuadro con solo `piezas` {pieza: matriz}. ver: lo de adentro que sí sale; liquidos: (nodo, altura del nivel[, desde]);
    mover: (nodo, matriz local que se agrega)."""
    antes = {o: o.matrix_basis.copy() for o in [bpy.data.objects[p] for p in PIEZAS] + [bpy.data.objects[n] for n, _ in mover]}
    for p, m_ in piezas.items():
        bpy.data.objects[p].matrix_basis = m_
    for n, m_ in mover:
        bpy.data.objects[n].matrix_basis = antes[bpy.data.objects[n]] @ m_
    bpy.context.view_layer.update()
    ver_ = nodos(*ver) if ver else []
    copias = [cortar(*l) for l in liquidos]
    fuera = [o for p in PIEZAS if p not in piezas for o in MALLAS[p]] + [o for o in DENTRO if o not in ver_] + list(ocultar)
    r = hacer(nombre, titulo, objs, direccion, ocultar=[o for o in set(fuera) if o not in copias], **k)
    for o in copias:
        bpy.data.objects.remove(o)
    for o, m_ in antes.items():
        o.matrix_basis = m_
    bpy.context.view_layer.update()
    return r


def caja_de(x0, x1, y0, y1, z0, z1):
    return [Vector((x, y, z)) for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)]


FRENTE, TALLER, YA = (0, -1, 0.12), (0.7, -1, 0.8), Matrix.Identity(4)
AN = bpy.data.objects["soporte_anillo"].matrix_world.translation.z
ANILLO, TELA_Y, BASE_Y = 0.200, 0.2125, 0.021            # alturas de la página: anillo filtrando, tela del tripié, base del soporte
# filtrar: el embudo asienta 112.2 mm abajo del anillo; el tallo, dentro del vaso y junto a la pared; el agitador, en las tres capas
FILTRAR = dict(piezas={"soporte": YA, "embudo": lugar(z=ANILLO - 0.1122), "vaso": lugar(x=0.0281, z=BASE_Y) @ giro(180, "Z"),
                       "agitador": lugar(x=0.010, z=ANILLO - 0.1122 + 0.0985) @ giro(27, "Y")},
               mover=[("soporte_anillo", lugar(z=ANILLO - AN))], ver=("embudo_residuo", "embudo_gota"),
               liquidos=[("embudo_liquido", 0.108), ("vaso_liquido", 0.026)], ocultar=PINZA + nodos("soporte_tela"))
EVAPORAR = dict(piezas={"tripie": YA, "capsula": lugar(z=TELA_Y)}, liquidos=[("capsula_liquido", 0.020)])
# las pinzas de pie en el borde de la cápsula, una punta adentro y otra afuera (pinzas.py, «tomando-la-capsula»)
TOMA = Matrix(((0, 1, 0, 0.040 - 0.00125 - 0.0003), (0, 0, -1, 0), (-1, 0, 0, 0.030 - 0.005 + 0.085), (0, 0, 0, 1))) @ lugar(z=-0.0014)
VASO, EMB = {"vaso": YA}, {"embudo": YA}

CUADROS = {
    "filtrar": lambda: pose(con_piso, "filtrar", "Filtrar: el montaje", MALLAS["soporte"], TALLER, **FILTRAR),
    "filtrar_cerca": lambda: pose(cuadro, "filtrar_cerca", "Filtrar: papel, agitador y tallo", caja_de(-0.045, 0.07, -0.03, 0.03, 0.02, 0.27),
                                  (0.15, -1, 0.35), **FILTRAR),
    "evaporar": lambda: pose(con_piso, "evaporar", "Evaporar: tripié, tela y cápsula", MALLAS["tripie"] + nodos("capsula_cuerpo"), TALLER, **EVAPORAR),
    "embudo": lambda: pose(cuadro, "embudo", "Embudo con papel filtro", nodos("embudo_cuerpo"), FRENTE, EMB),
    "papel": lambda: pose(cuadro, "papel", "Papel: una capa y tres capas", nodos("embudo_papel"), (0.25, -0.75, 1), EMB),
    "residuo": lambda: pose(cuadro, "residuo", "Arena retenida en el papel", caja_de(-0.02, 0.02, -0.02, 0.02, 0.075, 0.110), (0.1, -0.6, 1), EMB,
                            ver=("embudo_residuo",)),
    "gota": lambda: pose(cuadro, "gota", "Punta del tallo con gota", caja_de(-0.008, 0.008, -0.008, 0.008, -0.008, 0.022), (0.2, -1, 0.15), EMB,
                         ver=("embudo_gota",)),
    "escala": lambda: pose(cuadro, "escala", "Vaso de 250 mL: doble escala", nodos("vaso_cuerpo"), (0, -1, 0.08), VASO),
    "arena": lambda: pose(cuadro, "arena", "Vaso con arena y 150 mL de agua", nodos("vaso_cuerpo"), (0.3, -1, 0.45),
                          {"vaso": YA, "agitador": lugar(x=-0.012, z=0.012) @ giro(13, "Y")}, ver=("vaso_arena",), liquidos=[("vaso_liquido", 0.052, 0.0097)]),
    "capsula": lambda: pose(cuadro, "capsula", "Cápsula de porcelana con pico", nodos("capsula_cuerpo"), (0.15, -0.8, 0.8), {"capsula": YA}),
    "sal": lambda: pose(cuadro, "sal", "Sal que queda al evaporar", nodos("capsula_cuerpo"), (0.1, -0.7, 1), {"capsula": YA}, ver=("capsula_sal",)),
    "asiento": lambda: pose(cuadro, "asiento", "Asiento sin esmalte (desde abajo)", nodos("capsula_cuerpo"), (0.2, -0.8, -0.9), {"capsula": YA}),
    "base": lambda: pose(cuadro, "base", "Soporte: base, brida y marca", caja_de(-0.08, 0.08, -0.08, 0.13, 0.0, 0.03), (0.3, -1, 1), {"soporte": YA},
                         ocultar=nodos("soporte_anillo") + PINZA),
    "anillo": lambda: pose(cuadro, "anillo", "Anillo, nuez y mariposa", caja_de(-0.035, 0.045, -0.03, 0.125, AN - 0.015, AN + 0.015), (0.8, -0.8, 0.8),
                           {"soporte": YA}, ocultar=nodos("soporte_tela") + PINZA),
    "pinza": lambda: pose(cuadro, "pinza", "Pinza para termómetro: puntas de hule", caja_de(-0.02, 0.035, -0.015, 0.12, 0.445, 0.475), (0.8, -0.9, 0.8),
                          {"soporte": YA}),
    "tela": lambda: pose(cuadro, "tela", "Tela de alambre con centro cerámico", nodos("tripie_tela"), (0.3, -0.8, 1), {"tripie": YA}),
    "tripie": lambda: pose(cuadro, "tripie", "Tripié sin la tela", nodos("tripie_cuerpo"), (0.4, -1, 0.7), {"tripie": YA}, ocultar=nodos("tripie_tela")),
    "pinzas": lambda: pose(cuadro, "pinzas", "Pinzas tomando la cápsula", nodos("capsula_cuerpo") + MALLAS["pinzas"], (0.35, -1, 0.45),
                           {"capsula": YA, "pinzas": TOMA}, mover=[("pinzas_brazo_a", giro(-0.91, "Z")), ("pinzas_brazo_b", giro(0.91, "Z"))]),
}
