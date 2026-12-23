"""Estereoscopio escolar por niveles (docs/fidelidad/estereoscopio-deluxe.md): NIVEL=ligera|alta|deluxe, el MISMO esqueleto.

Conserva los 20 nodos `estereo_*` de estereoscopio.glb (el de la página, que hace modelar.py y aquí no se toca) con sus
padres, pivotes y giros, y agrega los de la ficha pública: prisioneros y gomas de los oculares, segunda platina, tapa de
los objetivos, tornillos de la columna y de la cabeza, y funda.

Mundo Blender: Z arriba, el usuario en −Y, la mesa en z = 0, eje óptico en x = 0, y = −20 mm. Las medidas van en mm y cada
ayudante las pasa a metros. Los nodos nuevos que giran traen su eje en +Z local (+Y en el .glb).

    NIVELES="ligera alta" bash plantilla/modelos/balanza/fuentes/exportar-niveles.sh estereoscopio
"""
import math
import os
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, "..", "..", "balanza", "fuentes"))
import comun_c as c  # noqa: E402

import bmesh  # noqa: E402
import bpy  # noqa: E402
from mathutils import Matrix, Vector  # noqa: E402

NIVEL = os.environ["NIVEL"]
ARGS = sys.argv[sys.argv.index("--") + 1:]
REDONDEO = {"ligera": 0.5, "alta": 1.0, "deluxe": 1.6}[NIVEL]
SEG = {"ligera": 3, "alta": 7, "deluxe": 11}[NIVEL]        # cortes de cada esquina redonda
MM = 0.001
ALZA = 0.08                                               # mm que la pintura sale de su cara: 2.5 pasos de 14 bits
X, Y, Z = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1))
rad = math.radians

c.iniciar()
c.M.clear()
M = c.M

# ---------------------------------------------------------------- materiales: los del microscopio (mismos nombres y extras)
CROMO = ([0.0, 0.40, 0.50, 0.56, 0.66, 0.76, 0.88], [0.30, 0.10, 1.00, 0.22, 0.90, 0.35, 0.80])
PINTADO = ([0.0, 0.42, 0.51, 0.58, 0.70, 0.82], [0.32, 0.14, 0.95, 0.28, 0.80, 0.45])
CARRO = ([0.0, 0.44, 0.52, 0.60, 0.74], [0.22, 0.09, 0.78, 0.20, 0.55])
PAPEL = dict(cv_grano=0.25, cv_temblor=0.015)
for clave, nombre, tipo, hx, cv in (
        ("crema", "crema_toon", "toon", "FFF4D6", PAPEL), ("crema_gastado", "crema_gastado", "toon", "FFFAEE", PAPEL),
        ("negro", "negro_mate", "toon", "2B2D33", PAPEL), ("negro_gastado", "negro_gastado", "toon", "4A4D55", PAPEL),
        ("hule", "hule_toon", "toon", "1F2024", PAPEL), ("coral", "coral_interruptor", "coral", "D9694F", PAPEL),
        ("placa", "placa_blanca", "toon", "F4F1E8", PAPEL),            # la página la busca por este nombre y le cambia el color
        ("placa_negra", "placa_negra", "toon", "26272C", PAPEL),
        ("opalino", "cristal_opalino", "toon", "EAF2EC", dict(cv_opacidad=0.85, **PAPEL)),
        ("canto", "cristal_canto", "toon", "A9CDBB", dict(cv_parejo=1, **PAPEL)),
        ("varilla", "varilla_cromada", "toon", "C6C7C5", dict(cv_parejo=1, cv_temblor=0.015)),   # cilindro vertical: en bandas sale de un gris
        ("funda_doblada", "plastico_funda_doblada", "toon", "E6EAE3", dict(cv_opacidad=0.85, **PAPEL))):
    M[clave] = c.toon(nombre, hx, tipo=tipo, papel=0.0)
    for k, v in cv.items():
        M[clave][k] = v
for clave, nombre, gris, hx, bandas in (("cromo", "cromo_objetivos", 0.55, "C3C4C8", CROMO), ("metal", "metal_pintado", 0.42, "ADAEB3", PINTADO),
                                        ("acero", "metal_carro", 0.30, "95969C", CARRO)):
    M[clave] = c.metal(nombre, gris, hx)
    M[clave]["cv_bandas_pos"], M[clave]["cv_bandas_gris"] = bandas
for clave, nombre, hx, tipo in (("grabado_negro", "grabado_negro", "1C1C21", "plano"), ("grabado_blanco", "grabado_blanco", "F1F0EA", "plano"),
                                ("marca", "grabado_marca", "4A3524", "plano"), ("lente", "lente", "16263D", "plano"), ("led", "led", "F6F9FF", "led")):
    M[clave] = c.plano(nombre, hx, tipo)
# costillas antiderrapantes: cv_moleteado (cada cara con su normal, sin partir vértices: pesan la mitad)
for clave, de in (("hule_m", "hule"), ("negro_m", "negro"), ("cresta_m", "negro_gastado")):
    M[clave] = c.toon(M[de].name + "_moleteado", M[de]["cv_hex"], papel=0.0)
    M[clave]["cv_moleteado"], M[clave]["cv_temblor"] = 1, 0.015
