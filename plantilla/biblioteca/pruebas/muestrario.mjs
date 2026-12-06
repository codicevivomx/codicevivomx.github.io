// muestrario.mjs — Capturas y revisiones del muestrario de tipografías (Chrome sin ventana, CDP, sin dependencias;
// Node ≥ 22). Carril B: puerto 8002. Guarda en plantilla/biblioteca/muestrario/capturas/.
//     node plantilla/biblioteca/pruebas/muestrario.mjs
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, mkdtempSync, readFile, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
const REPO = join(AQUI, "..", "..", "..");
const PUERTO = +(process.env.PUERTO || 8002);
const SALIDA = join(AQUI, "..", "muestrario", "capturas");
const CUALES = ["v1", "v2", "v3", "v4"];
mkdirSync(SALIDA, { recursive: true });
const fallas = [];
const revisa = (ok, texto) => { console.log((ok ? "  ok  " : "  FALLA  ") + texto); if (!ok) fallas.push(texto); };

const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json",
  ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png", ".glb": "model/gltf-binary" };
const srv = createServer((q, r) => {
  const f = join(REPO, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html"));
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(PUERTO);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 240000);
const ch = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`,
  `--user-data-dir=${mkdtempSync(join(tmpdir(), "cdp-b-"))}`, "--hide-scrollbars", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "about:blank"], { stdio: "ignore" });
const w = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 40 && !ws; i++) {
  try { const l = await (await fetch(`http://127.0.0.1:${PUERTO + 1336}/json`)).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {}
  await w(250);
}
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map(); let consola = [];
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  if (m.method === "Runtime.exceptionThrown") consola.push("ERROR " + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
  if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") consola.push("error: " + m.params.args.map((a) => a.value ?? a.description).join(" "));
  if (m.method === "Network.responseReceived" && m.params.response.status >= 400) consola.push(m.params.response.status + " " + m.params.response.url);
});
const cdp = (method, params = {}) => new Promise((r) => { const n = ++id; pend.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
const js = async (expr) => (await cdp("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true })).result.result.value;
await cdp("Runtime.enable"); await cdp("Page.enable"); await cdp("Network.enable");

async function foto(nombre, completa = true) {
  const m = await js("({ w: innerWidth, h: Math.max(document.documentElement.scrollHeight, innerHeight) })");
  const r = await cdp("Page.captureScreenshot", { format: "webp", quality: 88, captureBeyondViewport: completa, clip: completa ? { x: 0, y: 0, width: m.w, height: m.h, scale: 1 } : undefined });
  writeFileSync(join(SALIDA, nombre + ".webp"), Buffer.from(r.result.data, "base64"));
}
const ESPERADO = { v1: ["Familjen Grotesk", "Familjen Grotesk", "rgb(250, 250, 247)"], v2: ["Schibsted Grotesk", "Schibsted Grotesk", "rgb(255, 255, 255)"],
  v3: ["Unbounded", "Hanken Grotesk", "rgb(255, 255, 255)"], v4: ["Funnel Display", "Funnel Sans", "rgb(241, 242, 244)"] };
const PROHIBIDAS = ["Fraunces", "Instrument", "Inter", "Playfair", "DM Sans", "DM Serif", "Space Grotesk", "Geist", "Bricolage"];
const REVISION = `(() => {
  const malos = [];
  if (document.documentElement.scrollWidth > innerWidth) malos.push("desborde horizontal " + document.documentElement.scrollWidth + " > " + innerWidth);
  const toca = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
  const grupos = [[".destacada-texto", "h2, .destacada-desc, .destacada-sep, .boton-abrir"], [".destacada", ".destacada-figuras, .destacada-texto"], [".destacada-figuras", ".fig"],
    [".fig-modelo", "img, figcaption"], [".fig-vista", ".ocular, figcaption"], [".pieza", ".pieza-icono, .pieza-nombre, .pieza-sep, .pieza-desc"],
    [".ruta-cabeza", ".ruta-num, h3, .ruta-grado"], [".cabecera", ".marca, .cabecera-dato"], [".intro", "h1, .intro-texto"]];
  for (const [caja, hijos] of grupos) for (const t of document.querySelectorAll(caja)) {
    const c = t.getBoundingClientRect(), partes = [...t.querySelectorAll(hijos)].map((e) => [e.className || e.tagName, e.getBoundingClientRect(), e]);
    for (const [n, r, e] of partes) {
      if (r.left < c.left - 1 || r.right > c.right + 1) malos.push(caja + ": " + n + " se sale");
      if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== "inline") malos.push(caja + ": " + n + " cortado");
    }
    for (let i = 0; i < partes.length; i++) for (let j = i + 1; j < partes.length; j++) if (toca(partes[i][1], partes[j][1])) malos.push(caja + ": " + partes[i][0] + " encima de " + partes[j][0]);
  }
  return [...new Set(malos)];
})()`;

for (const dir of CUALES) {
  const [fT, fX, fondo] = ESPERADO[dir];
  for (const [nombre, ancho, alto, dpr, movil] of [["pc", 1280, 800, 1, false], ["cel", 412, 915, 2, true]]) {
    console.log(`${dir} · ${nombre}`);
    consola = [];
    await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: dpr, mobile: movil });
    await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/plantilla/biblioteca/muestrario/${dir}/` });
    for (let i = 0; i < 60; i++) { if (await js("document.documentElement.dataset.listo === '1' && document.fonts.status === 'loaded'")) break; await w(150); }
    await js("Promise.all([...document.images].map(i => i.decode().catch(() => {})))"); await w(300);
    const malos = await js(REVISION);
    revisa(malos.length === 0, "nada encimado, cortado ni desbordado" + (malos.length ? ": " + malos.slice(0, 8).join(" | ") : ""));
    revisa(await js("[...document.images].every(i => i.naturalWidth > 0)"), "las imágenes cargan");
    const usadas = await js("[...new Set([...document.querySelectorAll('body, body *')].map(e => getComputedStyle(e).fontFamily.split(',')[0].replace(/\"/g, '').trim()))]");
    revisa(usadas.every((u) => u === fT || u === fX) && await js(`document.fonts.check('40px "${fT}"') && document.fonts.check('16px "${fX}"') && [...document.fonts].filter(f => f.status === 'loaded').length >= 1`),
      `fuentes: ${[...new Set([fT, fX])].join(" + ")} (cargadas, locales)` + (usadas.every((u) => u === fT || u === fX) ? "" : " · se encontró: " + usadas.join(", ")));
    revisa(!usadas.some((u) => PROHIBIDAS.some((x) => u.startsWith(x))), "ninguna fuente prohibida");
    revisa(await js(`getComputedStyle(document.querySelector('h1')).fontFamily.includes("${fT}") && getComputedStyle(document.querySelector('.destacada-desc')).fontFamily.includes("${fX}")`), "títulos y texto con su fuente");
    revisa(await js(`getComputedStyle(document.body).backgroundColor === "${fondo}" && getComputedStyle(document.body).backgroundImage === "none"`), "fondo liso " + fondo + " (sin grano)");
    revisa(await js("parseFloat(getComputedStyle(document.querySelector('h1')).letterSpacing) < 0 && parseFloat(getComputedStyle(document.querySelector('.destacada h2')).letterSpacing) < 0"), "títulos con interletra negativa");
    revisa(await js("(() => { const g = 'rgb(168, 50, 62)'; return [...document.querySelectorAll('body *')].filter(e => { const c = getComputedStyle(e); return c.color === g || c.backgroundColor === g || c.borderTopColor === g; }).every(e => e.classList.contains('boton-abrir')) && getComputedStyle(document.querySelector('.boton-abrir')).backgroundColor === g; })()"), "la grana, solo en el botón");
    revisa(await js("document.querySelectorAll('.pieza').length") === 3, "tres renglones de «Lo que viene»");
    const alto1 = await js("document.querySelector('.fig-modelo img').getBoundingClientRect().height");
    console.log("      microscopio: " + Math.round(alto1) + " px de alto");
    revisa(alto1 >= (nombre === "pc" ? 520 : 300), "microscopio más grande que en la portada (440 / 274 px)");
    revisa(consola.length === 0, "consola y red sin errores" + (consola.length ? ": " + [...new Set(consola)].slice(0, 6).join(" | ") : ""));
    await foto(`${dir}-${nombre}`);
  }
}
console.log(fallas.length ? `\n${fallas.length} falla(s)` : "\nTodo bien", "· capturas en", SALIDA);
ch.kill(); srv.close(); process.exit(fallas.length ? 1 : 0);
