"""
exterior.py — Lo que se ve afuera del portón (Taller Códice Vivo, lote 2.10b «Entrada estilo Ghibli»).

Solo la pieza (para revisarla):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/exterior.py
La salida la hace rincon.py: exterior.glb (paquete «exterior»: Exterior_malla + viento_exterior) con su atlas
exterior-luz.webp. Arma la escena «Taller_exterior». Arte propio, todo geometría (sin fotos, sin marcas):
  · piso de la cochera al ras de la losa, banqueta en losas con junta, guarnición y un tramo de calle;
  · tierra con pasto en manchas (islas planas de borde irregular y matas bajas);
  · barda que sigue la línea del muro del fondo, con remate y castillo, y una bugambilia que la cubre y se descuelga;
  · el árbol del vecino: tronco que se inclina y copa de masas redondas de hojas (no hojas sueltas);
  · poste de concreto con cruceta, aisladores, cables de la calle y la acometida a la mufa de la barda.
Lo que se mece (viento.py): copa, bugambilia y cables, en la malla viento_exterior. Lote 2.10c: la bugambilia es
la del kit (plantilla/modelos/kit/flores.py); sus tarjetas de follaje (material follaje_bugambilia) cuelgan del
nodo viento_exterior con los mismos atributos de viento. Todo atrás de la línea del
muro del fondo o a la derecha de la banqueta: no tapa el portón desde la cámara (que mira desde +x, −y).
"""
import bpy, os, sys, importlib, random
from math import sin, cos, pi, radians
from mathutils import Vector, Matrix

sys.dont_write_bytecode = True
try:
    AQUI = os.path.dirname(os.path.abspath(__file__))
except NameError:
    AQUI = os.getcwd()
if AQUI not in sys.path:
    sys.path.insert(0, AQUI)
import comun
importlib.reload(comun)
import escala as E
importlib.reload(E)
import detalle as D
importlib.reload(D)
import viento as V
importlib.reload(V)
KIT = os.path.normpath(os.path.join(AQUI, "..", "..", "kit"))      # plantilla/modelos/kit (lote 2.10c)
if KIT not in sys.path:
    sys.path.insert(0, KIT)

PIEZAS_VIENTO = [("copa", 0.03), ("bugambilia", 0.05), ("cables", 0.08)]   # amplitud: m de vaivén con _peso = 1
Y0, Y1 = E.EXT_Y
CX0, CX1 = E.COCHERA_X
BX0, BX1 = E.BANQUETA_X
Z_BANQUETA = 0.05
# Copa: (dx, dy, dz, radio, color) alrededor del centro de la copa.
MASAS_COPA = [(0.0, 0.0, 0.25, 0.85, "copa"), (0.62, -0.32, -0.12, 0.66, "copa"), (-0.66, 0.22, -0.05, 0.7, "copa"),
              (0.18, 0.66, 0.05, 0.68, "copa_oscura"), (-0.22, -0.58, 0.32, 0.6, "copa_clara"),
              (0.34, 0.16, 0.78, 0.58, "copa_clara"), (-0.36, 0.08, 0.82, 0.52, "copa_clara"),
              (0.0, 0.1, -0.45, 0.62, "copa_oscura")]
CENTRO_COPA_Z = 4.05
PASTO = [((5.75, -2.85), 0.55, 0.32, 1), ((6.7, -3.0), 0.4, 0.26, 2), ((5.3, -3.05), 0.28, 0.2, 3),
         ((6.2, 3.35), 0.9, 0.55, 4), ((5.4, 4.0), 0.5, 0.3, 5), ((6.85, 4.1), 0.45, 0.28, 6),
         ((7.05, 2.42), 0.22, 0.08, 7)]


def piso(P):
    # Tierra del jardín debajo de todo (de la losa a la banqueta) y la cochera encima, al ras de la losa.
    P.rango(CX0, BX0, Y0, Y1, -0.14, -0.015, "tierra_jardin", sin=("-z", "-x"))
    P.rango(CX0, CX1, -E.CLARO_ANCHO / 2 - 0.35, E.CLARO_ANCHO / 2 + 0.35, -0.12, 0.0, "concreto",
            mat_canto="concreto_canto", bisel=0.01, sin_abajo=True)
    # Banqueta: losas de 1 m con su junta (hueco de 1.2 cm) y bisel; guarnición y calle.
    y = Y0
    while y < Y1 - 1e-3:
        y2 = min(Y1, y + 1.0)
        P.rango(BX0, BX1, y + 0.006, y2 - 0.006, -0.1, Z_BANQUETA, "banqueta", mat_canto="concreto_canto", bisel=0.008,
                sin_abajo=True)
        y = y2
    P.rango(BX0, BX1, Y0, Y1, -0.12, Z_BANQUETA - 0.03, "concreto_canto", sin=("-z",))      # fondo de las juntas
    P.rango(BX1, BX1 + E.GUARNICION, Y0, Y1, -0.2, Z_BANQUETA + 0.01, "concreto_canto", bisel=0.02, sin_abajo=True)
    P.rango(BX1 + E.GUARNICION, E.CALLE_X1, Y0, Y1, -0.3, -0.13, "asfalto", sin_abajo=True)


