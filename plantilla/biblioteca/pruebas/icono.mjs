// icono.mjs — Ícono anterior (ya no está en uso; el actual sale de muestrario/icono/generar.mjs). Dibuja una «A» en Unbounded, blanca, sobre un cuadro grana
// de esquinas suaves. Lo pinta Chrome sin ventana con la fuente local y lo guarda como PNG (192 px, fondo transparente).
//     node plantilla/biblioteca/pruebas/icono.mjs
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdtempSync, readFile, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url)), REPO = join(AQUI, "..", "..", ".."), PUERTO = +(process.env.PUERTO || 8002), LADO = 192;
const HTML = `<!DOCTYPE html><meta charset="utf-8"><style>
@font-face { font-family: "Unbounded"; src: url("/assets/fuentes/unbounded-latin.woff2") format("woff2"); font-weight: 200 900; }
html, body { margin: 0; background: transparent; }
div { width: ${LADO}px; height: ${LADO}px; border-radius: 22%; background: #A8323E; color: #fff; display: grid; place-items: center;
  font: 800 ${Math.round(LADO * 0.74)}px/1 "Unbounded"; padding-bottom: ${Math.round(LADO * 0.03)}px; box-sizing: border-box; }
</style><div>A</div>`;
const srv = createServer((q, r) => {
  if (q.url === "/__icono") { r.writeHead(200, { "Content-Type": "text/html" }); r.end(HTML); return; }
  readFile(join(REPO, decodeURIComponent(q.url)), (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": "font/woff2" }); r.end(d); });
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
await cdp("Emulation.setDeviceMetricsOverride", { width: LADO, height: LADO, deviceScaleFactor: 1, mobile: false });
await cdp("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: 0 } });
await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/__icono` });
for (let i = 0; i < 40; i++) { const r = await cdp("Runtime.evaluate", { expression: "document.fonts.status === 'loaded' && document.fonts.check('800 100px Unbounded')", returnByValue: true }); if (r.result.result.value) break; await w(150); }
await w(300);
const f = await cdp("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: LADO, height: LADO, scale: 1 } });
writeFileSync(join(AQUI, "..", "muestrario", "icono", "anterior-a-grana.png"), Buffer.from(f.result.data, "base64"));
console.log("muestrario/icono/anterior-a-grana.png");
ch.kill(); srv.close(); process.exit(0);
