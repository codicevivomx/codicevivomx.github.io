"""fijas.py <carpeta de captura.mjs> — hace las seis vistas fijas de ../img/ (acostada y parada) y los cuadros de ../cuadros/ con las fotos de Chrome."""
import sys, pathlib
from PIL import Image
D = pathlib.Path(__file__).resolve().parent.parent; C = pathlib.Path(sys.argv[1])
for n, s in dict(lago="0", tules="9.6", canal="12", ciudad="20", plaza="23.4", pie="27.2").items():
    for forma, foto in (("h", f"s{s}-1600x900-deluxe.png"), ("v", f"s{s}-390x844-alta.png")):
        im = Image.open(C / foto).convert("RGB"); im.save(D / f"img/fija-{n}-{forma}.webp", quality=80, method=6); im.save(D / f"cuadros/vuelo-{n}-{'horizontal' if forma == 'h' else 'celular'}.webp", quality=90, method=6)
        print(n, forma, im.size, (D / f"img/fija-{n}-{forma}.webp").stat().st_size // 1024, "KB")
