# Cuadros de la hoja del microscopio. No se corre solo: hoja-deluxe.py lo ejecuta en sus globales (cuadro, con_piso,
# nodos, transparentar, plano, npr, Vector, bpy…) cuando el .blend es el microscopio.

PUESTA = [o for o in nodos("micro_funda") if o.name.startswith("funda_puesta")]   # la funda puesta solo sale en su cuadro
# la laminilla guardada en su caja es el estado inicial: solo sale con la funda puesta (en la práctica, la de la platina)
GUARDADA = [o for o in nodos("micro_caja_laminillas") if o.name.startswith("caja_laminilla_guardada")]
TODO = [o for o in nodos("microscopio") if o not in PUESTA + GUARDADA]
MESA = nodos("micro_aceite", "micro_caja_laminillas", "micro_papel_seda", "micro_funda")   # lo que está en la mesa, aparte


def de_cerca(nodo, titulo, tapan=()):
    """Una pieza de frente a su grabado (cv_grabado_dir del armado), sin la platina ni lo que la tape."""
    ob = next(o for o in nodos(nodo) if "cv_grabado_dir" in o)
    d = (ob.matrix_world.to_3x3() @ Vector(ob["cv_grabado_dir"])).normalized()
    return cuadro(nodo, titulo, nodos(nodo), d, margen=0.12, ocultar=nodos("micro_platina", *tapan))


def menos(*nombres):
    """Todo menos lo que cuelga de esos nodos."""
    dentro = set(nodos(*nombres))
    return [o for o in TODO if o not in dentro]


def con_iris(valor, *a, **k):
    """Un cuadro con las laminillas del iris a medio cerrar (morph «cerrado»)."""
    kb = bpy.data.objects["micro_iris"].data.shape_keys.key_blocks["cerrado"]
    kb.value = valor
    r = cuadro(*a, **k)
    kb.value = 0.0
    return r


INVISIBLE = transparentar(plano("invisible", PAPEL), 0.0)


def con_muestra(cual, *a, **k):
    """Un cuadro con una sola muestra en la laminilla (cebolla o mejilla): la otra se esconde."""
    slots = [s_ for o in nodos("micro_laminilla") for s_ in o.material_slots
             if s_.material and s_.material.name.startswith("muestra_") and not s_.material.name.startswith("muestra_" + cual)]
    viejos = [s_.material for s_ in slots]
    for s_ in slots:
        s_.material = INVISIBLE
    r = cuadro(*a, **k)
    for s_, m in zip(slots, viejos):
        s_.material = m
    return r


def con_aceite_abierto(*a, **k):
    """Tapa desenroscada (media vuelta y más) y gotero afuera: los dos suben 45 mm, la pipeta sale de la boca."""
    piezas = [o for o in bpy.data.objects if o.name.startswith(("micro_aceite_tapa", "micro_aceite_gotero"))
              and o.name not in sin_aristas.objects]             # las copias sin tinta van con su pieza
    viejas = [o.matrix_basis.copy() for o in piezas]
    for o in piezas:
        o.location.z += 0.045
        if o.name.startswith("micro_aceite_tapa"):
            o.rotation_euler.z += 2.5
    r = cuadro(*a, **k)
    for o, M in zip(piezas, viejas):
        o.matrix_basis = M
    return r


def luz_suave():
    """La lente de arriba del condensador vista por el agujero de la platina: encendida pero del centro hacia afuera (de
    blanco al azul oscuro de la lente), sin el círculo blanco de orilla dura bajo el cubreobjetos (revisión del 21 dic);
    apagada, la muestra casi no se veía."""
    m, nt = npr._nuevo("led_suave")
    eje = bpy.data.objects.new("eje_condensador", None)
    sc.collection.objects.link(eje)
    eje.location = bpy.data.objects["micro_condensador"].matrix_world.translation
    tc = nt.nodes.new("ShaderNodeTexCoord")
    tc.object = eje
    xy = nt.nodes.new("ShaderNodeVectorMath")
    xy.operation = "MULTIPLY"
    xy.inputs[1].default_value = (1.0, 1.0, 0.0)
    nt.links.new(tc.outputs["Object"], xy.inputs[0])
    r = nt.nodes.new("ShaderNodeVectorMath")
    r.operation = "LENGTH"
    nt.links.new(xy.outputs[0], r.inputs[0])
    f = npr._escalon(nt, r.outputs["Value"], 0.0065, 0.004)
    return npr._salida(m, npr._mix(nt, (*npr.lin("EEF4FF"), 1), (*npr.lin("16263D"), 1), f))


