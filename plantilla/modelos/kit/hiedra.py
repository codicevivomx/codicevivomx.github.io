"""Hiedra: tallo continuo que trepa pegado a una superficie, se ramifica y cuelga por gravedad donde se acaba.

crecer_hiedra(): el tallo sigue una guía (puntos de control sobre las superficies) y cada punto se pega a la
malla más cercana (BVH, find_nearest) a ~1.5 cm de la cara, con temblor de mano. De los puntos donde termina
el apoyo cuelgan tiras por gravedad. Hojas: masas pintadas (racimo de hiedra) pegadas a la superficie, más
grandes y tupidas abajo; hojas de corazón sueltas solo en la orilla y a lo largo de las tiras.
Nunca hexágonos ni esferas.
"""
import math
import random

import bmesh
import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree

import follaje
import formas
import pintado


def atlas_hiedra(semilla, ruta=None, lado=512):
    """Atlas 3×2: tres masas de hiedra, una celda con 4 hojas sueltas (cuadrantes) y dos tiras colgantes
    distintas (con 8-10 tiras, una sola se notaría repetida)."""
    L = [pintado.textura_racimo_hiedra(semilla + 1, lado),
         pintado.textura_racimo_hiedra(semilla + 2, lado, caida=0.5),
         pintado.textura_tira(semilla + 4, lado),
         pintado.textura_hojas_sueltas(semilla + 3, lado),
         pintado.textura_racimo_hiedra(semilla + 5, lado, caida=0.25),
         pintado.textura_tira(semilla + 6, lado, hojas=11)]
    A, r = pintado.atlas(L, columnas=3)
    img = pintado.a_imagen(A, "atlas_hiedra", ruta)
    u0, v0, u1, v1 = r[3]
    um, vm = (u0 + u1) / 2, (v0 + v1) / 2
    sueltas = [(u0, vm, um, v1), (um, vm, u1, v1), (u0, v0, um, vm), (um, v0, u1, vm)]   # orden de cuadrantes
    return img, {"masa": [r[0], r[1], r[4]], "hoja": sueltas, "tira": [r[2], r[5]]}


class Superficie:
    """Varias mallas evaluadas para pegar puntos a la más cercana."""

    def __init__(s, objs):
        dg = bpy.context.evaluated_depsgraph_get()
        s.arboles = []
        for ob in objs:
            ev = ob.evaluated_get(dg)
            me = ev.to_mesh()
            bm = bmesh.new()
            bm.from_mesh(me)
            bm.transform(ev.matrix_world)
            s.arboles.append(BVHTree.FromBMesh(bm))
            bm.free()
            ev.to_mesh_clear()

    def cercano(s, p):
        mejor = None
        for t in s.arboles:
            loc, nrm, _, d = t.find_nearest(p)
            if loc is not None and (mejor is None or d < mejor[2]):
                mejor = (loc, nrm, d)
        return mejor


def _pegar(sup, pts, separacion=0.015, rnd=None, temblor=0.0):
    out, nrms = [], []
    for i, p in enumerate(pts):
        loc, nrm, _ = sup.cercano(p)
        q = loc + nrm * separacion
        if temblor and rnd:
            t1 = nrm.orthogonal().normalized()
            q += t1 * math.sin(i * 0.9 + rnd.uniform(0, 0.4)) * temblor
            loc2, nrm2, _ = sup.cercano(q)
            q = loc2 + nrm2 * separacion
            nrm = nrm2
        out.append(q)
        nrms.append(nrm)
    return out, nrms


def _tira(inicio, largo, rnd, paso=0.05):
    """Tira que cuelga por gravedad con un vaivén suave (no recta)."""
    n = max(3, int(largo / paso))
    f1, f2 = rnd.uniform(0, 6.28), rnd.uniform(0, 6.28)
    return [inicio + Vector((0.025 * math.sin(3 * i / n + f1) * i / n, -0.03 * math.sin(2 * i / n + f2) * i / n,
                             -largo * i / n)) for i in range(n + 1)]


