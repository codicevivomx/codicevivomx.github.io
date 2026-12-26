// piloto.mjs — Prueba del material del piloto (docs/piloto.md): piloto.json y sus páginas piloto/ (índice, prueba y
// registro) en PC (1280), cel (412) e impresión (carta), en Chrome sin ventana (CDP, sin dependencias; Node ≥ 22).
// Carril B: puerto 8002. Guarda capturas y PDF en plantilla/biblioteca/capturas/ o en la carpeta que se le pase.
//     node plantilla/biblioteca/pruebas/piloto.mjs [carpeta de salida]
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { existsSync, mkdirSync, mkdtempSync, readFile, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { abrirChrome } from "../../modelos/kit-instrumentos/fuentes/chrome-temporal.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url)), BIBLIO = join(AQUI, ".."), REPO = join(BIBLIO, "..", "..");
const fallas = [];
const revisa = (ok, texto) => { console.log((ok ? "  ok  " : "  FALLA  ") + texto); if (!ok) fallas.push(texto); };
const lee = (f) => JSON.parse(readFileSync(join(BIBLIO, f), "utf8"));
const pl = lee("piloto/piloto.json"), cat = lee("catalogo.json"), cur = lee("curriculo.json");
const contenidos = Object.fromEntries(cur.materias.flatMap((m) => m.contenidos.map((c) => [c.id, { ...c, materia: m.nombre, grado: m.grado }])));
const listos = cat.piezas.filter((p) => p.estado === "listo" && p.ruta);

// ---------- 1. Los datos ----------
console.log("datos");
// el piloto mide los 5 instrumentos con que se diseñó (docs/piloto.md); sumar las piezas listas después es decisión de Gato
const DEL_PILOTO = ["microscopio", "microscopio-estereoscopico", "balanza", "mechero", "separacion-de-mezclas"];   // 14 dic: mechero y separación en lugar de termómetro y probeta
revisa(pl.pruebas.map((t) => t.pieza).join() === listos.filter((p) => DEL_PILOTO.includes(p.id)).map((p) => p.id).join() && DEL_PILOTO.every((id) => listos.some((p) => p.id === id)) && pl.pruebas.every((t) => t.id === t.pieza),
  `una prueba por instrumento del piloto, todos listos en el catálogo y en su orden (${pl.pruebas.map((t) => t.pieza).join(", ")}); las piezas listas después no entran solas`);
revisa(pl.pruebas.every((t) => t.preguntas.length >= 8 && t.preguntas.length <= 10 && Number.isInteger(t.minutos) && t.minutos > 0), "cada prueba tiene de 8 a 10 preguntas y su tiempo");
revisa(pl.pruebas.every((t) => t.preguntas.every((q) => q.pregunta.trim() && q.opciones.length === 3 && new Set(q.opciones).size === 3 && Number.isInteger(q.correcta) && q.correcta >= 0 && q.correcta < 3 && q.porque.endsWith(".") && q.origen.trim())),
  "cada pregunta: 3 opciones distintas, la correcta, por qué y de dónde sale");
revisa(pl.pruebas.every((t) => t.preguntas.every((q) => { const c = contenidos[q.sep]; return c && (q.proceso === null || (Number.isInteger(q.proceso) && q.proceso >= 1 && q.proceso <= c.procesos.length)); })),
  "cada pregunta apunta a un contenido del programa (y a un proceso que existe)");
revisa(pl.pruebas.every((t) => t.preguntas.every((q) => contenidos[q.sep].piezas.some((r) => r.id === t.pieza))),
  "solo contenidos que el mapa ya liga con ese instrumento (principal o de apoyo)");
revisa(pl.pruebas.every((t) => t.preguntas.some((q) => contenidos[q.sep].piezas.some((r) => r.id === t.pieza && r.tipo === "principal"))), "cada prueba mide el contenido principal de su instrumento");
revisa(pl.pruebas.every((t) => [0, 1, 2].every((k) => t.preguntas.some((q) => q.correcta === k))), "la respuesta correcta no siempre es la misma letra");
// ninguna pregunta es copia de «Ponte a prueba» del instrumento (el grupo A ya la vio)
{ const llano = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, "").trim();
  const ponte = [];
  for (const id of ["estereoscopio", "balanza", "mechero", "separacion"]) ponte.push(...JSON.parse(readFileSync(join(REPO, "plantilla/interactivos", id, id + ".json"), "utf8")).prueba.preguntas.map((q) => q.pregunta));
  const demo = readFileSync(join(REPO, "plantilla/interactivos/microscopio-demo/demo.js"), "utf8");
  ponte.push(...[...demo.slice(demo.indexOf("const PREGUNTAS")).matchAll(/\["(¿[^"]+)"/g)].map((m) => m[1]));
  const copias = pl.pruebas.flatMap((t) => t.preguntas.map((q) => q.pregunta)).filter((p) => ponte.some((x) => llano(x) === llano(p)));
  revisa(ponte.length > 20 && copias.length === 0, `ninguna pregunta es copia de «Ponte a prueba» (revisadas ${ponte.length})` + (copias.length ? ": " + copias.join(" | ") : "")); }
revisa(pl.pruebas.every((t) => t.practica.tarea.endsWith(".") && t.practica.termina && t.practica.errores.length >= 4 && t.practica.errores.length <= 7 && t.practica.errores.every((e) => e.texto && e.origen) && t.practica.equipo.length >= 2),
  "cada instrumento: tarea de la práctica real, cuándo termina, de 4 a 7 errores a observar con su origen y equipo que se puede dañar");
// los errores que dicen venir de un archivo de datos existen en él
{ const malos = [];
  for (const t of pl.pruebas) for (const e of t.practica.errores) { const m = e.origen.match(/^(\w+)\.json · error «(\w+)»/); if (!m) continue;
    const d = JSON.parse(readFileSync(join(REPO, "plantilla/interactivos", m[1], m[1] + ".json"), "utf8")); if (!d.errores.some((x) => x.id === m[2])) malos.push(e.origen); }
  revisa(malos.length === 0, "los errores citados existen en el archivo de datos del instrumento" + (malos.length ? ": " + malos.join(" | ") : "")); }
{ const t = (f) => readFileSync(join(BIBLIO, "piloto", f), "utf8");
  revisa(/Alumnos que manejaron el instrumento:/.test(t("registro.html")) && /Participaron desde su lugar:/.test(t("registro.html")) && /cuántos participaron desde su lugar/.test(t("semana.html")) && /no «el grupo practicó»/.test(t("semana.html")),
    "se anota cuántos manejaron el instrumento y cuántos participaron desde su lugar, y así se dan los resultados");
  revisa(!/pareja|traigan un celular|celular en clase/i.test(t("semana.html") + t("director.html") + t("escuela.html")) && /no necesitan traer celular/.test(t("semana.html")) && /no necesitan traer celular/.test(t("director.html")), "el piloto se hace en el proyector: nadie necesita traer celular"); }
revisa(!/nombre|correo|curp|matr[ií]cula|tel[eé]fono/i.test(JSON.stringify([pl.opinion, pl.abiertas, pl.pruebas.map((t) => t.practica)])), "nada pide datos personales");

// ---------- 2. Las páginas ----------
const PUERTO = +(process.env.PUERTO || 8002);
const SALIDA = process.argv[2] || join(BIBLIO, "capturas");
mkdirSync(SALIDA, { recursive: true });
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png" };
const srv = createServer((q, r) => {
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
const URL_ = `http://localhost:${PUERTO}/plantilla/biblioteca/piloto/`;
async function espera(cond) { for (let i = 0; i < 60; i++) { if (await js(cond)) return true; await w(150); } return false; }
async function abrir(url, ancho, alto, dpr, movil) {
  await cdp("Emulation.setEmulatedMedia", { media: "" });
  await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: dpr, mobile: movil });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil });
  await cdp("Page.navigate", { url: "about:blank" });
  await cdp("Page.navigate", { url });
  await espera("document.querySelector('#fuente').textContent.length > 0 && document.fonts.status === 'loaded'");
  await w(300);
}
async function foto(nombre) {
  const m = await js("({ w: innerWidth, h: Math.max(document.documentElement.scrollHeight, innerHeight), dpr: devicePixelRatio })");
  const escala = Math.min(1, 16000 / (m.h * m.dpr));
  const r = await cdp("Page.captureScreenshot", { format: "webp", quality: 85, captureBeyondViewport: true, clip: { x: 0, y: 0, width: m.w, height: m.h, scale: escala } });
  writeFileSync(join(SALIDA, nombre + ".webp"), Buffer.from(r.result.data, "base64"));
}
// nada se sale de la página ni se encima (preguntas, opciones, tablas y marcas)
const ENCIMADO = `(() => {
  const malos = [];
  if (document.documentElement.scrollWidth > innerWidth) malos.push("desborde horizontal " + document.documentElement.scrollWidth + " > " + innerWidth);
  const toca = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
  for (const [caja, hijos] of [[".pl-pregunta", ":scope > p, :scope > ol"], [".pl-opciones", "li"], [".pl-marcas", "p"], [".pl-cabeza", ":scope > *"], [".pl-item", ":scope > *"], [".pl-enlaces", "a"], [".barra-in", ".marca, .barra-dato"], [".pie", "p"]])
    for (const t of document.querySelectorAll(caja)) {
      const c = t.getBoundingClientRect(), partes = [...t.querySelectorAll(hijos)].filter((e) => e.checkVisibility()).map((e) => [e.className || e.tagName, e.getBoundingClientRect()]);
      for (const [n, r] of partes) if (r.right > c.right + 0.5 || r.left < c.left - 0.5) malos.push(caja + ": " + n + " se sale");
      for (let i = 0; i < partes.length; i++) for (let j = i + 1; j < partes.length; j++) if (toca(partes[i][1], partes[j][1])) malos.push(caja + ": " + partes[i][0] + " encima de " + partes[j][0]);
    }
  return malos;
})()`;
const sepDe = (t) => [...new Set(t.preguntas.map((q) => q.sep))].map((s) => contenidos[s]);

