"""
mesa-detalle.py — Versión de cerca (LOD) de la mesa del rincón (Taller Códice Vivo, lote 2.5 «detalle de la mesa»).

Solo la pieza (para revisarla):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/mesa-detalle.py
La salida la hace rincon.py (malla Detalle_malla → mesa-detalle.glb + mesa-detalle-luz.webp de 2048), horneada con
la MISMA luz del garaje. Arma la escena «Taller_mesa_detalle»; no toca otras escenas.

Misma mesa y lámpara que rincon-mesa.glb (se arman con mesa.py y lampara-colgante.py, en MESA, sin mover nada: se
cambia una por otra sin salto; ancla_diorama queda en el mismo lugar). Encima, el detalle de cerca:
  · Metal: esmalte gastado (acero a la vista) en las aristas de las patas donde se patea (abajo), en el travesaño
    del frente donde se apoyan los pies y en el labio de la pantalla de la lámpara (con despostilladas).
  · Madera: veta más rica, tablas, cantos gastados más claros y tres marcas viejas (anillo de taza, rayón, mancha
    de tinta). No es geometría: rincon.py las hornea en el pase de variación (MARCAS, DESGASTE de este archivo).
  · Sobre la mesa, en la mitad libre (lejos del tapete y del diorama): libreta cerrada con liga, lápiz de
    carpintero, regla metálica con sus marcas y una lata con lápices.
  · Piso cercano: parche de concreto 1 mm arriba de la losa que se desvanece en sus orillas (alfa por vértice),
    para que la sombra nítida de la mesa no tenga costura con el piso del garaje.
"""
import bpy, os, sys, runpy, importlib
from math import radians, cos, sin, pi
from mathutils import Matrix, Vector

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

MESA = E.MESA                      # = rincon.MESA (centro de la mesa, Blender)
H = 0.95                           # cubierta (mesa.H, lote 2.7)
MEDIA = (1.2, 0.625)               # medio largo y medio ancho de la cubierta (mesa.L / 2, mesa.A / 2)
K = E.JUGUETE                      # objetos de la mesa al 130 %
PISO = (1.7, 1.1, 0.45, 0.001)     # parche: medio largo, medio ancho, franja de desvanecido, altura sobre la losa
GRUPO_PISO = 5                     # atributo «grupo» del parche (rincon.py lo separa después de hornear)
# Marcas viejas en la cubierta (coordenadas locales de la mesa: x a lo largo, y hacia el fondo; frente = y < 0).
MARCAS = {
    "taza": {"c": (-0.18, -0.41), "r": 0.05, "ancho": 0.005, "color": (0.80, 0.75, 0.70)},
    "rayon": {"p0": (0.05, -0.51), "p1": (0.38, -0.46), "ancho": 0.0026, "aclara": 1.13},
    "tinta": {"c": (-0.33, 0.42), "r": 0.03, "gota": ((-0.29, 0.39), 0.009), "color": (0.42, 0.47, 0.66)},
}
DESGASTE = {"canto": 0.045, "aclara": 1.12, "frente": 1.0, "fondo": 0.45}   # cantos gastados (más claros)
TABLAS = 0.25                      # ancho de las tablas de la cubierta (a lo largo de x)
TRAV = (-0.495, 0.135, 0.205)      # travesaño bajo del frente: y local, z de abajo, z de arriba (mesa.py)
CORTE_PATA = 0.15                  # aristas gastadas de las patas: debajo de este corte


def _transformar(ob, giro_z, pos):
    """Objeto armado a escala real en el origen → agrandado K, girado y puesto en pos."""
    ob.data.transform(Matrix.Translation(Vector(pos)) @ Matrix.Rotation(radians(giro_z), 4, "Z") @ Matrix.Scale(K, 4))
    return ob


def _local(x, y):
    return MESA[0] + x, MESA[1] + y


