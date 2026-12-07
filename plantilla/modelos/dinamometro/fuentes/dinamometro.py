"""Dinamómetro tubular escolar de 5 N / 500 g con división de 0.1 N / 10 g (referencia: Eisco PH0033C): tubo de
acrílico transparente con doble escala impresa (N a la izquierda, g a la derecha), argolla, tuerca de ajuste de cero,
resorte, indicador coral con vástago y gancho; y un cilindro de aluminio con argolla para el principio de
Arquímedes. NPR del taller. Datos en ../datos.json. Sin marca.

Mundo: Z arriba, usuario en −Y, eje del tubo en x = y = 0. El dinamómetro está colgado (en el aire): el punto más
bajo del gancho sin carga queda en z_gancho_reposo y con 5 N baja hasta z = 0. El cilindro está de pie en la mesa.
Partes `dinamometro_*`. El indicador desliza en Z: baja m_por_newton por cada newton. El resorte tiene el pivote
arriba y se escala en Z.

    bash ../../balanza/fuentes/exportar.sh dinamometro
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
PRE = "dinamometro_"
CARPETA = os.path.dirname(AQUI)
CAPTURAS = os.path.join(CARPETA, "capturas")
D = {k: (x["valor"] if isinstance(x, dict) else x) for k, x in json.load(open(os.path.join(CARPETA, "datos.json"), encoding="utf-8"))["modelo_3d"].items()}
c.iniciar()
M = c.M
M["acrilico"] = c.vidrio("acrilico_claro", "DCE8F0", alfa=0.17)
M["aluminio"] = c.metal("aluminio_pulido", 0.50, "C9CBD0")

R = D["d_tubo_m"] / 2
RI = R - D["pared_tubo_m"]
K = D["m_por_newton"]
G = D["g_m_s2"]
Z_H = D["z_gancho_reposo_m"]
RHO, R_AL = 0.0060, 0.0012                                   # gancho: radio de la vuelta y del alambre
ZC_G = Z_H + R_AL + RHO                                      # centro de la vuelta del gancho
Z_CAP0, Z_T0, Z_T1, Z_CAP1 = Z_H + 0.040, Z_H + 0.050, Z_H + 0.220, Z_H + 0.232
Z_CERO = Z_H + 0.162                                         # raya de 0 (indicador sin carga)
RE, RW_, L_RES, N_ESP = D["resorte_m"]
Z_RES1 = Z_CERO + 0.0035 + L_RES                             # eje del alambre, arriba
FRENTE_PHI = -math.pi / 2


def tubo2(nombre, pts, r, mat, lados, tapas=True):
    bm = bmesh.new()
    an = formas.tubo(bm, [Vector(p) for p in pts], [r] * len(pts), lados=lados, tapa=tapas)
    if tapas:
        bm.faces.new(an[-1])
    return c.malla(nombre, bm, mat)


def hacer_tubo():
    pared = c.torneado("pared", [(RI, Z_T0), (R, Z_T0), (R, Z_T1), (RI, Z_T1), (RI, Z_T0)], 48, M["acrilico"], abajo=False, arriba=False)
    pared.visible_shadow = False
    tapa0 = c.torneado("tapa_abajo", [(0.0032, Z_CAP0), (R - 0.0006, Z_CAP0), (R + 0.0008, Z_CAP0 + 0.0014), (R + 0.0008, Z_T0 - 0.0002), (0.0032, Z_T0 - 0.0002), (0.0032, Z_CAP0)],
                       48, M["negro"], abajo=False, arriba=False)
    tapa1 = c.torneado("tapa_arriba", [(0.0022, Z_T1 + 0.0002), (R + 0.0008, Z_T1 + 0.0002), (R + 0.0008, Z_CAP1 - 0.0014), (R - 0.0006, Z_CAP1), (0.0022, Z_CAP1), (0.0022, Z_T1 + 0.0002)],
                       48, M["negro"], abajo=False, arriba=False)
    ext = [(R, Z_T0), (R, Z_T1)]
    quads, textos = [], []
    hueco = 0.0024                                           # media ventana libre al centro, para ver el indicador

    def raya(z, largo, lado):
        return v.raya(ext, z, FRENTE_PHI + lado * (hueco + largo / 2) / R, largo / 2 / R, 0.00032)

    for k in range(round(D["capacidad_N"] / D["division_N"]) + 1):                  # newtons, a la izquierda
        z = Z_CERO - k * D["division_N"] * K
        largo = 0.0046 if k % 10 == 0 else (0.0034 if k % 5 == 0 else 0.0022)
        quads += raya(z, largo, -1)
        if k % 10 == 0:
            textos.append(v.texto_pared("n", str(k // 10), 0.0034, ext, FRENTE_PHI - (hueco + 0.0046 + 0.0022) / R, z, M["grabado_negro"]))
    for k in range(round(D["capacidad_g"] / D["division_g"]) + 1):                  # gramos, a la derecha: peso = masa × g
        z = Z_CERO - k * D["division_g"] / 1000 * G * K
        largo = 0.0046 if k % 10 == 0 else (0.0034 if k % 5 == 0 else 0.0022)
        quads += raya(z, largo, 1)
        if k % 10 == 0:
            txt = str(k * D["division_g"])
            textos.append(v.texto_pared("g", txt, 0.0027, ext, FRENTE_PHI + (hueco + 0.0046 + 0.0012 + 0.0009 * len(txt)) / R, z, M["grabado_negro"]))
    textos.append(v.texto_pared("uN", "N", 0.0042, ext, FRENTE_PHI - (hueco + 0.0030) / R, Z_CERO + 0.0075, M["grabado_negro"]))
    textos.append(v.texto_pared("ug", "g", 0.0042, ext, FRENTE_PHI + (hueco + 0.0030) / R, Z_CERO + 0.0075, M["grabado_negro"]))
    rayas = c.cuadros("rayas", quads, M["grabado_negro"])
    rayas.visible_shadow = False
    tb = c.unir([pared, tapa0, tapa1, rayas] + textos, PRE + "tubo")
    c.parte(tb, PRE + "tubo", None, piv=(0, 0, Z_CERO))
    return tb


def hacer_argolla(tb):
    z0 = Z_CAP1 + 0.0004
    pts = [(0.0095 * math.cos(math.radians(a)), 0, z0 + 0.0208 * math.sin(math.radians(a))) for a in range(0, 181, 10)]
    ar = c.unir([tubo2("argolla", pts, R_AL, M["cromo"], 8)], PRE + "argolla")
    c.parte(ar, PRE + "argolla", 0.0005, piv=(0, 0, Z_CAP1))
    c.colgar_de(ar, tb)
    return z0 + 0.0208 + R_AL


def hacer_cero(tb):
    z0 = Z_CAP1 + 0.0002
    tuerca = c.perilla("cero", 0.0058, 0.0052, 14, Matrix.Translation((0, 0, z0)), M["negro"])
    z_ancla = Z_RES1 + RW_ + 0.0005
    varilla = c.torneado("cero_varilla", [(0.0, z_ancla), (0.0040, z_ancla), (0.0040, z_ancla + 0.0014), (0.0015, z_ancla + 0.0014), (0.0015, z0 + 0.0030), (0.0, z0 + 0.0030)], 14, M["acero"],
                         abajo=False, arriba=False)
    ce = c.unir(tuerca + [varilla], PRE + "cero")
    c.parte(ce, PRE + "cero", 0.0005, piv=(0, 0, z0))
    c.colgar_de(ce, tb)


def hacer_resorte(tb):
    n = int(N_ESP * 14)
    pts = [(RE * math.cos(2 * math.pi * N_ESP * t), RE * math.sin(2 * math.pi * N_ESP * t), Z_RES1 - L_RES * t) for t in (i / n for i in range(n + 1))]
    re = c.unir([tubo2("resorte", pts, RW_, M["cromo"], 6)], PRE + "resorte")
    c.parte(re, PRE + "resorte", None, piv=(0, 0, Z_RES1 + RW_))
    c.colgar_de(re, tb)
    return (Z_RES1 + RW_) - (Z_CERO + 0.0035 - RW_)          # largo en reposo, de extremo a extremo


def hacer_indicador(tb):
    ri = RI - 0.0007
    disco = c.torneado("indicador", [(0.0, Z_CERO - 0.0022), (0.0040, Z_CERO - 0.0022), (0.0046, Z_CERO - 0.0008), (ri - 0.0004, Z_CERO - 0.0008), (ri, Z_CERO - 0.0004), (ri, Z_CERO + 0.0004),
                                     (ri - 0.0004, Z_CERO + 0.0008), (0.0046, Z_CERO + 0.0008), (0.0034, Z_CERO + 0.0020), (0.0, Z_CERO + 0.0020)], 36, M["coral"], abajo=False, arriba=False)
    z_v0 = ZC_G + 2.0 * RHO
    vast = c.torneado("vastago", [(0.0, z_v0 - 0.0006), (0.0025, z_v0), (0.0025, Z_CERO - 0.0018), (0.0, Z_CERO - 0.0018)], 12, M["acero"], abajo=False, arriba=False)
    # gancho: baja por el eje, se abre a la izquierda y da la vuelta; el punto de apoyo (abajo) queda sobre el eje
    pts = [(0.0, 0, ZC_G + 2.6 * RHO), (0.0, 0, ZC_G + 2.0 * RHO), (-0.15 * RHO, 0, ZC_G + 1.45 * RHO)]
    pts += [(RHO * math.cos(math.radians(a)), 0, ZC_G + RHO * math.sin(math.radians(a))) for a in range(120, 401, 14)]
    gancho = tubo2("gancho", c.catmull(pts, 2), R_AL, M["acero"], 8)
    ind = c.unir([disco, vast, gancho], PRE + "indicador")
    c.parte(ind, PRE + "indicador", 0.0005, piv=(0, 0, Z_CERO))
    c.colgar_de(ind, tb)


def hacer_cilindro():
    dc, hc = D["cilindro_m"]
    x, y = D["cilindro_xy_m"]
    r = dc / 2
    T = Matrix.Translation((x, y, 0))
    cil = c.torneado("cilindro", [(0.0, 0.0), (r - 0.0012, 0.0), (r, 0.0012), (r, hc - 0.0012), (r - 0.0012, hc), (0.0, hc)], 36, M["aluminio"], abajo=False, arriba=False, marco=T)
    r_aro, r_al = 0.0050, 0.0010
    z_aro = hc + 0.0042
    cuello = c.torneado("cil_cuello", [(0.0014, hc - 0.0002), (0.0014, z_aro - r_aro + 0.0005)], 10, M["acero"], marco=T)
    aro = formas.toro("cil_argolla", r_aro, r_al, (x, y, z_aro), M["acero"], n=24, m=8)
    aro.rotation_euler = (0, math.radians(90), 0)                                  # plano YZ: cruza al gancho (plano XZ)
    ci = c.unir([cil, cuello, aro], PRE + "cilindro")
    c.parte(ci, PRE + "cilindro", 0.0007, piv=(x, y, 0))
    vol = math.pi * r * r * hc
    return {"volumen_cm3": vol * 1e6, "z_apoyo_argolla": z_aro + r_aro, "x": x, "y": y}


TB = hacer_tubo()
Z_ARRIBA = hacer_argolla(TB)
hacer_cero(TB)
L0 = hacer_resorte(TB)
hacer_indicador(TB)
CIL = hacer_cilindro()
P = c.PARTES
c.choques()
raiz, heroe, cuenta = c.armar("dinamometro")
mesa = c.mesa()

c.render(heroe, os.path.join(CAPTURAS, "frente.jpg"), 900, (0.0, -1.0, 0.10))
c.render(heroe, os.path.join(CAPTURAS, "isometrico.jpg"), 1100, c.revision.DIR_TALLER)
c.render(heroe, os.path.join(CAPTURAS, "isometrico-400.jpg"), 400, c.revision.DIR_TALLER)
c.revision.render_silueta(heroe, [mesa], os.path.join(CAPTURAS, "silueta-400.png"), 400)
c.portada(heroe, [mesa], os.path.join(CARPETA, "portada.webp"), alto=1300)

# pose «cilindro colgado»: el indicador baja lo que corresponde al peso del cilindro (aluminio de 2.70 g/cm³)
masa_kg = CIL["volumen_cm3"] * 2.70 / 1000
peso = masa_kg * G
empuje = 1000 * G * CIL["volumen_cm3"] * 1e-6
dz = peso * K
P[PRE + "indicador"].location.z -= dz
P[PRE + "resorte"].scale.z = (L0 + dz) / L0
z_base_colgado = (ZC_G - RHO - dz) + R_AL + 0.0010 + 0.0002 - CIL["z_apoyo_argolla"]
P[PRE + "cilindro"].location = (0, 0, z_base_colgado)
bpy.context.view_layer.update()
c.render(heroe, os.path.join(CAPTURAS, "cilindro-colgado.jpg"), 900, (0.0, -1.0, 0.10))
marcas = [v.marca(p) for p in ((-0.022, 0, Z_CERO + 0.014), (0.022, 0, Z_CERO + 0.014), (-0.022, 0, Z_CERO - 0.036), (0.022, 0, Z_CERO - 0.036))]
c.render(marcas, os.path.join(CAPTURAS, "cerca-lectura.jpg"), 1200, (0.0, -1.0, 0.06))
P[PRE + "indicador"].location.z += dz
P[PRE + "resorte"].scale.z = 1.0
P[PRE + "cilindro"].location = (CIL["x"], CIL["y"], 0)
bpy.context.view_layer.update()

c.informe(cuenta, heroe)
print("DATO", json.dumps({"z_cero": round(Z_CERO, 5), "z_5N": round(Z_CERO - 5 * K, 5), "z_500g": round(Z_CERO - 0.5 * G * K, 5), "m_por_newton": K, "resorte_largo_reposo": round(L0, 5),
                          "resorte_pivote_z": round(Z_RES1 + RW_, 5), "tubo_z": [round(Z_CAP0, 4), round(Z_CAP1, 4)], "z_arriba": round(Z_ARRIBA, 4),
                          "largo_total": round(Z_ARRIBA - Z_H, 4), "gancho_centro_z": round(ZC_G, 5), "cilindro": {k: round(x, 5) for k, x in CIL.items()},
                          "cilindro_masa_g": round(masa_kg * 1000, 2), "cilindro_peso_N": round(peso, 4), "empuje_N": round(empuje, 4), "peso_aparente_N": round(peso - empuje, 4),
                          "indicador_baja_m": round(dz, 5), "z_base_cilindro_colgado": round(z_base_colgado, 5)}))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "dinamometro-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "dinamometro.glb"))
