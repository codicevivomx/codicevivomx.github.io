// dgest.mjs — Prueba de la presentación para la DGEST: las piezas con ficha de diseño del catálogo y la página dgest/ en PC (1280), cel (412) e
// impresión (carta), en Chrome sin ventana (CDP, sin dependencias; Node ≥ 22). Carril B: puerto 8002.
// Comprueba que todos los números salen de los datos (la abre también con un catálogo cambiado) y que ninguna página
// pública la enlaza. Guarda las capturas (y el PDF) en plantilla/biblioteca/capturas/ o en la carpeta que se le pase.
//     node plantilla/biblioteca/pruebas/dgest.mjs [carpeta de salida]
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFile, readFileSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { inflateSync } from "node:zlib";
import { fileURLToPath } from "node:url";
import { objetivosBien, objetivosTodos, TITULOS } from "./objetivos.mjs";
import { abrirChrome } from "../../modelos/kit-instrumentos/fuentes/chrome-temporal.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url)), BIBLIO = join(AQUI, "..");
const fallas = [];
const revisa = (ok, texto) => { console.log((ok ? "  ok  " : "  FALLA  ") + texto); if (!ok) fallas.push(texto); };
const lee = (f) => JSON.parse(readFileSync(join(BIBLIO, f), "utf8"));
const cat = lee("catalogo.json"), cur = lee("curriculo.json");
const todos = cur.materias.flatMap((m) => m.contenidos.map((c) => ({ ...c, materia: m.nombre, grado: m.grado })));
const pl = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
const enLista = (a) => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " y " + a.at(-1);
const llano_ = (t) => String(t ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

// lo que la página debe decir, calculado aquí por separado para un catálogo dado
const NOMBRE = { "en desarrollo": ["en desarrollo", "en desarrollo"], "en diseño": ["en diseño", "en diseño"], planeado: ["planeada", "planeadas"] };
function espera_(c) {
  const pieza = (id) => c.piezas.find((p) => p.id === id);
  const estadoDe = (x) => !x.piezas.length ? "sin pieza" : x.piezas.some((r) => r.tipo === "principal" && pieza(r.id)?.estado === "listo") ? "cubierto" : "en camino";
  const hoy = { cubierto: 0, "en camino": 0, "sin pieza": 0 }; todos.forEach((x) => hoy[estadoDe(x)]++);
  const conPieza = hoy.cubierto + hoy["en camino"], N = todos.length;
  const enCamino = c.piezas.filter((p) => p.estado !== "listo"), listas = c.piezas.filter((p) => p.estado === "listo" && p.ruta);
  const estados = Object.keys(NOMBRE), etapas = [["Hoy", hoy.cubierto, hoy["en camino"], hoy["sin pieza"]]];
  const cuenta = estados.map((e) => [enCamino.filter((p) => p.estado === e).length, e]).filter(([n]) => n);
  cuenta.forEach(([n, e], i) => { const hasta = ["listo", ...estados.slice(0, estados.indexOf(e) + 1)], cub = todos.filter((x) => x.piezas.some((r) => r.tipo === "principal" && hasta.includes(pieza(r.id)?.estado))).length;
    etapas.push([`${i ? "Y cuando" : "Cuando"} se ${n === 1 ? "pueda" : "puedan"} probar ${n === 1 ? "la pieza" : `las ${n} piezas`} ${NOMBRE[e][n === 1 ? 0 : 1]}`, cub, conPieza - cub, N - conPieza]); });
  return { hoy, conPieza, enCamino, listas, etapas, soloApoyo: todos.filter((x) => x.piezas.length && !x.piezas.some((r) => r.tipo === "principal")).map((x) => x.id), desglose: enLista(cuenta.map(([n, e]) => `${n} ${NOMBRE[e][n === 1 ? 0 : 1]}`)),
    conDiseno: enCamino.filter((p) => p.diseno), sinDiseno: enCamino.filter((p) => !p.diseno),
    pda: todos.reduce((s, x) => s + x.procesos.length, 0), pdaExp: todos.reduce((s, x) => s + x.procesos.filter((p) => /experiment/i.test(p.texto)).length, 0) };
}
const E = espera_(cat);
const relaciones = (id) => todos.filter((x) => x.piezas.some((r) => r.id === id)).map((x) => ({ ...x, rel: x.piezas.find((r) => r.id === id) })).sort((a, b) => (b.rel.tipo === "principal") - (a.rel.tipo === "principal"));

// ---------- 1. El plan en el catálogo (sin navegador) ----------
console.log("plan");
const CON = cat.piezas.filter((p) => p.diseno && p.estado !== "listo"),   // las propuestas: con ficha de diseño y aún no listas (las listas conservan su «diseno» como registro)
   LAB = CON.filter((p) => p.tipo !== "actividad"), ACT = CON.filter((p) => p.tipo === "actividad");
revisa(!existsSync(join(BIBLIO, "propuestas.json")) && LAB.length === 6 && ACT.length === 14 && CON.every((p) => ["instrumento", "herramienta", "actividad"].includes(p.tipo) && p.estado !== "listo" && cat.tipos.includes(p.tipo)) && new Set(cat.piezas.map((p) => p.id)).size === cat.piezas.length && new Set(cat.piezas.map((p) => p.titulo)).size === cat.piezas.length,
  `las propuestas ya están en el catálogo (propuestas.json no existe): ${CON.length} piezas con ficha de diseño (${LAB.length} de laboratorio y ${ACT.length} actividades), sin id ni título repetido`);
revisa(CON.every((p) => p.diseno.ficha === `docs/propuestas/${p.id}.md` && existsSync(join(BIBLIO, "..", "..", p.diseno.ficha))), "cada una tiene su ficha de diseño en docs/propuestas/");
revisa(cat.piezas.every((p) => { const r = relaciones(p.id), pr = r.filter((x) => x.rel.tipo === "principal"); return pr.length >= 1 && pr.some((x) => x.contenido === p.sep.contenido && x.pagina === p.sep.pagina && x.materia === p.materia && x.grado === p.grado) && r.every((x) => x.rel.como.endsWith(".") && x.rel.procesos.every((n) => Number.isInteger(n) && n >= 1 && n <= x.procesos.length)); })
  && CON.every((p) => [1, 2].includes(relaciones(p.id).filter((x) => x.rel.tipo === "principal").length) && relaciones(p.id).every((x) => x.rel.procesos.length >= 1)),
  "cada pieza del catálogo está ligada en el currículo a su contenido principal (el mismo texto, página, materia y grado de su «sep»; puede ser principal de uno más) y a procesos que existen");
revisa(ACT.every((p) => typeof p.diseno.formato === "string" && p.diseno.formato.length > 5 && relaciones(p.id).length === 1 && p.id === llano_(p.materia) + "-" + relaciones(p.id)[0].id),
  `las ${ACT.length} actividades: una por contenido que pide indagar y argumentar, cada una con su formato`);
revisa(LAB.every((p) => ["sí", "no", "poco común"].includes(p.diseno.real) && typeof p.diseno.realNota === "string" && (p.diseno.realNota === "" || p.diseno.realNota.endsWith(".")) && p.titulo.length > 5), "cada pieza de laboratorio dice si existe como instrumento real de laboratorio escolar");
revisa(CON.every((p) => Array.isArray(p.diseno.reutiliza) && p.diseno.reutiliza.every((r) => r.id !== p.id && cat.piezas.some((q) => q.id === r.id) && r.como.endsWith("."))), "cada una marca qué piezas del catálogo aprovecha y cómo");
{ const des = cat.piezas.filter((p) => p.estado === "en desarrollo").map((p) => p.id).sort().join(), cuenta = (e) => cat.piezas.filter((p) => p.estado === e).length;
  revisa(des === "" && cat.piezas.find((p) => p.id === "calorimetro").estado === "en diseño" && CON.every((p) => ["en desarrollo", "en diseño"].includes(p.estado)) && cuenta("listo") === 12 && cat.piezas.filter((p) => p.estado === "listo").map((p) => p.id).join() === "microscopio,microscopio-estereoscopico,biologia-bio-5,biologia-bio-9,termometro,dinamometro,prensa-hidraulica,balanza,probeta,indicador-ph,mechero,separacion-de-mezclas" && !cat.piezas.some((p) => p.id === "laminillas-nuevas") && cat.piezas.find((p) => p.id === "aceite-inmersion")?.estado === "en diseño" && cuenta("en diseño") === 21 && cuenta("planeado") === 3,
    `estados según lo hecho: en desarrollo, lo que ya tiene modelo (${cuenta("en desarrollo")}); en diseño, lo que tiene ficha (${cuenta("en diseño")}; el calorímetro de lata, entre ellas); planeado, ${cuenta("planeado")}`);
  const om = cat.materias.map((m) => m.nombre), k = (p) => [(p.estado !== "listo") * 1, om.indexOf(p.materia), cat.estados.indexOf(p.estado)];
  revisa(cat.piezas.every((p, i) => !i || k(cat.piezas[i - 1]).join() <= k(p).join()), "el catálogo va en orden: lo listo, y luego por materia: en desarrollo, en diseño, planeado"); }
revisa(E.hoy["sin pieza"] === 0 && E.conPieza === todos.length && todos.length === 31 && E.hoy.cubierto === 10 && E.soloApoyo.length === 0 && E.conPieza - E.soloApoyo.length === 31 && todos.find((x) => x.id === "fis-2").piezas.some((r) => r.id === "balanza" && r.tipo === "apoyo") && todos.find((x) => x.id === "fis-2").piezas.some((r) => r.id === "dinamometro" && r.tipo === "principal"), `los ${todos.length} contenidos tienen al menos una pieza en el catálogo (${E.hoy.cubierto} cubiertos: solo cuenta una pieza principal lista; fis-2 lo cubre el dinamómetro, no la balanza ni la probeta, que solo apoyan; todos tienen pieza principal, así que con el plan completo se cubren los 31; ${E.hoy["en camino"]} en camino, ${E.hoy["sin pieza"]} sin pieza)`);

// fichas docentes en borrador: toda pieza con ficha de diseño la tiene, con la misma estructura que la ficha del microscopio.
// Viven en maestros/borradores.json, fuera del catálogo: solo las carga maestros/borrador.html
const BORRADORES = lee("maestros/borradores.json").fichas, BORR = cat.piezas.filter((p) => BORRADORES[p.id]).map((p) => ({ ...p, docente: BORRADORES[p.id] }));
{ const lleno = (t) => typeof t === "string" && t.trim().length > 8 && /[.?»]$/.test(t.trim());
  const bien = (d) => !!d && lleno(d.duracion) && Array.isArray(d.usos) && d.usos.length === 3 && d.usos.map((u) => u.modo).join() === cat.piezas.find((p) => p.id === "microscopio").docente.usos.map((u) => u.modo).join() && d.usos.every((u) => lleno(u.texto))
    && Array.isArray(d.actividad) && d.actividad.length === 5 && d.actividad.every((t) => lleno(t) && /^\(\d+ min\) /.test(t)) && d.actividad.reduce((s, t) => s + +t.match(/^\((\d+) min\)/)[1], 0) === 50 && d.duracion.startsWith("50 min")
    && objetivosBien(d.logros);
  const mal = BORR.filter((p) => !bien(p.docente)).map((p) => p.id);
  revisa(mal.length === 0 && CON.every((p) => BORRADORES[p.id]) && !!BORRADORES["microscopio-estereoscopico"] && !!BORRADORES.balanza && !!BORRADORES.termometro && BORR.length === Object.keys(BORRADORES).length && BORR.length === CON.length + 8 && BORR.every((p) => !existsSync(join(BIBLIO, "maestros", p.id + ".html"))) && BORR.every((p) => JSON.stringify(Object.keys(p.docente)) === JSON.stringify(Object.keys(cat.piezas.find((q) => q.id === "microscopio").docente))),
    `ficha docente en borrador para las ${CON.length} piezas con ficha de diseño y las listas sin ficha revisada (estereoscópico, termómetro, balanza, pH, Clasifica y discute, vacunas, separación y prensa), con la estructura de la del microscopio (duración, 3 usos, 5 pasos que suman 50 min, 4 logros)` + (mal.length ? ": " + mal.join(", ") : ""));
// turnos frente al proyector (Gato, 25 dic 2026): cada paso dice cuántos pasan y cuánto tarda cada uno, cabe con 1 min de sobra, y el
// resto del grupo hace algo; el celular personal nunca es la forma de trabajar
{ const HACE = /[Ee]l grupo|[Cc]ada quien|[Tt]odos |[Ll]os demás/, mal = [];
  for (const [k, d] of Object.entries(BORRADORES)) { let pasan = 0;
    for (const t of d.actividad) { let uso = 0, n = 0; const min = +t.match(/^\((\d+) min\)/)[1];
      for (const x of t.slice(8).matchAll(/pasan? (\d+)|\((\d+) min(?: cada un[oa])?\)/gi)) { if (x[1]) { n = +x[1]; pasan += n; if (!HACE.test(t)) mal.push(k + ": el grupo solo mira"); } else if (n) { uso += n * +x[2]; n = 0; } }
      if (uso > min - 1) mal.push(`${k}: ${uso} min de turnos en ${min}`); }
    if (!pasan && k !== "biologia-bio-2") mal.push(k + ": no dice cuántos pasan");
    if (/celular|\bcel\b/i.test(JSON.stringify([d.actividad, d.evidencia, d.logros]))) mal.push(k + ": pide celular"); }
  revisa(mal.length === 0, "borradores de 50 min: los turnos caben en su tiempo, dicen cuántos pasan, el grupo siempre hace algo y nadie necesita celular" + (mal.length ? ": " + mal.join(" | ") : "")); }
  const piden = ["index.html", "biblioteca.js", "mapa/mapa.js", "mapa/index.html", "dgest/dgest.js", "dgest/index.html", "maestros/ficha.js", "maestros/microscopio.html"].filter((f) => readFileSync(join(BIBLIO, f), "utf8").includes("borradores.json"));
  const peso = statSync(join(BIBLIO, "catalogo.json")).size;
  revisa(cat.piezas.every((p) => !p.docente?.borrador) && cat.piezas.filter((p) => p.docente).map((p) => p.id).join() === "microscopio" && piden.length === 0 && readFileSync(join(BIBLIO, "maestros", "borrador.js"), "utf8").includes('"borradores.json"') && peso < 36000,
    `los borradores van aparte, en maestros/borradores.json: el catálogo no los trae (${(peso / 1024).toFixed(1)} KB) y solo los carga maestros/borrador.html` + (piden.length ? ": " + piden.join(", ") : "")); }

// ---------- 2. Solo existe por su dirección ----------
console.log("sin enlaces");
{ const fuera = [];
  const anda = (d) => { for (const n of readdirSync(d)) { const f = join(d, n); if (statSync(f).isDirectory()) { if (!/^(dgest|pruebas|capturas|respaldo-|muestrario|direcciones)/.test(n)) anda(f); } else if (/\.(html|js|css|json)$/.test(n) && n !== "propuestas.json" && /dgest/i.test(readFileSync(f, "utf8"))) fuera.push(f.slice(BIBLIO.length + 1)); } };
  anda(BIBLIO);
  revisa(fuera.length === 0, "ninguna página de la Biblioteca (portada, mapa, fichas, catálogo) la enlaza ni la nombra" + (fuera.length ? ": " + fuera.join(", ") : ""));
  { const h = readFileSync(join(BIBLIO, "dgest", "index.html"), "utf8");
    revisa(h.includes(`<p class="pie-hecho">Hecho en México · <span data-marca>${cat.marca}</span>: libro, en náhuatl.</p>`) && h.includes(`<h1><span data-marca>${cat.marca}</span>: instrumentos de laboratorio`) && (h.match(/<span data-marca>([^<]*)<\/span>/g) || []).every((x) => x.includes(`>${cat.marca}<`)),
      "el pie y el título llevan el nombre escrito en el HTML (y es el del catálogo)"); }
  revisa(/<meta name="robots" content="noindex, nofollow">/.test(readFileSync(join(BIBLIO, "dgest", "index.html"), "utf8")), "pide a los buscadores que no la listen (noindex)");
  { const publicos = ["index.html", "biblioteca.js", "mapa/index.html", "maestros/microscopio.html", "maestros/ficha.js"].filter((f) => existsSync(join(BIBLIO, f)) && /borrador/i.test(readFileSync(join(BIBLIO, f), "utf8")));
    revisa(publicos.length === 0 && /<meta name="robots" content="noindex, nofollow">/.test(readFileSync(join(BIBLIO, "maestros", "borrador.html"), "utf8")), "los borradores de ficha docente tampoco se enlazan desde la Biblioteca pública (y llevan noindex)" + (publicos.length ? ": " + publicos.join(", ") : "")); } }

// ---------- 3. La página dgest/ ----------
const REPO = join(BIBLIO, "..", "..");
const PUERTO = +(process.env.PUERTO || 8002);
const SALIDA = process.argv[2] || join(BIBLIO, "capturas");
mkdirSync(SALIDA, { recursive: true });
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png" };
let catalogoCambiado = null;   // si no es null, el servidor lo entrega en lugar de catalogo.json
const srv = createServer((q, r) => {
  const ruta = decodeURIComponent(q.url.split("?")[0]);
  if (catalogoCambiado && ruta.endsWith("/biblioteca/catalogo.json")) { r.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-store" }); r.end(JSON.stringify(catalogoCambiado)); return; }
  const f = join(REPO, ruta.replace(/\/$/, "/index.html"));
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream", "Cache-Control": "no-store" }); r.end(d); });
}).listen(PUERTO);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 400000);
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
const BIB = `http://localhost:${PUERTO}/plantilla/biblioteca/`, URL_ = BIB + "dgest/";
async function espera(cond) { for (let i = 0; i < 50; i++) { if (await js(cond)) return true; await w(150); } return false; }
async function abrir(url, ancho, alto, dpr, movil) {
  await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: dpr, mobile: movil });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil });
  await cdp("Page.navigate", { url: "about:blank" });
  await cdp("Page.navigate", { url });
  await espera("('lista' in document.documentElement.dataset || document.querySelector('.mapac-contenido')) && document.fonts.status === 'loaded'");
  await w(300);
}
async function foto(nombre, completa = true) {
  const m = await js("({ w: innerWidth, h: Math.max(document.documentElement.scrollHeight, innerHeight), dpr: devicePixelRatio })");
  const escala = Math.min(1, 16000 / (m.h * m.dpr));   // WebP no pasa de 16 383 px de alto: una página muy larga se captura un poco más chica
  const r = await cdp("Page.captureScreenshot", { format: "webp", quality: 88, captureBeyondViewport: completa, clip: completa ? { x: 0, y: 0, width: m.w, height: m.h, scale: escala } : undefined });
  writeFileSync(join(SALIDA, nombre + ".webp"), Buffer.from(r.result.data, "base64"));
}
const txt = (s) => js(`document.querySelector(${JSON.stringify(s)}).textContent`);
const tabla = (s) => js(`JSON.stringify([...document.querySelectorAll(${JSON.stringify(s + " tbody tr")})].map(r => [...r.children].map(c => c.textContent.trim())))`);
// nada encimado ni fuera: los hijos directos de cada caja no se montan ni se salen
const ENCIMADO = `(() => {
  const malos = [];
  if (document.documentElement.scrollWidth > innerWidth) malos.push("desborde horizontal " + document.documentElement.scrollWidth + " > " + innerWidth);
  const toca = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
  for (const caja of [".dg", ".dg-cabeza", ".dg-seccion", ".dg-seccion-cabeza", ".dg-cuerpo", ".dg-datos", ".dg-datos > div", ".dg-puntos", ".dg-listos", ".dg-listos li", ".dg-camino", ".dg-camino li", ".dg-propuestas", ".dg-propuestas > li", ".dg-contenidos", ".dg-tabla tr", ".dg-qr", ".dg-fuentes", ".dg-fuentes ol", ".barra-in", ".pie"])
    for (const t of document.querySelectorAll(caja)) {
      const c = t.getBoundingClientRect(), partes = [...t.children].filter((e) => e.checkVisibility() && e.getBoundingClientRect().width > 0 && getComputedStyle(e).display !== 'inline').map((e) => [e.className || e.id || e.tagName, e.getBoundingClientRect()]);
      for (const [n, r] of partes) if (r.left < c.left - 0.5 || r.right > c.right + 0.5 || r.left < 0 || r.right > innerWidth + 0.5) malos.push(caja + ": " + n + " se sale");
      for (let i = 0; i < partes.length; i++) for (let j = i + 1; j < partes.length; j++) if (toca(partes[i][1], partes[j][1])) malos.push(caja + ": " + partes[i][0] + " encima de " + partes[j][0]);
    }
  return malos;
})()`;

