"""mira.py — revisa templo.glb sin navegador: lo dibuja y busca huecos o caras volteadas desde 60 lados.
  uv run --no-project --with moderngl --with numpy --with pillow python -X utf8 mira.py <salida.png>
La luz es una aproximación: la definitiva la pone la página."""
import json, pathlib, struct, sys, numpy as np, moderngl; from PIL import Image
b = (pathlib.Path(__file__).resolve().parent / "templo.glb").read_bytes(); n = struct.unpack_from("<I", b, 12)[0]; J = json.loads(b[20:20 + n]); B = b[28 + n:]
def lee(i): a = J["accessors"][i]; v = J["bufferViews"][a["bufferView"]]; k = {"VEC3": 3, "VEC4": 4, "SCALAR": 1}[a["type"]]; return np.frombuffer(B, {5126: "f4", 5123: "u2"}[a["componentType"]], a["count"] * k, v["byteOffset"]).reshape(-1, k)
D = [];
for m in J["meshes"]: q = m["primitives"][0]; i = lee(q["indices"]).ravel(); P = lee(q["attributes"]["POSITION"])[i]; C = lee(q["attributes"]["COLOR_0"])[i, :3] / 65535; T = P.reshape(-1, 3, 3); N = np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]); N /= np.linalg.norm(N, axis=1)[:, None]; D.append(np.c_[P, np.repeat(N, 3, 0), C])
D = np.concatenate(D).astype("f4"); g = moderngl.create_standalone_context(); g.enable(moderngl.DEPTH_TEST)
pr = g.program(vertex_shader="#version 330\nin vec3 p, n, c; uniform mat4 M; out vec3 N, C; void main() { N = n; C = c; gl_Position = M * vec4(p, 1.); }", fragment_shader="#version 330\nin vec3 N, C; out vec4 s; uniform int modo; uniform vec3 sol; void main() { if (modo == 1) { s = vec4(gl_FrontFacing ? vec3(0., 1., 0.) : vec3(1., 0., 0.), 1.); return; } float l = max(dot(N, sol), 0.); vec3 c = C * (vec3(.30, .36, .46) * (.75 + .25 * N.y) + vec3(.95, .88, .76) * smoothstep(.05, .35, l) * (.6 + .4 * l)); s = vec4(pow(min(c, 1.), vec3(1. / 2.2)), 1.); }")
va = g.vertex_array(pr, [(g.buffer(D.tobytes()), "3f 3f 3f", "p", "n", "c")])
def dibuja(ojo, mira, ang, w, h, modo=0):
    f = g.framebuffer([g.renderbuffer((w, h), 4, samples=0 if modo else 8)], g.depth_renderbuffer((w, h), samples=0 if modo else 8)); f.use(); f.clear(.83, .88, .93, 1.); ojo, mira = np.array(ojo, float), np.array(mira, float); a = mira - ojo; a /= np.linalg.norm(a); d = np.cross(a, [0, 1, 0]); d /= np.linalg.norm(d); u = np.cross(d, a); V = np.eye(4); V[:3, :3] = d, u, -a; V[:3, 3] = -V[:3, :3] @ ojo
    e = 1 / np.tan(np.radians(ang / 2)); z0, z1 = 1., 900.; M = np.array([[e * h / w, 0, 0, 0], [0, e, 0, 0], [0, 0, -(z1 + z0) / (z1 - z0), -2 * z1 * z0 / (z1 - z0)], [0, 0, -1, 0]]) @ V; pr["M"].write(M.T.astype("f4").tobytes()); pr["modo"] = modo
    if not modo: pr["sol"] = tuple(np.array([.45, .62, .64]) / np.linalg.norm([.45, .62, .64]))
    va.render(); r = f
    if not modo: r = g.framebuffer([g.renderbuffer((w, h), 4)]); g.copy_framebuffer(r, f)
    return np.frombuffer(r.read(components=3, alignment=1), "u1").reshape(h, w, 3)[::-1]
peor = 0
def reves(im):                                                   # caras al revés; una línea de un píxel es solo la orilla de dos triángulos
    r = (im[..., 0] > 200) & (im[..., 1] < 50); return int((r[:-2, :-2] & r[1:-1, 1:-1] & r[2:, 2:] & r[2:, :-2] & r[:-2, 2:]).sum())
for alto in (4, 18, 38, 62, 85):
    for az in np.arange(0, 360, 30) + alto: a, h = np.radians(az), np.radians(alto); im = dibuja(np.array([np.sin(a) * np.cos(h), np.sin(h), np.cos(a) * np.cos(h)]) * 170 + [0, 18, 0], (0, 18, 0), 45, 700, 600, 1); q = reves(im); peor = max(peor, q); q and print("  al revés:", int(q), "px desde", int(az), alto)
for az in (-25, 25): im = dibuja((9 + az * .5, 38, 46), (0, 38, 12), 45, 900, 600, 1); q = reves(im); peor = max(peor, q); q and print("  al revés, de cerca:", q)
print(len(D) // 3, "triángulos ·", "bien" if not peor else "FALLA", "· caras al revés, peor vista:", int(peor), "px")
V = [((62, 52, 150), (0, 17, 4)), ((0, 26, 175), (0, 20, 0)), ((-70, 60, -140), (0, 17, 0)), ((26, 47, 28), (1, 37, -14)), ((12, 6, 62), (3, 6, 40)), ((9, 37.7, 40), (9, 38.2, 16))]
I = [dibuja(o, m, 34 if i < 3 else 48, 800, 560) for i, (o, m) in enumerate(V)]; Image.fromarray(np.concatenate([np.concatenate(I[:3], 1), np.concatenate(I[3:], 1)])).save(sys.argv[1])
