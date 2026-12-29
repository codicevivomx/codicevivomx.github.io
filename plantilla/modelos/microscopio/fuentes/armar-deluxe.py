"""Microscopio DELUXE (Tlahcuilo, docs/tlahcuilo.md §2 y §8): parte del modelo con detalle que usa la pieza y le pone
lo que en ligera y alta va en el material:

  · objetivos y revólver torneados de nuevo a 96–128 lados (hoy 32 y 60), con el mismo perfil;
  · anillo de color con el código internacional (rojo 4×, amarillo 10×, azul claro 40×, blanco 100×), más ancho;
  · grabado de verdad en cada objetivo: aumento, apertura numérica y «160/0.17», con «Oil» en el de 100×;
  · moleteado fino en rombos (geometría) en el revólver, el macro, el micro, las perillas del carro y la de luz.

La regla de §1: mismos nodos «micro_*», mismos nombres, mismos pivotes y mismos materiales (con sus extras cv_tipo,
cv_hex, cv_gris): el .glb deluxe entra en la página sin cambiarle nada. revisar() lo comprueba contra el de detalle.

    blender -b -P armar-deluxe.py -- <entrada microscopio-detalle.glb> <salida microscopio-deluxe.glb> [<salida .blend>]
    (exportar-deluxe.sh lo corre y comprime con gltfpack)

Niveles (tlahcuilo.md §3): con NIVEL=ligera o NIVEL=alta este mismo script saca ese nivel del mismo esqueleto: los
mismos nodos, nombres, pivotes y extras (revisar-niveles.mjs lo comprueba); solo cambia la malla: menos lados al
tornear y el moleteado sin relieve (alta y ligera: lo pinta el material *_moleteado de la franja, cv_moleteado). exportar-niveles.sh
saca los tres.
"""
import math
import os
import sys

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree
from mathutils.kdtree import KDTree

ARGS = sys.argv[sys.argv.index("--") + 1:]
ENTRADA, SALIDA = ARGS[0], ARGS[1]
BLEND = ARGS[2] if len(ARGS) > 2 else None
MM = 0.001
NIVEL = os.environ.get("NIVEL", "deluxe")
assert NIVEL in ("ligera", "alta", "deluxe"), NIVEL
F_LADOS = {"ligera": 0.34, "alta": 0.42, "deluxe": 1.0}[NIVEL]   # lados al tornear (los de 16 o menos no cambian)
# el moleteado y el grabado en relieve son del deluxe; en alta y ligera los pinta el material (cv_moleteado, atlas)
F_ROMBO = {"ligera": 0.0, "alta": 0.0, "deluxe": 1.0}[NIVEL]    # paso del moleteado (0: sin moleteado)
# letras de adorno (índice y mL del aceite, «para lentes · 50 hojas»): fuera en ligera; las de uso (aumento y apertura
# de los objetivos, «10×» del ocular, marca, etiqueta de la laminilla, y qué son el frasco y el librito de la mesa) van
# en los tres niveles con siempre=True: se baja lo que se ve, nunca lo que se hace
LETRAS = NIVEL != "ligera"
# gltfpack cuantiza las posiciones en una cuadrícula para toda la escena (0.53 m): paso de 0.033 mm con 14 bits (con
# 12, hasta el 21 dic en ligera y alta, era de 0.13 mm; ALZA_PINTURA sigue pensada para ese paso). Toda pintura sobre una superficie (letras, rayas, marcas) va al menos 1.8 pasos
# arriba: cada vértice se corre hasta medio paso por eje, y a 1.8 pasos ni en una cara inclinada caen en el mismo
# escalón (a 0.03–0.1 mm, en el .glb de alta y ligera las letras y las rayas se hundían). alzar_grabados() lo cumple.
ALZA_PINTURA = {"ligera": 0.24, "alta": 0.24, "deluxe": 0.06}[NIVEL]   # mm
# la mesa: donde se apoyan las patas de hule de la base (y el cable); lo que está en la mesa va a esta altura
MESA = -3.5   # mm


def lados_de(n):
    return n if n <= 16 else max(16, round(n * F_LADOS))

# ---------------------------------------------------------------- datos de los objetivos
# código de color usual (ISO 8578 / DIN): 4× rojo, 10× amarillo, 40× azul claro, 100× blanco. Verificar con el
# microscopio de la escuela (tlahcuilo §9.4). Apertura numérica de los acromáticos de escuela de 160 mm.
OBJETIVOS = {
    "micro_objetivo_4x": ("4×", "0.10", "160/–"),
    "micro_objetivo_10x": ("10×", "0.25", "160/0.17"),
    "micro_objetivo_40x": ("40×", "0.65", "160/0.17"),
    "micro_objetivo_100x": ("100×", "1.25 Oil", "160/0.17"),
}
# moleteado: nodo → (eje en el espacio del nodo, tramos [h0, h1] en mm, paso del rombo en mm)
MOLETEADO = {
    "micro_tornillo_macro": ((1, 0, 0), [(-28.3, -19.7), (19.7, 28.3)], 1.2),
    "micro_tornillo_micro": ((1, 0, 0), [(-37.3, -30.7), (30.7, 37.3)], 0.9),
    "micro_carro_perilla_x": ((0, 0, 1), [(-2.8, 2.3)], 0.7),
    "micro_carro_perilla_y": ((0, 0, 1), [(-2.8, 2.3)], 0.7),
    "micro_perilla_luz": ((1, 0, 0), [(1.2, 7.3)], 0.8),
    "micro_revolver": ((0, 0, 1), [(2.4, 7.0)], 1.1),
}
# bandas de cromo (docs/tlahcuilo.md, «Para A»): t = (z del reflejo en el mundo + 1) / 2, escalones SIN degradado.
# Abajo el suelo, en el horizonte una línea casi negra y pegado arriba el blanco brillante; luego el cielo.
BANDAS = {
    "cromo_objetivos": ([0.0, 0.40, 0.50, 0.56, 0.66, 0.76, 0.88], [0.30, 0.10, 1.00, 0.22, 0.90, 0.35, 0.80]),
    "metal_pintado": ([0.0, 0.42, 0.51, 0.58, 0.70, 0.82], [0.32, 0.14, 0.95, 0.28, 0.80, 0.45]),
    "metal_carro": ([0.0, 0.44, 0.52, 0.60, 0.74], [0.22, 0.09, 0.78, 0.20, 0.55]),
}
# objetivos retráctiles: la punta (cono y manga de la lente frontal) se separa a esta altura sobre la lente, en mm
PUNTA = {"micro_objetivo_40x": 17.0, "micro_objetivo_100x": 17.5}
RECORRIDO = 1.5                                   # lo que la punta se hunde en el cañón (mm)
GRANO, TEMBLOR = 0.25, 0.015                     # papel limpio: grano muy leve y orilla de pincel casi quieta
CRESTA = {"2B2D33": "A9ADB6"}                     # moleteado sobre negro: tono de las crestas, para que se lea
ALTO_ROMBO = {"micro_tornillo_macro": 0.85, "micro_tornillo_micro": 0.85}   # rombos más hondos: facetas que contrastan


# ---------------------------------------------------------------- ayuda
def malla_de(nodo):
    return [o for o in bpy.data.objects if o.type == "MESH" and o.parent and o.parent.name == nodo]


def marco(a):
    """u, v perpendiculares al eje a con u × v = a."""
    a = Vector(a).normalized()
    u = a.orthogonal().normalized()
    return u, a.cross(u).normalized(), a


def eje_de_lente(me):
    mats = [m.name for m in me.materials]
    li = mats.index("lente")
    n, c, A = Vector(), Vector(), 0.0
    for p in me.polygons:
        if p.material_index == li:
            n += p.normal * p.area
            c += p.center * p.area
            A += p.area
    return c / A, n.normalized()


def perfil(me, c, a, tol=0.06 * MM):
    """Anillos (h, r) de los vértices (sin los grabados), encadenados de abajo arriba."""
    mats = [m.name for m in me.materials]
    fuera = set()
    for p in me.polygons:
        if mats[p.material_index].startswith("grabado"):
            fuera.update(p.vertices)
    P = np.array([v.co for i, v in enumerate(me.vertices) if i not in fuera]) - np.array(c)
    a = np.array(a)
    h = P @ a
    r = np.linalg.norm(P - np.outer(h, a), axis=1)
    pares = sorted({(round(x / tol) * tol, round(y / tol) * tol) for x, y in zip(h, r)})
    grupos = {}
    for x, y in pares:
        grupos.setdefault(x, []).append(y)
    cadena, prev = [], 0.0
    for x in sorted(grupos):
        rs = sorted(grupos[x])
        if abs(rs[-1] - prev) < abs(rs[0] - prev):
            rs.reverse()
        cadena += [(x, y) for y in rs]
        prev = rs[-1]
    if cadena[-1][1] > tol:
        cadena.append((cadena[-1][0], 0.0))
    if cadena[0][1] > tol:
        cadena.insert(0, (cadena[0][0], 0.0))
    # fuera los puntos alineados (menos triángulos sin perder forma)
    out = [cadena[0]]
    for i in range(1, len(cadena) - 1):
        p0, p1, p2 = Vector(out[-1]), Vector(cadena[i]), Vector(cadena[i + 1])
        d, e = p2 - p0, p1 - p0
        if d.length < 1e-9 or abs(d.x * e.y - d.y * e.x) / d.length > tol * 0.5:   # distancia de p1 a la recta p0–p2
            out.append(cadena[i])
    out.append(cadena[-1])
    return out


def cortar(perf, hs):
    """Agrega puntos del perfil en las alturas hs (para que un anillo de color tenga sus propias orillas)."""
    out = [perf[0]]
    for (h0, r0), (h1, r1) in zip(perf, perf[1:]):
        if abs(h1 - h0) > 1e-9:
            for h in sorted(hs, reverse=h1 < h0):
                if min(h0, h1) + 1e-7 < h < max(h0, h1) - 1e-7:
                    out.append((h, r0 + (r1 - r0) * (h - h0) / (h1 - h0)))
        out.append((h1, r1))
    return out


def r_en(perf, h):
    """Radio exterior del perfil a la altura h."""
    best = 0.0
    for (h0, r0), (h1, r1) in zip(perf, perf[1:]):
        if min(h0, h1) <= h <= max(h0, h1) and abs(h1 - h0) > 1e-9:
            best = max(best, r0 + (r1 - r0) * (h - h0) / (h1 - h0))
    return best


def tornear(bm, perf, lados, c, u, v, a):
    """Superficie de revolución del perfil; devuelve las caras nuevas."""
    lados = lados_de(lados)
    c = Vector(c)
    anillos = []
    for h, r in perf:
        if r < 1e-7:
            anillos.append([bm.verts.new(c + a * h)])
        else:
            anillos.append([bm.verts.new(c + a * h + (u * math.cos(t) + v * math.sin(t)) * r)
                            for t in (2 * math.pi * k / lados for k in range(lados))])
    caras = []
    for A_, B_ in zip(anillos, anillos[1:]):
        for k in range(lados):
            k2 = (k + 1) % lados
            if len(A_) == 1 and len(B_) == 1:
                continue
            if len(A_) == 1:
                vs = (A_[0], B_[k2], B_[k])
            elif len(B_) == 1:
                vs = (A_[k], A_[k2], B_[0])
            else:
                vs = (A_[k], A_[k2], B_[k2], B_[k])
            try:
                caras.append(bm.faces.new(vs))
            except ValueError:
                pass
    return caras


