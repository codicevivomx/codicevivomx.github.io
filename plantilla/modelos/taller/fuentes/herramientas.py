"""
herramientas.py — Geometría de las 3 herramientas del tablero de sombras (Taller Códice Vivo, lote 2.6).

Una sola fuente de medidas para las dos versiones (así se cambia una por otra sin salto):
  · lejos (detalle=False): pocas caras, colores de paleta.png; la usa tablero-sombras.py → herramientas-tablero.glb
    (horneada con la luz del garaje).
  · héroe (detalle=True): 5-10 k triángulos cada una, materiales PBR con atlas dibujado (carátulas, pantalla,
    correa con costura) y vidrio; la usa herramientas-heroe.py → herramientas-heroe.glb.
Medidas REALES (m) de herramientas que usa un profesional; en el tablero se escalan ESCALA (maqueta).
Marco local: X a la derecha, Y hacia arriba del tablero, Z hacia quien mira (la espalda de la pieza en z = 0).
  · cronometro: cronómetro analógico de bolsillo de 30 s por vuelta (marcas de 0.1 s), caja de 55 mm, corona
    estriada con botón y aro.
  · computadora: computadora de salto de muñeca (velocidad vertical en m/s), caja 46 × 58 × 16 mm, 3 botones, correa.
  · altimetro: altímetro analógico de muñeca 0-4 000 m (marcas cada 100 m), bisel estriado, correa con costura.
Materiales por nombre: los de paleta (lejos) o los de HEROE (héroe; «esfera_crono», «esfera_alti», «pantalla» y
«correa» van a regiones dibujadas del atlas, ver texturas-heroe.html; «cristal» pasa al material «vidrio»).
"""
import bmesh
from math import cos, sin, pi, radians, atan2, asin, sqrt
from mathutils import Vector, Matrix
import importlib
import escala as E
importlib.reload(E)

ESCALA = E.ESCALA_HERRAMIENTAS      # = tablero-sombras.ESCALA_REAL (lote 2.7: 2.1×)
ORIGEN_Z = 0.008                    # profundidad local del origen (centro aproximado del cuerpo)
# Medidas reales. Lote 2.10c «gordito» (regla de la skill modelado-ghibli-blender: exagera la forma, nunca los
# datos): NO cambian el radio de las carátulas (r_esfera), sus marcas y números (atlas héroe, mismo UV), la pantalla
# de la computadora ni las posiciones y largos de las agujas. Sí cambia la forma: cajas más gruesas con bisel grande
# (el cronómetro, tipo piedra de río y 18 % más ancho: 65 mm, aprobado por Gato), corona y botones +35-70 %, aro y
# correas más gruesos, agujas anchas de puntas redondas. Antes: CRONO r 0.0275 / alto 0.0125 / z_esfera 0.0115;
# COMPU grueso 0.016 / radio 0.008 / correa 0.022; ALTI r 0.031 / r_bisel 0.0335 / z_esfera 0.0135 / alto 0.017.
CRONO = {"r": 0.0275 * 1.18, "alto": 0.0125 * 1.7, "r_esfera": 0.0235}
CRONO["z_esfera"] = CRONO["alto"] - 0.0016
COMPU = {"ancho": 0.046, "alto": 0.058, "grueso": 0.016 * 1.35, "radio": 0.012, "pant": (0.036, 0.027), "pant_y": 0.007,
         "correa": 0.024, "largo_correa": 0.046}
ALTI = {"r": 0.0335, "r_bisel": 0.0365, "r_esfera": 0.0275, "z_esfera": 0.0200, "alto": 0.0222, "correa": 0.026,
        "largo_correa": 0.055}
# Corona y aro del cronómetro (marco local: la corona sale por +Y a media altura de la caja).
CRONO_CUELLO, CRONO_TAMBOR, CRONO_BOTON = (0.0052, 0.0066), (0.0068, 0.0072, 0.0012), 0.0029
CRONO_ARO = (0.014, 0.0031)                         # radio del aro, radio del tubo
_y_fin = CRONO["r"] - 0.003 + 0.0033                # el aro entra a media altura del cuello, en dos pivotes
_hueco = asin((CRONO_CUELLO[0] + 0.001) / CRONO_ARO[0])
CRONO_ARO_CY = _y_fin + CRONO_ARO[0] * cos(_hueco)
# Altura de lo más alto de cada pieza (local, m): el gancho del tablero va justo arriba.
TOPE = {"cronometro": round(CRONO_ARO_CY + CRONO_ARO[0] + CRONO_ARO[1], 4), "computadora": COMPU["alto"] / 2 + COMPU["largo_correa"],
        "altimetro": ALTI["r_bisel"] + ALTI["largo_correa"] - 0.003}
