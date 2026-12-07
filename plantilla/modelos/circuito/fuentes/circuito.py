"""Circuito sencillo para medir con el multímetro: portapilas con dos pilas AA (Keystone 2462 + Energizer E91),
interruptor de navaja de un polo (PASCO EM-8815: 37 × 24 × 30 mm), portafoco E10 con foco miniatura #1533
(2.7 V, 0.15 A; bulbo G3½ de 11.8 × 23.9 mm, el mismo del #14), seis caimanes de 31.8 mm (tres cables de 38 cm que
dibuja la página), un par de electrodos con puente para el vaso de 250 mL del carril C y un indicador LED (LED rojo
difuso de 5 mm con su resistencia de 100 Ω sobre una base con dos postes) para la prueba de conductividad.
NPR del taller. Datos en ../datos.json. Sin marca.

Mundo: Z arriba, usuario en −Y, base en z = 0. En fila sobre la mesa: pilas (−X) → interruptor → foco (+X).
Partes `circuito_*`. Estado del .glb: navaja abierta (60°), foco enroscado, pilas puestas, caimanes sueltos al frente
(su +X local apunta a la mordaza) y electrodos acostados atrás (rotación X de −90°; con rotación 0 quedan colgados).
El indicador LED queda atrás a la derecha. Los cables y el brillo del foco y del LED solo salen en las capturas (objetos de pose, sin padre: no se exportan).

    bash ../../balanza/fuentes/exportar.sh circuito
"""
import json
import math
import os
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, "..", "..", "balanza", "fuentes"))
import comun_c as c  # noqa: E402
import vidrio_c as v  # noqa: E402

import bpy  # noqa: E402
from mathutils import Matrix, Vector  # noqa: E402

formas, npr = c.formas, c.npr
CARPETA = os.path.dirname(AQUI)
CAPTURAS = os.path.join(CARPETA, "capturas")
D = json.load(open(os.path.join(CARPETA, "datos.json"), encoding="utf-8"))["modelo_3d"]
c.iniciar()
M = c.M
M["rojo"] = c.toon("rojo_punta", "B3261E", papel=0.0, giro_sombra=0.0, sat_sombra=1.0, sombra=0.72)
M["amarillo"] = c.toon("amarillo_cable", "E8B923", papel=0.0, giro_sombra=0.02, sat_sombra=1.0, sombra=0.74)
M["laton"] = c.toon("laton", "C9A227", papel=0.0)
M["vidrio"] = c.vidrio("vidrio_claro", "D6EAF7", alfa=0.22)
M["luz"] = c.plano("filamento", "A8793A")
M["led"] = c.toon("led_rojo", "B8382E", papel=0.0, giro_sombra=0.0, sat_sombra=1.0, sombra=0.70)
M["led"]["cv_tipo"] = "luz"                           # la cápsula del LED también la enciende la página
M["cafe"] = c.toon("cafe_banda", "6B4423", papel=0.0)
M["luz"]["cv_tipo"] = "luz"                           # tipo nuevo para el kit: la página lo enciende (emisivo + halo)
SUELTOS = []                                          # objetos de pose (no se exportan)
TERM = {}                                             # terminales: nombre → punto (Blender)
X = Vector((1, 0, 0))


def val(k):
    return D[k]["valor"]


def eje_x(origen, signo=1):
    """Marco que lleva +Z local a ±X, con origen dado (para torneados acostados)."""
    return c.hacia((signo, 0, 0), origen)


def signo(txt, alto, x, y, z):
    """Signo + o − impreso, plano y de cara arriba (si la fuente no trae «−», usa el guion)."""
    ob = c.grabado("signo", txt, alto, Matrix.Translation((x, y, z)), M["grabado_negro"])
    if len(ob.data.vertices) == 0:
        bpy.data.objects.remove(ob)
        ob = c.grabado("signo", "-", alto * 1.4, Matrix.Translation((x, y, z)), M["grabado_negro"])
    return ob


def poste(x, y, z0):
    """Poste de tornillo de latón: el caimán muerde su cuello."""
    return c.torneado("poste", [(0.0, z0 - 0.0002), (0.0026, z0 - 0.0002), (0.0026, z0 + 0.0024), (0.0015, z0 + 0.0028), (0.0015, z0 + 0.0042), (0.0030, z0 + 0.0045),
                                (0.0030, z0 + 0.0058), (0.0022, z0 + 0.0064), (0.0, z0 + 0.0064)], 16, M["laton"], abajo=False, arriba=False,
                      marco=Matrix.Translation((x, y, 0)))