def franja_moleteada(bm, perf, h0, h1, c, a, mat):
    """Las caras de la pared exterior con el centro entre h0 y h1 pasan al material *_moleteado (cv_moleteado), sin cortar
    ni agregar ninguna: cortarlas justo en la orilla pasaba del presupuesto (+9 KB en ligera, +18 en alta)."""
    def alto_radio(p):
        d = p - c
        return d.dot(a), (d - a * d.dot(a)).length
    bm.normal_update()
    capa = bm.faces.layers.int.get("moleteado") or bm.faces.layers.int.new("moleteado")
    caras = []
    for f in bm.faces:
        h, r = alto_radio(f.calc_center_median())
        if h0 < h < h1 and r > 0.85 * r_en(perf, h) and abs(f.normal.dot(a)) < 0.5:
            f.material_index = mat
            f[capa] = 1
            caras.append(f)
    assert caras, "franja de moleteado vacía"
    return caras


def moletear(bm, perf, h0, h1, paso, c, u, v, a, mat, alto=0.42, holgura=0.015 * MM):
    """Rombos (moleteado en diamante) sobre el perfil entre h0 y h1: cuadrícula con alturas en ajedrez, cada cuadro
    partido por la diagonal de los dos bajos → pirámides de base rombo, con las aristas a 45° del eje."""
    c = Vector(c)
    if not F_ROMBO:                               # alta y ligera: sin relieve; lo pinta el material de la franja
        return franja_moleteada(bm, perf, h0, h1, c, a, mat)
    paso *= F_ROMBO
    s = paso / 2
    rm = max(r_en(perf, h0), r_en(perf, h1), r_en(perf, (h0 + h1) / 2))
    n = max(8, 2 * round(math.pi * rm / s))
    m = max(2, round((h1 - h0) / s))
    vs = []
    for j in range(m + 1):
        h = h0 + (h1 - h0) * j / m
        r = r_en(perf, h) + holgura
        fila = []
        for i in range(n):
            t = 2 * math.pi * i / n
            alto_ = (i + j) % 2 == 1 and 0 < j < m
            fila.append(bm.verts.new(c + a * h + (u * math.cos(t) + v * math.sin(t)) * (r + (s * alto if alto_ else 0))))
        vs.append(fila)
    caras = []
    for j in range(m):
        for i in range(n):
            i2 = (i + 1) % n
            v00, v10, v11, v01 = vs[j][i], vs[j][i2], vs[j + 1][i2], vs[j + 1][i]
            tris = ((v00, v10, v11), (v00, v11, v01)) if (i + j) % 2 == 0 else ((v00, v10, v01), (v10, v11, v01))
            for t in tris:
                f = bm.faces.new(t)
                f.material_index = mat
                f.smooth = True                   # vértices compartidos: plano costaba 3 por triángulo (846 KB)
                f[bm.faces.layers.int.get("moleteado") or bm.faces.layers.int.new("moleteado")] = 1
                caras.append(f)
    return caras


def texto_en_cilindro(bm, cuerpo, alto, c, u, v, a, h_centro, r, mat, fuente=None, siempre=False):
    """Texto plano de Blender envuelto en el cilindro de radio r (pintura de relleno sobre el grabado)."""
    if not (LETRAS or siempre):
        return 0
    cu = bpy.data.curves.new("t", "FONT")
    cu.body = cuerpo
    cu.size = alto
    cu.align_x = "CENTER"
    cu.align_y = "CENTER"
    cu.resolution_u = 1 if NIVEL == "ligera" else 2        # ligera: curvas de las letras en un tramo (caben en 170 KB)
    cu.fill_mode = "FRONT"
    if fuente or FUENTE:
        cu.font = fuente or FUENTE
    ob = bpy.data.objects.new("t", cu)
    bpy.context.scene.collection.objects.link(ob)
    bpy.context.view_layer.update()
    me = ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh()
    c = Vector(c)
    mapa = {}
    for vt in me.vertices:
        x, y = vt.co.x, vt.co.y
        t = x / r
        mapa[vt.index] = bm.verts.new(c + a * (h_centro + y) + (u * math.cos(t) + v * math.sin(t)) * r)
    n = 0
    for p in me.polygons:
        try:
            f = bm.faces.new([mapa[i] for i in p.vertices])
            f.material_index = mat
            f.smooth = False
            f[bm.faces.layers.int.get("moleteado") or bm.faces.layers.int.new("moleteado")] = 1
            n += len(p.vertices) - 2
        except ValueError:
            pass
    ob.to_mesh_clear()
    bpy.data.objects.remove(ob)
    bpy.data.curves.remove(cu)
    return n


def material_desde_viejo(bm, caras, viejo, excluir):
    """Cada cara nueva toma el material de la cara vieja más cercana (sin grabados)."""
    mats = [m.name for m in viejo.materials]
    kd, idx = KDTree(len(viejo.polygons)), []
    for p in viejo.polygons:
        if not mats[p.material_index].startswith(excluir):
            kd.insert(p.center, len(idx))
            idx.append(p.material_index)
    kd.balance()
    for f in caras:
        f.material_index = idx[kd.find(f.calc_center_median())[1]]


def nuevo_objeto(nombre, viejo_ob, bm):
    return objeto(nombre, viejo_ob.parent, viejo_ob.data.materials, bm)


def objeto(nombre, padre, mats, bm, marco=None, duras=False):
    """Malla nueva bajo el nodo padre; bm en el espacio del padre. Con marco, el objeto es su propio nodo con ese
    marco (pivote y eje) y la malla se pasa a su espacio."""
    me = bpy.data.meshes.new(nombre)
    for m in mats:
        me.materials.append(m)
    bm.normal_update()
    bm.to_mesh(me)
    bm.free()
    if marco is not None:
        me.transform(marco.inverted())
    ob = bpy.data.objects.new(nombre, me)
    bpy.context.scene.collection.objects.link(ob)
    ob.parent = padre
    ob.matrix_parent_inverse = Matrix.Identity(4)
    ob.matrix_basis = marco if marco is not None else Matrix.Identity(4)
    if duras:                                     # solo las puntas: en el resto, las bandas de cromo salen de las normales suaves
        # sin aristas duras, la orilla de la punta tuerce las normales (media luna); duras=<grados> para otro ángulo
        me.set_sharp_from_angle(angle=math.radians(40 if duras is True else duras))
    mol, filo = me.attributes.get("moleteado"), me.attributes.get("sharp_edge")
    if mol and filo:                              # las pirámides del moleteado comparten vértices: sin aristas duras
        en_mol = set()
        for p in me.polygons:
            if mol.data[p.index].value and p.use_smooth:
                en_mol.update(p.edge_keys)
        for e in me.edges:
            if e.key in en_mol:
                filo.data[e.index].value = False
    return ob


def moleteado(base):
    """Copia del material de la pieza con el extra cv_moleteado: la página de hoy lo pinta igual que la pieza (mismo
    cv_tipo, cv_hex y cv_gris); Tlahcuilo lo pinta facetado (flatShading), sin que el .glb cargue normales por cara."""
    nombre = base.name + "_moleteado"
    m = bpy.data.materials.get(nombre)
    if m is None:
        m = base.copy()
        m.name = nombre
        m["cv_moleteado"] = 1
        if base.get("cv_hex") in CRESTA:          # negro: crestas de metal en bandas, como las perillas del carro
            m["cv_hex"] = CRESTA[base["cv_hex"]]
            m["cv_tipo"], m["cv_gris"] = "metal", 0.3
            m["cv_bandas_pos"], m["cv_bandas_gris"] = BANDAS["metal_carro"]
            for k in ("cv_grano", "cv_temblor"):
                if k in m:
                    del m[k]
    return m


def tris(ob):
    return sum(len(p.vertices) - 2 for p in ob.data.polygons)


# ---------------------------------------------------------------- 1. leer el de detalle
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=ENTRADA)
pivotes = {o.name: o.matrix_world.copy() for o in bpy.data.objects if o.name.startswith("micro")}
tri0 = sum(tris(o) for o in bpy.data.objects if o.type == "MESH")
for o in bpy.data.objects:                        # malla en el espacio de su nodo: así se tornea alrededor del pivote
    if o.type == "MESH":
        o.data.transform(o.matrix_local)
        o.matrix_parent_inverse = Matrix.Identity(4)
        o.matrix_basis = Matrix.Identity(4)
for o in bpy.data.objects:
    if o.type == "MESH":
        o.data.shade_smooth()
for m in bpy.data.materials:                      # lo que Tlahcuilo necesita para pintar cada material
    if m.name in BANDAS:
        m["cv_bandas_pos"], m["cv_bandas_gris"] = BANDAS[m.name]
    elif m.get("cv_tipo") in ("toon", "coral"):
        m["cv_grano"], m["cv_temblor"] = GRANO, TEMBLOR
    if m.name.startswith("banda"):                # anillo de color parejo: sin giro de tono en la sombra ni luz de borde
        m["cv_parejo"] = 1
reporte = []
# grabado en negrita (se lee mejor de cerca); si no está, la fuente de Blender
_negrita = "C:/Windows/Fonts/arialbd.ttf"
FUENTE = bpy.data.fonts.load(_negrita) if os.path.exists(_negrita) else None

# ---------------------------------------------------------------- 2. objetivos
def radio_lente(me, c, a):
    """Radio de la lente frontal del modelo de detalle (desde su centro)."""
    li = [m.name for m in me.materials].index("lente")
    return max(((me.vertices[i].co - c) - (me.vertices[i].co - c).dot(a) * a).length
               for p in me.polygons if p.material_index == li for i in p.vertices)


def con_lente(perf, r_l):
    """Un anillo más en la cara de enfrente, al radio de la lente: la lente queda como disco aparte."""
    if perf[0][1] < 1e-7 and len(perf) > 1 and abs(perf[1][0] - perf[0][0]) < 0.05 * MM and perf[1][1] > r_l + 0.05 * MM:
        return [perf[0], (perf[0][0], r_l)] + perf[1:]
    return perf


def lente_al_centro(me, caras, c, a, r_l):
    """La lente frontal: el disco centrado de radio r_l en la punta (antes salía media luna, por la cara vieja más
    cercana); el resto de esa cara, cromo."""
    mats = [m.name for m in me.materials]
    li, ci = mats.index("lente"), mats.index("cromo_objetivos")
    for f in caras:
        d = f.calc_center_median() - c
        h = d.dot(a)
        if abs(h) < 0.3 * MM and (d - h * a).length < r_l:
            f.material_index = li
        elif f.material_index == li:
            f.material_index = ci


