// captura.mjs — Prueba la Biblioteca en Chrome sin ventana (CDP, sin dependencias; Node ≥ 22). Carril B: puerto 8002
// (Chrome en PUERTO + 1336) y carpeta %TEMP%\carril-B\. Sirve la raíz del repo, toma capturas en PC (1280) y cel (412)
// y revisa: sin desborde horizontal, nada encimado dentro de las tarjetas, filtros, búsqueda y que «próximamente» no abra.
//     node plantilla/biblioteca/pruebas/captura.mjs [carpeta de salida]
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, mkdtempSync, readFile, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const PUERTO = +(process.env.PUERTO || 8002);
const SALIDA = process.argv[2] || join(tmpdir(), "carril-B", "biblioteca-capturas");
mkdirSync(SALIDA, { recursive: true });
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json",
  ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png" };
const srv = createServer((q, r) => {
  const f = join(REPO, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html"));
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(PUERTO);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 180000);

const ch = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`,
  `--user-data-dir=${mkdtempSync(join(tmpdir(), "cdp-b-"))}`, "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
const w = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 40 && !ws; i++) {
  try { const l = await (await fetch(`http://127.0.0.1:${PUERTO + 1336}/json`)).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {}
  await w(250);
}
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map(); const consola = [];
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  if (m.method === "Runtime.exceptionThrown") consola.push("ERROR " + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
  if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") consola.push("error: " + m.params.args.map((a) => a.value ?? a.description).join(" "));
  if (m.method === "Network.loadingFailed") consola.push("red: " + m.params.errorText);
  if (m.method === "Network.responseReceived" && m.params.response.status >= 400) consola.push(m.params.response.status + " " + m.params.response.url);
});
const cdp = (method, params = {}) => new Promise((r) => { const n = ++id; pend.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
const js = async (expr) => (await cdp("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true })).result.result.value;
await cdp("Runtime.enable"); await cdp("Page.enable"); await cdp("Network.enable");

const URL_ = `http://localhost:${PUERTO}/plantilla/biblioteca/`;
const fallas = [];
const revisa = (ok, texto) => { console.log((ok ? "  ok  " : "  FALLA  ") + texto); if (!ok) fallas.push(texto); };

async function abrir(ancho, alto, dpr, movil, tema) {
  await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: dpr, mobile: movil });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil });
  await cdp("Page.navigate", { url: URL_ + "#" + tema });
  await w(300); await cdp("Page.reload"); // el tema se lee del # al cargar
  for (let i = 0; i < 40; i++) { if (await js("document.querySelectorAll('.tarjeta').length > 0 && document.fonts.status === 'loaded'")) break; await w(150); }
  await js("Promise.all([...document.images].map(i => { i.loading = 'eager'; return i.decode().catch(() => {}); }))");
  await w(300);
}
async function foto(nombre, completa = true) {
  const m = await js("({ w: innerWidth, h: Math.max(document.documentElement.scrollHeight, innerHeight) })");
  const r = await cdp("Page.captureScreenshot", { format: "png", captureBeyondViewport: completa, clip: completa ? { x: 0, y: 0, width: m.w, height: m.h, scale: 1 } : undefined });
  writeFileSync(join(SALIDA, nombre + ".png"), Buffer.from(r.result.data, "base64"));
}
// nada encimado: sin desborde horizontal; dentro de cada tarjeta, ningún texto se sale ni se monta con otro
const ENCIMADO = `(() => {
  const malos = [];
  if (document.documentElement.scrollWidth > innerWidth) malos.push("desborde horizontal " + document.documentElement.scrollWidth + " > " + innerWidth);
  const toca = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
  for (const t of document.querySelectorAll(".tarjeta")) {
    const c = t.getBoundingClientRect();
    const partes = [...t.querySelectorAll(".tarjeta-imagen, .tarjeta-tipo, h3, .tarjeta-tema, .tarjeta-grado, .tarjeta-abrir")].map((e) => [e.className || e.tagName, e.getBoundingClientRect(), e]);
    for (const [n, r, e] of partes) {
      if (r.left < c.left - 0.5 || r.right > c.right + 0.5 || r.bottom > c.bottom + 0.5) malos.push(t.querySelector("h3").textContent + ": " + n + " se sale");
      if (e.scrollWidth > e.clientWidth + 1) malos.push(t.querySelector("h3").textContent + ": " + n + " cortado");
    }
    for (let i = 0; i < partes.length; i++) for (let j = i + 1; j < partes.length; j++)
      if (toca(partes[i][1], partes[j][1])) malos.push(t.querySelector("h3").textContent + ": " + partes[i][0] + " encima de " + partes[j][0]);
  }
  const fs = [...document.querySelectorAll(".ficha-f, .buscar input, .tema-sel, .marca")].map((e) => e.getBoundingClientRect());
  for (let i = 0; i < fs.length; i++) for (let j = i + 1; j < fs.length; j++) if (toca(fs[i], fs[j])) malos.push("controles encimados");
  return malos;
})()`;

