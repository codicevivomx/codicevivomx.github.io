// La ciudad al amanecer, viva: sobre la foto (o el video de la bajada) se dibujan la bruma, el brillo del agua, el humo de cada fogón y unas garzas.
// La foto trae su hondura (qué tan lejos está cada punto) y dónde hay agua: así el humo pasa por detrás de los árboles y solo el agua brilla.
// La cámara es la misma de Blender (lugares.json → ruta), por eso cada humo sale de su techo aunque la cámara baje.
const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
/** Dónde está la cámara de la bajada en el momento t (0 a 1). La misma cuenta que en() de fuentes/casa.py. */
export function camara(R, t) {
  let i = 0; while (i < R.length - 2 && t >= R[i + 1][0]) i++;
  const T = R.map((k) => k[0]), f = (t - T[i]) / (T[i + 1] - T[i]), h = T[i + 1] - T[i], u = R.length - 1, f2 = f * f, f3 = f2 * f, m = (j, k) => (j === 0 || j === u ? 0 : (R[j + 1][k] - R[j - 1][k]) / (T[j + 1] - T[j - 1]));
  const q = []; for (let k = 1; k <= 7; k++) q.push((2 * f3 - 3 * f2 + 1) * R[i][k] + (f3 - 2 * f2 + f) * h * m(i, k) + (-2 * f3 + 3 * f2) * R[i + 1][k] + (f3 - f2) * h * m(i + 1, k));
  const n = (v) => { const l = Math.hypot(...v); return v.map((x) => x / l); }, z = n([q[3] - q[0], q[4] - q[1], q[5] - q[2]]), x = n([z[1], -z[0], 0]), y = [x[1] * z[2] - x[2] * z[1], x[2] * z[0] - x[0] * z[2], x[0] * z[1] - x[1] * z[0]];
  return { p: q.slice(0, 3), x, y, z, a: Math.tan((q[6] * Math.PI) / 360) };
}
const RUIDO = `float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p) { vec2 i = floor(p), f = p - i; f *= f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
float fb(vec2 p) { return n(p) * .55 + n(p * 2.1 + 7.) * .3 + n(p * 4.3 + 3.) * .15; }
uniform sampler2D foto, hondo, cine; uniform float mez, t, sol; uniform vec2 lado;
// de la foto o del video: el video trae abajo, en chico, su hondura y su agua
vec2 hon(vec2 u) { vec2 a = texture(hondo, u).rg, q = clamp(u, .004, .996) * vec2(.25, .2) + vec2(0., .8); vec2 b = vec2(texture(cine, q).r, texture(cine, q + vec2(.25, 0.)).r); return mix(a, b, step(.5, mez)); }
vec3 bruma(vec3 c, float l, vec2 u) { float d = exp(l * 6.8024), f = 1. - exp(-pow(d / 330., 1.35)); f *= .80 + .4 * fb(vec2(u.x * 5. + t * .012, u.y * 26.)); vec3 k = mix(vec3(.63, .62, .72), vec3(1., .76, .52), smoothstep(-.1, 1.1, u.x * lado.x + lado.y)); return mix(c, k, clamp(f, 0., .72) * step(l, .985)); }`;
const FONDO = [`#version 300 es
in vec2 p; out vec2 q; void main() { q = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`, `#version 300 es
precision highp float; in vec2 q; out vec4 o; uniform vec4 v; uniform float ancho;
${RUIDO}
void main() {
  vec2 u = v.xy + (vec2(q.x, 1. - q.y) - .5) * v.zw, k = hon(u); float d = exp(k.x * 6.8024), agua = smoothstep(.55, .95, k.y);
  // el agua: ondas chicas que mueven el reflejo, más apretadas mientras más lejos
  vec2 w = vec2(u.x * d * 1.1, u.y * d * 3.4); float o1 = n(w * .9 + vec2(t * .35, t * .9)), o2 = n(w * 2.3 + vec2(-t * .6, t * 1.4)), ola = (o1 * .65 + o2 * .35 - .5) * agua;
  vec2 mu = u + vec2(ola * .010, ola * .016) * min(1., 26. / d); mu = mix(u, mu, step(.5, hon(mu).y));
  vec3 c = mix(texture(foto, mu).rgb, texture(cine, vec2(mu.x, mu.y * .8)).rgb, mez);
  // brillo: chispas que prenden y se apagan en la cresta de cada onda, del lado del sol
  vec2 g = w * vec2(2.6, 5.2) + vec2(t * .25, t * 1.1); float cr = n(g) * n(g * 1.9 + 11.), ch = smoothstep(.40, .66, cr) * (.55 + .45 * sin(t * 5. + h(floor(g)) * 40.)), ll = smoothstep(.0, 1., u.x * lado.x + lado.y);
  c += agua * vec3(1., .74, .42) * (ch * (.30 + .75 * ll) + max(0., ola) * .22) * sol * (1. - smoothstep(150., 700., d) * .6);
  c = bruma(c, k.x, u);
  c = mix(c, c * vec3(1.10, 1.02, .94) + vec3(.018, .008, .0), sol * .8); c *= 1. - .30 * dot(q - .5, q - .5) * 2.;
  o = vec4(c + (h(gl_FragCoord.xy + t) - .5) / 255., 1.);
}`];
const HUMO = [`#version 300 es
in vec2 p; in vec4 b; in vec2 e; out vec4 q; out vec2 u; out float l, lejos; uniform vec4 v; uniform vec3 cp, cx, cy, cz; uniform float ca, t;
void main() {
  float s = p.y, a = b.w, w = (.30 + 2.5 * pow(s, .85)) * (.75 + .35 * a), f = e.x;
  vec3 P = b.xyz + vec3(0., 0., 13.5 * a * pow(s, .92) - .15); P += vec3(-.88, .30, 0.) * (pow(s, 1.7) * 7. * a + .55 * s * sin(t * .33 + f * 6. + s * 3.2)) + cx * p.x * w;
  vec3 r = P - cp; float z = dot(r, cz); u = vec2((dot(r, cx) / z / ca + 1.) * .5, (1. - dot(r, cy) / z / ca) * .5); l = log(max(z, .5)) / 6.8024; q = vec4(p.x, s, f * 37., e.y);
  float z0 = dot(b.xyz - cp, cz), z1 = z0 + 13.5 * a * cz.z; lejos = smoothstep(4., 12., min(z0, z1));      // el humo que queda muy cerca de la cámara se desvanece antes de deformarse
  gl_Position = z < 1. ? vec4(2., 2., 2., 1.) : vec4((u.x - v.x) / v.z * 2., -(u.y - v.y) / v.w * 2., 0., 1.); if (e.y < .01 || lejos <= 0.) gl_Position = vec4(2., 2., 2., 1.);
}`, `#version 300 es
precision highp float; in vec4 q; in vec2 u; in float l, lejos; out vec4 o; uniform float fuerza;
${RUIDO}
void main() {
  float s = q.y, edad = q.w, f = q.z; vec2 m = vec2(q.x * (.7 + 1.3 * s) + f, s * 5.4 - t * .42); float r = fb(m + .7 * vec2(fb(m * .8 + 4.), fb(m * .8 + 9.))), r2 = fb(m * 2.2 + vec2(0., -t * .3));
  float x = abs(q.x + (r - .5) * 1.1), den = (1. - smoothstep(.18, .92, x)) * smoothstep(.22, .62, r * .72 + r2 * .38) * smoothstep(0., .045, s) * pow(1. - s, 1.15); den *= 1. - smoothstep(edad * 1.2 - .22, edad * 1.2, s);
  float tapa = smoothstep(-.004, .010, hon(u).x - l), luz = clamp(.30 + .55 * s + (q.x * sign(lado.x)) * .38 + (r2 - .5) * .9, 0., 1.);      // el sol le pega de un lado y más arriba; abajo sigue en sombra
  vec3 c = bruma(mix(vec3(.50, .50, .60), vec3(1., .82, .62), luz), min(l, .98), u); float a = clamp(den * 1.25 * fuerza, 0., .80) * tapa * lejos; o = vec4(c * a, a);
}`];
const AVE = [`#version 300 es
in vec3 p; in vec4 b; out float k; uniform vec4 v; uniform vec3 cp, cx, cy, cz; uniform float ca, t;
void main() {      // garza: dos alas que suben y bajan, planea a ratos
  float g = sin(t * 5.2 + b.w * 7.) * smoothstep(-.2, .5, sin(t * .45 + b.w * 3.)); vec3 P = b.xyz + vec3(-.94, .34, 0.) * p.y * .55 + vec3(.34, .94, 0.) * p.x * .8 + vec3(0., 0., abs(p.x) * (.10 + .48 * g)); k = p.z;
  vec3 r = P - cp; float z = dot(r, cz); vec2 u = vec2((dot(r, cx) / z / ca + 1.) * .5, (1. - dot(r, cy) / z / ca) * .5); gl_Position = z < 1. ? vec4(2., 2., 2., 1.) : vec4((u.x - v.x) / v.z * 2., -(u.y - v.y) / v.w * 2., 0., 1.);
}`, `#version 300 es
precision mediump float; in float k; out vec4 o; uniform float mez; void main() { o = vec4(mix(vec3(.62, .60, .66), vec3(1., .93, .82), k), 1.) * (1. - mez); }      // al empezar a bajar se desvanecen con la foto`];

