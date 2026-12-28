// La mesa lila y el cuarto borroso detrás del microscopio (28 dic). Va en un lienzo propio, debajo del velo de la frase y del instrumento, que se dibuja sobre transparente:
// así no toca la pintura ni la tinta de las piezas, y el velo aclara el cuarto sin aclarar el microscopio. Es un solo rectángulo: cada punto pregunta si su rayo cae en la mesa o en el cuarto.
// El cuarto es una imagen que rodea al alumno (cuarto.webp, la hace modelos/microscopio/fuentes/cuarto.mjs). La sombra larga la sigue poniendo kit/sombra.js; aquí va la del pie, pegada a cada cosa.
import * as THREE from "three";

const SALA = { a: [-4.6, -0.8, -5], b: [5.05, 2.35, 2.6] }, CENTRO = [0, 0.35, 0.45];      // las mismas de cuarto.mjs
const PIES = 5, MESA = { x: 1.9, atras: -0.33, frente: 1.1 };
const VS = `attribute vec2 p; varying vec2 vP; void main() { vP = p; gl_Position = vec4(p, 0.0, 1.0); }`;
const FS = `precision highp float; varying vec2 vP; uniform mat4 uInv; uniform vec3 uOjo; uniform sampler2D uCuarto; uniform float uHay, uPiso, uPx; uniform vec4 uPie[${PIES}]; uniform float uAlto[${PIES}];
const vec3 A = vec3(${SALA.a.map((n) => n.toFixed(3))}), B = vec3(${SALA.b.map((n) => n.toFixed(3))}), C = vec3(${CENTRO.map((n) => n.toFixed(3))});
float azar(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float nube(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(azar(i), azar(i + vec2(1.0, 0.0)), f.x), mix(azar(i + vec2(0.0, 1.0)), azar(i + 1.0), f.x), f.y); }
// chispas del laminado: pocas, chicas y más claras que la mesa; de lejos se funden
float chispa(vec2 q, float lado, float px) { vec2 g = q / lado, i = floor(g); float h = azar(i); vec2 c = i + 0.5 + 0.34 * (vec2(azar(i + 7.1), azar(i + 3.7)) * 2.0 - 1.0); vec2 d = (g - c) * vec2(1.0, 1.0 + h); float r = 0.045 + 0.06 * azar(i + 1.9), s = px / lado; return step(0.72, h) * (1.0 - smoothstep(r - s, r + s, length(d))) * min(1.0, r * 1.6 / s); }
vec3 cuarto(vec3 d) {      // el rayo llega a una pared de verdad: al mover la cabeza, el fondo se recorre como debe
  vec3 t = max((A - uOjo) / d, (B - uOjo) / d); vec3 q = normalize(uOjo + d * min(t.x, min(t.y, t.z)) - C);
  return texture2D(uCuarto, vec2(atan(q.x, -q.z) / 6.2831853 + 0.5, 0.5 - asin(clamp(q.y, -1.0, 1.0)) / 3.1415927)).rgb;
}
void main() {
  vec4 l = uInv * vec4(vP, 1.0, 1.0); vec3 d = normalize(l.xyz / l.w - uOjo); vec3 c = mix(mix(vec3(0.60, 0.64, 0.68), vec3(0.76, 0.78, 0.82), smoothstep(-0.2, 0.5, d.y)), cuarto(d), uHay);
  float t = (uPiso - uOjo.y) / d.y;
  if (d.y < -0.001 && t > 0.0) {
    vec2 q = uOjo.xz + d.xz * t; float px = t * uPx;
    float dentro = smoothstep(-0.006, 0.006, q.y - (${MESA.atras.toFixed(3)})) * smoothstep(-0.006, 0.006, ${MESA.x.toFixed(2)} - abs(q.x)) * smoothstep(-0.006, 0.006, ${MESA.frente.toFixed(2)} - q.y);
    if (dentro > 0.0) {
      vec3 m = mix(vec3(0.678, 0.647, 0.835), vec3(0.796, 0.757, 0.898), smoothstep(-0.42, 0.46, q.x + 0.16 * (nube(q * 3.1) - 0.5) - 0.12 * q.y));      // la luz entra por la derecha
      m *= 0.985 + 0.03 * nube(q * 38.0);
      m = mix(m, vec3(0.93, 0.91, 0.98), 0.30 * chispa(q, 0.034, px)); m = mix(m, vec3(0.90, 0.80, 0.90), 0.24 * chispa(q + 4.3, 0.051, px)); m = mix(m, vec3(0.60, 0.57, 0.77), 0.20 * chispa(q + 9.7, 0.043, px));
      float s = 1.0; for (int i = 0; i < ${PIES}; i++) { vec4 k = uPie[i]; vec2 e = abs(q - k.xy) - k.zw; float r = length(max(e, 0.0)), h = max(uAlto[i], 0.004); s *= 1.0 - step(0.0001, uAlto[i]) * (0.34 * exp(-r / (h * 0.16)) + 0.17 * exp(-r / (h * 0.75))); }
      m = mix(m * vec3(0.52, 0.50, 0.62), m, s);
      c = mix(c, m, dentro);
    }
  }
  gl_FragColor = vec4(c, 1.0);
}`;

