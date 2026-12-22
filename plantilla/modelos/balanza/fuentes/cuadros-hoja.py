# Cuadros de la hoja de la balanza (19). No se corre solo: hoja-deluxe.py del microscopio lo ejecuta en sus globales
# (cuadro, con_piso, nodos, Vector, bpy…) cuando el .blend es la balanza:
#     blender -b balanza-deluxe.blend -P plantilla/modelos/microscopio/fuentes/hoja-deluxe.py -- <salida.webp> [720] [cuadros]
# Escalas, números, muescas y placas índice son de uso (el alumno lee la masa): van de cerca, con una lectura real puesta.

TODO = nodos("balanza")
MESA = nodos("balanza_vidrio_reloj", "balanza_espatula", "balanza_frasco_sal")
BALANZA = [o for o in TODO if o not in MESA]
J = {k: bpy.data.objects["balanza_jinete_" + k] for k in ("500g", "100g", "10g")}
LECTURA = {"500g": 200, "100g": 40, "10g": 6.3}           # 246.3 g, la pose de revisión de balanza.py


def menos(*nombres):
    dentro = set(nodos(*nombres))
    return [o for o in TODO if o not in dentro]


def con_lectura(*a, **k):
    """Un cuadro con las pesas en una lectura real (cv_recorrido = el máximo de cada brazo)."""
    x0 = {c: j.location.x for c, j in J.items()}
    for c, j in J.items():
        j.location.x += j["cv_recorrido"] * LECTURA[c] / j["cv_max_g"]
    r = cuadro(*a, **k)
    for c, j in J.items():
        j.location.x = x0[c]
    return r


def tramo(clave, g0, g1, alto=0.012):
    """Puntos del mundo que encuadran el brazo `clave` de g0 a g1 (el jinete en cero marca el cero de la escala)."""
    bpy.context.view_layer.update()
    j = J[clave]
    p = j.matrix_world.translation
    paso = j["cv_recorrido"] / j["cv_max_g"]
    return [p + Vector((g * paso, 0, dz)) for g in (g0, g1) for dz in (-alto, alto * 0.4)]


def tres(clave, g0, g1):
    """Los tres brazos completos de alto, centrados, en el tramo g0–g1 del brazo `clave`."""
    xs = [p.x for p in tramo(clave, g0, g1)]
    return [Vector((x, p.y, p.z)) for k in J for p in tramo(k, 0, 0) for x in (min(xs), max(xs))]


def con_tapa_en_la_mesa(*a, **k):
    """La tapa como se deja al abrir un frasco: boca arriba (la rosca a la vista) en la mesa, junto al frasco."""
    t = bpy.data.objects["balanza_frasco_tapa"]
    base, M0 = t.matrix_basis.copy(), t.matrix_world.copy()
    p = M0.translation
    # el pivote está a 13.8 mm de la cara de arriba, que ahora apoya en la mesa
    t.matrix_world = Matrix.Translation((p.x + 0.050, p.y - 0.012, 0.0138)) @ Matrix.Rotation(math.pi, 4, "X") @ M0.to_3x3().to_4x4()
    r = con_piso(*a, **k)
    t.matrix_basis = base
    return r


BASE_FRENTE = [Vector((x, -0.036, z)) for x in (-0.035, 0.09) for z in (0.0, 0.02)]   # leyenda y marca, al frente del riel
FULCRO = [Vector((x, y, z)) for x in (-0.085, -0.045) for y in (-0.015, 0.015) for z in (0.07, 0.115)]
IMANES = [Vector((x, y, z)) for x in (0.180, 0.226) for y in (-0.020, 0.020) for z in (0.095, 0.141)]
LEER = dict(margen=0.06)

CUADROS = {
    "frente": lambda: con_piso("frente", "Frente", TODO, (0, -1, 0.12)),
    "lado": lambda: con_piso("lado", "Lado (del fiel)", BALANZA, (1, 0, 0.12)),
    "taller": lambda: con_piso("taller", "3/4 (cámara del taller)", TODO, (0.7, -1, 0.8)),
    "lectura": lambda: con_lectura("lectura", "Lectura: 200 + 40 + 6.3 = 246.3 g",
                                   nodos("balanza_jinete_500g", "balanza_jinete_100g", "balanza_jinete_10g") + tramo("100g", 0, 100),
                                   (0, -1, 0.75), margen=0.08),
    "b500": lambda: con_lectura("b500", "Brazo de 500 g · muescas de 100 g", tres("500g", 80, 320), (0, -1, 0.75), **LEER),
    "b100": lambda: con_lectura("b100", "Brazo de 100 g · muescas de 10 g", tres("100g", 26, 54), (0, -1, 0.75), **LEER),
    "b10a": lambda: con_lectura("b10a", "Brazo de 10 g · 0 a 3.5 g (0.1 g, sin muescas)", tramo("10g", -0.2, 3.5), (0, -1, 0.75),
                                **LEER),
    "b10b": lambda: con_lectura("b10b", "Brazo de 10 g · 3.3 a 7 g", tramo("10g", 3.3, 7.0), (0, -1, 0.75), **LEER),
    "b10c": lambda: con_lectura("b10c", "Brazo de 10 g · 6.8 a 10 g", tramo("10g", 6.8, 10.5), (0, -1, 0.75), **LEER),
    "j500": lambda: con_lectura("j500", "Jinete de 500 g en la muesca de 200", nodos("balanza_jinete_500g"), (0.25, -1, 0.9),
                                margen=0.9),
    "j100": lambda: con_lectura("j100", "Jinete de 100 g en la muesca de 40", nodos("balanza_jinete_100g"), (-0.25, -1, 0.9),
                                margen=0.9),
    "j10": lambda: con_lectura("j10", "Jinete de 10 g en 6.3 g", nodos("balanza_jinete_10g"), (0, -1, 0.6), margen=1.1),
    "fiel": lambda: cuadro("fiel", "Fiel en cero", nodos("balanza_fiel", "balanza_escala_cero"), (-0.35, -1, 0.35), margen=0.25),
    "amortiguador": lambda: cuadro("amortiguador", "Amortiguador: la aleta entre dos imanes", IMANES, (-0.55, -0.12, 1), margen=0.05),
    "cero": lambda: cuadro("cero", "Perilla de ajuste a cero (moleteada)", nodos("balanza_tornillo_cero"), (-0.6, -1, 0.25),
                           margen=0.9),
    "fulcro": lambda: cuadro("fulcro", "Cuchilla del fulcro en sus horquillas", FULCRO, (0.35, -1, 0.3), margen=0.1),
    "base": lambda: cuadro("base", "Base: capacidad y marca", BASE_FRENTE, (0, -1, 0.25), margen=0.1),
    "mesa": lambda: con_piso("mesa", "En la mesa: vidrio de reloj, espátula y sal", MESA, (0.4, -1, 0.7), margen=0.12,
                             ocultar=BALANZA),
    "frasco": lambda: con_tapa_en_la_mesa("frasco", "Frasco de sal abierto, la tapa con la rosca arriba", nodos("balanza_frasco_sal"),
                                          (0.1, -1, 0.6), margen=0.15, ocultar=BALANZA),
}
