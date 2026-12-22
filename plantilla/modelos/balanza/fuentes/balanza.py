"""Balanza granataria de triple brazo (modelo de referencia: OHAUS Triple Beam 750-S0), en NPR del taller.

Datos reales (../datos.json): capacidad 610 g, legibilidad 0.1 g; brazo delantero 0–10 g en 0.1 g (sin muescas),
central 0–500 g en muescas de 100 g, trasero 0–100 g en muescas de 10 g; platillo de acero inoxidable Ø 152 mm;
451 mm de largo y 161 mm de alto. Las tres escalas miden 180 mm (estimado). Sin la marca del fabricante: lleva el logo
«amoxtli» de la familia al frente, cantos gastados y seis tornillos a la vista (estándar §14).

Mundo: Z arriba, usuario en −Y, X a lo largo (platillo a la izquierda, fiel a la derecha), base en z = 0.
Partes `balanza_*` con el pivote en el eje de su movimiento (ver ../movimientos.md).

    blender -b --factory-startup -P balanza.py            (renders en ../capturas/ + balanza.glb sin comprimir)
    bash exportar.sh                                      (lo anterior + gltfpack)
"""
import math
import os
import random
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import comun_c as c  # noqa: E402

import bmesh  # noqa: E402
import bpy  # noqa: E402
from mathutils import Matrix, Vector  # noqa: E402

formas = c.formas
CARPETA = os.path.dirname(AQUI)
CAPTURAS = os.path.join(CARPETA, "capturas")
# niveles de Tlahcuilo (docs/tlahcuilo.md §3), del mismo esqueleto: NIVEL=ligera|alta|deluxe → -- <salida.glb> <trabajo.blend>
# (exportar-niveles.sh). Sin NIVEL: el balanza.glb de la página, como siempre.
NIVEL = os.environ.get("NIVEL", "")
ARGS = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
REDONDEO = {"ligera": 0.6, "deluxe": 1.6}.get(NIVEL, 1.0)


def torneado(nombre, perfil, lados, *a, **k):
    """c.torneado con los lados del nivel (las piezas de pocos lados, como la tuerca hexagonal, no cambian)."""
    return c.torneado(nombre, perfil, lados if lados < 16 else round(lados * REDONDEO), *a, **k)


c.iniciar()
M = c.M
M["surco"] = c.plano("surco_revolver", "34363D")
M["iman"] = c.toon("iman_oscuro", "4A4D55", papel=0.0)
M["aluminio"] = c.toon("aluminio_mate", "E9E7E0", papel=0.15)       # brazos: aluminio mate claro (la escala se lee desde cualquier ángulo)
# moleteado como en el microscopio (docs/tlahcuilo.md, «Moleteado»): caras planas y crestas un tono más claro
M["negro_moleteado"] = c.toon("negro_mate_moleteado", "8D919B", papel=0.6, sombra=0.62, luz=1.45, borde=0.35)
M["negro_moleteado"]["cv_moleteado"] = 1
M["vidrio"] = c.vidrio("vidrio_reloj", "DDEEF5", 0.22)
M["sal"] = c.toon("sal", "F4F3EE", papel=0.5)
M["etiqueta"] = c.toon("etiqueta_papel", "FBF8EF", papel=0.3)
M["madera"] = c.toon("mango_madera", "B9824F", papel=0.4)
M["tapa"] = c.toon("tapa_frasco", "2F5D8A", papel=0.3)
if NIVEL:   # colores de la ficha (docs/fidelidad/balanza-deluxe.md, «Colores»); balanza.glb de la página guarda los suyos
    M["arena"] = c.toon("gris_cuerpo", "C6C8C9", papel=0.35)                 # base y torre gris claro
    M["arena_gastado"] = c.toon("gris_cuerpo_gastado", "E0E1E1", papel=0.25)
    M["metal"] = c.toon("bastidor_oscuro", "3F4249", papel=0.5, sombra=0.62, luz=1.45, borde=0.35)   # bastidor y fiel
    M["grabado_crema"] = c.plano("grabado_gris_oscuro", "55585F")            # «amoxtli» que se lea sobre el gris
    # metal en bandas neutras (docs/tlahcuilo.md, «Para A»): sin bandas salía lavanda y con el brillo del sol como mancha
    # blanca. Las del cromo y el acero son las del microscopio; las del platillo, gris medio en todos los ángulos
    M["inox"] = c.metal("acero_inox", 0.8, "DBDBD8")
    for clave, pos, gris in (("inox", [0.0, 0.42, 0.52, 0.62, 0.80], [0.40, 0.32, 0.74, 0.56, 0.66]),
                             ("cromo", [0.0, 0.40, 0.50, 0.56, 0.66, 0.76, 0.88], [0.30, 0.10, 1.00, 0.22, 0.90, 0.35, 0.80]),
                             ("acero", [0.0, 0.42, 0.51, 0.58, 0.70, 0.82], [0.32, 0.14, 0.95, 0.28, 0.80, 0.45])):
        M[clave]["cv_bandas_pos"], M[clave]["cv_bandas_gris"] = pos, gris
    # las crestas de la perilla, metal con las bandas del acero (como en el microscopio): así contrastan sin tinta
    M["negro_moleteado"]["cv_tipo"] = "metal"
    M["negro_moleteado"]["cv_bandas_pos"], M["negro_moleteado"]["cv_bandas_gris"] = pos, gris
    # sal: sólido blanco, con cristales de caras planas (cv_moleteado: facetado y sin tinta); el vidrio del frasco, casi
    # sin color (el azulado la hacía ver como agua)
    M["sal"] = c.toon("sal", "FAF9F5", papel=0.3)
    M["sal"]["cv_temblor"] = 0.015
    M["sal_grano"] = c.toon("sal_grano", "ECEBE7", papel=0.0)
    M["sal_grano"]["cv_moleteado"] = 1
    M["vidrio_frasco"] = c.vidrio("vidrio_frasco", "F4F8F6", 0.2)
    M["vidrio_frasco"]["cv_opacidad"] = 0.2

