"""arcilla.py — el vuelo en un solo gris, sin texturas, para aprobar la cámara. Usa la geometría y la ruta reales (../ruta.json), en la tarjeta local y sin navegador.
  uv run --no-project --with moderngl --with numpy --with pillow python -X utf8 arcilla.py <obra> <salida.mp4 | carpeta> [ancho alto] [@seg=0,5,12.5] [@fps=30] [@reloj=1]
Con @seg guarda cuadros sueltos en la carpeta; sin él, el video completo con ffmpeg."""
import sys, json, math, pathlib, subprocess, time, numpy as np, moderngl as gl
from PIL import Image, ImageDraw, ImageFont
AQUI = pathlib.Path(__file__).resolve().parent; DIA = AQUI.parent; G = math.pi / 180; ZL = -1.3
SOL = (225.91, 36.76); a, h = (95.6 - SOL[0]) * G, SOL[1] * G; S = np.array([math.cos(h) * math.cos(a), math.cos(h) * math.sin(a), math.sin(h)])
PARTES = ("vuelo-lago", "vuelo-recinto", "ciudad-traza0", "ciudad-traza1", "ciudad-traza2", "ciudad-traza3", "ciudad-orilla", "ciudad-centro", "ciudad-oriente0", "ciudad-oriente1")
AIRE = "vec3 aire(vec3 c, float d) { return mix(c, vec3(.76, .78, .80), min(1. - exp(-d / 5200.), .66)); } vec3 cielo(vec3 d) { float e = max(d.z, 0.); return mix(vec3(.80, .82, .84), vec3(.60, .64, .68), pow(min(e * 1.6, 1.), .6)); }\n"
VS = "#version 330\nin vec3 p; in vec3 n; in vec4 d; in vec2 u; uniform mat4 m; out vec3 vP, vN; flat out float vM; out vec4 vD; out vec2 vU; void main() { vP = p; vN = n; vD = d; vM = d.x; vU = u; gl_Position = m * vec4(p, 1.); }"
SOMBRA = """uniform sampler2DShadow uS; uniform mat4 uM[3]; uniform vec3 uR; uniform vec3 sol;
float sombra(vec3 p, vec3 n) { for (int i = 0; i < 3; i++) { vec3 q = (uM[i] * vec4(p + n * uR[i] * .0022, 1.)).xyz * .5 + .5; if (all(greaterThan(q.xy, vec2(.01))) && all(lessThan(q.xy, vec2(.99)))) { float s = 0.; for (int k = 0; k < 9; k++) { vec2 o = (vec2(k % 3, k / 3) - 1.) / 2048. * 1.1; s += texture(uS, vec3(clamp((q.x + o.x), .002, .998) / 3. + float(i) / 3., q.y + o.y, q.z - .0004)); } return s / 9.; } } return 1.; }
"""
FS = "#version 330\nin vec3 vP, vN; flat in float vM; in vec4 vD; in vec2 vU; uniform vec3 ojo; uniform sampler2D uH; uniform float solo; layout(location = 0) out vec4 o;\n" + AIRE + SOMBRA + """
void main() { int m = int(vM + .5); if (m == 34 && texture(uH, vU).a < .45) discard; if (solo > .5) { o = vec4(1.); return; }
  vec3 n = normalize(vN); vec3 v = vP - ojo; float d = length(v); if (m != 34 && dot(n, v) > 0. && !gl_FrontFacing) n = -n;
  float nl = m == 34 ? max(dot(n, sol) * .7 + .3, 0.) * .85 : max(dot(n, sol), 0.); float s = sombra(vP, n); float b = m == 34 || m == 30 || m == 41 || m == 31 ? .40 : m == 9 ? .50 : m == 11 || m == 36 || m == 46 ? .50 : m == 15 ? .10 : m == 35 || m == 38 || m == 32 || m == 40 ? .38 : m == 39 ? .46 : .62;
  float am = (.55 + .45 * n.z) * (m == 34 ? .45 + .55 * vD.z : 1.); vec3 c = b * (vec3(1.02, .99, .95) * nl * s * 1.05 + vec3(.40, .43, .47) * am + vec3(.10, .095, .09) * (1. - n.z) * .5); o = vec4(aire(c, d), 1.); }"""