M["acero_m"] = c.metal("metal_carro_moleteado", 0.30, "95969C")
M["acero_m"]["cv_bandas_pos"], M["acero_m"]["cv_bandas_gris"], M["acero_m"]["cv_moleteado"] = *CARRO, 1
M["vidrio"] = c.vidrio("vidrio_lente", "E4F1F8")
M["funda"] = c.vidrio("plastico_funda", "EEF1EE")
M["funda"]["cv_opacidad"], M["funda"]["cv_brillo"] = 0.55, 0


# ---------------------------------------------------------------- ayudantes (mm)
def lados(n):
    return n if n <= 16 else max(16, 4 * round(n * REDONDEO / 4))


def marco(origen, eje=Z):
    """+Z local → eje, en `origen` (mm → m)."""
    return c.hacia(eje, Vector(origen) * MM)


def cerrar(nombre, bm, mat, m=None, angulo=40):
    """bmesh en mm → objeto en metros, con aristas duras arriba de `angulo`."""
    bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-4)
    bmesh.ops.scale(bm, vec=(MM,) * 3, verts=bm.verts[:])
    ob = c.malla(nombre, bm, M[mat])
    ob.data.set_sharp_from_angle(angle=rad(angulo))
    if m is not None:
        ob.matrix_world = m
    return ob


def torno(nombre, perfil, n, mat, m=None, angulo=40):
    """Sólido de revolución [(r, h)] sobre +Z local; r = 0 cierra en punta."""
    bm, n = bmesh.new(), lados(n)
    anillos = [[bm.verts.new((r * math.cos(2 * math.pi * k / n), r * math.sin(2 * math.pi * k / n), h)) for k in range(n)] if r > 1e-6
               else [bm.verts.new((0, 0, h))] for r, h in perfil]
    for a, b in zip(anillos, anillos[1:]):
        for k in range(n):
            j = (k + 1) % n
            q = [a[k % len(a)], a[j % len(a)], b[j % len(b)], b[k % len(b)]]
            q = [v for i, v in enumerate(q) if v not in q[:i]]
            if len(q) > 2:
                bm.faces.new(q)
    return cerrar(nombre, bm, mat, m, angulo)


def bloque(nombre, w, d, r, capas, centro, mat, arriba=None, abajo=None):
    """Bloque de esquinas redondas por capas [(inset, z)] de abajo arriba. arriba/abajo: (x, y, radio, lados) de un hoyo de verdad en esa tapa."""
    bm = bmesh.new()
    cx, cy = centro
    anillos = [[Vector((cx + x, cy + y, z)) for x, y in c.rect_redondo(w - 2 * i, d - 2 * i, max(r - i, 0.4), SEG)] for i, z in capas]
    vs = c.loft(bm, anillos, tapa0=abajo is None, tapa1=arriba is None)
    for hoyo, aro, z in ((abajo, vs[0], capas[0][1]), (arriba, vs[-1], capas[-1][1])):
        if hoyo:
            hx, hy, hr, n = hoyo
            n = lados(n)
            boca = [bm.verts.new((hx + hr * math.cos(2 * math.pi * k / n), hy + hr * math.sin(2 * math.pi * k / n), z)) for k in range(n)]
            orilla = [bm.edges.get((aro[k], aro[k - 1])) for k in range(len(aro))]
            bmesh.ops.triangle_fill(bm, use_beauty=True, edges=orilla + [bm.edges.new((boca[k], boca[k - 1])) for k in range(n)])
    return cerrar(nombre, bm, mat)


def caja(nombre, medidas, centro, mat, bisel=0.8):
    o = c.aplicar(c.caja(nombre, [v * MM for v in medidas], [v * MM for v in centro], M[mat], bisel=bisel / min(medidas), seg=1 if NIVEL == "ligera" else 2))
    o.data.set_sharp_from_angle(angle=rad(40))
    return o


def crestas(nombre, n, r, hondo, h0, h1, r_dentro, m, mat="negro_m", cresta="cresta_m", chaflan=0.8):
    """Anillo antiderrapante: n costillas rectas de verdad, las mismas en los tres niveles (con menos se nota el cambio)."""
    bm = bmesh.new()
    paso = 2 * math.pi / n
    col = [(k * paso + f * paso, alto) for k in range(n) for f, alto in ((0.0, 0), (0.36, 0), (0.50, 1), (0.86, 1))]
    aro = lambda ins, h: [bm.verts.new(((r - (0 if a else hondo) - ins) * math.cos(t), (r - (0 if a else hondo) - ins) * math.sin(t), h)) for t, a in col]
    dentro = lambda h: [bm.verts.new((r_dentro * math.cos(t), r_dentro * math.sin(t), h)) for t, _ in col]
    filas = [aro(chaflan, h0), aro(0, h0 + chaflan), aro(0, h1 - chaflan), aro(chaflan, h1)]
    if r_dentro:                                          # sin él, los cantos quedan abiertos: van tapados por otra pieza
        filas = [dentro(h0), *filas, dentro(h1)]
    claras = []
    for i, (a, b) in enumerate(zip(filas, filas[1:])):
        for k in range(len(col)):
            j = (k + 1) % len(col)
            f = bm.faces.new((a[k], a[j], b[j], b[k]))
            if i == (2 if r_dentro else 1) and col[k][1] and col[j][1]:
                claras.append(f)
    for f in claras:
        f.material_index = 1
    ob = cerrar(nombre, bm, mat, m, 180)
    ob.data.materials.append(M[cresta])
    return ob


