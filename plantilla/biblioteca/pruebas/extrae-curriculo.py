# extrae-curriculo.py — De dónde sale curriculo.json: extrae los Contenidos y PDA de Biología, Física y Química
# (pp. 63-72 del Programa Sintético de la Fase 6, SEP 2024) cortando cada fila por las líneas de la tabla.
# Uso (con el PDF de «fuente.url» de catalogo.json guardado como fase6.pdf en la carpeta actual):
#     uv run --with pymupdf python extrae-curriculo.py      → escribe extraido.json (materias, contenidos, procesos)
# «cortes» lista cada renglón que termina en guion, para revisar que todos sean palabras partidas.
import fitz, json, re, sys
d = fitz.open("fase6.pdf")
MATERIA = {"Biología. Primer grado": ("Biología", 1), "Física. Segundo grado": ("Física", 2), "Química. Tercer grado": ("Química", 3)}
def une(lineas):
    t = ""
    for l in lineas:
        l = l.strip()
        if not l: continue
        if t.endswith("-") and not t.endswith(" -"): t = t[:-1] + l      # palabra cortada al final del renglón
        else: t = (t + " " + l).strip()
    return re.sub(r"\s+", " ", t)
salida, cortes = {}, []
for n in range(63, 73):
    p = d[n - 1]
    reglas = sorted({round(i[1].y0) for dr in p.get_drawings() for i in dr["items"] if i[0] == "re" and i[1].width > 100 and i[1].height < 3} |
                    {round(min(i[1].y, i[2].y)) for dr in p.get_drawings() for i in dr["items"] if i[0] == "l" and abs(i[1].y - i[2].y) < 1 and abs(i[1].x - i[2].x) > 100})
    # renglones con su posición
    ren = []
    for b in p.get_text("dict")["blocks"]:
        for l in b.get("lines", []):
            txt = "".join(s["text"] for s in l["spans"]).strip()
            if txt: ren.append((l["bbox"][1], l["bbox"][0], l["bbox"][3], txt))
    ren.sort()
    mat = next(MATERIA[t] for _, _, _, t in ren if t in MATERIA)
    yenc = next(y for y, _, _, t in ren if t in MATERIA)
    filas = [r for r in reglas if r > yenc]                  # reglas bajo el encabezado de materia
    # x de la división entre columnas: donde empiezan los renglones de la derecha
    xs = sorted({round(x) for y, x, _, _ in ren if filas[0] < y < filas[-1]})
    xder = max(xs)
    for a, b in zip(filas, filas[1:]):
        izq = [(y, t) for y, x, y1, t in ren if a - 2 < y < b - 2 and round(x) < xder - 5]
        der = [(y, y1, t) for y, x, y1, t in ren if a - 2 < y < b - 2 and round(x) >= xder - 5]
        if not der: continue
        # párrafos de la derecha: salto mayor a medio renglón
        parr, act, prev = [], [], None
        alto = sum(y1 - y for y, y1, _ in der) / len(der)
        for y, y1, t in der:
            if prev is not None and y - prev > alto * 0.75: parr.append(act); act = []
            act.append(t); prev = y1
        parr.append(act)
        procesos = [{"texto": une(x), "pagina": n} for x in parr]
        titulo = une([t for _, t in izq])
        m = salida.setdefault(mat, [])
        if titulo: m.append({"contenido": titulo, "pagina": n, "procesos": procesos})
        else: m[-1]["procesos"] += procesos                  # la fila sigue de la página anterior
    for y, x, y1, t in ren:
        if t.endswith("-") and filas[0] < y < filas[-1]: cortes.append((n, t[-18:]))
json.dump({"materias": [{"nombre": k[0], "grado": k[1], "contenidos": v} for k, v in salida.items()], "cortes": cortes}, open("extraido.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
for k, v in salida.items(): print(k[0], len(v), "contenidos", [len(c["procesos"]) for c in v])
