// El medidor visual (regla 8 de «Cómoda a la primera»). Mira la imagen TERMINADA, la que llega a los ojos, y dice si cansa o si no se entiende.
// No sabe de ninguna pieza ni usa three: recibe puntos y cajas. El mismo archivo corre en la página (vivo.js) y en la prueba (revisa.mjs, regla8.mjs).
//   quemado(I)    blanco plano: una mancha blanca sin forma. Un brillo chico o un blanco con volumen no cuentan
//   atencion(I)   ¿lo que se debe tocar llama la atención, o hay algo que no toca y llama más?
//   letra(I)      contraste de un texto o de un número contra su fondo, medido en la imagen
//   Vigia         cuadro por cuadro: saltos de la imagen, viajes de la cámara (qué tan rápidos, si arrancan de golpe, si alguien los pidió) y destellos
// Una imagen es { d, w, h, n } como la da un lienzo o un PNG: puntos de arriba a abajo, n números por punto. Las cajas van en px de pantalla: [x, y, ancho, alto]; W es el ancho de la pantalla en px.

/** Los límites. Cada uno sale de una imagen que Gato aprobó y de otra que no (ver ejemplos/ y claude/comodidad-motor.md) */
export const LIMITES = {
  quemado: { desde: 250, /** cuánto cambia el blanco alrededor de un punto para decir que tiene forma */ liso: 1.2, /** % de la pantalla: la mancha más grande */ mancha: .5, /** % de la pantalla: blanco puro de botones y hojas. Aviso, no falla */ hoja: 20 },
  atencion: { /** cuántas veces más llamativo que lo que se toca */ rival: 1.3, /** % de la pantalla que tiene que ocupar para estorbar */ area: .2, /** lo menos que debe destacar lo que se toca */ destaca: 9, /** ms: a qué hora se revisa, contada desde que empieza el paso */ alos: 1500 },
  /** los de revisar:lectura: px de la letra más chica. Una cifra mide .73 de su letra */ letra: { celular: 12, pc: 14, proyector: 24, cifra: .73, contraste: 4.5, trazo: 3 },
  camara: { /** cuánto cambia la imagen entera de un cuadro al otro (de 255) para ser un salto */ salto: 6, /** y cuántas veces más que sus vecinos */ veces: 4, /** alturas de pantalla por segundo */ rapidez: 2.5, /** cuánto puede cambiar esa rapidez en un cuadro */ jalon: .6, /** ms que dura una causa: un toque, un paso nuevo */ causa: 2500 },
  /** WCAG 2.3.1: más de tres destellos en un segundo, en más de la cuarta parte de la pantalla */ destello: { cambio: .1, oscuro: .8, parte: .25, veces: 3 },
};