/** @param {HTMLCanvasElement} cv @param {any} L lugares.json @param {HTMLVideoElement} video */
export async function crearAfuera(cv, L, video, traer) {
  const gl = cv.getContext("webgl2", { alpha: false, antialias: true, powerPreference: "low-power" }); if (!gl || !L.ruta || !L.humos) throw new Error("sin dibujo vivo de afuera");
  const pr = ([a, b], ats) => { const p = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, a], [gl.FRAGMENT_SHADER, b]]) { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); } ats.forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const U = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; U[n] = gl.getUniformLocation(p, n); } return { p, U }; };
  const A = pr(FONDO, ["p"]), B = pr(HUMO, ["p", "b", "e"]), G = pr(AVE, ["p", "b"]), [im, ho] = await Promise.all([traer("img/aire.webp"), traer("img/aire-h.webp")]);
  const tex = (i, s) => { gl.activeTexture(gl.TEXTURE0 + i); const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); if (s) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, s); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array(3)); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); return x; };
  tex(0, im); tex(1, ho); const cine = tex(2, null);
  for (const { p, U } of [A, B, G]) { gl.useProgram(p); if (U.foto) { gl.uniform1i(U.foto, 0); } if (U.hondo) gl.uniform1i(U.hondo, 1); if (U.cine) gl.uniform1i(U.cine, 2); }
  const malla = (datos, ats) => { const o = gl.createVertexArray(); gl.bindVertexArray(o); ats.forEach(([n, paso, desde, cada], i) => { gl.bindBuffer(gl.ARRAY_BUFFER, datos[cada ? 1 : 0]); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, paso * 4, desde * 4); gl.vertexAttribDivisor(i, cada); }); return o; }, buf = (d, uso = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), uso); return b; };
  const pan = malla([buf([-1, -1, 3, -1, -1, 3])], [[2, 2, 0, 0]]), TR = 18, tira = []; for (let i = 0; i <= TR; i++) tira.push(-1, i / TR, 1, i / TR);
  // de lejos a cerca, para que el humo de adelante tape al de atrás
  const c0 = camara(L.ruta, 0), hon = (h) => (h[0] - c0.p[0]) * c0.z[0] + (h[1] - c0.p[1]) * c0.z[1] + (h[2] - c0.p[2]) * c0.z[2], H = L.humos.map((h, i) => ({ h, i })).sort((a, b) => hon(b.h) - hon(a.h)), dh = new Float32Array(H.length * 6), bh = buf(dh, gl.DYNAMIC_DRAW), hu = malla([buf(tira), bh], [[2, 2, 0, 0], [4, 6, 0, 1], [2, 6, 4, 1]]);
  const NA = 5, da = new Float32Array(NA * 4), ba = buf(da, gl.DYNAMIC_DRAW), av = malla([buf([0, .5, .6, -.5, .1, 1, 0, -.5, .6, 0, .5, .6, .5, .1, 1, 0, -.5, .6, -.5, .1, 1, -1, -.25, .8, -.35, -.25, .8, .5, .1, 1, 1, -.25, .8, .35, -.25, .8]), ba], [[3, 3, 0, 0], [4, 4, 0, 1]]);
  let T = 0, hay = false, pide = 0;                            // T: en qué parte de la bajada va el cuadro que se ve
  const cuadroDeCine = (_, m) => { if (video.readyState < 2) return; T = lim((m?.mediaTime ?? video.currentTime) * 24 / 143); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, cine); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video); hay = true; if (!video.ended) otro(); }, otro = () => { suelta(); pide = video.requestVideoFrameCallback?.(cuadroDeCine) ?? 0; }, suelta = () => { if (pide) video.cancelVideoFrameCallback?.(pide); pide = 0; };      // una sola lectura del video a la vez, aunque se repita
  return {
    empiezaCine() { hay = false; T = 0; otro(); }, get hayCine() { return hay; }, foto() { T = 0; hay = false; suelta(); },
    /** c: encuadre · E: { px, py, mez (0 foto, 1 video), sol (0 a 1), tuyo (edad de tu humo, 0 a 1) } */
    dibuja(t, c, E) {
      if (E.mez > 0 && !video.requestVideoFrameCallback) cuadroDeCine(0, null);
      const d = Math.min(devicePixelRatio || 1, 2, 2000 / Math.max(c.w, c.h)), W = Math.round(c.w * d), Hh = Math.round(c.h * d); if (cv.width !== W || cv.height !== Hh) { cv.width = W; cv.height = Hh; } gl.viewport(0, 0, W, Hh);
      const k = camara(L.ruta, E.mez > 0 ? T : 0), s = L.sol, d0 = s[0] * k.x[0] + s[1] * k.x[1], pon = ({ p, U }) => { gl.useProgram(p); const f = (n, m, ...v) => U[n] && gl[m](U[n], ...v); f("v", "uniform4f", E.px, E.py, c.mx * 2, c.my * 2); f("t", "uniform1f", t); f("mez", "uniform1f", E.mez); f("sol", "uniform1f", E.sol); f("lado", "uniform2f", d0 >= 0 ? 1 : -1, d0 >= 0 ? 0 : 1); f("cp", "uniform3f", ...k.p); f("cx", "uniform3f", ...k.x); f("cy", "uniform3f", ...k.y); f("cz", "uniform3f", ...k.z); f("ca", "uniform1f", k.a); f("fuerza", "uniform1f", 1 - lim((k.z[2] > -.02 ? 1 : 0) + lim((E.mez > 0 ? T : 0) / .5 - .55) * 2.2)); };
      gl.disable(gl.BLEND); pon(A); gl.bindVertexArray(pan); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      H.forEach(({ h, i }, j) => dh.set([h[0], h[1], h[2], i ? .8 + .35 * ((i * .618) % 1) : 1.25, (i * .377) % 1, i ? 1 : E.tuyo], j * 6)); pon(B); gl.bindVertexArray(hu); gl.bindBuffer(gl.ARRAY_BUFFER, bh); gl.bufferSubData(gl.ARRAY_BUFFER, 0, dh); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, tira.length / 2, H.length);
      if (E.mez < 1) { for (let i = 0; i < NA; i++) { const a = ((t * 3.4 + 26) % 150) - 60; da.set([46 - a + i * 2.1 * (i % 2 ? 1 : .6), 14 + a * .36 + (i % 2 ? 1.9 : -1.7) * i * .55, 13 + Math.sin(t * .4 + i) * .4 + i * .25, i * 1.7], i * 4); } pon(G); gl.bindVertexArray(av); gl.bindBuffer(gl.ARRAY_BUFFER, ba); gl.bufferSubData(gl.ARRAY_BUFFER, 0, da); gl.drawArraysInstanced(gl.TRIANGLES, 0, 12, NA); }
    },
  };
}