# ---------------------------------------------------------------- medidas
Z0 = 0.108                    # eje del brazo
XF = -0.065                   # fulcro (cuchilla central)
XC = -0.140                   # cuchilla de carga = centro del platillo (brazo de carga 75 mm)
XS0, LS = -0.030, 0.180       # cero de las escalas y su largo (las tres iguales)
XI, XD = -0.046, 0.1655       # placas izquierda y derecha del bastidor de los brazos
T_B, H_B = 0.003, 0.014       # grosor y alto de cada brazo
INCL = math.radians(-20)      # los brazos se recuestan hacia atrás: la escala mira al frente y arriba
ROT_B = Matrix.Rotation(INCL, 4, "X")
BRAZOS = {                    # clave: (y, z del centro, máximo en g, pasos, cada cuántos pasos va número, muescas)
    "10g": (-0.020, Z0 - 0.008, 10, 100, 10, False),
    "500g": (-0.002, Z0 + 0.002, 500, 5, 1, True),
    "100g": (0.016, Z0 + 0.012, 100, 10, 1, True),
}
PIVOTE_BRAZO = Vector((XF, 0, Z0 - 0.010))          # filo de la cuchilla central
R_PLATILLO = 0.076                                   # Ø 152 mm (dato)
Z_PLATO = 0.1552


def marco_brazo(clave):
    y, z = BRAZOS[clave][:2]
    return Matrix.Translation((0, y, z)) @ ROT_B


def prisma_xz(nombre, pts, y0, y1, mat, suave=False):
    """Prisma de un polígono (x, z) entre y0 y y1 (placas, brazos con muescas, cuchillas)."""
    bm = bmesh.new()
    a = [bm.verts.new((x, y0, z)) for x, z in pts]
    b = [bm.verts.new((x, y1, z)) for x, z in pts]
    n = len(pts)
    bm.faces.new(a)
    bm.faces.new(list(reversed(b)))
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((a[i], b[i], b[j], a[j]))
    return c.malla(nombre, bm, mat, suave=suave)


def cil(nombre, r, p0, p1, mat, lados=20, b=0.0):
    """Cilindro de p0 a p1 (con bisel opcional en las dos tapas)."""
    p0, p1 = Vector(p0), Vector(p1)
    L = (p1 - p0).length
    perfil = [(r - b, 0.0), (r, b), (r, L - b), (r - b, L)] if b else [(r, 0.0), (r, L)]
    return torneado(nombre, perfil, lados, mat, marco=c.hacia(p1 - p0, p0))


