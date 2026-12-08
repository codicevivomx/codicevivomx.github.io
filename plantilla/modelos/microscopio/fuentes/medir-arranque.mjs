// Arranque en cel simulado: CPU 4× más lenta, red «4G lenta» (1.6 Mbps, 150 ms), sin caché. Mide el tiempo hasta que
// «Empezar» responde (portada) y de «Empezar» a «microscopio-listo», los archivos y KB bajados y el bloqueo (tareas > 50 ms).
// node medir-arranque.mjs [vueltas]  ·  env: DEMO (carpeta del demo; por defecto la del repo), GZ=1 (gzip, como GitHub
// Pages), ESPERA=ms (tiempo leyendo la portada antes de tocar «Empezar»), PAGINA=estereoscopio (otro instrumento del kit:
// su carpeta junto a microscopio-demo, su evento «<x>-listo» y su gancho de pruebas)
import { gzipSync } from "node:zlib"; import { spawn } from "node:child_process"; import { createServer } from "node:http"; import { readFile, mkdtempSync } from "node:fs"; import { tmpdir } from "node:os"; import { join, extname, dirname } from "node:path"; import { fileURLToPath } from "node:url";
const PAGINA = process.env.PAGINA || "microscopio-demo";
// páginas conocidas; otra cualquiera con env EVENTO y GANCHO (por defecto «<pagina>-listo» y «__<pagina>»)
const CONOCIDAS = { "microscopio-demo": { evento: "microscopio-listo", gancho: "__demo" }, estereoscopio: { evento: "estereo-listo", gancho: "__estereo" },
  balanza: { evento: "balanza-listo", gancho: "__balanza" } };
const { evento, gancho } = { evento: `${PAGINA}-listo`, gancho: `__${PAGINA}`, ...CONOCIDAS[PAGINA],
  ...(process.env.EVENTO ? { evento: process.env.EVENTO } : {}), ...(process.env.GANCHO ? { gancho: process.env.GANCHO } : {}) };
const DEMO = process.env.DEMO || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos", PAGINA), N = +(process.argv[2] || 3);
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json", ".glb": "model/gltf-binary", ".woff2": "font/woff2" };
const srv = createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]), f = join(DEMO, "..", u); readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } const gz = process.env.GZ && /.(html|js|css|json)$/.test(f); r.writeHead(200, { "Content-Type": T[extname(f)] || "application/octet-stream", ...(gz ? { "Content-Encoding": "gzip" } : {}) }); r.end(gz ? gzipSync(d) : d); }); }).listen(8779);
const ch = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--remote-debugging-port=9349", `--user-data-dir=${mkdtempSync(join(tmpdir(), "cdp-"))}`, "--enable-gpu", "--ignore-gpu-blocklist", "about:blank"], { stdio: "ignore" });
const w = (ms) => new Promise((r) => setTimeout(r, ms)); let ws;
for (let i = 0; i < 40 && !ws; i++) { try { const l = await (await fetch("http://127.0.0.1:9349/json")).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {} await w(250); }
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map(); let red = [];
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  if (m.method === "Network.responseReceived") red.push({ id: m.params.requestId, url: m.params.response.url.split("/").slice(3).join("/").split("?")[0] });
  if (m.method === "Network.loadingFinished") { const r = red.find((x) => x.id === m.params.requestId); if (r) { r.kb = m.params.encodedDataLength / 1024; r.t = Date.now(); } } });
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (x) => (await cdp("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true })).result.result?.value;
await cdp("Runtime.enable"); await cdp("Page.enable"); await cdp("Network.enable");
await cdp("Emulation.setDeviceMetricsOverride", { width: 412, height: 915, deviceScaleFactor: 2.625, mobile: true });
await cdp("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
await cdp("Emulation.setCPUThrottlingRate", { rate: 4 });
await cdp("Network.setCacheDisabled", { cacheDisabled: true });
await cdp("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 0.75e6 / 8 });
await cdp("Page.addScriptToEvaluateOnNewDocument", { source: `window.__lt = []; try { new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lt.push([e.startTime, e.duration]); }).observe({ entryTypes: ["longtask"] }); } catch {}
  document.addEventListener("${evento}", () => { window.__listo = performance.now(); });` });
const med = (a) => a.slice().sort((x, y) => x - y)[Math.floor(a.length / 2)];
const R = [];
for (let n = 0; n < N; n++) {
  red = []; const t0 = Date.now();
  await cdp("Page.navigate", { url: `http://localhost:8779/${PAGINA}/index.html?captura=frio` });
  let portada = null;
  for (let i = 0; i < 600 && portada === null; i++) { await w(50); if (await ev(`!!window.${gancho}`)) portada = await ev("performance.now()"); }
  const kbPortada = red.filter((r) => r.kb).reduce((s, r) => s + r.kb, 0), nPortada = red.filter((r) => r.kb).length;
  await w(+(process.env.ESPERA || 0));
  await ev("document.getElementById('empezar').click()");
  const clic = await ev("performance.now()");
  let listo = null;
  for (let i = 0; i < 600 && !listo; i++) { await w(50); listo = await ev("window.__listo || 0"); }
  const kbListo = red.filter((r) => r.kb).reduce((s, r) => s + r.kb, 0), nListo = red.filter((r) => r.kb).length;
  // primera interacción: mirar por el ocular con la luz prendida (cuánto tarda en verse el campo)
  await w(6000);
  const lt = JSON.parse(await ev("JSON.stringify(window.__lt)"));
  const bloqueo = (a, b) => Math.round(lt.filter(([s]) => s >= a && s < b).reduce((s, [, d]) => s + Math.max(0, d - 50), 0));
  const kb6 = red.filter((r) => r.kb).reduce((s, r) => s + r.kb, 0), n6 = red.filter((r) => r.kb).length;
  R.push({ portada: Math.round(portada), empezar_a_listo: Math.round(listo - clic), total: Math.round(portada + listo - clic), kbPortada: Math.round(kbPortada), nPortada, kbListo: Math.round(kbListo), nListo,
    bloqueo_carga: bloqueo(0, portada), bloqueo_6s_tras_listo: bloqueo(listo, listo + 6000), kb6: Math.round(kb6), n6, tras_listo: red.filter((r) => r.t && r.t - t0 > listo + 0).map((r) => r.url).slice(0, 0) });
  if (n === 0) console.log("ARCHIVOS", JSON.stringify(red.filter((r) => r.kb).map((r) => `${r.url}:${Math.round(r.kb)}`)));
  console.log("VUELTA", JSON.stringify(R.at(-1)));
}
const claves = ["portada", "empezar_a_listo", "total", "kbPortada", "nPortada", "kbListo", "nListo", "bloqueo_carga", "bloqueo_6s_tras_listo", "kb6", "n6"];
console.log("MEDIANA", JSON.stringify(Object.fromEntries(claves.map((k) => [k, med(R.map((r) => r[k]))]))));
ws.close(); ch.kill(); srv.close(); process.exit(0);
