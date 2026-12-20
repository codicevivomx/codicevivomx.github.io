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
"""
import math
import os
import sys

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector
from mathutils.kdtree import KDTree

ARGS = sys.argv[sys.argv.index("--") + 1:]
ENTRADA, SALIDA = ARGS[0], ARGS[1]
BLEND = ARGS[2] if len(ARGS) > 2 else None
MM = 0.001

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
GRANO, TEMBLOR = 0.25, 0.015                     # papel limpio: grano muy leve y orilla de pincel casi quieta
CRESTA = {"2B2D33": "8D919B"}                     # moleteado sobre negro: tono de las crestas, para que se lea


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


def moletear(bm, perf, h0, h1, paso, c, u, v, a, mat, alto=0.42, holgura=0.015 * MM):
    """Rombos (moleteado en diamante) sobre el perfil entre h0 y h1: cuadrícula con alturas en ajedrez, cada cuadro
    partido por la diagonal de los dos bajos → pirámides de base rombo, con las aristas a 45° del eje."""
    c = Vector(c)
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


def texto_en_cilindro(bm, cuerpo, alto, c, u, v, a, h_centro, r, mat):
    """Texto plano de Blender envuelto en el cilindro de radio r (pintura de relleno sobre el grabado)."""
    cu = bpy.data.curves.new("t", "FONT")
    cu.body = cuerpo
    cu.size = alto
    cu.align_x = "CENTER"
    cu.align_y = "CENTER"
    cu.resolution_u = 2
    cu.fill_mode = "FRONT"
    if FUENTE:
        cu.font = FUENTE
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
    me = bpy.data.meshes.new(nombre)
    for m in viejo_ob.data.materials:
        me.materials.append(m)
    bm.normal_update()
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(nombre, me)
    bpy.context.scene.collection.objects.link(ob)
    ob.parent = viejo_ob.parent
    ob.matrix_parent_inverse = Matrix.Identity(4)
    ob.matrix_basis = Matrix.Identity(4)
    try:
        me.set_sharpness_by_angle(angle=math.radians(40), keep_sharp_edges=True)
    except AttributeError:
        pass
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
        if base.get("cv_hex") in CRESTA:          # negro: las crestas un tono más claro (como lee el del revólver)
            m["cv_hex"] = CRESTA[base["cv_hex"]]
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
reporte = []
# grabado en negrita (se lee mejor de cerca); si no está, la fuente de Blender
_negrita = "C:/Windows/Fonts/arialbd.ttf"
FUENTE = bpy.data.fonts.load(_negrita) if os.path.exists(_negrita) else None

# ---------------------------------------------------------------- 2. objetivos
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
    perf = cortar(perfil(me, c, a), [b_lo, b_hi])
    bm = bmesh.new()
    bm.faces.layers.int.new("moleteado")          # la capa antes de las caras (crearla después las invalida)
    caras = tornear(bm, perf, 96, c, u, v, a)
    material_desde_viejo(bm, caras, me, ("grabado", "banda"))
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
        nt += texto_en_cilindro(bm, cuerpo, alto, c, u, v, a, h, r_txt + 0.05 * MM, negro)
        h += alto * 0.54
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
        nm += len(moletear(bm, perf, h0 * MM, h1 * MM, paso * MM, c, u, v, a, mat))
    viejo_nombre = viejo.name
    ob = nuevo_objeto(viejo_nombre + "_dlx", viejo, bm)
    ob.data.materials.append(moleteado(me.materials[0]))
    bpy.data.objects.remove(viejo)
    ob.name = viejo_nombre
    reporte.append(f"{nodo}: moleteado de {paso} mm ({nm} tri){', torneado 128 lados' if nodo == 'micro_revolver' else ''}, "
                   f"{tris(ob)} tri")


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
tri1 = sum(tris(o) for o in bpy.data.objects if o.type == "MESH")
for r in reporte:
    print("DLX", r)
print(f"DLX triangulos: detalle {tri0} → deluxe {tri1}")
print("DLX revisar:", "bien (mismos nodos, pivotes y materiales)" if not malos else "; ".join(malos))
assert not malos, malos

# ---------------------------------------------------------------- 5. guardar y exportar
if BLEND:
    bpy.ops.wm.save_as_mainfile(filepath=BLEND)
bpy.ops.export_scene.gltf(filepath=SALIDA, export_format="GLB", export_yup=True, export_apply=True,
                          export_extras=True, export_cameras=False, export_lights=False, export_texcoords=False,
                          export_normals=True, export_materials="EXPORT")
print("DLX LISTO", SALIDA)
