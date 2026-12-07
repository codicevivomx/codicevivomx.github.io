"""Común de los instrumentos del carril C (balanza, probeta, mechero): mismo flujo y estilo que el microscopio.

Qué da:
  · escena NPR del taller (kit: formas, npr, revision), sin tocar el kit;
  · la paleta de la familia del microscopio (crema FFF4D6, negro mate 2B2D33, metal pintado, un acento coral);
  · utilidades del script del microscopio (unir, pivote, colgar_de, losa, grabados nítidos de malla);
  · registro de partes con nombre `<id>_*` y pivote en el eje de su movimiento;
  · revisión: renders (frente, isométrico, de cerca, silueta), conteo y prueba de piezas que se atraviesan;
  · exportación a .glb con el MISMO contrato que `microscopio/fuentes/exportar-microscopio.py`:
    materiales simples con extras {cv_tipo, cv_hex, cv_gris} (la página arma el NPR con npr.js), sin contornos,
    nombres y pivotes intactos, Z arriba → Y arriba. gltfpack lo comprime después (exportar.sh).

Cada material lleva sus extras desde que nace (no hay tabla MATS aparte, como en el microscopio).
Mundo: Z arriba, el usuario en −Y (frente), base en z = 0, metros a escala real.
"""
import json
import math
import os
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(AQUI, "..", "..", "..", ".."))
MODELOS = os.path.join(REPO, "plantilla", "modelos")
sys.path.insert(0, os.path.join(MODELOS, "kit"))

import bmesh  # noqa: E402
import bpy  # noqa: E402
from mathutils import Matrix, Vector  # noqa: E402
from mathutils.bvhtree import BVHTree  # noqa: E402

import formas  # noqa: E402
import npr  # noqa: E402
import revision  # noqa: E402

CREMA, NEGRO, CORAL = "FFF4D6", "2B2D33", "D9694F"
TEMP = os.path.join(os.environ.get("TEMP", os.path.expanduser("~")), "carril-C")
os.makedirs(TEMP, exist_ok=True)

sc = None
M = {}
PARTES = {}
CONTORNO = []


# ---------------------------------------------------------------- escena y materiales
def iniciar():
    """Escena de prueba del kit en Eevee NPR + materiales de la familia."""
    global sc
    sc, suelo, _ = revision.escena_prueba()
    suelo.hide_render = True
    npr.preparar_eevee()
    sol = bpy.data.lights.get("sol_tarde")
    if sol:
        sol.angle = math.radians(9)               # sombra de orilla suave (el sol del kit es de orilla dura)
    M.clear()
    PARTES.clear()
    CONTORNO.clear()
    M["crema"] = toon("crema_toon", CREMA, papel=0.35, giro_sombra=0.08, sat_sombra=1.1)
    M["negro"] = toon("negro_mate", NEGRO, papel=0.6, sombra=0.62, luz=1.45, borde=0.35)
    M["metal"] = metal("metal_pintado", 0.42, "ADAEB3")
    M["cromo"] = metal("cromo_pulido", 0.55, "C3C4C8")
    M["acero"] = metal("metal_carro", 0.30, "95969C")
    M["grabado_negro"] = plano("grabado_negro", "1C1C21")
    M["grabado_blanco"] = plano("grabado_blanco", "F1F0EA")
    M["coral"] = toon("coral_interruptor", CORAL, tipo="coral", papel=0.0, giro_sombra=0.0, sat_sombra=1.0, sombra=0.78)
    return sc


def _extras(m, tipo, hx, gris=0.0):
    m["cv_tipo"], m["cv_hex"], m["cv_gris"] = tipo, hx, gris
    return m


def toon(nombre, hx, tipo="toon", **kw):
    return _extras(npr.material_toon(nombre, hx, **kw), tipo, hx)


def metal(nombre, gris, hx):
    return _extras(npr.material_metal_pintado(nombre, gris=gris), "metal", hx, gris)


