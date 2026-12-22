# Cuadros de la hoja del mechero (18). No se corre solo: hoja-deluxe.py del microscopio lo ejecuta en sus globales
# (cuadro, con_piso, nodos, Vector, bpy…) cuando el .blend es el mechero:
#     blender -b mechero-deluxe.blend -P plantilla/modelos/microscopio/fuentes/hoja-deluxe.py -- <salida.webp> [720] [cuadros]
# El .blend trae las tres flamas y todo cerrado; cada cuadro pone su pose: collarín y llave en grados, y qué flama se ve.

FLAMAS = {"azul": nodos("mechero_flama_azul", "mechero_flama_cono"), "amarilla": nodos("mechero_flama_amarilla")}
for f in FLAMAS["azul"] + FLAMAS["amarilla"]:              # el fuego no lleva arista de tinta
    for col_ in list(f.users_collection):
        col_.objects.unlink(f)
    sin_aristas.objects.link(f)
GRIETA = nodos("mechero_manguera_grieta")
TODO = [o for o in nodos("mechero") if o not in FLAMAS["azul"] + FLAMAS["amarilla"] + GRIETA]
MESA = nodos("mechero_caja_cerillos", "mechero_cerillo")
QUEMADOR = nodos("mechero_base", "mechero_canon", "mechero_collarin", "mechero_entrada_gas", "mechero_esprea")
QUEMADOR = [o for o in QUEMADOR if o not in FLAMAS["azul"] + FLAMAS["amarilla"]]
LLAVE = nodos("mechero_llave_gas")


def pose(hacer, *a, aire=0, llave=0, flama="", grieta=False, **k):
    """Un cuadro (cuadro o con_piso) con el collarín y la llave girados, y solo la flama pedida."""
    col_, pal = bpy.data.objects["mechero_collarin"], bpy.data.objects["mechero_llave_palanca"]
    base = col_.matrix_basis.copy(), pal.matrix_basis.copy()
    col_.matrix_basis = base[0] @ Matrix.Rotation(math.radians(aire), 4, "Z")
    pal.matrix_basis = base[1] @ Matrix.Rotation(math.radians(llave), 4, "Z")
    fuera = [o for f, obs in FLAMAS.items() if f != flama for o in obs] + ([] if grieta else GRIETA)
    r = hacer(*a, ocultar=[*k.pop("ocultar", ()), *fuera], **k)
    col_.matrix_basis, pal.matrix_basis = base
    return r


def caja_de(x0, x1, y0, y1, z0, z1):
    return [Vector((x, y, z)) for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)]


COLLARIN = caja_de(-0.013, 0.013, -0.011, 0.011, 0.031, 0.058)
BOCA = caja_de(-0.008, 0.008, -0.008, 0.008, 0.122, 0.139)
DOMO = caja_de(-0.013, 0.013, -0.041, -0.029, 0.006, 0.013)
FRENTE, TALLER = (0, -1, 0.12), (0.7, -1, 0.8)
P_ = nodos("mechero_llave_palanca")

CUADROS = {
    "frente": lambda: pose(con_piso, "frente", "Frente, apagado", QUEMADOR + LLAVE, FRENTE),
    "taller": lambda: pose(con_piso, "taller", "3/4 (cámara del taller)", TODO, TALLER),
    "arriba": lambda: pose(con_piso, "arriba", "Desde arriba", TODO, (0, -0.2, 1)),
    "azul": lambda: pose(con_piso, "azul", "Flama azul: aire abierto", QUEMADOR + FLAMAS["azul"], FRENTE, aire=90, llave=90, flama="azul"),
    "amarilla": lambda: pose(con_piso, "amarilla", "Flama amarilla: aire cerrado", QUEMADOR + FLAMAS["amarilla"], FRENTE, llave=90,
                             flama="amarilla"),
    "conos": lambda: pose(cuadro, "conos", "Flama azul: cono interno y externo", FLAMAS["azul"], (0, -1, 0.05), aire=90, llave=90,
                          flama="azul", margen=0.3),
    "abierto": lambda: pose(cuadro, "abierto", "Collarín abierto", COLLARIN, (0.25, -1, 0.3), aire=90),
    "medio": lambda: pose(cuadro, "medio", "Collarín a la mitad (45°)", COLLARIN, (0.25, -1, 0.3), aire=45),
    "cerrado": lambda: pose(cuadro, "cerrado", "Collarín cerrado", COLLARIN, (0.25, -1, 0.3)),
    "esprea": lambda: pose(cuadro, "esprea", "La esprea, sin el collarín", COLLARIN, (0.15, -1, 0.55),
                           ocultar=nodos("mechero_collarin")),
    "boca": lambda: pose(cuadro, "boca", "Boca del tubo", BOCA, (0.4, -1, 0.9)),
    "base": lambda: pose(cuadro, "base", "Base: «GAS LP» y marca", DOMO, (0, -1, 1.6), margen=0.15),
    "entrada": lambda: pose(cuadro, "entrada", "Entrada de gas, sin la manguera", nodos("mechero_entrada_gas"), (0.35, -1, 0.35),
                            margen=0.5, ocultar=nodos("mechero_manguera")),
    "manguera": lambda: pose(cuadro, "manguera", "Manguera y abrazadera", caja_de(0.012, 0.062, -0.008, 0.008, 0.016, 0.040),
                             (0.35, -1, 0.6)),
    "grieta": lambda: pose(cuadro, "grieta", "Manguera con grieta", GRIETA, (0.2, -1, 1.2), grieta=True, margen=2.0),
    "llave0": lambda: pose(cuadro, "llave0", "Llave del gas cerrada (cruzada)", LLAVE, (0.8, -1, 0.7)),
    "llave1": lambda: pose(cuadro, "llave1", "Llave del gas abierta (en línea)", LLAVE, (0.8, -1, 0.7), llave=90),
    "cerillos": lambda: pose(con_piso, "cerillos", "Caja de cerillos", MESA, (0.4, -1, 0.9), margen=0.2),
}