const LIN = Float32Array.from({ length: 256 }, (_, v) => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
const luz = (r, g, b) => .2126 * LIN[r] + .7152 * LIN[g] + .0722 * LIN[b];
const razon = (a, b) => (Math.max(a, b) + .05) / (Math.min(a, b) + .05);

/** achica una imagen promediando: cada punto nuevo es el promedio de los que cubre. Si ya es chica, la deja igual */
export function achica(I, ancho) {
  const n = I.n ?? 4, w = Math.min(I.w, Math.round(ancho)), h = Math.max(1, Math.round(I.h * w / I.w)); if (w === I.w && n === 3) return I;
  const s = new Float32Array(w * h * 3), c = new Float32Array(w * h), X = new Uint16Array(I.w); for (let x = 0; x < I.w; x++) X[x] = Math.min(w - 1, (x + .5) * w / I.w | 0);
  for (let y = 0; y < I.h; y++) { const f = Math.min(h - 1, (y + .5) * h / I.h | 0) * w; let i = y * I.w * n; for (let x = 0; x < I.w; x++, i += n) { const k = f + X[x]; s[k * 3] += I.d[i]; s[k * 3 + 1] += I.d[i + 1]; s[k * 3 + 2] += I.d[i + 2]; c[k]++; } }
  const d = new Uint8ClampedArray(w * h * 3); for (let k = 0; k < c.length; k++) for (let e = 0; e < 3; e++) d[k * 3 + e] = s[k * 3 + e] / (c[k] || 1); return { d, w, h, n: 3 };
}
/** en qué ancho se trabaja: el mismo detalle por pantalla en un celular de pie y en una PC acostada */
const paraLado = (I, lado) => lado * Math.sqrt(I.w / I.h);
/** la suma acumulada: con ella, el promedio de cualquier ventana cuesta cuatro lecturas */
function acumula(g, w, h) { const S = new Float64Array((w + 1) * (h + 1)); for (let y = 0; y < h; y++) { let f = 0; for (let x = 0; x < w; x++) { f += g[y * w + x]; S[(y + 1) * (w + 1) + x + 1] = S[y * (w + 1) + x + 1] + f; } } return S; }
/** las manchas de una máscara, de mayor a menor: cuántos puntos y su caja */
function manchas(M, w, h) {
  const V = new Uint8Array(M.length), P = new Int32Array(M.length), out = [];
  for (let s = 0; s < M.length; s++) { if (!M[s] || V[s]) continue; let n = 0, x0 = w, x1 = 0, y0 = h, y1 = 0, t = 0, e = 0; P[e++] = s; V[s] = 1;
    while (t < e) { const k = P[t++], x = k % w, y = (k - x) / w; n++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const a = x + i, b = y + j; if (a < 0 || b < 0 || a >= w || b >= h) continue; const q = b * w + a; if (M[q] && !V[q]) { V[q] = 1; P[e++] = q; } } }
    out.push({ n, x0, y0, x1: x1 + 1, y1: y1 + 1 }); }
  return out.sort((a, b) => b.n - a.n);
}
const dentro = (cajas, k, crece = 0) => cajas.map(([x, y, w, h]) => [(x - crece) * k, (y - crece) * k, (x + w + crece) * k, (y + h + crece) * k]);
const cubre = (C, x, y) => { for (const c of C) if (x + .5 >= c[0] && x + .5 <= c[2] && y + .5 >= c[1] && y + .5 <= c[3]) return true; return false; };
const aCaja = (m, k) => [m.x0 / k, m.y0 / k, (m.x1 - m.x0) / k, (m.y1 - m.y0) / k].map((v) => Math.round(v));

/** Blanco quemado. W: ancho de la pantalla en px · interfaz: cajas de botones y hojas (su blanco se cuenta aparte) · alumbra: lo que sí es un foco */
export function quemado(I, { W = I.w, interfaz = [], alumbra = [] } = {}, L = LIMITES.quemado) {
  const A = achica(I, paraLado(I, 600)), { w, h, d } = A, k = w / W, N = w * h, g = new Float32Array(N), g2 = new Float32Array(N), ui = dentro(interfaz, k), al = dentro(alumbra, k);
  for (let i = 0; i < N; i++) { const v = (d[i * 3] + d[i * 3 + 1] + d[i * 3 + 2]) / 3; g[i] = v; g2[i] = v * v; }
  const S = acumula(g, w, h), S2 = acumula(g2, w, h), M = new Uint8Array(N), r = 2; let total = 0, hoja = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (d[i * 3] < L.desde || d[i * 3 + 1] < L.desde || d[i * 3 + 2] < L.desde) continue;
    const x0 = Math.max(0, x - r), x1 = Math.min(w, x + r + 1), y0 = Math.max(0, y - r), y1 = Math.min(h, y + r + 1), n = (x1 - x0) * (y1 - y0), q = (T) => T[y1 * (w + 1) + x1] - T[y0 * (w + 1) + x1] - T[y1 * (w + 1) + x0] + T[y0 * (w + 1) + x0], m = q(S) / n; if (Math.sqrt(Math.max(0, q(S2) / n - m * m)) >= L.liso) continue;
    if (cubre(ui, x, y)) { hoja++; continue; } if (cubre(al, x, y)) continue; M[i] = 1; total++; }
  const B = manchas(M, w, h), pc = (n) => n / N * 100, a = B[0];
  return { mancha: a ? pc(a.n) : 0, donde: a ? aCaja(a, k) : null, total: pc(total), hoja: pc(hoja), pasa: !(a && pc(a.n) > L.mancha), mapa: { M, w, h } };
}