def plano(nombre, hx, tipo="plano", factor=1.0):
    """Emisión plana (grabados y escalas nítidos, sin rampa)."""
    m, nt = npr._nuevo(nombre)
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (*[c * factor for c in npr.lin(hx)], 1)
    nt.links.new(em.outputs[0], next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL").inputs["Surface"])
    m["hex"] = hx
    return _extras(m, tipo, hx)


def vidrio(nombre, hx="D6EAF7", alfa=0.24):
    m, nt = npr._nuevo(nombre)
    col = npr.rampa_pintada(nt, tuple(npr.lin(hx)), papel=0.0, borde=0.7)
    v = nt.nodes.new("ShaderNodeValue")
    v.outputs[0].default_value = alfa
    m["hex"] = hx
    return _extras(npr._salida(m, col, alfa=v.outputs[0]), "vidrio", hx)


# ---------------------------------------------------------------- mallas
def rect_redondo(w, h, r, seg):
    """Rectángulo redondeado (antihorario) centrado en el origen."""
    pts = []
    for cx, cy, a0 in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180),
                       (w / 2 - r, -h / 2 + r, 270)):
        for k in range(seg + 1):
            a = math.radians(a0 + 90 * k / seg)
            pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return pts


def malla(nombre, bm, mat, suave=True, recalc=True):
    if recalc:
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    me = bpy.data.meshes.new(nombre)
    bm.to_mesh(me)
    bm.free()
    if suave:
        formas._suave(me)
    me.materials.append(mat)
    ob = bpy.data.objects.new(nombre, me)
    sc.collection.objects.link(ob)
    return ob


def loft(bm, anillos, tapa0=True, tapa1=True):
    """Une anillos (listas de Vector del mismo largo); tapas en abanico al centro."""
    vs = [[bm.verts.new(p) for p in a] for a in anillos]
    n = len(vs[0])
    for i in range(len(vs) - 1):
        for k in range(n):
            bm.faces.new((vs[i][k], vs[i][(k + 1) % n], vs[i + 1][(k + 1) % n], vs[i + 1][k]))
    for usar, a, inv in ((tapa0, vs[0], True), (tapa1, vs[-1], False)):
        if usar:
            c = bm.verts.new(sum((v.co for v in a), Vector()) / n)
            for k in range(n):
                f = (a[k], a[(k + 1) % n], c) if not inv else (a[(k + 1) % n], a[k], c)
                bm.faces.new(f)
    return vs


def anillo_rect(w, h, r, z, seg, c=(0.0, 0.0)):
    return [Vector((c[0] + x, c[1] + y, z)) for x, y in rect_redondo(w, h, max(r, 0.0004), seg)]


def losa(nombre, w, h, r, capas, mat, c=(0.0, 0.0), seg=4):
    """Caja redondeada por capas [(inset, z)] de abajo arriba, con tapas."""
    bm = bmesh.new()
    loft(bm, [anillo_rect(w - 2 * i, h - 2 * i, max(r - i, 0.001), z, seg, c) for i, z in capas])
    return malla(nombre, bm, mat)


def caja(nombre, medidas, centro, mat, bisel=0.2, seg=3):
    return formas.caja_gordita(nombre, medidas, centro, mat, bisel=bisel, segmentos=seg)


def torneado(nombre, perfil, lados, mat, abajo=True, arriba=True, marco=None):
    ob = formas.perfil_torneado(nombre, perfil, lados, material=mat, tapa_abajo=abajo, tapa_arriba=arriba)
    if marco is not None:
        ob.matrix_world = marco
    return ob


def tubo(nombre, pts, radios, mat, lados=8, tapa=True):
    bm = bmesh.new()
    pts = [Vector(p) for p in pts]
    if not isinstance(radios, (list, tuple)):
        radios = [radios] * len(pts)
    formas.tubo(bm, pts, list(radios), lados=lados, tapa=tapa)
    if tapa:
        pass
    return malla(nombre, bm, mat)