# ---------------------------------------------------------------- portapilas y pilas
def hacer_portapilas():
    Lh, Wh, Hh = val("portapilas_m")
    t = val("portapilas_pared_m")
    cx, cy = val("portapilas_centro_m")
    Dp, Lp = val("pila_m")
    R = Dp / 2
    zc = 0.0015 + 0.0004 + R                                        # eje de las pilas
    ys = (cy + R + 0.00025, cy - R - 0.00025)
    xin = Lh / 2 - t
    ob = [c.caja("piso", (Lh, Wh, 0.0015), (cx, cy, 0.00075), M["negro"], bisel=0.15)]
    for s in (1, -1):
        ob.append(c.caja("pared_x", (t, Wh, Hh), (cx + s * (Lh / 2 - t / 2), cy, Hh / 2), M["negro"], bisel=0.2))
        ob.append(c.caja("pared_y", (Lh, t, 0.0100), (cx, cy + s * (Wh / 2 - t / 2), 0.0050), M["negro"], bisel=0.2))
    # contactos: placa en el positivo y resorte en el negativo. Pila 1 (atrás): + hacia +X; pila 2 (frente): + hacia −X
    for y, s in ((ys[0], 1), (ys[1], -1)):
        ob.append(c.caja("placa", (0.0005, 0.0080, 0.0080), (cx + s * (xin - 0.00025), y, zc), M["cromo"], bisel=0.1))
        ob.append(c.torneado("resorte", [(0.0038, -0.0001), (0.0038, 0.0006), (0.0030, 0.0012), (0.0034, 0.0018), (0.0026, 0.0026), (0.0030, 0.0032), (0.0022, 0.0040),
                                         (0.0024, 0.0048), (0.0, 0.0048)], 14, M["cromo"], abajo=False, arriba=False, marco=eje_x((cx - s * xin, y, zc), s)))
    # zapatas del lado +X: + (de la pila 1) atrás, − (de la pila 2) al frente
    for y, letra, nombre in ((ys[0], "+", "pilas_mas"), (ys[1], "−", "pilas_menos")):
        xz = cx + Lh / 2 + 0.0038
        ob.append(c.caja("zapata", (0.0080, 0.0052, 0.0008), (xz, y, zc), M["cromo"], bisel=0.15))
        ob.append(signo(letra, 0.0042, xz + 0.0004, y, zc + 0.00055))
        TERM[nombre] = Vector((xz + 0.0015, y, zc))
    porta = c.unir(ob, "circuito_portapilas")
    c.parte(porta, "circuito_portapilas", 0.0009, piv=(cx, cy, 0))

    for n, (y, s) in enumerate(((ys[0], 1), (ys[1], -1)), 1):
        xc = cx + s * (xin - 0.0005 - 0.0003 - Lp / 2)
        marco = eje_x((xc, y, zc), s)
        h = Lp / 2
        cuerpo = c.torneado("cuerpo", [(0.0, -h), (R - 0.0010, -h), (R - 0.0001, -h + 0.0009), (R - 0.0001, h - 0.0022), (R - 0.0012, h - 0.0010), (0.0, h - 0.0010)], 28,
                            M["crema"], abajo=False, arriba=False, marco=marco)
        banda = c.torneado("banda", [(R - 0.0002, h - 0.0150), (R, h - 0.0148), (R, h - 0.0034), (R - 0.0002, h - 0.0032)], 28, M["negro"], abajo=False, arriba=False, marco=marco)
        rb, hb = val("pila_boton_m")[0] / 2, val("pila_boton_m")[1]
        boton = c.torneado("boton", [(0.0, h - 0.0012), (rb, h - 0.0012), (rb, h - 0.0003), (rb - 0.0005, h), (0.0, h)], 16, M["cromo"], abajo=False, arriba=False, marco=marco)
        fondo = c.torneado("fondo", [(0.0, -h - 0.00005), (R - 0.0022, -h - 0.00005)], 16, M["cromo"], abajo=False, arriba=False, marco=marco)
        mas = signo("+", 0.0052, xc + s * (h - 0.0210), y, zc + R + 0.00022)
        menos = signo("−", 0.0052, xc - s * (h - 0.0080), y, zc + R + 0.00022)
        pila = c.unir([cuerpo, banda, boton, fondo, mas, menos], f"circuito_pila_{n}")
        c.parte(pila, f"circuito_pila_{n}", 0.0008, piv=(xc, y, zc))
    return zc


