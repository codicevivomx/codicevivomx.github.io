// mapa.mjs — Prueba del mapa curricular: curriculo.json, sus relaciones con el catálogo y la página mapa/ en PC (1280),
// cel (412) e impresión (carta), en Chrome sin ventana (CDP, sin dependencias; Node ≥ 22). Carril B: puerto 8002.
// Guarda las capturas (y el PDF de la impresión) en plantilla/biblioteca/capturas/ o en la carpeta que se le pase.
//     node plantilla/biblioteca/pruebas/mapa.mjs [carpeta de salida]
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, mkdtempSync, readFile, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
const fallas = [];
const revisa = (ok, texto) => { console.log((ok ? "  ok  " : "  FALLA  ") + texto); if (!ok) fallas.push(texto); };
const cat = JSON.parse(readFileSync(join(AQUI, "..", "catalogo.json"), "utf8"));
const cur = JSON.parse(readFileSync(join(AQUI, "..", "curriculo.json"), "utf8"));
const todos = cur.materias.flatMap((m) => m.contenidos.map((c) => ({ ...c, materia: m.nombre, grado: m.grado })));

// ---------- 1. El currículo (sin navegador) ----------
console.log("currículo");
revisa(cur.materias.map((m) => `${m.nombre} ${m.grado} ${m.contenidos.length}`).join() === "Biología 1 9,Física 2 10,Química 3 12" && todos.length === 31,
  "tres materias con su grado: 9 + 10 + 12 = 31 contenidos");
revisa(cur.materias.map((m) => m.contenidos.reduce((s, c) => s + c.procesos.length, 0)).join() === "21,31,37", "procesos de desarrollo de aprendizaje: 21 + 31 + 37 = 89");
revisa(cur.materias.map((m) => m.paginas.join("-")).join() === "63-65,66-68,69-72" && cur.materias.every((m) => m.contenidos.every((c) => c.pagina >= m.paginas[0] && c.pagina <= m.paginas[1] && c.procesos.every((p) => p.pagina >= c.pagina && p.pagina <= m.paginas[1] && p.pagina - c.pagina <= 1))),
  "cada contenido y cada proceso con su página, dentro de las páginas de su materia (63-65, 66-68, 69-72)");
revisa(todos.every((c, i) => i === 0 || c.pagina >= todos[i - 1].pagina) && todos.every((c) => c.procesos.every((p, i) => i === 0 || p.pagina >= c.procesos[i - 1].pagina)), "en el orden del documento");
revisa(todos.filter((c) => c.procesos.some((p) => p.pagina !== c.pagina)).map((c) => c.id).join() === "bio-4,fis-9", "los dos contenidos que siguen en la página siguiente (bio-4 y fis-9) lo dicen en sus procesos");
revisa(new Set(todos.map((c) => c.id)).size === 31 && todos.every((c) => /^(bio|fis|qui)-\d+$/.test(c.id)), "ids únicos");
{ const textos = todos.flatMap((c) => [c.contenido, ...c.procesos.map((p) => p.texto)]);
  revisa(textos.every((t) => t === t.trim() && t.endsWith(".") && !/\s{2}|- | -[a-záéíóú]|\n/.test(t) && /^[A-ZÁÉÍÓÚ]/.test(t)), "textos limpios: empiezan con mayúscula, terminan en punto, sin guiones de corte ni espacios dobles");
  revisa(textos.length === 120 && textos.every((t) => t.length > 20), "120 textos oficiales (31 contenidos + 89 procesos), ninguno vacío"); }
revisa(cur.fuente.url === cat.fuente.url && cur.fuente.documento === cat.fuente.documento && cur.fuente.paginas === "63-72" && cur.campo === "Saberes y Pensamiento Científico", "misma fuente que el catálogo (Programa Sintético de la Fase 6), pp. 63-72");
revisa(cat.piezas.every((p) => { const c = todos.find((x) => x.contenido === p.sep.contenido); return c && c.pagina === p.sep.pagina && c.materia === p.materia && c.grado === p.grado; }),
  "el Contenido SEP de cada pieza del catálogo es, letra por letra, uno del currículo (misma página, materia y grado)");
