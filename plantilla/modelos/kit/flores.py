"""Flores como brácteas de papel en racimos-tarjeta, nunca esferas.

bugambilia(): planta que sube por detrás de una barda, la cubre arriba como cobija y se descuelga por el frente
en pocas cortinas anchas (más densa arriba, sueltas abajo), con ramas leñosas que se ven en los huecos.
Color por zonas, no revuelto: arriba ~70 % magenta en 2-3 masas grandes; abajo y en la orilla, verde.
"""
import math
import random

import bmesh
import bpy
from mathutils import Vector

import follaje
import formas
import pintado


def racimo_flores(semilla, lado=512, **kw):
    """Textura de un racimo de flores (atajo de pintado.textura_racimo_flores)."""
    return pintado.textura_racimo_flores(semilla, lado, **kw)


def atlas_bugambilia(semilla, ruta=None, lado=512):
    """Atlas 2×2 de masas pintadas: dos magenta, una verde con flores en la orilla de arriba, una solo verde.
    Devuelve (imagen, celdas) con celdas = {'flor': [...], 'mixto': [...], 'hoja': [...]}."""
    P = pintado.paleta()
    hojas = pintado.tres_tonos(P["copa"], P["copa_clara"], P["copa_oscura"])
    L = [pintado.textura_racimo_flores(semilla + 1, lado, n=40, hojas=2),
         pintado.textura_racimo_flores(semilla + 2, lado, n=36, hojas=3),
         pintado.textura_ramillete(semilla + 5, lado, racimos=3),
         pintado.textura_racimo_hojas(semilla + 3, lado, hojas, n=46, flores=7),
         pintado.textura_racimo_hojas(semilla + 4, lado, hojas, n=52),
         pintado.textura_ramillete(semilla + 6, lado, racimos=2)]
    A, rects = pintado.atlas(L, columnas=3)
    img = pintado.a_imagen(A, "atlas_bugambilia", ruta)
    return img, {"flor": [rects[0], rects[1]], "mixto": [rects[3]], "hoja": [rects[4]],
                 "ramillete": [rects[2], rects[5]]}


def _ruta_rama(rnd, inicio, x_cuelga, z_punta, H, G, sobre=0.08):
    """Rama leñosa: sale de la horqueta del tronco (detrás de la barda), sube, pasa sobre el remate y se
    descuelga por el frente."""
    yb, yf = G / 2 + 0.14, -G / 2 - 0.07
    x_raiz = inicio[0]
    xm = (x_raiz + x_cuelga) / 2
    ctrl = [inicio, (x_raiz + (xm - x_raiz) * 0.35, yb - 0.02, (inicio[2] + H) / 2 + 0.05),
            (xm, G / 2 + 0.05, H + sobre * 0.8), (x_cuelga, 0.0, H + sobre),
            (x_cuelga + rnd.uniform(-0.05, 0.05), yf - 0.02, H - 0.02),
            (x_cuelga + rnd.uniform(-0.08, 0.08), yf - 0.06, (H + z_punta) / 2),
            (x_cuelga + rnd.uniform(-0.12, 0.12), yf - 0.10 - rnd.uniform(0, 0.05), z_punta)]
    return ctrl                     # puntos de control: la curva y el grosor los hace formas.rama_organica


def _en_ruta(ruta, f):
    """Punto a la fracción f (0-1) del largo de la ruta."""
    largos = [0.0]
    for a, b in zip(ruta, ruta[1:]):
        largos.append(largos[-1] + (b - a).length)
    obj = f * largos[-1]
    for i in range(1, len(ruta)):
        if largos[i] >= obj:
            t = (obj - largos[i - 1]) / max(1e-9, largos[i] - largos[i - 1])
            return ruta[i - 1].lerp(ruta[i], t)
    return ruta[-1].copy()


