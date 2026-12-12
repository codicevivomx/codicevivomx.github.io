// alineacion.mjs — Prueba de la hoja de alineación con la SEP por grado (mapa/alineacion.html, alineacion.js):
// datos (estados calculados igual que aquí, desde curriculo.json y catalogo.json), página en PC (1280) y cel (412) y
// cada grado impreso en UNA hoja carta, con letra de 11 a 12 pt y a tamaño real (sin que Chrome la encoja).
// Chrome sin ventana (CDP, sin dependencias). Carril B: puerto 8002. Capturas y PDF en plantilla/biblioteca/capturas/.
//     node plantilla/biblioteca/pruebas/alineacion.mjs [carpeta de salida]
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, mkdtempSync, readFile, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { inflateSync } from "node:zlib";

const AQUI = dirname(fileURLToPath(import.meta.url)), BIBLIO = join(AQUI, ".."), REPO = join(BIBLIO, "..", "..");
const fallas = [];
const revisa = (ok, texto) => { console.log((ok ? "  ok  " : "  FALLA  ") + texto); if (!ok) fallas.push(texto); };
const lee = (f) => JSON.parse(readFileSync(join(BIBLIO, f), "utf8"));
const cat = lee("catalogo.json"), cur = lee("curriculo.json");
const pieza = (id) => cat.piezas.find((p) => p.id === id);

// ---------- 1. Los datos ----------
console.log("datos");
const prin = (c) => c.piezas.filter((r) => r.tipo === "principal");
const estadoDe = (c) => prin(c).some((r) => pieza(r.id).estado === "listo") ? "listo" : prin(c).some((r) => pieza(r.id).estado === "en desarrollo" || pieza(r.id).mes) ? "en-camino" : "falta";
const todos = cur.materias.flatMap((m) => m.contenidos);
const de = (e) => todos.filter((c) => estadoDe(c) === e).map((c) => c.id);
revisa(de("listo").join() === "bio-5,bio-8,bio-9,fis-2,fis-4,fis-6,qui-2,qui-3,qui-10,qui-11",
  `«listo» = cubierto en el mapa (pieza principal lista): ${de("listo").length} de ${todos.length} (${de("listo").join(", ")})`);
revisa(de("en-camino").every((id) => { const c = todos.find((x) => x.id === id); return prin(c).some((r) => pieza(r.id).mes || pieza(r.id).estado === "en desarrollo"); }) && de("falta").every((id) => prin(todos.find((x) => x.id === id)).every((r) => !pieza(r.id).mes && ["en diseño", "planeado"].includes(pieza(r.id).estado))),
  `«en camino» solo con pieza en pruebas o con mes (${de("en-camino").length}: ${de("en-camino").join(", ")}); «falta», diseñadas o planeadas sin fecha (${de("falta").length})`);

// ---------- 2. Las páginas ----------
const PUERTO = +(process.env.PUERTO || 8002);
const SALIDA = process.argv[2] || join(BIBLIO, "capturas");
mkdirSync(SALIDA, { recursive: true });
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png" };
const srv = createServer((q, r) => {
  const f = join(REPO, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html"));
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(PUERTO);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 240000);
const ch = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`,
  `--user-data-dir=${mkdtempSync(join(tmpdir(), "cdp-b-"))}`, "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
const w = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 40 && !ws; i++) {
  try { const l = await (await fetch(`http://127.0.0.1:${PUERTO + 1336}/json`)).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {}
  await w(250);
}
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map(); const consola = [];
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  if (m.method === "Runtime.exceptionThrown") consola.push("ERROR " + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
  if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") consola.push("error: " + m.params.args.map((a) => a.value ?? a.description).join(" "));
  if (m.method === "Network.loadingFailed" && !/ERR_ABORTED/.test(m.params.errorText)) consola.push("red: " + m.params.errorText);
  if (m.method === "Network.responseReceived" && m.params.response.status >= 400) consola.push(m.params.response.status + " " + m.params.response.url);
});
const cdp = (method, params = {}) => new Promise((r) => { const n = ++id; pend.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
const js = async (expr) => (await cdp("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true })).result.result.value;
await cdp("Runtime.enable"); await cdp("Page.enable"); await cdp("Network.enable");
const URL_ = `http://localhost:${PUERTO}/plantilla/biblioteca/mapa/alineacion.html`;
// espera la condición (la página armada y las fuentes cargadas), con tope: si no llega, la prueba falla
async function espera(cond) { for (let i = 0; i < 80; i++) { if (await js(cond)) return true; await w(150); } return false; }
async function abrir(url, ancho, alto, dpr, movil, medio = "") {
  await cdp("Emulation.setEmulatedMedia", { media: medio });
  await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: dpr, mobile: movil });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil });
  await cdp("Page.navigate", { url: "about:blank" });
  await cdp("Page.navigate", { url });
  revisa(await espera("'lista' in document.documentElement.dataset && document.fonts.status === 'loaded'"), `abre ${url.split("/").pop()} (${ancho} px)`);
}
async function foto(nombre) {
  const m = await js("({ w: innerWidth, h: Math.max(document.documentElement.scrollHeight, innerHeight) })");
  const r = await cdp("Page.captureScreenshot", { format: "webp", quality: 85, captureBeyondViewport: true, clip: { x: 0, y: 0, width: m.w, height: m.h, scale: 1 } });
  writeFileSync(join(SALIDA, nombre + ".webp"), Buffer.from(r.result.data, "base64"));
}
const filas = `JSON.stringify([...document.querySelectorAll('.alin-tabla tbody tr')].map(r => r.dataset.id + ':' + r.dataset.estado))`;
const esperadas = (g) => JSON.stringify(cur.materias.filter((m) => !g || m.grado === g).flatMap((m) => m.contenidos.map((c) => c.id + ":" + estadoDe(c))));

