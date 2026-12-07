"""Microscopio estereoscópico escolar (binocular Greenough, 20× y 40×) para la demo del kit de instrumentos.

Modelo de referencia (datos públicos del fabricante, sin marca en el modelo): Velab VE-S1, «Estereoscopio binocular
seleccionable 2X/4X»: cabeza binocular inclinada a 45°, oculares WF 10×/20 mm, objetivos seleccionables 2×/4× (20× y
40× totales), platina intercambiable de 60 mm (cristal opaco para luz transmitida y doble cara blanco/negro para luz
incidente) con pinzas, distancia interpupilar 55–75 mm, enfoque macrométrico, LED transmitida e incidente con
interruptores independientes, 160 × 270 × 200 mm. Lo que la ficha no da (distancia de trabajo, recorrido del enfoque,
anillo de dioptrías) va con valores típicos de los estereoscopios escolares (ver ../datos.json, «verificar»).

Proporciones reales; solo lo que se toca (perillas de enfoque, selector, interruptores) va al ~120 %. Mismo estilo que
el microscopio: cuerpo crema FFF4D6, negro mate en perillas y oculares, metal pintado, acento coral en los interruptores.
Materiales simples con extras {cv_tipo, cv_hex, cv_gris}: la página arma el NPR en three.js (npr.js), como el microscopio.

Cada parte es un objeto «estereo_*» con su pivote en el eje de su movimiento. Mundo Blender: Z arriba, el usuario en −Y,
columna atrás (+Y); eje óptico (centro de la platina) en x = 0, y = −20 mm.

    blender -b --factory-startup -P modelar.py        →  ../estereoscopio.glb (sin comprimir; exportar.sh lo comprime)
"""
import math
import os
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector

AQUI = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(AQUI, "..", "..", "..", ".."))
sys.path.insert(0, os.path.join(REPO, "plantilla", "modelos", "kit"))
import formas  # noqa: E402

SALIDA = os.environ.get("ESTEREO_GLB") or os.path.join(AQUI, "..", "estereoscopio.glb")
MM = 0.001
TOQUE = 1.2

# ---------------------------------------------------------------- escena vacía
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene


