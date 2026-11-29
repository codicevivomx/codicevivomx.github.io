"""Prueba 3 del kit: cronómetro gordito.

blender --background --factory-startup --python prueba_cronometro.py

Medidas y carátula del original (solo lectura del repo):
  · herramientas.py → CRONO, aguja(), girar() y cronometro() (el «antes», con comun.Pieza);
  · la carátula es la región A del atlas héroe ya generado fuera del repo (codice-blender/taller/heroe-color-1024.png,
    de texturas-heroe.html) con el MISMO mapeo UV que herramientas-heroe.uv_de: 30 s por vuelta, 300 marcas de 0.1 s,
    números 5-30 y 35-60, contador de 15 min. Lo gordito va solo en la forma (regla de realismo).
Gordito: caja +25 % de grosor con bisel grande y espalda abombada, corona +35 %, aro y botón más gruesos,
manecillas +60 % de ancho y más grosor. Mismo diámetro (55 mm), misma carátula y mismas posiciones de aguja.
"""
import json
import math
import os
import shutil
import sys

KIT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))            # plantilla/modelos/kit
# salidas (.blend, .glb, atlas, capturas) FUERA del repo, en el laboratorio
LAB = os.environ.get("CODICE_LAB", os.path.join(os.path.expanduser("~"), "Documents", "codice-blender", "laboratorio"))
sys.path.insert(0, KIT)
FUENTES = os.path.normpath(os.path.join(KIT, "..", "taller", "fuentes"))
sys.path.append(FUENTES)                      # solo para importar (leer) medidas y funciones del original

import bpy  # noqa: E402
from mathutils import Vector  # noqa: E402

import formas  # noqa: E402
import pintado  # noqa: E402
import revision  # noqa: E402
import comun  # noqa: E402  (repo, solo lectura)
import herramientas as HR  # noqa: E402  (repo, solo lectura)

SALIDA = os.path.join(LAB, "pruebas", "cronometro")
CAPTURAS = os.path.join(LAB, "capturas", "cronometro")
os.makedirs(SALIDA, exist_ok=True)
os.makedirs(CAPTURAS, exist_ok=True)
ATLAS_SRC = os.path.join(os.path.expanduser("~"), "Documents", "codice-blender", "taller", "heroe-color-1024.png")
ATLAS = os.path.join(SALIDA, "heroe-color-1024.png")
shutil.copyfile(ATLAS_SRC, ATLAS)            # copia: el original no se toca

C = HR.CRONO
R, R_ESF = C["r"], C["r_esfera"]              # diámetro y carátula: datos, no se tocan
SEG, MIN = 7.3, 1.5                           # posiciones de aguja del original (s, min)
PAL = {"cromo": "D9DDE2", "aguja_roja": "D9432C", "tinta": "1C1C21", "esfera_crono": "F4F1E8", "cristal": "FFFFFF"}

sc, suelo, disp = revision.escena_prueba()


# ---------------------------------------------------------------- materiales
def mat_cromo():
    m = pintado.material_color("cromo", PAL["cromo"], variacion=0.25, rugosidad=0.18, escala=60)
    b = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    b.inputs["Metallic"].default_value = 1.0
    return m


def mat_cristal():
    """Cristal delgado: transparente con un poco de reflejo, sin refracción (una cáscara con transmisión
    refracta como lente gruesa y emborrona la carátula)."""
    m = bpy.data.materials.get("cristal") or bpy.data.materials.new("cristal")
    nt = pintado._nodos(m)
    salida = next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL")
    hueco = nt.nodes.new("ShaderNodeBsdfTransparent")
    brillo = nt.nodes.new("ShaderNodeBsdfGlossy")
    brillo.inputs["Roughness"].default_value = 0.05
    fres = nt.nodes.new("ShaderNodeLayerWeight")
    fres.inputs["Blend"].default_value = 0.12
    mez = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(fres.outputs["Fresnel"], mez.inputs[0])
    nt.links.new(hueco.outputs[0], mez.inputs[1])
    nt.links.new(brillo.outputs[0], mez.inputs[2])
    nt.links.new(mez.outputs[0], salida.inputs["Surface"])
    return m