/** @param {{ lienzo: HTMLElement, camara: any, piso?: number, cambio: () => void, nitido: () => number }} op  lienzo: el del instrumento · nitido: puntos de imagen por punto de pantalla */
export function crearMesa({ lienzo, camara, piso = 0, cambio, nitido }) {
  const c = document.createElement("canvas"); c.id = "mesa"; c.setAttribute("aria-hidden", "true"); /** @type {HTMLElement} */ (lienzo.parentElement).prepend(c);
  const gl = /** @type {WebGLRenderingContext | null} */ (c.getContext("webgl", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "low-power" }));
  const M = { nodo: c, activa: !!gl, dibujos: 0, lista: Promise.resolve(false), cuadro: () => false, pies: (/** @type {any[]} */ _) => {} }; if (!gl) return M;
  const inv = new THREE.Matrix4(), pie = new Float32Array(PIES * 4), alto = new Float32Array(PIES); let P = /** @type {WebGLProgram | null} */ (null), T = /** @type {WebGLTexture | null} */ (null), U = /** @type {Record<string, WebGLUniformLocation | null>} */ ({}), img = /** @type {any} */ (null), hay = 0, desde = 0, vista = "";
  function arma() {
    const hace = (/** @type {number} */ q, /** @type {string} */ s) => { const o = /** @type {WebGLShader} */ (gl.createShader(q)); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(`mesa: ${gl.getShaderInfoLog(o)}`); return o; };
    P = /** @type {WebGLProgram} */ (gl.createProgram()); gl.attachShader(P, hace(gl.VERTEX_SHADER, VS)); gl.attachShader(P, hace(gl.FRAGMENT_SHADER, FS)); gl.bindAttribLocation(P, 0, "p"); gl.linkProgram(P); gl.useProgram(P);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    U = Object.fromEntries(["uInv", "uOjo", "uCuarto", "uHay", "uPiso", "uPie", "uAlto", "uPx"].map((n) => [n, gl.getUniformLocation(/** @type {WebGLProgram} */ (P), n)])); if (img) sube();
  }
  function sube() {
    T = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, T); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.REPEAT], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  }
  M.lista = new Promise((ok) => { const i = new Image(); i.decoding = "async"; i.onload = () => { img = i; sube(); desde = performance.now(); vista = ""; cambio(); ok(true); }; i.onerror = () => ok(false); i.src = new URL("cuarto.webp", document.baseURI).href; });
  c.addEventListener("webglcontextlost", (e) => e.preventDefault()); c.addEventListener("webglcontextrestored", () => { arma(); vista = ""; cambio(); });
  /** lo que está parado en la mesa: su huella y qué tan alto es @param {{ x: number, z: number, ancho: number, fondo: number, alto: number }[]} l */
  M.pies = (l) => { alto.fill(0); l.slice(0, PIES).forEach((q, i) => { pie.set([q.x, q.z, q.ancho / 2, q.fondo / 2], i * 4); alto[i] = q.alto; }); vista = ""; };
  /** se dibuja solo si la vista cambió; dice si todavía falta (el cuarto entra en 0.4 s, nunca de golpe) */
  M.cuadro = () => {
    if (gl.isContextLost()) return false; const f = nitido(), w = Math.max(1, Math.round(lienzo.clientWidth * f)), h = Math.max(1, Math.round(lienzo.clientHeight * f)); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; vista = ""; }
    if (img && hay < 1) { hay = Math.min(1, (performance.now() - desde) / 400); vista = ""; }
    camara.updateMatrixWorld(); inv.multiplyMatrices(camara.matrixWorld, camara.projectionMatrixInverse); const v = inv.elements.map((/** @type {number} */ n) => n.toFixed(6)).join(); if (v === vista) return false; vista = v; M.dibujos++;
    gl.viewport(0, 0, w, h); gl.uniformMatrix4fv(U.uInv, false, inv.elements); const o = camara.matrixWorld.elements; gl.uniform3f(U.uOjo, o[12], o[13], o[14]); gl.uniform1f(U.uHay, hay); gl.uniform1f(U.uPiso, piso); gl.uniform1f(U.uPx, (2 * Math.tan(THREE.MathUtils.degToRad(camara.fov / 2))) / h); gl.uniform4fv(U.uPie, pie); gl.uniform1fv(U.uAlto, alto); gl.drawArrays(gl.TRIANGLES, 0, 3);
    return hay < 1 && !!img;
  };
  arma(); return M;
}
