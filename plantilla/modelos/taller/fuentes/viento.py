"""
viento.py — Piezas que se mecen con el viento (Taller Códice Vivo, lote 2.10b «Entrada estilo Ghibli»).

Opción A del lote: UNA malla «viento_<paquete>» por paquete (1 llamada de dibujo) con atributos por vértice que la
página usa en un vertex shader (three.js los lee en minúsculas: _pivote, _peso, _pieza, _fase):
  · _PIVOTE (vec3): pivote del elemento, en el espacio local de la malla y YA en ejes de glTF (x, z, −y): el
    exportador no convierte los atributos propios a «y arriba».
  · _PESO (0–1): cuánto se mece el vértice (0 en la base o en los amarres, 1 en la punta o a media catenaria).
  · _PIEZA: índice de la pieza en zonas.json → paquetes.<paquete>.viento[i] (nombre y amplitud).
  · _FASE (0–1): al azar por elemento, para que no se mezan todas al mismo tiempo.
Cada elemento es una comun.Pieza propia (una rama de hiedra, una maceta, una hoja, un cable…) con su pivote. Las
caras llevan además el atributo entero «viento» = pieza + 1: rincon.py hornea la malla junto con el paquete (mismo
atlas) y después separa esas caras en «viento_<paquete>».
gltfpack 1.3.0 tira los atributos propios: comprimir.sh exporta estas mallas aparte y viento-glb.mjs las vuelve a
meter sin cuantizar en el .glb comprimido (así _PIVOTE y POSITION quedan en el mismo espacio).
"""
import random
from mathutils import Vector

import comun


def a_gltf(p):
    """Blender (x, y, z) → glTF (x, z, −y)."""
    return (p[0], p[2], -p[1])


class Viento:
    def __init__(s, piezas, semilla=0):
        """piezas: [(nombre, amplitud), …] en el orden de zonas.json (el índice es _PIEZA)."""
        s.piezas = list(piezas)
        s.nombres = [n for n, _ in s.piezas]
        s.elems = []                                   # (Pieza, i_pieza, pivote, fase, modo, datos)
        s.rnd = random.Random(semilla)

    def elemento(s, pieza, pivote, modo="distancia", fase=None, extremos=None, largo=None):
        """Nuevo elemento de la pieza «pieza» con pivote (Blender). modo:
        «distancia»: _PESO = distancia al pivote / largo (largo: la mayor distancia si no se da);
        «cable»: _PESO = 4 t (1 − t) a lo largo de extremos (a, b): 0 en los amarres, 1 a la mitad;
        «todo»: _PESO = 1 (hojas sueltas: se mueve entera alrededor de su pivote)."""
        P = comun.Pieza()
        f = s.rnd.random() if fase is None else fase
        s.elems.append((P, s.nombres.index(pieza), Vector(pivote), f, modo, (extremos, largo)))
        return P

    def objetos(s, col, prefijo):
        """Un objeto por elemento, con sus atributos de punto y el entero «viento» por cara."""
        obs = []
        for k, (P, i, piv, fase, modo, (ext, largo)) in enumerate(s.elems):
            if not P.bm.verts:
                continue
            ob = P.objeto(f"{prefijo}_{s.nombres[i]}_{k}", col)
            me = ob.data
            if modo == "cable":
                a, b = Vector(ext[0]), Vector(ext[1])
                d = b - a
                pesos = [max(0.0, min(1.0, 4 * t * (1 - t))) for t in
                         (max(0.0, min(1.0, (v.co - a).dot(d) / d.length_squared)) for v in me.vertices)]
            elif modo == "todo":
                pesos = [1.0] * len(me.vertices)
            else:
                ds = [(v.co - piv).length for v in me.vertices]
                L = largo or max(ds) or 1.0
                pesos = [min(1.0, x / L) for x in ds]
            pg = a_gltf(piv)
            for nombre, tipo, datos, campo in (("_PIVOTE", "FLOAT_VECTOR", list(pg) * len(me.vertices), "vector"),
                                               ("_PESO", "FLOAT", pesos, "value"),
                                               ("_PIEZA", "FLOAT", [float(i)] * len(me.vertices), "value"),
                                               ("_FASE", "FLOAT", [fase] * len(me.vertices), "value")):
                at = me.attributes.new(nombre, tipo, "POINT")
                at.data.foreach_set(campo, datos)
            comun.marcar_attr(ob, "viento", i + 1)
            obs.append(ob)
        return obs

    def adoptar(s, ob, pieza, peso, pivote, fase=None, por_cara=False, marcar=True):
        """Mete en el viento un objeto ya hecho (lote 2.10c, kit: ramas, tallos o tarjetas de follaje) con los
        mismos atributos que elemento()+objetos(). La malla debe estar en coordenadas del mundo (objeto en el
        origen sin transformación). peso(co) → 0-1 y pivote(co) → Vector (Blender), con co en el mundo; fase:
        número fijo, o None para una fase que cambia suave con la posición (las ramas no se rompen).
        por_cara=True (tarjetas): cada vértice toma peso, pivote y fase del centro de su cara, así la tarjeta se
        mueve entera. marcar: pone el entero «viento» por cara (para separarlo del paquete después de hornear;
        las tarjetas de follaje no se hornean y no lo necesitan)."""
        i = s.nombres.index(pieza)
        me = ob.data
        base_f = s.rnd.random()
        fase_de = (lambda co: fase) if fase is not None else \
            (lambda co: (base_f + 0.31 * co.x + 0.17 * co.y + 0.05 * co.z) % 1.0)
        n = len(me.vertices)
        pesos, pivs, fases = [0.0] * n, [Vector()] * n, [0.0] * n
        if por_cara:
            for p in me.polygons:
                c = p.center
                w, pv, f = peso(c), pivote(c), fase_de(c) if fase is not None else (base_f + s.rnd.random()) % 1.0
                for vi in p.vertices:
                    pesos[vi], pivs[vi], fases[vi] = w, pv, f
        else:
            for v in me.vertices:
                pesos[v.index], pivs[v.index], fases[v.index] = peso(v.co), pivote(v.co), fase_de(v.co)
        datos_piv = [c for pv in pivs for c in a_gltf(pv)]
        for nombre, tipo, datos, campo in (("_PIVOTE", "FLOAT_VECTOR", datos_piv, "vector"),
                                           ("_PESO", "FLOAT", [max(0.0, min(1.0, w)) for w in pesos], "value"),
                                           ("_PIEZA", "FLOAT", [float(i)] * n, "value"),
                                           ("_FASE", "FLOAT", fases, "value")):
            at = me.attributes.get(nombre) or me.attributes.new(nombre, tipo, "POINT")
            at.data.foreach_set(campo, datos)
        if marcar:
            comun.marcar_attr(ob, "viento", i + 1)
        return ob

    def json(s):
        return [{"pieza": i, "nombre": n, "amplitud": a} for i, (n, a) in enumerate(s.piezas)]


