"""simplifica.py — baja los triángulos de una escultura con gltfpack (meshoptimizer, MIT) y le devuelve la normal y el color de la talla fina."""
import json, struct, subprocess, os, tempfile, numpy as np
from malla import unit
GLTFPACK = os.environ.get("GLTFPACK", "gltfpack")          # ruta a cli.js o al ejecutable
def _glb(V, F, ruta):
    v, f = V.astype("<f4").tobytes(), F.astype("<u4").tobytes()
    j = dict(asset=dict(version="2.0"), scene=0, scenes=[dict(nodes=[0])], nodes=[dict(mesh=0)], meshes=[dict(primitives=[dict(attributes=dict(POSITION=0), indices=1)])], buffers=[dict(byteLength=len(v) + len(f))],
             bufferViews=[dict(buffer=0, byteOffset=0, byteLength=len(v), target=34962), dict(buffer=0, byteOffset=len(v), byteLength=len(f), target=34963)],
             accessors=[dict(bufferView=0, componentType=5126, count=len(V), type="VEC3", min=V.min(0).tolist(), max=V.max(0).tolist()), dict(bufferView=1, componentType=5125, count=F.size, type="SCALAR")])
    j = json.dumps(j).encode(); j += b" " * (-len(j) % 4); b = v + f
    open(ruta, "wb").write(struct.pack("<4sII", b"glTF", 2, 28 + len(j) + len(b)) + struct.pack("<I4s", len(j), b"JSON") + j + struct.pack("<I4s", len(b), b"BIN\0") + b)
def _lee(ruta):
    d = open(ruta, "rb").read(); n = struct.unpack("<I", d[12:16])[0]; j = json.loads(d[20:20 + n]); b = d[28 + n:]; p = j["meshes"][0]["primitives"][0]
    def ac(i):
        a = j["accessors"][i]; v = j["bufferViews"][a["bufferView"]]; t = {5126: "<f4", 5125: "<u4", 5123: "<u2"}[a["componentType"]]; c = {"SCALAR": 1, "VEC3": 3}[a["type"]]; o = v.get("byteOffset", 0) + a.get("byteOffset", 0); w = v.get("byteStride") or np.dtype(t).itemsize * c
        q = np.frombuffer(b[o:o + v["byteLength"]], "u1"); return np.stack([np.frombuffer(q[k * w:k * w + np.dtype(t).itemsize * c].tobytes(), t) for k in range(a["count"])]) if w != np.dtype(t).itemsize * c else np.frombuffer(b[o:o + a["count"] * w], t).reshape(-1, c)
    V, F = ac(p["attributes"]["POSITION"]).astype(float), ac(p["indices"]).reshape(-1, 3).astype(int); m = np.eye(4)
    for nd in j["nodes"]:
        if "mesh" in nd: V = V * np.array(nd.get("scale", [1, 1, 1])) + np.array(nd.get("translation", [0, 0, 0]))
    return V, F
def simplifica(V, N, F, c, meta):
    with tempfile.TemporaryDirectory() as t:
        a, b = f"{t}/a.glb", f"{t}/b.glb"; _glb(V, F, a); cmd = (["node", GLTFPACK] if GLTFPACK.endswith(".js") else [GLTFPACK]) + ["-i", a, "-o", b, "-noq", "-si", str(min(1, meta / len(F))), "-se", "0.05"]
        subprocess.run(cmd, check=True, capture_output=True); W, G = _lee(b)
    fn = np.cross(W[G[:, 1]] - W[G[:, 0]], W[G[:, 2]] - W[G[:, 0]]); vn = np.zeros_like(W)
    for k in range(3): np.add.at(vn, G[:, k], fn)
    vn = unit(vn); o = np.zeros(len(W), int); Vf, Nf = V.astype("f4"), N.astype("f4"); q = np.sort(np.argsort(Vf[:, 0])); s = np.argsort(Vf[:, 0]); xs = Vf[s, 0]
    for i in range(len(W)):                                     # el punto fino más cercano que mire para el mismo lado
        a, b = np.searchsorted(xs, [W[i, 0] - .03, W[i, 0] + .03]); k = s[a:b]
        if not len(k): o[i] = np.argmin(((Vf - W[i]) ** 2).sum(1)); continue
        o[i] = k[np.argmin(((Vf[k] - W[i]) ** 2).sum(1) + 4e-4 * (1 - Nf[k] @ vn[i]))]
    return W, N[o], G, c[o]