def _recolor(ob, caras, color):
    me = ob.data
    if color not in [m.name for m in me.materials]:
        me.materials.append(comun.material(color))
    i = [m.name for m in me.materials].index(color)
    for p in caras:
        me.polygons[p].material_index = i


def desgaste_metal(mesa):
    """Aristas de las patas (abajo, donde se patea) y travesaño del frente (donde se apoyan los pies)."""
    import bmesh
    me = mesa.data
    bm = bmesh.new()
    bm.from_mesh(me)
    # Corte horizontal de las patas a 13 cm: las aristas de abajo se pintan aparte (no cambia la forma).
    bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, CORTE_PATA), plane_no=(0, 0, 1))
    # Travesaño bajo del frente (y ≈ −0.42 local, z 0.14-0.18): cortes en x para dos tramos gastados.
    trav = [f for f in bm.faces if TRAV[1] < f.calc_center_median().z < TRAV[2] and
            abs(f.calc_center_median().y - (MESA[1] + TRAV[0])) < 0.04]
    for x in (-0.41, -0.14, 0.17, 0.46):
        g = list({e for f in trav for e in f.edges}) + trav + list({v for f in trav for v in f.verts})
        r = bmesh.ops.bisect_plane(bm, geom=g, plane_co=(MESA[0] + x, 0, 0), plane_no=(1, 0, 0))
        trav = [f for f in bm.faces if TRAV[1] < f.calc_center_median().z < TRAV[2] and
                abs(f.calc_center_median().y - (MESA[1] + TRAV[0])) < 0.04]
    bm.to_mesh(me)
    bm.free()
    me.update()
    gastar = []
    for p in me.polygons:
        c, n = p.center, p.normal
        nombre = me.materials[p.material_index].name
        if nombre != "metal_oscuro":
            continue
        diag = abs(n.x) > 0.3 and abs(n.y) > 0.3 and abs(n.z) < 0.4          # bisel vertical de la pata
        if diag and c.z < CORTE_PATA:
            gastar.append(p.index)
        x = c.x - MESA[0]
        en_tramo = (-0.41 < x < -0.14) or (0.17 < x < 0.46)
        if en_tramo and TRAV[1] < c.z < TRAV[2] and abs(c.y - (MESA[1] + TRAV[0])) < 0.04 and n.z > 0.3 and n.y < -0.2:
            gastar.append(p.index)                                           # arista de arriba y del frente
    _recolor(mesa, gastar, "acero_gastado")
    return len(gastar)


def labio_gastado(lamp, col, g_lamp):
    """Cambia el labio de 24 lados de la pantalla por uno de 72 con despostilladas (acero a la vista)."""
    import bmesh
    me = lamp.data
    zb, rb = g_lamp["Z_BOCA"], g_lamp["R_BOCA"]
    bm = bmesh.new()
    bm.from_mesh(me)
    rl = rb + g_lamp["LABIO"]
    lab = [f for f in bm.faces if zb - 0.0085 < f.calc_center_median().z < zb + 0.0035 and
           abs((f.calc_center_median().xy - Vector(MESA)).length - rl) < 0.0015]
    bmesh.ops.delete(bm, geom=lab, context="FACES")
    bm.to_mesh(me)
    bm.free()
    P = comun.Pieza()
    n = 72
    chips = {4, 5, 23, 32, 33, 52, 66}       # despostilladas: pocas y sueltas (2 cm cada una)
    tmp = bmesh.new()
    r = rl
    a0 = [tmp.verts.new((MESA[0] + r * cos(2 * pi * k / n), MESA[1] + r * sin(2 * pi * k / n), zb - 0.008)) for k in range(n)]
    a1 = [tmp.verts.new((MESA[0] + r * cos(2 * pi * k / n), MESA[1] + r * sin(2 * pi * k / n), zb + 0.003)) for k in range(n)]
    for k in range(n):
        f = tmp.faces.new((a0[k], a0[(k + 1) % n], a1[(k + 1) % n], a1[k]))
        f.material_index = P.mi("acero_gastado" if k in chips else "esmalte")
        f.smooth = True
    P._agregar(tmp)
    # Despostilladas sobre el cono, justo arriba del labio (calcomanías de 0.6 mm sobre la lámina).
    h, r0, r1 = g_lamp["Z_CIMA"] - zb, rb, g_lamp["R_CIMA"]
    for a, alto, ancho in ((0.36, 0.007, 0.009), (2.9, 0.005, 0.006), (4.6, 0.008, 0.011)):
        tmp = bmesh.new()
        vs = []
        for t, s in ((0, -1), (0, 1), (1, 0.4), (1, -0.6)):
            z = zb + 0.002 + t * alto
            rr = r0 + (r1 - r0) * (z - zb) / h + 0.0006
            aa = a + s * ancho / 2 / rr
            vs.append(tmp.verts.new((MESA[0] + rr * cos(aa), MESA[1] + rr * sin(aa), z)))
        f = tmp.faces.new(vs)
        f.normal_update()
        if f.normal.dot(Vector((cos(a), sin(a), 0))) < 0:
            f.normal_flip()
        f.material_index = P.mi("acero_gastado")
        P._agregar(tmp)
    return P.objeto("Labio", col)


