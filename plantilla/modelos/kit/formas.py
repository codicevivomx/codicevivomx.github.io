"""Volúmenes gorditos: bisel real con normales ponderadas, troncos torneados, tubos que adelgazan, combar y jitter.

Todas las funciones reciben metros y devuelven objetos con nombre (enlazados a la colección que se dé o a la escena).
"""
import math
import random

import bmesh
import bpy
from mathutils import Vector


def _enlazar(ob, col=None):
    (col or bpy.context.scene.collection).objects.link(ob)
    return ob


def _suave(me):
    try:
        me.shade_smooth()
    except AttributeError:
        for p in me.polygons:
            p.use_smooth = True


def biselar(ob, ancho, segmentos=3, peso=True):
    """Bisel de verdad (harden normals) + WeightedNormal: el filo atrapa la luz."""
    bv = ob.modifiers.new("bisel", "BEVEL")
    bv.width = ancho
    bv.segments = segmentos
    bv.limit_method = "ANGLE"
    bv.angle_limit = math.radians(40)
    bv.harden_normals = True
    bv.miter_outer = "MITER_ARC"
    if peso:
        wn = ob.modifiers.new("normales", "WEIGHTED_NORMAL")
        wn.keep_sharp = True
        wn.weight = 50
    _suave(ob.data)
    return ob


def caja_gordita(nombre, medidas, centro=(0, 0, 0), material=None, bisel=0.18, segmentos=3, col=None):
    """Caja con bisel = bisel × medida menor (15-20 % normal, hasta 30 % en piezas chicas)."""
    sx, sy, sz = medidas
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        v.co = Vector((v.co.x * sx, v.co.y * sy, v.co.z * sz))
    me = bpy.data.meshes.new(nombre)
    bm.to_mesh(me)
    bm.free()
    ob = _enlazar(bpy.data.objects.new(nombre, me), col)
    ob.location = centro
    if material:
        me.materials.append(material)
    biselar(ob, bisel * min(medidas), segmentos)
    return ob


def perfil_torneado(nombre, perfil, lados=24, centro=(0, 0, 0), material=None, col=None, tapa_abajo=True, tapa_arriba=True):
    """Sólido de revolución sobre Z. perfil = [(radio, z), ...] de abajo hacia arriba."""
    bm = bmesh.new()
    anillos = []
    for r, z in perfil:
        anillos.append([bm.verts.new((r * math.cos(2 * math.pi * i / lados), r * math.sin(2 * math.pi * i / lados), z))
                        for i in range(lados)])
    for a, b in zip(anillos, anillos[1:]):
        for i in range(lados):
            j = (i + 1) % lados
            bm.faces.new((a[i], a[j], b[j], b[i]))
    if tapa_abajo:
        bm.faces.new(list(reversed(anillos[0])))
    if tapa_arriba:
        bm.faces.new(anillos[-1])
    me = bpy.data.meshes.new(nombre)
    bm.to_mesh(me)
    bm.free()
    _suave(me)
    ob = _enlazar(bpy.data.objects.new(nombre, me), col)
    ob.location = centro
    if material:
        me.materials.append(material)
    return ob


def cilindro_gordito(nombre, radio, alto, centro=(0, 0, 0), material=None, bisel=0.18, lados=32, col=None):
    """Cilindro con bisel redondo en ambas tapas (sin filos de 90°)."""
    b = bisel * min(radio * 2, alto)
    pasos = 4
    perfil = [(radio - b + b * math.sin(math.pi / 2 * k / pasos), b - b * math.cos(math.pi / 2 * k / pasos)) for k in range(pasos + 1)]
    perfil = [(radio - b, 0.0)] + perfil[1:]
    arriba = [(r, alto - z) for r, z in reversed(perfil)]
    return perfil_torneado(nombre, perfil + arriba, lados, centro, material, col)


def _catmull(pts, pasos):
    out = []
    P = [pts[0]] + list(pts) + [pts[-1]]
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        for k in range(pasos):
            t = k / pasos
            t2, t3 = t * t, t * t * t
            out.append(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3))
    out.append(pts[-1])
    return out


def ruta_suave(control, paso=0.04, ruido=0.0, semilla=0):
    """Curva Catmull-Rom por los puntos de control, remuestreada cada ~paso m, con temblor de mano opcional."""
    control = [Vector(p) for p in control]
    densa = _catmull(control, 16)
    rnd = random.Random(semilla)
    out, acc = [densa[0]], 0.0
    for a, b in zip(densa, densa[1:]):
        acc += (b - a).length
        if acc >= paso:
            out.append(b.copy())
            acc = 0.0
    if (out[-1] - densa[-1]).length > 1e-4:
        out.append(densa[-1])
    if ruido:
        f = [rnd.uniform(0, 6.28) for _ in range(3)]
        n = len(out)
        for i, p in enumerate(out):
            t = i / max(1, n - 1)
            p += Vector([math.sin(t * 11 + f[k]) * ruido * min(1, t * 4) for k in range(3)])
    return out