def retractil(nodo, viejo, perf, hn, c, a, u, v):
    """Punta retráctil (40× y 100×): cono y lente frontal en su propio nodo, con una manga que entra en el cañón; el
    resorte, aparte, entre la manga y el hombro del cañón. Los dos con el eje +Z de Blender (+Y en el glTF) a lo largo
    del objetivo, hacia arriba: la punta se hunde moviéndose en +Y local; el resorte se aplasta escalando su Y local
    (su origen es el extremo de arriba)."""
    me = viejo.data
    giro = a.to_track_quat("Z", "Y").to_matrix().to_4x4()
    rh = r_en(perf, hn)
    manga = rh - 0.16 * MM                        # holgura con el agujero del cañón
    tope = hn + (RECORRIDO + 2.0) * MM
    perf_p = [p for p in perf if p[0] <= hn + 1e-7]
    if perf_p[-1][0] < hn - 1e-7:
        perf_p.append((hn, rh))
    perf_p += [(hn, manga), (tope, manga), (tope, 0.0)]
    bm = bmesh.new()
    bm.faces.layers.int.new("moleteado")
    caras = tornear(bm, perf_p, 96, c, u, v, a)
    material_desde_viejo(bm, caras, me, ("grabado", "banda"))
    lente_al_centro(me, caras, c, a, radio_lente(me, c, a))
    for f in caras:
        f.smooth = True
    objeto(nodo + "_punta", viejo.parent, me.materials, bm, Matrix.Translation(c) @ giro, duras=True)
    # resorte: hélice de alambre de 0.3 mm, 5 vueltas, de la manga (abajo) al hombro del cañón (arriba)
    largo, R, rw, vueltas, seg, lados = 5.5 * MM, manga - 1.2 * MM, 0.3 * MM, 5, 16, 6
    bm = bmesh.new()
    anillos = []
    for k in range(vueltas * seg + 1):
        t = 2 * math.pi * k / seg
        p = Vector((R * math.cos(t), R * math.sin(t), -largo * k / (vueltas * seg)))
        tg = Vector((-R * math.sin(t), R * math.cos(t), -largo / (vueltas * 2 * math.pi))).normalized()
        n_ = Vector((math.cos(t), math.sin(t), 0))
        b_ = tg.cross(n_)
        anillos.append([bm.verts.new(p + (n_ * math.cos(f) + b_ * math.sin(f)) * rw)
                        for f in (2 * math.pi * j / lados for j in range(lados))])
    for A_, B_ in zip(anillos, anillos[1:]):
        for j in range(lados):
            bm.faces.new((A_[j], A_[(j + 1) % lados], B_[(j + 1) % lados], B_[j])).smooth = True
    marco_r = Matrix.Translation(c + a * (tope + largo)) @ giro
    bm.transform(marco_r)                         # objeto() la regresa a su marco
    objeto(nodo + "_resorte", viejo.parent, [bpy.data.materials["metal_carro"]], bm, marco_r)
    reporte.append(f"{nodo}: punta retráctil ({RECORRIDO} mm) y resorte ({vueltas} vueltas) en nodos aparte")


for nodo, (aumento, na, tubo) in OBJETIVOS.items():
    viejo = malla_de(nodo)[0]
    me = viejo.data
    c, a = eje_de_lente(me)
    mats = [m.name for m in me.materials]
    banda = next(i for i, m in enumerate(mats) if m.startswith("banda"))
    negro = mats.index("grabado_negro")
    # dónde estaban el anillo y el grabado (alto sobre la lente y el lado al que mira el texto)
    hb = [(p.center - c).dot(a) for p in me.polygons if p.material_index == banda]
    lado = Vector()
    for p in me.polygons:
        if p.material_index == negro:
            d = p.center - c
            lado += (d - d.dot(a) * a) * p.area
    u = lado.normalized()
    v = a.cross(u)
    b_lo, b_hi = min(hb) - 0.35 * MM, max(hb) + 0.35 * MM
    r_l = radio_lente(me, c, a)
    perf = con_lente(cortar(perfil(me, c, a), [b_lo, b_hi]), r_l)
    bm = bmesh.new()
    bm.faces.layers.int.new("moleteado")          # la capa antes de las caras (crearla después las invalida)
    hn = PUNTA.get(nodo, 0) * MM
    cuerpo = [(hn, r_en(perf, hn))] + [p for p in perf if p[0] > hn + 1e-7] if hn else perf
    caras = tornear(bm, cuerpo, 96, c, u, v, a)
    material_desde_viejo(bm, caras, me, ("grabado", "banda"))
    lente_al_centro(me, caras, c, a, r_l)
    for f in caras:                               # anillo de color, ancho (1.2 mm)
        f.smooth = True
        if b_lo - 1e-6 < (f.calc_center_median() - c).dot(a) < b_hi + 1e-6 and (f.calc_center_median() - c).length > 8 * MM:
            f.material_index = banda
    # grabado: tres renglones arriba del anillo, mirando al mismo lado que el de detalle
    # grande y legible: el aumento domina; los tres renglones llenan el tramo ancho del cañón sobre el anillo
    r_txt = r_en(perf, b_hi + 3 * MM)
    h = b_hi + 0.8 * MM
    techo = min((ph for ph, pr in perf if ph > h and pr < r_txt - 0.3 * MM), default=h + 9 * MM) - 0.5 * MM
    renglones = [(na, 2.3), (aumento, 3.8), (tubo, 1.7)]
    k = min(1.0, (techo - h) / (sum(t for _, t in renglones) * 1.08 * MM))
    nt = 0
    for cuerpo, alto in renglones:
        alto *= k * MM
        h += alto * 0.54
        nt += texto_en_cilindro(bm, cuerpo, alto, c, u, v, a, h, r_txt + 0.05 * MM, negro, siempre=True)
        h += alto * 0.54
    if hn:
        retractil(nodo, viejo, perf, hn, c, a, u, v)
    viejo_nombre = viejo.name
    ob = nuevo_objeto(viejo_nombre + "_dlx", viejo, bm)
    bpy.data.objects.remove(viejo)
    ob.name = viejo_nombre
    ob["cv_grabado_dir"] = list(u)                # hacia dónde mira el grabado (espacio del nodo): la hoja lo encuadra
    reporte.append(f"{nodo}: torneado 96 lados, anillo {(b_hi - b_lo) / MM:.1f} mm, grabado «{aumento} · {na} · {tubo}» "
                   f"({nt} tri), {tris(ob)} tri")

# ---------------------------------------------------------------- 3. revólver torneado + moleteado
for nodo, (eje, tramos, paso) in MOLETEADO.items():
    viejo = malla_de(nodo)[0]
    me = viejo.data
    u, v, a = marco(eje)
    c = Vector((0, 0, 0))
    perf = perfil(me, c, a)
    mat = len(me.materials)                       # ranura nueva: copia del material principal con cv_moleteado
    bm = bmesh.new()
    if nodo == "micro_revolver":
        # perfil de la cúpula a mano (el de detalle tiene las muescas metidas en la orilla)
        perf = [(0.0, 0.0), (0.0, 31.0), (1.5, 34.5), (2.4, 35.0), (4.7, 35.5), (7.0, 35.0), (8.3, 34.4), (10.5, 32.5),
                (13.0, 27.0), (15.5, 19.0), (17.0, 13.5), (18.5, 12.5), (29.5, 12.5), (29.5, 0.0)]
        perf = [(h * MM, r * MM) for h, r in perf]
        caras = tornear(bm, perf, 128, c, u, v, a)
        for f in caras:
            f.material_index = 0
            f.smooth = True
    else:
        bm.from_mesh(me)
    bm.faces.layers.int.get("moleteado") or bm.faces.layers.int.new("moleteado")   # antes de crear caras nuevas
    nm = 0
    for h0, h1 in tramos:
        nm += len(moletear(bm, perf, h0 * MM, h1 * MM, paso * MM, c, u, v, a, mat, alto=ALTO_ROMBO.get(nodo, 0.42)))
    viejo_nombre = viejo.name
    ob = nuevo_objeto(viejo_nombre + "_dlx", viejo, bm)
    ob.data.materials.append(moleteado(me.materials[0]))
    bpy.data.objects.remove(viejo)
    ob.name = viejo_nombre
    reporte.append(f"{nodo}: moleteado de {paso} mm ({nm} tri){', torneado 128 lados' if nodo == 'micro_revolver' else ''}, "
                   f"{tris(ob)} tri")


# ---------------------------------------------------------------- 3b. zona de la luz y laminilla (piezas nuevas)
def material(nombre, tipo, hx, **extra):
    m = bpy.data.materials.get(nombre) or bpy.data.materials.new(nombre)
    m["cv_tipo"], m["cv_hex"], m["cv_gris"] = tipo, hx, 0
    if tipo == "toon":
        m["cv_grano"], m["cv_temblor"] = GRANO, TEMBLOR
    for k, x in extra.items():
        m[k] = x
    m.diffuse_color = (*[int(hx[i:i + 2], 16) / 255 for i in (0, 2, 4)], 1)
    return m


def piezas_torneadas(bm, piezas, lados, c, u, v, a):
    """piezas: [(índice de material, perfil en mm)], cada una con sus caras lisas."""
    for mi, pf in piezas:
        for f in tornear(bm, [(h * MM, r * MM) for h, r in pf], lados, c, u, v, a):
            f.material_index = mi
            f.smooth = True


def rehacer(nodo, mats, construir):
    """Cambia la malla de un nodo por una nueva (mismo nodo y pivote)."""
    viejo = malla_de(nodo)[0]
    bm = bmesh.new()
    bm.faces.layers.int.new("moleteado")
    construir(bm)
    nombre = viejo.name
    padre = viejo.parent
    bpy.data.objects.remove(viejo)
    ob = objeto(nombre, padre, mats, bm)
    reporte.append(f"{nodo}: rehecho, {tris(ob)} tri")
    return ob


M_ = {m.name: m for m in bpy.data.materials}
vidrio_lente = material("vidrio_lente", "vidrio", "E4F1F8")
Z0, X_, Y_, Z_ = Vector(), Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1))


# a) fuente: foco LED en un reflector, bajo una lente de vidrio abombada, con anillo portafiltros (asiento del filtro)
def luz_led(bm):
    piezas_torneadas(bm, [
        (0, [(-2.5, 19.0), (0.8, 19.0), (1.2, 18.6), (1.2, 18.2)]),                          # caja negra
        (2, [(1.2, 18.2), (3.4, 18.2), (3.8, 17.8), (3.8, 16.6), (2.6, 16.6), (2.6, 15.0), (1.4, 14.4),
             (-0.6, 5.0)]),                                                                    # portafiltros y reflector
        (1, [(-0.6, 5.0), (-0.2, 4.6), (0.6, 3.2), (1.0, 0.0)]),                              # foco LED
        (3, [(1.6, 14.4), (2.6, 13.0), (3.6, 10.0), (4.3, 6.0), (4.6, 0.0)]),                 # lente
    ], 96, Z0, X_, Y_, Z_)


rehacer("micro_luz_led", [M_["negro_mate"], M_["led"], M_["metal_carro"], vidrio_lente], luz_led)

# b) condensador Abbe: lente arriba (material led: se enciende con la luz), cuerpo con dos anillos, caja del iris a la
# altura de la palanca (−19.7 mm), portafiltros abajo y tornillo elevador moleteado a la izquierda.
# c) iris: 8 laminillas con la forma «cerrado» (morph target) que cierra el agujero; la palanca sigue en su nodo.
IRIS_H, IRIS_ABIERTO, IRIS_CERRADO, N_LAM = -19.6, 9.9, 1.0, 8


def condensador(bm):
    piezas_torneadas(bm, [
        (1, [(1.6, 0.0), (1.45, 3.5), (1.0, 6.5), (0.45, 8.8), (0.2, 10.1)]),                # lente de arriba
        (2, [(0.2, 10.1), (0.6, 10.5), (0.6, 13.0), (0.0, 13.6)]),
        (0, [(0.0, 13.6), (0.0, 16.0), (-0.8, 16.8), (-5.4, 16.8)]),
        (2, [(-5.4, 16.8), (-5.4, 17.3), (-6.6, 17.3), (-6.6, 16.8)]),                       # anillos
        (0, [(-6.6, 16.8), (-11.0, 16.8)]),
        (2, [(-11.0, 16.8), (-11.0, 17.3), (-12.0, 17.3), (-12.0, 16.8)]),
        (0, [(-12.0, 16.8), (-13.0, 16.4), (-14.6, 16.4)]),
        (3, [(-14.6, 16.4), (-14.6, 18.2), (-15.2, 18.8), (-24.0, 18.8), (-24.6, 18.0), (-24.6, 14.6)]),  # iris
        (2, [(-24.6, 14.6), (-27.4, 14.6), (-27.6, 14.0), (-27.6, 9.6), (-26.0, 9.6)]),      # portafiltros
        (0, [(-26.0, 9.6), (-18.2, 9.6)]),
        (4, [(-18.2, 9.6), (-18.8, 6.0), (-19.1, 0.0)]),                                      # lente de abajo
    ], 96, Z0, X_, Y_, Z_)


