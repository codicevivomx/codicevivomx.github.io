// captura.mjs — Prueba completa de la Biblioteca en Chrome sin ventana (CDP, sin dependencias; Node ≥ 22).
// Carril B: puerto 8002 (Chrome en PUERTO + 1336). Sirve la raíz del repo, revisa el catálogo y la página en PC (1280)
// y cel (412) y guarda las capturas en plantilla/biblioteca/capturas/ (o en la carpeta que se le pase).
//     node plantilla/biblioteca/pruebas/captura.mjs [carpeta de salida]
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, mkdtempSync, readFile, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
const REPO = join(AQUI, "..", "..", "..");
const PUERTO = +(process.env.PUERTO || 8002);
const SALIDA = process.argv[2] || join(AQUI, "..", "capturas");
mkdirSync(SALIDA, { recursive: true });
const fallas = [];
const revisa = (ok, texto) => { console.log((ok ? "  ok  " : "  FALLA  ") + texto); if (!ok) fallas.push(texto); };

// ---------- 1. El catálogo (sin navegador) ----------
console.log("catálogo");
const cat = JSON.parse(readFileSync(join(AQUI, "..", "catalogo.json"), "utf8"));
const ids = cat.piezas.map((p) => p.id);
revisa(new Set(ids).size === ids.length, "ids únicos");
revisa(cat.piezas.every((p) => ["listo", "próximamente"].includes(p.estado)), "solo estados «listo» y «próximamente» (sin «vitrina»)");
revisa(cat.piezas.filter((p) => p.estado === "listo").map((p) => p.id).join() === "microscopio", "lo único «listo» es el microscopio (estándar)");
revisa(cat.piezas.every((p) => cat.materias.some((m) => m.nombre === p.materia && m.grado === p.grado)), "materia y grado coherentes");
revisa(cat.piezas.every((p) => cat.tipos.includes(p.tipo)), "tipos válidos");
revisa(cat.piezas.every((p) => p.descripcion && p.descripcion.length <= 140), "toda pieza tiene descripción corta");
revisa(cat.piezas.every((p) => p.estado !== "listo" || (p.ruta && p.miniatura)), "lo listo tiene ruta y miniatura");
revisa(cat.piezas.every((p) => p.estado === "listo" || !p.ruta), "lo próximamente no tiene ruta");
revisa(!!(cat.fuente?.documento && cat.fuente?.url && cat.fuente?.edicion), "cita del documento de la SEP");
revisa(cat.piezas.every((p) => p.sep && (p.sep.estado === "pendiente" ? !p.sep.contenido : p.sep.estado === "verificado" && p.sep.contenido && p.sep.pagina)),
  "cada pieza tiene contenido SEP verificado (con página) o marcado como pendiente");
revisa(!/cantidad de movimiento/i.test(JSON.stringify(cat)), "sin «cantidad de movimiento»");

