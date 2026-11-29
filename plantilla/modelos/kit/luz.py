"""Luz de tarde estilo Ghibli: sol ámbar bajo, cielo azul violeta de relleno (sombras frías), rebote cálido del piso.
Contraste: el sol debe dar al menos 2.5-3 veces la luz de la sombra antes de la curva de tono."""
import math

import bpy
from mathutils import Vector

SOL = (1.0, 0.74, 0.50)        # ámbar
CIELO = (0.50, 0.56, 0.86)     # azul violeta


def sol_tarde(fuerza=5.5, desde=(-0.45, -1.0), elevacion=24, angulo=1.2, nombre="sol_tarde"):
    """Sol que llega DESDE la dirección horizontal `desde` (x, y) con `elevacion` grados."""
    d = Vector((desde[0], desde[1], 0)).normalized()
    d.z = math.tan(math.radians(elevacion))
    d.normalize()
    li = bpy.data.lights.get(nombre) or bpy.data.lights.new(nombre, "SUN")
    li.energy = fuerza
    li.color = SOL
    li.angle = math.radians(angulo)
    ob = bpy.data.objects.get(nombre) or bpy.data.objects.new(nombre, li)
    if ob.name not in bpy.context.scene.collection.objects:
        bpy.context.scene.collection.objects.link(ob)
    ob.rotation_euler = d.to_track_quat("Z", "Y").to_euler()
    return ob


def cielo_frio(fuerza=1.15, fondo=(0.80, 0.79, 0.77), fondo_fuerza=1.0):
    """Mundo: ilumina con el cielo frío; la cámara ve un fondo neutro (Light Path → Is Camera Ray)."""
    sc = bpy.context.scene
    w = sc.world or bpy.data.worlds.new("mundo")
    sc.world = w
    try:
        w.use_nodes = True
    except Exception:
        pass
    nt = w.node_tree
    nt.nodes.clear()
    salida = nt.nodes.new("ShaderNodeOutputWorld")
    cielo = nt.nodes.new("ShaderNodeBackground")
    cielo.inputs["Color"].default_value = (*CIELO, 1)
    cielo.inputs["Strength"].default_value = fuerza
    neutro = nt.nodes.new("ShaderNodeBackground")
    neutro.inputs["Color"].default_value = (*fondo, 1)
    neutro.inputs["Strength"].default_value = fondo_fuerza
    camino = nt.nodes.new("ShaderNodeLightPath")
    mezcla = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(camino.outputs["Is Camera Ray"], mezcla.inputs[0])
    nt.links.new(cielo.outputs[0], mezcla.inputs[1])
    nt.links.new(neutro.outputs[0], mezcla.inputs[2])
    nt.links.new(mezcla.outputs[0], salida.inputs["Surface"])
    return w


def ajustes_horneado(muestras=256):
    """Para hornear lightmaps en Cycles (se usa en el taller, no en las pruebas)."""
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.samples = muestras
    sc.render.bake.margin = 8
    return sc
