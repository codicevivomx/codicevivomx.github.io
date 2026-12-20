"""Mano holograma del taller (carril C, 15 dic): una sola mano derecha ligera con 7 poses como shape keys
(pellizcar, recorrer, girar, apretar y, por objeto del mechero, aros, mango y cerillo). La base es la mano relajada. No lleva material: la página la pinta con el
shader de holograma de interactivos/manos/manos.js (bordes azules, líneas de escáner).

Sistema de la mano (glTF, Y arriba): muñeca en el origen, dedos hacia +Y, palma hacia −Z, pulgar hacia +X.
Cada pose deja en los extras del nodo su punto de agarre (cv_<pose>: x, y, z en metros, sistema de la mano), para que la
página ponga ese punto sobre el cerillo, la manguera, la perilla o la piseta.

    "C:/Program Files/Blender Foundation/Blender 5.2/blender.exe" -b --factory-startup -P plantilla/modelos/manos/fuentes/mano.py
    npx gltfpack@1.3.0 -i plantilla/modelos/manos/mano.glb -o plantilla/modelos/manos/mano.glb -cc -kn -ke
"""
import math
import os

import bpy
from mathutils import Vector

AQUI = os.path.dirname(os.path.abspath(__file__))
SALIDA = os.path.join(os.path.dirname(AQUI), "mano.glb")
R = math.radians
LADOS = 8

# dedos: base en la palma (sistema de Blender: Z arriba → aquí uso X lado, Y largo, Z grosor; al exportar, glTF pone Y
# arriba, así que construyo directo en el sistema glTF girando al final), largos de falanges y radio
DEDOS = {
    "indice": dict(base=(0.026, 0.092, 0.0), largos=(0.040, 0.025, 0.019), r=0.0088, abre=-6),
    "medio": dict(base=(0.008, 0.096, 0.0), largos=(0.044, 0.028, 0.020), r=0.0091, abre=-1),
    "anular": dict(base=(-0.010, 0.093, 0.0), largos=(0.041, 0.026, 0.019), r=0.0086, abre=4),
    "menique": dict(base=(-0.027, 0.085, 0.0), largos=(0.032, 0.020, 0.017), r=0.0076, abre=10),
}
PULGAR = dict(base=(0.028, 0.018, -0.006), largos=(0.046, 0.032, 0.026), r=0.0098)
PALMA_N = Vector((0, 0, -1))          # hacia donde mira la palma


def girar(v, eje, a):                  # Rodrigues
    eje = eje.normalized()
    return v * math.cos(a) + eje.cross(v) * math.sin(a) + eje * eje.dot(v) * (1 - math.cos(a))


def cadena(base, d0, n, largos, flex):
    """puntos de las articulaciones y direcciones; flexionar acerca la dirección a n (la palma)"""
    k = d0.cross(n).normalized()
    pts, dirs, d, p = [Vector(base)], [], d0.copy(), Vector(base)
    for l, f in zip(largos, flex):
        d = girar(d, k, R(f))
        p = p + d * l
        pts.append(p.copy()); dirs.append(d.copy())
    return pts, dirs, k


def dedo(nombre, flex):
    D = DEDOS[nombre]
    d0 = girar(Vector((0, 1, 0)), Vector((0, 0, 1)), R(D["abre"]))
    return cadena(D["base"], d0, PALMA_N, D["largos"], flex)


def pulgar(abd, flex):
    # el pulgar sale hacia +X y adelante; abd lo cruza hacia la palma; flexiona hacia el centro de la palma
    d0 = Vector((0.80, 0.55, -0.20)).normalized()
    d0 = girar(d0, Vector((0, 1, 0.3)), R(abd))
    n = (Vector((-0.2, 0.25, -1.0)) - d0 * d0.dot(Vector((-0.2, 0.25, -1.0)))).normalized()
    return cadena(PULGAR["base"], d0, n, PULGAR["largos"], flex)


