"""Cronómetro gordito en NPR (ilustrado), para comparar lado a lado con C-coral (PBR).

Eevee + Shader to RGB, rampa de 3 tonos (luz cálida, medio, sombra fría lavanda), metal pintado (bandas grises +
brillo blanco dibujado, sin reflejo de entorno), contorno café oscuro (inverted hull).
Forma: caja de 65 mm tipo piedra de río (aprobada), sin puente, corona en 3 formas claras (cuello, corona,
botón coral), aro abierto coral que entra al cuello. Carátula idéntica: región A del atlas héroe con el mismo UV.
blender --background --factory-startup --python prueba_npr_cronometro.py
"""
import json
import math
import os
import sys

KIT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))            # plantilla/modelos/kit
# salidas (.blend, .glb, atlas, capturas) FUERA del repo, en el laboratorio
LAB = os.environ.get("CODICE_LAB", os.path.join(os.path.expanduser("~"), "Documents", "codice-blender", "laboratorio"))
sys.path.insert(0, KIT)
sys.path.append(os.path.normpath(os.path.join(KIT, "..", "taller", "fuentes")))   # lectura

import bmesh  # noqa: E402
import bpy  # noqa: E402
from mathutils import Vector  # noqa: E402

import formas  # noqa: E402
import npr  # noqa: E402
import pintado  # noqa: E402
import revision  # noqa: E402
import herramientas as HR  # noqa: E402  (repo, solo lectura)

SALIDA = os.path.join(LAB, "pruebas", "cronometro")
CAPTURAS = os.path.join(LAB, "capturas", "npr")
os.makedirs(CAPTURAS, exist_ok=True)
ATLAS = os.path.join(SALIDA, "heroe-color-1024.png")

C = HR.CRONO
R, R_ESF = C["r"], C["r_esfera"]
SEG, MIN = 7.3, 1.5
P = pintado.paleta()

sc, suelo, disp = revision.escena_prueba()
suelo.hide_render = True
motor = npr.preparar_eevee()

# ---------------------------------------------------------------- materiales NPR
img = bpy.data.images.load(ATLAS, check_existing=True)
M = {"metal": npr.material_metal_pintado("metal_pintado"), "metal_osc": npr.material_metal_pintado("metal_oscuro", gris=0.28),
     "esfera": npr.material_caratula("caratula_pintada", img, "uv_esfera", papel_hex="F6E6C2",
                                     umbrales=(0.12, 0.35)),
     "aguja": npr.material_toon("aguja_toon", "D9432C", papel=0.0),
     "tinta": npr.material_toon("tinta_toon", "2A2630", sombra=0.8, papel=0.0),
     "coral": npr.material_toon("coral_toon", "D9694F", papel=0.0),
     "coral_gastado": npr.material_toon("coral_gastado", "D9694F", gastado=0.5, papel=0.0),   # solo orilla de arriba
     "tablero": npr.material_toon("tablero_toon", P["tablero"]),
}