def letras(cuerpo, alto, mat):
    """Letras planas en el plano XY (metros); las curvas llevan los cortes del nivel."""
    cu = bpy.data.curves.new("t", "FONT")
    cu.body, cu.size, cu.align_x, cu.align_y = cuerpo, alto * MM, "CENTER", "CENTER"
    cu.resolution_u = {"ligera": 2, "alta": 2, "deluxe": 4}[NIVEL]    # con 1, la «O» sale como rombo
    ob = bpy.data.objects.new("txt", cu)
    c.sc.collection.objects.link(ob)
    bpy.context.view_layer.update()
    me = bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    bpy.data.objects.remove(ob)
    me.materials.clear()
    me.materials.append(M[mat])
    return me


def suelto(me):
    ob = bpy.data.objects.new("txt", me)
    c.sc.collection.objects.link(ob)
    return ob


def texto(cuerpo, alto, m, mat):
    """Pintura plana sobre una cara: +Z local de m sale de la cara."""
    me = letras(cuerpo, alto, mat)
    me.transform(m @ Matrix.Translation((0, 0, ALZA * MM)))
    return suelto(me)


def texto_torno(cuerpo, alto, r, dr, phi, h, m, mat):
    """Texto sobre un cono o cilindro de eje +Z local: radio r a la altura h, y dr mm más de radio por mm hacia arriba."""
    me = letras(cuerpo, alto, mat)
    cosa = 1 / math.hypot(1, dr)
    for v in me.vertices:
        x, y = v.co.x / MM, v.co.y / MM * cosa
        rr, a = r + y * dr + ALZA * cosa, rad(phi) + x / r
        v.co = m @ (Vector((rr * math.cos(a), rr * math.sin(a), h + y - ALZA * dr * cosa)) * MM)
    return suelto(me)


def raya_torno(r, phi, ancho, h0, h1, m, mat):
    """Raya pintada a lo largo de un cilindro."""
    d = ancho / 2 / r
    q = [m @ (Vector(((r + ALZA) * math.cos(rad(phi) + s * d), (r + ALZA) * math.sin(rad(phi) + s * d), h)) * MM) for s, h in ((-1, h0), (1, h0), (1, h1), (-1, h1))]
    return c.cuadros("raya", [q], M[mat])


def tornillo(centro, eje, r=2.2, giro=0.0):
    m = marco(centro, eje) @ Matrix.Rotation(rad(giro), 4, "Z")
    h = 0.55 * r + ALZA
    ranura = [m @ (Vector((x * r, y * r, h)) * MM) for x, y in ((-0.72, -0.13), (0.72, -0.13), (0.72, 0.13), (-0.72, 0.13))]
    return [torno("tornillo", [(r, 0), (r, 0.3 * r), (0.76 * r, 0.55 * r), (0, 0.55 * r)], 10 if NIVEL == "ligera" else 12, "acero", m), c.cuadros("ranura", [ranura], M["grabado_negro"])]


def parte(nombre, obs, piv, padre, m=None, **cv):
    """Une las mallas en `estereo_<nombre>` con su pivote (mm). m: orientación del nodo (los que giran sobre un eje inclinado)."""
    ob = c.unir([o for g in obs for o in (g if isinstance(g, list) else [g])], "estereo_" + nombre)
    T = m if m is not None else Matrix.Translation(Vector(piv) * MM)
    ob.data.transform(T.inverted())
    ob.matrix_world = T
    c.parte(ob, "estereo_" + nombre)
    if padre is not None:
        c.colgar_de(ob, padre)
    for k, v in cv.items():
        ob["cv_" + k] = v
    return ob


def en_mesa(nombre, piv, obs):
    return parte(nombre, obs, piv, None)


# ---------------------------------------------------------------- base con pozo de luz, interruptores y pinzas
CX, CY = 0.0, -20.0                                       # eje óptico
Z_B = 42.0                                                # cara de arriba de la base
base = [bloque("base", 160, 200, 17, [(1.6, 6.8), (0.2, 8.2), (0, 10), (0, 37.6), (0.5, 39.6), (1.7, 41.2), (3.6, Z_B)], (0, 0), "crema",
               arriba=(CX, CY, 27.5, 72)),
        bloque("zoclo", 158.4, 198.4, 16.2, [(0, 5.4), (0, 7.4)], (0, 0), "hule")]
base += [torno(f"pata_{k}", [(0, 0), (7.6, 0), (8.6, 1), (9.4, 5.6), (0, 5.6)], 16, "hule", marco((sx * 62, sy * 82, 0)))
         for k, (sx, sy) in enumerate(((-1, -1), (1, -1), (-1, 1), (1, 1)))]
# pozo de la luz de abajo: se ve al levantar la platina
base.append(torno("pozo", [(27.5, Z_B), (27.5, 40.4), (25.5, 32), (24, 30), (0, 30)], 72, "crema", marco((CX, CY, 0))))
base.append(torno("aro_platina", [(30.5, Z_B - 0.2), (30.5, 43.2), (31.2, 43.8), (33.4, 43.8), (34.2, 43), (34.2, Z_B - 0.2)], 72, "negro", marco((CX, CY, 0))))
# atrás: tapa de las tres pilas AA y la entrada del adaptador
base += [caja("tapa_pilas", (62, 2.4, 20), (-22, 100.8, 23), "crema", 0.7), tornillo((-47, 102, 23), Y, 2.2, 20), tornillo((3, 102, 23), Y, 2.2, -35)]
base.append(torno("entrada", [(5.6, 0), (5.6, 1.2), (5, 1.8), (3.2, 1.8), (3.2, 0.2), (0, 0.2)], 28, "negro", marco((48, 100, 22), Y)))
base.append(torno("entrada_punta", [(0, 0.2), (0.9, 0.2), (0.9, 1.5), (0, 1.7)], 12, "acero", marco((48, 100, 22), Y)))
frente = lambda x, z, y=-100.0: Matrix.Translation(Vector((x, y, z)) * MM) @ c.FRENTE
for x, letrero in ((38, "LUZ ARRIBA"), (-38, "LUZ ABAJO")):
    base += [caja("marco_int", (20, 1.6, 15), (x, -100.2, 21), "negro", 0.6), texto(letrero, 5.6, frente(x, 32.6), "grabado_negro")]
