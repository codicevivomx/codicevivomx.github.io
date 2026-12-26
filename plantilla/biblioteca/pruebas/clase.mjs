// clase.mjs — Prueba de las fichas para maestros de clase de 25 min (maestros/clase.json, clase.html, clase.js):
// datos, página en PC (1280) y cel (412) y cada ficha impresa en UNA hoja carta. Chrome sin ventana (CDP, sin dependencias).
// Carril B: puerto 8002. Guarda capturas y PDF en plantilla/biblioteca/capturas/ o en la carpeta que se le pase.
//     node plantilla/biblioteca/pruebas/clase.mjs [carpeta de salida]
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFile, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { objetivosBien, objetivosTodos, TITULOS } from "./objetivos.mjs";
import { abrirChrome } from "../../modelos/kit-instrumentos/fuentes/chrome-temporal.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url)), BIBLIO = join(AQUI, ".."), REPO = join(BIBLIO, "..", "..");
const fallas = [];
const revisa = (ok, texto) => { console.log((ok ? "  ok  " : "  FALLA  ") + texto); if (!ok) fallas.push(texto); };
const lee = (f) => JSON.parse(readFileSync(join(BIBLIO, f), "utf8"));
const cla = lee("maestros/clase.json"), borr = lee("maestros/borradores.json"), cat = lee("catalogo.json"), cur = lee("curriculo.json");
const listos = cat.piezas.filter((p) => p.estado === "listo" && p.ruta);
const contenidosDe = (id) => cur.materias.flatMap((m) => m.contenidos.filter((c) => c.piezas.some((r) => r.id === id)).map((c) => ({ ...c, materia: m.nombre, grado: m.grado, r: c.piezas.find((r) => r.id === id) })));

// ---------- 1. Los datos ----------
console.log("datos");
revisa(Object.keys(cla.fichas).join() === listos.map((p) => p.id).join() && listos.length === 12,
  `una ficha por instrumento listo del catálogo, en su orden (${listos.map((p) => p.id).join(", ")})`);
{ const lleno = (t) => typeof t === "string" && t.trim().length > 8 && /[.?»]$/.test(t.trim());
  const base = Object.keys(Object.values(borr.fichas)[0]);
  const bien = (d) => base.every((k) => k in d) && lleno(d.duracion) && d.duracion.startsWith("25 min")
    && d.usos?.length === 2 && d.usos.map((u) => u.modo).join("|") === "Proyector, por turnos|En equipos, si hay computadoras o tabletas" && d.usos.every((u) => lleno(u.texto))
    && d.actividad?.length === 5 && d.actividad.every((t) => lleno(t) && /^\(\d+ min\) /.test(t)) && d.actividad.reduce((s, t) => s + +t.match(/^\((\d+) min\)/)[1], 0) === 25
    && d.laboratorio?.length === 3 && d.laboratorio.every(lleno) && d.preguntas?.length >= 3 && d.preguntas?.length <= 4 && d.preguntas.every((t) => lleno(t) && t.includes("?"))
    && d.evidencia?.length === 2 && d.evidencia.every(lleno) && d.evidencia.some((t) => t.includes("Resumen de la sesión"))
    && objetivosBien(d.logros) && d.revisar?.length >= 1 && d.revisar.every(lleno);
  const mal = Object.entries(cla.fichas).filter(([, d]) => !bien(d)).map(([k]) => k);
  // «lista al fusionar»: hoy vacío (vacunas y mechero ya están listos, 11 dic); el mecanismo se conserva para las siguientes
  const fus = Object.entries(cla.alFusionar || {});
  revisa(fus.every(([k, d]) => bien(d) && cat.piezas.some((p) => p.id === k && p.estado !== "listo") && contenidosDe(k).some((c) => c.r.tipo === "principal")),
    `fichas «lista al fusionar» (${fus.length}): mismo formato, piezas que aún no están listas y con contenido principal en el mapa`);
  revisa(mal.length === 0, "mismo formato que borradores.json (duración, usos, actividad, logros) y además laboratorio, preguntas, evidencia y revisar: 2 usos (proyector por turnos y equipos si los hay), 5 pasos que suman 25 min, 3 cosas para el laboratorio, 3-4 preguntas, 2 evidencias (una, el resumen anónimo del kit), 4 objetivos en dos grupos (todos, desde su lugar · con el equipo real, si la escuela lo tiene) y lo que hay que revisar" + (mal.length ? ": " + mal.join(", ") : "")); }
