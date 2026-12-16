"""Mano 2 (carril C, encargo «calidad de la mano»): la misma mano derecha adulta de mano.py (mismas proporciones,
poses y puntos de agarre), con detalle: nudillos, uñas con su pliegue, pliegues de las falanges, dedos que se afinan,
palma con hueco y eminencias (tenar e hipotenar). Malla única de ~6 500 vértices con normales suaves y esqueleto
(palma + 3 huesos por dedo y 3 en el pulgar).

Cómo se arma: cuerpos de alta resolución (palma, dedos, nudillos, eminencias) → remesh de vóxeles (una sola piel, sin
costuras) → suavizado → uñas y pliegues como desplazamiento → decimado (quadric, guarda bordes de uña y pliegues) →
pesos por hueso a lo largo de cada dedo → esqueleto.

Poses: no van como animación. Cada pose deja en los extras del nodo «mano» (poses.<pose>.<hueso> = [x, y, z, w]) el giro
de cada hueso en el sistema de la mano (glTF: muñeca en el origen, dedos +Y, palma −Z, pulgar +X): giro_mundo = q · giro_reposo.
La página mezcla esos giros (transición suave). Los puntos de agarre (cv_<pose>) son los de mano.py.

    "C:/Program Files/Blender Foundation/Blender 5.2/blender.exe" -b --factory-startup -P plantilla/modelos/manos/fuentes/mano2.py
    npx gltfpack@1.3.0 -i plantilla/modelos/manos/mano2.glb -o plantilla/modelos/manos/mano2.glb -cc -kn -ke
"""
import math
import os
import sys

import bpy
import bmesh
from mathutils import Matrix, Vector

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import mano as M0   # noqa: E402  poses, cadenas y agarres de la mano 1 (importada no exporta)

SALIDA = os.path.join(os.path.dirname(AQUI), "mano2.glb")
VOXEL = 0.0006            # 0.6 mm
META = int(os.environ.get("MANO2_VERTICES", "6500"))
LADOS, PASO = 24, 0.0007  # resolución de los cuerpos antes del remesh


def aB(v): return Vector((v.x, -v.z, v.y))      # sistema de la mano (glTF) → Blender (Z arriba)
def aH(b): return Vector((b.x, b.z, -b.y))      # Blender → sistema de la mano
def suave(a, b, x):
    t = min(1.0, max(0.0, (x - a) / (b - a))) if b != a else float(x >= a)
    return t * t * (3 - 2 * t)


def cadenas(pose):
    """por dedo: (puntos de las articulaciones, direcciones, eje de flexión, radio en la base, radio en la punta)"""
    out = {}
    for n in M0.DEDOS:
        pts, dirs, k = M0.dedo(n, pose[n]); r = M0.DEDOS[n]["r"]; out[n] = (pts, dirs, k, r, r * 0.78)
    pts, dirs, k = M0.pulgar(*pose["pulgar"]); r = M0.PULGAR["r"]; out["pulgar"] = (pts, dirs, k, r, r * 0.8)
    return out


def ejes(d, k):
    """a: lateral (eje de flexión sin la componente del dedo), b: dorso (la palma queda en −b)"""
    a = (k - d * d.dot(k)).normalized()
    return a, d.cross(a)


# ---------------------------------------------------------------- cuerpos
def tubo_bm(bm, anillos, c0, c1):
    vs = [[bm.verts.new(aB(p)) for p in A] for A in anillos]
    n = len(anillos[0])
    for A, B in zip(vs, vs[1:]):
        for j in range(n):
            bm.faces.new((A[j], A[(j + 1) % n], B[(j + 1) % n], B[j]))
    for A, c, s in ((vs[0], c0, 1), (vs[-1], c1, -1)):
        cv = bm.verts.new(aB(c))
        for j in range(n):
            bm.faces.new((A[(j + 1) % n], A[j], cv) if s > 0 else (A[j], A[(j + 1) % n], cv))


