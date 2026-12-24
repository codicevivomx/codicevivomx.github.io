"""visto.py — qué triángulos alcanza a ver la cámara en cada segundo del vuelo. Dibuja toda la geometría con un número por triángulo, sin luz, desde cientos de puntos de la ruta, y cuenta los píxeles de cada uno.
  uv run --no-project --with moderngl --with numpy --with pillow python -X utf8 visto.py <obra> [@paso=.1]          → <obra>/visto.npz
Clases: 0 de frente (horizontal y celular), 1 solo al voltear (hasta ±VUELTA° a los lados, +18° y −12°), 2 en el espejo del agua, 3 y 4 hace sombra sobre algo que se ve, en las dos zonas de cerca o en las dos de lejos.
Guarda, por tramo de un segundo, el mayor número de píxeles que llegó a ocupar en un cuadro de 1280 × 720. Con esto empaca_vuelo.py deja fuera lo que nunca se ve."""
import sys, json, math, time, pathlib, numpy as np, moderngl as gl
from PIL import Image
import arcilla as A
G = math.pi / 180; TRAMO, VUELTA = 1.0, 55.0; L = 1024
DOBLE = ("tules", "tules_orilla", "hojas", "canoa", "canoas"); SIN_SOMBRA = ("sierra", "fondo", "suelo"); RANGO = {"escalera_lejos": (0, 23), "escalera": (23, 99), "copas": (0, 10)}      # qué segundos se usa cada versión de una misma pieza
VS = "#version 330\nin vec3 p; in vec2 u; uniform mat4 m, e; uniform float ade; out vec2 vU; out vec3 vP; void main() { vU = u; vP = p; gl_Position = m * e * vec4(p, 1.); gl_Position.z -= ade * gl_Position.w; }"
FS = """#version 330
in vec2 vU; in vec3 vP; uniform int base, hoja, nz; uniform float zc, giro; uniform sampler2D uH; uniform usampler2D uSol; uniform mat4 uM[4]; layout(location = 0) out uvec2 o;
void main() { if (vP.z < zc) discard; if (hoja == 1 && texture(uH, vU).a < .36) discard; uint yo = uint(base + gl_PrimitiveID + 1), s = 0u; int zi = 0;
  for (int i = 0; i < nz; i++) { vec2 q = (uM[i] * vec4(vP, 1.)).xy * .5 + .5; if (any(lessThan(q, vec2(.01))) || any(greaterThan(q, vec2(.99)))) continue; float a = fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584))) + giro) * 6.283; ivec2 k = ivec2(q * 1024. + vec2(cos(a), sin(a)) * 1.6 * fract(a * 7.3)); s = texelFetch(uSol, clamp(k, ivec2(0), ivec2(1023)) + ivec2(1024 * i, 0), 0).r; zi = i; break; }
  o = uvec2(yo, s == yo || s == 0u ? 0u : s + (zi > 1 ? 1u << 31 : 0u)); }"""
FL = "#version 330\nin vec2 vU; in vec3 vP; uniform int base, hoja; uniform sampler2D uH; layout(location = 0) out uint o; void main() { if (hoja == 1 && texture(uH, vU).a < .36) discard; o = uint(base + gl_PrimitiveID + 1); }"
def carga(obra, partes=A.PARTES):
    M = []
    for p in partes:
        z = np.load(f"{obra}/{p}.npz")
        for k in sorted({q.split("/")[0] for q in z.files}): M.append((f"{p}/{k}", {x: z[f"{k}/{x}"] for x in ("V", "N", "D", "F", "M", *(["P"] if f"{k}/P" in z.files else []))}))
    return M
def luz_zona(p, r, f=None):
    """Matriz de una zona de sombra: centro, radio y fondo a lo largo del sol. La misma cuenta que dibuja.js."""
    f = f or r * 1.6 + 70; d = A.S; rr = A.u_(np.cross([0, 0, 1.], d)); u = np.cross(d, rr); M = np.eye(4); M[0, :3], M[1, :3], M[2, :3] = rr / r, u / r, -d / f; M[:3, 3] = -M[:3, :3] @ np.asarray(p, float); return M
class Ruta:
    def __init__(s, alto): J = json.loads((A.DIA / "ruta.json").read_text("utf8")); s.R = np.array(J["alto" if alto else "ancho"]); s.Z = np.array(J["zonas"]); s.paso = J["paso"]; s.w, s.h = (390, 844) if alto else (1280, 720); s.dura = (len(s.R) - 1) * s.paso
    def en(s, t): return A.Arcilla.en(s, t)
    def camara(s, t): return A.Arcilla.camara(s, t)
    def zonas(s, t): x = min(max(t / s.paso, 0), len(s.Z) - 1.001); i = int(x); return s.Z[i] * (1 - x + i) + s.Z[i + 1] * (x - i)
