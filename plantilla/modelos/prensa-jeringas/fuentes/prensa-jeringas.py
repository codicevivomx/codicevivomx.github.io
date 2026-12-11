"""Prensa hidráulica didáctica de jeringas: jeringa de 5 mL (entrada) y de 20 mL (salida), de 2 piezas y punta Luer
slip (medidas leídas de HSW Norm-Ject), verticales con la punta hacia abajo, sujetas a un respaldo de madera con dos
abrazaderas y unidas por abajo con una manguera transparente (4 / 6 mm) en U llena de agua con colorante.
Platillo y pesa de latón de 100 g sobre el émbolo grande; regla de 15 cm. NPR del taller. Datos en ../datos.json.
11 dic: jeringas de repuesto de 10 y 50 mL (modeladas con su escala, sin abrazadera) acostadas al frente; la abrazadera
de la grande es nodo propio (la página la ajusta a la de 10 o 50); trapo de franela; dos tornillos por abrazadera, logo
y cantos gastados (§14).

Mundo: Z arriba, usuario en −Y, base en z = 0. La raya de 0 mL de las dos jeringas está a la misma altura (z_cero).
Partes `prensa_jeringas_*`. Cada barril tiene su pivote en su raya de 0 (sobre el eje); el émbolo y el agua cuelgan
del barril: la posición local del émbolo en vertical ES el recorrido h (m) y el agua se escala desde el fondo.

    bash ../../balanza/fuentes/exportar.sh prensa-jeringas
"""
import json
import math
import os
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, "..", "..", "balanza", "fuentes"))
import comun_c as c  # noqa: E402
import vidrio_c as v  # noqa: E402

import bmesh  # noqa: E402
import bpy  # noqa: E402
from mathutils import Matrix, Vector  # noqa: E402

formas = c.formas
ID, PRE = "prensa-jeringas", "prensa_jeringas_"
CARPETA = os.path.dirname(AQUI)
CAPTURAS = os.path.join(CARPETA, "capturas")
D = json.load(open(os.path.join(CARPETA, "datos.json"), encoding="utf-8"))["modelo_3d"]
c.iniciar()
M = c.M
M["pp"] = c.vidrio("polipropileno_claro", "DCE8F0", alfa=0.30)                  # barril translúcido
M["pe"] = c.toon("polietileno_blanco", "F1EFE8", papel=0.2, giro_sombra=0.03, sat_sombra=1.0, sombra=0.80)
M["manguera"] = c.vidrio("manguera_clara", "DCE8F0", alfa=0.30)
M["agua"] = c.vidrio("agua_con_colorante", "2F7FD0", alfa=0.72)
M["agua"]["cv_tipo"] = "liquido"
M["aire"] = c.vidrio("burbuja_de_aire", "FFFFFF", alfa=0.85)
M["madera"] = c.toon("madera_clara", "DDB98A", papel=0.8, giro_sombra=0.03, sat_sombra=1.0, sombra=0.78)
M["laton"] = c.toon("laton", "C9A227", papel=0.0)
M["regla"] = c.toon("regla_crema", c.CREMA, papel=0.35, giro_sombra=0.08, sat_sombra=1.1)
# §14 (11 dic): cantos gastados de la madera; franela amarilla con orilla roja (el trapo de la mesa)
M["madera_gastada"] = c.toon("madera_gastada", "EBD3AE", papel=0.6, giro_sombra=0.03, sat_sombra=1.0, sombra=0.78)
M["franela"] = c.toon("franela_amarilla", "E8C25A", papel=0.8, giro_sombra=0.03, sat_sombra=1.0, sombra=0.78)
M["orilla"] = c.toon("franela_orilla", "B5523B", papel=0.3, giro_sombra=0.0, sat_sombra=1.0, sombra=0.75)
AGUA_DE = {"chico": "chica", "grande": "grande", "diez": "diez", "cincuenta": "cincuenta"}

