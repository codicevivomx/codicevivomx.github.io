"""Material de vidrio del carril C (vaso, matraz, embudo, frasco…): recipientes de revolución de doble pared,
graduaciones puestas a la altura donde el interior modelado contiene de verdad ese volumen, y el «molde interior»
del líquido.

Contrato del líquido (igual para todos los recipientes; ver docs/carriles/C.md):
  · `<id>_liquido` es el interior COMPLETO del recipiente (hasta el borde), con material de tipo `liquido`.
    La página lo recorta con un plano horizontal a la altura del nivel (y tapa el corte con un disco);
    así sirve para cualquier forma (cono del matraz, embudo) y para verter inclinado.
  · La tabla volumen → altura sale de `tabla_niveles` y se copia al JSON de datos (`nivel_por_volumen`).
  · `<id>_arena` (sedimento) y `<id>_sal` (costra de cristales) son piezas aparte que la página muestra, oculta y
    escala según el contenido.
"""
import math

import bmesh  # noqa: F401
import bpy
from mathutils import Matrix, Vector

import comun_c as c


# ---------------------------------------------------------------- perfiles
def radio_en(perfil, z):
    """Radio del perfil [(r, z)] (z creciente) a la altura z, interpolado."""
    if z <= perfil[0][1]:
        return perfil[0][0]
    for (r0, z0), (r1, z1) in zip(perfil, perfil[1:]):
        if z1 >= z and z1 > z0:
            return r0 + (r1 - r0) * (z - z0) / (z1 - z0)
    return perfil[-1][0]


def pendiente_en(perfil, z):
    """Ángulo de la pared respecto a la horizontal (90° = vertical; > 90° = se cierra hacia arriba)."""
    for (r0, z0), (r1, z1) in zip(perfil, perfil[1:]):
        if z1 >= z and z1 > z0:
            return math.atan2(z1 - z0, r1 - r0)
    return math.pi / 2


def volumen_hasta(interior, z):
    """Volumen (m³) del interior [(r, z)] desde el fondo hasta la altura z (conos truncados)."""
    v = 0.0
    for (r0, z0), (r1, z1) in zip(interior, interior[1:]):
        if z1 <= z0:
            continue
        if z <= z0:
            break
        zt = min(z, z1)
        rt = r0 + (r1 - r0) * (zt - z0) / (z1 - z0)
        v += math.pi * (zt - z0) * (r0 * r0 + r0 * rt + rt * rt) / 3
    return v


def altura_de(interior, ml):
    """Altura (m) a la que el interior contiene `ml` mililitros (bisección)."""
    a, b = interior[0][1], interior[-1][1]
    for _ in range(60):
        m = (a + b) / 2
        if volumen_hasta(interior, m) * 1e6 < ml:
            a = m
        else:
            b = m
    return (a + b) / 2


def tabla_niveles(interior, volumenes):
    return [[v, round(altura_de(interior, v), 5)] for v in volumenes]


def suavizar(perfil, pasos=4):
    """Perfil con esquinas redondeadas (Catmull-Rom por los puntos de control)."""
    pts = c.catmull([(r, z, 0) for r, z in perfil], pasos)
    return [(max(p.x, 0.0), p.y) for p in pts]


# ---------------------------------------------------------------- recipiente de doble pared
def recipiente(nombre, exterior, interior, mat, lados=72):
    """Vidrio de revolución: `exterior` de abajo (r = 0) al borde, `interior` del fondo (r = 0) al borde.
    Los dos perfiles terminan en el borde; se cierran solos con un labio."""
    lazo = list(exterior) + list(reversed(interior))
    ob = c.torneado(nombre, lazo, lados, mat, abajo=False, arriba=False)
    ob.visible_shadow = False
    return ob