for (const [nombre, ancho, alto, dpr, movil] of [["pc", 1280, 800, 1, false], ["cel", 412, 915, 2, true]]) {
  console.log("alineación · " + nombre);
  await abrir(URL_, ancho, alto, dpr, movil);
  revisa(await js(filas) === esperadas(0), "los 31 contenidos, cada uno con su estado calculado");
  revisa(await js("document.querySelectorAll('.alin-hoja').length === 3 && document.documentElement.scrollWidth <= innerWidth"), "tres hojas (una por grado) y la página no se desborda de lado");
  { const r = await js(`[...document.querySelectorAll('.alin-hoja')].map(h => h.querySelector('.alin-resumen').textContent)`);
    const e = cur.materias.map((m) => { const n = (s) => m.contenidos.filter((c) => estadoDe(c) === s).length; return `${n("listo")} de ${m.contenidos.length} contenidos listos · ${n("en-camino")} en camino · ${n("falta")} ${n("falta") === 1 ? "falta" : "faltan"}`; });
    revisa(JSON.stringify(r) === JSON.stringify(e), "resumen de cada hoja: " + r.join(" | ")); }
  // el texto oficial va sin cambios; de cada proceso, su comienzo
  revisa(await js(`(() => { const c = ${JSON.stringify(Object.fromEntries(todos.map((c) => [c.id, c.contenido])))}; return [...document.querySelectorAll('.alin-tabla tbody tr')].every(r => r.querySelector('.alin-contenido').textContent.startsWith(c[r.dataset.id])); })()`), "cada contenido, con su texto oficial completo y su página");
  { const P = Object.fromEntries(todos.map((c) => [c.id, c.procesos.map((p) => p.texto)]));
    revisa(await js(`(() => { const P = ${JSON.stringify(P)}; return [...document.querySelectorAll('.alin-tabla tbody tr')].every(r => [...r.querySelectorAll('.alin-p')].every(li => { const t = P[r.dataset.id][+li.dataset.n - 1], q = li.querySelector('q').textContent; return q.endsWith('…') ? t.startsWith(q.slice(0, -1)) : q === t; })); })()`), "cada proceso que hoy atiende una pieza lista: su número y el comienzo exacto del texto oficial"); }
  revisa(await js(`[...document.querySelectorAll('.alin-piezas a')].every(a => a.closest('li').querySelector('.alin-pieza-dato').textContent.includes('lista'))`), "solo lo listo lleva enlace");
  revisa(await js(`[...document.querySelectorAll('.alin-caja')].every(c => c.getBoundingClientRect().right <= innerWidth + .5)`), "la tabla queda dentro de la pantalla (en cel se desliza dentro de su caja)");
  await foto("alineacion-" + nombre);
  await abrir(URL_ + "?grado=3", ancho, alto, dpr, movil);
  revisa(await js(filas) === esperadas(3) && await js("document.querySelector('.alin-grados [aria-current]').textContent.startsWith('Química')"), "?grado=3: solo la hoja de Química, marcada en el selector");
}