// ---------- 2. La página ----------
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json",
  ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png", ".glb": "model/gltf-binary" };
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
  if (m.method === "Network.loadingFailed" && !/ERR_ABORTED/.test(m.params.errorText)) consola.push("red: " + m.params.errorText);
  if (m.method === "Network.responseReceived" && m.params.response.status >= 400) consola.push(m.params.response.status + " " + m.params.response.url);
});
const cdp = (method, params = {}) => new Promise((r) => { const n = ++id; pend.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
const js = async (expr) => (await cdp("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true })).result.result.value;
await cdp("Runtime.enable"); await cdp("Page.enable"); await cdp("Network.enable");
const URL_ = `http://localhost:${PUERTO}/plantilla/biblioteca/`;

async function abrir(ancho, alto, dpr, movil) {
  await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: dpr, mobile: movil });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil });
  // un «cv-tema = a» guardado por la demo no debe cambiar la Biblioteca: estilo B fijo
  await cdp("Page.navigate", { url: URL_ }); await w(200);
  await js("localStorage.setItem('cv-tema', 'a')");
  await cdp("Page.navigate", { url: URL_ + "#a" });
  for (let i = 0; i < 40; i++) { if (await js("!!document.querySelector('.destacada') && document.fonts.status === 'loaded'")) break; await w(150); }
  await js("Promise.all([...document.images].map(i => i.decode().catch(() => {})))");
  await w(250);
}
async function foto(nombre, completa = true) {
  const m = await js("({ w: innerWidth, h: Math.max(document.documentElement.scrollHeight, innerHeight) })");
  const r = await cdp("Page.captureScreenshot", { format: "webp", quality: 88, captureBeyondViewport: completa,
    clip: completa ? { x: 0, y: 0, width: m.w, height: m.h, scale: 1 } : undefined });
  writeFileSync(join(SALIDA, nombre + ".webp"), Buffer.from(r.result.data, "base64"));
}
// nada encimado (§11-12): sin desborde horizontal; dentro de cada bloque, ningún texto se sale, se corta ni se monta con otro
const ENCIMADO = `(() => {
  const malos = [];
  if (document.documentElement.scrollWidth > innerWidth) malos.push("desborde horizontal " + document.documentElement.scrollWidth + " > " + innerWidth);
  const toca = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
  const grupos = [[".destacada", ".destacada-imagen, .estado-listo, .destacada h2, .destacada-desc, .destacada .sep, .boton-abrir"],
    [".pieza", ".pieza-icono, .pieza h4, .pieza-tipo, .pieza-desc, .pieza .sep, .pieza-pronto"],
    [".ruta-cabeza", ".materia-icono, h3, .ruta-grado"], [".cabecera-fila", ".marca, .cabecera-dato"]];
  for (const [caja, hijos] of grupos) for (const t of document.querySelectorAll(caja)) {
    const c = t.getBoundingClientRect(), nombre = (t.querySelector("h2, h3, h4, .marca") || t).textContent.trim().slice(0, 30);
    const partes = [...t.querySelectorAll(hijos)].map((e) => [e.className || e.tagName, e.getBoundingClientRect(), e]);
    for (const [n, r, e] of partes) {
      if (r.left < c.left - 0.5 || r.right > c.right + 0.5 || r.bottom > c.bottom + 0.5) malos.push(nombre + ": " + n + " se sale");
      if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== "inline") malos.push(nombre + ": " + n + " cortado");
    }
    for (let i = 0; i < partes.length; i++) for (let j = i + 1; j < partes.length; j++)
      if (toca(partes[i][1], partes[j][1])) malos.push(nombre + ": " + partes[i][0] + " encima de " + partes[j][0]);
  }
  const ctl = [...document.querySelectorAll(".ficha-f, .buscar input")].map((e) => e.getBoundingClientRect());
  for (let i = 0; i < ctl.length; i++) for (let j = i + 1; j < ctl.length; j++) if (toca(ctl[i], ctl[j])) malos.push("controles encimados");
  const piezas = [...document.querySelectorAll(".pieza, .destacada")].map((e) => e.getBoundingClientRect());
  for (let i = 0; i < piezas.length; i++) for (let j = i + 1; j < piezas.length; j++) if (toca(piezas[i], piezas[j])) malos.push("tarjetas encimadas");
  return malos;
})()`;

