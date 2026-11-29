"""Escena de prueba neutra, render desde la cámara del taller y conteo de presupuesto.

Cámara del taller: dirección (1, 0.95, 1) en three.js = (1, -1, 0.95) en Blender (Z arriba), ortográfica.
"""
import math
import os

import bpy
import numpy as np
from mathutils import Vector

import luz

DIR_TALLER = Vector((1.0, -1.0, 0.95)).normalized()


def limpiar():
    for ob in list(bpy.data.objects):
        bpy.data.objects.remove(ob, do_unlink=True)
    for coleccion in (bpy.data.meshes, bpy.data.materials, bpy.data.images, bpy.data.cameras, bpy.data.lights):
        for d in list(coleccion):
            if d.users == 0:
                coleccion.remove(d)


def _motor(sc):
    try:
        sc.render.engine = "CYCLES"
    except TypeError as e:
        raise RuntimeError(f"sin Cycles: {e}")
    sc.cycles.samples = 64
    sc.cycles.use_denoising = True
    # muchas tarjetas encimadas: con el límite por defecto (8) Cycles pinta negro donde se agota
    sc.cycles.transparent_max_bounces = 64
    try:
        pref = bpy.context.preferences.addons["cycles"].preferences
        for tipo in ("OPTIX", "CUDA", "HIP", "ONEAPI", "METAL"):
            try:
                pref.compute_device_type = tipo
            except TypeError:
                continue
            pref.get_devices()
            gpus = [d for d in pref.devices if d.type != "CPU"]
            if gpus:
                for d in pref.devices:
                    d.use = True
                sc.cycles.device = "GPU"
                return tipo
        sc.cycles.device = "CPU"
    except Exception:
        sc.cycles.device = "CPU"
    return "CPU"


def escena_prueba(suelo_hex="CFCAC2", fondo=(0.80, 0.79, 0.77)):
    """Fondo neutro + suelo + luz de tarde de la skill. Devuelve (escena, suelo, dispositivo)."""
    limpiar()
    sc = bpy.context.scene
    disp = _motor(sc)
    sc.render.film_transparent = False
    vs = sc.view_settings
    try:
        vs.view_transform = "AgX"
    except TypeError:
        pass
    luz.cielo_frio(fondo=fondo)
    luz.sol_tarde()
    import pintado
    me = bpy.data.meshes.new("suelo")
    r = 6
    me.from_pydata([(-r, -r, 0), (r, -r, 0), (r, r, 0), (-r, r, 0)], [], [(0, 1, 2, 3)])
    me.materials.append(pintado.material_color("suelo", suelo_hex, rugosidad=0.95))
    suelo = bpy.data.objects.new("suelo", me)
    sc.collection.objects.link(suelo)
    return sc, suelo, disp


def _esquinas(objs):
    dg = bpy.context.evaluated_depsgraph_get()
    pts = []
    for ob in objs:
        ev = ob.evaluated_get(dg)
        pts += [ev.matrix_world @ Vector(c) for c in ev.bound_box]
    return pts


def camara_juego(objs, ancho=1080, alto_max=2400, margen=0.08, direccion=DIR_TALLER):
    """Cámara ortográfica del taller encuadrada a los objetos; fija la resolución recortada a la pieza."""
    sc = bpy.context.scene
    cam = bpy.data.objects.get("camara_taller")
    if not cam:
        cam = bpy.data.objects.new("camara_taller", bpy.data.cameras.new("camara_taller"))
        sc.collection.objects.link(cam)
    cam.data.type = "ORTHO"
    pts = _esquinas(objs)
    centro = sum(pts, Vector()) / len(pts)
    cam.rotation_euler = (-direccion).to_track_quat("-Z", "Y").to_euler()
    cam.location = centro + direccion * 30
    cam.data.clip_end = 100
    bpy.context.view_layer.update()
    inv = cam.matrix_world.inverted()
    loc = [inv @ p for p in pts]
    xs, ys = [p.x for p in loc], [p.y for p in loc]
    w, h = (max(xs) - min(xs)) * (1 + margen), (max(ys) - min(ys)) * (1 + margen)
    mx, my = (max(xs) + min(xs)) / 2, (max(ys) + min(ys)) / 2
    cam.location = cam.matrix_world @ Vector((mx, my, 0))
    rx = ancho
    ry = min(alto_max, max(1, round(ancho * h / w)))
    sc.render.resolution_x, sc.render.resolution_y = rx, ry
    sc.render.resolution_percentage = 100
    cam.data.ortho_scale = max(w, h * rx / ry) if rx >= ry else max(h, w * ry / rx)
    sc.camera = cam
    return cam


def render_juego(objs, ruta, ancho=1080, muestras=64, direccion=None):
    sc = bpy.context.scene
    camara_juego(objs, ancho, direccion=direccion if direccion is not None else DIR_TALLER)
    sc.cycles.samples = muestras
    sc.render.image_settings.file_format = "PNG"
    sc.render.filepath = ruta
    os.makedirs(os.path.dirname(ruta), exist_ok=True)
    bpy.ops.render.render(write_still=True)
    return ruta


