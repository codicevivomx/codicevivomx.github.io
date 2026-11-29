"""
comun.py — Piezas compartidas por los scripts del rincón del taller (Lote 2.1 «look dev»).
No construye nada por sí solo: lo importan piso.py, mesa.py, lampara-colgante.py, rincon.py y diorama.py.

PALETA: la de plantilla/modelos/mesa/fuentes/mesa.py (se lee de ese archivo, no se copia) más los colores
del taller (concreto, madera, tapete, esmalte). El diorama usa además los colores de la avioneta y de la
persona (leídos de caida-libre/fuentes/avioneta.py y persona.py).

Color base = textura de paleta de 256 px (paleta.png): 16 × 16 celdas de 16 px, un color por celda.
Cada cara lleva en su UV «paleta» el centro de la celda de su color; así todo el rincón comparte un
solo material (pocas llamadas de dibujo).

Escala 1 u = 1 m. Ejes de Blender: Z arriba. La cámara del rincón mira desde (1, -1, 0.95) en Blender
= (1, 0.95, 1) en three.js (+Y arriba); los muros del garaje irán en -X y +Y.
"""
import bpy, bmesh, ast, os, sys, math
from math import radians, sin, cos, pi
from mathutils import Vector, Matrix

try:
    AQUI = os.path.dirname(os.path.abspath(__file__))
except NameError:
    AQUI = os.getcwd()
SALIDA = os.path.dirname(AQUI)          # plantilla/modelos/taller
MODELOS = os.path.dirname(SALIDA)       # plantilla/modelos


def _paleta_de(ruta):
    """Lee el diccionario PALETA de otro script sin ejecutarlo."""
    arbol = ast.parse(open(ruta, encoding="utf-8").read())
    for n in arbol.body:
        if isinstance(n, ast.Assign) and any(getattr(t, "id", None) == "PALETA" for t in n.targets):
            return ast.literal_eval(n.value)
    raise KeyError(f"sin PALETA en {ruta}")