for (const [nombre, ancho, alto, dpr, movil] of [["pc", 1280, 800, 1, false], ["cel", 412, 915, 2, true]]) {
  console.log(nombre);
  await abrir(ancho, alto, dpr, movil);
  revisa(await js("document.documentElement.dataset.tema === 'b' && !document.querySelector('.tema-sel')"), "estilo B fijo, sin selector A/B (aunque haya «a» guardado)");
  revisa(await js("getComputedStyle(document.body).backgroundColor === 'rgb(20, 22, 27)'"), "paleta B del núcleo aplicada");
  const malos = await js(ENCIMADO);
  revisa(malos.length === 0, "nada encimado, cortado ni desbordado" + (malos.length ? ": " + [...new Set(malos)].slice(0, 6).join(" | ") : ""));
  revisa(await js("[...document.images].every(i => i.naturalWidth > 0)"), "las imágenes cargan");
  revisa(await js("document.querySelector('.destacada h2')?.textContent === 'El microscopio' && document.querySelector('.destacada').getBoundingClientRect().top < innerHeight * 0.75"),
    "el microscopio destacado arriba (visible al abrir)");
  revisa(await js("document.querySelector('.boton-abrir').getAttribute('href') === '../../plantilla/interactivos/microscopio-demo/'"), "«Abrir» va directo a la demo");
  const r = await fetch(await js("document.querySelector('.boton-abrir').href"));
  revisa(r.ok, "la ruta del microscopio existe");
  revisa(await js("document.querySelectorAll('.pieza').length") === 8 && await js("document.querySelectorAll('.ruta-materia').length") === 3, "mapa: 8 piezas en 3 materias");
  revisa(await js("![...document.querySelectorAll('.pieza')].some(p => p.closest('a') || p.querySelector('a, button'))"), "«próximamente» no abre (sin enlaces)");
  revisa(await js("[...document.querySelectorAll('.pieza, .destacada')].every(p => p.querySelector('.pieza-desc, .destacada-desc')?.textContent.length > 10)"), "toda tarjeta muestra su descripción");
  revisa(await js("document.querySelectorAll('.sep--pendiente').length") === 1, "un contenido SEP marcado pendiente (mechero)");
  revisa(await js("/Programa Sint[eé]tico de la Fase 6/.test(document.querySelector('#fuente').textContent) && !!document.querySelector('#fuente a[href*=\"sep.gob.mx\"]')"), "pie con la cita de la SEP");
  await foto(nombre);
  await foto(nombre + "-arriba", false);

  // filtros y búsqueda
  await js(`document.querySelector('.ficha-f[data-grupo="materia"][data-valor="Química"]').click()`);
  revisa(await js("document.querySelectorAll('.ruta-materia').length === 1 && document.querySelectorAll('.pieza').length === 3"), "filtro de materia (Química: 3)");
  await js(`document.querySelector('.ficha-f[data-grupo="materia"][data-valor=""]').click(); document.querySelector('.ficha-f[data-grupo="grado"][data-valor="2"]').click()`);
  revisa(await js("document.querySelectorAll('.pieza').length") === 3, "filtro de grado (2.°: 3)");
  await js(`document.querySelector('.ficha-f[data-grupo="grado"][data-valor=""]').click(); document.querySelector('.ficha-f[data-grupo="tipo"][data-valor="herramienta"]').click()`);
  revisa(await js("document.querySelectorAll('.pieza').length") === 2, "filtro de tipo (herramientas: 2)");
  revisa(await js("!document.querySelector('.ficha-f[data-valor=\"reto\"]')"), "sin filtros de tipos que no existen");
  await js(`document.querySelector('.ficha-f[data-grupo="tipo"][data-valor=""]').click(); { const b = document.querySelector('#buscar'); b.value = 'MEDIDAS fisica'; b.dispatchEvent(new Event('input')); }`);
  revisa(await js("document.querySelectorAll('.pieza').length") === 2, "búsqueda por contenido SEP, sin acentos ni mayúsculas");
  await js(`{ const b = document.querySelector('#buscar'); b.value = 'zzz'; b.dispatchEvent(new Event('input')); }`);
  revisa(await js("!document.querySelector('#vacio').hidden && !!document.querySelector('.destacada')"), "sin resultados: aviso, y el destacado sigue");
  await js("document.querySelector('#limpiar').click()");
  revisa(await js("document.querySelectorAll('.pieza').length") === 8, "«Quitar filtros» regresa todo");
}
revisa(consola.length === 0, "consola y red sin errores" + (consola.length ? ": " + [...new Set(consola)].slice(0, 8).join(" | ") : ""));
console.log(fallas.length ? `\n${fallas.length} falla(s)` : "\nTodo bien", "· capturas en", SALIDA);
ch.kill(); srv.close(); process.exit(fallas.length ? 1 : 0);
