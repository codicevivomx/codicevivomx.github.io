// escena.js — dibuja el Templo Mayor con WebGL2 directo (sin librerías). Una geometría, una luz horneada y un recorrido; cada estilo trae sus
// sombreadores, su cielo y sus texturas. Los mismos sombreadores se revisan con fuentes/vista.py.
const G = Math.PI / 180, LEE = new URL(".", import.meta.url);
const TIPOS = { atlas: ["ATLAS"], v: [], talla: ["TALLA"], copa: ["COPA"], agua: ["AGUA"] };
const LUZ = ["uL1", "uL2", "uL3"];
export function sirve() { try { const c = document.createElement("canvas").getContext("webgl2"); if (!c || typeof DecompressionStream === "undefined") return false; c.getExtension("WEBGL_lose_context")?.loseContext(); return true; } catch { return false; } }

// ---------- traer archivos contando los bytes de verdad ----------
export class Descarga {
  constructor(pesos, avisa) { this.pesos = pesos; this.avisa = avisa; this.hechos = new Map(); this.total = 0; this.bajado = 0; }
  pide(nombres) { for (const n of nombres) if (!this.hechos.has(n)) this.total += this.pesos[n] || 0; }
  async trae(n) {
    if (this.hechos.has(n)) return this.hechos.get(n);
    const p = (async () => {
      const r = await fetch(new URL(n, LEE)); if (!r.ok) throw new Error(`${n}: ${r.status}`); if (!r.body) { const b = await r.blob(); this.suma(this.pesos[n] || b.size); return b; }
      const l = r.body.getReader(), partes = []; let mio = 0; for (;;) { const { done, value } = await l.read(); if (done) break; partes.push(value); mio += value.length; this.suma(value.length); } this.suma((this.pesos[n] || mio) - mio); return new Blob(partes);
    })(); this.hechos.set(n, p); p.catch(() => this.hechos.delete(n)); return p;
  }
  suma(b) { this.bajado += b; this.avisa?.(Math.min(1, this.bajado / Math.max(1, this.total))); }
  async texto(n) { return (await this.trae(n)).text(); }
}
// deshace: bytes separados por columna, diferencias y zigzag (fuentes/empaca.py)
function decod(b, r) {
  const T = { u1: Uint8Array, u2: Uint16Array, u4: Uint32Array, i1: Int8Array }[r.t], w = T.BYTES_PER_ELEMENT, c = r.c, n = r.n / c, s = new (w === 1 ? Uint8Array : w === 2 ? Uint16Array : Uint32Array)(r.n);
  for (let k = 0; k < c; k++) { let a = 0; const o = r.o + k * w * n; for (let i = 0, j = k; i < n; i++, j += c) { let u = b[o + i]; if (w > 1) u |= b[o + n + i] << 8; if (w > 2) u = (u | (b[o + 2 * n + i] << 16) | (b[o + 3 * n + i] << 24)) >>> 0; a += u & 1 ? -((u >>> 1) + 1) : u >>> 1; s[j] = a; } }
  return r.t === "i1" ? new Int8Array(s.buffer) : s;
}
const GLT = { u1: 5121, u2: 5123, u4: 5125, i1: 5120 };
const suave = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], punto = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], uni = a => { const l = Math.hypot(...a); return a.map(x => x / l); };
function inv(m) {               // inversa de 4×4 por columnas
  const a = Array.from(m), o = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  for (let i = 0; i < 4; i++) { let p = i; for (let k = i + 1; k < 4; k++) if (Math.abs(a[i * 4 + k]) > Math.abs(a[i * 4 + p])) p = k; for (let c = 0; c < 4; c++) { [a[c * 4 + i], a[c * 4 + p]] = [a[c * 4 + p], a[c * 4 + i]]; [o[c * 4 + i], o[c * 4 + p]] = [o[c * 4 + p], o[c * 4 + i]]; } const d = a[i * 4 + i]; for (let c = 0; c < 4; c++) { a[c * 4 + i] /= d; o[c * 4 + i] /= d; } for (let k = 0; k < 4; k++) if (k !== i) { const f = a[i * 4 + k]; for (let c = 0; c < 4; c++) { a[c * 4 + k] -= f * a[c * 4 + i]; o[c * 4 + k] -= f * o[c * 4 + i]; } } }
  return new Float32Array(o);
}

