// probar-3d.mjs — mide la prueba 3D en PC: abre la página en Chrome con la GPU de la máquina (no la de software de las
// otras pruebas), a 1920 × 1080, recorre 20 s la cámara por las vistas pintadas y da cuadros por segundo (media y el
// 1 % más lento), la tarjeta de video y lo que pesó. Guarda una captura en docs/historia/capturas/.
// Con el semáforo (lecciones 13):
//     CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-3d" "node historia/tenochtitlan/prueba-3d/fuentes/probar-3d.mjs"
import { createServer } from "node:http";
import { readFile, writeFileSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { abrirChrome } from "../../../../plantilla/modelos/kit-instrumentos/fuentes/chrome-temporal.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url)), REPO = join(AQUI, "..", "..", "..", "..");
const PUERTO = +(process.env.PUERTO || 8012);
const TIPOS = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json", ".woff2": "font/woff2", ".png": "image/png", ".glb": "model/gltf-binary", ".wasm": "application/wasm" };
let bytes = 0;
const srv = createServer((q, r) => {
  const f = join(REPO, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html"));
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } bytes += d.length; r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(PUERTO);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 180000);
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
await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/historia/tenochtitlan/prueba-3d/?medir` });
let listo = false; for (let i = 0; i < 300 && !listo; i++) { listo = await js("document.documentElement.dataset.listo === '1'"); if (!listo) await w(100); }
const carga = Date.now() - t0, pesoCarga = bytes;
let fps = null; for (let i = 0; i < 400 && !fps; i++) { fps = await js("document.documentElement.dataset.fps || null"); if (!fps) await w(100); }
// capturas desde tres vistas pintadas (las mismas cámaras): se compara a ojo con la pintada
const fotos = [];
for (const v of ["aerea", "lugar-recinto", "templo"]) {
  await js(`document.querySelector('[data-vista="${v}"]').click()`); await w(600);
  await js("new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))");
  const s = await cdp("Page.captureScreenshot", { format: "webp", quality: 82 });
  writeFileSync(join(REPO, "docs", "historia", "capturas", `prueba-3d-${v}.webp`), Buffer.from(s.result.data, "base64")); fotos.push(v);
}
const r = { listo, carga_ms: carga, peso_kb: Math.round(pesoCarga / 1024), materiales: await js("document.documentElement.dataset.materiales"), capturas: fotos, ...(fps ? JSON.parse(fps) : { fps: "sin medida" }), errores: consola };
console.log(JSON.stringify(r, null, 1));
ch.kill(); srv.close(); process.exit(listo && fps && !consola.length ? 0 : 1);
