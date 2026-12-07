"""Probeta graduada de vidrio de 100 mL (modelo de referencia: PYREX 3022-100), en NPR del taller.

Datos reales (../datos.json): 100 mL, subdivisión 1 mL, ± 1 mL, para contener (TC), 254 mm de alto, Ø exterior
29 mm, pico, graduación de esmalte blanco, base hexagonal y protector de plástico. Estimado: pared de 1.6 mm
(Ø interior 25.8 mm → 1.913 mm por mL). Sin marca ni logotipo.

Mundo: Z arriba, usuario en −Y (la escala mira al usuario), pico hacia −X, base en z = 0.
Partes `probeta_*`: el líquido tiene su origen en el fondo interior y mide exactamente 100 mL a escala 1
(escala en Z = mL / 100); el menisco es una pieza aparte que sube con el nivel.

    bash ../../balanza/fuentes/exportar.sh probeta
"""
import math
import os
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, "..", "..", "balanza", "fuentes"))
import comun_c as c  # noqa: E402

import bmesh  # noqa: E402
import bpy  # noqa: E402
from mathutils import Matrix, Vector  # noqa: E402

formas = c.formas
CARPETA = os.path.dirname(AQUI)
CAPTURAS = os.path.join(CARPETA, "capturas")
c.iniciar()
M = c.M
M["vidrio"] = c.vidrio("vidrio_probeta", "D6EAF7", alfa=0.26)
M["agua"] = c.vidrio("agua", "8CC4EC", alfa=0.62)
M["agua"]["cv_tipo"] = "liquido"                      # tipo nuevo para el kit (translúcido); hoy npr.js lo pinta opaco
M["menisco"] = c.vidrio("agua_menisco", "4F93CC", alfa=0.8)
M["menisco"]["cv_tipo"] = "liquido"

# ---------------------------------------------------------------- medidas
ALTO = 0.254                  # dato
R = 0.0145                    # Ø exterior 29 mm (dato)
PARED = 0.0016                # estimado
RI = R - PARED
Z_FONDO = 0.012               # fondo interior
MM_ML = 1e-6 / (math.pi * RI * RI)          # altura de 1 mL (m): 1.913 mm
Z_PROT = (0.2305, 0.2390)     # protector
FRENTE_PHI = math.radians(-90)


def z_de(ml):
    return Z_FONDO + ml * MM_ML


# ---------------------------------------------------------------- base hexagonal (vidrio macizo hasta el fondo interior)
def hacer_base():
    rc = 0.062 / 2 / math.cos(math.radians(30))                      # 62 mm entre caras
    hexa = formas.prisma_gordito("base_hex", [(rc * math.cos(math.radians(60 * k)), rc * math.sin(math.radians(60 * k))) for k in range(6)],
                                 0.0, 0.0062, M["vidrio"], bisel=0.3)
    cono = c.torneado("base_cono", [(0.0265, 0.0058), (0.0235, 0.0074), (0.0178, 0.0098), (R, Z_FONDO), (0.0, Z_FONDO)], 64, M["vidrio"],
                      abajo=False, arriba=False)
    b = c.unir([hexa, cono], "probeta_base")
    c.parte(b, "probeta_base", None)


# ---------------------------------------------------------------- cuerpo: tubo de doble pared con pico
def hacer_cuerpo():
    perfil = [(R, Z_FONDO), (R, 0.2470), (R + 0.0010, 0.2515), (R + 0.0007, 0.2536), (RI + 0.0003, 0.2538), (RI, 0.2500),
              (RI, Z_FONDO), (R, Z_FONDO)]
    # más anillos en la zona del pico para que la curva salga suave
    fino = []
    for (r0, z0), (r1, z1) in zip(perfil, perfil[1:]):
        n = 10 if (max(z0, z1) > 0.236 and abs(z1 - z0) > 0.02) else 1
        for k in range(n):
            t = (k / n) ** (0.35 if z1 > z0 else 1 / 0.35) if n > 1 else 0
            fino.append((r0 + (r1 - r0) * t, z0 + (z1 - z0) * t))
    fino.append(perfil[-1])
    ob = c.torneado("cuerpo", fino, 72, M["vidrio"], abajo=False, arriba=False)
    for v in ob.data.vertices:                                  # pico hacia −X
        z = v.co.z
        if z < 0.236:
            continue
        w = min(1.0, (z - 0.236) / 0.0175)
        w = w * w * (3 - 2 * w)
        a = math.atan2(v.co.y, v.co.x)
        g = math.exp(-(((abs(a) - math.pi) / math.radians(24)) ** 2))
        rr = math.hypot(v.co.x, v.co.y)
        k = 1 + 0.0095 * w * w * g / rr
        v.co.x *= k
        v.co.y *= k
        v.co.z -= 0.0022 * w * g
    cu = c.unir([ob], "probeta_cuerpo")
    cu.visible_shadow = False
    c.parte(cu, "probeta_cuerpo", None, piv=(0, 0, Z_FONDO))


