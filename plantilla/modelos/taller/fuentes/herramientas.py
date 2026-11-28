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
from math import cos, sin, pi, radians, atan2
from mathutils import Vector, Matrix
import importlib
import escala as E
importlib.reload(E)

ESCALA = E.ESCALA_HERRAMIENTAS      # = tablero-sombras.ESCALA_REAL (lote 2.7: 2.1×)
ORIGEN_Z = 0.008                    # profundidad local del origen (centro aproximado del cuerpo)
# Medidas reales
CRONO = {"r": 0.0275, "alto": 0.0125, "r_esfera": 0.0235, "z_esfera": 0.0115}
COMPU = {"ancho": 0.046, "alto": 0.058, "grueso": 0.016, "radio": 0.008, "pant": (0.036, 0.027), "pant_y": 0.007,
         "correa": 0.022, "largo_correa": 0.046}
ALTI = {"r": 0.031, "r_bisel": 0.0335, "r_esfera": 0.0275, "z_esfera": 0.0135, "alto": 0.017, "correa": 0.024,
        "largo_correa": 0.055}
# Altura de lo más alto de cada pieza (local, m): el gancho del tablero va justo arriba.
TOPE = {"cronometro": 0.0435, "computadora": COMPU["alto"] / 2 + COMPU["largo_correa"],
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


# ---------------------------------------------------------------- las tres herramientas
def cronometro(P, detalle, A=None):
    """A: pieza aparte para la aguja (cronometro_aguja, pivote en el centro de la carátula); sin A va en P."""
    A = A or P
    d = CRONO
    n = 128 if detalle else 24
    r, h = d["r"], d["alto"]
    if detalle:
        # Caja: espalda abombada, canto, bisel pulido y escalón hasta la esfera.
        torno(P, [(0, 0.0005), (0.018, 0.0), (0.0255, 0.0006), (0.0272, 0.0025), (0.0276, 0.006), (0.0272, 0.0095),
                  (0.0262, 0.0115), (0.0252, h), (0.0242, h - 0.0004), (0.0237, d["z_esfera"] + 0.0003),
                  (d["r_esfera"], d["z_esfera"])], n, "cromo")
        disco(P, (0, 0), d["r_esfera"], d["z_esfera"], n, "esfera_crono")
        # Cristal abombado.
        torno(P, [(0.0242, h - 0.0003), (0.020, h + 0.0016), (0.012, h + 0.0030), (0.0, h + 0.0034)], n, "cristal")
        # Manecillas: segundero (30 s por vuelta) apuntando a 7.3 s y minutero del contador a 1.5 min.
        z = d["z_esfera"]
        prisma(A, girar(aguja(0.0222, 0.0065, 0.0011), 7.3 / 30 * 360), z + 0.0010, z + 0.0013, "aguja_roja")
        disco(A, (0, 0), 0.0013, z + 0.0016, 16, "aguja_roja")
        torno(A, [(0.0013, z + 0.0006), (0.0013, z + 0.0016)], 16, "aguja_roja")
        prisma(P, girar(aguja(0.0052, 0.0012, 0.0007), 1.5 / 15 * 360), z + 0.0004, z + 0.0006, "tinta",
               c=(0, -0.0105))
        disco(P, (0, -0.0105), 0.0007, z + 0.0007, 12, "tinta")
        # Tija, corona estriada, botón y aro.
        torno_y = lambda perfil, nn, mat, y0: _torno_y(P, perfil, nn, mat, (0, y0, 0.006))
        torno_y([(0.0024, 0.0), (0.0024, 0.0035), (0.0018, 0.0035)], 24, "cromo", r - 0.0005)
        estrella(P, 24, 0.0044, 0.0040, r + 0.003, r + 0.0075, "cromo", (0, 0, 0.006))
        torno_y([(0.0044, 0.0), (0.0040, 0.0006)], 48, "cromo", r + 0.0075)            # chaflán de la corona
        torno_y([(0.0040, 0.0), (0.0044, 0.0006)], 48, "cromo", r + 0.0024)
        torno_y([(0.0016, 0.0), (0.0016, 0.0022), (0.0012, 0.0026), (0.0, 0.0027)], 20, "cromo", r + 0.0075)
        P.toro((0, r + 0.0063, 0.006), 0.0103, 0.00135, "cromo", n=64, m=16)
        P.toro((0, r - 0.0003, 0.006), 0.0028, 0.0009, "cromo", n=32, m=10)          # collar de la tija
    else:
        P.tronco((0, 0, 0), r, r, h, n, "cromo")
        P.tronco((0, 0, h), 0.0245, 0.0245, 0.0004, n, "crema", tapa0=False)
        for k in range(6):
            a = 2 * pi * k / 6
            P.viga((0.019 * sin(a), 0.019 * cos(a), h + 0.0006), (0.0235 * sin(a), 0.0235 * cos(a), h + 0.0006),
                   0.0012, 0.0004, "tinta")
        A.viga((0, 0, h + 0.0009), (0.0222 * sin(radians(88)), 0.0222 * cos(radians(88)), h + 0.0009), 0.0012, 0.0005,
               "coral")
        A.tronco((0, 0, h + 0.0004), 0.0016, 0.0016, 0.0009, 8, "coral")
        P.tronco((0, r - 0.0005, 0.006), 0.0024, 0.0024, 0.0035, 8, "cromo", eje="Y")
        P.tronco((0, r + 0.003, 0.006), 0.0044, 0.0044, 0.0045, 10, "cromo", eje="Y")
        P.toro((0, r + 0.0063, 0.006), 0.0103, 0.0016, "cromo", n=14, m=4)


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
    d = COMPU
    w, h, g, r = d["ancho"], d["alto"], d["grueso"], d["radio"]
    pw, ph = d["pant"]
    py = d["pant_y"]
    seg = 24 if detalle else 2
    if detalle:
        caja_redonda(P, w, h, r, [(0.0015, 0.0), (0.0007, 0.0004), (0.0002, 0.0013), (0.0, 0.003), (0.0, 0.008),
                                  (0.0, g - 0.003), (0.0001, g - 0.0018), (0.0005, g - 0.0009), (0.0011, g - 0.0003),
                                  (0.0016, g)], seg, "carcasa")
        # Ranura de agarre en los costados (3 por lado) y tornillos de la tapa trasera.
        for sx in (-1, 1):
            for k in range(3):
                P.rango(sx * w / 2 - 0.0006, sx * w / 2 + 0.0006, -0.010 + k * 0.006 - 0.0015, -0.010 + k * 0.006 + 0.0015,
                        0.005, 0.011, "caucho", bisel=0.0004)
        # Marco del vidrio (acento menta) y pantalla.
        caja_redonda(P, pw + 0.005, ph + 0.005, 0.003, [(0.0, g - 0.0002), (0.0004, g + 0.0006), (0.0008, g + 0.0008)],
                     8, "menta", c=(0, py))
        tmp = bmesh.new()
        vs = [tmp.verts.new((x, py + y, g + 0.0009)) for x, y in ((-pw / 2, -ph / 2), (pw / 2, -ph / 2), (pw / 2, ph / 2),
                                                                  (-pw / 2, ph / 2))]
        _cara(tmp, P, vs, "pantalla")
        P._agregar(tmp)
        caja_redonda(P, pw + 0.003, ph + 0.003, 0.0025, [(0.0, g + 0.0010), (0.0003, g + 0.0016)], 8, "cristal",
                     c=(0, py))
        # Tres botones de hule con anillo de acero.
        for bx in (-0.0125, 0.0, 0.0125):
            torno(P, [(0.0042, g - 0.0001), (0.0042, g + 0.0005), (0.0039, g + 0.0007), (0.0036, g + 0.0006)], 64, "acero",
                  c=(bx, -0.0185, 0))
            torno(P, [(0.0034, g), (0.0034, g + 0.0014), (0.0031, g + 0.0019), (0.0026, g + 0.0021), (0.0, g + 0.0022)], 64, "caucho",
                  c=(bx, -0.0185, 0))
    else:
        caja_redonda(P, w, h, r, [(0.0, 0.0), (0.0, g - 0.002), (0.0015, g)], seg, "carcasa")
        P.rango(-pw / 2, pw / 2, py - ph / 2, py + ph / 2, g, g + 0.0005, "lcd")
        for k in range(2):
            P.rango(-0.012 + k * 0.013, -0.003 + k * 0.013, py - 0.008, py + 0.008, g + 0.0005, g + 0.0008, "tinta")
        for bx in (-0.0125, 0.0, 0.0125):
            P.tronco((bx, -0.0185, g), 0.0034, 0.0034, 0.0015, 8, "metal_oscuro")
    correa(P, d["correa"], h / 2 - 0.004, d["largo_correa"] + 0.004, 0.0025, 0.0035, detalle, hebilla=True)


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
    """A: pieza aparte para la aguja (altimetro_aguja, pivote en el centro de la carátula); sin A va en P."""
    A = A or P
    d = ALTI
    r, rb, re, ze, h = d["r"], d["r_bisel"], d["r_esfera"], d["z_esfera"], d["alto"]
    n = 160 if detalle else 24
    if detalle:
        torno(P, [(0, 0.0004), (0.024, 0.0), (r - 0.001, 0.0005), (r, 0.002), (r, 0.0105), (r - 0.0008, 0.0115)], n,
              "carcasa")
        # Bisel giratorio: anillo pulido con 48 estrías.
        torno(P, [(r - 0.0012, 0.0112), (rb - 0.0006, 0.0112), (rb, 0.0122), (rb, h - 0.0012), (rb - 0.0012, h),
                  (re + 0.0016, h), (re + 0.0004, h - 0.0012), (re, ze)], n, "acero")
        for k in range(72):
            a = 2 * pi * k / 72
            P.viga(((rb - 0.0004) * cos(a), (rb - 0.0004) * sin(a), 0.0125), ((rb - 0.0004) * cos(a), (rb - 0.0004) * sin(a),
                   h - 0.0015), 0.0012, 0.0012, "acero")
        disco(P, (0, 0), re, ze, n, "esfera_alti")
        torno(P, [(re + 0.0004, h - 0.0013), (0.020, h - 0.0005), (0.0, h - 0.0001)], n, "cristal")
        # Aguja blanca con punta coral (marca 2 350 m) y contrapeso.
        ang = 2350 / 4000 * 360
        prisma(A, girar(aguja(0.0235, 0.0075, 0.0018), ang), ze + 0.0008, ze + 0.0012, "aguja_blanca")
        prisma(A, girar([(0, 0.0235), (-0.0006, 0.0185), (0.0006, 0.0185)], ang), ze + 0.0012, ze + 0.0013, "aguja_roja")
        disco(A, (0, 0), 0.0019, ze + 0.0016, 20, "carcasa")
        torno(A, [(0.0019, ze + 0.0006), (0.0019, ze + 0.0016)], 20, "carcasa")
        # Orejas de la correa.
        for s in (1, -1):
            P.rango(-d["correa"] / 2 - 0.0015, d["correa"] / 2 + 0.0015, s * (r - 0.004) - 0.004, s * (r - 0.004) + 0.004,
                    0.001, 0.007, "carcasa", bisel=0.0012)
    else:
        P.tronco((0, 0, 0), r, r, 0.012, n, "carcasa")
        P.tronco((0, 0, 0.012), rb, rb, h - 0.012, n, "cromo")
        P.tronco((0, 0, h), re, re, 0.0004, n, "carcasa_borde", tapa0=False)
        for k in range(8):
            a = 2 * pi * k / 8
            P.viga((0.020 * sin(a), 0.020 * cos(a), h + 0.0006), (0.026 * sin(a), 0.026 * cos(a), h + 0.0006), 0.0012,
                   0.0004, "crema")
        a = radians(2350 / 4000 * 360)
        A.viga((0, 0, h + 0.0009), (0.0235 * sin(a), 0.0235 * cos(a), h + 0.0009), 0.0018, 0.0005, "crema")
        A.tronco((0, 0, h + 0.0004), 0.0022, 0.0022, 0.0009, 8, "carcasa_borde")
    correa(P, d["correa"], r - 0.004, d["largo_correa"], 0.0025, 0.0035, detalle, hebilla=True)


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
