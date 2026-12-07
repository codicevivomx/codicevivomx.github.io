// generar.mjs — Pinta las 3 opciones del ícono (formas.mjs) como PNG de 16, 32 y 180 px con Chrome sin ventana,
// pone la opción elegida en uso (../../icono-amoxtli.png) y captura la hoja de comparación (pestanas.webp).
//     node plantilla/biblioteca/muestrario/icono/generar.mjs [opción en uso, 1 por omisión]
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { copyFileSync, mkdtempSync, readFile, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { OPCIONES } from "./formas.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url)), REPO = join(AQUI, "..", "..", "..", ".."), PUERTO = +(process.env.PUERTO || 8002);
const EN_USO = +(process.argv[2] || 1), LADOS = [16, 32, 180];
const TIPOS = { ".html": "text/html; charset=utf-8", ".png": "image/png", ".woff2": "font/woff2", ".css": "text/css", ".webp": "image/webp", ".mjs": "text/javascript" };
const srv = createServer((q, r) => {
  const m = /^\/__icono\/(\d)\/(\d+)$/.exec(q.url);
  if (m) { r.writeHead(200, { "Content-Type": TIPOS[".html"] }); r.end(`<!DOCTYPE html><style>html,body{margin:0;background:transparent}svg{display:block;width:${m[2]}px;height:${m[2]}px}</style>${OPCIONES[m[1] - 1].svg}`); return; }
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
for (const o of OPCIONES) for (const lado of LADOS) {
  await cdp("Emulation.setDeviceMetricsOverride", { width: lado, height: lado, deviceScaleFactor: 1, mobile: false });
  await ir(`/__icono/${o.id}/${lado}`);
  const f = await cdp("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: lado, height: lado, scale: 1 } });
  writeFileSync(join(AQUI, `opcion-${o.id}-${lado}.png`), Buffer.from(f.result.data, "base64"));
}
copyFileSync(join(AQUI, `opcion-${EN_USO}-180.png`), join(AQUI, "..", "..", "icono-amoxtli.png"));
await cdp("Emulation.setDefaultBackgroundColorOverride", { color: { r: 255, g: 255, b: 255, a: 255 } });
await cdp("Emulation.setDeviceMetricsOverride", { width: 980, height: 700, deviceScaleFactor: 1, mobile: false });
await ir("/plantilla/biblioteca/muestrario/icono/index.html");
for (let i = 0; i < 40; i++) { const r = await cdp("Runtime.evaluate", { expression: "document.fonts.status === 'loaded' && [...document.images].every(i => i.complete && i.naturalWidth)", returnByValue: true }); if (r.result.result.value) break; await w(150); }
const alto = (await cdp("Runtime.evaluate", { expression: "document.documentElement.scrollHeight", returnByValue: true })).result.result.value;
const hoja = await cdp("Page.captureScreenshot", { format: "webp", quality: 100, captureBeyondViewport: true, clip: { x: 0, y: 0, width: 980, height: alto, scale: 1 } });
writeFileSync(join(AQUI, "pestanas.webp"), Buffer.from(hoja.result.data, "base64"));
console.log(`9 PNG · en uso: opción ${EN_USO} · pestanas.webp (980 × ${alto})`);
ch.kill(); srv.close(); process.exit(0);
