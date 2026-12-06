// captura.mjs — Prueba completa de la Biblioteca en Chrome sin ventana (CDP, sin dependencias; Node ≥ 22).
// Carril B: puerto 8002 (Chrome en PUERTO + 1336). Sirve la raíz del repo, revisa el catálogo y la página en PC (1280)
// y cel (412), comprueba que los respaldos sigan cargando y guarda las capturas en plantilla/biblioteca/capturas/ (o en la carpeta que se le pase).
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
revisa(cat.piezas.find((p) => p.id === "mechero")?.sep.pagina === 71 && /^Las reacciones químicas: .*absorción o desprendimiento de energía en forma de calor.$/.test(cat.piezas.find((p) => p.id === "mechero").sep.contenido),
  "mechero: reacciones químicas con calor (p. 71)");
revisa(typeof cat.marca === "string" && cat.marca.length > 0, "la marca está en el catálogo");
{ // la marca sale de un solo lugar: no aparece escrita en la página, el JS ni el CSS
  const marca = cat.marca, en = ["index.html", "biblioteca.js", "biblioteca.css"].filter((f) => readFileSync(join(AQUI, "..", f), "utf8").includes(marca));
  revisa(en.length === 0, "la marca no está repetida en otros archivos" + (en.length ? ": " + en.join(", ") : ""));
}
revisa(JSON.stringify(cat.filtrosVisibles) === '["materia"]', "filtros visibles: solo Materia");
{ // la página ya no trae Fraunces, Instrument Sans, grano ni greca
  const todo = ["index.html", "biblioteca.js", "biblioteca.css"].map((f) => readFileSync(join(AQUI, "..", f), "utf8")).join(" ");
  revisa(!/Fraunces|Instrument Sans|instrument-sans|grano.svg|greca/i.test(todo), "sin Fraunces, Instrument Sans, grano ni greca en los archivos de la página");
}
const micro0 = cat.piezas.find((p) => p.id === "microscopio");
{ // los tres datos del microscopio son los de la demo (se cuentan en su código)
  const DEMO = join(REPO, "plantilla", "interactivos", "microscopio-demo");
  const demo = readFileSync(join(DEMO, "demo.js"), "utf8"), celulas = readFileSync(join(DEMO, "celulas.js"), "utf8");
  const tramo = (s, ini, fin) => { const a = s.indexOf(ini); return s.slice(a, s.indexOf(fin, a)); };
  const pasos = [...tramo(demo, "const PASOS = [", "\n];").matchAll(/titulo: "/g)].length;
  const objetivos = [...tramo(demo, "const OBJ = [", "\n];").matchAll(/aum: (\d+)/g)].length;
  const muestras = [...tramo(celulas, "export const MUESTRAS = {", "\n};").matchAll(/^ {2}[a-z]+: \{/gm)].length;
  const d = micro0.datos || [];
  revisa(d.map((x) => x.valor + " " + x.unidad).join(" · ") === `${pasos} pasos de guía · ${objetivos} objetivos · ${muestras} laminillas`,
    `datos reales de la demo: ${pasos} pasos de guía · ${objetivos} objetivos · ${muestras} laminillas`);
}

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
  await cdp("Page.navigate", { url: URL_ });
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
  const grupos = [[".destacada-texto", "h2, .destacada-desc, .destacada-datos, .destacada-sep, .boton-abrir"], [".destacada-datos", "li"], [".destacada", ".destacada-figuras, .destacada-texto"],
    [".destacada-figuras", ".fig"], [".fig-modelo", "img, figcaption"], [".fig-vista", ".ocular, figcaption"],
    [".pieza summary", ".pieza-icono, .pieza-nombre, .pieza-sep, .pieza-desc"], [".pieza-mas", ".pieza-meta, .sep"],
    [".ruta-cabeza", ".ruta-num, h3, .ruta-grado"], [".cabecera", ".marca, .cabecera-dato"], [".marca", ".marca-glifo, [data-marca]"], [".intro", "h1, .intro-texto, .intro-nota"], [".pie", ".pie-hecho, #fuente"]];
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
  revisa(await js("!document.querySelector('.tema-sel') && getComputedStyle(document.body).backgroundColor === 'rgb(255, 255, 255)' && getComputedStyle(document.body).backgroundImage === 'none' && getComputedStyle(document.documentElement).backgroundColor === 'rgb(255, 255, 255)' && getComputedStyle(document.body).color === 'rgb(17, 19, 24)'"), "fondo blanco liso (sin crema ni grano) y tinta #111318");
  revisa(await js("(() => { const g = 'rgb(168, 50, 62)'; return [...document.querySelectorAll('body *')].filter(e => { const c = getComputedStyle(e); return c.color === g || c.backgroundColor === g || c.borderTopColor === g; }).every(e => e.classList.contains('boton-abrir')) && getComputedStyle(document.querySelector('.boton-abrir')).backgroundColor === g && !document.querySelector('.boton-abrir svg'); })()"), "la grana, solo en el botón (sin flecha), la franja de arriba y el punto del glifo");
  const usadas = await js("[...new Set([...document.querySelectorAll('body, body *')].map(e => getComputedStyle(e).fontFamily.split(',')[0].replace(/\"/g, '').trim()))]");
  revisa(usadas.every((u) => u === "Unbounded" || u === "Hanken Grotesk") && await js("document.fonts.check('40px Unbounded') && document.fonts.check('16px \"Hanken Grotesk\"') && [...document.fonts].every(f => ['Unbounded', 'Hanken Grotesk'].includes(f.family.replace(/\"/g, '')))"),
    "solo Unbounded y Hanken Grotesk, cargadas y locales" + (usadas.every((u) => u === "Unbounded" || u === "Hanken Grotesk") ? "" : " · se encontró: " + usadas.join(", ")));
  revisa(!usadas.some((u) => ["Fraunces", "Instrument", "Inter", "Playfair", "DM Sans", "DM Serif", "Space Grotesk", "Geist", "Bricolage"].some((x) => u.startsWith(x))), "ninguna fuente prohibida");
  revisa(await js("['h1', '.destacada h2', '#mapa-t', '.ruta-num', '.marca'].every(s => getComputedStyle(document.querySelector(s)).fontFamily.includes('Unbounded')) && ['h1', '.destacada h2', '#mapa-t', '.ruta-num'].every(s => { const c = getComputedStyle(document.querySelector(s)); return Math.abs(parseFloat(c.letterSpacing) / parseFloat(c.fontSize) + 0.06) < 0.002 && c.fontWeight === '600'; }) && ['.destacada-desc', '.pieza-nombre', '.ruta-cabeza h3', 'figcaption', '.ficha-f', '#buscar', '.boton-abrir', '#fuente'].every(s => getComputedStyle(document.querySelector(s)).fontFamily.includes('Hanken Grotesk'))"),
    "títulos, números de materia y marca en Unbounded (interletra −0.06 em); lo demás en Hanken Grotesk");
  revisa(await js(`JSON.stringify(['h1', '.destacada h2', '#mapa-t'].map(s => Math.round(parseFloat(getComputedStyle(document.querySelector(s)).fontSize)))) === "${nombre === "pc" ? "[81,37,40]" : "[43,32,27]"}" && parseFloat(getComputedStyle(document.querySelector('.marca')).fontSize) <= 14`), "escala de títulos de la v3; marca chica");
  revisa(await js("['h1', '.destacada h2', '#mapa-t', '.marca'].every(s => { const e = document.querySelector(s), c = getComputedStyle(e), r = document.createRange(); r.selectNodeContents(e); const b = r.getBoundingClientRect(); return b.height <= parseFloat(c.fontSize) * 1.7 && b.left >= 0 && b.right <= innerWidth - 16; })"),"ningún título en Unbounded se corta ni se parte en dos renglones");
  // toque mexicano sutil: glifo, nota de náhuatl, franja grana y «Hecho en México»
  revisa(await js("(() => { const g = document.querySelector('.marca-glifo'), r = g.getBoundingClientRect(), n = document.querySelector('.marca [data-marca]').getBoundingClientRect(), l = document.querySelector('link[rel=icon]'); return g.complete && g.naturalWidth > 0 && g.getAttribute('src') === 'glifo.svg' && Math.round(r.width) === 22 && r.right <= n.left && Math.abs((r.top + r.bottom) / 2 - (n.top + n.bottom) / 2) <= 2 && l.getAttribute('href') === 'glifo.svg' && !document.documentElement.innerHTML.includes('codice-vivo-icono'); })()"), "glifo junto al nombre y como ícono de la pestaña (ya no el de Códice Vivo)");
  revisa(await js(`(() => { const n = document.querySelector('.intro-nota'), t = document.querySelector('.intro-texto'); return n.textContent === "${cat.marca}: libro, en náhuatl." && parseFloat(getComputedStyle(n).fontSize) <= 14 && n.getBoundingClientRect().top >= t.getBoundingClientRect().bottom && n.getBoundingClientRect().height < 24; })()`), "bajo la intro, en chico: «Amoxtli: libro, en náhuatl.»");
  revisa(await js("(() => { const c = getComputedStyle(document.documentElement), a = parseFloat(c.borderTopWidth); return a >= 3 && a <= 4 && c.borderTopColor === 'rgb(168, 50, 62)' && c.borderTopStyle === 'solid' && document.querySelector('.cabecera').getBoundingClientRect().top >= a; })()"), "franja grana de 3–4 px en el borde superior");
  revisa(await js("(() => { const h = document.querySelector('.pie-hecho'), f = document.querySelector('#fuente'); return h.textContent === 'Hecho en México' && h.getBoundingClientRect().bottom <= f.getBoundingClientRect().top && h.closest('footer') === f.closest('footer'); })()"), "en el pie, «Hecho en México» antes del crédito SEP");
  { // encabezado de cerca (al doble en PC)
    const alto = await js("Math.ceil(document.querySelector('.intro').getBoundingClientRect().bottom + scrollY)");
    const f = await cdp("Page.captureScreenshot", { format: "webp", quality: 92, captureBeyondViewport: true, clip: { x: 0, y: 0, width: Math.min(ancho, 760), height: alto, scale: nombre === "pc" ? 2 : 1 } });
    writeFileSync(join(SALIDA, nombre + "-encabezado.webp"), Buffer.from(f.result.data, "base64")); }
  const altoMicro = await js("document.querySelector('.fig-modelo img').getBoundingClientRect().height");
  revisa(Math.abs(altoMicro - (nombre === "pc" ? 600 : 360)) <= 12, `microscopio al tamaño de la v3 (${Math.round(altoMicro)} px)`);
  if (nombre === "pc") {
    const g = await js("(() => { const i = document.querySelector('.intro-nota').getBoundingClientRect(), m = document.querySelector('.fig-modelo img').getBoundingClientRect(), t = document.querySelector('.destacada-texto').getBoundingClientRect(); return { hueco: m.top - i.bottom, arriba: m.top, centro: (t.top + t.bottom) / 2 - (m.top + m.bottom) / 2, alto: t.height }; })()");
    revisa(g.hueco <= 48 && g.arriba < 800 * 0.45, `pc 1280 × 800: menos aire bajo la intro (${Math.round(g.hueco)} px) y el microscopio asoma en la primera pantalla (empieza a los ${Math.round(g.arriba)} px)`);
    revisa(Math.abs(g.centro) <= 4, `pc: el texto del microscopio, centrado con el dibujo (diferencia ${g.centro.toFixed(1)} px)`);
  }
  revisa(await js("(() => { const o = document.querySelector('.ocular'), c = getComputedStyle(o), a = getComputedStyle(o, '::after'); return parseFloat(c.borderTopWidth) >= 5 && c.borderTopColor === 'rgb(17, 19, 24)' && c.borderRadius === '50%' && a.boxShadow.includes('inset') && o.getBoundingClientRect().width >= " + (nombre === "pc" ? 210 : 100) + "; })()"), "la foto de células más grande, con aro de ocular");
  revisa(await js(`(() => { const f = document.querySelector('.destacada-datos'), d = document.querySelector('.destacada-desc'), b = document.querySelector('.boton-abrir'); return !!f && [...f.children].map(e => e.textContent).join(' · ') === ${JSON.stringify(micro0.datos.map((x) => x.valor + " " + x.unidad).join(" · "))} && parseFloat(getComputedStyle(f).fontSize) <= 14 && f.getBoundingClientRect().top >= d.getBoundingClientRect().bottom && f.getBoundingClientRect().bottom <= b.getBoundingClientRect().top; })()`), "bajo el texto del microscopio, en chico: 12 pasos de guía · 4 objetivos · 5 laminillas");
  revisa(await js("[...document.querySelectorAll('main *, header *')].filter(e => e.children.length === 0 && e.textContent.trim() && getComputedStyle(e).textTransform === 'uppercase').length") === 0, "sin etiquetas en mayúsculas");
  revisa(await js("!document.querySelector('.greca, .destacada .sep, .estado-listo') && [...document.querySelectorAll('body, body *')].every(e => !/grano|greca/.test(getComputedStyle(e).backgroundImage + getComputedStyle(e).maskImage))"), "sin greca ni grano; sin fila de metadatos ni bloque con línea");
  revisa(await js("[...document.querySelectorAll('.fig-num')].map(e => e.textContent).join() === 'Fig. 1,Fig. 2' && /CC0/.test(document.querySelector('.fig-vista .credito').textContent) && document.querySelector('.fig-vista img').naturalWidth > 0"),
    "Fig. 1 y Fig. 2 con pie de foto y crédito de la foto real");

  revisa(await js(`document.title === "Biblioteca · ${cat.marca}" && document.querySelector(".marca").textContent.trim() === "${cat.marca}" && document.querySelector(".marca").getAttribute("aria-label") === "${cat.marca}, inicio"`),
    "la marca del catálogo llega al título, la cabecera y su etiqueta");
  revisa(await js("!document.querySelector('[data-grupo-filtro=materia]').hidden && document.querySelector('[data-grupo-filtro=grado]').hidden && document.querySelector('[data-grupo-filtro=tipo]').hidden && !!document.querySelector('.ficha-f[data-grupo=grado]')"),
    "solo se ven búsqueda y Materia (Grado y Tipo ocultos, pero en el código)");
  const malos = await js(ENCIMADO);
  revisa(malos.length === 0, "nada encimado, cortado ni desbordado" + (malos.length ? ": " + [...new Set(malos)].slice(0, 6).join(" | ") : ""));
  revisa(await js("[...document.images].every(i => i.naturalWidth > 0)"), "las imágenes cargan");
  revisa(await js("document.querySelector('.destacada h2')?.textContent === 'El microscopio' && document.querySelector('.destacada').getBoundingClientRect().top < innerHeight * 0.75"),
    "el microscopio destacado arriba (visible al abrir)");
  revisa(await js("document.querySelector('.boton-abrir').getAttribute('href') === '../../plantilla/interactivos/microscopio-demo/'"), "«Abrir» va directo a la demo");
  const r = await fetch(await js("document.querySelector('.boton-abrir').href"));
  revisa(r.ok, "la ruta del microscopio existe");
  revisa(await js("document.querySelectorAll('.pieza').length") === 8 && await js("document.querySelectorAll('.ruta-materia').length") === 3, "mapa: 8 piezas en 3 materias");
  revisa(await js("![...document.querySelectorAll('.pieza')].some(p => p.closest('a') || p.querySelector('a, button'))"), "«próximamente» no abre (sin enlaces ni botones)");
  revisa(await js("[...document.querySelectorAll('.pieza, .destacada')].every(p => p.querySelector('.pieza-desc, .destacada-desc')?.textContent.length > 10)"), "toda tarjeta muestra su descripción");
  revisa(await js("[...document.querySelectorAll('.pieza-sep')].every(e => !e.textContent.includes('pendiente'))"), "ningún contenido SEP pendiente");
  revisa(await js("(() => { const col = { biologia: 'rgb(47, 125, 98)', fisica: 'rgb(61, 126, 166)', quimica: 'rgb(185, 121, 26)' }; return [...document.querySelectorAll('.pieza')].every(p => { const s = p.querySelector('.pieza-icono svg'), w = s.getBoundingClientRect().width, m = p.closest('.ruta-materia').dataset.m; return w >= 20 && w <= 22 && getComputedStyle(s).color === col[m] && getComputedStyle(s).fill === 'none' && !p.querySelector('.pieza-icono img'); }); })()"), "«Lo que viene» como lista, con íconos de línea de 20–22 px en el color de su materia");
  revisa(await js("[...document.querySelectorAll('.pieza')].every(p => !p.open && (t => t.startsWith('SEP · p. ') && Number(t.slice(9)) > 0)(p.querySelector('.pieza-sep').textContent.trim()) && !p.querySelector('.pieza-mas .sep').checkVisibility())"),
    "tarjetas compactas: etiqueta «SEP · p. NN» y el texto oficial plegado");
  const altoMapa = await js("(() => { const r = [...document.querySelectorAll('.ruta-materia')]; return r[r.length - 1].getBoundingClientRect().bottom - r[0].getBoundingClientRect().top; })()");
  if (nombre === "cel") revisa(altoMapa <= 915 * 1.6, `las 8 piezas caben en ~1.5 pantallas (${Math.round(altoMapa)} px = ${(altoMapa / 915).toFixed(2)} pantallas)`);
  revisa(await js("/Programa Sint[eé]tico de la Fase 6/.test(document.querySelector('#fuente').textContent) && !!document.querySelector('#fuente a[href*=\"sep.gob.mx\"]')"), "pie con la cita de la SEP");
  await foto(nombre);
  await foto(nombre + "-arriba", false);

  // tocar una tarjeta despliega el texto oficial (y otra vez lo pliega)
  await js("document.querySelector('.pieza summary').scrollIntoView({ block: 'center' })"); await w(100);
  const pt = await js("(() => { const r = document.querySelector('.pieza summary').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()");
  const toca = async () => { for (const type of ["mousePressed", "mouseReleased"]) await cdp("Input.dispatchMouseEvent", { type, x: pt.x, y: pt.y, button: "left", clickCount: 1 }); await w(150); };
  await toca();
  revisa(await js("document.querySelector('.pieza').open && document.querySelector('.pieza .sep').textContent.includes('Importancia del microscopio') && document.querySelector('.pieza .sep').checkVisibility()"),
    "al tocar la tarjeta se despliega el texto oficial");
  const malos2 = await js(ENCIMADO);
  revisa(malos2.length === 0, "desplegada: nada encimado" + (malos2.length ? ": " + [...new Set(malos2)].slice(0, 4).join(" | ") : ""));
  await foto(nombre + "-desplegada", false);
  await toca();
  revisa(await js("!document.querySelector('.pieza').open"), "al tocar otra vez se pliega");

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
  await js(`{ const b = document.querySelector('#buscar'); b.value = 'calor'; b.dispatchEvent(new Event('input')); }`);
  revisa(await js("[...document.querySelectorAll('.pieza-nombre')].map(e => e.textContent).join()") === "Mechero de Bunsen", "búsqueda «calor» → mechero");
  await js(`{ const b = document.querySelector('#buscar'); b.value = 'zzz'; b.dispatchEvent(new Event('input')); }`);
  revisa(await js("!document.querySelector('#vacio').hidden && !!document.querySelector('.destacada')"), "sin resultados: aviso, y el destacado sigue");
  await js("document.querySelector('#limpiar').click()");
  revisa(await js("document.querySelectorAll('.pieza').length") === 8, "«Quitar filtros» regresa todo");
}
// las 3 propuestas de glifo
console.log("glifo");
{ const DIR = join(AQUI, "..", "muestrario", "glifo"), malos = [];
  for (const k of [1, 2, 3]) { const s = readFileSync(join(DIR, `glifo-${k}.svg`), "utf8"), colores = [...new Set((s.match(/#[0-9a-fA-F]{3,6}\b/g) || []).map((c) => c.toLowerCase()))].filter((c) => c !== "#fff");
    if (colores.sort().join() !== "#111318,#a8323e" || !s.includes('viewBox="0 0 32 32"') || s.length > 1200 || /data:|<image/.test(s)) malos.push(k + " (" + colores.join(" ") + ")"); }
  revisa(malos.length === 0, "3 propuestas de glifo: una tinta (#111318) y un toque grana, SVG ligeros" + (malos.length ? " · mal: " + malos.join(", ") : ""));
  revisa([1, 2, 3].some((k) => readFileSync(join(DIR, `glifo-${k}.svg`), "utf8") === readFileSync(join(AQUI, "..", "glifo.svg"), "utf8")), "el glifo en uso es una de las 3 propuestas");
  await cdp("Emulation.setDeviceMetricsOverride", { width: 1000, height: 560, deviceScaleFactor: 2, mobile: false });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: false });
  await cdp("Page.navigate", { url: URL_ + "muestrario/glifo/" });
  for (let i = 0; i < 40; i++) { if (await js("document.querySelectorAll('.caja').length === 3 && document.fonts.status === 'loaded' && [...document.images].every(i => i.complete && i.naturalWidth > 0)")) break; await w(150); }
  revisa(await js("document.querySelectorAll('.caja').length === 3 && document.querySelectorAll('.elegido').length === 1 && [...document.images].every(i => i.naturalWidth > 0) && document.documentElement.scrollWidth <= innerWidth"), "muestrario/glifo/ muestra las 3 (grande, junto al nombre y a 16 px) y marca la que está en uso");
  await w(200);
  const m = await js("({ w: innerWidth, h: document.documentElement.scrollHeight })");
  const f = await cdp("Page.captureScreenshot", { format: "webp", quality: 92, captureBeyondViewport: true, clip: { x: 0, y: 0, width: m.w, height: m.h, scale: 1 } });
  writeFileSync(join(DIR, "propuestas.webp"), Buffer.from(f.result.data, "base64"));
  await cdp("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false }); }

// los respaldos siguen funcionando
await cdp("Page.navigate", { url: URL_ + "respaldo-v3/" });
for (let i = 0; i < 40; i++) { if (await js("!!document.querySelector('.destacada') && document.querySelectorAll('.pieza').length === 8 && [...document.images].every(i => i.complete)")) break; await w(150); }
console.log("respaldos");
revisa(await js("!!document.querySelector('.destacada') && document.querySelectorAll('.pieza').length === 8 && !document.querySelector('.destacada-datos') && getComputedStyle(document.querySelector('.boton-abrir')).backgroundColor === 'rgb(168, 50, 62)' && [...document.images].every(i => i.naturalWidth > 0)"), "respaldo-v3/ (b7c3a64, sin retoques) carga con su estilo");
for (const [dir, nom] of [["respaldo-producto/", "0b60b81"], ["respaldo-vidrio/", "3c3a6ac"]]) {
  await cdp("Page.navigate", { url: URL_ + dir });
  for (let i = 0; i < 40; i++) { if (await js("!!document.querySelector('.hero-escena img') && document.querySelectorAll('.pieza').length === 8 && [...document.images].every(i => i.complete)")) break; await w(150); }
  await js("(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } })()"); await w(400);
  revisa(await js("document.querySelector('.hero h2').textContent === 'El microscopio' && document.querySelectorAll('.pieza').length === 8 && [...document.images].every(i => i.complete && i.naturalWidth > 0)" + (dir.includes("vidrio") ? " && !!document.querySelector('.hero-dato') && document.querySelectorAll('.pieza-icono img').length === 8" : "")), `${dir} (${nom}) carga con su estilo`);
}
await cdp("Page.navigate", { url: URL_ + "respaldo-oscuro/" });
for (let i = 0; i < 40; i++) { if (await js("!!document.querySelector('.destacada') && document.querySelectorAll('.pieza').length === 8")) break; await w(150); }
revisa(await js("!!document.querySelector('.destacada') && document.querySelectorAll('.pieza').length === 8 && getComputedStyle(document.body).backgroundColor === 'rgb(20, 22, 27)' && [...document.images].every(i => i.complete && i.naturalWidth > 0)"), "respaldo-oscuro/ carga con su estilo");
revisa(consola.length === 0, "consola y red sin errores" + (consola.length ? ": " + [...new Set(consola)].slice(0, 8).join(" | ") : ""));
console.log(fallas.length ? `\n${fallas.length} falla(s)` : "\nTodo bien", "· capturas en", SALIDA);
ch.kill(); srv.close(); process.exit(fallas.length ? 1 : 0);
