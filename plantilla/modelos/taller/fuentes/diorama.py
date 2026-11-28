"""
diorama.py — Fuente de verdad del diorama «Caída libre» que va sobre la mesa del taller (lote 2.1).

Regenerar (diorama-caida-libre.glb, sin comprimir; después correr comprimir.sh):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/diorama.py
Opciones (después de "--"):
    --etapa <base|avioneta|maniqui|nubes>   construye hasta esa etapa
    --sin-exportar                          no escribe el .glb

En vivo (MCP de Blender) se ejecuta este mismo archivo con ETAPA / EXPORTAR en el namespace.
Todo se arma en la escena «Diorama»; no toca otras escenas.

Base de madera de 0.55 × 0.55 × 0.07 m con el cielo pintado y una placa; encima la avioneta
(plantilla/modelos/caida-libre/avioneta.glb) a escala 1:20 sobre un soporte, la paracaidista
(paracaidista.glb, pose «parada», al 92 % como en la lámina) en el estribo de la puerta y 4 nubes
low-poly. Como en la lámina, la avioneta va sin la hoja de la puerta.

NO se hornea: el look es toon de 2 tonos + contorno (ver.html, toon-paleta.js). Por eso sale en dos
mallas con un solo material de paleta: «Diorama» (lleva contorno) y «Detalle» (sin contorno: interior
de la cabina, paneles, remaches, luces, costuras… lo mismo que excluye estilizar() de toon.js).
Origen: centro de la cara de abajo de la base.
"""
import bpy, bmesh, os, re, sys, importlib
from math import radians, pi
from mathutils import Vector, Matrix

sys.dont_write_bytecode = True
try:
    AQUI = os.path.dirname(os.path.abspath(__file__))
except NameError:
    AQUI = os.getcwd()
if AQUI not in sys.path:
    sys.path.insert(0, AQUI)
import comun
importlib.reload(comun)

NOMBRE = "diorama-caida-libre"
ETAPAS = ["base", "avioneta", "maniqui", "nubes"]
CAIDA = os.path.join(comun.MODELOS, "caida-libre")
PALETA = {**comun.PALETA, **comun.PALETA_CAIDA}   # los nombres repetidos toman el color de caída libre
SIN_CONTORNO = re.compile(r"interior|cuerda|costura|hebilla|reloj_|slider_borde|panel|remache|luz_|franja_coral", re.I)

LADO, ALTO = 0.55, 0.07
ESCALA = 1 / 20
JUGUETE = 1.25                     # lote 2.7: el diorama entero al 125 % (escala del nodo raíz) para la mesa nueva
HELICE = "Helice"                  # nodo de avioneta.glb (caída libre, sin tocar): su malla sale como «helice»
# Avioneta de 3/4: nariz hacia +X (abajo a la derecha en la vista del rincón) y la puerta (lado -X del
# .glb) hacia -Y, a 45° de la cámara: así el ala alta no tapa la puerta ni al maniquí. Nariz 4° arriba.
# Origen del .glb = centro de masa.
AV_POS = Vector((0.0, 0.0, 0.33))
AV_GIRO = radians(90)
AV_CABECEO = radians(-4)
# Estribo en ejes del .glb importado (escena.js: ESTRIBO (-0.98, -0.916, 0.808) con +Y arriba → Blender).
ESTRIBO = Vector((-0.98, -0.808, -0.916))
CADERA, ESCP = 0.67, 0.92          # suela → cadera en la pose «parada»; personas al 92 % de la avioneta
# Nubes: centro (x, y, z de la panza), tamaño, ¿con varilla propia? Dos asentadas en la base, una
# ensartada en el soporte de la avioneta y una en su varilla.
NUBES = [((-0.15, 0.14, ALTO), 1.25, False),
         ((0.15, -0.16, ALTO), 0.95, False),
         ((0.0, 0.0, 0.135), 1.05, False),
         ((0.16, 0.17, 0.19), 0.80, True)]
# Bolas de cada nube: (dx, dy, dz, radio) a tamaño 1; se aplanan a 60 % de alto.
PUFFS = [(0.0, 0.0, 0.026, 0.052), (0.050, 0.012, 0.018, 0.040), (-0.052, -0.006, 0.016, 0.038),
         (0.018, 0.034, 0.032, 0.034), (-0.022, -0.034, 0.014, 0.032), (0.080, -0.010, 0.008, 0.026),
         (-0.085, 0.012, 0.006, 0.024)]