# ---------------------------------------------------------------- escala de esmalte blanco (10 a 100 mL, cada 1 mL)
def arco(z, medio_ang, alto, r):
    n = max(2, round(medio_ang / math.radians(6)))
    q = []
    for k in range(-n, n):
        a0, a1 = FRENTE_PHI + medio_ang * k / n, FRENTE_PHI + medio_ang * (k + 1) / n
        p0, p1 = (r * math.cos(a0), r * math.sin(a0)), (r * math.cos(a1), r * math.sin(a1))
        q.append(((*p0, z - alto / 2), (*p1, z - alto / 2), (*p1, z + alto / 2), (*p0, z + alto / 2)))
    return q


def hacer_escala():
    r = R + 0.00012
    quads = []
    for ml in range(10, 101):
        if ml % 10 == 0:
            quads += arco(z_de(ml), math.radians(42), 0.00050, r)        # larga: ≥ 2 × la corta (ISO 384, patrón III)
        elif ml % 5 == 0:
            quads += arco(z_de(ml), math.radians(30), 0.00038, r)        # media: ≈ 1.5 × la corta
        else:
            quads += arco(z_de(ml), math.radians(20), 0.00032, r)        # corta: 11 % de la circunferencia (ISO: 10–20 %)
    obs = [c.cuadros("rayas", quads, M["grabado_blanco"])]
    for ml in range(10, 101, 10):                               # números a la derecha de cada raya de 10
        obs.append(c.grabado_cilindro(f"n_{ml}", str(ml), 0.0046, R, FRENTE_PHI + math.radians(64), z_de(ml) + 0.0002,
                                      Matrix.Identity(4), M["grabado_blanco"]))
    for txt, z, alto in (("100 mL", 0.2228, 0.0044), ("TC 20 °C", 0.2166, 0.0034), ("± 1 mL", 0.2112, 0.0034)):
        obs.append(c.grabado_cilindro("ley_" + txt, txt, alto, R, FRENTE_PHI, z, Matrix.Identity(4), M["grabado_blanco"]))
    e = c.unir(obs, "probeta_escala")
    e.visible_shadow = False
    c.parte(e, "probeta_escala", None, piv=(0, -R, z_de(50)))
    c.colgar_de(e, c.PARTES["probeta_cuerpo"])


# ---------------------------------------------------------------- protector de plástico (anillo hexagonal: no rueda)
def hacer_protector():
    n = 72
    rc = 0.0235
    hexa = [(rc * math.cos(math.radians(60 * k + 30)), rc * math.sin(math.radians(60 * k + 30))) for k in range(6)]

    def rayo(a):
        d = Vector((math.cos(a), math.sin(a)))
        for (x1, y1), (x2, y2) in zip(hexa, hexa[1:] + hexa[:1]):
            p1, e = Vector((x1, y1)), Vector((x2 - x1, y2 - y1))
            den = d.x * e.y - d.y * e.x
            if abs(den) < 1e-12:
                continue
            t = (p1.x * e.y - p1.y * e.x) / den
            u = (p1.x * d.y - p1.y * d.x) / den
            if t > 0 and -1e-9 <= u <= 1 + 1e-9:
                return d * (t * 0.94 + rc * 0.06)                # esquinas un poco redondeadas
        return d * rc

    z0, z1 = Z_PROT
    ri, b = R + 0.0003, 0.0012
    bm = bmesh.new()
    capas = []
    for esc, z in ((None, z0 + b), (0.94, z0), (1.0, z0 + b), (1.0, z1 - b), (0.94, z1), (None, z1 - b)):
        capas.append([bm.verts.new((ri * math.cos(2 * math.pi * k / n), ri * math.sin(2 * math.pi * k / n), z)) if esc is None
                      else bm.verts.new((*(rayo(2 * math.pi * k / n) * esc), z)) for k in range(n)])
    capas.append(capas[0])
    for a_, b_ in zip(capas, capas[1:]):
        for i in range(n):
            j = (i + 1) % n
            bm.faces.new((a_[i], a_[j], b_[j], b_[i]))
    p = c.malla("protector", bm, M["coral"])
    p = c.unir([p], "probeta_protector")
    c.parte(p, "probeta_protector", 0.0007, piv=(0, 0, (z0 + z1) / 2))
    c.colgar_de(p, c.PARTES["probeta_cuerpo"])


