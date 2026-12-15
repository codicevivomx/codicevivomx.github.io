// relieve.js — efecto 3D de la parada 2: dos imágenes (cuadro inicial y final del recorrido) con su mapa de
// profundidad. La imagen se mueve con el dedo, el mouse o al inclinar el cel (lo cercano se mueve más que lo lejano),
// y «progreso» lleva de la primera a la segunda. WebGL 1, sin dependencias; si no hay WebGL devuelve null y la
// página se queda con su respaldo de dos imágenes.
const VERTICES = `attribute vec2 p; varying vec2 v; void main() { v = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }`;
const PIXELES = `precision mediump float;
varying vec2 v;
uniform sampler2D A, PA, B, PB;
uniform vec2 ver;      // parte de la imagen de 16:9 que cabe en el lienzo (recorte centrado)
uniform vec2 mov;      // -1..1: dedo, mouse o inclinación
uniform vec2 foco;     // hacia dónde se acerca la primera imagen (el templo)
uniform float t;       // 0 = cuadro inicial, 1 = cuadro final
void main() {
  vec2 uv = (v - .5) * ver / 1.05 + .5;                 // 5 % de margen para que el movimiento no enseñe la orilla
  // primera imagen: se acerca al templo
  float za = 1. + 5.5 * t * t;
  vec2 ca = mix(vec2(.5), foco, smoothstep(0., .55, t));
  vec2 ua = ca + (uv - .5) / za;
  float da = texture2D(PA, ua).r;
  ua += mov * (da - .45) * .035 / za;
  // segunda imagen: termina de bajar (lo cercano sube más) y se asienta
  float q = 1. - t;
  vec2 ub = .5 + (uv - .5) / (1. + .22 * q);
  float db = sqrt(texture2D(PB, ub).r);
  ub.y -= q * .10 * db;
  ub += mov * (db - .3) * .03;
  vec4 a = texture2D(A, clamp(ua, 0., 1.)), b = texture2D(B, clamp(ub, 0., 1.));
  gl_FragColor = mix(a, b, smoothstep(.45, .8, t));
}`;

const carga = (src) => new Promise((ok, mal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => mal(new Error("no cargó " + src)); i.src = src; });

export async function crearRelieve(escenario, { a, b, profA, profB, foco, quieto }) {
  const lienzo = document.createElement("canvas");
  const gl = lienzo.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
  if (!gl) return null;
  const sombra = (tipo, codigo) => { const s = gl.createShader(tipo); gl.shaderSource(s, codigo); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sombra(gl.VERTEX_SHADER, VERTICES)); gl.attachShader(prog, sombra(gl.FRAGMENT_SHADER, PIXELES));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const lugar = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(lugar); gl.vertexAttribPointer(lugar, 2, gl.FLOAT, false, 0, 0);

  const imagenes = await Promise.all([a, profA, b, profB].map(carga));
  ["A", "PA", "B", "PB"].forEach((nombre, i) => {
    gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imagenes[i]);
    for (const [k, val] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, val);
    gl.uniform1i(gl.getUniformLocation(prog, nombre), i);
  });
  const U = Object.fromEntries(["ver", "mov", "foco", "t"].map((n) => [n, gl.getUniformLocation(prog, n)]));
  gl.uniform2f(U.foco, foco[0], foco[1]);

  let t = 0, visible = false, cuadro = 0, ultimoToque = -1e9;
  const meta = [0, 0], mov = [0, 0];
  function medir() {
    const r = escenario.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    const w = Math.max(2, Math.round(r.width * dpr)), h = Math.max(2, Math.round(r.height * dpr));
    if (lienzo.width !== w || lienzo.height !== h) { lienzo.width = w; lienzo.height = h; gl.viewport(0, 0, w, h); }
    const forma = w / h, imagen = 16 / 9;
    gl.uniform2f(U.ver, Math.min(1, forma / imagen), Math.min(1, imagen / forma));
  }
  function dibuja() { gl.uniform2f(U.mov, mov[0], mov[1]); gl.uniform1f(U.t, t); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); escenario.dataset.cuadros = String(+(escenario.dataset.cuadros || 0) + 1); }
  function ciclo(ahora) {
    cuadro = 0;
    if (!visible) return;
    if (!quieto && ahora - ultimoToque > 2500) { meta[0] = Math.sin(ahora / 2300) * .55; meta[1] = Math.cos(ahora / 3100) * .3; }   // mecer suave si nadie la mueve
    mov[0] += (meta[0] - mov[0]) * .09; mov[1] += (meta[1] - mov[1]) * .09;
    dibuja();
    if (!quieto || Math.abs(meta[0] - mov[0]) + Math.abs(meta[1] - mov[1]) > .002) pide();
  }
  const pide = () => { if (!cuadro && visible) cuadro = requestAnimationFrame(ciclo); };

  // dedo o mouse: la posición sobre la imagen
  const apunta = (ev) => { const r = escenario.getBoundingClientRect(); meta[0] = ((ev.clientX - r.left) / r.width - .5) * 2; meta[1] = ((ev.clientY - r.top) / r.height - .5) * 2; ultimoToque = performance.now(); pide(); };
  escenario.addEventListener("pointermove", apunta);
  escenario.addEventListener("pointerdown", (ev) => {
    apunta(ev);
    // iPhone pide permiso para leer la inclinación, y solo dentro de un toque
    const D = window.DeviceOrientationEvent;
    if (D && typeof D.requestPermission === "function" && !crearRelieve.pedido) { crearRelieve.pedido = true; D.requestPermission().catch(() => {}); }
  });
  // inclinar el cel
  let base = null;
  addEventListener("deviceorientation", (ev) => {
    if (ev.gamma == null || ev.beta == null || !visible) return;
    if (!base) base = [ev.gamma, ev.beta];
    meta[0] = Math.max(-1, Math.min(1, (ev.gamma - base[0]) / 18)); meta[1] = Math.max(-1, Math.min(1, (ev.beta - base[1]) / 18));
    ultimoToque = performance.now(); pide();
  });
  new IntersectionObserver((e) => { visible = e[e.length - 1].isIntersecting; if (visible) { medir(); pide(); } }).observe(escenario);
  new ResizeObserver(() => { medir(); if (visible) pide(); else dibuja(); }).observe(escenario);
  lienzo.addEventListener("webglcontextlost", (ev) => { ev.preventDefault(); visible = false; });

  escenario.prepend(lienzo);
  medir(); dibuja();
  return { progreso(valor) { t = valor; if (visible) pide(); else dibuja(); } };
}
