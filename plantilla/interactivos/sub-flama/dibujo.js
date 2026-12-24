// El dibujo de la flama por dentro. Un solo cuadro de WebGL2: por cada punto de la pantalla sale una mirada, se busca con qué
// objeto choca (tubo, cerillo, alfiler) y se suma la luz de las dos paredes que atraviesa (el cono y la envoltura).
// Cada pared se integra exacta entre un paso y el siguiente: por eso bastan pocos pasos y no se ven anillos.
// Encima, los puntos de gas: suben por su línea y se encienden justo donde topan con la pared.
//   const D = crearDibujo(lienzo, { fondo });   D.pintar(e)   // e: ver uniformes
import { R, CERILLO } from "./zonas.js";
const f = (/** @type {number} */ n) => n.toFixed(4);

const COMUN = /* glsl */`#version 300 es
precision highp float;
uniform vec2 uR, uDesp; uniform vec3 uO; uniform mat3 uC; uniform float uTan, uT, uFase, uH, uDentro, uPrendio, uDestello, uArde, uQuema;
const float R0 = ${f(R)}, HY = ${f(CERILLO.y)};
const vec3 CAB = vec3(${f(CERILLO.ancho)}, ${f(CERILLO.alto)}, ${f(CERILLO.ancho)});
`;
const VERT = `#version 300 es
in vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }`;