# ---------------------------------------------------------------- interruptor de navaja
def hacer_interruptor():
    Li, Wi, Hi = val("interruptor_m")
    cx, cy = val("interruptor_centro_m")
    zb = 0.0060
    xb, xm, zeje = cx - 0.0120, cx + 0.0090, 0.0120                  # bisagra, mordaza y altura del eje
    ob = [c.caja("base", (Li, Wi, zb), (cx, cy, zb / 2), M["negro"], bisel=0.16)]
    for x, nombre in ((xb, "interruptor_a"), (xm, "interruptor_b")):
        for s in (1, -1):
            ob.append(c.caja("hoja", (0.0040, 0.0008, 0.0102), (x, cy + s * 0.0013, zb + 0.0050), M["cromo"], bisel=0.2))
        ob.append(c.caja("puente", (0.0040, 0.0100, 0.0007), (x, cy - 0.0040, zb + 0.00030), M["cromo"], bisel=0.1))
        ob.append(poste(x, cy - 0.0080, zb))
        TERM[nombre] = Vector((x, cy - 0.0080, zb + 0.0035))
    base = c.unir(ob, "circuito_interruptor")
    c.parte(base, "circuito_interruptor", 0.0009, piv=(cx, cy, 0))

    hoja = c.caja("cuchilla", (0.0310, 0.0010, 0.0050), (cx + 0.0010, cy, zeje), M["cromo"], bisel=0.2)
    xh = cx + 0.0150
    mango = c.torneado("mango", [(0.0, zeje + 0.0020), (0.0022, zeje + 0.0020), (0.0030, zeje + 0.0045), (0.0032, zeje + 0.0140), (0.0027, zeje + 0.0172), (0.0, zeje + 0.0178)],
                       20, M["coral"], abajo=False, arriba=False, marco=Matrix.Translation((xh, cy, 0)))
    nav = c.unir([hoja, mango], "circuito_navaja")
    c.parte(nav, "circuito_navaja", 0.0008, piv=(xb, cy, zeje))
    c.colgar_de(nav, base)
    return zeje + 0.0178


# ---------------------------------------------------------------- portafoco y foco
def hacer_foco():
    Lb, Wb, zb = val("portafoco_base_m")
    cx, cy = val("portafoco_centro_m")
    z_boca = val("portafoco_alto_m")
    dp = val("portafoco_postes_m")
    ob = [c.caja("base", (Lb, Wb, zb), (cx, cy, zb / 2), M["crema"], bisel=0.16)]
    ob.append(c.torneado("casquillo", [(0.0052, zb - 0.0002), (0.0068, zb - 0.0002), (0.0068, z_boca - 0.0008), (0.0062, z_boca), (0.0052, z_boca), (0.0052, zb - 0.0002)], 32,
                         M["cromo"], abajo=False, arriba=False, marco=Matrix.Translation((cx, cy, 0))))
    ob.append(c.torneado("contacto", [(0.0, zb - 0.0002), (0.0022, zb - 0.0002), (0.0022, zb + 0.0004), (0.0, zb + 0.0004)], 12, M["laton"], abajo=False, arriba=False,
                         marco=Matrix.Translation((cx, cy, 0))))
    for s, nombre in ((-1, "foco_a"), (1, "foco_b")):
        ob.append(c.caja("puente", (dp - 0.0066, 0.0040, 0.0007), (cx + s * (dp + 0.0066) / 2, cy, zb + 0.00030), M["cromo"], bisel=0.1))
        ob.append(poste(cx + s * dp, cy, zb))
        TERM[nombre] = Vector((cx + s * dp, cy, zb + 0.0035))
    porta = c.unir(ob, "circuito_portafoco")
    c.parte(porta, "circuito_portafoco", 0.0009, piv=(cx, cy, 0))

    # foco #1533 (mismo bulbo y casquillo que el #14): contacto, casquillo E10 con su rosca, bulbo G3½ y soportes del filamento
    Db, Lf = val("foco_m")
    Dr, paso = val("rosca_m")
    z0 = zb + 0.0008                                                # el contacto de la punta, 0.4 mm sobre el del portafoco
    T = Matrix.Translation((cx, cy, z0))
    perfil = [(0.0, 0.0), (0.0016, 0.0), (0.0020, 0.0009), (0.0036, 0.0020), (0.0044, 0.0026)]
    z = 0.0026
    while z + paso <= 0.0112:
        perfil += [(Dr / 2, z + paso * 0.25), (Dr / 2 - 0.0006, z + paso * 0.75)]
        z += paso
    perfil += [(Dr / 2 - 0.0003, 0.0114), (0.0040, 0.0120), (0.0, 0.0120)]
    casq = c.torneado("casquillo", perfil, 28, M["cromo"], abajo=False, arriba=False, marco=T)
    Rb = Db / 2
    zc = Lf - Rb
    bulbo = [(0.0036, 0.0119), (0.0038, 0.0128)]
    for k in range(15):
        a = math.radians(-48 + (90 + 48) * k / 14)
        bulbo.append((max(Rb * math.cos(a), 0.0), zc + Rb * math.sin(a)))
    vid = c.torneado("bulbo", bulbo, 28, M["vidrio"], abajo=False, arriba=False, marco=T)
    vid.visible_shadow = False
    sop = [c.tubo("soporte", [T @ Vector((s * 0.0013, 0, 0.0120)), T @ Vector((s * 0.0016, 0, 0.0150)), T @ Vector((s * 0.0016, 0, 0.0172))], 0.0003, M["cromo"], lados=6)
           for s in (1, -1)]
    foco = c.unir([casq, vid] + sop, "circuito_foco")
    c.parte(foco, "circuito_foco", 0.0007, piv=(cx, cy, z_boca))
    ruta = [T @ Vector(p) for p in ((-0.0010, 0, 0.0180), (-0.0005, 0, 0.0192), (0.0, 0, 0.0185), (0.0005, 0, 0.0192), (0.0010, 0, 0.0180))]
    fil = c.unir([c.tubo("filamento", c.catmull(ruta, 4), 0.00028, M["luz"], lados=6)], "circuito_foco_luz")
    fil.visible_shadow = False
    c.parte(fil, "circuito_foco_luz", None, piv=(cx, cy, z0 + 0.0186))
    c.colgar_de(fil, foco)
    c.colgar_de(foco, porta)
    return Vector((cx, cy, z0 + zc)), ruta, z0 + Lf


