# Compara una imagen pintada (por una IA o a mano) con la maqueta de su vista: bordes.png y mascara.png.
# Dice, por tipo (templo, casa, persona, agua…), qué tanto coincide, y guarda una imagen que marca en rojo dónde se apartó.
#
# No hay Python suelto en la máquina: corre con el de Blender (trae numpy y lee PNG, JPG y WEBP). No hace render:
#   blender -b -P historia/tenochtitlan/revisar-pintada.py -- <pintada> <vista> [--salida=carpeta] [--minimo=80]
#     <vista>: carpeta dentro de referencias/, p. ej. 4-frente-templo-mayor o cercanas/casa
#     --minimo=N: sale con código 1 si la coincidencia total es menor que N (para usarlo en una cadena)
#
# Qué mide (todo sobre la resolución de la maqueta; la pintada se estira a ese tamaño):
#   · bordes respetados: de las líneas de bordes.png que tocan ese tipo, qué parte tiene un borde de la pintada a
#     menos de 4 px (a 1920 de ancho). Bajo = la IA borró, movió o deformó esa forma.
#   · interior limpio: lejos de toda línea de la maqueta (más de 10 px), qué parte de ese tipo NO tiene bordes fuertes
#     en la pintada. Bajo = la IA inventó algo ahí (ventanas, relieves, gente, objetos). La textura suave no cuenta.
#   · coincidencia = bordes respetados × interior limpio.
# Salida: <pintada>-revision.png (la pintada aclarada; en rojo, las líneas de la maqueta que faltan y los cuadros
# donde hay detalle inventado) y <pintada>-revision.json. Es una ayuda para revisar a ojo, no un juez: una pintura
# con mucha textura baja el «interior limpio» y una muy lisa lo sube.
import bpy, json, os, struct, sys, zlib
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
ARGS = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
OPC = dict(a[2:].split("=", 1) for a in ARGS if a.startswith("--") and "=" in a)
LIBRES = [a for a in ARGS if not a.startswith("--")]
if len(LIBRES) < 2:
    print("uso: blender -b -P revisar-pintada.py -- <pintada> <vista> [--salida=carpeta] [--minimo=80]"); sys.exit(2)
PINTADA, VISTA = os.path.abspath(LIBRES[0]), LIBRES[1].strip("/\\")
REF = os.path.join(AQUI, "referencias")
CARPETA = VISTA if os.path.isdir(VISTA) else os.path.join(REF, VISTA)
for f in ("bordes.png", "mascara.png"):
    if not os.path.isfile(os.path.join(CARPETA, f)): print("falta", os.path.join(CARPETA, f)); sys.exit(2)
if not os.path.isfile(PINTADA): print("no existe", PINTADA); sys.exit(2)

def leer(ruta):   # → (alto, ancho, 3) en 0-1, sin conversión de color, fila 0 arriba
    im = bpy.data.images.load(ruta); im.colorspace_settings.name = "Non-Color"
    w, h = im.size; px = np.empty(w * h * 4, dtype=np.float32); im.pixels.foreach_get(px)
    bpy.data.images.remove(im)
    return px.reshape(h, w, 4)[::-1, :, :3].copy()

def png(ruta, rgb):   # PNG RGB de 8 bits (sin dependencias)
    h, w, _ = rgb.shape
    crudo = np.concatenate([np.zeros((h, 1), dtype=np.uint8), rgb.reshape(h, w * 3)], axis=1).tobytes()
    def trozo(t, d): return struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xFFFFFFFF)
    with open(ruta, "wb") as f:
        f.write(b"\x89PNG\r\n\x1a\n" + trozo(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0)) + trozo(b"IDAT", zlib.compress(crudo, 6)) + trozo(b"IEND", b""))

def suma_caja(m, r):   # suma en un cuadro de (2r+1)² alrededor de cada pixel
    m = m.astype(np.float32); h, w = m.shape
    c = np.zeros((h + 1, w + 1), dtype=np.float64); c[1:, 1:] = m.cumsum(0).cumsum(1)
    y0, y1 = np.clip(np.arange(h) - r, 0, h), np.clip(np.arange(h) + r + 1, 0, h)
    x0, x1 = np.clip(np.arange(w) - r, 0, w), np.clip(np.arange(w) + r + 1, 0, w)
    return (c[y1][:, x1] - c[y0][:, x1] - c[y1][:, x0] + c[y0][:, x0]).astype(np.float32)
def crecer(m, r): return suma_caja(m, r) > 0.5
def suavizar(m, r):
    for _ in range(2): m = suma_caja(m, r) / suma_caja(np.ones_like(m), r)
    return m

bordes = leer(os.path.join(CARPETA, "bordes.png")); masc = leer(os.path.join(CARPETA, "mascara.png"))
H, W = bordes.shape[:2]
pint = leer(PINTADA); h0, w0 = pint.shape[:2]
aviso = []
if abs(w0 / h0 - W / H) > 0.02: aviso.append("la pintada tiene otra proporción (%d×%d contra %d×%d): se estiró y los bordes pueden no caer en su lugar" % (w0, h0, W, H))
yy = np.clip(((np.arange(H) + 0.5) * h0 / H).astype(int), 0, h0 - 1); xx = np.clip(((np.arange(W) + 0.5) * w0 / W).astype(int), 0, w0 - 1)
pint = pint[yy][:, xx]
K = W / 1920.0; R1, R2, CELDA = max(2, round(4 * K)), max(4, round(10 * K)), max(8, round(24 * K))

