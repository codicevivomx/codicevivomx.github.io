"""hoja.py — junta imágenes en una hoja.  python hoja.py <salida.png> <columnas> <ancho de cada una> <imagen> …"""
import sys; from PIL import Image
o, c, w, *f = sys.argv[1:]; c, w = int(c), int(w); im = [Image.open(q).convert("RGB") for q in sorted(f)]; h = round(im[0].height * w / im[0].width); H = Image.new("RGB", (c * w, -(-len(im) // c) * h)); [H.paste(q.resize((w, h), Image.LANCZOS), (i % c * w, i // c * h)) for i, q in enumerate(im)]; H.save(o)
