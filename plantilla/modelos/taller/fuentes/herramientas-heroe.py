"""
herramientas-heroe.py — Versión de cerca (héroe) de las 3 herramientas del tablero (Taller Códice Vivo, lote 2.6).

Regenerar (desde la raíz del repo):
    bash plantilla/modelos/taller/fuentes/herramientas-heroe.sh      # atlas (Chrome) + este script + gltfpack
Solo este paso (los atlas ya en ATLAS_DIR):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/herramientas-heroe.py
Arma la escena «Taller_heroe»; no toca otras escenas.

Salida: herramientas-heroe.glb con los objetos «cronometro», «computadora» y «altimetro» bajo «HerramientasHeroe»,
en EXACTAMENTE el mismo lugar y origen que en herramientas-tablero.glb (geometría y medidas de herramientas.py,
origen de tablero-sombras.origen()). Cada objeto lleva 2 materiales PBR (2 llamadas de dibujo):
  · «heroe»: atlas dibujado (texturas-heroe.html): color + metal/rugosidad de glTF; carátulas, pantalla, correa
    con costura y celdas de material (cromo pulido, acero, plástico, hule, agujas…).
  · «vidrio»: transparente, rugosidad muy baja (refleja el mapa de entorno, entorno.webp).
Las texturas van dentro del .glb (WebP).
"""
import bpy, os, sys, runpy, importlib
from mathutils import Vector, Matrix

sys.dont_write_bytecode = True
try:
    AQUI = os.path.dirname(os.path.abspath(__file__))
except NameError:
    AQUI = os.getcwd()
if AQUI not in sys.path:
    sys.path.insert(0, AQUI)
import comun
importlib.reload(comun)
import herramientas as H
importlib.reload(H)

ATLAS_DIR = os.path.join(os.path.expanduser("~"), "Documents", "codice-blender", "taller")   # fuera del repo
ATLAS_COLOR, ATLAS_MR = "heroe-color.png", "heroe-mr.png"
# Mismo orden que CELDAS en texturas-heroe.html (región E: 512,512 – 1024,1024, celdas de 64 px).
HEROE = ["cromo", "acero", "carcasa", "caucho", "aguja_blanca", "aguja_roja", "tinta", "menta", "correa_canto",
         "coral"]                                       # lote 2.10c: botón y aro del cronómetro gordito
CALIDAD = 90
# Colores de construcción (solo para Blender; el color final sale del atlas).
PAL = {"cromo": "D9DDE2", "acero": "B5BAC0", "carcasa": "26282D", "caucho": "3B3E44", "aguja_blanca": "F1F0EA",
       "aguja_roja": "D9432C", "tinta": "1C1C21", "menta": "3FBF8C", "correa_canto": "25272B", "correa": "2A2C30",
       "coral": "D9694F",
       "esfera_crono": "F4F1E8", "esfera_alti": "16171B", "pantalla": "B9C7B0", "cristal": "FFFFFF"}