def mat_cristal():
    """Cristal ilustrado: transparente, solo un brillo blanco dibujado donde pega el sol."""
    m, nt = npr._nuevo("cristal_toon")
    gl = nt.nodes.new("ShaderNodeBsdfGlossy")
    gl.inputs["Roughness"].default_value = 0.12
    s2 = nt.nodes.new("ShaderNodeShaderToRGB")
    nt.links.new(gl.outputs[0], s2.inputs[0])
    bw = nt.nodes.new("ShaderNodeRGBToBW")
    nt.links.new(s2.outputs["Color"], bw.inputs[0])
    fac = npr._escalon(nt, bw.outputs[0], 2.0, 0.08)
    tr, em = nt.nodes.new("ShaderNodeBsdfTransparent"), nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (1, 1, 1, 1)
    mz = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(fac, mz.inputs[0])
    nt.links.new(tr.outputs[0], mz.inputs[1])
    nt.links.new(em.outputs[0], mz.inputs[2])
    nt.links.new(mz.outputs[0], next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL").inputs["Surface"])
    for attr, val in (("surface_render_method", "BLENDED"), ("blend_method", "BLEND")):
        try:
            setattr(m, attr, val)
        except Exception:
            pass
    return m


M["cristal"] = mat_cristal()


def uv_esfera(me):
    s = 250 / R_ESF
    uv = me.uv_layers.new(name="uv_esfera")
    for li, l in enumerate(me.loops):
        co = me.vertices[l.vertex_index].co
        uv.data[li].uv = ((256 + co.x * s) / 1024, 1 - (256 - co.y * s) / 1024)


def _casco(pts):
    pts = sorted(set(pts))
    cruz = lambda o, a, b: (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    lo, hi = [], []
    for p in pts:
        while len(lo) >= 2 and cruz(lo[-2], lo[-1], p) <= 0:
            lo.pop()
        lo.append(p)
    for p in reversed(pts):
        while len(hi) >= 2 and cruz(hi[-2], hi[-1], p) <= 0:
            hi.pop()
        hi.append(p)
    return lo[:-1] + hi[:-1]


def aguja_redonda(largo, cola, wb, wt, wc, n=20):
    circ = [((0, largo - wt / 2), wt / 2), ((0, 0), wb / 2), ((0, -cola + wc / 2), wc / 2)]
    return _casco([(round(cx + r * math.cos(2 * math.pi * k / n), 7), round(cy + r * math.sin(2 * math.pi * k / n), 7))
                   for (cx, cy), r in circ for k in range(n)])


# ---------------------------------------------------------------- forma (marco local de herramientas.py)
H = C["alto"] * 1.7
Z_ESF = H - 0.0016
RC = R * 1.18                                     # 65 mm (aprobado: forma, no dato)
obs, con_contorno = [], []

a_b, b_b, z_b = 0.011, 0.0075, 0.0012
a_f, b_f = RC - (R_ESF + 0.0012), 0.0095
perfil = ([(r_, z_b * (r_ / (RC - a_b)) ** 2) for r_ in (0.004, 0.009, 0.014, 0.018, RC - a_b - 0.0003)]
          + [(RC - a_b + a_b * math.cos(math.radians(t)), z_b + b_b + b_b * math.sin(math.radians(t))) for t in range(-90, 1, 10)]
          + [(RC - a_f + a_f * math.cos(math.radians(t)), H - b_f + b_f * math.sin(math.radians(t))) for t in range(0, 91, 6)]
          + [(R_ESF + 0.0007, H - 0.0003), (R_ESF + 0.0003, Z_ESF + 0.0004), (R_ESF, Z_ESF)])
caja = formas.perfil_torneado("caja", perfil, 80, material=M["metal"], tapa_arriba=False)
obs.append(caja)
con_contorno.append((caja, 0.0007))

bm = bmesh.new()
bmesh.ops.create_circle(bm, cap_ends=True, segments=96, radius=R_ESF)
for v in bm.verts:
    v.co.z = Z_ESF
me = bpy.data.meshes.new("caratula")
bm.to_mesh(me)
bm.free()
me.materials.append(M["esfera"])
uv_esfera(me)
car = bpy.data.objects.new("caratula", me)
sc.collection.objects.link(car)
obs.append(car)

obs.append(formas.perfil_torneado("cristal", [(R_ESF + 0.0004, H - 0.0004), (0.020, H + 0.0014), (0.012, H + 0.0026),
                                               (0.0002, H + 0.0030)], 64, material=M["cristal"],
                                  tapa_abajo=False, tapa_arriba=False))
aro_cristal = formas.toro("aro_cristal", R_ESF + 0.0011, 0.0012, (0, 0, H - 0.0001), M["metal"], n=72, m=12)
obs.append(aro_cristal)

seg = HR.girar(aguja_redonda(0.0222, 0.0065, 0.0034, 0.0016, 0.0026), SEG / 30 * 360)
o = formas.prisma_gordito("segundero", seg, Z_ESF + 0.0009, Z_ESF + 0.0016, M["aguja"], bisel=0.35)
obs.append(o)
con_contorno.append((o, 0.00025))
o = formas.cilindro_gordito("eje", 0.0028, 0.0013, (0, 0, Z_ESF + 0.0006), M["aguja"], bisel=0.35)
obs.append(o)
con_contorno.append((o, 0.00025))
mn = [(px, py - 0.0105) for px, py in HR.girar(aguja_redonda(0.0052, 0.0012, 0.0019, 0.0011, 0.0014), MIN / 15 * 360)]
obs.append(formas.prisma_gordito("minutero", mn, Z_ESF + 0.0003, Z_ESF + 0.0008, M["tinta"], bisel=0.35))
obs.append(formas.cilindro_gordito("eje_min", 0.0015, 0.0007, (0, -0.0105, Z_ESF + 0.0002), M["tinta"], bisel=0.35))


def en_y(ob, y0):
    ob.rotation_euler = (math.radians(-90), 0, 0)    # +Z → +Y
    ob.location = (0, y0, H / 2)
    return ob


# corona: cuello, tambor redondo con surcos dibujados, botón coral
M["surco"], _nt = npr._nuevo("surco")
_em = _nt.nodes.new("ShaderNodeEmission")
_em.inputs["Color"].default_value = (*npr.oscuro("8A8E96", 0.18), 1)
_nt.links.new(_em.outputs[0], next(n for n in _nt.nodes if n.type == "OUTPUT_MATERIAL").inputs["Surface"])
CUELLO_R, TAMBOR_R, TAMBOR_L = 0.0052, 0.0068, 0.0072
y = RC - 0.003
cuello = en_y(formas.cilindro_gordito("cuello", CUELLO_R, 0.0066, (0, 0, 0), M["metal"], bisel=0.3, lados=40), y)
y += 0.0062
corona = en_y(formas.cilindro_gordito("corona", TAMBOR_R, TAMBOR_L, (0, 0, 0), M["metal_osc"], bisel=0.38, lados=48), y)
for k in range(12):                     # surcos: rayas oscuras limpias a lo largo del tambor (3-4 a la vista)
    a = 2 * math.pi * k / 12
    s_ = formas.caja_gordita(f"surco_{k}", (0.0006, 0.0005, TAMBOR_L * 0.56), (0, 0, 0), M["surco"], bisel=0)
    s_.location = (TAMBOR_R * 1.005 * math.cos(a), TAMBOR_R * 1.005 * math.sin(a), TAMBOR_L / 2)
    s_.rotation_euler = (0, 0, a)
    s_.parent = corona
y += 0.0066
boton = en_y(formas.perfil_torneado("boton", [(0.0029, 0.0), (0.0029, 0.0032)] + formas.arco(0.0029 - 0.0018, 0.0032, 0.0018, 0, 90, 6)
                                    + [(0.0, 0.0050)], 32, material=M["coral"], tapa_abajo=False, tapa_arriba=False), y - 0.0004)
tope = y - 0.0004 + 0.0050
obs += [cuello, corona, boton]
con_contorno += [(cuello, 0.0006), (corona, 0.0006), (boton, 0.0005)]

# aro abierto coral, más grueso, asentado en dos pivotes a los lados del cuello; el coral se gasta en la orilla
R_ARO, r_aro = 0.0140, 0.0031
x_fin = CUELLO_R + 0.001
hueco = math.degrees(math.asin(x_fin / R_ARO))
y_fin = RC - 0.003 + 0.0033                    # a media altura del cuello
cy = y_fin + R_ARO * math.cos(math.radians(hueco))
assert cy + R_ARO - r_aro > tope + 0.002, "el aro debe librar el botón"
pts = [Vector((R_ARO * math.cos(math.radians(a)), cy + R_ARO * math.sin(math.radians(a)), H / 2))
       for a in [(-90 + hueco) + (360 - 2 * hueco) * i / 70 for i in range(71)]]
bm = bmesh.new()
formas.tubo(bm, pts, [r_aro] * len(pts), lados=16)
me = bpy.data.meshes.new("aro")
bm.to_mesh(me)
bm.free()
formas._suave(me)
me.materials.append(M["coral_gastado"])
aro = bpy.data.objects.new("aro", me)
sc.collection.objects.link(aro)
obs.append(aro)
for lado in (-1, 1):                           # pivotes: el aro entra en ellos (bien asentado)
    pv = formas.cilindro_gordito(f"pivote_{lado}", 0.0034, 0.0022, (0, 0, 0), M["metal"], bisel=0.35, lados=24)
    pv.rotation_euler = (0, math.radians(90), 0)
    # el cilindro va de 0 a 2.2 mm sobre +X (girado): un poco hundido en el cuello y con la punta del aro adentro
    pv.location = ((CUELLO_R - 0.0004) if lado > 0 else (-CUELLO_R - 0.0018), y_fin, H / 2)
    obs.append(pv)
    con_contorno.append((pv, 0.0005))

# señal de uso: una rayita clara en el canto de la caja (abajo a la izquierda)
M["rayita"], _nt = npr._nuevo("rayita")
_em = _nt.nodes.new("ShaderNodeEmission")
_em.inputs["Color"].default_value = (0.06, 0.06, 0.075, 1)   # rasguño oscuro: se lee sobre la banda clara
_nt.links.new(_em.outputs[0], next(n for n in _nt.nodes if n.type == "OUTPUT_MATERIAL").inputs["Surface"])
ray = []
for i in range(14):
    phi = math.radians(203 + 9 * i / 13)          # cruza el canto en diagonal, no en paralelo al contorno
    t = math.radians(22 + 58 * i / 13 + 2 * math.sin(i * 1.3))
    rr, zz = RC - a_f + a_f * math.cos(t), H - b_f + b_f * math.sin(t)
    nr, nz = math.cos(t) / a_f, math.sin(t) / b_f
    ln = math.hypot(nr, nz)
    ray.append(Vector((rr * math.cos(phi), rr * math.sin(phi), zz)) + Vector((nr / ln * math.cos(phi), nr / ln * math.sin(phi), nz / ln)) * 0.00012)
bm = bmesh.new()
formas.tubo(bm, ray, [0.00022 * (1 - abs(i - 6.5) / 9) for i in range(len(ray))], lados=4)
me = bpy.data.meshes.new("rayita")
bm.to_mesh(me)
bm.free()
me.materials.append(M["rayita"])
rayita = bpy.data.objects.new("rayita", me)
sc.collection.objects.link(rayita)
obs.append(rayita)
con_contorno.append((aro, 0.0006))

e = bpy.data.objects.new("crono_npr", None)
sc.collection.objects.link(e)
e.rotation_euler = (math.radians(90), 0, 0)
e.location = (0, -0.012, 0.12)
for ob in obs:
    ob.parent = e

# contorno después de colgar la pieza: el grosor por vértice se calcula con las normales ya giradas contra el sol;
# color = versión oscura del color de cada pieza
for ob, g in con_contorno:
    npr.agregar_contorno(ob, g * 1.3)

me = bpy.data.meshes.new("tablero")
me.from_pydata([(-0.2, 0.002, 0.0), (0.2, 0.002, 0.0), (0.2, 0.002, 0.3), (-0.2, 0.002, 0.3)], [], [(0, 3, 2, 1)])
me.materials.append(M["tablero"])
sc.collection.objects.link(bpy.data.objects.new("tablero", me))

revision.render_juego(obs, os.path.join(CAPTURAS, "cronometro-npr-grande.png"), 1080)
revision.render_juego(obs, os.path.join(CAPTURAS, "cronometro-npr-celular-400.png"), 400)
revision.render_juego(obs, os.path.join(CAPTURAS, "cronometro-npr-frente.png"), 900, direccion=Vector((0, -1, 0)))
print("MOTOR", motor)
print("CUENTA", json.dumps(revision.contar(obs)))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(SALIDA, "cronometro-npr.blend"))
print("LISTO")
