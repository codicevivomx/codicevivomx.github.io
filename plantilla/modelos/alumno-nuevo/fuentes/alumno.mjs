// alumno.mjs — jugar una pieza a ciegas: dedos de verdad, una foto, y se decide el siguiente toque solo con lo que se ve. Con turno.
//   node alumno.mjs <carpeta> <página> [ancho] [alto]     página: interactivos/…/index.html · RAIZ=<otra copia>/plantilla juega la de otra rama
// Lee órdenes de <carpeta>/mandos.jsonl, una por renglón, y deja en <carpeta> las fotos N-a (con el dedo puesto), N-b (medio segundo después) y N-c (al final de la espera).
//   {"di":"lo que creí","toque":[x,y]}   {"traza":[[x,y],…],"ms":600}   {"sosten":[x,y],"ms":1500}   {"dedos":[[[x,y],…],[[x,y],…]],"ms":600}   {"espera":4}
// Se cierra solo a los TOPE_S segundos. Al volver a abrir repite <carpeta>/camino.jsonl (sin fotos) y sigue: una partida larga cabe en varios turnos cortos.
// El camino se llena solo con todo lo jugado; se le pueden quitar los toques que no movieron nada, para que repetir sea rápido.
// DE_CORRIDO=1: juega lo que ya está escrito y se cierra; sirve para repetir una falla.
// Nunca pregunta a la página por su estado: solo ve lo que ve un alumno. Tampoco oye.
import { existsSync, readFileSync, writeFileSync, appendFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { inflateSync } from "node:zlib";
import { arrancar } from "../../kit-instrumentos/fuentes/probador.mjs";
const RAIZ = process.env.RAIZ || join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), [salida, pagina, ancho = "433", alto = "940"] = process.argv.slice(2), TOPE_S = +(process.env.TOPE_S || 225), MANDOS = join(salida, "mandos.jsonl"), HECHAS = join(salida, "hechas.jsonl"), CAMINO = join(salida, "camino.jsonl");
mkdirSync(salida, { recursive: true }); if (!existsSync(MANDOS)) writeFileSync(MANDOS, "");
const renglones = (/** @type {string} */ f) => (existsSync(f) ? readFileSync(f, "utf8").split("\n").filter((x) => x.trim()) : []);

