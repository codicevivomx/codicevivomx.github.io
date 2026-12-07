"""Tripié triangular de 120 mm de lado y 210 mm de alto (referencia: Eisco CH0645A: triángulo de hierro colado
galvanizado y patas de acero) con su tela de alambre de 125 × 125 mm con centro cerámico (Eisco CH0525A).
NPR del taller. Datos en ../datos.json. Sin marca.

Mundo: Z arriba, usuario en −Y. El centro del triángulo es x = y = 0 (ahí van el mechero, abajo, y la cápsula,
arriba); un lado del triángulo mira al usuario. Base en z = 0.
Partes `tripie_*`: cuerpo (triángulo, patas y pies) y tela (se quita y se pone; origen al centro, en su cara de abajo).

    bash ../../balanza/fuentes/exportar.sh tripie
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

CARPETA = os.path.dirname(AQUI)
CAPTURAS = os.path.join(CARPETA, "capturas")
D = json.load(open(os.path.join(CARPETA, "datos.json"), encoding="utf-8"))["modelo_3d"]
DC = json.load(open(os.path.join(CARPETA, "..", "capsula", "datos.json"), encoding="utf-8"))["modelo_3d"]
c.iniciar()
M = v.materiales_vidrio(c.M)
M["zinc"] = c.metal("hierro_galvanizado", 0.36, "9EA1A8")
M["plastico"] = c.toon("pie_negro", "2B2D33", papel=0.3, sombra=0.62, luz=1.45, borde=0.35)
M["ceramica"] = c.toon("ceramica", "EDE9DF", papel=0.8, giro_sombra=0.05, sat_sombra=1.0, sombra=0.8)
M["malla"] = c.toon("tela_alambre", "8C8F96", papel=0.2)
M["porcelana"] = c.toon("porcelana", "F7F4EC", papel=0.15, giro_sombra=0.06, sat_sombra=1.0, sombra=0.80)

ALTO = D["altura_m"]["valor"]
LADO = D["lado_m"]["valor"]
BARRA = D["ancho_de_barra_m"]["valor"]
GRUESO = D["grosor_del_triangulo_m"]["valor"]
RP = D["diametro_de_pata_m"]["valor"] / 2
ABRE = D["apertura_de_las_patas_m"]["valor"]
TELA = D["tela_m"]["valor"]
RCER = D["centro_ceramico_m"]["valor"] / 2
RC = LADO / math.sqrt(3)                                  # del centro a cada vértice del triángulo
ANG = [math.radians(90 + 120 * k) for k in range(3)]      # un vértice atrás; un lado al frente
Z0, Z1 = ALTO - GRUESO, ALTO


def lazo_triangulo(rc, r_esq, z, seg=6):
    """Triángulo de esquinas redondeadas (radio r_esq) con vértices teóricos a distancia rc del centro."""
    pts = []
    for a in ANG:
        cx, cy = (rc - 2 * r_esq) * math.cos(a), (rc - 2 * r_esq) * math.sin(a)
        for k in range(seg + 1):
            b = a - math.radians(60) + math.radians(120) * k / seg
            pts.append(Vector((cx + r_esq * math.cos(b), cy + r_esq * math.sin(b), z)))
    return pts


def marco(nombre, mat):
    """Triángulo hueco macizo: cuatro lazos (afuera abajo, afuera arriba, adentro arriba, adentro abajo) cerrados."""
    b = 0.0008
    lazos = [lazo_triangulo(RC - b, 0.006, Z0), lazo_triangulo(RC, 0.0065, Z0 + b), lazo_triangulo(RC, 0.0065, Z1 - b), lazo_triangulo(RC - b, 0.006, Z1),
             lazo_triangulo(RC - 2 * BARRA + b, 0.0022, Z1), lazo_triangulo(RC - 2 * BARRA, 0.002, Z1 - b), lazo_triangulo(RC - 2 * BARRA, 0.002, Z0 + b),
             lazo_triangulo(RC - 2 * BARRA + b, 0.0022, Z0)]
    bm = bmesh.new()
    vs = [[bm.verts.new(p) for p in lz] for lz in lazos]
    n = len(vs[0])
    for i in range(len(vs)):
        a, bb = vs[i], vs[(i + 1) % len(vs)]
        for k in range(n):
            bm.faces.new((a[k], a[(k + 1) % n], bb[(k + 1) % n], bb[k]))
    return c.malla(nombre, bm, mat)


def hacer_cuerpo():
    obs = [marco("triangulo", M["zinc"])]
    r_pata = RC - 2 * 0.0065 - 0.001                       # las patas entran por debajo de cada esquina
    for k, a in enumerate(ANG):
        ux, uy = math.cos(a), math.sin(a)
        arr = Vector((r_pata * ux, r_pata * uy, Z0 - 0.0002))
        aba = Vector(((r_pata + ABRE) * ux, (r_pata + ABRE) * uy, 0.0))
        # casquillo bajo la esquina (donde enrosca la pata)
        obs.append(c.torneado(f"casquillo_{k}", [(0.0, Z0 - 0.011), (RP + 0.0012, Z0 - 0.011), (RP + 0.0024, Z0 - 0.009), (RP + 0.0024, Z0 - 0.0001), (0.0, Z0 - 0.0001)],
                              16, M["zinc"], abajo=False, arriba=False, marco=Matrix.Translation((arr.x, arr.y, 0))))
        obs.append(c.tubo(f"pata_{k}", [arr - Vector((0, 0, 0.004)), arr.lerp(aba, 0.25), arr.lerp(aba, 0.6), aba + Vector((0, 0, 0.012))], RP, M["acero"], lados=12))
        obs.append(c.torneado(f"pie_{k}", [(0.0, 0.0), (RP + 0.0010, 0.0), (RP + 0.0022, 0.0015), (RP + 0.0022, 0.016), (RP + 0.0012, 0.018), (0.0, 0.018)], 16,
                              M["plastico"], abajo=False, arriba=False, marco=Matrix.Translation((aba.x, aba.y, 0))))
    cu = c.unir(obs, "tripie_cuerpo")
    c.parte(cu, "tripie_cuerpo", 0.0011, piv=(0, 0, 0))


def hacer_tela():
    """Tela de alambre: cuadro de 125 mm sobre el triángulo, con el centro cerámico donde pega la flama."""
    zt = Z1 + 0.0003
    placa = c.caja("tela", (TELA, TELA, 0.0010), (0, 0, zt + 0.0005), M["malla"], bisel=0)
    quads = []
    paso = TELA / 26
    for k in range(1, 26):                                 # trama dibujada (alambres cruzados), por arriba y por abajo
        d = -TELA / 2 + k * paso
        for zq, s in ((zt + 0.00106, 1), (zt - 0.00006, -1)):
            quads.append(((d - 0.0003, -TELA / 2, zq), (d + 0.0003, -TELA / 2, zq), (d + 0.0003, TELA / 2, zq), (d - 0.0003, TELA / 2, zq))[::s])
            quads.append(((-TELA / 2, d - 0.0003, zq), (TELA / 2, d - 0.0003, zq), (TELA / 2, d + 0.0003, zq), (-TELA / 2, d + 0.0003, zq))[::s])
    trama = c.cuadros("trama", quads, M["grabado_negro"])
    disco = c.torneado("ceramica", [(0.0, zt + 0.0011), (RCER, zt + 0.0011), (RCER, zt + 0.0019), (RCER - 0.002, zt + 0.0022), (0.0, zt + 0.0022)], 48, M["ceramica"],
                       abajo=False, arriba=False)
    # por abajo la cerámica solo asoma en el hueco del triángulo (no toca la barra)
    r_hueco = (RC - 2 * BARRA) / 2 - 0.0012
    abajo = c.torneado("ceramica_abajo", [(0.0, zt - 0.0009), (r_hueco - 0.0015, zt - 0.0009), (r_hueco, zt - 0.0006), (r_hueco, zt - 0.0001), (0.0, zt - 0.0001)], 48,
                       M["ceramica"], abajo=False, arriba=False)
    te = c.unir([placa, trama, disco, abajo], "tripie_tela")
    c.parte(te, "tripie_tela", 0.0006, piv=(0, 0, zt))
    return zt + 0.0022


hacer_cuerpo()
Z_APOYO = hacer_tela()
P = c.PARTES
c.choques()
raiz, heroe, cuenta = c.armar("tripie")
mesa = c.mesa()

c.render(heroe, os.path.join(CAPTURAS, "frente.jpg"), 800, (0.0, -1.0, 0.10))
c.render(heroe, os.path.join(CAPTURAS, "isometrico.jpg"), 1000, c.revision.DIR_TALLER)
c.render(heroe, os.path.join(CAPTURAS, "isometrico-400.jpg"), 400, c.revision.DIR_TALLER)
c.render([P["tripie_tela"]], os.path.join(CAPTURAS, "cerca-tela.jpg"), 1100, (0.5, -1.0, 0.9))
c.revision.render_silueta(heroe, [mesa], os.path.join(CAPTURAS, "silueta-400.png"), 400)
c.portada(heroe, [mesa], os.path.join(CARPETA, "portada.webp"), alto=1200)
# sin la tela: se ve el triángulo
P["tripie_tela"].hide_render = True
c.render([P["tripie_cuerpo"]], os.path.join(CAPTURAS, "sin-tela.jpg"), 1000, (0.4, -1.0, 1.1))
P["tripie_tela"].hide_render = False
# montaje de evaporación (pose; la cápsula es otra pieza: aquí solo se dibuja para ver cómo asienta)
ext, inte, _ = v.capsula_ajustada(DC["diametro_exterior_m"]["valor"] / 2, DC["altura_m"]["valor"], DC["grosor_de_pared_m"]["valor"], DC["grosor_de_fondo_m"]["valor"],
                                  DC["radio_del_asiento_m"]["valor"], DC["capacidad_al_borde_mL"]["valor"])
sube = Matrix.Translation((0, 0, Z_APOYO + 0.0002))
cap = v.recipiente("pose_capsula", ext, inte, M["porcelana"])
cap.visible_shadow = True
v.hacer_pico(cap, DC["altura_m"]["valor"] - 0.011, DC["altura_m"]["valor"], math.pi, 0.0065, sigma_grados=15)
agua = v.molde_interior("pose_agua", inte, M["agua"], z_hasta=v.altura_de(inte, 40), holgura=0.0003)
for o in (cap, agua):
    o.matrix_world = sube
c.npr.agregar_contorno(cap, 0.0010)
c.render(heroe + [cap], os.path.join(CAPTURAS, "montaje-evaporar.jpg"), 1000, c.revision.DIR_TALLER)

c.informe(cuenta, heroe)
print("DATO", json.dumps({"z_triangulo": [round(Z0, 4), round(Z1, 4)], "z_apoyo_sobre_la_tela": round(Z_APOYO, 4), "circulo_libre_del_triangulo_mm": round((RC - 2 * BARRA) * 1000, 1),
                          "radio_de_las_patas_en_la_mesa_mm": round((RC - 2 * 0.0065 - 0.001 + ABRE) * 1000, 1)}))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "tripie-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "tripie.glb"))