# ---------------------------------------------------------------- indicador LED
def hacer_led():
    """Base con dos postes (+ a la izquierda), resistencia de 100 Ω a la vista y LED rojo de 5 mm de pie."""
    Lb, Wb, zb = val("led_base_m")
    cx, cy = val("led_centro_m")
    dp = val("led_postes_m")
    Dl, Hl, Df = val("led_m")
    sep = val("led_patas_m")
    Lr, Dr = val("resistencia_m")
    xl = cx + 0.0050                                                # eje del LED
    za = zb + 0.0022                                                # altura de los alambres
    z_led = zb + 0.0040                                             # asiento de la cápsula
    ob = [c.caja("base", (Lb, Wb, zb), (cx, cy, zb / 2), M["crema"], bisel=0.16)]
    for s, nombre, letra in ((-1, "led_mas", "+"), (1, "led_menos", "−")):
        ob.append(poste(cx + s * dp, cy, zb))
        ob.append(signo(letra, 0.0042, cx + s * dp, cy - 0.0070, zb + 0.00012))
        TERM[nombre] = Vector((cx + s * dp, cy, zb + 0.0035))
    xr = cx - 0.0055                                                # centro de la resistencia
    xa, xk = xl - sep / 2, xl + sep / 2                             # patas: ánodo (del lado del +) y cátodo
    ob.append(c.tubo("alambre", [(cx - dp + 0.0024, cy, za), (xa, cy, za)], 0.00030, M["cromo"], lados=6))
    ob.append(c.tubo("alambre", [(xk, cy, za), (cx + dp - 0.0024, cy, za)], 0.00030, M["cromo"], lados=6))
    h, r = Lr / 2, Dr / 2
    marco = eje_x((xr, cy, za))
    ob.append(c.torneado("resistencia", [(0.0, -h), (r * 0.7, -h), (r, -h + 0.0006), (r * 0.86, -h + 0.0014), (r * 0.86, h - 0.0014), (r, h - 0.0006), (r * 0.7, h), (0.0, h)], 14,
                         M["crema"], abajo=False, arriba=False, marco=marco))
    for z, mat in ((-0.0012, "cafe"), (-0.0004, "negro"), (0.0004, "cafe"), (0.0014, "laton")):          # café, negro, café = 100 Ω; dorado = 5 %
        ob.append(c.torneado("banda", [(r * 0.86, z - 0.00022), (r * 0.86 + 0.00008, z - 0.0002), (r * 0.86 + 0.00008, z + 0.0002), (r * 0.86, z + 0.00022)], 14,
                             M[mat], abajo=False, arriba=False, marco=marco))
    for x, alto in ((xa, z_led - 0.0001), (xk, z_led - 0.0001)):
        ob.append(c.tubo("pata", [(x, cy, zb - 0.0002), (x, cy, alto)], 0.00028, M["cromo"], lados=6))
    led = c.unir(ob, "circuito_led")
    c.parte(led, "circuito_led", 0.0008, piv=(cx, cy, 0))

    R = Dl / 2
    perfil = [(0.0, 0.0), (Df / 2, 0.0), (Df / 2, 0.0010), (R, 0.0010)]
    for k in range(9):
        a = math.radians(90 * k / 8)
        perfil.append((max(R * math.cos(a), 0.0), Hl - R + R * math.sin(a)))
    T = Matrix.Translation((xl, cy, z_led))
    capsula = c.unir([c.torneado("capsula", perfil, 24, M["led"], abajo=False, arriba=False, marco=T)], "circuito_led_luz")
    c.parte(capsula, "circuito_led_luz", 0.0006, piv=(xl, cy, z_led))
    c.colgar_de(capsula, led)
    return Vector((xl, cy, z_led + Hl - R)), T, perfil, z_led + Hl