def tubo(P, puntos, r, mat, lados=5, r_punta=None):
    """Tubo liso por una polilínea (anillos de «lados» vértices compartidos): ramas, tallos y cables ligeros."""
    import bmesh
    from math import cos as _c, sin as _s, pi as _pi
    pts = [Vector(p) for p in puntos]
    tmp = bmesh.new()
    anillos = []
    for i, p in enumerate(pts):
        d = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
        u = d.orthogonal().normalized()
        w = d.cross(u)
        rr = r if r_punta is None else r + (r_punta - r) * i / (len(pts) - 1)
        anillos.append([tmp.verts.new(p + (u * _c(2 * _pi * k / lados) + w * _s(2 * _pi * k / lados)) * rr)
                        for k in range(lados)])
    for a, b in zip(anillos, anillos[1:]):
        for k in range(lados):
            f = tmp.faces.new((a[k], a[(k + 1) % lados], b[(k + 1) % lados], b[k]))
            f.material_index = P.mi(mat)
            f.smooth = True
    bmesh.ops.recalc_face_normals(tmp, faces=tmp.faces[:])
    P._agregar(tmp)


def mancha(P, c, r, mat, sub=2, aplastar=(1.0, 1.0, 0.8), bulto=0.22, semilla=0):
    """Masa redonda de hojas (no hojas sueltas): icosfera con bultos suaves deterministas (estilo pintado)."""
    import bmesh
    from math import sin
    tmp = bmesh.new()
    bmesh.ops.create_icosphere(tmp, subdivisions=sub, radius=1.0)
    rnd = random.Random(semilla)
    ondas = [(Vector((rnd.uniform(-1, 1), rnd.uniform(-1, 1), rnd.uniform(-1, 1))).normalized(), rnd.uniform(2.0, 3.6),
              rnd.uniform(0, 6.28)) for _ in range(3)]
    for v in tmp.verts:
        n = v.co.normalized()
        b = sum(sin(n.dot(d) * f + ph) for d, f, ph in ondas) / 3
        k = r * (1 + bulto * b)
        v.co = Vector((c[0] + n.x * k * aplastar[0], c[1] + n.y * k * aplastar[1], c[2] + n.z * k * aplastar[2]))
    for f in tmp.faces:
        f.material_index = P.mi(mat)
        f.smooth = True
    P._agregar(tmp)
