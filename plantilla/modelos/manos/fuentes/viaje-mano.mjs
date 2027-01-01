// El viaje completo de la mano en la práctica de verdad, de ida y de regreso: la mano, la manga con el brazo y lo que lleva, contra todo lo que hay en la mesa. Sirve para cualquier pieza con three.
//   node viaje-mano.mjs graba <pieza> [guion…]     abre la práctica en Chrome (con turno), hace el viaje con el dedo y guarda cada 1/120 s dónde estaba todo
//   node viaje-mano.mjs mide <pieza> [guion…]      sin Chrome ni turno: mide lo grabado. Sale con 1 si algo se mete más de TOPE (0.8 mm)
//   node viaje-mano.mjs prueba                     se revisa a sí misma con cajas de medida conocida
// La pieza se describe en viajes/<pieza>.mjs: { url, listo, mesa, sin, casa, guiones }. RAIZ: carpeta «interactivos» de otra copia · SALIDA: dónde se guarda lo grabado · Q: se agrega al enlace.
// No toca la pieza: three avisa de cada escena que se crea (__THREE_DEVTOOLS__) y el reloj de la página lo mueve la prueba, así que da igual qué tan rápida sea la PC.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { isMainThread, parentPort, Worker, workerData } from "node:worker_threads";
import { distancia } from "./mano-en-node.mjs";

export const TOPE = 0.8;
const AQUI = fileURLToPath(new URL(".", import.meta.url)), SALIDA = process.env.SALIDA || join(tmpdir(), "viaje-de-la-mano"), PASO_MS = 1000 / 120, U = 5e-5;      // U: lo grabado va en pasos de 0.05 mm; con 16 bits alcanza ±1.6 m (con 0.02 la manga pasaba de ±655 mm y daba la vuelta, 31 dic)