// los números de la página contra los calculados aquí, para un catálogo dado
async function numeros(c, e, donde) {
  const N = todos.length, lab = e.conDiseno.filter((p) => p.tipo !== "actividad").length, act = e.conDiseno.length - lab;
  revisa(await txt("#d-resumen") === `${c.marca} es una biblioteca de instrumentos de laboratorio de secundaria para el proyector, la computadora y la tableta, que se manejan como los reales, sin registro. Hoy tiene ${pl(e.listas.length, "pieza que se puede probar", "piezas que se pueden probar")} y ${e.enCamino.length} en camino (${e.desglose}); juntas atienden ${e.conPieza} de los ${N} contenidos de Biología, Física y Química del programa de la SEP.`,
    `${donde}resumen de arriba: ${pl(e.listas.length, "pieza que se puede probar", "piezas que se pueden probar")} y ${e.enCamino.length} en camino (${e.desglose}); ${e.conPieza} de ${N} contenidos`);
  revisa(await txt("#d-mapa-resumen") === `${e.conPieza} de ${N} contenidos cubiertos o en camino` && await txt("#d-mapa-desglose") === `${pl(e.hoy.cubierto, "cubierto", "cubiertos")}, ${e.hoy["en camino"]} en camino y ${e.hoy["sin pieza"]} sin pieza, de los ${N} contenidos de Saberes y Pensamiento Científico para secundaria (Biología de 1.°, Física de 2.° y Química de 3.°).`,
    `${donde}alineación: «${e.conPieza} de ${N} contenidos cubiertos o en camino» (${e.hoy.cubierto} · ${e.hoy["en camino"]} · ${e.hoy["sin pieza"]})`);
  revisa(await tabla("#d-materias") === JSON.stringify([...cur.materias.map((m) => { const con = m.contenidos.filter((x) => x.piezas.length).length; return [`${m.nombre} · ${m.grado}.°`, String(m.contenidos.length), String(con), String(m.contenidos.length - con)]; }), ["Total", String(N), String(e.conPieza), String(e.hoy["sin pieza"])]]),
    `${donde}tabla por materia, con su total`);
  revisa(await tabla("#d-etapas") === JSON.stringify(e.etapas.map((r) => r.map(String))) && e.etapas.at(-1)[1] === e.conPieza - e.soloApoyo.length && e.etapas.every((r, i) => !i || r[1] >= e.etapas[i - 1][1])
    && await txt("#d-plan-resumen") === `De ${e.hoy.cubierto} a ${e.conPieza - e.soloApoyo.length} de ${N} contenidos cubiertos, conforme las piezas se puedan probar.` + (e.soloApoyo.length ? ` ${e.soloApoyo.length === 1 ? "Otro solo tiene piezas de apoyo: le falta" : `Otros ${e.soloApoyo.length} solo tienen piezas de apoyo: les falta`} una pieza principal.` : "") && await js("[...document.querySelectorAll('#d-etapas tbody tr')].every(r => [...r.querySelectorAll('td')].reduce((s, c) => s + +c.textContent, 0) === " + N + ")"),
    `${donde}plan por etapas, según el estado de las piezas: ${e.etapas.map((r) => r[1]).join(" → ")} contenidos cubiertos (cada renglón suma ${N})`);
  revisa(await txt("#d-camino-titulo") === `En camino: ${pl(e.enCamino.length, "pieza", "piezas")} del catálogo. Sin ficha de diseño todavía: ${e.sinDiseno.length}` && await js("JSON.stringify([...document.querySelectorAll('#d-camino li')].map(l => [l.querySelector('.dg-pieza').textContent.trim(), l.querySelector('.dg-menor').textContent.trim()]))")
    === JSON.stringify(e.sinDiseno.map((p) => [p.titulo, `${p.materia} · ${p.grado}.° · ${NOMBRE[p.estado][0]}${p.mes ? " · " + p.mes : ""} · contenido de la p. ${p.sep.pagina}`])),
    `${donde}las ${e.enCamino.length} piezas en camino: ${e.sinDiseno.length} sin ficha de diseño, en corto, con materia, estado y página de su contenido`);
  revisa(await txt("#d-propuestas-titulo") === `Con ficha de diseño: ${pl(lab, "pieza de laboratorio", "piezas de laboratorio")} y ${pl(act, "actividad", "actividades")}` && e.sinDiseno.length + e.conDiseno.length === e.enCamino.length
    && await js("JSON.stringify([...document.querySelectorAll('#d-propuestas > li')].map(l => [l.querySelector('.dg-pieza').textContent + (l.querySelector('.dg-reusa') ? '|' + l.querySelector('.dg-reusa').textContent : ''), l.querySelector('.dg-suma').textContent, [...l.querySelectorAll('.dg-contenidos li')].map(c => [c.textContent, 'nuevo' in c.dataset])]))")
    === JSON.stringify(e.conDiseno.map((p) => [p.titulo + (p.diseno.reutiliza.length ? "|Aprovecha " + (p.diseno.reutiliza.length === 1 ? "una pieza" : "piezas") + " del catálogo: " + enLista(p.diseno.reutiliza.map((r) => c.piezas.find((q) => q.id === r.id).titulo)) + "." : ""), NOMBRE[p.estado][0].replace(/^./, (x) => x.toUpperCase()) + (p.mes ? " · " + p.mes : ""), relaciones(p.id).map((k) => [`${k.contenido} (${k.materia}, p. ${k.pagina})`, k.rel.tipo === "principal"])])),
    `${donde}las ${e.conDiseno.length} piezas con ficha de diseño, en el orden del catálogo, cada una con su estado, las piezas que aprovecha y sus contenidos (texto oficial y página; el principal, marcado)`);
  revisa((await txt("#d-propuestas-nota")).endsWith(e.hoy["sin pieza"] ? `Siguen sin pieza ${pl(e.hoy["sin pieza"], "contenido", "contenidos")}.` : `Con ellas, los ${N} contenidos tienen al menos una pieza diseñada.`), `${donde}dice cuántos contenidos siguen sin pieza (${e.hoy["sin pieza"]})`);
}

