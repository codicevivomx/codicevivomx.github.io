// hojas.mjs — ¿Cada ficha cabe en UNA hoja carta? Las de 25 min (clase.json), los borradores de 50 min (borradores.json) y la del
// microscopio. Rápida (cerca de 1 min): se corre después de cambiar cualquier texto de una ficha. Dice cuánto espacio sobra en la hoja y pide 14 px de aire.
//     node plantilla/biblioteca/pruebas/hojas.mjs [carpeta para los PDF]      (con turno: abre Chrome)
import { createServer } from "node:http";
import { mkdirSync, readFile, readFileSync, writeFileSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { abrirChrome } from "../../modelos/kit-instrumentos/fuentes/chrome-temporal.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url)), REPO = join(AQUI, "..", "..", "..");
const lee = (f) => JSON.parse(readFileSync(join(AQUI, "..", f), "utf8"));
const ids = (f) => Object.keys(lee(f).fichas);
// margen: el de @page de cada hoja, en mm (alto, ancho); solo sirve para decir cuánto sobra
const FICHAS = [...ids("maestros/clase.json").map((id) => ["clase", id, "clase.html?pieza=" + id, 8, 13]),
  ...ids("maestros/borradores.json").map((id) => ["borrador", id, "borrador.html?pieza=" + id, 12, 15]), ["ficha", "microscopio", "microscopio.html", 12, 15]];
const PUERTO = +(process.env.PUERTO || 8014), SALIDA = process.argv[2];
if (SALIDA) mkdirSync(SALIDA, { recursive: true });
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png" };
const srv = createServer((q, r) => {
  const f = join(REPO, decodeURIComponent((q.url || "/").split("?")[0]));
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(PUERTO);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 170000);
const ch = abrirChrome(["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`, "--hide-scrollbars", "about:blank"]);
const w = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 40 && !ws; i++) {
  try { const l = await (await fetch(`http://127.0.0.1:${PUERTO + 1336}/json`)).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {}
  await w(250);
}
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let n = 0; const pend = new Map();
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const cdp = (method, params = {}) => new Promise((r) => { pend.set(++n, r); ws.send(JSON.stringify({ id: n, method, params })); });
const js = async (e) => (await cdp("Runtime.evaluate", { expression: e, awaitPromise: true, returnByValue: true })).result.result.value;
await cdp("Page.enable"); await cdp("Emulation.setEmulatedMedia", { media: "print" });
// la dirección publicada es más larga que la de localhost y puede ocupar un renglón más (12 px): se pide ese aire
const mm = 96 / 25.4, mal = [], AIRE = 14;
for (const [tipo, id, url, mv, mh] of FICHAS) {
  await cdp("Emulation.setDeviceMetricsOverride", { width: Math.floor((215.9 - 2 * mh) * mm), height: 500, deviceScaleFactor: 1, mobile: false });
  await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/plantilla/biblioteca/maestros/${url}` });
  let lista = false;
  for (let i = 0; i < 80 && !lista; i++) { lista = await js(`location.href.endsWith(${JSON.stringify(url)}) && document.querySelector('#f-logros li') && document.fonts.status === 'loaded' && [...document.images].every((i) => i.hidden || i.complete)`); if (!lista) await w(80); }
  const sobra = Math.round((279.4 - 2 * mv) * mm - await js("document.body.getBoundingClientRect().height"));
  const pdf = Buffer.from((await cdp("Page.printToPDF", { preferCSSPageSize: true, printBackground: true })).result.data, "base64");
  const hojas = (pdf.toString("latin1").match(/\/Type\s*\/Page\b/g) || []).length, titulo = await js("document.querySelector('#f-titulo').textContent");
  if (SALIDA) writeFileSync(join(SALIDA, `${tipo}-${id}.pdf`), pdf);
  const bien = lista && hojas === 1 && sobra >= AIRE && !titulo.startsWith("No se pudo");
  if (!bien) mal.push(`${tipo} ${id}`);
  console.log(`${bien ? "  ok  " : "  FALLA  "}${tipo} · ${id}: ${hojas} hoja(s), ${sobra < 0 ? "faltan" : "sobran"} unos ${Math.abs(sobra)} px${lista ? "" : " (no cargó)"}`);
}
console.log(mal.length ? `\n${mal.length} no caben con aire en una hoja: ${mal.join(", ")}` : `\nTodo bien: las ${FICHAS.length} fichas caben en una hoja carta`);
ch.kill(); srv.close(); process.exit(mal.length ? 1 : 0);
