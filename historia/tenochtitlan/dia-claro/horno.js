// horno.js — la sombra del sol, calculada una sola vez por pedazo de suelo. El sol no se mueve y la ciudad tampoco.
// Visto desde el sol, el mundo se parte en losas cuadradas ancladas al suelo. Cada losa guarda, por punto, a qué altura pega el sol y cuánto sol llega ahí y justo atrás de la orilla.
// Al dibujar, cada píxel solo lee cuatro puntos y mezcla: ya no busca la sombra con 8 a 36 lecturas. Cuando la cámara avanza se hornean nada más las losas nuevas; las demás no cambian, y por eso no brincan.
const RAIZ = Math.SQRT2, MARGEN = 16, LADO_B = 3, entre = (x, a, b) => Math.min(b, Math.max(a, x)), punto = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], mod = (x, n) => ((x % n) + n) % n;
export const PISO = -.6, BAJO = -3.2, ALTO = 62.3;      // altura del suelo donde no hay nada dibujado, y entre qué alturas se guarda (en milímetros, con 16 bits)
export class Horno {
  /** ejes: [a, b] del plano que mira al sol, y el sol. N: { losa: puntos por lado de una losa, n: losas por lado de una capa, capas, fino: metros por punto del nivel más fino, deja: losas por cuadro } */
  constructor(d, ejes, N) { Object.assign(this, { d, a: ejes[0], b: ejes[1], s: ejes[2], N, W: N.losa * N.n }); this.cap = Array.from({ length: N.capas }, () => ({ l: null, id: new Array(N.n * N.n).fill(null) })); this.z = [0, 1, 2, 3].map(() => ({ c: -1, sig: -1, va: -1, f: 1 })); this.hechas = 0; this.obra = null; }
  punto(l) { return this.N.fino * RAIZ ** l; }                                            // metros por punto
  cabe(l) { return ((this.N.n - 1) / 2 * this.N.losa - 2) * this.punto(l); }              // la zona más ancha que siempre cabe en la capa, de centro a orilla
  nivel(r) { return Math.max(0, Math.ceil(2 * Math.log2(r * 1.02 / this.cabe(0)) - 1e-6)); }
  uv(q) { return [punto(q, this.a), punto(q, this.b), q[3]]; }
  caja(l, [u, v, r]) { const p = this.punto(l), m = p * this.N.losa, e = Math.min(r, this.cabe(l)) + p; return [Math.floor((u - e) / m), Math.floor((u + e) / m), Math.floor((v - e) / m), Math.floor((v + e) / m)]; }
  en(c, i, j) { const n = this.N.n, x = this.cap[c].id[mod(j, n) * n + mod(i, n)]; return x && x[0] === i && x[1] === j ? x : null; }
  completa(c, q) { const [a, b, e, f] = this.caja(this.cap[c].l, q); for (let j = e; j <= f; j++) for (let i = a; i <= b; i++) if (!this.en(c, i, j)) return false; return true; }
  libre() { const u = new Set(this.z.flatMap(z => [z.c, z.sig, z.va])); return this.cap.findIndex((_, i) => !u.has(i)); }
  aparta(c, l) { const C = this.cap[c]; if (C.l !== l) { C.l = l; C.id.fill(null); } }
  /** ¿La losa trae lo que hace sombra en este tramo y en el que sigue? Si no, se vuelve a hornear antes de que haga falta. */
  fresca(y, k, va, fin) { const s = entre(k + va, 0, fin); return k >= y[2] && k <= y[3] && s >= y[2] && s <= y[3]; }
  /** Qué losas hacen falta, de la más urgente a la que puede esperar. ahora y luego: las cuatro zonas en este instante y en los que siguen. va: hacia dónde se vuela; fin: el último tramo. */
  pide(k, ahora, luego, va = 1, fin = 99, brinca = false) {
    const P = [], visto = new Set(), n = this.N.n; this.z.forEach((z, i) => {
      const r = Math.max(ahora[i][2], ...luego.map(q => q[i][2])), l0 = z.c < 0 ? null : this.cap[z.c].l, U = l0 === null ? 0 : this.cabe(l0), l = l0 === null || r > U * .995 || r < U / 2.1 ? this.nivel(r) : l0;
      if (brinca && l0 !== null) { z.sig = z.va = -1; z.f = 1; this.aparta(z.c, this.nivel(r)); } else if (z.c < 0) { z.c = this.libre(); this.aparta(z.c, l); } else if (l !== l0 && z.va < 0) { if (z.sig < 0) z.sig = this.libre(); if (z.sig >= 0) this.aparta(z.sig, l); } else if (l === l0) z.sig = -1;
      const mete = (c, q, pr, cuida) => { const [a, b, e, f] = this.caja(this.cap[c].l, q); for (let j = e; j <= f; j++) for (let x = a; x <= b; x++) { const y = this.en(c, x, j), id = c + "|" + mod(x, n) + "|" + mod(j, n); if (y && (pr < 4 || this.fresca(y, k, va, fin)) || visto.has(id)) continue; if (!y && cuida) { const o = this.cap[c].id[mod(j, n) * n + mod(x, n)]; if (o && o[0] >= cuida[0] && o[0] <= cuida[1] && o[1] >= cuida[2] && o[1] <= cuida[3]) continue; } visto.add(id); P.push([y ? 4 : pr + i * .1, c, x, j]); } };
      const hoy = this.caja(this.cap[z.c].l, ahora[i]); mete(z.c, ahora[i], 0); if (z.sig >= 0) { mete(z.sig, ahora[i], 1.5); if (luego.length) mete(z.sig, luego[0][i], 1.6, this.caja(this.cap[z.sig].l, ahora[i])); } luego.forEach((q, j) => { if (z.sig < 0 || !j) mete(z.c, q[i], 1 + j, hoy); }); mete(z.c, ahora[i], 4);
    }); return P.sort((x, y) => x[0] - y[0]);
  }
  /** Deja lista cada zona: cuánto de ella ya está horneado y desde qué capa se lee. */
  acomoda(ahora, d) {
    let todo = true; const Z = [], F = []; this.z.forEach((z, i) => {
      if (z.sig >= 0 && this.completa(z.sig, ahora[i])) { z.va = z.c; z.c = z.sig; z.sig = -1; z.f = 0; } if (z.va >= 0) { z.f += d / (this.d.op.funde || .5); if (z.f >= 1 || d === 0) { z.va = -1; z.f = 1; } }
      for (const [c, f] of z.va >= 0 ? [[z.c, z.f], [z.va, 1]] : [[z.c, 1]]) { const l = this.cap[c].l, q = [...ahora[i]]; q[2] = Math.min(q[2], this.cabe(l)); let v = 0; while (v++ < 14 && !this.completa(c, q)) q[2] *= .88; if (v > 14) { if (c === z.c) todo = false; else if (F.length && F[F.length - 2] === z.c) F[F.length - 1] = 1; continue; } if (v > 1 && c === z.c) todo = false; Z.push(q[0], q[1], q[2], this.punto(l)); F.push(c, f); }
    }); this.nz = F.length / 2; const A = new Float32Array(28), B = new Float32Array(14); A.set(Z.slice(0, 28)); B.set(F.slice(0, 14)); this.uZ = A; this.uF = B; return todo;
  }
  /** Un paso: hornea lo que alcance y dice si todo lo que se ve está listo. */
  avanza(k, [a, b], ahora, luego, d, tope, losas, va, fin, brinca) {
    const uv = q => q.map(x => this.uv(x)), A = uv(ahora), P = this.pide(k, A, luego.map(uv), va, fin, brinca), falta = new Map(P.map(p => [p[1] + "|" + p[2] + "|" + p[3], p])); this.falta = P.filter(p => p[0] < 1).length; let n = 0, i = 0, resta = tope;
    if (this.obra && (brinca || this.cap[this.obra.R.c].l !== this.obra.l)) this.obra = null; if (this.obra) for (const q of this.losasDe(this.obra.R)) falta.delete(q);
    while (resta > 0) {
      if (!this.obra) { while (i < P.length && !falta.has(P[i][1] + "|" + P[i][2] + "|" + P[i][3])) i++; if (i >= P.length || n >= losas) break; this.obra = this.empieza(this.rectangulo(P[i], falta, losas - n), a, b, resta); }
      const x = this.sigue(resta); resta -= Math.max(x, 1); if (!this.obra) { n += this.ultimas; } else break;
    } this.triangulos = tope - resta; this.losas = n; const listo = this.acomoda(A, d); return listo && !this.obra;
  }
  losasDe(R) { const l = []; for (let y = 0; y < R.n; y++) for (let x = 0; x < R.m; x++) l.push(R.c + "|" + (R.i + x) + "|" + (R.j + y)); return l; }
  /** Junta losas vecinas que también hacen falta en un solo rectángulo: se dibujan de una vez. */
  rectangulo([, c, i, j], falta, cabe) {
    const hay = (x, y) => falta.has(c + "|" + x + "|" + y), R = { c, i, j, m: 1, n: 1 }, fila = (y) => { for (let x = R.i; x < R.i + R.m; x++) if (!hay(x, y)) return false; return true; }, col = (x) => { for (let y = R.j; y < R.j + R.n; y++) if (!hay(x, y)) return false; return true; };
    for (let va = true; va;) { va = false; if (R.m < LADO_B && (R.m + 1) * R.n <= cabe) { if (col(R.i + R.m)) { R.m++; va = true; } else if (col(R.i - 1)) { R.i--; R.m++; va = true; } } if (R.n < LADO_B && R.m * (R.n + 1) <= cabe) { if (fila(R.j + R.n)) { R.n++; va = true; } else if (fila(R.j - 1)) { R.j--; R.n++; va = true; } } }
    for (let y = R.j; y < R.j + R.n; y++) for (let x = R.i; x < R.i + R.m; x++) falta.delete(c + "|" + x + "|" + y); return R;
  }
  apunta(c, i, j, k, z) { const n = this.N.n; this.cap[c].id[mod(j, n) * n + mod(i, n)] = [i, j, k, z]; this.hechas++; }