def hacer_pico(ob, z_ini, z_borde, phi, empuje, sigma_grados=24, baja=0.0):
    """Deforma el borde en un pico vertedor hacia el ángulo phi (rad): empuja hacia afuera y baja un poco."""
    for v in ob.data.vertices:
        z = v.co.z
        if z < z_ini:
            continue
        w = min(1.0, (z - z_ini) / (z_borde - z_ini))
        w = w * w * (3 - 2 * w)
        a = math.atan2(v.co.y, v.co.x)
        d = (a - phi + math.pi) % (2 * math.pi) - math.pi
        g = math.exp(-((d / math.radians(sigma_grados)) ** 2))
        rr = math.hypot(v.co.x, v.co.y)
        if rr < 1e-6:
            continue
        k = 1 + empuje * w * w * g / rr
        v.co.x *= k
        v.co.y *= k
        v.co.z -= baja * w * g
    return ob


def molde_interior(nombre, interior, mat, z_hasta=None, holgura=0.00025, lados=48, tapa=True):
    """Líquido: el interior encogido `holgura` (no toca el vidrio), del fondo a `z_hasta` (o al borde), con tapa plana."""
    z_hasta = interior[-1][1] if z_hasta is None else z_hasta
    pts = [(0.0, interior[0][1] + holgura)]
    for r, z in interior[1:]:
        if z >= z_hasta:
            break
        if r > holgura:
            pts.append((r - holgura, max(z, interior[0][1] + holgura)))
    pts.append((max(radio_en(interior, z_hasta) - holgura, 0.0), z_hasta))
    if tapa:
        pts.append((0.0, z_hasta))
    ob = c.torneado(nombre, pts, lados, mat, abajo=False, arriba=False)
    ob.visible_shadow = False
    return ob


# ---------------------------------------------------------------- graduación impresa sobre una pared de revolución
def raya(exterior, z, phi, medio_ang, alto, sep=0.00012):
    """Raya horizontal (arco) pegada a la pared a la altura z, centrada en phi."""
    r = radio_en(exterior, z) + sep
    n = max(2, round(medio_ang / math.radians(6)))
    q = []
    for k in range(-n, n):
        a0, a1 = phi + medio_ang * k / n, phi + medio_ang * (k + 1) / n
        p0, p1 = (r * math.cos(a0), r * math.sin(a0)), (r * math.cos(a1), r * math.sin(a1))
        q.append(((*p0, z - alto / 2), (*p1, z - alto / 2), (*p1, z + alto / 2), (*p0, z + alto / 2)))
    return q


def parche(exterior, z0, z1, phi, medio_ang, sep=0.00010, filas=4):
    """Rectángulo impreso sobre la pared (zona mate para rotular), siguiendo el perfil."""
    n = max(2, round(medio_ang / math.radians(6)))
    q = []
    for f in range(filas):
        za, zb = z0 + (z1 - z0) * f / filas, z0 + (z1 - z0) * (f + 1) / filas
        ra, rb = radio_en(exterior, za) + sep, radio_en(exterior, zb) + sep
        for k in range(-n, n):
            a0, a1 = phi + medio_ang * k / n, phi + medio_ang * (k + 1) / n
            q.append(((ra * math.cos(a0), ra * math.sin(a0), za), (ra * math.cos(a1), ra * math.sin(a1), za),
                      (rb * math.cos(a1), rb * math.sin(a1), zb), (rb * math.cos(a0), rb * math.sin(a0), zb)))
    return q


def texto_pared(nombre, cuerpo, alto, exterior, phi, zc, mat, sep=0.00014, alinear="CENTER"):
    """Texto impreso que sigue la pared (cilindro o cono): centrado en phi a la altura zc."""
    me = c.texto_malla(cuerpo, alto, mat, alinear)
    th = pendiente_en(exterior, zc)
    r0 = radio_en(exterior, zc)
    for v in me.vertices:
        z = zc + v.co.y * math.sin(th)
        r = radio_en(exterior, z) + sep
        a = phi + v.co.x / r0
        v.co = Vector((r * math.cos(a), r * math.sin(a), z))
    ob = bpy.data.objects.new(nombre, me)
    c.sc.collection.objects.link(ob)
    ob.visible_shadow = False
    return ob


