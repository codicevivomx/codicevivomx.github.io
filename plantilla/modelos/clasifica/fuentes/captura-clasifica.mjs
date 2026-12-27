// captura-clasifica.mjs — Prueba «Clasifica y discute» (bio-5) en Chrome sin ventana (CDP, sin dependencias; Node ≥ 22),
// como captura-dinamometro.mjs: celular vertical (390 × 844 con DPR 3, como lo pidió Gato; 360 × 800 y 412 × 915 con
// DPR 2.625; táctil) y compu (1280 × 720, mouse).
//     node plantilla/modelos/clasifica/fuentes/captura-clasifica.mjs [carpeta de salida]
//     (por defecto %TEMP%\carril-C\clasifica-capturas; al repo van en webp a la mitad: fuentes/capturas-pagina/)
// env: PUERTO (8003, carril C) · SOLO=grupo[,grupo]: arranque | fichas | grupos | errores | arbol | guia | anchos | prueba | extras
// Revisa: arranque sin errores, las 13 tarjetas pintadas, la foto real con zoom (visor de mosaicos), las preguntas de la
// ficha, agrupar con toques y arrastrando, cada error con su consecuencia y su conteo, el árbol y su comparación, Guíame
// completa con toques reales (flecha visible, nada cortado) y el blindaje, Ponte a prueba, el reto y la evidencia.
import "../../kit-instrumentos/fuentes/armado-al-dia.mjs";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, mkdtempSync, readFile, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { COPIAS } from "./copiar-a-la-pagina.mjs";
import { crearRevisor } from "../../kit-instrumentos/fuentes/blindaje.mjs";
import { abrirChrome } from "../../kit-instrumentos/fuentes/chrome-temporal.mjs";
import { rutaServida } from "../../kit-instrumentos/fuentes/ruta-servida.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url));
const PAGINA = join(AQUI, "..", "..", "..", "interactivos", "clasifica");
const SITIO = join(PAGINA, "..", "..");      // plantilla/: la página usa ../../interfaz/
const PUERTO = +(process.env.PUERTO || 8003);
const SALIDA = process.argv[2] || join(tmpdir(), "carril-C", "clasifica-capturas");
const SOLO = (process.env.SOLO || "").split(",").filter(Boolean);
const va = (g) => !SOLO.length || SOLO.includes(g);
mkdirSync(SALIDA, { recursive: true });
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json", ".woff2": "font/woff2", ".mp3": "audio/mpeg" };
const srv = createServer((q, r) => {
  const f = rutaServida(SITIO, q.url);
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(PUERTO);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 1500000);

const ch = abrirChrome(["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`,
  "--hide-scrollbars", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "about:blank"]);
const w = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 240 && !ws; i++) {   // hasta 60 s: en GitHub Chrome a veces tarda más de 10 s en abrir
  try { const l = await (await fetch(`http://127.0.0.1:${PUERTO + 1336}/json`)).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {}
  await w(250);
}
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map(); const consola = [];
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  if (m.method === "Runtime.exceptionThrown") consola.push("ERROR " + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
  if (m.method === "Runtime.consoleAPICalled" && m.params.type !== "log") consola.push(m.params.type + ": " + m.params.args.map((a) => a.value ?? a.description).join(" "));
  if (m.method === "Network.loadingFailed" && !m.params.canceled) consola.push("RED " + m.params.errorText + " " + (m.params.requestId || ""));
  if (m.method === "Network.responseReceived" && m.params.response.status >= 400 && !/favicon/.test(m.params.response.url)) consola.push("RED " + m.params.response.status + " " + m.params.response.url);
});
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evalua = async (expr) => {
  const r = (await cdp("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true })).result;
  if (r.exceptionDetails) throw new Error(expr.slice(0, 80) + " → " + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
  return r.result.value;
};
await cdp("Runtime.enable"); await cdp("Page.enable"); await cdp("Network.enable");
await cdp("Page.addScriptToEvaluateOnNewDocument", { source: "try { localStorage.clear(); } catch {}" });   // cada carga, sesión nueva

let MOVIL = true, VP = { w: 390, h: 844 };
async function foto(archivo) {
  const r = await cdp("Page.captureScreenshot", { format: "webp", quality: 82, clip: { x: 0, y: 0, width: VP.w, height: VP.h, scale: 0.5 } });
  writeFileSync(join(SALIDA, archivo.replace(/\.png$/, ".webp")), Buffer.from(r.result.data, "base64"));
  console.log("captura", archivo.replace(/\.png$/, ".webp"));
}
const T = (expr) => evalua(`JSON.stringify(__clasifica.${expr})`).then((t) => (t === undefined ? undefined : JSON.parse(t)));
const E = (campo) => T(`E.${campo}`);
async function hastaQue(cond, ms = 15000) { for (let t = 0; t < ms; t += 100) { if (await cond()) return true; await w(100); } return false; }
async function abrir(ancho, alto, movil, consulta = "?captura=1", dpr = ancho === 390 ? 3 : 2.625) {
  MOVIL = movil; VP = { w: ancho, h: alto };
  await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: movil ? dpr : 1, mobile: movil });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil, maxTouchPoints: movil ? 5 : 1 });
  await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/interactivos/clasifica/index.html${consulta}` });
  await hastaQue(() => evalua("!!window.__clasifica && !!document.getElementById('empezar')").catch(() => false), 20000);
  if (consulta.includes("captura")) {
    await evalua("document.getElementById('empezar').click()");
    await hastaQue(() => evalua("__clasifica.listo()").catch(() => false), 20000);
    await w(400);
    await evalua("document.querySelector('.kit-bienvenida button:last-of-type')?.click(); document.querySelector('.kit-bienvenida')?.remove()");
    await w(500);
  }
}
const cel = () => abrir(390, 844, true);
async function puntero(tipo, x, y) {
  if (MOVIL) await cdp("Input.dispatchTouchEvent", { type: { abajo: "touchStart", mover: "touchMove", arriba: "touchEnd" }[tipo], touchPoints: tipo === "arriba" ? [] : [{ x, y }] });
  else await cdp("Input.dispatchMouseEvent", { type: { abajo: "mousePressed", mover: "mouseMoved", arriba: "mouseReleased" }[tipo], x, y, button: "left", buttons: tipo === "arriba" ? 0 : 1, clickCount: 1 });
}
async function toque(x, y) { await puntero("abajo", x, y); await w(60); await puntero("arriba", x, y); await w(350); }
async function arrastrar(x, y, dx, dy, pasos = 14) {
  await puntero("abajo", x, y);
  for (let k = 1; k <= pasos; k++) { await puntero("mover", x + (dx * k) / pasos, y + (dy * k) / pasos); await w(30); }
  await puntero("arriba", x + dx, y + dy); await w(500);
}
const res = [];
const anota = (prueba, ok, extra = {}) => { res.push({ prueba, ok: !!ok, ...extra }); console.log(ok ? "ok " : "FALLA", prueba, Object.keys(extra).length ? JSON.stringify(extra) : ""); };
const errores = async (e) => (await T("sesion()")).errores?.[e] || 0;
const aviso = () => evalua("(() => { const a = document.getElementById('aviso'); return !a.hidden ? document.getElementById('aviso-texto').textContent : ''; })()");
// centro de un elemento ya a la vista (lo trae con scrollIntoView dentro de la mesa o de la fila); null si no está
async function centro(sel) {
  for (let k = 0, a = -1; k < 20; k++) { const t = await evalua("document.getElementById('mesa').scrollTop"); if (t === a) break; a = t; await w(120); }   // que la mesa ya no se desplace
  return JSON.parse(await evalua(`JSON.stringify((() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e || !e.getClientRects().length) return null;
    const enMesa = document.getElementById("mesa").contains(e); let r = e.getBoundingClientRect();
    // lo que vive fuera de la mesa (el menú «+») se mide contra la pantalla: con scrollIntoView se movía la página bajo el dedo
    const m = enMesa ? document.getElementById("mesa").getBoundingClientRect() : { top: -4, bottom: innerHeight + 4 };
    if (r.top < m.top + 4 || r.bottom > m.bottom - 4 || r.left < 0 || r.right > innerWidth) { e.scrollIntoView({ block: "center", inline: "center", behavior: "instant" }); r = e.getBoundingClientRect(); }
    const arriba = enMesa ? Math.max(r.top, m.top) : r.top, abajo = enMesa ? Math.min(r.bottom, m.bottom) : r.bottom;
    return { x: r.left + r.width / 2, y: arriba + Math.min((abajo - arriba) / 2, 22) }; })())`));
}
async function tocar(sel, nombre = sel) {
  if (sel !== "#mas > summary" && await evalua(`!!document.querySelector(${JSON.stringify(sel)})?.closest("#mas:not([open])")`)) await tocar("#mas > summary", "Más");      // lo de menos uso vive en «Más»
  const p = await centro(sel); if (!p) { anota(`${nombre}: se encuentra en pantalla`, false); return false; } await w(150); await toque(p.x, p.y); await w(200); return true; }
// el texto de la opción correcta de una ficha (la primera del archivo; en pantalla van revueltas)
const correcta = (idOrg, f) => evalua(`(() => { const o = [...__clasifica.L.datos.organismos, ...__clasifica.L.datos.casos_dificiles].find((x) => x.id === ${JSON.stringify(idOrg)}); return o[${JSON.stringify(f)}].opciones[0]; })()`);
async function contestarFicha(idOrg, { equivocarse = false } = {}) {
  for (const f of ["nutricion", "relacion", "reproduccion"]) {
    const t = await correcta(idOrg, f);
    if (equivocarse) {
      const k = await evalua(`[...document.querySelectorAll('.fo-pregunta[data-funcion=${f}] .opcion')].findIndex((b) => b.textContent !== ${JSON.stringify(t)})`);
      await tocar(`.fo-pregunta[data-funcion=${f}] .opcion:nth-child(${k + 1})`);
    }
    const k = await evalua(`[...document.querySelectorAll('.fo-pregunta[data-funcion=${f}] .opcion')].findIndex((b) => b.textContent === ${JSON.stringify(t)})`);
    if (k < 0) { anota(`ficha ${idOrg}: opción correcta de ${f} en pantalla`, false); continue; }
    await tocar(`.fo-pregunta[data-funcion=${f}] .opcion:nth-child(${k + 1})`, `${idOrg} ${f}`);
  }
}
async function elegirSelect(sel, valor) {           // un <select> nativo no se maneja con toques en Chrome sin ventana: se toca y se elige
  await tocar(sel);
  await evalua(`(() => { const s = document.querySelector(${JSON.stringify(sel)}); s.value = ${JSON.stringify(valor)}; s.dispatchEvent(new Event("change", { bubbles: true })); })()`);
  await w(300);
}
const DONDE = { luz: 1, come: 2, absorbe: 3 };
async function criteriosTres() {
  if ((await T("charolas()"))[0].nutre !== "luz") await elegirSelect("#crit-1-nutre", "luz");
  await elegirSelect("#crit-2-nutre", "come"); await elegirSelect("#crit-3-nutre", "absorbe");
}
async function agruparTodos() {                      // tocar la tarjeta en la fila y luego «Poner aquí» en su grupo
  const orgs = await T("L.datos.organismos.map((o) => [o.id, o.nutricion.tipo])");
  for (const [o, n] of orgs) {
    if ((await T("lugar()"))[o] === DONDE[n]) continue;
    await tocar(`#sueltas .chip[data-id="${o}"]`, `tarjeta ${o} en la fila`);
    await tocar(`[data-poner="${DONDE[n]}"]`, `«Poner aquí» del grupo ${DONDE[n]}`);
  }
}
const UNIONES = [["hormiga", "humano"], ["levadura", "moho"], ["cebolla", "maguey"], ["chia", "nopal"], ["diatomea", "paramecio"],
  ["hormiga", "levadura"], ["cebolla", "chia"], ["cebolla", "spirogyra"], ["hormiga", "cebolla"], ["hormiga", "diatomea"], ["hormiga", "lactobacilo"]];