# ---------------------------------------------------------------- caimanes
Z_CAIMAN = 0.0047
LC = val("caiman_largo_m")


def hacer_caiman(n, color, x, y, grados):
    """Caimán con funda de color. Local: la mordaza muerde en el origen y apunta a +X; el cable sale por −X."""
    giro = Matrix.Translation((0, 0, Z_CAIMAN)) @ Matrix.Rotation(math.radians(90), 4, "X")
    arriba = formas.prisma_gordito("quijada", [(-0.0135, 0.0006), (0.0, 0.0002), (0.0, 0.0011), (-0.0135, 0.0040)], -0.0024, 0.0024, M["cromo"], bisel=0.05)
    abajo = formas.prisma_gordito("quijada", [(-0.0135, -0.0040), (0.0, -0.0011), (0.0, -0.0002), (-0.0135, -0.0006)], -0.0024, 0.0024, M["cromo"], bisel=0.05)
    for o in (arriba, abajo):
        o.matrix_world = giro
    funda = c.torneado("funda", [(0.0, -LC), (0.0020, -LC), (0.0030, -LC + 0.0028), (0.0044, -LC + 0.0088), (0.0046, -0.0160), (0.0043, -0.0118), (0.0030, -0.0115), (0.0, -0.0115)],
                       16, M[color], abajo=False, arriba=False, marco=eje_x((0, 0, Z_CAIMAN)))
    ob = c.unir([funda, arriba, abajo], f"circuito_caiman_{n}")
    c.parte(ob, f"circuito_caiman_{n}", 0.0006, piv=(0, 0, Z_CAIMAN))
    ob.location = (x, y, Z_CAIMAN)
    ob.rotation_euler.z = math.radians(grados)
    return ob


# ---------------------------------------------------------------- electrodos para el vaso
Y_ELEC = 0.1250


def hacer_electrodos():
    Lp, Wp, Hp = val("electrodos_puente_m")
    wl, gl, cuelga = val("electrodos_lamina_m")
    sep = val("electrodos_separacion_m")
    r_vaso = val("vaso_m")[0] / 2
    ob = [c.caja("puente", (Lp, Wp, Hp), (0, 0, Hp / 2), M["crema"], bisel=0.2)]
    for s, nombre in ((-1, "electrodo_a"), (1, "electrodo_b")):
        ob.append(c.caja("lamina", (gl, wl, cuelga + 0.0120), (s * sep / 2, 0, (0.0120 - cuelga) / 2), M["cromo"], bisel=0.12))
        ob.append(c.caja("tope", (0.0030, Wp, 0.0030), (s * (r_vaso + 0.0028), 0, -0.0015 + 0.0002), M["crema"], bisel=0.2))
        TERM[nombre] = Vector((s * sep / 2, 0, 0.0090))            # local: orejeta sobre el puente
    el = c.unir(ob, "circuito_electrodos")
    c.parte(el, "circuito_electrodos", 0.0008, piv=(0, 0, 0))
    el.location = (0.0, Y_ELEC, Wp / 2 + 0.0002)
    el.rotation_euler.x = math.radians(-90)
    return el


