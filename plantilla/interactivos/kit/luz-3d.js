// @ts-check
// Kit · la luz por detrás de una parte mientras la vista se mueve: el mismo azul y el mismo ancho que U.contorno (kit/ojos-y-manos.js), dibujados encima
// del lienzo en cada cuadro. Quieta la vista, U.contorno toma su lugar; aquí queda solo lo tapado, tenue.
//   const L = crearLuz3d({ renderer, camara, lienzo, escala: U.escala });
//   L.pon([{ malla, suya }], aire) · L.quita()      // suya: es de la parte; las demás la tapan
//   L.dibuja(t)                                     // después de dibujar la escena. t: cuánto se ve ya el contorno, de 0 a 1
//   L.huella() · L.alDia()                          // con la vista quieta: cambia si la pieza se movió (el contorno de antes ya no sirve) · vuelve a ver qué la tapa
//   L.fuera()                                       // la parte se salió de la pantalla
// No lee la imagen de regreso ni calcula la silueta: dibuja lo que cae sobre la parte en una imagen chica, la engorda, la difumina y la pone.
// Va directo en WebGL: con three.js, cinco pasadas por cuadro quitaban 8 cuadros por segundo con el procesador frenado (2 ene 2027).
import * as THREE from "three";

const LADO = 320;      // lo más que mide esa imagen: el costo no crece con la pantalla ni con la cercanía
const CRECE = [8, 4], DIFUSO = [11, 5];      // azul y blanca, en px a 360: los de LUZ en ojos-y-manos.js
const TENUE = 0.6;      // lo tapado, contra lo que se ve
const MALLA = `#version 300 es
layout(location = 0) in vec3 p; uniform mat4 m; void main() { gl_Position = m * vec4(p, 1.); }`;
const PLANO = `#version 300 es
uniform vec2 cabe; out vec2 v; void main() { vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1); v = q * cabe; gl_Position = vec4(q * 2. - 1., 0., 1.); }`;
const F = `#version 300 es
precision highp float; in vec2 v; out vec4 c; uniform sampler2D de; `;
// verde: la parte entera. Rojo: lo que de ella no tapa nada
const BLANCO = `#version 300 es
precision mediump float; out vec4 c; void main() { c = vec4(1.); }`;
// engorda: rg azul y ba blanca; en cada par, lo que se ve y la parte entera
const ENGORDA = `${F}uniform vec2 r; void main() { c = texture(de, v).rgrg; for (int i = 0; i < 12; i++) { float a = float(i) * .5236; vec2 d = vec2(cos(a), sin(a)); c = max(c, vec4(max(texture(de, v + d * r.x).rg, texture(de, v + d * r.x * .55).rg), texture(de, v + d * r.y).rg)); } }`;
const DIFUMINA = `${F}uniform vec2 va, s; void main() { c = vec4(0.); vec4 n = vec4(0.); for (int i = -8; i <= 8; i++) { float x = float(i) * .34, y = x * s.x / s.y; vec4 w = vec2(exp(-.5 * x * x), exp(-.5 * y * y)).xxyy; c += w * texture(de, v + va * x * s.x); n += w; } c /= n; }`;
// las dos luces, una sobre otra, con el hueco de la parte. Lo que ya pone el contorno se descuenta: la suma de los dos no cambia mientras uno releva al otro
const PON = `${F}uniform sampler2D parte; uniform float t, tenue, aire, borde;
vec4 luz(float a, float b, float hueco) { a *= .85; b *= .8; return vec4(mix(vec3(.184, .498, .961) * a, vec3(.812, .902, 1.), b), 1. - (1. - a) * (1. - b)) * (1. - hueco); }
vec2 P(vec2 d) { return texture(parte, v + d).rg; }
void main() {
  vec4 g = texture(de, v); vec2 p = P(vec2(0.)), m = p, n = p * 2., c1 = p, c2 = p;
  for (int i = 0; i < 8; i++) { float a = float(i) * .7854; vec2 d = vec2(cos(a), sin(a)); if (aire > 0.) { m = max(m, P(d * aire)); c1 = max(c1, P(d * (aire - borde * .6))); c2 = max(c2, P(d * (aire + borde * .6))); } else n += P(d * borde); }
  m = aire > 0. ? (m + c1 + c2) / 3. : n * .1;
  vec4 ve = luz(g.r, g.b, m.r), toda = luz(g.g, g.a, m.g), atras = max(toda, vec4(.184, .498, .961, 1.) * .8 * max(p.g - p.r, 0.)) * tenue;
  float falta = max(atras.a - ve.a, 0.) / max(atras.a, .001); c = ve * (1. - t) / max(1. - ve.a * t, .001); c += atras * falta * (1. - c.a);
}`;
const se = (/** @type {any} */ o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };

