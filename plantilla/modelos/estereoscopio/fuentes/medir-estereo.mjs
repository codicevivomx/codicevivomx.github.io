// Mide los cps del campo del estereoscópico con la CPU limitada (cel simulado), como medir-ocular.mjs del microscopio:
// arrastrar la muestra (toques reales), enfocar (barrido de la altura alrededor del foco) y girar la dioptría,
// en las 4 muestras a 20× y 40×, más las dos luces con la placa de cristal.
// Uso: node medir-estereo.mjs [salida.json]   env: CPU (4), DPR (2.625), SW=1 (GPU por software)
// Nota: en headless los cuadros no se topan a 60; arriba de 60 cps indica holgura. Mirar también p95ms.
import fs from "node:fs"; import { spawn } from "node:child_process"; import { createServer } from "node:http"; import { readFile, mkdtempSync } from "node:fs"; import { tmpdir } from "node:os"; import { join, extname } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(fileURLToPath(new URL(".", import.meta.url)), "../../../interactivos"), CPU = +(process.env.CPU || 4), DPR = +(process.env.DPR || 2.625);
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json", ".glb": "model/gltf-binary" };
const srv = createServer((q, r) => { const f = join(RAIZ, decodeURIComponent(q.url.split("?")[0])); readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": T[extname(f)] || "application/octet-stream" }); r.end(d); }); }).listen(8771);
const ch = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--remote-debugging-port=9342", `--user-data-dir=${mkdtempSync(join(tmpdir(), "cdp-"))}`, ...(process.env.SW ? ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] : ["--enable-gpu", "--ignore-gpu-blocklist"]), "about:blank"], { stdio: "ignore" });
const w = (ms) => new Promise((r) => setTimeout(r, ms)); let ws;
for (let i = 0; i < 40 && !ws; i++) { try { const l = await (await fetch("http://127.0.0.1:9342/json")).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {} await w(250); }
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map(); ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (x) => (await cdp("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true })).result.result?.value;
await cdp("Runtime.enable");
await cdp("Emulation.setDeviceMetricsOverride", { width: 412, height: 915, deviceScaleFactor: DPR, mobile: true });
await cdp("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
const toque = (type, x, y) => cdp("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y }] });
const empezarConteo = () => ev(`(() => { window.__fr = []; const f = (t) => { window.__fr.push(t); if (window.__fr.length < 2000) requestAnimationFrame(f); }; requestAnimationFrame(f); })()`);
const leerConteo = () => ev(`(() => { const a = window.__fr; window.__fr = [9e9]; const d = a.slice(1).map((t, i) => t - a[i]).sort((x, y) => x - y); const dur = a[a.length - 1] - a[0];
  return { cps: +((a.length - 1) / dur * 1000).toFixed(1), p95ms: +d[Math.floor(d.length * 0.95)].toFixed(1) }; })()`);
async function gesto(x0, y0, dx, dy, ms = 2000) {
  await toque("touchStart", x0, y0); const n = Math.round(ms / 16);
  for (let i = 1; i <= n; i++) { const k = Math.sin(i / n * Math.PI * 2); await toque("touchMove", x0 + dx * k, y0 + dy * k); await w(16); }
  await toque("touchEnd", 0, 0);
}
const barrido = (campo, centro, amp) => ev(`new Promise((ok) => { const t0 = performance.now(); const f = (t) => { const e = t - t0; if (e > 2000) { __estereo.E.${campo} = ${centro}; __estereo.cambio(); ok(); return; } __estereo.E.${campo} = ${centro} + Math.sin(e / 2000 * Math.PI * 2) * ${amp}; __estereo.cambio(); requestAnimationFrame(f); }; requestAnimationFrame(f); })`);
const Z = { hormiga: 1.35, hoja: 0.55, chia: 0.85, moneda: 1.9 };
const LUZ = { hormiga: { luz_arriba: true, placa: "blanca" }, hoja: { luz_abajo: true, placa: "cristal" }, chia: { luz_arriba: true, placa: "negra" }, moneda: { luz_arriba: true, placa: "negra" } };
const casos = [];
for (const m of Object.keys(Z)) for (const a of [2, 4]) casos.push([m, a, LUZ[m]]);
casos.push(["hoja", 4, { luz_arriba: true, luz_abajo: true, placa: "cristal" }]);
const res = [];
await cdp("Page.navigate", { url: "http://localhost:8771/estereoscopio/index.html?captura=1" });
for (let i = 0; i < 60 && !(await ev("!!window.__estereo && __estereo.listo()")); i++) await w(400);
await ev("__estereo.abrirOcular()"); await w(1000);
const c = await ev(`(() => { const r = document.getElementById("campo").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
for (const [m, a, luz] of casos) {
  await cdp("Emulation.setCPUThrottlingRate", { rate: 1 });
  await ev(`(() => { __estereo.ponerMuestra("${m}"); Object.assign(__estereo.E, { luz_arriba: false, luz_abajo: false }, ${JSON.stringify(luz)}, { aumento: ${a}, selVis: ${a === 4 ? Math.PI : 0}, ipd: 60, dioptria: 0, altura: 55.4 + ${Z[m]}, sx: 0, sy: 0 }); __estereo.cambio(); })()`);
  await w(800);
  await cdp("Emulation.setCPUThrottlingRate", { rate: CPU }); await w(400);
  await empezarConteo(); await gesto(c.x, c.y, 50, 30); const arrastre = await leerConteo();
  await empezarConteo(); await barrido("altura", 55.4 + Z[m], 2.5); const enfoque = await leerConteo();
  await empezarConteo(); await barrido("dioptria", 0, 3); const dioptria = await leerConteo();
  const r = { muestra: m, aumento: a * 10, luz: Object.keys(luz).filter((k) => k.startsWith("luz") && luz[k]).join("+"), arrastre, enfoque, dioptria };
  res.push(r); console.log(JSON.stringify(r));
}
await cdp("Emulation.setCPUThrottlingRate", { rate: 1 });
const min = Math.min(...res.flatMap((r) => [r.arrastre.cps, r.enfoque.cps, r.dioptria.cps]));
console.log(`mínimo: ${min} cps (CPU ×${CPU}, DPR ${DPR}${process.env.SW ? ", GPU por software" : ""})`);
if (process.argv[2]) fs.writeFileSync(process.argv[2], JSON.stringify({ fecha: new Date().toISOString(), CPU, DPR, sw: !!process.env.SW, min, res }, null, 2));
ch.kill(); srv.close(); process.exit(0);