def libreta(col):
    P = comun.Pieza()
    l, a = 0.21, 0.148
    P.caja((0, 0, 0.00075), (l, a, 0.0015), "manta", bisel=0.0006, sin_abajo=True)            # tapa de abajo
    P.caja((-0.002, 0, 0.0075), (l - 0.008, a - 0.006, 0.0105), "crema", bisel=0.0008)       # hojas
    P.caja((0, 0, 0.01375), (l, a, 0.0015), "manta", bisel=0.0006)                            # tapa de arriba
    P.caja((-l / 2 + 0.006, 0, 0.0075), (0.012, a, 0.0135), "manta", bisel=0.002)             # lomo
    P.caja((l / 2 - 0.028, 0, 0.0075), (0.005, a + 0.002, 0.0155), "tinta", bisel=0.0012)     # liga
    return _transformar(P.objeto("Libreta", col), 6, (*_local(-0.64, 0.11), H))


def lapiz_carpintero(col):
    P = comun.Pieza()
    L = 0.175
    P.caja((0, 0, 0.0035), (L, 0.012, 0.007), "caja_herr", bisel=0.0018)
    P.tronco((L / 2, 0, 0.0035), 0.0045, 0.0018, 0.022, 6, "madera_bisel", tapa0=False, tapa1=True, eje="X")
    P.caja((L / 2 + 0.024, 0, 0.0035), (0.004, 0.003, 0.0016), "tinta")                       # mina plana
    return _transformar(P.objeto("Lapiz", col), 96, (*_local(-0.44, 0.08), H))


def regla(col):
    P = comun.Pieza()
    L, A, G = 0.30, 0.025, 0.0012
    P.caja((0, 0, G / 2), (L, A, G), "lamina", bisel=0.0004, sin_abajo=True)
    for k in range(0, 30):                       # marcas cada cm (calcas: toman la luz de la regla)
        x = -L / 2 + 0.008 + k * 0.0095
        largo = 0.011 if k % 10 == 0 else (0.007 if k % 5 == 0 else 0.004)
        P.caja((x, -A / 2 + 0.001 + largo / 2, G + 0.0001), (0.0006, largo, 0.0002), "regla_marca")
    return _transformar(P.objeto("Regla", col), -3, (*_local(-0.72, -0.39), H))