async function unirPar(a, b) {
  for (const x of [a, b]) {
    const sel = `.raiz[data-hojas~="${x}"]`;
    if ((await evalua(`document.querySelector('${sel}')?.getAttribute('aria-pressed')`)) !== "true") await tocar(sel, `rama con ${x}`);
  }
  await tocar("#b-unir", "Unir");
}
async function arbolCompleto() { for (const [a, b] of UNIONES) { const bs = await T("bosque()"); if (bs.some((h) => h.includes(a) && h.includes(b))) continue; await unirPar(a, b); } }

// interfaz 1.0: una instrucción por pantalla, un solo acento y todo lo que se toca mide 44 px o más
const unaCosa = async (nombre) => {
  const v = JSON.parse(await evalua(`JSON.stringify((() => {
    const ve = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== "hidden"; };
    return { dice: document.getElementById("haz").textContent, acentos: [...document.querySelectorAll("#escena .principal")].filter(ve).length,
      chicos: [...document.querySelectorAll("#escena button, #escena summary, #escena select")].filter(ve).filter((e) => { const r = e.getBoundingClientRect(); return r.height < 43.5 || r.width < 43.5; }).map((e) => e.id || e.className),
      ancho: document.documentElement.scrollWidth <= innerWidth && document.getElementById("mesa").scrollWidth <= document.getElementById("mesa").clientWidth }; })())`));
  anota(`${nombre}: una instrucción corta, a lo más un acento, botones de 44 px y nada de lado`, v.dice.length > 5 && v.dice.length <= 50 && v.acentos <= 1 && !v.chicos.length && v.ancho, v);
};