# ---------------------------------------------------------------- base, torre del fulcro, poste del fiel
def hacer_base():
    # base como la real (fidelidad.md): marco abierto y angosto, no un bloque. Dos rieles de 11 mm a los lados con el
    # hueco en medio (se ve la mesa), travesaños bajo la torre y bajo el poste del fiel, y el plato redondo bajo el
    # platillo. Rieles de 20 mm de alto y hueco de 48 mm (desde la cámara de la página se ve la mesa); 70 mm de ancho
    # (antes 80, macizo); el largo total sigue en 451 mm (dato).
    perfil = [(0.003, 0.0), (0.0, 0.004), (0.0, 0.015), (0.002, 0.018), (0.004, 0.020)]
    XR0, XR1, YR, WR = XC, 0.2255, 0.0295, 0.011
    rieles = [c.losa(f"base_riel_{k}", XR1 - XR0, WR, 0.004, perfil, M["arena"], c=((XR0 + XR1) / 2, s * YR))
              for k, s in enumerate((-1, 1))]
    trav = [c.losa(f"base_travesano_{k}", ancho, 2 * YR, 0.004, perfil, M["arena"], c=(x, 0))
            for k, (x, ancho) in enumerate(((XF, 0.030), (0.2105, 0.030)))]
    pad = torneado("base_plato", [(0.044, 0.0), (0.048, 0.004), (0.048, 0.024), (0.045, 0.029), (0.040, 0.032)], 56, M["arena"])
    pad.location = (XC, 0, 0)
    largo = c.unir([*rieles, *trav], "base_marco")
    # torre del fulcro: bloque + dos horquillas con el cojinete arriba (la cuchilla descansa a 0.2 mm)
    torre = c.caja("torre", (0.020, 0.025, 0.065), (XF, 0, 0.0525), M["arena"], bisel=0.16)
    horq = [c.caja(f"horquilla_{s}", (0.012, 0.0065, 0.0138), (XF, s * 0.00925, 0.0909), M["acero"], bisel=0.18) for s in (-1, 1)]
    # guía de la varilla del soporte del platillo (anillo en la base)
    guia = torneado("guia_varilla", [(0.0045, 0.031), (0.0085, 0.031), (0.0085, 0.044), (0.0075, 0.046), (0.0045, 0.046),
                                       (0.0045, 0.031)], 28, M["arena"], abajo=False, arriba=False)
    guia.location = (XC, 0, 0)
    # poste del fiel: U abierta hacia la izquierda; en la ranura entra la aleta del amortiguador
    frente = c.caja("poste_frente", (0.027, 0.016, 0.121), (0.2105, -0.016, 0.0805), M["arena"], bisel=0.18)
    atras = c.caja("poste_atras", (0.027, 0.016, 0.121), (0.2105, 0.016, 0.0805), M["arena"], bisel=0.18)
    puente = c.caja("poste_puente", (0.010, 0.020, 0.119), (0.219, 0, 0.0795), M["arena"], bisel=0.1)
    # topes del fiel (dos pernos en la cara del poste): limitan el giro del brazo a ±1.3°
    topes = [cil(f"tope_{k}", 0.001, (0.2005, -0.0235, Z0 + s * 0.0085), (0.2005, -0.0305, Z0 + s * 0.0085), M["acero"], 10)
             for k, s in enumerate((-1, 1))]
    # leyenda impresa (capacidad y legibilidad reales), sin marca
    ley = c.grabado("leyenda", "610 g  ×  0.1 g", 0.0062, Matrix.Translation((0.060, -0.03512, 0.0098)) @ c.FRENTE, M["grabado_negro"])
    # §14: tornillos a la vista (arriba de la base y al frente de la torre) y logo al frente
    tor = []
    for k, (x, y) in enumerate(((0.170, -0.0295), (0.170, 0.0295), (-0.040, -0.0295), (-0.040, 0.0295))):
        tor += c.tornillo(f"tornillo_base_{k}", (x, y, 0.0200), (0, 0, 1), r=0.0021, giro=35 * k)
    for k, z in enumerate((0.040, 0.074)):
        tor += c.tornillo(f"tornillo_torre_{k}", (XF, -0.0125, z), (0, -1, 0), r=0.0017, giro=20 + 50 * k)
    marca = c.logo(None, 0.0068, Matrix.Translation((-0.020, -0.03512, 0.0098)) @ c.FRENTE)
    base = c.unir([largo, pad, torre, *horq, guia, frente, atras, puente, *topes, ley, *tor, marca], "balanza_base")
    print("GASTADO base", c.gastar(base, "arena", "arena_gastado"))
    c.parte(base, "balanza_base", 0.0014)

    # marca de cero: placa blanca impresa en la cara del poste, junto a la punta del fiel
    y = -0.0239
    placa = c.caja("placa_cero", (0.014, 0.0009, 0.032), (0.2155, y - 0.00045, Z0), M["grabado_blanco"], bisel=0)
    yq = y - 0.0009 - 0.0001
    rayas = []
    for dz, largo_r, alto in ((0.0, 0.0085, 0.0007), (0.003, 0.004, 0.0004), (-0.003, 0.004, 0.0004), (0.006, 0.004, 0.0004),
                              (-0.006, 0.004, 0.0004)):
        x0, x1, z0, z1 = 0.2087, 0.2087 + largo_r, Z0 + dz - alto / 2, Z0 + dz + alto / 2
        rayas.append(((x0, yq, z0), (x1, yq, z0), (x1, yq, z1), (x0, yq, z1)))
    rayas = c.cuadros("rayas_cero", rayas, M["grabado_negro"])
    cero = c.grabado("txt_cero", "0", 0.0048, Matrix.Translation((0.2198, yq, Z0)) @ c.FRENTE, M["grabado_negro"])
    esc = c.unir([placa, rayas, cero], "balanza_escala_cero")
    c.parte(esc, "balanza_escala_cero", None, piv=(0.2087, yq, Z0))

    # amortiguador magnético: dos imanes en las caras interiores de la ranura (la aleta del brazo pasa en medio)
    im = [cil(f"iman_{k}", 0.0085, (0.2045, s * 0.0082, Z0), (0.2045, s * 0.0048, Z0), M["iman"], 24, b=0.0006) for k, s in enumerate((-1, 1))]
    am = c.unir(im, "balanza_amortiguador")
    c.parte(am, "balanza_amortiguador", 0.0005, piv=(0.2045, 0, Z0))
    for n in ("balanza_escala_cero", "balanza_amortiguador"):
        c.colgar_de(c.PARTES[n], base)