def barrido(nombre, ruta, seccion, mat, arriba=Vector((0, 0, 1)), tapas=True):
    """Barre una sección 2D [(u, v)] por una ruta [Vector]; u = lateral (tangente × arriba), v = hacia `arriba`."""
    an = []
    n = len(ruta)
    for i, p in enumerate(ruta):
        t = (ruta[min(i + 1, n - 1)] - ruta[max(i - 1, 0)]).normalized()
        u = t.cross(arriba).normalized()
        v = u.cross(t).normalized()
        an.append([p + u * a + v * b for a, b in seccion])
    bm = bmesh.new()
    loft(bm, an, tapa0=tapas, tapa1=tapas)
    return malla(nombre, bm, mat)


def catmull(pts, pasos):
    P = [pts[0]] + list(pts) + [pts[-1]]
    out = []
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = (Vector(P[j]) for j in (i - 1, i, i + 1, i + 2))
        for k in range(pasos):
            t = k / pasos
            out.append(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t
                              + (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3))
    out.append(Vector(pts[-1]))
    return out


def aplicar(ob):
    """Modificadores y transformación horneados en la malla (para unir piezas)."""
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg)
    ob.modifiers.clear()
    ob.data = me
    me.transform(ob.matrix_world)
    ob.parent = None
    ob.matrix_world = Matrix.Identity(4)
    return ob


def unir(obs, nombre):
    obs = [aplicar(o) for o in obs]
    base = obs[0]
    if len(obs) > 1:
        with bpy.context.temp_override(active_object=base, selected_editable_objects=obs, selected_objects=obs):
            bpy.ops.object.join()
    base.name = nombre
    base.data.name = nombre
    return base


def pivote(ob, p):
    """Origen del objeto en p (mundo), sin mover la geometría. ob debe estar sin transformación."""
    p = Vector(p)
    ob.data.transform(Matrix.Translation(-p))
    ob.location = p
    return ob


def colgar_de(hijo, padre):
    bpy.context.view_layer.update()
    mw = hijo.matrix_world.copy()
    hijo.parent = padre
    hijo.matrix_parent_inverse = padre.matrix_world.inverted()
    hijo.matrix_world = mw


def parte(ob, nombre, grosor=None, piv=None):
    """Registra una parte con nombre (ya unida y sin transformación) y su pivote."""
    if piv is not None:
        pivote(ob, piv)
    ob.name = nombre
    ob.data.name = nombre
    PARTES[nombre] = ob
    if grosor:
        CONTORNO.append((ob, grosor))
    return ob


# ---------------------------------------------------------------- grabados nítidos (malla con emisión plana)
def texto_malla(cuerpo, alto, mat, alinear="CENTER"):
    cu = bpy.data.curves.new("t", "FONT")
    cu.body = cuerpo
    cu.size = alto
    cu.align_x, cu.align_y = alinear, "CENTER"
    cu.resolution_u = 3
    ob = bpy.data.objects.new("t", cu)
    sc.collection.objects.link(ob)
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    bpy.data.objects.remove(ob)
    bpy.data.curves.remove(cu)
    me.materials.clear()
    me.materials.append(mat)
    return me


FRENTE = Matrix.Rotation(math.radians(90), 4, "X")          # texto del plano XY → de pie, mirando a −Y (al usuario)


def grabado(nombre, cuerpo, alto, marco, mat, alinear="CENTER"):
    """Texto plano colocado con una matriz (su normal es +Z local del marco; usa FRENTE para verlo de frente)."""
    me = texto_malla(cuerpo, alto, mat, alinear)
    me.transform(marco)
    ob = bpy.data.objects.new(nombre, me)
    sc.collection.objects.link(ob)
    return ob


def grabado_cilindro(nombre, cuerpo, alto, r, phi0, zc, marco, mat, sep=0.00012):
    """Texto envuelto en un cilindro (eje = Z local de `marco`), centrado en el ángulo phi0, nítido."""
    me = texto_malla(cuerpo, alto, mat)
    for v in me.vertices:
        a = phi0 + v.co.x / r
        v.co = marco @ Vector(((r + sep) * math.cos(a), (r + sep) * math.sin(a), zc + v.co.y))
    ob = bpy.data.objects.new(nombre, me)
    sc.collection.objects.link(ob)
    return ob