def crecer_hiedra(nombre, superficies, guia, colgar_de, semilla=11, ramas=3, img_ruta=None, col=None,
                  tam=1.0, densidad_base=1.0, pegar_colgantes=True, paso_tallo=0.04):
    """superficies: objetos por los que trepa. guia: puntos de control del tallo principal (sobre las superficies).
    colgar_de: [(punto, largo)] de donde cuelgan las tiras (orilla del apoyo). pegar_colgantes=False: las tiras
    nacen en el punto dado tal cual (p. ej. detrás de unas guías), sin pegarse a la superficie más cercana.
    Devuelve dict con 'tallos', 'follaje' (un objeto, un material) e 'imagen'."""
    rnd = random.Random(semilla)
    P = pintado.paleta()
    sup = Superficie(superficies)

    # --- tallo principal pegado, ramas laterales que doblan esquinas, tiras colgantes
    base = formas.ruta_suave(guia, paso=paso_tallo, ruido=0.0)       # paso_tallo: más largo = menos triángulos
    tallo, nrms = _pegar(sup, base, 0.015, rnd, temblor=0.012)
    largo_total = sum((b - a).length for a, b in zip(tallo, tallo[1:]))
    rutas = [(tallo, nrms, 0.014)]
    for k in range(ramas):
        i0 = int(len(tallo) * rnd.uniform(0.08, 0.45))
        p0, n0 = tallo[i0], nrms[i0]
        lateral = n0.cross(Vector((0, 0, 1))).normalized() * rnd.choice((-1, 1))
        ctrl = [p0, p0 + lateral * 0.12 + Vector((0, 0, 0.12)), p0 + lateral * 0.24 + Vector((0, 0, 0.32)),
                p0 + lateral * 0.3 + Vector((0, 0, rnd.uniform(0.45, 0.7)))]
        r_pts, r_n = _pegar(sup, formas.ruta_suave(ctrl, paso=paso_tallo), 0.014, rnd, temblor=0.008)
        rutas.append((r_pts, r_n, 0.011))
    tiras = []
    for p, largo in colgar_de:
        if pegar_colgantes:
            loc, nrm, _ = sup.cercano(Vector(p))
            tiras.append(_tira(loc + nrm * 0.02, largo, rnd))
        else:
            tiras.append(_tira(Vector(p), largo, rnd))

    bm = bmesh.new()
    for pts, _, r0 in rutas:
        n = len(pts)
        formas.tubo(bm, pts, [r0 * (1 - 0.6 * i / n) + 0.003 for i in range(n)], lados=5)
    for pts in tiras:
        n = len(pts)
        formas.tubo(bm, pts, [0.007 * (1 - 0.6 * i / n) + 0.002 for i in range(n)], lados=4, tapa=False)
    me = bpy.data.meshes.new(nombre + "_tallos")
    bm.to_mesh(me)
    bm.free()
    formas._suave(me)
    me.materials.append(pintado.material_color("tallo_" + nombre, P["tronco"], variacion=0.5, escala=14))
    tallos = bpy.data.objects.new(nombre + "_tallos", me)
    (col or bpy.context.scene.collection).objects.link(tallos)

    # --- tarjetas
    img, celdas = atlas_hiedra(semilla, img_ruta)
    mat = pintado.material_tarjetas("follaje_" + nombre, img)
    tarjetas, elip = [], []

    # masas pegadas a la superficie a lo largo del tallo principal: grandes y tupidas abajo, más ralas arriba
    acum, sig = 0.0, 0.0
    for i in range(1, len(tallo)):
        acum += (tallo[i] - tallo[i - 1]).length
        t = acum / largo_total
        if acum < sig:
            continue
        s_base = (0.5 - 0.28 * t) * tam
        if t > 0.6 and rnd.random() < 0.45:            # arriba se abre: huecos con hojas sueltas
            sig = acum + s_base * 0.6
            continue
        n = nrms[i]
        lat = n.cross(Vector((0, 0, 1)))
        lat = lat.normalized() if lat.length > 1e-3 else Vector((1, 0, 0))
        cuantas = 3 if t < 0.25 else (2 if t < 0.5 else 1)
        for k in range(cuantas):
            s = s_base * rnd.uniform(0.75, 1.2)
            # abajo abraza el poste: algunas masas se pegan a la cara de al lado (la superficie decide la normal)
            cand = tallo[i] + lat * rnd.uniform(-0.14, 0.14) * (1 if k else 0.4)
            loc, n_k, _ = sup.cercano(cand)
            c = loc + n_k * 0.035 + Vector((0, 0, -s * 0.1 + rnd.uniform(-0.05, 0.05)))
            tarjetas.append((follaje.tarjeta(c, n_k, s, rnd, giro=0.18, aspecto=rnd.uniform(0.75, 0.9),
                                             hacia_camara=0.35),
                             celdas["masa"][rnd.randrange(3)], rnd.random() < 0.5, 0.3 if t < 0.3 else 0.1))
            elip.append((tuple(c), (s * 0.45, s * 0.45, s * 0.55)))
        sig = acum + s_base * (0.22 + 0.6 * t) / densidad_base

    # hojas sueltas en la orilla: a lo largo de las ramas, del tallo arriba y de las dos orillas de la masa
    def hojas_en(pts, nrm_de, cada=0.07, s0=0.10, s1=0.07, prob=0.85, cuelga=0.0):
        acum, sig = 0.0, 0.0
        L = sum((b - a).length for a, b in zip(pts, pts[1:])) or 1
        for i in range(1, len(pts)):
            acum += (pts[i] - pts[i - 1]).length
            if acum < sig:
                continue
            sig = acum + cada * rnd.uniform(0.8, 1.2)
            if rnd.random() > prob:
                continue
            t = acum / L
            tang = (pts[i] - pts[i - 1]).normalized()
            n = nrm_de(i)
            lado = 1 if (i // 2) % 2 == 0 else -1
            fuera = tang.cross(n).normalized() * lado
            s = (s0 + (s1 - s0) * t) * tam * rnd.uniform(0.85, 1.15)
            c = pts[i] + fuera * s * 0.45 + n * 0.012
            arriba = (fuera * 0.7 + Vector((0, 0, 0.5))).normalized()   # la punta hacia afuera y hacia la luz
            tarjetas.append((follaje.tarjeta(c, n, s, rnd, giro=0.2, arriba=arriba, hacia_camara=0.3),
                             celdas["hoja"][rnd.randrange(4)], rnd.random() < 0.5, cuelga))
            elip.append((tuple(c), (s, s, s)))

    for pts, ns, _ in rutas[1:]:
        hojas_en(pts, lambda i, ns=ns: ns[i], cada=0.06)
    hojas_en(tallo[int(len(tallo) * 0.55):], lambda i, o=int(len(tallo) * 0.55): nrms[o + i], cada=0.08, prob=0.7)
    # orillas de la masa del poste: hojas sueltas que rompen el borde (no se lee como columna lisa)
    hasta = int(len(tallo) * 0.7)
    for signo in (-1, 1):
        orilla = []
        for i in range(hasta):
            lat = nrms[i].cross(Vector((0, 0, 1)))
            lat = lat.normalized() if lat.length > 1e-3 else Vector((1, 0, 0))
            ancho = 0.2 - 0.08 * i / max(1, hasta)
            orilla.append(tallo[i] + lat * signo * ancho)
        o_pts, o_n = _pegar(sup, orilla, 0.03)
        hojas_en(o_pts, lambda i, o_n=o_n: o_n[i], cada=0.065, s0=0.12, s1=0.08, prob=0.8, cuelga=0.3)

    # tiras: la primera tarjeta muestra la tira completa (juntas y oscuras arriba); si la tira es más larga,
    # le siguen tarjetas con solo la parte de abajo de la celda (ralas y claras). Recorte horizontal al 70 %
    # de la celda, sin deformar la hoja, y la escala de la hoja es la misma en todas (7-10 cm).
    def en_tira(pts, d):
        acc = 0.0
        for a, b in zip(pts, pts[1:]):
            seg = (b - a).length
            if acc + seg >= d:
                return a.lerp(b, (d - acc) / max(seg, 1e-9))
            acc += seg
        return pts[-1].copy()

    ALTO_CELDA, PARTE_BAJA, ANCHO_U = 0.45 * tam, 0.6, 0.7
    frente = Vector((0.2, -1, 0.1)).normalized()
    for i_t, pts in enumerate(tiras):
        u0, v0, u1, v1 = celdas["tira"][i_t % 2]
        um, w = (u0 + u1) / 2, (u1 - u0) * ANCHO_U / 2
        completo = (um - w, v0, um + w, v1)
        bajo = (um - w, v0, um + w, v0 + (v1 - v0) * PARTE_BAJA)
        largo = sum((b - a).length for a, b in zip(pts, pts[1:]))
        tramos = [(0.0, min(largo, ALTO_CELDA), completo, ALTO_CELDA)]
        d = ALTO_CELDA
        while d < largo - 0.05:
            h = ALTO_CELDA * PARTE_BAJA
            tramos.append((d, d + h, bajo, h))
            d += h * 0.95
        for d0, d1, rect, h in tramos:
            arriba_p, abajo_p = en_tira(pts, d0), en_tira(pts, d0 + h)
            eje = (abajo_p - arriba_p).normalized()
            c = arriba_p + eje * h * 0.5 + Vector((0, -0.015, 0))
            ancho_rel = ANCHO_U * (1.0 if rect is completo else 1 / PARTE_BAJA)
            tarjetas.append((follaje.tarjeta(c, frente, h, rnd, inclina=0.05, giro=0.0, arriba=-eje,
                                             aspecto=ancho_rel, hacia_camara=0.4),
                             rect, False, 1.0))
            elip.append((tuple(c), (0.1, 0.06, h * 0.5)))

    fol = follaje.malla_tarjetas(nombre + "_follaje", tarjetas, mat, col)
    follaje.normales_esfericas(fol, elip, mezcla=0.7)
    return {"tallos": tallos, "follaje": fol, "imagen": img}
