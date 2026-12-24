"""modelo.py — junta toda la escena en una sola geometría maestra (la misma para los tres estilos).

Uso (con el Python de Blender, que trae numpy):  python modelo.py <carpeta de obra, fuera del repo>
Antes: python esculturas.py <carpeta> — deja las tallas. Sale <carpeta>/modelo.npz, que leen arcilla.py, hornear.py y empaca.py."""
import sys, pathlib, numpy as np
import templo as t, entorno as e
from malla import Malla, empacar, unit, MAT
MAT.update(p_rojo=18, p_ocre=19, p_azul=20, p_blanco=21, p_negro=22, escama_n=23, escama_s=24)
ESC = 1.25                                                     # cabezas de basalto: 1.7 m de largo, 1.1 de ancho y 1.2 de alto

def pon(M, z, x, y, z0, giro, esc, semilla, estuco=None):
    """Coloca una talla. giro en grados: hacia dónde mira (0 = oriente)."""
    a = np.radians(giro); R = np.array([[np.cos(a), -np.sin(a), 0], [np.sin(a), np.cos(a), 0], [0, 0, 1]]); V, N, F, c = z["V"], z["N"], z["F"], z["c"].astype(float)
    if estuco is not None: c = np.where(c == MAT["basalto"], MAT[estuco], c)
    uv = np.stack([V[:, 0] * .8 + V[:, 1] * .6 * np.sign(N[:, 1]), V[:, 2] + V[:, 1] * .3], -1) * esc
    M.suelta(V @ R.T * esc + [x, y, z0], F, c, N=N @ R.T, uvm=uv, grado=np.clip(V[:, 2], 0, 1), semilla=semilla, gasto=0)
def ondulante(M, sg):
    """Cuerpo estucado de la serpiente de la plataforma: barrido de sección casi cuadrada que ondea y remata en crótalos."""
    largo = 6.6; n = 74; s = np.linspace(0, largo, n); amp = .40 * np.clip(s / .9, 0, 1) * np.clip((largo + .5 - s) / 1.5, .25, 1); cx = amp * np.sin(s * 2 * np.pi / 2.2); r = .30 * np.clip((largo + 1.0 - s) / 2.6, .45, 1)
    C = np.stack([cx, s], -1); T = unit(np.gradient(C, axis=0)); arc = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]; a = np.linspace(-.80, .80, 15) * np.pi; ex = 2 / 2.7
    q = np.sign(np.sin(a)) * np.abs(np.sin(a)) ** ex; k = np.sign(np.cos(a)) * np.abs(np.cos(a)) ** ex
    croto = np.clip((s - (largo - 1.05)) / .1, 0, 1); rr = r * (1 + croto * (.16 * np.cos((s - largo) * 2 * np.pi / .26) - .06)); rr[-1] *= .5; cue = np.clip(1 - s / .8, 0, 1) ** 1.4; rr *= 1 + .42 * cue; cz = .29 + .12 * cue      # cue: el cuello se ensancha hasta el tamaño de la cabeza
    P = np.stack([np.stack([cx[i] + T[i, 1] * q * rr[i], s[i] - T[i, 0] * q * rr[i], np.maximum(cz[i] + k * rr[i], 0)], -1) for i in range(n)])
    x0, y0 = t.XPL + 1.2, 24.05; P = np.stack([x0 + P[..., 0], sg * (y0 - .12 + P[..., 1]), t.ZP + P[..., 2]], -1); mat = np.where(croto[:, None] * np.ones(15) > .5, MAT["p_ocre"], MAT["escama_n" if sg > 0 else "escama_s"])
    u = a / np.pi * 1.25; M.rejilla(P, 0, um=np.broadcast_to(u, (n, 15)), vm=arc, voltear=sg < 0, grado=.5 + .5 * k[None] * np.ones((n, 1)), semilla=.5); m2 = mat[:, ::-1] if sg < 0 else mat; M.D[-1][:, 0] = m2.ravel()