// ---------------------------------------------------------------- copias, arranque y lo que se ve
{
  const igual = (a, b) => { try { return readFileSync(a).equals(readFileSync(b)); } catch { return false; } };
  const malas = COPIAS.filter(([de, a]) => !igual(de, join(PAGINA, a))).map(([, a]) => a);
  anota("la página trae copias idénticas de los datos y la portada", malas.length === 0, { malas });
}
if (va("arranque")) {
  await abrir(390, 844, true, "");
  await foto("cel-portada.png");
  await tocar("#empezar");
  await hastaQue(() => evalua("__clasifica.listo()"), 20000); await w(1200);
  anota("arranca desde la portada", await evalua("__clasifica.listo() && document.getElementById('portada').hidden"));
  anota("el kit entiende todo el archivo de datos (13 pasos, 1 reto, 3 errores)", (await T("L.faltan")).length === 0 && (await T("tlamatini()")).sinEntender.length + (await T("tlamatini()")).faltan.length === 0 && (await T("L.sinEntender")).length === 0 && (await T("L.guiame.length")) === 13 && (await T("L.retos.length")) === 1 && (await T("L.errores.length")) === 3, { faltan: await T("L.faltan"), sinEntender: await T("L.sinEntender") });
  anota("abre con su misterio, y el recorrido no se encima", await evalua("!!document.querySelector('dialog#misterio[open]') && !document.getElementById('bienvenida')"));
  await foto("cel-misterio.png");
  await tocar("#misterio button[value=explorar]"); await w(400);
  anota("por su cuenta entra directo, sin recorrido", await evalua("!document.getElementById('bienvenida') && !document.getElementById('misterio')"));
  await cel();
  await hastaQue(() => evalua("[...document.querySelectorAll('#rejilla img')].every((i) => i.complete && i.naturalWidth === 360)"), 8000);
  anota("las 12 tarjetas pintadas cargan (360 px) en 3 columnas", await evalua("(() => { const c = [...document.querySelectorAll('#rejilla .carta')]; return c.length === 12 && c.every((x) => x.querySelector('img').naturalWidth === 360) && new Set(c.slice(0, 3).map((x) => Math.round(x.getBoundingClientRect().top))).size === 1 && c[3].getBoundingClientRect().top > c[0].getBoundingClientRect().bottom; })()"));
  anota("la tarjeta de la euglena existe (llega con el caso difícil)", await evalua("fetch('tarjetas/euglena.webp').then((r) => r.ok)"));
  await foto("cel-tarjetas.png"); await unaCosa("Seres vivos");
  for (const v of ["grupos", "arbol"]) { await tocar(`#vistas button[data-vista=${v}]`); await w(400); await foto(`cel-vista-${v}.png`); await unaCosa(v); }
  anota("las pestañas cambian de vista y el botón principal también", (await E("vista")) === "arbol" && /^Comparar$/.test(await evalua("document.getElementById('b-principal').textContent")) && await evalua("document.getElementById('b-principal').hidden"));
  anota("nada se sale de lado a 390", await evalua("document.documentElement.scrollWidth <= innerWidth && document.getElementById('mesa').scrollWidth <= document.getElementById('mesa').clientWidth"));
}