base.append(texto("amoxtli", 7.6, frente(0, 20.5), "marca"))
base = parte("base", base, (0, 0, 0), None)
c.gastar(base, regla=lambda p, n: p.z > 0.0375 and 0.15 < n.z < 0.97)

placa = parte("platina", [torno("placa", [(30, Z_B + 1.4), (30, Z_B + 2.1), (29.5, Z_B + 2.6), (0, Z_B + 2.6)], 72, "placa", marco((CX, CY, 0))),
                          torno("placa_n", [(0, Z_B), (29.5, Z_B), (30, Z_B + 0.5), (30, Z_B + 1.4)], 72, "placa_negra", marco((CX, CY, 0)))],
              (CX, CY, Z_B), base)
luz_abajo = parte("luz_abajo", [torno("led_abajo", [(9, 30.1), (9, 31.6), (8, 33), (5, 34.4), (0, 35)], 40, "led", marco((CX, CY, 0)))], (CX, CY, Z_B), base)


def pinza(lado):
    """Poste con perilla que la aprieta y lengüeta de resorte que baja hasta la platina."""
    s = -1 if lado == "izq" else 1
    px, py = s * 42.0, 4.0
    d = (Vector((s * 20, CY - 2, 0)) - Vector((px, py, 0))).normalized()
    ruta = c.catmull([Vector((px, py, z)) * MM + d * (u * MM) for u, z in ((-5, 48.4), (6, 48.5), (20, 47.2), (30, 45.3), (33, 45.25), (37, 46.8))],
                     {"ligera": 2, "alta": 4, "deluxe": 7}[NIVEL])
    n = len(ruta) - 1
    anillos = []
    for i, p in enumerate(ruta):
        t = (ruta[min(i + 1, n)] - ruta[max(i - 1, 0)]).normalized()
        u = t.cross(Z).normalized()
        w, v = (3.4 - 1.3 * i / n) * MM, u.cross(t).normalized() * 0.35 * MM
        anillos.append([p + u * w + v, p - u * w + v, p - u * w - v, p + u * w - v])
    bm = bmesh.new()
    c.loft(bm, anillos)
    hoja = c.malla("pinza_hoja", bm, M["varilla"])
    hoja.data.set_sharp_from_angle(angle=rad(40))
    m = marco((px, py, 0))
    poste = torno("pinza_poste", [(5, Z_B - 0.1), (5, Z_B + 0.8), (3.2, Z_B + 1.4), (3.2, 51), (0, 51)], 24, "metal", m)
    perilla = crestas("pinza_perilla", 16, 4.8, 0.4, 49.2, 54, 2.0, m, "acero_m", "acero_m", 0.4)
    tapa = torno("pinza_tapa", [(2.6, 53.9), (2.4, 54.5), (0, 54.8)], 20, "acero", m)
    return parte(f"pinza_{lado}", [poste, hoja, perilla, tapa], (px, py, Z_B), base)


pinza("izq")
pinza("der")


def interruptor(nombre, x):
    """Tecla de balancín: apagada, con la mitad de arriba salida. La página la mete 1.2 mm al prender."""
    lado = [(0.4, -5), (-1.1, -5), (-1.5, -0.4), (-3.5, 5), (0.4, 5)]
    bm = bmesh.new()
    c.loft(bm, [[Vector((x + sx * 7.2, -101.6 + y, 21 + z)) for y, z in lado] for sx in (-1, 1)])
    tecla = cerrar("tecla", bm, "coral", None, 20)
    bisel = tecla.modifiers.new("bisel", "BEVEL")
    bisel.width, bisel.segments, bisel.limit_method, bisel.angle_limit = 0.5 * MM, 2, "ANGLE", rad(50)
    marcas = []
    for cuerpo, a, b in (("O", lado[1], lado[2]), ("I", lado[2], lado[3])):
        t = Vector((0, b[0] - a[0], b[1] - a[1])).normalized()
        m = Matrix((X, t, X.cross(t))).transposed().to_4x4()
        m.translation = Vector((x, -101.6 + (a[0] + b[0]) / 2, 21 + (a[1] + b[1]) / 2)) * MM
        marcas.append(texto(cuerpo, 3.2, m, "grabado_blanco"))
    return parte(f"interruptor_{nombre}", [tecla, *marcas], (x, -101.6, 21), base)


interruptor("arriba", 38.0)
interruptor("abajo", -38.0)