const FRAG = COMUN + /* glsl */`
uniform sampler2D uLab; uniform float uLabAsp, uPasos;
out vec4 sale;
float azar(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float ruido(vec2 p) { vec2 i = floor(p), g = fract(p); g = g * g * (3. - 2. * g);
  return mix(mix(azar(i), azar(i + vec2(1, 0)), g.x), mix(azar(i + vec2(0, 1)), azar(i + vec2(1, 1)), g.x), g.y); }
// luz de una pared de grueso g entre dos distancias a ella, a lo largo de dt
// (el tope de 9 es obligatorio: varias tarjetas y celulares sacan tanh con exp() y arriba de 88 da «no es un número», una mancha blanca)
float capa(float d0, float d1, float g, float dt) { float q = d1 - d0;
  return abs(q) < 1e-3 ? exp(-d0 * d0 / (g * g)) * dt : dt * g * .886 * (tanh(clamp(1.16 * d1 / g, -9., 9.)) - tanh(clamp(1.16 * d0 / g, -9., 9.))) / q; }
float dCono(vec3 p) {
  float k = R0 / uH, rh = sqrt(dot(p.xz, p.xz) + .012);
  float onda = (sin(p.y * 3.1 - uFase * 2.2 + p.x * 2.) * .011 + sin(p.y * 8. - uFase * 5. + p.z * 5.) * .004) * smoothstep(.1, 1.3, p.y);
  return (rh - R0 + p.y * k + onda) / sqrt(1. + k * k);
}
float altoEnv() { return 1.2 + 1.8 * uH; }
float dEnv(vec3 p) {
  float s = clamp(p.y / altoEnv(), 0., 1.), W = 1.5;
  float r = (1.03 + .62 * smoothstep(-.06, .3, s)) * pow(max(1. - s * s * (.35 + .65 * s), 0.), .62);
  vec2 q = p.xz + vec2(sin(p.y * 1.3 - uT * 7.), cos(p.y * 1.1 - uT * 6.)) * .14 * s * s;
  return length(q) - r * (1. + .05 * sin(p.y * 3. - uT * 11. + p.x * 2.) * s) + max(p.y - altoEnv(), 0.);
}
vec3 cuarto(vec3 d) {                                         // lo que refleja el metal: cuarto oscuro con una ventana a cada lado
  float a = atan(d.x, d.z);
  return vec3(.010, .014, .026) + vec3(.30, .38, .52) * (smoothstep(.34, .0, abs(a - .95)) + .5 * smoothstep(.26, .0, abs(a + 1.25))) * smoothstep(-.5, .2, d.y + .3);
}
vec3 fuegoEn(vec3 p, float dt) {                              // la flama del cerillo ya prendido
  float b = HY - .35, alto = 4.0 * uArde, s = (p.y - b) / max(alto, .01); if (s < 0. || s > 1.) return vec3(0.);
  p.x += (sin(uT * 7. - s * 4.) * .16 + sin(uT * 12. - s * 9.) * .06) * s * s;
  float r = .62 * pow(s + .03, .32) * pow(1. - s, .62) * 1.25, q = length(p.xz) / max(r, .01);
  float e = exp(-q * q * 1.9) * smoothstep(0., .07, s) * smoothstep(1., .7, s);
  return mix(vec3(1., .36, .05), vec3(1., .80, .42), exp(-q * q * 2.4) * (1. - .6 * s)) * e * dt * 3.4 * uArde;
}
vec3 alumbra(vec3 p, vec3 n, vec3 d, vec3 base) {
  float fres = pow(1. - max(dot(n, -d), 0.), 2.5), dentro = smoothstep(.15, -.15, dCono(p));
  vec3 L = vec3(.10, .11, .14) + vec3(.62, .60, .58) * .55 * max(dot(n, normalize(vec3(-.55, .5, .75))), 0.);
  L += vec3(.55, .52, .50) * uDentro * .75 * max(dot(n, -d), 0.);                            // por dentro, una luz propia para que se lea el color
  L += vec3(.10, .42, .75) * (.35 + .65 * fres) * mix(exp(min(p.y, 0.) * .7) * .8, 1.1, dentro);
  L += vec3(.5, .9, 1.) * 1.6 * exp(-abs(dCono(p)) * 9.) * step(0., p.y);                     // la pared, a punto de tocar
  L += vec3(1., .5, .16) * uArde * 1.5 * exp(-abs(p.y - HY - .5) * .55);
  return base * L + vec3(.2, .6, .9) * fres * .28 * dentro;
}
void main() {
  vec2 q = gl_FragCoord.xy / uR * 2. - 1. - uDesp;
  vec3 d = normalize(uC * vec3(q.x * uR.x / uR.y * uTan, q.y * uTan, -1.)), o = uO;
  // ---- lo de atrás: el laboratorio desenfocado
  vec2 uv = gl_FragCoord.xy / uR - .5; float as = uR.x / uR.y; uv = as > uLabAsp ? vec2(uv.x, uv.y * uLabAsp / as) : vec2(uv.x * as / uLabAsp, uv.y);
  vec3 col = texture(uLab, vec2(.5) + uv * vec2(1., -1.) * .9).rgb; col = col * col * .55 * (1. - .85 * uDentro);
  col *= 1. - .55 * dot(gl_FragCoord.xy / uR - .5, gl_FragCoord.xy / uR - .5) * 2.;
  // ---- con qué choca la mirada
  float T = 1e4; int que = 0; vec3 n = vec3(0.);
  float A = dot(d.xz, d.xz), B = dot(o.xz, d.xz), C;
  { C = dot(o.xz, o.xz) - 1.16 * 1.16; float h = B * B - A * C; if (h > 0.) { float t = (-B - sqrt(h)) / A, y = o.y + d.y * t; if (t > 0. && y < 0.) { T = t; que = 1; n = vec3((o.xz + d.xz * t) / 1.16, 0.).xzy; } } }
  { float t = -o.y / d.y; vec2 p = o.xz + d.xz * t; float r = length(p); if (t > 0. && t < T && r < 1.16) { que = r > 1. ? 2 : 3; T = r > 1. ? t : (-B + sqrt(max(B * B - A * (dot(o.xz, o.xz) - 1.), 0.))) / A; n = vec3(0., sign(o.y), 0.); } }
  { vec3 oc = (o - vec3(0., HY, 0.)) / CAB, dd = d / CAB; float a = dot(dd, dd), b = dot(oc, dd), c = dot(oc, oc) - 1., h = b * b - a * c;
    if (h > 0.) { float t = (-b - sqrt(h)) / a; if (t > 0. && t < T) { T = t; que = 4; n = normalize((oc + dd * t) / CAB); } } }
  { vec3 c0 = vec3(0., -1., 0.), iv = 1. / d, k = abs(iv) * vec3(.135, HY - .30 + 1., .135), t1 = -iv * (o - c0) - k, t2 = -iv * (o - c0) + k;
    float tn = max(max(t1.x, t1.y), t1.z), tf = min(min(t2.x, t2.y), t2.z); if (tn < tf && tn > 0. && tn < T) { T = tn; que = 5; n = -sign(d) * step(t1.yzx, t1.xyz) * step(t1.zxy, t1.xyz); } }
  { vec3 oc = o - vec3(2.5, .06, 0.); float b = dot(oc, d), h = b * b - dot(oc, oc) + .05; if (h > 0.) { float t = -b - sqrt(h); if (t > 0. && t < T) { T = t; que = 6; n = normalize(oc + d * t); } } }
  if (que > 0) {
    vec3 p = o + d * T;
    if (que == 1) { col = cuarto(reflect(d, n)) * 1.5 + vec3(.075, .088, .115) * (.25 + .75 * pow(max(dot(n, -d), 0.), 1.6)) * (.93 + .07 * sin(p.y * 90.)) + vec3(.03, .20, .44) * exp(p.y * 1.9) * (.25 + .75 * pow(abs(n.x), 1.5)) * .8 + vec3(.9, .4, .1) * uArde * exp(p.y * .6) * .10 * (.3 + n.z); col *= 1. - .7 * smoothstep(0., -9., p.y); }
    else if (que == 2) col = vec3(.16, .42, .62) * .75 + vec3(1., .5, .2) * uArde * .2;
    else if (que == 3) col = vec3(.03, .13, .24) * exp(p.y * 2.2) + vec3(.004, .010, .02);
    else if (que == 4) {
      vec2 g = vec2(atan(n.x, n.z) * 3., p.y * 9.); float gr = ruido(g * 3.) * .35 + ruido(g * 8.) * .35 + ruido(g * 19.) * .30;
      vec3 rojo = mix(vec3(.40, .02, .02), vec3(.98, .15, .09), smoothstep(.25, .75, gr)), negro = vec3(.022, .018, .018) + vec3(1., .25, .03) * smoothstep(.60, .78, gr) * .7 * uArde;
      n = normalize(n + (gr - .5) * 1.1 * vec3(sin(g.x * 5.), cos(g.y * 3.), cos(g.x * 4.)));
      col = alumbra(p, n, d, mix(rojo, negro, uQuema)) + rojo * .55 * (1. - uQuema) * (1. - uDentro);
    } else if (que == 5) {
      float v = ruido(vec2((abs(n.x) > .5 ? p.z : p.x) * 30., p.y * 2.2));
      vec3 madera = mix(vec3(.50, .34, .19), vec3(.78, .60, .38), v), negra = vec3(.03, .025, .022);
      col = alumbra(p, n, d, mix(madera, negra, smoothstep(-.1, .1, p.y - (HY - .25 - uQuema * .55) + (v - .5) * .2)));
    } else col = alumbra(p, n, d, vec3(.72, .74, .8)) + pow(max(dot(reflect(d, n), normalize(vec3(-.5, .7, .6))), 0.), 40.) * .8;
  }
  // ---- el alfiler: delgado, se pinta por cuánto cubre
  { vec2 a = o.yz - vec2(.06, 0.), b = d.yz; float t = -dot(a, b) / dot(b, b), x = o.x + d.x * t, dis = length(a + b * t), px = t * 1.4 * uTan / uR.y, r = .034 * smoothstep(-2.75, -2.2, x);
    if (t > 0. && t < T && x < 2.4 && x > -2.75 && abs(x) > .135) col = mix(col, vec3(.42, .47, .55) * (.55 + .9 * smoothstep(.03, -.03, dot(a + b * t, vec2(-1., 0.)))) + vec3(.1, .35, .6) * exp(-abs(abs(x) - 1.) * 2.), (1. - smoothstep(r - px, r + px, dis)) ); }
  // ---- la luz que se suma en el camino
  float lim = 1.85, yM = max(altoEnv(), (HY + 4.) * step(.01, uArde)) + .1, t0 = 0., t1 = T; vec3 luz = vec3(0.);
  C = dot(o.xz, o.xz) - lim * lim; float h = B * B - A * C;
  if (h > 0.) {
    t0 = max(0., (-B - sqrt(h)) / A); t1 = min(T, (-B + sqrt(h)) / A);
    float ya = (-.04 - o.y) / d.y, yb = (yM - o.y) / d.y; t0 = max(t0, min(ya, yb)); t1 = min(t1, max(ya, yb));
    if (t1 > t0) {
      float t = t0; vec3 p = o + d * t; float c0 = dCono(p), e0 = dEnv(p), He = altoEnv();
      for (float i = 0.; i < 80.; i++) {
        if (i >= uPasos || t >= t1) break;
        float dt = min(clamp(min(abs(c0), abs(e0) + .12) * .7 + .05, .05, .4), t1 - t); if (uArde > .01) dt = min(dt, .08 + .4 * max(length(p.xz) - .75, 0.)); t += dt; p = o + d * t;
        float c1 = dCono(p), e1 = dEnv(p), s = p.y / He, sc = clamp(p.y / uH, 0., 1.), base = smoothstep(-.03, .10, p.y);
        float hebra = .82 + .36 * sin(atan(p.x, p.z) * 9. + sin(p.y * 2. - uFase) * 1.4) * uDentro * (1. - sc);
        luz += mix(vec3(.10, .52, 1.), vec3(.42, .92, 1.), sc) * capa(c0, c1, .042, dt) * base * mix(1.9 + 5.2 * sc * sc, 2.5 + 6. * sc * sc, uDentro) * hebra;
        luz += vec3(.10, .42, .95) * capa(c0 - .05, c1 - .05, .17, dt) * base * (.17 + .5 * sc);                         // el resplandor pegado a la pared
        luz += mix(vec3(.10, .20, 1.), vec3(.32, .20, .95), smoothstep(.2, .9, s)) * capa(e0 + .16, e1 + .16, .20, dt) * smoothstep(-.02, .1, s) * smoothstep(1., .45, s) * .52;
        if (c1 > 0. && e1 < 0.) luz += vec3(.05, .10, .42) * dt * .30 * smoothstep(1., .3, s);
        if (uArde > .01) luz += fuegoEn(p, dt);
        c0 = c1; e0 = e1;
      }
    }
  }
  // halo en el aire y el destello al prender
  { float m = clamp(uH * .8 + 1., 0., 6.); vec3 w = vec3(0., m, 0.) - o; float t = max(dot(w, d), 0.); vec3 c = o + d * t; float b2 = dot(c.xz, c.xz) + pow(max(abs(c.y - m) - m, 0.), 2.);
    luz += vec3(.03, .10, .36) * .34 / (1.3 + b2) * (1. - uDentro) + vec3(.45, .20, .05) * uArde * .30 / (1. + b2); }
  { vec3 w = vec3(0., HY + .3, 0.) - o; float t = max(dot(w, d), 0.); vec3 c = o + d * t - vec3(0., HY + .3, 0.); luz += mix(vec3(1., .55, .2), vec3(1., .9, .7), uDestello) * uDestello * (.30 / (.05 + dot(c, c)) + .03); }
  if (que >= 4) luz *= mix(.30, 1., uDentro);                    // lo de adentro de la flama se lee: su luz de enfrente lo tapa menos
  col += luz;
  col = 1. - exp(-col * 1.25); col = pow(col, vec3(.86));
  sale = vec4(col + (azar(gl_FragCoord.xy + fract(uT) * 61.) - .5) / 160., 1.);
}`;

