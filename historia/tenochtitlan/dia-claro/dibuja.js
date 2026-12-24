// dibuja.js — el vuelo de «Día claro» con WebGL2 directo, sin librerías. Mismos sombreadores y datos que fuentes/volar.py.
// La geometría llega por partes mientras la cámara avanza y en cada segundo solo se dibuja lo que se alcanza a ver. Las sombras del sol se rehacen por zonas, de a poco.
// En movimiento se dibuja a la medida de la pantalla; al detenerse, una vez con todo el detalle, y desde ahí solo se mueven las olas, el fuego y el humo.
import { prepara, uniformes, Olas } from "../agua/agua.js"; import { abre, PASO } from "./abre.js";
const G = Math.PI / 180, AQUI = new URL(".", import.meta.url), NORTE = 95.6, GRUPO = 192;        // NORTE: rumbo del eje x de la escena, 5.6° al sur del oriente
export const VUELTA = { lado: 55, arriba: 18, abajo: 12 };        // hasta dónde se puede voltear, en grados: lo mismo que revisó fuentes/visto.py
export const NIVELES = {      /* baja lo que se ve, nunca lo que se hace: el mismo vuelo, las mismas olas, sombras y reflejos en los tres */
  ligera: { quieto: 1.5, vivo: 1, mov: .85, lienzo: 1.25, tope: 1.6e6, sombra: 1024, tanda: 20000, SOMBRA_B: 5, SOMBRA_N: 8, AGUA_MUESTRAS: 5, olas: 128, espejo: .5, ani: 2, humo: 9 },
  alta: { quieto: 2, vivo: 1.5, mov: 1, lienzo: 2, tope: 4.2e6, sombra: 1536, tanda: 30000, SOMBRA_B: 8, SOMBRA_N: 14, AGUA_MUESTRAS: 7, olas: 256, espejo: .5, ani: 4, humo: 12 },
  deluxe: { quieto: 2, vivo: 2, mov: 1.25, lienzo: 3, tope: 8.4e6, sombra: 2048, tanda: 40000, SOMBRA_B: 12, SOMBRA_N: 24, AGUA_MUESTRAS: 11, olas: 256, espejo: .6, ani: 8, humo: 16 } };
const TEX = { uRuido: "datos/ruido.webp", uGrietas: "datos/grietas.webp", uLaja: "datos/laja.webp", uCal: "datos/cal.webp", uPoro: "datos/basalto.webp", uHojas: "datos/hojas.webp" };
const LUGAR = { pos: 0, nor: 1, uvm: 2, dato: 3, luz: 4, peso: 5 }, FRENTE = 1, LADO = 2, ESPEJO = 4, SOMBRA = 8, RANURAS = 6, HOJA = 34;      // clases de triángulos (bits) y espacios para zonas de sombra (3 × 2)
/** Interruptores: para medir y comparar cada parte por separado (autopsia.html y las pruebas). Así como están aquí es como se dibuja la página. */
export const LLAVES = { reflejo: true, agua: true, hojas: true, brillo: true, muestras: 4, escala: 1 };
export function sirve() { try { const c = document.createElement("canvas").getContext("webgl2"); if (!c || typeof DecompressionStream === "undefined" || !c.getExtension("EXT_color_buffer_float") && !c.getExtension("EXT_color_buffer_half_float")) return false; c.getExtension("WEBGL_lose_context")?.loseContext(); return true; } catch { return false; } }

// ---------- vectores y matrices (por columnas)
const punto = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], uni = a => { const l = Math.hypot(...a); return a.map(x => x / l); }, entre = (x, a, b) => Math.min(b, Math.max(a, x));
const filas = (r) => { const m = new Float64Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) m[j * 4 + i] = r[i][j]; return m; };
const por = (a, b) => { const m = new Float64Array(16); for (let c = 0; c < 4; c++) for (let f = 0; f < 4; f++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + f] * b[c * 4 + k]; m[c * 4 + f] = s; } return m; };
function inversa(m) {
  const a = Array.from(m), o = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  for (let i = 0; i < 4; i++) { let p = i; for (let k = i + 1; k < 4; k++) if (Math.abs(a[i * 4 + k]) > Math.abs(a[i * 4 + p])) p = k; for (let c = 0; c < 4; c++) { [a[c * 4 + i], a[c * 4 + p]] = [a[c * 4 + p], a[c * 4 + i]]; [o[c * 4 + i], o[c * 4 + p]] = [o[c * 4 + p], o[c * 4 + i]]; } const d = a[i * 4 + i]; for (let c = 0; c < 4; c++) { a[c * 4 + i] /= d; o[c * 4 + i] /= d; } for (let k = 0; k < 4; k++) if (k !== i) { const f = a[i * 4 + k]; for (let c = 0; c < 4; c++) { a[c * 4 + k] -= f * a[c * 4 + i]; o[c * 4 + k] -= f * o[c * 4 + i]; } } }
  return new Float64Array(o);
}
const f32 = m => new Float32Array(m);
/** Valor en el segundo t de una lista de claves [segundo, valor]; en logaritmo si «log». */
const clave = (l, t, log) => { let i = 0; while (i < l.length - 2 && t > l[i + 1][0]) i++; const [a, x] = l[i], [b, y] = l[Math.min(i + 1, l.length - 1)], f = b > a ? entre((t - a) / (b - a), 0, 1) : 0; return log ? Math.exp(Math.log(x) * (1 - f) + Math.log(y) * f) : x * (1 - f) + y * f; };

