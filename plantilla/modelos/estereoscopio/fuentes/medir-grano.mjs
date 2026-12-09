// Mide la vista 3D del estereoscópico a 390×844 DPR 3: cuadros al girar (CPU ×4), ms por cuadro dibujado y leído, y memoria de JS.
// Uso: [GRANO=1] [SW=1] node medir-grano.mjs   (un Chrome nuevo por caso; SW=1 = GPU por software, deja ver el costo del sombreador)
import { fileURLToPath } from "node:url"; import { spawn } from "node:child_process"; import { createServer } from "node:http"; import { readFile, mkdtempSync } from "node:fs"; import { tmpdir } from "node:os"; import { join, extname } from "node:path";
const RAIZ = join(fileURLToPath(new URL(".", import.meta.url)), "../../../interactivos"), CPU = +(process.env.CPU || 4);
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json", ".glb": "model/gltf-binary" };
const srv = createServer((q, r) => { const f = join(RAIZ, decodeURIComponent(q.url.split("?")[0])); readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": T[extname(f)] || "application/octet-stream" }); r.end(d); }); }).listen(8772);
const ch = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--remote-debugging-port=9343", `--user-data-dir=${mkdtempSync(join(tmpdir(), "cdp-"))}`, ...(process.env.SW ? ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] : ["--enable-gpu", "--ignore-gpu-blocklist"]), "about:blank"], { stdio: "ignore" });
const w = (ms) => new Promise((r) => setTimeout(r, ms)); let ws;
for (let i = 0; i < 40 && !ws; i++) { try { const l = await (await fetch("http://127.0.0.1:9343/json")).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {} await w(250); }
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map(); ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (x) => (await cdp("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true })).result.result?.value;
await cdp("Runtime.enable"); await cdp("Performance.enable");
await cdp("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 3, mobile: true });
await cdp("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
const toque = (type, x, y) => cdp("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y }] });
async function medir(g) {
  await cdp("Emulation.setCPUThrottlingRate", { rate: 1 });
  await cdp("Page.navigate", { url: "http://localhost:8772/estereoscopio/index.html?captura=1" + g });
  for (let i = 0; i < 60 && !(await ev("!!window.__estereo && __estereo.listo()")); i++) await w(400);
  await w(1500);
  const lz = await ev(`(() => { const c = document.querySelector("#lienzo canvas"); const r = c.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height * 0.85, px: c.width + "x" + c.height }; })()`);
  await cdp("Emulation.setCPUThrottlingRate", { rate: CPU }); await w(400);
  await ev(`(() => { window.__fr = []; const f = (t) => { window.__fr.push(t); if (window.__fr.length < 3000) requestAnimationFrame(f); }; requestAnimationFrame(f); })()`);
  await toque("touchStart", lz.x, lz.y); const n = 250;
  for (let i = 1; i <= n; i++) { const k = Math.sin(i / n * Math.PI * 2); await toque("touchMove", lz.x + 120 * k, lz.y + 30 * k); await w(16); }
  await toque("touchEnd", 0, 0);
  const giro = await ev(`(() => { const a = window.__fr; window.__fr = [9e9]; const d = a.slice(1).map((t, i) => t - a[i]).sort((x, y) => x - y); return { cps: +((a.length - 1) / (a[a.length - 1] - a[0]) * 1000).toFixed(1), p95ms: +d[Math.floor(d.length * 0.95)].toFixed(1) }; })()`);
  await cdp("Emulation.setCPUThrottlingRate", { rate: 1 }); await w(300);
  // costo de dibujar: 120 cuadros seguidos con lectura de pixeles (obliga a la GPU a terminar cada uno)
  const dibujo = await ev(`(() => { for (let i = 0; i < 10; i++) __estereo.sonda3d(); const t = performance.now(); for (let i = 0; i < 120; i++) __estereo.sonda3d(); return +((performance.now() - t) / 120).toFixed(2); })()`);
  await cdp("HeapProfiler.collectGarbage"); await w(500);
  const m = (await cdp("Performance.getMetrics")).result.metrics; const heap = +(m.find((x) => x.name === "JSHeapUsedSize").value / 1048576).toFixed(1);
  const avisos = await ev("JSON.stringify(window.__avisosError||[])");
  return { caso: g ? "con grano" : "sin grano", lienzo: lz.px, giro, msPorCuadro: dibujo, heapMB: heap, avisos };
}
console.log((process.env.SW ? "SW " : "GPU ") + JSON.stringify(await medir(process.env.GRANO ? "&grano=1" : "")));
ch.kill(); srv.close(); process.exit(0);