def tubo(bm, puntos, radios, lados=6, tapa=True):
    """Barre un círculo por la ruta (marco de transporte paralelo). radios: uno por punto. Escribe en bm."""
    n = len(puntos)
    t0 = (puntos[1] - puntos[0]).normalized()
    ref = Vector((0, 0, 1)) if abs(t0.z) < 0.9 else Vector((1, 0, 0))
    u = t0.cross(ref).normalized()
    anillos = []
    t_prev = t0
    for i in range(n):
        if i < n - 1:
            t = (puntos[i + 1] - puntos[i]).normalized()
        else:
            t = t_prev
        if i > 0:
            eje = t_prev.cross(t)
            if eje.length > 1e-6:
                ang = t_prev.angle(t)
                from mathutils import Matrix
                u = (Matrix.Rotation(ang, 3, eje.normalized()) @ u).normalized()
        w = t.cross(u).normalized()
        anillos.append([bm.verts.new(puntos[i] + radios[i] * (math.cos(2 * math.pi * k / lados) * u + math.sin(2 * math.pi * k / lados) * w))
                        for k in range(lados)])
        t_prev = t
    for a, b in zip(anillos, anillos[1:]):
        for k in range(lados):
            j = (k + 1) % lados
            bm.faces.new((a[k], a[j], b[j], b[k]))
    if tapa:
        bm.faces.new(list(reversed(anillos[0])))
    return anillos


def combar(ob, flecha, eje="X", hacia="Z"):
    """Comba una pieza larga: desplaza en `hacia` una parábola a lo largo de `eje` (flecha en m al centro)."""
    i, j = "XYZ".index(eje), "XYZ".index(hacia)
    me = ob.data
    xs = [v.co[i] for v in me.vertices]
    a, b = min(xs), max(xs)
    for v in me.vertices:
        t = (v.co[i] - a) / max(1e-6, b - a)
        v.co[j] += flecha * 4 * t * (1 - t)
    return ob


def adelgazar(ob, factor, eje="Z"):
    """Escala la sección linealmente a lo largo del eje: 1 abajo → factor arriba (<1 adelgaza, >1 ensancha)."""
    i = "XYZ".index(eje)
    me = ob.data
    zs = [v.co[i] for v in me.vertices]
    a, b = min(zs), max(zs)
    for v in me.vertices:
        t = (v.co[i] - a) / max(1e-6, b - a)
        s = 1 + (factor - 1) * t
        for k in range(3):
            if k != i:
                v.co[k] *= s
    return ob


def jitter(obs, semilla, pos=0.02, rot=0.04, esc=0.04):
    """Variación de 2-6 % para piezas repetidas (semilla fija: reproducible)."""
    rnd = random.Random(semilla)
    for ob in obs:
        d = max(ob.dimensions) or 1
        ob.location += Vector([rnd.uniform(-pos, pos) * d for _ in range(3)])
        ob.rotation_euler = [r + rnd.uniform(-rot, rot) for r in ob.rotation_euler]
        ob.scale = [s * (1 + rnd.uniform(-esc, esc)) for s in ob.scale]
    return obs


def arco(cx, cz, radio, a0, a1, pasos=6):
    """Puntos (r, z) de un arco (grados; 0 = +r, 90 = +z) para armar perfiles con orillas redondas."""
    return [(cx + radio * math.cos(math.radians(a0 + (a1 - a0) * k / pasos)),
             cz + radio * math.sin(math.radians(a0 + (a1 - a0) * k / pasos))) for k in range(pasos + 1)]


def prisma_gordito(nombre, pts, z0, z1, material=None, bisel=0.3, col=None):
    """Prisma de un polígono (x, y) antihorario entre z0 y z1, con bisel redondo (fracción del grosor):
    manecillas y piezas planas que no deben verse de cartón."""
    bm = bmesh.new()
    abajo = [bm.verts.new((x, y, z0)) for x, y in pts]
    arriba = [bm.verts.new((x, y, z1)) for x, y in pts]
    n = len(pts)
    bm.faces.new(list(reversed(abajo)))
    bm.faces.new(arriba)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((abajo[i], abajo[j], arriba[j], arriba[i]))
    me = bpy.data.meshes.new(nombre)
    bm.to_mesh(me)
    bm.free()
    ob = _enlazar(bpy.data.objects.new(nombre, me), col)
    if material:
        me.materials.append(material)
    if bisel:
        biselar(ob, bisel * abs(z1 - z0), 2)
    return ob


