// probar-ciudad.mjs — mide la ciudad en mosaicos (ciudad.html) en PC: Chrome con la GPU de la máquina, 1920 × 1080,
// el recorrido completo por las 11 paradas una vez; da cuadros por segundo (media y el 1 % más lento), triángulos y
// llamadas de dibujo visibles (lo más alto), lo descargado y la tarjeta. Guarda una captura de tres paradas en
// historia/tenochtitlan/revision/3d/. Con el semáforo (lecciones 13):
//     CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-ciudad" "node historia/tenochtitlan/prueba-3d/fuentes/probar-ciudad.mjs"
import { createServer } from "node:http";
import { readFile, writeFileSync, mkdirSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { abrirChrome } from "../../../../plantilla/modelos/kit-instrumentos/fuentes/chrome-temporal.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url)), REPO = join(AQUI, "..", "..", "..", "..");
const CAP = join(REPO, "historia", "tenochtitlan", "revision", "3d"); mkdirSync(CAP, { recursive: true });
const PUERTO = +(process.env.PUERTO || 8014);
const TIPOS = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json", ".woff2": "font/woff2", ".png": "image/png", ".glb": "model/gltf-binary", ".wasm": "application/wasm" };
let bytes = 0;
const srv = createServer((q, r) => {
  const f = join(REPO, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html"));
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } bytes += d.length; r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(PUERTO);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 420000);
const ch = abrirChrome(["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`, "--use-angle=d3d11", "--ignore-gpu-blocklist", "--enable-gpu", "--window-size=1920,1080", "about:blank"]);
const w = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 60 && !ws; i++) { try { const l = await (await fetch(`http://127.0.0.1:${PUERTO + 1336}/json`)).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {} await w(250); }
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map(), consola = [];
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  if (m.method === "Runtime.exceptionThrown") consola.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") consola.push(m.params.args.map((a) => a.value ?? a.description).join(" ")); });
const cdp = (method, params = {}) => new Promise((r) => { const n = ++id; pend.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
const js = async (x) => (await cdp("Runtime.evaluate", { expression: x, awaitPromise: true, returnByValue: true })).result.result.value;
await cdp("Runtime.enable"); await cdp("Page.enable");
await cdp("Emulation.setDeviceMetricsOverride", { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
const t0 = Date.now();
await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/historia/tenochtitlan/prueba-3d/ciudad.html?medir` });
let listo = false; for (let i = 0; i < 900 && !listo; i++) { listo = await js("document.documentElement.dataset.listo === '1'"); if (!listo) await w(100); }
const carga = Date.now() - t0, pesoCarga = bytes;
let fps = null; for (let i = 0; i < 2400 && !fps; i++) { fps = await js("document.documentElement.dataset.fps || null"); if (!fps) await w(100); }
const fotos = [];
for (const v of ["ciudad", "entrada", "chinampas"]) {
  await js(`document.querySelector('[data-parada="${v}"]').click()`);
  for (let i = 0; i < 200; i++) { await w(150); if (await js("document.documentElement.dataset.cargando === '0'")) break; }
  await w(400); await js("new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))");
  const s = await cdp("Page.captureScreenshot", { format: "webp", quality: 82 });
  writeFileSync(join(CAP, `ciudad-3d-${v}.webp`), Buffer.from(s.result.data, "base64")); fotos.push(v);
}
const r = { listo, carga_ms: carga, carga_kb: Math.round(pesoCarga / 1024), total_kb: Math.round(bytes / 1024), capturas: fotos, ...(fps ? JSON.parse(fps) : { fps: "sin medida" }), errores: consola };
console.log(JSON.stringify(r, null, 1));
writeFileSync(join(CAP, "medida.json"), JSON.stringify({ fecha: new Date().toISOString(), pantalla: "1920 × 1080 a 1×", ...r }, null, 1));
ch.kill(); srv.close(); process.exit(listo && fps && !consola.length ? 0 : 1);
