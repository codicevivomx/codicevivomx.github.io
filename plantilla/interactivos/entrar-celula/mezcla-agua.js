// Cómo se mezcla un agua con otra: la que llega es arrastrada por remolinos y se estira en hilos. Guarda lo que pasó en el cuadro
// anterior (dos texturas que se turnan); por eso los hilos se doblan y no aparecen de la nada. Hasta dónde va el agua lo dice osmosis.js;
// aquí solo se decide cómo se ve el camino. Ilustrativo: los remolinos y su velocidad. Es del plano de la pared desenrollada, en µm.
import * as THREE from "three";

export const TAM = [220, 124];                                                            // lo que cubre, en µm: a lo largo y a lo ancho de la célula
const MEDIDA = { ligera: [448, 256], alta: [768, 432], deluxe: [1024, 576] };

/** remolinos sin fuentes ni sumideros: el giro de un ruido suave */
const RIZO = /* glsl */ `vec2 rizo(vec2 p) { const float e = .3; float a = ruido(p); return vec2(ruido(p + vec2(0., e)) - a, a - ruido(p + vec2(e, 0.))) / e; }`;

const PASO = /* glsl */ `varying vec2 vU; uniform sampler2D tAntes, tRuido; uniform vec2 uTam, uPunto; uniform float uDt, uR, uDR, uFuente, uT, uSem;
float ruido(vec2 p) { vec2 i = floor(p), f = p - i; return texture2D(tRuido, (i + f * f * (3. - 2. * f) + .5) / 256.).r; }
${RIZO}
// lee entre puntos sin emborronar (Catmull-Rom en cinco lecturas): con la lectura común los hilos se borran en un segundo
vec4 fino(vec2 u) { vec2 s = u / uPunto, c = floor(s - .5) + .5, f = s - c, w0 = f * (-.5 + f * (1. - .5 * f)), w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f), w = w1 + w2; vec2 a = (c - 1.) * uPunto, b = (c + w2 / w) * uPunto, d = (c + 2.) * uPunto;
  vec4 m = texture2D(tAntes, b), r = texture2D(tAntes, vec2(b.x, a.y)) * w.x * w0.y + texture2D(tAntes, vec2(a.x, b.y)) * w0.x * w.y + m * w.x * w.y + texture2D(tAntes, vec2(d.x, b.y)) * w3.x * w.y + texture2D(tAntes, vec2(b.x, d.y)) * w.x * w3.y; return clamp(r / (w.x * w0.y + w0.x * w.y + w.x * w.y + w3.x * w.y + w.x * w3.y), 0., 1.); }
void main() {
  vec2 w = (vU - .5) * uTam; float r = length(w); vec2 n = w / max(r, .01);
  float dedo = .12 + 1.75 * mix(ruido(n * 3.1 + uSem + r * .012), ruido(n * 8.3 - uSem + r * .02), .45), cerca = smoothstep(uR + 26., uR - 4., r), brio = exp(-uT * .28);
  vec2 v = n * uDR * dedo * (r < uR ? r / max(uR, 1.) : uR / r) + (rizo(w * .055 + uSem + uT * .10) * 38. + rizo(w * .13 - uSem - uT * .16) * 24. + rizo(w * .37 + uSem * 2. + uT * .3) * 9.) * cerca * brio;
  vec4 a = fino(vU - v * uDt / uTam); float c = a.r, g = a.g;
  float nace = smoothstep(uFuente + 1.2, uFuente - 1.2, r + (ruido(w * .5 + uSem) - .5) * 5.) * step(.01, uFuente), gira = r * .05 + 1.6 * ruido(w * .06 + uSem) + uT * .10; vec2 e = mat2(cos(gira), -sin(gira), sin(gira), cos(gira)) * n;
  float veta = mix(.55, smoothstep(.30, .70, ruido(e * 4.2 + uSem + uT * .14) * .62 + ruido(e * 10. - uSem - uT * .10) * .38), smoothstep(1.5, 9., r));      // hebras que salen de la gota hacia afuera; casi fijas: si cambiaran rápido, al alejarse quedarían anillos
  c = max(c, nace); g = mix(g, veta, nace * .7);
  c += (1. - c) * min(1., uDt * .8) * smoothstep(uR * .95, uR * .3, r); g += (.5 - g) * min(1., uDt * .2);
  gl_FragColor = vec4(c, g, 0., 1.); }`;