cond = rehacer("micro_condensador", [M_["negro_mate"], M_["led"], M_["metal_carro"], M_["negro_gastado"], M_["lente"],
                                     moleteado(M_["negro_mate"])], condensador)


# b2) tornillo elevador del condensador: nodo propio (micro_condensador_tornillo, hijo del condensador), con el origen
# en su eje a 8.5 mm bajo la lente y su +Z de Blender (+Y del glTF) a lo largo del eje, hacia −x: girarlo sube y baja
# el condensador. Recorrido en extras: cv_recorrido_alto / cv_recorrido_bajo (m, desde donde está, que es arriba) y
# cv_avance_por_vuelta (m que sube el condensador por vuelta de la perilla).
def tornillo_condensador():
    ce, giro = Vector((0, 0, -8.5 * MM)), Vector((-1, 0, 0)).to_track_quat("Z", "Y").to_matrix().to_4x4()
    ue, ve, ae = marco((-1, 0, 0))
    bm = bmesh.new()
    bm.faces.layers.int.new("moleteado")
    piezas_torneadas(bm, [(0, [(16.0, 1.7), (21.0, 1.7)])], 24, ce, ue, ve, ae)
    perilla = [(21.0, 1.7), (21.0, 3.6), (21.5, 4.0), (26.5, 4.0), (27.0, 3.6), (27.0, 0.0)]
    piezas_torneadas(bm, [(1, perilla)], 48, ce, ue, ve, ae)
    moletear(bm, [(h * MM, r * MM) for h, r in perilla], 21.7 * MM, 26.3 * MM, 0.8 * MM, ce, ue, ve, ae, 2, alto=0.6)
    ob = objeto("micro_condensador_tornillo", cond.parent, [M_["metal_carro"], M_["negro_mate"],
                                                            moleteado(M_["negro_mate"])], bm,
                Matrix.Translation(ce) @ giro)
    ob["cv_recorrido_alto"], ob["cv_recorrido_bajo"], ob["cv_avance_por_vuelta"] = 0.0, -0.015, 0.0025
    reporte.append(f"micro_condensador_tornillo: perilla del elevador en su eje, recorrido 15 mm, {tris(ob)} tri")


tornillo_condensador()


def laminillas_iris():
    """Cada laminilla: medialuna; cerrada = la misma girada sobre su perno hasta tapar el centro."""
    def giro(p, piv, b):
        d = p - piv
        return piv + Vector((d.x * math.cos(b) - d.y * math.sin(b), d.x * math.sin(b) + d.y * math.cos(b)))

    def dist0(pts):                                # distancia del centro al polígono (0 si lo cubre)
        dm, dentro = 1e9, False
        for p, q in zip(pts, pts[1:] + pts[:1]):
            e = q - p
            t = max(0.0, min(1.0, -p.dot(e) / e.length_squared))
            dm = min(dm, (p + e * t).length)
            if (p.y > 0) != (q.y > 0) and 0 < p.x + (q.x - p.x) * -p.y / (q.y - p.y):
                dentro = not dentro
        return 0.0 if dentro else dm

    seg, abre, r_out = 8, math.radians(70), 13.0
    cerradas, abiertas = [], []
    for i in range(N_LAM):                         # abierta: medialuna escondida en el anillo, bajo la pared
        f0 = 2 * math.pi * i / N_LAM
        en = lambda r, t: Vector((r * math.cos(t), r * math.sin(t)))
        borde = [en(IRIS_ABIERTO, f0 + abre * k / seg) for k in range(seg + 1)]
        pts = borde + [en(r_out, f0 + abre * k / seg) for k in reversed(range(seg + 1))]
        piv = en(r_out + 0.6, f0 + abre * 0.94)   # perno cerca de un extremo; la punta barre hacia el centro
        sg = 1 if dist0([giro(p, piv, 0.1) for p in pts]) < dist0([giro(p, piv, -0.1) for p in pts]) else -1
        lo, hi = 0.0, 1.6
        for _ in range(40):
            mid = (lo + hi) / 2
            lo, hi = (mid, hi) if dist0([giro(p, piv, sg * mid) for p in pts]) > IRIS_CERRADO else (lo, mid)
        cerrada = [giro(p, piv, sg * hi) for p in pts]
        assert dist0(cerrada) <= IRIS_CERRADO + 0.05, "la laminilla no cierra"
        abiertas.append(pts)
        cerradas.append(cerrada)
    return cerradas, abiertas, seg


def iris():
    cerradas, abiertas, seg = laminillas_iris()
    rmax = max(p.length for ps in cerradas + abiertas for p in ps)
    assert rmax < 18.2, f"las laminillas salen de la caja del iris: {rmax:.1f} mm"
    me = bpy.data.meshes.new("iris")
    vs, fs, ks = [], [], []
    for i, (pc, pa) in enumerate(zip(cerradas, abiertas)):
        o = len(vs)
        for j, (p, q) in enumerate(zip(pa, pc)):
            k = j if j <= seg else 2 * seg + 1 - j          # posición a lo largo: teja que se monta en la siguiente
            z = (IRIS_H + 0.35 * k / seg - 0.05 * (j > seg)) * MM
            vs.append((p.x * MM, p.y * MM, z))
            ks.append((q.x * MM, q.y * MM, z))
        for j in range(seg):
            fs.append((o + j, o + j + 1, o + 2 * seg - j, o + 2 * seg + 1 - j))    # normal hacia abajo
    me.from_pydata(vs, [], fs)
    me.materials.append(M_["negro_gastado"])
    for p in me.polygons:
        p.use_smooth = False
    ob = bpy.data.objects.new("micro_iris", me)
    bpy.context.scene.collection.objects.link(ob)
    ob.parent = cond.parent
    ob.matrix_parent_inverse = Matrix.Identity(4)
    ob.shape_key_add(name="abierto")
    sk = ob.shape_key_add(name="cerrado", from_mix=False)
    for d, co in zip(sk.data, ks):
        d.co = co
    sk.value = 0.0                                # abierto por omisión; la página pone 1 − diafragma
    if me.polygons[0].normal.z > 0:
        reporte.append("iris: OJO, las laminillas miran hacia arriba")
    reporte.append(f"micro_iris: {N_LAM} laminillas, morph «cerrado» (agujero {IRIS_ABIERTO} → {IRIS_CERRADO} mm), "
                   f"{len(fs) * 2} tri")


iris()

# 5) laminilla real: 75 × 25 × 1, vidrio casi sin color con el canto verdoso, extremo esmerilado, cubreobjetos
# 22 × 22 × 0.17 y dos muestras, cada una en su nodo (la página enseña la de la práctica con material.visible):
#   cebolla: un pedacito de epidermis, membrana delgadísima y translúcida teñida con lugol (ámbar), con una esquina
#   doblada (donde hay dos capas se ve más oscura);
#   mejilla: frotis, capa delgada y extendida casi transparente con puntitos azules (azul de metileno).
# cv_opacidad (0–1): cuánto tapa cada material (hoy la página lo lee solo en «liquido»; aviso a A).
M_["vidrio_laminilla"]["cv_hex"], M_["vidrio_laminilla"]["cv_opacidad"] = "F3F7F5", 0.12
canto = material("vidrio_canto", "vidrio", "4E9C74", cv_opacidad=0.75)
esmerilado = material("esmerilado", "toon", "F3F1EA")
cebolla = material("muestra_cebolla", "vidrio", "C88F00", cv_opacidad=0.7)   # membrana translúcida
mejilla = material("muestra_mejilla", "toon", "BCD3EE", cv_opacidad=0.3)
puntos = material("muestra_mejilla_puntos", "toon", "1F4FA8")
# etiqueta a lápiz en el extremo esmerilado: un material por muestra con su prefijo (muestra_cebolla_*,
# muestra_mejilla_*), así se enseña solo la de la práctica igual que la muestra
lapiz_cebolla = material("muestra_cebolla_etiqueta", "plano", "55565C")
lapiz_mejilla = material("muestra_mejilla_etiqueta", "plano", "55565C")
# la gota de agua aplastada por el cubreobjetos: llena el cuadro de 22 mm con la orilla un poco ondulada y casi no se ve
# tipo liquido: es el que lee cv_opacidad en la página; en vidrio la hoja le pintaba encima el reflejo de la ventana y
# deslavaba la muestra
agua = material("agua_laminilla", "liquido", "EEF5F5", cv_opacidad=0.06)
_lapiz = "C:/Windows/Fonts/Inkfree.ttf"
LETRA_LAPIZ = bpy.data.fonts.load(_lapiz) if os.path.exists(_lapiz) else None


def caja(bm, x0, x1, y0, y1, z0, z1, m_cara, m_canto):
    v = [bm.verts.new((x * MM, y * MM, z * MM)) for z in (z0, z1) for y in (y0, y1) for x in (x0, x1)]
    for idx, mi in (((0, 2, 3, 1), m_cara), ((4, 5, 7, 6), m_cara), ((0, 1, 5, 4), m_canto), ((2, 6, 7, 3), m_canto),
                    ((0, 4, 6, 2), m_canto), ((1, 3, 7, 5), m_canto)):
        bm.faces.new([v[i] for i in idx]).material_index = mi


def abanico(bm, centro, borde, z, mi):
    """Polígono en abanico desde el centro (puntos en mm, z en mm)."""
    c0 = bm.verts.new((centro[0] * MM, centro[1] * MM, z * MM))
    vs = [bm.verts.new((x * MM, y * MM, z * MM)) for x, y in borde]
    for p, q in zip(vs, vs[1:] + vs[:1]):
        bm.faces.new((c0, p, q)).material_index = mi


# Capas delgadas (esmerilado, agua, lápiz, muestras): cada una en su nodo, hijo de micro_laminilla, con la malla en su
# z = 0 y la altura en la traslación. gltfpack cuantiza las posiciones en una sola cuadrícula para toda la escena (paso
# de 130 µm en ligera y alta, 33 µm en deluxe) y juntaba en un plano vidrio, agua, muestra, esmerilado y lápiz (estaban
# a 2–15 µm); en z = 0 todas redondean igual y la traslación del nodo no se cuantiza. Por nodo, además, Eevee y three.js
# las dibujan de abajo arriba: en la misma malla el agua se pintaba después de la cebolla y la deslavaba (tostada en vez
# de ámbar). Alturas (mm, sobre la cara de abajo): vidrio 1.2, esmerilado 1.205, agua 1.21, lápiz 1.215, muestras 1.22,
# puntos de la mejilla 1.23; el cubreobjetos (1.2–1.37) va con el vidrio (micro_laminilla_vidrio, origen en su cara de
# arriba).


def capa(nombre, z, mats, hacer):
    bm = bmesh.new()
    bm.faces.layers.int.new("moleteado")
    hacer(bm, z)
    return objeto(nombre, bpy.data.objects["micro_laminilla"], mats, bm, Matrix.Translation((0, 0, z * MM)))


def laminilla(bm):
    caja(bm, -37.5, 37.5, -12.5, 12.5, 0.2, 1.2, 0, 1)
    caja(bm, -11.0, 11.0, -11.0, 11.0, 1.2, 1.37, 0, 1)                       # cubreobjetos
    for x0, x1, y0, y1 in ((-37.5, 37.5, -12.5, -11.9), (-37.5, 37.5, 11.9, 12.5), (-37.5, -36.9, -11.9, 11.9),
                           (36.9, 37.5, -11.9, 11.9)):                         # el verde del canto, visto desde arriba (al ras: a 3 µm, al cuantizar subía 33 y tapaba el esmerilado en deluxe)
        e = [bm.verts.new((x * MM, y * MM, 1.2 * MM)) for x, y in ((x0, y0), (x1, y0), (x1, y1), (x0, y1))]
        bm.faces.new(e).material_index = 1