def m_avioneta():
    return (Matrix.Translation(AV_POS) @ Matrix.Rotation(AV_GIRO, 4, "Z") @ Matrix.Rotation(AV_CABECEO, 4, "X")
            @ Matrix.Scale(ESCALA, 4))


def m_persona():
    pie = ESTRIBO + Vector((0, 0, CADERA * ESCP))
    return Matrix.Translation(pie) @ Matrix.Rotation(radians(-90), 4, "Z") @ Matrix.Scale(ESCP, 4)


def importar(ruta):
    antes = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=ruta)
    return [o for o in bpy.data.objects if o not in antes]


def congelar(objs, matriz, col, dg, quitar=lambda o: False):
    """Copias estáticas (malla evaluada: pose aplicada, normales del .glb) con la matriz dada."""
    out = []
    for o in objs:
        if o.type != "MESH" or o.parent is None or quitar(o):   # fuera: la forma de hueso (Icosphere) del importador
            continue
        me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg)
        nuevo = bpy.data.objects.new(o.name + "_fijo", me)
        nuevo.matrix_world = matriz @ o.matrix_world
        col.objects.link(nuevo)
        # Detalle: por el nombre del objeto, de su padre o del material (como estilizar() en toon.js).
        nombres = " ".join([o.name, o.parent.name if o.parent else ""])
        det = me.attributes.new("detalle", "INT", "FACE")
        mats = [m.name if m else "" for m in me.materials] or [""]
        det.data.foreach_set("value", [int(bool(SIN_CONTORNO.search(nombres + " " + mats[min(p.material_index, len(mats) - 1)])))
                                       for p in me.polygons])
        out.append(nuevo)
    for o in objs:
        bpy.data.objects.remove(o, do_unlink=True)
    return out


def poner_accion(arm, nombre):
    act = bpy.data.actions[nombre]
    ad = arm.animation_data or arm.animation_data_create()
    for t in ad.nla_tracks:
        t.mute = True
    ad.action = act
    if hasattr(ad, "action_slot") and getattr(act, "slots", None):
        ad.action_slot = act.slots[0]
    bpy.context.scene.frame_set(int(act.frame_range[0]))


def nube(P, c, k):
    for dx, dy, dz, r in PUFFS:
        tmp = bmesh.new()
        bmesh.ops.create_icosphere(tmp, subdivisions=1, radius=r * k)
        z0 = c[2] + 0.004                                     # panza plana
        for v in tmp.verts:
            v.co = Vector((c[0] + dx * k + v.co.x, c[1] + dy * k + v.co.y, c[2] + dz * k + v.co.z * 0.6))
            v.co.z = max(v.co.z, z0)
        for f in tmp.faces:
            f.material_index = P.mi("blanco")
            f.smooth = False
        P._agregar(tmp)


def base(P):
    P.caja((0, 0, ALTO / 2), (LADO, LADO, ALTO), "madera", bisel=0.006, mat_canto="madera_canto")
    P.caja((0, 0, ALTO + 0.001), (LADO - 0.05, LADO - 0.05, 0.002), "vidrio")       # cielo pintado
    P.caja((0, -LADO / 2 - 0.002, ALTO / 2), (0.14, 0.004, 0.028), "hebilla", bisel=0.001)   # placa


def soporte(P):
    P.tronco((0, 0, ALTO), 0.028, 0.024, 0.006, 16, "gris_oscuro")
    tope = AV_POS.z - 1.0 * ESCALA                                  # 5 cm dentro de la panza
    P.tronco((0, 0, ALTO + 0.006), 0.004, 0.004, tope - ALTO - 0.006, 8, "gris_oscuro", tapa1=False)


def helice_suelta(objs, col, dg):
    """Congela la hélice aparte: un objeto «helice» con el origen en su eje (el nodo «Helice» del .glb).
    Devuelve (objeto, eje en ejes de Blender): la dirección de la nariz (−y del .glb importado) con la pose del diorama."""
    hel = objs
    if not hel:
        return None, None
    m = m_avioneta()
    c = m @ hel[0].parent.matrix_world.translation
    eje = (m.to_3x3() @ Vector((0, -1, 0))).normalized()
    piezas = congelar(hel, m, col, dg)
    ob = comun.unir(piezas, "helice") if len(piezas) > 1 else piezas[0]
    if ob.matrix_basis != Matrix.Identity(4):
        ob.data.transform(ob.matrix_basis)
        ob.matrix_basis = Matrix.Identity(4)
    ob.name = ob.data.name = "helice"
    ob.data.transform(Matrix.Translation(-c))
    ob.location = c
    return ob, eje


