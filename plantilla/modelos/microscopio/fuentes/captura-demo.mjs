// captura-demo.mjs — Prueba la demo del microscopio en Chrome sin ventana (CDP, sin dependencias; Node ≥ 22):
// celular vertical emulado (412 × 915, DPR 2.625, táctil) y compu/proyector (1280 × 720). Sirve la carpeta de la demo
// en http://localhost:8766, toma capturas y hace una prueba de toques reales (revólver, interruptor, tornillo macro).
//     node plantilla/modelos/microscopio/fuentes/captura-demo.mjs <carpeta de salida>
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, mkdtempSync, readFile, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const DEMO = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos", "microscopio-demo");
const SALIDA = process.argv[2] || join(tmpdir(), "microscopio-demo-capturas");
mkdirSync(SALIDA, { recursive: true });
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".glb": "model/gltf-binary", ".webp": "image/webp" };
const srv = createServer((q, r) => {
  const f = join(DEMO, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html"));
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(8766);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 180000);

const ch = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--remote-debugging-port=9337",
  `--user-data-dir=${mkdtempSync(join(tmpdir(), "cdp-"))}`, "--hide-scrollbars", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "about:blank"], { stdio: "ignore" });
const w = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 40 && !ws; i++) {
  try { const l = await (await fetch("http://127.0.0.1:9337/json")).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {}
  await w(250);
}
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map(); const consola = [];
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  if (m.method === "Runtime.exceptionThrown") consola.push("ERROR " + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
  if (m.method === "Runtime.consoleAPICalled" && m.params.type !== "log") consola.push(m.params.type + ": " + m.params.args.map((a) => a.value ?? a.description).join(" "));
});
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evalua = async (expr) => (await cdp("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true })).result.result.value;
await cdp("Runtime.enable");
await cdp("Page.enable");

async function vista(ancho, alto, movil, consulta, archivo) {
  await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: movil ? 2.625 : 1, mobile: movil });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil, maxTouchPoints: movil ? 5 : 1 });
  await cdp("Page.navigate", { url: `http://localhost:8766/${consulta}` });
  for (let i = 0; i < 60; i++) {
    if (await evalua("!!document.getElementById('cargando') && (document.getElementById('cargando').hidden || !!document.getElementById('portada') && !document.getElementById('portada').hidden)")) break;
    await w(500);
  }
  await w(2500);
  const r = await cdp("Page.captureScreenshot", { format: "png" });
  writeFileSync(join(SALIDA, archivo), Buffer.from(r.result.data, "base64"));
  console.log("captura", archivo);
}

async function toque(x, y) {
  for (const type of ["touchStart", "touchEnd"]) {
    await cdp("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y }] });
    await w(60);
  }
  await w(400);
}
async function arrastrar(x, y, dy) {
  await cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
  for (let k = 1; k <= 10; k++) { await cdp("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: y + (dy * k) / 10 }] }); await w(30); }
  await cdp("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await w(400);
}

// capturas
await vista(412, 915, true, "index.html", "cel-portada.png");
await vista(412, 915, true, "index.html?captura=inicio", "cel-inicio.png");
await vista(412, 915, true, "index.html?captura=ficha", "cel-ficha.png");
await vista(412, 915, true, "index.html?captura=ocular", "cel-ocular-enfocado.png");
await vista(412, 915, true, "index.html?captura=ocular-borroso", "cel-ocular-borroso.png");
await vista(1280, 720, false, "index.html?captura=inicio", "pc-inicio.png");
await vista(1280, 720, false, "index.html?captura=ocular", "pc-ocular.png");

// prueba de toques reales en el cel (sobre el 3D)
await vista(412, 915, true, "index.html?captura=inicio", "cel-prueba-antes.png");
const res = {};
let p = await evalua("JSON.stringify(__demo.pantalla('micro_interruptor'))");
p = JSON.parse(p); await toque(p.x, p.y);
res.luz_tras_tocar_interruptor = await evalua("__demo.E.luz");
p = JSON.parse(await evalua("JSON.stringify(__demo.pantalla('micro_revolver'))")); await toque(p.x, p.y);
res.objetivo_tras_tocar_revolver = await evalua("__demo.E.obj");
res.ficha = await evalua("document.getElementById('ficha-titulo').textContent");
const y0 = await evalua("__demo.platinaY()");
p = JSON.parse(await evalua(`JSON.stringify((() => { const ps = []; for (let y = 0; y < innerHeight; y += 4) for (let x = 0; x < innerWidth; x += 4) if (__demo.parteEn(x, y) === 'micro_tornillo_macro') ps.push([x, y]); const m = ps[Math.floor(ps.length / 2)]; return { x: m[0], y: m[1], n: ps.length }; })())`));
res.parte_bajo_el_dedo = await evalua(`__demo.parteEn(${p.x}, ${p.y})`);
await arrastrar(p.x, p.y, -80);
res.platina_sube_mm = +((await evalua("__demo.platinaY()") - y0) * 1000).toFixed(2);
await w(800);
const r = await cdp("Page.captureScreenshot", { format: "png" });
writeFileSync(join(SALIDA, "cel-prueba-despues.png"), Buffer.from(r.result.data, "base64"));
console.log("PRUEBA", JSON.stringify(res));
if (consola.length) console.log("consola:", [...new Set(consola)].join(" | "));
ws.close(); ch.kill(); srv.close(); process.exit(0);