def pasto(P, detalle=True):
    """Manchas de pasto: islas planas de borde irregular (no textura) y unas matas bajas encima."""
    for (cx, cy), rx, ry, s in PASTO:
        rnd = random.Random(s)
        n = 16
        pts = []
        for k in range(n):
            a = 2 * pi * k / n
            r = 1 + 0.22 * sin(3 * a + s) + 0.12 * sin(5 * a + 2 * s) + rnd.uniform(-0.06, 0.06)
            pts.append((cx + rx * r * cos(a), cy + ry * r * sin(a)))
        P.poligono(pts, -0.012, "pasto")
        for k in range(5 if detalle else 2):                                    # matas
            a, r = rnd.uniform(0, 2 * pi), rnd.uniform(0, 0.6)
            c = (cx + rx * r * cos(a), cy + ry * r * sin(a), -0.012)
            V.mancha(P, c, rnd.uniform(0.07, 0.12), "pasto_oscuro" if k % 2 else "pasto", sub=1,
                     aplastar=(1.3, 1.0, 0.45), semilla=s * 10 + k)


def barda(P):
    x0, x1, y0, y1, h = E.BARDA
    P.rango(x0, x1 - 0.16, y0, y1, 0, h, "barda", mat_canto="barda", bisel=0.01, sin_abajo=True)
    P.rango(x1 - 0.16, x1, y0 - 0.02, y1 + 0.02, 0, h + 0.1, "barda_remate", bisel=0.015, sin_abajo=True)   # castillo
    P.rango(x0, x1 - 0.16, y0 - 0.03, y1 + 0.03, h, h + 0.05, "barda_remate", bisel=0.012)               # remate
    # Mufa (tubo de la acometida) en el castillo.
    P.tronco((x1 - 0.08, y0 - 0.06, 1.2), 0.025, 0.025, 1.45, 10, "metal")
    P.toro((x1 - 0.08, y0 - 0.06, 2.65), 0.04, 0.018, "metal_oscuro", n=12, m=6)
    return Vector((x1 - 0.08, y0 - 0.06, 2.66))


def bugambilia(P, Vt, detalle=True, col=None):
    """Lote 2.10c: la bugambilia del kit (kit/flores.py, la prueba aprobada) en la barda. Las ramas leñosas van al
    paquete (se hornean con la paleta); las tarjetas van en su propio material (follaje_bugambilia: atlas pintado,
    alphaMode MASK, doble cara, extra «translucidez») y NO se hornean. Las dos llevan los atributos de viento de la
    pieza «bugambilia»: 0 en el tronco de atrás, poco en la corona, más hacia las puntas que cuelgan por el frente.
    Devuelve (ramas, follaje)."""
    import flores
    import pintado
    x0, x1, y0, y1, h = E.BARDA
    xb1 = x1 - 0.16                                   # la barda sin el castillo
    alto = h + 0.05                                   # arriba del remate
    col = col or bpy.context.scene.collection
    b = flores.bugambilia("bugambilia", xb1 - x0, alto, y1 - y0, semilla=7, col=col, paso_rama=0.08, lados_rama=4,
                          img_ruta=os.path.join(AQUI, ".viento", "atlas_bugambilia.png"))
    pintado.apagar_ambiente([b["follaje"].active_material])        # la emisión de vista previa no se hornea ni exporta
    T = Matrix.Translation(((x0 + xb1) / 2, (y0 + y1) / 2, 0))
    for o in (b["ramas"], b["follaje"]):                             # la malla en el mundo, el objeto en el origen
        o.data.transform(T)
        o.matrix_world = Matrix.Identity(4)

    def peso(co):
        if co.y > y1 + 0.02 and co.z < alto:                         # tronco y ramas de atrás: quietos
            return 0.0
        if co.z >= alto:                                             # corona sobre el remate: poco
            return 0.12 + 0.3 * min(1.0, (co.z - alto) / 0.5)
        return 0.15 + 0.85 * min(1.0, (alto - co.z) / 0.9)          # lo que cuelga por el frente: más hacia abajo

    def pivote(co):
        return Vector((co.x, y0, alto))

    Vt.adoptar(b["ramas"], "bugambilia", peso, pivote)
    Vt.adoptar(b["follaje"], "bugambilia", peso, pivote, por_cara=True, marcar=False)
    return b["ramas"], b["follaje"]