Z0 = D["z_cero_m"]["valor"]
BW, BD, BH = D["base_m"]["valor"]
RW, RG, RH = D["respaldo_m"]["valor"]
Y_RESP = D["respaldo_y_m"]["valor"]
CONO_D0, CONO_D1, CONO_L = D["cono_luer_m"]["valor"]
MANG_RI, MANG_RO = D["manguera_m"]["valor"][0] / 2, D["manguera_m"]["valor"][1] / 2
FRENTE_PHI = -math.pi / 2


def tubo2(nombre, pts, r, mat, lados, tapas):
    bm = bmesh.new()
    an = formas.tubo(bm, [Vector(p) for p in pts], [r] * len(pts), lados=lados, tapa=tapas)
    if tapas:
        bm.faces.new(an[-1])
    return c.malla(nombre, bm, mat)


def aleta(nombre, r_in, ax, ay, z0, z1, mat, n=48):
    """Aletas: placa ovalada (semiejes ax, ay) con el hueco redondo del barril."""
    bm = bmesh.new()
    ani = [[], [], [], []]
    for i in range(n):
        a = 2 * math.pi * i / n
        e = 2.6                                                    # superelipse: lados más llenos que una elipse
        ca, sa = math.cos(a), math.sin(a)
        k = (abs(ca / ax) ** e + abs(sa / ay) ** e) ** (-1 / e)
        for j, (rx, ry, z) in enumerate(((r_in * ca, r_in * sa, z0), (k * ca, k * sa, z0), (k * ca, k * sa, z1), (r_in * ca, r_in * sa, z1))):
            ani[j].append(bm.verts.new((rx, ry, z)))
    for i in range(n):
        k = (i + 1) % n
        for a, b in ((0, 1), (1, 2), (2, 3), (3, 0)):
            bm.faces.new((ani[a][i], ani[a][k], ani[b][k], ani[b][i]))
    return c.malla(nombre, bm, mat)


