"""Embudo de vidrio de tallo corto (referencia: PYREX 6180-75: boca de 75 mm, 60°, tallo de 75 × 8 mm) con su
papel filtro de 125 mm doblado en cono, en NPR del taller.

Un círculo de 125 mm doblado en cuatro forma un cono de 60° exacto (generatriz 62.5 mm): asienta parejo en el embudo
y queda ≈ 7 mm debajo del borde. Un lado del cono es de una capa y el otro de tres. Sin marca.

Mundo: Z arriba, usuario en −Y, eje en x = y = 0, PUNTA DEL TALLO en z = 0 (la página lo asienta en el anillo).
Partes `embudo_*`: cuerpo, papel, residuo (arena retenida), líquido = interior del papel completo (la página lo
recorta al nivel) y gota (la página la repite al gotear).

    bash ../../balanza/fuentes/exportar.sh embudo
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

CARPETA = os.path.dirname(AQUI)
CAPTURAS = os.path.join(CARPETA, "capturas")
D = json.load(open(os.path.join(CARPETA, "datos.json"), encoding="utf-8"))["modelo_3d"]
c.iniciar()
M = v.materiales_vidrio(c.M)
M["papel"] = c.toon("papel_filtro", "F3EFE6", papel=1.0, giro_sombra=0.05, sat_sombra=1.0, sombra=0.80)

T = math.tan(math.radians(D["medio_angulo_grados"]["valor"]))
COS = math.cos(math.radians(D["medio_angulo_grados"]["valor"]))
RTOP = D["diametro_superior_m"]["valor"] / 2
ZS = D["largo_del_tallo_m"]["valor"]
RS = D["diametro_del_tallo_m"]["valor"] / 2
PARED = D["grosor_de_pared_m"]["valor"]
RIS = RS - 0.0014
ZTOP = ZS + (RTOP - RS) / T                       # borde: 133 mm
G = 0.125 / 2                                     # generatriz del papel = radio del círculo (62.5 mm)


def r_ext(z):
    return RS + (z - ZS) * T


def r_int(z):
    return max(RIS, r_ext(z) - PARED / COS)


Z_GARGANTA = ZS + (RIS + PARED / COS - RS) / T    # donde el cono interior llega al tallo
Z_APICE = Z_GARGANTA - RIS / T                    # ápice (virtual) del cono interior del vidrio
Z_PAPEL = Z_APICE + 0.0007                        # ápice del papel (0.35 mm separado del vidrio)
Z_PAPEL_TOP = Z_PAPEL + G * COS                   # borde del papel
Z_DENTRO = Z_PAPEL + 0.0024                       # ápice del espacio libre dentro del papel (residuo y líquido)


def hacer_cuerpo():
    ext = [(RS - 0.0005, 0.0), (RS, 0.0007), (RS, ZS - 0.0030), (RS + 0.0004, ZS - 0.0008), (r_ext(ZS + 0.0030), ZS + 0.0030),
           (r_ext(ZTOP - 0.0030), ZTOP - 0.0030), (RTOP + 0.0006, ZTOP - 0.0018), (RTOP + 0.0012, ZTOP - 0.0008), (RTOP + 0.0008, ZTOP)]
    inte = [(RIS, 0.0), (RIS, Z_GARGANTA - 0.0010), (RIS + 0.0003, Z_GARGANTA + 0.0006), (r_int(Z_GARGANTA + 0.0040), Z_GARGANTA + 0.0040),
            (r_int(ZTOP - 0.0012), ZTOP - 0.0012), (RTOP - 0.0006, ZTOP)]
    ob = c.torneado("cuerpo", ext + list(reversed(inte)) + [ext[0]], 72, M["vidrio"], abajo=False, arriba=False)
    ob.visible_shadow = False
    cu = c.unir([ob], "embudo_cuerpo")
    cu.visible_shadow = False
    c.parte(cu, "embudo_cuerpo", None, piv=(0, 0, 0))


def cono(nombre, z_apice, z0, z1, mat, lados=64, a0=0.0, a1=2 * math.pi, grosor=0.0003):
    """Hoja de papel en cono (de z0 a z1), con grosor; si no da la vuelta completa, con sus orillas libres."""
    cerrado = abs(a1 - a0 - 2 * math.pi) < 1e-6
    n = lados if cerrado else max(8, round(lados * (a1 - a0) / (2 * math.pi)))
    dz = grosor / math.sin(math.radians(30))
    bm = bmesh.new()
    capas = []
    for zap in (z_apice, z_apice + dz):
        fila = []
        for z in (z0, (z0 + z1) / 2, z1):
            r = max((z - zap) * T, 0.00005)
            fila.append([bm.verts.new((r * math.cos(a0 + (a1 - a0) * k / n), r * math.sin(a0 + (a1 - a0) * k / n), z))
                         for k in range(n if cerrado else n + 1)])
        capas.append(fila)
    m = len(capas[0][0])
    for fila in capas:
        for a, b in zip(fila, fila[1:]):
            for k in range(m if cerrado else m - 1):
                j = (k + 1) % m
                bm.faces.new((a[k], a[j], b[j], b[k]))
    for i in (0, 2):                                  # canto de abajo y de arriba
        for k in range(m if cerrado else m - 1):
            j = (k + 1) % m
            bm.faces.new((capas[0][i][k], capas[0][i][j], capas[1][i][j], capas[1][i][k]))
    if not cerrado:                                   # orillas libres
        for k in (0, m - 1):
            for i in range(2):
                bm.faces.new((capas[0][i][k], capas[0][i + 1][k], capas[1][i + 1][k], capas[1][i][k]))
    return c.malla(nombre, bm, mat)


def hacer_papel():
    hoja = cono("papel", Z_PAPEL, Z_PAPEL + 0.0006, Z_PAPEL_TOP, M["papel"])
    # lado de tres capas: media vuelta más por dentro, con su orilla a la vista (hacia +X; el lado de una capa queda a −X)
    triple = cono("papel_triple", Z_PAPEL + 0.0008, Z_PAPEL + 0.0030, Z_PAPEL_TOP - 0.0006, M["papel"], a0=-math.pi / 2, a1=math.pi / 2,
                  grosor=0.0005)
    pa = c.unir([hoja, triple], "embudo_papel")
    pa.visible_shadow = False
    c.parte(pa, "embudo_papel", 0.0005, piv=(0, 0, Z_PAPEL))
    c.colgar_de(pa, c.PARTES["embudo_cuerpo"])


def interior_papel(z_hasta, holgura=0.0003):
    """Perfil del espacio dentro del papel, del ápice a z_hasta."""
    return [(0.0, Z_DENTRO), (max((z_hasta - Z_DENTRO) * T - holgura, 0.0), z_hasta)]


def hacer_contenido():
    # residuo: la arena que el papel detiene (cono macizo en la punta, superficie irregular)
    import random
    rnd = random.Random(5)
    alto = 0.0125
    pts = [(0.0, Z_DENTRO + 0.0004), ((alto * T - 0.0004), Z_DENTRO + alto), (alto * T * 0.6, Z_DENTRO + alto * 1.04), (0.0, Z_DENTRO + alto * 0.94)]
    res = c.torneado("residuo", pts, 36, M["arena"], abajo=False, arriba=False)
    for ve in res.data.vertices:
        if ve.co.z > Z_DENTRO + alto * 0.93 and math.hypot(ve.co.x, ve.co.y) < alto * T * 0.9:
            ve.co.z += (rnd.random() - 0.5) * 0.0016
    res = c.unir([res], "embudo_residuo")
    res.visible_shadow = False
    c.parte(res, "embudo_residuo", None, piv=(0, 0, Z_DENTRO))
    c.colgar_de(res, c.PARTES["embudo_papel"])

    z1 = Z_PAPEL_TOP - 0.0012
    pts = interior_papel(z1)
    liq = c.torneado("liquido", pts + [(0.0, z1)], 48, M["agua"], abajo=False, arriba=False)
    liq = c.unir([liq], "embudo_liquido")
    liq.visible_shadow = False
    c.parte(liq, "embudo_liquido", None, piv=(0, 0, Z_DENTRO))
    c.colgar_de(liq, c.PARTES["embudo_cuerpo"])

    gota = c.torneado("gota", [(0.0, -0.0068), (0.0013, -0.0062), (0.0021, -0.0048), (0.0020, -0.0034), (0.0012, -0.0018), (0.0004, -0.0006), (0.0, -0.0003)],
                      20, M["agua"], abajo=False, arriba=False)
    gota = c.unir([gota], "embudo_gota")
    gota.visible_shadow = False
    c.parte(gota, "embudo_gota", None, piv=(0, 0, 0))
    c.colgar_de(gota, c.PARTES["embudo_cuerpo"])


hacer_cuerpo()
hacer_papel()
hacer_contenido()
P = c.PARTES
c.choques(permitidos=[("embudo_liquido", "embudo_residuo")])
raiz, heroe, cuenta = c.armar("embudo")
mesa = c.mesa()
mesa.hide_render = True                               # el embudo no descansa en la mesa: va en el anillo

# pose de revisión: mezcla a media altura del papel y arena retenida
zn = Z_DENTRO + 0.034
nivel = c.torneado("nivel", interior_papel(zn) + [(0.0, zn)], 48, M["agua"], abajo=False, arriba=False)
nivel.visible_shadow = False
P["embudo_liquido"].hide_render = True
vista = [P["embudo_cuerpo"], P["embudo_gota"]]
c.render(vista, os.path.join(CAPTURAS, "frente.jpg"), 800, (0.0, -1.0, 0.06))
c.render(vista, os.path.join(CAPTURAS, "isometrico.jpg"), 1000, c.revision.DIR_TALLER)
c.render(vista, os.path.join(CAPTURAS, "isometrico-400.jpg"), 400, c.revision.DIR_TALLER)
nivel.hide_render = True
c.render([P["embudo_papel"]], os.path.join(CAPTURAS, "cerca-papel.jpg"), 1000, (0.25, -0.6, 1.0))
P["embudo_cuerpo"].hide_render = True
c.render([P["embudo_papel"]], os.path.join(CAPTURAS, "papel-solo.jpg"), 900, (0.35, -1.0, 0.55))
P["embudo_cuerpo"].hide_render = False
c.revision.render_silueta([P["embudo_cuerpo"]], [mesa, nivel] + [P[n] for n in ("embudo_liquido", "embudo_papel", "embudo_residuo", "embudo_gota")],
                          os.path.join(CAPTURAS, "silueta-400.png"), 400)
nivel.hide_render = False
c.portada(vista, [mesa], os.path.join(CARPETA, "portada.webp"), alto=1100)

c.informe(cuenta, heroe)
vol = lambda z: math.pi * ((z - Z_DENTRO) * T) ** 2 * (z - Z_DENTRO) / 3 * 1e6
print("DATO", json.dumps({"alto_total": round(ZTOP, 4), "z_papel_apice": round(Z_PAPEL, 4), "z_papel_borde": round(Z_PAPEL_TOP, 4), "z_dentro": round(Z_DENTRO, 4),
                          "capacidad_papel_mL": round(vol(Z_PAPEL_TOP - 0.0012), 1),
                          "niveles": [[ml, round(Z_DENTRO + (3 * ml * 1e-6 / (math.pi * T * T)) ** (1 / 3), 5)] for ml in (0, 5, 10, 20, 30, 40, 50)],
                          "diametro_exterior": {str(d): round(ZS + (d / 2000 - RS) / T, 4) for d in (40, 51, 60, 64)}}))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "embudo-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "embudo.glb"))
