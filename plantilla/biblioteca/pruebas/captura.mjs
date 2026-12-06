// captura.mjs — Prueba completa de la Biblioteca en Chrome sin ventana (CDP, sin dependencias; Node ≥ 22).
// Carril B: puerto 8002 (Chrome en PUERTO + 1336). Sirve la raíz del repo, revisa el catálogo y la página en PC (1280)
// y cel (412), mide la carga en cel, comprueba que los respaldos sigan cargando y guarda las capturas en
// plantilla/biblioteca/capturas/ (o en la carpeta que se le pase).
//     node plantilla/biblioteca/pruebas/captura.mjs [carpeta de salida]
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { existsSync, mkdirSync, mkdtempSync, readFile, readFileSync, writeFileSync } from "node:fs";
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
const micro0 = cat.piezas.find((p) => p.id === "microscopio");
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
revisa(cat.piezas.find((p) => p.id === "mechero")?.sep.pagina === 71 && /^Las reacciones químicas: .*absorción o desprendimiento de energía en forma de calor.$/.test(cat.piezas.find((p) => p.id === "mechero").sep.contenido),
  "mechero: reacciones químicas con calor (p. 71)");
revisa(typeof cat.marca === "string" && cat.marca.length > 0, "la marca está en el catálogo");
{ // la marca sale de un solo lugar: no aparece escrita en la página, el JS ni el CSS
  const marca = cat.marca, en = ["index.html", "biblioteca.js", "biblioteca.css"].filter((f) => readFileSync(join(AQUI, "..", f), "utf8").includes(marca));
  revisa(en.length === 0, "la marca no está repetida en otros archivos" + (en.length ? ": " + en.join(", ") : ""));
}
revisa(JSON.stringify(cat.filtrosVisibles) === '["materia"]', "filtros visibles: solo Materia");
{ // la página no trae Fraunces, Instrument Sans, grano, greca ni grana
  const todo = ["index.html", "biblioteca.js", "biblioteca.css"].map((f) => readFileSync(join(AQUI, "..", f), "utf8")).join(" ");
  revisa(!/Fraunces|Instrument Sans|instrument-sans|grano.svg|greca|grana|A8323E/i.test(todo), "sin Fraunces, Instrument Sans, grano, greca ni grana en los archivos de la página");
}
{ // los tres datos de «Lo que verás» son los de la demo (se cuentan en su código)
  const DEMO = join(REPO, "plantilla", "interactivos", "microscopio-demo");
  const demo = readFileSync(join(DEMO, "demo.js"), "utf8"), celulas = readFileSync(join(DEMO, "celulas.js"), "utf8");
  const tramo = (t, ini, fin) => { const a = t.indexOf(ini); return t.slice(a, t.indexOf(fin, a)); };
  const pasos = [...tramo(demo, "const PASOS = [", "\n];").matchAll(/titulo: "/g)].length;
  const objetivos = [...tramo(demo, "const OBJ = [", "\n];").matchAll(/aum: (\d+)/g)].map((m) => m[1]);
  const muestras = [...tramo(celulas, "export const MUESTRAS = {", "\n};").matchAll(/^ {2}[a-z]+: \{/gm)].length;
  const d = micro0.datos || [];
  revisa(d.length === 3 && d[0].valor === String(pasos) && d[0].unidad === "pasos" && pasos > 0, `dato real: ${pasos} pasos en la guía de la demo`);
  revisa(d[1]?.valor === String(objetivos.length) && objetivos.every((o) => d[1].texto.includes(o + "×")), `dato real: ${objetivos.length} objetivos (${objetivos.map((o) => o + "×").join(", ")})`);
  revisa(d[2]?.valor === String(muestras) && muestras > 0, `dato real: ${muestras} laminillas en la demo`);
  revisa(typeof micro0.frase === "string" && micro0.frase.length <= 40, "el microscopio tiene una frase corta");
  revisa(!micro0.descripcion.toLowerCase().includes(micro0.frase.toLowerCase().replace(/\.$/, "")), "la frase del escenario no repite la de «Lo que verás»");
  const enEsc = d.filter((x) => x.enEscenario);
  revisa(enEsc.length === 1 && enEsc[0].corto === `${Math.min(...objetivos)}× a ${Math.max(...objetivos)}×`, `dato del escenario: «${enEsc[0]?.valor} ${enEsc[0]?.unidad} · ${enEsc[0]?.corto}» (real)`);
}
{ // ilustraciones propias: una por pieza «próximamente», misma familia (lienzo, contorno, crema) y el acento de su materia
  const COLOR = { "Biología": "#2f7d62", "Física": "#3d7ea6", "Química": "#b9791a" }, DIR = join(AQUI, "..", "iconos");
  const pronto = cat.piezas.filter((p) => p.estado !== "listo"), malas = [];
  for (const p of pronto) {
    const f = join(DIR, p.id + ".svg");
    if (!existsSync(f)) { malas.push(p.id + " (no existe)"); continue; }
    const s = readFileSync(f, "utf8");
    if (!s.includes('viewBox="0 0 96 96"') || !s.includes('stroke="#2b2723" stroke-width="1.3"') || !/#f7edd3|url\(#gc\)/.test(s) || !s.includes("feGaussianBlur")) malas.push(p.id + " (fuera de la familia)");
    if (!s.includes(COLOR[p.materia])) malas.push(p.id + " (sin el acento de " + p.materia + ")");
    if (Object.entries(COLOR).some(([m, c]) => m !== p.materia && s.includes(c))) malas.push(p.id + " (acento de otra materia)");
    if (/data:|<image|<script/i.test(s) || s.length > 6000) malas.push(p.id + " (pesada o con incrustados)");
  }
  revisa(pronto.length === 8 && malas.length === 0, "8 ilustraciones isométricas propias, de la misma familia y con el acento de su materia" + (malas.length ? ": " + malas.join(", ") : ""));
}
{ // vidrio con respaldo sólido: todo backdrop-filter vive dentro de @supports y fuera queda un fondo sólido
  let css = readFileSync(join(AQUI, "..", "biblioteca.css"), "utf8"), dentro = 0;
  for (let a; (a = css.indexOf("@supports")) >= 0;) { let i = css.indexOf("{", a), n = 1; while (n && ++i < css.length) n += css[i] === "{" ? 1 : css[i] === "}" ? -1 : 0; dentro += (css.slice(a, i).match(/backdrop-filter/g) || []).length; css = css.slice(0, a) + css.slice(i + 1); }
  revisa(dentro >= 6 && !/backdrop-filter/.test(css.replace(/\/\*[\s\S]*?\*\//g, "")) && /\.vidrio \{[^}]*background: #2b2f36/.test(css) && /\.pieza \{[^}]*background: rgba\(255, 255, 255, \.95\)/.test(css) && /\.barra \{[^}]*background: rgba\(15, 17, 20, \.94\)/.test(css),
    "vidrio solo dentro de @supports (backdrop-filter); fuera, respaldo sólido en barra, píldoras y tarjetas");
}

// ---------- 2. La página ----------
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json",
  ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png", ".glb": "model/gltf-binary" };
const srv = createServer((q, r) => {
  const f = join(REPO, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html"));
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(PUERTO);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 240000);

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

async function espera(cond) { for (let i = 0; i < 50; i++) { if (await js(cond)) return true; await w(150); } return false; }
async function abrir(ancho, alto, dpr, movil) {
  await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: dpr, mobile: movil });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil });
  await cdp("Page.navigate", { url: URL_ });
  await espera("!!document.querySelector('.hero-escena img') && document.fonts.status === 'loaded'");
  await js("Promise.all([...document.images].filter(i => i.loading !== 'lazy').map(i => i.decode().catch(() => {})))");
  await w(250);
}
// recorre la página (para que todo aparezca y carguen las imágenes diferidas) y regresa arriba
async function recorrer() {
  await js("(async () => { const d = document.documentElement; d.style.scrollBehavior = 'auto'; for (let y = 0; y < d.scrollHeight; y += innerHeight * 0.6) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } scrollTo(0, d.scrollHeight); await new Promise(r => setTimeout(r, 200)); await Promise.all([...document.images].map(i => i.decode().catch(() => {}))); scrollTo(0, 0); })()");
  await w(900);
}
const irA = async (sel, margen = 64) => { await js(`scrollTo(0, document.querySelector('${sel}').getBoundingClientRect().top + scrollY - (${margen}))`); await w(350); };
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
  const grupos = [[".hero-in", ".hero-linea, h2, .hero-frase, .hero-botones, .hero-escena"], [".hero-botones", ".boton-abrir, .boton-texto"], [".hero-dato", ".hero-dato-valor, .hero-dato-unidad, .hero-dato-texto"],
    [".veras-rejilla", "h2, .veras-figura, .veras-texto"], [".veras-figura", ".ocular, figcaption"], [".veras-texto", ".veras-desc, .datos"], [".datos", ".dato"],
    [".dato", ".dato-valor, .dato-unidad, .dato-texto"], [".veras", ".veras-rejilla, .nota-sep"],
    [".pieza summary", ".pieza-icono, .pieza-estado, .pieza-nombre, .pieza-desc, .pieza-materia, .pieza-sep"], [".pieza", "summary, .pieza-mas"], [".pieza-mas", ".pieza-meta, .sep"],
    [".barra-in", ".marca, .barra-dato"], [".bloque-cabeza", "h2, .bloque-texto"]];
  for (const [caja, hijos] of grupos) for (const t of document.querySelectorAll(caja)) {
    const c = t.getBoundingClientRect(), nombre = (t.querySelector("h2, .pieza-nombre, .dato-unidad, .marca") || t).textContent.trim().slice(0, 30);
    const partes = [...t.querySelectorAll(hijos)].filter((e) => e.checkVisibility()).map((e) => [e.className || e.tagName, e.getBoundingClientRect(), e]);
    for (const [n, r, e] of partes) {
      if (r.left < c.left - 0.5 || r.right > c.right + 0.5 || r.bottom > c.bottom + 0.5) malos.push(nombre + ": " + n + " se sale");
      if (r.left < 0 || r.right > innerWidth + 0.5) malos.push(nombre + ": " + n + " fuera de la pantalla");
      if (e.scrollWidth > e.clientWidth + 1 && !["inline", "inline-flex"].includes(getComputedStyle(e).display) && e.tagName !== "H2" && n !== "hero-escena") malos   /* el foco de luz del escenario se sale a propósito (lo recorta .hero) */.push(nombre + ": " + n + " cortado");
    }
    for (let i = 0; i < partes.length; i++) for (let j = i + 1; j < partes.length; j++)
      if (toca(partes[i][1], partes[j][1])) malos.push(nombre + ": " + partes[i][0] + " encima de " + partes[j][0]);
  }
  const ctl = [...document.querySelectorAll(".ficha-f, .buscar input")].filter((e) => e.checkVisibility()).map((e) => e.getBoundingClientRect());
  for (let i = 0; i < ctl.length; i++) for (let j = i + 1; j < ctl.length; j++) if (toca(ctl[i], ctl[j])) malos.push("controles encimados");
  const piezas = [...document.querySelectorAll(".pieza")].map((e) => e.getBoundingClientRect());
  for (let i = 0; i < piezas.length; i++) for (let j = i + 1; j < piezas.length; j++) if (toca(piezas[i], piezas[j])) malos.push("tarjetas encimadas");
  return malos;
})()`;
// el texto de cada título cabe en un renglón y no toca las orillas
const UNA_LINEA = (sels) => `${JSON.stringify(sels)}.every(s => { const e = document.querySelector(s), c = getComputedStyle(e), r = document.createRange(); r.selectNodeContents(e); const b = r.getBoundingClientRect(); return b.height <= parseFloat(c.fontSize) * 1.7 && b.left >= 16 && b.right <= innerWidth - 16; })`;

for (const [nombre, ancho, alto, dpr, movil] of [["pc", 1280, 800, 1, false], ["cel", 412, 915, 2, true]]) {
  console.log(nombre);
  await abrir(ancho, alto, dpr, movil);
  const pc = nombre === "pc";

  // 1 · barra fija translúcida; «Biblioteca» es una línea chica
  revisa(await js("(() => { const b = document.querySelector('.barra'), c = getComputedStyle(b); return c.position === 'fixed' && b.getBoundingClientRect().height <= 52 && (c.backdropFilter || c.webkitBackdropFilter).includes('blur') && c.backgroundColor.startsWith('rgba(') && c.backgroundImage.includes('linear-gradient') && c.boxShadow.includes('inset') && b.dataset.tono === 'oscuro'; })()"), "barra fija y fina, de vidrio sobre el escenario (desenfoque, borde de luz arriba y reflejo)");
  revisa(await js("(() => { const m = document.querySelector('.marca').getBoundingClientRect(), d = document.querySelector('.barra-dato'), r = d.getBoundingClientRect(); return m.left < innerWidth / 3 && r.right > innerWidth * 2 / 3 && d.textContent === 'Secundaria'; })()"), "marca a la izquierda y «Secundaria» a la derecha");
  revisa(await js("(() => { const h = document.querySelector('h1'); return h.textContent === 'Biblioteca' && parseFloat(getComputedStyle(h).fontSize) <= 17 && h.getBoundingClientRect().bottom <= document.querySelector('.hero h2').getBoundingClientRect().top; })()"), "«Biblioteca» es una línea chica sobre el título del escenario");

  // 2 · escenario
  revisa(await js("(() => { const h = document.querySelector('.hero'), c = getComputedStyle(h); return c.backgroundImage.includes('rgb(15, 17, 20)') && c.backgroundImage.includes('rgb(26, 29, 34)') && h.getBoundingClientRect().width === innerWidth && getComputedStyle(document.querySelector('.hero-escena'), '::before').backgroundImage.includes('radial-gradient'); })()"), "escenario de ancho completo, carbón (#0F1114 → #1A1D22) con foco de luz");
  revisa(await js("(() => { const h = document.querySelector('.hero h2'), c = getComputedStyle(h), r = h.getBoundingClientRect(); return h.textContent === 'El microscopio' && c.color === 'rgb(255, 255, 255)' && Math.abs((r.left + r.right) / 2 - innerWidth / 2) < 2 && parseFloat(c.fontSize) >= " + (pc ? 96 : 40) + "; })()"), "«El microscopio» enorme, blanco y centrado");
  revisa(await js(`document.querySelector('.hero-frase').textContent === ${JSON.stringify(micro0.frase)} && document.querySelector('.hero-frase').getBoundingClientRect().height < 40`), "una sola frase corta");
  revisa(await js("(() => { const b = document.querySelector('.boton-abrir'), t = document.querySelector('.boton-texto'); const vidrio = e => { const c = getComputedStyle(e); return (c.backdropFilter || c.webkitBackdropFilter).includes('blur') && parseFloat(c.borderRadius) >= 23 && c.boxShadow.includes('inset') && c.backgroundImage.includes('radial-gradient') && c.borderTopWidth === '1px' && c.color === 'rgb(255, 255, 255)' && e.getBoundingClientRect().height >= 44; }; return b.textContent === 'Abrir el microscopio' && t.textContent.trim() === 'Cómo funciona' && !!t.querySelector('svg') && t.getAttribute('href') === '#veras' && vidrio(b) && vidrio(t); })()"), "«Abrir el microscopio» y «Cómo funciona» (con flecha), píldoras de vidrio");
  revisa(await js(`(() => { const d = document.querySelector('.hero-dato'), c = getComputedStyle(d), r = d.getBoundingClientRect(), i = document.querySelector('.hero-escena').getBoundingClientRect(), b = document.querySelector('.hero-botones').getBoundingClientRect(); return [...d.children].map(e => e.textContent).join('|') === ${JSON.stringify(micro0.datos.filter((x) => x.enEscenario).map((x) => [x.valor, x.unidad, x.corto].join("|"))[0])} && (c.backdropFilter || c.webkitBackdropFilter).includes('blur') && c.boxShadow.includes('inset') && c.borderTopLeftRadius === '20px' && r.top >= b.bottom && r.top >= i.top && r.bottom <= i.bottom && r.left >= 16 && r.right <= innerWidth - 16 && c.animationName === 'flota'; })()`), "un dato en tarjeta de vidrio flotando junto al microscopio («4 objetivos · 4× a 100×»)");
  const micro = await js("(() => { const i = document.querySelector('.hero-escena img'), r = i.getBoundingClientRect(), e = Math.min(r.width / i.naturalWidth, r.height / i.naturalHeight); return { alto: i.naturalHeight * e, centro: (r.left + r.right) / 2 - innerWidth / 2, anim: getComputedStyle(i).animationName, dur: getComputedStyle(i).animationDuration }; })()");
  revisa(micro.alto >= 400 && Math.abs(micro.centro) < 2, `microscopio grande y centrado (${Math.round(micro.alto)} px de alto)`);
  revisa(micro.anim === "flota" && parseFloat(micro.dur) >= 4, "el microscopio flota muy lento");
  { const ys = []; for (let i = 0; i < 14; i++) { ys.push(await js("new DOMMatrix(getComputedStyle(document.querySelector('.hero-escena img')).transform).m42")); await w(400); }
    const rango = Math.max(...ys) - Math.min(...ys);
    revisa(rango > 0.3 && Math.max(...ys.map(Math.abs)) <= 3.01, `el vaivén no pasa de 3 px (medido: ${rango.toFixed(1)} px en 5 s)`); }
  if (!pc) {
    const h = await js("document.querySelector('.hero').getBoundingClientRect().height");
    revisa(Math.abs(h - alto) <= 2, `cel: el escenario mide una pantalla (${Math.round(h)} de ${alto} px)`);
    revisa(await js("(() => { const i = document.querySelector('.hero-escena').getBoundingClientRect(), b = document.querySelector('.hero-botones').getBoundingClientRect(); return i.top >= b.bottom - 1 && i.bottom <= innerHeight; })()"), "cel: título, botones y microscopio completos en la primera pantalla");
  } else revisa(await js("(() => { const h = document.querySelector('.hero').getBoundingClientRect(), i = document.querySelector('.hero-escena').getBoundingClientRect(); return h.bottom <= innerHeight + 1 && i.bottom <= innerHeight && i.top >= document.querySelector('.hero-botones').getBoundingClientRect().bottom; })()"), "pc (1280 × 800): el microscopio completo cabe en el escenario, sin bajar");
  await foto(nombre + "-hero", false);

  // 6 · aparición al hacer scroll, una sola vez
  revisa(await js("document.documentElement.classList.contains('anima') && (() => { const e = document.querySelector('#mapa'), c = getComputedStyle(e); return !e.classList.contains('visto') && c.opacity === '0' && new DOMMatrix(c.transform).m42 === 8; })()"), "lo que está abajo espera oculto (opacidad 0, 8 px abajo)");
  await recorrer();
  revisa(await js("[...document.querySelectorAll('[data-aparece]')].filter(e => e.checkVisibility()).every(e => e.classList.contains('visto') && getComputedStyle(e).opacity === '1' && getComputedStyle(e).transform === 'none')"), "al hacer scroll todo aparece (fade + 8 px)");
  const tonoArriba = await js("document.querySelector('.barra').dataset.tono");
  await irA("#mapa-t");
  revisa(tonoArriba === "oscuro" && await js("document.querySelector('.barra').dataset.tono === 'claro' && [...document.querySelectorAll('[data-aparece]')].filter(e => e.checkVisibility()).every(e => e.classList.contains('visto'))"), "lo ya visto no se vuelve a ocultar; la barra pasa a clara fuera del escenario");
  await js("scrollTo(0, 0)"); await w(300);

  // tipografía, color y fondo (v3)
  revisa(await js("getComputedStyle(document.body).backgroundColor === 'rgb(255, 255, 255)' && getComputedStyle(document.body).backgroundImage === 'none' && getComputedStyle(document.body).color === 'rgb(17, 19, 24)'"), "página blanca lisa y tinta #111318");
  revisa(await js("(() => { const g = 'rgb(168, 50, 62)'; return ![...document.querySelectorAll('body *')].some(e => { const c = getComputedStyle(e); return c.color === g || c.backgroundColor === g || c.borderTopColor === g; }); })()"), "sin grana en la página");
  const usadas = await js("[...new Set([...document.querySelectorAll('body, body *')].map(e => getComputedStyle(e).fontFamily.split(',')[0].replace(/\"/g, '').trim()))]");
  revisa(usadas.every((u) => u === "Unbounded" || u === "Hanken Grotesk") && await js("document.fonts.check('40px Unbounded') && document.fonts.check('16px \"Hanken Grotesk\"') && [...document.fonts].every(f => ['Unbounded', 'Hanken Grotesk'].includes(f.family.replace(/\"/g, '')))"),
    "solo Unbounded y Hanken Grotesk, cargadas y locales" + (usadas.every((u) => u === "Unbounded" || u === "Hanken Grotesk") ? "" : " · se encontró: " + usadas.join(", ")));
  revisa(!usadas.some((u) => ["Fraunces", "Instrument", "Inter", "Playfair", "DM Sans", "DM Serif", "Space Grotesk", "Geist", "Bricolage"].some((x) => u.startsWith(x))), "ninguna fuente prohibida");
  revisa(await js("['.hero h2', '#veras-t', '#mapa-t', '.dato-valor', '.hero-dato-valor', '.marca'].every(s => getComputedStyle(document.querySelector(s)).fontFamily.includes('Unbounded')) && ['.hero h2', '#veras-t', '#mapa-t', '.dato-valor'].every(s => { const c = getComputedStyle(document.querySelector(s)); return Math.abs(parseFloat(c.letterSpacing) / parseFloat(c.fontSize) + 0.06) < 0.002 && c.fontWeight === '600'; }) && ['h1', '.hero-frase', '.boton-abrir', '.boton-texto', '.veras-desc', '.dato-texto', '.pieza-nombre', '.pieza-estado', 'figcaption', '.ficha-f', '#buscar', '#fuente'].every(s => getComputedStyle(document.querySelector(s)).fontFamily.includes('Hanken Grotesk')) && parseFloat(getComputedStyle(document.querySelector('.marca')).fontSize) <= 14"),
    "títulos, cifras y marca en Unbounded (interletra −0.06 em, peso 600); lo demás en Hanken Grotesk");
  revisa(await js(UNA_LINEA([".hero h2", "#veras-t", "#mapa-t", ".marca", "h1"])), "ningún título en Unbounded se corta ni se parte en dos renglones");
  revisa(await js("[...document.querySelectorAll('main *, header *')].filter(e => e.children.length === 0 && e.textContent.trim() && getComputedStyle(e).textTransform === 'uppercase').length") === 0, "sin etiquetas en mayúsculas");
  revisa(await js(`document.title === "Biblioteca · ${cat.marca}" && document.querySelector(".marca").textContent.trim() === "${cat.marca}" && document.querySelector(".marca").getAttribute("aria-label") === "${cat.marca}, inicio"`),
    "la marca del catálogo llega al título, la barra y su etiqueta");

  // 3 y 4 · «Lo que verás»
  revisa(await js("(() => { const o = document.querySelector('.veras .ocular'), r = o.getBoundingClientRect(), i = o.querySelector('img'); return getComputedStyle(o).borderRadius === '50%' && Math.abs(r.width - r.height) < 1 && r.width >= " + (pc ? 400 : 300) + " && i.naturalWidth > 0 && i.getAttribute('src').endsWith('cebolla-10x.webp'); })()"), "la foto de células de cebolla, grande y en círculo");
  revisa(await js(`(() => { const f = document.querySelector('.veras-figura figcaption'); return f.textContent.includes(${JSON.stringify(micro0.vista.pie)}) && f.querySelector('.credito').textContent.includes('CC0') && !!f.querySelector('.credito a[href*="wikimedia"]'); })()`), "con su pie y su crédito");
  revisa(await js(`JSON.stringify([...document.querySelectorAll('.dato')].map(d => [d.querySelector('.dato-valor').textContent, d.querySelector('.dato-unidad').textContent])) === ${JSON.stringify(JSON.stringify(micro0.datos.map((d) => [d.valor, d.unidad])))} && document.querySelector('.veras-desc').textContent === ${JSON.stringify(micro0.descripcion)}`), "tres datos de la demo junto a la foto, y la descripción");
  if (pc) revisa(await js("(() => { const f = document.querySelector('.veras-figura').getBoundingClientRect(), t = document.querySelector('.veras-texto').getBoundingClientRect(); return f.right <= t.left && f.top < t.bottom && t.top < f.bottom; })()"), "pc: la foto a un lado y los datos al otro");
  revisa(await js("(() => { const n = document.querySelector('.nota-sep'), c = getComputedStyle(n); return n.textContent.includes('«Importancia del microscopio para el conocimiento de la unidad y la diversidad de los seres vivos» (p. 65)') && parseFloat(c.fontSize) <= 14 && n.getBoundingClientRect().top >= document.querySelector('.veras-rejilla').getBoundingClientRect().bottom && !document.querySelector('.hero').textContent.includes('SEP'); })()"), "la frase SEP, como nota chica bajo la sección");

  revisa(await js("!document.querySelector('[data-grupo-filtro=materia]').hidden && document.querySelector('[data-grupo-filtro=grado]').hidden && document.querySelector('[data-grupo-filtro=tipo]').hidden && !!document.querySelector('.ficha-f[data-grupo=grado]')"),
    "solo se ven búsqueda y Materia (Grado y Tipo ocultos, pero en el código)");
  const malos = await js(ENCIMADO);
  revisa(malos.length === 0, "nada encimado, cortado ni desbordado" + (malos.length ? ": " + [...new Set(malos)].slice(0, 6).join(" | ") : ""));
  revisa(await js("[...document.images].every(i => i.naturalWidth > 0)"), "las imágenes cargan");
  revisa(await js("document.querySelector('.boton-abrir').getAttribute('href') === '../../plantilla/interactivos/microscopio-demo/'"), "«Abrir» va directo a la demo");
  const r = await fetch(await js("document.querySelector('.boton-abrir').href"));
  revisa(r.ok, "la ruta del microscopio existe");

  // 5 · tarjetas
  revisa(await js("document.querySelectorAll('.pieza').length === 8 && new Set([...document.querySelectorAll('.pieza-li')].map(e => e.dataset.m)).size === 3"), "8 tarjetas de 3 materias");
  revisa(await js("[...document.querySelectorAll('.pieza')].every(p => { const c = getComputedStyle(p); return c.borderTopLeftRadius === '20px' && c.borderTopWidth === '1px' && c.borderTopStyle === 'solid'; })"), "tarjetas con esquinas de 20 px y borde de 1 px");
  revisa(await js("[...document.querySelectorAll('.pieza-li')].every(li => { const i = li.querySelector('.pieza-icono img'), r = i.getBoundingClientRect(); return i.complete && i.naturalWidth > 0 && Math.round(r.width) === 72 && Math.round(r.height) === 72 && i.getAttribute('src').startsWith('iconos/') && i.getAttribute('src').endsWith('.svg') && !li.querySelector('.pieza-icono svg'); }) && new Set([...document.querySelectorAll('.pieza-icono img')].map(i => i.getAttribute('src'))).size === 8"), "cada tarjeta lleva su ilustración propia a 72 px (archivo SVG aparte)");
  revisa(await js("(() => { const f = getComputedStyle(document.querySelector('#mapa'), '::before').backgroundImage; return (f.match(/radial-gradient/g) || []).length >= 6 && ['47, 125, 98', '61, 126, 166', '185, 121, 26'].every(c => f.includes(c)) && [...document.querySelectorAll('.pieza')].every(p => { const c = getComputedStyle(p); return (c.backdropFilter || c.webkitBackdropFilter).includes('blur') && c.boxShadow.includes('inset') && c.backgroundImage.includes('rgba(255, 255, 255, 0.52)'); }); })()"), "manchas suaves de jade, azul y ocre detrás de la cuadrícula; tarjetas de vidrio claro");
  { // contraste AA del texto de las tarjetas en el peor caso: la mancha más intensa, saturada por el vidrio, bajo la parte más transparente de la tarjeta
    const peor = await js("(() => { const lum = c => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); }; const num = s => s.match(/[\\d.]+/g).map(Number); const sobre = (c, a, f) => c.map((v, i) => v * a + f[i] * (1 - a)); const s = 1.6, sat = ([r, g, b]) => [(0.213 + 0.787 * s) * r + (0.715 - 0.715 * s) * g + (0.072 - 0.072 * s) * b, (0.213 - 0.213 * s) * r + (0.715 + 0.285 * s) * g + (0.072 - 0.072 * s) * b, (0.213 - 0.213 * s) * r + (0.715 - 0.715 * s) * g + (0.072 + 0.928 * s) * b].map(v => Math.max(0, Math.min(255, v))); const manchas = [...getComputedStyle(document.querySelector('#mapa'), '::before').backgroundImage.matchAll(/rgba\\(([^)]+)\\)/g)].map(m => num(m[1])).filter(m => m[3] > 0); const fondos = manchas.map(m => sobre([255, 255, 255], 0.52, sat(sobre(m.slice(0, 3), m[3], [255, 255, 255])))); let min = 99, quien = ''; for (const e of document.querySelectorAll('.pieza-nombre, .pieza-desc, .pieza-estado, .pieza-materia, .pieza-sep, .pieza-meta, .pieza-mas .sep, .pieza-mas .sep-pagina')) { const t = num(getComputedStyle(e).color).slice(0, 3); for (let f of fondos) { if (e.classList.contains('pieza-estado')) f = sobre([17, 19, 24], 0.06, f); const a = lum(t), b = lum(f), k = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); if (k < min) { min = k; quien = e.className; } } } return { min, quien, n: fondos.length }; })()");
    revisa(peor.n >= 6 && peor.min >= 4.5, `texto de las tarjetas con contraste AA sobre el vidrio (peor caso ${peor.min.toFixed(1)} : 1, en .${peor.quien})`); }
  revisa(await js("[...document.querySelectorAll('.pieza')].every(p => !p.open && p.querySelector('.pieza-estado').textContent === 'Próximamente' && (t => t.startsWith('SEP · p. ') && Number(t.slice(9)) > 0)(p.querySelector('.pieza-sep').textContent.trim()) && p.querySelector('.pieza-desc').textContent.length > 10 && !p.querySelector('.pieza-mas .sep').checkVisibility())"),
    "cada tarjeta: «Próximamente», descripción y «SEP · p. NN»; el texto oficial plegado");
  revisa(await js("![...document.querySelectorAll('.pieza')].some(p => p.closest('a') || p.querySelector('a, button'))"), "«próximamente» no abre (sin enlaces ni botones)");
  if (pc) {
    revisa(await js("(() => { const f = {}; for (const e of document.querySelectorAll('.pieza-li')) { const r = e.getBoundingClientRect(); (f[Math.round(r.top)] ||= []).push(r); } const m = document.querySelector('#mapa').getBoundingClientRect(); const fs = Object.values(f); return fs.length === 3 && fs.map(x => x.length).join() === '2,3,3' && fs.every(x => Math.abs(x[0].left - m.left) < 1 && Math.abs(x[x.length - 1].right - m.right) < 1); })()"), "pc: cuadrícula sin huecos (2 anchas de Biología, 3 de Física, 3 de Química)");
    await irA(".pieza", 200);
    const p0 = await js("(() => { const r = document.querySelector('.pieza').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + 30 }; })()");
    await cdp("Input.dispatchMouseEvent", { type: "mouseMoved", x: p0.x, y: p0.y }); await w(400);
    revisa(await js("(() => { const c = getComputedStyle(document.querySelector('.pieza')); return new DOMMatrix(c.transform).m42 === -2 && c.boxShadow !== 'none'; })()"), "al pasar el mouse la tarjeta sube 2 px con sombra");
    await cdp("Input.dispatchMouseEvent", { type: "mouseMoved", x: 4, y: 400 }); await w(300);
  } else revisa(await js("new Set([...document.querySelectorAll('.pieza-li')].map(e => Math.round(e.getBoundingClientRect().left))).size") === 1, "cel: tarjetas en una columna");
  revisa(await js("(() => { const i = getComputedStyle(document.querySelector('#buscar')), f = getComputedStyle(document.querySelector('.ficha-f')); return parseFloat(i.borderRadius) >= 24 && parseFloat(f.borderRadius) >= 20 && document.querySelector('.ficha-f').getBoundingClientRect().height >= 44; })()"), "buscador y filtros en píldoras");
  revisa(await js("document.querySelector('#fuente').textContent.includes('Programa Sintético de la Fase 6') && !!document.querySelector('#fuente a[href*=\"sep.gob.mx\"]')"), "pie con la cita de la SEP");

  await js("scrollTo(0, 0)"); await w(300);
  await foto(nombre);
  await irA("#veras", pc ? -40 : 30); await foto(nombre + "-ocular", false);
  await irA("#mapa-t", 80); await foto(nombre + "-tarjetas", false);
  { // una tarjeta de cerca (al doble), con algo de las manchas alrededor
    await irA(".pieza-li:nth-child(3)", 140);
    const c = await js("(() => { const r = document.querySelector('.pieza-li:nth-child(3)').getBoundingClientRect(); return { x: Math.max(0, r.left - 20), y: r.top + scrollY - 20, width: Math.min(innerWidth, r.width + 40), height: r.height + 40 }; })()");
    const f = await cdp("Page.captureScreenshot", { format: "webp", quality: 92, captureBeyondViewport: true, clip: { ...c, scale: pc ? 2 : 1 } });
    writeFileSync(join(SALIDA, nombre + "-tarjeta.webp"), Buffer.from(f.result.data, "base64")); }

  // tocar una tarjeta despliega el texto oficial (y otra vez lo pliega)
  await js("document.querySelector('.pieza summary').scrollIntoView({ block: 'center', behavior: 'instant' })"); await w(200);
  const pt = await js("(() => { const r = document.querySelector('.pieza summary').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()");
  const toca = async () => { for (const type of ["mousePressed", "mouseReleased"]) await cdp("Input.dispatchMouseEvent", { type, x: pt.x, y: pt.y, button: "left", clickCount: 1 }); await w(300); };
  await toca();
  revisa(await js("document.querySelector('.pieza').open && document.querySelector('.pieza .sep').textContent.includes('Importancia del microscopio') && document.querySelector('.pieza .sep').checkVisibility()"),
    "al tocar la tarjeta se despliega el texto oficial");
  await cdp("Input.dispatchMouseEvent", { type: "mouseMoved", x: 4, y: 4 }); await w(300);
  const malos2 = await js(ENCIMADO);
  revisa(malos2.length === 0, "desplegada: nada encimado" + (malos2.length ? ": " + [...new Set(malos2)].slice(0, 4).join(" | ") : ""));
  await foto(nombre + "-desplegada", false);
  await toca();
  revisa(await js("!document.querySelector('.pieza').open"), "al tocar otra vez se pliega");

  // filtros y búsqueda
  await js(`document.querySelector('.ficha-f[data-grupo="materia"][data-valor="Química"]').click()`);
  revisa(await js("document.querySelectorAll('.pieza').length === 3 && [...document.querySelectorAll('.pieza-li')].every(e => e.dataset.m === 'quimica')"), "filtro de materia (Química: 3)");
  await js(`document.querySelector('.ficha-f[data-grupo="materia"][data-valor=""]').click(); document.querySelector('.ficha-f[data-grupo="grado"][data-valor="2"]').click()`);
  revisa(await js("document.querySelectorAll('.pieza').length") === 3, "filtro de grado (2.°: 3)");
  await js(`document.querySelector('.ficha-f[data-grupo="grado"][data-valor=""]').click(); document.querySelector('.ficha-f[data-grupo="tipo"][data-valor="herramienta"]').click()`);
  revisa(await js("document.querySelectorAll('.pieza').length") === 2, "filtro de tipo (herramientas: 2)");
  revisa(await js("!document.querySelector('.ficha-f[data-valor=\"reto\"]')"), "sin filtros de tipos que no existen");
  await js(`document.querySelector('.ficha-f[data-grupo="tipo"][data-valor=""]').click(); { const b = document.querySelector('#buscar'); b.value = 'MEDIDAS fisica'; b.dispatchEvent(new Event('input')); }`);
  revisa(await js("document.querySelectorAll('.pieza').length") === 2, "búsqueda por contenido SEP, sin acentos ni mayúsculas");
  await js(`{ const b = document.querySelector('#buscar'); b.value = 'calor'; b.dispatchEvent(new Event('input')); }`);
  revisa(await js("[...document.querySelectorAll('.pieza-nombre')].map(e => e.textContent).join()") === "Mechero de Bunsen", "búsqueda «calor» → mechero");
  await js(`{ const b = document.querySelector('#buscar'); b.value = 'zzz'; b.dispatchEvent(new Event('input')); }`);
  revisa(await js("!document.querySelector('#vacio').hidden && !!document.querySelector('.hero h2')"), "sin resultados: aviso, y el escenario sigue");
  await js("document.querySelector('#limpiar').click()");
  revisa(await js("document.querySelectorAll('.pieza').length") === 8, "«Quitar filtros» regresa todo");
}

// prefers-reduced-motion: nada flota ni se oculta
console.log("movimiento reducido (cel)");
await cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
await abrir(412, 915, 2, true);
revisa(await js("getComputedStyle(document.querySelector('.hero-escena img')).animationName === 'none' && !document.documentElement.classList.contains('anima') && [...document.querySelectorAll('[data-aparece]')].every(e => getComputedStyle(e).opacity === '1') && getComputedStyle(document.documentElement).scrollBehavior === 'auto'"), "sin vaivén, sin aparición y sin scroll suave");
await cdp("Emulation.setEmulatedMedia", { features: [] });

// carga en cel: red 4G rápida (9 Mbps, 165 ms) y procesador 4× más lento, sin caché
console.log("carga (cel, 4G rápida, CPU ×4, sin caché)");
await cdp("Emulation.setDeviceMetricsOverride", { width: 412, height: 915, deviceScaleFactor: 2, mobile: true });
await cdp("Network.setCacheDisabled", { cacheDisabled: true });
await cdp("Network.emulateNetworkConditions", { offline: false, latency: 165, downloadThroughput: 9e6 / 8, uploadThroughput: 1.5e6 / 8 });
await cdp("Emulation.setCPUThrottlingRate", { rate: 4 });
const tiempos = [];
for (let i = 0; i < 3; i++) {
  await cdp("Page.navigate", { url: "about:blank" }); await w(200);
  await cdp("Page.navigate", { url: URL_ });
  await espera("!!document.querySelector('.hero-escena img') && document.querySelector('.hero-escena img').complete && document.fonts.status === 'loaded' && performance.getEntriesByType('navigation')[0].loadEventEnd > 0");
  await w(1200);
  tiempos.push(await js("new Promise(r => { let lcp = 0; new PerformanceObserver(l => { for (const e of l.getEntries()) lcp = Math.max(lcp, e.startTime); }).observe({ type: 'largest-contentful-paint', buffered: true }); setTimeout(() => { const n = performance.getEntriesByType('navigation')[0]; r({ lcp: Math.round(lcp), carga: Math.round(n.loadEventEnd), kb: Math.round(performance.getEntriesByType('resource').reduce((s, e) => s + e.transferSize, n.transferSize) / 1024) }); }, 300); })"));
}
await cdp("Emulation.setCPUThrottlingRate", { rate: 1 });
await cdp("Network.emulateNetworkConditions", { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
await cdp("Network.setCacheDisabled", { cacheDisabled: false });
{ const peor = { lcp: Math.max(...tiempos.map((t) => t.lcp)), carga: Math.max(...tiempos.map((t) => t.carga)) };
  revisa(peor.lcp > 0 && peor.lcp < 2500 && peor.carga < 2500, `carga en cel < 2.5 s, con vidrio (peor de 3: lo más grande pintado a los ${(peor.lcp / 1000).toFixed(2)} s, carga completa a los ${(peor.carga / 1000).toFixed(2)} s; ${tiempos[0].kb} KB al abrir)`); }

// los respaldos siguen funcionando
console.log("respaldos");
await cdp("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
await cdp("Emulation.setTouchEmulationEnabled", { enabled: false });
await cdp("Page.navigate", { url: URL_ + "respaldo-v3/" });
await espera("!!document.querySelector('.destacada') && document.querySelectorAll('.pieza').length === 8 && document.fonts.status === 'loaded' && [...document.images].every(i => i.complete)");
revisa(await js("!!document.querySelector('.destacada') && document.querySelectorAll('.pieza').length === 8 && getComputedStyle(document.body).backgroundColor === 'rgb(255, 255, 255)' && getComputedStyle(document.querySelector('.boton-abrir')).backgroundColor === 'rgb(168, 50, 62)' && getComputedStyle(document.querySelector('h1')).fontFamily.includes('Unbounded') && document.fonts.check('40px Unbounded') && [...document.images].every(i => i.complete && i.naturalWidth > 0)"), "respaldo-v3/ (b7c3a64) carga con su estilo");
await cdp("Page.navigate", { url: URL_ + "respaldo-oscuro/" });
await espera("!!document.querySelector('.destacada') && document.querySelectorAll('.pieza').length === 8 && [...document.images].every(i => i.complete)");
await cdp("Page.navigate", { url: URL_ + "respaldo-producto/" });
await espera("!!document.querySelector('.hero-escena img') && document.querySelectorAll('.pieza').length === 8 && document.fonts.status === 'loaded' && document.querySelector('.hero-escena img').complete");
revisa(await js("document.querySelector('.hero h2').textContent === 'El microscopio' && document.querySelectorAll('.pieza').length === 8 && getComputedStyle(document.querySelector('.boton-abrir')).backgroundColor === 'rgb(255, 255, 255)' && !document.querySelector('.hero-dato') && document.querySelector('.hero-escena img').naturalWidth > 0 && document.fonts.check('40px Unbounded')"), "respaldo-producto/ (0b60b81) carga con su estilo");
await cdp("Page.navigate", { url: URL_ + "respaldo-oscuro/" });
await espera("!!document.querySelector('.destacada') && document.querySelectorAll('.pieza').length === 8 && [...document.images].every(i => i.complete)");
revisa(await js("!!document.querySelector('.destacada') && document.querySelectorAll('.pieza').length === 8 && getComputedStyle(document.body).backgroundColor === 'rgb(20, 22, 27)' && [...document.images].every(i => i.complete && i.naturalWidth > 0)"), "respaldo-oscuro/ carga con su estilo");
revisa(consola.length === 0, "consola y red sin errores" + (consola.length ? ": " + [...new Set(consola)].slice(0, 8).join(" | ") : ""));
console.log(fallas.length ? `\n${fallas.length} falla(s)` : "\nTodo bien", "· capturas en", SALIDA);
ch.kill(); srv.close(); process.exit(fallas.length ? 1 : 0);