// muestras leídas directamente en las páginas del PDF (imagen), para atar la extracción al documento
revisa(todos.find((c) => c.id === "bio-5").procesos[1].texto.startsWith("Clasifica organismos de acuerdo con características comunes") && todos.find((c) => c.id === "bio-6").procesos[0].texto.startsWith("Analiza información acerca del estado de la biodiversidad local")
  && todos.find((c) => c.id === "fis-8").procesos.length === 4 && todos.find((c) => c.id === "fis-9").procesos[2].texto.startsWith("Relaciona e interpreta las características y dinámica del Sistema Solar") && todos.find((c) => c.id === "fis-9").procesos[2].pagina === 68
  && todos.find((c) => c.id === "bio-4").procesos[1].pagina === 64 && todos.find((c) => c.id === "qui-12").contenido === "Las reacciones de óxido-reducción (redox): identificación del número de oxidación y de agentes oxidantes y reductores.",
  "las filas siguen las líneas de la tabla del PDF (comprobado en las filas dudosas de las pp. 64, 67 y 68)");

// ---------- 2. Relación con las piezas del catálogo ----------
console.log("relaciones");
const pieza = (id) => cat.piezas.find((p) => p.id === id);
const estadoDe = (c) => !c.piezas.length ? "sin pieza" : c.piezas.some((r) => r.tipo === "principal" && pieza(r.id)?.estado === "listo") ? "cubierto" : "en camino";
const rels = todos.flatMap((c) => c.piezas.map((r) => ({ ...r, c })));
revisa(todos.every((c) => Array.isArray(c.piezas)) && rels.every((r) => pieza(r.id)), "cada relación apunta a una pieza que existe en el catálogo");
revisa(rels.every((r) => ["principal", "apoyo"].includes(r.tipo) && typeof r.como === "string" && r.como.length >= 30 && r.como.length <= 200 && r.como.endsWith(".")), "cada relación dice cómo, en una frase");
revisa(rels.every((r) => Array.isArray(r.procesos) && r.procesos.every((n) => Number.isInteger(n) && n >= 1 && n <= r.c.procesos.length) && new Set(r.procesos).size === r.procesos.length), "los procesos que atiende cada pieza existen en ese contenido");
// Regla de Gato (7 dic 2026): una pieza puede ser principal de dos contenidos si atiende de lleno un proceso de cada uno.
// Una de las dos es siempre el Contenido de su «sep»; la otra, de otro contenido y con al menos un proceso.
revisa(cat.piezas.every((p) => { const pr = rels.filter((r) => r.id === p.id && r.tipo === "principal"), suya = pr.filter((r) => r.c.contenido === p.sep.contenido && r.c.pagina === p.sep.pagina);
  return pr.length >= 1 && pr.length <= 2 && suya.length === 1 && pr.filter((r) => r !== suya[0]).every((r) => r.procesos.length >= 1) && new Set(pr.map((r) => r.c.id)).size === pr.length; }),
  "toda pieza del catálogo es principal del Contenido que declara en su «sep» y, a lo más, de otro más (con un proceso que atiende de lleno)");
{ const dobles = cat.piezas.filter((p) => rels.filter((r) => r.id === p.id && r.tipo === "principal").length === 2).map((p) => p.id + ":" + rels.filter((r) => r.id === p.id && r.tipo === "principal").map((r) => r.c.id).join("+"));
  revisa(dobles.join() === "modelo-de-particulas:fis-3+qui-6" && todos.every((c) => c.piezas.some((r) => r.tipo === "principal")),
    `los ${todos.length} contenidos tienen pieza principal; principal de dos contenidos, solo: ${dobles.join(", ") || "ninguna"}`); }
revisa(rels.filter((r) => r.tipo === "apoyo").every((r) => r.c.contenido !== pieza(r.id).sep.contenido) && todos.every((c) => new Set(c.piezas.map((r) => r.id)).size === c.piezas.length), "los apoyos son con otros contenidos; ninguna pieza se repite en un contenido");
revisa(rels.every((r) => (pieza(r.id).estado === "listo") === !/(ará|erá|irá|arán|erán|irán)(?![a-záéíóúñ])/.test(r.como)), "lo listo se cuenta en presente y lo que viene, en futuro");
const cuenta = { cubierto: 0, "en camino": 0, "sin pieza": 0 }; todos.forEach((c) => cuenta[estadoDe(c)]++);
revisa(todos.filter((c) => estadoDe(c) === "cubierto").map((c) => c.id).join() === "bio-5,bio-8,bio-9,fis-2,fis-4,qui-2,qui-3,qui-10,qui-11" && cuenta["en camino"] === 22 && estadoDe(todos.find((c) => c.id === "fis-6")) === "en camino" && cuenta["sin pieza"] === 0,
  `estado calculado: ${cuenta.cubierto} cubiertos (bio-5, bio-8, fis-2, fis-4, qui-2 y qui-11: solo cuenta una pieza principal lista), ${cuenta["en camino"]} en camino (todos los demás, fis-6 aunque tenga el dinamómetro de apoyo) y ${cuenta["sin pieza"]} sin pieza`);