export class Dia {
  constructor(lienzo, cfg, ruta, avance) {
    this.lienzo = lienzo; this.cfg = cfg; this.e = cfg.vuelo; this.ruta = ruta; this.avance = avance; this.dura = (ruta.ancho.length - 1) * ruta.paso; this.cajon = new Map(); this.programas = new Map(); this.nivel = "alta"; this.pr = {}; this.nc = this.nt = this.masT = this.masC = 0; this.t = this.gira = this.alza = 0; this.partes = 0; this.cola = []; this.listas = new Map(); this.zonas = [{}, {}, {}, {}]; this.vS = 0; this.salto = true; this.calma = 0; this.listo = false; this.op = { ...LLAVES };
    const gl = this.gl = lienzo.getContext("webgl2", { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: "high-performance" }); if (!gl) throw new Error("sin WebGL2");
    this.flota = gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"); this.ani = gl.getExtension("EXT_texture_filter_anisotropic"); this.par = gl.getExtension("KHR_parallel_shader_compile"); this.maxT = gl.getParameter(gl.MAX_TEXTURE_SIZE); this.maxM = gl.getParameter(gl.MAX_SAMPLES);
    const b = d => { const x = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, x); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); return x; }; this.tri = b([-1, -1, 3, -1, -1, 3]); this.cuad = b([-1, -1, 1, -1, -1, 1, 1, 1]);
    const m = (o) => { const s = gl.createSampler(); for (const [k, v] of Object.entries(o)) gl.samplerParameteri(s, gl[k], gl[v]); return s; }, borde = { TEXTURE_WRAP_S: "CLAMP_TO_EDGE", TEXTURE_WRAP_T: "CLAMP_TO_EDGE" };
    this.mCompara = m({ ...borde, TEXTURE_MIN_FILTER: "LINEAR", TEXTURE_MAG_FILTER: "LINEAR", TEXTURE_COMPARE_MODE: "COMPARE_REF_TO_TEXTURE", TEXTURE_COMPARE_FUNC: "LEQUAL" }); this.mCrudo = m({ ...borde, TEXTURE_MIN_FILTER: "NEAREST", TEXTURE_MAG_FILTER: "NEAREST" });
    const a = uni(this.e.mira), q = this.qi0 = uni([a[0], a[1], 0]), d = [q[1], -q[0]]; this.abrigo = new Float32Array(32); this.e.agua.abrigo.forEach(([x, l, r, k], i) => this.abrigo.set([this.e.ojo[0] + q[0] * x + d[0] * l, this.e.ojo[1] + q[1] * x + d[1] * l, r, k], i * 4));
  }
  // ---------- traer
  trae(n, tipo) { if (!this.cajon.has(n)) { const p = fetch(new URL(n, AQUI)).then(async r => { if (!r.ok) throw new Error(`${n}: ${r.status}`); const x = tipo === "json" ? await r.json() : tipo === "texto" ? await r.text() : await r.blob(); this.hechos = (this.hechos || 0) + 1; if (!this.listo) this.avance?.(this.hechos / Math.max(this.pedidos, 1)); return x; }); this.pedidos = (this.pedidos || 0) + 1; this.cajon.set(n, p); p.catch(() => this.cajon.delete(n)); } return this.cajon.get(n); }
  textura(w, h, formato, niveles = 1, filtro = "LINEAR", ejeS = "CLAMP_TO_EDGE", ejeT = "CLAMP_TO_EDGE") { const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, niveles, gl[formato], w, h); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, niveles > 1 ? gl.LINEAR_MIPMAP_LINEAR : gl[filtro]); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl[filtro]); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl[ejeS]); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl[ejeT]); t.w = w; t.h = h; return t; }
  async imagen(n, alfa = false, repite = true) {
    const im = await createImageBitmap(await this.trae(n), { premultiplyAlpha: "none", colorSpaceConversion: "none" }), gl = this.gl, m = Math.floor(Math.log2(Math.max(im.width, im.height))) + 1, r = repite ? "REPEAT" : "CLAMP_TO_EDGE", t = this.textura(im.width, im.height, alfa ? "RGBA8" : "RGB8", m, "LINEAR", r, r);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, alfa ? gl.RGBA : gl.RGB, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); im.close?.(); return t;
  }
  lienzoA(...tex) { const gl = this.gl, f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex[0], 0); if (tex[1]) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tex[1], 0); return f; }
  // ---------- programas: se mandan compilar todos juntos y luego se espera
  async arma(lista) {
    const gl = this.gl, nuevos = [], pr = {};
    for (const [k, vert, frag, defs, antes = []] of lista) {
      const id = k + "|" + defs.join("|"); if (this.programas.has(id)) { pr[k] = this.programas.get(id); continue; }
      const cab = "#version 300 es\nprecision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DShadow;\n" + defs.map(d => `#define ${d}\n`).join(""), tx = await Promise.all([vert, ...antes, frag].map(n => this.trae(n.startsWith(">") ? "../agua/" + n.slice(1) : "sombras/" + n, "texto")));
      const h = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, cab + s); gl.compileShader(x); return x; }, p = gl.createProgram(), a = h(gl.VERTEX_SHADER, tx[0]), b = h(gl.FRAGMENT_SHADER, tx.slice(1).join("\n")); gl.attachShader(p, a); gl.attachShader(p, b); if (vert === "malla.vert") for (const [n, l] of Object.entries(LUGAR)) gl.bindAttribLocation(p, l, n); gl.linkProgram(p); nuevos.push([k, id, p, a, b]);
    }
    for (const [k, id, p, a, b] of nuevos) {
      if (this.par) for (let i = 0; i < 900 && !gl.getProgramParameter(p, this.par.COMPLETION_STATUS_KHR); i++) await new Promise(r => setTimeout(r, 16));
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(`sombreador «${k}»: ${gl.getShaderInfoLog(a) || ""}${gl.getShaderInfoLog(b) || ""}${gl.getProgramInfoLog(p) || ""}`);
      const u = new Map(), at = {}; let un = 0; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const x = gl.getActiveUniform(p, i), n = x.name.replace("[0]", ""), l = gl.getUniformLocation(p, x.name), s = x.type === gl.SAMPLER_2D || x.type === gl.SAMPLER_2D_SHADOW; u.set(n, { l, t: x.type, un: s ? un++ : -1 }); }
      for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_ATTRIBUTES); i++) { const x = gl.getActiveAttrib(p, i); at[x.name] = gl.getAttribLocation(p, x.name); }
      gl.useProgram(p); for (const x of u.values()) if (x.un >= 0) gl.uniform1i(x.l, x.un); gl.deleteShader(a); gl.deleteShader(b); const o = { p, u, at }; this.programas.set(id, o); pr[k] = o;
    }
    return pr;
  }
  usa(o, ...listas) {
    const gl = this.gl; gl.useProgram(o.p);
    for (const U of listas) for (const k in U) {
      const x = o.u.get(k), v = U[k]; if (!x || v === undefined || v === null) continue;
      if (x.un >= 0) { gl.activeTexture(gl.TEXTURE0 + x.un); gl.bindTexture(gl.TEXTURE_2D, v.t || v); gl.bindSampler(x.un, v.m || null); }
      else if (x.t === gl.FLOAT) typeof v === "number" ? gl.uniform1f(x.l, v) : gl.uniform1fv(x.l, v); else if (x.t === gl.FLOAT_VEC2) gl.uniform2fv(x.l, v); else if (x.t === gl.FLOAT_VEC3) gl.uniform3fv(x.l, v); else if (x.t === gl.FLOAT_VEC4) gl.uniform4fv(x.l, v); else if (x.t === gl.FLOAT_MAT4) gl.uniformMatrix4fv(x.l, false, v); else gl.uniform1i(x.l, v);
    }
  }
  llama(n = 0) { this.nc++; this.nt += n; }
  cubre(k, fb, w, h, ...U) { const gl = this.gl, o = this.pr[k]; gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, w, h); this.usa(o, ...U); gl.bindVertexArray(null); gl.bindBuffer(gl.ARRAY_BUFFER, this.tri); gl.enableVertexAttribArray(o.at.q); gl.vertexAttribPointer(o.at.q, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disableVertexAttribArray(o.at.q); this.llama(); }
  plano(k, ...U) { const gl = this.gl, o = this.pr[k]; this.usa(o, ...U); gl.bindVertexArray(null); gl.bindBuffer(gl.ARRAY_BUFFER, this.cuad); gl.enableVertexAttribArray(o.at.q); gl.vertexAttribPointer(o.at.q, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.disableVertexAttribArray(o.at.q); this.llama(); }

  // ---------- carga: lo indispensable para el primer cuadro; lo demás va llegando
  /** Prepara un nivel de calidad. La primera vez trae también luz, cielo y la primera parte del camino. Devuelve false si mientras tanto se pidió otro nivel. */
  async carga(nivel) {
    const gl = this.gl, N = NIVELES[nivel], vez = this.vez = (this.vez || 0) + 1, base = this.hecho ||= this.primero(); base.catch(() => { this.hecho = null; });
    const [fi, su] = await Promise.all([this.fijos(), this.arma(this.receta(nivel))]), pr = { ...fi, ...su }, [v, f] = await Promise.all([this.trae("sombras/pantalla.vert", "texto"), this.trae("../agua/olas.frag", "texto"), base]); if (vez !== this.vez) return false;
    if (this.lado !== N.olas) { const cab = "#version 300 es\nprecision highp float; precision highp int;\n" + (this.flota ? "" : "#define OLA8\n"), antes = this.olas; this.olas = new Olas(gl, this.mar, cab + "#define PROF 0.\n" + v, cab + f, N.olas); this.lado = N.olas; antes?.suelta(); }
    if (this.ani) for (const k of Object.keys(TEX)) { gl.bindTexture(gl.TEXTURE_2D, this.tex[k]); gl.texParameterf(gl.TEXTURE_2D, this.ani.TEXTURE_MAX_ANISOTROPY_EXT, N.ani); }
    this.pr = pr; this.nivel = nivel; this.atlas(); this.fuegos(); this.talla(true); if (!this.listo) { this.listo = true; this.resto(); } return true;
  }
  /** Los sombreadores que cambian con el nivel. mas: definiciones extra, para medir sin una parte. */
  receta(nivel, ...mas) { const N = NIVELES[nivel], C = ["comun.glsl"], M = ["CON_SOMBRA", `SOMBRA_B ${N.SOMBRA_B}`, `SOMBRA_N ${N.SOMBRA_N}`, ...mas]; return [["mat", "malla.vert", "material.frag", M, C], ["mat+t", "malla.vert", "material.frag", ["TALLA", ...M], C], ["espejo", "malla.vert", "material.frag", ["ESPEJO", "CON_SOMBRA", "SOMBRA_B 4", "SOMBRA_N 6", ...mas], C], ["agua", "agua.vert", "lago.frag", ["MASCARA", `AGUA_MUESTRAS ${N.AGUA_MUESTRAS}`, ...M], [...C, ">agua.glsl"]]]; }
  fijos() { const C = ["comun.glsl"], P = ["PROF 0."]; if (!this.fijosP) { this.fijosP = this.arma([["base", "pantalla.vert", "base.frag", P], ["une", "pantalla.vert", "une.frag", P], ["sombra", "malla.vert", "sombra.frag", []], ["cielo", "pantalla.vert", "cielo.frag", ["PROF 1."], C], ["brillo", "pantalla.vert", "brillo.frag", P], ["final", "pantalla.vert", "final.frag", P], ["copia", "pantalla.vert", "copia.frag", P], ["efectos", "efectos.vert", "efectos.frag", ["CON_FONDO"], C], ["hueco", "agua.vert", "hueco.frag", []]]); this.fijosP.catch(() => { this.fijosP = null; }); } return this.fijosP; }
  async primero() {
    const gl = this.gl, e = this.e, imgs = Object.entries(TEX).map(([k, n]) => this.imagen(n, k === "uHojas").then(t => [k, t])), cie = ["a", "b", "h"].map(n => Promise.all([this.imagen(`datos/cielo-${n}.webp`, false, false), this.imagen(`datos/cielo-${n}-o.webp`, false, false)])), ag = [this.trae("../agua/lugares.json", "json"), this.trae("../agua/constantes.json", "json")], J = this.J = await this.trae("datos/vuelo.json", "json"), una = this.parte(0);
    // la memoria de la tarjeta se aparta completa una sola vez; cada parte llena su tramo
    const b = [0, 0], tr = [0, 0]; for (const p of J.partes) p.g.forEach((x, k) => { if (x) { x.base = b[k]; x.tri0 = tr[k]; b[k] += x.v; tr[k] += Math.ceil(x.tri / GRUPO) * GRUPO; } });
    this.mesa = b.map((n, k) => { const vb = gl.createBuffer(), ps = k ? gl.createBuffer() : null, va = gl.createVertexArray(), nc = tr[k] / GRUPO; gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, Math.max(n, 1) * PASO, gl.STATIC_DRAW); if (ps) { gl.bindBuffer(gl.ARRAY_BUFFER, ps); gl.bufferData(gl.ARRAY_BUFFER, Math.max(n, 1) * 4, gl.STATIC_DRAW); }
      gl.bindVertexArray(va); gl.bindBuffer(gl.ARRAY_BUFFER, vb); for (const [a, c, t, z, o] of [["pos", 3, gl.FLOAT, false, 0], ["nor", 2, gl.SHORT, true, 12], ["uvm", 2, gl.FLOAT, false, 16], ["dato", 4, gl.UNSIGNED_BYTE, false, 24], ["luz", 4, gl.UNSIGNED_BYTE, true, 28]]) { gl.enableVertexAttribArray(LUGAR[a]); gl.vertexAttribPointer(LUGAR[a], c, t, z, PASO, o); } if (ps) { gl.bindBuffer(gl.ARRAY_BUFFER, ps); gl.enableVertexAttribArray(LUGAR.peso); gl.vertexAttribPointer(LUGAR.peso, 4, gl.UNSIGNED_BYTE, true, 0, 0); } gl.bindVertexArray(null);
      return { vb, ps, va, I: new Uint32Array(tr[k] * 3), r: new Uint8Array(tr[k] * 8).fill(255), h: new Uint8Array(tr[k]), c: new Float32Array(nc * 4), m: new Uint32Array(nc * 4), nc: 0, tri: 0 }; }); this.ibo = Object.fromEntries(["mat", "espejo", "sombra"].map(k => [k, gl.createBuffer()]));
    const pr = await this.fijos(), antes = this.pr; this.tex = Object.fromEntries(await Promise.all(imgs)); const pares = await Promise.all(cie); this.pr = pr; gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE);
    const ba = this.textura(256, 128, "RGBA16F", 1, "LINEAR", "REPEAT"); this.cubre("base", this.lienzoA(ba), 256, 128, { uSol: J.sol, uPolvo: e.polvo, uRebotes: e.rebotes }); const T = pares.map(([a, c]) => { const t = this.textura(a.w, a.h, "RGBA8", Math.floor(Math.log2(Math.max(a.w, a.h))) + 1); this.cubre("une", this.lienzoA(t), a.w, a.h, { uA: a, uB: c }); gl.bindTexture(gl.TEXTURE_2D, t); gl.generateMipmap(gl.TEXTURE_2D); gl.deleteTexture(a); gl.deleteTexture(c); return t; }); this.pr = antes;
    const g3 = v => [v[0] * G, v[1] * G, v[2] * G, (v[3] || 0) * G]; this.comun = { uSol: J.sol, uZA: this.cfg.agua_z, uBruma: [...e.bruma, 0], uVentana: g3(e.ventana), uVentanaB: g3(e.ventana_b), uVentanaH: g3(e.ventana_h), uOjo0: e.ojo, uBase: ba, uNubes: T[0], uNubesB: T[1], uHumoT: T[2], uRuido: this.tex.uRuido, uDetalle: 1, uFranja: [1.1, 8.3, .73], uT: 40 };
    const [l, c] = await Promise.all(ag); this.mar = prepara(l, c, e.agua.lugar, NORTE * G); this.aguas = [uniformes(this.mar), uniformes(prepara(l, c, "canal_de_barrio", NORTE * G))]; this.pon(await una, 0, true);
  }
  /** Una parte del camino, abierta en segundo plano. */
  async parte(p) {
    const x = this.J.partes[p], d = await (await this.trae(`datos/vuelo-${p}.bin`)).arrayBuffer(), luz = { cielo: this.J.cieloE, alto: this.J.sol[2] }; this.cajon.delete(`datos/vuelo-${p}.bin`);
    if (this.obrero === undefined) { try { this.obrero = typeof Worker === "undefined" ? null : new Worker(new URL("abre.js", import.meta.url), { type: "module" }); } catch { this.obrero = null; } if (this.obrero) { this.esperan = new Map(); this.obrero.onmessage = ({ data: m }) => { const e = this.esperan.get(m.id); this.esperan.delete(m.id); m.error ? e?.[1](new Error(m.error)) : e?.[0](m.g); }; this.obrero.onerror = () => { this.obrero = null; for (const e of this.esperan.values()) e[1](new Error("sin segundo plano")); this.esperan.clear(); }; } }
    if (this.obrero) try { return await new Promise((a, b) => { this.esperan.set(p, [a, b]); this.obrero.postMessage({ id: p, datos: d, g: x.g, luz }); }); } catch { /* se abre aquí mismo */ }
    return abre(d, x.g, luz);
  }
  /** Sube una parte a la tarjeta: de un jalón al principio; después, un pedazo por cuadro para que la cámara no brinque. */
  pon(g, p, ya) {
    const gl = this.gl, pasos = []; g.forEach((q, k) => { if (!q) return; const m = this.mesa[k], x = this.J.partes[p].g[k], n = 1 << 20; for (let a = 0; a < q.v.byteLength; a += n) pasos.push(() => { gl.bindBuffer(gl.ARRAY_BUFFER, m.vb); gl.bufferSubData(gl.ARRAY_BUFFER, x.base * PASO + a, new Uint8Array(q.v, a, Math.min(n, q.v.byteLength - a))); }); if (q.s) pasos.push(() => { gl.bindBuffer(gl.ARRAY_BUFFER, m.ps); gl.bufferSubData(gl.ARRAY_BUFFER, x.base * 4, q.s); }); pasos.push(() => { m.I.set(q.i, x.tri0 * 3); m.r.set(q.r, x.tri0 * 8); { const d = new Uint8Array(q.v); for (let t = 0, n = q.i.length / 3; t < n; t++) m.h[x.tri0 + t] = d[(q.i[t * 3] - x.base) * PASO + 24]; } m.c.set(q.c, x.tri0 / GRUPO * 4); m.m.set(q.m, x.tri0 / GRUPO * 4); }); });
    pasos.push(() => { g.forEach((q, k) => { if (q) { this.mesa[k].nc = this.J.partes[p].g[k].tri0 / GRUPO + q.m.length / 4; } }); this.partes = p + 1; this.olvida(); this.avisaParte?.(this.hasta); }); if (ya) pasos.forEach(f => f()); else this.cola.push(...pasos);
  }
  async resto() { for (let p = this.partes; p < this.J.partes.length; p++) for (let v = 0; ; v++) { try { this.pon(await this.parte(p), p, false); break; } catch (e) { if (v > 6) { this.sinRed?.(e); return; } await new Promise(r => setTimeout(r, 900 * 2 ** Math.min(v, 4))); } } }
  /** Hasta qué segundo ya se puede volar. */
  get hasta() { return this.partes < (this.J?.partes.length ?? 1) ? this.J.partes[this.partes].desde : this.dura; }

  // ---------- qué triángulos tocan en cada segundo
  olvida() { for (const l of this.listas.values()) if (l.b) this.gl.deleteBuffer(l.b); this.listas.clear(); this.recorte = null; }
  tramo(t) { return Math.min(Math.floor(t / this.J.tramo + 1e-6), this.J.tramos - 1); }
  lista(clases, a, z = a) {
    const id = `${clases}|${a}|${z}|${this.op.hojas}`, calva = !this.op.hojas; let l = this.listas.get(id); if (l) { this.listas.delete(id); this.listas.set(id, l); return l; }
    const ks = [0, 1, 2, 3].filter(k => clases >> k & 1), de = ((z >= 31 ? 0xffffffff : 2 ** (z + 1) - 1) & ~(2 ** a - 1)) >>> 0, S = this.libreta ||= new Uint32Array(3 * this.mesa.reduce((s, m) => s + m.I.length / 3, 0)), g = []; let o = 0; const n = [0, 0];
    this.mesa.forEach((m, q) => { const { I, r } = m, o0 = o; for (let c = 0; c < m.nc; c++) { let hay = 0; for (const k of ks) hay |= m.m[c * 4 + k]; if (!(hay & de)) continue; const p = o; for (let t = c * GRUPO, f = t + GRUPO; t < f; t++) if (!calva || m.h[t] !== HOJA) for (const k of ks) { const x = r[t * 8 + k * 2]; if (x !== 255 && x <= z && r[t * 8 + k * 2 + 1] >= a) { S[o] = I[t * 3]; S[o + 1] = I[t * 3 + 1]; S[o + 2] = I[t * 3 + 2]; o += 3; break; } } if (o > p) g.push(q, c, p, o - p); } n[q] = (o - o0) / 3; });
    l = { I: S.slice(0, o), g, n, b: null }; this.listas.set(id, l); if (this.listas.size > 14) { const [k, v] = this.listas.entries().next().value; if (v.b) this.gl.deleteBuffer(v.b); this.listas.delete(k); } return l;
  }
  sube(l) { const gl = this.gl; if (!l.b) { l.b = gl.createBuffer(); gl.bindVertexArray(null); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, l.b); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, l.I, gl.STATIC_DRAW); } return l; }
  /** Lo mismo, pero solo los grupos que pasan la prueba (cx, cy, cz, radio). */
  recorta(l, pasa, donde) { const gl = this.gl, S = this.libreta, n = [0, 0]; let o = 0; for (let i = 0; i < l.g.length; i += 4) { const q = l.g[i], c = l.g[i + 1] * 4, C = this.mesa[q].c; if (!pasa(C[c], C[c + 1], C[c + 2], C[c + 3])) continue; S.set(l.I.subarray(l.g[i + 2], l.g[i + 2] + l.g[i + 3]), o); o += l.g[i + 3]; n[q] += l.g[i + 3] / 3; } gl.bindVertexArray(null); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.ibo[donde]); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, S.subarray(0, o), gl.DYNAMIC_DRAW); return { n, b: this.ibo[donde] }; }
  malla(k, l, U, a = 0, cuantos = Infinity) {
    const gl = this.gl, T = Object.fromEntries(Object.keys(TEX).map(t => [t, this.tex[t]])), Q = { uP0: [0, 0, 0], uP1: [1, 1, 1], uM0: [0, 0], uM1: [1, 1] }, z = Math.min(a + cuantos, l.n[0] + l.n[1]); gl.disable(gl.CULL_FACE);
    for (const [q, d, h] of [[0, a, Math.min(z, l.n[0])], [1, Math.max(a, l.n[0]), z]]) { if (h <= d) continue; this.usa(q && this.pr[k + "+t"] || this.pr[k], T, Q, U); gl.bindVertexArray(this.mesa[q].va); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, l.b); gl.drawElements(gl.TRIANGLES, (h - d) * 3, gl.UNSIGNED_INT, d * 12); this.llama(h - d); } gl.bindVertexArray(null); return z;
  }

  // ---------- cámara
  en(A, t) { const x = entre(t / this.ruta.paso, 0, A.length - 1.0001), i = Math.floor(x), f = x - i, P = [i - 1, i, i + 1, i + 2].map(k => A[entre(k, 0, A.length - 1)]); return P[1].map((_, k) => .5 * (2 * P[1][k] + (P[2][k] - P[0][k]) * f + (2 * P[0][k] - 5 * P[1][k] + 4 * P[2][k] - P[3][k]) * f * f + (3 * P[1][k] - P[0][k] - 3 * P[2][k] + P[3][k]) * f ** 3)); }
  camara() {
    const e = this.e, as = this.as, an = as > 1.02, q = this.en(an ? this.ruta.ancho : this.ruta.alto, this.t), ojo = q.slice(0, 3), t = an ? Math.tan(q[6] * G / 2) * Math.min(1, 16 / 9 / as) : Math.tan(q[7] * G / 2) / Math.max(as, .455), g = 1 / t, pie = 2 * (an ? q[8] : q[9]) - 1, corre = q[10] * Math.max(0, 1 - Math.hypot(this.gira, this.alza) / 9), n = clave(e.claves.cerca, this.t, true), z = e.lejos;
    let a = uni([q[3] - ojo[0], q[4] - ojo[1], q[5] - ojo[2]]); if (this.gira || this.alza) { const r = Math.atan2(a[1], a[0]) + this.gira * G, h = entre(Math.asin(a[2]) + this.alza * G, -1.2, 1.2); a = [Math.cos(h) * Math.cos(r), Math.cos(h) * Math.sin(r), Math.sin(h)]; }
    const qi = uni([a[0], a[1], 0]), d = [qi[1], -qi[0], 0], u = cruz(d, a), V = filas([[...d, -punto(d, ojo)], [...u, -punto(u, ojo)], [...a.map(x => -x), punto(a, ojo)], [0, 0, 0, 1]]), pro = (k, m = 1) => filas([[k / as, 0, -2 * corre * m, 0], [0, k, -pie * m, 0], [0, 0, (z + n) / (n - z), 2 * z * n / (n - z)], [0, 0, -1, 0]]), VP = por(pro(g), V);
    this.cam = { ojo, a, g, n, z, VP: f32(VP), VPE: f32(por(pro(g / 1.12), V)), VPi: f32(inversa(VP)), orilla: por(pro(g / 1.22, .9), V) };
    this.com = { ...this.comun, uOjo: ojo, uVP: this.cam.VP, uVPi: this.cam.VPi, uExp: clave(e.claves.exposicion, this.t, true) }; const w = clave(e.claves.canal, this.t), [A, B] = this.aguas, m = (x, y) => typeof x === "number" ? x * (1 - w) + y * w : Array.from(x, (v, i) => v * (1 - w) + y[i] * w); this.optica = { ...A, ...Object.fromEntries(["uAguaA", "uAguaBB", "uAguaR", "uAguaFondo", "uAguaProf"].map(k => [k, m(A[k], B[k])])) };
  }
  /** Prueba de «cae en el cuadro» para una esfera, con la orilla un poco más ancha que lo que se ve. */
  enCuadro(M, espejo) { const zA = 2 * this.cfg.agua_z, P = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([sx, sy]) => { const p = [0, 1, 2, 3].map(c => M[c * 4 + 3] + sx * M[c * 4] + sy * M[c * 4 + 1]), l = Math.hypot(p[0], p[1], p[2]); return p.map(x => x / l); }); return (x, y, z, r) => { const h = espejo ? zA - z : z; for (const p of P) if (p[0] * x + p[1] * y + p[2] * h + p[3] < -r) return false; return true; }; }

  // ---------- sombras del sol: cuatro zonas alrededor de lo que se ve; se rehacen de a poco en un espacio libre y se cambian al terminar
  atlas() { const gl = this.gl, L = Math.min(NIVELES[this.nivel].sombra, Math.floor(this.maxT / 3)); if (this.L === L) return; this.L = L; if (this.sombraT) gl.deleteTexture(this.sombraT); this.sombraT = this.textura(L * 3, L * 2, "DEPTH_COMPONENT24", 1, "NEAREST"); this.fSombra ||= gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fSombra); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.sombraT, 0); gl.drawBuffers([gl.NONE]); this.zonas = [{}, {}, {}, {}]; this.obra = null; this.salto = true; }
  quiere(t) { const A = this.ruta.zonas, x = entre(t / this.ruta.paso, 0, A.length - 1.001), i = Math.floor(x), f = x - i, o = this.cam.ojo, c = Math.cos(this.gira * G), s = Math.sin(this.gira * G); return A[i].map((a, k) => { const q = a.map((v, j) => v * (1 - f) + A[i + 1][k][j] * f), dx = q[0] - o[0], dy = q[1] - o[1]; return this.gira ? [o[0] + dx * c - dy * s, o[1] + dx * s + dy * c, q[2], q[3]] : q; }); }
  /** Qué tan vieja está una zona: más de 1, hay que rehacerla. */
  vieja(z, q, k) { if (!z.r) return 99; if (k < z.a || k > z.z) return 50; return Math.max(Math.hypot(q[0] - z.c[0], q[1] - z.c[1], q[2] - z.c[2]) / (.13 * z.r), Math.abs(Math.log(q[3] / z.r)) / Math.log(1.16)); }
  sombras(corre, tope) {
    const gl = this.gl, k = this.tramo(this.t), L = this.L; let resta = tope;
    while (resta > 0) {
      if (!this.obra) {
        const Q = this.quiere(entre(this.t + (corre ? .3 * corre : 0), 0, this.dura)), v = this.zonas.map((z, i) => this.vieja(z, Q[i], k)), i = v.indexOf(Math.max(...v)); if (v[i] <= 1) break;
        const J = this.J, d = J.sol, rr = uni(cruz([0, 0, 1], d)), uu = cruz(d, rr), r = 1.12 ** Math.round(Math.log(Q[i][3]) / Math.log(1.12)), f = r * 1.6 + 70, te = 2 * r / L; let c = Q[i].slice(0, 3); const mu = (e) => { const x = punto(c, e), m = x - Math.round(x / te) * te; c = c.map((y, j) => y - e[j] * m); }; mu(rr); mu(uu);      // la zona se mueve de punto en punto entero: así la orilla de las sombras no tiembla
        const M = f32(filas([[...rr.map(x => x / r), -punto(rr, c) / r], [...uu.map(x => x / r), -punto(uu, c) / r], [...d.map(x => -x / f), punto(d, c) / f], [0, 0, 0, 1]])), usados = this.zonas.map(z => z.s), s = [...Array(RANURAS).keys()].find(x => !usados.includes(x)), z = Math.min(k + 2, this.tramo(this.hasta - .001)), cx = punto(rr, c), cy = punto(uu, c);
        this.obra = { i, s, M, c, r, f, a: k, z, va: 0, l: this.recorta(this.lista(SOMBRA, k, z), (x, y, h, ra) => Math.abs(rr[0] * x + rr[1] * y + rr[2] * h - cx) < r + ra && Math.abs(uu[0] * x + uu[1] * y + uu[2] * h - cy) < r + ra, "sombra") };
      }
      const o = this.obra, x = o.s % 3 * L, y = (o.s / 3 | 0) * L; gl.bindFramebuffer(gl.FRAMEBUFFER, this.fSombra); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LESS); gl.depthMask(true); gl.disable(gl.BLEND); if (!o.va) { gl.enable(gl.SCISSOR_TEST); gl.scissor(x, y, L, L); gl.clearDepth(1); gl.clear(gl.DEPTH_BUFFER_BIT); gl.disable(gl.SCISSOR_TEST); } gl.viewport(x, y, L, L);
      gl.enable(gl.SCISSOR_TEST); gl.scissor(x, y, L, L); const n = o.l.n[0] + o.l.n[1], va = n ? this.malla("sombra", o.l, { uVP: o.M }, o.va, resta) : 0; gl.disable(gl.SCISSOR_TEST); resta -= Math.max(va - o.va, 1); o.va = va; if (va >= n) { this.zonas[o.i] = { s: o.s, M: o.M, c: o.c, r: o.r, f: o.f, a: o.a, z: o.z }; this.obra = null; this.vS++; this.uS = null; if (!this.salto) break; }
    }
    if (!this.zonas.every(z => z.r)) return false; if (!this.uS) { const M = new Float32Array(64), I = new Float32Array(16), R = new Float32Array(8); this.zonas.forEach((z, i) => { M.set(z.M, i * 16); I.set([2 * z.r, .02 * z.r / 14 / (2 * z.f) + 1e-5, entre(z.r * .1, 1.5, 12), 2 * z.f], i * 4); R.set([z.s % 3 / 3, (z.s / 3 | 0) / 2], i * 2); }); this.uS = { uSombra: { t: this.sombraT, m: this.mCompara }, uSombraZ: { t: this.sombraT, m: this.mCrudo }, uSM: M, uSMi: I, uSR: R, uSE: [1 / 3, .5], uNS: 4 }; }
    if (this.obra) return false; const Q = this.quiere(this.t); return this.zonas.every((z, i) => this.vieja(z, Q[i], k) <= 1);
  }

  // ---------- tamaños: el lienzo, el cuadro en movimiento y el cuadro quieto
  talla(obliga = false) {
    if (!this.listo && !obliga) return false; const N = NIVELES[this.nivel], r = this.lienzo.getBoundingClientRect(), dpr = window.devicePixelRatio || 1, w = Math.max(1, r.width), h = Math.max(1, r.height), k = d => Math.min(d, Math.sqrt(N.tope / (w * h))), clv = [this.nivel, w, h, dpr].join(); if (!obliga && clv === this.clv) return false; this.clv = clv;
    const dl = k(Math.min(dpr, N.lienzo)), tam = d => [w, h].map(x => entre(Math.round(x * d), 2, this.maxT)); [this.lienzo.width, this.lienzo.height] = tam(dl); this.Q = tam(k(Math.max(dl, Math.min(dl * 2, N.quieto * Math.max(1, dl))))); this.V = tam(k(Math.max(dl, N.vivo))); this.as = w / h; this.suelta("quieto"); this.suelta("vivo"); this.vivo = this.mesaDe(tam(k(dl * N.mov) * this.op.escala), null, true); this.calma = 0; this.firma = ""; return true;
  }
  limpia(...x) { const gl = this.gl; for (const t of x) if (t instanceof WebGLTexture) gl.deleteTexture(t); else if (t instanceof WebGLFramebuffer) gl.deleteFramebuffer(t); else if (t instanceof WebGLRenderbuffer) gl.deleteRenderbuffer(t); }
  suelta(k) { const q = this[k]; if (q) this.limpia(...Object.values(q).flat(), ...q.br.flatMap(b => [b.t, b.f])); this[k] = null; }
  varias(w, h) { const gl = this.gl, m = Math.min(this.op.muestras, this.maxM), rb = f => { const r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, m, f, w, h); return r; }, c = rb(gl.RGBA8), d = rb(gl.DEPTH_COMPONENT24), f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, c); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d); return [f, c, d]; }
  pasa(de, a, w, h, bits) { const gl = this.gl; gl.bindFramebuffer(gl.READ_FRAMEBUFFER, de); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, a); if (bits & gl.COLOR_BUFFER_BIT) gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT, gl.NEAREST); if (bits & gl.DEPTH_BUFFER_BIT) gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.DEPTH_BUFFER_BIT, gl.NEAREST); }
  /** Las superficies donde se dibuja un cuadro. E: tamaño de la escena; S: tamaño donde se juntan agua, fuego y brillo (si no se dice, el mismo). */
  mesaDe(E, S, guarda) {
    const gl = this.gl, [W, H] = E, [w, h] = S || E, k = NIVELES[this.nivel].espejo, ew = Math.max(2, Math.round(W * k)), eh = Math.max(2, Math.round(H * k)), o = { E, S: S || E, X: [ew, eh], debajo: this.textura(W, H, "RGBA8"), z: this.textura(W, H, "DEPTH_COMPONENT24", 1, "NEAREST"), escena: this.textura(W, H, "RGBA8"), espejo: this.textura(ew, eh, "RGBA8", Math.floor(Math.log2(Math.max(ew, eh))) + 1), espejoZ: this.textura(ew, eh, "DEPTH_COMPONENT24", 1, "NEAREST"), sale: this.textura(w, h, "RGBA8"), br: [] };
    if (this.ani) { gl.bindTexture(gl.TEXTURE_2D, o.espejo); gl.texParameterf(gl.TEXTURE_2D, this.ani.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(NIVELES[this.nivel].ani * 2, gl.getParameter(this.ani.MAX_TEXTURE_MAX_ANISOTROPY_EXT))); }
    o.fDebajo = this.lienzoA(o.debajo, o.z); o.fEscena = this.lienzoA(o.escena); o.fEspejo = this.lienzoA(o.espejo, o.espejoZ); o.fSale = this.lienzoA(o.sale); let a = w, b = h; for (let i = 0; i < 5; i++) { a = Math.max(a >> 1, 1); b = Math.max(b >> 1, 1); const t = this.textura(a, b, "RGBA8"); o.br.push({ t, f: this.lienzoA(t), w: a, h: b }); }
    if (guarda) { o.ms = this.varias(W, H); o.me = this.varias(ew, eh); } return o;
  }

  // ---------- la escena, sin lo que se mueve solo
  /** Lo que se ve en el agua al voltear: cerca del agua, todo; dentro del canal, sin lo chico; desde arriba, solo lo que se refleja de frente. Si junto con la escena no cabe en el tope, baja al siguiente. */
  reflejo(k, c) { const pasa = this.enCuadro(c.orilla, true); let r; for (const l of [FRENTE | LADO | ESPEJO, LADO | ESPEJO, ESPEJO].slice(this.t < 9 ? 0 : this.t < 16 ? 1 : 2)) { r = this.recorta(this.lista(l, k), pasa, "espejo"); if (this.nm + r.n[0] + r.n[1] <= 128000) break; } return r; }
  /** Lo que toca dibujar en este cuadro, de frente y en el espejo del agua. */
  elige() {
    const c = this.cam, k = this.tramo(this.t), volteada = !!(this.gira || this.alza); let lm, le; if (volteada) { const id = [k, Math.round(this.gira / 3), Math.round(this.alza / 3), Math.round(this.t * 5), this.as, this.partes].join(); if (this.recorte?.id !== id) { const m = this.recorta(this.lista(FRENTE | LADO, k), this.enCuadro(c.orilla), "mat"); this.nm = m.n[0] + m.n[1]; this.recorte = { id, m, e: this.reflejo(k, c) }; } lm = this.recorte.m; le = this.recorte.e; } else { lm = this.sube(this.lista(FRENTE, k)); le = this.sube(this.lista(ESPEJO, k)); }
    this.toca = { lm, le, n: lm.n[0] + lm.n[1] + le.n[0] + le.n[1] };
  }
  escena(o) {
    const { lm, le } = this.toca, gl = this.gl, [W, H] = o.E, [w, h] = o.X, c = this.cam, CD = gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT, ms = o.ms || this.varias(W, H), me = o.me || this.varias(w, h), abre_ = f => { gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.clearColor(0, 0, 0, 0); gl.clearDepth(1); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LESS); gl.depthMask(true); gl.disable(gl.BLEND); gl.clear(CD); }, f = ms[0];
    const U = { ...this.com, uTam: o.E, uPx: 2 / c.g / H, ...this.uS }; abre_(f); gl.viewport(0, 0, W, H); gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); this.malla("mat", lm, U); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.depthFunc(gl.LEQUAL); this.cubre("cielo", f, W, H, U); gl.depthFunc(gl.LESS);
    gl.disable(gl.DEPTH_TEST); gl.colorMask(false, false, false, true); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.colorMask(true, true, true, true); this.pasa(f, o.fDebajo, W, H, CD);      // la opacidad queda en 1: abajo se usa para saber dónde hay agua
    gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.enable(gl.DEPTH_TEST); gl.depthMask(false); this.plano("hueco", { uVP: c.VP, uOjoA: [c.ojo[0], c.ojo[1], this.cfg.agua_z] }); gl.depthMask(true); this.pasa(f, o.fEscena, W, H, gl.COLOR_BUFFER_BIT); if (!o.ms) this.limpia(...ms);      // el agua se dibuja aparte: aquí solo se le deja su hueco, con la orilla suave
    if (!this.op.reflejo) return; abre_(me[0]); gl.viewport(0, 0, w, h); this.malla("espejo", le, { ...this.com, uTam: o.X, uPx: 2 * 1.12 / c.g / h, ...this.uS, uVP: c.VPE }); this.pasa(me[0], o.fEspejo, w, h, CD); gl.bindTexture(gl.TEXTURE_2D, o.espejo); gl.generateMipmap(gl.TEXTURE_2D); if (!o.me) this.limpia(...me);
  }
  fuegos() { const gl = this.gl, N = NIVELES[this.nivel].humo, I = []; for (const f of this.e.fuegos) { for (let k = 0; k < N; k++) I.push(...f.slice(0, 3), 1, 0, 0, k * 2.096 / N + f[1] * .077, f[3]); for (const [an, al, z] of [[1.05, 1.30, 0], [.85, 1, .37], [.70, .72, .71]]) I.push(...f.slice(0, 3), 0, an * f[3], al * f[3], f[1] * .37 + f[0] * .11 + z, f[3]); } if (this.ef) gl.deleteBuffer(this.ef); this.ef = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.ef); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(I), gl.STATIC_DRAW); this.nef = I.length / 8; }
  /** Junta la escena con las olas, el fuego, el humo y el brillo, y la pasa a la pantalla. */
  junta(o, reloj) {
    const gl = this.gl, [W, H] = o.S, c = this.cam, e = this.e; if (this.op.agua) { this.olas.mueve(reloj, this.tri); this.nc += 3; } for (let i = 0; i < 16; i++) gl.bindSampler(i, null); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); this.cubre("copia", o.fSale, W, H, { uDe: o.escena }); const U = { ...this.com, uT: reloj, uTam: o.S, uPx: 2 / c.g / H };
    gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE_MINUS_DST_ALPHA, gl.ONE, gl.ZERO, gl.ONE); if (this.op.agua) this.plano("agua", U, this.uS, this.optica, { uEspejo: o.espejo, uEspejoZ: { t: o.espejoZ, m: this.mCrudo }, uFrente: c.a, uDebajo: o.debajo, uDebajoZ: { t: o.z, m: this.mCrudo }, uMascara: o.escena, uVPE: c.VPE, uAbrigo: this.abrigo, uOrilla: [...e.agua.orilla, this.qi0[0], this.qi0[1]], uCieloE: this.J.cieloE, uLejos: [c.n, c.z], uOjoA: [c.ojo[0], c.ojo[1], this.cfg.agua_z], uOlas0: this.olas.tex[0], uOlas1: this.olas.tex[1], uOlas2: this.olas.tex[2] });
    if (this.t > 16) { const q = this.pr.efectos; gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); this.usa(q, U, { uDebajoZ: { t: o.z, m: this.mCrudo } }); gl.bindVertexArray(null); gl.bindBuffer(gl.ARRAY_BUFFER, this.cuad); gl.enableVertexAttribArray(q.at.q); gl.vertexAttribPointer(q.at.q, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, this.ef); for (const [k, i] of [["a", 0], ["b", 16]]) { gl.enableVertexAttribArray(q.at[k]); gl.vertexAttribPointer(q.at[k], 4, gl.FLOAT, false, 32, i); gl.vertexAttribDivisor(q.at[k], 1); } gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.nef); this.llama(this.nef * 2); for (const k of ["a", "b"]) { gl.vertexAttribDivisor(q.at[k], 0); gl.disableVertexAttribArray(q.at[k]); } gl.disableVertexAttribArray(q.at.q); } gl.disable(gl.BLEND);
    let de = o.sale; if (this.op.brillo) o.br.forEach((b, i) => { this.cubre("brillo", b.f, b.w, b.h, { uDe: de, uPrimera: i ? 0 : 1 }); de = b.t; }); this.cubre("final", null, this.lienzo.width, this.lienzo.height, { uImagen: o.sale, uB1: o.br[2].t, uB2: o.br[3].t, uB3: o.br[4].t, uExp: this.com.uExp, uBrillo: e.brillo, uTono: e.tono });
  }
  /** Un cuadro. t: segundo del vuelo; gira y alza: hacia dónde se voltea, en grados; reloj: segundos de las olas y el fuego; d: segundos desde el cuadro anterior. Devuelve false si todavía está armando las sombras de un lugar nuevo (la imagen de antes se queda). */
  cuadro({ t, gira = 0, alza = 0, reloj, d = .016 }) {
    if (!this.listo) return false; this.nc = this.nt = 0; this.cola.shift()?.(); t = entre(t, 0, Math.min(this.dura, this.hasta - 1e-4 + (this.hasta >= this.dura ? 1e-4 : 0))); const dt = t - this.t, mueve = dt !== 0 || gira !== this.gira || alza !== this.alza; if (Math.abs(dt) > .6 || Math.abs(gira - this.gira) > 20) this.salto = true; this.t = t; this.gira = gira; this.alza = alza; this.calma = mueve ? 0 : this.calma + d; this.camara(); this.elige();
    const N = NIVELES[this.nivel], al = this.sombras(mueve && !this.salto ? Math.sign(dt) : 0, this.salto ? 140000 : Math.max(2000, Math.min(N.tanda, 148000 - this.toca.n))); if (this.salto) { this.salto = !al; if (!al || this.nt + this.toca.n > 148000) { this.anota(); return false; } }      // si las sombras y la escena no caben juntas en el tope, la escena se dibuja en el cuadro que sigue
    const firma = [t, gira, alza, this.vS, this.partes].join(); if (this.calma > .25 && al) { if (!this.quieto) this.quieto = this.mesaDe(this.Q, this.V, false); if (this.firma !== firma) { this.escena(this.quieto); this.firma = firma; } this.junta(this.quieto, reloj); this.cual = this.quieto; } else { this.escena(this.vivo); this.junta(this.vivo, reloj); this.cual = this.vivo; } this.anota(); return true;
  }
  anota() { this.masT = Math.max(this.masT, this.nt); this.masC = Math.max(this.masC, this.nc); }
  huella() { const gl = this.gl, [W, H] = this.cual.S, w = Math.min(400, W >> 1), h = Math.min(400, H >> 1), b = new Uint8Array(w * h * 4); gl.bindFramebuffer(gl.FRAMEBUFFER, this.cual.fSale); gl.readPixels(this.t < 20 ? (W - w) >> 1 : W - w, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, b); let s = 7; for (let i = 0; i < b.length; i += 4) s = (Math.imul(s, 31) + b[i] + b[i + 1] * 3) | 0; return s; }
  cuenta() { return { triangulos: this.nt, llamadas: this.nc, mas_triangulos: this.masT, mas_llamadas: this.masC, quieto: this.Q.join("×"), movimiento: this.vivo.E.join("×"), lienzo: `${this.lienzo.width}×${this.lienzo.height}`, partes: this.partes, error: this.gl.getError() }; }
}