# ---------------------------------------------------------------- columna y bloque de enfoque
Y_C, R_C, Z_S = 72.0, 11.0, 168.0
m = marco((0, Y_C, 0))
col = [torno("tubo_columna", [(R_C, Z_B), (R_C, 260)], 48, "varilla", m),
       torno("tapa_columna", [(R_C, 258), (R_C + 0.8, 258), (R_C + 0.8, 262.4), (R_C - 0.4, 264), (0, 264.4)], 48, "negro", m),
       torno("brida", [(20, Z_B - 0.1), (20, 44.6), (19, 45.8), (13.6, 46.4), (12.8, 47.6), (12.8, 52), (12, 52.8), (R_C, 52.8)], 48, "crema", m)]
for k in range(3):
    a = rad(30 + 120 * k)
    col.append(tornillo((16.4 * math.cos(a), Y_C + 16.4 * math.sin(a), 46.0), Z, 1.8, 40 * k))
columna = parte("columna", col, (0, Y_C, Z_B), base)

agujero = (0, Y_C, R_C + 0.25, 48)
sop = [bloque("bloque", 46, 52, 7, [(1.8, 137), (0.5, 137.6), (0, 139), (0, 196), (0.6, 197.8), (2, 199)], (0, 62), "crema", arriba=agujero, abajo=agujero),
       torno("bloque_boca", [(R_C + 0.25, 137), (R_C + 0.25, 199)], 48, "negro", m),
       c.cuadros("ranura", [[Vector((x, 88 + ALZA, z)) * MM for x, z in ((0.7, 138.5), (-0.7, 138.5), (-0.7, 197.5), (0.7, 197.5))]], M["grabado_negro"]),
       # cola de milano: fondo y dos rieles; la cremallera corre en medio
       caja("guia", (27, 3.4, 70), (0, 35, 164), "negro", 0.6)]
sop += [caja("riel", (6, 5.4, 70), (s * 10.2, 31, 164), "negro", 0.8) for s in (-1, 1)]
sop += [tornillo((s * 16, 43, 199), Z, 2.2, 40 - 60 * (s > 0)) for s in (-1, 1)]
soporte = parte("soporte", sop, (0, 62, Z_S), columna)
c.gastar(soporte, regla=lambda p, n: p.z > 0.0275 and 0.15 < n.z < 0.97)


def perilla_eje(nombre, piv, eje, r, largo, n, padre, vastago=3.0, hondo=1.1):
    """Perilla de apriete con vástago; gira en su +Z local."""
    m = marco(piv, eje)
    obs = [torno("vastago", [(vastago, -1), (vastago, 2.2)], 20, "acero", m), crestas("cuerpo", n, r, hondo, 2, largo, 1.5, m),
           torno("tapa", [(r * 0.62, largo - 0.1), (r * 0.58, largo + 0.5), (0, largo + 0.8)], 28, "cresta_m", m)]
    return parte(nombre, obs, piv, padre, m)


perilla_eje("tornillo_columna", (0, 88, 180), Y, 9, 14, 12, soporte)      # atrás, como dice la ficha de «Conocer»: aprieta el bloque en la columna

for lado, s in (("izq", -1), ("der", 1)):                 # enfoque: 18 mm de altura por vuelta (los de la página, verificar)
    m = marco((0, 42, 162), X * s)
    parte(f"perilla_{lado}", [torno("eje", [(4, 22.8), (4, 25)], 24, "acero", m), crestas("perilla", 30, 18, 1.3, 24.5, 37.7, 11.6, m, "hule_m", chaflan=1.4),
                              torno("disco", [(11.8, 37.0), (11.8, 38), (11.2, 38.4), (0, 38.4)], 48, "metal", m)],
          (s * 31.1, 42, 162), soporte, avance_por_vuelta=0.018)

# ---------------------------------------------------------------- cabezal: anillo, brazo y cremallera (sube y baja)
Z_A = 128.0
m = marco((CX, CY, 0))
cab = [torno("anillo", [(32, 118), (35.8, 118), (37, 119.2), (37, 136.6), (35.8, 138), (32, 138), (32, 118)], 80, "crema", m),
       caja("brazo", (22, 14.6, 20), (0, 18.9, 128.6), "crema", 1.6)]
bm = bmesh.new()                                          # cremallera: dientes de 1.5 mm hacia el piñón (12 dientes = una vuelta)
perfil, z = [(26, 200), (26, 116), (30, 116)], 116.0
while z < 199.9:
    perfil += [(30, z + 0.25), (32, z + 0.6), (32, z + 1.0), (30, z + 1.35)]
    z += 1.5
perfil.append((30, 200))
caras = [[bm.verts.new((x, y, zz)) for y, zz in perfil] for x in (-5, 5)]
for k in range(len(perfil)):
    j = (k + 1) % len(perfil)
    bm.faces.new((caras[0][k], caras[0][j], caras[1][j], caras[1][k]))
for v in caras:
    bmesh.ops.triangle_fill(bm, use_beauty=True, edges=[bm.edges.get((v[k], v[k - 1])) for k in range(len(v))])
cab.append(cerrar("cremallera", bm, "acero_m", None, 180))
AZ = -52.0                                                # el número del aumento se lee a la derecha de la lámpara, no detrás
cab.append(raya_torno(37, AZ, 0.9, 119.4, 123.4, m, "grabado_negro"))
cabezal = parte("cabezal", cab, (CX, CY, Z_A), soporte, recorrido_alto=0.0246, recorrido_bajo=-0.0254)
c.gastar(cabezal, regla=lambda p, n: p.z > 0.008 and 0.15 < n.z < 0.97)
perilla_eje("tornillo_cabezal", (37, CY, Z_A), X, 7, 12.5, 10, cabezal, 2.6, 0.9)