# ---------------------------------------------------------------- armar
Z_PILA = hacer_portapilas()
Z_MANGO = hacer_interruptor()
CENTRO_BULBO, RUTA_FIL, Z_FOCO = hacer_foco()
COLORES = ("rojo", "rojo", "negro", "negro", "amarillo", "amarillo")
CAIMANES = [hacer_caiman(n + 1, col, -0.075 + 0.030 * n, -0.0400, 90) for n, col in enumerate(COLORES)]
ELEC = hacer_electrodos()
CENTRO_LED, T_LED, PERFIL_LED, Z_LED = hacer_led()
P = c.PARTES
ABIERTA = -math.radians(val("navaja_abierta_grados"))
P["circuito_navaja"].rotation_euler.y = ABIERTA
bpy.context.view_layer.update()
c.choques()
raiz, heroe, cuenta = c.armar("circuito")
mesa = c.mesa()


# ---------------------------------------------------------------- poses de las capturas
def cable(nombre, ctrl, color):
    ob = c.tubo(nombre, c.catmull(ctrl, 8), 0.0016, M[color], lados=8)
    SUELTOS.append(ob)
    return ob


def morder(n, terminal, grados):
    """Pose: el caimán n llega a la terminal apuntando hacia `grados`; la mordaza queda al ras del metal, sin
    atravesarlo (1.7 mm antes del eje de un poste, 2.7 mm antes del centro de una zapata). Devuelve dónde sale su cable."""
    ob = CAIMANES[n - 1]
    ob.rotation_euler.y = 0.0
    d = Vector((math.cos(math.radians(grados)), math.sin(math.radians(grados)), 0))
    p = Vector(TERM[terminal]) - d * (0.0027 if terminal.startswith("pilas") else 0.0017)
    ob.location = (p.x, p.y, p.z)
    ob.rotation_euler.z = math.radians(grados)
    return p - d * LC, d