def voltea(ojo, mira, da, de):
    """La mirada al arrastrar: da grados a la izquierda y de hacia arriba."""
    f = A.u_(mira - ojo); an = math.atan2(f[1], f[0]) + da * G; el = min(max(math.asin(f[2]) + de * G, -1.2), 1.2); return ojo + np.array([math.cos(el) * math.cos(an), math.cos(el) * math.sin(an), math.sin(el)])
# la cuenta de píxeles se hace en la tarjeta: uno suma, el otro se queda con el mayor de todas las miradas de ese instante
CS = """#version 430
layout(local_size_x = 16, local_size_y = 16) in; layout(rg32ui, binding = 0) readonly uniform uimage2D I; layout(std430, binding = 1) buffer C { uint c[]; }; uniform int n; uniform ivec2 tam;
void main() { ivec2 p = ivec2(gl_GlobalInvocationID.xy); if (any(greaterThanEqual(p, tam))) return; uvec2 q = imageLoad(I, p).xy; if (q.x > 0u) atomicAdd(c[q.x - 1u], 1u); if (q.y > 0u) atomicAdd(c[uint(n) * (1u + (q.y >> 31)) + (q.y & 0x7fffffffu) - 1u], 1u); }"""
CM = """#version 430
layout(local_size_x = 256) in; layout(std430, binding = 1) buffer C { uint c[]; }; layout(std430, binding = 2) buffer O { uint o[]; }; uniform int n, k; uniform bool som;
void main() { uint i = gl_GlobalInvocationID.x; if (i >= uint(n)) return; o[uint(k * n) + i] = max(o[uint(k * n) + i], c[i]); c[i] = 0u; for (uint j = 1u; j < 3u; j++) { uint a = uint(n) * j + i; if (som) o[uint(n) * (2u + j) + i] = max(o[uint(n) * (2u + j) + i], c[a]); c[a] = 0u; } }"""
class Visor:
    def __init__(s, obra):
        s.c = c = gl.create_standalone_context(require=430); s.M = carga(obra); s.pr = c.program(vertex_shader=VS, fragment_shader=FS); s.pl = c.program(vertex_shader=VS, fragment_shader=FL); s.vo = []; n = 0
        for k, q in s.M:
            b, f = c.buffer(np.c_[q["V"], q["M"]].astype("f4").tobytes()), c.buffer(q["F"].astype("u4").tobytes()); nom = k.split("/")[1]; s.vo.append((nom, n, int(q["D"][0, 0].round() == 34), *(c.vertex_array(p, [(b, "3f 2f", "p", "u")], f, index_element_size=4) for p in (s.pr, s.pl)))); n += len(q["F"])
        s.n = n; s.cs, s.cm = c.compute_shader(CS), c.compute_shader(CM); s.bc, s.bo = c.buffer(np.zeros(3 * n, 'u4').tobytes()), c.buffer(np.zeros(5 * n, 'u4').tobytes()); im = Image.open(A.DIA / "datos/hojas.webp").convert("RGBA"); s.th = c.texture(im.size, 4, im.tobytes()); s.th.build_mipmaps(); s.fb = {}; s.ts = c.texture((L * 4, L), 1, dtype="u4"); s.ts.filter = gl.NEAREST, gl.NEAREST; s.fs = c.framebuffer([s.ts], c.depth_renderbuffer((L * 4, L)))
    def hay(s, nom): a, b = RANGO.get(nom, (0, 99)); return a <= s.t < b
    def lienzo(s, w, h):
        if (w, h) not in s.fb: s.fb[w, h] = s.c.framebuffer([s.c.texture((w, h), 2, dtype="u4")], s.c.depth_renderbuffer((w, h)))
        return s.fb[w, h]
    def sol(s, Z):
        c = s.c; s.fs.use(); s.fs.viewport = (0, 0, L * 4, L); s.fs.clear(depth=1); c.enable(gl.DEPTH_TEST); c.disable(gl.CULL_FACE); s.th.use(0); s.pl["uH"] = 0; s.pl["e"].write(np.eye(4, dtype="f4").tobytes()); s.ms = [luz_zona(z[:3], z[3]) for z in Z]
        for i, m in enumerate(s.ms):
            s.fs.viewport = (L * i, 0, L, L); s.pl["m"].write(m.T.astype("f4").tobytes())
            for nom, b, hoja, _, v in s.vo:
                if nom not in SIN_SOMBRA and s.hay(nom): s.pl["base"] = b; s.pl["hoja"] = hoja; v.render()
        s.pr["uM"].write(np.stack([m.T for m in s.ms]).astype("f4").tobytes())
    def cuenta(s, k, ojo, mira, g, asp, pie, corre, w, h, espejo=False, giro=0.):
        V = A.ver(ojo, mira); P = A.proy(g, asp, pie, .15, 90000., corre); E = np.eye(4); c = s.c
        if espejo: E[2, 2] = -1; E[2, 3] = 2 * A.ZL
        f = s.lienzo(w, h); f.use(); f.clear(depth=1); c.enable(gl.DEPTH_TEST); c.front_face = "cw" if espejo else "ccw"; s.th.use(0); s.ts.use(1); s.pr["uH"] = 0; s.pr["uSol"] = 1; s.pr["nz"] = 4; s.pr["giro"] = giro; s.pr["m"].write((P @ V).T.astype("f4").tobytes()); s.pr["e"].write(E.T.astype("f4").tobytes()); s.pr["zc"] = A.ZL - .02 if espejo else -1e9
        for nom, b, hoja, v, _ in s.vo:
            if not s.hay(nom) or nom == "copas" and s.par: continue
            s.pr["ade"] = .002 if nom == "copas" else 0.      # las hojas tapan el cuerpo de la copa: en un instante se cuenta por delante de ellas y en el siguiente no se dibuja
            (c.disable if nom in DOBLE else c.enable)(gl.CULL_FACE); s.pr["base"] = b; s.pr["hoja"] = hoja; v.render()
        c.front_face = "ccw"; s.bc.bind_to_storage_buffer(1); s.bo.bind_to_storage_buffer(2); f.color_attachments[0].bind_to_image(0, read=True, write=False); s.cs["n"] = s.n; s.cs["tam"] = (w, h); s.cs.run((w + 15) // 16, (h + 15) // 16); c.memory_barrier(); s.cm["n"] = s.n; s.cm["k"] = k; s.cm["som"] = not espejo; s.cm.run((s.n + 255) // 256); c.memory_barrier()
    def saca(s): q = np.frombuffer(s.bo.read(), "u4").reshape(5, s.n); s.bo.clear(); return q
def main(obra, paso=.1):
    t0 = time.time(); v = Visor(obra); RH, RV = Ruta(False), Ruta(True); n = int(math.ceil(RH.dura / TRAMO)); O = np.zeros((5, n, v.n), "u4"); T = np.arange(0, RH.dura + 1e-6, paso)
    for i, t in enumerate(T):
        v.t = t; v.par = i % 2; v.sol(RH.zonas(t)); gi = (i * .618) % 1
        for R, w, h in ((RH, 1280, 720), (RV, 390, 844)):
            ojo, mira, g, asp, pie, co = R.camara(t); v.cuenta(0, ojo, mira, g, asp, pie, co, w, h, giro=gi)
            if i % 3 == 0:
                for da, de in ((-55, 0), (-28, 0), (28, 0), (55, 0), (-40, 18), (0, 18), (40, 18), (-40, -12), (0, -12), (40, -12), *(((-42, 0), (-14, 0), (14, 0), (42, 0)) if h > w else ())):      # en vertical se ven unos 26° de ancho: sin los de en medio queda una franja sin contar
                    v.cuenta(1, ojo, voltea(ojo, mira, da, de), g, asp, pie, 0, w, h, giro=gi)
            if ojo[2] < 16 or t > 25.5: v.cuenta(2, ojo, mira, g / 1.12, asp, pie, co, w // 2, h // 2, True)
        q = v.saca(); m = .32 if i % 3 == 0 else .16
        for s_ in {int(min(max((t + d) / TRAMO, 0), n - 1)) for d in (-m, 0, m)}: np.maximum(O[:, s_], q, out=O[:, s_])
    b = np.r_[0, np.cumsum([len(q["F"]) for _, q in v.M])]
    for j, (k, _) in enumerate(v.M): x, y = RANGO.get(k.split("/")[1], (0, 99)); O[:, [s_ for s_ in range(n) if not x <= s_ * TRAMO < y], b[j]:b[j + 1]] = 0
    np.savez_compressed(f"{obra}/visto.npz", O=np.minimum(O, 65535).astype("u2"), nombres=np.array([k for k, _ in v.M]), n=np.array([len(q["F"]) for _, q in v.M])); print(v.n, "triángulos ·", len(T), "puntos ·", round(time.time() - t0, 1), "s")
    for k, nom in enumerate(("de frente", "al voltear", "espejo", "sombra de cerca", "sombra de lejos")): print(f"{nom:16s} ≥1:", " ".join(f"{x / 1000:.0f}" for x in (O[k] > 0).sum(1)), "\n                 ≥3:", " ".join(f"{x / 1000:.0f}" for x in (O[k] > 2).sum(1)), "miles")
if __name__ == "__main__": main(sys.argv[1], float(dict(x[1:].split("=") for x in sys.argv if x[0] == "@").get("paso", .1)))