# lámpara de arriba: apunta al centro de la platina
L = Vector((0, -68, 112))
d = (Vector((CX, CY, Z_B + 2)) - L).normalized()
m = marco(L, d)
parte("luz_arriba", [torno("lampara", [(0, -15), (5.4, -15), (6.6, -13.8), (6.6, -11), (8.6, -10), (9, -9), (9, -6.4), (8.1, -5.8), (8.1, -4.4), (9, -4),
                                       (9, 8.2), (8.4, 9), (7.2, 9), (7.2, 7.2)], 40, "negro", m),
                     torno("lampara_aro", [(7.2, 8.6), (7.2, 9.5), (8.3, 9.5), (8.7, 9)], 40, "cromo", m),
                     torno("lampara_led", [(7.2, 7.4), (4.5, 8.5), (0, 9)], 32, "led", m),
                     caja("lampara_brazo", (12, 13, 7), (0, -62.6, 122), "crema", 1.4), tornillo((0, -64, 125.5), Z, 2.0, 25)], L, cabezal)

# ---------------------------------------------------------------- cabeza y selector de objetivos
m = marco((CX, CY, 0))
cabz = [torno("cuello", [(31.4, 117), (31.4, 144.4)], 80, "crema", m),
        bloque("cabeza", 88, 64, 16, [(2, 144), (0.4, 144.8), (0, 146), (0, 150), (0.7, 151.4), (3.4, 152.4), (4, 153.4), (4, 174.4), (4.6, 176.6), (6.4, 178)],
               (0, -16), "crema"),
        texto("20X · 40X", 6.2, frente(0, 163.4, -44), "grabado_negro")]
cabz += [tornillo((s * 25, 12, 164), Y, 2.2, 10 + 45 * (s > 0)) for s in (-1, 1)] + [tornillo((s * 40, y, 164), X * s, 2.2, 25 + y) for s in (-1, 1) for y in (-28, -4)]
cabeza = parte("cabeza", cabz, (CX, CY, Z_A), cabezal)
c.gastar(cabeza, regla=lambda p, n: p.z > 0.046 and 0.15 < n.z < 0.97 or 0.022 < p.z < 0.0246 and 0.15 < n.z < 0.97)

CONO = (29.4, 105.0, 4.4 / 8.6)                           # radio y altura a media etiqueta, y pendiente
sel = [torno("tambor", [(30.8, 116.8), (30.8, 116), (30.8, 109.6), (31.6, 109.4), (27.2, 100.8), (26, 100), (0, 100)], 80, "negro", m),
       crestas("antiderrapante", 36, 33, 0.9, 110, 116.8, None, m, "hule_m")]
for cuerpo, giro in (("2X", 0), ("4X", -90)):             # la página gira +90° entre los dos
    sel.append(texto_torno(cuerpo, 6.4, *(CONO[0], CONO[2]), AZ + giro, CONO[1], m, "grabado_blanco"))
for k in range(4):                                        # dos pares: 2× en X, 4× en Y
    a = rad(90 * k)
    ml = marco((CX + 11 * math.cos(a), CY + 11 * math.sin(a), 100), -Z)
    r = 5.6 if k % 2 == 0 else 4.4
    sel += [torno("aro_lente", [(r + 1.2, 0), (r + 1.2, 0.5), (r + 0.8, 0.9), (r, 0.9), (r, 0.1)], 20, "cromo", ml), torno("lente", [(r, 0.2), (r * 0.6, 0.6), (0, 0.75)], 20, "lente", ml)]
selector = parte("selector", sel, (CX, CY, 116), cabeza, giro_4x=math.pi / 2)

# ---------------------------------------------------------------- tubos a 45°, oculares, gomas y prisioneros
DIR, ALTO = Vector((0, -1, 1)).normalized(), Vector((0, 1, 1)).normalized()     # hacia los ojos; lado de arriba del tubo
S_OC = 58.0                                               # del arranque del tubo al ocular (pivotes de la página)
GIRO_MAX = 0.1486                                         # portaprismas a 75 mm entre ojos (anguloTubo de estereo.js)