# ---------------------------------------------------------------- brazos (bastidor que gira sobre la cuchilla)
def brazo_graduado(clave):
    """Un brazo en su marco local (x a lo largo, y grosor, z alto; centro en y = z = 0): barra con muescas arriba,
    rayas y números impresos en la cara del frente."""
    _, _, maximo, pasos, cada, muescas = BRAZOS[clave]
    paso = LS / pasos
    h = H_B / 2
    pts = [(XI, -h), (XD, -h), (XD, h)]
    if muescas:
        for k in reversed(range(pasos + 1)):
            x = XS0 + k * paso
            pts += [(x + 0.0012, h), (x, h - 0.0015), (x - 0.0012, h)]
    pts.append((XI, h))
    barra = prisma_xz("barra_" + clave, pts, -T_B / 2, T_B / 2, M["aluminio"])
    yq = -T_B / 2 - 0.00012
    quads = []
    for k in range(pasos + 1):
        x = XS0 + k * paso
        if pasos == 100:
            L, a = (0.0040, 0.00016) if k % 10 == 0 else (0.0030, 0.00013) if k % 5 == 0 else (0.0020, 0.00011)
        else:
            L, a = 0.0040, 0.00028
        quads.append(((x - a, yq, 0.0015 - L), (x + a, yq, 0.0015 - L), (x + a, yq, 0.0015), (x - a, yq, 0.0015)))
    obs = [barra, c.cuadros("rayas_" + clave, quads, M["grabado_negro"])]
    alto = 0.0032 if pasos == 100 else 0.0036 if pasos == 5 else 0.0031
    for k in range(0, pasos + 1, cada):
        n = round(maximo * k / pasos)
        obs.append(c.grabado(f"n_{clave}_{n}", str(n), alto, Matrix.Translation((XS0 + k * paso, yq, -0.0046)) @ c.FRENTE,
                             M["grabado_negro"]))
    obs.append(c.grabado("g_" + clave, "g", alto, Matrix.Translation((XS0 + LS + 0.0085, yq, -0.0046)) @ c.FRENTE, M["grabado_negro"]))
    for o in obs:
        o.matrix_world = marco_brazo(clave)
    return obs


def hacer_brazo():
    obs = []
    for clave in BRAZOS:
        obs += brazo_graduado(clave)
    # placas del bastidor (unen los tres brazos), brazo de carga hacia el platillo y aleta del amortiguador
    obs.append(c.caja("placa_izq", (0.004, 0.046, 0.034), (XI, -0.002, Z0 + 0.002), M["metal"], bisel=0.2))
    obs.append(c.caja("placa_der", (0.004, 0.050, 0.034), (XD, -0.004, Z0 + 0.002), M["metal"], bisel=0.2))
    obs.append(c.caja("brazo_carga", (0.122, 0.008, 0.012), (-0.107, 0, Z0), M["metal"], bisel=0.18))
    obs.append(prisma_xz("aleta", [(XD, Z0 - 0.011), (0.211, Z0 - 0.011), (0.211, Z0 + 0.011), (XD, Z0 + 0.011)], -0.001, 0.001, M["metal"]))
    # cuchillas: la central (filo hacia abajo, descansa en las horquillas) y la de carga (filo hacia arriba)
    obs.append(prisma_xz("cuchilla_fulcro", [(XF - 0.003, Z0 - 0.0055), (XF, Z0 - 0.010), (XF + 0.003, Z0 - 0.0055)], -0.0115, 0.0115, M["acero"]))
    obs.append(prisma_xz("cuchilla_carga", [(XC - 0.003, Z0 + 0.0055), (XC + 0.003, Z0 + 0.0055), (XC, Z0 + 0.010)], -0.0068, 0.0068, M["acero"]))
    # pivotes de las pesas adicionales (a 254 mm del fulcro) y rosca de la perilla de cero
    obs.append(cil("pivote_pesas", 0.0012, (0.189, -0.0045, Z0 - 0.007), (0.189, 0.0045, Z0 - 0.007), M["acero"], 10))
    obs.append(cil("rosca_cero", 0.0016, (-0.1675, 0, Z0), (-0.197, 0, Z0), M["acero"], 12))
    obs.append(cil("rosca_tuerca", 0.0034, (-0.197, 0, Z0), (-0.1995, 0, Z0), M["acero"], 6))
    br = c.unir(obs, "balanza_brazo")
    c.parte(br, "balanza_brazo", 0.0008, piv=PIVOTE_BRAZO)

    # fiel: aguja al frente del poste, con la punta coral (el único acento de color: ahí se mira)
    y0, y1 = -0.0285, -0.0265
    cuerpo = prisma_xz("fiel_cuerpo", [(XD + 0.0022, Z0 - 0.0016), (0.1985, Z0 - 0.00125), (0.1985, Z0 + 0.00125), (XD + 0.0022, Z0 + 0.0016)],
                       y0, y1, M["metal"])
    punta = prisma_xz("fiel_punta", [(0.1985, Z0 - 0.00125), (0.2065, Z0), (0.1985, Z0 + 0.00125)], y0 - 0.0001, y1 + 0.0001, M["coral"])
    fiel = c.unir([cuerpo, punta], "balanza_fiel")
    c.parte(fiel, "balanza_fiel", 0.0005, piv=(0.2065, -0.0275, Z0))
    c.colgar_de(fiel, br)


