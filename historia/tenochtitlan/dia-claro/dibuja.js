// dibuja.js — los dos cuadros de «Día claro» con WebGL2 directo, sin librerías. Mismos sombreadores y datos que fuentes/vista.py.
// La cámara está fija: sombras, espejo y escena se dibujan una sola vez, con todo el detalle; en cada cuadro solo se mueven las olas, el fuego y el humo.
import { prepara, uniformes, Olas } from "../agua/agua.js";
const G = Math.PI / 180, AQUI = new URL(".", import.meta.url), NORTE = 95.6;        // rumbo del eje x de la escena: 5.6° al sur del oriente
export const NIVELES = {      /* baja lo que se ve, nunca lo que se hace: las mismas olas, sombras y reflejos en los tres */
  ligera: { quieto: 1.5, vivo: 1, lienzo: 1.25, tope: 1.6e6, sombra: 1024, SOMBRA_B: 5, SOMBRA_N: 8, AGUA_MUESTRAS: 5, olas: 128, detalle: 1, espejo: .5, ani: 2, humo: 9 },
  alta: { quieto: 2, vivo: 1.5, lienzo: 2, tope: 4.2e6, sombra: 2048, SOMBRA_B: 8, SOMBRA_N: 14, AGUA_MUESTRAS: 7, olas: 256, detalle: 1, espejo: .5, ani: 4, humo: 12 },
  deluxe: { quieto: 2, vivo: 2, lienzo: 3, tope: 8.4e6, sombra: 2048, SOMBRA_B: 12, SOMBRA_N: 24, AGUA_MUESTRAS: 11, olas: 256, detalle: 1, espejo: .6, ani: 8, humo: 16 } };
const TEX = { uRuido: "../estilos-3d/datos/ruido.webp", uGrietas: "../estilos-3d/datos/grietas.webp", uLaja: "../estilos-3d/datos/laja.webp", uCal: "../estilos-3d/datos/estuco.webp", uPoro: "../estilos-3d/datos/basalto.webp", uHojas: "datos/hojas.webp" };
const SIN_SOMBRA = new Set(["sierra", "fondo", "agua"]), DOS_CARAS = new Set(["tules", "hojas", "canoa"]);
export function sirve() { try { const c = document.createElement("canvas").getContext("webgl2"); if (!c || typeof DecompressionStream === "undefined" || !c.getExtension("EXT_color_buffer_float") && !c.getExtension("EXT_color_buffer_half_float")) return false; c.getExtension("WEBGL_lose_context")?.loseContext(); return true; } catch { return false; } }

// ---------- vectores y matrices (por columnas)
const punto = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], uni = a => { const l = Math.hypot(...a); return a.map(x => x / l); };
const filas = (r) => { const m = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) m[j * 4 + i] = r[i][j]; return m; };
const por = (a, b) => { const m = new Float32Array(16); for (let c = 0; c < 4; c++) for (let f = 0; f < 4; f++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + f] * b[c * 4 + k]; m[c * 4 + f] = s; } return m; };
function inversa(m) {
  const a = Array.from(m), o = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  for (let i = 0; i < 4; i++) { let p = i; for (let k = i + 1; k < 4; k++) if (Math.abs(a[i * 4 + k]) > Math.abs(a[i * 4 + p])) p = k; for (let c = 0; c < 4; c++) { [a[c * 4 + i], a[c * 4 + p]] = [a[c * 4 + p], a[c * 4 + i]]; [o[c * 4 + i], o[c * 4 + p]] = [o[c * 4 + p], o[c * 4 + i]]; } const d = a[i * 4 + i]; for (let c = 0; c < 4; c++) { a[c * 4 + i] /= d; o[c * 4 + i] /= d; } for (let k = 0; k < 4; k++) if (k !== i) { const f = a[i * 4 + k]; for (let c = 0; c < 4; c++) { a[c * 4 + k] -= f * a[c * 4 + i]; o[c * 4 + k] -= f * o[c * 4 + i]; } } }
  return new Float32Array(o);
}
// deshace lo que hizo fuentes/empaca.py: bytes separados por columna, diferencias y zigzag
function deshace(b, r) {
  const T = { u1: Uint8Array, u2: Uint16Array, u4: Uint32Array, i2: Uint16Array }[r.t], w = T.BYTES_PER_ELEMENT, c = r.c, n = r.n / c, s = new T(r.n);
  for (let k = 0; k < c; k++) { let a = 0; const o = r.o + k * w * n; for (let i = 0, j = k; i < n; i++, j += c) { let u = b[o + i]; if (w > 1) u |= b[o + n + i] << 8; if (w > 2) u = (u | (b[o + 2 * n + i] << 16) | (b[o + 3 * n + i] << 24)) >>> 0; a += u & 1 ? -((u >>> 1) + 1) : u >>> 1; s[j] = a; } }
  return r.t === "i2" ? new Int16Array(s.buffer) : s;
}
const GLT = { u1: 5121, u2: 5123, u4: 5125, i2: 5122 };

