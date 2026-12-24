"""empaca.py <carpeta de Blender> <img de la pieza> [crf] — pasa las fotos a webp y la bajada a webm (VP9). Sin Blender ni Chrome."""
import sys, pathlib, shutil, subprocess, numpy as np
from PIL import Image
a, b = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]); b.mkdir(parents=True, exist_ok=True); crf = sys.argv[3] if len(sys.argv) > 3 else "37"
if "solovideo" not in sys.argv: Image.open(a / "aire.png").convert("RGB").save(b / "aire.webp", quality=84, method=6); Image.open(a / "aire-h.png").convert("RGB").save(b / "aire-h.webp", lossless=True, quality=90, method=6)      # sin pérdida: con pérdida, la hondura y el agua se manchan una a otra en las orillas
def franja(k):      # cada cuadro de la bajada lleva abajo, en chico y en grises, su hondura y su agua: así el humo y el video nunca se desfasan
    f = Image.new("RGB", (1080, 1350)); f.paste(Image.open(a / f"b-{k:03d}.png").convert("RGB"), (0, 0)); h = Image.open(a / f"h-{k:03d}.png").convert("RGB").split(); [f.paste(Image.merge("RGB", (c,) * 3), (270 * i, 1080)) for i, c in enumerate(h[:2])]; f.save(a / f"v-{k:03d}.png", compress_level=1)
def suave(c, d=.55):      # lo muy brillante se comprime sin cambiarle el color: por canal se iba a amarillo verdoso
    M = c.max(-1, keepdims=True); return c * np.where(M > d, d + (1 - d) * (1 - np.exp(-(M - d) / (1 - d))), M) / np.maximum(M, 1e-5)
def srgb(c): c = np.clip(c, 0, 1); return np.where(c <= .0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - .055)
az = np.random.default_rng(7); C = {n: np.load(a / f"{n}.npy").astype("f4") * k for n, k in (("dia", 2 ** 2.5), ("fuego", 1.), ("brasa", 1.))}
for n, c in C.items(): s = srgb(suave(c)) * 255; Image.fromarray(np.clip(s + az.random(s.shape), 0, 255).astype("u1")).save(b / f"{n}.webp", quality=86, method=6); print(n, "lo más", round(float(c.max()), 2), "se comprime", round(float((c.max(-1) > .55).mean() * 100), 1), "%")
Z = np.load(a / "hondo.npy").astype("f4"); Z = Z[..., 0] if Z.ndim == 3 else Z; Image.fromarray(np.clip(Z * 255 + .5, 0, 255).astype("u1")).convert("RGB").save(b / "hondo.png", optimize=True); shutil.copy(a / "lugares.json", b / "lugares.json"); subprocess.run([sys.executable, "-X", "utf8", str(pathlib.Path(__file__).parent / "flama.py"), str(b), "fija"], check=True)
if "sinvideo" not in sys.argv: [franja(k) for k in range(144)]; subprocess.run(["ffmpeg", "-y", "-v", "error", "-framerate", "24", "-i", str(a / "v-%03d.png"), "-c:v", "libvpx-vp9", "-crf", crf, "-b:v", "0", "-g", "48", "-row-mt", "1", "-threads", "4", "-deadline", "good", "-cpu-used", "2", "-pix_fmt", "yuv420p", "-an", str(b / "bajada.webm")], check=True)
for f in sorted(b.iterdir()): print(f.name, f.stat().st_size)