const pdaTotal = todos.reduce((s, c) => s + c.procesos.length, 0), pdaAtendidos = todos.reduce((s, c) => s + new Set(c.piezas.flatMap((r) => r.procesos)).size, 0);

// ---------- 3. La página mapa/ ----------
const REPO = join(AQUI, "..", "..", "..");
const PUERTO = +(process.env.PUERTO || 8002);
const SALIDA = process.argv[2] || join(AQUI, "..", "capturas");
mkdirSync(SALIDA, { recursive: true });
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png" };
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
const BIB = `http://localhost:${PUERTO}/plantilla/biblioteca/`, URL_ = BIB + "mapa/";
async function espera(cond) { for (let i = 0; i < 50; i++) { if (await js(cond)) return true; await w(150); } return false; }
async function abrir(url, ancho, alto, dpr, movil) {
  await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: dpr, mobile: movil });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil });
  await cdp("Page.navigate", { url: "about:blank" });
  await cdp("Page.navigate", { url });
  await espera("document.querySelectorAll('.mapac-contenido, .pie-mapa, #f-mapa').length > 0 && document.fonts.status === 'loaded'");
  await w(300);
}
async function foto(nombre, completa = true) {
  const m = await js("({ w: innerWidth, h: Math.max(document.documentElement.scrollHeight, innerHeight), dpr: devicePixelRatio })");
  const escala = Math.min(1, 16000 / (m.h * m.dpr));   // WebP no pasa de 16 383 px de alto: una página muy larga se captura un poco más chica
  const r = await cdp("Page.captureScreenshot", { format: "webp", quality: 88, captureBeyondViewport: completa, clip: completa ? { x: 0, y: 0, width: m.w, height: m.h, scale: escala } : undefined });
  writeFileSync(join(SALIDA, nombre + ".webp"), Buffer.from(r.result.data, "base64"));
}
const ESTADO = { cubierto: "Cubierto", "en camino": "En camino", "sin pieza": "Sin pieza" };
const conPieza = cuenta.cubierto + cuenta["en camino"];
// nada encimado ni fuera: en cada contenido, estado, página, texto, piezas y procesos no se montan ni se salen
const ENCIMADO = `(() => {
  const malos = [];
  if (document.documentElement.scrollWidth > innerWidth) malos.push("desborde horizontal " + document.documentElement.scrollWidth + " > " + innerWidth);
  const toca = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
  for (const [caja, hijos] of [[".mapac-contenido", ":scope > .mapac-estado, :scope > .mapac-pagina, :scope > h3, :scope > .mapac-piezas, :scope > .mapac-procesos"], [".mapac-pieza", ".mapac-pieza-nombre, .mapac-pieza-estado, .mapac-pieza-como"],
    [".mapac-cabeza", ".mapac-linea, h1, .mapac-resumen, .mapac-desglose, .mapac-leyenda, .mapac-fuente, .mapac-saltos"], [".mapac-leyenda", "li"], [".mapac-saltos", "a"], [".mapac-materia-cabeza", ".ruta-num, h2, .mapac-materia-dato, .mapac-materia-cuenta"],
    [".mapac-procesos ol", "li"], [".mapac-botones", "button, a"], [".barra-in", ".marca, .barra-dato"], [".pie", "p"], ["#m-materias", ".mapac-materia"], [".mapac-lista", ".mapac-contenido"]])
    for (const t of document.querySelectorAll(caja)) {
      const c = t.getBoundingClientRect(), partes = [...t.querySelectorAll(hijos)].filter((e) => e.checkVisibility()).map((e) => [e.className || e.tagName, e.getBoundingClientRect()]);
      for (const [n, r] of partes) if (r.left < c.left - 0.5 || r.right > c.right + 0.5 || r.left < 0 || r.right > innerWidth + 0.5) malos.push((t.id || caja) + ": " + n + " se sale");
      for (let i = 0; i < partes.length; i++) for (let j = i + 1; j < partes.length; j++) if (toca(partes[i][1], partes[j][1])) malos.push((t.id || caja) + ": " + partes[i][0] + " encima de " + partes[j][0]);
    }
  return malos;
})()`;