# ---------------------------------------------------------------- pesas corredizas (jinetillos)
def jinete(clave, ancho, t_frente, t_atras, z_atras):
    """U invertida que monta el brazo: mejilla delantera corta (deja ver la escala) con flecha índice, puente arriba
    y mejilla trasera pesada. En los brazos con muescas lleva una cuña que se asienta en la muesca.
    Origen: sobre el canto de arriba del brazo, en la línea que se lee."""
    yi = T_B / 2 + 0.0003
    z_frente, z_puente = 0.0022, H_B / 2 + 0.0003
    z_arriba = z_puente + 0.0032
    pts = [(-yi - t_frente, z_frente), (-yi, z_frente), (-yi, z_puente), (yi, z_puente), (yi, z_atras), (yi + t_atras, z_atras),
           (yi + t_atras, z_arriba), (-yi - t_frente, z_arriba)]
    ob = formas.prisma_gordito("jinete_" + clave, pts, -ancho / 2, ancho / 2, M["cromo"], bisel=0)
    ob.data.transform(Matrix(((0, 0, 1, 0), (1, 0, 0, 0), (0, 1, 0, 0), (0, 0, 0, 1))))     # (y, z, x) → (x, y, z)
    formas.biselar(ob, 0.0007, 2)
    obs = [ob]
    if BRAZOS[clave][5]:
        obs.append(prisma_xz("cuna_" + clave, [(-0.0007, z_puente + 0.0004), (0.0, H_B / 2 - 0.0011), (0.0007, z_puente + 0.0004)],
                             -T_B / 2, T_B / 2, M["cromo"]))
    # placa índice impresa en la mejilla delantera (blanca, con la flecha negra que apunta a la raya que se lee):
    # lo impreso se lee desde cualquier ángulo aunque la pesa sea de metal pulido
    yq = -yi - t_frente - 0.00012
    a = min(0.0024, ancho * 0.2)
    mx = ancho / 2 - 0.0011
    obs.append(c.cuadros("placa_" + clave, [((-mx, yq, z_frente + 0.0007), (mx, yq, z_frente + 0.0007), (mx, yq, z_arriba - 0.0010),
                                             (-mx, yq, z_arriba - 0.0010))], M["grabado_blanco"]))
    yq -= 0.00008
    obs.append(c.cuadros("flecha_" + clave, [((0, yq, z_frente + 0.0010), (a, yq, z_frente + 0.0036), (0, yq, z_frente + 0.0036), (-a, yq, z_frente + 0.0036)),
                                             ((-0.00025, yq, z_frente + 0.0036), (0.00025, yq, z_frente + 0.0036),
                                              (0.00025, yq, z_arriba - 0.0016), (-0.00025, yq, z_arriba - 0.0016))], M["grabado_negro"]))
    for o in obs:
        o.matrix_world = marco_brazo(clave) @ Matrix.Translation((XS0, 0, 0))
    nombre = "balanza_jinete_" + clave
    j = c.unir(obs, nombre)
    c.parte(j, nombre, 0.0007, piv=marco_brazo(clave) @ Vector((XS0, 0, H_B / 2)))
    c.colgar_de(j, c.PARTES["balanza_brazo"])
    return j


def hacer_jinetes():
    jinete("500g", 0.021, 0.0026, 0.0062, -0.0105)
    jinete("100g", 0.014, 0.0024, 0.0042, -0.0085)
    jinete("10g", 0.010, 0.0022, 0.0026, -0.0040)


# ---------------------------------------------------------------- perilla de ajuste a cero
def hacer_perilla_cero():
    L, ri, ro, b = 0.008, 0.0020, 0.0078, 0.0012
    perfil = [(ri, 0.0), (ro - b, 0.0), (ro, b), (ro, L - b), (ro - b, L), (ri, L), (ri, 0.0)]
    marco = c.hacia((1, 0, 0), (-0.187, 0, Z0))
    if NIVEL == "deluxe":                                 # moleteado de verdad: 40 crestas (cv_moleteado: caras planas)
        partes = c.perilla("perilla_cero", ro, L, 40, marco, M["negro"])
        partes[0].data.materials[0] = M["negro_moleteado"]
        p = c.unir(partes, "balanza_tornillo_cero")
        c.parte(p, "balanza_tornillo_cero", 0.0006, piv=(-0.183, 0, Z0))
        c.colgar_de(p, c.PARTES["balanza_brazo"])
        return
    an = torneado("perilla_cero", perfil, 36, M["negro"], abajo=False, arriba=False, marco=marco)
    estrias = []
    for k in range(24):                                   # moleteado dibujado (silueta lisa)
        a = 2 * math.pi * (k + 0.5) / 24
        d = Vector((math.cos(a), math.sin(a), 0))
        o = c.tubo(f"estria_{k}", [d * (ro + 0.00005) + Vector((0, 0, b + 0.0003)), d * (ro + 0.00005) + Vector((0, 0, L - b - 0.0003))],
                   0.00022, M["negro_moleteado" if NIVEL else "surco"], lados=4, tapa=False)
        o.matrix_world = marco
        estrias.append(o)
    p = c.unir([an] + estrias, "balanza_tornillo_cero")
    c.parte(p, "balanza_tornillo_cero", 0.0006, piv=(-0.183, 0, Z0))
    c.colgar_de(p, c.PARTES["balanza_brazo"])