# ---------------------------------------------------------------- sólidos dentro del recipiente
def monticulo(nombre, interior, alto, mat, semilla=3, lados=40, holgura=0.0004):
    """Sedimento (arena) en el fondo: capa de `alto` con la superficie irregular."""
    import random
    rnd = random.Random(semilla)
    z0 = interior[0][1] + holgura
    r_top = radio_en(interior, z0 + alto) - holgura
    pts = [(0.0, z0)]
    for r, z in interior[1:]:
        if z >= z0 + alto:
            break
        if r > holgura:
            pts.append((r - holgura, max(z, z0)))
    pts += [(r_top, z0 + alto), (r_top * 0.7, z0 + alto * 1.08), (r_top * 0.35, z0 + alto * 0.96), (0.0, z0 + alto * 1.05)]
    ob = c.torneado(nombre, pts, lados, mat, abajo=False, arriba=False)
    for v in ob.data.vertices:                       # superficie con granos: solo los vértices de arriba
        if v.co.z > z0 + alto * 0.9 and math.hypot(v.co.x, v.co.y) < r_top * 0.95:
            v.co.z += (rnd.random() - 0.5) * alto * 0.22
    ob.visible_shadow = False
    return ob


# ---------------------------------------------------------------- agua y vidrio sobre un sedimento (capturas de revisión)
def _hacia_sedimento(nt, r, z0, z1):
    """Socket 0/1: 1 donde el rayo de la cámara que pasa por el punto pintado entra al cilindro del sedimento
    (eje en x = y = 0, radio r, de z0 a z1). Cámara por encima (o casi de frente): Incoming.z > 0."""
    geo = nt.nodes.new("ShaderNodeNewGeometry")
    sp, si = nt.nodes.new("ShaderNodeSeparateXYZ"), nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(geo.outputs["Position"], sp.inputs[0])
    nt.links.new(geo.outputs["Incoming"], si.inputs[0])

    def mate(op, a, b=None):
        n = nt.nodes.new("ShaderNodeMath")
        n.operation = op
        for k, x in enumerate((a, b)):
            if x is None:
                continue
            if isinstance(x, (int, float)):
                n.inputs[k].default_value = x
            else:
                nt.links.new(x, n.inputs[k])
        return n.outputs[0]

    px, py, pz = (sp.outputs[e] for e in "XYZ")
    ix, iy = si.outputs["X"], si.outputs["Y"]
    iz = mate("MAXIMUM", si.outputs["Z"], 1e-4)
    # el rayo es P − t·I (t > 0 se aleja de la cámara). Tramo dentro del cilindro infinito: t1..t2
    a = mate("MAXIMUM", mate("ADD", mate("MULTIPLY", ix, ix), mate("MULTIPLY", iy, iy)), 1e-8)
    b = mate("ADD", mate("MULTIPLY", px, ix), mate("MULTIPLY", py, iy))
    cc = mate("SUBTRACT", mate("ADD", mate("MULTIPLY", px, px), mate("MULTIPLY", py, py)), r * r)
    disc = mate("SUBTRACT", mate("MULTIPLY", b, b), mate("MULTIPLY", a, cc))
    raiz = mate("SQRT", mate("MAXIMUM", disc, 0.0))
    t1, t2 = mate("DIVIDE", mate("SUBTRACT", b, raiz), a), mate("DIVIDE", mate("ADD", b, raiz), a)
    # tramo entre las dos alturas: ta..tb
    ta, tb = mate("DIVIDE", mate("SUBTRACT", pz, z1), iz), mate("DIVIDE", mate("SUBTRACT", pz, z0), iz)
    ini, fin = mate("MAXIMUM", t1, ta), mate("MINIMUM", t2, tb)
    return mate("MULTIPLY", mate("MULTIPLY", mate("GREATER_THAN", disc, 0.0), mate("LESS_THAN", ini, fin)), mate("GREATER_THAN", fin, 1e-5)), mate