// ---------- 3. Impresión: cada grado en una carta, 11-12 pt, sin encoger ----------
console.log("alineación · impresión");
const TAM = `(() => { const pt = (e) => +(parseFloat(getComputedStyle(e).fontSize) * .75).toFixed(2);
  const textos = [...document.querySelectorAll('.alin-hoja *')].filter(e => e.checkVisibility() && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && !e.closest('h2'));
  const t = textos.map(pt); return { min: Math.min(...t), max: Math.max(...t), h2: pt(document.querySelector('.alin-hoja h2')), alto: Math.round(document.querySelector('.alin-hoja').getBoundingClientRect().height), filas: [...document.querySelectorAll('.alin-tabla tbody tr')].map(r => Math.round(r.getBoundingClientRect().height)).join('/') }; })()`;
for (const g of [1, 2, 3]) {
  await abrir(URL_ + "?grado=" + g, 710, 980, 2, false, "print");   // el ancho impreso de la carta a 96 ppp: si algo se sale, Chrome encoge la hoja
  const t = await js(TAM);
  revisa(t.min >= 11 && t.max <= 12 && t.alto <= 988, `${g}.°: todo el texto entre 11 y 12 pt y con holgura de 15 px o más (casi un renglón) (de ${t.min} a ${t.max} pt; el título, ${t.h2} pt; alto ${t.alto} px de 1003, filas ${t.filas})`);
  revisa(await js("document.documentElement.scrollWidth <= innerWidth && ![...document.querySelectorAll('.barra, .alin-cabeza, .alin-imprimir-fila')].some(e => e.checkVisibility())"), `${g}.°: nada se sale del ancho de la hoja; sin barra, selector ni botones`);
  const pdf = Buffer.from((await cdp("Page.printToPDF", { preferCSSPageSize: true, printBackground: true })).result.data, "base64");
  writeFileSync(join(SALIDA, `alineacion-${g}-impresion.pdf`), pdf);
  const txt = pdf.toString("latin1"), paginas = (txt.match(/\/Type\s*\/Page\b/g) || []).length, caja = txt.match(/\/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)/);
  revisa(paginas === 1 && !!caja && Math.round(+caja[1]) === 612 && Math.round(+caja[2]) === 792, `${g}.°: cabe en una hoja carta (${paginas} página${paginas === 1 ? "" : "s"})`);
  const flujos = []; for (let a = 0; (a = pdf.indexOf("stream", a)) !== -1; a += 6) { const ini = pdf[a + 6] === 13 ? a + 8 : a + 7, fin = pdf.indexOf("endstream", ini); if (fin === -1) break; try { flujos.push(inflateSync(pdf.subarray(ini, fin)).toString("latin1")); } catch {} }
  const escalas = [...new Set(flujos.flatMap((f) => [...f.matchAll(/^([\d.]+) 0 0 [\d.]+ [\d.-]+ [\d.-]+ cm$/gm)].map((x) => +x[1])))];
  revisa(escalas.includes(3.125) && !escalas.some((e) => e > 1.2 && e < 3.1), `${g}.°: a tamaño real, sin encoger (escalas ${escalas.filter((e) => e > 1.2).join(", ")}; la normal es 3.125)`);
}
// sin ?grado: las tres hojas, cada una en su página
await abrir(URL_, 710, 980, 2, false, "print");
{ const pdf = Buffer.from((await cdp("Page.printToPDF", { preferCSSPageSize: true, printBackground: true })).result.data, "base64");
  const paginas = (pdf.toString("latin1").match(/\/Type\s*\/Page\b/g) || []).length;
  revisa(paginas === 3, `las tres juntas: 3 hojas (${paginas})`); }
// el botón de cada hoja imprime solo la suya
await abrir(URL_, 710, 980, 2, false, "print");
await js("document.documentElement.dataset.imprime = '2'");
revisa(await js("[...document.querySelectorAll('.alin-hoja')].filter(h => h.checkVisibility()).map(h => h.dataset.grado).join() === '2'"), "«Imprimir la hoja de 2.°» deja solo esa hoja");

revisa(consola.length === 0, "consola y red sin errores" + (consola.length ? ": " + [...new Set(consola)].slice(0, 8).join(" | ") : ""));
console.log(fallas.length ? `\n${fallas.length} falla(s)` : "\nTodo bien", "· capturas en", SALIDA);
ch.kill(); srv.close(); process.exit(fallas.length ? 1 : 0);