/** @param {THREE.WebGLRenderer} R @param {string} nivel @param {THREE.Texture} ruido */
export function crearMezcla(R, nivel, ruido) {
  const [w, h] = MEDIDA[nivel] || MEDIDA.alta, flota = R.extensions.has("EXT_color_buffer_float") || R.extensions.has("EXT_color_buffer_half_float");
  const hoja = () => new THREE.WebGLRenderTarget(w, h, { type: flota ? THREE.HalfFloatType : THREE.UnsignedByteType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false });
  let a = hoja(), b = hoja(), debe = 0, limpia = true; const cam = new THREE.Camera(), S = new THREE.Scene(), geo = new THREE.PlaneGeometry(2, 2);
  const u = { tAntes: { value: a.texture }, tRuido: { value: ruido }, uTam: { value: new THREE.Vector2(...TAM) }, uPunto: { value: new THREE.Vector2(1 / w, 1 / h) }, uDt: { value: 0 }, uR: { value: 0 }, uDR: { value: 0 }, uFuente: { value: 0 }, uT: { value: 0 }, uSem: { value: 0 } };
  const m = new THREE.ShaderMaterial({ uniforms: u, vertexShader: "varying vec2 vU; void main() { vU = uv; gl_Position = vec4(position.xy, 0., 1.); }", fragmentShader: PASO, depthTest: false, depthWrite: false }), q = new THREE.Mesh(geo, m); q.frustumCulled = false; S.add(q);
  const color = new THREE.Color();
  return {
    punto: u.uPunto.value, textura: () => a.texture,
    /** compila sin trabar la página; con la hoja puesta, porque el sombreador depende de a dónde se pinta */
    compila() { const antes = R.getRenderTarget(); R.setRenderTarget(b); const lista = R.compileAsync(S, cam); R.setRenderTarget(antes); return lista; },
    /** agua nueva: se olvida lo anterior */
    reinicia() { limpia = true; debe = 0; u.uR.value = 0; u.uT.value = 0; u.uSem.value = (u.uSem.value + 7.31) % 60; },
    /** @param {number} dt @param {number} r hasta dónde llegó (µm) @param {number} fuente tamaño de lo que cae (µm); 0 cuando ya se deshizo */
    paso(dt, r, fuente) {
      const antes = R.getRenderTarget(); if (limpia) { limpia = false; const al = R.getClearAlpha(); R.getClearColor(color); R.setClearColor(new THREE.Color(0, 0.5, 0), 1); for (const x of [a, b]) { R.setRenderTarget(x); R.clear(); } R.setClearColor(color, al); }
      debe = Math.min(debe + dt, 1.2); const n = Math.min(40, Math.round(debe * 40)); if (!n) { R.setRenderTarget(antes); return; } const h = debe / n, r0 = u.uR.value; debe = 0;
      u.uDt.value = h; u.uDR.value = Math.max(0, r - r0) / (h * n); u.uFuente.value = fuente;
      for (let i = 1; i <= n; i++) { u.uR.value = r0 + ((r - r0) * i) / n; u.uT.value += h; u.tAntes.value = a.texture; R.setRenderTarget(b); R.render(S, cam); [a, b] = [b, a]; }
      u.uR.value = r; R.setRenderTarget(antes);
    },
    soltar() { a.dispose(); b.dispose(); geo.dispose(); m.dispose(); },
  };
}