for (const [nombre, ancho, alto, dpr, movil] of [["pc", 1280, 800, 1, false], ["cel", 412, 915, 2, true]]) {
  console.log("dgest · " + nombre);
  await abrir(URL_, ancho, alto, dpr, movil);
  revisa(await js(`document.title === "Presentación para la DGEST · ${cat.marca}" && document.querySelector('h1').textContent === '${cat.marca}: instrumentos de laboratorio para el proyector, la computadora y la tableta, en secundarias públicas' && parseFloat(getComputedStyle(document.querySelector('.dg-linea')).fontSize) <= 15 && document.querySelector('.dg-linea').getBoundingClientRect().bottom <= document.querySelector('h1').getBoundingClientRect().top && document.querySelector('.dg-autoria').textContent === 'Proyecto desarrollado por un alumno de secundaria [nombre y escuela por definir]' && document.querySelector('.marca').textContent.trim() === "${cat.marca}" && document.querySelector('.dg-linea').textContent === 'Presentación para la DGEST'`), "título con la marca del catálogo, «Presentación para la DGEST» chico arriba y la línea de autoría (nombre y escuela por definir)");
  revisa(await js("JSON.stringify([...document.querySelectorAll('.dg-seccion')].map(s => s.querySelector('.dg-num').textContent + ' ' + s.querySelector('h2').textContent))") === JSON.stringify(["1 El problema", "2 La solución", "3 Alineación con la SEP", "4 Plan", "5 Para maestros", "6 Qué proponemos", "7 Piloto"]), "siete secciones numeradas: problema, solución, SEP, plan, maestros, qué proponemos y piloto");
  revisa(await js("document.querySelector('#propuesta .dg-idea').textContent === 'Autorizar un piloto sin costo en [n] grupos durante [n] semanas.' && document.querySelectorAll('#propuesta .dg-pendiente').length === 2 && document.querySelector('#propuesta').nextElementSibling.id === 'piloto'"),
    "qué proponemos, antes del piloto: «Autorizar un piloto sin costo en [n] grupos durante [n] semanas» (campos por definir)");
  await numeros(cat, E, "");
  // el problema: sin cifras inventadas
  revisa(await txt("#d-experimentar") === `El programa de la SEP pide trabajo práctico: de los ${E.pda} procesos de desarrollo de aprendizaje de Biología, Física y Química en secundaria, ${E.pdaExp} piden de forma expresa experimentar o hacer actividades experimentales.` && E.pda === 89 && E.pdaExp > 0,
    `el problema: el único número es del programa, contado en su texto (${E.pdaExp} de ${E.pda} procesos piden experimentar)`);
  revisa(await js("(() => { const d = [...document.querySelectorAll('#d-problema-datos > div')], t = (i) => d[i].textContent.replace(/\\s+/g, ' '); return d.length === 3 && d[0].querySelector('dt').textContent === 'Secundarias técnicas sin laboratorio de ciencias' && d[0].querySelector('.dg-cifra').textContent === '8.8 %' && ['generales, 15.9 %', 'telesecundarias, 30.7 %', 'todas las secundarias públicas, 24.0 %', 'Datos de 2013', 'INEE en 2018'].every(x => t(0).includes(x)) && d[0].querySelector('.dg-llamada').getAttribute('href') === '#fuente-1' && d[1].querySelector('dd').textContent === '[dato por confirmar]' && ['PISA 2015', 'estudiantes de 15 años, no escuelas secundarias', '36 %', '66 %', '50 %', '78 %'].every(x => t(1).includes(x)) && d[1].querySelector('.dg-llamada').getAttribute('href') === '#fuente-2' && d[2].querySelector('dd').textContent === '[dato por confirmar]' && t(2).includes('No se encontró una cifra nacional oficial.') && !/\\d/.test(t(2)); })()"),
    "el problema, para técnicas: 8.8 % sin laboratorio (INEE 2018, datos de 2013, con los otros tipos de servicio); equipo: por confirmar, con el dato de PISA 2015 y sus límites; alumnos por instrumento y tiempo de práctica: por confirmar");
  revisa(await js("(() => { const p = document.querySelector('#problema'), s = document.querySelector('#solucion'), cifras = (e) => (e.textContent.match(/\\d+(?:\\.\\d+)? %/g) || []); return p.querySelector('.dg-idea').textContent === 'Casi todas las secundarias técnicas tienen laboratorio. El reto es aprovecharlo.' && s.querySelector('.dg-idea').textContent === 'No sustituye al laboratorio: lo aprovecha mejor.' && s.querySelector('#d-etapa').textContent.replace(/\\s+/g, ' ').trim() === 'Siguiente etapa: telesecundarias. Ahí 30.7 % no tiene laboratorio; en esas escuelas la herramienta sí cubre la falta completa. [1]' && s.querySelector('#d-etapa .dg-llamada').getAttribute('href') === '#fuente-1' && [...cifras(p), ...cifras(s)].every(c => ['8.8 %', '15.9 %', '30.7 %', '24.0 %', '36 %', '66 %', '50 %', '78 %'].includes(c)) && s.textContent.includes('es lo que el piloto debe medir'); })()"),
    "reenfoque: «no sustituye al laboratorio: lo aprovecha mejor»; línea final de telesecundarias (30.7 %) como siguiente etapa; ninguna cifra en porcentaje que no venga de las dos fuentes");
  revisa(await js("(() => { const f = [...document.querySelectorAll('#fuentes li')], t = (i) => f[i].textContent.replace(/\\s+/g, ' '); return f.length === 2 && f[0].id === 'fuente-1' && ['INEE', 'Informe 2018', '2018, tabla 3.1, p. 137', 'Datos de 2013', 'CEMABE', 'Formato 911'].every(x => t(0).includes(x)) && f[0].querySelector('a').href.startsWith('https://web.archive.org/') && f[0].querySelector('a').href.endsWith('inee.edu.mx/wp-content/uploads/2018/12/P1I243.pdf') && f[1].id === 'fuente-2' && ['OCDE', 'PISA 2015', '2016, p. 8', 'Datos de 2015', 'directores'].every(x => t(1).includes(x)) && f[1].querySelector('a').href.startsWith('https://www.oecd.org/') && f[1].querySelector('a').href.endsWith('PISA-2015-Mexico-ESP.pdf') && document.querySelector('#fuentes').getBoundingClientRect().top > document.querySelector('#piloto').getBoundingClientRect().bottom; })()"),
    "nota «Fuentes» al pie: cada cifra con institución, documento, año, página y enlace");
  { const PIL = JSON.parse(readFileSync(join(BIBLIO, "piloto", "piloto.json"), "utf8")), n = PIL.pruebas.map((t) => t.preguntas.length), conP = PIL.pruebas.map((t) => cat.piezas.find((p) => p.id === t.pieza)).filter(Boolean);
    revisa(await js("JSON.stringify([...document.querySelectorAll('#d-piloto-datos > div')].map(x => [x.querySelector('dt').textContent, x.querySelector('dd').textContent]))") === JSON.stringify([["Escuela y grupos", "[por definir]"], ["Periodo", "[por definir]"], ["Qué se medirá", pl(conP.length, "instrumento que se puede probar", "instrumentos que se pueden probar")], ["Datos de los alumnos", "Ninguno"], ["Resultados", "[por definir]"], ["Contacto", "[por definir]"]])
      && await txt("#d-piloto-mide") === `Prueba corta de ${Math.min(...n) === Math.max(...n) ? n[0] : Math.min(...n) + " a " + Math.max(...n)} preguntas sobre su contenido de la SEP, antes y después. En la práctica real: tiempo, errores y equipo dañado. Y la opinión del maestro.`
      && await js("document.querySelector('#d-piloto').getAttribute('href') === '../piloto/' && document.querySelector('#piloto .dg-idea').textContent.includes('antes del laboratorio')") && (await fetch(BIB + "piloto/")).ok,
      "piloto: escuela, grupos, periodo, resultados y contacto «[por definir]»; qué se medirá, de piloto.json; sin datos de los alumnos; enlace al material"); }
  // el paquete del piloto (docs/carriles/B.md): primera semana con el microscopio y lo que trae, cada parte con su página
  revisa(await js("document.querySelector('#d-piloto-semana').textContent === 'Empieza con el microscopio en 1.°: una semana, 25 min diarios, en el proyector y con plan B sin internet. Se anota cuántos alumnos lo manejaron y cuántos participaron desde su lugar, sin nombres.' && ['guía del maestro', 'prueba antes y después', 'hoja de registro sin nombres', 'hoja para la dirección', 'plan B sin internet'].every(t => document.querySelector('#d-piloto').textContent.includes(t))")
    && (await Promise.all(["semana.html", "prueba.html", "registro.html", "director.html", "usb.html"].map(async (f) => (await fetch(BIB + "piloto/" + f)).ok))).every(Boolean),
    "piloto: la primera semana con el microscopio y el paquete (guía, prueba, registro, dirección y USB), con sus páginas");
  // la solución, el mapa y la ficha: enlaces que abren
  revisa(await js(`(() => { const p = [...document.querySelectorAll('.dg-puntos b')].map(b => b.textContent).join('|'), a = [...document.querySelectorAll('#d-listos a')]; return p === 'El grupo llega conociendo el instrumento.|Practica en casa, sin límite.|Como los reales.|Basta un proyector con su computadora.|Sin registro.|Sin internet, solo el microscopio.|Con el programa a la vista.' && document.querySelector('.dg-puntos').textContent.includes('No piden cuenta, correo ni datos del alumno. No recaba datos personales de menores.') && document.querySelector('.dg-puntos').textContent.includes('versión para USB que se copia a la computadora del aula y funciona sin conexión') && a.length === ${E.listas.length} && a[0].textContent === 'Abrir el microscopio' && a[0].getAttribute('href') === '../../../${E.listas[0].ruta}' && document.querySelector('#d-listos').textContent.includes(${JSON.stringify(E.listas[0].datos.map((d) => `${d.valor} ${d.unidad}`).join(" · "))}) && document.querySelector('#d-listos').textContent.includes('(p. ${E.listas[0].sep.pagina})'); })()`)
    && (await fetch(await js("document.querySelector('#d-listos a').href"))).ok, "la solución: como los reales, en el proyector y con internet, sin registro («No recaba datos personales de menores») y sin internet (versión USB); enlace al microscopio (abre), con sus datos del catálogo");
  revisa(await js("document.querySelector('#d-mapa').getAttribute('href') === '../mapa/' && document.querySelector('#d-fuente').textContent.includes('Programa Sintético de la Fase 6') && document.querySelector('#d-fuente').textContent.includes('pp. 63–72')") && (await fetch(BIB + "mapa/")).ok, "alineación: enlace al mapa curricular y la fuente con sus páginas");
  revisa(await js("(() => { const a = [...document.querySelectorAll('#d-fichas a')]; return a.length === 1 && a[0].textContent === 'Ficha docente: El microscopio' && a[0].getAttribute('href') === '../maestros/microscopio.html'; })()") && (await fetch(BIB + "maestros/microscopio.html")).ok, "para maestros: enlace a la ficha docente (abre)");
  revisa(await js("[...document.querySelectorAll('.dg a, .dg button')].filter(e => !e.closest('.dg-fuentes, .dg-detalle, #d-etapa')).every(e => e.getBoundingClientRect().height >= 44)"), "enlaces y botón fáciles de tocar (44 px o más)");
  const usadas = await js("[...new Set([...document.querySelectorAll('body, body *')].map(e => getComputedStyle(e).fontFamily.split(',')[0].replace(/\"/g, '').trim()))]");
  revisa(usadas.every((u) => u === "Unbounded" || u === "Hanken Grotesk") && await js("['h1', '.dg-num', '.marca'].every(s => getComputedStyle(document.querySelector(s)).fontFamily.includes('Unbounded')) && getComputedStyle(document.body).backgroundColor === 'rgb(255, 255, 255)' && getComputedStyle(document.querySelector('.barra')).borderTopColor === 'rgb(168, 50, 62)' && document.querySelector('.pie-hecho').textContent.startsWith('Hecho en México · ') && [...document.querySelectorAll('body *')].filter(e => { const c = getComputedStyle(e), g = 'rgb(168, 50, 62)'; return c.color === g || c.backgroundColor === g || c.borderTopColor === g; }).every(e => e.classList.contains('barra'))"),
    "mismo estilo: Unbounded + Hanken Grotesk, blanco liso, franja grana (y solo ahí), mismo pie");
  revisa(await js("document.images.length === 1 && document.images[0].closest('.dg-qr') && !document.querySelector('.dg-qr').checkVisibility() && !document.querySelector('svg, canvas, video') && [...document.querySelectorAll('.dg *')].every(e => { const c = getComputedStyle(e); return c.backgroundImage === 'none' && (c.boxShadow === 'none') && c.animationName === 'none'; })"), "sobria: sin imágenes en pantalla (el QR solo sale en la hoja), sombras, degradados ni animaciones");
  { const m = await js(ENCIMADO); revisa(m.length === 0, "nada encimado, cortado ni desbordado" + (m.length ? ": " + [...new Set(m)].slice(0, 6).join(" | ") : "")); }
  await foto("dgest-" + nombre);
  await foto("dgest-" + nombre + "-arriba", false);
  // mismo resumen que el mapa
  const resumen = await txt("#d-mapa-resumen");
  await abrir(BIB + "mapa/", ancho, alto, dpr, movil);
  revisa(await txt("#m-resumen") === resumen, "el resumen es el mismo que muestra el mapa curricular");
}