def cuadros(nombre, quads, mat):
    """Malla de cuadriláteros sueltos [(p0, p1, p2, p3)] (rayas de una escala)."""
    bm = bmesh.new()
    for q in quads:
        bm.faces.new([bm.verts.new(Vector(p)) for p in q])
    return malla(nombre, bm, mat, suave=False, recalc=False)


def perilla(nombre, r, largo, dientes, marco, mat):
    """Perilla estriada (corona del kit) a lo largo de +Z local de `marco`."""
    partes = formas.corona_estriada(nombre, dientes, r, r * 0.93, largo, mat)
    for o in partes:
        o.matrix_world = marco
    return partes


def hacia(eje, origen=(0, 0, 0)):
    """Matriz que lleva +Z local a `eje` (mundo), con origen dado."""
    q = Vector((0, 0, 1)).rotation_difference(Vector(eje).normalized())
    return Matrix.Translation(Vector(origen)) @ q.to_matrix().to_4x4()


# ---------------------------------------------------------------- armar, revisar, exportar
def armar(raiz_nombre):
    """Cuelga las partes sin padre de un vacío raíz y agrega los contornos (solo para los renders)."""
    raiz = bpy.data.objects.new(raiz_nombre, None)
    sc.collection.objects.link(raiz)
    for ob in PARTES.values():
        if ob.parent is None:
            colgar_de(ob, raiz)
    bpy.context.view_layer.update()
    heroe = list(PARTES.values())
    cuenta = revision.contar(heroe)
    cuenta["objetos"] = len(heroe)
    for ob, g in CONTORNO:
        npr.agregar_contorno(ob, g)
    return raiz, heroe, cuenta


def mesa(hx="C59A6B", r=0.6):
    me = bpy.data.meshes.new("mesa")
    me.from_pydata([(-r, -r, 0), (r, -r, 0), (r, r, 0), (-r, r, 0)], [], [(0, 1, 2, 3)])
    # mesa de revisión: sombra suave y del mismo tono de la madera (sin el giro a rojo saturado del toon por defecto)
    me.materials.append(npr.material_toon("mesa_toon", hx, sombra=0.68, giro_sombra=0.0, sat_sombra=1.0, suave=0.12, temblor=0.02,
                                          borde=0.0, papel=0.5))
    ob = bpy.data.objects.new("mesa", me)
    sc.collection.objects.link(ob)
    return ob


def render(objs, ruta, ancho, direccion):
    os.makedirs(os.path.dirname(ruta), exist_ok=True)
    revision.camara_juego(objs, ancho, direccion=Vector(direccion).normalized())
    jpg = ruta.lower().endswith(".jpg")                       # capturas de revisión en JPG (repo ligero)
    sc.render.image_settings.file_format = "JPEG" if jpg else "PNG"
    sc.render.image_settings.color_mode = "RGB" if jpg else "RGBA"
    if jpg:
        sc.render.image_settings.quality = 88
    sc.render.filepath = ruta
    bpy.ops.render.render(write_still=True)
    sc.render.image_settings.file_format, sc.render.image_settings.color_mode = "PNG", "RGBA"
    return ruta


def _arbol(ob):
    dg = bpy.context.evaluated_depsgraph_get()
    ev = ob.evaluated_get(dg)
    me = ev.to_mesh()
    me.calc_loop_triangles()
    mw = ob.matrix_world
    vs = [mw @ v.co for v in me.vertices]
    tris = [tuple(t.vertices) for t in me.loop_triangles]
    ev.to_mesh_clear()
    return BVHTree.FromPolygons(vs, tris, epsilon=0.0), vs