// turnos frente al proyector (Gato, 25 dic 2026): cada paso dice cuántos pasan y cuánto tarda cada uno, cabe con 1 min de sobra, y el
// resto del grupo hace algo; el celular personal nunca es la forma de trabajar
{ const HACE = /[Ee]l grupo|[Cc]ada quien|[Tt]odos |[Ll]os demás/, mal = [];
  for (const [k, d] of Object.entries(cla.fichas)) { let pasan = 0;
    for (const t of d.actividad) { let uso = 0, n = 0; const min = +t.match(/^\((\d+) min\)/)[1];
      for (const x of t.slice(8).matchAll(/pasan? (\d+)|\((\d+) min(?: cada un[oa])?\)/gi)) { if (x[1]) { n = +x[1]; pasan += n; if (!HACE.test(t)) mal.push(k + ": el grupo solo mira"); } else if (n) { uso += n * +x[2]; n = 0; } }
      if (uso > min - 1) mal.push(`${k}: ${uso} min de turnos en ${min}`); }
    if (!pasan && k !== "biologia-bio-2") mal.push(k + ": no dice cuántos pasan");
    if (/celular|\bcel\b/i.test(JSON.stringify([d.actividad, d.evidencia, d.logros]))) mal.push(k + ": pide celular"); }
  revisa(mal.length === 0, "clases de 25 min: los turnos caben en su tiempo, dicen cuántos pasan, el grupo siempre hace algo y nadie necesita celular" + (mal.length ? ": " + mal.join(" | ") : "")); }
revisa(/un proyector con computadora e internet<span id="f-usb" hidden> \(o su versión en USB[\s\S]*tiempo sugerido, por probar en clase/.test(readFileSync(join(BIBLIO, "maestros", "clase.html"), "utf8")), "la ficha dice que necesita internet, que el microscopio tiene versión en USB y que los minutos por alumno son un tiempo sugerido");
revisa(cla.lema === "No sustituye al laboratorio, lo aprovecha mejor.", "el lema del laboratorio real");
// enlaces por nivel (docs/carriles/B.md, anotado por A): «niveles» = preguntas de «Ponte a prueba» por nivel, como en el archivo de datos
{ const datosDe = (p) => { const dir = join(REPO, p.ruta); return readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(readFileSync(join(dir, f), "utf8"))).find((j) => j.prueba?.preguntas && j.niveles); };
  const ORD = ["secundaria", "prepa", "examen"], mal = [];
  for (const p of listos) { const n = cla.fichas[p.id].niveles, j = datosDe(p);
    if (!n || typeof n !== "object") { mal.push(p.id + " sin niveles"); continue; }
    if (!j) { if (Object.keys(n).length) mal.push(p.id + ": sin archivo de niveles y con niveles"); continue; }
    const esp = Object.fromEntries(ORD.map((v, i) => [v, j.prueba.preguntas.filter((q) => ORD.indexOf(q.nivel) <= i).length]));
    if (JSON.stringify(n) !== JSON.stringify(esp)) mal.push(`${p.id}: ${JSON.stringify(n)} ≠ ${JSON.stringify(esp)}`); }
  revisa(mal.length === 0 && JSON.stringify(cla.fichas.microscopio.niveles) === "{}", "enlaces por nivel: cada ficha sabe cuántas preguntas trae cada nivel, igual que su archivo de datos (el microscopio, un solo enlace)" + (mal.length ? ": " + mal.join(" | ") : "")); }
revisa(listos.every((p) => contenidosDe(p.id).some((c) => c.r.tipo === "principal")), "cada instrumento tiene un contenido principal en el mapa (de ahí salen el contenido del programa y el aprendizaje esperado)");
revisa(!/nombre del alumno|correo|curp|matr[ií]cula|tel[eé]fono/i.test(JSON.stringify(cla)), "nada pide datos personales del alumno");
{ const publicos = ["index.html", "biblioteca.js", "mapa/index.html", "mapa/mapa.js", "maestros/microscopio.html", "maestros/ficha.js"].filter((f) => /clase\.(html|json)/.test(readFileSync(join(BIBLIO, f), "utf8")));
  revisa(publicos.length === 0 && /<meta name="robots" content="noindex, nofollow">/.test(readFileSync(join(BIBLIO, "maestros", "clase.html"), "utf8")), "son borrador: la Biblioteca pública no las enlaza y llevan noindex" + (publicos.length ? ": " + publicos.join(", ") : "")); }