// si cambia el catálogo, cambia la página: una pieza planeada pasa a «listo» y otra recibe mes
console.log("dgest · con el catálogo cambiado");
{ const otro = structuredClone(cat);
  otro.piezas.find((p) => p.id === "caida-libre").estado = "listo";
  otro.piezas.find((p) => p.id === "cronometro").mes = "mar 2027";   // una sin ficha de diseño: sale en «En camino»
  const e2 = espera_(otro);
  catalogoCambiado = otro;
  await abrir(URL_, 1280, 800, 1, false);
  revisa(e2.hoy.cubierto > E.hoy.cubierto && e2.enCamino.length === E.enCamino.length - 1, `catálogo de prueba: la caída libre pasa a «listo» (${e2.hoy.cubierto} cubiertos en lugar de ${E.hoy.cubierto})`);
  await numeros(otro, e2, "cambiado · ");
  revisa(await js("document.querySelector('#d-camino').textContent.includes('mar 2027')"), "cambiado · el mes de una pieza aparece en el plan");
  catalogoCambiado = null; }

// impresión: 2 a 3 hojas carta, sin barra fija ni botón, cada enlace con su dirección
console.log("dgest · impresión");
await cdp("Emulation.setDeviceMetricsOverride", { width: 710, height: 980, deviceScaleFactor: 2, mobile: false });   // el área impresa de la carta (menos márgenes) a 96 ppp: si algo se sale de este ancho, Chrome encoge toda la hoja
await cdp("Emulation.setTouchEmulationEnabled", { enabled: false });
await cdp("Page.navigate", { url: "about:blank" }); await cdp("Page.navigate", { url: URL_ });
await espera("'lista' in document.documentElement.dataset && document.fonts.status === 'loaded'");
await cdp("Emulation.setEmulatedMedia", { media: "print" });
await w(500);
revisa(await js("!document.querySelector('.dg-botones').checkVisibility() && !document.querySelector('.saltar').checkVisibility() && !document.querySelector('.barra-dato').checkVisibility() && getComputedStyle(document.querySelector('.barra')).position === 'static'"), "al imprimir: sin botón ni barra fija");
revisa(await js("(() => { const u = [...document.querySelectorAll('.dg-url')]; return u.length === 14 && u.every(e => e.checkVisibility() && e.textContent.startsWith('http')) && ['interactivos/microscopio-demo/', 'interactivos/estereoscopio/', 'interactivos/clasifica/', 'interactivos/vacunas/', 'interactivos/termometro/', 'interactivos/dinamometro/', 'interactivos/prensa-jeringas/', 'interactivos/balanza/', 'interactivos/probeta/', 'interactivos/ph/', 'interactivos/mechero/', 'interactivos/separacion/', 'biblioteca/mapa/', 'biblioteca/maestros/microscopio.html'].every((f, i) => u[i].textContent.endsWith('/plantilla/' + f)) && document.querySelector('.dg-direccion').checkVisibility() && document.querySelector('.dg-direccion').textContent.endsWith('/plantilla/biblioteca/dgest/'); })()"), "la hoja lleva escritas las direcciones de las 12 piezas listas, el mapa, la ficha y la presentación");
{ // el QR: archivo SVG local, con la dirección pública del microscopio (sitio + ruta del catálogo) escrita dentro y al lado
  const destino = cat.sitio + E.listas[0].ruta, svg = readFileSync(join(BIBLIO, "dgest", "qr-microscopio.svg"), "utf8");
  revisa(svg.includes(`<title id="t">Código QR: ${destino}</title>`) && !/https?:\/\/(?!www\.w3\.org\/2000\/svg)/.test(svg.replace(destino, "")) && !/base64|<image|<script/.test(svg) && svg.length < 12000 && /^https:\/\/[a-z0-9.-]+\/$/.test(cat.sitio),
    `QR: archivo SVG propio (${(svg.length / 1024).toFixed(1)} KB), sin nada externo, hecho para ${destino}`);
  revisa(await js(`(() => { const q = document.querySelector('.dg-qr'), i = q.querySelector('img'), r = i.getBoundingClientRect(); return q.checkVisibility() && i.complete && i.naturalWidth > 0 && i.getAttribute('src') === 'qr-microscopio.svg' && Math.abs(r.width - r.height) < 1 && r.width >= 90 && q.querySelector('figcaption b').textContent === 'Pruébelo usted en 30 segundos.' && document.querySelector('#d-qr-url').textContent === ${JSON.stringify(destino)} && q.closest('section').id === 'solucion'; })()`),
    "en la hoja: código QR al microscopio con «Pruébelo usted en 30 segundos» y su dirección escrita"); }