def render_silueta(objs, ocultar, ruta, ancho=400):
    """Negro sobre blanco: solo `objs` (los de `ocultar` fuera), a partir del alfa del render."""
    sc = bpy.context.scene
    estado = [(o, o.hide_render) for o in ocultar]
    for o in ocultar:
        o.hide_render = True
    sc.render.film_transparent = True
    tmp = ruta.replace(".png", "_alfa.png")
    render_juego(objs, tmp, ancho, muestras=16)
    sc.render.film_transparent = False
    for o, h in estado:
        o.hide_render = h
    img = bpy.data.images.load(tmp)
    px = np.array(img.pixels[:], np.float32).reshape(-1, 4)
    a = px[:, 3:4]
    out = np.hstack([np.repeat(1 - a, 3, 1), np.ones_like(a)])
    sil = bpy.data.images.new("silueta", img.size[0], img.size[1], alpha=True)
    sil.pixels.foreach_set(out.ravel())
    sil.filepath_raw = ruta
    sil.file_format = "PNG"
    sil.save()
    bpy.data.images.remove(img)
    bpy.data.images.remove(sil)
    os.remove(tmp)
    return ruta


def valores_follaje(encuadre, follaje, ocultar, ruta_render, ancho=400, umbral=0.18):
    """Mide el valor (máx. RGB, sRGB 0-1) de los píxeles de follaje en un render ya hecho con el mismo encuadre.
    Máscara = alfa de un render solo con el follaje. Devuelve percentiles y % de píxeles bajo el umbral
    (umbral 0.18 ≈ medio-oscuro: debajo se lee negro en el celular)."""
    sc = bpy.context.scene
    estado = [(o, o.hide_render) for o in ocultar]
    for o in ocultar:
        o.hide_render = True
    sc.render.film_transparent = True
    tmp = ruta_render.replace(".png", "_mascara.png")
    camara_juego(encuadre, ancho)
    sc.cycles.samples = 8
    sc.render.filepath = tmp
    bpy.ops.render.render(write_still=True)
    sc.render.film_transparent = False
    for o, h in estado:
        o.hide_render = h
    mi = bpy.data.images.load(tmp)
    ri = bpy.data.images.load(ruta_render)
    m = np.array(mi.pixels[:], np.float32).reshape(-1, 4)[:, 3] > 0.9
    px = np.array(ri.pixels[:], np.float32).reshape(-1, 4)[:, :3]
    w, h = ri.size
    bpy.data.images.remove(mi)
    bpy.data.images.remove(ri)
    os.remove(tmp)
    v = px[m].max(1)
    # mapa: gris = render, rojo = follaje bajo el umbral (para ver dónde queda oscuro)
    gris = px.mean(1, keepdims=True).repeat(3, 1) * 0.6 + 0.4
    bajo = m & (px.max(1) < umbral)
    gris[bajo] = (1.0, 0.0, 0.0)
    im = bpy.data.images.new("mapa_valores", w, h, alpha=True)
    im.pixels.foreach_set(np.hstack([gris, np.ones((len(gris), 1), np.float32)]).ravel())
    im.filepath_raw = ruta_render.replace(".png", "_mapa-oscuros.png")
    im.file_format = "PNG"
    im.save()
    bpy.data.images.remove(im)
    if not len(v):
        return {}
    return {"p1": round(float(np.percentile(v, 1)), 3), "p5": round(float(np.percentile(v, 5)), 3),
            "mediana": round(float(np.median(v)), 3), "bajo_umbral_%": round(100 * float((v < umbral).mean()), 2)}


def contar(objs):
    """Triángulos (evaluados), draw calls (materiales por objeto), materiales y texturas con su peso."""
    dg = bpy.context.evaluated_depsgraph_get()
    tri, dc, mats, imgs = 0, 0, set(), {}
    for ob in objs:
        ev = ob.evaluated_get(dg)
        me = ev.to_mesh()
        me.calc_loop_triangles()
        tri += len(me.loop_triangles)
        usados = {p.material_index for p in me.polygons}
        dc += len(usados)
        for i in usados:
            m = ob.material_slots[i].material if i < len(ob.material_slots) else None
            if m:
                mats.add(m.name)
                if m.node_tree:
                    for n in m.node_tree.nodes:
                        if n.type == "TEX_IMAGE" and n.image:
                            f = bpy.path.abspath(n.image.filepath_raw or n.image.filepath)
                            imgs[n.image.name] = (tuple(n.image.size), round(os.path.getsize(f) / 1024) if f and os.path.exists(f) else None)
        ev.to_mesh_clear()
    return {"triangulos": tri, "draw_calls": dc, "materiales": sorted(mats), "texturas": imgs}


def lado_a_lado(rutas, salida, fondo=1.0, sep=16):
    """Junta PNGs en una sola imagen horizontal (alineados abajo)."""
    imgs = [bpy.data.images.load(r) for r in rutas]
    arrs = [np.array(i.pixels[:], np.float32).reshape(i.size[1], i.size[0], 4) for i in imgs]
    H = max(a.shape[0] for a in arrs)
    W = sum(a.shape[1] for a in arrs) + sep * (len(arrs) - 1)
    out = np.full((H, W, 4), fondo, np.float32)
    x = 0
    for a in arrs:
        out[:a.shape[0], x:x + a.shape[1]] = a
        x += a.shape[1] + sep
    im = bpy.data.images.new("lado_a_lado", W, H, alpha=True)
    im.pixels.foreach_set(out.ravel())
    im.filepath_raw = salida
    im.file_format = "PNG"
    im.save()
    for i in imgs + [im]:
        bpy.data.images.remove(i)
    return salida