// un punto de gas: una rayita que va de donde está a donde estaba hace un instante
const VERT_G = COMUN + /* glsl */`
in vec2 a; in vec4 s; uniform float uSube, uTi; out float vA; out vec3 vCol; out vec2 vP;
vec4 pro(vec3 p) { vec3 v = (p - uO) * uC; return vec4(v.x / (uTan * uR.x / uR.y), v.y / uTan, 0., -v.z); }
vec3 sitio(float y, float r, float ang, float yw) { float e = max(y - yw, 0.); return vec3(cos(ang) * (r + e * .35), y, sin(ang) * (r + e * .35)); }
void main() {
  vec3 p, p0; float al, g; vP = a;
  if (s.w < 0.) {                                              // chispas del cerillo al prender
    float t = uTi * 1.6 - s.z * .35, v = 2.2 + 3.4 * s.x; vec3 dir = normalize(vec3(cos(s.y), .5 + 1.4 * fract(s.z * 7.7), sin(s.y)));
    p = vec3(0., HY + .25, 0.) + dir * v * t * exp(-t * .8) - vec3(0., 1.7, 0.) * t * t; float u = t - .05; p0 = vec3(0., HY + .25, 0.) + dir * v * u * exp(-u * .8) - vec3(0., 1.7, 0.) * u * u;
    al = uPrendio * step(0., t) * smoothstep(1.1, .2, t); vCol = mix(vec3(1., .35, .06), vec3(1., .9, .6), smoothstep(.6, 0., t)) * 1.6; g = .012;
  } else {
    float yw = uH * (1. - s.x / R0), y = mod(uSube * s.w + s.z * 9.5, 9.5) - .5, e = y - yw;
    p = sitio(y, s.x, s.y, yw); p0 = sitio(y - .05 - .03 * uH, s.x, s.y, yw);
    float luzP = exp(-max(e, 0.) * 7.) * smoothstep(-.10, .02, e);
    al = uDentro * smoothstep(-.5, .1, y) * smoothstep(.5, 0., e) * (.62 + 1.6 * luzP);
    vCol = mix(vec3(.78, .84, .92) * .62, vec3(.75, .97, 1.) * 1.5, luzP); g = .0062 + .009 * luzP;
  }
  vec3 dd = p - uO; float t = clamp(-dot(uO.xz, dd.xz) / max(dot(dd.xz, dd.xz), 1e-4), 0., 1.); vec3 c = uO + dd * t;       // ¿lo tapa el cerillo?
  if (s.w > 0. && t < 1. && length(c.xz) < .29 && c.y < HY + .4) al = 0.;
  vec4 A = pro(p), B = pro(p0); if (A.w < .04 || B.w < .04) al = 0.;
  vec2 asp = vec2(uR.x / uR.y, 1.), u = A.xy / A.w, v = B.xy / B.w, dir = (u - v) * asp; float l = length(dir); dir = l > 1e-5 ? dir / l : vec2(0., 1.);
  float gr = clamp(g / (A.w * uTan), 1.5 / uR.y, .0065); vec2 lado = vec2(-dir.y, dir.x);
  vec2 q = mix(v * asp - dir * gr, u * asp + dir * gr, a.y * .5 + .5) + lado * a.x * gr;
  gl_Position = al < .01 ? vec4(2., 2., 2., 1.) : vec4(q / asp + uDesp, 0., 1.); vA = al * smoothstep(.12, .7, A.w);
}`;
const FRAG_G = `#version 300 es
precision mediump float; in float vA; in vec3 vCol; in vec2 vP; out vec4 sale;
void main() { float x = 1. - vP.x * vP.x, y = smoothstep(-1., .8, vP.y) * smoothstep(1., .55, vP.y); sale = vec4(vCol * vA * x * x * y, 1.); }`;