revisa(await js("(() => { const u = [...document.querySelectorAll('.dg-fuente-url')]; return u.length === 2 && u.every(e => e.checkVisibility() && e.textContent === e.closest('li').querySelector('a').href) && document.querySelector('#fuentes').checkVisibility(); })()"), "en la hoja: las fuentes al pie, con su enlace escrito");
revisa(await js("['#d-resumen', '#d-problema-datos', '#d-listos', '#d-materias', '#d-etapas', '#d-camino', '#d-propuestas', '#d-fichas', '#d-piloto-datos', '#fuente'].every(s => document.querySelector(s).checkVisibility()) && document.querySelectorAll('#d-propuestas > li').length === " + E.conDiseno.length), "todo el contenido sale en la hoja");
{ const m = await js(ENCIMADO); revisa(m.length === 0, "impresión: nada encimado" + (m.length ? ": " + [...new Set(m)].slice(0, 6).join(" | ") : "")); }
await foto("dgest-impresion");
{ const pdf = Buffer.from((await cdp("Page.printToPDF", { preferCSSPageSize: true, printBackground: true })).result.data, "base64");
  const t = pdf.toString("latin1"), paginas = (t.match(/\/Type\s*\/Page\b/g) || []).length, caja = t.match(/\/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)/);
  writeFileSync(join(SALIDA, "dgest-impresion.pdf"), pdf);
  // letra de tamaño real: si algo se sale del ancho de la hoja, Chrome encoge toda la página (pasó con columnas de texto).
  // Se abren los flujos comprimidos del PDF y se busca la escala con que Chrome pinta la página: debe ser la normal.
  const flujos = []; for (let a = 0; (a = pdf.indexOf("stream", a)) !== -1; a += 6) { const ini = pdf[a + 6] === 13 ? a + 8 : a + 7, fin = pdf.indexOf("endstream", ini); if (fin === -1) break; try { flujos.push(inflateSync(pdf.subarray(ini, fin)).toString("latin1")); } catch {} }
  const escalas = [...new Set(flujos.flatMap((f) => [...f.matchAll(/^([\d.]+) 0 0 [\d.]+ [\d.-]+ [\d.-]+ cm$/gm)].map((x) => +x[1])))];
  revisa(escalas.includes(3.125) && !escalas.some((e) => e > 1.2 && e < 3.1), `la hoja sale a tamaño real, sin encoger (escala de página ${escalas.filter((e) => e > 1.2 && e < 3.2).join(', ')}; la normal es 3.125)`);
  revisa(paginas >= 2 && paginas <= 3 && !!caja && Math.round(+caja[1]) === 612 && Math.round(+caja[2]) === 792, `se imprime en 2 a 3 hojas carta (${paginas} páginas, ${caja ? Math.round(+caja[1]) + " × " + Math.round(+caja[2]) + " pt" : "sin medida"})`); }