# tipos de la máscara (leyenda de maqueta.py; si falta, los colores se nombran solos)
ley = {}
try: ley = json.load(open(os.path.join(REF, "leyenda.json"), encoding="utf-8"))["mascara"]
except Exception: aviso.append("no hallé referencias/leyenda.json: los tipos salen con su color")
m8 = np.round(masc * 255).astype(np.int32); clave = m8[:, :, 0] * 65536 + m8[:, :, 1] * 256 + m8[:, :, 2]

# bordes de la pintada: el mayor gradiente de los tres canales, suavizados (así cuenta también un cambio de color sin cambio de luz)
lum = pint @ np.array([0.299, 0.587, 0.114], dtype=np.float32)
G = np.zeros((H, W), dtype=np.float32)
for k in range(3):
    s = suavizar(pint[:, :, k], max(1, round(1 * K)))
    gx = np.zeros_like(s); gy = np.zeros_like(s)
    gx[:, 1:-1] = s[:, 2:] - s[:, :-2]; gy[1:-1] = s[2:] - s[:-2]
    G = np.maximum(G, np.hypot(gx, gy))
UMBRAL_MIN = float(OPC.get("umbral", 0.012))
umbral = max(UMBRAL_MIN, float(np.percentile(G, 85)))
E = G > umbral                 # borde de la pintada
FUERTE = G > umbral * 2.0      # borde fuerte (para «inventado»)
B = bordes[:, :, 0] > 0.5 if bordes[:, :, 0].mean() < 0.5 else bordes[:, :, 0] < 0.5   # línea de la maqueta (blanca sobre negro desde el 18 dic; las viejas, negras sobre blanco)
cercaE = crecer(E, R1); lejosB = ~crecer(B, R2)
falta = B & ~cercaE
inventado = FUERTE & lejosB

filas = []
for c in np.unique(clave):
    Rt = clave == c
    if Rt.sum() < 0.0005 * H * W: continue
    nombre = ley.get("%d,%d,%d" % (c >> 16, (c >> 8) & 255, c & 255), "color %d,%d,%d" % (c >> 16, (c >> 8) & 255, c & 255))
    bt = B & crecer(Rt, 1); it = Rt & lejosB
    resp = 100.0 * (1 - (falta & bt).sum() / bt.sum()) if bt.sum() > 50 else None
    limpio = 100.0 * (1 - (inventado & it).sum() / it.sum()) if it.sum() > 200 else None
    coin = (resp if resp is not None else 100.0) * (limpio if limpio is not None else 100.0) / 100.0
    filas.append({"tipo": nombre, "parte_de_la_imagen_pct": round(100.0 * Rt.mean(), 1), "bordes_respetados_pct": None if resp is None else round(resp, 1),
                  "interior_limpio_pct": None if limpio is None else round(limpio, 1), "coincidencia_pct": round(coin, 1)})
filas.sort(key=lambda f: -f["parte_de_la_imagen_pct"])
resp_t = 100.0 * (1 - falta.sum() / max(1, B.sum())); limpio_t = 100.0 * (1 - inventado.sum() / max(1, lejosB.sum()))
total = resp_t * limpio_t / 100.0

# imagen de revisión: la pintada aclarada; rojo = líneas de la maqueta que faltan + cuadros con detalle inventado
sal = 0.55 + 0.45 * np.repeat(lum[:, :, None], 3, axis=2)
dens = suma_caja(inventado, CELDA // 2) / float((2 * (CELDA // 2) + 1) ** 2)
zona = crecer(dens > 0.12, CELDA // 2) & lejosB
sal[zona] = sal[zona] * 0.45 + np.array([1.0, 0.0, 0.0], dtype=np.float32) * 0.55
sal[crecer(falta, max(1, round(1.5 * K)))] = (0.9, 0.0, 0.0)
base = os.path.join(OPC.get("salida") or os.path.dirname(PINTADA), os.path.splitext(os.path.basename(PINTADA))[0] + "-revision")
os.makedirs(os.path.dirname(base), exist_ok=True)
png(base + ".png", np.round(np.clip(sal, 0, 1) * 255).astype(np.uint8))
informe = {"pintada": PINTADA, "vista": VISTA, "resolucion": [W, H], "coincidencia_total_pct": round(total, 1), "bordes_respetados_pct": round(resp_t, 1), "interior_limpio_pct": round(limpio_t, 1),
           "zonas_en_rojo_pct": round(100.0 * (zona | crecer(falta, 1)).mean(), 1), "por_tipo": filas, "avisos": aviso,
           "como_leerlo": "bordes respetados: líneas de la maqueta que la pintada conserva (a menos de %d px). interior limpio: lejos de esas líneas, parte sin bordes fuertes nuevos. coincidencia = una por otra. Rojo en la imagen: líneas que faltan y cuadros con detalle inventado." % R1}
json.dump(informe, open(base + ".json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)

print("\nREVISIÓN ·", os.path.basename(PINTADA), "contra", VISTA)
print("  %-22s %8s %10s %10s %12s" % ("tipo", "% imagen", "bordes %", "limpio %", "coincide %"))
f_ = lambda v: "   —" if v is None else "%5.1f" % v
for f in filas: print("  %-22s %8.1f %10s %10s %12.1f" % (f["tipo"], f["parte_de_la_imagen_pct"], f_(f["bordes_respetados_pct"]), f_(f["interior_limpio_pct"]), f["coincidencia_pct"]))
print("  TOTAL: coincidencia %.1f %% (bordes respetados %.1f %%, interior limpio %.1f %%)" % (total, resp_t, limpio_t))
for a in aviso: print("  aviso:", a)
print("  imagen:", base + ".png")
minimo = float(OPC.get("minimo", 0))
sys.exit(1 if total < minimo else 0)