def entorno_reflejos():
    """Para los rayos de reflejo: piso cálido oscuro abajo, horizonte claro, cielo arriba (el cromo necesita
    algo que reflejar; con cielo parejo sale blanco mate). La luz difusa no cambia."""
    w = sc.world
    nt = w.node_tree
    salida = next(n for n in nt.nodes if n.type == "OUTPUT_WORLD")
    actual = salida.inputs["Surface"].links[0].from_socket
    coord = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(coord.outputs["Generated"], sep.inputs[0])
    rampa = nt.nodes.new("ShaderNodeValToRGB")
    els = rampa.color_ramp.elements
    els[0].position, els[0].color = 0.42, (0.10, 0.085, 0.07, 1)     # piso
    els[1].position, els[1].color = 1.0, (0.45, 0.52, 0.85, 1)      # cenit
    medio = els.new(0.52)
    medio.color = (1.2, 1.1, 0.95, 1)                                # horizonte claro
    mapa = nt.nodes.new("ShaderNodeMapRange")                        # z de -1..1 → 0..1
    mapa.inputs["From Min"].default_value = -1.0
    nt.links.new(sep.outputs["Z"], mapa.inputs["Value"])
    nt.links.new(mapa.outputs["Result"], rampa.inputs["Fac"])
    fondo = nt.nodes.new("ShaderNodeBackground")
    nt.links.new(rampa.outputs["Color"], fondo.inputs["Color"])
    camino = nt.nodes.new("ShaderNodeLightPath")
    mez = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(camino.outputs["Is Glossy Ray"], mez.inputs[0])
    nt.links.new(actual, mez.inputs[1])
    nt.links.new(fondo.outputs[0], mez.inputs[2])
    nt.links.new(mez.outputs[0], salida.inputs["Surface"])


entorno_reflejos()