def con_luz_suave(*a, **k):
    nuevo = luz_suave()
    slots = [s_ for o in nodos("micro_condensador") for s_ in o.material_slots
             if s_.material and s_.material.name == "led_npr"]
    for s_ in slots:
        s_.material = nuevo
    r = con_muestra(*a, **k)
    for s_ in slots:
        s_.material = hechos["led"]
    return r


def con_portafiltros_abierto(hacer, *a, **k):
    pf = bpy.data.objects["micro_portafiltros"]
    pf.rotation_euler.z = 1.6
    r = hacer(*a, **k)
    pf.rotation_euler.z = 0.0
    return r

PLATINA = [o for o in TODO if o.parent and o.parent.name == "micro_platina"]   # solo su placa, no lo que cuelga


# en los detalles se quita lo que tapa (la platina bajo el revólver, el carro frente al macro)
LAMINILLA = dict(margen=0.06, ocultar=menos("micro_platina"))
TOPE = [bpy.data.objects["tope_platina"], bpy.data.objects["tope_brazo"]]
# con sus copias sin tinta (el vernier X es todo grabado: su objeto original se queda sin caras)
VERNIER = [[o for o in bpy.data.objects if o.name.startswith(n) and o.type == "MESH" and o.data.polygons]
           for n in ("vernier_x", "vernier_y")]
ARRIBA = nodos("micro_revolver", "micro_tubo", "micro_ocular", "micro_brazo")     # lo que tapa la platina desde arriba


# encuadre del extremo esmerilado: sus cuatro esquinas (m, del mundo); cuadro() acepta puntos además de objetos
_lam = bpy.data.objects["micro_laminilla"].matrix_world
ESMERILADO = [_lam @ Vector((x, y, 0.0012)) for x in (0.018, 0.0375) for y in (-0.0125, 0.0125)]