def tubo(pts, dirs, k, r0, r1, verts, caras):
    """anillos en cada articulación y a media falange; punta redonda (3 anillos y un vértice)"""
    anillos = []
    n = len(pts) - 1
    muestras = []
    for i in range(n):
        for t in (0.0, 0.5):
            p = pts[i].lerp(pts[i + 1], t)
            d = dirs[i] if t > 0 or i == 0 else (dirs[i - 1] + dirs[i]).normalized()
            muestras.append((p, d, (i + t) / n))
    muestras.append((pts[-1], dirs[-1], 1.0))
    for p, d, u in muestras:
        a = k - d * d.dot(k); a.normalize(); b = d.cross(a)
        r = r0 + (r1 - r0) * u
        anillos.append([len(verts) + j for j in range(LADOS)])
        for j in range(LADOS):
            t = 2 * math.pi * j / LADOS
            verts.append(p + (a * math.cos(t) + b * math.sin(t) * 0.86) * r)
    # punta
    p, d = pts[-1], dirs[-1]
    a = k - d * d.dot(k); a.normalize(); b = d.cross(a)
    for s in (0.55, 0.85):
        anillos.append([len(verts) + j for j in range(LADOS)])
        rr = r1 * math.cos(s * math.pi / 2)
        for j in range(LADOS):
            t = 2 * math.pi * j / LADOS
            verts.append(p + d * (r1 * math.sin(s * math.pi / 2)) + (a * math.cos(t) + b * math.sin(t) * 0.86) * rr)
    punta = len(verts); verts.append(p + d * r1)
    for A, B in zip(anillos, anillos[1:]):
        for j in range(LADOS):
            jj = (j + 1) % LADOS
            caras.append((A[j], A[jj], B[jj], B[j]))
    U = anillos[-1]
    for j in range(LADOS):
        caras.append((U[j], U[(j + 1) % LADOS], punta))
    # la base del dedo se tapa (queda dentro de la palma)
    P = anillos[0]; c = len(verts); verts.append(pts[0] - dirs[0] * 0.002)
    for j in range(LADOS):
        caras.append((P[(j + 1) % LADOS], P[j], c))


def palma(verts, caras):
    """palma y muñeca: anillos elípticos a lo largo de Y"""
    perfil = [(-0.055, 0.026, 0.019), (-0.030, 0.028, 0.020), (0.000, 0.036, 0.017), (0.030, 0.043, 0.016),
              (0.060, 0.044, 0.015), (0.085, 0.042, 0.013), (0.098, 0.036, 0.010)]
    L = 14
    anillos = []
    for y, rx, rz in perfil:
        anillos.append([len(verts) + j for j in range(L)])
        for j in range(L):
            t = 2 * math.pi * j / L
            verts.append(Vector((rx * math.cos(t), y, rz * math.sin(t))))
    for A, B in zip(anillos, anillos[1:]):
        for j in range(L):
            jj = (j + 1) % L
            caras.append((A[j], B[j], B[jj], A[jj]))
    for anillo, y, s in ((anillos[0], perfil[0][0] - 0.004, 1), (anillos[-1], perfil[-1][0] + 0.004, -1)):
        c = len(verts); verts.append(Vector((0, y, 0)))
        for j in range(L):
            jj = (j + 1) % L
            caras.append((anillo[j], anillo[jj], c) if s > 0 else (anillo[jj], anillo[j], c))


def mano(pose):
    verts, caras = [], []
    palma(verts, caras)
    puntas = {}
    for nombre in DEDOS:
        pts, dirs, k = dedo(nombre, pose[nombre])
        tubo(pts, dirs, k, DEDOS[nombre]["r"], DEDOS[nombre]["r"] * 0.78, verts, caras)
        puntas[nombre] = pts[-1] + dirs[-1] * DEDOS[nombre]["r"] * 0.6 + PALMA_N * DEDOS[nombre]["r"] * 0.5
    pts, dirs, k = pulgar(*pose["pulgar"])
    tubo(pts, dirs, k, PULGAR["r"], PULGAR["r"] * 0.8, verts, caras)
    puntas["pulgar"] = pts[-1] + dirs[-1] * PULGAR["r"] * 0.6
    return verts, caras, puntas


def resolver_pulgar(pose, meta, abd0=40):
    """busca abducción y flexión del pulgar para que su yema llegue a `meta` (descenso por coordenadas)"""
    x = [abd0, 20, 20, 15]
    def err(x):
        p = dict(pose); p["pulgar"] = (x[0], x[1:])
        return (mano(p)[2]["pulgar"] - meta).length
    paso = 8.0
    e = err(x)
    while paso > 0.2:
        mejor = False
        for i in range(4):
            for s in (-1, 1):
                y = list(x); y[i] = max(-60, min(120, y[i] + s * paso))
                ey = err(y)
                if ey < e: x, e, mejor = y, ey, True
        if not mejor: paso /= 2
    return (x[0], x[1:]), e


