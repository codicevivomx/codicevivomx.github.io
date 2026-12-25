// El acabado de El canal: la escena se pinta en una hoja aparte (color y distancia) y de ahí pasa a la pantalla con un estilo.
// Tres estilos de la MISMA escena, para que Gato elija uno (24 dic 2026). No es una opción para el alumno: se ve con ?estilo=.
//   vivo       el 3D de siempre, con color vivo;
//   pintado    pinceladas: cada zona toma el color parejo de su vecindad más tranquila y conserva sus orillas;
//   ilustrado  tonos planos y una línea oscura y suave donde una cosa tapa a otra, como la portada de Amoxtli.
import * as THREE from "three";
import { SOL } from "./sombras.js";

export const ESTILOS = ["vivo", "pintado", "ilustrado"];
const BASE = /* glsl */ `varying vec2 vU; uniform sampler2D tCol, tZ, tRuido; uniform vec2 uP; uniform float uT, uGrano, uCerca, uLejos, uAbajo;
float ruido(vec2 p) { vec2 i = floor(p), f = p - i; return textureLod(tRuido, (i + f * f * (3. - 2. * f) + .5) / 256., 0.).r; }
float hondo(vec2 u) { float z = texture2D(tZ, u).r * 2. - 1.; return 2. * uCerca * uLejos / (uLejos + uCerca - z * (uLejos - uCerca)); }
// gotas en el lente: al salpicar se pegan arriba de la raya y escurren; abajo de ella son burbujas que se sueltan y suben
uniform float uGota, uLinea; vec3 azar3(vec2 p) { return fract(sin(vec3(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)))) * 43758.5453); }
vec3 gotas(vec2 u) { if (uGota < 0. || uGota > 3.2) return vec3(0.); float asp = uP.y / uP.x, agua = smoothstep(uLinea + .02, uLinea - .02, u.y); vec3 r = vec3(0.);
  for (int k = 0; k < 3; k++) { float n = k == 0 ? 5. : k == 1 ? 9. : 17.; vec2 q = vec2(u.x * asp, u.y) * n;
    for (int j = 0; j < 2; j++) { vec2 g = floor(q + float(j) * vec2(.5) + float(k) * 7.3); vec3 a = azar3(g + float(j) * 31.); if (a.z < (k == 0 ? .80 : k == 1 ? .72 : .62)) continue; float t = uGota - a.x * .30, vive = smoothstep(0., .07, t); if (t <= 0.) continue;
      float seca = mix(smoothstep(2.6, 1.6, t), smoothstep(.35 + 1.3 * a.y, .2 + 1.2 * a.y, t), agua), ra = (.10 + .14 * a.y) * vive * (k == 2 ? .8 : 1.); vec2 c = vec2(.5) + (a.xy - .5) * .36; c.y += mix(-.045 * t * t * a.y, .035 * t * t, agua); vec2 d = fract(q + float(j) * vec2(.5) + float(k) * 7.3) - c; d.x *= 1. + .07 * sin(d.y / max(ra, .01) * 1.6 + a.x * 6.); d.y *= mix(d.y > 0. ? .74 : 1.12, 1., agua); float l = length(d) / ra; if (l > 1.) continue;
      float h = smoothstep(1., .72, l) * seca; r.xy += -d * vec2(1. / asp, 1.) * 2.2 / n * h * mix(1., .35, agua); r.z += seca * (smoothstep(.30, .05, length(d / ra - vec2(-.35, .42))) * .75 + smoothstep(.70, .97, l) * smoothstep(1., .97, l) * mix(-.22, .5, agua)); } }
  return r; }
float lum(vec3 c) { return dot(c, vec3(.30, .59, .11)); }
vec3 vivo(vec3 c, float k) { float l = lum(c); return max(vec3(0.), mix(vec3(l), c, k)); }
vec3 remata(vec3 c) { vec2 q = vU - vec2(.5, .52); return clamp(c * (1. - dot(q, q) * .42), 0., 1.); } `;
const FRAG = {
  vivo: `${BASE} uniform vec3 uSolP; uniform float uSuave;
    // en ligera no hay varias muestras por punto: los filos en escalera se suavizan aquí, siguiendo la dirección de la orilla
    vec3 filo(vec2 u, vec3 m) { float a = lum(texture2D(tCol, u - uP).rgb), b = lum(texture2D(tCol, u + vec2(uP.x, -uP.y)).rgb), d = lum(texture2D(tCol, u + vec2(-uP.x, uP.y)).rgb), e = lum(texture2D(tCol, u + uP).rgb), o = lum(texture2D(tCol, u).rgb), lo = min(o, min(min(a, b), min(d, e))), hi = max(o, max(max(a, b), max(d, e)));
      if (hi - lo < max(.03, hi * .11)) return m;
      vec2 r = vec2(d + e - a - b, a + d - b - e); r = clamp(r / (min(abs(r.x), abs(r.y)) + max((a + b + d + e) * .03125, .0078)), -6., 6.) * uP;
      vec3 p = .5 * (texture2D(tCol, u - r * .1667).rgb + texture2D(tCol, u + r * .1667).rgb), q = p * .5 + .25 * (texture2D(tCol, u - r * .5).rgb + texture2D(tCol, u + r * .5).rgb); float l = lum(q); return l < lo || l > hi ? p : q; }
    float azar(vec2 p) { return fract(52.9829 * fract(dot(p, vec2(.06711056, .00583715)))); }
    void main() { vec3 go = gotas(vU); vec3 c = texture2D(tCol, clamp(vU + go.xy, 0., 1.)).rgb;
      // los rayos bajo el agua dejan una trama de puntos: se promedia con los de junto, menos donde hay una orilla
      if (uAbajo > .5) { vec3 m = vec3(0.); float q = 0.; for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { vec3 k = texture2D(tCol, clamp(vU + go.xy + vec2(i, j) * uP, 0., 1.)).rgb, e = k - c; float w = exp(-dot(e, e) * 14.); m += k * w; q += w; } c = m / q; }
      if (uSuave > .5) c = filo(clamp(vU + go.xy, 0., 1.), c);
      c += go.z * vec3(.95, 1., .96); float z = hondo(vU), g = azar(gl_FragCoord.xy), asp = uP.y / uP.x; vec2 s = uSolP.xy; float d = length((vU - s) * vec2(asp, 1.));
      // resplandor: solo lo muy claro, en dos tamaños
      vec3 b = vec3(0.); for (int i = 0; i < 26; i++) { float f = (float(i) + g) / 26., a = float(i) * 2.39996 + g * .2417; b += max(vec3(0.), texture2D(tCol, vU + vec2(cos(a), sin(a)) * (2. + 74. * f * f) * uGrano * uP).rgb - .80) * (1. - .6 * f); } b /= 11.;
      // rayos entre los árboles: de cada punto hacia el sol, cuánto camino queda libre
      float haz = 0.; if (uAbajo < .5 && uSolP.z > .5) { vec2 paso = (s - vU) / 30., u = vU + paso * g; float k = 1.; for (int i = 0; i < 30; i++) { float v = length((u - s) * vec2(asp, 1.)); haz += smoothstep(5000., 7500., hondo(u)) * smoothstep(.20, .02, v) * k; k *= .975; u += paso; } haz = haz / 30. * exp(-d * 2.3) * smoothstep(-.1, .1, vU.y - s.y + .42); }
      vec3 f = vec3(1., .62, .28) * haz * 1.55 + b * mix(vec3(1., .74, .46), vec3(.80, 1., .74), uAbajo) * .85; c = 1. - (1. - min(c, vec3(1.))) * (1. - min(f, vec3(.9)));
      float l = lum(c); c = mix(c * mix(vec3(.90, .95, 1.10), vec3(1.05, 1., .93), smoothstep(.08, .62, l)), c, .25); c = vivo(c, 1.16); c = mix(c, c * c * (3. - 2. * c), .46); c += (g - .5) / 220.; vec2 r = vU - vec2(.5, .55); gl_FragColor = vec4(clamp(c * (1. - dot(r, r) * .55), 0., 1.), 1.); }`,
  // ocho gajos alrededor de cada punto, girados según la dirección de la forma: gana el más parejo (Kuwahara)
  pintado: `${BASE} uniform float uRadio; void main() {
    vec2 w = vU / uP / uGrano, temblor = (vec2(ruido(w * .045), ruido(w * .045 + 31.)) - .5) * 5.; vec2 u0 = vU + temblor * uGrano * uP;
    vec2 e = uP * uGrano * 2.2; float gx = 0., gy = 0., gxy = 0.; for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { vec2 u = u0 + vec2(i, j) * e * 1.6; float x = lum(texture2D(tCol, u + vec2(e.x, 0.)).rgb) - lum(texture2D(tCol, u - vec2(e.x, 0.)).rgb), y = lum(texture2D(tCol, u + vec2(0., e.y)).rgb) - lum(texture2D(tCol, u - vec2(0., e.y)).rgb); gx += x * x; gy += y * y; gxy += x * y; }
    float an = .5 * atan(2. * gxy, gx - gy) + 1.5708, fuerza = sqrt((gx - gy) * (gx - gy) + 4. * gxy * gxy) / (gx + gy + 1e-4); an = mix(ruido(w * .02) * 3.1416, an, smoothstep(.1, .5, fuerza)); vec2 d = vec2(cos(an), sin(an)), n = vec2(-d.y, d.x);
    float R = uRadio * uGrano, largo = 1.5; vec3 suma = vec3(0.); float peso = 0.;
    for (int k = 0; k < 8; k++) { float a0 = float(k) * .7854; vec3 m = vec3(0.), s = vec3(0.); float q = 0.;
      for (int i = 1; i <= 4; i++) for (int j = -1; j <= 1; j++) { float r = R * float(i) * .25, a = a0 + float(j) * .30; vec2 o = d * cos(a) * r * largo + n * sin(a) * r / largo; vec3 c = texture2D(tCol, u0 + o * uP).rgb; float h = 1. / (1. + float(i) * .35); m += c * h; s += c * c * h; q += h; }
      m /= q; s = abs(s / q - m * m); float v = 1. / (1e-4 + pow(lum(s) * 900., 3.)); suma += m * v; peso += v; }
    vec3 c = suma / peso; float cerda = ruido(vec2(dot(w, d) * .10, dot(w, n) * .85) + 7.) * .6 + ruido(vec2(dot(w, d) * .22, dot(w, n) * 1.7)) * .4, carga = ruido(w * .03 + 3.);
    c = vivo(c, 1.34); c = mix(c, c * c * (3. - 2. * c), .28); c *= 1. + (cerda - .5) * (.13 + .10 * carga); c += (vec3(.03, .012, -.02) * (carga - .5) + vec3(-.014, .0, .03) * (cerda - .5)) * 1.6; gl_FragColor = vec4(remata(c), 1.); }`,
  ilustrado: `${BASE} uniform mat4 uInv; void main() {
    vec2 w = vU / uP / uGrano, tem = (vec2(ruido(w * .06), ruido(w * .06 + 17.)) - .5) * 1.6; vec3 go = gotas(vU); vec2 u0 = clamp(vU + tem * uGrano * uP + go.xy, 0., 1.); float z0 = hondo(u0);
    vec3 m = vec3(0.); float q = 0.; vec3 c0 = texture2D(tCol, u0).rgb; for (int i = 0; i < 20; i++) { float a = float(i) * 2.4, r = 1.1 * sqrt(float(i) + .5) * 1.7; vec2 u = u0 + vec2(cos(a), sin(a)) * r * uGrano * uP; vec3 c = texture2D(tCol, u).rgb; float h = exp(-dot(c - c0, c - c0) * 40.); m += c * h; q += h; } m /= q;
    float l = lum(m), n = 9., b = l * n, piso = floor(b), sube = smoothstep(.42, .58, b - piso), l2 = (piso + sube) / n; vec3 c = m * mix(1., (l2 + .015) / (l + .015), mix(.72, .34, uAbajo)); c = vivo(c, 1.42); c = mix(c, c * c * (3. - 2. * c), .30);
    float g = 1.15 + .55 * ruido(w * .05 + 5.), raya = 0., tinta = 0.; for (int i = 0; i < 8; i++) { float a = float(i) * .7854; vec2 o = vec2(cos(a), sin(a)) * g * uGrano * uP; float z1 = hondo(u0 + o), z2 = hondo(u0 - o); raya = max(raya, smoothstep(.030, .10, (min(z1, 9000.) - z0) / z0 + min(0., (z2 - z0) / z0))); vec4 k = texture2D(tCol, u0 + o); tinta = max(tinta, smoothstep(.10, .26, abs(lum(k.rgb) - l))); }
    float cerca = exp(-z0 / mix(1500., 330., uAbajo)); vec4 lugar = uInv * vec4(vec3(u0, texture2D(tZ, u0).r) * 2. - 1., 1.); float zz = lugar.z / lugar.w, bajoElAgua = mix(smoothstep(-.2, -1.5, zz), smoothstep(-.2, .4, zz), uAbajo);   // no se entinta lo que está del otro lado de la superficie
    float linea = clamp(raya * .95 + tinta * mix(.34, .10, uAbajo), 0., 1.) * (1. - bajoElAgua) * mix(.18 + .82 * cerca, cerca, uAbajo); vec3 tono = mix(vec3(.05, .055, .09), c * .30, .42); c = mix(c, tono, linea * .86); c = mix(c, vec3(.95, 1., .96), clamp(go.z, 0., 1.)); gl_FragColor = vec4(remata(c), 1.); }`,
};
/** @param {string} estilo */
export function crearAcabado(estilo, ruido) {
  let hoja = /** @type {THREE.WebGLRenderTarget | null} */ (null); const esc = new THREE.Scene(), cam = new THREE.Camera();
  const u = { tCol: { value: null }, tZ: { value: null }, tRuido: { value: ruido }, uP: { value: new THREE.Vector2() }, uT: { value: 0 }, uGrano: { value: 1 }, uCerca: { value: 1 }, uLejos: { value: 9000 }, uAbajo: { value: 0 }, uGota: { value: -1 }, uLinea: { value: 0 }, uRadio: { value: 7 }, uInv: { value: new THREE.Matrix4() }, uSolP: { value: new THREE.Vector3() }, uSuave: { value: 0 } }; const vs = new THREE.Vector3();
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: /** @type {any} */ (u), vertexShader: "varying vec2 vU; void main() { vU = uv; gl_Position = vec4(position.xy, 0., 1.); }", fragmentShader: FRAG[estilo] || FRAG.vivo, depthTest: false, depthWrite: false })); q.frustumCulled = false; esc.add(q);
  return {
    medir(w, h, dpr, poco) { hoja?.dispose(); hoja = new THREE.WebGLRenderTarget(Math.round(w), Math.round(h), { samples: poco ? 0 : 4, depthTexture: new THREE.DepthTexture(Math.round(w), Math.round(h), THREE.UnsignedIntType) }); u.tCol.value = hoja.texture; u.tZ.value = hoja.depthTexture; u.uP.value.set(1 / w, 1 / h); u.uGrano.value = dpr; u.uSuave.value = poco ? 1 : 0; },
    /** manda a compilar todo a la vez, sin trabar la página @param {THREE.WebGLRenderer} R @param {any} c @param {THREE.Scene[]} escenas */
    async compila(R, c, escenas) { R.setRenderTarget(hoja); const v = escenas.map((s) => R.compileAsync(s, c)); R.setRenderTarget(null); v.push(R.compileAsync(esc, cam)); await Promise.all(v); },
    /** @param {(R: THREE.WebGLRenderer) => void} escena */
    pinta(R, c, t, escena, lente) { u.uT.value = t; u.uGota.value = lente.t; u.uLinea.value = lente.linea; u.uCerca.value = c.near; u.uLejos.value = c.far; u.uAbajo.value = c.position.z < 0 ? 1 : 0; c.updateMatrixWorld(); u.uInv.value.multiplyMatrices(c.matrixWorld, c.projectionMatrixInverse); vs.copy(SOL).multiplyScalar(4000).add(c.position).project(c); u.uSolP.value.set(vs.x * .5 + .5, vs.y * .5 + .5, vs.z < 1 && Math.abs(vs.x) < 1.6 ? 1 : 0); R.setRenderTarget(hoja); escena(R); R.setRenderTarget(null); R.render(esc, cam); },
    soltar() { hoja?.dispose(); q.geometry.dispose(); q.material.dispose(); },
  };
}