# ---------------------------------------------------------------- materiales simples con extras para npr.js
def lineal(hx):
    c = [int(hx[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c]


def material(nombre, hx, tipo="toon", gris=0.0):
    m = bpy.data.materials.new(nombre)
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    b = nt.nodes.new("ShaderNodeBsdfPrincipled")
    o = nt.nodes.new("ShaderNodeOutputMaterial")
    nt.links.new(b.outputs[0], o.inputs["Surface"])
    b.inputs["Base Color"].default_value = (*lineal(hx), 1.0)
    b.inputs["Roughness"].default_value = 1.0
    if tipo == "vidrio":
        b.inputs["Alpha"].default_value = 0.3
    m["cv_tipo"], m["cv_hex"], m["cv_gris"] = tipo, hx, gris
    return m


M = {
    "crema": material("crema_toon", "FFF4D6"),
    "negro": material("negro_mate", "2B2D33"),
    "hule": material("hule_toon", "1F2024"),
    "coral": material("coral_interruptor", "D9694F", "coral"),
    "metal": material("metal_pintado", "ADAEB3", "metal", 0.42),
    "cromo": material("cromo_objetivos", "C3C4C8", "metal", 0.55),
    "placa": material("placa_blanca", "F4F1E8"),          # la página la cambia: blanca, negra o cristal opaco
    "grabado": material("grabado_negro", "1C1C21", "plano"),
    "grabado_b": material("grabado_blanco", "F1F0EA", "plano"),
    "lente": material("lente", "16263D", "plano"),
    "led": material("led", "FFE9B0", "led"),
}


# ---------------------------------------------------------------- utilidades (todo en mm hasta el final)
def aplicar(ob):
    """Modificadores y transformación horneados en la malla."""
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg)
    ob.modifiers.clear()
    ob.data = me
    me.transform(ob.matrix_world)
    ob.parent = None
    ob.matrix_world = Matrix.Identity(4)
    return ob


def unir(obs, nombre):
    obs = [aplicar(o) for o in obs]
    base = obs[0]
    if len(obs) > 1:
        with bpy.context.temp_override(active_object=base, selected_editable_objects=obs, selected_objects=obs):
            bpy.ops.object.join()
    base.name = nombre
    base.data.name = nombre
    return base


def girar(ob, eje, grados, centro=(0, 0, 0)):
    """Gira la malla (ya horneada) alrededor de un eje que pasa por centro (mm)."""
    c = Vector(centro)
    R = Matrix.Translation(c) @ Matrix.Rotation(math.radians(grados), 4, eje) @ Matrix.Translation(-c)
    ob.data.transform(R)
    return ob


# Peso del .glb (meta < 120 KB): cilindros con el 55 % de los lados pedidos (mín. 16), biseles de cajas en 2 segmentos y
# toros de 32 × 10. Los grabados no se tocan (gltfpack -si los deshacía).
LADOS = 0.55


def caja(nombre, medidas, centro, mat, bisel=0.18):
    return aplicar(formas.caja_gordita(nombre, medidas, centro, M[mat], bisel, segmentos=2))


def cil(nombre, r, alto, base, mat, bisel=0.18, lados=40):
    """Cilindro vertical (eje Z) con la base en `base`."""
    return aplicar(formas.cilindro_gordito(nombre, r, alto, base, M[mat], bisel, max(16, round(lados * LADOS))))


def cil_eje(nombre, r, alto, centro, eje, mat, bisel=0.18, lados=40):
    """Cilindro centrado en `centro` con su eje a lo largo de 'X' o 'Y' (o un vector)."""
    o = cil(nombre, r, alto, (0, 0, -alto / 2), mat, bisel, lados)
    if eje == "X":
        girar(o, "Y", 90)
    elif eje == "Y":
        girar(o, "X", 90)
    else:
        d = Vector(eje).normalized()
        q = Vector((0, 0, 1)).rotation_difference(d)
        o.data.transform(q.to_matrix().to_4x4())
    o.data.transform(Matrix.Translation(Vector(centro)))
    return o


def toro(nombre, R, r, centro, mat):
    return aplicar(formas.toro(nombre, R, r, centro, M[mat], n=32, m=10))


def texto(nombre, cuerpo, tam, centro, mat, gira=None):
    """Grabado plano (texto hecho malla), en el plano XZ mirando a −Y salvo que se gire."""
    cu = bpy.data.curves.new(nombre, "FONT")
    cu.body = cuerpo
    cu.size = tam
    cu.resolution_u = 2                 # grabados: pocas caras (se ven chicos)
    cu.align_x, cu.align_y = "CENTER", "CENTER"
    ob = bpy.data.objects.new(nombre, cu)
    sc.collection.objects.link(ob)
    ob.data.materials.append(M[mat])
    ob.rotation_euler = (math.radians(90), 0, 0)
    ob.location = centro
    if gira:
        ob.rotation_euler = gira
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg), depsgraph=dg)
    me.transform(ob.matrix_world)
    nuevo = bpy.data.objects.new(nombre + "_m", me)
    sc.collection.objects.link(nuevo)
    bpy.data.objects.remove(ob, do_unlink=True)
    return nuevo


PIV = {}                            # pivote de cada parte en el mundo (mm)


def parte(nombre, obs, pivote, padre=None):
    """Une las piezas en un objeto «estereo_<nombre>» con su origen en el pivote (mm); la posición queda relativa a su
    padre (sin matriz inversa: así el .glb trae posiciones locales limpias)."""
    ob = unir(obs, "estereo_" + nombre)
    p = Vector(pivote)
    ob.data.transform(Matrix.Translation(-p))
    PIV[ob.name] = p
    hijo_de(ob, padre)
    return ob


def hijo_de(ob, padre):
    p = PIV[ob.name]
    ob.parent = padre
    ob.matrix_parent_inverse = Matrix.Identity(4)
    ob.location = p - PIV[padre.name] if padre else p


# ---------------------------------------------------------------- medidas (mm)
EJE = (0.0, -20.0)                  # centro de la platina
BASE = (160.0, 200.0, 42.0)         # ancho × fondo × alto de la base (ficha: 160 × 270 × 200 mm en total)
Z_PLACA = 42.0                      # cara de arriba de la base
COL = (0.0, 72.0)                   # columna
COL_R, COL_Z1 = 11.0, 262.0
Z_ANILLO = 128.0                    # anillo portacabezal en su posición de armado (el enfoque lo sube y baja)

