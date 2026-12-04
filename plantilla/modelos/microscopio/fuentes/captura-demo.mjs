// captura-demo.mjs — Prueba la demo del microscopio en Chrome sin ventana (CDP, sin dependencias; Node ≥ 22):
// celular vertical emulado (412 × 915, DPR 2.625, táctil) y compu/proyector (1280 × 720). Sirve la carpeta de la demo
// en http://localhost:8766, toma capturas y prueba con toques reales cada control del 3D (arrastre o toque), revisando
// que el estado cambie y que la cámara NO gire mientras el dedo está en un control.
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
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 600000);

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

async function foto(archivo) {
  const r = await cdp("Page.captureScreenshot", { format: "png" });
  writeFileSync(join(SALIDA, archivo), Buffer.from(r.result.data, "base64"));
  console.log("captura", archivo);
}
async function abrir(ancho, alto, movil, consulta) {
  await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: movil ? 2.625 : 1, mobile: movil });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil, maxTouchPoints: movil ? 5 : 1 });
  await cdp("Page.navigate", { url: `http://localhost:8766/${consulta}` });
  for (let i = 0; i < 60; i++) {
    if (await evalua("!!document.getElementById('cargando') && (document.getElementById('cargando').hidden || !document.getElementById('portada').hidden)")) break;
    await w(500);
  }
  await w(2000);
}
async function vista(ancho, alto, movil, consulta, archivo) { await abrir(ancho, alto, movil, consulta); await foto(archivo); }

async function toque(x, y) {
  await cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
  await w(60);
  await cdp("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await w(400);
}
async function arrastrar(x, y, dx, dy) {
  await cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
  for (let k = 1; k <= 12; k++) { await cdp("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x + (dx * k) / 12, y: y + (dy * k) / 12 }] }); await w(30); }
  await cdp("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await w(700);
}

// ---------------------------------------------------------------- capturas
await vista(412, 915, true, "index.html", "cel-portada.png");
await vista(412, 915, true, "index.html?captura=enfocado", "cel-inicio.png");
await vista(412, 915, true, "index.html?captura=ficha", "cel-ficha.png");
await vista(412, 915, true, "index.html?captura=ocular", "cel-ocular-enfocado.png");
await vista(412, 915, true, "index.html?captura=ocular-borroso", "cel-ocular-borroso.png");
for (const v of ["tornillos", "revolver", "platina", "luz"]) await vista(412, 915, true, `index.html?captura=${v}`, `cel-zoom-${v}.png`);
await vista(1280, 720, false, "index.html?captura=enfocado", "pc-inicio.png");
await vista(1280, 720, false, "index.html?captura=tornillos", "pc-zoom-tornillos.png");
await vista(1280, 720, false, "index.html?captura=ocular", "pc-ocular.png");

// ---------------------------------------------------------------- prueba de controles con toques reales (cel)
const PRUEBAS = [   // control, acercamiento, gesto, qué debe cambiar
  ["interruptor", "luz", "toque", "E.luz"],
  ["intensidad", "luz", [0, -60], "E.intensidad"],
  ["diafragma", "luz", [60, 0], "E.diafragma"],
  ["macro", "tornillos", [0, -80], "E.platina"],
  ["micro", "tornillos", [0, -50], "E.micro"],
  ["revolver", "revolver", [130, 0], "E.rev"],
  ["carroX", "platina", [60, 0], "E.carroX"],
  ["carroY", "platina", [60, 0], "E.carroY"],
];
await abrir(412, 915, true, "index.html?captura=inicio");
await w(1500);
const res = [];
for (const [control, zona, gesto, campo] of PRUEBAS) {
  await evalua(`__demo.irA('${zona}', true)`);
  await w(300);
  let p = null;
  for (let i = 0; i < 2 && !p; i++) {     // la zona de toque visible de ese control (izquierda o derecha)
    const q = JSON.parse(await evalua(`JSON.stringify(__demo.pantallaControl('${control}', ${i}) || null)`) || "null");
    if (!q) continue;
    p = JSON.parse(await evalua(`JSON.stringify((() => { for (let r = 0; r <= 48; r += 4) for (let a = 0; a < 6.28; a += 0.4) { const x = Math.round(${q.x} + r * Math.cos(a)), y = Math.round(${q.y} + r * Math.sin(a)); const ok = (u, v) => __demo.controlEn(u, v) === "${control}"; if (x > 4 && x < innerWidth - 4 && y > 4 && y < innerHeight - 4 && ok(x, y) && ok(x + 4, y) && ok(x - 4, y) && ok(x, y + 4) && ok(x, y - 4)) return { x, y }; } return null; })())`));
  }
  if (!p) { res.push({ control, ok: false, diag: await evalua("__demo.diag()"), motivo: "zona no alcanzable", donde: await evalua(`JSON.stringify([0,1].map((i) => { const q = __demo.pantallaControl("${control}", i); return q && [Math.round(q.x), Math.round(q.y), __demo.controlEn(q.x, q.y)]; }))`) }); continue; }
  const antes = await evalua(`__demo.${campo}`), cam0 = await evalua("JSON.stringify(__demo.camara())");
  if (gesto === "toque") await toque(p.x, p.y); else await arrastrar(p.x, p.y, gesto[0], gesto[1]);
  const despues = await evalua(`__demo.${campo}`), cam1 = await evalua("JSON.stringify(__demo.camara())");
  res.push({ control, antes, despues, ok: antes !== despues && cam0 === cam1, camara_quieta: cam0 === cam1, registro: await evalua("JSON.stringify(window.__registro.splice(0))") });
}
await evalua("__demo.irA('completa', true)");
await w(600);
await foto("cel-tras-controles.png");
await evalua("document.getElementById('mini').click()");
await w(800);
await foto("cel-ocular-tras-controles.png");
for (const r of res) console.log("PRUEBA", JSON.stringify(r));
if (consola.length) console.log("consola:", [...new Set(consola)].join(" | "));
ws.close(); ch.kill(); srv.close(); process.exit(0);