/** una foto chica en grises, para saber si algo cambió en la pantalla @param {Buffer} b */
function grises(b) {
  let p = 8, w = 0, h = 0, n = 4; const z = [];
  while (p < b.length) { const l = b.readUInt32BE(p), t = b.toString("latin1", p + 4, p + 8), d = b.subarray(p + 8, p + 8 + l); if (t === "IHDR") { w = d.readUInt32BE(0); h = d.readUInt32BE(4); n = d[9] === 6 ? 4 : 3; } if (t === "IDAT") z.push(d); p += l + 12; }
  const s = inflateSync(Buffer.concat(z)), r = w * n, o = new Uint8Array(r * h), g = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) { const f = s[y * (r + 1)]; for (let x = 0; x < r; x++) { const a = x >= n ? o[y * r + x - n] : 0, u = y ? o[(y - 1) * r + x] : 0, c = y && x >= n ? o[(y - 1) * r + x - n] : 0, q = a + u - c, pa = Math.abs(q - a), pb = Math.abs(q - u), pc = Math.abs(q - c); o[y * r + x] = s[y * (r + 1) + 1 + x] + [0, a, u, (a + u) >> 1, pa <= pb && pa <= pc ? a : pb <= pc ? u : c][f]; } for (let x = 0; x < w; x++) g[y * w + x] = (o[y * r + x * n] * 3 + o[y * r + x * n + 1] * 6 + o[y * r + x * n + 2]) / 10; }
  return g;
}
const A = await arrancar({ raiz: RAIZ, salida, puerto: 8077, gpu: !process.env.SIN_GPU }), t0 = Date.now();
const chica = async () => grises(Buffer.from((await A.cdp("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: +ancho, height: +alto, scale: 0.25 } })).result.data, "base64"));
const foto = async (/** @type {string} */ n) => writeFileSync(join(salida, n), Buffer.from((await A.cdp("Page.captureScreenshot", { format: "png" })).result.data, "base64"));
const cambio = (/** @type {Uint8Array} */ a, /** @type {Uint8Array} */ b) => { let n = 0; for (let i = 0; i < a.length; i++) if (Math.abs(a[i] - b[i]) > 14) n++; return Math.round((1000 * n) / a.length) / 10; };
const dedos = (/** @type {string} */ type, /** @type {number[][]} */ p) => A.cdp("Input.dispatchTouchEvent", { type, touchPoints: p.map(([x, y], id) => ({ x, y, id })) });
const en = (/** @type {number[][]} */ c, /** @type {number} */ t) => { const k = t * (c.length - 1), i = Math.min(c.length - 2, Math.floor(k)), f = k - i; return c.length < 2 ? c[0] : [c[i][0] + (c[i + 1][0] - c[i][0]) * f, c[i][1] + (c[i + 1][1] - c[i][1]) * f]; };
async function haz(/** @type {any} */ m, /** @type {number} */ i, /** @type {boolean} */ ver) {
  const caminos = m.toque ? [[m.toque]] : m.sosten ? [[m.sosten]] : m.traza ? [m.traza] : m.dedos || null, antes = ver ? await chica() : null;
  if (caminos) {
    const dura = m.ms ?? (m.toque ? 60 : m.sosten ? 1500 : 600), n = Math.max(2, Math.round(dura / 16)); await dedos("touchStart", caminos.map((/** @type {any} */ c) => c[0]));
    for (let k = 1; k <= n; k++) { if (!m.toque && !m.sosten) await dedos("touchMove", caminos.map((/** @type {any} */ c) => en(c, k / n))); await A.w(dura / n); }
    if (ver) await foto(`${i}-a.png`); await dedos("touchEnd", []);
  } else if (ver) await foto(`${i}-a.png`);
  await A.w(500); if (ver) await foto(`${i}-b.png`); const medio = ver ? await chica() : null; await A.w(Math.max(0, (m.espera ?? 1.5) * 1000 - 500)); if (ver) await foto(`${i}-c.png`);
  return ver && antes && medio ? { cambio_medio_segundo: cambio(antes, medio), cambio_final: cambio(antes, await chica()) } : {};
}
try {
  await A.abrir(pagina, { ancho: +ancho, alto: +alto, movil: true }); const ya = renglones(CAMINO); let i = renglones(HECHAS).length;
  if (!ya.length) { await foto("abre-0s.png"); await A.w(3000); await foto("abre-3s.png"); }
  for (const r of ya) await haz(JSON.parse(r), 0, false); console.log(`lista: ${ya.length} repetidas, ${Math.round((Date.now() - t0) / 1000)} s`); await foto("sigue.png"); writeFileSync(join(salida, `lista-${i}.txt`), "");
  while (Date.now() - t0 < TOPE_S * 1000) {
    const l = renglones(MANDOS); if (l.length <= i) { if (process.env.DE_CORRIDO) break; await A.w(120); continue; }
    const m = JSON.parse(l[i]); if (m.cierra) break; i++; const t = Date.now(), r = await haz(m, i, true), ruido = A.consola.splice(0).filter((x) => /error|HTTP|RED/i.test(String(x)));
    for (const f of [HECHAS, CAMINO]) appendFileSync(f, JSON.stringify(m) + "\n"); writeFileSync(join(salida, `${i}.json`), JSON.stringify({ i, ...m, ...r, segundos: Math.round((t - t0) / 100) / 10, ...(ruido.length ? { consola: ruido.slice(0, 2).join(" | ").slice(0, 1500) } : {}) }));
  }
  console.log(`cierra: ${i} hechas, ${Math.round((Date.now() - t0) / 1000)} s`); writeFileSync(join(salida, "cerrado.txt"), String(i));
} finally { A.cerrar(); }