POSES = {}
POSES["base"] = dict(indice=(12, 16, 8), medio=(14, 18, 8), anular=(18, 20, 10), menique=(22, 22, 12), pulgar=(20, (10, 12, 8)))
# recorrer: índice y medio casi rectos, con las yemas hacia abajo; anular y meñique recogidos
POSES["recorrer"] = dict(indice=(18, 14, 8), medio=(20, 16, 8), anular=(70, 85, 40), menique=(75, 85, 40), pulgar=(45, (25, 30, 20)))
# pellizcar: yemas del pulgar y del índice juntas (el cerillo va entre las dos)
POSES["pellizcar"] = dict(indice=(52, 55, 30), medio=(55, 70, 38), anular=(68, 85, 45), menique=(72, 88, 48), pulgar=(0, (0, 0, 0)))
# girar: dedos en garra alrededor de una perilla chica
POSES["girar"] = dict(indice=(42, 50, 28), medio=(46, 52, 28), anular=(50, 56, 30), menique=(55, 58, 32), pulgar=(0, (0, 0, 0)))
# apretar: la mano cerrada alrededor del cuerpo de la piseta (la página mezcla de 0.6 a 1 según cuánto se aprieta)
POSES["apretar"] = dict(indice=(45, 60, 40), medio=(48, 62, 40), anular=(50, 64, 42), menique=(55, 66, 44), pulgar=(0, (0, 0, 0)))

agarres = {}
_, _, pz = mano(POSES["pellizcar"])
POSES["pellizcar"]["pulgar"], e = resolver_pulgar(POSES["pellizcar"], pz["indice"] + Vector((0.0, -0.004, -0.004)))
print("PULGAR pellizcar error mm", round(e * 1000, 2))
_, _, pz = mano(POSES["pellizcar"]); agarres["pellizcar"] = (pz["indice"] + pz["pulgar"]) / 2
_, _, pz = mano(POSES["girar"])
meta = (pz["indice"] + pz["medio"]) / 2 + Vector((0.0, -0.006, 0.028))
POSES["girar"]["pulgar"], e = resolver_pulgar(POSES["girar"], meta, 60)
print("PULGAR girar error mm", round(e * 1000, 2))
_, _, pz = mano(POSES["girar"]); agarres["girar"] = ((pz["indice"] + pz["medio"]) / 2 + pz["pulgar"]) / 2
_, _, pz = mano(POSES["apretar"])
meta = pz["indice"] + Vector((0.012, -0.022, 0.0))
POSES["apretar"]["pulgar"], e = resolver_pulgar(POSES["apretar"], meta, 70)
print("PULGAR apretar error mm", round(e * 1000, 2))
_, _, pz = mano(POSES["apretar"]); agarres["apretar"] = ((pz["indice"] + pz["medio"]) / 2 + pz["pulgar"]) / 2
_, _, pz = mano(POSES["recorrer"]); agarres["recorrer"] = (pz["indice"] + pz["medio"]) / 2