# ---------------------------------------------------------------- soporte del platillo y platillo
def hacer_platillo():
    obs = [c.caja(f"mejilla_{s}", (0.020, 0.003, 0.1500 - (Z0 - 0.016)), (XC, s * 0.009, (0.1500 + Z0 - 0.016) / 2), M["acero"], bisel=0.25)
           for s in (-1, 1)]
    obs.append(c.caja("cojinete_carga", (0.008, 0.019, 0.004), (XC, 0, Z0 + 0.0122), M["acero"], bisel=0.2))
    obs.append(c.caja("travesano", (0.020, 0.021, 0.004), (XC, 0, Z0 - 0.014), M["acero"], bisel=0.2))
    obs.append(cil("varilla", 0.003, (XC, 0, Z0 - 0.0155), (XC, 0, 0.0400), M["acero"], 14))
    obs.append(torneado("cabeza", [(0.012, 0.1440), (0.026, 0.1490), (0.029, 0.1510), (0.029, 0.1538), (0.0275, 0.1550), (0.0, 0.1550)],
                          40, M["acero"], abajo=True, arriba=False, marco=Matrix.Translation((XC, 0, 0))))
    sop = c.unir(obs, "balanza_soporte_platillo")
    c.parte(sop, "balanza_soporte_platillo", 0.0008, piv=(XC, 0, Z0 + 0.010))

    z, R = Z_PLATO, R_PLATILLO
    plato = torneado("platillo", [(0.0, z), (R - 0.0018, z), (R - 0.0004, z + 0.0010), (R, z + 0.0026), (R, z + 0.0048),
                                    (R - 0.0008, z + 0.0058), (R - 0.0022, z + 0.0052), (R - 0.0040, z + 0.0032), (R - 0.0075, z + 0.0026),
                                    (0.0, z + 0.0026)], 72, M["inox"], abajo=False, arriba=False, marco=Matrix.Translation((XC, 0, 0)))
    pl = c.unir([plato], "balanza_platillo")
    c.parte(pl, "balanza_platillo", 0.0010, piv=(XC, 0, z + 0.0026))
    c.colgar_de(pl, sop)


# ---------------------------------------------------------------- en la mesa (solo en los niveles): lo del gesto de pesar
R_SAL, Z_SAL = 0.0216, 0.0495                        # radio de la sal y altura media de su superficie (arriba de la etiqueta)


def alto_sal(x, y):
    """Superficie de la sal: montón disparejo, no el espejo plano de un líquido."""
    r = math.hypot(x, y) / R_SAL
    return Z_SAL + 0.0030 * (1 - r * r) + 0.0011 * math.sin(310 * x + 1.0) * math.cos(270 * y) - 0.0016 * r * x / R_SAL


def hacer_sal(m):
    lados, anillos = round(40 * REDONDEO), 6
    def anillo(r, z=None):
        ps = [(r * math.cos(2 * math.pi * k / lados), r * math.sin(2 * math.pi * k / lados)) for k in range(lados)]
        return [m @ Vector((x, y, alto_sal(x, y) if z is None else z)) for x, y in ps]
    bm = bmesh.new()
    c.loft(bm, [anillo(R_SAL, 0.0034)] + [anillo(R_SAL * (anillos - k) / anillos) for k in range(anillos)], tapa0=True, tapa1=True)
    monton = c.malla("frasco_sal", bm, M["sal"])
    # cristales cúbicos medio hundidos: en la superficie y en la pared, donde no la tapa la etiqueta
    azar, bm = random.Random(7), bmesh.new()
    n = {"ligera": 110, "alta": 220}.get(NIVEL, 420)
    for k in range(n):
        a, lado = azar.uniform(0, 2 * math.pi), azar.uniform(0.0006, 0.0011)
        if k % 2:
            r = (R_SAL - 0.0008) * math.sqrt(azar.random())
            p = Vector((r * math.cos(a), r * math.sin(a), 0))
            p.z = alto_sal(p.x, p.y) + lado * 0.15
        else:
            p = Vector((R_SAL * math.cos(a), R_SAL * math.sin(a), azar.choice((azar.uniform(0.004, 0.009), azar.uniform(0.0452, 0.0465)))))
        giro = Matrix.Rotation(azar.uniform(0, 3), 4, "X") @ Matrix.Rotation(azar.uniform(0, 3), 4, "Z")
        bmesh.ops.create_cube(bm, size=lado, matrix=m @ Matrix.Translation(p) @ giro)
    return [monton, c.malla("frasco_granos", bm, M["sal_grano"], suave=False)]