def construir(col, etapa, dg_vl):
    n = ETAPAS.index(etapa)
    P = comun.Pieza()
    base(P)
    piezas = []
    global HELICE_OB, HELICE_EJE
    HELICE_OB = HELICE_EJE = None
    if n >= 1:
        soporte(P)
        objs = importar(os.path.join(CAIDA, "avioneta.glb"))
        dg_vl.update()
        hel = [o for o in objs if o.parent is not None and o.parent.name.startswith(HELICE)]
        objs = [o for o in objs if o not in hel]
        HELICE_OB, HELICE_EJE = helice_suelta(hel, col, dg_vl.depsgraph)
        piezas += congelar(objs, m_avioneta(), col, dg_vl.depsgraph,
                           quitar=lambda o: o.parent is not None and (o.parent.name.startswith("Puerta")
                                                                      or o.parent.name.startswith(HELICE)))
    if n >= 2:
        objs = importar(os.path.join(CAIDA, "paracaidista.glb"))
        arm = next(o for o in objs if o.type == "ARMATURE")
        poner_accion(arm, "parada")
        dg_vl.update()
        piezas += congelar(objs, m_avioneta() @ m_persona(), col, dg_vl.depsgraph)
    if n >= 3:
        for c, k, varilla in NUBES:
            nube(P, c, k)
            if varilla:
                P.tronco((c[0], c[1], ALTO), 0.0025, 0.0025, c[2] - ALTO + 0.01, 6, "gris_oscuro",
                         tapa0=False, tapa1=False)
    propias = P.objeto("Base", col, PALETA)
    me = propias.data
    me.attributes.new("detalle", "INT", "FACE")       # todo lo propio lleva contorno (valor 0)
    return [propias] + piezas


def separar_detalle(ob, col):
    """Divide la malla en «Diorama» (con contorno) y «Detalle» (sin contorno)."""
    det = ob.copy()
    det.data = ob.data.copy()
    det.name = "Detalle"
    det.data.name = "Detalle"
    col.objects.link(det)
    for o, quitar in ((ob, 1), (det, 0)):
        bm = bmesh.new()
        bm.from_mesh(o.data)
        capa = bm.faces.layers.int.get("detalle")
        caras = [f for f in bm.faces if f[capa] == quitar]
        bmesh.ops.delete(bm, geom=caras, context="FACES")
        bm.to_mesh(o.data)
        bm.free()
        o.data.attributes.remove(o.data.attributes["detalle"])
    return det


def main():
    etapa, exportar = comun.leer_args(ETAPAS)
    sc = comun.preparar_escena("Diorama")
    vl = sc.view_layers[0]
    col = comun.coleccion(sc, "Diorama")
    for a in list(bpy.data.actions):          # acciones de importaciones anteriores (en vivo)
        if a.users == 0:
            bpy.data.actions.remove(a)
    objs = construir(col, etapa, vl)
    malla = comun.unir(objs, "Diorama")
    img = comun.escribir_paleta(os.path.join(comun.SALIDA, "paleta.png"))   # también va dentro del .glb
    mat = comun.material_paleta("diorama", img)
    comun.a_paleta(malla, mat, por_nombre=PALETA)
    det = separar_detalle(malla, col)
    raiz = bpy.data.objects.new("Diorama_raiz", None)
    col.objects.link(raiz)
    for o in (malla, det):
        o.parent = raiz
    if HELICE_OB:
        comun.a_paleta(HELICE_OB, mat, por_nombre=PALETA)
        if "detalle" in HELICE_OB.data.attributes:
            HELICE_OB.data.attributes.remove(HELICE_OB.data.attributes["detalle"])
        HELICE_OB.parent = raiz
        e = HELICE_EJE
        HELICE_OB["eje"] = [round(e.x, 4), round(e.z, 4), round(-e.y, 4)]     # eje de giro en ejes de three (local)
    raiz.scale = (JUGUETE, JUGUETE, JUGUETE)
    vl.update()
    dg = vl.depsgraph
    tri = {o.name: comun.triangulos(o, dg) for o in (malla, det) + ((HELICE_OB,) if HELICE_OB else ())}
    info = {"etapa": etapa, "triangulos": tri, "total": sum(tri.values())}
    if exportar:
        ruta = os.path.join(comun.SALIDA, NOMBRE + ".glb")
        comun.exportar_glb(sc, raiz, ruta)
        info["exportado"] = ruta
    print("DIORAMA", info)
    return info


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = main()