// ---------- 2. Las páginas ----------
const PUERTO = +(process.env.PUERTO || 8002);
const SALIDA = process.argv[2] || join(BIBLIO, "capturas");
mkdirSync(SALIDA, { recursive: true });
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png" };
let catPrueba = null;   // catálogo servido en lugar del archivo (para ver qué pasa al fusionar); el archivo no cambia
const srv = createServer((q, r) => {
  if (catPrueba && q.url.split("?")[0].endsWith("/biblioteca/catalogo.json")) { r.writeHead(200, { "Content-Type": "application/json" }); r.end(JSON.stringify(catPrueba)); return; }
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
const URL_ = `http://localhost:${PUERTO}/plantilla/biblioteca/maestros/clase.html`;
async function espera(cond) { for (let i = 0; i < 60; i++) { if (await js(cond)) return true; await w(150); } return false; }
async function abrir(url, ancho, alto, dpr, movil) {
  await cdp("Emulation.setEmulatedMedia", { media: "" });
  await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: dpr, mobile: movil });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil });
  await cdp("Page.navigate", { url: "about:blank" });
  await cdp("Page.navigate", { url });
  await espera("'lista' in document.documentElement.dataset && document.fonts.status === 'loaded'");
  await w(300);
}
async function foto(nombre) {
  const m = await js("({ w: innerWidth, h: Math.max(document.documentElement.scrollHeight, innerHeight), dpr: devicePixelRatio })");
  const escala = Math.min(1, 16000 / (m.h * m.dpr));
  const r = await cdp("Page.captureScreenshot", { format: "webp", quality: 85, captureBeyondViewport: true, clip: { x: 0, y: 0, width: m.w, height: m.h, scale: escala } });
  writeFileSync(join(SALIDA, nombre + ".webp"), Buffer.from(r.result.data, "base64"));
}
// nada se sale de la página ni se encima
const ENCIMADO = `(() => {
  const malos = [];
  if (document.documentElement.scrollWidth > innerWidth) malos.push("desborde horizontal " + document.documentElement.scrollWidth + " > " + innerWidth);
  const toca = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
  for (const [caja, hijos] of [[".clase-ficha", ":scope > *"], [".ficha-cabeza", ":scope > *"], [".ficha-meta", "div"], [".clase-usos", "li"], [".ficha-seccion", ":scope > *"], [".barra-in", ".marca, .barra-dato"], [".pie", "p"]])
    for (const t of document.querySelectorAll(caja)) {
      const c = t.getBoundingClientRect(), partes = [...t.querySelectorAll(hijos)].filter((e) => e.checkVisibility()).map((e) => [e.id || e.className || e.tagName, e.getBoundingClientRect()]);
      for (const [n, r] of partes) if (r.right > c.right + 0.5 || r.left < c.left - 0.5) malos.push(caja + ": " + n + " se sale");
      for (let i = 0; i < partes.length; i++) for (let j = i + 1; j < partes.length; j++) if (toca(partes[i][1], partes[j][1])) malos.push(caja + ": " + partes[i][0] + " encima de " + partes[j][0]);
    }
  return malos;
})()`;