PALETA_MESA = _paleta_de(os.path.join(MODELOS, "mesa", "fuentes", "mesa.py"))
TALLER = {
    # Concreto pulido, sin textura fotográfica: la losa, sus cantos y la junta (las manchas van horneadas).
    "concreto": "C9C4BB", "concreto_canto": "ADA89F", "junta": "9A958C",
    # Mesa: madera cálida (cara, bisel que atrapa la luz, cantos) y entrepaño más oscuro.
    # La veta no es color: sale en el horneado (rincon.py, pase «variación»).
    "madera": "C59A6B", "madera_bisel": "E0BE94", "madera_canto": "A67B50", "madera_oscura": "87613F",
    # Tapete de corte verde con su retícula.
    "tapete": "23875A", "tapete_linea": "8FD1AE",
    # Lámpara industrial: esmalte verde por fuera, crema por dentro (crema y foco ya vienen de la mesa).
    "esmalte": "2F5E50",
    # Garaje (lote 2.2): muros crema con canto y zoclo azul petróleo; ventanas con marco de esmalte verde
    # (como la lámpara) y vidrio que «brilla» (franja del atlas); puerta coral; portón blanco cálido con
    # ranuras; cerchas de acero gris azulado (color propio: se separan por él); escalera y tapanco de madera.
    "muro": "EFE7D7", "muro_canto": "D8CDB9", "zoclo": "3D5F86", "corte": "D2C7B3",   # corte: remate de los muros
    "vidrio_ventana": "D6EAF7", "vidrio_puerta": "9FC2E0", "puerta": "D9694F",
    "porton": "F2EEE6", "porton_ranura": "CDC8BE",
    "cercha": "6F87A3",          # acero pintado gris azulado (familia del zoclo, más claro: se lee ligero)
    "tambor": "50555F",          # tambor del portón: gris muy oscuro, no negro (con la luz del horneado)
    # Mobiliario (lote 2.3).
    "tablero": "E8E2D4", "silueta": "3D5F86",                       # tablero perforado y siluetas pintadas
    "corcho": "B98A5C", "nota_amarilla": "F2D36B", "nota_menta": "9ED9BE", "nota_coral": "F3A58F",
    "lamina": "C3C8CE", "advertencia": "E8C547", "gris": "D6D7D5",  # tablero eléctrico (gris = el de caída libre)
    "carton": "C9A274", "caja_azul": "5D8FCF",
    "crt": "DCD3BE", "pantalla_crt": "2E4A42", "tecla": "C4B99F",   # PC vieja
    "pizarra": "35614E", "gis": "F1F1EA",
    "terracota": "C8673E", "tierra": "6B4A33", "hoja": "4FA35C", "hoja_oscura": "2F7D4C",
    "neumatico": "34373F",
    "lona": "D8D0BF", "manta": "C77964",   # lona: manta cruda (beige-gris de tela)
    "etiqueta": "8FD3B0",                  # etiqueta «próximamente» (menta)
    "tornillo_banco": "4F78B0", "caja_herr": "D64B3A",
    "lcd": "C9DCC2",
    "libro_1": "E3B95A", "libro_2": "5D8FCF", "libro_3": "E0573F", "libro_4": "3FBF8C",
    "libro_5": "8E5A9E", "libro_6": "2F5E50", "libro_7": "DCD3BE", "libro_8": "C77964",
}
# Colores nuevos DESPUÉS de las celdas de caída libre: si fueran en TALLER recorrerían esas celdas y los .glb que no
# se reexportan (el diorama) tomarían otro color. Lote 2.5: acero a la vista donde el esmalte se gastó y las marcas
# de la regla (calca).
AL_FINAL = {"acero_gastado": "8E9398", "regla_marca": "2E2D36",
            # Lote 2.8 (paquetes de cerca): barro, plantas, gis, trapo, cuerda, papel, aluminio…
            "barro_oscuro": "A9532F", "hoja_clara": "8DBF7A", "sanse_borde": "D8D27E", "espina": "F1E9CF",
            "polvo_gis": "E4E2D9", "trapo": "B5604C", "cerda": "C9A46A", "cuerda": "B8A277", "silueta_borde": "F3EFE4",
            "aluminio": "BAC0C6", "papel": "F4ECD6", "oro": "D6B25C", "fieltro": "5E626B", "breaker": "2B2D33", "pizarra_polvo": "4A715E",
            # Lote 2.10b «Entrada estilo Ghibli»: exterior (banqueta, barda, árbol, bugambilia, poste) y la naturaleza
            # que se mete (hiedra, hojas secas), bici, cubeta y tapete. Colores de tarde, sin saturar de más.
            "banqueta": "D3CCBF", "asfalto": "5D6069", "barda": "E3AE85", "barda_remate": "C98F68",
            "tierra_jardin": "93704F", "pasto": "79AE58", "pasto_oscuro": "558F48", "tronco": "6F5646",
            "copa": "4F8F4F", "copa_clara": "7DB060", "copa_oscura": "3B6F45",
            "bugambilia": "C93C82", "bugambilia_clara": "E57DB0", "poste": "BDB7AC", "cable": "2E3036",
            "hiedra": "3F7E4B", "hiedra_clara": "6CA95D", "hoja_seca": "CF9150", "hoja_seca_oscura": "A9693C",
            "bici": "3E8FA6", "bici_asiento": "3A3434", "cubeta": "4D89C9", "tapete_coco": "8A6748",
            "calendario_rojo": "D9573F"}
PALETA = {**PALETA_MESA, **TALLER, **AL_FINAL}
PALETA_CAIDA = {**_paleta_de(os.path.join(MODELOS, "caida-libre", "fuentes", "avioneta.py")),
                **_paleta_de(os.path.join(MODELOS, "caida-libre", "fuentes", "persona.py"))}