for (const [nombre, ancho, alto, dpr, movil] of [["pc", 1280, 800, 1, false], ["cel", 412, 915, 2, true]]) {
  for (const tema of ["b", "a"]) {
    console.log(`${nombre} · estilo ${tema.toUpperCase()}`);
    await abrir(ancho, alto, dpr, movil, tema);
    const malos = await js(ENCIMADO);
    revisa(malos.length === 0, "nada encimado ni desbordado" + (malos.length ? ": " + malos.slice(0, 6).join(" | ") : ""));
    const rotas = await js("[...document.images].filter(i => !i.naturalWidth).map(i => i.src)");
    revisa(rotas.length === 0, "todas las miniaturas cargan" + (rotas.length ? ": " + rotas.join(", ") : ""));
    await foto(`${nombre}-${tema}`);
    await foto(`${nombre}-${tema}-arriba`, false);
  }
  // comportamiento (una vez por tamaño)
  const total = await js("document.querySelectorAll('.tarjeta').length");
  await js(`document.querySelector('.ficha-f[data-grupo="materia"][data-valor="Química"]').click()`);
  revisa(await js("document.querySelectorAll('.materia').length === 1 && document.querySelector('.materia h2').textContent === 'Química'"), "filtro de materia");
  revisa(await js("[...document.querySelectorAll('.tarjeta.pronto')].every(t => t.tagName !== 'A' && !t.querySelector('a'))"), "«próximamente» no es enlace");
  await foto(`${nombre}-quimica`, false);
  await js(`document.querySelector('.ficha-f[data-grupo="materia"][data-valor=""]').click(); document.querySelector('.ficha-f[data-grupo="tipo"][data-valor="reto"]').click()`);
  revisa(await js("document.querySelectorAll('.tarjeta').length") === 2, "filtro de tipo (2 retos)");
  await js(`document.querySelector('.ficha-f[data-grupo="tipo"][data-valor=""]').click(); { const b = document.querySelector('#buscar'); b.value = 'energia'; b.dispatchEvent(new Event('input')); }`);
  revisa(await js("document.querySelectorAll('.tarjeta').length") >= 2, "búsqueda sin acentos («energia»)");
  await js(`{ const b = document.querySelector('#buscar'); b.value = 'zzz'; b.dispatchEvent(new Event('input')); }`);
  revisa(await js("!document.querySelector('#vacio').hidden"), "mensaje sin resultados");
  await foto(`${nombre}-vacio`, false);
  await js("document.querySelector('#limpiar').click()");
  revisa(await js("document.querySelectorAll('.tarjeta').length") === total, "«Quitar filtros» regresa todo");
  // cada tarjeta que abre apunta a una página que existe
  const rutas = await js("[...new Set([...document.querySelectorAll('a.tarjeta')].map(a => a.href.split('#')[0]))]");
  const muertas = [];
  for (const u of rutas) { const r = await fetch(u); if (!r.ok) muertas.push(u); }
  revisa(muertas.length === 0, `las ${rutas.length} rutas existen` + (muertas.length ? ": " + muertas.join(", ") : ""));
}
revisa(consola.length === 0, "consola y red sin errores" + (consola.length ? ": " + [...new Set(consola)].slice(0, 8).join(" | ") : ""));
console.log(fallas.length ? `\n${fallas.length} falla(s)` : "\nTodo bien", "· capturas en", SALIDA);
ch.kill(); srv.close(); process.exit(fallas.length ? 1 : 0);
