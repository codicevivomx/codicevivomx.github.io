// direcciones.mjs — Capturas y revisiones de las tres direcciones de diseño de la Biblioteca (Chrome sin ventana, CDP,
// sin dependencias; Node ≥ 22). Carril B: puerto 8002. Guarda en plantilla/biblioteca/capturas/direcciones/.
//     node plantilla/biblioteca/pruebas/direcciones.mjs [a-noche b-lamina c-plano]
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, mkdtempSync, readFile, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
// lo esperado sale del catálogo: el plan crece y estas páginas lo muestran completo
const PLAN = JSON.parse(readFileSync(join(AQUI, "..", "catalogo.json"), "utf8")).piezas.filter((p) => p.estado !== "listo");
const QUIMICA = PLAN.filter((p) => p.materia === "Química").length;
const REPO = join(AQUI, "..", "..", "..");
const PUERTO = +(process.env.PUERTO || 8002);
const SALIDA = join(AQUI, "..", "capturas", "direcciones");
const CUALES = process.argv.length > 2 ? process.argv.slice(2) : ["a-noche", "b-lamina", "c-plano"];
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
// nada encimado (§11-12): sin desborde; en el héroe, en cada pieza y en cada cabecera, nada se sale, se corta ni se monta
const ENCIMADO = `(() => {
  const malos = [];
  if (document.documentElement.scrollWidth > innerWidth) malos.push("desborde horizontal " + document.documentElement.scrollWidth + " > " + innerWidth);
  const toca = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
  const ve = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const grupos = [[".heroe-texto", ".heroe-estado, h2, .heroe-desc, .sep, .boton-abrir"], [".heroe", ".heroe-figura, .heroe-texto"],
    [".heroe-figura", ".fig, .ft-modelo, .ft-ocular, .sello, figcaption, .ocular"],
    [".pieza summary, a.pieza", ".pieza-icono, .pieza-nombre, .pieza-sep, .pieza-desc"], [".pieza-mas", ".pieza-meta, .sep"],
    [".materia-cabeza", ".materia-icono, .materia-num, h3, .materia-grado, .materia-cuenta"], [".cabecera-fila", ".marca, .cabecera-dato"], [".leyenda", ".leyenda-item"]];
  for (const [caja, hijos] of grupos) for (const t of document.querySelectorAll(caja)) {
    const c = t.getBoundingClientRect(), nombre = caja.split(",")[0] + " «" + (t.querySelector("h2, h3, .pieza-nombre, .marca") || t).textContent.trim().slice(0, 24) + "»";
    const partes = [...t.querySelectorAll(hijos)].filter(ve).map((e) => [e.className || e.tagName, e.getBoundingClientRect(), e]);
    for (const [n, r, e] of partes) {
      if (c.width && (r.left < c.left - 1 || r.right > c.right + 1)) malos.push(nombre + ": " + n + " se sale");
      if (e.scrollWidth > e.clientWidth + 1 && !["inline", "contents"].includes(getComputedStyle(e).display)) malos.push(nombre + ": " + n + " cortado");
    }
    for (let i = 0; i < partes.length; i++) for (let j = i + 1; j < partes.length; j++) {
      const [a, b] = [partes[i], partes[j]];
      if (a[2].contains(b[2]) || b[2].contains(a[2])) continue;
      if (toca(a[1], b[1])) malos.push(nombre + ": " + a[0] + " encima de " + b[0]);
    }
  }
  const sueltos = [...document.querySelectorAll(".ficha-f, .buscar input, .pieza, .heroe, .materia-cabeza")].map((e) => [e, e.getBoundingClientRect()]);
  for (let i = 0; i < sueltos.length; i++) for (let j = i + 1; j < sueltos.length; j++)
    if (!sueltos[i][0].contains(sueltos[j][0]) && !sueltos[j][0].contains(sueltos[i][0]) && toca(sueltos[i][1], sueltos[j][1])) malos.push("bloques encimados: " + sueltos[i][0].className + " / " + sueltos[j][0].className);
  return [...new Set(malos)];
})()`;

for (const dir of CUALES) {
  for (const [nombre, ancho, alto, dpr, movil] of [["pc", 1280, 800, 1, false], ["cel", 412, 915, 2, true]]) {
    console.log(`${dir} · ${nombre}`);
    consola = [];
    await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: dpr, mobile: movil });
    await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil });
    await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/plantilla/biblioteca/direcciones/${dir}/` });
    for (let i = 0; i < 60; i++) { if (await js("document.documentElement.dataset.listo === '1' && document.fonts.status === 'loaded'")) break; await w(150); }
    await js("Promise.all([...document.images].map(i => i.decode().catch(() => {})))");
    if (dir === "a-noche") { for (let i = 0; i < 80; i++) { if (await js("window.__giroListo === true")) break; await w(250); } revisa(await js("window.__giroListo === true"), "el modelo 3D gira (sobre la imagen fija)"); await w(900); }
    await w(300);
    const malos = await js(ENCIMADO);
    revisa(malos.length === 0, "nada encimado, cortado ni desbordado" + (malos.length ? ": " + malos.slice(0, 8).join(" | ") : ""));
    revisa(await js("[...document.images].every(i => i.naturalWidth > 0)"), "las imágenes cargan");
    revisa(await js("document.querySelectorAll('details.pieza').length") === PLAN.length, PLAN.length + " piezas en camino (todas las del catálogo que no están listas)");
    revisa(await js("!!document.querySelector('.boton-abrir[href$=\"microscopio-demo/\"]')"), "«Abrir» va directo a la demo");
    revisa(await js("[...document.querySelectorAll('.pieza-nombre, .pieza-desc, .heroe-desc, .sep')].every(e => parseFloat(getComputedStyle(e).fontSize) >= 13)"), "texto legible (≥ 13 px)");
    await foto(`${dir}-${nombre}`);
    await foto(`${dir}-${nombre}-arriba`, false);
    // desplegar una tarjeta y revisar otra vez
    await js("document.querySelector('details.pieza').open = true"); await w(400);
    const malos2 = await js(ENCIMADO);
    revisa(malos2.length === 0, "con una tarjeta desplegada: nada encimado" + (malos2.length ? ": " + malos2.slice(0, 6).join(" | ") : ""));
    await js(`document.querySelector('.ficha-f[data-valor="Química"]').click()`);
    revisa(await js("document.querySelectorAll('.materia').length === 1 && document.querySelectorAll('details.pieza').length") === QUIMICA && await js("document.querySelectorAll('.materia').length") === 1, "filtro de materia");
    await js(`document.querySelector('.ficha-f[data-valor=""]').click(); { const b = document.querySelector('#buscar'); b.value = 'bunsen'; b.dispatchEvent(new Event('input')); }`);
    revisa(await js("[...document.querySelectorAll('details .pieza-nombre')].map(e => e.textContent).join()") === "Mechero de Bunsen", "búsqueda");
    revisa(consola.length === 0, "consola y red sin errores" + (consola.length ? ": " + [...new Set(consola)].slice(0, 6).join(" | ") : ""));
  }
}
console.log(fallas.length ? `\n${fallas.length} falla(s)` : "\nTodo bien", "· capturas en", SALIDA);
ch.kill(); srv.close(); process.exit(fallas.length ? 1 : 0);