def choques(objs=None, permitidos=()):
    """Pares de partes cuyas superficies se cortan (estándar §11). Llamar ANTES de armar() (sin contornos).
    permitidos: pares (a, b) que se tocan a propósito (se informan aparte)."""
    objs = objs or list(PARTES.values())
    bpy.context.view_layer.update()
    arboles = {o.name: _arbol(o)[0] for o in objs}
    nombres = sorted(arboles)
    malos, ok = {}, {}
    for i, a in enumerate(nombres):
        for b in nombres[i + 1:]:
            n = len(arboles[a].overlap(arboles[b]))
            if n:
                (ok if (a, b) in permitidos or (b, a) in permitidos else malos)[f"{a} × {b}"] = n
    print("CHOQUES", json.dumps(malos, ensure_ascii=False))
    if ok:
        print("CONTACTOS_PERMITIDOS", json.dumps(ok, ensure_ascii=False))
    return malos


def portada(heroe, ocultar, ruta, alto=1440, direccion=revision.DIR_TALLER):
    """Imagen fija de respaldo (regla «3D solo al tocar»): 3/4 con fondo transparente."""
    estado = [(o, o.hide_render) for o in ocultar]
    for o in ocultar:
        o.hide_render = True
    sc.render.film_transparent = True
    revision.camara_juego(heroe, 1080, direccion=direccion)
    f = alto / sc.render.resolution_y
    sc.render.resolution_x, sc.render.resolution_y = round(sc.render.resolution_x * f), alto
    sc.render.image_settings.file_format = "WEBP"
    sc.render.image_settings.color_mode = "RGBA"
    sc.render.image_settings.quality = 82
    sc.render.filepath = ruta
    bpy.ops.render.render(write_still=True)
    sc.render.film_transparent = False
    sc.render.image_settings.file_format = "PNG"
    for o, h in estado:
        o.hide_render = h


def exportar_glb(raiz, ruta):
    """Deja solo el árbol de `raiz`, quita contornos y simplifica materiales (extras cv_*). Destruye la escena."""
    def bajo(o):
        while o is not None:
            if o is raiz:
                return True
            o = o.parent
        return False

    for o in [o for o in bpy.data.objects if not bajo(o) or o.type not in ("MESH", "EMPTY")]:
        bpy.data.objects.remove(o, do_unlink=True)
    hechos = set()
    for o in [o for o in bpy.data.objects if o.type == "MESH"]:
        for md in [m for m in o.modifiers if m.type == "SOLIDIFY"]:
            o.modifiers.remove(md)
        me = o.data
        for i in reversed(range(len(me.materials))):
            m = me.materials[i]
            if m is None or m.name.startswith("contorno"):
                me.materials.pop(index=i)
        for m in me.materials:
            if m.name in hechos:
                continue
            tipo, hx, gris = m["cv_tipo"], m["cv_hex"], m["cv_gris"]
            nt = m.node_tree
            nt.nodes.clear()
            bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
            out = nt.nodes.new("ShaderNodeOutputMaterial")
            nt.links.new(bsdf.outputs[0], out.inputs["Surface"])
            bsdf.inputs["Base Color"].default_value = (*npr.lin(hx), 1.0)
            bsdf.inputs["Roughness"].default_value = 1.0
            if tipo == "vidrio":
                bsdf.inputs["Alpha"].default_value = 0.3
            for k in list(m.keys()):
                del m[k]
            m["cv_tipo"], m["cv_hex"], m["cv_gris"] = tipo, hx, gris
            hechos.add(m.name)
    os.makedirs(os.path.dirname(ruta), exist_ok=True)
    bpy.ops.export_scene.gltf(filepath=ruta, export_format="GLB", export_yup=True, export_apply=True,
                              export_extras=True, export_cameras=False, export_lights=False, export_texcoords=False,
                              export_normals=True, export_materials="EXPORT")
    print("LISTO", ruta)


def informe(cuenta, heroe):
    print("CUENTA_HEROE", json.dumps(cuenta, ensure_ascii=False))
    print("PARTES", json.dumps({n: [round(v, 4) for v in o.matrix_world.translation] for n, o in PARTES.items()}))
    pts = [o.matrix_world @ Vector(c) for o in heroe for c in o.bound_box]
    print("CAJA", json.dumps([[round(min(getattr(p, e) for p in pts), 4), round(max(getattr(p, e) for p in pts), 4)] for e in "xyz"]))