def anillo(p, a, b, ra, rdor, rpal, n=LADOS):
    out = []
    for j in range(n):
        t = 2 * math.pi * j / n; s = math.sin(t)
        out.append(p + a * (ra * math.cos(t)) + b * (s * (rdor if s > 0 else rpal)))
    return out


def dedo_bm(bm, pts, dirs, k, r0, r1, pulgar=False):
    L = [0.0]
    for i in range(3): L.append(L[-1] + (pts[i + 1] - pts[i]).length)
    tot = L[-1]

    def marco(s):
        if s <= 0: return pts[0] + dirs[0] * s, dirs[0]
        i = 0 if s < L[1] else (1 if s < L[2] else 2)
        t = min(1.0, (s - L[i]) / (L[i + 1] - L[i])); p = pts[i].lerp(pts[i + 1], t); d = dirs[i]
        if i > 0 and s - L[i] < 0.003: w = 0.5 + 0.5 * (s - L[i]) / 0.003; d = (dirs[i - 1] * (1 - w) + dirs[i] * w).normalized()
        if i < 2 and L[i + 1] - s < 0.003: w = 0.5 + 0.5 * (L[i + 1] - s) / 0.003; d = (dirs[i + 1] * (1 - w) + dirs[i] * w).normalized()
        return p, d

    def radio(s):
        r = r0 + (r1 - r0) * min(1.0, max(0.0, s / tot))
        for J in (L[1], L[2]): r *= 1 + 0.06 * math.exp(-((s - J) / 0.0035) ** 2)   # la articulación se ensancha
        if s < 0: r *= 1.05
        if pulgar: r *= 1 + 0.35 * (1 - suave(0.0, L[1] * 0.85, s))   # el metacarpiano del pulgar se ensancha hacia la palma (tenar)
        return r

    anillos, s = [], -(0.018 if pulgar else 0.013)
    while s < tot:
        p, d = marco(s); a, b = ejes(d, k); r = radio(s)
        pal = 0.95 if s > L[2] else 0.90          # yema más llena
        anillos.append(anillo(p, a, b, r, r * 0.80, r * pal))
        s += PASO
    p, d = pts[3], dirs[2]; a, b = ejes(d, k)
    for i in range(1, 8):                          # punta redonda
        th = math.pi / 2 * i / 8
        anillos.append(anillo(p + d * (r1 * 0.9 * math.sin(th)), a, b, r1 * math.cos(th), r1 * 0.80 * math.cos(th), r1 * 0.95 * math.cos(th)))
    tubo_bm(bm, anillos, pts[0] - dirs[0] * (0.02 if pulgar else 0.015), p + d * r1 * 0.9)


def elipsoide_bm(bm, c, d, a, b, rd, ra, rb, n=18, m=12):
    anillos = []
    for i in range(1, m):
        f = -math.pi / 2 + math.pi * i / m
        anillos.append(anillo(c + d * (rd * math.sin(f)), a, b, ra * math.cos(f), rb * math.cos(f), rb * math.cos(f), n))
    tubo_bm(bm, anillos, c - d * rd, c + d * rd)