for (const [nombre, ancho, alto, dpr, movil] of [["pc", 1280, 800, 1, false], ["cel", 412, 915, 2, true]]) {
  console.log("piloto · " + nombre);
  await abrir(URL_, ancho, alto, dpr, movil);
  await espera("document.querySelectorAll('.pl-item').length > 0");
  revisa(await js(`document.title === "Piloto · ${cat.marca}" && document.querySelector('h1').textContent === 'Piloto' && document.querySelector('#p-total').textContent === '${pl.pruebas.length}'`), `índice: ${pl.pruebas.length} instrumentos que se pueden probar`);
  revisa(await js("JSON.stringify([...document.querySelectorAll('.pl-item')].map(i => [i.querySelector('h3').textContent, i.querySelector('.pl-cuenta').textContent, [...i.querySelectorAll('.pl-enlaces a')].map(a => a.getAttribute('href'))]))")
    === JSON.stringify(pl.pruebas.map((t) => [cat.piezas.find((p) => p.id === t.pieza).titulo, `${t.preguntas.length} preguntas · ${t.minutos} min · ${t.practica.errores.length} errores a observar en la práctica`, [`prueba.html?i=${t.id}`, `registro.html?i=${t.id}`, `../maestros/clase.html?pieza=${t.pieza}`]])),
    "cada instrumento con su título del catálogo, cuántas preguntas y sus tres enlaces (prueba, registro y ficha de clase)");
  revisa(await js("[...document.querySelectorAll('.pl-sep')].every(s => /\\(p\\. \\d+\\)/.test(s.textContent))"), "cada uno con su contenido de la SEP y la página");
  { const m = await js(ENCIMADO); revisa(m.length === 0, "índice: nada encimado ni desbordado" + (m.length ? ": " + [...new Set(m)].slice(0, 5).join(" | ") : "")); }
  await foto(`piloto-${nombre}`);
  revisa(await js("JSON.stringify([...document.querySelectorAll('#s-semana ~ .pl-enlaces a')].map(a => a.getAttribute('href')))") === JSON.stringify(["semana.html", "prueba.html?i=microscopio", "registro.html?i=microscopio", "director.html", "usb.html"]), "índice: la primera semana enlaza guía, prueba, registro, hoja de la dirección y USB");

  // primera semana con el microscopio: guía del maestro y hoja de la dirección (borrador; datos de piloto.json y del catálogo)
  const micro = pl.pruebas.find((t) => t.id === "microscopio"), pMicro = cat.piezas.find((p) => p.id === "microscopio");
  for (const pag of ["semana", "director"]) {
    await abrir(URL_ + pag + ".html", ancho, alto, dpr, movil);
    await espera("document.querySelector('#p-sep').textContent.length > 0");
    revisa(await js(`document.querySelector('#p-sep').textContent === ${JSON.stringify(sepDe(micro).map((c) => `${c.materia} ${c.grado}.°: «${c.contenido.replace(/.$/, "")}» (p. ${c.pagina})`).join(""))} && document.querySelector('.pl-linea .pl-borrador')?.textContent === 'borrador, revisar con maestro' && !document.querySelector('[data-marca]:empty')`), `${pag}: contenido de la SEP del microscopio y marca «borrador, revisar con maestro»`);
    if (pag === "semana") {
      revisa(await js(`document.querySelectorAll('.pl-dias tbody tr').length === 5 && [...document.querySelectorAll('[data-dato=tarea]')].every(e => e.textContent === ${JSON.stringify(micro.practica.tarea)}) && document.querySelector('[data-dato=minutos]').textContent === '${micro.minutos}' && document.querySelector('#p-url a').textContent === ${JSON.stringify(cat.sitio + pMicro.ruta)} && /Si falla el internet/.test(document.querySelector('#s-planb').textContent) && document.querySelectorAll('.pl-dias td:last-child').length === 5`),
        "semana: 5 días con plan B cada uno, la tarea y el tiempo de piloto.json y la dirección del microscopio");
      const enl = await js("[...document.querySelectorAll('main a[href]')].map(a => a.getAttribute('href')).filter(h => !h.startsWith('http'))");
      const rotos = []; for (const h of enl) { const r = await fetch(new URL(h, URL_ + "semana.html")); if (!r.ok) rotos.push(h); }
      revisa(rotos.length === 0 && enl.length >= 6, `semana: sus ${enl.length} enlaces abren` + (rotos.length ? ": " + rotos.join(" | ") : ""));
    } else revisa(await js("document.querySelectorAll('.pl-llenar .pl-linea-vacia').length >= 5 && /No se califica/.test(document.querySelector('#s-datos').closest('section').textContent)"), "director: qué se pide, cómo se protegen los datos y espacios para llenar");
    revisa(!(await js("/nombre del alumno|nombre:/i.test(document.querySelector('main').textContent)")), `${pag}: no pide nombres de alumnos`);
    { const m = await js(ENCIMADO); revisa(m.length === 0, `${pag}: nada encimado ni desbordado` + (m.length ? ": " + [...new Set(m)].slice(0, 5).join(" | ") : "")); }
    await foto(`piloto-${pag}-${nombre}`);
  }

  // plan B: la USB (comprobada por pruebas/usb.mjs)
  await abrir(URL_ + "usb.html", ancho, alto, dpr, movil);
  revisa(await js("document.querySelectorAll('.pl-pasos li').length === 8 && document.querySelector('main').textContent.includes('Abrir microscopio (Windows).bat') && document.querySelector('#s-probado').closest('section').textContent.includes('usb.mjs') && !!document.querySelector('.pl-linea .pl-borrador')"), "usb: 8 pasos para prepararla y usarla, qué hacer si no abre y qué está comprobado");
  { const m = await js(ENCIMADO); revisa(m.length === 0, "usb: nada encimado ni desbordado" + (m.length ? ": " + [...new Set(m)].slice(0, 5).join(" | ") : "")); }
  await foto(`piloto-usb-${nombre}`);

  // pendientes del equipo en la escuela: por urgencia, con las seis mediciones del encargo y la tabla de fotos
  await abrir(URL_ + "escuela.html", ancho, alto, dpr, movil);
  await espera("document.querySelectorAll('.pl-fotos tbody tr').length > 0");
  revisa(await js(`(() => { const h = [...document.querySelectorAll('.pl-seccion h2')], sub = [...document.querySelectorAll('#s-medir ~ .pl-sub')].map(e => e.textContent).join('|');
    return h.map(e => e.querySelector('.pl-urgencia')?.textContent).join() === '1,2,3,4' && /dirección/.test(h[0].textContent) && /maestro/.test(h[1].textContent) && /Mediciones/.test(h[2].textContent) && /Fotos/.test(h[3].textContent)
      && ['Mechero', 'Vinagre', 'Bicarbonato', 'Jabón', 'Sulfato de cobre', 'Latas al sol'].every(t => sub.includes(t))
      && document.querySelectorAll('.pl-fotos tbody tr').length >= 15 && document.querySelector('.pl-linea .pl-borrador'); })()`),
    "escuela: dirección, maestro, mediciones (mechero, vinagre, bicarbonato, jabón, sulfato de cobre y latas) y fotos, en ese orden de urgencia");
  { const m = await js(ENCIMADO); revisa(m.length === 0, "escuela: nada encimado ni desbordado" + (m.length ? ": " + [...new Set(m)].slice(0, 5).join(" | ") : "")); }
  await foto(`piloto-escuela-${nombre}`);

  for (const t of pl.pruebas) {
    await abrir(URL_ + "prueba.html?i=" + t.id, ancho, alto, dpr, movil);
    await espera("document.querySelectorAll('.pl-pregunta').length > 0");
    const p = cat.piezas.find((x) => x.id === t.pieza);
    const ok = await js(`(() => { const q = [...document.querySelectorAll('.pl-pregunta')], d = ${JSON.stringify(t.preguntas)};
      return document.querySelector('#p-titulo').textContent === ${JSON.stringify(p.titulo)} && q.length === d.length
        && q.every((e, i) => e.querySelector('p').textContent === d[i].pregunta && [...e.querySelectorAll('.pl-opciones li')].map(l => l.textContent.trim()).join('|') === d[i].opciones.map((o, k) => 'abc'[k] + ') ' + o).join('|'))
        && [...document.querySelectorAll('#p-clave tr')].every((r, i) => r.cells[1].textContent.startsWith('abc'[d[i].correcta] + ')') && r.cells[1].textContent.endsWith(d[i].opciones[d[i].correcta]));
    })()`);
    revisa(ok, `${t.id}: ${t.preguntas.length} preguntas con sus opciones y la clave en otra hoja`);
    revisa(await js("document.querySelector('#p-sep').textContent") === sepDe(t).map((c) => `${c.materia} ${c.grado}.°: «${c.contenido.replace(/\.$/, "")}» (p. ${c.pagina})`).join(""), `${t.id}: contenido de la SEP con su página, del currículo`);
    revisa(await js("(() => { const t = document.querySelector('.pl-hoja').textContent; return t.includes('No escribas tu nombre') && !/nombre:|nombre del alumno/i.test(t) && document.querySelectorAll('.pl-marcas .pl-caja').length === 4; })()"), `${t.id}: hoja sin nombre, solo grupo (A/B) y momento (antes/después)`);
    { const m = await js(ENCIMADO); revisa(m.length === 0, `${t.id}: nada encimado ni desbordado` + (m.length ? ": " + [...new Set(m)].slice(0, 5).join(" | ") : "")); }
    if (t === pl.pruebas[0]) await foto(`piloto-prueba-${nombre}`);

    await abrir(URL_ + "registro.html?i=" + t.id, ancho, alto, dpr, movil);
    await espera("document.querySelectorAll('#p-conteo tr').length > 0");
    revisa(await js(`document.querySelectorAll('#p-conteo tr').length === ${t.preguntas.length + 1} && document.querySelectorAll('#p-errores li').length === ${t.practica.errores.length} && document.querySelectorAll('#p-practica-cabeza th').length === ${t.practica.errores.length + 3} && document.querySelectorAll('#p-practica tr').length === 8 && document.querySelectorAll('#p-opinion tr').length === ${pl.opinion.length} && document.querySelectorAll('#p-abiertas li').length === ${pl.abiertas.length}`),
      `${t.id}: registro con conteo por pregunta, práctica por equipo (${t.practica.errores.length} errores), resumen de Amoxtli y opinión`);
    { const m = await js(ENCIMADO); revisa(m.length === 0, `${t.id} (registro): nada encimado ni desbordado` + (m.length ? ": " + [...new Set(m)].slice(0, 5).join(" | ") : "")); }
    if (t === pl.pruebas[0]) await foto(`piloto-registro-${nombre}`);
  }
}