def rosca(nombre, r, z0, vueltas, m, mat, sale=1):
    """Filete de rosca (paso 3 mm): sale = 1 hacia afuera (boca del frasco), −1 hacia adentro (tapa)."""
    n = round(28 * REDONDEO * vueltas)
    ruta = [m @ Vector((r * math.cos(a), r * math.sin(a), z0 + 0.003 * a / (2 * math.pi)))
            for a in (2 * math.pi * vueltas * k / n for k in range(n + 1))]
    return c.barrido(nombre, ruta, [(-0.0002 * sale, -0.0006), (0.0007 * sale, 0.0), (-0.0002 * sale, 0.0006)], mat)


def hacer_mesa():
    """Vidrio de reloj, espátula y frasco de sal de «Separar mezclas» (docs/fidelidad/balanza-deluxe.md), al frente.
    Cada uno es una parte con su pivote en la mesa (z = 0, donde apoya la base); la tapa del frasco, hija del frasco."""
    # vidrio de reloj Ø 75 mm, 8 mm de flecha y 1.2 mm de grueso, apoyado en su centro
    rs, r = 0.0919, 0.0375
    zb = [(r * k / 10, rs - math.sqrt(rs * rs - (r * k / 10) ** 2)) for k in range(11)]
    perfil = zb + [(x, z + 0.0012) for x, z in reversed(zb)]
    v = torneado("vidrio_reloj", perfil, 48, M["vidrio"], abajo=False, arriba=False, marco=Matrix.Translation((-0.060, -0.115, 0)))
    c.parte(c.unir([v], "balanza_vidrio_reloj"), "balanza_vidrio_reloj", 0.0006, piv=(-0.060, -0.115, 0))

    # espátula: hoja de acero de 10 × 0.8 mm que se dobla hacia el mango; la punta y el mango apoyan en la mesa
    seccion = [(-0.005, -0.0004), (0.005, -0.0004), (0.005, 0.0004), (-0.005, 0.0004)]
    hoja = c.barrido("espatula_hoja", [Vector(p) for p in ((0.0, 0, 0.0004), (0.062, 0, 0.0004), (0.074, 0, 0.0014), (0.088, 0, 0.0045))],
                     seccion, M["cromo"])
    virola = cil("espatula_virola", 0.0036, (0.084, 0, 0.0045), (0.094, 0, 0.0045), M["cromo"], 20, b=0.0004)
    mango = cil("espatula_mango", 0.0045, (0.094, 0, 0.0045), (0.170, 0, 0.0045), M["madera"], 20, b=0.0015)
    marco = Matrix.Translation((0.0, -0.160, 0)) @ Matrix.Rotation(math.radians(10), 4, "Z")
    esp = c.unir([hoja, virola, mango], "balanza_espatula")
    esp.data.transform(marco)
    c.parte(esp, "balanza_espatula", 0.0005, piv=marco @ Vector((0.085, 0, 0)))

    # frasco de sal de boca ancha (vidrio, Ø 50 × 74 mm) con la sal adentro, etiqueta y tapa de rosca
    x, y = 0.150, -0.090                                  # a la izquierda de la torre: de frente no tapa el fiel
    m = Matrix.Translation((x, y, 0))
    vid = torneado("frasco_vidrio", [(0.0, 0.0), (0.0235, 0.0), (0.025, 0.0018), (0.025, 0.054), (0.021, 0.061), (0.019, 0.0625),
                                     (0.019, 0.069), (0.0175, 0.069), (0.0175, 0.0625), (0.0225, 0.056), (0.0225, 0.0032),
                                     (0.0, 0.0032)], 48, M["vidrio_frasco"], abajo=False, arriba=False, marco=m)
    eti = torneado("frasco_etiqueta", [(0.0253, 0.009), (0.0253, 0.045)], 48, M["etiqueta"], abajo=False, arriba=False, marco=m)
    obs = [vid, *hacer_sal(m), eti, rosca("frasco_rosca", 0.0190, 0.0633, 1.5, m, M["vidrio_frasco"])]
    # la etiqueta es de uso (el alumno lee qué sustancia pesa): en los tres niveles
    for txt, alto, zc in (("Cloruro de sodio", 0.0038, 0.0355), ("NaCl", 0.0068, 0.0255)):
        obs.append(c.grabado_cilindro("frasco_txt", txt, alto, 0.0253, -math.pi / 2, zc, m, M["grabado_negro"]))
    fr = c.unir(obs, "balanza_frasco_sal")
    c.parte(fr, "balanza_frasco_sal", 0.0007, piv=(x, y, 0))
    tapa = torneado("frasco_tapa", [(0.0, 0.0738), (0.0201, 0.0738), (0.0213, 0.0726), (0.0213, 0.0622), (0.0207, 0.0618),
                                    (0.0200, 0.0618), (0.0200, 0.0720), (0.0, 0.0720)], 48, M["tapa"], abajo=False, arriba=False, marco=m)
    tapa = c.unir([tapa, rosca("tapa_rosca", 0.0200, 0.0633, 1.6, m @ Matrix.Rotation(math.pi, 4, "Z"), M["tapa"], -1)],
                  "balanza_frasco_tapa")
    c.parte(tapa, "balanza_frasco_tapa", 0.0006, piv=(x, y, 0.0600))
    c.colgar_de(tapa, fr)