// ---------------------------------------------------------------- en la página
/** nueve cifras, no seis decimales: los .glb comprimidos traen puntos de hasta 16 383 con escalas de 0.0000326, y con 6 decimales todo salía corrido hasta 8 mm (31 dic) */
const cifras = (/** @type {number} */ x) => +x.toPrecision(9);
function enLaPagina() {
  const escenas = [], T = window.__THREE_DEVTOOLS__ = new EventTarget(); T.addEventListener("observe", (e) => { if (e.detail.isScene) escenas.push(e.detail); });
  const reloj = performance.now.bind(performance), cuadroDe = window.requestAnimationFrame.bind(window); let quieto = false, ahora = 0, cola = new Map(), n = 0;
  performance.now = () => (quieto ? ahora : reloj() + ahora); window.cancelAnimationFrame = (i) => { cola.delete(i); };
  window.requestAnimationFrame = (f) => { cola.set(++n, f); return n; };
  const corre = () => { const c = cola; cola = new Map(); for (const f of c.values()) try { f(performance.now()); } catch (e) { console.error(e); } };
  const libre = () => { if (!quieto) corre(); cuadroDe(libre); }; cuadroDe(libre);
  const mallas = new Map(), listas = [], b64 = (a) => { const b = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); let s = ""; for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode.apply(null, b.subarray(i, i + 32768)); return btoa(s); };
  const nombre = (o) => { for (let q = o; q; q = q.parent) if (q.name && !/^(mesh|group|object|cv_)[_\d]*|^cv_/i.test(q.name)) return q.name; return o.material.name || `sin nombre ${o.id}`; }, repetidas = new Set();
  const camino = (o) => { const l = []; for (let q = o; q; q = q.parent) if (q.name) l.push(q.name); return l; };
  const deMano = (o) => { for (let q = o; q; q = q.parent) if (q.name === "mano_holograma") return q; return null; };
  const cuenta = (o) => o.isMesh && !o.userData.cvContorno && !o.userData.cvContornoJunto && o.material && !Array.isArray(o.material) && o.material.visible && !(o.material.transparent && !o.material.depthWrite && /^(Plane|Circle|Ring)Geometry$/.test(o.geometry.type)) /* luces, sombras y señales: no son cuerpos */ && !(o.material.isShaderMaterial && o.geometry.parameters?.width === 2 && o.geometry.parameters?.height === 2) /* el cuadro de toda la pantalla */ && o.material.side !== 1 && o.material.colorWrite !== false;
  window.__viaje = {
    escenas, congela() { ahora = reloj(); quieto = true; }, /** el reloj avanza y la página dibuja un cuadro */ paso(ms) { ahora += ms; corre(); },
    /** dónde está todo: la piel y la manga, vértice por vértice; lo demás, su matriz (solo si cambió) */
    cuadro() {
      const r = { piel: [], mueve: [], ve: [] }; let v = null; for (const s of escenas) s.updateMatrixWorld();      // la página las pone al día al dibujar; aquí, todas a la vez
      for (const s of escenas) s.traverseVisible((o) => {
        if (!cuenta(o)) return; if (o.isInstancedMesh || o.geometry.isInstancedBufferGeometry) { repetidas.add(nombre(o)); return; } const m = deMano(o);      // shortcut: lo repetido (granos, gotas) no se mide, se avisa al grabar; hace falta cuando algo grande venga así
        if (m && !o.isSkinnedMesh) return;
        if (o.isSkinnedMesh) {
          const u = o.material.uniforms, ve = m && u?.uVida ? u.uVida.value * (u.uAparece?.value ?? 1) : 1; if (ve < 0.1) return;      // casi no se ve todavía
          v ||= new o.position.constructor(); const p = o.geometry.attributes.position, a = new Int16Array(p.count * 3); o.updateMatrixWorld();
          for (let k = 0; k < p.count; k++) { o.getVertexPosition(k, v).applyMatrix4(o.matrixWorld); a[k * 3] = Math.round(v.x / 5e-5); a[k * 3 + 1] = Math.round(v.y / 5e-5); a[k * 3 + 2] = Math.round(v.z / 5e-5); }
          let g = mallas.get(o); if (g === undefined) { g = listas.length; mallas.set(o, g); listas.push({ i: g, piel: true, parte: o.userData.pieza || o.material.name, lado: m && m.scale.x < 0 ? "der" : "izq", indices: b64(new Uint32Array(o.geometry.index.array)) }); }
          r.piel.push([g, b64(a)]); return;
        }
        let g = mallas.get(o); const M = o.matrixWorld.elements;
        if (g === undefined) { g = listas.length; mallas.set(o, g); const p = o.geometry.attributes.position, a = new Float32Array(p.count * 3); for (let k = 0; k < p.count; k++) { a[k * 3] = p.getX(k); a[k * 3 + 1] = p.getY(k); a[k * 3 + 2] = p.getZ(k); } const ix = o.geometry.index ? new Uint32Array(o.geometry.index.array) : Uint32Array.from({ length: p.count }, (_, k) => k); listas.push({ i: g, parte: nombre(o), camino: camino(o), geo: o.geometry.uuid, material: o.material.name || o.material.type, puntos: b64(a), indices: b64(ix), antes: "" }); }
        r.ve.push(g); const c = Array.from(M, cifras), k = c.join(); if (listas[g].antes !== k) { listas[g].antes = k; r.mueve.push([g, c]); }
      });
      return JSON.stringify(r);
    },
    repetidas: () => [...repetidas].join(", "),
    mallas: () => JSON.stringify(listas.map(({ antes, ...l }) => l)),
  };
}