def capa_esmerilado(bm, z):                                                    # esmerilado para la etiqueta
    e = [bm.verts.new((x * MM, y * MM, z * MM)) for x, y in ((18, -12.5), (37.5, -12.5), (37.5, 12.5), (18, 12.5))]
    bm.faces.new(e).material_index = 0


def capa_agua(bm, z):                                                          # agua bajo el cubreobjetos
    borde = []
    for k in range(64):
        t = 2 * math.pi * k / 64
        c, s_ = math.cos(t), math.sin(t)
        r = 11.15 * (1 + 0.012 * math.sin(5 * t + 0.4) + 0.008 * math.sin(11 * t))
        borde.append((r * math.copysign(abs(c) ** 0.2, c), r * math.copysign(abs(s_) ** 0.2, s_)))
    abanico(bm, (0, 0), borde, z, 0)


def capa_lapiz(bm, z):
    # etiquetas a lápiz sobre el esmerilado (x 18–37.5 mm), de izquierda a derecha y renglones hacia −y
    r_ = 10.0
    for mi, renglones in ((0, ("Cebolla", "lugol")), (1, ("Mejilla", "azul de", "metileno"))):
        n = len(renglones)
        for k, t in enumerate(renglones):
            texto_en_cilindro(bm, t, 3.0 * MM, Vector((27.75 * MM, 0, z * MM - r_)), Vector((0, 0, 1)),
                              Vector((1, 0, 0)), Vector((0, 1, 0)), ((n - 1) / 2 - k) * 4.2 * MM, r_, mi, LETRA_LAPIZ, True)


rnd_muestras = np.random.default_rng(20261220)


def capa_cebolla(bm, z):
    # cebolla: rectángulo de 9 × 6.5 mm de orillas rasgadas, girado 12°, y una esquina doblada encima
    rnd = rnd_muestras
    g = math.radians(12)
    rot = lambda x, y: (x * math.cos(g) - y * math.sin(g), x * math.sin(g) + y * math.cos(g))
    esq = [(-4.5, -3.25), (4.5, -3.25), (4.5, 3.25), (-4.5, 3.25)]
    borde = []
    for (x0, y0), (x1, y1) in zip(esq, esq[1:] + esq[:1]):
        n = max(3, round(math.hypot(x1 - x0, y1 - y0)))
        nx, ny = (y1 - y0), -(x1 - x0)
        ln = math.hypot(nx, ny)
        for k in range(n):
            t, j = k / n, (rnd.random() - 0.5) * 0.5 if k else 0.0
            borde.append(rot(x0 + (x1 - x0) * t + nx / ln * j, y0 + (y1 - y0) * t + ny / ln * j))
    abanico(bm, (0, 0), borde, z, 0)
    abanico(bm, rot(3.3, 2.1), [rot(4.4, 3.2), rot(2.0, 3.2), rot(4.4, 0.9)], z + 0.003, 0)   # esquina doblada


# mejilla: frotis alargado de 19 × 6 mm, orillas deshilachadas, con células (puntos) repartidas
G2 = math.radians(-8)
rot2 = lambda x, y: (x * math.cos(G2) - y * math.sin(G2), x * math.sin(G2) + y * math.cos(G2))


def capa_mejilla(bm, z):
    rnd = rnd_muestras
    borde = []
    for k in range(48):
        t = 2 * math.pi * k / 48
        f = 1 + 0.10 * math.sin(5 * t + 0.7) + 0.06 * (rnd.random() - 0.5)
        borde.append(rot2(9.5 * math.cos(t) * f, 3.0 * math.sin(t) * f * (1 + 0.25 * math.cos(t))))
    abanico(bm, (0, 0), borde, z, 0)


def capa_puntos(bm, z):
    rnd = rnd_muestras
    for _ in range(70):
        while True:
            x, y = rnd.uniform(-1, 1), rnd.uniform(-1, 1)
            if x * x + y * y < 0.8:
                break
        cx, cy = rot2(x * 9.5, y * 3.0)
        r = rnd.uniform(0.18, 0.38)
        abanico(bm, (cx, cy), [(cx + r * math.cos(2 * math.pi * k / 6), cy + r * math.sin(2 * math.pi * k / 6))
                               for k in range(6)], z, 0)


for o in malla_de("micro_laminilla"):                                        # el vidrio también es capa: cara de arriba en su z = 0
    bpy.data.objects.remove(o)
capa("micro_laminilla_vidrio", 1.2, [M_["vidrio_laminilla"], canto], lambda bm, z: laminilla(bm))
capa("micro_laminilla_esmerilado", 1.205, [esmerilado], capa_esmerilado)
capa("micro_laminilla_agua", 1.21, [agua], capa_agua)
capa("micro_laminilla_lapiz", 1.215, [lapiz_cebolla, lapiz_mejilla], capa_lapiz)
capa("micro_laminilla_cebolla", 1.22, [cebolla], capa_cebolla)          # mismo orden de azar que antes: misma forma
capa("micro_laminilla_mejilla", 1.22, [mejilla], capa_mejilla)
capa("micro_laminilla_mejilla_puntos", 1.23, [puntos], capa_puntos)

# 4) foco LED blanco un poco frío (el amarillo es de halógeno); el material led es también la lente de arriba del
# condensador. La página lo pinta con LED_ON / LED_OFF del kit (aviso a A).
M_["led"]["cv_hex"] = "EEF4FF"

# 5b) portafiltros: aro bajo el iris con el filtro azul, que se abre de lado girando en su perno (nodo
# micro_portafiltros, hijo del condensador, origen en el perno, eje +Z de Blender = +Y del glTF; abre con +1.6 rad,
# hacia atrás, donde no hay nada abajo que se vea a través del filtro)
# FILTRO_OPACO: Gato decide. Con False (hoy) el filtro es vidrio azul y deja ver, oscuro, lo que tiene detrás (como
# el real); con True es un disco azul opaco, sin la media luna del condensador encimado.
FILTRO_OPACO = False
filtro = (material("filtro_azul", "toon", "2D6CC6") if FILTRO_OPACO
          else material("filtro_azul", "vidrio", "2D6CC6", cv_opacidad=0.9))
PERNO = Vector((-13.08, 13.08, 0)) * MM


def portafiltros():
    bm = bmesh.new()
    bm.faces.layers.int.new("moleteado")
    piezas_torneadas(bm, [(0, [(-28.4, 13.0), (-28.4, 16.0), (-30.0, 16.0), (-30.0, 13.0), (-28.4, 13.0)])],
                     64, Z0, X_, Y_, Z_)
    piezas_torneadas(bm, [(1, [(-29.2, 0.0), (-29.2, 13.0)])], 64, Z0, X_, Y_, Z_)          # filtro
    d = PERNO.normalized()
    w = Vector((-d.y, d.x, 0))
    pts = [d * 15.5 * MM + w * 2 * MM, d * 18.5 * MM + w * 2 * MM, d * 18.5 * MM - w * 2 * MM, d * 15.5 * MM - w * 2 * MM]
    vs = [bm.verts.new(p + Vector((0, 0, z * MM))) for z in (-28.6, -29.8) for p in pts]
    for idx in ((0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)):
        bm.faces.new([vs[i] for i in idx]).material_index = 0                 # brazo del aro
    ce, (ue, ve, ae) = Vector((PERNO.x, PERNO.y, -30.4 * MM)), marco((0, 0, 1))
    piezas_torneadas(bm, [(0, [(0.0, 0.0), (0.0, 1.6), (5.8, 1.6), (5.8, 0.0)])], 16, ce, ue, ve, ae)   # perno
    ob = objeto("micro_portafiltros", cond.parent, [M_["metal_carro"], filtro], bm, Matrix.Translation(PERNO))
    reporte.append(f"micro_portafiltros: aro con filtro azul en su perno, {tris(ob)} tri")


portafiltros()

# 6) grabado del ocular: «10×» grande en el collar negro, del lado que ve la cámara del taller («WF10×/18» ya va
# grabado en el tubo desde el modelo de detalle)
oc = malla_de("micro_ocular")[0]
me = oc.data
c, a = eje_de_lente(me)
d = Vector((1, -1, 0.95)).normalized()
u = (d - d.dot(a) * a).normalized()
v = a.cross(u)
bm = bmesh.new()
bm.from_mesh(me)
bm.faces.layers.int.get("moleteado") or bm.faces.layers.int.new("moleteado")
blanco = len(me.materials)
nt = texto_en_cilindro(bm, "10×", 4.2 * MM, c, u, v, a, -5.6 * MM, 14.27 * MM, blanco, siempre=True)
nombre_oc = oc.name
ob = nuevo_objeto(nombre_oc + "_dlx", oc, bm)
ob.data.materials.append(M_["grabado_blanco"])
bpy.data.objects.remove(oc)
ob.name = nombre_oc
ob["cv_grabado_dir"] = list(u)
reporte.append(f"micro_ocular: grabado «10×» ({nt} tri)")

# 6b) marca «Amoxtli» al frente de la base: la del modelo de detalle (17 mm, crema sobre crema) se leía como mancha;
# va de 46 mm de ancho en tinta café oscuro, para leerse en la vista de frente
base = malla_de("micro_base")[0]
me = base.data
mats = [m.name for m in me.materials]
bm = bmesh.new()
bm.from_mesh(me)
capa = bm.faces.layers.int.get("moleteado") or bm.faces.layers.int.new("moleteado")
vieja = mats.index("grabado_crema")
bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.material_index == vieja], context="FACES")
marca = material("grabado_marca", "plano", "4A3524")
R_PLANO = 10.0                                   # radio enorme: el texto envuelto queda plano sobre el frente
nt = texto_en_cilindro(bm, "Amoxtli", 10.0 * MM, Vector((0, -80.15 * MM + R_PLANO, 0)), Vector((0, -1, 0)),
                       Vector((1, 0, 0)), Vector((0, 0, 1)), 13.5 * MM, R_PLANO, len(mats), siempre=True)
nombre_b = base.name
ob = nuevo_objeto(nombre_b + "_dlx", base, bm)
ob.data.materials.append(marca)
bpy.data.objects.remove(base)
ob.name = nombre_b
reporte.append(f"micro_base: marca «Amoxtli» de 10 mm de alto ({nt} tri)")

# 9) tope de altura de la platina (lado derecho, junto al brazo): tornillo con contratuerca en una oreja de la platina
# que topa con una ceja del brazo 4 mm arriba. cv_tope_alto en el nodo de la platina: cuánto sube (m) desde donde
# está en el modelo; coincide con el «max» del 4× de la página.
TOPE = 4.0
pl, br = bpy.data.objects["micro_platina"], bpy.data.objects["micro_brazo"]


def prisma(bm, pts, z0, z1, mi, M=Matrix.Identity(4)):
    """Sólido de planta pts (mm, en orden contrario al reloj visto desde arriba) entre z0 y z1 (mm)."""
    ab = [bm.verts.new(M @ Vector((x * MM, y * MM, z0 * MM))) for x, y in pts]
    ar = [bm.verts.new(M @ Vector((x * MM, y * MM, z1 * MM))) for x, y in pts]
    bm.faces.new(list(reversed(ab))).material_index = mi
    bm.faces.new(ar).material_index = mi
    n = len(pts)
    for i in range(n):
        bm.faces.new((ab[i], ab[(i + 1) % n], ar[(i + 1) % n], ar[i])).material_index = mi


