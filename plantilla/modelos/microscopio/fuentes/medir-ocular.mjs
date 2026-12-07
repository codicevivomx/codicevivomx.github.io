// Mide los fps del ocular con la CPU limitada (cel simulado): mover el carro (arrastre real), enfocar (barrido del
// micrométrico alrededor del foco) y quieto, en las 3 laminillas a 4×, 10× y 40×.
// Uso: node medir-ocular.mjs [salida.json]   env: CPU (4), DPR (2.625), LAMS (cebolla,mejilla,hoja), CASOS (p. ej. hoja-1,mejilla-2),
//      FOTO=1 (con «Foto real»: solo los casos con foto),
//      Q ("&render3d=siempre" = 3D en cada cuadro, como antes), SW=1 (WebGL por software: GPU débil), DEMO (carpeta)
// Nota: en headless los cuadros no se topan a 60; arriba de 60 fps indica holgura. Mirar también p95ms.
import fs from "node:fs"; import { spawn } from "node:child_process"; import { createServer } from "node:http"; import { readFile, mkdtempSync } from "node:fs"; import { tmpdir } from "node:os"; import { join, extname } from "node:path";
import { fileURLToPath } from "node:url";
const DEMO = process.env.DEMO || join(fileURLToPath(new URL(".", import.meta.url)), "../../../interactivos/microscopio-demo"), CPU = +(process.env.CPU || 4), DPR = +(process.env.DPR || 2.625);
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json", ".glb": "model/gltf-binary" };
const srv = createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]), f = join(DEMO, "..", u); readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": T[extname(f)] || "application/octet-stream" }); r.end(d); }); }).listen(8769);
// GPU real (sin swiftshader) para que el 3D no cargue la CPU de forma irreal
const ch = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--remote-debugging-port=9340", `--user-data-dir=${mkdtempSync(join(tmpdir(), "cdp-"))}`, ...(process.env.SW ? ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] : ["--enable-gpu", "--ignore-gpu-blocklist"]), "about:blank"], { stdio: "ignore" });
const w = (ms) => new Promise((r) => setTimeout(r, ms)); let ws;
for (let i = 0; i < 40 && !ws; i++) { try { const l = await (await fetch("http://127.0.0.1:9340/json")).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {} await w(250); }
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map(); ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (x) => (await cdp("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true })).result.result?.value;
await cdp("Runtime.enable");
await cdp("Emulation.setDeviceMetricsOverride", { width: 412, height: 915, deviceScaleFactor: DPR, mobile: true });
await cdp("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
const toque = (type, x, y) => cdp("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y }] });
const empezarConteo = () => ev(`(() => { window.__fr = []; const f = (t) => { window.__fr.push(t); if (window.__fr.length < 2000) requestAnimationFrame(f); }; requestAnimationFrame(f); })()`);
const leerConteo = () => ev(`(() => { const a = window.__fr; const d = a.slice(1).map((t, i) => t - a[i]).sort((x, y) => x - y); const dur = a[a.length - 1] - a[0];
  return { fps: +((a.length - 1) / dur * 1000).toFixed(1), p95ms: +d[Math.floor(d.length * 0.95)].toFixed(1) }; })()`);
async function gesto(x0, y0, dx, dy, ms = 2000) {      // arrastre a ~60 eventos/s, ida y vuelta
  await toque("touchStart", x0, y0); const n = Math.round(ms / 16);
  for (let i = 1; i <= n; i++) { const k = Math.sin(i / n * Math.PI * 2); await toque("touchMove", x0 + dx * k, y0 + dy * k); await w(16); }
  await toque("touchEnd", 0, 0);
}
const res = [];
const SOLO = process.env.CASOS ? process.env.CASOS.split(",") : null;
for (const m of (process.env.LAMS || "cebolla,mejilla,hoja").split(",")) for (const k of [0, 1, 2]) {
  if (SOLO && !SOLO.includes(m + "-" + k)) continue;
  await cdp("Emulation.setCPUThrottlingRate", { rate: 1 });
  await cdp("Page.navigate", { url: `http://localhost:8769/microscopio-demo/index.html?captura=ocular&m=${m}&k=${k}${process.env.Q || ""}` }); await w(7000);
  if (process.env.FOTO) {                               // con «Foto real» (solo donde hay foto)
    const hay = await ev(`(() => { const r = document.getElementById("o-foto"); r.value = 1; r.dispatchEvent(new Event("input")); return r.dataset.sinFoto !== "true"; })()`);
    if (!hay) continue;
    await w(1500);
  }
  await cdp("Emulation.setCPUThrottlingRate", { rate: CPU }); await w(500);
  // 1) mover el carro: arrastrar el campo
  const c = await ev(`(() => { const r = document.getElementById("campo").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
  const cx0 = await ev("__demo.E.carroX"); let maxD = 0; await empezarConteo(); await ev(`(() => { window.__mx = 0; const x0 = __demo.E.carroX; const f = () => { window.__mx = Math.max(window.__mx, Math.abs(__demo.E.carroX - x0)); if (window.__fr.length < 2000) requestAnimationFrame(f); }; requestAnimationFrame(f); })()`); await gesto(c.x, c.y, 60, 40); const carro = { ...(await leerConteo()), movio_um: +((await ev("window.__mx")) * 1e6).toFixed(0) };
  // 2) enfocar: barrido del micrométrico alrededor del foco (±20 tolerancias), un paso por cuadro
  const tol = [0.0009, 0.00018, 0.00004][k];
  await empezarConteo(); await ev(`(() => { const t0 = performance.now(), m0 = __demo.E.micro; const f = (t) => { const e = t - t0; if (e > 2000) { __demo.E.micro = m0; __demo.cambio(); return; } __demo.E.micro = m0 + Math.sin(e / 2000 * Math.PI * 2) * ${tol * 20}; __demo.cambio(); requestAnimationFrame(f); }; requestAnimationFrame(f); })()`);
  await w(2100); const foco = await leerConteo();
  // 3) quieto (sin tocar nada)
  await empezarConteo(); await w(1500); const quieto = await leerConteo();
  const r = { caso: `${m}-${["4x", "10x", "40x"][k]}`, carro, foco, quieto, errores: await ev("(window.__errores || []).length") };
  res.push(r); console.log(JSON.stringify(r));
}
fs.writeFileSync(process.argv[2] || "medicion.json", JSON.stringify(res, null, 1));
ws.close(); ch.kill(); srv.close(); process.exit(0);