async function graba(pieza, pide) {
  const { arrancar } = await import("../../kit-instrumentos/fuentes/probador.mjs"), F = await ficha(pieza), dir = join(SALIDA, pieza); mkdirSync(dir, { recursive: true });
  const raiz = process.env.RAIZ || join(AQUI, "../../../interactivos"), A = await arrancar({ raiz, salida: dir, puerto: +(process.env.PUERTO || 8023), gpu: true }); let mal = 0;
  await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: `{ const cifras = ${cifras}; (${enLaPagina})(); }` });
  for (const [id, G] of Object.entries(F.guiones)) {
    if (pide.length && !pide.includes(id)) continue; const t0 = Date.now(), cuadros = []; rmSync(join(dir, `${id}.json`), { force: true });      // si se atora, que no se mida lo de la vez pasada
    let fase = "", t = 0;
    try {
      await A.abrir((G.url || F.url) + (G.q || "") + (process.env.Q || ""), { ancho: 433, alto: 872, dpr: 1, listo: F.listo, ...G.pantalla }); await A.evalua("__viaje.congela()");
      const V = { A, ev: A.evalua, j: async (e) => JSON.parse(await A.evalua(`JSON.stringify(${e})`) ?? "null"), fase: (f) => { fase = f; },
        /** avanza ms del reloj de la página; graba si ya empezó una fase */
        async corre(ms) { for (let k = Math.max(1, Math.round(ms / PASO_MS)); k > 0; k -= 12) { const l = JSON.parse(await A.evalua(`(async () => { const l = []; for (let k = 0; k < ${Math.min(k, 12)}; k++) { __viaje.paso(${PASO_MS}); await 0; l.push(${fase ? "__viaje.cuadro()" : "'null'"}); } return "[" + l.join() + "]"; })()`)); for (const c of l) { t += PASO_MS; if (c) cuadros.push({ t: Math.round(t), fase, ...c }); } } },
        async hasta(e, tope = 5000) { for (let k = 0; k * 25 < tope; k++) { if (await A.evalua(`!!(${e})`)) return true; await V.corre(25); } throw new Error(`no llegó a: ${e}`); },
        async dedo(l) { await A.puntero("abajo", l[0].x, l[0].y); await V.corre(20); for (const p of l.slice(1)) { await A.puntero("mover", p.x, p.y); await V.corre(PASO_MS * 2); } },
        async alza(p) { await A.puntero("arriba", p.x, p.y); await V.corre(20); },
        async toca(p) { await A.puntero("abajo", p.x, p.y); await V.corre(50); await A.puntero("arriba", p.x, p.y); await V.corre(20); },
        /** guarda una imagen que dibujó la página (data:image/…) */ async guarda(n, js) { writeFileSync(join(dir, `${id}-${n}.jpg`), Buffer.from((await A.evalua(js)).split(",")[1], "base64")); },
        async foto(n) { await A.evalua("new Promise((r) => { __viaje.paso(0.01); setTimeout(r, 60); })"); await A.foto(`${id}-${n}.png`); } };
      await G.hace(V, F);
      if (!cuadros.some((c) => c.piel.length)) throw new Error("no salió ninguna mano: no habría nada que medir");
      writeFileSync(join(dir, `${id}.json`), JSON.stringify({ pieza, guion: id, mallas: JSON.parse(await A.evalua("__viaje.mallas()")), cuadros }));
      const sinMedir = await A.evalua("__viaje.repetidas()"); console.log(`grabado ${id}: ${cuadros.length} cuadros, ${((Date.now() - t0) / 1000).toFixed(0)} s${sinMedir ? ` · NO se miden, por ser copias repetidas: ${sinMedir}` : ""}`);
    } catch (e) { mal++; console.log(`FALLA al grabar ${id} (${fase || "antes de empezar"}): ${e.message}`); await A.foto(`${id}-se-atoro.png`).catch(() => {}); }
  }
  for (const c of new Set(A.consola)) if (/^ERROR|^error/.test(c)) { mal++; console.log("FALLA: la página se quejó y lo grabado puede no valer:", c.slice(0, 200)); }
  A.cerrar(); return mal;
}
const ficha = async (/** @type {string} */ p) => (await import(pathToFileURL(join(AQUI, "viajes", `${p}.mjs`)).href)).default;