# ---------------------------------------------------------------- base, platina, pinzas, luz de abajo, interruptores
bx, by, bz = BASE
cuerpo = caja("base_cuerpo", (bx, by, bz - 6), (0, 0, (bz - 6) / 2 + 6), "crema", 0.16)
patas = [cil(f"pata{i}", 9, 6, (sx * (bx / 2 - 16), sy * (by / 2 - 16), 0), "hule", 0.3) for i, (sx, sy) in
         enumerate([(-1, -1), (1, -1), (-1, 1), (1, 1)])]
asiento = cil("asiento_placa", 33.5, 1.2, (EJE[0], EJE[1], bz - 0.6), "negro", 0.3, 64)        # aro donde asienta la placa
caja_luz = caja("caja_pilas", (60, 4, 18), (0, by / 2 + 1.0, 16), "crema", 0.2)                 # tapa de pilas atrás
base = parte("base", [cuerpo, asiento, caja_luz] + patas, (0, 0, 0))

placa = parte("platina", [cil("placa", 30.0, 2.6, (EJE[0], EJE[1], bz), "placa", 0.25, 72)], (EJE[0], EJE[1], bz))
luz_abajo = parte("luz_abajo", [cil("led_abajo", 9.0, 0.6, (EJE[0], EJE[1], bz - 0.4), "led", 0.2, 40)], (EJE[0], EJE[1], bz))


def pinza(lado):
    s = -1 if lado == "izq" else 1
    px, py = s * 42.0, 4.0                                     # tornillo de la pinza (pivote)
    tornillo = cil(f"pinza_tornillo_{lado}", 4.2, 4.0, (px, py, bz), "metal", 0.35)
    hoja = caja(f"pinza_hoja_{lado}", (36, 6.5, 1.0), (0, 0, 0), "metal", 0.3)
    ang = math.degrees(math.atan2(EJE[1] - 2 - py, s * 20.0 - px))
    hoja.data.transform(Matrix.Rotation(math.radians(ang), 4, "Z"))
    hoja.data.transform(Matrix.Translation(Vector((px + 18 * math.cos(math.radians(ang)), py + 18 * math.sin(math.radians(ang)), bz + 3.4))))
    return parte(f"pinza_{lado}", [tornillo, hoja], (px, py, bz))


pinzas = [pinza("izq"), pinza("der")]


def interruptor(nombre, x, icono):
    tecla = caja(f"tecla_{nombre}", (12 * TOQUE, 5.0, 8 * TOQUE), (x, -by / 2 - 1.6, 21), "coral", 0.3)
    marca = texto(f"marca_{nombre}", icono, 6.0, (x, -by / 2 - 0.3, 33), "grabado")
    return parte(f"interruptor_{nombre}", [tecla, marca], (x, -by / 2 - 1.6, 21))


sw_arriba = interruptor("arriba", 38.0, "LUZ ARRIBA")
sw_abajo = interruptor("abajo", -38.0, "LUZ ABAJO")
for o in (placa, luz_abajo, sw_arriba, sw_abajo, *pinzas):
    hijo_de(o, base)

# ---------------------------------------------------------------- columna y soporte con las perillas de enfoque
columna = parte("columna", [cil("columna_tubo", COL_R, COL_Z1 - bz, (COL[0], COL[1], bz), "metal", 0.12, 40),
                            cil("columna_tapa", COL_R + 0.6, 4, (COL[0], COL[1], COL_Z1 - 2), "negro", 0.4, 40),
                            cil("columna_pie", COL_R + 7, 6, (COL[0], COL[1], bz), "crema", 0.35, 40)], (COL[0], COL[1], bz), base)
Z_SOP = 168.0
sop_caja = caja("soporte_caja", (46, 52, 62), (0, COL[1] - 10, Z_SOP), "crema", 0.2)
sop_guia = caja("soporte_guia", (26, 8, 70), (0, COL[1] - 38, Z_SOP - 4), "negro", 0.25)          # guía de la cremallera
sop_tornillo = cil_eje("soporte_tornillo", 5.5, 9, (24, COL[1], Z_SOP + 18), "X", "negro", 0.3)    # el que aprieta en la columna
soporte = parte("soporte", [sop_caja, sop_guia, sop_tornillo], (0, COL[1] - 10, Z_SOP), columna)