CUADROS = {
    "frente": lambda: con_piso("frente", "Frente", TODO, (0, -1, 0.12)),
    "lado": lambda: con_piso("lado", "Lado", TODO, (1, 0, 0.12)),
    "taller": lambda: con_piso("taller", "3/4 (cámara del taller)", TODO, (1, -1, 0.95)),
    "revolver": lambda: cuadro("revolver", "Revólver y objetivos (sin platina)", nodos("micro_revolver"),
                               (0.35, -1, -0.28), margen=0.02, zoom=1.15, ocultar=nodos("micro_platina")),
    "perillas": lambda: cuadro("perillas", "Macro y micro, con el anillo de tensión",
                               nodos("micro_tornillo_macro", "micro_tornillo_micro"), (-0.3, -1, 0.12), margen=0.05),
    "carro": lambda: cuadro("carro", "Perillas del carro", nodos("micro_carro_perilla_x", "micro_carro_perilla_y"),
                            (0.9, -0.8, 0.3), margen=0.5),
    "4x": lambda: de_cerca("micro_objetivo_4x", "Objetivo 4× de cerca"),
    "10x": lambda: de_cerca("micro_objetivo_10x", "Objetivo 10× de cerca"),
    "40x": lambda: de_cerca("micro_objetivo_40x", "Objetivo 40× de cerca (sin brazo)", ("micro_brazo",)),
    "100x": lambda: de_cerca("micro_objetivo_100x", "Objetivo 100× de cerca (sin brazo)",
                             ("micro_brazo", "micro_guia_platina")),   # su contorno, crema sobre papel, salía como raya
    "puntas": lambda: cuadro("puntas", "Puntas de los objetivos (desde abajo)", nodos("micro_revolver"), (0.1, -0.2, -1),
                             margen=0.06, ocultar=menos("micro_revolver")),
    "aceite": lambda: cuadro("aceite", "Aceite de inmersión (frasco gotero)", nodos("micro_aceite"), (0.35, -1, 0.3),
                             margen=0.25),
    "aceite_abierto": lambda: con_aceite_abierto("aceite_abierto", "Frasco abierto (tapa y gotero afuera)",
                                                 nodos("micro_aceite"), (0.35, -1, 0.3), margen=0.25),
    "caja": lambda: cuadro("caja", "Caja de laminillas (de aquí sale la de la práctica)",
                           [o for o in nodos("micro_caja_laminillas") if o not in GUARDADA],
                           (0.5, -0.8, 0.8), margen=0.15, ocultar=menos("micro_caja_laminillas")),
    "papel": lambda: cuadro("papel", "Papel seda para lentes", nodos("micro_papel_seda"), (0.2, -0.6, 1), margen=0.15),
    "etiqueta": lambda: con_muestra("cebolla", "etiqueta", "Etiqueta a lápiz en el esmerilado", ESMERILADO,
                                    (0.1, -0.25, 1), margen=0.35, ocultar=menos("micro_platina")),
    "vernier_x": lambda: con_muestra("cebolla", "vernier_x", "Vernier X (en la platina)", VERNIER[0], (0.0, -0.35, 1), margen=2.2,
                                ocultar=ARRIBA),
    "vernier_y": lambda: cuadro("vernier_y", "Vernier Y (en el carro)", VERNIER[1], (-0.25, -0.2, 1), margen=1.4,
                                ocultar=ARRIBA),
    "funda": lambda: con_piso("funda", "Funda puesta (así empieza; laminilla en su caja)",
                            TODO + PUESTA + GUARDADA, (1, -1, 0.5),
                            ocultar=[o for o in nodos("micro_funda") if o not in PUESTA] + nodos("micro_laminilla")),
    "funda_doblada": lambda: cuadro("funda_doblada", "Funda quitada y doblada en la mesa",
                                     [o for o in nodos("micro_funda") if o not in PUESTA], (0.4, -0.8, 0.9), margen=0.4,
                                     ocultar=menos("micro_funda")),
    "ocular": lambda: de_cerca("micro_ocular", "Ocular de cerca"),
    "tope": lambda: cuadro("tope", "Tope de altura de la platina", TOPE, (1, 0.45, 0.25), margen=1.6),
    "luz": lambda: cuadro("luz", "Zona de la luz (sin platina)", nodos("micro_condensador", "micro_luz_led"),
                          (0.6, -1, 0.35), margen=0.08, ocultar=PLATINA + nodos("micro_carro")),
    "iris": lambda: con_portafiltros_abierto(con_iris, 0.55, "iris", "Iris y portafiltros abierto (desde abajo)",
                                             nodos("micro_condensador"), (0.15, -0.25, -1), margen=0.25,
                                             ocultar=menos("micro_condensador")),
    "laminilla": lambda: con_luz_suave("cebolla", "laminilla", "Laminilla · cebolla con lugol", nodos("micro_laminilla"),
                                     (0.3, -0.6, 1), **LAMINILLA),
    "laminilla_azul": lambda: con_luz_suave("mejilla", "laminilla_azul", "Laminilla · frotis de mejilla con azul de metileno",
                                          nodos("micro_laminilla"), (-0.3, -0.6, 1), **LAMINILLA),
}

# las capas de la laminilla van a 5 µm del vidrio: dibujadas desde el .blend, el canto verde se colaba en la orilla de la
# etiqueta (precisión del dibujo; en los .glb no pasa). 7 µm más, solo en la hoja
for capa_ in ("esmerilado", "agua", "lapiz", "cebolla", "mejilla", "mejilla_puntos"):
    bpy.data.objects["micro_laminilla_" + capa_].location.z += 7e-6