for (const [nombre, ancho, alto, dpr, movil] of [["pc", 1280, 800, 1, false], ["cel", 412, 915, 2, true]]) {
  console.log("clase · " + nombre);
  await abrir(URL_, ancho, alto, dpr, movil);
  revisa(await js(`JSON.stringify([...document.querySelectorAll('#f-lista a')].map(a => a.getAttribute('href')))`) === JSON.stringify(listos.map((p) => `clase.html?pieza=${p.id}`)), "índice: un enlace por instrumento listo");
  if (nombre === "pc") await foto("clase-indice-pc");
  for (const p of listos) {
    const d = cla.fichas[p.id], cs = contenidosDe(p.id), prin = cs.filter((c) => c.r.tipo === "principal");
    await abrir(URL_ + "?pieza=" + p.id, ancho, alto, dpr, movil);
    const v = await js(`(() => { const t = (s) => [...document.querySelectorAll(s)].map(e => e.textContent.trim());
      return { titulo: document.querySelector('#f-titulo').textContent, sep: t('#f-sep .borr-contenido'), pda: t('#f-pda li'), usos: t('#f-usos h3'), pasos: t('#f-actividad li'),
        lab: t('#f-lab li'), lema: document.querySelector('#f-lema').textContent, preg: t('#f-preguntas li'), evid: t('#f-evidencia li'), logros: t('#f-logros li'), grupos: t('#f-logros h3'), usb: document.querySelector('#f-usb').checkVisibility(), rev: t('#f-revisar li'),
        marcas: document.querySelectorAll('.borr-marca').length, niveles: [...document.querySelectorAll('#f-niveles a')].map(a => a.getAttribute('href')), url: document.querySelector('#f-url').textContent, aviso: document.querySelector('#f-aviso').textContent, abrir: document.querySelector('#f-abrir').getAttribute('href'), visible: document.querySelector('#c-ficha').checkVisibility() }; })()`);
    const pdas = prin.flatMap((c) => c.r.procesos.map((n) => `«${c.procesos[n - 1].texto.replace(/\.$/, "")}» (p. ${c.procesos[n - 1].pagina})`));
    revisa(v.visible && v.titulo === p.titulo && JSON.stringify(v.sep) === JSON.stringify(prin.map((c) => `«${c.contenido.replace(/\.$/, "")}» (p. ${c.pagina})`)),
      `${p.id}: contenido del programa, texto oficial con su página (${prin.map((c) => "p. " + c.pagina).join(", ")})`);
    revisa(pdas.length ? JSON.stringify(v.pda) === JSON.stringify(pdas) : v.pda.length === 1 && v.pda[0].includes("revisar con maestro"),
      `${p.id}: aprendizaje esperado = ${pdas.length ? pdas.length + " proceso(s) de desarrollo de aprendizaje del programa, sin cambios" : "ninguno lo nombra: queda marcado «revisar con maestro»"}`);
    revisa(JSON.stringify([v.usos, v.pasos, v.lab, v.preg, v.evid, v.logros, v.rev]) === JSON.stringify([d.usos.map((u) => u.modo), d.actividad, d.laboratorio, d.preguntas, d.evidencia, objetivosTodos(d.logros), d.revisar]) && v.lema === cla.lema && JSON.stringify(v.grupos) === JSON.stringify(TITULOS(d.logros)) && v.usb === (p.id === "microscopio"),
      `${p.id}: usos, actividad, laboratorio, preguntas, evidencia, logros y dudas, de clase.json`);
    { const base = new URL("../../../" + p.ruta, URL_).href, n = Object.keys(d.niveles), esperado = n.length ? n.map((x) => base + (x === "secundaria" ? "" : "?nivel=" + x)) : [base];
      revisa(JSON.stringify(v.niveles) === JSON.stringify(esperado) && esperado.every((u) => v.url.includes(u)), `${p.id}: enlaces por nivel (${n.length ? n.join(", ") : "uno solo"}), también escritos para la hoja impresa`); }
    revisa(v.aviso.startsWith("Borrador, revisar con maestro.") && v.marcas >= 5 && v.abrir === "../../../" + p.ruta, `${p.id}: marcada «borrador, revisar con maestro» y con su enlace al instrumento`);
    { const m = await js(ENCIMADO); revisa(m.length === 0, `${p.id}: nada encimado ni desbordado` + (m.length ? ": " + [...new Set(m)].slice(0, 5).join(" | ") : "")); }
    if (p === listos[0] || p.id === "probeta" || p.id === "separacion-de-mezclas") await foto(`clase-${p.id}-${nombre}`);
  }
  for (const [k, d] of Object.entries(cla.alFusionar)) {
    const p = cat.piezas.find((x) => x.id === k), prin = contenidosDe(k).filter((c) => c.r.tipo === "principal");
    await abrir(URL_ + "?pieza=" + k + "&previa", ancho, alto, dpr, movil);
    const v = await js(`({ titulo: document.querySelector('#f-titulo').textContent, aviso: document.querySelector('#f-aviso').textContent, sep: [...document.querySelectorAll('#f-sep .borr-contenido')].map(e => e.textContent.trim()), pasos: [...document.querySelectorAll('#f-actividad li')].map(e => e.textContent.trim()), abrir: document.querySelector('#f-abrir').checkVisibility(), niveles: document.querySelector('#c-niveles').checkVisibility(), url: document.querySelector('#f-url').checkVisibility() })`);
    revisa(v.titulo === p.titulo && v.aviso.startsWith("Lista al fusionar.") && v.aviso.includes("Borrador, revisar con maestro.") && JSON.stringify(v.sep) === JSON.stringify(prin.map((c) => `«${c.contenido.replace(/\.$/, "")}» (p. ${c.pagina})`)) && JSON.stringify(v.pasos) === JSON.stringify(d.actividad) && !v.abrir && !v.niveles && !v.url,
      `${k} (previa): marca «lista al fusionar» y «borrador», contenido oficial y actividad, sin enlaces a la pieza todavía`);
    { const m = await js(ENCIMADO); revisa(m.length === 0, `${k} (previa): nada encimado ni desbordado` + (m.length ? ": " + [...new Set(m)].slice(0, 5).join(" | ") : "")); }
    await foto(`clase-${k}-previa-${nombre}`);
    await abrir(URL_ + "?pieza=" + k, ancho, alto, dpr, movil);
    revisa(await js("document.querySelector('#c-ficha').hidden && document.querySelector('#f-titulo').textContent === 'No se pudo cargar la ficha.'"), `${k}: sin «previa» no se abre (la pieza no está lista)`);
  }
}