def tope():
    """Oreja en L de una pieza, metida 2 mm en el costado del bloque de la platina; tornillo vertical con cabeza
    moleteada abajo, contratuerca hexagonal arriba y punta a 4 mm de la ceja, que entra 1.5 mm en el costado del brazo
    y lleva dos tornillos de fijación. Todo arriba de la perilla del macro, para que se vea de lado."""
    inv = pl.matrix_world.inverted()             # piezas de la platina: del mundo a su nodo
    bm = bmesh.new()
    bm.faces.layers.int.new("moleteado")
    prisma(bm, [(14.0, 58.0), (22.0, 58.0), (22.0, 76.0), (17.4, 76.0), (17.4, 63.0), (14.0, 63.0)], 103.0, 106.0, 0, inv)
    ce = inv @ Vector((19.7 * MM, 72.0 * MM, 99.0 * MM))
    u_, v_, a_ = marco((0, 0, 1))
    cabeza = [(0.0, 0.0), (0.0, 2.8), (0.3, 3.2), (2.7, 3.2), (3.0, 2.8), (3.0, 1.4)]
    piezas_torneadas(bm, [(1, cabeza), (0, [(3.0, 1.4), (TOPE + 6.5, 1.4), (TOPE + 6.8, 1.0), (TOPE + 6.8, 0.0)])],
                     32, ce, u_, v_, a_)
    moletear(bm, [(h * MM, r * MM) for h, r in cabeza], 0.4 * MM, 2.6 * MM, 0.6 * MM, ce, u_, v_, a_, 2, alto=0.6)
    piezas_torneadas(bm, [(0, [(7.0, 0.0), (7.0, 2.9), (8.3, 2.9), (8.3, 0.0)])], 6, ce, u_, v_, a_)   # contratuerca
    ob = objeto("tope_platina", pl, [M_["metal_carro"], M_["negro_mate"], moleteado(M_["negro_mate"])], bm)
    # ceja: punta del tornillo en z 99 + TOPE + 6.8 = 109.8 → ceja 4 mm arriba
    z0 = 99.0 + TOPE + 6.8 + TOPE
    bm = bmesh.new()
    bm.faces.layers.int.new("moleteado")
    # escuadra: placa de plano contra el costado del brazo (entra en él) y la ceja que sale de su orilla de abajo
    prisma(bm, [(15.4, 70.0), (18.2, 70.0), (18.2, 88.0), (15.4, 88.0)], z0, z0 + 12.0, 0)
    prisma(bm, [(18.2, 70.0), (23.0, 70.0), (23.0, 78.0), (18.2, 78.0)], z0, z0 + 3.0, 0)
    for y in (76.0, 84.0):                       # dos tornillos que la sujetan al brazo, con la cabeza hacia fuera
        piezas_torneadas(bm, [(0, [(0.0, 0.0), (0.0, 1.7), (0.6, 1.4), (1.0, 0.0)])], 12,
                         Vector((18.2 * MM, y * MM, (z0 + 7.5) * MM)), *marco((1, 0, 0)))
    ob2 = objeto("tope_brazo", br, [M_["metal_carro"]], bm)
    pl["cv_tope_alto"], pl["cv_tope_bajo"] = TOPE * MM, -0.02
    reporte.append(f"tope de la platina: {TOPE} mm, {tris(ob) + tris(ob2)} tri")


tope()

# 10) anillo de ajuste de tensión del macrométrico (lado izquierdo, entre el brazo y la perilla); cv_tension (0 suelto,
# 1 duro) en el nodo del macro: el dato de fricción para Maitl
mac = bpy.data.objects["micro_tornillo_macro"]
bm = bmesh.new()
bm.faces.layers.int.new("moleteado")
ce, (ue, ve, ae) = mac.matrix_world.translation.copy(), marco((-1, 0, 0))
anillo = [(23.0, 22.6), (23.0, 24.6), (23.3, 24.9), (25.1, 24.9), (25.4, 24.6), (25.4, 22.6)]
piezas_torneadas(bm, [(0, anillo)], 96, ce, ue, ve, ae)
moletear(bm, [(h * MM, r * MM) for h, r in anillo], 23.4 * MM, 25.0 * MM, 0.7 * MM, ce, ue, ve, ae, 1, alto=0.6)
ob = objeto("anillo_tension", br, [M_["metal_carro"], moleteado(M_["metal_carro"])], bm)
mac["cv_tension"] = 0.5
reporte.append(f"anillo de tensión del macro: {tris(ob)} tri")


# 11) frasco gotero de aceite de inmersión (30 mL, vidrio ámbar) con su tapa de rosca y su gotero de goma, para la
# mesa: nodo micro_aceite atrás a la izquierda (−0.115, 0, −0.165 en el glTF; 28 dic, donde lo puso A en niveles.json), fuera del microscopio en frente, lado y
# 3/4 (a la derecha tapaba la base, el interruptor y el brazo en la vista de lado; ACEITE_POS de demo.js era 0.14, 0, −0.07 en el
# glTF). Por dentro se ve la pipeta de vidrio. La gota no viene aquí: la pone el gotero en la práctica (aviso a A).
def frasco_aceite():
    raiz = bpy.data.objects["microscopio"]
    nodo = bpy.data.objects.new("micro_aceite", None)
    bpy.context.scene.collection.objects.link(nodo)
    nodo.parent = raiz
    nodo.matrix_parent_inverse = Matrix.Identity(4)
    nodo.location = (-0.115, 0.165, MESA * MM)
    ambar = material("vidrio_ambar", "vidrio", "9A5B1E", cv_opacidad=0.75)
    etiqueta = material("etiqueta_aceite", "toon", "FFF4D6")
    franja = material("coral_aceite", "coral", "E8613C", cv_parejo=1)   # rojo parejo, como el anillo del 4×
    # la pipeta, de vidrio, sin brillo de sol: con el del hombro del frasco salían dos puntos blancos encimados
    # (21 dic) casi transparente pero que se lea vidrio: tubo hueco (pared de 0.5 mm) con aceite en la punta
    vidrio_pipeta = material("vidrio_pipeta", "vidrio", "D6E6EC", cv_opacidad=0.3, cv_brillo=0)
    aceite = material("aceite_inmersion", "vidrio", "E6C25A", cv_opacidad=0.55, cv_brillo=0)
    # cuerpo (frasco, etiqueta y letras), tapa y gotero: tres piezas. La tapa y el gotero son nodos propios, hijos de
    # micro_aceite, con el origen en el eje y su +Z de Blender (+Y del glTF) hacia arriba: la tapa se desenrosca
    # girando en Y y subiendo; el gotero (goma y pipeta) sale hacia arriba desde la boca de la tapa.
    bm = bmesh.new()
    bm.faces.layers.int.new("moleteado")
    piezas_torneadas(bm, [
        (0, [(0.0, 0.0), (0.0, 14.5), (0.4, 15.6), (2.0, 16.0), (30.0, 16.0), (31.5, 15.4), (34.5, 13.0), (37.0, 9.0),
             (38.0, 8.0), (43.5, 7.6)]),                                                     # frasco
        (1, [(8.0, 16.25), (25.0, 16.25)]),                                                  # etiqueta
        (2, [(20.5, 16.3), (23.0, 16.3)]),                                                   # franja
    ], 48, Z0, X_, Y_, Z_)
    nt = 0
    r_letras = (16.62 if NIVEL == "ligera" else 16.32) * MM   # en ligera, Decimate mueve la etiqueta y se comía la «I»
    for cuerpo, alto, h in (("ACEITE DE", 2.6, 16.2), ("INMERSIÓN", 2.6, 12.9), ("n = 1.515 · 30 mL", 1.5, 9.8)):
        nt += texto_en_cilindro(bm, cuerpo, alto * MM, Z0, Vector((0, -1, 0)), Vector((1, 0, 0)), Z_, h * MM,
                                r_letras, 3, siempre=not cuerpo.startswith("n ="))
    # arista dura en el hombro: con normales suaves el cilindro junto al hombro daba un segundo punto de brillo
    ob = objeto("frasco_aceite", nodo, [ambar, etiqueta, franja, M_["grabado_negro"]], bm, duras=18)
    bm = bmesh.new()
    bm.faces.layers.int.new("moleteado")
    tapa = [(43.5, 7.6), (43.5, 9.6), (54.4, 9.6), (55.0, 9.0), (55.0, 6.0)]
    piezas_torneadas(bm, [(0, tapa)], 48, Z0, X_, Y_, Z_)
    moletear(bm, [(h * MM, r * MM) for h, r in tapa], 44.5 * MM, 53.6 * MM, 0.9 * MM, Z0, X_, Y_, Z_, 1, alto=0.5)
    ob_t = objeto("micro_aceite_tapa", nodo, [M_["negro_mate"], moleteado(M_["negro_mate"])], bm,
                  Matrix.Translation((0, 0, 43.5 * MM)))
    bm = bmesh.new()
    bm.faces.layers.int.new("moleteado")
    piezas_torneadas(bm, [
        (0, [(55.0, 6.0), (56.0, 6.4), (59.0, 6.7), (66.0, 6.4), (70.0, 5.4), (72.5, 3.6), (74.0, 1.2), (74.3, 0.0)]),
        (1, [(5.0, 0.0), (5.5, 1.2), (8.0, 2.2), (55.0, 2.2)]),                              # pipeta
        (1, [(55.0, 1.7), (8.6, 1.7), (6.4, 0.7), (5.6, 0.0)]),                              # su hueco (normales adentro)
        (2, [(5.8, 0.0), (6.5, 0.6), (8.8, 1.6), (21.0, 1.6), (21.0, 0.0)]),                 # aceite en la punta
    ], 48, Z0, X_, Y_, Z_)
    ob_g = objeto("micro_aceite_gotero", nodo, [M_["hule_toon"], vidrio_pipeta, aceite], bm,
                  Matrix.Translation((0, 0, 55.0 * MM)))
    reporte.append(f"micro_aceite: frasco gotero de 30 mL ({nt} tri de letras, {tris(ob)} tri), tapa {tris(ob_t)} tri "
                   f"y gotero {tris(ob_g)} tri como nodos propios")


frasco_aceite()


# 12) vernier de la platina (ficha VE-M5: escala en mm y vernier). Las escalas en mm ya venían del modelo de detalle:
# la X en la barra del carro (se mueve con él) y la Y en el riel izquierdo de la platina (fijo). Cada vernier va en la
# otra pieza: el de X grabado en la platina, al ras, frente a la barra; el de Y en una lengüeta del carro que corre
# sobre el riel junto a su escala. 10 divisiones en 9 mm (lectura de 0.1 mm), con 0, 5 y 10 más largas.


