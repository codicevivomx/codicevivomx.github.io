"""Escena de Blender desde un .glb ya descomprimido (gltfpack -noq): para dibujar cuadros de la hoja con la malla tal
como la cuantizó gltfpack (hoja-niveles.sh, filas «.glb»). Deja los nombres que espera hoja-deluxe.py.

    blender -b -P importar-glb.py -- <entrada.glb> <salida.blend>
"""
import bpy, sys
glb, salida = sys.argv[sys.argv.index("--")+1:]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=glb)
# gltfpack deja cada malla bajo un nodo vacío: la malla toma el nombre de su primer padre con nombre propio
for o in [o for o in bpy.data.objects if o.type == "MESH"]:
    p = o.parent
    while p and p.name.startswith("Mesh_"):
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
# vértices repetidos, a 1 µm
import bmesh
for me in bpy.data.meshes:
    bm = bmesh.new(); bm.from_mesh(me)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)
    bm.to_mesh(me); bm.free()
    # el atributo «moleteado» (caras sin arista fina en la hoja) no viaja en el .glb: se rehace por material
    planos = {i for i, m in enumerate(me.materials) if m and (m.name.endswith(("_moleteado", "_etiqueta")) or m.name.startswith("grabado"))}
    if planos:
        at = me.attributes.new("moleteado", "INT", "FACE")
        for p in me.polygons:
            at.data[p.index].value = int(p.material_index in planos)
bpy.ops.wm.save_as_mainfile(filepath=salida)