// ---------------------------------------------------------------- las cuentas
/** Un cuerpo de triángulos que contesta rápido si un punto está dentro: columnas en los tres ejes, y ganan dos de tres (una malla abierta de un lado no engaña) */
export class Cuerpo {
  constructor(/** @type {Float64Array} */ T, h = 0.004) {
    this.T = T; this.h = h; this.a = [1e9, 1e9, 1e9]; this.b = [-1e9, -1e9, -1e9]; for (let i = 0; i < T.length; i++) { const e = i % 3; if (T[i] < this.a[e]) this.a[e] = T[i]; if (T[i] > this.b[e]) this.b[e] = T[i]; }
    this.C = [0, 1, 2].map((e) => { const u = (e + 1) % 3, w = (e + 2) % 3, m = new Map(); for (let t = 0; t < T.length; t += 9) { const u0 = Math.floor(Math.min(T[t + u], T[t + 3 + u], T[t + 6 + u]) / h), u1 = Math.floor(Math.max(T[t + u], T[t + 3 + u], T[t + 6 + u]) / h), w0 = Math.floor(Math.min(T[t + w], T[t + 3 + w], T[t + 6 + w]) / h), w1 = Math.floor(Math.max(T[t + w], T[t + 3 + w], T[t + 6 + w]) / h); for (let i = u0; i <= u1; i++) for (let j = w0; j <= w1; j++) { const k = i * 100003 + j, l = m.get(k); if (l) l.push(t); else m.set(k, [t]); } } return m; });
  }
  /** 0 si está fuera; si está dentro, lo más que puede estar metido (m) */
  dentro(/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ z) {
    const { a, b, T, h } = this; if (x < a[0] || y < a[1] || z < a[2] || x > b[0] || y > b[1] || z > b[2]) return 0; const p = [x, y, z]; let votos = 0, cota = 1;
    for (let e = 0; e < 3; e++) {
      const u = (e + 1) % 3, w = (e + 2) % 3, pu = p[u] + 1.3e-7, pw = p[w] + 2.1e-7, l = this.C[e].get(Math.floor(pu / h) * 100003 + Math.floor(pw / h)); let mas = 0, menos = 0; if (!l) { if (e - votos >= 1) return 0; continue; }
      for (const t of l) {
        const au = T[t + u] - pu, bu = T[t + 3 + u] - pu, cu = T[t + 6 + u] - pu, aw = T[t + w] - pw, bw = T[t + 3 + w] - pw, cw = T[t + 6 + w] - pw, k1 = bu * cw - bw * cu, k2 = cu * aw - cw * au, k3 = au * bw - aw * bu;
        if (!((k1 > 0 && k2 > 0 && k3 > 0) || (k1 < 0 && k2 < 0 && k3 < 0))) continue; const s = k1 + k2 + k3, d = (k1 * T[t + e] + k2 * T[t + 3 + e] + k3 * T[t + 6 + e]) / s - p[e]; if (d > 0) mas += Math.sign(s); else menos -= Math.sign(s); if (Math.abs(d) < cota) cota = Math.abs(d);
      }
      if (mas && menos && mas * menos > 0) votos++; else if (e - votos >= 1) return 0;      // rodeado por los dos lados de ese eje
    }
    return votos > 1 ? cota + 1e-6 : 0;
  }
  hondo(/** @type {number[]} */ p, tope = 0.05) { return distancia(this.T, p, tope) * 1000; }
}
const choca = (a, b, c, d) => a[0] <= d[0] && a[1] <= d[1] && a[2] <= d[2] && b[0] >= c[0] && b[1] >= c[1] && b[2] >= c[2];
/** lo más que se meten los puntos P (x, y, z, …) en un cuerpo, en mm, y dónde */
export function seMete(/** @type {Float64Array} */ P, /** @type {Cuerpo} */ C) {
  const l = [], cota = []; for (let k = 0; k < P.length; k += 3) { const c = C.dentro(P[k], P[k + 1], P[k + 2]); if (c) { l.push(k); cota.push(c * 1000); } } let mm = 0, en = null;
  for (;;) {      // siempre el que más metido puede estar; y su vecino a 1 mm no puede estarlo más de 1 mm que él. Así bastan unas cuantas distancias y el peor sale con 0.02 mm
    let i = -1, c = mm + 0.02; for (let j = 0; j < l.length; j++) if (cota[j] > c) { c = cota[j]; i = j; } if (i < 0) return { mm, en, n: l.length };
    const k = l[i], x = P[k], y = P[k + 1], z = P[k + 2], d = C.hondo([x, y, z], c / 1000); if (d > mm) { mm = d; en = [x, y, z]; } cota[i] = 0;
    for (let j = 0; j < l.length; j++) if (cota[j]) { const q = l[j], m = d + 1000 * Math.hypot(P[q] - x, P[q + 1] - y, P[q + 2] - z); if (m < cota[j]) cota[j] = m; }
  }
}
/** puntos sobre toda la superficie, a no más de s entre sí: así una lámina delgada que cruza un dedo no se escapa entre sus esquinas */
export function superficie(/** @type {Float64Array} */ T, s = 0.0025) {
  const l = [], v = (/** @type {number} */ t, /** @type {number} */ i) => [T[t + i * 3], T[t + i * 3 + 1], T[t + i * 3 + 2]], lejos = (/** @type {number[]} */ a, /** @type {number[]} */ b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  for (let t = 0; t < T.length; t += 9) { let [a, b, c] = [v(t, 0), v(t, 1), v(t, 2)]; const L = [lejos(b, c), lejos(c, a), lejos(a, b)], k = L.indexOf(Math.max(...L)); if (k === 0) [a, b, c] = [b, c, a]; else if (k === 1) [a, b, c] = [c, a, b];      // a–b: el lado largo
    const ab = b.map((x, e) => x - a[e]), ac = c.map((x, e) => x - a[e]), alto = Math.hypot(ab[1] * ac[2] - ab[2] * ac[1], ab[2] * ac[0] - ab[0] * ac[2], ab[0] * ac[1] - ab[1] * ac[0]) / (L[k] || 1), n = Math.max(1, Math.ceil(alto / s));
    for (let i = 0; i <= n; i++) { const p = a.map((x, e) => x + (c[e] - x) * i / n), q = b.map((x, e) => x + (c[e] - x) * i / n), m = Math.max(1, Math.ceil(lejos(p, q) / s)); for (let j = 0; j <= m; j++) for (let e = 0; e < 3; e++) l.push(p[e] + (q[e] - p[e]) * j / m); } }
  return Float64Array.from(l);
}
const lleva = (P, M, F = new Float64Array(P.length)) => { for (let k = 0; k < P.length; k += 3) { const x = P[k], y = P[k + 1], z = P[k + 2]; F[k] = M[0] * x + M[4] * y + M[8] * z + M[12]; F[k + 1] = M[1] * x + M[5] * y + M[9] * z + M[13]; F[k + 2] = M[2] * x + M[6] * y + M[10] * z + M[14]; } return F; };
const enTri = (P, I) => { const T = new Float64Array(I.length * 3); for (let k = 0; k < I.length; k++) for (let e = 0; e < 3; e++) T[k * 3 + e] = P[I[k] * 3 + e]; return T; };
const de64 = (s, A) => { const b = Buffer.from(s, "base64"); return new A(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };

const SEGMENTO = (/** @type {string} */ p) => (/^(mano|unas)/.test(p) ? "la mano" : /^(puno|manga|boton)/.test(p) ? "la manga y el brazo" : "la mano");
/** Lo grabado, listo para medir. estado(i): los cuerpos de ese cuadro, en el mundo */
export async function abre(pieza, guion) {
  const G = JSON.parse(readFileSync(join(SALIDA, pieza, `${guion}.json`), "utf8")), F = await ficha(pieza), sin = F.sin || /^$/, N = G.mallas, geos = new Map();
  for (const m of N) { m.I = de64(m.indices, Uint32Array); if (!m.piel) { m.P = Float64Array.from(de64(m.puntos, Float32Array)); m.fuera = (!m.camino.length && m.material === "MeshBasicMaterial") /* la silueta se dibuja con copias sin nombre de todo: no son otro cuerpo (1 ene) */ || m.camino.some((c) => sin.test(c)) || sin.test(m.parte) || sin.test(m.material) || geos.has(m.geo + m.parte); geos.set(m.geo + m.parte, 1); m.grupo = Object.keys(F.lleva || {}).find((k) => m.camino.some((c) => F.lleva[k].test(c))) || (F.junta || []).find((c) => m.camino.includes(c)) || m.parte; } }
  const M = N.map(() => null), porCuadro = G.cuadros.map((c) => { for (const [g, m] of c.mueve) M[g] = m; return { t: c.t, fase: c.fase, piel: c.piel, ve: new Set(c.ve), M: M.slice() }; }), cache = new Map();
  function rigidos(c) {      // un cuerpo por cada parte; se vuelve a armar solo si algo de ella se movió
    const l = new Map(); for (const g of c.ve) { const m = N[g]; if (m.fuera) continue; const x = l.get(m.grupo) || []; x.push(g); l.set(m.grupo, x); } const r = [];
    for (const [n, gs] of l) { const k = gs.map((g) => g + ":" + c.M[g].join()).join("|"), ya = cache.get(n); if (ya?.k === k) { r.push(ya); continue; }
      const Ts = gs.map((g) => { const T = enTri(lleva(N[g].P, c.M[g]), N[g].I); return T; }), T = new Float64Array(Ts.reduce((a, b) => a + b.length, 0)); let q = 0; for (const x of Ts) { T.set(x, q); q += x.length; }
      const C = new Cuerpo(T), o = { k, n, C, S: superficie(T), M: c.M[gs[0]] }; cache.set(n, o); r.push(o); }
    return r;
  }
  /** ningún triángulo de la mano mide 30 cm: si sale uno, lo grabado está roto y no se mide */
  function entera(P, I) { for (let k = 0; k < I.length; k++) { const a = I[k] * 3, b = I[k % 3 === 2 ? k - 2 : k + 1] * 3; if (Math.hypot(P[a] - P[b], P[a + 1] - P[b + 1], P[a + 2] - P[b + 2]) > 0.3) throw new Error("la grabación de la mano está rota: vuelve a grabar"); } }
  function manos(c) { const l = new Map(); for (const [g, b] of c.piel) { const m = N[g], n = `${SEGMENTO(m.parte)}|${m.lado}`, a = de64(b, Int16Array), P = new Float64Array(a.length); for (let k = 0; k < a.length; k++) P[k] = a[k] * U; entera(P, m.I); const x = l.get(n) || { P: [], T: [] }; x.P.push(P); x.T.push(enTri(P, m.I)); l.set(n, x); }
    return [...l].map(([n, { P, T }]) => { const une = (L) => { const r = new Float64Array(L.reduce((a, b) => a + b.length, 0)); let q = 0; for (const x of L) { r.set(x, q); q += x.length; } return r; }, [que, lado] = n.split("|"); return { que, lado, P: une(P), C: new Cuerpo(une(T)) }; }); }
  const lleva_ = Object.keys(F.lleva || {}), primero = porCuadro[0], reposo = new Map(rigidos(primero).filter((o) => lleva_.includes(o.n)).map((o) => [o.n, o.M]));
  return { F, G, n: porCuadro.length, cuadro: (i) => porCuadro[i], reposo, estado: (i) => { const c = porCuadro[i], R = rigidos(c); return { t: c.t, fase: c.fase, manos: manos(c), cosas: R.filter((o) => lleva_.includes(o.n)), mesa: R.filter((o) => !lleva_.includes(o.n)) }; } };
}
const encimado = (A, B) => { const a = choca(A.C.a, A.C.b, B.C.a, B.C.b); return a; };
const dos = (A, B) => { if (!encimado(A, B)) return { mm: 0, en: null }; const x = seMete(A.P || A.S, B.C), y = seMete(B.P || B.S, A.C); return x.mm >= y.mm ? x : y; };      // los puntos de cada uno en el otro
/** todo lo que se toca en un cuadro: [quién, con qué, mm, dónde] */
export function toques(E, F, reposo) {
  const l = [], mete = (a, b, r) => { if (r.mm > 0.05) l.push([a, b, r.mm, r.en.map((v) => Math.round(v * 1000))]); }, NOMBRE = F.nombres || {}, di = (n) => NOMBRE[n] || n;
  const bajo = (P, y) => { let mm = 0, en = null; for (let k = 0; k < P.length; k += 3) { const d = (y - P[k + 1]) * 1000; if (d > mm && (!F.orilla || P[k + 2] < F.orilla)) { mm = d; en = [P[k], P[k + 1], P[k + 2]]; } } return { mm, en }; };
  for (const m of E.manos) { const q = `${m.que} (${m.lado})`; for (const o of [...E.cosas, ...E.mesa]) mete(q, di(o.n), dos(m, o)); mete(q, "la mesa", bajo(m.P, F.mesa)); }
  for (let i = 0; i < E.manos.length; i++) for (let j = i + 1; j < E.manos.length; j++) if (E.manos[i].lado !== E.manos[j].lado) mete(`${E.manos[i].que} (${E.manos[i].lado})`, `${E.manos[j].que} (${E.manos[j].lado})`, dos(E.manos[i], E.manos[j]));
  for (const c of E.cosas) {
    const M0 = reposo.get(c.n), casa = F.casa?.[c.n] || []; if (!M0) continue; let gira = 0; for (let k = 0; k < 11; k++) if (k % 4 < 3) gira = Math.max(gira, Math.abs(c.M[k] - M0[k]) / Math.hypot(M0[0], M0[1], M0[2])); const quieta = c.M.every((v, k) => Math.abs(v - M0[k]) < 1e-5), derecha = Math.hypot(c.M[12] - M0[12], c.M[14] - M0[14]) < 0.002 && (F.gira?.includes(c.n) || gira < 0.07);
    if (quieta) continue;      // en su casa, sin moverse: así la puso la pieza
    for (const o of E.mesa) if (!(derecha && casa.includes(o.n))) mete(di(c.n), di(o.n), dos(c, o)); mete(di(c.n), "la mesa", bajo(c.S, F.mesa));      // de su casa sale y entra derecha
  }
  return l;
}

async function mideTrozo({ pieza, guion, lista }) { const V = await abre(pieza, guion), r = []; let ya = "", T = /** @type {any[]} */ ([]); for (const i of lista) { const c = V.cuadro(i), k = JSON.stringify([c.piel, [...c.ve], c.M]); if (k !== ya) { ya = k; T = toques(V.estado(i), V.F, V.reposo); } r.push([i, c.t, c.fase, c.piel.length, T]); } return r;  /* si nada se movió, es el mismo cuadro */ }
if (!isMainThread) { parentPort.postMessage(await mideTrozo(workerData)); }

async function mide(pieza, pide) {
  const F = await ficha(pieza); let mal = 0; const R0 = join(SALIDA, pieza, "resultado.json"), todo = existsSync(R0) ? JSON.parse(readFileSync(R0, "utf8")) : {};
  for (const guion of Object.keys(F.guiones)) {
    if (pide.length && !pide.includes(guion)) continue; if (!existsSync(join(SALIDA, pieza, `${guion}.json`))) { console.log(`FALLA ${guion}: no está grabado, no se midió`); mal++; continue; }
    const n = JSON.parse(readFileSync(join(SALIDA, pieza, `${guion}.json`), "utf8")).cuadros.length, H = +(process.env.HILOS || 6), R = /** @type {any[]} */ ([]), ya = new Set();
    const pasada = async (/** @type {number[]} */ l) => { l = [...new Set(l)].filter((i) => i >= 0 && i < n && !ya.has(i)).sort((a, b) => a - b); for (const i of l) ya.add(i); const trozo = Math.ceil(l.length / H) || 1;
      R.push(...(await Promise.all(Array.from({ length: Math.ceil(l.length / trozo) }, (_, k) => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { workerData: { pieza, guion, lista: l.slice(k * trozo, (k + 1) * trozo) } }); w.on("message", ok); w.on("error", no); })))).flat()); R.sort((a, b) => a[0] - b[0]); };
    // primero uno de cada 4 cuadros (30 por segundo). Si algo se atraviesa, ya está en rojo y solo se afina alrededor de lo peor; si no, se miden todos: un «ok» siempre sale de todos los cuadros
    await pasada(Array.from({ length: Math.ceil(n / 4) }, (_, i) => i * 4)); const peor = new Map(); for (const [i, , fase, , ts] of R) for (const [q, con, mm] of ts) if (mm > TOPE) { const k = fase + q + con; if (!(peor.get(k)?.mm > mm)) peor.set(k, { mm, i }); }
    await pasada(!peor.size || process.env.TODOS ? Array.from({ length: n }, (_, i) => i) : [...peor.values()].sort((a, b) => b.mm - a.mm).slice(0, 12).flatMap(({ i }) => [i - 2, i + 2]));
    // cada choque seguido es un renglón: de cuándo a cuándo, lo peor y dónde
    const l = new Map(); for (const [i, t, fase, , ts] of R) for (const [q, con, mm, en] of ts) { if (mm <= TOPE) continue; const k = `${fase}|${q}|${con}`, x = l.get(k); if (!x) l.set(k, { fase, quien: q, con, de: t, a: t, mm, en, i, cuadros: 1 }); else { x.a = t; x.cuadros++; if (mm > x.mm) Object.assign(x, { mm, en, i }); } }
    const t0 = JSON.parse(readFileSync(join(SALIDA, pieza, `${guion}.json`), "utf8")).cuadros[0].t, S = [...l.values()].map((x) => ({ ...x, de: x.de - t0, a: x.a - t0, mm: +x.mm.toFixed(1) })).sort((a, b) => b.mm - a.mm); todo[guion] = S; if (S.length) mal++;
    console.log(`${S.length ? "FALLA" : "ok   "} ${guion}: ${n} cuadros grabados, ${R.length} medidos, ${S.length} choques de más de ${TOPE} mm`);
    for (const x of S.slice(0, +(process.env.LINEAS || 14))) console.log(`      ${x.mm.toFixed(1).padStart(5)} mm  ${x.quien} → ${x.con} · ${x.fase}, ${(x.de / 1000).toFixed(2)} a ${(x.a / 1000).toFixed(2)} s · en ${x.en.join(", ")}`);
  }
  writeFileSync(R0, JSON.stringify(todo, null, 1)); console.log(mal ? `EN ROJO: ${mal}` : "TODO BIEN"); return mal;
}

