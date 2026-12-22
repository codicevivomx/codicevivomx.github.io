"""Escena de Blender desde un .glb ya descomprimido (gltfpack -noq): para dibujar cuadros de la hoja con la malla tal
como la cuantizó gltfpack (hoja-niveles.sh, filas «.glb»). Deja los nombres que espera hoja-deluxe.py.

    blender -b -P importar-glb.py -- <entrada.glb> <salida.blend>
"""
import bpy, sys
glb, salida = sys.argv[sys.argv.index("--")+1:]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=glb)
# gltfpack deja cada malla bajo un nodo vacío: la malla toma el nombre de su primer padre con nombre propio
# (gltfpack a veces cuelga una malla de otra: van primero los padres, y cada uno pasa su escala a sus hijos)
def hondo(o):
    return 1 + hondo(o.parent) if o.parent else 0


for o in sorted((o for o in bpy.data.objects if o.type == "MESH"), key=hondo):
    # la escala con que gltfpack cuantiza pasa a la malla: el reflejo del vidrio y el papel van en coordenadas del objeto
    if o.data.users > 1:
        o.data = o.data.copy()
    o.data.transform(o.matrix_basis)
    for h in o.children:
        h.matrix_basis = o.matrix_basis @ h.matrix_basis
    o.matrix_basis.identity()
    p = o.parent
    while p and (p.type == "MESH" or p.name.startswith("Mesh_")):
        p = p.parent
    if p:
        o.name = p.name + "_malla"
    # los extras de la malla (cv_grabado_dir, que apunta la cámara de los «de cerca») quedan en sus nodos vacíos
    q = o.parent
    while q and q is not p:
        for k in [k for k in q.keys() if k.startswith("cv_") and k not in o]:
            o[k] = q[k]
        q = q.parent
# el importador deja cada triángulo suelto (Freestyle de la hoja le dibujaba orilla a cada uno): se juntan los
# vértices repetidos, a 1 µm. Las normales del .glb se apartan y se devuelven como normales libres (FLOAT_VECTOR): las que
# deja el importador van codificadas según las caras vecinas, y al soldar salían otras (cromo hecho pedazos, 21 dic)
import bmesh
for me in bpy.data.meshes:
    n = [0.0] * (3 * len(me.loops))
    me.corner_normals.foreach_get("vector", n)
    me.attributes.new("cv_normal", "FLOAT_VECTOR", "CORNER").data.foreach_set("vector", n)
    if "custom_normal" in me.attributes:
        me.attributes.remove(me.attributes["custom_normal"])
    bm = bmesh.new(); bm.from_mesh(me)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)
    bm.to_mesh(me); bm.free()
    me.attributes["cv_normal"].name = "custom_normal"
    # el atributo «moleteado» (caras sin arista fina en la hoja) no viaja en el .glb: se rehace por material
    planos = {i for i, m in enumerate(me.materials) if m and (m.name.endswith(("_moleteado", "_etiqueta")) or m.name.startswith("grabado"))}
    if planos:
        at = me.attributes.new("moleteado", "INT", "FACE")
        for p in me.polygons:
            at.data[p.index].value = int(p.material_index in planos)
bpy.context.view_layer.update()
assert all(max(o.dimensions) < 2 for o in bpy.data.objects if o.type == "MESH"), "una malla quedó sin su escala"
bpy.ops.wm.save_as_mainfile(filepath=salida)
