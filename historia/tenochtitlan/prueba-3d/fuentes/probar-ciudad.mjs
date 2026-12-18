// probar-ciudad.mjs — mide la ciudad en mosaicos (ciudad.html) con el recorrido completo por las 11 paradas, en tres
// equipos: PC con la GPU a 1920 × 1080 en calidad «alta»; cel con la GPU de la PC (390 × 844 a 2×, CPU frenada ×4) en
// «ligera» (la versión Lite); y cel sin tarjeta (SwiftShader, todo en CPU, a 1×) en «ligera», el peor caso. Da cuadros
// por segundo (media, 1 % más lento, tirones de más de 50 ms), triángulos y llamadas de dibujo visibles, lo descargado
// y la tarjeta. Guarda capturas de tres paradas (en la PC) en historia/tenochtitlan/revision/3d/. Con el semáforo:
//     CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-ciudad" "node historia/tenochtitlan/prueba-3d/fuentes/probar-ciudad.mjs"
// PASADAS=pc,cel para escoger.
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
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 1500000);
const w = (ms) => new Promise((r) => setTimeout(r, ms));

const PASADAS = {
  pc: { nombre: "PC con tarjeta, 1920 × 1080 a 1×, calidad alta", angle: "d3d11", ancho: 1920, alto: 1080, escala: 1, movil: false, cpu: 1, calidad: "alta", fotos: true },
  cel: { nombre: "cel 390 × 844 a 2×, CPU ×4, con la tarjeta de la PC, Lite (ligera)", angle: "d3d11", ancho: 390, alto: 844, escala: 2, movil: true, cpu: 4, calidad: "ligera" },
  sin: { nombre: "cel 390 × 844 a 1×, SIN tarjeta (SwiftShader), Lite (ligera)", angle: "swiftshader", ancho: 390, alto: 844, escala: 1, movil: true, cpu: 1, calidad: "ligera" },
};
async function medir(clave, k) {
  const P = PASADAS[clave], dbg = PUERTO + 1336 + k; bytes = 0;
  const ch = abrirChrome(["--headless=new", `--remote-debugging-port=${dbg}`, `--use-angle=${P.angle}`, "--ignore-gpu-blocklist", ...(P.angle === "swiftshader" ? ["--enable-unsafe-swiftshader"] : ["--enable-gpu"]), `--window-size=${P.ancho},${P.alto}`, "about:blank"]);
  let ws;
  for (let i = 0; i < 60 && !ws; i++) { try { const l = await (await fetch(`http://127.0.0.1:${dbg}/json`)).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {} await w(250); }
  if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
  let id = 0; const pend = new Map(), consola = [];
  ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
    if (m.method === "Runtime.exceptionThrown") consola.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") consola.push(m.params.args.map((a) => a.value ?? a.description).join(" ")); });
  const cdp = (method, params = {}) => new Promise((r) => { const n = ++id; pend.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
  const js = async (x) => (await cdp("Runtime.evaluate", { expression: x, awaitPromise: true, returnByValue: true })).result.result.value;
  await cdp("Runtime.enable"); await cdp("Page.enable");
  await cdp("Emulation.setDeviceMetricsOverride", { width: P.ancho, height: P.alto, deviceScaleFactor: P.escala, mobile: P.movil });
  if (P.cpu > 1) await cdp("Emulation.setCPUThrottlingRate", { rate: P.cpu });
  const t0 = Date.now();
  await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/historia/tenochtitlan/prueba-3d/ciudad.html?medir&calidad=${P.calidad}` });
  let listo = false; for (let i = 0; i < 1800 && !listo; i++) { listo = await js("document.documentElement.dataset.listo === '1'"); if (!listo) await w(100); }
  const carga = Date.now() - t0, pesoCarga = bytes;
  let fps = null; for (let i = 0; i < 6000 && !fps; i++) { fps = await js("document.documentElement.dataset.fps || null"); if (!fps) await w(100); }
  const fotos = [];
  if (P.fotos) for (const v of ["ciudad", "entrada", "chinampas"]) {
    await js(`document.querySelector('[data-parada="${v}"]').click()`);
    for (let i = 0; i < 200; i++) { await w(150); if (await js("document.documentElement.dataset.cargando === '0'")) break; }
    await w(400); await js("new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))");
    const s = await cdp("Page.captureScreenshot", { format: "webp", quality: 82 });
    writeFileSync(join(CAP, `ciudad-3d-${v}.webp`), Buffer.from(s.result.data, "base64")); fotos.push(v);
  }
  ch.kill();
  return { pantalla: P.nombre, listo, carga_ms: carga, carga_kb: Math.round(pesoCarga / 1024), total_kb: Math.round(bytes / 1024), capturas: fotos, ...(fps ? JSON.parse(fps) : { fps: "sin medida" }), errores: consola };
}
const claves = (process.env.PASADAS || "pc,cel,sin").split(",");
const res = {};
for (const [k, c] of claves.entries()) { res[c] = await medir(c, k); console.log(c, JSON.stringify(res[c])); }
writeFileSync(join(CAP, "medida.json"), JSON.stringify({ fecha: new Date().toISOString(), ...res }, null, 1));
srv.close();
process.exit(Object.values(res).every((r) => r.listo && r.fps_media && !r.errores.length) ? 0 : 1);