Y_PIN, Z_PIN = COL[1] - 30, Z_SOP - 6               # eje del piñón (cruza de lado a lado)


def perilla(lado):
    s = -1 if lado == "izq" else 1
    r, ancho = 15.0 * TOQUE, 11.0 * TOQUE
    x = s * (23 + ancho / 2 + 1.5)
    estrias = formas.corona_estriada(f"perilla_{lado}", 20, r, r - 1.1, ancho, M["negro"])
    obs = [aplicar(o) for o in estrias]
    for o in obs:
        girar(o, "Y", 90 * s)
        o.data.transform(Matrix.Translation(Vector((s * 24.5, Y_PIN, Z_PIN))))
    eje = cil_eje(f"perilla_eje_{lado}", 4.0, 4.0, (s * 24.0, Y_PIN, Z_PIN), "X", "metal", 0.3)
    tapa = cil_eje(f"perilla_tapa_{lado}", r * 0.55, 1.4, (x + s * ancho / 2, Y_PIN, Z_PIN), "X", "metal", 0.4)
    return parte(f"perilla_{lado}", obs + [eje, tapa], (x, Y_PIN, Z_PIN), soporte)


perillas = [perilla("izq"), perilla("der")]

# ---------------------------------------------------------------- cabezal (sube y baja con el enfoque)
ex, ey = EJE
brazo = caja("cabezal_brazo", (22, COL[1] - 38 - ey - 30, 24), (0, (ey + 30 + COL[1] - 42) / 2, Z_ANILLO), "crema", 0.22)
cremallera = caja("cabezal_cremallera", (10, 6, 84), (0, COL[1] - 44, Z_ANILLO + 30), "metal", 0.2)
anillo = cil("cabezal_anillo", 37.0, 20, (ex, ey, Z_ANILLO - 10), "crema", 0.2, 64)
apriete = cil_eje("cabezal_apriete", 4.5, 10, (40, ey, Z_ANILLO), "X", "negro", 0.35)
cabezal = parte("cabezal", [brazo, cremallera, anillo, apriete], (ex, ey, Z_ANILLO), soporte)

# cuerpo de la cabeza (Greenough: dos sistemas ópticos que convergen; prismas arriba)
cuello = cil("cabeza_cuello", 31.5, 30, (ex, ey, Z_ANILLO - 12), "crema", 0.15, 64)
caja_prismas = caja("cabeza_prismas", (70, 54, 34), (ex, ey + 4, Z_ANILLO + 33), "crema", 0.22)
nombre_ = texto("cabeza_texto", "20X · 40X", 5.5, (ex, ey + 4 - 27.3, Z_ANILLO + 30), "grabado")
cabeza = parte("cabeza", [cuello, caja_prismas, nombre_], (ex, ey, Z_ANILLO), cabezal)

# selector de objetivos 2×/4×: tambor que gira 180° sobre el eje vertical (anillo antiderrapante de hule)
Z_SEL = Z_ANILLO - 12
tambor = cil("selector_tambor", 30.0, 16, (ex, ey, Z_SEL - 16), "crema", 0.2, 64)
hule = [aplicar(o) for o in formas.corona_estriada("selector_hule", 28, 31.4, 30.4, 9, M["hule"])]
for o in hule:
    o.data.transform(Matrix.Translation(Vector((ex, ey, Z_SEL - 13.5))))
lentes = [cil(f"selector_lente{i}", 6.5, 0.8, (ex + sx * 11, ey + 0, Z_SEL - 16.4), "lente", 0.3) for i, sx in enumerate((-1, 1))]
aros = [toro(f"selector_aro{i}", 7.4, 1.1, (ex + sx * 11, ey, Z_SEL - 16.2), "cromo") for i, sx in enumerate((-1, 1))]
g2 = texto("selector_2x", "2X", 6.0, (ex, ey - 30.4, Z_SEL - 5), "grabado")
g4 = texto("selector_4x", "4X", 6.0, (ex, ey + 30.4, Z_SEL - 5), "grabado", (math.radians(90), 0, math.radians(180)))
selector = parte("selector", [tambor, *hule, *lentes, *aros, g2, g4], (ex, ey, Z_SEL), cabeza)

# tubos binoculares a 45° (hacia el usuario) que giran sobre su eje vertical para la distancia interpupilar
INCL = math.radians(45)
DIR = Vector((0, -math.cos(INCL), math.sin(INCL)))      # hacia −Y y arriba