def jeringa(clave, suf, z_abraz=None):
    """Barril (con escala), émbolo y agua de una jeringa. Devuelve sus datos para el informe."""
    d = {k: (x["valor"] if isinstance(x, dict) else x) for k, x in D[clave].items()}
    x = d["x_m"]
    ri, ro = d["d_interior_m"] / 2, d["d_exterior_m"] / 2
    lc, tip = d["largo_cilindro_m"], d["largo_total_m"] - d["largo_cilindro_m"]
    area = math.pi * ri * ri
    zb = Z0 - 0.0010                                               # fondo por fuera
    ztop, ztip = zb + lc, zb - tip
    T = Matrix.Translation((x, 0, 0))
    r0, r1 = CONO_D0 / 2, CONO_D1 / 2
    ext = [(0.0, ztip), (r0, ztip), (r1, ztip + CONO_L), (0.0030, ztip + CONO_L + 0.0008), (0.0030, zb - 0.0012), (ro - 0.0012, zb), (ro, zb + 0.0012), (ro, ztop)]
    inte = [(0.0, Z0), (ri, Z0), (ri, ztop)]
    cuerpo = v.recipiente("barril", ext, inte, M["pp"], lados=40)
    cuerpo.visible_shadow = True
    ax, ay, ag = d["aleta_m"]
    al = aleta("aletas", ro - 0.0003, ax / 2, ay / 2, ztop - ag, ztop, M["pp"])
    # escala impresa (de frente): rayas a la izquierda, números a la derecha
    pared = [(ro, zb), (ro, ztop)]
    paso, cada, tope = d["raya_cada_mL"], d["numero_cada_mL"], d["graduada_hasta_mL"]
    por_ml = 1e-6 / area                                           # metros de escala por mL
    quads, textos = [], []
    n = round(tope / paso)
    phi_r, phi_n = FRENTE_PHI - 0.0026 / ro, FRENTE_PHI + 0.0036 / ro
    alto_num = min(0.0042, cada * por_ml * 0.42)
    for k in range(n + 1):
        ml = k * paso
        z = Z0 + ml * por_ml
        entero = abs(ml / cada - round(ml / cada)) < 1e-6
        medio = abs(ml * 2 / cada - round(ml * 2 / cada)) < 1e-6
        largo = 0.0052 if entero else (0.0038 if medio else 0.0026)
        quads += v.raya(pared, z, phi_r - (0.0052 - largo) / 2 / ro, largo / 2 / ro, 0.00034)
        if entero and 0 < ml <= d["nominal_mL"] + 1e-6:
            textos.append(v.texto_pared("n", str(round(ml)), alto_num, pared, phi_n, z, M["grabado_negro"]))
    textos.append(v.texto_pared("ml", "mL", alto_num * 0.9, pared, phi_n, Z0 + tope * por_ml + 0.0031, M["grabado_negro"]))
    rayas = c.cuadros("rayas", quads, M["grabado_negro"])
    rayas.visible_shadow = False
    piezas = [cuerpo, al, rayas] + textos
    for o in piezas:
        o.matrix_world = T
    barril = c.unir(piezas, PRE + "barril_" + suf)
    c.parte(barril, PRE + "barril_" + suf, None, piv=(x, 0, Z0))

    # émbolo de una pieza (sin goma): sello con dos labios, vástago en cruz y apoyo para el dedo
    h0 = d["inicial_mL"] * por_ml
    largo_e = lc + 0.0110
    rs = ri - 0.0002
    zf = Z0 + h0                                                   # cara del sello = nivel del agua
    sello = c.torneado("sello", [(0.0, zf), (rs - 0.0006, zf), (rs, zf + 0.0006), (rs, zf + 0.0022), (rs - 0.0012, zf + 0.0028), (rs - 0.0012, zf + 0.0042), (rs, zf + 0.0048),
                                 (rs, zf + 0.0062), (rs - 0.0010, zf + 0.0070), (0.0, zf + 0.0070)], 32, M["pe"], abajo=False, arriba=False, marco=T)
    w = 2 * (ri - 0.0014)
    za, zc_ = zf + 0.0066, zf + largo_e - 0.0018
    cruz = [c.caja("cruz_x", (w, 0.0015, zc_ - za), (x, 0, (za + zc_) / 2), M["pe"], bisel=0.25, seg=2),
            c.caja("cruz_y", (0.0015, w, zc_ - za), (x, 0, (za + zc_) / 2), M["pe"], bisel=0.25, seg=2)]
    rt = ro + 0.0015
    zt = zf + largo_e
    apoyo = c.torneado("apoyo", [(0.0, zt - 0.0022), (rt - 0.0006, zt - 0.0022), (rt, zt - 0.0016), (rt, zt - 0.0005), (rt - 0.0005, zt), (0.0, zt)], 32,
                       M["coral"] if suf == "chico" else M["pe"], abajo=False, arriba=False, marco=T)
    emb = c.unir([sello] + cruz + [apoyo], PRE + "embolo_" + suf)
    c.parte(emb, PRE + "embolo_" + suf, 0.0006, piv=(x, 0, zf))
    c.colgar_de(emb, barril)

    ra = ri - 0.00025
    agua = c.torneado("agua", [(0.0, Z0 + 0.0001), (ra, Z0 + 0.0001), (ra, zf - 0.0002), (0.0, zf - 0.0002)], 24, M["agua"], abajo=False, arriba=False, marco=T)
    agua.visible_shadow = False
    suf_a = AGUA_DE[suf]
    agua = c.unir([agua], PRE + "agua_" + suf_a)
    c.parte(agua, PRE + "agua_" + suf_a, None, piv=(x, 0, Z0))
    c.colgar_de(agua, barril)

    if z_abraz is None:                                            # de repuesto: sin abrazadera
        return {"x": x, "ri": ri, "ro": ro, "area": area, "por_ml": por_ml, "h0": h0, "ztip": ztip, "ztop": ztop, "zt": zt, "rt": rt,
                "largo_embolo": largo_e, "aleta": d["aleta_m"], "barril": barril}
    # abrazadera en C (abierta al frente) con su taco al respaldo: la chica va en la base; la grande es nodo propio (la página
    # la ajusta al ancho de la jeringa de 10 o de 50 mL)
    ruta = [Vector((x + (ro + 0.0004) * math.cos(math.radians(a)), (ro + 0.0004) * math.sin(math.radians(a)), z_abraz)) for a in range(-48, 229, 12)]
    aro = c.barrido("abrazadera", ruta, [(0.0, -0.004), (0.0024, -0.004), (0.0024, 0.004), (0.0, 0.004)], M["negro"])
    taco = c.caja("taco", (0.009, Y_RESP + 0.0006 - (ro + 0.0016), 0.008), (x, (Y_RESP + 0.0006 + ro + 0.0016) / 2, z_abraz), M["negro"], bisel=0.12, seg=2)
    return {"x": x, "ri": ri, "ro": ro, "area": area, "por_ml": por_ml, "h0": h0, "ztip": ztip, "ztop": ztop, "zt": zt, "rt": rt, "largo_embolo": largo_e,
            "abrazadera": [aro, taco], "z_abraz": z_abraz}