def vernier():
    def rayas(bm, origen, paso, largo, ancho, z, mi):
        """origen: (x, y) de la raya 0; paso: vector entre rayas; largo: vector a lo largo de cada raya."""
        o, p, l = Vector((*origen, 0)), Vector((*paso, 0)), Vector((*largo, 0))
        w = p.normalized() * ancho / 2
        for i in range(11):
            k = 1.6 if i in (0, 5, 10) else 1.0
            c0 = o + p * i
            pts = [c0 - w, c0 + w, c0 + w + l * k, c0 - w + l * k]
            if (pts[1] - pts[0]).cross(pts[3] - pts[0]).z < 0:
                pts.reverse()
            bm.faces.new([bm.verts.new((q.x * MM, q.y * MM, z * MM)) for q in pts]).material_index = mi
    pl_ = bpy.data.objects["micro_platina"]
    inv = pl_.matrix_world.inverted()
    # X: en la platina (z 120), frente a la barra del carro (su escala empieza en y 15.5); cero bajo el eje óptico
    bm = bmesh.new()
    bm.faces.layers.int.new("moleteado")
    rayas(bm, (0.0, 14.9), (0.9, 0.0), (0.0, -1.2), 0.18, 120.0 + ALZA_PINTURA, 0)
    bm.transform(inv)
    ox = objeto("vernier_x", pl_, [M_["grabado_blanco"]], bm)
    # Y: lengüeta de 0.4 mm del carro sobre el riel (z 124), del frente del bloque (y −2.5) hacia −y, entre las rayas
    # de la escala (x −60.5…−58.2) y sus números (x −54.4…−53.3): las rayas del vernier tocan las de la escala, como en
    # uno de verdad, y los números quedan libres al lado (21 dic: antes iba encima de la orilla de los números y el «40»
    # se veía a través de la placa)
    car = bpy.data.objects["micro_carro"]
    bm = bmesh.new()
    bm.faces.layers.int.new("moleteado")
    prisma(bm, [(-58.1, -12.2), (-55.0, -12.2), (-55.0, -2.0), (-58.1, -2.0)], 124.0, 124.4, 0)
    rayas(bm, (-58.1, -2.9), (0.0, -0.9), (1.0, 0.0), 0.16, 124.4 + ALZA_PINTURA, 1)
    bm.transform(car.matrix_world.inverted())
    oy = objeto("vernier_y", car, [M_["metal_carro"], M_["grabado_negro"]], bm)
    reporte.append(f"vernier: X en la platina y Y en el carro, 10 divisiones en 9 mm, {tris(ox) + tris(oy)} tri")


vernier()


# 13) nada aparece de la nada: en la mesa, la caja de laminillas (estuche de 5: de ahí sale la laminilla de la
# práctica, su ranura queda vacía) y el librito de papel seda para limpiar el 100×. Cada uno en su nodo micro_*, en el
# suelo, fuera de lo que se ve del microscopio en frente, lado y 3/4 (coordenadas en mm del mundo).
CAJA_POS, PAPEL_POS = (120.0, -170.0, MESA), (0.0, -220.0, MESA)   # buscados para no encimarse en ninguna vista


def nodo_mesa(nombre, pos, giro=0.0):
    n = bpy.data.objects.new(nombre, None)
    bpy.context.scene.collection.objects.link(n)
    n.parent = bpy.data.objects["microscopio"]
    n.matrix_parent_inverse = Matrix.Identity(4)
    n.location = Vector(pos) * MM
    n.rotation_euler.z = giro
    return n


def caja_laminillas():
    """Estuche de plástico de 5 ranuras (85 × 24 × 30 mm), abierto, con la tapa al lado; 4 laminillas paradas con el
    esmerilado arriba y la ranura de en medio vacía."""
    nodo = nodo_mesa("micro_caja_laminillas", CAJA_POS)
    plastico = material("plastico_caja", "toon", "7FA9C4")
    bm = bmesh.new()
    bm.faces.layers.int.new("moleteado")
    L, W, H, e = 85.0, 24.0, 30.0, 1.6
    caja(bm, -L / 2, L / 2, -W / 2, W / 2, 0.0, e, 0, 0)                                   # fondo
    caja(bm, -L / 2, L / 2, -W / 2, -W / 2 + e, e, H, 0, 0)                                # paredes
    caja(bm, -L / 2, L / 2, W / 2 - e, W / 2, e, H, 0, 0)
    caja(bm, -L / 2, -L / 2 + e, -W / 2 + e, W / 2 - e, e, H, 0, 0)
    caja(bm, L / 2 - e, L / 2, -W / 2 + e, W / 2 - e, e, H, 0, 0)
    paso = (W - 2 * e) / 5
    for k in range(1, 5):                                                                  # separadores de ranura
        y = -W / 2 + e + paso * k
        caja(bm, -L / 2 + e, -L / 2 + 6, y - 0.4, y + 0.4, e, H - 4, 0, 0)
        caja(bm, L / 2 - 6, L / 2 - e, y - 0.4, y + 0.4, e, H - 4, 0, 0)
    for k in (0, 1, 3, 4):                                                                 # laminillas paradas
        y = -W / 2 + e + paso * (k + 0.5)
        caja(bm, -37.5, 37.5, y - 0.5, y + 0.5, e + 0.4, e + 0.4 + 25.0, 2, 1)     # caras grandes de vidrio
        caja(bm, 18.0, 37.5, y - 0.52, y + 0.52, e + 0.4 + 18.6, e + 0.4 + 25.0, 3, 3)    # esmerilado arriba
    # tapa al lado, boca abajo
    caja(bm, -L / 2, L / 2, W / 2 + 6, W / 2 + 6 + W + 1, 0.0, 8.0, 0, 0)
    ob = objeto("caja_laminillas", nodo, [plastico, M_["vidrio_laminilla"], canto, esmerilado], bm)
    # la de la práctica, guardada en la ranura de en medio: así empieza (con la funda puesta); Maitl la esconde cuando
    # la laminilla de la platina (micro_laminilla) aparece, y al revés (cv_guardada)
    bm = bmesh.new()
    bm.faces.layers.int.new("moleteado")
    y = -W / 2 + e + paso * 2.5
    caja(bm, -37.5, 37.5, y - 0.5, y + 0.5, e + 0.4, e + 0.4 + 25.0, 0, 1)
    caja(bm, 18.0, 37.5, y - 0.52, y + 0.52, e + 0.4 + 18.6, e + 0.4 + 25.0, 2, 2)
    og = objeto("caja_laminilla_guardada", nodo, [M_["vidrio_laminilla"], canto, esmerilado], bm)
    nodo["cv_guardada"] = "caja_laminilla_guardada"
    reporte.append(f"micro_caja_laminillas: estuche de 5 con 4 laminillas y la tapa, {tris(ob)} tri; la guardada "
                   f"{tris(og)} tri")


def papel_seda():
    """Librito de papel seda para lentes (100 × 60 mm, 4 mm): portada con rótulo y una hoja asomando."""
    nodo = nodo_mesa("micro_papel_seda", PAPEL_POS)
    portada = material("portada_papel_seda", "toon", "E9EEF2")
    hoja = material("papel_seda", "toon", "FBFBF7")
    franja_p = material("coral_papel_seda", "coral", "2E7DB8", cv_parejo=1)
    bm = bmesh.new()
    bm.faces.layers.int.new("moleteado")
    caja(bm, -50.0, 50.0, -30.0, 30.0, 0.0, 4.0, 0, 0)
    caja(bm, -46.0, 50.0, -27.0, 27.0, 4.0, 4.25, 1, 1)                                    # hoja que asoma
    caja(bm, -50.0, -36.0, -30.0, 30.0, 4.0, 4.4, 2, 2)                                    # lomo con franja
    caja(bm, -46.0, 50.0, -27.0, 27.0, 4.4, 4.6, 0, 0)                                     # portada encima
    nt = 0
    for t, alto, y in (("PAPEL SEDA", 6.0, 8.0), ("para lentes", 4.5, -2.0), ("50 hojas", 3.5, -12.0)):
        nt += texto_en_cilindro(bm, t, alto * MM, Vector((7.0 * MM, 0, 4.61 * MM - 10.0)), Vector((0, 0, 1)),
                                Vector((1, 0, 0)), Vector((0, 1, 0)), y * MM, 10.0, 3, siempre=t == "PAPEL SEDA")
    ob = objeto("papel_seda", nodo, [portada, hoja, franja_p, M_["grabado_negro"]], bm)
    reporte.append(f"micro_papel_seda: librito de papel seda ({nt} tri de letras), {tris(ob)} tri")


caja_laminillas()
papel_seda()


# 14) funda de plástico (decisión de Gato): la práctica empieza con el microscopio enfundado. Nodo micro_funda con dos
# mallas: funda_puesta (sobre el microscopio, lechosa, con pliegues que se abren hacia el dobladillo) y funda_doblada
# (quitada: doblada en la mesa, sin tapar nada en frente, lado ni 3/4). Maitl enseña una u otra (cv_puesta, cv_quitada).
# buscado como la caja y el papel, con 12 mm de holgura (21 dic: en (220, 10) se veía de lado como charola bajo la base)
FUNDA_POS, FUNDA_GIRO = (270.0, -110.0, MESA), math.radians(-15)
# (z, centro x, centro y, semieje x, semieje y) en mm: sigue al microscopio (base ancha, cabeza inclinada al frente)
FUNDA_PERFIL = [(-2, 8, 12, 104, 124), (120, 8, 10, 98, 118), (185, 4, -8, 78, 116), (245, 0, -18, 64, 122),
                (300, 0, -48, 50, 86), (340, 0, -54, 34, 64), (356, 0, -54, 14, 30), (360, 0, -54, 0.5, 0.5)]


def funda():
    nodo = nodo_mesa("micro_funda", (0.0, 0.0, 0.0))
    nodo["cv_puesta"], nodo["cv_quitada"] = "funda_puesta", "funda_doblada"
    lechosa = material("plastico_funda", "vidrio", "EEF1EE", cv_opacidad=0.55, cv_brillo=0)
    bm = bmesh.new()
    bm.faces.layers.int.new("moleteado")
    N, anillos = lados_de(64), []
    for k in range(len(FUNDA_PERFIL) - 1):
        a, b = FUNDA_PERFIL[k], FUNDA_PERFIL[k + 1]
        pasos = 6 if b[0] - a[0] > 30 else 3
        for s in range(pasos):
            t = s / pasos
            anillos.append([a[i] + (b[i] - a[i]) * t for i in range(5)])
    anillos.append(list(FUNDA_PERFIL[-1]))
    filas = []
    for z, cx, cy, rx, ry in anillos:
        caida = max(0.0, 1 - z / 330)                                   # los pliegues se abren hacia abajo
        fila = []
        for j in range(N):
            th = 2 * math.pi * j / N
            pl = 1 + (0.02 + 0.10 * caida) * math.sin(9 * th + 1.7 * math.sin(3 * th) + 0.01 * z)
            zz = z + (10 * caida * math.sin(5 * th + 0.8) if z < 10 else 0)   # dobladillo ondulado
            fila.append(bm.verts.new((Vector((cx + rx * pl * math.cos(th), cy + ry * pl * math.sin(th), zz))) * MM))
        filas.append(fila)
    for f0, f1 in zip(filas, filas[1:]):
        for j in range(N):
            f = bm.faces.new((f0[j], f0[(j + 1) % N], f1[(j + 1) % N], f1[j]))
            f.smooth = True
    objeto("funda_puesta", nodo, [lechosa], bm)
    # quitada (21 dic): doblada en la mesa como queda el plástico de verdad, no una charola: tres capas delgadas (la
    # lámina doblada sobre sí misma), cada una un poco corrida y girada, de orilla blanda e irregular y con arrugas; las
    # orillas de las capas de arriba dibujan los dobleces sobre las de abajo
    bm = bmesh.new()
    bm.faces.layers.int.new("moleteado")
    NA, NR = lados_de(72), max(4, round(8 * F_LADOS ** 0.5))

    def capa(esc, dx, dy, giro, zb, fa):
        def orilla(th):
            c, s = math.cos(th), math.sin(th)
            f = 1 + 0.05 * math.sin(3 * th + fa) + 0.03 * math.sin(7 * th + 2 * fa) + 0.015 * math.sin(13 * th + fa)
            return 75 * esc * f * math.copysign(abs(c) ** (2 / 3.2), c), 52 * esc * f * math.copysign(abs(s) ** (2 / 3.2), s)

        def alto(x, y, t):
            arruga = (0.9 * math.sin(0.21 * x + 0.13 * y + fa) * math.sin(0.17 * y - 0.08 * x)
                      + 0.5 * math.sin(0.33 * x - 0.27 * y + 2 * fa))
            return zb + (1.6 + arruga) * (1 - t ** 3) ** 0.5 + 0.3

        cg, sg = math.cos(giro), math.sin(giro)
        P = lambda x, y, z: bm.verts.new(Vector((x * cg - y * sg + dx, x * sg + y * cg + dy, z)) * MM)
        centro = P(0, 0, alto(0, 0, 0))
        anillos = []
        for k in range(1, NR + 1):
            t = k / NR
            anillos.append([P(x * t, y * t, alto(x * t, y * t, t))
                            for x, y in (orilla(2 * math.pi * j / NA) for j in range(NA))])
        piso = [P(*orilla(2 * math.pi * j / NA), zb) for j in range(NA)]
        for j in range(NA):
            j2 = (j + 1) % NA
            bm.faces.new((centro, anillos[0][j], anillos[0][j2])).smooth = True
            for a_, b_ in zip(anillos, anillos[1:] + [piso]):
                bm.faces.new((a_[j], b_[j], b_[j2], a_[j2])).smooth = True
        bm.faces.new(list(reversed(piso)))

    for esc, dx, dy, giro, zb, fa in ((1.0, 0, 0, 0.0, 0.0, 0.7), (0.9, 4, -3, 0.07, 1.9, 2.1), (0.78, -3, 4, -0.05, 3.8, 4.0)):
        capa(esc, dx, dy, giro, zb, fa)
    # doblada son varias capas: lechosa casi opaca y con sombra (en vidrio plano no se leían los pliegues)
    doblada = objeto("funda_doblada", nodo, [material("plastico_funda_doblada", "toon", "E6EAE3", cv_opacidad=0.85)], bm)
    doblada.location, doblada.rotation_euler.z = Vector(FUNDA_POS) * MM, FUNDA_GIRO
    reporte.append(f"micro_funda: puesta {tris(bpy.data.objects['funda_puesta'])} tri, doblada {tris(doblada)} tri")