for (const [nombre, ancho, alto, dpr, movil] of [["pc", 1280, 800, 1, false], ["cel", 412, 915, 2, true]]) {
  console.log("mapa · " + nombre);
  await abrir(URL_, ancho, alto, dpr, movil);
  revisa(await js(`document.title === "Mapa curricular · ${cat.marca}" && document.querySelector('h1').textContent === 'Mapa curricular' && document.querySelector('.marca').textContent.trim() === "${cat.marca}" && document.querySelector('#m-linea').textContent === 'Saberes y Pensamiento Científico · Secundaria'`), "página del mapa, armada desde el currículo y el catálogo");
  revisa(await js("document.querySelector('#m-resumen').textContent") === `${conPieza} de ${todos.length} contenidos cubiertos o en camino` && conPieza === 31 && todos.length === 31, `resumen arriba, calculado: «${conPieza} de ${todos.length} contenidos cubiertos o en camino»`);
  revisa(await js("document.querySelector('#m-desglose').textContent") === `9 cubiertos · 22 en camino · 0 sin pieza. De los ${pdaTotal} procesos de desarrollo de aprendizaje, las piezas atienden de forma directa ${pdaAtendidos}.` && pdaTotal === 89 && pdaAtendidos > 6 && pdaAtendidos <= pdaTotal, `desglose: 9 cubiertos · 22 en camino · 0 sin pieza; ${pdaAtendidos} de ${pdaTotal} procesos atendidos de forma directa`);
  revisa(await js("[...document.querySelectorAll('.mapac-leyenda li')].map(l => l.querySelector('b').textContent).join() === 'Cubierto:,En camino:,Sin pieza:' && document.querySelector('#m-fuente').textContent.includes('Programa Sintético de la Fase 6') && document.querySelector('#m-fuente').textContent.includes('pp. 63–72')"), "leyenda de los tres estados y la fuente con sus páginas (63–72)");
  revisa(await js("JSON.stringify([...document.querySelectorAll('.mapac-materia')].map(s => [s.querySelector('h2').textContent, s.querySelector('.mapac-materia-dato').textContent, s.querySelector('.mapac-materia-cuenta').textContent, s.querySelectorAll('.mapac-contenido').length]))")
    === JSON.stringify(cur.materias.map((m) => [m.nombre, `${m.grado}.° de secundaria · pp. ${m.paginas.join("–")}`, `${m.contenidos.filter((c) => estadoDe(c) !== "sin pieza").length} de ${m.contenidos.length} cubiertos o en camino`, m.contenidos.length])),
    "por grado y materia: Biología 1.° (1 de 9), Física 2.° (2 de 10) y Química 3.° (2 de 12), con sus páginas");
  revisa(await js("JSON.stringify([...document.querySelectorAll('.mapac-contenido')].map(c => [c.id, c.querySelector('h3').textContent, c.querySelector('.mapac-pagina').textContent, c.querySelector('.mapac-estado').textContent]))")
    === JSON.stringify(todos.map((c) => [c.id, c.contenido, `p. ${c.pagina}`, ESTADO[estadoDe(c)]])), "los 31 contenidos, con el texto oficial sin cambios, su página exacta y su estado");
  revisa(await js("JSON.stringify([...document.querySelectorAll('.mapac-contenido')].map(c => [...c.querySelectorAll('.mapac-procesos li > span:first-child')].map(s => s.textContent)))")
    === JSON.stringify(todos.map((c) => c.procesos.map((p) => p.texto + (p.pagina !== c.pagina ? ` (p. ${p.pagina})` : "")))) && await js("document.querySelectorAll('.mapac-procesos li').length") === 89,
    "los 89 procesos, con el texto oficial; los que siguen en otra página lo dicen");
  revisa(await js("(() => { const col = { biologia: 'rgb(47, 125, 98)', fisica: 'rgb(61, 126, 166)', quimica: 'rgb(185, 121, 26)' }; return [...document.querySelectorAll('.mapac-contenido')].every(c => { const s = getComputedStyle(c.querySelector('.mapac-estado .punto')), m = col[c.closest('.mapac-materia').dataset.m], e = c.dataset.estado; return e === 'cubierto' ? s.backgroundColor === m && s.boxShadow === 'none' : e === 'en-camino' ? s.backgroundColor === 'rgba(0, 0, 0, 0)' && s.boxShadow.includes(m) && s.boxShadow.includes('inset') : s.backgroundColor === 'rgb(111, 112, 116)'; }) && [...document.querySelectorAll('.mapac-estado')].every(e => e.textContent.trim().length > 5); })()"),
    "estado como en la Biblioteca: punto lleno en el color de la materia (cubierto), contorno (en camino), gris (sin pieza), siempre con su texto");
  revisa(await js("JSON.stringify([...document.querySelectorAll('.mapac-contenido')].filter(c => c.querySelector('.mapac-pieza')).map(c => [c.id, [...c.querySelectorAll('.mapac-pieza')].map(p => [p.querySelector('.mapac-pieza-nombre').textContent, p.querySelector('.mapac-pieza-estado').textContent, p.querySelector('.mapac-pieza-como').textContent])]))")
    === JSON.stringify(todos.filter((c) => c.piezas.length).map((c) => [c.id, c.piezas.map((r) => [pieza(r.id).titulo, ({ listo: "lista", "en desarrollo": "en desarrollo", "en diseño": "en diseño", planeado: "planeada" })[pieza(r.id).estado] + (r.tipo === "apoyo" ? " · de apoyo" : ""), r.como])])),
    "cada contenido con piezas las nombra, con su estado en el catálogo y la frase de cómo");
  { const listas = todos.flatMap((c) => c.piezas.filter((r) => pieza(r.id).estado === "listo")).map((r) => [pieza(r.id).titulo, "../../../" + pieza(r.id).ruta]);
    const hay = await js("JSON.stringify([...document.querySelectorAll('.mapac-pieza a')].map(a => [a.textContent, a.getAttribute('href')]))");
    let abren = true; for (const h of await js("[...document.querySelectorAll('.mapac-pieza a')].map(a => a.href)")) abren &&= (await fetch(h)).ok;
    revisa(hay === JSON.stringify(listas) && ["El microscopio", "Microscopio estereoscópico", "Balanza granataria"].every((n) => listas.some(([t]) => t === n)) && abren, "solo las piezas listas (el microscopio, el estereoscópico y la balanza) son enlace, y abren"); }
  revisa(await js("JSON.stringify([...document.querySelectorAll('.mapac-atiende')].map(a => a.closest('.mapac-contenido').id + ':' + ([...a.closest('ol').children].indexOf(a.closest('li')) + 1) + ':' + a.textContent))")
    === JSON.stringify(todos.flatMap((c) => c.procesos.map((p, i) => [c, i, c.piezas.filter((r) => r.procesos.includes(i + 1)).map((r) => pieza(r.id).titulo)]).filter(([, , q]) => q.length).map(([c, i, q]) => `${c.id}:${i + 1}:Lo atiende: ${q.join(", ")}.`))),
    "cada proceso atendido de forma directa dice qué pieza lo atiende");
  revisa(await js("[...document.querySelectorAll('.mapac-procesos')].every(d => !d.open) && [...document.querySelectorAll('.mapac-procesos summary')].every(s => s.getBoundingClientRect().height >= 44 && /^\\d+ procesos? de desarrollo de aprendizaje$/.test(s.textContent))"), "los procesos van plegados, con su número, en un renglón fácil de tocar");
  const usadas = await js("[...new Set([...document.querySelectorAll('body, body *')].map(e => getComputedStyle(e).fontFamily.split(',')[0].replace(/\"/g, '').trim()))]");
  revisa(usadas.every((u) => u === "Unbounded" || u === "Hanken Grotesk") && await js("['h1', '.ruta-num', '.marca'].every(s => getComputedStyle(document.querySelector(s)).fontFamily.includes('Unbounded')) && getComputedStyle(document.body).backgroundColor === 'rgb(255, 255, 255)' && getComputedStyle(document.querySelector('.barra')).borderTopColor === 'rgb(168, 50, 62)' && document.querySelector('.pie-hecho').textContent.startsWith('Hecho en México · ') && document.querySelector('link[rel=icon]').getAttribute('href') === '../icono-amoxtli.png' && [...document.querySelectorAll('body *')].filter(e => { const c = getComputedStyle(e), g = 'rgb(168, 50, 62)'; return c.color === g || c.backgroundColor === g || c.borderTopColor === g; }).every(e => e.classList.contains('barra'))"),
    "mismo estilo: Unbounded + Hanken Grotesk, blanco liso, franja grana (y solo ahí), pie e ícono");
  { const m = await js(ENCIMADO); revisa(m.length === 0, "nada encimado, cortado ni desbordado" + (m.length ? ": " + [...new Set(m)].slice(0, 6).join(" | ") : "")); }
  await foto("mapa-" + nombre);
  await foto("mapa-" + nombre + "-arriba", false);
  // desplegar un contenido
  await js("document.querySelector('#bio-8 summary').scrollIntoView({ block: 'center', behavior: 'instant' })"); await w(200);
  const pt = await js("(() => { const r = document.querySelector('#bio-8 summary').getBoundingClientRect(); return { x: r.left + 30, y: r.top + r.height / 2 }; })()");
  for (const type of ["mousePressed", "mouseReleased"]) await cdp("Input.dispatchMouseEvent", { type, x: pt.x, y: pt.y, button: "left", clickCount: 1 });
  await w(300);
  revisa(await js("document.querySelector('#bio-8 details').open && document.querySelector('#bio-8 .mapac-atiende').checkVisibility() && document.querySelector('#bio-8 .mapac-atiende').textContent === 'Lo atiende: El microscopio.' && document.querySelectorAll('#bio-8 .mapac-procesos li').length === 3"), "al tocar se despliegan los 3 procesos del contenido del microscopio; el segundo dice «Lo atiende: El microscopio.»");
  { const m = await js(ENCIMADO); revisa(m.length === 0, "desplegado: nada encimado" + (m.length ? ": " + [...new Set(m)].slice(0, 6).join(" | ") : "")); }
  await js("document.querySelector('#bio-8').scrollIntoView({ block: 'start', behavior: 'instant' }); scrollBy(0, -70)"); await w(200);
  await foto("mapa-" + nombre + "-desplegado", false);
  // saltos por materia y llegada desde una pieza
  revisa(await js("[...document.querySelectorAll('#m-saltos a')].map(a => a.textContent + '→' + a.getAttribute('href')).join() === 'Biología · 1.°→#m-biologia,Física · 2.°→#m-fisica,Química · 3.°→#m-quimica' && [...document.querySelectorAll('#m-saltos a')].every(a => document.querySelector(a.getAttribute('href')))"), "saltos a cada materia");
  await abrir(URL_ + "#pieza=mechero", ancho, alto, dpr, movil);
  revisa(await js("(() => { const c = document.querySelector('#qui-10'), r = c.getBoundingClientRect(); return c.querySelector('details').open && 'senalado' in c.dataset && r.top >= 0 && r.top < innerHeight * 0.5; })()"), "«#pieza=mechero» lleva a su contenido (reacciones químicas, p. 71) y lo despliega");

  // los enlaces discretos: pie de la Biblioteca y ficha de maestros
  await abrir(BIB, ancho, alto, dpr, movil);
  revisa(await js("(() => { const p = document.querySelector('.pie-mapa'), a = p.querySelector('a'), f = document.querySelector('#fuente'); return a.textContent === 'Mapa curricular' && a.getAttribute('href') === 'mapa/' && p.getBoundingClientRect().top >= f.getBoundingClientRect().bottom && parseFloat(getComputedStyle(p).fontSize) <= 13 && !document.querySelector('.hero a[href*=mapa], .barra a[href*=mapa]'); })()") && (await fetch(await js("document.querySelector('.pie-mapa a').href"))).ok, "Biblioteca: enlace discreto al mapa, solo en el pie");
  await abrir(BIB + "maestros/microscopio.html", ancho, alto, dpr, movil);
  await espera("document.querySelector('#f-mapa').getAttribute('href').includes('pieza=')");
  revisa(await js("(() => { const a = document.querySelector('#f-mapa'); return a.textContent === 'Ver este contenido en el mapa curricular' && a.getAttribute('href') === '../mapa/#pieza=microscopio' && a.closest('section').querySelector('h2').textContent === 'Aprendizaje de la SEP' && parseFloat(getComputedStyle(a).fontSize) <= 14 && a.getBoundingClientRect().height >= 44; })()"), "ficha de maestros: enlace discreto al contenido de la pieza en el mapa");
}