# ---------------------------------------------------------------- líquido (100 mL a escala 1) y menisco
def hacer_liquido():
    rl = RI - 0.00025
    liq = c.torneado("liquido", [(0.0, Z_FONDO + 0.0002), (rl, Z_FONDO + 0.0002), (rl, z_de(100))], 48, M["agua"], abajo=False, arriba=False)
    liq = c.unir([liq], "probeta_liquido")
    liq.visible_shadow = False
    c.parte(liq, "probeta_liquido", None, piv=(0, 0, Z_FONDO + 0.0002))
    # menisco cóncavo: plano al centro y sube 1.2 mm contra el vidrio; su punto más bajo (origen) es lo que se lee
    perfil = [(rl * t, 0.0012 * t ** 4) for t in (0.0, 0.3, 0.5, 0.65, 0.76, 0.85, 0.92, 0.97, 1.0)]
    men = c.torneado("menisco", perfil, 48, M["menisco"], abajo=False, arriba=False, marco=Matrix.Translation((0, 0, z_de(100))))
    men = c.unir([men], "probeta_menisco")
    men.visible_shadow = False
    c.parte(men, "probeta_menisco", None, piv=(0, 0, z_de(100)))


# ---------------------------------------------------------------- armar
hacer_base()
hacer_cuerpo()
hacer_escala()
hacer_protector()
hacer_liquido()

P = c.PARTES
c.choques(permitidos=[("probeta_base", "probeta_cuerpo"), ("probeta_liquido", "probeta_menisco"), ("probeta_cuerpo", "probeta_escala")])
raiz, heroe, cuenta = c.armar("probeta")
mesa = c.mesa()


def nivel(ml):
    """Como lo hará la página: escala del líquido y altura del menisco."""
    P["probeta_liquido"].scale.z = (z_de(ml) - (Z_FONDO + 0.0002)) / (z_de(100) - (Z_FONDO + 0.0002))
    P["probeta_menisco"].location.z = z_de(ml)
    bpy.context.view_layer.update()


def marca(p):
    """Punto invisible para encuadrar un acercamiento."""
    me = bpy.data.meshes.new("marca")
    me.from_pydata([p, p, p], [], [(0, 1, 2)])
    ob = bpy.data.objects.new("marca", me)
    c.sc.collection.objects.link(ob)
    ob.hide_render = True
    return ob


nivel(68)                                           # pose de revisión: una lectura real, 68 mL
c.render(heroe, os.path.join(CAPTURAS, "frente.jpg"), 700, (0.0, -1.0, 0.06))
c.render(heroe, os.path.join(CAPTURAS, "isometrico.jpg"), 800, c.revision.DIR_TALLER)
c.render(heroe, os.path.join(CAPTURAS, "isometrico-400.jpg"), 400, c.revision.DIR_TALLER)
c.render([marca((-0.02, 0, z_de(56))), marca((0.02, 0, z_de(80)))], os.path.join(CAPTURAS, "cerca-menisco.jpg"), 900, (0.0, -1.0, 0.0))
c.render([P["probeta_protector"], marca((-0.027, 0, 0.256)), marca((0.016, 0, 0.2))], os.path.join(CAPTURAS, "cerca-pico.jpg"), 1100, (0.25, -1.0, 0.45))
c.render([P["probeta_base"]], os.path.join(CAPTURAS, "cerca-base.jpg"), 1000, (0.4, -1.0, 0.5))
c.revision.render_silueta(heroe, [mesa], os.path.join(CAPTURAS, "silueta-400.png"), 400)

c.portada(heroe, [mesa], os.path.join(CARPETA, "portada.webp"))
nivel(100)                                          # estado del .glb: líquido a escala 1 = 100 mL
c.informe(cuenta, heroe)
print("MM_POR_ML", round(MM_ML * 1000, 4), "Z_100", round(z_de(100), 5))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(c.TEMP, "probeta-npr.blend"))
c.exportar_glb(raiz, os.path.join(CARPETA, "probeta.glb"))