# Huella para la silueta pintada: ("disco", r) o ("caja", ancho, alto) + correa (ancho, largo total).
HUELLA = {"cronometro": [("disco", CRONO["r"])],
          "computadora": [("caja", COMPU["ancho"], COMPU["alto"]), ("caja", COMPU["correa"], COMPU["alto"] + 2 * COMPU["largo_correa"])],
          "altimetro": [("disco", ALTI["r_bisel"]), ("caja", ALTI["correa"], 2 * (ALTI["r"] + ALTI["largo_correa"]))]}


# ---------------------------------------------------------------- primitivas en el marco local
def _cara(tmp, P, vs, mat, suave=False):
    f = tmp.faces.new(vs)
    f.material_index = P.mi(mat)
    f.smooth = suave
    return f


def torno(P, perfil, n, mat, c=(0, 0, 0), suave=True, mats=None):
    """Superficie de revolución alrededor de Z: perfil [(r, z), …] de afuera hacia adentro o al revés.
    mats: material por tramo del perfil (len(perfil) - 1)."""
    tmp = bmesh.new()
    anillos = []
    for r, z in perfil:
        if r < 1e-7:
            anillos.append([tmp.verts.new((c[0], c[1], c[2] + z))])
        else:
            anillos.append([tmp.verts.new((c[0] + r * cos(2 * pi * k / n), c[1] + r * sin(2 * pi * k / n), c[2] + z))
                            for k in range(n)])
    for i in range(len(anillos) - 1):
        a, b = anillos[i], anillos[i + 1]
        m = mats[i] if mats else mat
        for k in range(n):
            if len(a) == 1:
                _cara(tmp, P, (a[0], b[(k + 1) % n], b[k]), m, suave)
            elif len(b) == 1:
                _cara(tmp, P, (a[k], a[(k + 1) % n], b[0]), m, suave)
            else:
                _cara(tmp, P, (a[k], a[(k + 1) % n], b[(k + 1) % n], b[k]), m, suave)
    # Sin recalc (superficie abierta): la normal queda a la derecha del perfil en el plano (r, z), es decir, hacia
    # afuera si el perfil va de la espalda al frente por fuera y de la orilla al centro por el frente.
    P._agregar(tmp)


def prisma(P, pts, z0, z1, mat, mat_lado=None, tapa0=False, c=(0, 0)):
    """Prisma de un polígono (x, y) antihorario entre z0 y z1 (manecillas, agujas, piezas planas)."""
    tmp = bmesh.new()
    a = [tmp.verts.new((c[0] + x, c[1] + y, z0)) for x, y in pts]
    b = [tmp.verts.new((c[0] + x, c[1] + y, z1)) for x, y in pts]
    _cara(tmp, P, b, mat)
    if tapa0:
        _cara(tmp, P, list(reversed(a)), mat)
    n = len(pts)
    for k in range(n):
        _cara(tmp, P, (a[k], a[(k + 1) % n], b[(k + 1) % n], b[k]), mat_lado or mat)
    P._agregar(tmp)


def disco(P, c, r, z, n, mat):
    """Cara circular plana que mira a +Z."""
    tmp = bmesh.new()
    vs = [tmp.verts.new((c[0] + r * cos(2 * pi * k / n), c[1] + r * sin(2 * pi * k / n), z)) for k in range(n)]
    ce = tmp.verts.new((c[0], c[1], z))
    for k in range(n):
        _cara(tmp, P, (ce, vs[k], vs[(k + 1) % n]), mat)
    P._agregar(tmp)


def rect_redondo(w, h, r, seg):
    """Rectángulo redondeado (antihorario) centrado en el origen."""
    pts = []
    for cx, cy, a0 in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180),
                       (w / 2 - r, -h / 2 + r, 270)):
        for k in range(seg + 1):
            a = radians(a0 + 90 * k / seg)
            pts.append((cx + r * cos(a), cy + r * sin(a)))
    return pts