def estrella_gordita(nombre, dientes, r_ext, r_int, largo, material=None, bisel=0.25, col=None):
    """Corona estriada a lo largo de +Z (de 0 a largo): 2·dientes puntas, con bisel en las tapas y estrías
    suaves (no filos de 90°). Girar/colocar después."""
    pts = [((r_ext if k % 2 == 0 else r_int) * math.cos(math.pi * k / dientes),
            (r_ext if k % 2 == 0 else r_int) * math.sin(math.pi * k / dientes)) for k in range(2 * dientes)]
    ob = prisma_gordito(nombre, pts, 0.0, largo, material, bisel=0, col=col)
    bv = ob.modifiers.new("bisel", "BEVEL")
    bv.width = bisel * (r_ext - r_int) * 2.5
    bv.segments = 3
    bv.limit_method = "ANGLE"
    bv.angle_limit = math.radians(30)
    bv.harden_normals = True
    ob.modifiers.new("normales", "WEIGHTED_NORMAL").keep_sharp = True
    _suave(ob.data)
    return ob


def toro(nombre, R, r, centro=(0, 0, 0), material=None, n=48, m=16, col=None):
    """Toro alrededor de Z (aros, collares)."""
    bm = bmesh.new()
    anillos = []
    for i in range(n):
        a = 2 * math.pi * i / n
        anillos.append([bm.verts.new(((R + r * math.cos(2 * math.pi * j / m)) * math.cos(a),
                                      (R + r * math.cos(2 * math.pi * j / m)) * math.sin(a),
                                      r * math.sin(2 * math.pi * j / m))) for j in range(m)])
    for i in range(n):
        a, b = anillos[i], anillos[(i + 1) % n]
        for j in range(m):
            k = (j + 1) % m
            bm.faces.new((a[j], b[j], b[k], a[k]))
    me = bpy.data.meshes.new(nombre)
    bm.to_mesh(me)
    bm.free()
    _suave(me)
    ob = _enlazar(bpy.data.objects.new(nombre, me), col)
    ob.location = centro
    if material:
        me.materials.append(material)
    return ob


def corona_estriada(nombre, dientes, r_ext, r_int, largo, material=None, col=None):
    """Corona de reloj a lo largo de +Z (0 → largo): estrías limpias (prisma estrella sin bisel automático, que en
    las puntas deja orillas dentadas) con tapas torneadas redondas que cubren los dos extremos.
    Devuelve [estrías, tapa_abajo, tapa_arriba] para colocarlas juntas."""
    pts = [((r_ext if k % 2 == 0 else r_int) * math.cos(math.pi * k / dientes),
            (r_ext if k % 2 == 0 else r_int) * math.sin(math.pi * k / dientes)) for k in range(2 * dientes)]
    e = prisma_gordito(nombre + "_estrias", pts, 0.0006, largo - 0.0006, material, bisel=0, col=col)
    rr = r_ext * 1.04
    b = min(0.0012, largo * 0.2)
    abajo = perfil_torneado(nombre + "_tapa0", [(r_int * 0.9, 0.0)] + arco(rr - b, b, b, -90, 0, 5)[1:]
                            + [(rr, b + 0.0004)], 48, material=material, col=col, tapa_abajo=False, tapa_arriba=False)
    arriba = perfil_torneado(nombre + "_tapa1", [(rr, largo - b - 0.0004)] + arco(rr - b, largo - b, b, 0, 90, 5)
                             + [(0.0, largo)], 48, material=material, col=col, tapa_abajo=False, tapa_arriba=False)
    for o in (abajo, arriba):
        _suave(o.data)
    return [e, abajo, arriba]


def rama_organica(control, r0, r1, semilla=0, paso=0.04, torcido=0.012, nudos=(2, 4), potencia=1.6):
    """Rama de verdad, no arco de alambre: la curva se desvía con una caminata aleatoria suavizada (se tuerce
    irregular, con cambios de rumbo), el grosor se adelgaza de r0 a r1 con `potencia` y lleva nudos (2-4
    engrosamientos cortos). Devuelve (puntos, radios) para tubo()."""
    rnd = random.Random(semilla)
    pts = ruta_suave(control, paso)
    n = len(pts)
    # caminata aleatoria en 3D, suavizada (media móvil) y anclada en la base
    paso_rw = [Vector((rnd.gauss(0, 1), rnd.gauss(0, 1), rnd.gauss(0, 0.6))) * torcido for _ in range(n)]
    acum, desv = Vector(), []
    for i in range(n):
        acum = acum * 0.92 + paso_rw[i]
        desv.append(acum.copy())
    suave = []
    for i in range(n):
        vent = desv[max(0, i - 2):i + 3]
        suave.append(sum(vent, Vector()) / len(vent))
    pts = [p + d * min(1.0, i / 4) for i, (p, d) in enumerate(zip(pts, suave))]
    radios = [r1 + (r0 - r1) * (1 - i / max(1, n - 1)) ** potencia for i in range(n)]
    for _ in range(rnd.randint(*nudos)):
        c = rnd.uniform(0.1, 0.85) * (n - 1)
        a = rnd.uniform(0.3, 0.55)
        radios = [r * (1 + a * math.exp(-((i - c) / 1.2) ** 2)) for i, r in enumerate(radios)]
    radios = [r * rnd.uniform(0.94, 1.06) for r in radios]
    return pts, radios
