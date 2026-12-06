"""
entrada.py — La zona Entrada terminada (Taller Códice Vivo, lote 2.10b «Entrada estilo Ghibli»).

Solo la pieza (para revisarla):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/entrada.py
La salida la hace rincon.py (lejos: Mobiliario_entrada en mobiliario.glb; cerca: detalle-entrada.glb, con la malla
viento_entrada). Arma la escena «Taller_entrada». Arte propio, todo geometría.
  · Objetos con historia: bici recargada bajo el corcho, escoba en la esquina, cubeta junto a las llantas,
    calendario de pared arriba de los breakers (un paisaje pintado y una fecha encerrada) y tapete en el umbral.
  · Naturaleza que se mete: hiedra que sube por el poste del portón, cruza el cabezal y se descuelga adentro;
    hiedra que entra por la ventana del fondo y cae por el muro; maceta de piso con una planta frondosa, maceta
    colgante de macramé en la cercha y hojas secas en el piso.
Lo que se mece (viento.py): ramas colgantes de las dos hiedras, la maceta colgante, la planta de piso y las hojas.
Lote 2.10c: de cerca, las dos hiedras son las del kit (plantilla/modelos/kit/hiedra.py); sus tarjetas (material
follaje_hiedra) cuelgan del nodo viento_entrada con los mismos atributos de viento. De lejos, las simples.
construir(col, detalle=False): detalle=True es la versión de cerca; la de lejos es la misma con menos caras (sin
rayos de la bici, sin cuadrícula del calendario, sin hojas sueltas).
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

PIEZAS_VIENTO = [("hiedra_porton", 0.04), ("hiedra_ventana", 0.03), ("maceta_colgante", 0.06),
                 ("planta_piso", 0.03), ("hojas", 0.05)]          # amplitud: m de vaivén con _peso = 1
Y = E.Y1
H = E.CLARO_ANCHO / 2


# ---------------------------------------------------------------- objetos con historia
def bici(P, detalle):
    """Bici urbana de rodada chica, recargada en el muro (se inclina 8° hacia él)."""
    T = comun.Pieza()
    R, n = 0.31, 28 if detalle else 16
    ejes = [Vector((-0.52, 0, R)), Vector((0.52, 0, R))]
    for c in ejes:
        T.toro(c, R, 0.024, "neumatico", n=n, m=8 if detalle else 6, eje="Y")
        T.toro(c, R - 0.03, 0.009, "aluminio", n=n, m=4, eje="Y")
        T.tronco(c - Vector((0, 0.03, 0)), 0.025, 0.025, 0.06, 8, "metal", eje="Y")
        if detalle:
            for k in range(8):                                                     # rayos
                a = 2 * pi * k / 8
                T.viga(c + Vector((0, 0.012 * (-1) ** k, 0)), c + Vector(((R - 0.035) * cos(a), 0, (R - 0.035) * sin(a))),
                       0.004, 0.004, "aluminio")
    bb, asiento, cab0, cab1 = Vector((-0.05, 0, 0.3)), Vector((-0.2, 0, 0.78)), Vector((0.36, 0, 0.84)), Vector((0.42, 0, 0.66))
    for a, b in ((asiento, cab0), (bb, cab1), (bb, asiento), (bb, ejes[0]), (asiento, ejes[0]), (cab1, ejes[1]),
                 (cab0, cab1)):
        T.viga(a, b, 0.032, 0.032, "bici", bisel=0.006 if detalle else 0.0)
    T.viga(cab0, cab0 + Vector((-0.04, 0, 0.14)), 0.025, 0.025, "metal")               # potencia
    man = cab0 + Vector((-0.06, 0, 0.14))
    T.viga(man - Vector((0, 0.27, 0)), man + Vector((0, 0.27, 0)), 0.022, 0.022, "metal")   # manubrio
    for s in (-1, 1):
        T.tronco(man + Vector((0, s * 0.2, 0)), 0.017, 0.017, 0.08, 8, "bici_asiento", eje="Y")
    T.viga(asiento, asiento + Vector((-0.04, 0, 0.12)), 0.022, 0.022, "metal")         # poste del asiento
    T.esfera(asiento + Vector((-0.04, 0, 0.15)), 0.06, "bici_asiento", seg=10 if detalle else 8, anillos=6,
             escala=(2.0, 1.1, 0.45))
    T.tronco(bb - Vector((0, 0.05, 0)), 0.085, 0.085, 0.012, 16 if detalle else 10, "metal_oscuro", eje="Y")  # estrella
    for s in (-1, 1):                                                                  # bielas y pedales
        p = bb + Vector((0.13 * s, 0.07 * s, -0.04 * s))
        T.viga(bb + Vector((0, 0.07 * s, 0)), p, 0.02, 0.012, "metal")
        T.rango(p.x - 0.05, p.x + 0.05, p.y - 0.035, p.y + 0.035, p.z - 0.01, p.z + 0.01, "breaker")
    if detalle:                                                                        # canasta de alambre al frente
        c = cab1 + Vector((0.16, 0, 0.12))
        for dz in (0.0, 0.16):
            D.cuerda(T, [c + Vector((-0.11, -0.15, dz)), c + Vector((0.11, -0.15, dz)), c + Vector((0.11, 0.15, dz)),
                         c + Vector((-0.11, 0.15, dz))], 0.004, "metal")
        for x, yy in ((-0.11, -0.15), (0.11, -0.15), (0.11, 0.15), (-0.11, 0.15)):
            T.viga(c + Vector((x, yy, 0)), c + Vector((x, yy, 0.16)), 0.006, 0.006, "metal")
        T.rango(c.x - 0.11, c.x + 0.11, c.y - 0.15, c.y + 0.15, c.z - 0.004, c.z + 0.004, "metal")
    x, y = E.BICI
    M = Matrix.Translation((x, y - 0.04, 0)) @ Matrix.Rotation(radians(8), 4, "X")
    comun.incrustar(P, T, M)


def escoba(P, detalle):
    x, y = E.ESCOBA
    pie, punta = Vector((x - 0.04, y - 0.16, 0.24)), Vector((x + 0.02, Y - 0.03, 1.48))
    P.viga(pie, punta, 0.028, 0.028, "madera_canto")
    T = comun.Pieza()                                                                   # cabeza y cerdas
    T.rango(-0.17, 0.17, -0.03, 0.03, 0.17, 0.25, "calendario_rojo", bisel=0.01)
    n = 9 if detalle else 4
    for k in range(n):
        a = -0.16 + 0.32 * k / (n - 1)
        T.viga((a * 0.9, 0, 0.18), (a * 1.08, 0, 0.0), 0.034, 0.045, "cerda")
    comun.incrustar(P, T, Matrix.Translation((x - 0.04, y - 0.16, 0)) @ Matrix.Rotation(radians(-6), 4, "X"))


def cubeta(P, detalle):
    x, y = E.CUBETA
    n = 20 if detalle else 12
    P.tronco((x, y, 0), 0.15, 0.185, 0.32, n, "cubeta", tapa1=False)
    P.tronco((x, y, 0.025), 0.138, 0.172, 0.295, n, "cubeta", tapa0=True, tapa1=False, invertir=True)
    P.toro((x, y, 0.32), 0.18, 0.008, "cubeta", n=n, m=4)
    pts = [(x + 0.18 * cos(a), y, 0.33 + 0.16 * sin(a)) for a in [pi * k / 8 for k in range(9)]]
    D.cuerda(P, pts, 0.004, "metal", cerrada=False)                                     # asa
    if detalle:                                                                          # trapo echado en el borde
        P.lona(x + 0.1, x + 0.2, y - 0.08, y + 0.08, 0.33, 0.2, "trapo", holgura=0.01, cortes=3, semilla=3,
               pliegue=0.01)


def calendario(P, detalle):
    x, z = E.CALENDARIO
    yp = Y - 0.004
    w, h = 0.3, 0.44
    P.rango(x - w / 2, x + w / 2, yp - 0.003, yp, z - h / 2, z + h / 2, "papel", sin=("+y",))
    P.rango(x - w / 2, x + w / 2, yp - 0.004, yp - 0.003, z + h / 2 - 0.05, z + h / 2, "calendario_rojo")
    # El paisaje pintado de arriba: cielo, cerro y sol (formas, no foto).
    zt = z + h / 2 - 0.055
    P.rango(x - w / 2 + 0.02, x + w / 2 - 0.02, yp - 0.0045, yp - 0.004, zt - 0.13, zt, "vidrio_puerta")
    P.rango(x - w / 2 + 0.02, x + w / 2 - 0.02, yp - 0.005, yp - 0.0045, zt - 0.13, zt - 0.08, "pasto")
    P.tronco((x + 0.06, yp - 0.005, zt - 0.04), 0.02, 0.02, 0.001, 10, "advertencia", eje="Y")
    P.tronco((x, yp + 0.001, z + h / 2 + 0.01), 0.006, 0.006, 0.02, 6, "acero_gastado", eje="Y")   # clavo
    if detalle:                                                                          # cuadrícula de días
        x0, x1, z0, z1 = x - w / 2 + 0.02, x + w / 2 - 0.02, z - h / 2 + 0.02, zt - 0.15
        for k in range(8):
            xx = x0 + (x1 - x0) * k / 7
            P.rango(xx - 0.0008, xx + 0.0008, yp - 0.0045, yp - 0.004, z0, z1, "tinta")
        for k in range(6):
            zz = z0 + (z1 - z0) * k / 5
            P.rango(x0, x1, yp - 0.0045, yp - 0.004, zz - 0.0008, zz + 0.0008, "tinta")
        c = Vector((x0 + (x1 - x0) * 4.5 / 7, yp - 0.005, z0 + (z1 - z0) * 2.5 / 5))       # la fecha encerrada
        pts = [c + Vector((0.016 * cos(a), 0, 0.012 * sin(a))) for a in [2 * pi * k / 10 for k in range(10)]]
        D.cuerda(P, pts, 0.0015, "calendario_rojo")


def tapete(P, detalle):
    x, y, l, a = E.TAPETE
    P.rango(x - l / 2, x + l / 2, y - a / 2, y + a / 2, 0, 0.014, "tapete_coco", bisel=0.005, sin_abajo=True)
    if detalle:
        for s in (-1, 1):
            P.rango(x - l / 2 + 0.05, x + l / 2 - 0.05, y + s * (a / 2 - 0.07) - 0.015, y + s * (a / 2 - 0.07) + 0.015,
                    0.014, 0.016, "madera_oscura")


# ---------------------------------------------------------------- naturaleza que se mete
def hiedra_porton(P, Vt, detalle):
    """Sube por la cara de afuera del poste del portón (lado del fondo), cruza el cabezal y se descuelga adentro."""
    rnd = random.Random(21)
    xp, yp = E.X1 + 0.07, H + 0.1
    za = E.CLARO_ALTO + 0.25
    tallo = [(xp, yp + 0.03, 0.0), (xp + 0.01, yp - 0.04, 0.7), (xp, yp + 0.05, 1.4), (xp + 0.01, yp - 0.02, 2.1),
             (xp - 0.06, yp, za + 0.03), (E.X1 - 0.05, H - 0.4, za + 0.02), (E.X1 - 0.05, H - 1.1, za + 0.02)]
    D.cuerda(P, tallo, 0.014, "tronco", cerrada=False)
    sub = 1
    for k in range(8 if detalle else 6):                                         # masas pegadas (fijas)
        t = k / 7 if detalle else k / 5
        if t < 0.6:
            c = (xp + 0.04, yp + rnd.uniform(-0.09, 0.09), 0.15 + t / 0.6 * (za - 0.1))
            ap = (0.45, 1.0, 1.15)
        else:
            c = (E.X1 - 0.04 + rnd.uniform(-0.05, 0.05), yp - (t - 0.6) / 0.4 * 1.3, za + 0.05)
            ap = (1.0, 1.1, 0.5)
        V.mancha(P, c, rnd.uniform(0.08, 0.13), "hiedra" if k % 3 else "hiedra_clara", sub=2 if detalle else 1, aplastar=ap,
                 semilla=300 + k)
    for k, (yy, largo) in enumerate(((H + 0.0, 0.85), (H - 0.35, 1.05), (H - 0.7, 0.7), (H - 1.0, 0.55))):
        top = Vector((E.X1 - 0.34, yy, E.CLARO_ALTO - 0.02))   # cuelgan detrás de las guías (el portón cerrado las tapa)
        Q = Vt.elemento("hiedra_porton", top, largo=largo)
        pts = [top + Vector((0.02 * sin(3 * t + k), 0.03 * sin(2 * t + k), -largo * t)) for t in [i / 6 for i in range(7)]]
        V.tubo(Q, pts, 0.008, "hiedra", lados=4)
        for j in range(3 if detalle else 2):
            p = pts[2 + 2 * j] if detalle else pts[3 + 3 * j]
            V.mancha(Q, p, 0.065 - 0.01 * j, "hiedra_clara" if j % 2 else "hiedra", sub=2 if detalle else 1, aplastar=(0.7, 1.0, 1.1),
                     semilla=320 + 10 * k + j)


def hiedra_ventana(P, Vt, detalle):
    """Entra por la ventana del fondo de la entrada (x = VENTANAS[2]), se apoya en el alféizar y cae por el muro."""
    rnd = random.Random(31)
    xv = E.VENTANAS[2]
    zs = E.V_ALFEIZAR
    for k in range(6 if detalle else 4):                                          # sobre el alféizar (fijas)
        c = (xv + 0.22 + 0.07 * k + rnd.uniform(-0.02, 0.02), Y - 0.06 + rnd.uniform(-0.03, 0.03), zs + 0.04)
        V.mancha(P, c, rnd.uniform(0.06, 0.09), "hiedra" if k % 2 else "hiedra_clara", sub=2 if detalle else 1, aplastar=(1.1, 1.0, 0.6),
                 semilla=400 + k)
    for k, (dx, largo) in enumerate(((0.26, 0.32), (0.4, 0.42), (0.52, 0.26))):
        top = Vector((xv + dx, Y - 0.12, zs - 0.03))
        Q = Vt.elemento("hiedra_ventana", top, largo=largo)
        pts = [top + Vector((0.015 * sin(4 * t + k), 0.006, -largo * t)) for t in [i / 5 for i in range(6)]]
        V.tubo(Q, pts, 0.006, "hiedra", lados=4)
        for j in range(2):
            V.mancha(Q, pts[2 + 2 * j], 0.05, "hiedra_clara" if j else "hiedra", sub=1, aplastar=(1.0, 0.5, 1.1),
                     semilla=420 + 10 * k + j)


# ---------------------------------------------------------------- hiedras del kit (lote 2.10c, versión de cerca)
def _caja(nombre, x0, x1, y0, y1, z0, z1, col):
    """Caja de apoyo temporal para que la hiedra se pegue a la geometría real (poste, cabezal, alféizar, muro)."""
    import bmesh
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        v.co = Vector(((x0 + x1) / 2 + v.co.x * (x1 - x0), (y0 + y1) / 2 + v.co.y * (y1 - y0), (z0 + z1) / 2 + v.co.z * (z1 - z0)))
    me = bpy.data.meshes.new(nombre)
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(nombre, me)
    col.objects.link(ob)
    return ob


def hiedras_kit(Vt, col):
    """Las dos hiedras con kit/hiedra.py (la prueba aprobada), en los mismos lugares que la versión de lejos:
    · portón: sube por la cara de afuera del poste (x = X1 + 0.06), cruza el cabezal y cuelga adentro en 8 tiras de
      largos distintos detrás de las guías (el portón cerrado las tapa), como antes;
    · ventana del fondo: entra, se apoya en el alféizar y cae por el muro en 5 tiras.
    Tallos al paquete (se hornean con la paleta); tarjetas de las dos en UN material (follaje_hiedra, un atlas: una
    llamada de dibujo) y en UN objeto, sin hornear. Viento: «hiedra_porton» y «hiedra_ventana», solo lo que cuelga.
    Devuelve (tallos_porton, tallos_ventana, follaje)."""
    import hiedra as KH
    import pintado
    X1, ca = E.X1, E.CLARO_ALTO
    # Poste (y > 0) y cabezal del portón, como en cascaron.porton(); alféizar y muro de la ventana, como en cascaron.
    poste = _caja("_apoyo_poste", X1 - 0.14, X1 + 0.06, H, H + 0.2, 0.0, ca + 0.25, col)
    cabezal = _caja("_apoyo_cabezal", X1 - 0.14, X1 + 0.06, -H - 0.2, H + 0.2, ca, ca + 0.25, col)
    xv, zs = E.VENTANAS[2], E.V_ALFEIZAR
    alfeizar = _caja("_apoyo_alfeizar", xv - E.V_ANCHO / 2 - 0.05, xv + E.V_ANCHO / 2 + 0.05, Y - 0.13, Y, zs - 0.045, zs, col)
    muro = _caja("_apoyo_muro", xv - 0.9, xv + 0.9, Y, Y + 0.2, zs - 1.2, zs, col)
    fx = X1 + 0.06
    guia_p = [(fx, H + 0.12, 0.0), (fx, H + 0.08, 0.7), (fx, H + 0.14, 1.4), (fx, H + 0.1, 2.1), (X1 - 0.02, H + 0.1, ca + 0.25),
              (X1 - 0.05, H - 0.4, ca + 0.25), (X1 - 0.05, H - 1.1, ca + 0.25)]
    largos = [0.6, 1.0, 0.45, 1.15, 0.7, 0.38, 0.85, 0.5]
    colgar_p = [((X1 - 0.34, H - 0.05 - 0.16 * k, ca - 0.02), l) for k, l in enumerate(largos)]
    hp = KH.crecer_hiedra("hiedra_porton", [poste, cabezal], guia_p, colgar_p, semilla=21, col=col,
                          img_ruta=os.path.join(AQUI, ".viento", "atlas_hiedra.png"), pegar_colgantes=False,
                          paso_tallo=0.07)                # presupuesto del paquete Entrada (< 25 k)
    guia_v = [(xv + 0.58, Y - 0.04, zs + 0.01), (xv + 0.38, Y - 0.08, zs + 0.01), (xv + 0.15, Y - 0.06, zs + 0.01)]
    colgar_v = [((xv + dx, Y - 0.13, zs - 0.045), l) for dx, l in ((0.2, 0.32), (0.3, 0.5), (0.4, 0.26), (0.5, 0.42), (0.58, 0.22))]
    hv = KH.crecer_hiedra("hiedra_ventana", [alfeizar, muro], guia_v, colgar_v, semilla=31, col=col, ramas=1)
    for o in (poste, cabezal, alfeizar, muro):
        bpy.data.objects.remove(o, do_unlink=True)
    mat = hp["follaje"].active_material
    mat.name = "follaje_hiedra"
    pintado.apagar_ambiente([mat])
    viejo = hv["follaje"].active_material
    hv["follaje"].data.materials[0] = mat                 # las dos con el mismo atlas (misma distribución de celdas)
    bpy.data.materials.remove(viejo)

    def peso_p(co):                                       # solo las tiras que cuelgan adentro, bajo el cabezal
        return min(1.0, (ca - 0.02 - co.z) / 1.05) if co.x < X1 - 0.16 and co.z < ca else 0.0

    def peso_v(co):                                       # lo que cae del alféizar
        return min(1.0, (zs - 0.045 - co.z) / 0.5) if co.z < zs - 0.045 else 0.0

    piv_p = lambda co: Vector((co.x, co.y, ca - 0.02))
    piv_v = lambda co: Vector((co.x, co.y, zs - 0.045))
    for t, (pz, pv, pieza) in ((hp, (peso_p, piv_p, "hiedra_porton")), (hv, (peso_v, piv_v, "hiedra_ventana"))):
        Vt.adoptar(t["tallos"], pieza, pz, pv)
        Vt.adoptar(t["follaje"], pieza, pz, pv, por_cara=True, marcar=False)
    follaje = comun.unir([hp["follaje"], hv["follaje"]], "follaje_entrada")
    return hp["tallos"], hv["tallos"], follaje


def maceta_piso(P, Vt, detalle):
    x, y = E.MACETA_PISO
    n = 20 if detalle else 12
    P.tronco((x, y, 0), 0.15, 0.2, 0.34, n, "terracota", tapa1=False)
    P.tronco((x, y, 0.3), 0.21, 0.21, 0.06, n, "barro_oscuro", tapa0=False)
    P.tronco((x, y, 0.33), 0.19, 0.19, 0.002, n, "tierra", tapa0=False)
    piv = (x, y, 0.34)
    Q = Vt.elemento("planta_piso", piv, largo=0.6)
    rnd = random.Random(51)
    for k in range(5 if detalle else 4):
        a = 2 * pi * k / 5 + rnd.uniform(-0.3, 0.3)
        r = 0.1 + 0.06 * (k % 2)
        c = (x + r * cos(a), y + r * sin(a), 0.48 + 0.12 * (k % 3))
        Q.viga(piv, c, 0.012, 0.012, "hiedra")
        V.mancha(Q, c, rnd.uniform(0.12, 0.17), "hoja" if k % 2 else "hoja_oscura", sub=2 if detalle else 1,
                 aplastar=(1.1, 1.1, 0.75), semilla=500 + k)


def maceta_colgante(P, Vt, detalle):
    x, y, z = E.MACETA_COLGANTE
    gancho = Vector((x, y, E.Z_TIRANTE - 0.08))
    Q = Vt.elemento("maceta_colgante", gancho, largo=1.25)
    D.gancho_j(P, (x, y, E.Z_TIRANTE - 0.06), "acero_gastado") if detalle else None
    n = 16 if detalle else 10
    for k in range(3):                                                            # macramé
        a = 2 * pi * k / 3
        V.tubo(Q, [gancho, (x + 0.06 * cos(a), y + 0.06 * sin(a), z + 0.4), (x + 0.12 * cos(a), y + 0.12 * sin(a), z + 0.15)],
               0.004, "cuerda", lados=4)
    Q.tronco((x, y, z), 0.09, 0.125, 0.16, n, "terracota", tapa1=False)
    Q.tronco((x, y, z + 0.155), 0.115, 0.115, 0.002, n, "tierra", tapa0=False)
    rnd = random.Random(61)
    for k in range(5 if detalle else 3):                                          # matas en el borde
        a = 2 * pi * k / 5
        V.mancha(Q, (x + 0.09 * cos(a), y + 0.09 * sin(a), z + 0.19), 0.07, "hiedra_clara" if k % 2 else "hiedra",
                 sub=1, aplastar=(1.0, 1.0, 0.7), semilla=600 + k)
    for k in range(4 if detalle else 2):                                          # ramas que caen
        a = 2 * pi * k / 4 + 0.4
        top = Vector((x + 0.12 * cos(a), y + 0.12 * sin(a), z + 0.15))
        largo = rnd.uniform(0.35, 0.6)
        pts = [top + Vector((0.05 * t * cos(a), 0.05 * t * sin(a), -largo * t)) for t in [i / 5 for i in range(6)]]
        V.tubo(Q, pts, 0.005, "hiedra", lados=4)
        for j in range(2):
            V.mancha(Q, pts[2 + 2 * j], 0.045, "hiedra" if j else "hiedra_clara", sub=1, semilla=620 + 10 * k + j)


def hojas(Vt):
    """Hojas secas que entraron con el viento: elipses curvas, pivote en el pecíolo."""
    rnd = random.Random(71)
    for k in range(14):
        x, y = rnd.uniform(3.7, 5.0), rnd.uniform(-1.9, 1.9)
        a = rnd.uniform(0, 2 * pi)
        d = Vector((cos(a), sin(a), 0))
        base = Vector((x, y, 0.004))
        Q = Vt.elemento("hojas", base, largo=0.09)
        T = comun.Pieza()
        T.esfera((0.045, 0, 0), 0.045, "hoja_seca" if k % 3 else "hoja_seca_oscura", seg=6, anillos=3,
                 escala=(1.0, 0.5, 0.12))
        for v in T.bm.verts:                                                      # curva: las puntas se levantan
            v.co.z += 0.9 * (v.co.x - 0.045) ** 2 + 0.006
        comun.incrustar(Q, T, Matrix.Translation(base) @ Matrix.Rotation(a, 4, "Z"))


def construir(col, detalle=False):
    P = comun.Pieza()
    Vt = V.Viento(PIEZAS_VIENTO, semilla=5)
    bici(P, detalle)
    escoba(P, detalle)
    cubeta(P, detalle)
    calendario(P, detalle)
    tapete(P, detalle)
    extra, follaje = [], []
    if detalle:                       # cerca: hiedras del kit (lote 2.10c); sus tarjetas cuelgan del nodo viento_entrada
        tp, tv, fol = hiedras_kit(Vt, col)
        extra, follaje = [tp, tv], [fol]
    else:                             # lejos (paquete de solo paleta): las hiedras simples de siempre
        hiedra_porton(P, Vt, detalle)
        hiedra_ventana(P, Vt, detalle)
    maceta_piso(P, Vt, detalle)
    maceta_colgante(P, Vt, detalle)
    if detalle:
        hojas(Vt)
    return {"fijo": [P.objeto("Entrada_cosas", col)], "viento": Vt.objetos(col, "viento_ent") + extra,
            "follaje": follaje, "piezas": Vt.json()}


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = comun.correr("Taller_entrada", lambda col: {k: v for k, v in construir(col, detalle=True).items()
                                                             if k != "piezas"})