/** @param {{ renderer: any, camara: any, lienzo: HTMLElement, escala: () => number }} o */
export function crearLuz3d({ renderer: R, camara, lienzo, escala }) {
  const gl = /** @type {WebGL2RenderingContext} */ (R.getContext());
  /** @type {any} */ let G = null;      // lo que vive en la tarjeta
  lienzo.addEventListener("webglcontextrestored", () => { G = null; deJunta = NaN; deSuya = NaN; clave = []; });
  function programa(/** @type {string} */ v, /** @type {string} */ f) {
    const p = /** @type {WebGLProgram} */ (gl.createProgram()); for (const [t, s] of /** @type {[number, string][]} */ ([[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]])) { const x = /** @type {WebGLShader} */ (gl.createShader(t)); gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(p, x); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error("luz-3d: " + gl.getProgramInfoLog(p));
    /** @type {any} */ const u = { p }; for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) - 1; i >= 0; i--) { const n = /** @type {WebGLActiveInfo} */ (gl.getActiveUniform(p, i)).name; u[n] = gl.getUniformLocation(p, n); } return u;
  }
  function imagen() {
    const x = gl.createTexture(), f = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, LADO, LADO);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, x, 0); return { x, f };
  }
  function malla() { const va = gl.createVertexArray(), b = gl.createBuffer(), i = gl.createBuffer(); gl.bindVertexArray(va); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, i); return { va, b, i, n: 0 }; }
  function prepara() {
    const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    for (const [formato, lugar] of [[gl.RGBA8, gl.COLOR_ATTACHMENT0], [gl.DEPTH_COMPONENT24, gl.DEPTH_ATTACHMENT]]) { const r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, Math.min(4, gl.getParameter(gl.MAX_SAMPLES)), formato, LADO, LADO); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, lugar, gl.RENDERBUFFER, r); }
    G = { f, T: [imagen(), imagen(), imagen()], nada: gl.createVertexArray(), tapa: malla(), suya: malla(), blanco: programa(MALLA, BLANCO), engorda: programa(PLANO, ENGORDA), difumina: programa(PLANO, DIFUMINA), pon: programa(PLANO, PON) };
  }

  let puesta = false, aire = 0, e = 1, ancho = 0, lejos = false, dentro = false, ultima = NaN, deJunta = NaN, deSuya = NaN, clave = /** @type {number[]} */ ([]);
  let todas = /** @type {any[]} */ ([]), suyas = /** @type {any[]} */ ([]);
  const v = new THREE.Vector4(), q = new THREE.Vector3(), M = new THREE.Matrix4(), recorte = new THREE.Matrix4();
  const suma = (/** @type {any[]} */ l, ver = true) => { let s = l.length, n = 1; for (const o of l) { n = n * 1.37 % 97; if (!ver || se(o)) for (const x of o.matrixWorld.elements) s += x * (n = n * 1.37 % 97); } return s; };
  /** varias mallas en una, ya en su lugar: un dibujo en lugar de cien @param {any} m @param {any[]} l */
  function junta(m, l) {
    l = l.filter((o) => o.geometry.attributes.position); const p = new Float32Array(3 * l.reduce((s, o) => s + o.geometry.attributes.position.count, 0)), idx = /** @type {number[]} */ ([]); let de = 0;
    for (const o of l) { const a = o.geometry.attributes.position, x = o.geometry.index; for (let i = 0; i < a.count; i++) q.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld).toArray(p, 3 * (de + i)); for (let i = 0, n = x ? x.count : a.count; i < n; i++) idx.push(de + (x ? x.getX(i) : i)); de += a.count; }
    gl.bindVertexArray(m.va); gl.bindBuffer(gl.ARRAY_BUFFER, m.b); gl.bufferData(gl.ARRAY_BUFFER, p, gl.STATIC_DRAW); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(idx), gl.STATIC_DRAW); m.n = idx.length;
  }
  /** @param {{ malla: any, suya: boolean }[]} mallas @param {number} [a] px entre la parte y su luz */
  function pon(mallas, a = 0) { puesta = true; aire = a; ancho = 0; lejos = false; clave = []; deSuya = NaN; todas = mallas.map((x) => x.malla); suyas = mallas.filter((x) => x.suya).map((x) => x.malla); alDia(); }
  /** cambia si algo de la pieza se movió o se escondió */
  function huella() { const s = suma(todas); if (s !== ultima) { ultima = s; clave = []; } return s; }
  /** lo que tapa. Se vuelve a juntar solo si la pieza cambió de pose, ya quieta */
  function alDia() { if (!puesta || gl.isContextLost()) return; const h = huella(); if (h === deJunta) return; deJunta = h; if (!G) prepara(); junta(G.tapa, todas.filter(se)); clave = []; R.resetState(); }

  /** dónde cae la parte, en px del lienzo @param {number} W @param {number} H */
  function caja(W, H) {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, junto = false; dentro = false;
    for (const o of suyas) {
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); const { min, max } = o.geometry.boundingBox; let a = 1e9, b = 1e9, c = -1e9, d = -1e9;
      for (let i = 0; i < 8; i++) {
        v.set(i & 1 ? max.x : min.x, i & 2 ? max.y : min.y, i & 4 ? max.z : min.z, 1).applyMatrix4(o.matrixWorld).applyMatrix4(M); if (v.w <= camara.near) { junto = true; continue; }
        const x = (v.x / v.w + 1) / 2 * W, y = (1 - v.y / v.w) / 2 * H; a = Math.min(a, x); c = Math.max(c, x); b = Math.min(b, y); d = Math.max(d, y);
      }
      if (c > 8 && a < W - 8 && d > 8 && b < H - 8) dentro = true; x0 = Math.min(x0, a); x1 = Math.max(x1, c); y0 = Math.min(y0, b); y1 = Math.max(y1, d);
    }
    return junto && x1 > x0 ? [0, 0, W, H] : [x0, y0, x1, y1];
  }
  /** @param {number} [t] */
  function dibuja(t = 0) {
    if (!puesta || gl.isContextLost()) return; const W = lienzo.clientWidth, H = lienzo.clientHeight; if (!W || !H) return; if (ancho !== W) { ancho = W; e = escala() || 1; }
    M.multiplyMatrices(camara.projectionMatrix, camara.matrixWorldInverse); const [a, b, c, d] = caja(W, H); lejos = !dentro; if (lejos) return;
    const margen = (aire + CRECE[0] + 2.4 * DIFUSO[0]) * e, x0 = Math.max(0, a - margen), y0 = Math.max(0, b - margen), w = Math.min(W, c + margen) - x0, h = Math.min(H, d + margen) - y0, k = Math.max(1.5, Math.max(w, h) / LADO), tw = Math.max(1, Math.round(w / k)), th = Math.max(1, Math.round(h / k));
    if (!G) alDia(); const s = suma(suyas, false); if (s !== deSuya) { deSuya = s; junta(G.suya, suyas); clave = []; }      // si la parte gira en la mano, su luz también
    gl.disable(gl.SCISSOR_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.STENCIL_TEST); gl.disable(gl.BLEND); gl.clearColor(0, 0, 0, 0);
    const usa = (/** @type {any} */ p, /** @type {any} */ x) => { gl.useProgram(p.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, x); gl.uniform1i(p.de, 0); gl.uniform2f(p.cabe, tw / LADO, th / LADO); };
    // quieta la vista, la imagen de hace un cuadro sirve
    const ya = [...M.elements, W, H, e]; if (ya.some((x, i) => x !== clave[i])) {
      clave = ya; recorte.set(W / w, 0, 0, (W - 2 * x0 - w) / w, 0, H / h, 0, (2 * y0 + h - H) / h, 0, 0, 1, 0, 0, 0, 0, 1).multiply(M);      // los mismos ojos, recortados a donde está la parte
      const pinta = (/** @type {any} */ m) => { gl.bindVertexArray(m.va); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_INT, 0); };
      gl.bindFramebuffer(gl.FRAMEBUFFER, G.f); gl.viewport(0, 0, tw, th); gl.colorMask(true, true, true, true); gl.depthMask(true); gl.clearDepth(1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.useProgram(G.blanco.p); gl.uniformMatrix4fv(G.blanco.m, false, recorte.elements); gl.disable(gl.DEPTH_TEST); gl.colorMask(false, true, false, false); pinta(G.suya);
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.colorMask(false, false, false, false); pinta(G.tapa); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-2, -2); gl.colorMask(true, false, false, false); pinta(G.suya);
      gl.disable(gl.POLYGON_OFFSET_FILL); gl.disable(gl.DEPTH_TEST); gl.colorMask(true, true, true, true); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, G.T[0].f); gl.blitFramebuffer(0, 0, LADO, LADO, 0, 0, LADO, LADO, gl.COLOR_BUFFER_BIT, gl.NEAREST);
      gl.bindVertexArray(G.nada); const paso = (/** @type {any} */ p, /** @type {number} */ de, /** @type {number} */ a2) => { gl.bindFramebuffer(gl.FRAMEBUFFER, G.T[a2].f); gl.clear(gl.COLOR_BUFFER_BIT); usa(p, G.T[de].x); };
      paso(G.engorda, 0, 1); gl.uniform2f(G.engorda.r, (aire + CRECE[0]) * e / k / LADO, (aire + CRECE[1]) * e / k / LADO); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      paso(G.difumina, 1, 2); gl.uniform2f(G.difumina.s, DIFUSO[0] * e / k, DIFUSO[1] * e / k); gl.uniform2f(G.difumina.va, 1 / LADO, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      paso(G.difumina, 2, 1); gl.uniform2f(G.difumina.va, 0, 1 / LADO); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    const p = gl.drawingBufferWidth / W, u = G.pon; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.disable(gl.DEPTH_TEST); gl.colorMask(true, true, true, true); gl.viewport(Math.round(x0 * p), Math.round((H - y0 - h) * p), Math.round(w * p), Math.round(h * p)); gl.bindVertexArray(G.nada);
    gl.enable(gl.BLEND); gl.blendEquation(gl.FUNC_ADD); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); usa(u, G.T[1].x); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, G.T[0].x); gl.uniform1i(u.parte, 1);
    gl.uniform1f(u.t, t); gl.uniform1f(u.tenue, TENUE); gl.uniform1f(u.aire, aire * e / k / LADO); gl.uniform1f(u.borde, 2.2 * e / k / LADO); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); R.resetState();
  }
  return { pon, dibuja, huella, alDia, fuera: () => lejos, puesta: () => puesta, quita() { puesta = false; todas = suyas = []; lejos = false; } };
}