// la lista sale del catálogo: si el mechero no estuviera listo, su ficha no saldría ni abriría (al fusionar pasa al revés)
console.log("clase · sale del catálogo");
catPrueba = structuredClone(cat);
Object.assign(catPrueba.piezas.find((p) => p.id === "mechero"), { estado: "en desarrollo", ruta: "", miniatura: "" });
await abrir(URL_, 1280, 800, 1, false);
revisa(await js("![...document.querySelectorAll('#f-lista a')].some(a => a.getAttribute('href') === 'clase.html?pieza=mechero')"), "sin estar listo, el mechero no sale en la lista de fichas");
await abrir(URL_ + "?pieza=mechero", 1280, 800, 1, false);
revisa(await js("document.querySelector('#c-ficha').hidden"), "sin estar listo, su ficha no abre");
catPrueba = null;

// impresión: cada ficha en una sola hoja carta
console.log("clase · impresión");
for (const p of listos) {
  await abrir(URL_ + "?pieza=" + p.id, 816, 1056, 2, false);
  await cdp("Emulation.setEmulatedMedia", { media: "print" }); await w(300);
  const b = Buffer.from((await cdp("Page.printToPDF", { preferCSSPageSize: true, printBackground: true })).result.data, "base64");
  if (p === listos[0] || p.id === "probeta" || p.id === "separacion-de-mezclas") writeFileSync(join(SALIDA, `clase-${p.id}-impresion.pdf`), b);   // dos de muestra
  const txt = b.toString("latin1"), caja = txt.match(/\/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)/), paginas = (txt.match(/\/Type\s*\/Page\b/g) || []).length;
  revisa(!!caja && Math.round(+caja[1]) === 612 && Math.round(+caja[2]) === 792 && paginas === 1, `${p.id}: se imprime en una hoja carta (${paginas})`);
  revisa(await js("!document.querySelector('.ficha-botones').checkVisibility() && document.querySelector('#f-url').checkVisibility() && getComputedStyle(document.querySelector('.barra')).position === 'static'"), `${p.id}: al imprimir, sin botones y con la dirección del instrumento escrita`);
}
for (const k of Object.keys(cla.alFusionar)) {
  await abrir(URL_ + "?pieza=" + k + "&previa", 816, 1056, 2, false);
  await cdp("Emulation.setEmulatedMedia", { media: "print" }); await w(300);
  const b = Buffer.from((await cdp("Page.printToPDF", { preferCSSPageSize: true, printBackground: true })).result.data, "base64");
  writeFileSync(join(SALIDA, `clase-${k}-previa-impresion.pdf`), b);
  const paginas = (b.toString("latin1").match(/\/Type\s*\/Page\b/g) || []).length;
  revisa(paginas === 1, `${k} (previa): se imprime en una hoja carta (${paginas})`);
}
revisa(consola.length === 0, "consola y red sin errores" + (consola.length ? ": " + [...new Set(consola)].slice(0, 8).join(" | ") : ""));
console.log(fallas.length ? `\n${fallas.length} falla(s)` : "\nTodo bien", "· capturas en", SALIDA);
ch.kill(); srv.close(); process.exit(fallas.length ? 1 : 0);
