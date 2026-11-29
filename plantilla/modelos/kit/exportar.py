"""Exportar para la página (esqueleto): gltfpack + reinyección de los atributos de viento.

El taller ya lo hace en fuentes/rincon.py + fuentes/comprimir.sh + fuentes/viento-glb.mjs (gltfpack 1.3.0 tira
los atributos propios: la malla viento_<paquete> se exporta aparte y se mete sin cuantizar en el .glb comprimido).
Pendiente: sacar esos pasos a una función reutilizable aquí, con los presupuestos de la skill (paquete por zona
≤ 4 draw calls, < 25 k triángulos, lightmap ≤ 300 KB; exterior ≤ 3, < 15 k) comprobados antes de escribir.
"""


def exportar_paquete(nombre, objetos, salida, viento=None):
    raise NotImplementedError("exportar.exportar_paquete: esqueleto; ver docstring del módulo")