  // ---------- en la tarjeta
  prende() {
    const gl = this.d.gl, L = this.N.losa * LADO_B + 2 * MARGEN; this.t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.t); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 1, gl.RGBA8, this.W, this.W, this.N.capas); for (const p of ["MIN_FILTER", "MAG_FILTER"]) gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl["TEXTURE_" + p], gl.NEAREST);
    this.zt = this.d.textura(L, L, "DEPTH_COMPONENT24", 1, "NEAREST"); this.fz = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fz); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.zt, 0); gl.drawBuffers([gl.NONE]);
    this.fc = this.cap.map((_, i) => { const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, this.t, 0, i); return f; }); return this;
  }
  apaga() { const gl = this.d.gl; gl.deleteTexture(this.t); gl.deleteTexture(this.zt); for (const f of [this.fz, ...this.fc]) gl.deleteFramebuffer(f); }
  /** Prepara un rectángulo de losas: qué lo tapa y desde dónde lo ve el sol. Si trae muchos triángulos para lo que queda del cuadro, solo su primera losa. */
  empieza(R, k, z, resta) {
    const d = this.d, { losa } = this.N, { a, b, s } = this, { c, i, j } = R, p = this.punto(this.cap[c].l), o = p * losa, g = MARGEN * p, hu = R.m * o / 2 + g, hv = R.n * o / 2 + g, u = i * o - g + hu, v = j * o - g + hv;
    const Q = d.recorta(d.lista(d.SOMBRA, k, z), (X, Y, Z, r) => Math.abs(a[0] * X + a[1] * Y + a[2] * Z - u) < r + hu && Math.abs(b[0] * X + b[1] * Y + b[2] * Z - v) < r + hv, "sombra"), t = Q.n.reduce((q, w) => q + w, 0); if (t > resta && R.m * R.n > 1) return this.empieza({ ...R, m: 1, n: 1 }, k, z, resta);
    const w0 = (BAJO - .5 - b[2] * (v + hv)) / s[2], w1 = (ALTO - b[2] * (v - hv)) / s[2], wc = (w0 + w1) / 2, f = (w1 - w0) / 2; return { R, l: this.cap[c].l, p, o, k, z, Q, t, va: 0, S: R.m * losa + 2 * MARGEN, T: R.n * losa + 2 * MARGEN, M: new Float32Array([a[0] / hu, b[0] / hv, -s[0] / f, 0, a[1] / hu, b[1] / hv, -s[1] / f, 0, a[2] / hu, b[2] / hv, -s[2] / f, 0, -u / hu, -v / hv, wc / f, 1]), F: [wc, f, b[2], s[2]] };
  }
  /** Dibuja hasta «resta» triángulos de la profundidad; al completarla, hace la cuenta de la orilla de cada losa. Devuelve cuántos dibujó. */
  sigue(resta) {
    const d = this.d, gl = d.gl, { losa, n } = this.N, O = this.obra, { R, p, o, S, T } = O, { c, i, j } = R, antes = O.va; gl.bindFramebuffer(gl.FRAMEBUFFER, this.fz); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LESS); gl.depthMask(true); gl.disable(gl.BLEND); gl.viewport(0, 0, S, T); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, S, T);
    if (!O.va) { gl.clearDepth(1); gl.clear(gl.DEPTH_BUFFER_BIT); } if (O.t) O.va = d.malla("sombra", O.Q, { uVP: O.M }, O.va, resta); gl.disable(gl.DEPTH_TEST);
    if (O.va >= O.t) { const alto = entre(this.cabe(O.l) * .1, 1.5, 12); for (let y = 0; y < R.n; y++) for (let x = 0; x < R.m; x++) { const X = mod(i + x, n) * losa, Y = mod(j + y, n) * losa; gl.scissor(X, Y, losa, losa); d.cubreEn("horno", this.fc[c], X, Y, losa, losa, { uZ: { t: this.zt, m: d.mCrudo }, uCaja: [(i + x) * o, (j + y) * o, p, alto], uDe: [x * losa + MARGEN, y * losa + MARGEN], uEn: [X, Y], uFondo: O.F }); this.apunta(c, i + x, j + y, O.k, O.z); } this.ultimas = R.m * R.n; this.obra = null; }
    gl.disable(gl.SCISSOR_TEST); return O.va - antes;
  }
  /** Lo que necesita un sombreador para leer lo horneado. */
  datos() { return { uHorno: { t: this.t, a: true }, uHZ: this.uZ, uHF: this.uF, uHU: this.a, uHV: this.b, uHn: this.nz, uHW: this.W }; }
}