def hacer_base(abrazaderas, jeringas):
    tabla = c.caja("tabla", (BW, BD, BH), (0, 0, BH / 2), M["madera"], bisel=0.18)
    resp = c.caja("respaldo", (RW, RG, RH), (0, Y_RESP + RG / 2, BH + RH / 2 - 0.0005), M["madera"], bisel=0.18)
    # §14: dos tornillos de cabeza abombada por abrazadera (arriba y abajo de su taco, en la cara del respaldo) y el logo al frente
    tor = []
    for j in jeringas:
        for k, dz in enumerate((-0.0088, 0.0088)):
            tor += c.tornillo(f"tornillo_{round(j['x'] * 1000)}_{k}", (j["x"], Y_RESP - 0.0001, j["z_abraz"] + dz), (0, -1, 0), r=0.0019, giro=35 + 50 * k)
    marca = c.logo(None, 0.0058, Matrix.Translation((-0.062, -BD / 2 - 0.0002, BH / 2)) @ c.FRENTE)
    base = c.unir([tabla, resp] + abrazaderas + tor + [marca], PRE + "base")
    print("GASTADO base", c.gastar(base, "madera", "madera_gastada"), c.gastar(base, "negro", "negro_gastado"))
    c.parte(base, PRE + "base", 0.0012, piv=(0, 0, 0))


def hacer_abrazadera_grande(gr):
    ab = c.unir(gr["abrazadera"], PRE + "abrazadera_grande")
    print("GASTADO abrazadera_grande", c.gastar(ab, "negro", "negro_gastado"))
    c.parte(ab, PRE + "abrazadera_grande", 0.0008, piv=(gr["x"], Y_RESP, gr["z_abraz"]))


def hacer_trapo():
    """Franela doblada en cuatro: losa blanda con las orillas de sobrehilado rojo en los dos lados abiertos."""
    L_, W_, G_ = D["trapo_m"]["valor"]
    cx, cy = D["trapo_mesa_m"]["valor"]
    cuerpo = c.losa("trapo", L_, W_, 0.012, [(0.0025, 0.0), (0.0004, 0.0012), (0.0, 0.0030), (0.0004, G_ - 0.0012), (0.0030, G_)], M["franela"], c=(cx, cy), seg=5)
    piezas = [cuerpo]
    # pliegue: el doblez de enfrente un poco abombado (otra capa de franela que asoma)
    piezas.append(c.caja("trapo_doblez", (L_ - 0.010, 0.006, G_ * 0.55), (cx, cy - W_ / 2 + 0.0026, G_ * 0.45), M["franela"], bisel=0.45, seg=3))
    # sobrehilado: tiras delgadas sobre la orilla de atrás y la derecha
    piezas.append(c.caja("trapo_orilla_a", (L_ - 0.008, 0.0022, 0.0007), (cx, cy + W_ / 2 - 0.0036, G_ - 0.00025), M["orilla"], bisel=0.3, seg=2))
    piezas.append(c.caja("trapo_orilla_b", (0.0022, W_ - 0.008, 0.0007), (cx + L_ / 2 - 0.0036, cy, G_ - 0.00025), M["orilla"], bisel=0.3, seg=2))
    tr = c.unir(piezas, PRE + "trapo")
    c.parte(tr, PRE + "trapo", 0.0008, piv=(cx, cy, 0))
    return tr