FA = "#version 330\nin vec2 q; uniform mat4 vi; uniform vec3 ojo; uniform sampler2D uE; uniform vec2 tam; uniform float t; uniform mat4 m; layout(location = 0) out vec4 o;\n" + AIRE + SOMBRA + """
void main() { vec4 a = vi * vec4(q, 1., 1.); vec3 d = normalize(a.xyz / a.w - ojo); if (d.z > -1e-5) discard; float s = (ojo.z + 1.3) / -d.z; vec3 p = ojo + d * s; vec4 c = m * vec4(p, 1.); gl_FragDepth = clamp(c.z / c.w * .5 + .5, 0., 1.); float f = .03 + .97 * pow(1. + d.z, 5.);
  vec2 w = vec2(sin(p.x * 1.9 + p.y * .8 + t * 1.5) + sin(p.x * .7 - p.y * 1.6 + t), sin(p.y * 2.3 - p.x * .5 + t * 1.3)) * .5; vec4 e = texture(uE, gl_FragCoord.xy / tam + w * vec2(.002, .010) * exp(-s / 90.)); vec3 r = mix(cielo(normalize(vec3(d.xy, abs(d.z)))), e.rgb, e.a);
  o = vec4(aire(mix(vec3(.20, .235, .26) * (.72 + .28 * sombra(p, vec3(0., 0., 1.))), r, clamp(f, 0., .85)), min(s, 9000.)), 1.); }"""
FC = "#version 330\nin vec2 q; uniform mat4 vi; uniform vec3 ojo; layout(location = 0) out vec4 o;\n" + AIRE + "void main() { vec4 a = vi * vec4(q, 1., 1.); o = vec4(cielo(normalize(a.xyz / a.w - ojo)), 1.); }"
VQ = "#version 330\nin vec2 p; out vec2 q; void main() { q = p; gl_Position = vec4(p, 1., 1.); }"
FF = """#version 330
in vec2 q; uniform sampler2D uC, uZ; uniform vec2 cl; uniform vec2 foc; out vec4 o;
float lin(float z) { return 2. * cl.x * cl.y / (cl.y + cl.x - (2. * z - 1.) * (cl.y - cl.x)); }
void main() { vec2 u = q * .5 + .5; float z = lin(texture(uZ, u).r), oc = 0.; float g = fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))) * 6.283;
  for (int i = 0; i < 20; i++) { float a = float(i) * 2.4 + g, r = sqrt((float(i) + .5) / 20.); vec2 k = vec2(cos(a), sin(a)) * r * clamp(1.6 * foc / z, vec2(.002), vec2(.06)); float w = lin(texture(uZ, u + k).r), e = z - w; oc += smoothstep(.02, .25, e) * smoothstep(5., 1., e); }
  vec3 c = texture(uC, u).rgb * (1. - .55 * oc / 20.); c = c * 1.12; c = c / (1. + max(c - .75, 0.) * .9); o = vec4(pow(c, vec3(1. / 1.9)), 1.); }"""