def caja_redonda(P, w, h, r, capas, seg, mat, mat_frente=None, c=(0, 0)):
    """Caja de esquinas redondas por capas [(inset, z), …] de atrás hacia adelante; frente plano en la última."""
    tmp = bmesh.new()
    loops = []
    for ins, z in capas:
        pts = rect_redondo(w - 2 * ins, h - 2 * ins, max(r - ins, 0.0005), seg)
        loops.append([tmp.verts.new((c[0] + x, c[1] + y, z)) for x, y in pts])
    n = len(loops[0])
    _cara(tmp, P, list(reversed(loops[0])), mat)
    for i in range(len(loops) - 1):
        for k in range(n):
            _cara(tmp, P, (loops[i][k], loops[i][(k + 1) % n], loops[i + 1][(k + 1) % n], loops[i + 1][k]), mat, True)
    _cara(tmp, P, loops[-1], mat_frente or mat)
    bmesh.ops.recalc_face_normals(tmp, faces=tmp.faces[:])
    P._agregar(tmp)


def estrella(P, n, r_ext, r_int, y0, y1, mat, c=(0, 0, 0)):
    """Corona estriada: prisma de 2n puntas alrededor del eje Y (de y0 a y1, relativos a c)."""
    pts = [((r_ext if k % 2 == 0 else r_int) * cos(pi * k / n), (r_ext if k % 2 == 0 else r_int) * sin(pi * k / n))
           for k in range(2 * n)]
    tmp = bmesh.new()
    a = [tmp.verts.new((c[0] + x, c[1] + y0, c[2] + z)) for x, z in pts]
    b = [tmp.verts.new((c[0] + x, c[1] + y1, c[2] + z)) for x, z in pts]
    _cara(tmp, P, a, mat)
    _cara(tmp, P, b, mat)
    for k in range(2 * n):
        _cara(tmp, P, (a[k], a[(k + 1) % (2 * n)], b[(k + 1) % (2 * n)], b[k]), mat)
    bmesh.ops.recalc_face_normals(tmp, faces=tmp.faces[:])
    P._agregar(tmp)


def aguja(largo, cola, ancho, punta=0.0003):
    """Manecilla apuntando a +Y (antihorario)."""
    return [(0, largo), (-punta, largo - 0.0005), (-ancho / 2, 0.0), (-ancho * 0.8, -cola), (ancho * 0.8, -cola),
            (ancho / 2, 0.0), (punta, largo - 0.0005)]


def girar(pts, ang):
    """Gira los puntos (x, y) en el sentido de las manecillas un ángulo (grados) desde +Y."""
    a = -radians(ang)
    return [(x * cos(a) - y * sin(a), x * sin(a) + y * cos(a)) for x, y in pts]


def arco(cx, cz, rad, a0, a1, pasos):
    """Puntos (r, z) de un arco (grados; 0 = +r, 90 = +z): orillas redondas de los perfiles de torno."""
    return [(cx + rad * cos(radians(a0 + (a1 - a0) * k / pasos)), cz + rad * sin(radians(a0 + (a1 - a0) * k / pasos)))
            for k in range(pasos + 1)]