def arbol(P, Vt, detalle=True):
    x, y = E.ARBOL
    seg = [(0.0, 0.0, 0.0, 0.19), (0.08, -0.04, 0.9, 0.16), (0.02, 0.06, 1.8, 0.14), (-0.06, 0.0, 2.6, 0.12)]
    n = 12 if detalle else 8
    for (ax, ay, az, ar), (bx, by, bz, br) in zip(seg, seg[1:]):               # tronco (fijo)
        a, b = Vector((x + ax, y + ay, az)), Vector((x + bx, y + by, bz))
        d = b - a
        tubo(P, a, d, ar, br, n, "tronco")
    for dx, dy, dz in ((0.55, -0.25, 3.5), (-0.6, 0.2, 3.45), (0.1, 0.5, 3.6)):  # ramas hacia las masas
        D.cuerda(P, [(x - 0.06, y, 2.55), (x + dx * 0.6, y + dy * 0.6, dz - 0.3), (x + dx, y + dy, dz)], 0.055,
                 "tronco", cerrada=False)
    piv = (x - 0.06, y, 2.6)
    fase = Vt.rnd.random()                                                      # toda la copa a la vez (no se abre)
    for k, (dx, dy, dz, r, col) in enumerate(MASAS_COPA):
        Q = Vt.elemento("copa", piv, fase=fase, largo=2.4)
        V.mancha(Q, (x + dx, y + dy, CENTRO_COPA_Z + dz), r, col, sub=2, aplastar=(1.0, 1.0, 0.82), bulto=0.18,
                 semilla=200 + k)


def tubo(P, a, d, r0, r1, n, mat):
    """Tronco de cono de «a» a «a + d» (tronco() crece en z: se gira hacia d)."""
    T = comun.Pieza()
    T.tronco((0, 0, 0), r0, r1, d.length, n, mat, tapa0=False, tapa1=False)
    comun.incrustar(P, T, Matrix.Translation(a) @ d.normalized().to_track_quat("Z", "Y").to_matrix().to_4x4())


def poste(P, Vt, mufa, detalle=True):
    x, y, h = E.POSTE
    P.tronco((x, y, Z_BANQUETA), 0.13, 0.09, h, 12 if detalle else 8, "poste")
    zc = h - 0.35
    P.rango(x - 0.55, x + 0.55, y - 0.05, y + 0.05, zc - 0.05, zc + 0.05, "metal_oscuro", bisel=0.01)   # cruceta
    amarres = []
    for dx in (-0.45, 0.0, 0.45):                                                 # aisladores
        P.tronco((x + dx, y, zc + 0.05), 0.035, 0.025, 0.09, 8, "lamina")
        amarres.append(Vector((x + dx, y, zc + 0.13)))
    # Cables de la calle hacia atrás (salen de cuadro; los del frente cruzarían el portón en la vista) y la acometida.
    tramos = [(amarres[0], Vector((x - 0.45, Y1 + 0.3, zc + 0.08))), (amarres[2], Vector((x + 0.45, Y1 + 0.3, zc + 0.05))),
              (amarres[1], mufa)]
    for a, b in tramos:
        flecha = 0.04 * (b - a).length                                            # catenaria (parábola)
        Q = Vt.elemento("cables", (a + b) / 2, modo="cable", extremos=(a, b))
        pts = [a + (b - a) * t - Vector((0, 0, 4 * flecha * t * (1 - t))) for t in [i / 20 for i in range(21)]]
        V.tubo(Q, pts, 0.011, "cable", lados=4)


def construir(col, detalle=True):
    P = comun.Pieza()
    Vt = V.Viento(PIEZAS_VIENTO, semilla=11)
    piso(P)
    pasto(P, detalle)
    mufa = barda(P)
    ramas, follaje = bugambilia(P, Vt, detalle, col)
    arbol(P, Vt, detalle)
    poste(P, Vt, mufa, detalle)
    # «follaje»: tarjetas del kit (no se hornean); rincon.py las cuelga del nodo viento_exterior después de hornear.
    return {"fijo": [P.objeto("Exterior_fijo", col)], "viento": Vt.objetos(col, "viento_ext") + [ramas],
            "follaje": [follaje], "piezas": Vt.json()}


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = comun.correr("Taller_exterior", lambda col: {k: v for k, v in construir(col).items() if k != "piezas"})