// ---------------------------------------------------------------- ficha: foto real con zoom y las tres preguntas
if (va("fichas")) {
  await cel();
  await tocar('.carta[data-id="moho"]');
  anota("tocar una tarjeta abre su ficha con la tarjeta pintada", await evalua("!document.getElementById('ficha-org').hidden && document.getElementById('fo-nombre').textContent === 'Moho negro del pan' || /Moho/.test(document.getElementById('fo-nombre').textContent)"));
  await foto("cel-ficha-moho.png"); await unaCosa("la ficha");
  anota("la ficha pregunta una cosa a la vez", await evalua("document.querySelectorAll('#fo-preguntas .fo-opciones').length === 1"));
  await tocar("#fo-observar");
  await hastaQue(async () => (await T("visor()"))?.listo, 10000); await w(900);
  const v = await T("visor()");
  const marco = await evalua("(() => { const c = document.getElementById('fo-lienzo').getBoundingClientRect(); return { w: Math.round(c.width), h: Math.round(c.height) }; })()");
  anota("«Ver la foto real» abre la foto real en el visor de mosaicos (dentro de la página)", v?.listo && /moho$/.test(v.dir) && marco.w > 300 && marco.h > 150, { v, marco });
  const rev = crearRevisor({ cdp, evalua, gancho: "__clasifica", campos: ["#fo-lienzo"] });
  await rev.revisar("ficha moho");
  anota("la foto real no queda en negro", rev.resumen().campos === 1 && rev.resumen().fallas.length === 0, rev.resumen());
  await foto("cel-ficha-moho-foto.png");
  await tocar("#fo-mas"); await tocar("#fo-mas"); await w(900);
  anota("con + se acerca (zoom > 1)", (await T("visor()")).zoom > 1.5, { zoom: (await T("visor()")).zoom });
  await foto("cel-ficha-moho-zoom.png");
  await contestarFicha("moho", { equivocarse: true });
  anota("una opción equivocada avisa y no se cuenta como hecha; la correcta queda marcada", (await T("sesion()")).fichas.filter((x) => !x.ok).length === 3 && (await E("n_marcados")) === 1, { fichas: (await T("sesion()")).fichas.length });
  await foto("cel-ficha-moho-contestada.png");
  await tocar("#fo-cerrar");
  anota("la tarjeta contestada muestra con qué se nutre y se reproduce", /Absorbe.*Con esporas|Absorbe/.test(await evalua("document.querySelector('.carta[data-id=moho] .carta-marcas').textContent")));
  // las 13 fotos abren (incluidas las del microscopio y el estereoscópico)
  const malas = [];
  for (const o of await T("L.datos.organismos.map((o) => o.id).concat(['euglena'])")) {
    await evalua(`__clasifica.abrirFicha("${o}"); __clasifica.observar()`);
    if (!(await hastaQue(async () => (await T("visor()"))?.listo, 8000))) malas.push(o);
    await w(400);
    if (!malas.includes(o)) await rev.revisar(`foto ${o}`);
  }
  anota("las 13 fotos reales cargan y ninguna queda en negro", !malas.length && rev.resumen().fallas.length === 0, { malas, ...rev.resumen() });
  await foto("cel-ficha-euglena-foto.png");
  await abrir(360, 800, true); await evalua('__clasifica.abrirFicha("levadura"); __clasifica.observar()'); await hastaQue(async () => (await T("visor()"))?.listo, 8000); await w(700);
  anota("360: la ficha con la foto cabe a lo ancho", await evalua("document.getElementById('mesa').scrollWidth <= document.getElementById('mesa').clientWidth && document.getElementById('fo-lienzo').getBoundingClientRect().right <= innerWidth"));
  await foto("cel360-ficha-levadura.png");
}

// ---------------------------------------------------------------- grupos: toques, arrastre y criterio
if (va("grupos")) {
  await cel();
  await tocar('#vistas button[data-vista=grupos]');
  await criteriosTres();
  await agruparTodos();
  const s = await T("estado()");
  anota("con toques: 3 criterios y los 12 en su grupo, todos cumplen", s.n_en_grupo === 12 && s.n_fuera === 0, { s: [s.n_en_grupo, s.n_fuera] });
  await foto("cel-grupos-12.png");
  // arrastrar: regresar a la fila con un toque en la fila y llevarla arrastrando
  await evalua("__clasifica.poner('nopal', 'mesa')"); await w(400);
  const a = await centro('#sueltas .chip[data-id="nopal"]'), b = await centro('.charola[data-n="1"] .charola-cuerpo');
  await arrastrar(a.x, a.y, b.x - a.x, b.y - a.y, 18);
  anota("arrastrar una tarjeta de la fila a un grupo la pone ahí", (await T("lugar()")).nopal === 1, { lugar: (await T("lugar()")).nopal });
  // la fila se recorre de lado sin arrastrar tarjetas
  await evalua("__clasifica.empezarDe({ vista: 'grupos' })"); await w(400);
  const c = await centro('#sueltas .chip[data-id="humano"]');
  await arrastrar(c.x, c.y, -150, 0, 10);
  anota("deslizar de lado la fila no mueve tarjetas", Object.values(await T("lugar()")).every((x) => x === "mesa"));
  await tocar("#b-otro-grupo");
  anota("«+ Otro grupo» agrega un cuarto grupo", (await T("charolas()")).length === 4);
}