def aguja_redonda(largo, cola, ancho_base, ancho_punta, ancho_cola, n=16):
    """Manecilla gordita hacia +Y con punta y cola redondas (casco convexo de 3 círculos). La punta llega exacto a
    «largo» (dato: a dónde apunta)."""
    circ = [((0, largo - ancho_punta / 2), ancho_punta / 2), ((0, 0), ancho_base / 2),
            ((0, -cola + ancho_cola / 2), ancho_cola / 2)]
    pts = sorted({(round(cx + r * cos(2 * pi * k / n), 7), round(cy + r * sin(2 * pi * k / n), 7))
                  for (cx, cy), r in circ for k in range(n)})
    cruz = lambda o, a, b: (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    lo, hi = [], []
    for q in pts:
        while len(lo) >= 2 and cruz(lo[-2], lo[-1], q) <= 0:
            lo.pop()
        lo.append(q)
    for q in reversed(pts):
        while len(hi) >= 2 and cruz(hi[-2], hi[-1], q) <= 0:
            hi.pop()
        hi.append(q)
    return lo[:-1] + hi[:-1]


def tubo(P, puntos, r, mat, lados=12):
    """Tubo liso por una ruta (marco de transporte paralelo), sin tapas (sus puntas entran en otra pieza)."""
    tmp = bmesh.new()
    pts = [Vector(q) for q in puntos]
    t0 = (pts[1] - pts[0]).normalized()
    u = t0.cross(Vector((0, 0, 1)) if abs(t0.z) < 0.9 else Vector((1, 0, 0))).normalized()
    anillos, t_prev = [], t0
    for i, q in enumerate(pts):
        t = (pts[i + 1] - q).normalized() if i < len(pts) - 1 else t_prev
        eje = t_prev.cross(t)
        if eje.length > 1e-9:
            u = (Matrix.Rotation(t_prev.angle(t), 3, eje.normalized()) @ u).normalized()
        w = t.cross(u).normalized()
        anillos.append([tmp.verts.new(q + r * (cos(2 * pi * k / lados) * u + sin(2 * pi * k / lados) * w))
                        for k in range(lados)])
        t_prev = t
    for a, b in zip(anillos, anillos[1:]):
        for k in range(lados):
            _cara(tmp, P, (a[k], a[(k + 1) % lados], b[(k + 1) % lados], b[k]), mat, True)
    P._agregar(tmp)


# ---------------------------------------------------------------- las tres herramientas
def cronometro(P, detalle, A=None):
    """Cronómetro gordito (lote 2.10c, aprobado en el laboratorio): caja tipo piedra de río (espalda abombada, hombro
    trasero enorme, canto de almohada alrededor del cristal), cuello, tambor redondo con surcos dibujados, botón coral y
    aro coral abierto que entra en dos pivotes. Carátula, agujas (7.3 s y 1.5 min) y sus largos: los del original.
    A: pieza aparte para la aguja (cronometro_aguja, pivote en el centro de la carátula); sin A va en P."""
    A = A or P
    d = CRONO
    R, H, RE, ZE = d["r"], d["alto"], d["r_esfera"], d["z_esfera"]
    n, pa = (80, 7) if detalle else (24, 3)
    coral = "coral" if detalle else "puerta"          # de lejos, el color de la paleta del taller igual al coral (D9694F)
    a_b, b_b, z_b = 0.011, 0.0075, 0.0012             # hombro trasero
    a_f, b_f = R - (RE + 0.0012), 0.0095              # canto de almohada (angosto en r: la carátula no cambia)
    radios_espalda = (0.009, 0.018, R - a_b - 0.0003) if detalle else (0.013,)
    espalda = [(0.0, 0.0)] + [(r_, z_b * (r_ / (R - a_b)) ** 2) for r_ in radios_espalda]
    perfil = (espalda + arco(R - a_b, z_b + b_b, a_b, -90, 0, pa)[1:] + arco(R - a_f, H - b_f, a_f, 0, 90, pa + 2)
              + [(RE + 0.0007, H - 0.0003), (RE + 0.0003, ZE + 0.0004), (RE, ZE)])
    torno(P, perfil, n, "cromo")
    if detalle:
        disco(P, (0, 0), RE, ZE, n, "esfera_crono")
        torno(P, [(RE + 0.0004, H - 0.0004), (0.020, H + 0.0014), (0.012, H + 0.0026), (0.0, H + 0.0030)], n, "cristal")
        P.toro((0, 0, H - 0.0001), RE + 0.0011, 0.0012, "cromo", n=56, m=10)          # aro del cristal marcado
        z = ZE
        prisma(A, girar(aguja_redonda(0.0222, 0.0065, 0.0034, 0.0016, 0.0026), 7.3 / 30 * 360), z + 0.0009, z + 0.0016,
               "aguja_roja")
        disco(A, (0, 0), 0.0028, z + 0.0019, 24, "aguja_roja")
        torno(A, [(0.0028, z + 0.0006), (0.0028, z + 0.0019)], 24, "aguja_roja")
        pm = [(x, y - 0.0105) for x, y in girar(aguja_redonda(0.0052, 0.0012, 0.0019, 0.0011, 0.0014), 1.5 / 15 * 360)]
        prisma(P, pm, z + 0.0003, z + 0.0008, "tinta")
        disco(P, (0, -0.0105), 0.0015, z + 0.0009, 16, "tinta")
    else:
        P.tronco((0, 0, ZE - 0.0004), RE, RE, 0.0004, n, "crema", tapa0=False)
        for k in range(6):
            a = 2 * pi * k / 6
            P.viga((0.019 * sin(a), 0.019 * cos(a), ZE + 0.0002), (0.0235 * sin(a), 0.0235 * cos(a), ZE + 0.0002),
                   0.0014, 0.0004, "tinta")
        A.viga((0, 0, ZE + 0.0007), (0.0222 * sin(radians(88)), 0.0222 * cos(radians(88)), ZE + 0.0007), 0.0022, 0.0006,
               "coral")
        A.tronco((0, 0, ZE + 0.0002), 0.0026, 0.0026, 0.0009, 10, "coral")
    # Corona: cuello, tambor redondo (con surcos dibujados de cerca) y botón coral, a lo largo de +Y.
    rc, lc = CRONO_CUELLO
    rt, lt, bt = CRONO_TAMBOR
    yc = R - 0.003
    _torno_y(P, [(rc, 0.0), (rc, lc)], 32 if detalle else 10, "cromo", (0, yc, H / 2))
    yt = yc + 0.0062
    _torno_y(P, [(0.0, 0.0)] + arco(rt - bt, bt, bt, -90, 0, 4)[1:] + arco(rt - bt, lt - bt, bt, 0, 90, 4) + [(0.0, lt)],
             48 if detalle else 12, "acero" if detalle else "metal_oscuro", (0, yt, H / 2))
    if detalle:
        for k in range(12):                                                         # surcos: 3-4 a la vista
            a = 2 * pi * k / 12
            q0 = (rt * 1.004 * cos(a), yt + 0.0016, H / 2 + rt * 1.004 * sin(a))
            q1 = (rt * 1.004 * cos(a), yt + lt - 0.0016, H / 2 + rt * 1.004 * sin(a))
            P.viga(q0, q1, 0.0006, 0.0005, "tinta")
    yb = yt + lt - 0.0010
    rb = CRONO_BOTON
    _torno_y(P, [(rb, 0.0), (rb, 0.0032)] + arco(rb - 0.0018, 0.0032, 0.0018, 0, 90, 6 if detalle else 2) + [(0.0, 0.0050)],
             32 if detalle else 10, coral, (0, yb, H / 2))
    # Aro abierto: sus dos puntas entran en los pivotes a los lados del cuello.
    R_aro, r_aro = CRONO_ARO
    hueco = _hueco * 180 / pi
    pasos = 48 if detalle else 16
    pts = [(R_aro * cos(radians(-90 + hueco + (360 - 2 * hueco) * i / pasos)),
            CRONO_ARO_CY + R_aro * sin(radians(-90 + hueco + (360 - 2 * hueco) * i / pasos)), H / 2) for i in range(pasos + 1)]
    assert CRONO_ARO_CY + R_aro - r_aro > yb + 0.0050 + 0.002, "el aro debe librar el botón"
    tubo(P, pts, r_aro, coral, 12 if detalle else 6)
    if detalle:
        for lado in (-1, 1):                                                        # pivotes
            _torno_x(P, [(0.0, 0.0)] + arco(0.0034 - 0.0008, 0.0008, 0.0008, -90, 0, 3)[1:]
                     + arco(0.0034 - 0.0008, 0.0022 - 0.0008, 0.0008, 0, 90, 3) + [(0.0, 0.0022)], 24, "cromo",
                     ((rc - 0.0004) if lado > 0 else (-rc - 0.0018), _y_fin, H / 2))
        # Señal de uso: un rasguño corto que cruza el canto en diagonal (abajo a la izquierda).
        ray = []
        for i in range(14):
            phi = radians(203 + 9 * i / 13)
            t = radians(22 + 58 * i / 13 + 2 * sin(i * 1.3))
            rr, zz = R - a_f + a_f * cos(t), H - b_f + b_f * sin(t)
            nr, nz = cos(t) / a_f, sin(t) / b_f
            ln = sqrt(nr * nr + nz * nz)
            ray.append((rr * cos(phi) + nr / ln * cos(phi) * 0.00012, rr * sin(phi) + nr / ln * sin(phi) * 0.00012,
                        zz + nz / ln * 0.00012))
        tubo(P, ray, 0.00018, "tinta", 4)


def _torno_x(P, perfil, n, mat, c):
    """torno() con el eje a lo largo de +X (pivotes del aro)."""
    tmp_P = type(P)()
    torno(tmp_P, perfil, n, mat)
    bm = tmp_P.bm
    bmesh.ops.rotate(bm, verts=bm.verts[:], matrix=Matrix.Rotation(pi / 2, 3, "Y"))     # +Z → +X
    bmesh.ops.translate(bm, verts=bm.verts[:], vec=Vector(c))
    for f in bm.faces:
        f.material_index = P.mi(tmp_P.mats[f.material_index])
    P._agregar(bm)


def _torno_y(P, perfil, n, mat, c):
    """torno() con el eje a lo largo de +Y (corona, botón)."""
    tmp_P = type(P)()
    torno(tmp_P, [(rr, z) for rr, z in perfil], n, mat)
    bm = tmp_P.bm
    bmesh.ops.rotate(bm, verts=bm.verts[:], matrix=Matrix.Rotation(-pi / 2, 3, "X"))   # +Z → +Y
    bmesh.ops.translate(bm, verts=bm.verts[:], vec=Vector(c))
    for f in bm.faces:
        f.material_index = P.mi(tmp_P.mats[f.material_index])
    P._agregar(bm)


def computadora(P, detalle, A=None):
    """Computadora de salto gordita (lote 2.10c): caja +35 % de grosor con esquinas más redondas y bisel grande al
    frente, botones +35 %, correa más gruesa. Pantalla (tamaño, lugar y UV del atlas) igual que antes."""
    d = COMPU
    w, h, g, r = d["ancho"], d["alto"], d["grueso"], d["radio"]
    pw, ph = d["pant"]
    py = d["pant_y"]
    seg = 24 if detalle else 3
    if detalle:
        caja_redonda(P, w, h, r, [(0.003, 0.0), (0.0016, 0.0006), (0.0006, 0.0018), (0.0, 0.0036), (0.0, g - 0.0045),
                                  (0.0003, g - 0.0029), (0.0009, g - 0.0015), (0.0016, g - 0.0006), (0.0024, g)],
                     seg, "carcasa")
        for sx in (-1, 1):                                                          # ranuras de agarre
            for k in range(3):
                P.rango(sx * w / 2 - 0.0008, sx * w / 2 + 0.0008, -0.010 + k * 0.0065 - 0.0018, -0.010 + k * 0.0065 + 0.0018,
                        0.007, 0.015, "caucho", bisel=0.0006)
        caja_redonda(P, pw + 0.005, ph + 0.005, 0.0035, [(0.0, g - 0.0002), (0.0005, g + 0.0007), (0.001, g + 0.0010)],
                     8, "menta", c=(0, py))
        tmp = bmesh.new()
        vs = [tmp.verts.new((x, py + y, g + 0.0011)) for x, y in ((-pw / 2, -ph / 2), (pw / 2, -ph / 2), (pw / 2, ph / 2),
                                                                  (-pw / 2, ph / 2))]
        _cara(tmp, P, vs, "pantalla")
        P._agregar(tmp)
        caja_redonda(P, pw + 0.003, ph + 0.003, 0.003, [(0.0, g + 0.0012), (0.0003, g + 0.0018)], 8, "cristal", c=(0, py))
        for bx in (-0.0135, 0.0, 0.0135):                                           # botones +35 %
            torno(P, [(0.0057, g - 0.0001), (0.0057, g + 0.0007), (0.0053, g + 0.0010), (0.0049, g + 0.0008)], 64, "acero",
                  c=(bx, -0.0185, 0))
            torno(P, [(0.0046, g)] + [(0.0046 - 0.0014 + 0.0014 * cos(radians(t)), g + 0.0016 + 0.0014 * sin(radians(t)))
                                      for t in range(0, 91, 15)] + [(0.0, g + 0.0030)], 64, "caucho", c=(bx, -0.0185, 0))
    else:
        caja_redonda(P, w, h, r, [(0.002, 0.0), (0.0, 0.003), (0.0, g - 0.003), (0.002, g)], seg, "carcasa")
        P.rango(-pw / 2, pw / 2, py - ph / 2, py + ph / 2, g, g + 0.0005, "lcd")
        for k in range(2):
            P.rango(-0.012 + k * 0.013, -0.003 + k * 0.013, py - 0.008, py + 0.008, g + 0.0005, g + 0.0008, "tinta")
        for bx in (-0.0135, 0.0, 0.0135):
            P.tronco((bx, -0.0185, g), 0.0046, 0.0046, 0.002, 10, "metal_oscuro")
    correa(P, d["correa"], h / 2 - 0.004, d["largo_correa"] + 0.004, 0.003, 0.005, detalle, hebilla=True)


def correa(P, ancho, y0, largo, z, grueso, detalle, hebilla=False):
    """Correa arriba y abajo (de y0 a y0 + largo, en ±y) detrás de la caja; abajo con hebilla de acero."""
    mat = "correa" if detalle else "tinta"
    for s in (1, -1):
        a, b = sorted((s * y0, s * (y0 + largo)))
        P.rango(-ancho / 2, ancho / 2, a, b, z, z + grueso, mat, bisel=0.0006 if detalle else 0.0)
    if hebilla and detalle:
        yb = -(y0 + largo - 0.010)
        for x0, x1, y_0, y_1 in ((-ancho / 2 - 0.002, ancho / 2 + 0.002, yb - 0.006, yb - 0.0045),
                                 (-ancho / 2 - 0.002, ancho / 2 + 0.002, yb + 0.0045, yb + 0.006),
                                 (-ancho / 2 - 0.002, -ancho / 2 - 0.0005, yb - 0.006, yb + 0.006),
                                 (ancho / 2 + 0.0005, ancho / 2 + 0.002, yb - 0.006, yb + 0.006)):
            P.rango(x0, x1, y_0, y_1, z + grueso - 0.0003, z + grueso + 0.0014, "acero", bisel=0.0004)
        P.rango(-0.0006, 0.0006, yb - 0.0045, yb + 0.0045, z + grueso + 0.0002, z + grueso + 0.0012, "acero")   # pasador
        # Presilla de la correa (lazo de hule) y agujeros de la correa de arriba (con el canto de la correa).
        yp = yb + 0.012
        for x0, x1, z0, z1 in ((-ancho / 2 - 0.0012, ancho / 2 + 0.0012, z + grueso, z + grueso + 0.0012),
                               (-ancho / 2 - 0.0012, ancho / 2 + 0.0012, z - 0.0012, z),
                               (-ancho / 2 - 0.0012, -ancho / 2, z - 0.0012, z + grueso + 0.0012),
                               (ancho / 2, ancho / 2 + 0.0012, z - 0.0012, z + grueso + 0.0012)):
            P.rango(x0, x1, yp - 0.003, yp + 0.003, z0, z1, "caucho", bisel=0.0004)
        for k in range(5):
            yh = y0 + 0.014 + k * 0.006
            torno(P, [(0.0011, z + grueso + 0.00005), (0.0011, z + grueso - 0.0015), (0.0, z + grueso - 0.0015)], 16,
                  "correa_canto", c=(0, yh, 0))


def altimetro(P, detalle, A=None):
    """Altímetro gordito (lote 2.10c): caja con hombro trasero redondo, bisel giratorio alto y redondeado con estrías
    gruesas (36), aguja ancha de punta redonda, orejas con bisel grande. Carátula (0-4 000 m, atlas, mismo UV) y
    lectura de la aguja (2 350 m) iguales que antes.
    A: pieza aparte para la aguja (altimetro_aguja, pivote en el centro de la carátula); sin A va en P."""
    A = A or P
    d = ALTI
    r, rb, re, ze, h = d["r"], d["r_bisel"], d["r_esfera"], d["z_esfera"], d["alto"]
    zc = 0.0145                                             # arriba de la caja, donde empieza el bisel
    n = 160 if detalle else 24
    if detalle:
        torno(P, [(0.0, 0.0006), (0.016, 0.0), (r - 0.006, 0.0006)] + arco(r - 0.005, 0.0056, 0.005, -90, 0, 6)[1:]
              + [(r, zc - 0.0008), (r - 0.0008, zc)], n, "carcasa")
        torno(P, [(r - 0.0015, zc), (rb - 0.002, zc)] + arco(rb - 0.002, zc + 0.002, 0.002, -90, 0, 4)[1:]
              + [(rb, h - 0.0025)] + arco(rb - 0.0025, h - 0.0025, 0.0025, 0, 90, 6)[1:]
              + [(re + 0.0016, h), (re + 0.0004, h - 0.0012), (re, ze)], n, "acero")
        for k in range(36):                                                         # estrías gruesas
            a = 2 * pi * k / 36
            P.viga(((rb - 0.0004) * cos(a), (rb - 0.0004) * sin(a), zc + 0.0022),
                   ((rb - 0.0004) * cos(a), (rb - 0.0004) * sin(a), h - 0.003), 0.0018, 0.0016, "acero")
        disco(P, (0, 0), re, ze, n, "esfera_alti")
        torno(P, [(re + 0.0004, h - 0.0013), (0.020, h - 0.0005), (0.0, h - 0.0001)], n, "cristal")
        ang = 2350 / 4000 * 360
        prisma(A, girar(aguja_redonda(0.0235, 0.0075, 0.0034, 0.0018, 0.0028), ang), ze + 0.0008, ze + 0.0014,
               "aguja_blanca")
        prisma(A, girar([(0, 0.0235), (-0.0009, 0.0190), (0.0009, 0.0190)], ang), ze + 0.0014, ze + 0.0015, "aguja_roja")
        disco(A, (0, 0), 0.0027, ze + 0.0018, 24, "carcasa")
        torno(A, [(0.0027, ze + 0.0006), (0.0027, ze + 0.0018)], 24, "carcasa")
        for s_ in (1, -1):                                                          # orejas de la correa
            P.rango(-d["correa"] / 2 - 0.002, d["correa"] / 2 + 0.002, s_ * (r - 0.004) - 0.005, s_ * (r - 0.004) + 0.005,
                    0.001, 0.009, "carcasa", bisel=0.002)
    else:
        P.tronco((0, 0, 0), r, r, zc, n, "carcasa")
        P.tronco((0, 0, zc), rb, rb, h - zc, n, "cromo")
        P.tronco((0, 0, ze), re, re, 0.0004, n, "carcasa_borde", tapa0=False)
        for k in range(8):
            a = 2 * pi * k / 8
            P.viga((0.020 * sin(a), 0.020 * cos(a), ze + 0.0006), (0.026 * sin(a), 0.026 * cos(a), ze + 0.0006), 0.0014,
                   0.0004, "crema")
        a = radians(2350 / 4000 * 360)
        A.viga((0, 0, ze + 0.0009), (0.0235 * sin(a), 0.0235 * cos(a), ze + 0.0009), 0.0028, 0.0006, "crema")
        A.tronco((0, 0, ze + 0.0004), 0.0027, 0.0027, 0.0009, 10, "carcasa_borde")
    correa(P, d["correa"], r - 0.004, d["largo_correa"], 0.003, 0.005, detalle, hebilla=True)


CONSTRUIR = {"cronometro": cronometro, "computadora": computadora, "altimetro": altimetro}
CON_AGUJA = {"cronometro": CRONO["z_esfera"], "altimetro": ALTI["z_esfera"]}   # aguja suelta: z local de su pivote


def a_tablero(ob, x, z, y_cara, separacion):
    """Del marco local (medidas reales) al tablero: escala ESCALA, la espalda a «separacion» del tablero,
    centro en (x, z). Local (X, Y, Z) → mundo (X, −Z, Y) (giro propio: la pieza mira a −y)."""
    for v in ob.data.vertices:
        lx, ly, lz = v.co
        v.co = Vector((x + ESCALA * lx, y_cara - separacion - ESCALA * lz, z + ESCALA * ly))
    ob.data.update()
    return ob


def pivote_aguja(nombre, x, z, y_cara, separacion):
    """Centro de la carátula (mundo): pivote de «<nombre>_aguja»; gira alrededor de −y de Blender (+z de three)."""
    return Vector((x, y_cara - separacion - ESCALA * CON_AGUJA[nombre], z))


def origen(x, z, y_cara, separacion):
    """Origen de cada herramienta (igual en las dos versiones): centro del lugar, a media profundidad."""
    return Vector((x, y_cara - separacion - ESCALA * ORIGEN_Z, z))