def acostar(j, clave):
    """La jeringa de repuesto, acostada en la mesa sobre sus aletas, con la punta a la izquierda (eje del barril en +X)."""
    mx, my = D[clave]["mesa_m"]["valor"]
    b = j["barril"]
    b.rotation_euler = (math.radians(90), 0.0, math.radians(90))
    b.location = (mx, my, j["aleta"][1] / 2 + 0.0003)
    bpy.context.view_layer.update()


def hacer_manguera(ch, gr):
    zf, rho = D["manguera_fondo_z_m"]["valor"], D["manguera_radio_curva_m"]["valor"]

    def ruta(z_ini, z_fin):
        p = [(ch["x"], 0, z_ini)]
        for a in range(180, 271, 9):
            p.append((ch["x"] + rho + rho * math.cos(math.radians(a)), 0, zf + rho + rho * math.sin(math.radians(a))))
        for a in range(270, 361, 9):
            p.append((gr["x"] - rho + rho * math.cos(math.radians(a)), 0, zf + rho + rho * math.sin(math.radians(a))))
        p.append((gr["x"], 0, z_fin))
        return p

    man = tubo2("manguera", ruta(ch["ztip"] + 0.0070, gr["ztip"] + 0.0070), MANG_RO, M["manguera"], 14, False)
    man.visible_shadow = False
    man = c.unir([man], PRE + "manguera")
    c.parte(man, PRE + "manguera", None, piv=(0, 0, zf))
    agua = tubo2("agua_manguera", ruta(ch["ztip"] - 0.0004, gr["ztip"] - 0.0004), MANG_RI - 0.0002, M["agua"], 10, True)
    agua.visible_shadow = False
    agua = c.unir([agua], PRE + "agua_manguera")
    c.parte(agua, PRE + "agua_manguera", None, piv=(0, 0, zf))
    c.colgar_de(agua, man)
    rb, lb = MANG_RI - 0.0001, 0.009
    bur = c.torneado("burbuja", [(0.0, -lb / 2), (rb * 0.7, -lb / 2 + 0.0005), (rb, -lb / 2 + 0.0016), (rb, lb / 2 - 0.0016), (rb * 0.7, lb / 2 - 0.0005), (0.0, lb / 2)], 12,
                     M["aire"], abajo=False, arriba=False, marco=c.hacia((1, 0, 0), (0.006, 0, zf)))
    bur.visible_shadow = False
    bur = c.unir([bur], PRE + "burbuja")
    c.parte(bur, PRE + "burbuja", None, piv=(0.006, 0, zf))
    c.colgar_de(bur, man)
    largo = sum((Vector(a) - Vector(b)).length for a, b in zip(ruta(ch["ztip"], gr["ztip"]), ruta(ch["ztip"], gr["ztip"])[1:]))
    return largo


