// La portada de un tema contada con su umbral: la frontera que la escena ya trae. No dibuja ningún borde (docs/interfaz.md, «El umbral»).
// FLAMA: pregunta, por qué no se prende el cerillo · protagonista, el cerillo adentro del cono · umbral, la pared azul del cono, que es donde arde el gas · la pregunta va sobre el tubo, que es lisa y ya estaba ahí ·
//        el dedo hace aire y la flama se ladea; el cerillo, el alfiler y el tubo no se mueven · se recuerda: un cerillo apagado en medio del fuego.
// Parte de una sola imagen de la escena de verdad (1 de ancho por 2 de alto, con el fondo del laboratorio cambiado por la sombra para que no se note su orilla) y la mueve en la tarjeta. Sin tarjeta, o con «menos movimiento», se queda la imagen quieta.
const BOCA = 0.74, FOCO = [0.5, 0.56], SOMBRA = [5, 10, 28].map((x) => x / 255);      // en partes de la imagen: la boca del tubo, y a dónde entra la mirada
const VERT = `#version 300 es
in vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }`, FRAG = `#version 300 es
precision highp float; uniform sampler2D I; uniform vec2 R, C, F; uniform vec3 N; uniform float A, B, T, Z, G; out vec4 sale;
float n(float x) { return sin(x) + .5 * sin(x * 2.3 + 1.7) + .25 * sin(x * 4.1 + .6); }
void main() {
  vec2 p = vec2(gl_FragCoord.x, R.y - gl_FragCoord.y), f = vec2((p.x - C.x) / A + .5, (p.y - C.y) / A / 2. + B);      // de la pantalla a la imagen
  f = F + (f - F) * exp(-2.1 * Z);                                                                                     // entrar es acercarse a un punto adentro del cono, siempre al mismo paso
  float s = smoothstep(B, .1, f.y); f.x -= smoothstep(.62, .18, f.y) * .012 * n(T * 3.1 + f.y * 17.) + G * .16 * s * s * (.4 + s);      // la punta ondea; con aire se ladea más mientras más arriba
  vec3 c = texture(I, f).rgb * (1. + .035 * n(T * 5.) * smoothstep(.85, .5, f.y));
  c = mix(N, c, smoothstep(0., .05, f.x) * smoothstep(1., .95, f.x) * smoothstep(0., .08, f.y));                         // la orilla de la imagen se pierde en la sombra
  c = mix(c, N, smoothstep(.6, 1., Z) * .45) + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 160.;      // el grano quita las rayas de lo oscuro
  sale = vec4(c, 1.);
}`;
/** foto: la imagen · ancha: matchMedia de pantalla ancha. Devuelve la capa, como crearToma, y además: mide(), toca(x, empieza), cruza(), pose(z, ladeo) para las pruebas y suelta() */
export function crearUmbral(foto, { quieto = false, clase = "capa", ancha = { matches: false } } = {}) {
  const c = document.createElement("div"), i = new Image(), l = document.createElement("canvas"), S = { z: 0, zm: 0, ang: 0, va: 0, t: 0 }; c.className = clase; i.alt = ""; c.append(i, l);
  const gl = l.getContext("webgl2", { antialias: false, alpha: false }), u = {}; let lista = false, vivo = false, reloj = 0, antes = 0, x0 = null, L = { an: 1, cx: 0, cy: 0 };
  if (gl) {
    const P = gl.createProgram(); for (const [q, t] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) { const s = gl.createShader(q); gl.shaderSource(s, t); gl.compileShader(s); gl.attachShader(P, s); }
    gl.bindAttribLocation(P, 0, "a"); gl.linkProgram(P); gl.useProgram(P); for (const k of ["R", "C", "F", "N", "A", "B", "T", "Z", "G"]) u[k] = gl.getUniformLocation(P, k);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    i.onload = () => {
      if (gl.isContextLost() || !gl.getProgramParameter(P, gl.LINK_STATUS)) return; gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, i); gl.generateMipmap(gl.TEXTURE_2D);
      for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
      gl.uniform2f(u.F, ...FOCO); gl.uniform3f(u.N, ...SOMBRA); gl.uniform1f(u.B, BOCA); lista = true; pinta(); l.className = "va";
    };
  }
  i.src = foto;
  function pinta() {
    if (!lista || !c.clientWidth) return; const d = Math.min(devicePixelRatio || 1, 2), w = Math.round(c.clientWidth * d), h = Math.round(c.clientHeight * d); if (l.width !== w || l.height !== h) { l.width = w; l.height = h; }
    gl.viewport(0, 0, w, h); gl.uniform2f(u.R, w, h); gl.uniform2f(u.C, L.cx * d, L.cy * d); gl.uniform1f(u.A, L.an * d); gl.uniform1f(u.T, S.t); gl.uniform1f(u.Z, S.z); gl.uniform1f(u.G, S.ang); gl.drawArrays(gl.TRIANGLES, 0, 3); c.dibujos = (c.dibujos || 0) + 1;
  }
  const pide = (f) => (window.__ritmo ? window.__ritmo.adorno(f) : requestAnimationFrame(f));      // 30 por segundo, como los demás adornos
  function cuadro(ms) {
    const dt = Math.min((ms - antes) / 1000, 0.05); antes = ms; if (!quieto) { S.t += dt; S.va += (-60 * S.ang - 5 * S.va) * dt; S.ang += S.va * dt; }
    S.z = quieto || Math.abs(S.zm - S.z) < 0.004 ? S.zm : S.z + (S.zm - S.z) * Math.min(1, dt * 3.2); pinta(); reloj = (vivo && !quieto) || S.z !== S.zm ? pide(cuadro) : 0;
  }
  const entra = (si) => c.classList.toggle("entra", si);      // al entrar ya no hay texto: sus sombras se quitan
  const corre = () => { if (!reloj) { antes = performance.now(); reloj = pide(cuadro); } };
  return Object.assign(c, {
    /** en celular la boca del tubo va a media pantalla, y abajo cabe la pregunta. En pantalla ancha la flama se va a la derecha */
    mide() { const W = c.clientWidth, H = c.clientHeight, an = ancha.matches ? H * 0.5 : Math.min(W * 0.82, H * 0.409); L = { an, cx: W * (ancha.matches ? 0.68 : 0.5), cy: H * (ancha.matches ? 0.74 : 0.5) }; i.style.cssText = `inset:auto;width:${an}px;height:${an * 2}px;left:${L.cx - an / 2}px;top:${L.cy - an * 2 * BOCA}px`; pinta(); },
    anda() { vivo = true; S.zm = 0; entra(false); corre(); }, para() { vivo = false; },
    toca(x, empieza) { if (quieto || S.zm) return; if (empieza) S.va += x < L.cx ? 1.5 : -1.5; else if (x0 != null) S.va = Math.max(-5, Math.min(5, S.va + (x - x0) * 0.035)); x0 = x; },
    cruza() { S.zm = 1; entra(true); corre(); return true; },
    pose(z, ladeo = 0) { cancelAnimationFrame(reloj); reloj = 1; Object.assign(S, { z, zm: z, ang: ladeo, va: 0 }); entra(z > 0); pinta(); },
    suelta() { cancelAnimationFrame(reloj); reloj = 1; lista = false; gl?.getExtension("WEBGL_lose_context")?.loseContext(); },
  });
}