def bugambilia(nombre, largo, alto, grosor, semilla=7, cobertura=0.85, colgantes=3, img_ruta=None, col=None,
               densidad=1.7, tam=1.0, paso_rama=0.05, lados_rama=5):
    """Bugambilia sobre una barda centrada en el origen (largo en X, frente en -Y, remate en z = alto).
    tam escala las tarjetas (1 = 0.45-0.75 m arriba). Devuelve dict con 'ramas', 'follaje' (un objeto, un
    material), 'elipsoides' e 'imagen'."""
    rnd = random.Random(semilla)
    L, H, G = largo, alto, grosor
    P = pintado.paleta()
    x0 = -L / 2 + rnd.uniform(0.0, 0.08) * L
    x1 = min(L / 2 + 0.05, x0 + cobertura * L)
    span = x1 - x0

    # --- volumen guía con zona: corona (2-3 masas grandes), cobija (cae por el frente), cortinas, puntas
    elip, zona = [], []

    def agregar(c, R, z):
        elip.append((c, R))
        zona.append(z)

    n_top = 3
    for k in range(n_top):
        cx = x0 + span * (k + 0.5) / n_top + rnd.uniform(-0.05, 0.05)
        agregar((cx, rnd.uniform(-0.03, 0.03), H + 0.12), (span / n_top * 0.75, G / 2 + 0.17, 0.25), "corona")
        agregar((cx + rnd.uniform(-0.08, 0.08), -G / 2 - 0.08, H - 0.12), (span / n_top * 0.62, 0.13, 0.24), "cobija")
    cortinas = []
    for k in range(colgantes):
        cx = x0 + span * (k + 0.5) / colgantes + rnd.uniform(-0.08, 0.08)
        caida = H * rnd.uniform(0.42, 0.62)
        rx = rnd.uniform(0.26, 0.33)
        agregar((cx, -G / 2 - 0.10, H - caida * 0.38), (rx, 0.12, caida * 0.42), "cortina")
        agregar((cx + rnd.uniform(-0.06, 0.06), -G / 2 - 0.11, H - caida * 0.78), (rx * 0.6, 0.09, caida * 0.2), "cortina_baja")
        cortinas.append((cx, H - caida))

    # --- tronco único detrás de la barda que se abre en horqueta; de ahí las ramas. Todas son ramas de verdad
    # (formas.rama_organica): se tuercen con cambios de rumbo, se adelgazan y tienen nudos; no arcos de alambre.
    bm = bmesh.new()
    x_raiz = x0 + span * rnd.uniform(0.35, 0.5)
    yb = G / 2 + 0.14
    z_horq = H * 0.55
    t_pts, t_rad = formas.rama_organica([(x_raiz, yb, 0.0), (x_raiz + 0.03, yb + 0.01, z_horq * 0.5),
                                         (x_raiz - 0.02, yb, z_horq)], 0.058, 0.036, semilla, paso=0.06,
                                        torcido=0.012, nudos=(2, 3), potencia=1.0)
    formas.tubo(bm, t_pts, t_rad, lados=lados_rama + 2)
    horq = tuple(t_pts[-1])
    colgantes_rutas, colgantes_rad = [], []

    def rama(ctrl, r0=0.026, r1=0.0032, torcido=0.014):
        pts, rad = formas.rama_organica(ctrl, r0, r1, rnd.randrange(10**6), paso=paso_rama, torcido=torcido)
        formas.tubo(bm, pts, rad, lados=lados_rama)
        return pts, rad

    # puntas colgantes con ritmo irregular: por cortina 1-4 ramas, agrupadas o sueltas, de largos muy distintos
    for cx, z_fin in cortinas:
        grupo_x = cx + rnd.uniform(-0.12, 0.12)
        for _ in range(rnd.choice((1, 2, 2, 3, 4))):
            if rnd.random() < 0.3:
                x_c = cx + rnd.choice((-1, 1)) * rnd.uniform(0.18, 0.3)      # una suelta, lejos del grupo
            else:
                x_c = grupo_x + rnd.gauss(0, 0.03)                           # agrupadas
            largo_extra = rnd.choice((rnd.uniform(0.04, 0.12), rnd.uniform(0.18, 0.32), rnd.uniform(0.42, 0.62)))
            z_punta = max(0.1, z_fin - largo_extra)
            pts, rad = rama(_ruta_rama(rnd, horq, x_c, z_punta, H, G))
            colgantes_rutas.append(pts)
            colgantes_rad.append(rad)
    otras = [rama(_ruta_rama(rnd, horq, x0 + span * f, H - rnd.uniform(0.05, 0.12), H, G, sobre=0.09))
             for f in (rnd.uniform(0.05, 0.25), rnd.uniform(0.75, 0.95))]
    arcos_rutas = []
    for f in (0.18, 0.52, 0.86):
        xs = x0 + span * (f + rnd.uniform(-0.05, 0.05))
        dx = rnd.choice((-1, 1)) * rnd.uniform(0.18, 0.28)
        yf = -G / 2
        j = lambda s: rnd.uniform(-s, s)
        ctrl = [horq, (xs, G / 2 + 0.06, H + 0.02), (xs + j(0.03), yf + 0.02, H + 0.12 + j(0.03)),
                (xs + dx * 0.4 + j(0.05), yf - 0.24 + j(0.04), H + 0.17 + j(0.05)),
                (xs + dx * 0.8 + j(0.05), yf - 0.38 + j(0.04), H + 0.03 + j(0.05)),
                (xs + dx + j(0.05), yf - 0.42, H - 0.28 + j(0.06)), (xs + dx * 1.05 + j(0.06), yf - 0.40, H - rnd.uniform(0.5, 0.65))]
        pts, _ = rama(ctrl, r0=0.022, torcido=0.018)
        arcos_rutas.append(pts)
    # ramitas laterales cortas en la parte que cuelga (también torcidas y adelgazadas)
    for pts, rad in list(zip(colgantes_rutas, colgantes_rad)) + otras:
        n = len(pts)
        for i in range(n // 2, n - 2, 3):
            if rnd.random() < 0.55:
                p = pts[i]
                d = Vector((rnd.uniform(-1, 1), -rnd.uniform(0.2, 0.8), rnd.uniform(-0.6, 0.2))).normalized()
                rp, rr = formas.rama_organica([p, p + d * 0.06, p + d * 0.12 + Vector((0, 0, -0.03))], rad[i] * 0.6,
                                              0.0025, rnd.randrange(10**6), paso=paso_rama / 2, torcido=0.004, nudos=(0, 1))
                formas.tubo(bm, rp, rr, lados=max(3, lados_rama - 1), tapa=False)
    me = bpy.data.meshes.new(nombre + "_ramas")
    bm.to_mesh(me)
    bm.free()
    formas._suave(me)
    me.materials.append(pintado.material_color("tronco_" + nombre, P["tronco"], variacion=0.6, escala=12))
    ramas = bpy.data.objects.new(nombre + "_ramas", me)
    (col or bpy.context.scene.collection).objects.link(ramas)

    # --- tarjetas grandes con color por zona
    img, celdas = atlas_bugambilia(semilla, img_ruta)
    mat = pintado.material_tarjetas("follaje_" + nombre, img)
    todas = celdas["flor"] + celdas["mixto"] + celdas["hoja"]
    I_FLOR, I_MIXTO, I_HOJA = (0, 1), 2, 3
    # Abajo ya no hay bultos de solo hoja: la cascada pasa a «mixto» (verde con flores) alargado, que se funde.
    BASE = {"corona": 0.85, "cobija": 0.75, "cortina": 0.58, "cortina_baja": 0.38, "punta": 0.3}
    TAM = {"corona": (0.5, 0.75), "cobija": (0.45, 0.65), "cortina": (0.4, 0.58), "cortina_baja": (0.32, 0.45)}
    ASPECTO = {"corona": 0.85, "cobija": 0.75, "cortina": 0.62, "cortina_baja": 0.56}   # < 1: alargada hacia abajo
    CUELGA = {"corona": 0.0, "cobija": 0.35, "cortina": 0.7, "cortina_baja": 1.0}      # normales hacia arriba/cámara
    f1, f2 = rnd.uniform(0, 6.28), rnd.uniform(0, 6.28)

    def elegir(p, nrm, z, r):
        """Manchas grandes: la zona da la base, una onda lenta agrupa; la orilla (normal de lado o abajo) es verde."""
        s = BASE[z] + 0.22 * math.sin(p.x * 3.1 + f1) * math.sin(p.z * 2.3 + f2)
        s -= 0.35 * max(0.0, -nrm.z) + 0.25 * max(0.0, abs(nrm.x) - 0.6)
        s += r.uniform(-0.06, 0.06)
        if s > 0.5:
            return r.choice(I_FLOR)
        return I_MIXTO if s > 0.22 else I_HOJA

    def filtro(p, nrm):
        if p.y > -G / 2 and p.z < H - 0.02:          # nada dentro de la barda
            return False
        return nrm.dot(follaje.CAMARA) > -0.25       # la espalda no se ve desde la cámara fija (y salía morada)

    rnd_t = random.Random(semilla + 99)
    tarjetas = []
    for i, (c, R) in enumerate(elip):
        z = zona[i]
        t0, t1 = TAM[z]
        tm = (t0 + t1) / 2 * tam
        n = max(2, int(follaje._area(R) * densidad / (tm * tm)))
        for p, nrm, _ in follaje.puntos_en_elipsoides(elip, n, rnd_t, filtro, solo=i):
            s = rnd_t.uniform(t0, t1) * tam
            giro = 0.25 if z == "corona" else 0.12        # poco giro: los lóbulos pintados caen hacia abajo
            centro = p + nrm * 0.01 - Vector((0, 0, s * 0.1))   # la masa pintada va arriba en la celda
            tarjetas.append((follaje.tarjeta(centro, nrm, s, rnd_t, aspecto=ASPECTO[z], giro=giro),
                             todas[elegir(p, nrm, z, rnd_t)], rnd_t.random() < 0.5, CUELGA[z]))

    # --- arcos: ramas que salen del remate, se arquean hacia afuera y se descuelgan con ramilletes a lo largo
    for ruta in arcos_rutas:
        largo_r = sum((b - a).length for a, b in zip(ruta, ruta[1:]))
        f = 0.42
        while f < 0.97:
            p = _en_ruta(ruta, f)
            t = (_en_ruta(ruta, min(1.0, f + 0.02)) - p).normalized()
            s = rnd_t.uniform(0.22, 0.28) * tam
            centro = p + t * s * 0.42 + Vector((0, -0.02, 0))
            tarjetas.append((follaje.tarjeta(centro, Vector((0.2, -1, 0.3)).normalized(), s, rnd_t, inclina=0.08,
                                             arriba=-t, giro=0.1),
                             celdas["ramillete"][rnd_t.randrange(2)], rnd_t.random() < 0.5, 1.0))
            elip.append((tuple(centro), (s * 0.4, s * 0.3, s * 0.4)))
            f += max(0.1, (s * 0.75) / largo_r)

    # --- puntas colgantes: la rama se adelgaza y de su punta cuelga un ramillete (celda propia del atlas):
    # tallito pintado con 2-3 racimos chicos escalonados. Nada de pompón ni de recortes con orilla recta.
    for i_r, ruta in enumerate(colgantes_rutas):
        s = rnd_t.uniform(0.2, 0.46) * tam            # tamaños distintos: ritmo irregular
        p = _en_ruta(ruta, 0.9)
        nrm = Vector((rnd_t.uniform(-0.15, 0.15), -1, rnd_t.uniform(0.0, 0.2))).normalized()
        centro = p + Vector((0, -0.03, -s * 0.45))         # la orilla de arriba de la tarjeta toca la rama
        tarjetas.append((follaje.tarjeta(centro, nrm, s, rnd_t, inclina=0.08, aspecto=1.0, giro=0.12),
                         celdas["ramillete"][i_r % 2], rnd_t.random() < 0.5, 1.0))
        elip.append((tuple(centro), (s * 0.4, s * 0.3, s * 0.5)))
    fol = follaje.malla_tarjetas(nombre + "_follaje", tarjetas, mat, col)
    follaje.normales_esfericas(fol, elip)
    return {"ramas": ramas, "follaje": fol, "elipsoides": elip, "imagen": img}
