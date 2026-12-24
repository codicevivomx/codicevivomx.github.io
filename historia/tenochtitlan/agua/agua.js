// agua.js — agua con física: olas de viento, reflejo de Fresnel y color por profundidad y sedimento. Sin librerías.
// Los datos de cada lugar están en lugares.json; las constantes que ya tiene el kit Ollin, en constantes.json (constantes.mjs las trae).
// Cómo se usa: LEEME.md. Los sombreadores son olas.frag (tres losas de pendientes) y agua.glsl (la superficie).
const TAU = 2 * Math.PI, G = Math.PI / 180;
export const LOSAS = [23.7, 5.3, 1.27], GIROS = [0, 37 * G, -21 * G], POR_LOSA = 24;       // metros por losa y cuánto se gira cada una: así no se nota que repiten

/** Cuánto refleja el agua (0 a 1) según el coseno del ángulo con la vertical. Fresnel exacto, luz sin polarizar. */
export function fresnel(cosi, n) {
  const c = Math.min(1, Math.max(0, cosi)), s2 = (1 - c * c) / (n * n); if (s2 >= 1) return 1; const t = Math.sqrt(1 - s2);
  const a = (c - n * t) / (c + n * t), b = (n * c - t) / (n * c + t); return (a * a + b * b) / 2;
}
/** Frecuencia angular de una ola de número k: gravedad, tensión superficial y fondo. */
export const omega = (k, h, c) => Math.sqrt((c.g * k + c.tension / c.densidad * k ** 3) * Math.tanh(k * h));

/** Espectro JONSWAP: energía por hertz a la frecuencia f, con viento U y tramo F. */
export function jonswap(f, U, F, g, j) {
  const x = g * F / (U * U), fp = j.pico[0] * (g / U) * x ** j.pico[1], al = j.alfa[0] * x ** j.alfa[1], s = f <= fp ? j.sigma[0] : j.sigma[1];
  return al * g * g * TAU ** -4 * f ** -5 * Math.exp(-1.25 * (fp / f) ** 4) * j.gamma ** Math.exp(-((f / fp - 1) ** 2) / (2 * s * s));
}
const azar = (s) => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

/** Olas de cada losa: [kx, ky, pendiente, fase, omega]. Los k caen en la rejilla de la losa para que cierre sin costura. norte = ángulo del norte en los ejes de la escena. */
export function olas(lugar, c, haciaDonde, oleaje, semilla = 1519) {
  const U = lugar.viento.m_s, F = lugar.viento.alcance_m, h = lugar.profundidad_m.lejos, r = azar(semilla), out = []; let mss = 0;
  const bandas = [[LOSAS[0], 1.15], [1.15, 0.21], [0.21, 0.017]];                          // largo de ola mayor y menor de cada losa, en metros
  LOSAS.forEach((L, j) => {
    const lista = [], [l0, l1] = bandas[j], k0 = TAU / l0, k1 = TAU / l1;
    for (let i = 0; i < POR_LOSA; i++) {
      const ka = k0 * (k1 / k0) ** (i / POR_LOSA), kb = k0 * (k1 / k0) ** ((i + 1) / POR_LOSA), k = ka * (kb / ka) ** r();
      const fa = omega(ka, h, c) / TAU, fb = omega(kb, h, c) / TAU, f = (fa + fb) / 2, a = Math.sqrt(2 * jonswap(f, U, F, c.g, oleaje.jonswap) * (fb - fa));
      const th = haciaDonde + (r() + r() + r() - 1.5) * (j ? 1.35 : 0.95) - GIROS[j];       // alrededor del viento; las chicas, más abiertas
      const nx = Math.round(k * Math.cos(th) * L / TAU), ny = Math.round(k * Math.sin(th) * L / TAU); if (!nx && !ny) continue;
      const kx = nx * TAU / L, ky = ny * TAU / L, kk = Math.hypot(kx, ky), p = Math.min(a * kk, 0.09); mss += p * p / 2; lista.push([kx, ky, p, r() * TAU, omega(kk, h, c)]);
    }
    out.push(lista);
  });
  const q = Math.sqrt((oleaje.pendiente.base + oleaje.pendiente.por_m_s * U) / Math.max(mss, 1e-9)); for (const l of out) for (const o of l) o[2] *= q;      // pendiente total según Cox y Munk
  return out;
}