def brillo(nombre, hx, alfa, fuerza):
    m, nt = npr._nuevo(nombre)
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (*npr.lin(hx), 1)
    em.inputs["Strength"].default_value = fuerza
    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
    mz = nt.nodes.new("ShaderNodeMixShader")
    mz.inputs[0].default_value = alfa
    nt.links.new(tr.outputs[0], mz.inputs[1])
    nt.links.new(em.outputs[0], mz.inputs[2])
    nt.links.new(mz.outputs[0], next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL").inputs["Surface"])
    for attr, valor in (("surface_render_method", "DITHERED"), ("blend_method", "HASHED")):
        try:
            setattr(m, attr, valor)
        except Exception:
            pass
    return m


SUELTA = [(o.location.copy(), o.rotation_euler.z) for o in CAIMANES]
c1, d1 = morder(1, "pilas_mas", 180)
c2, d2 = morder(2, "interruptor_a", 90)
c3, d3 = morder(3, "pilas_menos", 135)
c4, d4 = morder(4, "foco_b", 180)
c5, d5 = morder(5, "interruptor_b", 90)
c6, d6 = morder(6, "foco_a", 0)
cable("cable_rojo", [c1, c1 - d1 * 0.010, (-0.0290, 0.0150, 0.0040), (-0.0270, -0.0150, 0.0040), (-0.0210, -0.0340, 0.0040), c2 - d2 * 0.012, c2], "rojo")
cable("cable_amarillo", [c5, c5 - d5 * 0.012, (0.0200, -0.0360, 0.0040), (0.0300, -0.0180, 0.0040), (0.0290, 0.0100, 0.0045), c6 - d6 * 0.008, c6], "amarillo")
cable("cable_negro", [c4, c4 - d4 * 0.010, (0.1540, 0.0020, 0.0040), (0.1300, -0.0400, 0.0040), (0.0400, -0.0560, 0.0040), (-0.0250, -0.0480, 0.0040), c3 - d3 * 0.012, c3], "negro")
halo = formas.perfil_torneado("halo", [(0.0, -0.0105)] + [(0.0105 * math.cos(math.radians(a)), 0.0105 * math.sin(math.radians(a))) for a in range(-80, 81, 20)] + [(0.0, 0.0105)],
                              24, material=brillo("halo", "FFE08A", 0.24, 1.6), tapa_abajo=False, tapa_arriba=False)
halo.location = CENTRO_BULBO
halo.visible_shadow = False
vivo = c.tubo("filamento_vivo", c.catmull(RUTA_FIL, 4), 0.00055, brillo("filamento_vivo", "FFF6C8", 1.0, 3.0), lados=6)
vivo.visible_shadow = False
halo_led = formas.perfil_torneado("halo_led", [(0.0, -0.0075)] + [(0.0075 * math.cos(math.radians(a)), 0.0075 * math.sin(math.radians(a))) for a in range(-80, 81, 20)] + [(0.0, 0.0075)],
                                  24, material=brillo("halo_led", "FF5A4A", 0.26, 1.6), tapa_abajo=False, tapa_arriba=False)
halo_led.location = CENTRO_LED
halo_led.visible_shadow = False
led_vivo = c.torneado("led_vivo", [(x * 1.06 + (0.0001 if x else 0.0), z + 0.0001) for x, z in PERFIL_LED[3:]], 24, brillo("led_vivo", "FF7A66", 1.0, 2.6), abajo=False, arriba=False, marco=T_LED)
led_vivo.visible_shadow = False
LUZ_LED = [halo_led, led_vivo]
SUELTOS += LUZ_LED
for o in LUZ_LED:
    o.hide_render = True
LUZ = [halo, vivo]
SUELTOS += LUZ
for o in LUZ:
    o.hide_render = True
bpy.context.view_layer.update()

ARRIBA = (0.0, -0.45, 1.0)
CABLES = SUELTOS[:3]
c.render(heroe + CABLES, os.path.join(CAPTURAS, "frente.jpg"), 1400, ARRIBA)
c.render(heroe + CABLES, os.path.join(CAPTURAS, "isometrico.jpg"), 1500, c.revision.DIR_TALLER)
c.render(heroe + CABLES, os.path.join(CAPTURAS, "isometrico-400.jpg"), 400, c.revision.DIR_TALLER)
c.render([P["circuito_interruptor"], P["circuito_navaja"], CAIMANES[1], CAIMANES[4]], os.path.join(CAPTURAS, "cerca-interruptor.jpg"), 1100, (0.35, -1.0, 0.55))
c.revision.render_silueta(heroe, [mesa] + SUELTOS, os.path.join(CAPTURAS, "silueta-400.png"), 400)
c.portada(heroe + CABLES, [mesa], os.path.join(CARPETA, "portada.webp"), alto=900)

# circuito cerrado: la navaja baja a la mordaza y el foco enciende
P["circuito_navaja"].rotation_euler.y = 0.0
for o in LUZ:
    o.hide_render = False
bpy.context.view_layer.update()
c.render(heroe + CABLES, os.path.join(CAPTURAS, "cerrado-encendido.jpg"), 1500, (0.55, -1.0, 0.75))
c.render([P["circuito_portafoco"], P["circuito_foco"], halo, CAIMANES[3], CAIMANES[5]], os.path.join(CAPTURAS, "cerca-foco.jpg"), 1100, (0.25, -1.0, 0.45))
for o in LUZ:
    o.hide_render = True

# prueba de conductividad: los electrodos colgados del borde de un vaso de 250 mL (el vaso es de pose)
Dv, Hv, gv = val("vaso_m")
vaso = v.recipiente("vaso_pose", [(0.0, 0.0), (Dv / 2 - 0.004, 0.0), (Dv / 2, 0.004), (Dv / 2, Hv)], [(0.0, 0.0026), (Dv / 2 - gv - 0.003, 0.0026), (Dv / 2 - gv, 0.0056), (Dv / 2 - gv, Hv)],
                    M["vidrio"], lados=48)
vaso.location = (0.0, Y_ELEC, 0.0)
SUELTOS.append(vaso)
acostado = (ELEC.location.copy(), ELEC.rotation_euler.x)
ELEC.location = (0.0, Y_ELEC, Hv + 0.0002)
ELEC.rotation_euler.x = 0.0
bpy.context.view_layer.update()
otros = [o for o in list(P.values()) + SUELTOS if o not in (ELEC, vaso)]
for o in otros:
    o.hide_render = True
c.render([ELEC, vaso], os.path.join(CAPTURAS, "electrodos-en-el-vaso.jpg"), 900, (0.35, -1.0, 0.45))
for o in P.values():
    o.hide_render = False
ELEC.location, ELEC.rotation_euler.x = acostado
vaso.hide_render = True

# prueba de conductividad con el indicador LED: pilas (+) → electrodo → disolución → electrodo → LED (+ … −) → pilas (−).
# Los caimanes de los electrodos llegan de arriba y quedan al ras del canto de cada lámina (no lo atraviesan).
for o in CABLES:
    o.hide_render = True
ELEC.location = (0.0, Y_ELEC, Hv + 0.0002)
ELEC.rotation_euler.x = 0.0
vaso.hide_render = False
Z_OREJA = Hv + 0.0002 + 0.0120


def de_arriba(n, s):
    ob = CAIMANES[n - 1]
    ob.location = (s * val("electrodos_separacion_m") / 2, Y_ELEC, Z_OREJA + 0.0003)
    ob.rotation_euler.z = 0.0
    ob.rotation_euler.y = math.radians(90)
    return Vector((ob.location.x, Y_ELEC, Z_OREJA + 0.0003 + LC))


k1, e1 = morder(1, "pilas_mas", 180)
k2 = de_arriba(2, -1)
k5 = de_arriba(5, 1)
k6, e6 = morder(6, "led_mas", 0)
k4, e4 = morder(4, "led_menos", 180)
k3, e3 = morder(3, "pilas_menos", 135)
sube = Vector((0, 0, 0.012))
CABLES_LED = [
    cable("cable_rojo_led", [k1, k1 - e1 * 0.010, (-0.0300, 0.0450, 0.0040), (-0.0600, 0.0800, 0.0040), (-0.0660, 0.1020, 0.0080), (-0.0640, 0.1160, 0.0500), (-0.0540, 0.1230, 0.1200),
                             (-0.0320, Y_ELEC, 0.1520), k2 + sube, k2], "rojo"),
    cable("cable_amarillo_led", [k5, k5 + sube, (0.0320, Y_ELEC, 0.1520), (0.0540, 0.1220, 0.1200), (0.0640, 0.1130, 0.0500), (0.0590, 0.1010, 0.0080), (0.0540, 0.0920, 0.0050),
                                 (0.0580, 0.0862, 0.0075), k6], "amarillo"),
    cable("cable_negro_led", [k4, k4 - e4 * 0.010, (0.1840, 0.0700, 0.0040), (0.1700, 0.0100, 0.0040), (0.1100, -0.0420, 0.0040), (0.0300, -0.0520, 0.0040), (-0.0250, -0.0420, 0.0040),
                              k3 - e3 * 0.012, k3], "negro"),
]
FUERA = [P[k] for k in ("circuito_interruptor", "circuito_navaja", "circuito_portafoco", "circuito_foco", "circuito_foco_luz")]
for o in FUERA:
    o.hide_render = True
for o in LUZ_LED:
    o.hide_render = False
bpy.context.view_layer.update()
EN_ESCENA = [P["circuito_portapilas"], P["circuito_led"], P["circuito_led_luz"], ELEC, vaso] + CAIMANES + CABLES_LED
c.render(EN_ESCENA, os.path.join(CAPTURAS, "conductividad-led.jpg"), 1500, (0.30, -1.0, 0.70))
c.render([P["circuito_led"], P["circuito_led_luz"], halo_led, CAIMANES[3], CAIMANES[5]], os.path.join(CAPTURAS, "cerca-led.jpg"), 1100, (0.25, -1.0, 0.55))
for o in FUERA:
    o.hide_render = False
ELEC.location, ELEC.rotation_euler.x = acostado
vaso.hide_render = True

# estado del .glb: navaja abierta, caimanes sueltos, sin cables
P["circuito_navaja"].rotation_euler.y = ABIERTA
for o, (loc, rz) in zip(CAIMANES, SUELTA):
    o.location, o.rotation_euler.z = loc, rz
    o.rotation_euler.y = 0.0
for o in SUELTOS:
    o.hide_render = True
bpy.context.view_layer.update()
c.render(heroe, os.path.join(CAPTURAS, "piezas-sueltas.jpg"), 1300, c.revision.DIR_TALLER)


def three(p):
    return [round(p.x, 4), round(p.z, 4), round(-p.y, 4)]


c.informe(cuenta, heroe)
print("DATO", json.dumps({"terminales_three": {k: three(p) for k, p in TERM.items()}, "eje_de_las_pilas_y": round(Z_PILA, 4), "alto_interruptor_cerrado": round(Z_MANGO, 4),
                          "alto_del_foco": round(Z_FOCO, 4), "alto_del_led": round(Z_LED, 4), "centro_del_led_three": three(CENTRO_LED), "oreja_del_electrodo_y_local": 0.012, "centro_del_bulbo_three": three(CENTRO_BULBO), "caiman_y": Z_CAIMAN,
                          "electrodos_colgados_y": round(Hv + 0.0002, 4), "electrodos_acostados_three": three(ELEC.location)}))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "circuito-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "circuito.glb"))