# ---- 18 dic (Gato: «la mano toma cada cosa como en la vida real»): una postura por objeto del mechero
# aros: las pinzas de crisol se toman como tijeras: el pulgar entra en un aro y el medio (con el anular junto) en el otro;
# el índice va estirado sobre el brazo, cerca del perno, y guía la punta. El agarre es el punto medio entre los dos aros;
# la página alinea el eje pulgar→medio con la línea de los aros (manos.js, orientarEjes).
POSES["aros"] = dict(indice=(20, 18, 10), medio=(52, 62, 26), anular=(58, 66, 30), menique=(68, 72, 35), pulgar=(0, (0, 0, 0)))
_, _, pz = mano(POSES["aros"])
POSES["aros"]["pulgar"], e = resolver_pulgar(POSES["aros"], pz["medio"] + Vector((0.044, -0.010, 0.0)), 30)
print("PULGAR aros error mm", round(e * 1000, 2))
ejes = {}   # por postura de objeto: el eje de la mano (su sistema) que la página alinea con la pieza (cv_<pose>_eje)
_, _, pz = mano(POSES["aros"]); ejes["aros"] = (pz["pulgar"] - pz["medio"]).normalized()   # del aro del medio al del pulgar
agarres["aros"] = (pz["medio"] + pz["pulgar"]) / 2 + Vector((0, 0, 0.010))   # el plano de los aros: 1 cm arriba de las yemas
# mango: la pinza de madera del tubo se toma por el extremo del mango con el puño cerrado (los cuatro dedos lo rodean y
# el pulgar cierra por encima), lejos del resorte: apretar la pinza junto a la quijada la abre y el tubo se cae.
# El mango cruza la palma (a lo largo del eje X de la mano); el agarre es el centro del hueco del puño.
POSES["mango"] = dict(indice=(62, 86, 48), medio=(65, 88, 50), anular=(68, 90, 52), menique=(72, 90, 54), pulgar=(0, (0, 0, 0)))
ptsI, _, _ = dedo("indice", POSES["mango"]["indice"])
POSES["mango"]["pulgar"], e = resolver_pulgar(POSES["mango"], ptsI[2] + Vector((0.004, -0.002, -0.012)), 70)
print("PULGAR mango error mm", round(e * 1000, 2))
ptsM, _, _ = dedo("medio", POSES["mango"]["medio"])
agarres["mango"] = (ptsM[0] + ptsM[1] + ptsM[2] + ptsM[3]) / 4 + PALMA_N * 0.004
ptsQ, _, _ = dedo("menique", POSES["mango"]["menique"])
ejes["mango"] = ((ptsI[1] + ptsI[2]) / 2 - (ptsQ[1] + ptsQ[2]) / 2).normalized()   # el mango: del meñique al índice
# cerillo: el palito entre las yemas del pulgar, el índice y el medio (pinza de tres dedos), tomado por la cola
POSES["cerillo"] = dict(indice=(50, 50, 26), medio=(54, 54, 28), anular=(70, 86, 46), menique=(74, 88, 48), pulgar=(0, (0, 0, 0)))
_, _, pz = mano(POSES["cerillo"])
POSES["cerillo"]["pulgar"], e = resolver_pulgar(POSES["cerillo"], (pz["indice"] + pz["medio"]) / 2 + Vector((0.0, -0.004, -0.004)))
print("PULGAR cerillo error mm", round(e * 1000, 2))
_, _, pz = mano(POSES["cerillo"]); ejes["cerillo"] = ((pz["indice"] + pz["medio"]) / 2 - pz["pulgar"]).normalized()   # hacia dónde aprietan las yemas (el palito va atravesado)
agarres["cerillo"] = ((pz["indice"] + pz["medio"]) / 2 + pz["pulgar"]) / 2
NOMBRES = ("pellizcar", "recorrer", "girar", "apretar", "aros", "mango", "cerillo")

# ---- malla con shape keys (mismo orden de vértices en todas las poses)
def exportar():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    v0, caras, _ = mano(POSES["base"])
    # glTF exporta Y arriba desde Z arriba de Blender: (x, y, z)_gltf = (x, z, −y)_blender → aquí se guarda al revés
    aB = lambda v: (v.x, -v.z, v.y)
    me = bpy.data.meshes.new("mano")
    me.from_pydata([aB(v) for v in v0], [], caras)
    me.update()
    ob = bpy.data.objects.new("mano", me)
    bpy.context.scene.collection.objects.link(ob)
    for p in me.polygons: p.use_smooth = True
    ob.shape_key_add(name="base")
    for nombre in NOMBRES:
        vs, _, _ = mano(POSES[nombre])
        sk = ob.shape_key_add(name=nombre)
        for i, v in enumerate(vs): sk.data[i].co = aB(v)
    for nombre, p in agarres.items():
        ob[f"cv_{nombre}"] = [round(p.x, 5), round(p.y, 5), round(p.z, 5)]
    for nombre, p in ejes.items():
        ob[f"cv_{nombre}_eje"] = [round(p.x, 5), round(p.y, 5), round(p.z, 5)]
    print("CUENTA vertices", len(v0), "caras", len(caras))
    bpy.ops.object.select_all(action="DESELECT"); ob.select_set(True); bpy.context.view_layer.objects.active = ob
    bpy.ops.export_scene.gltf(filepath=SALIDA, export_format="GLB", use_selection=True, export_morph=True, export_morph_normal=True,
                              export_extras=True, export_materials="NONE", export_apply=False, export_yup=True)
    print("LISTO", SALIDA, os.path.getsize(SALIDA))


if __name__ == "__main__":   # mano2.py importa las poses sin exportar
    exportar()
