// Mide la vista 3D del termómetro a 390×844 DPR 3 (lecciones §4: el peor caso, GPU por software y CPU limitada):
//   · giro: cuadros por segundo y p95 al girar la cámara con el dedo (CPU ×4);
//   · hirviendo: cuadros por segundo sin tocar nada con la flama encendida y el agua hirviendo (burbujas y vapor), CPU ×4;
//   · ms por cuadro dibujado y leído (obliga a la GPU a terminar), y memoria de JS.
// Uso: [SW=1] [CPU=4] node medir-termometro.mjs [raíz de plantilla/interactivos]
//   SW=1 = GPU por software (SwiftShader). Sin raíz: la de este repo. Con raíz: otra copia (p. ej. un worktree del «antes»).
import { fileURLToPath } from "node:url"; import { spawn } from "node:child_process"; import { createServer } from "node:http"; import { readFile, mkdtempSync } from "node:fs"; import { tmpdir } from "node:os"; import { join, extname } from "node:path";
const RAIZ = process.argv[2] || join(fileURLToPath(new URL(".", import.meta.url)), "../../../interactivos"), CPU = +(process.env.CPU || 4);
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json", ".glb": "model/gltf-binary", ".mp3": "audio/mpeg" };
const srv = createServer((q, r) => { const f = join(RAIZ, decodeURIComponent(q.url.split("?")[0])); readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": T[extname(f)] || "application/octet-stream" }); r.end(d); }); }).listen(8773);
const ch = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--remote-debugging-port=9344", `--user-data-dir=${mkdtempSync(join(tmpdir(), "cdp-"))}`, ...(process.env.SW ? ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] : ["--enable-gpu", "--ignore-gpu-blocklist"]), "about:blank"], { stdio: "ignore" });
const w = (ms) => new Promise((r) => setTimeout(r, ms)); let ws;
for (let i = 0; i < 40 && !ws; i++) { try { const l = await (await fetch("http://127.0.0.1:9344/json")).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {} await w(250); }
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map(); ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (x) => (await cdp("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true })).result.result?.value;
await cdp("Runtime.enable"); await cdp("Performance.enable");
await cdp("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 3, mobile: true });
await cdp("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
const toque = (type, x, y) => cdp("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y }] });
const cuadros = `(() => { const a = window.__fr; window.__fr = [9e9]; const d = a.slice(1).map((t, i) => t - a[i]).sort((x, y) => x - y); return { cps: +((a.length - 1) / (a[a.length - 1] - a[0]) * 1000).toFixed(1), p95ms: +d[Math.floor(d.length * 0.95)].toFixed(1) }; })()`;
const contar = `(() => { window.__fr = []; const f = (t) => { window.__fr.push(t); if (window.__fr.length < 3000) requestAnimationFrame(f); }; requestAnimationFrame(f); })()`;

await cdp("Page.navigate", { url: "http://localhost:8773/termometro/index.html?captura=1" });
for (let i = 0; i < 80 && !(await ev("!!window.__termometro && __termometro.listo()")); i++) await w(400);
await w(1500);
const lz = await ev(`(() => { const c = document.querySelector("#lienzo canvas"); const r = c.getBoundingClientRect(); return { x: r.left + r.width * 0.15, y: r.top + r.height * 0.55, px: c.width + "x" + c.height }; })()`);
// 1. giro con el dedo (en un lugar libre, a la izquierda del montaje)
await cdp("Emulation.setCPUThrottlingRate", { rate: CPU }); await w(400);
await ev(contar);
await toque("touchStart", lz.x, lz.y);
for (let i = 1; i <= 200; i++) { const k = Math.sin(i / 200 * Math.PI * 2); await toque("touchMove", lz.x + 110 * k, lz.y + 25 * k); await w(16); }
await toque("touchEnd", 0, 0);
const giro = await ev(cuadros);
await cdp("Emulation.setCPUThrottlingRate", { rate: 1 }); await w(300);
await ev(`__termometro.irA("completa", true)`); await w(600);
// 2. hirviendo: flama encendida (por el camino alternativo, igual en el antes y el después) y el agua en ebullición
await ev(`(() => { const T = __termometro; T.llenar("llave"); T.mechero(true); T.E.temperatura_del_agua = T.E.ebullicion; T.cambio(); })()`);
await w(2500);
await cdp("Emulation.setCPUThrottlingRate", { rate: CPU }); await w(400);
await ev(contar); await w(5000);
const hirviendo = await ev(cuadros);
await cdp("Emulation.setCPUThrottlingRate", { rate: 1 }); await w(300);
const dibujo = await ev(`(() => { for (let i = 0; i < 10; i++) __termometro.sonda3d(); const t = performance.now(); for (let i = 0; i < 120; i++) __termometro.sonda3d(); return +((performance.now() - t) / 120).toFixed(2); })()`);
await cdp("HeapProfiler.collectGarbage"); await w(500);
const m = (await cdp("Performance.getMetrics")).result.metrics; const heap = +(m.find((x) => x.name === "JSHeapUsedSize").value / 1048576).toFixed(1);
const info = await ev(`JSON.stringify({ avisos: window.__avisosError || [], flama: __termometro.E.tipo_de_flama, ebulle: __termometro.estado().hirviendo })`);
console.log((process.env.SW ? "SW" : "GPU") + ` CPU×${CPU} ` + JSON.stringify({ raiz: RAIZ, lienzo: lz.px, giro, hirviendo, msPorCuadro: dibujo, heapMB: heap, ...JSON.parse(info) }));
ch.kill(); srv.close(); process.exit(0);