/** Absorción y dispersión hacia atrás por banda (1/m), con el sedimento y la materia disuelta declarados. */
export function optica(lugar, datos) {
  const C = lugar.turbidez.sedimento_g_m3, D = lugar.turbidez.materia_disuelta_440nm_1_m, w = datos.absorcion_agua_pura_1_m.valor, s = datos.sedimento, p = datos.agua_pura_retrodispersion_500nm_1_m;
  const a = datos.bandas_nm.map((nm, i) => w[i] + D * Math.exp(-datos.materia_disuelta.pendiente_1_nm * (nm - 440)) + s.absorcion_443nm_m2_g * C * Math.exp(-s.pendiente_1_nm * (nm - 443)));
  const bb = datos.bandas_nm.map((nm) => s.retrodispersion_555nm_m2_g * C * (nm / 555) ** s.exponente_retro + p.valor * (nm / 500) ** p.exponente);
  return { a, bb, R: a.map((x, i) => datos.reflectancia.factor * bb[i] / (x + bb[i])) };                          // R: cuánta luz devuelve el agua muy honda
}

/** Todo lo que piden los sombreadores para un lugar. norte: hacia dónde queda el norte, en radianes desde el eje x de la escena. */
export function prepara(datos, constantes, id, norte) {
  const l = datos.lugares[id]; if (!l) throw new Error(`agua: no existe el lugar «${id}»`);
  const c = { g: constantes.g, densidad: constantes.densidad, tension: datos.tension_superficial_N_m.valor }, hacia = norte - (l.viento.desde_grados + 180) * G;
  return { lugar: l, olas: olas(l, c, hacia, datos.oleaje), ...optica(l, datos), n: datos.n_agua.valor / constantes.n_aire, fondo: l.fondo.color, prof: [l.profundidad_m.cerca, l.profundidad_m.lejos], losas: LOSAS, giros: GIROS };
}
/** Fases en el segundo t, listas para uOla[24]. */
export function fases(lista, t, salida = new Float32Array(POR_LOSA * 4)) { salida.fill(0); lista.forEach((o, i) => { salida[i * 4] = o[0]; salida[i * 4 + 1] = o[1]; salida[i * 4 + 2] = o[2]; salida[i * 4 + 3] = (o[3] - o[4] * t) % TAU; }); return salida; }
export const uniformes = (q) => ({ uAguaN: q.n, uAguaA: q.a, uAguaBB: q.bb, uAguaR: q.R, uAguaFondo: q.fondo, uAguaProf: q.prof, uAguaLosa: q.losas, uAguaGiro: q.giros });

/** Las tres losas en la tarjeta: cada cuadro se vuelven a sumar las olas y sus promedios (mipmaps) guardan cuánta pendiente se perdió de vista. */
export class Olas {
  constructor(gl, q, vert, frag, lado = 256) {
    this.gl = gl; this.q = q; this.lado = lado; const h = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; }, flota = gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"); this.flota = !!flota;
    const p = this.p = gl.createProgram(), a = h(gl.VERTEX_SHADER, vert), b = h(gl.FRAGMENT_SHADER, frag); gl.attachShader(p, a); gl.attachShader(p, b); gl.bindAttribLocation(p, 0, "q"); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error("olas: " + gl.getShaderInfoLog(a) + gl.getShaderInfoLog(b) + gl.getProgramInfoLog(p));
    this.uOla = gl.getUniformLocation(p, "uOla[0]"); this.uL = gl.getUniformLocation(p, "uL"); const n = Math.log2(lado) + 1;
    this.tex = LOSAS.map(() => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, n, flota ? gl.RGBA16F : gl.RGBA8, lado, lado); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); const e = gl.getExtension("EXT_texture_filter_anisotropic"); if (e) gl.texParameterf(gl.TEXTURE_2D, e.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(16, gl.getParameter(e.MAX_TEXTURE_MAX_ANISOTROPY_EXT))); return t; });
    this.fb = this.tex.map((t) => { const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return f; }); this.buf = new Float32Array(POR_LOSA * 4);
  }
  suelta() { const gl = this.gl; for (const f of this.fb) gl.deleteFramebuffer(f); for (const t of this.tex) gl.deleteTexture(t); gl.deleteProgram(this.p); }      // al cambiar de nivel se hacen otras: estas ya no hacen falta
  mueve(t, triangulo) {               // triangulo: buffer con el triángulo que cubre toda la losa
    const gl = this.gl; gl.useProgram(this.p); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.viewport(0, 0, this.lado, this.lado); gl.bindVertexArray(null); gl.bindBuffer(gl.ARRAY_BUFFER, triangulo); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.fb.forEach((f, i) => { gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.uniform1f(this.uL, LOSAS[i]); gl.uniform4fv(this.uOla, fases(this.q.olas[i], t, this.buf)); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindTexture(gl.TEXTURE_2D, this.tex[i]); gl.generateMipmap(gl.TEXTURE_2D); });
  }
}
