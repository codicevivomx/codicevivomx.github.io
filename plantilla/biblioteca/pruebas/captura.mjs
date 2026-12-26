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
import { objetivosBien, objetivosTodos, TITULOS } from "./objetivos.mjs";
import { abrirChrome } from "../../modelos/kit-instrumentos/fuentes/chrome-temporal.mjs";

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
// «Lo que viene», calculado aquí del catálogo: el plan, por materia en orden de estado, y lo que se ve antes de «Ver las N más»
const CORTE = 4, ORDEN_E = ["en desarrollo", "en diseño", "planeado"], PLAN = cat.piezas.filter((p) => p.estado !== "listo");
const MES_N = (p) => { const [m, a] = (p.mes || "").split(" "), i = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"].indexOf(m); return i >= 0 ? +a * 12 + i : 1e9; };
const deMateria = (m) => PLAN.filter((p) => p.materia === m).sort((a, b) => ORDEN_E.indexOf(a.estado) - ORDEN_E.indexOf(b.estado) || MES_N(a) - MES_N(b));
const VISTAS = cat.materias.flatMap((m) => deMateria(m.nombre).slice(0, CORTE));
const llanoP = (t) => String(t ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const pajar = (p) => llanoP([p.titulo, p.materia, p.sep?.contenido, { instrumento: "Instrumento", herramienta: "Herramienta", "lámina": "Lámina", reto: "Reto", actividad: "Actividad" }[p.tipo], p.descripcion, `${p.grado}.° de secundaria`, { "en desarrollo": "En pruebas", "en diseño": "En diseño", planeado: "Planeado" }[p.estado], p.mes].join(" "));
{ // ficha docente: misma estructura en toda pieza que la tenga; cada una con su página en maestros/
  const texto = (v) => typeof v === "string", conFicha = cat.piezas.filter((p) => p.docente);
  const bien = (d) => texto(d.duracion) && Array.isArray(d.usos) && d.usos.every((u) => texto(u.modo) && texto(u.texto)) && Array.isArray(d.actividad) && d.actividad.every(texto) && objetivosBien(d.logros);
  revisa(!!micro0.docente && conFicha.every((p) => bien(p.docente)), "ficha docente con la misma estructura (duración, usos, actividad, logros)");
  revisa(conFicha.filter((p) => !p.docente.borrador).every((p) => existsSync(join(AQUI, "..", "maestros", p.id + ".html")) && readFileSync(join(AQUI, "..", "maestros", p.id + ".html"), "utf8").includes(`data-pieza="${p.id}"`)) && conFicha.filter((p) => p.docente.borrador).every((p) => p.estado !== "listo"),
    "cada pieza con ficha revisada tiene su página en maestros/ (las que están en borrador, todas en camino, se ven en maestros/borrador.html)");
  revisa(micro0.docente.usos.map((u) => u.modo).join(" / ") === "Proyector, con el maestro / En equipos, si hay computadoras o tabletas / Celular personal, opcional", "usos en clase: proyector / en equipos / celular opcional");
  { const d = micro0.docente, lleno = (v) => typeof v === "string" && v.trim().length > 0 && !v.includes("por definir");
    revisa(lleno(d.duracion) && d.duracion.startsWith("50 min") && d.usos.every((u) => lleno(u.texto)) && d.actividad.length === 5 && d.actividad.every(lleno) && objetivosBien(d.logros), "ficha del microscopio completa: duración, 3 usos, 5 pasos y 4 logros");
    const min = d.actividad.map((a) => +(a.match(/^\((\d+) min\)/) || [0, 0])[1]);
    revisa(min.every((m) => m > 0) && min.reduce((a, b) => a + b, 0) === 50, `los pasos de la actividad suman la sesión (${min.join(" + ")} = ${min.reduce((a, b) => a + b, 0)} min)`); }
}
revisa(new Set(ids).size === ids.length, "ids únicos");
revisa(cat.piezas.every((p) => ["listo", "en desarrollo", "en diseño", "planeado"].includes(p.estado)) && JSON.stringify(cat.estados) === '["listo","en desarrollo","en diseño","planeado"]', "solo estados «listo», «en desarrollo», «en diseño» y «planeado»");
{ const plan = cat.piezas.filter((p) => p.estado !== "listo"), de = (e) => plan.filter((p) => p.estado === e).map((p) => p.id).join();
  revisa(de("en desarrollo") === "" && !de("en diseño").includes("laminillas-nuevas") && de("en diseño").split(",").length === 21 && de("en diseño").startsWith("aceite-inmersion,") && de("planeado") === "cronometro,altimetro,caida-libre", "el plan completo: 0 en desarrollo (las 2 que había ya están listas, 11 dic), 21 en diseño y 3 planeadas");
  // meses estimados: las 9 siguientes de docs/siguientes-piezas.md (sección 0) que no esperan nada de la escuela; las demás, sin mes
  const MESES = { "biologia-bio-9": "ene 2027", mechero: "ene 2027", "separacion-de-mezclas": "ene 2027", "prensa-hidraulica": "feb 2027", "quimica-qui-12": "feb 2027", calorimetro: "feb 2027", "prisma-espectroscopio": "mar 2027", "quimica-qui-4": "mar 2027", "quimica-qui-5": "mar 2027" };
  revisa(plan.every((p) => typeof p.mes === "string" && p.mes === (MESES[p.id] || "")) && cat.piezas.find((p) => p.id === "fisica-fis-7").mes === "", "mes estimado en las 9 siguientes del plan; el calentador solar (espera las latas) y las demás, sin mes"); }
revisa(cat.piezas.filter((p) => p.estado === "listo").map((p) => p.id).join() === "microscopio,microscopio-estereoscopico,biologia-bio-5,biologia-bio-9,termometro,dinamometro,prensa-hidraulica,balanza,probeta,indicador-ph,mechero,separacion-de-mezclas" && cat.piezas.filter((p) => p.estado === "listo").every((p) => p.ruta && p.miniatura && existsSync(join(REPO, p.ruta, "index.html")) && existsSync(join(REPO, p.miniatura))), "lo «listo»: las 12 piezas (microscopio, estereoscópico, Clasifica y discute, vacunas, termómetro, dinamómetro, prensa, balanza, probeta, pH, mechero y separación), con su página y su miniatura");
revisa(cat.piezas.every((p) => cat.materias.some((m) => m.nombre === p.materia && m.grado === p.grado)), "materia y grado coherentes");
revisa(cat.piezas.every((p) => cat.tipos.includes(p.tipo)), "tipos válidos");
revisa(cat.piezas.every((p) => p.descripcion && p.descripcion.length <= 140), "toda pieza tiene descripción corta");
revisa(cat.piezas.every((p) => p.estado !== "listo" || (p.ruta && p.miniatura)), "lo listo tiene ruta y miniatura");
revisa(cat.piezas.every((p) => p.estado === "listo" || !p.ruta), "lo que no está listo no tiene ruta");
revisa(!!(cat.fuente?.documento && cat.fuente?.url && cat.fuente?.edicion), "cita del documento de la SEP");
revisa(cat.piezas.every((p) => p.sep && (p.sep.estado === "pendiente" ? !p.sep.contenido : p.sep.estado === "verificado" && p.sep.contenido && p.sep.pagina)),
  "cada pieza tiene contenido SEP verificado (con página) o marcado como pendiente");
revisa(!/cantidad de movimiento/i.test(JSON.stringify(cat)), "sin «cantidad de movimiento»");
revisa(cat.piezas.find((p) => p.id === "mechero")?.sep.pagina === 71 && /^Las reacciones químicas: .*absorción o desprendimiento de energía en forma de calor.$/.test(cat.piezas.find((p) => p.id === "mechero").sep.contenido),
  "mechero: reacciones químicas con calor (p. 71)");
revisa(typeof cat.marca === "string" && cat.marca.length > 0, "la marca está en el catálogo");
{ // la marca sale de un solo lugar: no aparece escrita en las páginas, el JS ni el CSS
  const marca = cat.marca, en = ["index.html", "biblioteca.js", "biblioteca.css", "maestros/microscopio.html", "maestros/ficha.js", "maestros/ficha.css"].filter((f) => readFileSync(join(AQUI, "..", f), "utf8").includes(marca));
  revisa(en.length === 0, "la marca no está repetida en otros archivos" + (en.length ? ": " + en.join(", ") : ""));
}
revisa(JSON.stringify(cat.filtrosVisibles) === '["materia"]', "filtros visibles: solo Materia");
{ // la página no trae Fraunces, Instrument Sans, grano, greca ni grana
  const todo = ["index.html", "biblioteca.js", "biblioteca.css"].map((f) => readFileSync(join(AQUI, "..", f), "utf8")).join(" ");
  revisa(!/Fraunces|Instrument Sans|instrument-sans|grano.svg|greca|glifo|backdrop-filter/i.test(todo), "sin Fraunces, Instrument Sans, grano, greca, glifo ni vidrio en los archivos de la página");
}
{ // los tres datos de «Lo que verás» son los de la demo (se cuentan en su código)
  const DEMO = join(REPO, "plantilla", "interactivos", "microscopio-demo");
  const texto = (f) => readFileSync(join(DEMO, f), "utf8").replace(/\r\n/g, "\n"), demo = texto("demo.js"), celulas = texto("celulas.js");
  const tramo = (t, ini, fin) => { const a = t.indexOf(ini); return t.slice(a, t.indexOf(fin, a)); };
  const pasos = [...tramo(demo, "const PASOS_TODOS = [", "\n];").matchAll(/titulo: "/g)].length;
  const objetivos = JSON.parse(readFileSync(join(REPO, "plantilla", "datos-instrumentos", "microscopio.json"), "utf8")).optica.objetivos.map((o) => String(o.aumento));
  const muestras = [...tramo(celulas, "export const MUESTRAS = {", "\n};").matchAll(/^ {2}[a-z]+: \{/gm)].length;
  const d = micro0.datos || [];
  revisa(d.length === 3 && d[0].valor === String(pasos) && d[0].unidad === "pasos de guía" && pasos > 0, `dato real: ${pasos} pasos en la guía de la demo`);
  revisa(d[1]?.valor === String(objetivos.length) && objetivos.every((o) => d[1].texto.includes(o + "×")), `dato real: ${objetivos.length} objetivos (${objetivos.map((o) => o + "×").join(", ")})`);
  revisa(d[2]?.valor === String(muestras) && muestras > 0, `dato real: ${muestras} laminillas en la demo`);
  revisa(micro0.frase === "Prende la luz, enfoca y observa.", "frase del escenario: «Prende la luz, enfoca y observa.»");
}
{ // «Lo que verás» que se usa: textos en el catálogo; ligero y sin nada de la demo
  const e = micro0.vista?.enfoque;
  revisa(e?.pista === "Gira la perilla para enfocar." && e?.logro === "¡Así se enfoca! En el microscopio hay 2 perillas más y 4 objetivos.", "enfoque: la pista y el logro salen del catálogo");
  const js_ = readFileSync(join(AQUI, "..", "enfoque.js"), "utf8").replace(/^\s*\/\/.*$/gm, ""), css = readFileSync(join(AQUI, "..", "biblioteca.css"), "utf8");
  const bloque = css.slice(css.indexOf("/* enfoque:"), css.indexOf("/* fin enfoque */")), extra = Buffer.byteLength(js_) + Buffer.byteLength(bloque) + 900;   // + lo que arma biblioteca.js
  revisa(!/three|microscopio-demo|import\s/i.test(js_) && !/Audio|\.play\(|<audio/i.test(js_), "enfoque.js sin three.js, sin código de la demo y sin sonido");
  revisa(extra < 30 * 1024, `enfoque ligero: ${(extra / 1024).toFixed(1)} KB extra (< 30 KB, sin comprimir)`);
}

// ---------- 2. La página ----------
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json",
  ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png", ".glb": "model/gltf-binary" };
let mesDePrueba = "";
const srv = createServer((q, r) => {
  if (mesDePrueba && q.url.split("?")[0].endsWith("/biblioteca/catalogo.json")) { const c = structuredClone(cat); c.piezas.find((p) => p.id === "calorimetro").mes = mesDePrueba; r.writeHead(200, { "Content-Type": "application/json" }); r.end(JSON.stringify(c)); return; }
  const f = join(REPO, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html"));
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(PUERTO);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 240000);

const ch = abrirChrome(["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`,
  "--hide-scrollbars", "about:blank"]);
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
  const m = await js("({ w: innerWidth, h: Math.max(document.documentElement.scrollHeight, innerHeight), d: devicePixelRatio })");
  const escala = Math.min(1, 16000 / (m.h * m.d));   // WebP no pasa de 16 383 px por lado: las páginas muy altas se capturan más chicas
  const r = await cdp("Page.captureScreenshot", { format: "webp", quality: 88, captureBeyondViewport: completa,
    clip: completa ? { x: 0, y: 0, width: m.w, height: m.h, scale: escala } : undefined });
  if (!r.result) throw new Error(`captura «${nombre}» (${m.w}×${m.h}): ${JSON.stringify(r.error)}`);
  writeFileSync(join(SALIDA, nombre + ".webp"), Buffer.from(r.result.data, "base64"));
}
// nada encimado (§11-12): sin desborde horizontal; dentro de cada bloque, ningún texto se sale, se corta ni se monta con otro
const ENCIMADO = `(() => {
  const malos = [];
  if (document.documentElement.scrollWidth > innerWidth) malos.push("desborde horizontal " + document.documentElement.scrollWidth + " > " + innerWidth);
  const toca = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
  const grupos = [[".hero-in", ".hero-linea, h2, .hero-frase, .hero-botones, .hero-maestro, .hero-escena"], [".hero-botones", ".boton-abrir, .boton-texto"],
    [".veras-rejilla", "h2, .veras-figura, .veras-texto"], [".veras-figura", ".enfoque, .enfoque-mensaje, figcaption"], [".veras-texto", ".veras-desc, .datos"], [".datos", ".dato"],
    [".dato", ".dato-valor, .dato-unidad, .dato-texto"], [".veras", ".veras-rejilla, .nota-sep"],
    [".pieza summary", ".pieza-icono, .pieza-nombre, .pieza-sep, .pieza-desc, .pieza-plan"], [".pieza-plan", ".pieza-plan-estado, .pieza-mes"], [".pieza-mas", ".pieza-meta, .sep"], [".ruta-cabeza", ".ruta-num, h3, .ruta-grado"],
    [".barra-in", ".marca, .barra-dato"], [".bloque-cabeza", "h2, .plan-cuenta, .bloque-texto"], [".pie", ".pie-hecho, #fuente, .pie-mapa"]];
  for (const [caja, hijos] of grupos) for (const t of document.querySelectorAll(caja)) {
    const c = t.getBoundingClientRect(), nombre = (t.querySelector("h2, h3, .pieza-nombre, .dato-unidad, .marca") || t).textContent.trim().slice(0, 30);
    const partes = [...t.querySelectorAll(hijos)].filter((e) => e.checkVisibility()).map((e) => [e.className || e.tagName, e.getBoundingClientRect(), e]);
    for (const [n, r, e] of partes) {
      if (r.left < c.left - 0.5 || r.right > c.right + 0.5 || r.bottom > c.bottom + 0.5) malos.push(nombre + ": " + n + " se sale");
      if (r.left < 0 || r.right > innerWidth + 0.5) malos.push(nombre + ": " + n + " fuera de la pantalla");
      if (e.scrollWidth > e.clientWidth + 1 && !["inline", "inline-flex"].includes(getComputedStyle(e).display) && e.tagName !== "H2" && n !== "hero-escena" && n !== "enfoque") malos   /* el foco de luz del escenario y la perilla del enfoque se salen a propósito */.push(nombre + ": " + n + " cortado");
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
  revisa(await js("(() => { const b = document.querySelector('.barra'), c = getComputedStyle(b); return c.position === 'fixed' && b.getBoundingClientRect().height <= 56 && b.getBoundingClientRect().top === 0 && c.backdropFilter === 'none' && c.backgroundColor === 'rgb(15, 17, 20)' && b.dataset.tono === 'oscuro'; })()"), "barra fija y fina, sólida (sin vidrio), oscura sobre el escenario");
  revisa(await js("(() => { const c = getComputedStyle(document.querySelector('.barra')), a = parseFloat(c.borderTopWidth); return a >= 3 && a <= 4 && c.borderTopColor === 'rgb(168, 50, 62)' && c.borderTopStyle === 'solid'; })()"), "franja grana de 3–4 px en el borde superior");
  revisa(await js(`(() => { const m = document.querySelector('.marca'); return m.textContent.trim() === "${cat.marca}" && !m.querySelector('img, svg') && !document.querySelector('.marca-glifo'); })()`), "sin glifo: el nombre solo en la barra");
  { const ic = await js("(() => { const l = document.querySelector('link[rel=icon]'); return { href: l.getAttribute('href'), url: l.href, tipo: l.type }; })()"), res = await fetch(ic.url), b = Buffer.from(await res.arrayBuffer());
    revisa(ic.href === "icono-amoxtli.png" && ic.tipo === "image/png" && res.ok && b.subarray(1, 4).toString() === "PNG" && b.readUInt32BE(16) === b.readUInt32BE(20) && b.length < 12000 && existsSync(join(REPO, "assets", "logo", "codice-vivo-icono.svg")), "ícono de pestaña propio (PNG cuadrado y ligero); el de Códice Vivo sigue en su lugar"); }
  revisa(await js("(() => { const m = document.querySelector('.marca').getBoundingClientRect(), d = document.querySelector('.barra-dato'), r = d.getBoundingClientRect(); return m.left < innerWidth / 3 && r.right > innerWidth * 2 / 3 && d.textContent === 'Secundaria'; })()"), "marca a la izquierda y «Secundaria» a la derecha");
  revisa(await js("(() => { const h = document.querySelector('h1'); return h.textContent === 'Biblioteca' && parseFloat(getComputedStyle(h).fontSize) <= 17 && h.getBoundingClientRect().bottom <= document.querySelector('.hero h2').getBoundingClientRect().top; })()"), "«Biblioteca» es una línea chica sobre el título del escenario");

  // 2 · escenario
  revisa(await js("(() => { const h = document.querySelector('.hero'), c = getComputedStyle(h); return c.backgroundImage.includes('rgb(15, 17, 20)') && c.backgroundImage.includes('rgb(26, 29, 34)') && h.getBoundingClientRect().width === innerWidth && getComputedStyle(document.querySelector('.hero-escena'), '::before').backgroundImage.includes('radial-gradient'); })()"), "escenario de ancho completo, carbón (#0F1114 → #1A1D22) con foco de luz");
  revisa(await js("(() => { const h = document.querySelector('.hero h2'), c = getComputedStyle(h), r = h.getBoundingClientRect(); return h.textContent === 'El microscopio' && c.color === 'rgb(255, 255, 255)' && Math.abs((r.left + r.right) / 2 - innerWidth / 2) < 2 && parseFloat(c.fontSize) >= " + (pc ? 96 : 40) + "; })()"), "«El microscopio» enorme, blanco y centrado");
  revisa(await js(`document.querySelector('.hero-frase').textContent === ${JSON.stringify(micro0.frase)} && document.querySelector('.hero-frase').getBoundingClientRect().height < 40`), "una sola frase corta");
  revisa(await js("(() => { const b = document.querySelector('.boton-abrir'), c = getComputedStyle(b), t = document.querySelector('.boton-texto'); return b.textContent === 'Abrir el microscopio' && c.backgroundColor === 'rgb(255, 255, 255)' && parseFloat(c.borderRadius) >= 26 && c.color === 'rgb(17, 19, 24)' && t.textContent.trim() === 'Cómo funciona' && !!t.querySelector('svg') && t.getAttribute('href') === '#veras' && getComputedStyle(t).backgroundColor === 'rgba(0, 0, 0, 0)' && t.checkVisibility() === " + pc + "; })()"), pc ? "botón principal en píldora blanca y secundario de texto «Cómo funciona» con flecha" : "cel: botón principal en píldora blanca; «Cómo funciona» no sale");
  revisa(await js("[...document.querySelectorAll('.hero a')].filter(a => a.checkVisibility()).map(a => a.textContent.trim()).join(' | ')") === (pc ? "Abrir el microscopio | Cómo funciona | Soy maestro" : "Abrir el microscopio | Soy maestro"), pc ? "pc: tres acciones en el escenario" : "cel: solo dos acciones (Abrir y Soy maestro)");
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
  revisa(await js("!document.querySelector('.hero-dato, .vidrio') && [...document.querySelectorAll('body *')].every(e => { const c = getComputedStyle(e); return (c.backdropFilter || 'none') === 'none'; })"), "sin vidrio ni tarjeta flotante");
  revisa(await js(`(() => { const a = document.querySelector('.hero-maestro'), r = a.getBoundingClientRect(), b = document.querySelector('.boton-abrir').getBoundingClientRect(), e = document.querySelector('.hero-escena').getBoundingClientRect(); return a.textContent.trim() === 'Soy maestro' && !!a.querySelector('svg') && a.getAttribute('href') === 'maestros/microscopio.html' && r.top >= b.bottom && r.bottom <= e.top + 1 && r.height >= 44 && parseFloat(getComputedStyle(a).fontSize) < parseFloat(getComputedStyle(document.querySelector('.boton-abrir')).fontSize) && !document.querySelector('.hero-nota') && !document.querySelector('.hero').textContent.includes('náhuatl'); })()`), "bajo el botón principal, el enlace secundario «Soy maestro» con flecha; la nota de náhuatl ya no está en el escenario");
  revisa((await fetch(await js("document.querySelector('.hero-maestro').href"))).ok, "la ficha para maestros existe");
  await foto(nombre + "-hero", false);
  // la barra cambia de tono fuera del escenario
  await recorrer();
  const tonoArriba = await js("document.querySelector('.barra').dataset.tono");
  await irA("#mapa-t");
  revisa(tonoArriba === "oscuro" && await js("document.querySelector('.barra').dataset.tono === 'claro' && getComputedStyle(document.querySelector('.barra')).backgroundColor === 'rgb(255, 255, 255)'"), "la barra pasa a clara fuera del escenario");
  await js("scrollTo(0, 0)"); await w(300);

  // tipografía, color y fondo (v3)
  revisa(await js("getComputedStyle(document.body).backgroundColor === 'rgb(255, 255, 255)' && getComputedStyle(document.body).backgroundImage === 'none' && getComputedStyle(document.body).color === 'rgb(17, 19, 24)'"), "página blanca lisa y tinta #111318");
  revisa(await js("(() => { const g = 'rgb(168, 50, 62)'; return [...document.querySelectorAll('body *')].filter(e => { const c = getComputedStyle(e); return c.color === g || c.backgroundColor === g || c.borderTopColor === g; }).every(e => e.classList.contains('barra')); })()"), "la grana, solo en la franja de arriba");
  const usadas = await js("[...new Set([...document.querySelectorAll('body, body *')].map(e => getComputedStyle(e).fontFamily.split(',')[0].replace(/\"/g, '').trim()))]");
  revisa(usadas.every((u) => u === "Unbounded" || u === "Hanken Grotesk") && await js("document.fonts.check('40px Unbounded') && document.fonts.check('16px \"Hanken Grotesk\"') && [...document.fonts].every(f => ['Unbounded', 'Hanken Grotesk'].includes(f.family.replace(/\"/g, '')))"),
    "solo Unbounded y Hanken Grotesk, cargadas y locales" + (usadas.every((u) => u === "Unbounded" || u === "Hanken Grotesk") ? "" : " · se encontró: " + usadas.join(", ")));
  revisa(!usadas.some((u) => ["Fraunces", "Instrument", "Inter", "Playfair", "DM Sans", "DM Serif", "Space Grotesk", "Geist", "Bricolage"].some((x) => u.startsWith(x))), "ninguna fuente prohibida");
  revisa(await js("['.hero h2', '#veras-t', '#mapa-t', '.dato-valor', '.ruta-num', '.marca'].every(s => getComputedStyle(document.querySelector(s)).fontFamily.includes('Unbounded')) && ['.hero h2', '#veras-t', '#mapa-t', '.dato-valor', '.ruta-num'].every(s => { const c = getComputedStyle(document.querySelector(s)); return Math.abs(parseFloat(c.letterSpacing) / parseFloat(c.fontSize) + 0.06) < 0.002 && c.fontWeight === '600'; }) && ['h1', '.hero-frase', '.boton-abrir', '.boton-texto', '.veras-desc', '.dato-texto', '.pieza-nombre', '.ruta-cabeza h3', '.hero-maestro', '.pie-hecho', 'figcaption', '.ficha-f', '#buscar', '#fuente'].every(s => getComputedStyle(document.querySelector(s)).fontFamily.includes('Hanken Grotesk')) && parseFloat(getComputedStyle(document.querySelector('.marca')).fontSize) <= 14"),
    "títulos, cifras, números de materia y marca en Unbounded (interletra −0.06 em, peso 600); lo demás en Hanken Grotesk");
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

  revisa(await js("!document.querySelector('[data-grupo-filtro=materia]').hidden && document.querySelector('[data-grupo-filtro=estado]').hidden && document.querySelector('[data-grupo-filtro=grado]').hidden && document.querySelector('[data-grupo-filtro=tipo]').hidden && !!document.querySelector('.ficha-f[data-grupo=grado]')"),
    "solo se ven búsqueda y Materia (Estado, Grado y Tipo ocultos, pero en el código)");
  revisa(await js("(() => { const c = document.querySelector('#cuenta'); return !c.checkVisibility() || c.getBoundingClientRect().height <= 1; })() && document.querySelector('#cuenta').getAttribute('aria-live') === 'polite' && [...document.querySelectorAll('main *')].filter(e => e.textContent.includes('piezas en camino')).every(e => e.getBoundingClientRect().width <= 1 || e.contains(document.querySelector('#cuenta')))"), "sin la línea «8 piezas en camino» (queda solo para lector de pantalla)");
  { const f = await js("(() => { const c = document.querySelector('[data-filtro=materia]'), b = [...c.querySelectorAll('.ficha-f')].map(e => e.getBoundingClientRect()); return { fila: b.every(r => Math.abs(r.top - b[0].top) < 1), desliza: c.scrollWidth > c.clientWidth, x: getComputedStyle(c).overflowX, alto: c.getBoundingClientRect().height, izq: c.getBoundingClientRect().left, der: c.getBoundingClientRect().right, primera: b[0].left }; })()");
    revisa(f.fila && f.alto < 48, "filtro de materia en una sola fila");
    if (!pc) {
      revisa(f.x === "auto" && f.desliza && f.izq === 0 && f.der === ancho && f.primera >= 16, "cel: la fila de materias se desliza de lado, de orilla a orilla, alineada con el texto");
      const antes = await js("document.querySelector('[data-filtro=materia]').scrollLeft = 999, document.querySelector('[data-filtro=materia]').scrollLeft");
      const ult = await js("(() => { const u = [...document.querySelectorAll('[data-filtro=materia] .ficha-f')].pop().getBoundingClientRect(); return u.right <= innerWidth - 16 + 1; })()");
      await js("document.querySelector('[data-filtro=materia]').scrollLeft = 0");
      revisa(antes > 0 && ult, `cel: al deslizar se ve la última materia completa (${antes} px)`);
    } }
  const malos = await js(ENCIMADO);
  revisa(malos.length === 0, "nada encimado, cortado ni desbordado" + (malos.length ? ": " + [...new Set(malos)].slice(0, 6).join(" | ") : ""));
  revisa(await js("[...document.images].every(i => i.naturalWidth > 0)"), "las imágenes cargan");
  revisa(await js("document.querySelector('.boton-abrir').getAttribute('href') === '../../plantilla/interactivos/microscopio-demo/'"), "«Abrir» va directo a la demo");
  const r = await fetch(await js("document.querySelector('.boton-abrir').href"));
  revisa(r.ok, "la ruta del microscopio existe");

  // 5 · «Lo que viene» como lista de la v3; con muchas piezas, cada materia muestra las primeras y «Ver las N más»
  revisa(await js("document.querySelectorAll('.pieza').length") === VISTAS.length && VISTAS.length === 12 && await js("document.querySelectorAll('.ruta-materia').length") === 3, `lista: ${PLAN.length} piezas en 3 materias numeradas; se ven las ${CORTE} primeras de cada una (${VISTAS.length})`);
  revisa(await js("JSON.stringify([...document.querySelectorAll('.ruta-mas')].map(b => [b.textContent.trim(), b.getAttribute('aria-expanded'), b.getBoundingClientRect().height >= 44, b.closest('.ruta-materia').querySelectorAll('.pieza').length]))") === JSON.stringify(cat.materias.map((m) => [`Ver las ${deMateria(m.nombre).length - CORTE} más de ${m.nombre}`, "false", true, CORTE])),
    "cada materia con más de 4 piezas trae su botón «Ver las N más de …» (toque de 44 px o más)");
  { await js("document.querySelectorAll('.ruta-mas')[1].click()");
    const fis = deMateria("Física");
    revisa(await js("JSON.stringify([...document.querySelectorAll('.ruta-materia[data-m=fisica] .pieza-nombre')].map(e => e.textContent))") === JSON.stringify(fis.map((p) => p.titulo)) && await js("(() => { const b = document.querySelector('.ruta-materia[data-m=fisica] .ruta-mas'); return b.textContent.trim() === 'Ver menos' && b.getAttribute('aria-expanded') === 'true' && document.activeElement === b && document.querySelectorAll('.ruta-materia[data-m=biologia] .pieza').length === " + CORTE + "; })()"),
      `al tocarlo se ven todas las de esa materia (Física: ${fis.length}) y el botón pasa a «Ver menos»; las otras materias no cambian`);
    { const m = await js(ENCIMADO); revisa(m.length === 0, "desplegada: nada encimado ni fuera" + (m.length ? ": " + [...new Set(m)].slice(0, 5).join(" | ") : "")); }
    revisa(await js("(() => { const col = { biologia: 'rgb(47, 125, 98)', fisica: 'rgb(61, 126, 166)', quimica: 'rgb(185, 121, 26)' }; return [...document.querySelectorAll('.pieza')].every(p => { const s = getComputedStyle(p.querySelector('.punto')), m = col[p.closest('.ruta-materia').dataset.m], e = p.querySelector('.pieza-plan-estado').textContent; return e === 'En pruebas' ? s.backgroundColor === m : e === 'En diseño' ? s.backgroundColor === 'rgba(0, 0, 0, 0)' && s.boxShadow.includes(m) && s.boxShadow.includes('inset') : s.backgroundColor === 'rgb(111, 112, 116)' && s.boxShadow === 'none'; }) && ['En diseño', 'Planeado'].every(t => [...document.querySelectorAll('.pieza-plan-estado')].some(e => e.textContent === t)) && [...document.querySelectorAll('.punto')].every(p => p.getBoundingClientRect().width === 8); })()"),
      "punto de 8 px: lleno en el color de la materia (en pruebas, hoy ninguna), contorno (diseño) y gris (planeado)");
    await foto(nombre + "-ver-mas");
    await js("document.querySelector('.ruta-materia[data-m=fisica] .ruta-mas').click()");
    revisa(await js("document.querySelectorAll('.pieza').length") === VISTAS.length && await js("document.querySelector('.ruta-materia[data-m=fisica] .ruta-mas').getAttribute('aria-expanded') === 'false'"), "«Ver menos» la regresa a las 4 primeras"); }
  revisa(await js("[...document.querySelectorAll('.pieza')].every(p => { const c = getComputedStyle(p); return c.borderTopWidth === '0px' && c.borderTopLeftRadius === '0px' && c.boxShadow === 'none' && c.backgroundColor === 'rgba(0, 0, 0, 0)'; }) && !document.querySelector('.pieza-estado, .pieza-icono img')"), "es lista, no tarjetas (sin marco, sombra ni ilustraciones)");
  revisa(await js("(() => { const col = { biologia: 'rgb(47, 125, 98)', fisica: 'rgb(61, 126, 166)', quimica: 'rgb(185, 121, 26)' }; return [...document.querySelectorAll('.pieza')].every(p => { const s = p.querySelector('.pieza-icono svg'), w = s.getBoundingClientRect().width, m = p.closest('.ruta-materia').dataset.m; return w >= 20 && w <= 22 && getComputedStyle(s).color === col[m] && getComputedStyle(s).fill === 'none'; }); })()"), "íconos de línea de 20–22 px en el color de su materia");
  revisa(await js("![...document.querySelectorAll('.pieza')].some(p => p.closest('a') || p.querySelector('a, button'))"), "lo que viene no abre (sin enlaces ni botones)");
  // el plan: conteo bajo el título, y en cada renglón punto + estado (sin mes mientras esté vacío)
  revisa(await js("(() => { const c = document.querySelector('#plan-cuenta'), h = document.querySelector('#mapa-t').getBoundingClientRect(), r = c.getBoundingClientRect(); return c.textContent === '21 en diseño · 3 planeadas' && r.top >= h.bottom && r.bottom <= document.querySelector('.bloque-texto').getBoundingClientRect().top && parseFloat(getComputedStyle(c).fontSize) <= 14; })()"), "bajo el título, la línea chica «21 en diseño · 3 planeadas» (sin «en pruebas» mientras no haya ninguna)");
  { const T = { "en desarrollo": "En pruebas", "en diseño": "En diseño", planeado: "Planeado" }, O = Object.keys(T);
    const esperado = VISTAS.map((p) => p.titulo + ": " + T[p.estado]);
    revisa(await js("JSON.stringify([...document.querySelectorAll('.pieza')].map(p => p.querySelector('.pieza-nombre').textContent + ': ' + p.querySelector('.pieza-plan-estado').textContent))") === JSON.stringify(esperado), "cada renglón dice su estado, como en el catálogo");
    revisa(await js("[...document.querySelectorAll('.ruta-materia')].every(s => { const o = ['En pruebas', 'En diseño', 'Planeado'], v = [...s.querySelectorAll('.pieza-plan-estado')].map(e => o.indexOf(e.textContent)); return v.every((x, i) => i === 0 || v[i - 1] <= x); }) && [...document.querySelectorAll('.ruta-materia[data-m=biologia] .pieza-nombre')].map(e => e.textContent).join().startsWith('Aceite de inmersión (100×),')"), "dentro de cada materia: en pruebas, luego en diseño, luego planeado; en cada estado, primero lo que tiene mes (Biología ya no tiene ninguna con mes: empieza el aceite de inmersión)"); }
  revisa(await js(`[...document.querySelectorAll('.pieza')].every(p => { const d = ${JSON.stringify(Object.fromEntries(cat.piezas.map((x) => [x.titulo, x.mes || ""])))}[p.querySelector('.pieza-nombre').textContent], m = p.querySelector('.pieza-mes'); return d ? m?.textContent === d : !m; }) && document.querySelectorAll('.pieza-mes').length > 0`), "cada renglón con mes lo muestra y los que no tienen, no");
  revisa(await js("[...document.querySelectorAll('.pieza')].every(p => !p.open && (t => t.startsWith('SEP · p. ') && Number(t.slice(9)) > 0)(p.querySelector('.pieza-sep').textContent.trim()) && p.querySelector('.pieza-desc').textContent.length > 10 && !p.querySelector('.pieza-mas .sep').checkVisibility())"),
    "cada renglón: descripción y «SEP · p. NN»; el texto oficial plegado");
  revisa(await js("(() => { const h = document.querySelector('.pie-hecho'), f = document.querySelector('#fuente'); return h.textContent === 'Hecho en México · ' + document.querySelector('.marca').textContent.trim() + ': libro, en náhuatl.' && h.getBoundingClientRect().bottom <= f.getBoundingClientRect().top && f.textContent.includes('Programa Sintético de la Fase 6') && !!f.querySelector('a[href*=\"sep.gob.mx\"]'); })()"), "en el pie, «Hecho en México · Amoxtli: libro, en náhuatl.» antes del crédito SEP");

  await js("scrollTo(0, 0)"); await w(300);
  await foto(nombre);
  await irA("#veras", pc ? -40 : 30); await foto(nombre + "-ocular", false);
  await irA("#mapa-t", 80); await foto(nombre + "-lista", false);

  // «Lo que verás» que se usa: la foto se enfoca con el micrométrico
  revisa(await js("(() => { const f = document.querySelector('#veras-figura'), p = document.querySelector('.perilla'), b = parseFloat((getComputedStyle(document.querySelector('.ocular img')).filter.match(/blur\\(([\\d.]+)px/) || [0, 0])[1]); return f.dataset.foco === 'desenfocada' && b >= 6 && p.getAttribute('role') === 'slider' && p.tabIndex === 0 && p.getAttribute('aria-valuetext') === 'Desenfocada' && p.getAttribute('aria-valuenow') === '10' && /micrométrico/.test(p.getAttribute('aria-label')); })()"), "la foto arranca desenfocada; la perilla es un control deslizable con nombre");
  revisa(await js("(() => { const a = document.querySelector('.enfoque-aviso'), l = document.querySelector('.enfoque-logro'); return a.textContent === 'Gira la perilla para enfocar.' && a.checkVisibility({ visibilityProperty: true }) && !l.checkVisibility({ visibilityProperty: true }); })()"), "antes de enfocar: la pista, sin el logro");
  revisa(await js(`(() => { const o = document.querySelector('.ocular').getBoundingClientRect(), p = document.querySelector('.perilla').getBoundingClientRect(), f = document.querySelector('.veras-figura').getBoundingClientRect();
    const r = o.width / 2, R = p.width / 2, d = Math.hypot(p.left + R - o.left - r, p.top + R - o.top - r);
    return p.width >= ${pc ? 100 : 80} && d >= r + R - 0.5 && d <= r + R + 12 && p.left >= f.left && p.right <= f.right + 0.5 && p.right <= innerWidth - 8 && Math.abs((o.left + p.right) / 2 - (f.left + f.right) / 2) < 3; })()`), `perilla de ${pc ? "104" : "84"} px pegada al aro: no tapa la foto, no se sale y foto + perilla quedan centradas`);
  revisa(await js("(() => { const s = document.querySelector('.perilla svg').outerHTML; return ['#1f2027', '#181920', '#f1ece0', '#fdf2d4', '#bba893', '#111318'].every(c => s.includes(c)); })()"), "la perilla con los colores del dibujo (disco negro con escala blanca, montura crema)");
  await irA("#veras", pc ? -40 : 30); await w(1200);
  await foto(nombre + "-desenfocada", false);
  await js("window.__vib = []; navigator.vibrate = (p) => (window.__vib.push(p), true)");
  const gira = async (grados, pasos = 48, cada = 16) => {
    const c = await js("(() => { const r = document.querySelector('.perilla').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width * 0.36 }; })()");
    let a = -Math.PI / 2; const pt = (a) => ({ x: c.x + c.r * Math.cos(a), y: c.y + c.r * Math.sin(a) });
    const ev = (tipo, p) => movil ? cdp("Input.dispatchTouchEvent", { type: { down: "touchStart", move: "touchMove", up: "touchEnd" }[tipo], touchPoints: tipo === "up" ? [] : [{ x: p.x, y: p.y, id: 1 }] })
      : cdp("Input.dispatchMouseEvent", { type: { down: "mousePressed", move: "mouseMoved", up: "mouseReleased" }[tipo], x: p.x, y: p.y, button: "left", buttons: tipo === "up" ? 0 : 1, clickCount: 1 });
    await ev("down", pt(a));
    for (let i = 0; i < pasos; i++) { a += (grados * Math.PI / 180) / pasos; await ev("move", pt(a)); if (cada) await w(cada); }
    await ev("up", pt(a)); await w(150);
  };
  const blur = () => js("parseFloat((getComputedStyle(document.querySelector('.ocular img')).filter.match(/blur\\(([\\d.]+)px/) || [0, 0])[1])");
  const b0 = await blur();
  await gira(150);
  const b1 = await blur();
  revisa(b1 < b0 && b1 > 0 && await js("document.querySelector('#veras-figura').dataset.foco !== 'enfocada'"), `${movil ? "con el dedo" : "con el mouse"}: al girar se va enfocando (${b0.toFixed(1)} → ${b1.toFixed(1)} px de desenfoque)`);
  await gira(138);
  revisa(await js("(() => { const f = document.querySelector('#veras-figura'), i = getComputedStyle(document.querySelector('.ocular img')).filter; return f.dataset.foco === 'enfocada' && 'logrado' in f.dataset && (i === 'none' || parseFloat(i.match(/[\\d.]+/)[0]) < 1) && document.querySelector('.perilla').getAttribute('aria-valuetext') === 'Enfocada'; })()"), "a media vuelta del recorrido la foto queda nítida");
  await w(400);
  revisa(await js(`(() => { const l = document.querySelector('.enfoque-logro'), b = l.querySelector('a'); return l.checkVisibility({ visibilityProperty: true }) && !document.querySelector('.enfoque-aviso').checkVisibility({ visibilityProperty: true }) && l.querySelector('span').textContent === ${JSON.stringify(micro0.vista.enfoque.logro)} && b.textContent === 'Abrir el microscopio' && b.getAttribute('href') === '../../plantilla/interactivos/microscopio-demo/' && b.getBoundingClientRect().height >= 44 && parseFloat(getComputedStyle(l).fontSize) <= 15; })()`), "al enfocar aparece, en chico, «¡Así se enfoca! …» con «Abrir el microscopio»");
  revisa(await js("(() => { const g = document.querySelector('.perilla-giro').getAttribute('transform'); return /rotate\\(([\\d.]+)/.test(g) && Math.abs(parseFloat(g.match(/rotate\\(([\\d.]+)/)[1]) - 360) < 1; })()"), "la escala de la perilla gira con el dedo (360° = media carrera)");
  const vib = await js("window.__vib");
  revisa(vib.filter((p) => p === 6).length >= 10 && vib.some((p) => Array.isArray(p)), `clic al girar: ${vib.filter((p) => p === 6).length} vibraciones cortas y una doble al enfocar (sin sonido)`);
  { const m = await js(ENCIMADO); revisa(m.length === 0, "enfocada: nada encimado" + (m.length ? ": " + [...new Set(m)].slice(0, 4).join(" | ") : "")); }
  revisa(await js("!document.querySelector('.perilla').matches(':focus-visible')"), "al girar con " + (movil ? "el dedo" : "el mouse") + " no sale el anillo de foco del teclado");
  await foto(nombre + "-enfocada", false);
  await gira(108);
  revisa(await js("document.querySelector('#veras-figura').dataset.foco === 'desenfocada'") && await blur() > 2 && await js("document.querySelector('.enfoque-logro').checkVisibility({ visibilityProperty: true })"), "si te pasas, se vuelve a desenfocar (el logro se queda)");
  // teclado
  await js("document.querySelector('.perilla').focus()");
  const tecla = async (key, code) => { for (const type of ["keyDown", "keyUp"]) await cdp("Input.dispatchKeyEvent", { type, key, code: key, windowsVirtualKeyCode: code }); await w(40); };
  await tecla("Home", 36); const v0 = await js("document.querySelector('.perilla').getAttribute('aria-valuenow')");
  await tecla("ArrowRight", 39); const v1 = await js("document.querySelector('.perilla').getAttribute('aria-valuenow')");
  await tecla("End", 35); const v2 = await js("document.querySelector('.perilla').getAttribute('aria-valuenow')");
  for (let i = 0; i < 5; i++) await tecla("PageDown", 34);
  revisa(v0 === "0" && v1 === "1" && v2 === "100" && await js("document.querySelector('.perilla').getAttribute('aria-valuenow') === '50' && document.querySelector('#veras-figura').dataset.foco === 'enfocada' && document.activeElement === document.querySelector('.perilla')"), "con teclado: Inicio, flechas, Fin y AvPág (5 veces) llegan al foco");
  // fluidez al girar (cel: procesador 4× más lento)
  if (!movil) await cdp("Input.dispatchMouseEvent", { type: "mouseMoved", x: 4, y: 4 });
  if (movil) await cdp("Emulation.setCPUThrottlingRate", { rate: 4 });
  await js("window.__f = []; window.__alto = false; window.__lt = 0; new PerformanceObserver(l => { for (const e of l.getEntries()) window.__lt += e.duration; }).observe({ type: 'longtask' }); (() => { let u = performance.now(); const b = (t) => { window.__f.push(t - u); u = t; if (!window.__alto) requestAnimationFrame(b); }; requestAnimationFrame(b); })()");
  await gira(-540, 90, 12);
  await js("window.__alto = true");
  if (movil) await cdp("Emulation.setCPUThrottlingRate", { rate: 1 });
  { const f = (await js("window.__f")).slice(2).sort((a, b) => a - b), p95 = f[Math.floor(f.length * 0.95)], lentos = f.filter((x) => x > 34).length / f.length, lt = await js("window.__lt");
    revisa(f.length > 30 && p95 <= 34 && lentos < 0.1 && lt < 200, `fluidez al girar${movil ? " (CPU ×4)" : ""}: ${f.length} cuadros, 95 % en ≤ ${p95.toFixed(1)} ms, ${(lentos * 100).toFixed(0)} % lentos (> 34 ms), ${Math.round(lt)} ms de tareas largas`); }

  // tocar una tarjeta despliega el texto oficial (y otra vez lo pliega)
  await js("document.querySelector('.pieza summary').scrollIntoView({ block: 'center', behavior: 'instant' })"); await w(200);
  const pt = await js("(() => { const r = document.querySelector('.pieza summary').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()");
  const toca = async () => { for (const type of ["mousePressed", "mouseReleased"]) await cdp("Input.dispatchMouseEvent", { type, x: pt.x, y: pt.y, button: "left", clickCount: 1 }); await w(300); };
  await toca();
  revisa(await js(`document.querySelector('.pieza').open && document.querySelector('.pieza .sep').textContent.includes(${JSON.stringify(VISTAS[0].sep.contenido.slice(0, 40))}) && document.querySelector('.pieza .sep').checkVisibility()`),
    "al tocar la tarjeta se despliega el texto oficial (" + VISTAS[0].titulo + ")");
  await cdp("Input.dispatchMouseEvent", { type: "mouseMoved", x: 4, y: 4 }); await w(300);
  const malos2 = await js(ENCIMADO);
  revisa(malos2.length === 0, "desplegada: nada encimado" + (malos2.length ? ": " + [...new Set(malos2)].slice(0, 4).join(" | ") : ""));
  await foto(nombre + "-desplegada", false);
  await toca();
  revisa(await js("!document.querySelector('.pieza').open"), "al tocar otra vez se pliega");

  // filtros y búsqueda
  await js(`document.querySelector('.ficha-f[data-grupo="materia"][data-valor="Química"]').click()`);
  revisa(await js("document.querySelectorAll('.pieza').length === " + deMateria("Química").length + " && document.querySelectorAll('.ruta-materia').length === 1 && document.querySelector('.ruta-materia').dataset.m === 'quimica' && !document.querySelector('.ruta-mas')"), `filtro de materia (Química: sus ${deMateria("Química").length}, todas, sin «ver más»)`);
  await js(`document.querySelector('.ficha-f[data-grupo="materia"][data-valor=""]').click(); document.querySelector('.ficha-f[data-grupo="grado"][data-valor="2"]').click()`);
  revisa(await js("document.querySelectorAll('.ruta-materia').length === 1 && document.querySelector('.ruta-materia').dataset.m === 'fisica' && document.querySelectorAll('.pieza').length === " + CORTE), "filtro de grado (2.°: solo Física)");
  await js(`document.querySelector('.ficha-f[data-grupo="grado"][data-valor=""]').click(); document.querySelector('.ficha-f[data-grupo="tipo"][data-valor="herramienta"]').click()`);
  revisa(await js("JSON.stringify([...document.querySelectorAll('.pieza-nombre')].map(e => e.textContent))") === JSON.stringify(cat.materias.flatMap((m) => deMateria(m.nombre).filter((p) => p.tipo === "herramienta")).map((p) => p.titulo)), `filtro de tipo (herramientas: ${PLAN.filter((p) => p.tipo === "herramienta").length})`);
  revisa(await js("!document.querySelector('.ficha-f[data-valor=\"reto\"]')"), "sin filtros de tipos que no existen");
  await js(`document.querySelector('.ficha-f[data-grupo="tipo"][data-valor=""]').click(); { const b = document.querySelector('#buscar'); b.value = 'MEDIDAS fisica'; b.dispatchEvent(new Event('input')); }`);
  revisa(await js("document.querySelectorAll('.pieza').length") === 2, "búsqueda por contenido SEP, sin acentos ni mayúsculas");
  await js(`{ const b = document.querySelector('#buscar'); b.value = 'calor'; b.dispatchEvent(new Event('input')); }`);
  { const con = cat.materias.flatMap((m) => deMateria(m.nombre).filter((p) => pajar(p).includes("calor"))).map((p) => p.titulo);
    revisa(await js("JSON.stringify([...document.querySelectorAll('.pieza-nombre')].map(e => e.textContent))") === JSON.stringify(con) && con.includes("Calorímetro sencillo") && !con.includes("Mechero de Bunsen") && con.length < PLAN.length && await js("!document.querySelector('.ruta-mas')"), `búsqueda «calor» → ${con.length} piezas (el calorímetro…; el mechero ya está listo y no sale en el plan), todas a la vista, sin «ver más»`); }
  await js(`{ const b = document.querySelector('#buscar'); b.value = 'zzz'; b.dispatchEvent(new Event('input')); }`);
  revisa(await js("!document.querySelector('#vacio').hidden && !!document.querySelector('.hero h2')"), "sin resultados: aviso, y el escenario sigue");
  await js("document.querySelector('#limpiar').click()");
  await js(`document.querySelector('.ficha-f[data-grupo="materia"][data-valor="Física"]').click(); { const b = document.querySelector('#buscar'); b.value = 'zzz'; b.dispatchEvent(new Event('input')); }`);
  await js("document.querySelector('#limpiar').click()");
  revisa(await js("document.querySelectorAll('.pieza').length === " + VISTAS.length + " && document.querySelector('.ficha-f[data-grupo=materia][aria-pressed=true]').dataset.valor === ''"), "«Quitar filtros» regresa todo");

  // con mes: sale a la derecha del estado (catálogo de prueba servido por esta prueba; el archivo no cambia)
  mesDePrueba = "jun 2027";
  await abrir(ancho, alto, dpr, movil);
  revisa(await js("(() => { const m = [...document.querySelectorAll('.pieza-mes')].filter(e => e.textContent === 'jun 2027'); if (m.length !== 1) return false; const f = m[0].closest('.pieza-plan'), r = m[0].getBoundingClientRect(), e = f.querySelector('.pieza-plan-estado').getBoundingClientRect(), s = m[0].closest('summary'); return s.querySelector('.pieza-nombre').textContent === 'Calorímetro sencillo' && e.right < r.left && Math.abs(r.right - s.getBoundingClientRect().right) < 1 && Math.abs((r.top + r.bottom) / 2 - (e.top + e.bottom) / 2) < 2; })()"), "si cambia el mes en el catálogo («jun 2027»), cambia en la página, a la derecha del renglón y solo en esa pieza");
  { const m = await js(ENCIMADO); revisa(m.length === 0, "con mes: nada encimado" + (m.length ? ": " + [...new Set(m)].slice(0, 4).join(" | ") : "")); }
  await irA("#mapa-t", 80); await foto(nombre + "-mes", false);
  mesDePrueba = "";
}

// ---------- 3. La ficha para maestros ----------
const FICHA = URL_ + "maestros/microscopio.html";
const ENCIMADO_F = `(() => {
  const malos = [];
  if (document.documentElement.scrollWidth > innerWidth) malos.push("desborde horizontal");
  const toca = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
  for (const [caja, hijos] of [[".ficha", ".ficha-cabeza, .ficha-seccion, .ficha-botones"], [".ficha-cabeza", ".ficha-titulo, .ficha-imagen"], [".ficha-titulo", ".ficha-linea, h1, .ficha-meta"], [".ficha-meta", "div"],
    [".ficha-usos", "li"], [".ficha-seccion", "h2, .ficha-sep, .ficha-fuente, .ficha-mapa, .ficha-usos, .ficha-pasos, .ficha-logros"], [".ficha-botones", "a"], [".barra-in", ".marca, .barra-dato"], [".pie", ".pie-hecho, #fuente"]])
    for (const t of document.querySelectorAll(caja)) {
      const c = t.getBoundingClientRect(), partes = [...t.querySelectorAll(hijos)].filter((e) => e.checkVisibility()).map((e) => [e.className || e.tagName, e.getBoundingClientRect()]);
      for (const [n, r] of partes) if (r.left < c.left - 0.5 || r.right > c.right + 0.5 || r.left < 0 || r.right > innerWidth + 0.5) malos.push(caja + ": " + n + " se sale");
      for (let i = 0; i < partes.length; i++) for (let j = i + 1; j < partes.length; j++) if (toca(partes[i][1], partes[j][1])) malos.push(caja + ": " + partes[i][0] + " encima de " + partes[j][0]);
    }
  return malos;
})()`;
for (const [nombre, ancho, alto, dpr, movil] of [["pc", 1280, 800, 1, false], ["cel", 412, 915, 2, true]]) {
  console.log("maestros · " + nombre);
  await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: dpr, mobile: movil });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil });
  await cdp("Page.navigate", { url: FICHA });
  await espera("document.querySelectorAll('.ficha-usos li').length > 0 && document.fonts.status === 'loaded' && document.querySelector('#f-imagen').complete");
  await w(300);
  revisa(await js(`document.title === "El microscopio · Ficha para maestros · ${cat.marca}" && document.querySelector('h1').textContent === 'El microscopio' && document.querySelector('.ficha-linea').textContent === 'Ficha para maestros' && document.querySelector('.marca').textContent.trim() === "${cat.marca}"`), "ficha del microscopio, armada desde el catálogo");
  revisa(await js(`document.querySelector('#f-sep').textContent === ${JSON.stringify("«" + micro0.sep.contenido.replace(/\.$/, "") + "» (p. " + micro0.sep.pagina + ")")} && document.querySelector('#f-fuente').textContent.includes('Programa Sintético de la Fase 6')`), "aprendizaje de la SEP: texto oficial, página y documento");
  revisa(await js(`[...document.querySelectorAll('#f-meta div')].map(d => d.querySelector('dt').textContent + ': ' + d.querySelector('dd').textContent).join(' | ') === 'Materia: Biología | Grado: 1.° de secundaria | Duración sugerida: ' + ${JSON.stringify(micro0.docente.duracion)}`), "materia, grado y duración sugerida");
  revisa(await js(`JSON.stringify([...document.querySelectorAll('.ficha-usos li')].map(l => ({ modo: l.querySelector('h3').textContent, texto: l.querySelector('p').textContent }))) === ${JSON.stringify(JSON.stringify(micro0.docente.usos))}`), "cómo usarlo en clase: proyector / en equipos / celular opcional, con su texto");
  revisa(await js(`document.querySelector('#s-actividad').textContent.startsWith('Actividad sugerida') && JSON.stringify([...document.querySelectorAll('#f-actividad li')].map(l => l.textContent)) === ${JSON.stringify(JSON.stringify(micro0.docente.actividad))} && getComputedStyle(document.querySelector('#f-actividad li'), '::before').content.includes('counter(paso)')`), "actividad sugerida: 5 pasos numerados, tal como están en el catálogo");
  revisa(await js(`document.querySelector('#s-logros').textContent === 'Qué deben poder hacer al final' && JSON.stringify([...document.querySelectorAll('#f-logros li')].map(l => l.textContent)) === ${JSON.stringify(JSON.stringify(objetivosTodos(micro0.docente.logros)))} && JSON.stringify([...document.querySelectorAll('#f-logros h3')].map(h => h.textContent)) === ${JSON.stringify(JSON.stringify(TITULOS(micro0.docente.logros)))} && !document.querySelector('.por-definir')`), "qué deben poder hacer al final: 4 puntos; ya nada «[por definir]»");
  revisa(await js("(() => { const a = document.querySelector('#f-abrir'), v = document.querySelector('.ficha-volver'); return a.textContent === 'Abrir el microscopio' && a.getAttribute('href') === '../../../plantilla/interactivos/microscopio-demo/' && v.textContent === 'Volver a la Biblioteca' && v.getAttribute('href') === '../' && a.getBoundingClientRect().height >= 44 && v.getBoundingClientRect().height >= 44; })()") && (await fetch(await js("document.querySelector('#f-abrir').href"))).ok && (await fetch(await js("document.querySelector('.ficha-volver').href"))).ok,
    "botones «Abrir el microscopio» y «Volver a la Biblioteca» (las dos rutas existen)");
  const usadasF = await js("[...new Set([...document.querySelectorAll('body, body *')].map(e => getComputedStyle(e).fontFamily.split(',')[0].replace(/\"/g, '').trim()))]");
  revisa(usadasF.every((u) => u === "Unbounded" || u === "Hanken Grotesk") && await js("['h1', '.ficha h2', '.marca'].every(s => getComputedStyle(document.querySelector(s)).fontFamily.includes('Unbounded')) && getComputedStyle(document.body).backgroundColor === 'rgb(255, 255, 255)' && getComputedStyle(document.querySelector('.barra')).borderTopColor === 'rgb(168, 50, 62)' && document.querySelector('.pie-hecho').textContent.startsWith('Hecho en México · ') && document.querySelector('link[rel=icon]').getAttribute('href') === '../icono-amoxtli.png'"), "mismo estilo: Unbounded + Hanken Grotesk, blanco liso, franja grana, pie e ícono");
  revisa(await js(UNA_LINEA(["h1", ".marca"])), "el título cabe en un renglón");
  const malosF = await js(ENCIMADO_F);
  revisa(malosF.length === 0 && await js("[...document.images].every(i => i.naturalWidth > 0)"), "nada encimado ni desbordado; la imagen carga" + (malosF.length ? ": " + [...new Set(malosF)].slice(0, 5).join(" | ") : ""));
  await foto("maestros-" + nombre);
}
// impresión: una hoja carta, sin barra fija ni botones, con la dirección de la pieza
console.log("maestros · impresión");
await cdp("Emulation.setDeviceMetricsOverride", { width: 816, height: 1056, deviceScaleFactor: 2, mobile: false });   // carta a 96 ppp
await cdp("Emulation.setTouchEmulationEnabled", { enabled: false });
await cdp("Emulation.setEmulatedMedia", { media: "print" });
await cdp("Page.navigate", { url: FICHA });
await espera("document.querySelectorAll('.ficha-usos li').length > 0 && document.fonts.status === 'loaded' && document.querySelector('#f-imagen').complete");
await w(300);
revisa(await js("!document.querySelector('.ficha-botones').checkVisibility() && !document.querySelector('.saltar').checkVisibility() && getComputedStyle(document.querySelector('.barra')).position === 'static' && [...document.querySelectorAll('body *')].every(e => getComputedStyle(e).boxShadow === 'none')"), "al imprimir: sin botones, sin barra fija, sin sombras");
revisa(await js("(() => { const u = document.querySelector('.ficha-url'); return u.checkVisibility() && u.textContent.includes('/plantilla/interactivos/microscopio-demo/') && u.textContent.startsWith('El microscopio, en línea: http'); })()"), "la hoja lleva la dirección completa del microscopio");
revisa(await js("['h1', '#f-sep', '#f-meta', '#f-usos', '#f-actividad', '#f-logros', '.pie-hecho', '#fuente'].every(s => document.querySelector(s).checkVisibility())"), "todo el contenido de la ficha sale en la hoja");
{ const pdf = Buffer.from((await cdp("Page.printToPDF", { preferCSSPageSize: true, printBackground: false })).result.data, "base64").toString("latin1");
  const paginas = (pdf.match(/\/Type\s*\/Page\b/g) || []).length, caja = pdf.match(/\/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)/);
  revisa(paginas === 1 && !!caja && Math.round(+caja[1]) === 612 && Math.round(+caja[2]) === 792, `cabe en una hoja carta (${paginas} página, ${caja ? Math.round(+caja[1]) + " × " + Math.round(+caja[2]) + " pt" : "sin medida"})`); }
{ const m = await js("({ w: innerWidth, h: Math.max(document.documentElement.scrollHeight, 400) })");
  const f = await cdp("Page.captureScreenshot", { format: "webp", quality: 90, captureBeyondViewport: true, clip: { x: 0, y: 0, width: m.w, height: m.h, scale: 1 } });
  writeFileSync(join(SALIDA, "maestros-impresion.webp"), Buffer.from(f.result.data, "base64")); }
await cdp("Emulation.setEmulatedMedia", { media: "" });

// prefers-reduced-motion: nada flota ni se oculta
console.log("movimiento reducido (cel)");
await cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
await abrir(412, 915, 2, true);
await js("document.querySelector('#veras').scrollIntoView({ behavior: 'instant' })"); await w(700);
revisa(await js("getComputedStyle(document.querySelector('.perilla-invita')).animationName === 'none' && 'visto' in document.querySelector('#veras-figura').dataset && parseFloat(getComputedStyle(document.querySelector('.enfoque-logro')).transitionDuration) === 0"), "movimiento reducido: la perilla no hace vaivén y el logro aparece sin animación");
await js("document.querySelector('.perilla').focus()");
for (const type of ["keyDown", "keyUp"]) await cdp("Input.dispatchKeyEvent", { type, key: "End", code: "End", windowsVirtualKeyCode: 35 });
for (let i = 0; i < 5; i++) for (const type of ["keyDown", "keyUp"]) await cdp("Input.dispatchKeyEvent", { type, key: "PageDown", code: "PageDown", windowsVirtualKeyCode: 34 });
await w(100);
revisa(await js("document.querySelector('#veras-figura').dataset.foco === 'enfocada' && document.querySelector('.ocular img').style.filter === 'none'"), "movimiento reducido: se enfoca igual (con teclado)");
await js("scrollTo(0, 0)");
revisa(await js("getComputedStyle(document.querySelector('.hero-escena img')).animationName === 'none' && !document.documentElement.classList.contains('anima') && [...document.querySelectorAll('[data-aparece]')].every(e => getComputedStyle(e).opacity === '1') && getComputedStyle(document.documentElement).scrollBehavior === 'auto'"), "sin vaivén y sin scroll suave");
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
  revisa(peor.lcp > 0 && peor.lcp < 2500 && peor.carga < 2500, `carga en cel < 2.5 s (peor de 3: lo más grande pintado a los ${(peor.lcp / 1000).toFixed(2)} s, carga completa a los ${(peor.carga / 1000).toFixed(2)} s; ${tiempos[0].kb} KB al abrir)`); }

// los respaldos siguen funcionando
console.log("respaldos");
await cdp("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
await cdp("Emulation.setTouchEmulationEnabled", { enabled: false });
for (const [dir, nom, marca, extra] of [["respaldo-v3-retocada/", "7f9e74b", ".destacada", " && !!document.querySelector('.marca-glifo') && !!document.querySelector('.destacada-datos')"], ["respaldo-v3/", "b7c3a64", ".destacada", " && !document.querySelector('.destacada-datos')"],
  ["respaldo-producto/", "0b60b81", ".hero-escena img", " && !document.querySelector('.hero-dato')"], ["respaldo-vidrio/", "3c3a6ac", ".hero-escena img", " && !!document.querySelector('.hero-dato')"]]) {
  await cdp("Page.navigate", { url: URL_ + dir });
  await espera(`!!document.querySelector('${marca}') && document.querySelectorAll('.pieza').length === ${PLAN.length} && document.fonts.status === 'loaded'`);
  await js("(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } })()"); await w(500);
  revisa(await js(`!!document.querySelector('${marca}') && document.querySelectorAll('.pieza').length === ${PLAN.length} && document.fonts.check('40px Unbounded') && [...document.images].every(i => i.complete && i.naturalWidth > 0)${extra}`), `${dir} (${nom}) carga con su estilo`);
}
await cdp("Page.navigate", { url: URL_ + "respaldo-oscuro/" });
await espera("!!document.querySelector('.destacada') && document.querySelectorAll('.pieza').length === " + PLAN.length + " && [...document.images].every(i => i.complete)");
revisa(await js("!!document.querySelector('.destacada') && document.querySelectorAll('.pieza').length === " + PLAN.length + " && getComputedStyle(document.body).backgroundColor === 'rgb(20, 22, 27)' && [...document.images].every(i => i.complete && i.naturalWidth > 0)"), "respaldo-oscuro/ carga con su estilo");
revisa(consola.length === 0, "consola y red sin errores" + (consola.length ? ": " + [...new Set(consola)].slice(0, 8).join(" | ") : ""));
console.log(fallas.length ? `\n${fallas.length} falla(s)` : "\nTodo bien", "· capturas en", SALIDA);
ch.kill(); srv.close(); process.exit(fallas.length ? 1 : 0);