def tubo(lado):
    s = -1 if lado == "izq" else 1
    piv = Vector((s * 11.0, ey + 6, Z_ANILLO + 50))       # eje de giro del portaprismas
    x0 = s * 27.5                                         # ojo a 55 mm (cerrado del todo)
    a = Vector((x0, ey - 20, Z_ANILLO + 46))
    portaprisma = caja(f"tubo_porta_{lado}", (30, 40, 24), (s * 20.0, ey - 6, Z_ANILLO + 58), "crema", 0.25)
    cana = cil_eje(f"tubo_cana_{lado}", 12.5, 58, a + DIR * 29, DIR, "crema", 0.12, 40)
    t = parte(f"tubo_{lado}", [portaprisma, cana], piv, cabeza)
    # ocular WF 10×/20 mm (negro) con su copa de hule; el izquierdo lleva el anillo de dioptrías
    b = a + DIR * 58
    cuerpo_oc = cil_eje(f"ocular_cuerpo_{lado}", 13.0, 26, b + DIR * 13, DIR, "negro", 0.15, 40)
    copa = cil_eje(f"ocular_copa_{lado}", 14.2, 9, b + DIR * 30, DIR, "hule", 0.35, 40)
    vidrio = cil_eje(f"ocular_lente_{lado}", 9.5, 0.6, b + DIR * 34.8, DIR, "lente", 0.3, 32)
    oc = parte(f"ocular_{lado}", [cuerpo_oc, copa, vidrio], b, t)
    if lado == "izq":
        estr = [aplicar(o) for o in formas.corona_estriada("dioptria", 24, 14.6, 13.8, 7, M["negro"])]
        q = Vector((0, 0, 1)).rotation_difference(DIR).to_matrix().to_4x4()
        for o in estr:
            o.data.transform(Matrix.Translation(b + DIR * 1.0) @ q)
        marca = cil_eje("dioptria_marca", 1.0, 1.2, b + DIR * 4.5 + Vector((0, -math.sin(INCL), -math.cos(INCL))) * -14.9, (0, math.sin(INCL), math.cos(INCL)), "grabado_b", 0.3, 12)
        parte("anillo_dioptrias", estr + [marca], b + DIR * 4.5, oc)
    return t


tubos = [tubo("izq"), tubo("der")]

# luz de arriba (incidente): lámpara LED al frente del anillo, apuntando al centro de la platina
lamp_p = Vector((ex, ey - 48, Z_ANILLO - 16))
hacia = (Vector((ex, ey, Z_PLACA)) - lamp_p).normalized()
lamp_brazo = caja("lampara_brazo", (14, 18, 10), (ex, ey - 38, Z_ANILLO - 8), "crema", 0.3)
lamp_cuerpo = cil_eje("lampara_cuerpo", 9.0, 16, lamp_p, hacia, "crema", 0.25)
lamp_led = cil_eje("lampara_led", 6.5, 0.6, lamp_p + hacia * 8.1, hacia, "led", 0.3)
luz_arriba = parte("luz_arriba", [lamp_brazo, lamp_cuerpo, lamp_led], lamp_p, cabezal)

# ---------------------------------------------------------------- raíz, escala a metros y exportación
raiz = bpy.data.objects.new("estereoscopio", None)
sc.collection.objects.link(raiz)
PIV["estereoscopio"] = Vector((0, 0, 0))
hijo_de(base, raiz)
for o in [o for o in bpy.data.objects if o.type == "MESH"]:      # a metros: mallas y posiciones locales
    o.data.transform(Matrix.Scale(MM, 4))
    o.location = o.location * MM
bpy.context.view_layer.update()

partes = sorted(o.name for o in bpy.data.objects if o.type == "MESH")
tri = sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in bpy.data.objects if o.type == "MESH")
os.makedirs(os.path.dirname(os.path.abspath(SALIDA)), exist_ok=True)
bpy.ops.export_scene.gltf(filepath=os.path.abspath(SALIDA), export_format="GLB", export_yup=True, export_apply=True,
                          export_extras=True, export_cameras=False, export_lights=False, export_texcoords=False,
                          export_normals=True, export_materials="EXPORT")
print("PARTES", len(partes), partes)
print("TRIANGULOS", tri)
print("LISTO", os.path.abspath(SALIDA))
