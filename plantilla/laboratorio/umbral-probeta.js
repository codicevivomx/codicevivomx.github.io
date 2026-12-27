// La portada de Probeta contada con su umbral: la superficie del agua. No dibuja ningún borde (docs/interfaz.md, «El umbral»).
// PROBETA: pregunta, cuánto espacio ocupa esta piedra · protagonista, la piedra colgada a un dedo del agua · umbral, el agua, vista desde arriba como un círculo · la pregunta va a la izquierda, abajo del agua, junto a la escala ·
//          el dedo gira la piedra sobre su hilo y al soltarla se destuerce: está chueca por todos lados, con una regla no se puede · se recuerda: una piedra a punto de tocar el agua.
// Todo está grabado de la escena de verdad (tomas/graba-probeta-umbral.mjs): aquí no se calcula agua ni vidrio. La piedra son 24 vistas y la orilla de cada una; entre una y otra se tuercen por su redondez y la orilla pasa de una a otra, para que no se vean dos encimadas.
// Quieta no dibuja nada. Entrar son dos videos: la vista baja hasta la altura del agua y espera ahí; cuando la práctica ya está lista, la piedra sube y la cámara llega a donde la práctica abre. Los mueve el navegador: aunque la página se ocupe, no se traban.
// Medidas en partes del alto de la pantalla. foto y video: ancho entre alto, y en qué parte del ancho va el tubo · x y nivel: dónde va el tubo en la portada y a la altura del agua, en partes del ancho · fin: en el último cuadro, a qué altura queda el agua y cuánto mide un centímetro (LLEGA, en el grabador)
const FORMA = { v: { foto: [1536 / 1920, 920 / 1536], video: [1088 / 1920, 612 / 1088], x: 310 / 433, nivel: 0.5, fin: [0.895, 28 / 872] }, h: { foto: [2400 / 1080, 1560 / 2400], video: [1920 / 1080, 1120 / 1920], x: 0.66, nivel: 0.595, fin: [0.863, 42 / 872] } };
const K = 72 / 872, VISTAS = 24, VUELTA = Math.PI * 2, BAJA = 1500, LLEGA = 1000;      // K: un centímetro · BAJA y LLEGA: lo que duran los videos
const VERT = `#version 300 es
in vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }`, FRAG = `#version 300 es
precision highp float; uniform sampler2D I, S, O; uniform vec2 R, F; uniform float X, G; out vec4 sale;
const float K = ${K.toFixed(6)}, PASO = ${(VUELTA / VISTAS).toFixed(6)};
// el tamaño de la textura se dice a mano: donde se brinca de un punto a otro, la tarjeta lo adivinaba mal y salían rayitas
vec3 celda(vec2 u, float n) { return textureGrad(S, (vec2(mod(n, 5.), floor(n / 5.)) + clamp(u, .005, .995)) / 5., vec2(1. / R.y, 0.), vec2(0., .5454 / R.y)).rgb; }
vec2 orilla(float n, float y) { vec2 o = texture(O, vec2((mod(n, ${VISTAS}.) + .5) / ${VISTAS}., y)).rg * .5; return vec2(o.y - o.x, o.y + o.x) * .5; }      // centro y medio ancho de la piedra en esa altura, en anchos de la celda
vec4 vista(float y, float r, float f, float n, float d) {      // el punto que está a f de la redondez, buscado en la vista n, d radianes más allá; lo de enfrente se ve más abajo porque se mira desde arriba
  float g = clamp(f + d, -1.5, 1.5); y += .169 * r * (cos(g) - cos(f)); vec2 o = orilla(n, y); return vec4(celda(vec2(.5 + o.x + (o.y - .004) * sin(g), y), mod(n, ${VISTAS}.)), max(cos(f + d), .02));
}
void main() {
  vec2 q = vec2(gl_FragCoord.x - X, R.y - gl_FragCoord.y) / R.y, u = vec2(q.x / .2 + .5, (q.y - .104167) / .366667); float g = mod(-G, ${VUELTA.toFixed(6)}), n = floor(g / PASO), t = g / PASO - n;
  vec2 h = q; if (abs(q.x) < .005 && q.y < .115) h.y += mod(g * .05, .15708) * K;                       // el hilo: girarlo es correr su trenza
  vec3 c = textureGrad(I, vec2(h.x / F.x + F.y, h.y), vec2(1. / F.x / R.y, 0.), vec2(0., 1. / R.y)).rgb, s = celda(u, ${VISTAS}.);
  vec2 o = mix(orilla(n, u.y), orilla(n + 1., u.y), t); float x = u.x - .5 - o.x;
  if (o.y > .003) { float f = asin(clamp(x / o.y, -1., 1.)); vec4 a = vista(u.y, o.y, f, n, t * PASO), b = vista(u.y, o.y, f, n + 1., (t - 1.) * PASO); a.a *= 1. - t; b.a *= t; s = mix(s, (a.rgb * a.a + b.rgb * b.a) / (a.a + b.a), clamp(.5 - (abs(x) - o.y) * .2 * R.y, 0., 1.)); }
  float m = smoothstep(.1, .096, abs(q.x)) * smoothstep(.1055, .1085, q.y) * smoothstep(.4695, .4665, q.y); sale = vec4(mix(c, s, m), 1.);
}`;
/** ruta: la de sus archivos, sin «-v» ni «-h» · ancha: matchMedia de pantalla ancha. Devuelve la capa, como crearUmbral, y además aterriza({ x, y, k }): a dónde va el agua y cuánto mide un centímetro en la práctica */
export function crearUmbralProbeta(ruta, { quieto = false, clase = "capa", ancha = { matches: false } } = {}) {
  const o = ancha.matches ? "h" : "v", Q = FORMA[o], c = document.createElement("div"), i = new Image(), orilla = new Image(), l = document.createElement("canvas"), S = { ang: 0, va: 0, entra: false }; c.className = clase; i.alt = ""; c.append(i); i.src = `${ruta}-${o}.webp`;
  const gl = quieto ? null : l.getContext("webgl2", { antialias: false, alpha: false }), u = {}, piedra = new Image(); let lista = false, reloj = 0, antes = 0, tomada = null, enElAgua = null, baja = null, llega = null, alAgua = null, yaBajo = null, limpia = null, W = 1, H = 1;
  const video = (que) => { const v = document.createElement("video"); v.muted = v.playsInline = true; v.preload = "auto"; v.setAttribute("aria-hidden", "true"); v.dataset.que = que; v.src = `${ruta}-${que}-${o}.mp4`; c.append(v); ponVideo(v); return v; };
  // si el video no alcanza a cubrir de lado a lado, esa orilla se difumina
  const ponVideo = (v) => { const an = Q.video[0] * H, a = Q.video[1] * an, izq = Math.max(Q.x, Q.nivel) * W - a > 1, der = Math.min(Q.x, Q.nivel) * W - a + an < W - 1; v.style.cssText = `inset:0 auto auto 0;width:${an}px;height:${H}px;${izq || der ? `mask:linear-gradient(90deg,${izq ? "#0000" : "#000"},#000 5% 95%,${der ? "#0000" : "#000"});` : ""}transform-origin:${Q.video[1] * 100}% ${Q.fin[0] * 100}%;translate:${(v.dataset.que === "llega" ? Q.nivel : Q.x) * W - a}px`; };
  if (gl) {
    c.append(l); const P = gl.createProgram(); for (const [q, t] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) { const s = gl.createShader(q); gl.shaderSource(s, t); gl.compileShader(s); gl.attachShader(P, s); }
    gl.bindAttribLocation(P, 0, "a"); gl.linkProgram(P);
    const sube = (n, img, chicas = true) => { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); if (chicas) gl.generateMipmap(gl.TEXTURE_2D); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, chicas ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); };
    piedra.src = ruta + "-piedra.webp"; orilla.src = ruta + "-orilla.png"; Promise.all([i, piedra, orilla].map((x) => x.decode())).then(() => {
      if (!c.isConnected || gl.isContextLost() || !gl.getProgramParameter(P, gl.LINK_STATUS)) return; gl.useProgram(P); for (const k of ["I", "S", "O", "R", "F", "X", "G"]) u[k] = gl.getUniformLocation(P, k);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      sube(0, i); sube(1, piedra); sube(2, orilla, false); [u.I, u.S, u.O].forEach((q, n) => gl.uniform1i(q, n)); gl.uniform2f(u.F, ...Q.foto); lista = true; pinta(); l.className = "va"; baja = video("baja");
    }).catch(() => {});      // sin las vistas se queda la imagen quieta y entrar es un fundido
  }
  function pinta() {
    if (!lista || !c.clientWidth) return; const d = Math.min(devicePixelRatio || 1, 2), w = Math.round(W * d), h = Math.round(H * d); if (l.width !== w || l.height !== h) { l.width = w; l.height = h; }
    gl.viewport(0, 0, w, h); gl.uniform2f(u.R, w, h); gl.uniform1f(u.X, Q.x * w); gl.uniform1f(u.G, S.ang); gl.drawArrays(gl.TRIANGLES, 0, 3); c.dibujos = (c.dibujos || 0) + 1;
  }
  const corre = () => { if (!reloj && lista) reloj = requestAnimationFrame(cuadro); }, cm = () => K * H;
  function cuadro(ms) {
    const dt = antes ? Math.max(0, Math.min((ms - antes) / 1000, 0.05)) : 1 / 60; antes = ms; reloj = 0;
    if (tomada) { const a = S.ang; S.ang += (tomada.meta - S.ang) * (1 - Math.exp(-dt * 30)); S.va += ((S.ang - a) / Math.max(dt, 0.004) - S.va) * 0.35; }
    else for (let n = 0; n < 4; n++) { const [w, z] = S.entra ? [16, 1] : [2.5, 0.32], h = dt / 4; S.va += (-w * w * S.ang - 2 * z * w * S.va) * h; S.ang += S.va * h; }      // el hilo se destuerce, se pasa un poco y se calma; si ya va a entrar, de prisa y sin pasarse
    if (!tomada && Math.abs(S.ang) < 0.003 && Math.abs(S.va) < 0.02) { S.ang = S.va = antes = 0; pinta(); alAgua?.(); return; }      // quieta: deja de dibujar
    pinta(); if (c.isConnected) corre();
  }
  const suelta1 = () => { if (!tomada) return; tomada = null; S.va = Math.max(-9, Math.min(9, S.va)); corre(); };
  c.addEventListener("pointerdown", (e) => { if (!lista || S.entra || !e.isPrimary || e.button) return; tomada = { x: e.clientX, ang: S.ang, meta: S.ang }; c.setPointerCapture(e.pointerId); corre(); });
  c.addEventListener("pointermove", (e) => { if (tomada) tomada.meta = tomada.ang + (e.clientX - tomada.x) / cm(); else if (e.pointerType === "mouse") { const r = c.getBoundingClientRect(); c.style.cursor = lista && Math.hypot(e.clientX - r.left - Q.x * W, (e.clientY - r.top - 0.288 * H) / 1.9) < 1.1 * cm() ? "grab" : ""; } });
  for (const q of ["pointerup", "pointercancel"]) c.addEventListener(q, suelta1);
  const quita = (...L) => L.forEach((x) => x?.getAnimations().forEach((a) => a.cancel()));
  /** se arrepintió a medio camino: el video se desvanece sobre la portada quieta, sin corte */
  const vuelve = () => {
    const v = baja, u = llega; S.entra = false; alAgua = null; yaBajo?.(); c.classList.remove("entra"); quita(i, l);
    limpia = () => { limpia = null; quita(v); v.pause(); v.className = ""; v.currentTime = 0; u?.remove(); }; if (!v.className) return limpia();
    v.pause(); u?.pause(); if (u?.className) u.animate({ opacity: [1, 0] }, { duration: 350, fill: "forwards" }); v.animate({ opacity: [1, 0] }, { duration: 350, fill: "forwards" }).onfinish = () => limpia?.();
  };
  return Object.assign(c, {
    /** la imagen y los videos llenan el alto, con el tubo en su lugar */
    mide() { W = c.clientWidth || 1; H = c.clientHeight || 1; const an = Q.foto[0] * H; i.style.cssText = `inset:0 auto auto 0;width:${an}px;height:${H}px;translate:${Q.x * W - Q.foto[1] * an}px`; for (const v of [baja, llega]) if (v) ponVideo(v); pinta(); },
    anda() { if (S.entra) vuelve(); pinta(); }, para() { if (!S.entra) { tomada = null; cancelAnimationFrame(reloj); reloj = antes = 0; S.ang = S.va = 0; pinta(); } },
    toca() {},      // aquí el dedo gira la piedra: no cambia de tema
    /** baja hasta la altura del agua y espera. Sin videos (o con «menos movimiento») dice que no, y la práctica entra con un fundido */
    cruza() {
      limpia?.(); if (!lista || !baja || baja.error) return false; S.entra = true; tomada = null; S.ang -= VUELTA * Math.round(S.ang / VUELTA); c.classList.add("entra"); c.style.cursor = ""; llega = video("llega");
      enElAgua = new Promise((r) => { yaBajo = r; alAgua = () => { alAgua = null; const v = baja, fin = () => { clearTimeout(tope); r(); }, tope = setTimeout(fin, BAJA + 1500); v.onended = fin; v.play().then(() => { v.className = "va"; v.animate({ transform: ["none", `translateX(${(Q.nivel - Q.x) * W}px)`] }, { duration: BAJA, easing: "cubic-bezier(.65,0,.35,1)", fill: "forwards" }); for (const q of [i, l]) q.animate({ opacity: [1, 0] }, { duration: BAJA, fill: "forwards" }); }, fin); }; }); corre(); return true;      // lo quieto se va por debajo: si no, se asomaba en las orillas del video
    },
    /** la práctica ya está lista: la piedra sube y la cámara llega a donde ella abre */
    async aterriza({ x, y, k }) {
      const mio = enElAgua; await mio; const v = llega; if (!S.entra || !v || mio !== enElAgua) return; const r0 = c.getBoundingClientRect(), quien = v.animate({ transform: ["none", `translate(${x - r0.left - Q.nivel * W}px, ${y - r0.top - Q.fin[0] * H}px) scale(${k / (Q.fin[1] * H)})`] }, { duration: LLEGA, easing: "cubic-bezier(.5,0,.25,1)", fill: "forwards" }); quien.pause();
      await new Promise((r) => { const tope = setTimeout(r, LLEGA + 1500); v.onended = () => { clearTimeout(tope); r(); }; v.play().then(() => { v.className = "va"; quien.play(); }, r); });
    },
    /** para las pruebas: la piedra girada y quieta */
    pose(ang) { cancelAnimationFrame(reloj); reloj = 1; S.ang = ang; S.va = 0; pinta(); }, estado: () => ({ giro: S.ang, trabaja: !!reloj }),
    suelta() { cancelAnimationFrame(reloj); reloj = 1; lista = false; quita(...c.querySelectorAll("video")); gl?.getExtension("WEBGL_lose_context")?.loseContext(); },
  });
}