def palma_bm(bm):
    perfil = [(-0.062, 0.026, 0.019), (-0.040, 0.028, 0.019), (-0.015, 0.034, 0.018), (0.010, 0.040, 0.017),
              (0.035, 0.041, 0.016), (0.060, 0.040, 0.0145), (0.080, 0.038, 0.0125), (0.095, 0.034, 0.010)]
    anillos, y = [], perfil[0][0]
    while y <= perfil[-1][0] + 1e-9:
        i = max(j for j in range(len(perfil)) if perfil[j][0] <= y + 1e-9)
        j = min(i + 1, len(perfil) - 1)
        t = 0 if i == j else suave(perfil[i][0], perfil[j][0], y)
        rx = perfil[i][1] + (perfil[j][1] - perfil[i][1]) * t; rz = perfil[i][2] + (perfil[j][2] - perfil[i][2]) * t
        A = []
        for q in range(40):
            th = 2 * math.pi * q / 40; c, s = math.cos(th), math.sin(th)
            x = rx * math.copysign(abs(c) ** (2 / 2.6), c)
            z = rz * math.copysign(abs(s) ** (2 / 2.6), s)
            if z < 0:   # hueco de la palma (lado palmar, al centro)
                z += 0.0035 * max(0.0, 1 - (x / rx) ** 2) * suave(0.0, 0.03, y) * (1 - suave(0.06, 0.085, y))
                # eminencias como relieve de la misma piel (no cuerpos pegados): tenar (base del pulgar) e hipotenar
                z -= 0.0045 * math.exp(-((x - 0.024) / 0.015) ** 2 - ((y - 0.022) / 0.024) ** 2)
                z -= 0.0025 * math.exp(-((x + 0.028) / 0.011) ** 2 - ((y - 0.040) / 0.030) ** 2)
            A.append(Vector((x, y, z)))
        anillos.append(A); y += 0.0025
    tubo_bm(bm, anillos, Vector((0, perfil[0][0] - 0.004, 0)), Vector((0, perfil[-1][0] + 0.003, 0)))


def cuerpos(C):
    bm = bmesh.new()
    palma_bm(bm)
    for n, (pts, dirs, k, r0, r1) in C.items():
        dedo_bm(bm, pts, dirs, k, r0, r1, pulgar=(n == "pulgar"))
        if n != "pulgar":   # nudillo (articulación del dedo con la palma), del lado del dorso
            a, b = ejes(dirs[0], k)
            elipsoide_bm(bm, pts[0] + b * (r0 * 0.42) + dirs[0] * 0.001, dirs[0], a, b, r0 * 0.95, r0 * 0.85, r0 * 0.62)
    return bm


# ---------------------------------------------------------------- uñas y pliegues (desplazamiento sobre la piel)
def detalle(co, C):
    """co: punto de la piel (sistema de la mano) → punto desplazado"""
    for n, (pts, dirs, k, r0, r1) in C.items():
        # --- uña: falange distal, lado del dorso
        d = dirs[2]; a, b = ejes(d, k); rel = co - pts[2]
        u, s, w = rel.dot(d), rel.dot(a), rel.dot(b)
        ln = (pts[3] - pts[2]).length
        rad = math.hypot(s, w)
        if -0.006 < u < ln + r1 and rad < 1.6 * r1 and w > 0.15 * rad:
            u0, u1 = 0.30 * ln, ln + 0.55 * r1
            eu = (u - (u0 + u1) / 2) / ((u1 - u0) / 2); es = s / (0.70 * r1 * 1.05)
            e = (abs(eu) ** 3 + abs(es) ** 3) ** (1 / 3)
            radial = (a * s + b * w).normalized()
            if e < 1: co = co + radial * (0.00050 * (1 - e ** 10))                          # la placa de la uña
            elif e < 1.35 and eu < 0.6: co = co - radial * (0.00045 * math.sin(math.pi * (e - 1) / 0.35))   # pliegue alrededor
        # --- pliegues de las falanges (lado de la palma) y arrugas del dorso
        uniones = [(1, (-0.0008, 0.0008), 0.00038), (2, (0.0,), 0.00032)]
        for j, offs, prof in uniones:
            dj = (dirs[j - 1] + dirs[j]).normalized(); a, b = ejes(dj, k); rel = co - pts[j]
            t = rel.dot(dj); radv = rel - dj * t
            if abs(t) > 0.004 or radv.length > 1.6 * r0: continue
            pc = -radv.dot(b)
            radial = radv.normalized() if radv.length > 1e-6 else -b
            if pc > 0:
                fp = suave(0.3 * r0, 0.75 * r0, pc)
                g = sum(math.exp(-((t - o) / 0.00045) ** 2) for o in offs)
                co = co - radial * (prof * g * fp)
            else:
                fd = suave(0.4 * r0, 0.8 * r0, -pc)
                g = sum(math.exp(-((t - o) / 0.0004) ** 2) for o in (-0.0022, 0.0, 0.0022))
                co = co - radial * (0.00012 * g * fd)
        if n != "pulgar":   # pliegue de la base del dedo (a la altura de la membrana)
            d = dirs[0]; a, b = ejes(d, k); rel = co - pts[0]; t = rel.dot(d) - 0.016; radv = rel - d * rel.dot(d)
            if abs(t) < 0.003 and radv.length < 1.6 * r0:
                pc = -radv.dot(b)
                if pc > 0: co = co - radv.normalized() * (0.00030 * math.exp(-(t / 0.0005) ** 2) * suave(0.3 * r0, 0.75 * r0, pc))
    return co


