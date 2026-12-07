"""Calorímetro escolar de doble vaso de aluminio (referencia: Eisco PH0454A, sin resistencia): vaso exterior de
101.6 × 101.6 mm, anillo aislante, vaso interior de 63.5 × 63.5 mm (150 mL), tapa con dos orificios, tapón horadado
para el termómetro y agitador de alambre. NPR del taller. Datos en ../datos.json. Sin marca.

Mundo: Z arriba, usuario en −Y, eje en x = y = 0 (ahí entra el termómetro), base en z = 0.
Partes `calorimetro_*`. El vaso interior cuelga del anillo: no toca al exterior (cámara de aire).

    bash ../../balanza/fuentes/exportar.sh calorimetro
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
from mathutils import Matrix  # noqa: E402

formas = c.formas
CARPETA = os.path.dirname(AQUI)
CAPTURAS = os.path.join(CARPETA, "capturas")
D = json.load(open(os.path.join(CARPETA, "datos.json"), encoding="utf-8"))["modelo_3d"]
c.iniciar()
M = v.materiales_vidrio(c.M)
M["aluminio"] = c.metal("aluminio_pulido", 0.50, "C9CBD0")
M["aluminio_mate"] = c.toon("aluminio_interior", "D5D7DB", papel=0.2)           # interior de los vasos: mate, para ver el agua
M["plastico"] = c.toon("plastico_negro", "2B2D33", papel=0.3, sombra=0.62, luz=1.45, borde=0.35)
M["corcho"] = c.toon("corcho", "B98A5C", papel=1.0, giro_sombra=0.03, sat_sombra=1.0, sombra=0.75)

RO, HO = D["vaso_exterior_m"]["valor"][0] / 2, D["vaso_exterior_m"]["valor"][1]
RI, HI = D["vaso_interior_m"]["valor"][0] / 2, D["vaso_interior_m"]["valor"][1]
G = D["grosor_de_lamina_m"]["valor"]
Z_AN0, Z_AN1 = HO + 0.0002, HO + 0.0062                # anillo aislante, sobre el borde del vaso exterior
Z_TOP = Z_AN1 + 0.0027                                 # borde del vaso interior (su ceja descansa en el anillo)
Z_BOT = Z_TOP - HI                                     # fondo del vaso interior
Z_TA0, Z_TA1 = Z_TOP + 0.0004, Z_TOP + 0.0054          # tapa
X_AG = 0.022                                           # el agitador pasa por el orificio lateral, hacia +X
R_TERM = 0.0036                                        # paso del termómetro (Ø 6.5 mm) por el tapón


def vaso(nombre, r, z0, h, ceja, mat):
    """Vaso de lámina con borde enrollado (ceja hacia afuera)."""
    ext = [(0.0, z0), (r - 0.0030, z0), (r - 0.0008, z0 + 0.0010), (r, z0 + 0.0035), (r, z0 + h - 0.0030), (r + ceja * 0.5, z0 + h - 0.0022),
           (r + ceja, z0 + h - 0.0010), (r + ceja * 0.7, z0 + h)]
    inte = [(0.0, z0 + G), (r - 0.0030 - G, z0 + G), (r - G - 0.0006, z0 + G + 0.0012), (r - G, z0 + 0.0040), (r - G, z0 + h - 0.0012), (r + ceja * 0.3, z0 + h)]
    ob = v.recipiente(nombre, ext, inte, mat)
    ob.visible_shadow = True
    return ob, inte


def disco_agujeros(nombre, radios, z0, z1, hueco, mat, na=144):
    """Disco anular (radios crecientes) con celdas recortadas: hueco(i, j) dice si la celda (ángulo i, anillo j) es hueco."""
    bm = bmesh.new()
    paso = 2 * math.pi / na
    aba = [[bm.verts.new((r * math.cos(i * paso), r * math.sin(i * paso), z0)) for r in radios] for i in range(na)]
    arr = [[bm.verts.new((r * math.cos(i * paso), r * math.sin(i * paso), z1)) for r in radios] for i in range(na)]
    nr = len(radios) - 1

    def h(i, j):
        return 0 <= j < nr and hueco(i % na, j)

    for i in range(na):
        k = (i + 1) % na
        for j in range(nr):
            if h(i, j):
                continue
            bm.faces.new((arr[i][j], arr[i][j + 1], arr[k][j + 1], arr[k][j]))
            bm.faces.new((aba[i][j], aba[k][j], aba[k][j + 1], aba[i][j + 1]))
            if j == 0 or h(i, j - 1):
                bm.faces.new((aba[i][j], arr[i][j], arr[k][j], aba[k][j]))
            if j == nr - 1 or h(i, j + 1):
                bm.faces.new((aba[i][j + 1], aba[k][j + 1], arr[k][j + 1], arr[i][j + 1]))
            if h(i - 1, j):
                bm.faces.new((aba[i][j], aba[i][j + 1], arr[i][j + 1], arr[i][j]))
            if h(i + 1, j):
                bm.faces.new((aba[k][j], arr[k][j], arr[k][j + 1], aba[k][j + 1]))
    ob = c.malla(nombre, bm, mat)
    me = ob.data
    if hasattr(me, "set_sharp_from_angle"):
        me.set_sharp_from_angle(angle=math.radians(40))
    return ob


def hacer_vasos():
    ext, _ = vaso("vaso_exterior", RO, 0.0, HO, 0.0018, M["aluminio"])
    ve = c.unir([ext], "calorimetro_vaso_exterior")
    c.parte(ve, "calorimetro_vaso_exterior", 0.0011, piv=(0, 0, 0))

    # anillo aislante: descansa en el borde del vaso exterior, con un faldón que lo centra por dentro
    r_in = RI + 0.0009
    an = c.torneado("aislante", [(r_in, Z_AN0), (RO + 0.0030, Z_AN0), (RO + 0.0034, Z_AN0 + 0.0012), (RO + 0.0034, Z_AN1 - 0.0010), (RO + 0.0026, Z_AN1), (r_in, Z_AN1),
                                 (r_in, Z_AN0)], 64, M["plastico"], abajo=False, arriba=False)
    faldon = c.torneado("aislante_faldon", [(RO - 0.0050, HO - 0.0080), (RO - 0.0022, HO - 0.0080), (RO - 0.0022, Z_AN0 + 0.0002), (RO - 0.0050, Z_AN0 + 0.0002),
                                            (RO - 0.0050, HO - 0.0080)], 64, M["plastico"], abajo=False, arriba=False)
    ai = c.unir([an, faldon], "calorimetro_aislante")
    c.parte(ai, "calorimetro_aislante", 0.0008, piv=(0, 0, Z_AN0))

    inte_ob, inte = vaso("vaso_interior", RI, Z_BOT, HI, 0.0030, M["aluminio"])
    vi = c.unir([inte_ob], "calorimetro_vaso_interior")
    c.parte(vi, "calorimetro_vaso_interior", 0.0008, piv=(0, 0, Z_BOT))
    c.colgar_de(vi, ai)

    liq = c.unir([v.molde_interior("liquido", inte, M["agua"], z_hasta=Z_TOP - 0.004)], "calorimetro_liquido")
    liq.visible_shadow = False
    c.parte(liq, "calorimetro_liquido", None, piv=(0, 0, Z_BOT + G))
    c.colgar_de(liq, vi)
    return inte


def hacer_tapa():
    radios = [0.0090, 0.0190, 0.0250, RO + 0.0052]
    plato = disco_agujeros("tapa", radios, Z_TA0, Z_TA1, lambda i, j: j == 1 and (i < 3 or i >= 141), M["plastico"])
    labio = c.torneado("tapa_labio", [(RO + 0.0040, Z_AN0 + 0.0022), (RO + 0.0052, Z_AN0 + 0.0022), (RO + 0.0052, Z_TA0 + 0.0004), (RO + 0.0040, Z_TA0 + 0.0004),
                                      (RO + 0.0040, Z_AN0 + 0.0022)], 64, M["plastico"], abajo=False, arriba=False)
    tp = c.unir([plato, labio], "calorimetro_tapa")
    c.parte(tp, "calorimetro_tapa", 0.0009, piv=(0, 0, Z_TA0))

    # tapón horadado (corcho) para el termómetro: entra en el orificio central y descansa en su pestaña
    ta = c.torneado("tapon", [(R_TERM, Z_TA0 - 0.0006), (0.0086, Z_TA0 - 0.0006), (0.0086, Z_TA1 + 0.0002), (0.0118, Z_TA1 + 0.0002), (0.0112, Z_TA1 + 0.0062),
                              (R_TERM, Z_TA1 + 0.0062), (R_TERM, Z_TA0 - 0.0006)], 32, M["corcho"], abajo=False, arriba=False)
    tn = c.unir([ta], "calorimetro_tapon")
    c.parte(tn, "calorimetro_tapon", 0.0006, piv=(0, 0, Z_TA1 + 0.0002))
    c.colgar_de(tn, tp)

    # agitador: aro de alambre dentro del vaso, vástago por el orificio lateral y perilla aislante arriba
    z_aro = Z_BOT + 0.0080
    aro = formas.toro("ag_aro", X_AG, 0.0012, (0, 0, z_aro), M["acero"], n=48, m=8)
    vast = c.torneado("ag_vastago", [(0.0012, z_aro), (0.0012, Z_TA1 + 0.0420)], 10, M["acero"], marco=Matrix.Translation((X_AG, 0, 0)))
    per = c.torneado("ag_perilla", [(0.0, Z_TA1 + 0.0420), (0.0042, Z_TA1 + 0.0420), (0.0052, Z_TA1 + 0.0440), (0.0052, Z_TA1 + 0.0520), (0.0036, Z_TA1 + 0.0545),
                                    (0.0, Z_TA1 + 0.0548)], 20, M["plastico"], abajo=False, arriba=False, marco=Matrix.Translation((X_AG, 0, 0)))
    ag = c.unir([aro, vast, per], "calorimetro_agitador")
    c.parte(ag, "calorimetro_agitador", 0.0005, piv=(X_AG, 0, z_aro))
    c.colgar_de(ag, tp)
    return z_aro


def hacer_pieza():
    r, h = D["pieza_de_metal_m"]["valor"][0] / 2, D["pieza_de_metal_m"]["valor"][1]
    cil = c.torneado("pieza", [(0.0, 0.0), (r - 0.0010, 0.0), (r, 0.0010), (r, h - 0.0010), (r - 0.0010, h), (0.0, h)], 32, M["aluminio"], abajo=False, arriba=False,
                     marco=Matrix.Translation((0.085, -0.020, 0)))
    gancho = formas.toro("pieza_gancho", 0.0028, 0.0007, (0.085, -0.020, h + 0.0026), M["acero"], n=20, m=6)
    gancho.rotation_euler = (math.radians(90), 0, 0)
    pz = c.unir([cil, gancho], "calorimetro_pieza")
    c.parte(pz, "calorimetro_pieza", 0.0006, piv=(0.085, -0.020, 0))


INT = hacer_vasos()
Z_ARO = hacer_tapa()
hacer_pieza()
P = c.PARTES
c.choques(permitidos=[("calorimetro_liquido", "calorimetro_agitador")])
raiz, heroe, cuenta = c.armar("calorimetro")
mesa = c.mesa()

nivel = v.molde_interior("nivel_100", INT, M["agua"], z_hasta=v.altura_de(INT, 100))       # pose de revisión: 100 mL
P["calorimetro_liquido"].hide_render = True
vista = [o for n, o in P.items() if n != "calorimetro_liquido"]
c.render(vista, os.path.join(CAPTURAS, "frente.jpg"), 900, (0.0, -1.0, 0.10))
c.render(vista, os.path.join(CAPTURAS, "isometrico.jpg"), 1100, c.revision.DIR_TALLER)
c.render(vista, os.path.join(CAPTURAS, "isometrico-400.jpg"), 400, c.revision.DIR_TALLER)
c.render([P["calorimetro_tapa"], P["calorimetro_tapon"]], os.path.join(CAPTURAS, "cerca-tapa.jpg"), 1000, (0.4, -1.0, 0.9))
c.revision.render_silueta(vista, [mesa, nivel, P["calorimetro_liquido"]], os.path.join(CAPTURAS, "silueta-400.png"), 400)
c.portada(vista, [mesa], os.path.join(CARPETA, "portada.webp"), alto=1000)
# destapado: la tapa (con tapón y agitador) a un lado, para ver el vaso interior colgado del anillo y el agua
P["calorimetro_tapa"].location.x -= 0.14
P["calorimetro_tapa"].location.z -= Z_ARO - 0.0015
bpy.context.view_layer.update()
c.render(vista, os.path.join(CAPTURAS, "destapado.jpg"), 1300, (0.3, -1.0, 0.9))
P["calorimetro_tapa"].location.x += 0.14
P["calorimetro_tapa"].location.z += Z_ARO - 0.0015
# vaso interior afuera (se pesa solo): se ve la cámara de aire del vaso exterior
P["calorimetro_tapa"].hide_render = P["calorimetro_tapon"].hide_render = P["calorimetro_agitador"].hide_render = True
P["calorimetro_vaso_interior"].location.x += 0.15
P["calorimetro_vaso_interior"].location.z -= Z_BOT
bpy.context.view_layer.update()
c.render([P["calorimetro_vaso_exterior"], P["calorimetro_vaso_interior"], P["calorimetro_aislante"]], os.path.join(CAPTURAS, "vasos-separados.jpg"), 1200, (0.3, -1.0, 0.9))
P["calorimetro_vaso_interior"].location.x -= 0.15
P["calorimetro_vaso_interior"].location.z += Z_BOT
bpy.context.view_layer.update()

c.informe(cuenta, heroe)
print("NIVELES", json.dumps(v.tabla_niveles(INT, [0, 20, 50, 75, 100, 125, 150])))
print("CAPACIDAD_AL_BORDE_ML", round(v.volumen_hasta(INT, Z_TOP) * 1e6, 1))
print("DATO", json.dumps({"z_fondo_interior": round(Z_BOT + G, 4), "z_borde_interior": round(Z_TOP, 4), "z_tapa": [round(Z_TA0, 4), round(Z_TA1, 4)], "z_aro": round(Z_ARO, 4),
                          "alto_total": round(Z_TA1 + 0.0548, 4), "camara_de_aire_mm": round((RO - G - RI) * 1000, 1)}))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "calorimetro-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "calorimetro.glb"))