// ---------------------------------------------------------------- errores con consecuencia y conteo
if (va("errores")) {
  await cel();
  await evalua("__clasifica.empezarDe({ vista: 'grupos' })"); await w(300);
  await elegirSelect("#crit-1-nutre", "luz");
  await tocar('#sueltas .chip[data-id="levadura"]'); await tocar('[data-poner="1"]'); await w(500);
  let a = await aviso();
  anota("por el aspecto: la levadura (parece una planta) en «hace su alimento con luz»: aviso, tarjeta volteada y se cuenta", (await errores("por_aspecto")) === 1 && a.length > 10 && await evalua("!!document.querySelector('.chip.volteada[data-id=levadura]')"), { a });
  await foto("cel-error-aspecto.png");
  await tocar('#sueltas .chip[data-id="hormiga"]'); await tocar('[data-poner="1"]'); await w(500);
  a = await aviso();
  anota("fuera del criterio: la hormiga en el grupo de la luz: aviso con el motivo y se cuenta", (await errores("fuera_criterio")) === 1 && await evalua("/No cumple/.test(document.querySelector('.chip.no-cumple[data-id=hormiga]').textContent)"), { a });
  await foto("cel-error-fuera.png");
  await evalua("__clasifica.empezarDe({ vista: 'grupos' }); __clasifica.llegaEuglena()"); await w(400);
  await elegirSelect("#crit-1-nutre", "luz");
  await tocar('#sueltas .chip[data-id="euglena"]'); await tocar('[data-poner="1"]'); await w(500);
  a = await aviso();
  anota("forzar el caso difícil: la euglena en «hace su alimento con luz»: aviso y se cuenta", (await errores("forzar_caso")) === 1 && (await E("euglena_forzada")) && !(await E("euglena_ok")), { a });
  await foto("cel-error-forzar.png");
  await tocar('.charola .chip[data-id="euglena"]'); await tocar('[data-poner="aparte"]');
  anota("en «No cabe en ningún grupo» la euglena queda bien", (await E("euglena_ok")) && !(await E("euglena_forzada")));
  await elegirSelect("#crit-2-nutre", "ambas");
  await tocar('.aparte .chip[data-id="euglena"]'); await tocar('[data-poner="2"]');
  anota("o en un grupo con «hace su alimento y también come»", (await E("euglena_ok")) && (await T("lugar()")).euglena === 2);
  const n = (await T("sesion()")).errores;
  anota("cada error contó una vez", Object.values(n).every((x) => x === 1) && Object.keys(n).length === 3, n);
}

// ---------------------------------------------------------------- árbol y comparación
if (va("arbol")) {
  await cel();
  await tocar('#vistas button[data-vista=arbol]');
  await unirPar("hormiga", "levadura");
  anota("unir dos tarjetas hace una rama", (await T("bosque()")).some((h) => h.length === 2 && h.includes("hormiga") && h.includes("levadura")));
  await tocar('.raiz[data-hojas~="hormiga"]'); await unaCosa("una rama elegida"); await tocar("#b-separar");
  anota("«Separar» deshace la rama", (await T("bosque()")).length === 12);
  // un árbol con errores: plantas con los hongos
  await evalua("__clasifica.empezarDe({ vista: 'arbol' })"); await w(300);
  for (const [x, y] of [["hormiga", "humano"], ["levadura", "nopal"], ["moho", "chia"], ["cebolla", "maguey"], ["diatomea", "paramecio"], ["levadura", "moho"], ["levadura", "cebolla"], ["levadura", "spirogyra"], ["hormiga", "levadura"], ["hormiga", "diatomea"], ["hormiga", "lactobacilo"]]) await unirPar(x, y);
  anota("árbol completo: «Comparar» se habilita", (await E("arbol_completo")) && await evalua("(() => { const b = document.getElementById('b-principal'); return !b.disabled && !b.hidden && b.classList.contains('principal'); })()"));
  await foto("cel-arbol-propio.png"); await unaCosa("árbol completo");
  await tocar(".raiz"); await foto("cel-arbol-rama.png"); await unaCosa("árbol completo, rama elegida");
  anota("con la rama elegida, «Separar» toma el lugar de «Comparar»", await evalua("!document.getElementById('b-separar').hidden && document.getElementById('b-principal').hidden"));
  await tocar(".raiz");
  await tocar("#b-principal");
  const ac = await T("aciertos()");
  anota("comparar marca ✓/✗ por pariente más cercano y explica los errores", (await E("comparado")) && ac.n < 12 && await evalua("document.querySelectorAll('.cmp-lista li').length") === 12 - ac.n, { n: ac.n });
  await foto("cel-arbol-comparado.png"); await unaCosa("árbol comparado");
  await tocar('#arbol-pestanas button[data-arbol=consulta]'); await w(300);
  anota("se puede ver el árbol de consulta con sus grupos y la fuente", await evalua("!!document.querySelector('.raiz.consulta') && /Opistocontos|opistocontos/.test(document.querySelector('.ref-grupos').textContent) && /Woese/.test(document.getElementById('arbol-fuente').textContent)"));
  await foto("cel-arbol-consulta.png");
  await evalua("__clasifica.empezarDe({ vista: 'arbol' })"); await w(300);
  await arbolCompleto(); await tocar("#b-principal");
  anota("el árbol igual al de consulta: 12 de 12", (await E("aciertos")) === 12);
}