# ---------------------------------------------------------------- pesos
HUESOS = ["palma"] + [f"{n}{i}" for n in ("indice", "medio", "anular", "menique", "pulgar") for i in (1, 2, 3)]


def pesos(co, C):
    dist, por_dedo = {}, {}
    for n, (pts, dirs, k, r0, r1) in C.items():
        L = [0.0]
        for i in range(3): L.append(L[-1] + (pts[i + 1] - pts[i]).length)
        mejor = (1e9, 0.0)
        for i in range(3):
            seg = pts[i + 1] - pts[i]; l = seg.length; t = (co - pts[i]).dot(seg) / (l * l)
            t = max(-1e9 if i == 0 else 0.0, min(1.0, t))
            dd = (co - (pts[i] + seg * t)).length
            if dd < mejor[0]: mejor = (dd, L[i] + t * l)
        dist[n] = mejor[0]; s = mejor[1]
        w0, w = (0.024, 0.008) if n == "pulgar" else (0.006, 0.0045)   # el tenar pasa poco a poco de la palma al pulgar
        h0, h1, h2 = suave(-w0, w0, s), suave(L[1] - w, L[1] + w, s), suave(L[2] - w, L[2] + w, s)
        por_dedo[n] = {"palma": 1 - h0, f"{n}1": h0 - h1, f"{n}2": h1 - h2, f"{n}3": h2}
        # lejos del eje del dedo (membrana, palma) la piel es de la palma: si no, se rasga al separar el dedo
        a0, a1 = (1.6, 2.4) if n == "pulgar" else (1.15, 1.8)
        rf = 1 - suave(a0 * r0, a1 * r0, mejor[0])
        for h in (f"{n}1", f"{n}2", f"{n}3"): por_dedo[n]["palma"] += por_dedo[n][h] * (1 - rf); por_dedo[n][h] *= rf
    dmin = min(dist.values())
    total = {}
    for n, dd in dist.items():
        f = math.exp(-((dd - dmin) / 0.0018) ** 2)
        if f < 0.05: continue
        for h, v in por_dedo[n].items(): total[h] = total.get(h, 0.0) + f * v
    top = sorted(((v, h) for h, v in total.items() if v > 1e-4), reverse=True)[:4]
    sm = sum(v for v, _ in top)
    return [(h, v / sm) for v, h in top]


def marco(d, k):
    a, b = ejes(d, k)
    return Matrix((d, a, b)).transposed()   # columnas d, a, b


# ---------------------------------------------------------------- armar
bpy.ops.wm.read_factory_settings(use_empty=True)
REPOSO = cadenas(M0.POSES["base"])

me = bpy.data.meshes.new("mano")
bm = cuerpos(REPOSO); bm.to_mesh(me); bm.free()
ob = bpy.data.objects.new("mano", me)
bpy.context.scene.collection.objects.link(ob)
bpy.context.view_layer.objects.active = ob; ob.select_set(True)


def aplicar(tipo, **kw):
    m = ob.modifiers.new(tipo.lower(), tipo)
    for k, v in kw.items(): setattr(m, k, v)
    bpy.ops.object.modifier_apply(modifier=m.name)