def hacer_plato_y_carga(gr):
    dp, tp = D["plato_m"]["valor"]
    rp, x, rt = dp / 2, gr["x"], gr["rt"]
    zp = gr["zt"] + 0.0002
    T = Matrix.Translation((x, 0, 0))
    plato = c.torneado("plato", [(0.0, zp), (rt + 0.0004, zp), (rt + 0.0004, zp - 0.0030), (rt + 0.0024, zp - 0.0030), (rt + 0.0024, zp), (rp - 0.0008, zp), (rp, zp + 0.0008),
                                 (rp, zp + tp + 0.0006), (rp - 0.0008, zp + tp + 0.0014), (rp - 0.0020, zp + tp), (0.0, zp + tp)], 40, M["negro"], abajo=False, arriba=False, marco=T)
    plato = c.unir([plato], PRE + "plato")
    c.parte(plato, PRE + "plato", 0.0008, piv=(x, 0, zp))
    c.colgar_de(plato, c.PARTES[PRE + "embolo_grande"])

    dc, hc, ht = D["carga_m"]["valor"]
    rc, zc = dc / 2, zp + tp + 0.0002
    cil = c.torneado("pesa", [(0.0, zc), (rc - 0.0012, zc), (rc, zc + 0.0012), (rc, zc + hc - 0.0012), (rc - 0.0012, zc + hc), (0.0, zc + hc)], 36, M["laton"], abajo=False, arriba=False, marco=T)
    r_aro, r_al = 0.0050, 0.0011
    z_aro = zc + ht - r_aro - r_al
    cuello = c.torneado("pesa_cuello", [(0.0016, zc + hc - 0.0002), (0.0016, z_aro - r_aro + 0.0006)], 10, M["laton"], marco=T)
    aro = formas.toro("pesa_gancho", r_aro, r_al, (x, 0, z_aro), M["laton"], n=24, m=8)
    aro.rotation_euler = (math.radians(90), 0, 0)
    rot = c.grabado_cilindro("pesa_rotulo", "100 g", 0.0048, rc, FRENTE_PHI, zc + hc / 2, T, M["grabado_negro"])
    rot.visible_shadow = False
    pesa = c.unir([cil, cuello, aro, rot], PRE + "carga")
    c.parte(pesa, PRE + "carga", 0.0007, piv=(x, 0, zc))
    c.colgar_de(pesa, plato)
    return zp, zc