/** borroso rápido: dos pasadas de caja por lado hacen casi una campana */
function borra(g, w, h, sigma) {
  const r = Math.max(1, Math.round((Math.sqrt(6 * sigma * sigma + 1) - 1) / 2)); let a = g, t = new Float32Array(g.length);
  for (let v = 0; v < 2; v++) { const b = v ? t : new Float32Array(g.length), n = 2 * r + 1;
    for (let y = 0; y < h; y++) { const f = y * w; let s = 0; for (let x = -r; x <= r; x++) s += a[f + Math.min(w - 1, Math.max(0, x))]; for (let x = 0; x < w; x++) { b[f + x] = s / n; s += a[f + Math.min(w - 1, x + r + 1)] - a[f + Math.max(0, x - r)]; } }
    const c = new Float32Array(g.length); for (let x = 0; x < w; x++) { let s = 0; for (let y = -r; y <= r; y++) s += b[Math.min(h - 1, Math.max(0, y)) * w + x]; for (let y = 0; y < h; y++) { c[y * w + x] = s / n; s += b[Math.min(h - 1, y + r + 1) * w + x] - b[Math.max(0, y - r) * w + x]; } } a = c; }
  return a;
}
/** cuánto llama la atención cada punto: qué tan distinto es, en color y en luz, de lo que tiene alrededor, a tres tamaños. Es la idea de siempre del ojo: centro contra contorno */
export function llamativo(I) {
  const A = achica(I, paraLado(I, 300)), { w, h, d } = A, N = w * h, C = [new Float32Array(N), new Float32Array(N), new Float32Array(N)], f = (t) => t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
  for (let i = 0; i < N; i++) { const r = LIN[d[i * 3]], g = LIN[d[i * 3 + 1]], b = LIN[d[i * 3 + 2]], x = f((.4124 * r + .3576 * g + .1805 * b) / .95047), y = f(.2126 * r + .7152 * g + .0722 * b), z = f((.0193 * r + .1192 * g + .9505 * b) / 1.08883); C[0][i] = 116 * y - 16; C[1][i] = 500 * (x - y); C[2][i] = 200 * (y - z); }
  const S = new Float32Array(N); for (const [c, k] of [[1.5, 8], [3, 16], [6, 30]]) { const P = C.map((q) => [borra(q, w, h, c), borra(q, w, h, k)]); for (let i = 0; i < N; i++) { let s = 0; for (const [a, b] of P) { const e = a[i] - b[i]; s += e * e; } S[i] += Math.sqrt(s) / 3; } }
  return { S, w, h };
}
/** ¿Destaca lo que se toca? senala: cajas de la parte y de su seña (la mano, un aro) · ignora: la frase del paso, y lo que solo es de prueba */
export function atencion(I, { W = I.w, senala = [], ignora = [] } = {}, L = LIMITES.atencion) {
  const { S, w, h } = llamativo(I), k = w / W, N = w * h, C = dentro(senala, k, 1), X = dentro(ignora, k, 4); if (!C.length) return { pasa: false, falta: true, destaca: 0, rivales: [] };
  const v = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (cubre(C, x, y)) v.push(S[y * w + x]); v.sort((a, b) => a - b); const destaca = v.length ? v[Math.min(v.length - 1, v.length * .9 | 0)] : 0;
  const cerca = dentro(senala, k, 14), M = new Uint8Array(N), tope = Math.max(destaca, L.destaca) * L.rival; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (S[i] > tope && !cubre(cerca, x, y) && !cubre(X, x, y)) M[i] = 1; }
  const rivales = manchas(M, w, h).filter((m) => m.n / N * 100 >= L.area).slice(0, 4).map((m) => { let q = 0; for (let y = m.y0; y < m.y1; y++) for (let x = m.x0; x < m.x1; x++) if (M[y * w + x]) q = Math.max(q, S[y * w + x]); return { veces: q / Math.max(destaca, .1), area: m.n / N * 100, donde: aCaja(m, k) }; });
  return { pasa: destaca >= L.destaca && !rivales.length, destaca, rivales, mapa: { S, w, h } };
}