export class Dia {
  constructor(lienzo, cfg, avance) {
    this.lienzo = lienzo; this.cfg = cfg; this.avance = avance; this.cajon = new Map(); this.programas = new Map(); this.escenas = new Map(); this.bytes = 0; this.nivel = "alta"; this.escena = null; this.n1 = this.nc = 0;
    const gl = this.gl = lienzo.getContext("webgl2", { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: "high-performance" }); if (!gl) throw new Error("sin WebGL2");
    this.flota = gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"); this.ani = gl.getExtension("EXT_texture_filter_anisotropic"); this.par = gl.getExtension("KHR_parallel_shader_compile"); this.maxT = gl.getParameter(gl.MAX_TEXTURE_SIZE); this.maxM = gl.getParameter(gl.MAX_SAMPLES);
    const b = d => { const x = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, x); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); return x; }; this.tri = b([-1, -1, 3, -1, -1, 3]); this.cuad = b([-1, -1, 1, -1, -1, 1, 1, 1]);
    const m = (o) => { const s = gl.createSampler(); for (const [k, v] of Object.entries(o)) gl.samplerParameteri(s, gl[k], gl[v]); return s; }, borde = { TEXTURE_WRAP_S: "CLAMP_TO_EDGE", TEXTURE_WRAP_T: "CLAMP_TO_EDGE" };
    this.mCompara = m({ ...borde, TEXTURE_MIN_FILTER: "LINEAR", TEXTURE_MAG_FILTER: "LINEAR", TEXTURE_COMPARE_MODE: "COMPARE_REF_TO_TEXTURE", TEXTURE_COMPARE_FUNC: "LEQUAL" }); this.mCrudo = m({ ...borde, TEXTURE_MIN_FILTER: "NEAREST", TEXTURE_MAG_FILTER: "NEAREST" });
  }
  // ---------- traer
  trae(n, tipo) { if (!this.cajon.has(n)) { const p = fetch(new URL(n, AQUI)).then(async r => { if (!r.ok) throw new Error(`${n}: ${r.status}`); const x = tipo === "json" ? await r.json() : tipo === "texto" ? await r.text() : await r.blob(); this.hechos = (this.hechos || 0) + 1; this.avance?.(this.hechos / Math.max(this.pedidos, 1)); return x; }); this.pedidos = (this.pedidos || 0) + 1; this.cajon.set(n, p); p.catch(() => this.cajon.delete(n)); } return this.cajon.get(n); }
  textura(w, h, formato, niveles = 1, filtro = "LINEAR", ejeS = "CLAMP_TO_EDGE", ejeT = "CLAMP_TO_EDGE") { const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, niveles, gl[formato], w, h); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, niveles > 1 ? gl.LINEAR_MIPMAP_LINEAR : gl[filtro]); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl[filtro]); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl[ejeS]); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl[ejeT]); t.w = w; t.h = h; return t; }
  async imagen(n, alfa = false, repite = true) {
    const im = await createImageBitmap(await this.trae(n), { premultiplyAlpha: "none", colorSpaceConversion: "none" }), gl = this.gl, m = Math.floor(Math.log2(Math.max(im.width, im.height))) + 1, r = repite ? "REPEAT" : "CLAMP_TO_EDGE", t = this.textura(im.width, im.height, alfa ? "RGBA8" : "RGB8", m, "LINEAR", r, r);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, alfa ? gl.RGBA : gl.RGB, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); im.close?.(); return t;
  }
  lienzoA(...tex) { const gl = this.gl, f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex[0], 0); if (tex[1]) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tex[1], 0); return f; }
  // ---------- programas: se mandan compilar todos juntos y luego se espera
  async arma(lista) {
    const gl = this.gl, nuevos = [];
    for (const [k, vert, frag, defs, antes = []] of lista) {
      const id = k + "|" + defs.join("|"); if (this.programas.has(id)) { this.pr[k] = this.programas.get(id); continue; }
      const cab = "#version 300 es\nprecision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DShadow;\n" + defs.map(d => `#define ${d}\n`).join(""), tx = await Promise.all([vert, ...antes, frag].map(n => this.trae(n.startsWith(">") ? "../agua/" + n.slice(1) : "sombras/" + n, "texto")));
      const h = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, cab + s); gl.compileShader(x); return x; }, p = gl.createProgram(), a = h(gl.VERTEX_SHADER, tx[0]), b = h(gl.FRAGMENT_SHADER, tx.slice(1).join("\n")); gl.attachShader(p, a); gl.attachShader(p, b); gl.linkProgram(p); nuevos.push([k, id, p, a, b]);
    }
    for (const [k, id, p, a, b] of nuevos) {
      if (this.par) for (let i = 0; i < 900 && !gl.getProgramParameter(p, this.par.COMPLETION_STATUS_KHR); i++) await new Promise(r => setTimeout(r, 16));
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(`sombreador «${k}»: ${gl.getShaderInfoLog(a) || ""}${gl.getShaderInfoLog(b) || ""}${gl.getProgramInfoLog(p) || ""}`);
      const u = new Map(), at = {}; let un = 0; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const x = gl.getActiveUniform(p, i), n = x.name.replace("[0]", ""), l = gl.getUniformLocation(p, x.name), s = x.type === gl.SAMPLER_2D || x.type === gl.SAMPLER_2D_SHADOW; u.set(n, { l, t: x.type, un: s ? un++ : -1 }); }
      for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_ATTRIBUTES); i++) { const x = gl.getActiveAttrib(p, i); at[x.name] = gl.getAttribLocation(p, x.name); }
      gl.useProgram(p); for (const x of u.values()) if (x.un >= 0) gl.uniform1i(x.l, x.un); gl.deleteShader(a); gl.deleteShader(b); const o = { p, u, at }; this.programas.set(id, o); this.pr[k] = o;
    }
  }
  usa(o, ...listas) {
    const gl = this.gl; gl.useProgram(o.p);
    for (const U of listas) for (const k in U) {
      const x = o.u.get(k), v = U[k]; if (!x || v === undefined || v === null) continue;
      if (x.un >= 0) { gl.activeTexture(gl.TEXTURE0 + x.un); gl.bindTexture(gl.TEXTURE_2D, v.t || v); gl.bindSampler(x.un, v.m || null); }
      else if (x.t === gl.FLOAT) typeof v === "number" ? gl.uniform1f(x.l, v) : gl.uniform1fv(x.l, v); else if (x.t === gl.FLOAT_VEC2) gl.uniform2fv(x.l, v); else if (x.t === gl.FLOAT_VEC3) gl.uniform3fv(x.l, v); else if (x.t === gl.FLOAT_VEC4) gl.uniform4fv(x.l, v); else if (x.t === gl.FLOAT_MAT4) gl.uniformMatrix4fv(x.l, false, v); else gl.uniform1i(x.l, v);
    }
  }
  cubre(k, fb, w, h, ...U) { const gl = this.gl, o = this.pr[k]; gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, w, h); this.usa(o, ...U); gl.bindVertexArray(null); gl.bindBuffer(gl.ARRAY_BUFFER, this.tri); gl.enableVertexAttribArray(o.at.q); gl.vertexAttribPointer(o.at.q, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disableVertexAttribArray(o.at.q); this.nc++; }
  // ---------- una escena: su geometría, su luz y su cielo
  async carga(id, nivel) {
    const gl = this.gl, e = this.cfg[id], N = NIVELES[nivel], vez = this.vez = (this.vez || 0) + 1, agua = "agua" in e, som = [`SOMBRA_B ${N.SOMBRA_B}`, `SOMBRA_N ${N.SOMBRA_N}`], C = ["comun.glsl"], jp = this.trae(`datos/${id}.json`, "json"), bp = this.trae(`datos/${id}.bin`), pr = this.pr; this.pr = {};
    const imgs = Promise.all(Object.entries(TEX).map(async ([k, n]) => { this.tex ||= {}; if (!this.tex[k]) this.tex[k] = await (this.tex["p" + k] ||= this.imagen(n, k === "uHojas")); })), nub = [this.trae(`datos/nubes-${id}.webp`), this.trae(`datos/nubes-${id}-a.webp`)], aj = agua ? [this.trae("../agua/lugares.json", "json"), this.trae("../agua/constantes.json", "json"), this.trae("../agua/olas.frag", "texto")] : [];
    await this.arma([["base", "pantalla.vert", "base.frag", ["PROF 0."]], ["une", "pantalla.vert", "une.frag", ["PROF 0."]], ["sombra", "malla.vert", "sombra.frag", []], ["mat", "malla.vert", "material.frag", ["CON_SOMBRA", ...som], C], ["cielo", "pantalla.vert", "cielo.frag", ["PROF 1."], C], ["brillo", "pantalla.vert", "brillo.frag", ["PROF 0."]], ["final", "pantalla.vert", "final.frag", ["PROF 0."]], ["copia", "pantalla.vert", "copia.frag", ["PROF 0."]],
      ...(id === "pie" ? [["sombra+t", "malla.vert", "sombra.frag", ["TALLA"]], ["mat+t", "malla.vert", "material.frag", ["TALLA", "CON_SOMBRA", ...som], C]] : []), ...("fuegos" in e ? [["efectos", "efectos.vert", "efectos.frag", ["CON_FONDO"], C]] : []),
      ...(agua ? [["espejo", "malla.vert", "material.frag", ["ESPEJO", "CON_SOMBRA", ...som], C], ["hueco", "agua.vert", "hueco.frag", []], ["agua", "agua.vert", "lago.frag", ["MASCARA", `AGUA_MUESTRAS ${N.AGUA_MUESTRAS}`, "CON_SOMBRA", ...som], [...C, ">agua.glsl"]]] : [])]).catch(x => { this.pr = pr; throw x; });
    const j = await jp; let s = this.escenas.get(id);
    if (!s) {
      s = { id, e, j, mallas: [], tri: 0 }; const crudo = new Uint8Array(await new Response((await bp).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());
      for (const m of j.mallas) { const o = { nombre: m.nombre, p: m.p, m: m.m, at: {}, va: new Map(), n: m.i.n, it: GLT[m.i.t], talla: "peso" in m.a }; gl.bindVertexArray(null); for (const [k, r] of Object.entries(m.a)) { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, deshace(crudo, r), gl.STATIC_DRAW); o.at[k] = [b, r.c, GLT[r.t], !!r.z]; } o.ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, o.ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, deshace(crudo, m.i), gl.STATIC_DRAW); s.mallas.push(o); s.tri += m.tri; await new Promise(r => setTimeout(r)); }
      // cielo limpio, y las nubes juntando su color y su opacidad
      s.base = this.textura(256, 128, "RGBA16F", 1, "LINEAR", "REPEAT"); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); this.cubre("base", this.lienzoA(s.base), 256, 128, { uSol: j.sol, uPolvo: e.polvo, uRebotes: e.rebotes });
      const [ca, cb] = await Promise.all([this.imagen(`datos/nubes-${id}.webp`, false, false), this.imagen(`datos/nubes-${id}-a.webp`, false, false)]); s.nubes = this.textura(ca.w, ca.h, "RGBA8", Math.floor(Math.log2(ca.w)) + 1); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); this.cubre("une", this.lienzoA(s.nubes), ca.w, ca.h, { uA: ca, uB: cb }); gl.bindTexture(gl.TEXTURE_2D, s.nubes); gl.generateMipmap(gl.TEXTURE_2D); gl.deleteTexture(ca); gl.deleteTexture(cb); this.escenas.set(id, s);
    }
    await Promise.all([imgs, ...nub]); if (agua && !s.agua) { const [l, c] = await Promise.all(aj), d = structuredClone(l); if (e.agua.viento) d.lugares[e.agua.lugar].viento.m_s = e.agua.viento; s.agua = prepara(d, c, e.agua.lugar, NORTE * G); }
    if (agua && s.lado !== N.olas) { const cab = "#version 300 es\nprecision highp float; precision highp int;\n" + (this.flota ? "" : "#define OLA8\n"); s.olas = new Olas(gl, s.agua, cab + "#define PROF 0.\n" + await this.trae("sombras/pantalla.vert", "texto"), cab + await aj[2], N.olas); s.lado = N.olas; }
    if (vez !== this.vez) return false; if (this.ani) for (const k of Object.keys(TEX)) { gl.bindTexture(gl.TEXTURE_2D, this.tex[k]); gl.texParameterf(gl.TEXTURE_2D, this.ani.TEXTURE_MAX_ANISOTROPY_EXT, N.ani); }
    this.escena = s; this.nivel = nivel; this.sombras(); this.talla(true); return true;
  }
  zona(z, d) { const s = this.escena, c = z.p ? z.p : [0, 1, 2].map(i => i < 2 ? s.e.ojo[i] + this.qi0[i] * z.d + this.de0[i] * z.l : z.z), r = uni(cruz([0, 0, 1], d)), u = cruz(d, r), f = [r.map(x => x / z.r), u.map(x => x / z.r), d.map(x => -x / z.f)]; return filas([...f.map(v => [...v, -punto(v, c)]), [0, 0, 0, 1]]); }
  mallas(k, U, nada) { const gl = this.gl, T = Object.fromEntries(Object.keys(TEX).map(t => [t, this.tex[t]])); let antes = null; for (const m of this.escena.mallas) { if (nada?.has(m.nombre)) continue; const o = this.pr[m.talla && this.pr[k + "+t"] ? k + "+t" : k]; if (o !== antes) { this.usa(o, T, U); antes = o; } this.usa(o, { uP0: m.p[0], uP1: m.p[1], uM0: m.m[0], uM1: m.m[1] }); if (DOS_CARAS.has(m.nombre) || k === "sombra") gl.disable(gl.CULL_FACE); else gl.enable(gl.CULL_FACE); this.va(m, o); gl.drawElements(gl.TRIANGLES, m.n, m.it, 0); this.nc++; } gl.bindVertexArray(null); }
  va(m, o) { const gl = this.gl; let v = m.va.get(o); if (!v) { v = gl.createVertexArray(); gl.bindVertexArray(v); for (const [k, l] of Object.entries(o.at)) { const [b, c, t, z] = m.at[k]; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, c, t, z, 0, 0); } gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.ib); m.va.set(o, v); } else gl.bindVertexArray(v); }
  sombras() {
    const gl = this.gl, s = this.escena, e = s.e, z = e.zonas, L = Math.min(NIVELES[this.nivel].sombra, Math.floor(this.maxT / z.length)), m = uni(e.mira), q = uni([m[0], m[1], 0]); this.qi0 = q; this.de0 = [q[1], -q[0], 0]; if (s.sL === L) return; s.sL = L; this.nc = 0; if (s.sombra) gl.deleteTexture(s.sombra);
    s.sombra = this.textura(L * z.length, L, "DEPTH_COMPONENT24", 1, "NEAREST"); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, s.sombra, 0); gl.drawBuffers([gl.NONE]); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LESS); gl.depthMask(true); gl.disable(gl.BLEND); gl.clearDepth(1); gl.clear(gl.DEPTH_BUFFER_BIT); const M = new Float32Array(48), I = new Float32Array(12); for (let i = 0; i < 3; i++) { M[i * 16] = M[i * 16 + 5] = M[i * 16 + 10] = M[i * 16 + 15] = 1; I.set([1, 0, 0, 1], i * 4); }
    z.forEach((x, i) => { const v = this.zona(x, s.j.sol); M.set(v, i * 16); I.set([2 * x.r, .02 * x.r / 14 / (2 * x.f) + 1e-5, x.tapa, 2 * x.f], i * 4); gl.viewport(L * i, 0, L, L); this.mallas("sombra", { uVP: v }, SIN_SOMBRA); }); gl.deleteFramebuffer(f); s.nS = this.nc;
    s.uS = { uSombra: { t: s.sombra, m: this.mCompara }, uSombraZ: { t: s.sombra, m: this.mCrudo }, uSM: M, uSMi: I, uNS: z.length };
  }
  // ---------- tamaños: el lienzo, lo que se queda quieto y lo que se mueve
  talla(obliga = false) {
    const s = this.escena; if (!s) return false; const N = NIVELES[this.nivel], r = this.lienzo.getBoundingClientRect(), dpr = window.devicePixelRatio || 1, w = Math.max(1, r.width), h = Math.max(1, r.height), k = d => Math.min(d, Math.sqrt(N.tope / (w * h))), par = (x) => Math.max(2, Math.round(x)), dl = k(Math.min(dpr, N.lienzo)), clave = [s.id, this.nivel, w, h, dpr].join(); if (!obliga && clave === this.clave) return false; this.clave = clave;
    const gl = this.gl; this.lienzo.width = par(w * dl); this.lienzo.height = par(h * dl); const dq = k(Math.max(dl, Math.min(dl * 2, N.quieto * Math.max(1, dl)))), dv = k(Math.max(dl, N.vivo)); this.Q = [par(w * dq), par(h * dq)].map(x => Math.min(x, this.maxT)); this.V = [par(w * dv), par(h * dv)].map(x => Math.min(x, this.maxT)); this.camara(w / h); this.armaQuieto(); this.armaVivo(); return true;
  }
  camara(as) {
    const e = this.escena.e, an = as > 1.02, f = an ? e.ancho : e.alto, ta = Math.tan((an ? f.alto_grados : f.ancho_grados) * G / 2), t = an ? ta * Math.min(1, (f.max_aspecto || 2.2) / as) : ta / as, g = 1 / t, pie = 2 * (f.horizonte ?? .5) - 1, n = e.cerca, z = e.lejos, ojo = f.ojo || e.ojo, a = uni(f.mira || e.mira), q = uni([a[0], a[1], 0]), d = [q[1], -q[0], 0], u = cruz(d, a), V = filas([[...d, -punto(d, ojo)], [...u, -punto(u, ojo)], [...a.map(x => -x), punto(a, ojo)], [0, 0, 0, 1]]);
    const pro = (k) => filas([[k / as, 0, -2 * (f.corre || 0), 0], [0, k, -pie, 0], [0, 0, (z + n) / (n - z), 2 * z * n / (n - z)], [0, 0, -1, 0]]); this.ojo = ojo; this.ade = a; this.VP = por(pro(g), V); this.VPE = por(pro(g / 1.12), V); this.VPi = inversa(this.VP); this.g = g;
    const s = this.escena, w = e.ventana; this.com = { uOjo: ojo, uSol: s.j.sol, uZA: this.cfg.agua_z, uBruma: [...e.bruma, 0], uVentana: [s.j.az + w[0] * G, w[1] * G, 62 * G, 0], uBase: s.base, uNubes: s.nubes, uRuido: this.tex.uRuido, uVPi: this.VPi, uVP: this.VP, uDetalle: NIVELES[this.nivel].detalle, uFranja: [1.1, 8.3, .73], uT: 40 };
  }
  limpia(...x) { const gl = this.gl; for (const t of x) if (t instanceof WebGLTexture) gl.deleteTexture(t); else if (t instanceof WebGLFramebuffer) gl.deleteFramebuffer(t); else if (t instanceof WebGLRenderbuffer) gl.deleteRenderbuffer(t); }
  varias(w, h, conColor = "RGBA8") { const gl = this.gl, m = Math.min(4, this.maxM), rb = f => { const r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, m, f, w, h); return r; }, c = rb(gl[conColor]), d = rb(gl.DEPTH_COMPONENT24), f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, c); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d); return [f, c, d]; }
  pasa(de, a, w, h, bits) { const gl = this.gl; gl.bindFramebuffer(gl.READ_FRAMEBUFFER, de); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, a); if (bits & gl.COLOR_BUFFER_BIT) gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT, gl.NEAREST); if (bits & gl.DEPTH_BUFFER_BIT) gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.DEPTH_BUFFER_BIT, gl.NEAREST); }
  armaQuieto() {
    const gl = this.gl, s = this.escena, [W, H] = this.Q, q = this.quieto || {}, CD = gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT; this.limpia(...Object.values(q)); this.nc = 0; const o = this.quieto = { debajo: this.textura(W, H, "RGBA8"), z: this.textura(W, H, "DEPTH_COMPONENT24", 1, "NEAREST") }; o.fDebajo = this.lienzoA(o.debajo, o.z);
    const abre = f => { gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.clearColor(0, 0, 0, 0); gl.clearDepth(1); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LESS); gl.depthMask(true); gl.disable(gl.BLEND); gl.clear(CD); }, U = { ...this.com, uTam: this.Q, uPx: 2 / this.g / H, ...s.uS };
    const [f, c, d] = this.varias(W, H); abre(f); gl.viewport(0, 0, W, H); gl.frontFace(gl.CCW); gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); this.mallas("mat", U); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.disable(gl.CULL_FACE); gl.depthFunc(gl.LEQUAL); this.cubre("cielo", f, W, H, U); gl.depthFunc(gl.LESS);
    gl.disable(gl.DEPTH_TEST); gl.colorMask(false, false, false, true); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.colorMask(true, true, true, true); this.pasa(f, o.fDebajo, W, H, CD);      // la opacidad queda en 1: abajo se usa para saber dónde hay agua
    if (s.agua) {      // el agua se dibuja aparte, en cada cuadro: aquí solo se le deja su hueco, con la orilla suave
      gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.enable(gl.DEPTH_TEST); gl.depthMask(false); this.plano("hueco", { uVP: this.VP, uOjoA: [this.ojo[0], this.ojo[1], this.cfg.agua_z] }); gl.depthMask(true); o.escena = this.textura(W, H, "RGBA8"); o.fEscena = this.lienzoA(o.escena); this.pasa(f, o.fEscena, W, H, gl.COLOR_BUFFER_BIT); this.limpia(f, c, d);
      const k = NIVELES[this.nivel].espejo, w = Math.max(2, Math.round(W * k)), h = Math.max(2, Math.round(H * k)), [fe, ce, de] = this.varias(w, h); abre(fe); gl.viewport(0, 0, w, h); gl.frontFace(gl.CW); this.mallas("espejo", { ...this.com, uTam: [w, h], uPx: 2 * 1.12 / this.g / h, ...s.uS, uVP: this.VPE }, new Set(["fondo"])); gl.frontFace(gl.CCW); o.espejo = this.textura(w, h, "RGBA8", Math.floor(Math.log2(Math.max(w, h))) + 1); o.espejoZ = this.textura(w, h, "DEPTH_COMPONENT24", 1, "NEAREST"); o.fEspejo = this.lienzoA(o.espejo, o.espejoZ); this.pasa(fe, o.fEspejo, w, h, CD); gl.bindTexture(gl.TEXTURE_2D, o.espejo); gl.generateMipmap(gl.TEXTURE_2D); this.limpia(fe, ce, de);
      const a = s.e.agua, ab = new Float32Array(32); a.abrigo.forEach(([d, l, r, k], i) => ab.set([s.e.ojo[0] + this.qi0[0] * d + this.de0[0] * l, s.e.ojo[1] + this.qi0[1] * d + this.de0[1] * l, r, k], i * 4)); this.uAgua = { ...s.uS, ...uniformes(s.agua), uEspejo: o.espejo, uEspejoZ: { t: o.espejoZ, m: this.mCrudo }, uFrente: this.ade, uDebajo: o.debajo, uDebajoZ: { t: o.z, m: this.mCrudo }, uMascara: o.escena, uVPE: this.VPE, uAbrigo: ab, uOrilla: [...a.orilla, this.qi0[0], this.qi0[1]], uCieloE: s.j.cieloE, uLejos: [s.e.cerca, s.e.lejos], uOjoA: [this.ojo[0], this.ojo[1], this.cfg.agua_z] };
    } else { this.limpia(f, c, d); o.escena = null; }
    this.n1 = this.nc;
  }
  plano(k, ...U) { const gl = this.gl, o = this.pr[k]; this.usa(o, ...U); gl.bindVertexArray(null); gl.bindBuffer(gl.ARRAY_BUFFER, this.cuad); gl.enableVertexAttribArray(o.at.q); gl.vertexAttribPointer(o.at.q, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.disableVertexAttribArray(o.at.q); this.nc++; }
  armaVivo() {
    const gl = this.gl, s = this.escena, [W, H] = this.V; if (this.vivo) this.limpia(this.vivo.t, this.vivo.f, ...this.vivo.b.flatMap(x => [x.t, x.f])); const v = this.vivo = { t: this.textura(W, H, "RGBA8"), b: [] }; v.f = this.lienzoA(v.t); let a = W, b = H; for (let i = 0; i < 5; i++) { a = Math.max(a >> 1, 1); b = Math.max(b >> 1, 1); const t = this.textura(a, b, "RGBA8"); v.b.push({ t, f: this.lienzoA(t), w: a, h: b }); }
    if (s.e.fuegos) { const N = NIVELES[this.nivel].humo, I = []; for (const f of s.e.fuegos) { for (let k = 0; k < N; k++) I.push(...f.slice(0, 3), 1, 0, 0, k * 2.096 / N + f[1] * .077, f[3]); for (const [an, al, z] of [[1.05, 1.30, 0], [.85, 1, .37], [.70, .72, .71]]) I.push(...f.slice(0, 3), 0, an * f[3], al * f[3], f[1] * .37 + f[0] * .11 + z, f[3]); } if (s.ef) gl.deleteBuffer(s.ef); s.ef = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, s.ef); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(I), gl.STATIC_DRAW); s.nef = I.length / 8; }
  }
  // ---------- un cuadro
  pinta(t) {
    const gl = this.gl, s = this.escena; if (!s || !this.vivo) return; const [W, H] = this.V, q = this.quieto, v = this.vivo, e = s.e; this.nc = 0; if (s.agua) { s.olas.mueve(t, this.tri); this.nc += 3; for (let i = 0; i < 16; i++) gl.bindSampler(i, null); }
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); this.cubre("copia", v.f, W, H, { uDe: q.escena || q.debajo }); const U = { ...this.com, uT: t, uTam: this.V, uPx: 2 / this.g / H };
    if (s.agua) { gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE_MINUS_DST_ALPHA, gl.ONE, gl.ZERO, gl.ONE); this.plano("agua", U, this.uAgua, { uOlas0: s.olas.tex[0], uOlas1: s.olas.tex[1], uOlas2: s.olas.tex[2] }); gl.disable(gl.BLEND); }
    if (s.nef) { const o = this.pr.efectos; gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); this.usa(o, U, { uDebajoZ: { t: q.z, m: this.mCrudo } }); gl.bindVertexArray(null); gl.bindBuffer(gl.ARRAY_BUFFER, this.cuad); gl.enableVertexAttribArray(o.at.q); gl.vertexAttribPointer(o.at.q, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, s.ef); for (const [k, i] of [["a", 0], ["b", 16]]) { gl.enableVertexAttribArray(o.at[k]); gl.vertexAttribPointer(o.at[k], 4, gl.FLOAT, false, 32, i); gl.vertexAttribDivisor(o.at[k], 1); } gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, s.nef); this.nc++; for (const k of ["a", "b"]) { gl.vertexAttribDivisor(o.at[k], 0); gl.disableVertexAttribArray(o.at[k]); } gl.disableVertexAttribArray(o.at.q); gl.disable(gl.BLEND); }
    let de = v.t; v.b.forEach((b, i) => { this.cubre("brillo", b.f, b.w, b.h, { uDe: de, uPrimera: i ? 0 : 1 }); de = b.t; }); this.cubre("final", null, this.lienzo.width, this.lienzo.height, { uImagen: v.t, uB1: v.b[2].t, uB2: v.b[3].t, uB3: v.b[4].t, uExp: e.exposicion, uBrillo: e.brillo, uTono: e.tono });
  }
  huella() { const gl = this.gl, [W, H] = this.V, w = Math.min(400, W >> 1), h = Math.min(400, H >> 1), b = new Uint8Array(w * h * 4); gl.bindFramebuffer(gl.FRAMEBUFFER, this.vivo.f); gl.readPixels(this.escena.agua ? (W - w) >> 1 : W - w, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, b); let s = 7; for (let i = 0; i < b.length; i += 4) s = (Math.imul(s, 31) + b[i] + b[i + 1] * 3) | 0; return s; }
  cuenta() { return { triangulos: this.escena.tri, llamadas_primero: this.escena.nS + this.n1 + this.nc, llamadas: this.nc, quieto: this.Q.join("×"), vivo: this.V.join("×"), lienzo: `${this.lienzo.width}×${this.lienzo.height}`, error: this.gl.getError() }; }
}