def u_(v): return v / np.linalg.norm(v)
def ver(ojo, mira): f = u_(mira - ojo); r = u_(np.cross(f, [0, 0, 1.])); u = np.cross(r, f); V = np.eye(4); V[0, :3], V[1, :3], V[2, :3] = r, u, -f; V[:3, 3] = -V[:3, :3] @ ojo; return V
def proy(gy, asp, pie, n, z, corre=0): return np.array([[gy / asp, 0, -2 * corre, 0], [0, gy, -pie, 0], [0, 0, (z + n) / (n - z), 2 * z * n / (n - z)], [0, 0, -1, 0]])
class Arcilla:
    def __init__(s, obra, w, h, ss=2, partes=PARTES):
        s.c = c = gl.create_standalone_context(require=330); s.w, s.h, s.W, s.H = w, h, w * ss, h * ss; s.pm = c.program(vertex_shader=VS, fragment_shader=FS); s.pa = c.program(vertex_shader=VQ, fragment_shader=FA); s.pc = c.program(vertex_shader=VQ, fragment_shader=FC); s.pf = c.program(vertex_shader=VQ, fragment_shader=FF); s.tri = c.buffer(np.array([-1, -1, 3, -1, -1, 3], "f4")); s.vo = []; s.ntri = 0
        for p in partes:
            z = np.load(f"{obra}/{p}.npz")
            for k in sorted({q.split("/")[0] for q in z.files}): V, N, D, F, U = (z[f"{k}/{x}"] for x in "VNDFM"); b = c.buffer(np.c_[V, N, D, U].astype("f4").tobytes()); s.vo.append((f"{p}/{k}", c.vertex_array(s.pm, [(b, "3f 3f 4f 2f", "p", "n", "d", "u")], c.buffer(F.astype("u4").tobytes()), index_element_size=4))); s.ntri += len(F)
        im = Image.open(DIA / "datos/hojas.webp").convert("RGBA"); s.th = c.texture(im.size, 4, im.tobytes()); s.th.build_mipmaps(); s.ds = c.depth_texture((2048 * 3, 2048)); s.ds.compare_func = "<="; s.ds.filter = gl.LINEAR, gl.LINEAR; s.fs = c.framebuffer(depth_attachment=s.ds)
        T = (s.W, s.H); s.ms = c.framebuffer([c.renderbuffer(T, 4, samples=4)], c.depth_renderbuffer(T, samples=4)); s.col = c.texture(T, 4); s.dep = c.depth_texture(T); s.dep.compare_func = ""; s.fr = c.framebuffer([s.col], s.dep); E_ = (w, h); s.em = c.framebuffer([c.renderbuffer(E_, 4, samples=4)], c.depth_renderbuffer(E_, samples=4)); s.et = c.texture(E_, 4); s.et.repeat_x = s.et.repeat_y = False; s.er = c.framebuffer([s.et]); s.fin = c.texture(T, 3); s.ff = c.framebuffer([s.fin])
        q = json.loads((DIA / "ruta.json").read_text("utf8")); s.R = np.array(q["ancho" if w > h else "alto"]); s.paso = q["paso"]; s.dura = (len(s.R) - 1) * s.paso
    def en(s, t): x = min(max(t / s.paso, 0), len(s.R) - 1.0001); i = int(x); f = x - i; P = s.R[np.clip([i - 1, i, i + 1, i + 2], 0, len(s.R) - 1)]; return .5 * (2 * P[1] + (P[2] - P[0]) * f + (2 * P[0] - 5 * P[1] + 4 * P[2] - P[3]) * f * f + (3 * P[1] - P[0] - 3 * P[2] + P[3]) * f ** 3)
    def camara(s, t):
        q = s.en(t); ojo, mira = q[:3], q[3:6]; asp = s.w / s.h; ty = math.tan(q[6] * G / 2) if s.w > s.h else math.tan(q[7] * G / 2) / asp; pie = 2 * (q[8] if s.w > s.h else q[9]) - 1; return ojo, mira, 1 / ty, asp, pie, q[10]
    def pinta(s, t):
        c = s.c; ojo, mira, g, asp, pie, corre = s.camara(t); n, z = .15, 90000.; V = ver(ojo, mira); P = proy(g, asp, pie, n, z, corre); M = P @ V; f = u_(mira - ojo); r3 = []; ms = []; c.enable(gl.DEPTH_TEST); c.disable(gl.CULL_FACE)
        al = min(g / 1.8, 8); s.fs.use(); s.fs.clear(depth=1)
        for i, (r, d) in enumerate(((14 * max(al * .5, 1), 11 * al), (90 * max(al * .4, 1), 70 * al), (750, 520))):
            ce = ojo + f * d; ce[2] = max(ce[2], 0) if d < 300 else 5; rr = u_(np.cross([0, 0, 1.], S)); uu = np.cross(S, rr); te = 2 * r / 2048; ce = ce - rr * math.fmod(ce @ rr, te) - uu * math.fmod(ce @ uu, te); L = np.eye(4); L[0, :3], L[1, :3], L[2, :3] = rr / r, uu / r, -S / 900; L[:3, 3] = -L[:3, :3] @ ce; ms.append(L); r3.append(2 * r / 9); s.fs.viewport = (2048 * i, 0, 2048, 2048); s.th.use(1); s.pm["uH"] = 1; s.pm["solo"] = 1.; s.pm["m"].write(L.T.astype("f4").tobytes()); [v.render() for k, v in s.vo if "sierra" not in k]
        s.ds.use(0); co = dict(uS=0, sol=tuple(S), uR=tuple(r3), ojo=tuple(ojo)); L3 = np.stack([m.T for m in ms]).astype("f4").tobytes(); Vi = np.linalg.inv(M)
        for p in (s.pm, s.pa):
            for k, v in co.items():
                if k in p: p[k] = v
            p["uM"].write(L3)
        s.pm["solo"] = 0.; E_ = np.diag([1, 1, -1, 1.]); E_[2, 3] = 2 * ZL; Vm = V @ E_; Me = P @ Vm; cp = np.linalg.inv(Vm).T @ np.array([0, 0, 1, -ZL + .02]); qv = np.linalg.inv(P) @ np.array([np.sign(cp[0]), np.sign(cp[1]), 1, 1]); Pe = P.copy(); k = cp * (2 / (cp @ qv)); Pe[2] = k - Pe[3]; Me = Pe @ Vm       # espejo con recorte en la línea del agua
        s.em.use(); s.em.clear(0, 0, 0, 0, depth=1); s.pm["m"].write(Me.T.astype("f4").tobytes()); s.pm["ojo"] = (ojo[0], ojo[1], 2 * ZL - ojo[2]); [v.render() for k_, v in s.vo]; c.copy_framebuffer(s.er, s.em); s.pm["ojo"] = tuple(ojo)
        s.ms.use(); s.ms.clear(depth=1); s.pc["vi"].write(Vi.T.astype("f4").tobytes()); s.pc["ojo"] = tuple(ojo); c.disable(gl.DEPTH_TEST); c.vertex_array(s.pc, [(s.tri, "2f", "p")]).render(); c.enable(gl.DEPTH_TEST); s.pm["m"].write(M.T.astype("f4").tobytes()); [v.render() for k, v in s.vo]
        s.et.use(2); s.pa["uE"] = 2; s.pa["tam"] = (s.W, s.H); s.pa["t"] = t; s.pa["vi"].write(Vi.T.astype("f4").tobytes()); s.pa["m"].write(M.T.astype("f4").tobytes()); c.vertex_array(s.pa, [(s.tri, "2f", "p")]).render(); c.copy_framebuffer(s.fr, s.ms)
        c.disable(gl.DEPTH_TEST); s.ff.use(); s.col.use(0); s.dep.use(1); s.pf["uC"] = 0; s.pf["uZ"] = 1; s.pf["cl"] = (n, z); s.pf["foc"] = (g / asp * .5, g * .5); c.vertex_array(s.pf, [(s.tri, "2f", "p")]).render(); return np.frombuffer(s.fin.read(alignment=1), "u1").reshape(s.H, s.W, 3)[::-1]
    def cuadro(s, t, reloj=False):
        im = Image.fromarray(s.pinta(t)).resize((s.w, s.h), Image.BOX)
        if reloj: d = ImageDraw.Draw(im); d.text((14, s.h - 34), f"{t:4.1f} s", fill=(30, 30, 34), font=ImageFont.truetype("arial.ttf", 20))
        return im
if __name__ == "__main__":
    obra, sal, *r = sys.argv[1:]; op = dict(x[1:].split("=", 1) for x in r if x[0] == "@"); n = [int(x) for x in r if x[0] != "@"] or [1280, 720]; t0 = time.time(); A = Arcilla(obra, *n, ss=int(op.get("ss", 2))); print(A.ntri, "triángulos,", round(time.time() - t0, 1), "s de carga")
    if "seg" in op:
        for t in op["seg"].split(","): A.cuadro(float(t), "reloj" in op).save(f"{sal}/arcilla-{float(t):04.1f}-{n[0]}.png")
    else:
        fps = int(op.get("fps", 30)); p = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{n[0]}x{n[1]}", "-r", str(fps), "-i", "-", "-c:v", "libx264", "-crf", "20", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-movflags", "+faststart", sal], stdin=subprocess.PIPE); a_, b_ = float(op.get("de", 0)), float(op.get("a", A.dura))
        for i in range(int(round(a_ * fps)), int(b_ * fps) + (b_ >= A.dura)): p.stdin.write(np.asarray(A.cuadro(i / fps, "reloj" in op)).tobytes())
        p.stdin.close(); p.wait()
    print(sal, round(time.time() - t0, 1), "s")