// impresión: la prueba en una hoja para el alumno y la clave en otra; el registro en dos hojas como máximo
console.log("piloto · impresión");
async function pdf(url, nombre) {
  await abrir(url, 816, 1056, 2, false);
  await espera("document.querySelectorAll('.pl-pregunta, #p-conteo tr, .pl-fotos tr').length > 0 || document.querySelector('#p-sep')?.textContent.length > 0");
  await cdp("Emulation.setEmulatedMedia", { media: "print" }); await w(300);
  const b = Buffer.from((await cdp("Page.printToPDF", { preferCSSPageSize: true, printBackground: true })).result.data, "base64");
  if (nombre) writeFileSync(join(SALIDA, nombre + ".pdf"), b);
  const txt = b.toString("latin1"), caja = txt.match(/\/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)/);
  return { paginas: (txt.match(/\/Type\s*\/Page\b/g) || []).length, carta: !!caja && Math.round(+caja[1]) === 612 && Math.round(+caja[2]) === 792 };
}
for (const t of pl.pruebas) {
  const a = await pdf(URL_ + "prueba.html?i=" + t.id, t === pl.pruebas[0] ? "piloto-prueba-impresion" : "");
  revisa(a.carta && a.paginas === 2, `${t.id}: la prueba se imprime en carta, en 2 hojas: la del alumno y la clave (${a.paginas})`);
  revisa(await js("!document.querySelector('.pl-botones').checkVisibility() && getComputedStyle(document.querySelector('.barra')).position === 'static'"), `${t.id}: al imprimir, sin botones ni barra fija`);
  const r = await pdf(URL_ + "registro.html?i=" + t.id, t === pl.pruebas[0] ? "piloto-registro-impresion" : "");
  revisa(r.carta && r.paginas <= 2, `${t.id}: el registro se imprime en carta, en ${r.paginas} hoja(s)`);
}
{ const a = await pdf(URL_ + "semana.html", "piloto-semana-impresion"); revisa(a.carta && a.paginas <= 2, `semana: la guía se imprime en carta, en ${a.paginas} hoja(s) (máximo 2)`); }
{ const a = await pdf(URL_ + "director.html", "piloto-director-impresion"); revisa(a.carta && a.paginas === 1, `director: se imprime en una sola hoja carta (${a.paginas})`); }
{ const a = await pdf(URL_ + "usb.html", "piloto-usb-impresion"); revisa(a.carta && a.paginas <= 2, `usb: la guía se imprime en carta, en ${a.paginas} hoja(s) (máximo 2)`); }
{ const a = await pdf(URL_ + "escuela.html", "piloto-escuela-impresion"); revisa(a.carta && a.paginas <= 4, `escuela: la lista se imprime en carta, en ${a.paginas} hoja(s) (máximo 4)`); }
revisa(consola.length === 0, "consola y red sin errores" + (consola.length ? ": " + [...new Set(consola)].slice(0, 8).join(" | ") : ""));
{ // ninguna página para maestros o autoridades nombra a una persona del equipo (repositorio público); los comentarios no se ven
  const con = ["maestros", "dgest", "mapa", "piloto"].flatMap((c) => readdirSync(join(BIBLIO, c)).filter((f) => f.endsWith(".html")).map((f) => join(c, f))).filter((f) => /\bGato\b/.test(readFileSync(join(BIBLIO, f), "utf8").replace(/<!--[\s\S]*?-->/g, "")));
  revisa(!con.length, "las páginas para maestros dicen «equipo de Amoxtli», sin nombres" + (con.length ? ": " + con.join(", ") : ""));
}
revisa(!existsSync(join(BIBLIO, "piloto", "datos")) && !readFileSync(join(BIBLIO, "index.html"), "utf8").includes("piloto/") && !readFileSync(join(BIBLIO, "piloto", "index.html"), "utf8").includes("escuela.html"), "la Biblioteca pública no enlaza el piloto, y el piloto no enlaza los pendientes de Gato");
console.log(fallas.length ? `\n${fallas.length} falla(s)` : "\nTodo bien", "· capturas en", SALIDA);
ch.kill(); srv.close(); process.exit(fallas.length ? 1 : 0);