export class Escena {
  constructor(lienzo, cfg, recorrido, descarga) {
    this.lienzo = lienzo; this.cfg = cfg; this.rec = recorrido.muestras; this.bajar = descarga; this.dura = (this.rec.length - 1) / 10; this.estilos = {}; this.imagenes = new Map(); this.escala = 1; this.mirada = [0, 0]; this.cuenta = { tri: 0, llam: 0 };
    const gl = this.gl = lienzo.getContext("webgl2", { antialias: true, alpha: false, depth: true, stencil: false, powerPreference: "high-performance", preserveDrawingBuffer: false }); if (!gl) throw new Error("sin WebGL2");
    this.ani = gl.getExtension("EXT_texture_filter_anisotropic"); this.par = gl.getExtension("KHR_parallel_shader_compile"); this.maxT = gl.getParameter(gl.MAX_TEXTURE_SIZE);
  }
  // archivos que necesita cada parte; la página los suma para el avance
  static comunes(cfg) { return ["datos/malla.json", "datos/malla.bin", "datos/efectos.json", "sombras/malla.vert", "sombras/comun.frag", "sombras/cielo.vert", "sombras/efectos.vert", "sombras/efectos.frag", ...["T", "S"].flatMap(g => [1, 2, 3].map(i => `datos/luz-${g}-${i}.webp`)), "datos/ruido.webp", "datos/grietas.webp", "datos/laja.webp"]; }
  static propios(cfg, e) { const s = cfg.estilos[e]; return [`sombras/estilo-${e}.frag`, `datos/${s.cielo}`, ...(s.orillas ? ["datos/orillas.json", "datos/orillas.bin", "sombras/orillas.vert"] : []), ...(s.sierra ? ["datos/sierra.webp", "datos/sierra-a.webp"] : []), ...Object.values(s.texturas).map(t => `datos/${t}`)]; }
  async textura(n, repite = true) {
    if (!this.imagenes.has(n)) this.imagenes.set(n, (async () => {
      const gl = this.gl; let im = await createImageBitmap(await this.bajar.trae(`datos/${n}`), { premultiplyAlpha: "none", colorSpaceConversion: "none" }); if (im.width > this.maxT) im = await createImageBitmap(im, { resizeWidth: this.maxT, resizeHeight: Math.round(im.height * this.maxT / im.width), resizeQuality: "high" });
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, gl.RGB, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      const w = repite ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w); if (this.ani && repite) gl.texParameterf(gl.TEXTURE_2D, this.ani.TEXTURE_MAX_ANISOTROPY_EXT, 4); im.close?.(); return t;
    })()); return this.imagenes.get(n);
  }
  async infla(n) { return new Uint8Array(await new Response((await this.bajar.trae(n)).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()); }
  async base() {
    const gl = this.gl, b = this.bajar, j = JSON.parse(await b.texto("datos/malla.json")), crudo = await this.infla("datos/malla.bin");
    this.mallas = []; let vez = performance.now();
    for (const m of j.mallas) {
      const o = { nombre: m.nombre, tipo: m.tipo, luz: m.luz, p: m.p, m: m.m, att: {}, tri: m.tri }; for (const [k, r] of Object.entries(m.a)) { const v = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, v); gl.bufferData(gl.ARRAY_BUFFER, decod(crudo, r), gl.STATIC_DRAW); o.att[k] = [v, r.c, GLT[r.t], !!r.z]; }
      o.ib = gl.createBuffer(); gl.bindVertexArray(null); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, o.ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, decod(crudo, m.i), gl.STATIC_DRAW); o.it = GLT[m.i.t]; o.n = m.i.n; this.mallas.push(o); if (performance.now() - vez > 24) { await new Promise(r => setTimeout(r)); vez = performance.now(); }
    }
    const ef = new Float32Array(JSON.parse(await b.texto("datos/efectos.json")).piezas.flat()); this.nef = ef.length / 8; this.efb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.efb); gl.bufferData(gl.ARRAY_BUFFER, ef, gl.STATIC_DRAW);
    this.cuadro = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.cuadro); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); this.trian = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.trian); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    this.tcom = { uRuido: await this.textura("ruido.webp"), uGrietas: await this.textura("grietas.webp"), uLaja: await this.textura("laja.webp") }; this.tluz = {}; for (const g of ["T", "S"]) this.tluz[g] = await Promise.all([1, 2, 3].map(i => this.textura(`luz-${g}-${i}.webp`, false)));
  }
  programa(vs, fs) { const gl = this.gl, p = gl.createProgram(), h = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(p, x); return x; }; const a = h(gl.VERTEX_SHADER, vs), b = h(gl.FRAGMENT_SHADER, fs); gl.linkProgram(p); return { p, a, b }; }
  async listo(q) {
    const gl = this.gl; if (this.par) while (!gl.getProgramParameter(q.p, this.par.COMPLETION_STATUS_KHR)) await new Promise(r => setTimeout(r, 12));
    if (!gl.getProgramParameter(q.p, gl.LINK_STATUS)) throw new Error("sombreador: " + (gl.getShaderInfoLog(q.a) || "") + (gl.getShaderInfoLog(q.b) || "") + (gl.getProgramInfoLog(q.p) || ""));
    q.u = {}; for (let i = 0, n = gl.getProgramParameter(q.p, gl.ACTIVE_UNIFORMS); i < n; i++) { const x = gl.getActiveUniform(q.p, i), k = x.name.replace("[0]", ""); q.u[k] = gl.getUniformLocation(q.p, x.name); } q.at = {}; for (let i = 0, n = gl.getProgramParameter(q.p, gl.ACTIVE_ATTRIBUTES); i < n; i++) { const x = gl.getActiveAttrib(q.p, i); q.at[x.name] = gl.getAttribLocation(q.p, x.name); } return q;
  }
  async estilo(e) {
    if (this.estilos[e]) return this.estilos[e];
    const gl = this.gl, b = this.bajar, c = this.cfg.estilos[e], cab = (...d) => "#version 300 es\nprecision highp float; precision highp int; precision highp sampler2D;\n" + d.map(x => `#define ${x}\n`).join("");
    const [mv, co, es, cv, ev, ef] = await Promise.all(["malla.vert", "comun.frag", `estilo-${e}.frag`, "cielo.vert", "efectos.vert", "efectos.frag"].map(n => b.texto("sombras/" + n))), P = {};
    for (const [t, d] of Object.entries(TIPOS)) P[t] = this.programa(cab(...d) + mv, cab(...d) + co + es); P.cielo = this.programa(cab("CIELO") + cv, cab("CIELO") + co + es); P.ef = this.programa(cab() + ev, cab("ESTILO_" + e.toUpperCase()) + ef); if (c.orillas) P.orilla = this.programa(cab() + await b.texto("sombras/orillas.vert"), cab("CIELO", "ORILLA") + co + es);
    const tex = { ...this.tcom, uCielo: await this.textura(c.cielo, false) }; if (c.sierra) { tex.uSierra = await this.textura("sierra.webp", false); tex.uSierraA = await this.textura("sierra-a.webp", false); } for (const [u, t] of Object.entries(c.texturas)) tex[u] = await this.textura(t);
    for (const q of Object.values(P)) await this.listo(q);
    const s = { e, c, P, tex, va: [] }; const une = (q, l) => { const v = gl.createVertexArray(); gl.bindVertexArray(v); for (const [k, [bu, n, t, z, paso, des, inst]] of Object.entries(l)) { const i = q.at[k]; if (i === undefined) continue; gl.bindBuffer(gl.ARRAY_BUFFER, bu); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, t, z, paso || 0, des || 0); if (inst) gl.vertexAttribDivisor(i, 1); } return v; };
    for (const m of this.mallas) { const v = une(P[m.tipo], m.att); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.ib); s.va.push(v); }
    s.vc = une(P.cielo, { pos2: [this.trian, 2, gl.FLOAT, false] }); s.ve = une(P.ef, { q: [this.cuadro, 2, gl.FLOAT, false], a: [this.efb, 4, gl.FLOAT, false, 32, 0, 1], b: [this.efb, 4, gl.FLOAT, false, 32, 16, 1] }); if (c.orillas) { const j = JSON.parse(await b.texto("datos/orillas.json")), z = await this.infla("datos/orillas.bin"), l = { q: [this.cuadro, 2, gl.FLOAT, false] }; for (const [k, r] of Object.entries(j.a)) { const v = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, v); gl.bufferData(gl.ARRAY_BUFFER, decod(z, r), gl.STATIC_DRAW); l[k] = [v, r.c, GLT[r.t], true, 0, 0, 1]; } s.vo = une(P.orilla, l); s.oj = j; }
    gl.bindVertexArray(null); return this.estilos[e] = s;
  }
  mide(w, h, dpr) { const tope = 2.3e6, r = Math.min(dpr, 2, Math.sqrt(tope / Math.max(1, w * h))) * this.escala, W = Math.max(2, Math.round(w * r)), H = Math.max(2, Math.round(h * r)); if (this.lienzo.width !== W || this.lienzo.height !== H) { this.lienzo.width = W; this.lienzo.height = H; } }
  camara(t, vivo = 0, reloj = 0) {
    const i = Math.min(this.rec.length - 1.001, Math.max(0, t * 10)), a = this.rec[Math.floor(i)], b = this.rec[Math.floor(i) + 1], f = i % 1, m = a.map((x, k) => x + (b[k] - x) * f), W = this.lienzo.width, H = this.lienzo.height, asp = W / H, k = Math.min(1, Math.max(0, (asp - .4615) / (1.7778 - .4615)));
    let ojo = m.slice(0, 3), d = uni([3, 4, 5].map((q, n) => m[8 + n] + (m[q] - m[8 + n]) * k - ojo[n])), fov = m[7] + (m[6] - m[7]) * k;
    let az = Math.atan2(d[1], d[0]), al = Math.asin(d[2]); az += this.mirada[0] + vivo * .0045 * (Math.sin(reloj * .43) + .6 * Math.sin(reloj * .71 + 1)); al += this.mirada[1] + vivo * .0032 * (Math.sin(reloj * .52 + 2) + .5 * Math.sin(reloj * .93)); al = Math.min(1.25, Math.max(-.7, al)); ojo[2] += vivo * .012 * Math.sin(reloj * .9); ojo[1] += vivo * .02 * Math.sin(reloj * .37);
    d = [Math.cos(al) * Math.cos(az), Math.cos(al) * Math.sin(az), Math.sin(al)]; const r = uni(cruz(d, [0, 0, 1])), u = cruz(r, d), pie = this.pie || 0, g = (1 - pie) / Math.tan(fov * G / 2), n = .1, z = 60000, A = (z + n) / (n - z), B = 2 * z * n / (n - z);
    const fx = r.map(x => x * g / asp), fy = u.map((x, i) => x * g + d[i] * pie), tx = -punto(fx, ojo), ty = -punto(fy, ojo), tz = punto(d, ojo);
    return { ojo, g, vp: new Float32Array([fx[0], fy[0], -d[0] * A, d[0], fx[1], fy[1], -d[1] * A, d[1], fx[2], fy[2], -d[2] * A, d[2], tx, ty, tz * A + B, -tz]) };
  }
  // un cuadro: segundo del recorrido, reloj de lo vivo, y uno o dos estilos partidos por una cortina (corte 0 a 1)
  pinta(t, reloj, e, e2 = null, corte = 1, vivo = 0) {
    const gl = this.gl, W = this.lienzo.width, H = this.lienzo.height, c = this.camara(t, vivo, reloj); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); this.cuenta.tri = this.cuenta.llam = 0; gl.enable(gl.SCISSOR_TEST);
    if (e2) { const x = Math.round(W * corte); if (x > 0) { gl.scissor(0, 0, x, H); this.capa(this.estilos[e2], t, reloj, c); } if (x < W) { gl.scissor(x, 0, W - x, H); this.capa(this.estilos[e], t, reloj, c); } } else { gl.scissor(0, 0, W, H); this.capa(this.estilos[e], t, reloj, c); }
  }
  capa(s, t, reloj, cam) {
    const gl = this.gl, av = Math.min(1, t / this.dura), H = this.lienzo.height, a = (95.6 - (244.64 + 1.34 * av)) * G, al = (11.91 - 2.83 * av) * G, sol = [Math.cos(al) * Math.cos(a), Math.cos(al) * Math.sin(a), Math.sin(al)], ex = s.c.exposicion; let exp = ex[0][1]; for (let i = 1; i < ex.length; i++) if (t >= ex[i - 1][0]) exp = ex[i - 1][1] + (ex[i][1] - ex[i - 1][1]) * Math.min(1, (t - ex[i - 1][0]) / (ex[i][0] - ex[i - 1][0]));
    const vpi = inv(cam.vp), pal = (s.pal ||= new Float32Array(s.c.paleta.flat())), fuego = this.cfg.fuego[0] + (this.cfg.fuego[1] - this.cfg.fuego[0]) * av, px = 2 / cam.g / H;
    gl.clearColor(0, 0, 0, 1); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LESS); gl.disable(gl.BLEND); gl.cullFace(gl.BACK);
    const usa = q => { gl.useProgram(q.p); const u = q.u, f = (k, v) => u[k] && gl.uniform1f(u[k], v); if (u.uVP) gl.uniformMatrix4fv(u.uVP, false, cam.vp); if (u.uVPi) gl.uniformMatrix4fv(u.uVPi, false, vpi); if (u.uOjo) gl.uniform3fv(u.uOjo, cam.ojo); if (u.uSol) gl.uniform3fv(u.uSol, sol); if (u.uPal) gl.uniform3fv(u.uPal, pal); f("uT", reloj); f("uAv", av); f("uFuego", fuego); f("uExp", exp); f("uPx", px); for (const [k, v] of Object.entries(s.c.valores || {})) f(k, k === "uTrazo" ? v * Math.sqrt(this.lienzo.width * H) / 1920 : v);      // la pincelada mide lo mismo respecto al cuadro en cualquier pantalla
       let n = 0; for (const [k, x] of Object.entries(s.tex)) { if (u[k]) { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, x); gl.uniform1i(u[k], n); } n++; } };
    let act = null;
    this.mallas.forEach((m, i) => { const v = this.cfg.ver[m.nombre.split("~")[0]], fu = m.tipo === "talla" ? this.cfg.funde : 0; if (v && !(t >= v[0] - fu && t < v[1] + fu) || fuera(m.p, cam.vp)) return; const q = s.P[m.tipo]; if (q !== act) { usa(q); act = q; m.tipo === "copa" ? gl.disable(gl.CULL_FACE) : gl.enable(gl.CULL_FACE); } gl.uniform3fv(q.u.uP0, m.p[0]); gl.uniform3fv(q.u.uP1, m.p[1]); if (q.u.uDis) gl.uniform1f(q.u.uDis, !v ? 0 : Math.abs(t - v[0]) < fu ? (t - v[0] + fu) / fu / 2 : Math.abs(t - v[1]) < fu ? -(v[1] + fu - t) / fu / 2 : 0); if (q.u.uM0) { gl.uniform2fv(q.u.uM0, m.m[0]); gl.uniform2fv(q.u.uM1, m.m[1]); } if (m.luz !== "v") this.tluz[m.luz].forEach((x, k) => { if (q.u[LUZ[k]]) { gl.activeTexture(gl.TEXTURE0 + 12 + k); gl.bindTexture(gl.TEXTURE_2D, x); gl.uniform1i(q.u[LUZ[k]], 12 + k); } }); gl.bindVertexArray(s.va[i]); gl.drawElements(gl.TRIANGLES, m.n, m.it, 0); this.cuenta.tri += m.n / 3; this.cuenta.llam++; });
    gl.depthFunc(gl.LEQUAL); gl.disable(gl.CULL_FACE); usa(s.P.cielo); gl.bindVertexArray(s.vc); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthFunc(gl.LESS);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); if (s.vo) { const q = s.P.orilla; usa(q); gl.uniform3fv(q.u.uP0, s.oj.p[0]); gl.uniform3fv(q.u.uP1, s.oj.p[1]); gl.bindVertexArray(s.vo); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, s.oj.n); this.cuenta.tri += s.oj.n * 2; this.cuenta.llam++; } usa(s.P.ef); gl.bindVertexArray(s.ve); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.nef); gl.depthMask(true); gl.disable(gl.BLEND); gl.bindVertexArray(null); this.cuenta.tri += this.nef * 2 + 1; this.cuenta.llam += 2;
  }
}
// ¿la caja de la malla queda entera fuera del cuadro?
function fuera([p, d], m) { const n = [0, 0, 0, 0, 0]; for (let i = 0; i < 8; i++) { const x = p[0] + (i & 1 ? d[0] : 0), y = p[1] + (i & 2 ? d[1] : 0), z = p[2] + (i & 4 ? d[2] : 0), X = m[0] * x + m[4] * y + m[8] * z + m[12], Y = m[1] * x + m[5] * y + m[9] * z + m[13], w = m[3] * x + m[7] * y + m[11] * z + m[15]; if (X < -w) n[0]++; if (X > w) n[1]++; if (Y < -w) n[2]++; if (Y > w) n[3]++; if (w < 0) n[4]++; } return n.includes(8); }
export { suave };