funda()


# 15) revisión del coordinador (21 dic) sobre las mallas que vienen del modelo de detalle
def islas(bm):
    """Caras conectadas de un bmesh, en listas."""
    vis, out = set(), []
    for f in bm.faces:
        if f.index in vis:
            continue
        st, comp = [f], []
        vis.add(f.index)
        while st:
            g = st.pop()
            comp.append(g)
            for e in g.edges:
                for h in e.link_faces:
                    if h.index not in vis:
                        vis.add(h.index)
                        st.append(h)
        out.append(comp)
    return out


def tornillos_del_brazo():
    """Los dos tornillos de cada lado de la cabeza (z 218, a la misma altura) se leían como ojos en la vista de lado:
    van a la orilla de atrás, uno arriba del otro. Y la ranura de los 6 tornillos del brazo (placa de 3.8 × 1.8 mm sobre
    una cabeza abombada de 4.8 mm) se salía de la cabeza: se achica a 2.6 × 0.6 mm en su centro."""
    ob = next(o for o in malla_de("micro_brazo") if o.name not in ("tope_brazo", "anillo_tension"))   # la de detalle
    W = ob.parent.matrix_world                  # la malla ya está en el espacio de su nodo
    Wi = W.inverted()
    bm = bmesh.new()
    bm.from_mesh(ob.data)
    mats = [m.name for m in ob.data.materials]
    movidos = ranuras = 0
    for comp in islas(bm):
        vs = {v for f in comp for v in f.verts}
        P = [W @ v.co / MM for v in vs]
        lo = Vector([min(p[i] for p in P) for i in range(3)])
        hi = Vector([max(p[i] for p in P) for i in range(3)])
        if max(hi - lo) > 6 or abs(lo.x) < 17:
            continue
        c = (lo + hi) / 2
        rv = {v for f in comp if mats[f.material_index] == "grabado_negro" for v in f.verts}
        if rv:                                                         # ranura: largo en y, ancho en z
            for v in rv:
                p = W @ v.co / MM
                v.co = Wi @ (Vector((p.x, c.y + (p.y - c.y) * 0.68, c.z + (p.z - c.z) * 0.33)) * MM)
            ranuras += 1
        if 214 < c.z < 222:                                            # tornillo de la cabeza (cuerpo o ranura)
            d = Vector((0, 33.0 - c.y, (206.0 if c.y < 10 else 230.0) - c.z))
            for v in vs:
                v.co = Wi @ (W @ v.co + d * MM)
            movidos += 1
    assert ranuras == 6 and movidos == 8, (ranuras, movidos)
    bm.to_mesh(ob.data)
    bm.free()
    reporte.append(f"tornillos del brazo: {movidos // 2} de la cabeza a la orilla de atrás, {ranuras} ranuras achicadas")


tornillos_del_brazo()


def clavija():
    """El cable acababa abierto en el aire (y 340 mm): termina en una clavija de dos patas (NEMA 1-15, la de México),
    acostada en la mesa (z −3.5) y en la dirección del cable."""
    base = bpy.data.objects["micro_base"]
    inv = base.matrix_world.inverted()
    fin, d = Vector((-10.0, 340.2, -1.4)), Vector((0.243, 0.970, 0.0)).normalized()   # punta y dirección del cable
    M = inv @ Matrix.Translation(Vector((fin.x, fin.y, 0)) * MM) @ Matrix.Rotation(math.atan2(d.y, d.x), 4, "Z")
    bm = bmesh.new()
    bm.faces.layers.int.new("moleteado")
    prisma(bm, [(9.0, -7.0), (31.0, -8.0), (33.0, -6.5), (33.0, 6.5), (31.0, 8.0), (9.0, 7.0)], -3.5, 7.5, 0, M)  # cuerpo
    for y in (-6.35, 6.35):                                                                           # patas
        prisma(bm, [(33.0, y - 0.75), (48.0, y - 0.75), (48.0, y + 0.75), (33.0, y + 0.75)], -1.1, 5.2, 1, M)
    ce = M @ Vector((0, 0, -1.4 * MM))
    u_, v_, a_ = marco(inv.to_3x3() @ d)
    piezas_torneadas(bm, [(0, [(-1.0, 2.0), (3.0, 2.3), (7.0, 3.2), (9.5, 3.4)])], 24, ce, u_, v_, a_)   # alivio
    ob = objeto("clavija", base, [M_["hule_toon"], M_["metal_carro"]], bm)
    reporte.append(f"clavija al final del cable: {tris(ob)} tri")


clavija()


def alzar_grabados():
    """Pintura (materiales grabado*) sobre una superficie de su misma malla, a menos de ALZA_PINTURA: se corre por la
    normal de la cara más cercana (en la forma base) hasta esa distancia (ver ALZA_PINTURA). La que va por dentro no
    se toca."""
    movidos = 0
    for o in [o for o in bpy.data.objects if o.type == "MESH"]:
        me = o.data
        gi = {i for i, m in enumerate(me.materials) if m and m.name.startswith("grabado")}
        sup = [p for p in me.polygons if p.material_index not in gi]
        if not gi or not sup:
            continue
        formas = me.shape_keys.key_blocks if me.shape_keys else []
        esc = o.matrix_world.to_scale().x
        vs = [v.co.copy() for v in me.vertices]
        arbol = BVHTree.FromPolygons(vs, [list(p.vertices) for p in sup])
        de_sup = {i for p in sup for i in p.vertices}
        for i in {i for p in me.polygons if p.material_index in gi for i in p.vertices} - de_sup:
            loc, nor, _, d = arbol.find_nearest(vs[i])
            falta = ALZA_PINTURA * MM / esc - d
            if loc is not None and falta > 0 and (vs[i] - loc).dot(nor) >= 0:
                me.vertices[i].co = vs[i] + nor * falta
                for kb in formas:                 # morph: la pintura se corre igual en cada forma
                    kb.data[i].co += nor * falta
                movidos += 1
    reporte.append(f"grabados: {movidos} vértices alzados a {ALZA_PINTURA} mm de su superficie")


alzar_grabados()


# 16) ligera: las mallas grandes se simplifican (Decimate, que el .glb se lleva aplicado y la hoja también dibuja)
# para caber en 170 KB; se quedan como están la laminilla (etiquetas que usa la práctica), el carro (simplificado, el
# bisel de la barra se doblaba sobre la escala X: rayas dobles en el cuadro Vernier X), las mallas con morph y las
# de cromo (objetivos, revólver, puntas): simplificadas, sus bandas de brillo salían en zigzag
DECIMAR = {"ligera": 0.31}.get(NIVEL)
if DECIMAR:
    for o in [o for o in bpy.data.objects if o.type == "MESH"]:
        if (len(o.data.polygons) > 400 and not o.data.shape_keys and o.parent.name not in ("micro_laminilla", "micro_carro")
                and "cromo_objetivos" not in o.data.materials and "metal_pintado_moleteado" not in o.data.materials):
            md = o.modifiers.new("ligera", "DECIMATE")
            md.ratio = DECIMAR
            # las letras y rayas grabadas (WF10×/18, escalas, marca) no se tocan: se protegen con un grupo de vértices
            gr = {i for i, m in enumerate(o.data.materials) if m and m.name.startswith("grabado")}
            vs = {v for p in o.data.polygons if p.material_index in gr for v in p.vertices}
            if vs:
                g = o.vertex_groups.new(name="grabado")
                g.add(list(vs), 1.0, "REPLACE")
                md.vertex_group, md.invert_vertex_group, md.vertex_group_factor = "grabado", True, 10.0
    bpy.context.view_layer.update()


# ---------------------------------------------------------------- 4. revisar: mismos nodos, pivotes y materiales
def revisar():
    malos = []
    for n, M in pivotes.items():
        o = bpy.data.objects.get(n)
        if o is None:
            malos.append(f"falta el nodo {n}")
        elif max(abs(x - y) for a_, b_ in zip(o.matrix_world, M) for x, y in zip(a_, b_)) > 1e-6:
            malos.append(f"{n}: el pivote se movió")
    for o in bpy.data.objects:
        if o.type == "MESH":
            if not o.parent or not o.parent.name.startswith("micro_"):
                malos.append(f"{o.name} sin nodo micro_*")
            for m in o.data.materials:
                if "cv_tipo" not in m:
                    malos.append(f"{o.name}: material {m.name} sin cv_tipo")
    return malos


malos = revisar()
_dg = bpy.context.evaluated_depsgraph_get()
tri1 = sum(len(p.vertices) - 2 for o in bpy.data.objects if o.type == "MESH" for p in o.evaluated_get(_dg).data.polygons)
for r in reporte:
    print("DLX", r)
print(f"DLX triangulos: detalle {tri0} → {NIVEL} {tri1}")
print("DLX revisar:", "bien (mismos nodos, pivotes y materiales)" if not malos else "; ".join(malos))
assert not malos, malos

# ---------------------------------------------------------------- 5. guardar y exportar
if BLEND:
    bpy.ops.wm.save_as_mainfile(filepath=BLEND)
# con Decimate (ligera) el exportador toma los materiales de la copia evaluada, que no se entera de los extras cambiados
# desde Python: sin esto el .glb ligera salía con los cv_* del modelo de detalle (led FFE9B0, metal sin bandas, sin grano)
for m in bpy.data.materials:
    m.update_tag()
bpy.context.view_layer.update()
bpy.ops.export_scene.gltf(filepath=SALIDA, export_format="GLB", export_yup=True, export_apply=True,
                          export_extras=True, export_cameras=False, export_lights=False, export_texcoords=False,
                          export_normals=True, export_materials="EXPORT")
print("DLX LISTO", SALIDA)