/** se revisa a sí misma: cajas de medida conocida */
function prueba() {
  const caja = (x0, y0, z0, x1, y1, z1) => { const v = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], c = [[0, 2, 1], [0, 3, 2], [4, 5, 6], [4, 6, 7], [0, 1, 5], [0, 5, 4], [2, 3, 7], [2, 7, 6], [1, 2, 6], [1, 6, 5], [0, 4, 7], [0, 7, 3]]; return Float64Array.from(c.flat().flatMap((k) => v[k])); }, cosa = (...a) => { const T = caja(...a); return { C: new Cuerpo(T), S: superficie(T) }; };
  let mal = 0; const ok = (c, t) => { console.log(c ? "ok   " : "FALLA", t); if (!c) mal++; }, dedo = cosa(0, 0, 0, 0.016, 0.016, 0.08);
  ok(dos(dedo, cosa(0.0165, 0, 0, 0.03, 0.02, 0.08)).mm === 0, "separados medio milímetro: 0");
  const r = dos(dedo, cosa(0.0148, -0.01, -0.01, 0.04, 0.03, 0.09)).mm; ok(Math.abs(r - 1.2) < 0.05, `metidos 1.2 mm: ${r.toFixed(2)}`);
  const l = dos(dedo, cosa(-0.02, -0.02, 0.04, 0.04, 0.04, 0.0412)).mm; ok(l > 6, `una lámina de 1.2 mm que cruza el dedo se ve: ${l.toFixed(1)}`);
  const h = dos(dedo, cosa(0.006, 0.006, -0.03, 0.01, 0.01, 0.12)).mm; ok(h > 5, `una pipeta de 4 mm que lo atraviesa se ve: ${h.toFixed(1)}`);
  const s = 3.2550593e-5, lejos = 12319 * s, corre = Math.abs(12319 * cifras(s) - lejos) * 1000; ok(corre < 0.001, `lo grabado de un modelo comprimido no se corre: ${corre.toFixed(4)} mm (con 6 decimales, ${(Math.abs(12319 * +s.toFixed(6) - lejos) * 1000).toFixed(1)})`);
  return mal;
}

if (isMainThread && process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const [que, pieza, ...pide] = process.argv.slice(2);
  process.exit((que === "prueba" ? prueba() : que === "graba" ? await graba(pieza, pide) : que === "mide" ? await mide(pieza, pide) : (console.log("uso: graba | mide <pieza> [guion…] · prueba"), 1)) ? 1 : 0);
}
