"""base.py — lo que comparten las dos escenas de «Día claro»: rutas, materiales y herramientas de «estilos 3D» (que aquí solo se leen)."""
import sys, pathlib, json, numpy as np
AQUI = pathlib.Path(__file__).resolve().parent; HIST = AQUI.parent.parent; EST = HIST / "estilos-3d"; DIA = AQUI.parent
sys.path.insert(0, str(EST / "fuentes"))
from malla import Malla, MAT, unit, ruido1, ruido2, fbm2
MAT.update(p_rojo=18, p_ocre=19, p_azul=20, p_blanco=21, p_negro=22, escama_n=23, escama_s=24,
           tule=30, espiga=31, canoa=32, cuerda=33, hoja=34, corteza=35, lodo=36, casa_cal=37, viga=38, sierra=39, estacada=40, tule_seco=41, franja=42, losa=43)
SOL = (225.91, 36.76)                                            # azimut y alto a las 14:30 hora solar del 18 de noviembre de 1519 (estilos-3d/fuentes/sol.mjs)
ZL = -1.3                                                        # nivel del agua, desde el piso de la plaza (datos.json)
def dir_sol(az=SOL[0], alto=SOL[1]): a, h = np.radians(95.6 - az), np.radians(alto); return np.array([np.cos(h) * np.cos(a), np.cos(h) * np.sin(a), np.sin(h)])
def tubo(M, P, r, mat, lados=4, semilla=.5, grado=None, gasto=0, tapa=False):
    """Barrido de sección redonda por los puntos P; r: radio por punto."""
    P = np.asarray(P, float); n = len(P); r = np.broadcast_to(r, n); T = unit(np.gradient(P, axis=0)); ref = np.array([1.0, 0, 0]) if abs(T[0, 0]) < .8 else np.array([0, 1.0, 0]); U = unit(np.cross(T, ref)); W = np.cross(T, U); a = np.linspace(0, 2 * np.pi, lados + 1)
    N = np.cos(a)[None, :, None] * U[:, None] + np.sin(a)[None, :, None] * W[:, None]; Q = P[:, None] + N * r[:, None, None]; g = np.linspace(0, 1, n) if grado is None else grado
    M.rejilla(Q[:, ::-1], mat, N=N[:, ::-1], um=a * r.mean(), vm=np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))], grado=np.repeat(np.asarray(g)[:, None], lados + 1, 1), gasto=gasto, semilla=semilla)
def guarda(ruta, M):
    o = {}; tot = 0
    for k, m in M.items():
        q = m.cerrar() if isinstance(m, Malla) else m
        for c in ("V", "N", "M", "D", "F", "uvl", "carta", "k"):
            if c in q: o[f"{k}/{c}"] = q[c].astype("u4" if c == "F" else "f8" if c == "V" else "f4")
        tot += len(q["F"]); print(f"{k:16} {len(q['F']):7} triángulos")
    np.savez(ruta, **o); print("total", tot)
