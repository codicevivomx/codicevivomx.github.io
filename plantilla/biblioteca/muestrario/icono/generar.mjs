// generar.mjs — Pinta los íconos de formas.mjs (3 opciones y la A-quetzal en sus dos fondos) como PNG de 16, 32 y
// 180 px con Chrome sin ventana, guarda los SVG grandes de la A-quetzal, pone uno en uso (../../icono-amoxtli.png) y
// captura las hojas de comparación (pestanas.webp y pestanas-quetzal.webp).
// Versiones guardadas, ya sin generar: estela-suelta/, barbas/, ala/, quetzal-v1/ y quetzal-v2/.
//     node plantilla/biblioteca/muestrario/icono/generar.mjs [en uso: a-grana (por omisión: la «A» simple en Unbounded sobre grana, anterior-a-grana.png), quetzal-oscuro, quetzal-claro, opcion-1…3]
// La A-quetzal está en pausa: se retomará calcando el dibujo de Gato.
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { copyFileSync, mkdtempSync, readFile, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { OPCIONES, QUETZAL } from "./formas.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url)), REPO = join(AQUI, "..", "..", "..", ".."), PUERTO = +(process.env.PUERTO || 8002);
const EN_USO = process.argv[2] || "a-grana", LADOS = [16, 32, 180];
// cada pieza: su clave de archivo y el SVG que le toca a cada tamaño (la A-quetzal lleva un solo trazo de cola a 16 px, 3 plumas a 32 px y 10 en grande)
const PIEZAS = [...OPCIONES.map((o) => ({ clave: `opcion-${o.id}`, svg: () => o.svg })), ...QUETZAL.map((q) => ({ clave: `quetzal-${q.id}`, svg: (lado) => (lado < 32 ? q.chico : lado < 100 ? q.medio : q.completo) }))];
for (const q of QUETZAL) writeFileSync(join(AQUI, `quetzal-${q.id}.svg`), q.completo.replace("<svg ", '<svg width="1024" height="1024" ') + "\n");
const TIPOS = { ".html": "text/html; charset=utf-8", ".png": "image/png", ".woff2": "font/woff2", ".css": "text/css", ".webp": "image/webp", ".mjs": "text/javascript", ".svg": "image/svg+xml" };
const srv = createServer((q, r) => {
  const m = /^\/__icono\/(\d)\/(\d+)$/.exec(q.url);
  if (m) { r.writeHead(200, { "Content-Type": TIPOS[".html"] }); r.end(`<!DOCTYPE html><style>html,body{margin:0;background:transparent}svg{display:block;width:${m[2]}px;height:${m[2]}px}</style>${PIEZAS[m[1]].svg(+m[2])}`); return; }
  const ruta = join(REPO, decodeURIComponent(q.url.split("?")[0]));
  readFile(ruta, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(ruta)] || "application/octet-stream", "Cache-Control": "no-store" }); r.end(d); });
}).listen(PUERTO);
const ch = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`,
  `--user-data-dir=${mkdtempSync(join(tmpdir(), "cdp-i-"))}`, "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
const w = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 40 && !ws; i++) { try { const l = await (await fetch(`http://127.0.0.1:${PUERTO + 1336}/json`)).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {} await w(250); }
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map();
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const cdp = (method, params = {}) => new Promise((r) => { const n = ++id; pend.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
const ir = async (url) => { await cdp("Page.navigate", { url: `http://localhost:${PUERTO}${url}` }); await w(350); };
await cdp("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: 0 } });
for (const [n, o] of PIEZAS.entries()) for (const lado of LADOS) {
  await cdp("Emulation.setDeviceMetricsOverride", { width: lado, height: lado, deviceScaleFactor: 1, mobile: false });
  await ir(`/__icono/${n}/${lado}`);
  const f = await cdp("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: lado, height: lado, scale: 1 } });
  writeFileSync(join(AQUI, `${o.clave}-${lado}.png`), Buffer.from(f.result.data, "base64"));
}
copyFileSync(join(AQUI, EN_USO === "a-grana" ? "anterior-a-grana.png" : `${EN_USO}-180.png`), join(AQUI, "..", "..", "icono-amoxtli.png"));
await cdp("Emulation.setDefaultBackgroundColorOverride", { color: { r: 255, g: 255, b: 255, a: 255 } });
await cdp("Emulation.setDeviceMetricsOverride", { width: 980, height: 700, deviceScaleFactor: 1, mobile: false });
for (const [pagina, salida] of [["index.html", "pestanas.webp"], [`quetzal.html?uso=${EN_USO}`, "pestanas-quetzal.webp"]]) {
  await cdp("Emulation.setDeviceMetricsOverride", { width: 980, height: 400, deviceScaleFactor: 1, mobile: false });
  await ir(`/plantilla/biblioteca/muestrario/icono/${pagina}`);
  for (let i = 0; i < 40; i++) { const r = await cdp("Runtime.evaluate", { expression: "document.fonts.status === 'loaded' && document.images.length > 0 && [...document.images].every(i => i.complete && i.naturalWidth)", returnByValue: true }); if (r.result.result.value) break; await w(150); }
  const alto = (await cdp("Runtime.evaluate", { expression: "document.body.scrollHeight", returnByValue: true })).result.result.value;
  const hoja = await cdp("Page.captureScreenshot", { format: "webp", quality: 100, captureBeyondViewport: true, clip: { x: 0, y: 0, width: 980, height: alto, scale: 1 } });
  writeFileSync(join(AQUI, salida), Buffer.from(hoja.result.data, "base64"));
  console.log(`${salida} (980 × ${alto})`);
}
console.log(`${PIEZAS.length * LADOS.length} PNG · en uso: ${EN_USO}`);
ch.kill(); srv.close(); process.exit(0);