def lata(col):
    P = comun.Pieza()
    r, h = 0.038, 0.105
    P.tronco((0, 0, 0), r, r, h, 20, "metal", tapa0=False, tapa1=False)
    P.tronco((0, 0, 0.004), r - 0.0015, r - 0.0015, h - 0.004, 20, "metal_oscuro", tapa0=True, tapa1=False,
             invertir=True)
    P.toro((0, 0, h), r - 0.0007, 0.0012, "metal", n=20, m=4)                                  # borde enrollado
    P.tronco((0, 0, 0.024), r + 0.0006, r + 0.0006, 0.058, 20, "carton", tapa0=False, tapa1=False)   # etiqueta
    for (dx, dy), (tx, ty), alto, color in (((-0.012, 0.010), (-0.035, 0.03), 0.19, "libro_1"),
                                             ((0.013, 0.006), (0.04, 0.022), 0.18, "caja_azul"),
                                             ((0.004, -0.014), (0.012, -0.045), 0.185, "hoja"),
                                             ((-0.010, -0.008), (-0.03, -0.03), 0.175, "caja_herr")):
        p0 = Vector((dx, dy, 0.008))
        d = Vector((tx, ty, alto)).normalized()
        p1 = p0 + d * alto
        P.viga(p0, p1, 0.007, 0.007, color)
        p2 = p1 + d * 0.016
        P.viga(p1, p2, 0.005, 0.005, "madera_bisel")                                          # punta afilada
        P.viga(p2, p2 + d * 0.005, 0.002, 0.002, "tinta")                                      # mina
    return _transformar(P.objeto("Lata", col), 0, (*_local(-0.99, 0.38), H))


def parche_piso(col):
    """Losa cercana en 9 cuadros (4 × 4 vértices): alfa 1 adentro, 0 en la orilla."""
    import bmesh
    hx, hy, f, z = PISO
    xs = [MESA[0] - hx, MESA[0] - hx + f, MESA[0] + hx - f, MESA[0] + hx]
    ys = [MESA[1] - hy, MESA[1] - hy + f, MESA[1] + hy - f, MESA[1] + hy]
    P = comun.Pieza()
    tmp = bmesh.new()
    vs = [[tmp.verts.new((x, y, z)) for x in xs] for y in ys]
    for j in range(3):
        for i in range(3):
            q = tmp.faces.new((vs[j][i], vs[j][i + 1], vs[j + 1][i + 1], vs[j + 1][i]))
            q.material_index = P.mi("concreto")
            q.smooth = False
    P._agregar(tmp)
    ob = P.objeto("Parche_piso", col)      # «Piso_detalle» es el nombre que le pone rincon.py al separarlo
    a = ob.data.color_attributes.new("alfa", "FLOAT_COLOR", "POINT")
    for v in ob.data.vertices:
        dentro = xs[1] - 1e-6 <= v.co.x <= xs[2] + 1e-6 and ys[1] - 1e-6 <= v.co.y <= ys[2] + 1e-6
        a.data[v.index].color = (1.0, 1.0, 1.0, 1.0 if dentro else 0.0)
    return comun.marcar(ob, GRUPO_PISO)


def construir(col):
    g_mesa = runpy.run_path(os.path.join(AQUI, "mesa.py"), init_globals={"SOLO_DEFINIR": True})
    g_lamp = runpy.run_path(os.path.join(AQUI, "lampara-colgante.py"), init_globals={"SOLO_DEFINIR": True})
    mesa = g_mesa["construir"](col)
    mesa.data.transform(Matrix.Translation((*MESA, 0)))
    lamp = g_lamp["construir"](col)
    lamp.data.transform(Matrix.Translation((*MESA, 0)))
    desgaste_metal(mesa)
    labio = labio_gastado(lamp, col, g_lamp)
    objetos = [libreta(col), lapiz_carpintero(col), regla(col), lata(col)]
    for o in [mesa] + objetos:
        comun.marcar(o, 0)
    comun.marcar(labio, g_lamp["GRUPO_COLGANTE"])          # el labio se mece con la pantalla (lampara_colgante)
    return {"fijo": [mesa, lamp, labio] + objetos, "piso": [parche_piso(col)]}


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = comun.correr("Taller_mesa_detalle", construir)
