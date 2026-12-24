"""pie.py — geometría del cuadro 2: al pie del Templo Mayor, junto a la serpiente azul. Usa las piezas finas de estilos-3d (que aquí solo se leen) con las medidas corregidas (45 m).
  python pie.py <obra> [todo]       (Python de Blender)      deja <obra>/pie.npz;  «todo» no recorta lo que queda fuera de cuadro (para buscar la cámara)"""
import sys; from base import *
import templo as T, entorno as E, modelo as Mo
MAT["cuerpo"] = 44                                               # cal del basamento: el sombreador le pinta la franja roja de cada cuerpo (supuesto)
def arma(obra):
    z = {k: np.load(f"{obra}/e-{k}.npz") for k in ("norte-24000", "norte-7000", "norte-2500", "sur-5000", "sur-2500", "centro-2500")}
    m = {n: Malla(n, l) for n, l in (("templo", "atlas"), ("piezas", "v"), ("saledizas", "v"), ("plataforma", "atlas"), ("plaza", "atlas"), ("serpientes", "v"), ("cabezas", "v"), ("edificios", "v"), ("limite", "v"))}
    es, MAT["estuco"] = MAT["estuco"], MAT["cuerpo"]; T.cuerpos(m["templo"]); MAT["estuco"] = es
    T.escalinata(m["templo"]); T.alfardas(m["templo"], m["piezas"]); T.capillas(m["templo"], m["piezas"]); T.piedras(m["saledizas"]); T.plataforma(m["plataforma"])
    for x, y, zz, mono, esc in T.lista_braseros(): T.brasero(m["piezas"], x, y, zz, mono, .5, esc)
    xb = T.XF - .42 + .06; x0 = T.XPL + 1.2; E_ = Mo.ESC
    for y, c, s in ((16, "norte-7000", .9), (2, "norte-2500", .6), (-2, "sur-2500", .35), (-16, "sur-2500", .1)): Mo.pon(m["cabezas"], z[c], xb, y, T.ZP, 180, E_, s)
    Mo.pon(m["cabezas"], z["norte-24000"], x0, 24.05, T.ZP, -90, .78, .5, "p_azul"); Mo.pon(m["cabezas"], z["sur-2500"], x0, -24.05, T.ZP, 90, .78, .5, "p_ocre"); Mo.pon(m["cabezas"], z["centro-2500"], x0 + .2, 0, T.ZP, 180, .9, .5, "estuco")
    Mo.ondulante(m["serpientes"], 1); Mo.ondulante(m["serpientes"], -1); E.edificios(m["edificios"]); E.limite(m["limite"]); E.plaza(m["plaza"]); return {k: v.cerrar() for k, v in m.items() if v.n}
def pigmento(q):
    """Los colores de las tallas van como pesos por vértice, para que el borde entre dos pigmentos salga limpio."""
    c = q["D"][:, 0].round().astype(int); q["P"] = np.stack([c == 18, c == 19, c == 20, c == 21], -1).astype(float); q["D"] = q["D"].copy(); q["D"][:, 1] = c == 22; q["D"][:, 0] = np.where((c >= 18) & (c <= 22), 4, c); return q
def visto(M):
    """Quita lo que ninguna de las dos cámaras (horizontal y vertical) mira y tampoco le hace sombra a lo que sí se mira."""
    e = json.loads((DIA / "escenas.json").read_text("utf8"))["pie"]; ojo = np.array(e["ojo"]); f = unit(np.array(e["mira"], float)); r = unit(np.cross(f, [0, 0, 1.0])); u = np.cross(r, f); S = dir_sol(); med = []
    for k, w, h in (("ancho", 16, 9), ("alto", 390, 844)):
        q = e[k]; ty = np.tan(np.radians(q["alto_grados"] / 2)) if "alto_grados" in q else np.tan(np.radians(q["ancho_grados"] / 2)) * h / w; med.append((ty * w / h, ty, 2 * q["horizonte"] - 1 if "horizonte" in q else 0, q.get("corre", 0)))
    def dentro(P, g=1.06):
        d = P - ojo; z = d @ f; x, y = d @ r, d @ u; return np.any([(z > .1) & (np.abs(x + 0 * z) < tx * (1 + abs(co) * 2) * z * g + .6) & (y < ty * (1 + pi) * z * g + .6 + ty * z * max(0, -2 * pi)) & (y > -ty * (1 + pi) * z * g - .6 - ty * z * max(0, -2 * pi)) for tx, ty, pi, co in med], 0)
    for k, q in M.items():
        F = q["F"].astype(int); P = q["V"][F]; ok = np.any([dentro(P[:, i]) for i in range(3)] + [dentro(P.mean(1))], 0); n = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]); c = P.mean(1); fr = ((ojo - c) * n).sum(1) > 0
        som = np.zeros(len(F), bool)
        if k in ("templo", "piezas", "cabezas", "serpientes", "saledizas"):                    # hace sombra dentro del cuadro: desde la cara se camina en contra del sol
            for s in (.5, 1, 2, 4, 7, 11, 16, 24, 34, 46): som |= dentro(c - S * s, 1.0) & ((c - S * s)[:, 2] > -.5)
            som &= (n @ S > 0)
        F = F[(ok & fr) | som]; us, i = np.unique(F, return_inverse=True); q["F"] = i.reshape(-1, 3)
        for a in ("V", "N", "M", "D", "C", "P", "uvl", "carta", "k"):
            if a in q: q[a] = q[a][us]
    return {k: q for k, q in M.items() if len(q["F"])}
if __name__ == "__main__":
    obra = sys.argv[1]; M = arma(obra); M["cabezas"] = pigmento(M["cabezas"])
    if "todo" not in sys.argv: M = visto(M)
    o = {}
    for k, q in M.items():
        for c in ("V", "N", "M", "D", "F", "P"):
            if c in q: o[f"{k}/{c}"] = q[c].astype("u4" if c == "F" else "f8" if c == "V" else "f4")
        print(f"{k:12} {len(q['F']):7}")
    np.savez(f"{obra}/pie.npz", **o); print("total", sum(len(q["F"]) for q in M.values()))
