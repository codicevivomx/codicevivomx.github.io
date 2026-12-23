# Cuadros de la hoja del estereoscopio (19). No se corre solo: hoja-deluxe.py del microscopio lo ejecuta en sus globales
# (cuadro, con_piso, nodos, Vector, bpy…) cuando el .blend es el del estereoscopio.
# Los nodos van en cadena (base → columna → soporte → cabezal → cabeza…): propias() da solo las mallas de cada pieza.
FUNDA = [o for o in nodos("estereo_funda") if o.name.startswith("funda_puesta")]     # la funda puesta solo sale en su cuadro
DOBLADA = [o for o in nodos("estereo_funda") if o not in FUNDA]
MESA = nodos("estereo_placa_cristal", "estereo_tapa_objetivos", "estereo_funda")
TODO = [o for o in nodos("estereoscopio") if o not in MESA]


def propias(*nombres):
    """Las mallas de esas piezas, sin las de sus hijas («_malla» en la escena que viene del .glb; «.001», la copia sin tinta)."""
    return [o for o in nodos("estereoscopio") if any(o.name in ("estereo_" + n, f"estereo_{n}_malla") or o.name.startswith((f"estereo_{n}.", f"estereo_{n}_malla.")) for n in nombres)]


def menos(*nombres):
    """Todo menos lo que cuelga de esas piezas."""
    dentro = set(nodos(*("estereo_" + n for n in nombres)))
    return [o for o in TODO if o not in dentro]


def pose(hacer, *a, mover=(), **k):
    """Un cuadro con piezas movidas: (pieza, matriz local que se agrega)."""
    antes = {}
    for n, m_ in mover:
        o = bpy.data.objects["estereo_" + n]
        antes[o] = o.matrix_basis.copy()
        o.matrix_basis = o.matrix_basis @ m_
    bpy.context.view_layer.update()
    r = hacer(*a, **k)
    for o, m_ in antes.items():
        o.matrix_basis = m_
    bpy.context.view_layer.update()
    return r


def caja_de(x0, x1, y0, y1, z0, z1):
    return [Vector((x, y, z)) for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)]


sube = lambda mm: Matrix.Translation((0, 0, mm / 1000))
gira = lambda g, eje="Z": Matrix.Rotation(math.radians(g), 4, eje)
# interpupilar 75 mm: 8.5° por tubo (anguloTubo de estereo.js); cabeza abajo: altura 30 mm en la página
ABIERTO = [("tubo_der", gira(8.51)), ("tubo_izq", gira(-8.51)), ("cabezal", sube(-25.4))]
CARA_NUMERO = (0.616, -0.788, 0.12)                          # de frente a «2X», a la derecha de la lámpara

CUADROS = {
    "frente": lambda: con_piso("frente", "Frente", TODO, (0, -1, 0.12)),
    "lado": lambda: con_piso("lado", "Lado", TODO, (1, 0, 0.1)),
    "taller": lambda: con_piso("taller", "Estereoscopio en 3/4", TODO, (1, -0.85, 0.7)),
    "atras": lambda: con_piso("atras", "Atrás: pilas y adaptador", TODO, (-0.6, 1, 0.5)),
    "oculares": lambda: cuadro("oculares", "Oculares WF10X/20 con goma", propias("ocular_izq", "ocular_der", "copa_izq", "copa_der", "anillo_dioptrias"), (0.4, -1, 0.35)),
    "dioptrias": lambda: cuadro("dioptrias", "Anillo de dioptrías", propias("anillo_dioptrias", "ocular_izq", "copa_izq"), (-0.15, -1, -0.35), margen=0.05, ocultar=propias("ocular_der", "copa_der", "tubo_der", "prisionero_der")),
    "prisionero": lambda: cuadro("prisionero", "Prisionero del ocular", caja_de(0.03, 0.05, -0.10, -0.06, 0.19, 0.225), (1, -0.45, 0.2)),
    "aumento": lambda: cuadro("aumento", "Selector en 2X", propias("selector"), CARA_NUMERO, margen=0.15, ocultar=propias("luz_arriba")),
    "objetivos": lambda: cuadro("objetivos", "Objetivos 2X y 4X, desde abajo", propias("selector"), (0.25, -0.5, -1), ocultar=menos("cabezal")),
    "lampara": lambda: cuadro("lampara", "Luz de arriba", propias("luz_arriba"), (1, -0.6, -0.25), margen=0.35),
    "perilla": lambda: cuadro("perilla", "Perilla de enfoque", propias("perilla_der", "soporte"), (1, -0.75, 0.4)),
    "cremallera": lambda: pose(cuadro, "cremallera", "Cabeza arriba: cremallera", caja_de(-0.02, 0.02, 0.0, 0.09, 0.135, 0.23), (-1, 0.12, 0.35), mover=[("cabezal", sube(24.6))], ocultar=propias("perilla_izq")),
    "platina": lambda: cuadro("platina", "Platina blanca y pinzas", propias("platina", "pinza_izq", "pinza_der"), (0.15, -0.8, 1), ocultar=nodos("estereo_columna")),
    "pozo": lambda: cuadro("pozo", "Luz de abajo, sin la platina", propias("platina"), (0.15, -0.8, 1), margen=0.4, ocultar=nodos("estereo_columna") + propias("platina")),
    "interruptores": lambda: cuadro("interruptores", "Interruptores y marca", caja_de(-0.062, 0.062, -0.104, -0.1, 0.004, 0.04), (0, -1, 0.15), margen=0.02),
    "mesa": lambda: cuadro("mesa", "Platina de cristal y tapa", nodos("estereo_placa_cristal", "estereo_tapa_objetivos"), (0.3, -1, 0.9), ocultar=TODO),
    "abierto": lambda: pose(con_piso, "abierto", "75 mm entre ojos, cabeza abajo", TODO, (0.35, -1, 0.7), mover=ABIERTO),
    "funda": lambda: con_piso("funda", "Con su funda", TODO + FUNDA, (0.7, -1, 0.75)),
    "guardada": lambda: con_piso("guardada", "Funda doblada en la mesa", TODO + DOBLADA + nodos("estereo_placa_cristal", "estereo_tapa_objetivos"), (0.25, -1, 0.9)),
}