def tubo(lado):
    s = -1 if lado == "izq" else 1
    a = Vector((s * 27.5, CY - 20, Z_A + 46))
    m = Matrix((X, ALTO, DIR)).transposed().to_4x4()       # +X, +Y = lado de arriba, +Z = hacia los ojos
    m.translation = a * MM
    n = lados(56)
    ang = [2 * math.pi * k / n for k in range(n)]
    pie = lambda z, q: [Vector((s * 19.5 + 16.4 * q * math.cos(t), -17 + 20 * q * math.sin(t), z)) for t in ang]
    aro = lambda h, r: [a + DIR * h + X * (r * math.cos(t)) + ALTO * (r * math.sin(t)) for t in ang]
    medio = [(p * 0.45 + q * 0.55) for p, q in zip(pie(180, 1), aro(22, 21))]
    bm = bmesh.new()
    c.loft(bm, [pie(178.05, 1), pie(180, 1), medio, aro(22, 21), aro(42, 21), aro(42.8, 20.4)], tapa0=True, tapa1=True)
    obs = [cerrar("porta", bm, "crema"),
           torno("tapa_tubo", [(20, 42.7), (21.2, 43.1), (21.7, 43.7), (21.7, 45.3), (21, 46), (14.8, 46)], 56, "crema", m),
           torno("manga", [(15, 45.9), (15, 57.2), (14.4, 57.9), (0, 57.9)], 48, "negro", m),
           torno("filete", [(15, 46.6), (15.5, 46.8), (15.5, 47.8), (15, 48)], 48, "cromo", m)]
    for k in range(3):
        t = rad(90 + 120 * k)
        obs.append(tornillo(a + DIR * 46 + X * (18.2 * math.cos(t)) + ALTO * (18.2 * math.sin(t)), DIR, 1.7, 50 * k))
    if lado == "izq":                                      # escala de dioptrías: cinco rayas, la del cero más larga
        obs += [raya_torno(15, -100 + 12 * k, 0.7, 57 - (5.4 if k == 0 else 3.4), 57, m, "grabado_blanco") for k in range(-2, 3)]
        obs += [texto_torno(t_, 4.4, 15, 0, -100 + f, 54.8, m, "grabado_blanco") for t_, f in (("−", -38), ("+", 38))]
    t = parte(f"tubo_{lado}", obs, (s * 11, CY + 6, Z_A + 50), cabeza, giro_max=GIRO_MAX)
    piv = Vector((s * 11, CY + 6, Z_A + 50))               # solo el filo de la tapa, no la espalda del tubo
    c.gastar(t, regla=lambda p, n: 0.15 < n.dot(DIR) < 0.97 and (p / MM + piv - a).dot(DIR) > 42)

    b = a + DIR * S_OC
    oc = parte(f"ocular_{lado}", [torno("ocular", [(0, 58), (14, 58), (14, 70), (15.6, 71), (16.4, 72), (16.4, 85.6), (15.4, 86.6), (12, 86.6), (11.6, 86), (11.6, 83)], 56, "negro", m),
                                  torno("ocular_fondo", [(11.6, 83.2), (6, 83.8), (0, 84)], 40, "lente", m),
                                  torno("ocular_vidrio", [(11.6, 84.2), (8, 85), (4, 85.4), (0, 85.6)], 40, "vidrio", m),
                                  texto_torno("WF10X/20", 4.0, 16.4, 0, -52, 78.6, m, "grabado_blanco")], b, t)
    goma = Matrix(m)
    goma.translation = (a + DIR * 86.8) * MM
    parte(f"copa_{lado}", [torno("copa", [(14, 86.8), (16.8, 86.8), (17.3, 87.6), (17.3, 93.4), (16.6, 95.8), (15.4, 96.6), (14.3, 96), (13.9, 91), (14, 86.8)], 56, "hule", m)],
          b, oc, goma)
    fi = rad(-8 if s > 0 else 188)                         # prisionero hexagonal que detiene el ocular: por fuera, donde entra la llave
    n_ = X * math.cos(fi) + ALTO * math.sin(fi)
    p = a + DIR * 53 + n_ * 15
    mp = marco(p, n_)
    parte(f"prisionero_{lado}", [torno("prisionero", [(2.3, -0.4), (2.3, 1.1), (1.9, 1.5), (1.2, 1.5), (1.2, 0.5), (0, 0.5)], 24, "acero", mp),
                                 torno("prisionero_hex", [(1.15, 0.62), (0, 0.62)], 6, "grabado_negro", mp)], p, t, mp)
    if lado == "izq":
        q = b + DIR * 4.5
        # estriado con la raya del cero; la página lo gira ±150° sobre el eje del ocular
        parte("anillo_dioptrias", [crestas("dioptrias", 32, 17.8, 0.9, 58.6, 66.4, 14.2, m), raya_torno(17.8, -100, 1.3, 59.5, 65.5, m, "grabado_blanco")], q, oc,
              giro_max=2.6)


tubo("izq")
tubo("der")

# ---------------------------------------------------------------- en la mesa: segunda platina, tapa de los objetivos y funda
P = (128, -55, 0)
en_mesa("placa_cristal", P, [torno("opalino", [(29.5, 2.6), (0, 2.6)], 72, "opalino", marco(P)), torno("opalino_abajo", [(0, 0), (29.5, 0)], 72, "opalino", marco(P)),
                             torno("canto", [(29.5, 0), (30, 0.5), (30, 2.1), (29.5, 2.6)], 72, "canto", marco(P))])
P = (128, 24, 0)
en_mesa("tapa_objetivos", P, [torno("tapa_obj", [(31.8, 0), (31.8, 10), (0, 10)], 32, "negro", marco(P)),   # boca abajo, como se deja en la mesa
                              crestas("tapa_estrias", 36, 34, 0.8, 0, 9, None, marco(P), "hule_m"),
                              torno("tapa_cara", [(33, 8.9), (32, 11), (30.5, 11.6), (0, 11.6)], 64, "negro", marco(P))])