def celda(nombre):
    k = HEROE.index(nombre)
    return ((512 + (k % 8) * 64 + 32) / 1024, 1 - (512 + (k // 8) * 64 + 32) / 1024)


def uv_de(nombre, co, normal, correa0):
    """UV del atlas para un vértice (marco local, medidas reales)."""
    x, y = co.x, co.y
    if nombre == "esfera_crono":
        s = 250 / H.CRONO["r_esfera"]
        return ((256 + x * s) / 1024, 1 - (256 - y * s) / 1024)
    if nombre == "esfera_alti":
        s = 250 / H.ALTI["r_esfera"]
        return ((768 + x * s) / 1024, 1 - (256 - y * s) / 1024)
    if nombre == "pantalla":
        pw, ph = H.COMPU["pant"]
        return (((x + pw / 2) / pw * 512) / 1024, 1 - (512 + (ph / 2 - (y - H.COMPU["pant_y"])) / ph * 384) / 1024)
    if nombre == "correa":
        if abs(normal.z) < 0.5:                       # cantos de la correa
            return celda("correa_canto")
        w, y0 = correa0
        u = min(max((abs(y) - y0) / 0.060, 0), 1) * 512
        return (u / 1024, 1 - (896 + min(max((x + w / 2) / w, 0), 1) * 128) / 1024)
    return celda(nombre)


def material_heroe(img_c, img_mr):
    m = bpy.data.materials.get("heroe") or bpy.data.materials.new("heroe")
    m.use_nodes = True
    nt = m.node_tree
    for n in list(nt.nodes):
        if n.type != "OUTPUT_MATERIAL":
            nt.nodes.remove(n)
    out = next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL")
    b = nt.nodes.new("ShaderNodeBsdfPrincipled")
    uv = nt.nodes.new("ShaderNodeUVMap")
    uv.uv_map = "uv"
    tc = nt.nodes.new("ShaderNodeTexImage")
    tc.image = img_c
    tm = nt.nodes.new("ShaderNodeTexImage")
    tm.image = img_mr
    sep = nt.nodes.new("ShaderNodeSeparateColor")
    for t in (tc, tm):
        nt.links.new(uv.outputs[0], t.inputs[0])
    nt.links.new(tc.outputs["Color"], b.inputs["Base Color"])
    nt.links.new(tm.outputs["Color"], sep.inputs[0])
    nt.links.new(sep.outputs[1], b.inputs["Roughness"])          # G
    nt.links.new(sep.outputs[2], b.inputs["Metallic"])           # B
    nt.links.new(b.outputs[0], out.inputs[0])
    m.use_backface_culling = False
    return m


def material_vidrio():
    m = bpy.data.materials.get("vidrio") or bpy.data.materials.new("vidrio")
    m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    b.inputs["Base Color"].default_value = (1, 1, 1, 1)
    b.inputs["Alpha"].default_value = 0.12
    b.inputs["Roughness"].default_value = 0.03
    b.inputs["Metallic"].default_value = 0.0
    try:
        m.surface_render_method = "BLENDED"
    except (AttributeError, TypeError):
        m.blend_method = "BLEND"
    m.use_backface_culling = True       # una cara: three dibuja dos veces lo transparente de doble cara
    return m


def imagen(nombre, no_color=False):
    ruta = os.path.join(ATLAS_DIR, nombre)
    if not os.path.exists(ruta):
        raise FileNotFoundError(f"falta {ruta}: corre herramientas-heroe.sh (captura texturas-heroe.html)")
    img = bpy.data.images.get(nombre)
    if img:
        bpy.data.images.remove(img)
    img = bpy.data.images.load(ruta)
    img.colorspace_settings.name = "Non-Color" if no_color else "sRGB"
    return img


def herramienta(nombre, col, mat_h, mat_v, x, z, origen, tab):
    """La herramienta y, si tiene, su aguja suelta («<nombre>_aguja», hija, pivote en el centro de la carátula)."""
    P, A = comun.Pieza(), comun.Pieza()
    if nombre in H.CON_AGUJA:
        H.CONSTRUIR[nombre](P, True, A)
    else:
        H.CONSTRUIR[nombre](P, True)
    ob = preparar(P.objeto(nombre, col, PAL), mat_h, mat_v, x, z, origen, tab)
    if nombre in H.CON_AGUJA:
        a = preparar(A.objeto(nombre + "_aguja", col, PAL), mat_h, mat_v, x, z, tab["pivote_aguja"](nombre), tab)
        a["eje"] = [0, 0, 1]                                  # gira en +z de three (la carátula mira a +z)
        a.parent = ob
        a.matrix_parent_inverse = Matrix.Translation(ob.location).inverted()   # (matrix_world aún no se actualiza)
    return ob


def preparar(ob, mat_h, mat_v, x, z, origen, tab):
    """UV del atlas, materiales PBR, al tablero y origen en «origen»."""
    me = ob.data
    nombres = [m.name for m in me.materials]
    # Inicio de la correa (|y| mínimo de sus vértices) y su ancho, para la costura.
    vc = [me.vertices[i].co for p in me.polygons if nombres[p.material_index] == "correa" for i in p.vertices]
    correa0 = (max(v.x for v in vc) - min(v.x for v in vc), min(abs(v.y) for v in vc)) if vc else (0.02, 0.0)
    uv = me.uv_layers.new(name="uv")
    datos = [0.0] * (len(me.loops) * 2)
    idx = []
    for p in me.polygons:
        n = nombres[p.material_index]
        idx.append(1 if n == "cristal" else 0)          # «cristal» (construcción) → material «vidrio»
        for li in p.loop_indices:
            u, v = uv_de(n if n != "cristal" else "cromo", me.vertices[me.loops[li].vertex_index].co, p.normal, correa0)
            datos[2 * li], datos[2 * li + 1] = u, v
    uv.data.foreach_set("uv", datos)
    me.materials.clear()
    me.materials.append(mat_h)
    me.materials.append(mat_v)
    me.polygons.foreach_set("material_index", idx)
    H.a_tablero(ob, x, z, tab["Y_CARA"], tab["SEPARACION"])
    ob.data.transform(Matrix.Translation(-origen))
    ob.location = origen
    return ob


def main():
    _, exportar = comun.leer_args(["todo"])
    sc = comun.preparar_escena("Taller_heroe")
    col = comun.coleccion(sc, "Taller_heroe")
    tab = runpy.run_path(os.path.join(AQUI, "tablero-sombras.py"), init_globals={"SOLO_DEFINIR": True})
    mat_h = material_heroe(imagen(ATLAS_COLOR), imagen(ATLAS_MR, no_color=True))
    mat_v = material_vidrio()
    raiz = bpy.data.objects.new("HerramientasHeroe", None)
    col.objects.link(raiz)
    tri = {}
    for (f, c), nombre in tab["REALES"].items():
        x, z = tab["celda"](f, c)
        ob = herramienta(nombre, col, mat_h, mat_v, x, z, tab["origen"](nombre), tab)
        ob.parent = raiz
        tri[nombre] = sum(comun.triangulos(o) for o in [ob] + list(ob.children))
    info = {"triangulos": tri, "total": sum(tri.values())}
    if exportar:
        ruta = os.path.join(comun.SALIDA, "herramientas-heroe.glb")
        try:
            comun.exportar_glb(sc, raiz, ruta, export_image_format="WEBP", export_image_quality=CALIDAD)
        except TypeError:
            comun.exportar_glb(sc, raiz, ruta, export_image_format="WEBP")
        info["exportado"] = ruta
    print("HEROE", info)
    return info


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = main()