# Celdas: primero la paleta del taller, luego los colores de caída libre que no estén repetidos y al final AL_FINAL.
CELDAS = []
for _h in ([h for k, h in PALETA.items() if k not in AL_FINAL] + list(PALETA_CAIDA.values())
           + list(AL_FINAL.values())):
    if _h.upper() not in CELDAS:
        CELDAS.append(_h.upper())
assert len(CELDAS) <= 256, len(CELDAS)
LADO_PALETA, POR_FILA = 256, 16


def lineal(h):
    out = []
    for k in (0, 2, 4):
        c = int(h[k:k + 2], 16) / 255
        out.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return out


def hex_de(lin):
    """Color lineal (Blender) → «RRGGBB» en sRGB."""
    s = ""
    for c in lin[:3]:
        c = max(0.0, min(1.0, c))
        c = c * 12.92 if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055
        s += f"{round(c * 255):02X}"
    return s


def uv_celda(h):
    """Centro de la celda del color «h» (UV de Blender: v hacia arriba, fila 0 abajo)."""
    i = CELDAS.index(h.upper())
    return ((i % POR_FILA) + 0.5) / POR_FILA, ((i // POR_FILA) + 0.5) / POR_FILA


def escribir_paleta(ruta):
    """paleta.png de 256 px. Celdas sin uso en gris medio."""
    n = LADO_PALETA
    img = bpy.data.images.get("paleta") or bpy.data.images.new("paleta", n, n, alpha=False)
    if tuple(img.size) != (n, n):
        img.scale(n, n)
    img.colorspace_settings.name = "sRGB"
    lado = n // POR_FILA
    px = [0.5] * (n * n * 4)
    for i, h in enumerate(CELDAS):
        cx, cy = (i % POR_FILA) * lado, (i // POR_FILA) * lado
        rgb = [int(h[k:k + 2], 16) / 255 for k in (0, 2, 4)]   # imagen de 8 bits: valores tal cual (sRGB)
        for y in range(cy, cy + lado):
            for x in range(cx, cx + lado):
                j = (y * n + x) * 4
                px[j:j + 4] = rgb + [1.0]
    for j in range(3, len(px), 4):
        px[j] = 1.0
    img.pixels.foreach_set(px)
    img.filepath_raw = ruta
    img.file_format = "PNG"
    img.save()
    img.filepath = ruta
    img.reload()
    return img


def material(nombre, paleta=None):
    """Material de construcción: un color de la paleta (para revisar en Blender y para el rebote al hornear)."""
    paleta = paleta or PALETA
    m = bpy.data.materials.get(nombre) or bpy.data.materials.new(nombre)
    m.use_nodes = True
    nt = m.node_tree
    b = next((n for n in nt.nodes if n.type == "BSDF_PRINCIPLED"), None)
    if b is None:
        b = nt.nodes.new("ShaderNodeBsdfPrincipled")
        out = next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL")
        nt.links.new(b.outputs[0], out.inputs[0])
    col = (*lineal(paleta[nombre]), 1.0)
    b.inputs["Base Color"].default_value = col
    b.inputs["Roughness"].default_value = 0.85
    b.inputs["Metallic"].default_value = 0.0
    m.diffuse_color = col
    m["hex"] = paleta[nombre].upper()
    return m


def material_paleta(nombre, img):
    """Material final de una pieza fusionada: color base = paleta.png por el UV «paleta» (celda nítida)."""
    m = bpy.data.materials.get(nombre) or bpy.data.materials.new(nombre)
    m.use_nodes = True
    nt = m.node_tree
    for n in list(nt.nodes):
        if n.type not in ("OUTPUT_MATERIAL",):
            nt.nodes.remove(n)
    out = next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL")
    b = nt.nodes.new("ShaderNodeBsdfPrincipled")
    b.inputs["Roughness"].default_value = 0.85
    tx = nt.nodes.new("ShaderNodeTexImage")
    tx.image = img
    tx.interpolation = "Closest"
    tx.name = "paleta"
    uv = nt.nodes.new("ShaderNodeUVMap")
    uv.uv_map = "paleta"
    nt.links.new(uv.outputs[0], tx.inputs[0])
    nt.links.new(tx.outputs[0], b.inputs["Base Color"])
    nt.links.new(b.outputs[0], out.inputs[0])
    return m


# ---------------------------------------------------------------- construcción
class Pieza:
    """bmesh + materiales por nombre de la paleta. Cajas con bisel, troncos de cono, esferas."""

    def __init__(s):
        s.bm = bmesh.new()
        s.mats = []

    def mi(s, n):
        if n not in s.mats:
            s.mats.append(n)
        return s.mats.index(n)

    def _agregar(s, tmp):
        me = bpy.data.meshes.new("_tmp")
        tmp.to_mesh(me)
        tmp.free()
        s.bm.from_mesh(me)
        bpy.data.meshes.remove(me)

    def rango(s, x0, x1, y0, y1, z0, z1, mat, **kw):
        """Caja por rangos (más cómodo para muros y huecos)."""
        s.caja(((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), (x1 - x0, y1 - y0, z1 - z0), mat, **kw)

    def viga(s, p0, p1, ancho, alto, mat, mat_canto=None, bisel=0.0):
        """Viga recta de p0 a p1 con sección ancho × alto («alto» lo más vertical posible); bisel opcional."""
        p0, p1 = Vector(p0), Vector(p1)
        d = p1 - p0
        L = d.length
        x = d.normalized()
        y = Vector((0, 0, 1)).cross(x)
        if y.length < 1e-6:
            y = Vector((0, 1, 0))
        y.normalize()
        z = x.cross(y)
        R = Matrix((x, y, z)).transposed()
        tmp = bmesh.new()
        bmesh.ops.create_cube(tmp, size=1.0)
        m = (p0 + p1) / 2
        for v in tmp.verts:
            v.co = m + R @ Vector((v.co.x * L, v.co.y * ancho, v.co.z * alto))
        if bisel:
            bmesh.ops.bevel(tmp, geom=tmp.edges[:], offset=bisel, offset_type="OFFSET", segments=1,
                            profile=0.5, affect="EDGES", clamp_overlap=True)
        tmp.normal_update()
        for f in tmp.faces:
            f.material_index = s.mi(mat if (f.normal.z > 0.5 or not mat_canto) else mat_canto)
            f.smooth = False
        s._agregar(tmp)

    def caja(s, c, t, mat, bisel=0.0, mat_canto=None, suave=False, sin_abajo=False, segmentos=1, mat_bisel=None,
             sin=()):
        """Caja centrada en c, tamaño t. mat_canto: color de las caras que no miran arriba (cantos y bisel).
        sin_abajo: sin la cara de abajo (apoyada en el piso: nunca se ve y no gasta atlas).
        sin: caras a quitar por dirección, p. ej. ("+y", "-z") (caras que nunca se ven).
        segmentos > 1: bisel redondo con sombreado suave; mat_bisel: color de sus caras altas (0.2 < n.z < 0.95)."""
        tmp = bmesh.new()
        bmesh.ops.create_cube(tmp, size=1.0)
        for v in tmp.verts:
            v.co = Vector((c[0] + v.co.x * t[0], c[1] + v.co.y * t[1], c[2] + v.co.z * t[2]))
        if bisel:
            bmesh.ops.bevel(tmp, geom=tmp.edges[:], offset=bisel, offset_type="OFFSET", segments=segmentos,
                            profile=0.5, affect="EDGES", clamp_overlap=True)
        tmp.normal_update()
        quitar = set(sin) | ({"-z"} if sin_abajo else set())
        if quitar:
            ejes = {"x": 0, "y": 1, "z": 2}
            fuera = [f for f in tmp.faces
                     if any((f.normal[ejes[q[1]]] > 0.99) if q[0] == "+" else (f.normal[ejes[q[1]]] < -0.99)
                            for q in quitar)]
            bmesh.ops.delete(tmp, geom=fuera, context="FACES_ONLY")
        for f in tmp.faces:
            nz = f.normal.z
            arriba = nz > 0.95 if segmentos > 1 else nz > 0.9
            plano = max(abs(f.normal.x), abs(f.normal.y), abs(nz)) > 0.99
            if arriba or not mat_canto:
                m = mat
            elif mat_bisel and 0.2 < nz <= 0.95:
                m = mat_bisel
            else:
                m = mat_canto
            f.material_index = s.mi(m)
            f.smooth = suave or (segmentos > 1 and not plano)
        s._agregar(tmp)

    def tronco(s, c, r0, r1, h, n, mat, tapa0=True, tapa1=True, mat_tapa=None, suave=True, eje="Z", invertir=False):
        """Tronco de cono (cilindro si r0 = r1) desde c (base, radio r0) hasta c + h (radio r1)."""
        tmp = bmesh.new()
        a0 = [tmp.verts.new((r0 * cos(2 * pi * k / n), r0 * sin(2 * pi * k / n), 0)) for k in range(n)]
        a1 = [tmp.verts.new((r1 * cos(2 * pi * k / n), r1 * sin(2 * pi * k / n), h)) for k in range(n)]
        for k in range(n):
            q = (a0[k], a0[(k + 1) % n], a1[(k + 1) % n], a1[k])
            f = tmp.faces.new(tuple(reversed(q)) if invertir else q)
            f.material_index = s.mi(mat)
            f.smooth = suave
        for anillo, ok, inv in ((a0, tapa0, True), (a1, tapa1, False)):
            if ok and (r0 if anillo is a0 else r1) > 0:
                f = tmp.faces.new(list(reversed(anillo)) if inv != invertir else anillo)
                f.material_index = s.mi(mat_tapa or mat)
                f.smooth = False
        if eje == "X":
            bmesh.ops.rotate(tmp, verts=tmp.verts[:], matrix=Matrix.Rotation(pi / 2, 3, "Y"))
        elif eje == "Y":
            bmesh.ops.rotate(tmp, verts=tmp.verts[:], matrix=Matrix.Rotation(-pi / 2, 3, "X"))
        bmesh.ops.translate(tmp, verts=tmp.verts[:], vec=Vector(c))
        s._agregar(tmp)

    def toro(s, c, R, r, mat, n=20, m=8, eje="Z", escala_tubo=(1.0, 1.0)):
        """Toro de radio R y tubo r alrededor del eje dado (llantas, biseles de carátula, argollas)."""
        tmp = bmesh.new()
        anillos = []
        for i in range(n):
            a = 2 * pi * i / n
            anillos.append([tmp.verts.new(((R + r * escala_tubo[0] * cos(2 * pi * j / m)) * cos(a),
                                           (R + r * escala_tubo[0] * cos(2 * pi * j / m)) * sin(a),
                                           r * escala_tubo[1] * sin(2 * pi * j / m))) for j in range(m)])
        for i in range(n):
            for j in range(m):
                q = (anillos[i][j], anillos[(i + 1) % n][j], anillos[(i + 1) % n][(j + 1) % m], anillos[i][(j + 1) % m])
                f = tmp.faces.new(q)
                f.material_index = s.mi(mat)
                f.smooth = True
        bmesh.ops.recalc_face_normals(tmp, faces=tmp.faces[:])
        if eje == "X":
            bmesh.ops.rotate(tmp, verts=tmp.verts[:], matrix=Matrix.Rotation(pi / 2, 3, "Y"))
        elif eje == "Y":
            bmesh.ops.rotate(tmp, verts=tmp.verts[:], matrix=Matrix.Rotation(-pi / 2, 3, "X"))
        bmesh.ops.translate(tmp, verts=tmp.verts[:], vec=Vector(c))
        s._agregar(tmp)

    def lona(s, x0, x1, y0, y1, z_arriba, z_abajo, mat, holgura=0.04, cortes=5, semilla=0, pliegue=0.012):
        """Lona o manta echada sobre una caja: sin fondo, con pliegues suaves y el faldón un poco abierto."""
        tmp = bmesh.new()
        bmesh.ops.create_cube(tmp, size=1.0)
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        hx, hy = (x1 - x0) / 2 + holgura, (y1 - y0) / 2 + holgura
        for v in tmp.verts:
            v.co = Vector((cx + v.co.x * 2 * hx, cy + v.co.y * 2 * hy,
                           z_abajo + (v.co.z + 0.5) * (z_arriba + 0.015 - z_abajo)))
        tmp.normal_update()
        bmesh.ops.delete(tmp, geom=[f for f in tmp.faces if f.normal.z < -0.9], context="FACES_ONLY")
        bmesh.ops.subdivide_edges(tmp, edges=tmp.edges[:], cuts=cortes, use_grid_fill=True)
        alto = z_arriba - z_abajo
        for v in tmp.verts:
            t = (v.co.z - z_abajo) / alto                      # 0 abajo … 1 arriba
            dx, dy = v.co.x - cx, v.co.y - cy
            abre = (1 - min(t, 1)) ** 2 * 0.05                 # faldón
            pl = pliegue * sin(v.co.x * 9 + semilla) * sin(v.co.y * 7 + 1.3 * semilla) * (1 - 0.6 * min(t, 1))
            if pliegue > 0.012:                                # de cerca: un segundo pliegue más fino (tela de verdad)
                pl += pliegue * 0.35 * sin(v.co.x * 23 + 2 * semilla) * sin(v.co.y * 19 - semilla) * (1 - min(t, 1))
            if abs(dx) > hx - 1e-4 or abs(dy) > hy - 1e-4:     # costados: abre y ondula
                v.co.x += (abre + pl) * (1 if dx > 0 else -1) * (abs(dx) > hx - 1e-4)
                v.co.y += (abre + pl) * (1 if dy > 0 else -1) * (abs(dy) > hy - 1e-4)
            else:                                              # arriba: se hunde un poco al centro
                v.co.z -= 0.02 * (1 - (dx / hx) ** 2) * (1 - (dy / hy) ** 2) - pl * 0.5
        for f in tmp.faces:
            f.material_index = s.mi(mat)
            f.smooth = True
        s._agregar(tmp)

    def esfera(s, c, r, mat, seg=12, anillos=8, escala=(1, 1, 1)):
        tmp = bmesh.new()
        bmesh.ops.create_uvsphere(tmp, u_segments=seg, v_segments=anillos, radius=r)
        for v in tmp.verts:
            v.co = Vector((c[0] + v.co.x * escala[0], c[1] + v.co.y * escala[1], c[2] + v.co.z * escala[2]))
        for f in tmp.faces:
            f.material_index = s.mi(mat)
            f.smooth = True
        s._agregar(tmp)

    def poligono(s, pts, z, mat):
        """Cara plana horizontal (mira arriba) con los puntos (x, y) en orden antihorario."""
        tmp = bmesh.new()
        vs = [tmp.verts.new((x, y, z)) for x, y in pts]
        f = tmp.faces.new(vs)
        f.material_index = s.mi(mat)
        f.smooth = False
        bmesh.ops.triangulate(tmp, faces=[f])
        s._agregar(tmp)

    def objeto(s, nombre, col, paleta=None):
        bm = s.bm
        bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-6)
        bm.normal_update()
        me = bpy.data.meshes.new(nombre)
        bm.to_mesh(me)
        bm.free()
        for n in s.mats:
            me.materials.append(material(n, paleta))
        ob = bpy.data.objects.new(nombre, me)
        col.objects.link(ob)
        return ob


# ---------------------------------------------------------------- escena
def preparar_escena(nombre):
    """Escena propia y activa. El exportador glTF corre en la escena activa
    (con temp_override(scene=...) Blender 5.2 se cae al evaluar el depsgraph)."""
    if bpy.app.background:
        # blender -b --factory-startup: la escena de fábrica es desechable; se vacía y se renombra.
        sc = bpy.context.scene
        for o in list(sc.objects):
            bpy.data.objects.remove(o, do_unlink=True)
        sc.name = nombre
    else:
        sc = bpy.data.scenes.get(nombre) or bpy.data.scenes.new(nombre)
    sc.unit_settings.system = "METRIC"
    sc.unit_settings.scale_length = 1.0
    if bpy.context.window is not None and bpy.context.window.scene != sc:
        bpy.context.window.scene = sc
    return sc


def coleccion(sc, nombre):
    col = bpy.data.collections.get(nombre)
    if col is None:
        col = bpy.data.collections.new(nombre)
    if col.name not in sc.collection.children:
        sc.collection.children.link(col)
    for o in list(col.all_objects):
        bpy.data.objects.remove(o, do_unlink=True)
    for d in (bpy.data.meshes, bpy.data.cameras, bpy.data.lights, bpy.data.armatures):
        for x in list(d):
            if x.users == 0:
                d.remove(x)
    return col


def leer_args(etapas):
    """ETAPA / EXPORTAR en el namespace (MCP) o «-- --etapa X --sin-exportar» en la línea de comandos."""
    g = sys.modules["__main__"].__dict__
    etapa = g.get("ETAPA") or etapas[-1]
    exportar = g.get("EXPORTAR", True)
    if "--" in sys.argv:
        a = sys.argv[sys.argv.index("--") + 1:]
        if "--etapa" in a:
            etapa = a[a.index("--etapa") + 1]
        if "--sin-exportar" in a:
            exportar = False
    if etapa not in etapas:
        raise ValueError(f"etapa «{etapa}»: usa una de {etapas}")
    return etapa, exportar


def incrustar(P, T, matriz):
    """Mete la pieza T (otra Pieza) en P transformada por «matriz» (4 × 4), con sus colores.
    Lote 2.7: agrandar objetos a escala de juguete sobre su base, girar siluetas, etc."""
    bm = T.bm
    bm.transform(matriz)
    for f in bm.faces:
        f.material_index = P.mi(T.mats[f.material_index])
    P._agregar(bm)
    T.bm = bmesh.new()


def en_punto(c, k, giro_z=0.0):
    """Matriz que escala k (número o (kx, ky, kz)) y gira giro_z (°) alrededor del punto c."""
    ks = (k, k, k) if isinstance(k, (int, float)) else k
    S = Matrix.Diagonal((*ks, 1.0))
    return Matrix.Translation(Vector(c)) @ Matrix.Rotation(radians(giro_z), 4, "Z") @ S @ Matrix.Translation(-Vector(c))


def triangulos(ob, dg=None):
    dg = dg or bpy.context.evaluated_depsgraph_get()
    oe = ob.evaluated_get(dg)
    me = oe.to_mesh()
    n = sum(len(p.vertices) - 2 for p in me.polygons)
    oe.to_mesh_clear()
    return n


def marcar_attr(ob, nombre, valor):
    """Marca todas las caras con un valor entero en el atributo «nombre» (p. ej. «zona», «lona»)."""
    a = ob.data.attributes.get(nombre) or ob.data.attributes.new(nombre, "INT", "FACE")
    a.data.foreach_set("value", [valor] * len(ob.data.polygons))
    return ob


def marcar(ob, grupo):
    """Marca todas las caras con un grupo (atributo «grupo»): después de hornear se separan por él."""
    a = ob.data.attributes.get("grupo") or ob.data.attributes.new("grupo", "INT", "FACE")
    a.data.foreach_set("value", [grupo] * len(ob.data.polygons))
    return ob


def correr(escena, construir, etapas=None):
    """main() estándar de una pieza suelta: arma en su escena y cuenta triángulos."""
    etapa = leer_args(etapas)[0] if etapas else None
    sc = preparar_escena(escena)
    col = coleccion(sc, escena)
    r = construir(col, etapa) if etapas else construir(col)
    obs = [o for v in r.values() for o in v] if isinstance(r, dict) else [r]
    info = {"triangulos": sum(triangulos(o) for o in obs), "objetos": len(obs)}
    print(escena.upper(), info)
    return info


def unir(objs, nombre):
    """Une mallas con el operador join (conserva normales propias de los .glb importados)."""
    objs = [o for o in objs if o.type == "MESH"]
    activo = objs[0]
    with bpy.context.temp_override(active_object=activo, object=activo,
                                   selected_objects=objs, selected_editable_objects=objs):
        bpy.ops.object.join()
    activo.name = nombre
    activo.data.name = nombre
    if activo.parent is None and activo.matrix_basis != Matrix.Identity(4):   # vértices en coordenadas de mundo
        activo.data.transform(activo.matrix_basis)
        activo.matrix_basis = Matrix.Identity(4)
    return activo


def a_paleta(ob, mat_final, quitar_uv=True, por_nombre=None):
    """UV «paleta» por cara según el color de su material; después, un solo material.
    por_nombre: {nombre de material: hex} para los .glb importados (el nombre sin «.001»)."""
    me = ob.data
    cols = []
    for m in me.materials:
        h = m.get("hex") if m else None
        if not h and m and por_nombre:
            h = por_nombre.get(m.name.split(".")[0])
        if not h:
            b = next((n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED"), None) if m and m.node_tree else None
            lin = b.inputs["Base Color"].default_value if b else (m.diffuse_color if m else (0.5, 0.5, 0.5, 1))
            h = hex_de(lin)
        cols.append(uv_celda(h) if h.upper() in CELDAS else f"color {h} del material «{m.name if m else '-'}»")
    if quitar_uv:
        while me.uv_layers:
            me.uv_layers.remove(me.uv_layers[0])
    uv = me.uv_layers.get("paleta") or me.uv_layers.new(name="paleta")
    datos = [0.0] * (len(me.loops) * 2)
    for p in me.polygons:
        if isinstance(cols[p.material_index], str):      # solo es error si alguna cara lo usa
            raise KeyError(cols[p.material_index] + " no está en la paleta")
        u, v = cols[p.material_index]
        for li in p.loop_indices:
            datos[2 * li], datos[2 * li + 1] = u, v
    uv.data.foreach_set("uv", datos)
    me.uv_layers.active = uv
    uv.active_render = True
    me.materials.clear()
    me.materials.append(mat_final)
    me.polygons.foreach_set("material_index", [0] * len(me.polygons))
    me.update()


def exportar_glb(sc, raiz, ruta, **extra):
    """extra: opciones del exportador glTF (p. ej. export_vertex_color="ACTIVE" para el alfa del parche de piso)."""
    vl = sc.view_layers[0]
    for o in sc.objects:
        o.select_set(False, view_layer=vl)
    for o in [raiz] + list(raiz.children_recursive):
        o.select_set(True, view_layer=vl)
    if bpy.context.scene != sc:
        raise RuntimeError(f"La escena «{sc.name}» debe estar activa para exportar.")
    bpy.ops.export_scene.gltf(
        filepath=ruta, export_format="GLB", use_selection=True, export_yup=True,
        export_apply=True, export_animations=False, export_cameras=False,
        export_lights=False, export_extras=True, **{"export_image_format": "AUTO", **extra})
