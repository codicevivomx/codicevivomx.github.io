"""Soporte universal: base de hierro de 16 × 23 cm, varilla de 60 cm × 11 mm, anillo de 60 mm de interior con nuez y
tornillo de mariposa, tela de alambre con centro cerámico y pinza con nuez para el termómetro. NPR del taller.

Datos en ../datos.json. Sin la marca del fabricante: logo «amoxtli» al frente de la base, brida con cuatro tornillos y
cantos gastados (estándar §14).

Mundo: Z arriba, usuario en −Y. El EJE DEL ANILLO es x = y = 0 (ahí se alinean embudo, vaso, mechero y termómetro);
la varilla queda atrás, en y = +0.110. Base en z = 0.
Partes `soporte_*`: el anillo y la pinza tienen su origen en el eje de la varilla, a su altura (se deslizan en Z).

    bash ../../balanza/fuentes/exportar.sh soporte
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

formas = c.formas
CARPETA = os.path.dirname(AQUI)
CAPTURAS = os.path.join(CARPETA, "capturas")
D = json.load(open(os.path.join(CARPETA, "datos.json"), encoding="utf-8"))["modelo_3d"]
c.iniciar()
M = c.M
M["hierro"] = c.toon("hierro_pintado", "3A3D45", papel=0.5, sombra=0.62, luz=1.4, borde=0.35)
M["ceramica"] = c.toon("ceramica", "EDE9DF", papel=0.8, giro_sombra=0.05, sat_sombra=1.0, sombra=0.8)
M["malla"] = c.toon("tela_alambre", "8C8F96", papel=0.2)
M["hule"] = c.toon("hule_pinza", "B5523B", papel=0.0, giro_sombra=0.0, sat_sombra=1.0, sombra=0.75)

BX, BY = D["base_m"]["valor"]
GB = D["grosor_de_la_base_m"]["valor"]
LV = D["largo_de_la_varilla_m"]["valor"]
RV = D["diametro_de_la_varilla_m"]["valor"] / 2
RA = D["anillo_interior_m"]["valor"] / 2
RB = D["anillo_barra_m"]["valor"] / 2
YV = D["distancia_varilla_anillo_m"]["valor"]            # la varilla, detrás del eje del anillo
ZA = D["altura_inicial_del_anillo_m"]["valor"]
TELA = D["tela_m"]["valor"]
ZP = 0.46                                                # altura inicial de la pinza


def cil(nombre, r, p0, p1, mat, lados=20, b=0.0):
    p0, p1 = Vector(p0), Vector(p1)
    L = (p1 - p0).length
    perfil = [(r - b, 0.0), (r, b), (r, L - b), (r - b, L)] if b else [(r, 0.0), (r, L)]
    return c.torneado(nombre, perfil, lados, mat, marco=c.hacia(p1 - p0, p0))


def hacer_base():
    yc = YV + 0.030 - BY / 2                              # la varilla queda a 30 mm de la orilla de atrás
    losa = c.losa("base", BX, BY, 0.014, [(0.004, 0.0), (0.0, 0.004), (0.0, GB - 0.004), (0.003, GB)], M["hierro"], c=(0.0, yc))
    cubo = c.torneado("cubo", [(0.016, GB - 0.0005), (0.015, GB + 0.004), (0.0105, GB + 0.009), (0.0, GB + 0.009)], 32, M["hierro"], abajo=False,
                      arriba=False, marco=Matrix.Translation((0, YV, 0)))
    # §14: brida donde entra la varilla, con cuatro tornillos a la vista, y el logo grabado al frente de la base
    brida = c.torneado("brida", [(0.0, GB - 0.0005), (0.0235, GB - 0.0005), (0.0240, GB + 0.0004), (0.0232, GB + 0.0026), (0.0, GB + 0.0026)], 40,
                       M["hierro"], abajo=False, arriba=False, marco=Matrix.Translation((0, YV, 0)))
    tor = []
    for k in range(4):
        a = math.radians(45 + 90 * k)
        tor += c.tornillo(f"tornillo_brida_{k}", (0.0195 * math.cos(a), YV + 0.0195 * math.sin(a), GB + 0.0026), (0, 0, 1), r=0.0019, giro=25 * k)
    marca = c.logo(None, 0.0095, Matrix.Translation((0.0, yc - BY / 2 + 0.016, GB + 0.0002)))
    b = c.unir([losa, cubo, brida, *tor, marca], "soporte_base")
    print("GASTADO soporte_base", c.gastar(b, "hierro", "negro_gastado"))
    c.parte(b, "soporte_base", 0.0014)
    va = c.torneado("varilla", [(0.0, GB + 0.0092), (RV, GB + 0.0092), (RV, LV + GB - 0.002), (RV - 0.0015, LV + GB), (0.0, LV + GB)], 24, M["cromo"],
                    abajo=False, arriba=False, marco=Matrix.Translation((0, YV, 0)))
    va = c.unir([va], "soporte_varilla")
    c.parte(va, "soporte_varilla", 0.0009, piv=(0, YV, GB + 0.009))
    c.colgar_de(va, b)


def nuez(z, mat):
    """Nuez: casquillo alrededor de la varilla (con holgura) y cuerpo hacia el frente; el tornillo va aparte."""
    ri, ro, h = RV + 0.0004, 0.0125, 0.024
    casq = c.torneado("nuez", [(ri, 0.0), (ro - 0.0015, 0.0), (ro, 0.0015), (ro, h - 0.0015), (ro - 0.0015, h), (ri, h), (ri, 0.0)], 28, mat,
                      abajo=False, arriba=False, marco=Matrix.Translation((0, YV, z - h / 2)))
    return [casq]


def mariposa(nombre, z):
    """Tornillo de mariposa: sale de la nuez hacia +X; su origen está en su eje (gira sobre X)."""
    x0 = 0.0127
    eje = cil("mar_eje", 0.0032, (x0, YV, z), (x0 + 0.012, YV, z), M["acero"], 14)
    alas = c.caja("mar_alas", (0.0045, 0.026, 0.011), (x0 + 0.0135, YV, z), M["acero"], bisel=0.3)
    m = c.unir([eje, alas], nombre)
    c.parte(m, nombre, 0.0006, piv=(x0, YV, z))
    return m


def hacer_anillo():
    obs = nuez(ZA, M["hierro"])
    # vástago de la nuez al anillo y aro (barra redonda de 7 mm)
    obs.append(cil("vastago", RB, (0, YV - 0.0120, ZA), (0, RA + 2 * RB - 0.0005, ZA), M["hierro"], 16))
    obs.append(formas.toro("aro", RA + RB, RB, (0, 0, ZA), M["hierro"], n=64, m=14))
    an = c.unir(obs, "soporte_anillo")
    c.parte(an, "soporte_anillo", 0.0009, piv=(0, YV, ZA))
    c.colgar_de(mariposa("soporte_mariposa", ZA), an)

    # tela de alambre: cuadro de 125 mm sobre el aro, con el centro cerámico donde pega la flama
    zt = ZA + RB + 0.0002
    placa = c.caja("tela", (TELA, TELA, 0.0010), (0, 0, zt + 0.0005), M["malla"], bisel=0)
    quads = []
    paso = TELA / 26
    for k in range(1, 26):                                 # trama dibujada (alambres cruzados)
        d = -TELA / 2 + k * paso
        for zq, s in ((zt + 0.00106, 1), (zt - 0.00006, -1)):
            quads.append(((d - 0.0003, -TELA / 2, zq), (d + 0.0003, -TELA / 2, zq), (d + 0.0003, TELA / 2, zq), (d - 0.0003, TELA / 2, zq))[::s])
            quads.append(((-TELA / 2, d - 0.0003, zq), (TELA / 2, d - 0.0003, zq), (TELA / 2, d + 0.0003, zq), (-TELA / 2, d + 0.0003, zq))[::s])
    trama = c.cuadros("trama", quads, M["grabado_negro"])
    disco = c.torneado("ceramica", [(0.0, zt + 0.0011), (0.040, zt + 0.0011), (0.040, zt + 0.0019), (0.038, zt + 0.0022), (0.0, zt + 0.0022)], 48, M["ceramica"],
                       abajo=False, arriba=False)
    abajo = c.torneado("ceramica_abajo", [(0.0, zt - 0.0009), (0.0265, zt - 0.0009), (0.0280, zt - 0.0006), (0.0280, zt - 0.0001), (0.0, zt - 0.0001)], 48,
                       M["ceramica"], abajo=False, arriba=False)
    te = c.unir([placa, trama, disco, abajo], "soporte_tela")
    c.parte(te, "soporte_tela", 0.0006, piv=(0, 0, zt))
    c.colgar_de(te, an)


def hacer_pinza():
    obs = nuez(ZP, M["hierro"])
    obs.append(cil("pinza_barra", 0.004, (0, YV - 0.0120, ZP), (0, 0.022, ZP), M["cromo"], 16))
    obs.append(c.caja("pinza_puente", (0.034, 0.008, 0.012), (0, 0.020, ZP), M["hierro"], bisel=0.25))
    for s in (-1, 1):                                       # dos dedos con punta de hule; entre ellos queda el eje (x = y = 0)
        obs.append(c.caja(f"dedo_{s}", (0.005, 0.030, 0.010), (s * 0.0120, 0.004, ZP), M["hierro"], bisel=0.25))
        obs.append(c.caja(f"hule_{s}", (0.0060, 0.014, 0.012), (s * 0.0065, -0.002, ZP), M["hule"], bisel=0.3))
    pz = c.unir(obs, "soporte_pinza")
    c.parte(pz, "soporte_pinza", 0.0009, piv=(0, YV, ZP))
    c.colgar_de(mariposa("soporte_pinza_mariposa", ZP), pz)


hacer_base()
hacer_anillo()
hacer_pinza()
P = c.PARTES
c.choques()
raiz, heroe, cuenta = c.armar("soporte")
mesa = c.mesa()

c.render(heroe, os.path.join(CAPTURAS, "frente.jpg"), 700, (0.0, -1.0, 0.10))
c.render(heroe, os.path.join(CAPTURAS, "isometrico.jpg"), 900, c.revision.DIR_TALLER)
c.render(heroe, os.path.join(CAPTURAS, "isometrico-400.jpg"), 400, c.revision.DIR_TALLER)
c.render([P["soporte_anillo"], P["soporte_tela"], P["soporte_mariposa"]], os.path.join(CAPTURAS, "cerca-anillo.jpg"), 1100, (0.7, -1.0, 0.75))
c.render([P["soporte_pinza"], P["soporte_pinza_mariposa"]], os.path.join(CAPTURAS, "cerca-pinza.jpg"), 1000, (0.7, -1.0, 0.75))
c.revision.render_silueta(heroe, [mesa], os.path.join(CAPTURAS, "silueta-400.png"), 400)
c.portada(heroe, [mesa], os.path.join(CARPETA, "portada.webp"), alto=1400)
c.informe(cuenta, heroe)
print("DATO", json.dumps({"hueco_entre_hules_mm": round((0.0065 - 0.003) * 2000, 1), "z_tela": round(ZA + RB + 0.0002, 4), "z_anillo": ZA}))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "soporte-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "soporte.glb"))