// impresión: hojas carta, todo desplegado, sin barra fija ni botones
console.log("mapa · impresión");
await cdp("Emulation.setDeviceMetricsOverride", { width: 816, height: 1056, deviceScaleFactor: 2, mobile: false });   // carta a 96 ppp
await cdp("Emulation.setTouchEmulationEnabled", { enabled: false });
await cdp("Page.navigate", { url: "about:blank" }); await cdp("Page.navigate", { url: URL_ });
await espera("document.querySelectorAll('.mapac-contenido').length === 31 && document.fonts.status === 'loaded'");
await cdp("Emulation.setEmulatedMedia", { media: "print" });
await w(500);
revisa(await js("[...document.querySelectorAll('.mapac-procesos')].every(d => d.open) && [...document.querySelectorAll('.mapac-procesos li, .mapac-contenido h3, .mapac-pieza-como')].every(e => e.checkVisibility())"), "al imprimir: los 31 contenidos y los 89 procesos, todos desplegados");
revisa(await js("!document.querySelector('.mapac-botones').checkVisibility() && !document.querySelector('.mapac-saltos').checkVisibility() && !document.querySelector('.saltar').checkVisibility() && getComputedStyle(document.querySelector('.barra')).position === 'static' && [...document.querySelectorAll('body *')].every(e => getComputedStyle(e).boxShadow === 'none' || e.classList.contains('punto'))"), "al imprimir: sin botones, sin saltos, sin barra fija ni sombras");
revisa(await js("(() => { const u = document.querySelector('.mapac-url'); return u.checkVisibility() && u.textContent.startsWith('Mapa curricular, en línea: http') && u.textContent.endsWith('/plantilla/biblioteca/mapa/'); })()") && await js("['#m-resumen', '#m-desglose', '.mapac-leyenda', '#m-fuente', '.pie-hecho', '#fuente'].every(s => document.querySelector(s).checkVisibility())"), "la hoja lleva el resumen, la leyenda, la fuente y la dirección del mapa");
{ const m = await js(ENCIMADO); revisa(m.length === 0, "impresión: nada encimado" + (m.length ? ": " + [...new Set(m)].slice(0, 6).join(" | ") : "")); }
await foto("mapa-impresion");   // antes del PDF: al terminar de imprimir, la página vuelve a plegar los procesos
{ const pdf = Buffer.from((await cdp("Page.printToPDF", { preferCSSPageSize: true, printBackground: true })).result.data, "base64");
  const txt = pdf.toString("latin1"), paginas = (txt.match(/\/Type\s*\/Page\b/g) || []).length, caja = txt.match(/\/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)/);
  writeFileSync(join(SALIDA, "mapa-impresion.pdf"), pdf);
  revisa(paginas >= 2 && paginas <= 10 && !!caja && Math.round(+caja[1]) === 612 && Math.round(+caja[2]) === 792, `se imprime en carta (${paginas} páginas, ${caja ? Math.round(+caja[1]) + " × " + Math.round(+caja[2]) + " pt" : "sin medida"})`); }
await cdp("Emulation.setEmulatedMedia", { media: "" });
await w(300);
revisa(await js("[...document.querySelectorAll('.mapac-procesos')].every(d => !d.open)"), "al terminar de imprimir, los procesos vuelven a plegarse");
// impresión real (Ctrl+P): antes de imprimir se despliegan y después se pliegan
revisa(await js("(() => { dispatchEvent(new Event('beforeprint')); const a = [...document.querySelectorAll('.mapac-procesos')].every(d => d.open); dispatchEvent(new Event('afterprint')); return a && [...document.querySelectorAll('.mapac-procesos')].every(d => !d.open); })()"), "con Ctrl+P: se despliegan antes de imprimir y se pliegan después");
revisa(consola.length === 0, "consola y red sin errores" + (consola.length ? ": " + [...new Set(consola)].slice(0, 8).join(" | ") : ""));
console.log(fallas.length ? `\n${fallas.length} falla(s)` : "\nTodo bien", "· capturas en", SALIDA);
ch.kill(); srv.close(); process.exit(fallas.length ? 1 : 0);