def hacer_regla():
    w, g, largo = D["regla_m"]["valor"]
    cero = D["regla_cero_m"]["valor"]
    x0, yf, zb = D["regla_x_m"]["valor"], Y_RESP - 0.0008 - g, BH + 0.0002
    cuerpo = c.caja("regla", (w, g, largo), (x0, yf + g / 2, zb + largo / 2), M["regla"], bisel=0.2, seg=2)
    y = yf - 0.00012
    xl = x0 - w / 2 + 0.0006
    quads, piezas = [], [cuerpo]
    for mm in range(151):
        z = zb + cero + mm * 0.001
        ln = 0.0075 if mm % 10 == 0 else (0.0055 if mm % 5 == 0 else 0.0036)
        t = 0.00032 if mm % 10 == 0 else 0.00024
        quads.append(((xl, y, z - t / 2), (xl + ln, y, z - t / 2), (xl + ln, y, z + t / 2), (xl, y, z + t / 2)))
        if mm % 10 == 0:
            piezas.append(c.grabado("regla_n", str(mm // 10), 0.0040, Matrix.Translation((xl + 0.0128, y, z)) @ c.FRENTE, M["grabado_negro"]))
    piezas.append(c.grabado("regla_cm", "cm", 0.0030, Matrix.Translation((xl + 0.0195, y, zb + cero + 0.005)) @ c.FRENTE, M["grabado_negro"]))
    piezas.append(c.cuadros("regla_rayas", quads, M["grabado_negro"]))
    for o in piezas[1:]:
        o.visible_shadow = False
    regla = c.unir(piezas, PRE + "regla")
    c.parte(regla, PRE + "regla", 0.0006, piv=(x0, yf + g / 2, zb))
    return {"x": x0, "y": yf + g / 2, "z_base": zb, "z_cero": zb + cero}


CH = jeringa("chica", "chico", Z0 + 0.0590)
GR = jeringa("grande", "grande", Z0 + 0.0865)
DIEZ = jeringa("diez", "diez")
CINC = jeringa("cincuenta", "cincuenta")
hacer_base(CH["abrazadera"], [CH, GR])
hacer_abrazadera_grande(GR)
hacer_trapo()
acostar(DIEZ, "diez")
acostar(CINC, "cincuenta")
LARGO_MANG = hacer_manguera(CH, GR)
ZP, ZC = hacer_plato_y_carga(GR)
REGLA = hacer_regla()
P = c.PARTES
c.choques(permitidos=[(PRE + "agua_manguera", PRE + "burbuja"), (PRE + "abrazadera_grande", PRE + "base")])   # el taco va atornillado al respaldo
raiz, heroe, cuenta = c.armar("prensa_jeringas")
mesa = c.mesa()

P[PRE + "burbuja"].hide_render = True                              # oculta por defecto: solo aparece si no se purgó
vista = [o for n, o in P.items() if n != PRE + "burbuja"]
c.render(vista, os.path.join(CAPTURAS, "frente.jpg"), 900, (0.0, -1.0, 0.10))
c.render(vista, os.path.join(CAPTURAS, "isometrico.jpg"), 1100, c.revision.DIR_TALLER)
c.render(vista, os.path.join(CAPTURAS, "isometrico-400.jpg"), 400, c.revision.DIR_TALLER)
c.render([P[PRE + "barril_chico"], P[PRE + "barril_grande"]], os.path.join(CAPTURAS, "cerca-escalas.jpg"), 1300, (0.0, -1.0, 0.12))
c.revision.render_silueta(vista, [mesa, P[PRE + "burbuja"]], os.path.join(CAPTURAS, "silueta-400.png"), 400)
c.portada(vista, [mesa, P[PRE + "burbuja"]], os.path.join(CARPETA, "portada.webp"), alto=1200)

# pose «carga levantada»: el émbolo chico baja todo su recorrido; el grande sube Δh × (A_chica ÷ A_grande)
dh_c = CH["h0"]
dh_g = dh_c * CH["area"] / GR["area"]
P[PRE + "embolo_chico"].location.z -= dh_c
P[PRE + "agua_chica"].hide_render = True
P[PRE + "embolo_grande"].location.z += dh_g
P[PRE + "agua_grande"].scale.z = (GR["h0"] + dh_g - 0.0002) / (GR["h0"] - 0.0002)
bpy.context.view_layer.update()
c.render(vista, os.path.join(CAPTURAS, "carga-levantada.jpg"), 1100, (0.25, -1.0, 0.22))
# con aire: la burbuja a la vista en la manguera
P[PRE + "burbuja"].hide_render = False
c.render([P[PRE + "manguera"]], os.path.join(CAPTURAS, "cerca-burbuja.jpg"), 1100, (0.0, -1.0, 0.25))
P[PRE + "burbuja"].hide_render = True
P[PRE + "embolo_chico"].location.z += dh_c
P[PRE + "agua_chica"].hide_render = False
P[PRE + "embolo_grande"].location.z -= dh_g
P[PRE + "agua_grande"].scale.z = 1.0
bpy.context.view_layer.update()

c.informe(cuenta, heroe)
print("DATO", json.dumps({
    "z_cero": Z0,
    "chica": {k: round(CH[k], 6) for k in ("x", "ri", "ro", "area", "por_ml", "h0", "ztip", "ztop", "zt", "largo_embolo")},
    "grande": {k: round(GR[k], 6) for k in ("x", "ri", "ro", "area", "por_ml", "h0", "ztip", "ztop", "zt", "largo_embolo")},
    "razon_de_areas": round(GR["area"] / CH["area"], 4), "dh_grande_por_recorrido_completo": round(dh_g, 6),
    "plato_z": round(ZP, 5), "carga_z": round(ZC, 5),
    "diez": {k: round(DIEZ[k], 6) for k in ("ri", "ro", "area", "por_ml", "h0", "ztip", "ztop", "zt", "rt", "largo_embolo")},
    "cincuenta": {k: round(CINC[k], 6) for k in ("ri", "ro", "area", "por_ml", "h0", "ztip", "ztop", "zt", "rt", "largo_embolo")},
    "grande_rt": round(GR["rt"], 6), "y_respaldo": Y_RESP, "regla": {k: round(x, 5) for k, x in REGLA.items()}, "largo_manguera_eje": round(LARGO_MANG, 4)}))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "prensa-jeringas-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "prensa-jeringas.glb"))
