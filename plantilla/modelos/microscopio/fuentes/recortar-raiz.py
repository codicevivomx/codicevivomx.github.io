"""Laminilla «Raíz de jitomate» (5.ª): recorta la foto real para el demo del microscopio.

Fuente: Zenodo 20677866, «Tomtato Root Cross-Section Images», Marco D'Agostino (UCLouvain), CC BY 4.0.
Toma: Quantifications/pictures/P11_E2_To_C01_Z20_03 export1.png (2048 × 1536, barra de 100 µm = 362 px → 0.2762 µm/px).
Cambios: recorte del corte completo SIN la barra de escala (x 100‥1600, y 90‥1536), reducido a 0.35 µm/px y orillas
fundidas al blanco del fondo en 40 px. Sale `plantilla/interactivos/microscopio-demo/fotos/raiz/raiz.webp`.

Uso (Blender trae OpenImageIO y numpy):
  blender -b --python recortar-raiz.py -- "<carpeta>/P11_E2_To_C01_Z20_03 export1.png" <salida.webp> 0.2762 0.35
"""
import sys, OpenImageIO as oiio, numpy as np
a = sys.argv[sys.argv.index("--") + 1:]
src, dst, um_src, um_dst = a[0], a[1], float(a[2]), float(a[3])
x0, y0, x1, y1 = 100, 90, 1600, 1536             # recorte: el corte completo, sin la barra de escala (x ≥ 1651)
b = oiio.ImageBuf(src)
c = oiio.ImageBufAlgo.cut(b, oiio.ROI(x0, x1, y0, y1, 0, 1, 0, 3))
w, h = round((x1 - x0) * um_src / um_dst), round((y1 - y0) * um_src / um_dst)
r = oiio.ImageBufAlgo.resize(c, roi=oiio.ROI(0, w, 0, h, 0, 1, 0, 3))
px = r.get_pixels(oiio.FLOAT)
# orillas: se funden al fondo de la foto (blanco) en 40 px, para que no se note el recorte sobre el vidrio
yy, xx = np.mgrid[0:h, 0:w]
d = np.minimum.reduce([xx, yy, w - 1 - xx, h - 1 - yy]).astype(np.float32)
k = np.clip(d / 40.0, 0, 1)[..., None]
px = px * k + 1.0 * (1 - k)
o = oiio.ImageBuf(oiio.ImageSpec(w, h, 3, oiio.UINT8)); o.set_pixels(oiio.ROI(0, w, 0, h, 0, 1, 0, 3), px)
o.specmod().attribute("compression", "webp:82")
o.write(dst)
print("SALE", w, h, o.geterror())
