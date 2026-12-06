"""Follaje con tarjetas pintadas: volumen guía de elipsoides → tarjetas sobre su superficie → normales de volumen.

Elipsoide = (centro, radios) en metros. Las normales de las tarjetas salen del campo suave de la suma de elipsoides
(equivale al Data Transfer desde el volumen guía, pero sin las caras internas donde los elipsoides se traslapan):
la luz sombrea la copa como una masa y no como planos sueltos.
"""
import math
import random

import bpy
from mathutils import Vector


def _q(p, c, R):
    d = p - c
    return (d.x / R[0]) ** 2 + (d.y / R[1]) ** 2 + (d.z / R[2]) ** 2


def campo_normal(p, elipsoides, k=1.6):
    """Normal del volumen suave Σ exp(-k·q_i) en p (apunta hacia afuera)."""
    g = Vector((0, 0, 0))
    for c, R in elipsoides:
        c = Vector(c)
        q = _q(p, c, R)
        e = math.exp(-k * q)
        d = p - c
        g += e * Vector((d.x / R[0] ** 2, d.y / R[1] ** 2, d.z / R[2] ** 2))
    return g.normalized() if g.length > 1e-9 else Vector((0, 0, 1))


def _area(R):
    a, b, c = R
    p = 1.6
    return 4 * math.pi * (((a * b) ** p + (a * c) ** p + (b * c) ** p) / 3) ** (1 / p)


def puntos_en_elipsoides(elipsoides, n, rnd, filtro=None, ocultos=0.97, solo=None):
    """n puntos (p, normal, índice) en la superficie exterior: descarta los que quedan dentro de otro elipsoide.
    solo: índice de un elipsoide (muestrea solo ese, pero oculta contra todos)."""
    areas = [(_area(R) if solo is None or j == solo else 0.0) for j, (_, R) in enumerate(elipsoides)]
    total = sum(areas)
    out, intentos = [], 0
    while len(out) < n and intentos < n * 60:
        intentos += 1
        r = rnd.random() * total
        i = 0
        while r > areas[i]:
            r -= areas[i]
            i += 1
        c, R = Vector(elipsoides[i][0]), elipsoides[i][1]
        d = Vector((rnd.gauss(0, 1), rnd.gauss(0, 1), rnd.gauss(0, 1))).normalized()
        p = c + Vector((d.x * R[0], d.y * R[1], d.z * R[2]))
        if any(_q(p, Vector(c2), R2) < ocultos for j, (c2, R2) in enumerate(elipsoides) if j != i):
            continue
        nrm = Vector((d.x / R[0], d.y / R[1], d.z / R[2])).normalized()
        if filtro and not filtro(p, nrm):
            continue
        out.append((p, nrm, i))
    return out


CAMARA = Vector((1.0, -1.0, 0.95)).normalized()   # cámara fija del taller (Blender, Z arriba)


def tarjeta(centro, normal, tam, rnd, giro=0.45, inclina=0.15, arriba=Vector((0, 0, 1)), aspecto=1.0,
            hacia_camara=0.45):
    """4 esquinas de una tarjeta que mira hacia `normal` con algo de azar; su 'arriba' sigue al mundo (la textura
    está pintada con la luz arriba). hacia_camara: la cámara del taller es fija, así que las tarjetas se giran en
    parte hacia ella para que ninguna quede de canto (de canto se ven como rayas)."""
    n = normal.normalized() * (1 - hacia_camara) + CAMARA * hacia_camara
    n = (n.normalized() + Vector((rnd.uniform(-1, 1), rnd.uniform(-1, 1), rnd.uniform(-1, 1))) * inclina).normalized()
    up = arriba - n * arriba.dot(n)
    if up.length < 0.2:
        up = Vector((rnd.uniform(-1, 1), rnd.uniform(-1, 1), 0)) - n * 0.0
        up = up - n * up.dot(n)
    up.normalize()
    der = up.cross(n).normalized()
    a = rnd.uniform(-giro, giro)
    der, up = der * math.cos(a) + up * math.sin(a), -der * math.sin(a) + up * math.cos(a)
    h, w = tam / 2, tam * aspecto / 2
    return [centro - der * w - up * h, centro + der * w - up * h, centro + der * w + up * h, centro - der * w + up * h]