def sobre_sedimento(nombre, r, z0, z1, hx="8CC4EC", alfa=0.60, alfa_sed=0.14, tipo="liquido"):
    """Agua (o vidrio) que NO agrisa lo asentado: donde la cámara ve el sedimento a través de esta superficie, su
    opacidad baja a `alfa_sed`. Sin esto, el azul del agua y el velo del vidrio sobre arena ocre dan gris (colores
    casi complementarios). El agua va con `molde_sobre` (del sedimento hacia arriba, sin fondo).
    Regla equivalente para la página: el sedimento se dibuja con su color, apenas teñido por el líquido."""
    m, nt = c.npr._nuevo(nombre)
    col = c.npr.rampa_pintada(nt, tuple(c.npr.lin(hx)), papel=0.0, borde=0.7)
    dentro, mate = _hacia_sedimento(nt, r, z0, z1)
    a = mate("ADD", alfa, mate("MULTIPLY", dentro, alfa_sed - alfa))
    m["hex"] = hx
    return c._extras(c.npr._salida(m, col, alfa=a), tipo, hx)


def molde_sobre(nombre, interior, mat, z_desde, z_hasta, holgura=0.00025, lados=48):
    """Líquido de `z_desde` (la superficie del sedimento) a `z_hasta`: pared y tapa, sin fondo."""
    pts = [(radio_en(interior, z_desde) - holgura, z_desde)]
    for r, z in interior[1:]:
        if z_desde < z < z_hasta and r > holgura:
            pts.append((r - holgura, z))
    pts += [(max(radio_en(interior, z_hasta) - holgura, 0.0), z_hasta), (0.0, z_hasta)]
    ob = c.torneado(nombre, pts, lados, mat, abajo=False, arriba=False)
    ob.visible_shadow = False
    return ob


# ---------------------------------------------------------------- cápsula de porcelana (la usan capsula.py y tripie.py)
def perfil_capsula(R, H, pared, fondo, asiento, p, n=18):
    """Cuenco de superelipse de exponente p (2 = media elipse): devuelve (exterior, interior) para `recipiente`.
    R = radio exterior en la boca, H = altura, asiento = radio de la parte plana de abajo."""
    def r_de(z, a, h, z0):
        return a * (1 - (1 - (z - z0) / (h - z0)) ** p) ** (1 / p)

    ext = [(0.0, 0.0), (asiento, 0.0)]
    for k in range(1, n + 1):
        z = H * (k / n) ** 1.6
        r = r_de(z, R, H, 0.0)
        if r > asiento + 0.002 and z < H - 0.0009:
            ext.append((r, z))
    ext += [(R, H - 0.0009), (R - 0.0006, H)]
    inte = [(0.0, fondo)]
    for k in range(1, n + 1):
        z = fondo + (H - fondo) * (k / n) ** 1.6
        if z < H - 0.0007:
            inte.append((r_de(z, R - pared, H, fondo), z))
    inte += [(R - pared, H - 0.0007), (R - pared + 0.0006, H)]
    return ext, inte


def capsula_ajustada(R, H, pared, fondo, asiento, ml):
    """Busca el exponente con el que al borde caben `ml` mililitros. Devuelve (exterior, interior, p)."""
    a, b = 1.3, 4.0
    for _ in range(40):
        p = (a + b) / 2
        if volumen_hasta(perfil_capsula(R, H, pared, fondo, asiento, p)[1], H) * 1e6 < ml:
            a = p
        else:
            b = p
    return (*perfil_capsula(R, H, pared, fondo, asiento, p), p)


def marca(p):
    """Punto invisible para encuadrar un acercamiento."""
    me = bpy.data.meshes.new("marca")
    me.from_pydata([p, p, p], [], [(0, 1, 2)])
    ob = bpy.data.objects.new("marca", me)
    c.sc.collection.objects.link(ob)
    ob.hide_render = True
    return ob


def materiales_vidrio(M):
    """Materiales comunes del material de vidrio (se agregan a M)."""
    M["vidrio"] = c.vidrio("vidrio_claro", "D6EAF7", alfa=0.26)
    M["agua"] = c.vidrio("agua", "8CC4EC", alfa=0.60)
    M["agua"]["cv_tipo"] = "liquido"
    M["arena"] = c.toon("arena", "B5874A", papel=1.0, giro_sombra=0.03, sat_sombra=1.0, sombra=0.82)
    M["sal"] = c.toon("sal", "F4F2EC", papel=0.4, giro_sombra=0.05, sat_sombra=1.0, sombra=0.82)
    return M