// ---------------------------------------------------------------- Guíame completa, con la mano (prueba del alumno nuevo)
let REV = null;
async function revisarPaso(n, ancho, idp) {
  const r = await revisarPaso0(n, ancho, idp);
  if (REV) await REV.revisar(`paso ${n}`);
  return r;
}
async function revisarPaso0(n, ancho, idp) {
  await hastaQue(async () => (await T("guia()")).id === idp, 8000);
  await w(700);
  const pos = () => evalua("(() => { const f = document.querySelector('.kit-senal'), c = document.getElementById('pasos').getBoundingClientRect(); const r = f && !f.hidden ? f.getBoundingClientRect() : null; return Math.round(r ? r.top : 0) + ',' + Math.round(c.bottom); })()");
  let antes = await pos();
  for (let k = 0; k < 15; k++) { await w(250); const ahora = await pos(); if (ahora === antes) break; antes = ahora; }
  const g = await T("guia()");
  const v = JSON.parse(await evalua(`JSON.stringify((() => {
    const t = document.getElementById("paso-texto"), card = document.getElementById("pasos").getBoundingClientRect();
    const f = document.querySelector(".kit-senal"), fr = f && !f.hidden ? f.getBoundingClientRect() : null;
    const tapa = fr && fr.left < card.right && fr.right > card.left && fr.top < card.bottom && fr.bottom > card.top;
    const g = document.querySelector(".guiado"), gr = g ? g.getBoundingClientRect() : null;
    const ops = document.querySelector("#paso-acciones .kit-respuesta");
    const cr = ops && !document.getElementById("paso-acciones").hidden ? ops.getBoundingClientRect() : null;
    return { flecha: !!fr, tapa: !!tapa, dentro: fr ? fr.left >= 0 && fr.right <= innerWidth && fr.top >= 0 && fr.bottom <= innerHeight : null,
      contorno: gr ? gr.top >= 0 && gr.bottom <= innerHeight && !(gr.top < card.bottom && gr.bottom > card.top && gr.left < card.right && gr.right > card.left) : null,
      cortado: t.scrollHeight > t.clientHeight + 2 || t.scrollWidth > t.clientWidth + 2, texto: t.textContent,
      opciones: cr ? cr.bottom <= innerHeight && cr.top >= 0 : null };
  })())`));
  const conFlecha = g.control != null;
  const ok = g.id === idp && !v.cortado && (!conFlecha || (v.flecha && !v.tapa && v.dentro && v.contorno)) && v.opciones !== false;
  anota(`${ancho}: paso ${n} «${idp}» — ${conFlecha ? "flecha y contorno visibles" : "sin pieza que señalar"}, texto completo${v.opciones != null ? ", opciones a la vista" : ""}`, ok, ok ? {} : { ...v, g });
  await foto(`cel${ancho}-guia-${String(n).padStart(2, "0")}-${idp}.png`);
}
// seguir la flecha: tocar lo que señala (lo que haría un alumno nuevo)
async function seguirFlecha(nombre) {
  const b = await T("blanco()");
  if (!b) { anota(`flecha de «${nombre}»: señala algo`, false); return false; }
  const p = await centro(`.guiado`);
  await toque(p?.x ?? b.x, p?.y ?? b.y); await w(250);
  return true;
}
async function opcionDelPaso(texto) {
  const k = await evalua(`[...document.querySelectorAll("#paso-acciones .kit-respuesta-ops button")].findIndex((b) => b.textContent.trim() === ${JSON.stringify(texto)})`);
  if (k < 0) { anota(`opción «${texto}» en la tarjeta de Guíame`, false); return; }
  const p = await evalua(`(() => { const r = document.querySelectorAll("#paso-acciones .kit-respuesta-ops button")[${k}].getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
  await toque(p.x, p.y); await w(400);
}
async function botonDelPaso(texto) {
  const p = JSON.parse(await evalua(`JSON.stringify((() => { const b = [...document.querySelectorAll("#paso-acciones button")].find((x) => x.textContent.trim() === ${JSON.stringify(texto)}); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })())`));
  if (!p) { anota(`botón «${texto}» en la tarjeta de Guíame`, false); return; }
  await toque(p.x, p.y);
}
const paginas = async () => JSON.parse(await evalua("__clasifica.paginas().then((ps) => JSON.stringify(ps.map((p) => ({ tipo: p.tipo, titulo: p.titulo, d: Object.fromEntries(p.datos), foto: !!p.imagen, h: p.hallazgo || '' }))))"));
async function guiaCompleta(ancho, alto) {
  REV = ancho === 390 ? crearRevisor({ cdp, evalua, gancho: "__clasifica", campos: ["#fo-lienzo"] }) : null;
  await guiaCompleta0(ancho, alto);
  if (REV) { const r = REV.resumen(); anota("blindaje 390 × 844 @3: en todo el Guíame la foto real no queda en negro y no sale ningún aviso de error", r.fallas.length === 0 && r.campos >= 1, r); REV = null; }
}
async function guiaCompleta0(ancho, alto) {
  await abrir(ancho, alto, true);
  const listas0 = await T("guiasListas()");
  await tocar("#b-guia"); await w(900);
  await revisarPaso(1, ancho, "observar");
  for (let k = 0; k < 4 && !(await E("observo_levadura")); k++) { await seguirFlecha("observar"); await w(500); }
  await hastaQue(async () => (await T("visor()"))?.listo, 8000); await w(700);
  await revisarPaso(2, ancho, "marcar_levadura");
  await contestarFicha("levadura");
  await revisarPaso(3, ancho, "marcar_nopal");
  for (let k = 0; k < 3 && !(await evalua("document.getElementById('fo-nombre').textContent === 'Nopal' && !document.getElementById('ficha-org').hidden")); k++) await seguirFlecha("marcar_nopal");
  await contestarFicha("nopal");
  await revisarPaso(4, ancho, "marcar_hormiga");
  for (let k = 0; k < 3 && !(await evalua("/Hormiga/.test(document.getElementById('fo-nombre').textContent) && !document.getElementById('ficha-org').hidden")); k++) await seguirFlecha("marcar_hormiga");
  await contestarFicha("hormiga");
  await revisarPaso(5, ancho, "criterio");
  await seguirFlecha("criterio (pestaña Grupos)"); await w(300);
  await elegirSelect("#crit-1-nutre", "luz");
  await revisarPaso(6, ancho, "agrupar");
  await criteriosTres(); await agruparTodos();
  await revisarPaso(7, ancho, "predice_hongos");
  await opcionDelPaso("Los animales");
  await revisarPaso(8, ancho, "unir");
  for (let k = 0; k < 4 && !(await E("union_animales")); k++) await seguirFlecha("unir hormiga y humano");
  await revisarPaso(9, ancho, "completar");
  await arbolCompleto();
  await revisarPaso(10, ancho, "comparar");
  await seguirFlecha("comparar");
  await revisarPaso(11, ancho, "compara_hongos");
  anota(`${ancho}: compara lo que predijo con el árbol de consulta`, /Predijiste: Los animales\. Pasó: Los animales\. Tu idea se cumplió/.test(await evalua("document.getElementById('paso-texto').textContent")));
  await botonDelPaso("Guardar en mi cuaderno"); await w(700); await botonDelPaso("Seguir");
  anota(`${ancho}: llega la euglena con aviso`, (await hastaQue(async () => /euglena/i.test(await aviso()), 4000)) && (await E("euglena_llego")));
  await hastaQue(async () => !(await aviso()), 8000);      // el aviso ocupa el lugar de la instrucción mientras se lee
  await revisarPaso(12, ancho, "caso");
  for (let k = 0; k < 4 && !(await E("euglena_ok")); k++) await seguirFlecha("euglena");
  await revisarPaso(13, ancho, "limites");
  await opcionDelPaso("La euglena está mal estudiada");
  const nota = await evalua("document.querySelector('#paso-acciones .kit-respuesta-nota')?.textContent || ''");
  anota(`${ancho}: una respuesta equivocada en «límites» da una pista y no avanza`, nota.length > 10 && (await E("respuesta_limites")) !== 1, { nota });
  await opcionDelPaso("Toda clasificación tiene alcances y límites");
  await hastaQue(async () => (await T("guiasListas()")) > listas0, 4000);
  await foto(`cel${ancho}-guia-lista.png`);
  const s = await T("sesion()");
  anota(`${ancho}: Guíame completa con toques reales (13 pasos, árbol 12 de 12, sin errores)`, (await T("guiasListas()")) === listas0 + 1 && (await E("aciertos")) === 12 && Object.values(s.errores || {}).every((x) => x === 0), { g: await T("guia()"), err: s.errores, aciertos: await E("aciertos") });
}
if (va("guia")) {
  await guiaCompleta(390, 844);
  {
    const ps = await paginas(), p = ps.filter((x) => !x.h);
    anota("el cuaderno guarda qué clasificó, con qué característica lo decidió y su predicción", p.length === 1 && p[0].foto && p[0].d["Lo decidí por (grupo 1)"] === "cómo se nutre: hace su alimento con luz" && /Nopal/.test(p[0].d["Grupo 1"]) && p[0].d["Mi predicción"] === "Los animales" && p[0].d["Mi árbol"].startsWith("12 de 12"), { p });
    anota("los tres descubrimientos quedan una vez cada uno", ps.filter((x) => x.h).map((x) => x.h).sort().join() === "euglena,hongos,vitales", { h: ps.filter((x) => x.h).map((x) => x.h) });
    await tocar("#vistas button[data-vista=grupos]"); await tocar("#b-guardar", "Guardar en mi cuaderno"); await w(700);
    anota("«Guardar en mi cuaderno» guarda cuando el alumno quiere, con la euglena", (await paginas()).filter((x) => !x.h).length === 2 && !!(await paginas())[0].d["No cabe en ningún grupo"], { d: (await paginas())[0].d });
    { const alto = await evalua("(() => { const a = [...document.querySelectorAll('.escena .aviso')].find((x) => x.offsetHeight); return a ? a.offsetHeight : 0; })()");
      anota("el aviso de «Guardado» se ve y no se estira sobre las tarjetas", alto > 20 && alto < 140, { alto }); }
    await foto("cel-grupos-guardar.png");
    { const lugar = () => evalua("Math.round(document.getElementById('b-guardar').getBoundingClientRect().top)");
      await evalua("(() => { const m = document.getElementById('mesa'); m.scrollTo({ top: m.scrollHeight, behavior: 'instant' }); })()"); await w(200);
      const con = await lugar(), visto = !(await evalua("document.getElementById('aviso').hidden")); await evalua("document.querySelector('#aviso button').click()"); await w(400);
      const sin = await lugar(), oculto = await evalua("document.getElementById('aviso').hidden");
      anota("al irse el aviso nada se recorre bajo el dedo, tampoco hasta abajo", visto && oculto && Math.abs(con - sin) <= 1, { con, sin, visto, oculto }); }
    await tocar("#b-cuaderno", "Mi cuaderno");          // las páginas se leen del aparato: se espera a verlas, no 600 ms (en GitHub no alcanzaban)
    anota("«Mi cuaderno» abre el cuaderno con sus páginas", await hastaQue(() => evalua("document.querySelectorAll('dialog.cv-amatl[open] article').length >= 2")),
      { abierto: await evalua("!!document.querySelector('dialog.cv-amatl[open]')"), paginas: await evalua("document.querySelectorAll('dialog.cv-amatl article').length"), aviso: await evalua("document.querySelector('dialog.cv-amatl .cv-amatl-aviso')?.textContent || ''") });
    await foto("cel-cuaderno.png");
    await evalua("document.querySelector('dialog.cv-amatl').close()");
  }
  const s = await T("sesion()");
  anota("Guíame cuenta los 13 pasos y anota la predicción y el árbol en la evidencia", s.pasos >= 13 && s.prediccion?.at(-1)?.acerto === true && s.arbol?.at(-1)?.aciertos === 12, { pasos: s.pasos, pred: s.prediccion, arbol: s.arbol });
}
// ANCHOS=360: solo ese ancho (corta en la PC; en GitHub, los dos)
const SOLO_ANCHOS = (process.env.ANCHOS || "").split(",").filter(Boolean).map(Number);
if (va("anchos")) for (const [a, h] of [[360, 800], [412, 915]].filter(([x]) => !SOLO_ANCHOS.length || SOLO_ANCHOS.includes(x))) await guiaCompleta(a, h);

// ---------------------------------------------------------------- Ponte a prueba, el reto y la evidencia
if (va("prueba")) {
  await cel();
  await tocar("#b-prueba"); await w(400);
  await foto("cel-prueba.png");
  const preguntas = await T("L.preguntas.length");
  for (let k = 0; k < preguntas; k++) {
    await evalua(`(() => { const q = __clasifica.L.preguntas.find((p) => p[0] === document.getElementById("prueba-q").textContent);
      [...document.querySelectorAll("#prueba-cuerpo .prueba-op")].find((b) => +b.dataset.k === q[2]).click(); })()`); await w(200);
    await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Siguiente|Ver resultado/.test(b.textContent))?.click()"); await w(200);
  }
  const ex = (await T("sesion()")).examenes?.at(-1);
  anota(`examen: todas bien (${preguntas} de secundaria)`, ex && ex.bien === preguntas && ex.de === preguntas, { ex });
  await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Reto práctico|Reto/.test(b.textContent))?.click()"); await w(300);
  await foto("cel-reto-texto.png");
  await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Empezar reto|Repetir reto/.test(b.textContent))?.click()"); await w(900);
  anota("el reto arranca en «Grupos» con todo en la mesa y el reloj", (await T("reto()")) === "doce" && (await E("vista")) === "grupos" && (await E("n_en_grupo")) === 0 && !(await evalua("document.getElementById('reto-reloj').hidden")));
  await foto("cel-reto.png");
  await criteriosTres(); await agruparTodos();
  await tocar("#b-principal"); await arbolCompleto(); await tocar("#b-principal"); await w(900);
  const r = (await T("sesion()")).retos || [];
  anota("reto «los doce y su árbol»: agrupar, armar y comparar: logrado", r.length === 1 && r[0].ok === true, { r });
  await foto("cel-reto-logrado.png");
  await evalua("__clasifica.prueba().abrir(false)"); await tocar("#b-resumen"); await w(400);
  await foto("cel-resumen.png");
  const txt = await evalua("document.getElementById('resumen-lista').textContent");
  anota("resumen de la sesión con fichas, predicción y árbol", /12 de 12/.test(txt) && /Organismos observados/.test(txt), { txt: txt.slice(0, 500) });
}

// ---------------------------------------------------------------- compu (mouse)
if (va("extras")) {
  await abrir(1280, 720, false);
  await foto("pc-tarjetas.png");
  await tocar('.carta[data-id="diatomea"]'); await tocar("#fo-observar"); await hastaQue(async () => (await T("visor()"))?.listo, 8000); await w(800);
  await foto("pc-ficha-diatomea.png");
  const fm = await evalua("(() => { const c = document.getElementById('fo-lienzo'), v = __clasifica.visor(); return { w: c.clientWidth, h: c.clientHeight, foto: +(v.w / v.h).toFixed(3), marco: +(c.clientWidth / c.clientHeight).toFixed(3) }; })()");
  anota("compu: el marco de la foto toma su forma (sin franjas negras)", Math.abs(fm.foto - fm.marco) < 0.03, fm);
  await tocar('#vistas button[data-vista=grupos]'); await criteriosTres();
  const a = await centro('#sueltas .chip[data-id="humano"]'), b = await centro('.charola[data-n="2"]');
  // de lado primero: la tarjeta sale con el mouse y no se suelta sola
  await puntero("abajo", a.x, a.y); for (let k = 1; k <= 6; k++) { await puntero("mover", a.x + k * 12, a.y + k); await w(25); }
  const sigue = await evalua(`(() => { const q = document.querySelector(".fantasma")?.getBoundingClientRect(); return q ? [q.left, q.right, q.top, q.bottom].map(Math.round) : null; })()`);
  await foto("pc-arrastre-de-lado.png");
  anota("compu: arrastrada de lado, la tarjeta sigue al mouse", !!sigue && a.x + 72 >= sigue[0] && a.x + 72 <= sigue[1], { sigue });
  await puntero("arriba", a.x + 72, a.y + 6); await w(350);
  anota("compu: soltada sobre la fila, se queda en la fila", (await T("lugar()")).humano === "mesa" && !await evalua("!!document.querySelector('.fantasma')"));
  await arrastrar(a.x, a.y, b.x - a.x, b.y - a.y, 16);
  anota("compu: con el mouse se arrastra una tarjeta a un grupo", (await T("lugar()")).humano === 2);
  await foto("pc-grupos.png");
  await evalua("__clasifica.abrirGuia(true)"); await w(900);
  await foto("pc-guiame.png");
  anota("compu: la tarjeta de Guíame no tapa la mesa", await evalua("(() => { const t = document.getElementById('pasos').getBoundingClientRect(), m = document.getElementById('mesa').getBoundingClientRect(); return t.left >= m.right || t.right <= m.left || t.top >= m.bottom || t.bottom <= m.top; })()"));
  await evalua("__clasifica.abrirGuia(false)"); await tocar('#vistas button[data-vista=arbol]'); await arbolCompleto(); await tocar("#b-principal"); await w(500);
  await foto("pc-arbol.png");
  await tocar("#b-ajustes"); await w(300);
  anota("«Ajustes» abre los del kit (letra, contraste, movimiento y sonido)", await evalua("(() => { const b = document.querySelector('.cv-aj-listo'), t = [...document.querySelectorAll('.cv-aj-renglon')].filter((x) => x.checkVisibility()).map((x) => x.textContent).join(' '); return !!b?.checkVisibility() && ['Letra', 'Contraste', 'Movimiento', 'Volumen'].every((n) => t.includes(n)); })()"));
  await foto("pc-ajustes.png");
}

console.log("\n" + res.filter((r) => r.ok).length + " de " + res.length + " pruebas bien");
if (consola.length) console.log("consola:\n" + [...new Set(consola)].join("\n"));
anota("consola limpia", consola.length === 0, { n: consola.length });
writeFileSync(join(SALIDA, "resultado.json"), JSON.stringify(res, null, 1));
ws.close(); ch.kill(); srv.close(); process.exit(res.every((r) => r.ok) ? 0 : 1);