def arma(obra):
    z = {k: np.load(f"{obra}/e-{k}.npz") for k in ("norte-24000", "norte-7000", "norte-2500", "sur-12000", "sur-5000", "sur-2500", "centro-7000", "centro-2500")}
    m = {n: Malla(n, l) for n, l in (("templo", "atlas"), ("piezas", "v"), ("saledizas", "v"), ("plataforma", "atlas"), ("plaza", "atlas"), ("serpientes", "v"), ("cabezas-cerca", "v"), ("cabezas-grande", "v"), ("cabezas-media", "v"), ("cabezas-lejos", "v"), ("edificios", "v"), ("limite", "v"), ("suelo", "v"), ("ciudad", "v"), ("chinampas", "v"), ("agua", "v"))}
    t.cuerpos(m["templo"]); t.escalinata(m["templo"]); t.alfardas(m["templo"], m["piezas"]); t.capillas(m["templo"], m["piezas"]); t.piedras(m["saledizas"]); t.plataforma(m["plataforma"])
    for x, y, zz, mono, esc in t.lista_braseros(): t.brasero(m["piezas"], x, y, zz, mono, .5, esc)
    xb = t.XF - .42 + .06                                      # respaldo de la cabeza: el frente de la alfarda
    for y, c, l, s in ((16, "norte-24000", "norte-2500", .9), (2, "norte-7000", "norte-2500", .6), (-2, "sur-5000", "sur-2500", .35), (-16, "sur-2500", "sur-2500", .1)): pon(m["cabezas-grande" if y == 16 else "cabezas-cerca"], z[c], xb, y, t.ZP, 180, ESC, s); pon(m["cabezas-lejos"], z[l], xb, y, t.ZP, 180, ESC, s)
    pon(m["cabezas-media"], z["norte-7000"], xb, 16, t.ZP, 180, ESC, .9)      # la del primer plano, en tamaño intermedio mientras la cámara se acerca
    x0 = t.XPL + 1.2
    for y, g, c, l, e_ in ((24.05, -90, "norte-7000", "norte-2500", "p_azul"), (-24.05, 90, "sur-2500", "sur-2500", "p_ocre")): pon(m["cabezas-cerca"], z[c], x0, y, t.ZP, g, .78, .5, e_); pon(m["cabezas-lejos"], z[l], x0, y, t.ZP, g, .78, .5, e_)
    pon(m["cabezas-cerca"], z["centro-7000"], x0 + .2, 0, t.ZP, 180, .9, .5, "estuco"); pon(m["cabezas-lejos"], z["centro-2500"], x0 + .2, 0, t.ZP, 180, .9, .5, "estuco")
    ondulante(m["serpientes"], 1); ondulante(m["serpientes"], -1)
    e.edificios(m["edificios"]); e.limite(m["limite"]); e.plaza(m["plaza"]); e.suelo(m["suelo"]); e.dique(m["suelo"]); e.ciudad(m["ciudad"]); e.chinampas(m["chinampas"]); e.agua(m["agua"]); m["arboles"] = e.ARB
    return {k: v.cerrar() for k, v in m.items()}
if __name__ == "__main__":
    obra = sys.argv[1]; M = arma(obra); a = empacar([M["templo"]]); b = empacar([M["plataforma"], M["plaza"]]); o = {}
    for k, q in M.items():
        for c in ("V", "N", "M", "D", "F", "uvl", "carta", "k"):
            if c in q: o[f"{k}/{c}"] = q[c].astype("u4" if c == "F" else "f4")
    np.savez(f"{obra}/modelo.npz", **o); print("atlas del templo", f"{a[0]:.0%}, alto {a[1]}", "· atlas del suelo", f"{b[0]:.0%}, alto {b[1]}"); print("\n".join(f"{k:14} {len(q['F']):6} triángulos {len(q['V']):6} vértices" for k, q in M.items())); print("total", sum(len(q["F"]) for q in M.values()))