aplicar("REMESH", mode="VOXEL", voxel_size=VOXEL, adaptivity=0.0)
aplicar("SMOOTH", factor=0.5, iterations=30)   # funde cuerpos (tenar, nudillos) sin aristas
print("REMESH vertices", len(me.vertices))
for v in me.vertices: v.co = aB(detalle(aH(v.co), REPOSO))
aplicar("SMOOTH", factor=0.3, iterations=1)
aplicar("DECIMATE", decimate_type="COLLAPSE", ratio=META / len(me.vertices), use_collapse_triangulate=True)
bpy.ops.object.shade_smooth()
print("CUENTA vertices", len(me.vertices), "caras", len(me.polygons))

# esqueleto
arm_d = bpy.data.armatures.new("esqueleto"); arm = bpy.data.objects.new("esqueleto", arm_d)
bpy.context.scene.collection.objects.link(arm)
bpy.context.view_layer.objects.active = arm; bpy.ops.object.mode_set(mode="EDIT")
eb = arm_d.edit_bones.new("palma"); eb.head = aB(Vector((0, 0, 0))); eb.tail = aB(Vector((0, 0.06, 0)))
for n, (pts, dirs, k, r0, r1) in REPOSO.items():
    padre = arm_d.edit_bones["palma"]
    for i in range(3):
        e = arm_d.edit_bones.new(f"{n}{i + 1}"); e.head = aB(pts[i]); e.tail = aB(pts[i + 1])
        e.align_roll(aB(ejes(dirs[i], k)[1]))   # el eje Z del hueso hacia el dorso
        e.parent = padre; e.use_connect = i > 0; padre = e
bpy.ops.object.mode_set(mode="OBJECT")

grupos = {h: ob.vertex_groups.new(name=h) for h in HUESOS}
for v in me.vertices:
    for h, w in pesos(aH(v.co), REPOSO): grupos[h].add([v.index], w, "REPLACE")
ob.parent = arm
mod = ob.modifiers.new("esqueleto", "ARMATURE"); mod.object = arm

# poses: giro de cada hueso en el sistema de la mano (q · giro_reposo = giro de la pose)
poses = {}
for nombre in M0.NOMBRES:
    C = cadenas(M0.POSES[nombre]); tabla = {}
    for n, (pts, dirs, k, *_r) in C.items():
        _, dr, kr, *_ = REPOSO[n]
        for i in range(3):
            q = (marco(dirs[i], k) @ marco(dr[i], kr).transposed()).to_quaternion()
            tabla[f"{n}{i + 1}"] = [round(q.x, 5), round(q.y, 5), round(q.z, 5), round(q.w, 5)]
        # comprobación: el giro lleva el hueso de reposo a la pose (≤ 0.01 mm de error en la punta)
        p = pts[0]
        for i in range(3):
            q = (marco(dirs[i], k) @ marco(dr[i], kr).transposed())
            p = p + q @ (REPOSO[n][0][i + 1] - REPOSO[n][0][i])
        assert (p - pts[3]).length < 1e-5, (nombre, n, (p - pts[3]).length)
    poses[nombre] = tabla
ob["poses"] = poses
for nombre, p in M0.agarres.items():
    ob[f"cv_{nombre}"] = [round(p.x, 5), round(p.y, 5), round(p.z, 5)]
for nombre, p in M0.ejes.items():
    ob[f"cv_{nombre}_eje"] = [round(p.x, 5), round(p.y, 5), round(p.z, 5)]

bpy.ops.object.select_all(action="DESELECT"); ob.select_set(True); arm.select_set(True); bpy.context.view_layer.objects.active = arm
bpy.ops.export_scene.gltf(filepath=SALIDA, export_format="GLB", use_selection=True, export_skins=True, export_animations=False,
                          export_morph=False, export_extras=True, export_materials="NONE", export_apply=False, export_yup=True)
print("LISTO", SALIDA, os.path.getsize(SALIDA))
if os.environ.get("MANO2_BLEND"):   # para revisar la malla en Blender
    bpy.ops.wm.save_as_mainfile(filepath=os.environ["MANO2_BLEND"])