await cdp("Emulation.setEmulatedMedia", { media: "" });

// ---------- 4. Fichas docentes en borrador (maestros/borrador.html) ----------
{ const B = BIB + "maestros/borrador.html";
  const SANO = `(() => { const malos = []; if (document.documentElement.scrollWidth > innerWidth) malos.push("desborde horizontal");
    const toca = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
    for (const caja of [".ficha", ".ficha-titulo", ".borr-ficha", ".ficha-seccion", ".ficha-usos", ".ficha-pasos", ".ficha-logros", ".borr-sep", ".borr-lista", ".ficha-meta"]) for (const c of document.querySelectorAll(caja)) {
      if (!c.checkVisibility()) continue; const h = [...c.children].filter((e) => e.checkVisibility()).map((e) => e.getBoundingClientRect());
      for (let i = 0; i < h.length; i++) for (let j = i + 1; j < h.length; j++) if (toca(h[i], h[j])) malos.push(caja + " encimado"); }
    return malos; })()`;
  for (const [nombre, ancho, alto, dpr, movil] of [["cel", 412, 915, 2, true], ["pc", 1280, 800, 1, false]]) {
    console.log("borradores · " + nombre);
    await abrir(B, ancho, alto, dpr, movil);
    revisa(await js(`(() => { const a = [...document.querySelectorAll('#f-lista a')]; return a.length === ${BORR.length} && a.every((e, i) => e.getAttribute('href') === 'borrador.html?pieza=' + ${JSON.stringify(BORR.map((p) => p.id))}[i] && e.getBoundingClientRect().height >= 44) && document.querySelector('#b-ficha').hidden && document.querySelector('h1').textContent === 'Fichas en borrador' && document.querySelector('#f-aviso').checkVisibility() && /^Borradores\./.test(document.querySelector('#f-aviso').textContent); })()`),
      `la lista: las ${BORR.length} piezas con borrador, cada una con su enlace (toque de 44 px o más) y el aviso de borrador`);
    { const m = await js(SANO); revisa(m.length === 0, "la lista: nada encimado ni fuera" + (m.length ? ": " + [...new Set(m)].join(" | ") : "")); }
    await foto("maestros-borrador-lista-" + nombre);
    const mal = [];
    for (const p of BORR) {
      await abrir(B + "?pieza=" + p.id, ancho, alto, dpr, movil);
      const cs = relaciones(p.id);
      const ok = await js(`(() => { const q = (s) => [...document.querySelectorAll(s)], d = ${JSON.stringify(p.docente)}, cs = ${JSON.stringify(cs.map((c) => c.contenido.replace(/\.$/, "")))};
        return document.querySelector('h1').textContent === ${JSON.stringify(p.titulo)} && document.title.includes('(borrador)') && document.querySelector('.ficha-linea').textContent === 'Ficha para maestros · borrador'
          && document.querySelector('#f-aviso').checkVisibility() && /^Borrador\./.test(document.querySelector('#f-aviso').textContent) && q('.borr-marca').filter((e) => e.checkVisibility()).length === 3
          && q('#f-sep li').length === cs.length && cs.every((c, i) => q('#f-sep li')[i].textContent.includes('«' + c + '»'))
          && JSON.stringify(q('.ficha-usos li').map((l) => ({ modo: l.querySelector('h3').textContent, texto: l.querySelector('p').textContent }))) === JSON.stringify(d.usos)
          && JSON.stringify(q('#f-actividad li').map((l) => l.textContent)) === JSON.stringify(d.actividad) && JSON.stringify(q('#f-logros li').map((l) => l.textContent)) === JSON.stringify([...d.logros.todos, ...d.logros.equipo]) && q('#f-logros h3').length === (d.logros.equipo.length ? 2 : 1)
          && q('#f-meta dd')[2].textContent === d.duracion && !document.querySelector('.por-definir') && document.querySelector('#b-lista').hidden; })()`);
      const m = await js(SANO);
      if (!ok || m.length) mal.push(p.id + (m.length ? " (" + [...new Set(m)].join(", ") + ")" : ""));
      if (p === BORR[0]) await foto("maestros-borrador-" + nombre);
    }
    revisa(mal.length === 0, `cada ficha en borrador muestra su pieza (contenidos oficiales del currículo; usos, pasos y logros del catálogo), marcada como borrador, sin nada encimado` + (mal.length ? ": " + mal.join("; ") : ""));
  }
  await abrir(B + "?pieza=no-existe", 412, 915, 2, true); await w(300);
  revisa(await js("document.querySelector('h1').textContent === 'No se pudo cargar la ficha.' && document.querySelector('#b-ficha').hidden"), "una pieza desconocida no rompe la página");
  console.log("borradores · impresión");
  await cdp("Emulation.setDeviceMetricsOverride", { width: 703, height: 980, deviceScaleFactor: 2, mobile: false });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: false });
  const largas = [];
  for (const p of BORR) {
    await cdp("Page.navigate", { url: "about:blank" }); await cdp("Page.navigate", { url: B + "?pieza=" + p.id });
    await espera("'lista' in document.documentElement.dataset && document.fonts.status === 'loaded'");
    const pdf = Buffer.from((await cdp("Page.printToPDF", { preferCSSPageSize: true, printBackground: true })).result.data, "base64");
    const n = (pdf.toString("latin1").match(/\/Type\s*\/Page\b/g) || []).length;
    if (n !== 1) largas.push(`${p.id} (${n})`);
    if (p === BORR[0]) writeFileSync(join(SALIDA, "maestros-borrador-impresion.pdf"), pdf);
  }
  revisa(largas.length === 0, "cada ficha en borrador se imprime en una hoja carta" + (largas.length ? ": " + largas.join(", ") : "")); }

revisa(consola.length === 0, "consola y red sin errores" + (consola.length ? ": " + [...new Set(consola)].slice(0, 8).join(" | ") : ""));
console.log(fallas.length ? `\n${fallas.length} falla(s)` : "\nTodo bien", "· capturas en", SALIDA);
ch.kill(); srv.close(); process.exit(fallas.length ? 1 : 0);