/** Contraste de un texto contra su fondo de verdad. caja en px · alto: px de su letra. El fondo es lo que más hay; la tinta, lo más distinto */
export function letra(I, caja, { W = I.w, alto = 0, minimo = LIMITES.letra.celular, simbolo = false } = {}, L = LIMITES.letra) {
  const k = I.w / W, n = I.n ?? 4, x0 = Math.max(0, Math.floor(caja[0] * k)), y0 = Math.max(0, Math.floor(caja[1] * k)), x1 = Math.min(I.w, Math.ceil((caja[0] + caja[2]) * k)), y1 = Math.min(I.h, Math.ceil((caja[1] + caja[3]) * k)), v = [];
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const i = (y * I.w + x) * n; v.push(luz(I.d[i], I.d[i + 1], I.d[i + 2])); } if (v.length < 12) return { pasa: false, contraste: 1, alto, fuera: true };
  v.sort((a, b) => a - b); const q = (p) => v[Math.min(v.length - 1, v.length * p | 0)], oscuro = q(.02), claro = q(.98), medio = q(.5), contraste = Math.max(razon(medio, oscuro), razon(medio, claro)), pide = simbolo ? L.trazo : L.contraste;
  return { contraste, alto, pasa: contraste >= pide && (!alto || alto >= minimo - .2), pide, minimo };
}