def funda():
    """Dos mallas en un nodo, como en el microscopio: funda_puesta y funda_doblada (se ve una u otra)."""
    nodo = bpy.data.objects.new("estereo_funda", None)
    c.sc.collection.objects.link(nodo)
    nodo["cv_puesta"], nodo["cv_quitada"] = "funda_puesta", "funda_doblada"
    # (z, centro y, semieje x, semieje y): cubre la base, los oculares al frente y la columna atrás
    perfil = [(1, 0, 114, 132), (50, 0, 110, 130), (140, -10, 74, 120), (215, -20, 63, 119), (252, -20, 57, 112), (268, -14, 42, 96), (275, -10, 22, 60), (277, -10, 0.5, 0.5)]
    n, filas, bm = lados(72), [], bmesh.new()
    for a, b in zip(perfil, perfil[1:] + [None]):
        pasos = 1 if b is None else {"ligera": 2, "alta": 4, "deluxe": 6}[NIVEL] if b[0] - a[0] > 30 else 2
        for i in range(pasos):
            z, cy, rx, ry = [u + (v - u) * i / pasos for u, v in zip(a, b)] if b else a
            cae = max(0.0, 1 - z / 260)                    # los pliegues se abren hacia abajo
            fila = []
            for k in range(n):
                t = 2 * math.pi * k / n
                co, si = (math.copysign(abs(f) ** 0.6, f) for f in (math.cos(t), math.sin(t)))
                g = 1 + (0.012 + 0.06 * cae) * math.sin(9 * t + 1.7 * math.sin(3 * t) + 0.01 * z)
                fila.append(Vector((rx * g * co, cy + ry * g * si, z + (2.5 * (1 + math.sin(5 * t + 0.8)) if z < 5 else 0))))
            filas.append(fila)
    c.loft(bm, filas, False, True)
    puesta = cerrar("funda_puesta", bm, "funda", None, 180)
    bm, n = bmesh.new(), lados(56)
    for esc, dx, dy, giro, z0, fa in ((1.0, 0, 0, 0.0, 0.0, 0.7), (0.9, 4, -3, 0.07, 2.2, 2.1), (0.78, -3, 4, -0.05, 4.4, 4.0)):    # tres dobleces
        filas = []
        for q in (1.0, 1.0, 0.94, 0.7, 0.35)[:4 if NIVEL == "ligera" else 5]:
            fila = []
            for k in range(n):
                t = 2 * math.pi * k / n
                f = esc * q * (1 + 0.05 * math.sin(3 * t + fa) + 0.03 * math.sin(7 * t + 2 * fa))
                x, y = (e * f * math.copysign(abs(v) ** 0.62, v) for e, v in ((68, math.cos(t)), (50, math.sin(t))))
                h = z0 + (0 if not filas else 2.0 * (1 - q ** 6) ** 0.5 + 0.4 + 0.5 * math.sin(0.21 * x + 0.13 * y + fa) * (1 - q))
                fila.append(Vector((x * math.cos(giro) - y * math.sin(giro) + dx, x * math.sin(giro) + y * math.cos(giro) + dy, h)))
            filas.append(fila)
        c.loft(bm, filas)
    doblada = cerrar("funda_doblada", bm, "funda_doblada", Matrix.Translation(Vector((-172, 0, 0)) * MM) @ Matrix.Rotation(rad(80), 4, "Z"), 60)
    for o in (puesta, doblada):
        c.colgar_de(o, nodo)
    return nodo


nodo_funda = funda()
print("FUNDA", end=" ")                                # puesta, no la atraviesa ninguna pieza (la que está doblada va aparte)
c.choques([o for o in c.PARTES.values() if "placa_cristal" not in o.name and "tapa_obj" not in o.name] + [bpy.data.objects["funda_puesta"]],
          {(a.name, b.name) for a in c.PARTES.values() for b in c.PARTES.values()})

# ---------------------------------------------------------------- revisar y exportar
P = c.PARTES
# lo que va metido o apoyado a propósito
JUNTOS = {(f"estereo_{a}", f"estereo_{b}") for a, b in (l.split("+") for l in (
    "base+columna base+pinza_izq base+pinza_der base+platina cabezal+luz_arriba cabezal+tornillo_cabezal soporte+tornillo_columna perilla_izq+soporte "
    "perilla_der+soporte prisionero_izq+tubo_izq prisionero_der+tubo_der").split())}
for altura, giro in ((0.0, 0.0), (0.0246, GIRO_MAX), (-0.0254, GIRO_MAX)):      # a media altura y en los topes de la página
    P["estereo_cabezal"].location.z += altura
    P["estereo_tubo_der"].rotation_euler.z, P["estereo_tubo_izq"].rotation_euler.z = giro, -giro
    print("POSE", altura, giro)
    c.choques(list(P.values()), JUNTOS)
    P["estereo_cabezal"].location.z -= altura
P["estereo_tubo_der"].rotation_euler.z = P["estereo_tubo_izq"].rotation_euler.z = 0
VIEJOS = ("base platina luz_abajo pinza_izq pinza_der interruptor_arriba interruptor_abajo columna soporte perilla_izq perilla_der cabezal luz_arriba cabeza "
          "selector tubo_izq tubo_der ocular_izq ocular_der anillo_dioptrias").split()
assert all("estereo_" + n in P for n in VIEJOS), "falta un nodo de la página"
raiz = bpy.data.objects.new("estereoscopio", None)
c.sc.collection.objects.link(raiz)
for o in [*P.values(), nodo_funda]:
    if o.parent is None:
        c.colgar_de(o, raiz)
bpy.context.view_layer.update()
for o in P.values():                                      # giros limpios: los pivotes de la página van sin rotación
    if o.matrix_parent_inverse != Matrix.Identity(4):
        local = o.matrix_local.copy()
        o.matrix_parent_inverse = Matrix.Identity(4)
        o.matrix_local = local
cuenta = c.revision.contar(list(P.values()))
cuenta["objetos"] = len(P)
c.informe(cuenta, list(P.values()))
c.exportar_glb(raiz, ARGS[0])
bpy.ops.wm.save_as_mainfile(filepath=ARGS[1])