def mat_esfera():
    m = bpy.data.materials.get("esfera_crono") or bpy.data.materials.new("esfera_crono")
    nt = pintado._nodos(m)
    b = pintado._bsdf(nt)
    tx = nt.nodes.new("ShaderNodeTexImage")
    tx.image = bpy.data.images.load(ATLAS, check_existing=True)
    uv = nt.nodes.new("ShaderNodeUVMap")
    uv.uv_map = "uv_esfera"
    nt.links.new(uv.outputs[0], tx.inputs[0])
    nt.links.new(tx.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = 0.5
    return m


MAT = {"cromo": mat_cromo(), "cristal": mat_cristal(), "esfera_crono": mat_esfera(),
       "aguja_roja": pintado.material_color("aguja_roja", PAL["aguja_roja"], rugosidad=0.5),
       "tinta": pintado.material_color("tinta", PAL["tinta"], rugosidad=0.5)}


def uv_esfera(me, solo_mat=None):
    """Mismo mapeo que herramientas-heroe.uv_de para «esfera_crono» (región A del atlas de 1024 px)."""
    s = 250 / R_ESF
    uv = me.uv_layers.get("uv_esfera") or me.uv_layers.new(name="uv_esfera")
    for p in me.polygons:
        if solo_mat is not None and p.material_index != solo_mat:
            continue
        for li in p.loop_indices:
            co = me.vertices[me.loops[li].vertex_index].co
            uv.data[li].uv = ((256 + co.x * s) / 1024, 1 - (256 - co.y * s) / 1024)


def soporte(nombre, objs, x=0.0):
    """Pieza en el marco local de herramientas.py (Z hacia quien mira, Y arriba) → de pie, carátula hacia -Y,
    corona arriba, apoyada en el suelo (como en el tablero, pero en el piso de la escena de prueba)."""
    e = bpy.data.objects.new(nombre, None)
    sc.collection.objects.link(e)
    e.rotation_euler = (math.radians(90), 0, 0)
    e.location = (x, 0, R + 0.002)
    for o in objs:
        o.parent = e
    return e


# ---------------------------------------------------------------- antes: el original (geometría del repo)
P = comun.Pieza()
HR.cronometro(P, True)
antes = P.objeto("cronometro_original", sc.collection, paleta=PAL)
for i, s in enumerate(antes.material_slots):
    s.material = MAT[s.material.name.split(".")[0]]
uv_esfera(antes.data, solo_mat=[i for i, s in enumerate(antes.material_slots) if s.material.name == "esfera_crono"][0])
e_antes = soporte("antes", [antes])


# ---------------------------------------------------------------- después: gordito (kit)
H = C["alto"] * 1.25                          # caja +25 % de grosor (forma)
Z_ESF = H - 0.0011
B_FRENTE, B_ATRAS = 0.0034, 0.0045            # bisel grande al frente (~22 % del grosor) y hombro trasero
piezas = []
perfil_caja = ([(0.0055, 0.0), (0.014, 0.00025), (0.019, 0.0008)]
               + formas.arco(R - B_ATRAS, 0.0008 + B_ATRAS, B_ATRAS, -90, 0, 6)[1:]
               + formas.arco(R - B_FRENTE, H - B_FRENTE, B_FRENTE, 0, 90, 8)
               + [(R_ESF + 0.00015, H - 0.0003), (R_ESF + 0.00005, Z_ESF + 0.0003), (R_ESF, Z_ESF)])
piezas.append(formas.perfil_torneado("caja", perfil_caja, 80, material=MAT["cromo"], tapa_arriba=False))

# carátula: disco con el UV del original
import bmesh  # noqa: E402
bm = bmesh.new()
bmesh.ops.create_circle(bm, cap_ends=True, segments=96, radius=R_ESF)
for v in bm.verts:
    v.co.z = Z_ESF
me = bpy.data.meshes.new("caratula")
bm.to_mesh(me)
bm.free()
me.materials.append(MAT["esfera_crono"])
uv_esfera(me)
caratula = bpy.data.objects.new("caratula", me)
sc.collection.objects.link(caratula)
piezas.append(caratula)

# cristal abombado
piezas.append(formas.perfil_torneado("cristal", [(R_ESF + 0.0003, H - 0.0004), (0.020, H + 0.0016), (0.012, H + 0.0030),
                                                 (0.0002, H + 0.0034)], 64, material=MAT["cristal"],
                                     tapa_abajo=False, tapa_arriba=False))

# manecillas: mismas posiciones y largos que el original; +60 % de ancho y más grosor
seg_pts = HR.girar(HR.aguja(0.0222, 0.0065, 0.0011 * 1.6), SEG / 30 * 360)
piezas.append(formas.prisma_gordito("segundero", seg_pts, Z_ESF + 0.0009, Z_ESF + 0.0015, MAT["aguja_roja"], bisel=0.3))
piezas.append(formas.cilindro_gordito("eje", 0.0019, 0.0011, (0, 0, Z_ESF + 0.0007), MAT["aguja_roja"], bisel=0.3))
min_pts = [(x, y - 0.0105) for x, y in HR.girar(HR.aguja(0.0052, 0.0012, 0.0007 * 1.6), MIN / 15 * 360)]
piezas.append(formas.prisma_gordito("minutero", min_pts, Z_ESF + 0.0003, Z_ESF + 0.0007, MAT["tinta"], bisel=0.3))
piezas.append(formas.cilindro_gordito("eje_min", 0.0011, 0.0006, (0, -0.0105, Z_ESF + 0.0003), MAT["tinta"], bisel=0.3))


# corona +35 %: tija, corona estriada, botón, collar y aro (a media altura de la caja, a lo largo de +Y)
def a_lo_largo_y(ob, y0):
    ob.rotation_euler = (math.radians(-90), 0, 0)    # +Z → +Y
    ob.location = (0, y0, H / 2)
    return ob


K = 1.35
piezas.append(a_lo_largo_y(formas.perfil_torneado("tija", [(0.0024 * K, 0.0), (0.0024 * K, 0.0045)], 32,
                                                  material=MAT["cromo"], tapa_abajo=False, tapa_arriba=False), R - 0.0010))
piezas.append(a_lo_largo_y(formas.estrella_gordita("corona", 24, 0.0044 * K, 0.0040 * K, 0.0045 * K, MAT["cromo"]),
                           R + 0.0033))
piezas.append(a_lo_largo_y(formas.perfil_torneado("boton", [(0.0016 * K, 0.0), (0.0016 * K, 0.0022 * K),
                                                            (0.0012 * K, 0.0026 * K), (0.0, 0.0027 * K)], 32,
                                                  material=MAT["cromo"], tapa_abajo=False, tapa_arriba=False),
                           R + 0.0033 + 0.0045 * K))
collar = formas.toro("collar", 0.0028 * K, 0.0009 * K * 1.1, (0, 0, 0), MAT["cromo"], n=32, m=12)
piezas.append(a_lo_largo_y(collar, R - 0.0003))
piezas.append(formas.toro("aro", 0.0103 * 1.18, 0.00135 * 1.4, (0, R + 0.0063 + 0.0025, H / 2), MAT["cromo"], n=48, m=12))
e_despues = soporte("despues", piezas, x=0.0)

# ---------------------------------------------------------------- renders (uno a la vez)
def solo(objs):
    for o in [antes] + piezas:
        o.hide_render = o not in objs


FRENTE = Vector((0, -1, 0))
for nombre, objs in (("antes", [antes]), ("despues", piezas)):
    solo(objs)
    revision.render_juego(objs, os.path.join(CAPTURAS, f"{nombre}-grande.png"), 1080, muestras=96)
    revision.render_juego(objs, os.path.join(CAPTURAS, f"{nombre}-celular-400.png"), 400, muestras=48)
    revision.render_juego(objs, os.path.join(CAPTURAS, f"{nombre}-frente.png"), 900, muestras=64, direccion=FRENTE)
    revision.render_silueta(objs, [suelo] + [o for o in [antes] + piezas if o not in objs],
                            os.path.join(CAPTURAS, f"{nombre}-silueta-400.png"), 400)

solo(piezas)
print("CUENTA_ANTES", json.dumps(revision.contar([antes])))
print("CUENTA_DESPUES", json.dumps(revision.contar(piezas)))
print("DATOS", json.dumps({"r_mm": R * 1000, "r_esfera_mm": R_ESF * 1000, "alto_mm_original": C["alto"] * 1000,
                           "alto_mm_gordito": round(H * 1000, 2), "segundero_s": SEG, "contador_min": MIN,
                           "uv_escala_px_por_m": round(250 / R_ESF, 1)}))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(SALIDA, "cronometro.blend"))
print("LISTO")