/** Cuadro por cuadro. mira({ t, I, camara, causa }): t en ms · I, la imagen (de preferencia chica) · camara: { p: [x, y, z], q: [x, y, z, w], fov, a } · causa: texto si algo la pidió en este cuadro (un dedo, un paso nuevo) */
export class Vigia {
  constructor(L = LIMITES) { this.L = L; this.C = []; this.antes = null; this.cel = null; this.D = []; this.ult = -1e9; this.porque = ""; }
  /** lee: lo que dice la pantalla en ese momento; si cambia, también es una causa: se mueve y dice por qué */
  mira({ t, I = null, camara = null, causa = null, lee = null, puntos = null }) {
    if (!causa && lee !== null && this.lee !== undefined && lee !== this.lee) causa = "lo que dice la pantalla"; if (lee !== null) this.lee = lee;
    const c = { t, cambio: 0, v: 0, causa: causa || "", paso: this.antes ? t - this.antes.t : 0 }; if (causa) { this.ult = t; this.porque = causa; } c.hace = t - this.ult; c.porque = this.porque;
    if (I) { const A = achica(I, paraLado(I, 72)), N = A.w * A.h, g = new Float32Array(N); for (let i = 0; i < N; i++) g[i] = .299 * A.d[i * 3] + .587 * A.d[i * 3 + 1] + .114 * A.d[i * 3 + 2]; const b = this.antes?.g; if (b && b.length === N) { let s = 0; for (let i = 0; i < N; i++) s += Math.abs(g[i] - b[i]); c.cambio = s / N; } this.destellos(t, A); c.g = g; }
    if (camara) { c.cam = camara; const b = this.antes?.cam; if (b && c.paso > 0) c.v = recorre(b, camara, puntos) / ((this.antes.v > .01 ? c.paso : Math.min(c.paso, 34)) / 1000);      /* quieta no dibuja: el cuadro de antes puede ser de hace rato, y la cámara arrancó apenas */  }
    if (this.antes) delete this.antes.g; this.antes = c; this.C.push({ ...c, g: undefined }); return c;
  }
  /** en cada cuadrito de la pantalla: cuántas veces sube y baja la luz más de una décima */
  destellos(t, A) { const w = 12, h = Math.max(1, Math.round(12 * A.h / A.w)), n = w * h, s = new Float32Array(n), c = new Float32Array(n); for (let y = 0; y < A.h; y++) for (let x = 0; x < A.w; x++) { const k = Math.min(h - 1, y * h / A.h | 0) * w + Math.min(w - 1, x * w / A.w | 0), i = (y * A.w + x) * 3; s[k] += luz(A.d[i], A.d[i + 1], A.d[i + 2]); c[k]++; }
    this.cel ??= Array.from({ length: n }, () => ({ e: null, dir: 0, veces: [] })); if (this.cel.length !== n) this.cel = Array.from({ length: n }, () => ({ e: null, dir: 0, veces: [] })); let m = 0;
    for (let k = 0; k < n; k++) { const v = s[k] / c[k], q = this.cel[k]; if (q.e === null) { q.e = v; continue; } const d = v - q.e; if (Math.sign(d) === q.dir || q.dir === 0 && Math.abs(d) < this.L.destello.cambio) { if (Math.sign(d) === q.dir) q.e = v; } else if (Math.abs(d) >= this.L.destello.cambio && Math.min(v, q.e) < this.L.destello.oscuro) { q.dir = Math.sign(d); q.e = v; q.veces.push(t); }
      while (q.veces.length && q.veces[0] < t - 1000) q.veces.shift(); if (q.veces.length > this.L.destello.veces * 2) m++; } if (m / n > this.L.destello.parte) this.D.push(t); }
  /** lo que encontró: saltos, viajes y destellos, cada uno con su hora */
  informe() {
    const L = this.L.camara, C = this.C, saltos = [], viajes = [];
    for (let i = 2; i < C.length; i++) { const x = C[i].cambio; if (x < L.salto) continue; const v = []; for (let k = -6; k <= 6; k++) if (k && C[i + k]) v.push(C[i + k].cambio); v.sort((a, b) => a - b); const m = v[v.length >> 1] || 0; if (x > L.veces * Math.max(m, .5)) saltos.push({ t: C[i].t, cambio: x, junto: m }); }
    for (let i = 1; i < C.length; i++) { if (C[i].v < .01) continue; let j = i; while (j + 1 < C.length && C.slice(j + 1, j + 5).some((c) => c.v >= .01)) j++;
      const T = C.slice(i, j + 1), v = T.map((c) => c.v), a = v.map((x, k) => Math.abs(x - (k ? v[k - 1] : 0))); a.push(v.at(-1)); const corte = T.length <= 2, cerca = C.slice(i, i + 8).find((c) => c.causa) ?? (C[i].hace <= L.causa ? C[i] : null);      /* el aviso puede llegar unos cuadros después de que arranca */
      const dedo = T.some((c) => c.causa === "dedo") || C[i - 1].causa === "dedo";
      viajes.push({ de: C[i - 1].t, a: C[j].t, rapidez: Math.max(...v), jalon: Math.max(...a), recorre: T.reduce((s, c) => s + c.v * c.paso / 1000, 0), corte, dedo, sinCausa: !dedo && !cerca, porque: cerca ? cerca.causa || cerca.porque : "" }); i = j; }
    /* un corte escondido por un fundido no es un viaje: se juzga por la imagen, arriba */
    const malos = viajes.filter((v) => !v.corte && !v.dedo && (v.rapidez > L.rapidez || v.jalon > L.jalon)), solos = viajes.filter((v) => v.sinCausa && v.recorre > .005);
    return { cuadros: C.length, saltos, viajes, bruscos: malos, solos, destellos: this.D.length, pasa: !saltos.length && !malos.length && !solos.length && !this.D.length };
  }
}
/** cuánto se corre en la pantalla lo que se mira, en alturas de pantalla: la mitad de los puntos se corre menos que esto */
export function recorre(a, b, P = null) {
  P ??= [[-.12, 0, -.06], [.12, 0, -.06], [-.12, .12, .06], [.12, .12, .06], [0, .06, 0], [-.12, .12, -.06], [.12, 0, .06]]; const d = [];
  for (const p of P) { const x = enPantalla(a, p), y = enPantalla(b, p); if (x && y) d.push(Math.hypot(x[0] - y[0], x[1] - y[1])); } if (!d.length) return 0; d.sort((x, y) => x - y); return d[d.length >> 1];
}
function enPantalla({ p, q, fov }, v) { const [x, y, z] = [v[0] - p[0], v[1] - p[1], v[2] - p[2]], [a, b, c, w] = [-q[0], -q[1], -q[2], q[3]], tx = 2 * (b * z - c * y), ty = 2 * (c * x - a * z), tz = 2 * (a * y - b * x), X = x + w * tx + b * tz - c * ty, Y = y + w * ty + c * tx - a * tz, Z = z + w * tz + a * ty - b * tx; if (Z > -.03) return null; const f = .5 / Math.tan(fov * Math.PI / 360); return [X * f / -Z, Y * f / -Z]; }