/** @param {HTMLCanvasElement} lienzo @param {{ fondo: string, gas?: number }} o */
export function crearDibujo(lienzo, { fondo, gas = 1900 }) {
  const gl = /** @type {WebGL2RenderingContext} */ (lienzo.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" }));
  if (!gl) return null;
  const armar = (/** @type {string} */ v, /** @type {string} */ fr) => {
    const P = /** @type {WebGLProgram} */ (gl.createProgram());
    for (const [tipo, txt] of /** @type {[number, string][]} */ ([[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, fr]])) { const s = /** @type {WebGLShader} */ (gl.createShader(tipo)); gl.shaderSource(s, txt); gl.compileShader(s); gl.attachShader(P, s); }
    gl.bindAttribLocation(P, 0, "a"); gl.bindAttribLocation(P, 1, "s"); gl.linkProgram(P);
    if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw new Error("sub-flama: " + gl.getProgramInfoLog(P) + (gl.getAttachedShaders(P) || []).map((s) => gl.getShaderInfoLog(s)).join("\n"));
    const u = /** @type {Record<string, WebGLUniformLocation | null>} */ ({}), k = gl.getProgramParameter(P, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < k; i++) { const n = /** @type {WebGLActiveInfo} */ (gl.getActiveUniform(P, i)).name; u[n] = gl.getUniformLocation(P, n); }
    return { P, u };
  };
  const F = armar(VERT, FRAG), G = armar(VERT_G, FRAG_G);
  const cuadro = gl.createVertexArray(), puntos = gl.createVertexArray(), cb = gl.createBuffer(), sb = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, cb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  for (const v of [cuadro, puntos]) { gl.bindVertexArray(v); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); }
  let semilla = 7; const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
  const CHISPAS = 70, datos = new Float32Array((gas + CHISPAS) * 4);
  for (let i = 0; i < gas + CHISPAS; i++) datos.set(i < gas ? [Math.sqrt(0.11 + 0.86 * azar()) * R, azar() * 6.2832, azar(), 0.85 + 0.3 * azar()] : [azar(), azar() * 6.2832, azar(), -1], i * 4);
  gl.bindBuffer(gl.ARRAY_BUFFER, sb); gl.bufferData(gl.ARRAY_BUFFER, datos, gl.STATIC_DRAW); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(1, 1);
  const tex = gl.createTexture(); let labAsp = 1.6; gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([24, 34, 62]));
  const img = new Image(); img.onload = () => { labAsp = img.width / img.height; gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); }; img.src = fondo;
  const N1 = ["uTan", "uT", "uFase", "uH", "uDentro", "uPrendio", "uDestello", "uArde", "uQuema", "uPasos", "uSube", "uTi"];
  return {
    gl,
    /** @param {Record<string, any>} e */
    pintar(e) {
      gl.viewport(0, 0, lienzo.width, lienzo.height);
      const V = { ...e, uLabAsp: labAsp };
      for (const { P, u } of [F, G]) {
        gl.useProgram(P); gl.uniform2f(u.uR, lienzo.width, lienzo.height); gl.uniform2f(u.uDesp, e.desp[0], e.desp[1]); gl.uniform3fv(u.uO, e.ojo); gl.uniformMatrix3fv(u.uC, false, e.ejes);
        for (const k of N1) if (u[k]) gl.uniform1f(u[k], V[k]); if (u.uLabAsp) gl.uniform1f(u.uLabAsp, labAsp);
        if (P === F.P) { gl.disable(gl.BLEND); gl.bindVertexArray(cuadro); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
        else if (e.uDentro > 0.01 || e.uPrendio > 0) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.bindVertexArray(puntos); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, gas + CHISPAS); }
      }
    },
  };
}