def extras_del_tacto():
    """Lo que la página necesita para mover cada parte (metros y radianes, ejes de Blender: x a lo largo, z arriba)."""
    for clave, (_, _, maximo, pasos, _, muescas) in BRAZOS.items():
        j = c.PARTES["balanza_jinete_" + clave]
        j["cv_recorrido"] = LS                           # se desliza en +x del brazo, de 0 a LS (= máximo en g)
        j["cv_max_g"] = maximo
        j["cv_paso_g"] = maximo / pasos if muescas else 0.0       # 0: corre libre (brazo de 10 g, sin muescas)
    c.PARTES["balanza_brazo"]["cv_giro_max"] = math.radians(1.3)  # los topes del fiel
    c.PARTES["balanza_tornillo_cero"]["cv_avance_por_vuelta"] = 0.001


# ---------------------------------------------------------------- armar
hacer_base()
hacer_brazo()
hacer_jinetes()
hacer_perilla_cero()
hacer_platillo()
if NIVEL:
    hacer_mesa()
    extras_del_tacto()

P = c.PARTES
malos = c.choques(permitidos=[("balanza_base", "balanza_escala_cero"), ("balanza_base", "balanza_amortiguador"),
                              ("balanza_brazo", "balanza_tornillo_cero"), ("balanza_frasco_sal", "balanza_frasco_tapa")])
raiz, heroe, cuenta = c.armar("balanza")
mesa = c.mesa()
if NIVEL:                                            # un nivel: sin capturas ni portada; el .blend queda como el .glb
    c.informe(cuenta, heroe)
    c.exportar_glb(raiz, ARGS[0])
    bpy.ops.wm.save_as_mainfile(filepath=ARGS[1])
    sys.exit(0)

# pose de revisión: una lectura real, 246.3 g (200 + 40 + 6.3), fiel en cero
POSE = {"500g": 200, "100g": 40, "10g": 6.3}


def poner(lectura):
    for clave, g in lectura.items():
        P["balanza_jinete_" + clave].location.x = P["balanza_jinete_" + clave]["x_cero"] + LS * g / BRAZOS[clave][2]


for clave in BRAZOS:
    P["balanza_jinete_" + clave]["x_cero"] = P["balanza_jinete_" + clave].location.x
poner(POSE)
bpy.context.view_layer.update()
c.render(heroe, os.path.join(CAPTURAS, "isometrico.jpg"), 1400, c.revision.DIR_TALLER)
c.render(heroe, os.path.join(CAPTURAS, "isometrico-400.jpg"), 400, c.revision.DIR_TALLER)
c.render(heroe, os.path.join(CAPTURAS, "frente.jpg"), 1400, (0.0, -1.0, 0.16))
brazos = [P[n] for n in ("balanza_brazo", "balanza_jinete_500g", "balanza_jinete_100g", "balanza_jinete_10g")]
c.render(brazos, os.path.join(CAPTURAS, "cerca-brazos.jpg"), 2000, (0.0, -1.0, 0.75))
c.render([P["balanza_jinete_500g"], P["balanza_jinete_100g"], P["balanza_jinete_10g"]], os.path.join(CAPTURAS, "cerca-lectura.jpg"), 1400, (0.0, -1.0, 0.75))
c.render([P["balanza_fiel"], P["balanza_escala_cero"], P["balanza_amortiguador"]], os.path.join(CAPTURAS, "cerca-fiel.jpg"), 900, (-0.35, -1.0, 0.35))
c.render([P["balanza_tornillo_cero"], P["balanza_soporte_platillo"]], os.path.join(CAPTURAS, "cerca-cero.jpg"), 900, (-0.5, -1.0, 0.12))
c.render(heroe, os.path.join(CAPTURAS, "arriba.jpg"), 1400, (0.0, -0.25, 1.0))
c.revision.render_silueta(heroe, [mesa], os.path.join(CAPTURAS, "silueta-400.png"), 400)

poner({k: 0 for k in BRAZOS})                       # estado inicial de la pieza: todo en cero
for clave in BRAZOS:
    del P["balanza_jinete_" + clave]["x_cero"]
bpy.context.view_layer.update()
c.portada(heroe, [mesa], os.path.join(CARPETA, "portada.webp"))
c.informe(cuenta, heroe)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "balanza-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "balanza.glb"))