/** lo mismo, en palabras: una lista de fallas que se entiende sin saber de números */
export function dice({ quemado: q, atencion: a, letras = [], camara: c } = {}) {
  const F = [], n = (x, k = 1) => +x.toFixed(k), en = (d) => d ? ` (en ${d[0]}, ${d[1]}; mide ${d[2]} × ${d[3]})` : "";
  if (q && !q.pasa) F.push({ que: "quemado", dice: `una mancha de blanco sin forma ocupa ${n(q.mancha)} % de la pantalla${en(q.donde)}; el límite es ${LIMITES.quemado.mancha} %` });
  if (a?.falta) F.push({ que: "atencion", dice: "nadie dice qué se toca en este paso" }); else if (a && !a.pasa) { if (a.destaca < LIMITES.atencion.destaca) F.push({ que: "atencion", dice: `lo que se debe tocar casi no destaca: ${n(a.destaca)}, y lo menos es ${LIMITES.atencion.destaca}` }); for (const r of a.rivales) F.push({ que: "atencion", dice: `algo que no toca llama ${n(r.veces)} veces más la atención${en(r.donde)}` }); }
  for (const l of letras) if (!l.pasa) F.push({ que: "letra", dice: l.fuera ? `«${l.t}» no se ve` : l.contraste < l.pide ? `«${l.t}» se confunde con su fondo: contraste ${n(l.contraste)}, y lo menos es ${l.pide}` : `«${l.t}» es muy chica: ${n(l.alto)} px, y lo menos son ${l.minimo}` });
  if (c) { for (const s of c.saltos) F.push({ que: "camara", dice: `la imagen brinca en el segundo ${n(s.t / 1000, 2)}: cambia ${n(s.cambio)} de 255 en un solo cuadro` }); for (const v of c.bruscos) F.push({ que: "camara", dice: v.rapidez > LIMITES.camara.rapidez ? `la cámara va muy rápido en el segundo ${n(v.de / 1000, 2)}: ${n(v.rapidez)} pantallas por segundo` : `la cámara arranca o frena de golpe en el segundo ${n(v.de / 1000, 2)}` });
    for (const v of c.solos) F.push({ que: "camara", dice: `la cámara se mueve sola en el segundo ${n(v.de / 1000, 2)}: nadie la tocó ni cambió el paso` }); if (c.destellos) F.push({ que: "camara", dice: "la pantalla parpadea más de tres veces por segundo" }); }
  return F;
}