def malla_tarjetas(nombre, tarjetas, material, col=None):
    """tarjetas = [(esquinas[4], rect_uv(u0, v0, u1, v1), voltear_bool)]. Un solo objeto, un material."""
    verts, caras, uvs = [], [], []
    for esq, (u0, v0, u1, v1), volt, *_ in tarjetas:
        b = len(verts)
        verts += [tuple(p) for p in esq]
        caras.append((b, b + 1, b + 2, b + 3))
        if volt:
            u0, u1 = u1, u0
        uvs += [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]
    me = bpy.data.meshes.new(nombre)
    me.from_pydata(verts, [], caras)
    uv = me.uv_layers.new(name="UVMap")
    for i, l in enumerate(me.loops):
        uv.data[i].uv = uvs[l.vertex_index]
    me.materials.append(material)
    # 4.º elemento opcional de cada tarjeta: cuánto cuelga (0-1). normales_esfericas lo usa para inclinar
    # sus normales hacia arriba y hacia la cámara (lo que cuelga queda bajo la masa y se iba a negro).
    at = me.attributes.new("cuelga", "FLOAT", "FACE")
    at.data.foreach_set("value", [float(t[3]) if len(t) > 3 else 0.0 for t in tarjetas])
    me.update()
    ob = bpy.data.objects.new(nombre, me)
    (col or bpy.context.scene.collection).objects.link(ob)
    return ob


def normales_esfericas(ob, elipsoides, mezcla=0.85, hacia_camara=0.3):
    """Normales de las tarjetas = normal del volumen guía (mezcla) + la de la cara (1 - mezcla), inclinadas
    hacia_camara hacia la cámara fija: ninguna masa queda mirando a la pared (se veía como disco casi negro)."""
    me = ob.data
    for p in me.polygons:
        p.use_smooth = True
    mw = ob.matrix_world
    normales = []
    for l in me.loops:
        v = me.vertices[l.vertex_index]
        normales.append(campo_normal(mw @ v.co, elipsoides))
    # mezcla con la normal de cada cara; lo que cuelga se inclina además hacia arriba y hacia la cámara
    cuelga = me.attributes.get("cuelga")
    arriba_cam = (CAMARA + Vector((0, 0, 1.2))).normalized()
    for poly in me.polygons:
        nf = (mw.to_3x3() @ poly.normal).normalized()
        if nf.dot(normales[poly.loop_start]) < 0:
            nf = -nf
        c = cuelga.data[poly.index].value if cuelga else 0.0
        for li in range(poly.loop_start, poly.loop_start + poly.loop_total):
            n = (normales[li] * mezcla + nf * (1 - mezcla)).normalized()
            n = (n * (1 - hacia_camara) + CAMARA * hacia_camara).normalized()
            normales[li] = (n * (1 - 0.55 * c) + arriba_cam * 0.55 * c).normalized()
    me.normals_split_custom_set(normales)
    return ob


def arbusto_tarjetas(nombre, elipsoides, celdas, material, semilla, densidad=1.8, tam=(0.25, 0.4),
                     elegir_celda=None, filtro=None, col=None, n_max=400):
    """Tarjetas sobre elipsoides con normales de volumen. elegir_celda(p, normal, rnd) → índice de celda del atlas."""
    rnd = random.Random(semilla)
    tm = (tam[0] + tam[1]) / 2
    n = min(n_max, int(sum(_area(R) for _, R in elipsoides) * densidad / (tm * tm)))
    tarjetas = []
    for p, nrm, i in puntos_en_elipsoides(elipsoides, n, rnd, filtro):
        R = elipsoides[i][1]
        local = min(1.0, (sum(R) / 3) / 0.3)
        s = rnd.uniform(*tam) * (0.65 + 0.35 * local)
        k = elegir_celda(p, nrm, rnd) if elegir_celda else rnd.randrange(len(celdas))
        tarjetas.append((tarjeta(p + nrm * 0.01, nrm, s, rnd), celdas[k], rnd.random() < 0.5))
    ob = malla_tarjetas(nombre, tarjetas, material, col)
    normales_esfericas(ob, elipsoides)
    return ob


def copa_tarjetas(nombre, elipsoides, celdas, material, semilla, **kw):
    """Copa de árbol: igual que el arbusto (el tronco va aparte con formas.perfil_torneado / tubo)."""
    return arbusto_tarjetas(nombre, elipsoides, celdas, material, semilla, **kw)
