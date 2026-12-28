// captura-vacunas.mjs — Prueba «Las vacunas» (bio-9) en Chrome sin ventana (CDP, sin dependencias; Node ≥ 22), como
// captura-clasifica.mjs: celular vertical 360 × 800, 390 × 844 y 412 × 915 con DPR 3 (táctil) y compu (1280 × 720, mouse).
//     node plantilla/modelos/vacunas/fuentes/captura-vacunas.mjs [carpeta de salida]
//     (por defecto %TEMP%\carril-C\vacunas-capturas; al repo van en webp a la mitad: fuentes/capturas-pagina/)
// env: PUERTO (8003, carril C) · SOLO=grupo[,grupo]: arranque | agentes | brote | balanza | guia | prueba | extras
// Revisa: arranque sin errores, las tarjetas de bacteria y virus, la foto real del yogur con zoom y el virus que no
// aparece, el brote con predicción (barra con el dedo, soltar, tabla), cada error con su consecuencia y su conteo, la
// balanza de decisión, la conclusión que no se guarda, Guíame completa con toques reales en los tres anchos con el
// revisor del blindaje, Ponte a prueba, el reto y la evidencia.
import "../../kit-instrumentos/fuentes/armado-al-dia.mjs";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, mkdtempSync, readFile, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { COPIAS } from "./copiar-a-la-pagina.mjs";
import { crearRevisor } from "../../kit-instrumentos/fuentes/blindaje.mjs";
import { correr } from "../../../interactivos/vacunas/brote.js";
import { abrirChrome } from "../../kit-instrumentos/fuentes/chrome-temporal.mjs";
import { rutaServida } from "../../kit-instrumentos/fuentes/ruta-servida.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url));
const PAGINA = join(AQUI, "..", "..", "..", "interactivos", "vacunas");
const SITIO = join(PAGINA, "..", "..");      // plantilla/: la página usa ../../interfaz/
const PUERTO = +(process.env.PUERTO || 8003);
const SALIDA = process.argv[2] || join(tmpdir(), "carril-C", "vacunas-capturas");
const SOLO = (process.env.SOLO || "").split(",").filter(Boolean);
const va = (g) => !SOLO.length || SOLO.includes(g);
mkdirSync(SALIDA, { recursive: true });
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".svg": "image/svg+xml", ".glb": "model/gltf-binary", ".png": "image/png", ".jpg": "image/jpeg", ".json": "application/json", ".woff2": "font/woff2", ".mp3": "audio/mpeg" };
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
await cdp("Page.addScriptToEvaluateOnNewDocument", { source: "try { localStorage.clear(); } catch {}" });

let MOVIL = true, VP = { w: 390, h: 844 };
async function foto(archivo) {
  const r = await cdp("Page.captureScreenshot", { format: "webp", quality: 82, clip: { x: 0, y: 0, width: VP.w, height: VP.h, scale: 0.5 } });
  writeFileSync(join(SALIDA, archivo.replace(/\.png$/, ".webp")), Buffer.from(r.result.data, "base64"));
  console.log("captura", archivo.replace(/\.png$/, ".webp"));
}
const T = (expr) => evalua(`JSON.stringify(__vacunas.${expr})`).then((t) => (t === undefined ? undefined : JSON.parse(t)));
const E = (campo) => T(`E.${campo}`);
async function hastaQue(cond, ms = 15000) { for (let t = 0; t < ms; t += 100) { if (await cond()) return true; await w(100); } return false; }
async function abrir(ancho, alto, movil, consulta = "?captura=1", dpr = 3) {
  MOVIL = movil; VP = { w: ancho, h: alto };
  await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: movil ? dpr : 1, mobile: movil });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil, maxTouchPoints: movil ? 5 : 1 });
  await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/interactivos/vacunas/index.html${consulta}` });
  await hastaQue(() => evalua("!!window.__vacunas && !!document.getElementById('empezar')").catch(() => false), 20000);
  if (consulta.includes("captura")) {
    await evalua("document.getElementById('empezar').click()");
    await hastaQue(() => evalua("__vacunas.listo()").catch(() => false), 20000);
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
async function centro(sel) {
  // quieto: ni la mesa se desplaza ni la tarjeta de Guíame cambia de alto (su texto cambia con lo que sigue)
  for (let k = 0, a = ""; k < 20; k++) { const t = await evalua("document.getElementById('mesa').scrollTop + ',' + Math.round(document.getElementById('mesa').getBoundingClientRect().top) + ',' + Math.round(document.getElementById('pasos').getBoundingClientRect().bottom)"); if (t === a) break; a = t; await w(120); }
  return JSON.parse(await evalua(`JSON.stringify((() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e || !e.getClientRects().length) return null;
    const enMesa = document.getElementById("mesa").contains(e); let r = e.getBoundingClientRect();
    // lo que vive fuera de la mesa (el menú «+») se mide contra la pantalla: con scrollIntoView se movía la página bajo el dedo
    const m = enMesa ? document.getElementById("mesa").getBoundingClientRect() : { top: -4, bottom: innerHeight + 4 };
    const fijo = document.querySelector(".patio-marco"), f = fijo?.getBoundingClientRect(), tapado = enMesa && f?.height && !fijo.contains(e) && r.left < f.right && r.right > f.left && r.top < f.bottom && r.bottom > f.top;
    if (tapado || r.top < m.top + 4 || r.bottom > m.bottom - 4 || r.left < 0 || r.right > innerWidth) { e.scrollIntoView({ block: "center", inline: "center", behavior: "instant" }); r = e.getBoundingClientRect(); }
    const arriba = enMesa ? Math.max(r.top, m.top) : r.top, abajo = enMesa ? Math.min(r.bottom, m.bottom) : r.bottom;
    return { x: r.left + r.width / 2, y: arriba + Math.min((abajo - arriba) / 2, 22), l: r.left, w: r.width }; })())`));
}
// antes de tocar, que bajo el dedo esté de verdad lo que se busca (la mesa puede desplazarse sola para mostrar lo que señala
// la flecha; un toque a destiempo caía en la barra de vacunados, que está justo arriba de las predicciones)
async function tocar(sel, nombre = sel) {
  if (sel !== "#mas > summary" && await evalua(`!!document.querySelector(${JSON.stringify(sel)})?.closest("#mas:not([open])")`)) await tocar("#mas > summary", "Más");      // lo de menos uso vive en «Más»
  for (let k = 0; k < 4; k++) {
    const p = await centro(sel); if (!p) { anota(`${nombre}: se encuentra en pantalla`, false); return false; }
    await w(150);
    if (!(await evalua(`!!document.elementFromPoint(${p.x}, ${p.y})?.closest(${JSON.stringify(sel)})`))) continue;
    await toque(p.x, p.y); await w(200); return true;
  }
  anota(`${nombre}: queda quieto bajo el dedo para tocarlo`, false); return false;
}
// la barra de vacunados con el dedo: se arrastra el pulgar hasta el valor (como el alumno)
async function vacunar(v) {
  const p = await centro("#vac"); if (!p) { anota("barra de vacunados en pantalla", false); return; }
  const actual = await E("vacunados_pct"), pulgar = 16;
  const xDe = (q) => p.l + pulgar / 2 + (p.w - pulgar) * (q / 100);
  await arrastrar(xDe(actual), p.y, xDe(v) - xDe(actual), 0, 10); await w(200);
  if ((await E("vacunados_pct")) !== v) { await toque(xDe(v), p.y); await w(200); }
}
async function escribirEn(sel, texto) { await tocar(sel); await cdp("Input.insertText", { text: texto }); await w(300); }
async function brote(pred) {
  await tocar(`#predecir .boton[data-pred=${pred}]`);
  await tocar("#b-soltar");
  await hastaQue(async () => !(await E("corriendo")) && (await E("corridas")) > 0, 30000); await w(300);
}
const real = (v) => correr(v, 1);
const predDe = (pct) => (pct <= 20 ? "pocos" : pct <= 65 ? "mitad" : "casi_todos");
// (la portada se rehace con fuentes/portada.py)
// la copia de los datos en la página tiene que ser idéntica (el servidor no ve datos-instrumentos)
for (const [de, a] of COPIAS) anota(`copia idéntica: ${a}`, readFileSync(de).equals(readFileSync(join(PAGINA, a))));

// interfaz 1.0: una instrucción por pantalla, un solo acento y todo lo que se toca mide 44 px o más
const unaCosa = async (nombre) => {
  const v = JSON.parse(await evalua(`JSON.stringify((() => {
    const ve = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== "hidden"; };
    return { dice: document.getElementById("haz").textContent, acentos: [...document.querySelectorAll("#escena .principal")].filter(ve).length,
      chicos: [...document.querySelectorAll("#escena button, #escena summary, #escena select")].filter(ve).filter((e) => { const r = e.getBoundingClientRect(); return r.height < 43.5 || r.width < 43.5; }).map((e) => e.id || e.className),
      ancho: document.documentElement.scrollWidth <= innerWidth && document.getElementById("mesa").scrollWidth <= document.getElementById("mesa").clientWidth }; })())`));
  anota(`${nombre}: una instrucción corta, a lo más un acento, botones de 44 px y nada de lado`, v.dice.length > 5 && v.dice.length <= 50 && v.acentos <= 1 && !v.chicos.length && v.ancho, v);
};

// ---------------------------------------------------------------- arranque
if (va("arranque")) {
  await abrir(390, 844, true, "");
  await foto("cel-portada.png");
  anota("la portada carga sin la actividad (página ligera)", await evalua("!document.getElementById('portada').hidden && document.getElementById('escena').hidden"));
  await tocar("#empezar"); await hastaQue(() => evalua("__vacunas.listo()"), 20000); await w(900);
  anota("abre con su misterio, y el recorrido no se encima", await evalua("!!document.querySelector('dialog#misterio[open]') && !document.getElementById('bienvenida')"));
  anota("Tlamatini entiende todo lo declarado", (await T("tlamatini()")).sinEntender.length + (await T("tlamatini()")).faltan.length === 0);
  await foto("cel-misterio.png");
  await tocar("#misterio button[value=explorar]"); await w(400);
  anota("por su cuenta entra directo, sin recorrido", await evalua("!document.getElementById('bienvenida') && !document.getElementById('misterio')"));
  await cel();
  await foto("cel-agentes.png"); await unaCosa("¿Quién?");
  for (const v of ["brote", "balanza"]) { await tocar(`#vistas button[data-vista=${v}]`); await w(400); await unaCosa(v); }
  await tocar("#vistas button[data-vista=agentes]");
  anota("arranca en «Agentes» con las dos tarjetas", (await E("vista")) === "agentes" && (await evalua("document.querySelectorAll('.agente').length")) === 2);
}

// ---------------------------------------------------------------- agentes y microscopio
if (va("agentes")) {
  await cel();
  await tocar("#f-bacteria"); await w(300);
  anota("la tarjeta de la bacteria muestra tamaño, estructura, reproducción y cómo se combate", (await E("vio_bacteria_ficha")) && /µm/.test(await evalua("document.getElementById('ficha-agente').textContent")));
  await foto("cel-ficha-bacteria.png");
  await tocar("#f-virus"); await w(300);
  anota("la del virus: no es célula, solo se multiplica dentro de una", (await E("vio_virus_ficha")) && /No es una célula/.test(await evalua("document.getElementById('ficha-agente').textContent")));
  await tocar("#b-ver-bacteria"); await w(600);
  anota("«Laminilla de yogur» abre el microscopio 3D real (el de A) con esa laminilla", (await evalua("!document.getElementById('micro-capa').hidden")) && /m=yogur/.test(await evalua("document.getElementById('micro-marco').src")));
  await tocar("#micro-volver"); await w(400);
  anota("volver sin haber enfocado: avisa y no cuenta como visto", !(await E("vio_bacteria")) && /Aún no viste/.test(await aviso()), { aviso: await aviso() });
  await tocar("#b-ver-bacteria");
  anota("con luz, ocular y enfocado a 400× (objetivo de 40×) se ven las bacterias", await usarMicro(2) && (await E("vio_bacteria")), { m: await T("micro()") });
  await foto("cel-micro-bacteria-3d.png");
  await tocar("#micro-volver");
  await hastaQue(async () => (await T("visor()"))?.listo, 10000); await w(800);
  anota("al volver, la foto real del yogur a 1000× se abre con zoom", (await T("visor()"))?.listo === true);
  await foto("cel-micro-bacteria.png");
  await tocar("#b-ver-virus");
  anota("«Muestra de saliva» abre el microscopio con la laminilla de mejilla", /m=mejilla/.test(await evalua("document.getElementById('micro-marco').src")));
  await usarMicro(2);
  await foto("cel-micro-virus-3d.png");
  await tocar("#micro-volver"); await w(500);
  anota("error «virus_microscopio»: el virus no aparece por más que se enfoque a 400×, con su consecuencia (y no cuenta)", (await E("intento_virus")) && (await errores("virus_microscopio")) === 0 && (await evalua("!document.getElementById('electronico').hidden")), { aviso: await aviso() });
  await foto("cel-micro-virus.png");
  await tocar("#b-electronico"); await w(1200);
  anota("«Verlo con microscopio electrónico»: fotos reales en blanco y negro con su crédito (CDC) y enlace", (await E("vio_electronico")) && await evalua("(() => { const f = [...document.querySelectorAll('#electronico-fotos figure')]; return f.length >= 1 && f.every((x) => x.querySelector('img').naturalWidth > 0 && /CDC/.test(x.textContent) && /phil\\.cdc\\.gov/.test(x.querySelector('a').href)); })()"));
  await foto("cel-micro-electronico.png");
}

// ---------------------------------------------------------------- el brote
if (va("brote")) {
  await cel();
  await tocar('#vistas button[data-vista=brote]'); await w(500);
  anota("«Modelo simplificado: no es una predicción real» en pantalla", await evalua("(() => { const p = document.querySelector('.modelo-aviso'), r = p.getBoundingClientRect(); return r.height > 0 && /no es una predicción real/.test(p.textContent); })()"));
  anota("sin predicción no se puede soltar", await evalua("document.getElementById('b-soltar').disabled"));
  await foto("cel-brote.png");
  const r0 = real(0);
  await brote("casi_todos");
  const c = (await T("corridas()"))[0];
  anota("sin vacunas el brote alcanza a casi todo el patio (igual que el modelo en node)", c.pct === r0.pct && c.pct > 80 && c.acerto === true, { c, r0 });
  await foto("cel-brote-0.png");
  await tocar("#b-antibiotico"); await w(400);
  anota("error «antibiotico_virus»: no cambia nada, con su consecuencia", (await errores("antibiotico_virus")) === 1 && /No cambia nada/.test(await aviso()));
  await vacunar(90);
  anota("la barra de vacunados se mueve con el dedo (de 10 en 10) y su número la sigue", (await E("vacunados_pct")) === 90 && (await evalua("document.getElementById('vac-txt').textContent")) === "90 %", { v: await E("vacunados_pct") });
  await brote("pocos");
  const c2 = (await T("corridas()"))[1], r90 = real(90);
  anota("con 90 % el brote se apaga (≤ 10 %) y queda en la tabla", c2.pct === r90.pct && (await E("detuvo")) && (await evalua("document.querySelectorAll('#corridas tbody tr').length")) === 2, { c2, r90 });
  await foto("cel-brote-90.png"); await unaCosa("el brote detenido");
  anota("fuera de Guíame aparece la pregunta del contraste", await evalua("!document.getElementById('por-que').hidden"));
  await tocar("#por-que .kit-respuesta-ops button:nth-child(2)");
  anota("respuesta equivocada (los bebés son más fuertes): pista y no avanza", !(await E("contraste_ok")) && /más frágiles/.test(await evalua("document.querySelector('#por-que .kit-respuesta-nota').textContent")));
  await tocar("#por-que .kit-respuesta-ops button:nth-child(1)");
  anota("la buena: contraste anotado y la pregunta se va", (await E("contraste_ok")) && (await evalua("document.getElementById('por-que').hidden")));
  anota("«baja_vacunacion» no cuenta mientras no se baje la vacunación", (await errores("baja_vacunacion")) === 0);
  await vacunar(30); await brote(predDe(real(30).pct));
  anota("error «baja_vacunacion»: al bajarla, el brote alcanza a los bebés y quedan marcados", (await errores("baja_vacunacion")) === 1 && /bebés/.test(await aviso()), { aviso: await aviso(), r30: real(30) });
  await foto("cel-brote-bebes.png");
}

// ---------------------------------------------------------------- la balanza de decisión
if (va("balanza")) {
  await cel();
  await tocar('#vistas button[data-vista=balanza]'); await w(400);
  await foto("cel-balanza.png");
  anota("8 tarjetas, cada una con su fuente ya comprobada, y en pantalla una a la vez", (await evalua("__vacunas.L.datos.tarjetas_balanza.filter((x) => /^(Secretaría de Salud|OMS|OPS|MedlinePlus)/.test(x.fuente) && !x.verificar).length")) === 8 && (await evalua("document.querySelectorAll('.tarjeta').length === 1 && /Fuente: /.test(document.querySelector('.tarjeta small').textContent)")));
  const id1 = await evalua("document.querySelector('.tarjeta').dataset.id"), lado1 = await T(`ladoDe(${JSON.stringify(id1)})`);
  await tocar(lado1 === "beneficio" ? "#p-riesgo" : "#p-beneficio");
  anota("error «tarjeta_lado»: la tarjeta se queda para leerla otra vez, con su consecuencia", (await errores("tarjeta_lado")) === 1 && (await evalua(`!!document.querySelector('.tarjeta[data-id="${id1}"]')`)));
  for (let k = 0; k < 8; k++) {
    const t = await evalua("document.querySelector('.tarjeta')?.dataset.id"); if (!t || t === "fin") break;
    await tocar(`#p-${await T(`ladoDe(${JSON.stringify(t)})`)}`);
  }
  anota("las 8 tarjetas en su platillo; la balanza se inclina al lado más cargado", (await E("tarjetas_bien")) === 8 && /rotate\(-/.test(await evalua("document.getElementById('bz-brazo').getAttribute('transform')")));
  await foto("cel-balanza-llena.png"); await unaCosa("la balanza llena");
  await escribirEn("#conclusion", "Vale la pena: protege a muchos y los riesgos son leves y raros.");
  await tocar("#b-concluir");
  const s = await T("sesion()");
  anota("la conclusión se anota sin guardar el texto", (await E("concluyo")) && !JSON.stringify(s).includes("Vale la pena") && s.conclusion?.[0]?.caracteres > 20);
}

// ---------------------------------------------------------------- Guíame completa con la mano, en los tres anchos @3
let REV = null;
async function revisarPaso(n, ancho, idp) {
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
  if (REV) await REV.revisar(`paso ${n}`);
}
// 10 dic (estándar §3): un paso, una acción. El texto del paso pide justo lo que señala la flecha
const textoPide = [];
async function revisarTexto(b) {
  const t = (await evalua("document.getElementById('paso-texto').textContent")) || "";
  const pide = b.tipo === "pestana" ? /pestaña/ : b.tipo === "platillos" ? /beneficio o un riesgo/ : b.id === "vac" ? /Vacunados/ : ["pocos", "mitad", "casi_todos"].includes(b.id) ? /predicción/ : b.id === "b-soltar" ? /Soltar el brote/
    : b.id === "conclusion" ? /Escribe/ : b.id === "b-concluir" ? /Anotar mi conclusión/ : null;
  if (!pide) return;
  const ok = pide.test(t) && (t.match(/ y (toca|suelta|predice|sube)/g) || []).length === 0;
  textoPide.push(ok);
  if (!ok) anota(`Guíame: el texto pide lo que señala la flecha (${b.id})`, false, { t });
}
// el microscopio incrustado (página de A): se deja con luz, por el ocular y enfocado con el objetivo k (1 = 10×, 2 = 40×)
// escribiendo su estado; los toques sobre el microscopio los prueba la suite de A (captura-demo). Devuelve si vacunas lo notó
async function usarMicro(k) {
  const dentro = (x) => evalua(`(() => { try { const w = document.getElementById("micro-marco").contentWindow, d = w.__demo; if (!d) return null; ${x} } catch (e) { return "error: " + e.message; } })()`);
  await hastaQue(async () => (await dentro("return !!d.E.laminilla;")) === true, 25000);
  await dentro(`d.E.luz = true; d.E.rev = ${k}; d.E.platina = 0; d.E.micro = 0; if (d.E.modo !== "ocular") d.abrirOcular(); d.cambio(); return true;`);
  const ok = await hastaQue(async () => (await T("micro()"))?.logrado === true, 8000);
  await w(900);
  return !!ok;
}
async function seguirFlecha(nombre) {
  const b = await T("blanco()");
  if (!b) { anota(`flecha de «${nombre}»: señala algo`, false); return false; }
  await revisarTexto(b);
  const p = await centro(".guiado");
  await toque(p?.x ?? b.x, p?.y ?? b.y); await w(250);
  return true;
}
async function opcionDelPaso(texto) {
  const k = await evalua(`[...document.querySelectorAll("#paso-acciones .kit-respuesta-ops button")].findIndex((b) => b.textContent.trim() === ${JSON.stringify(texto)})`);
  if (k < 0) { anota(`opción «${texto}» en la tarjeta de Guíame`, false); return; }
  const p = await evalua(`(() => { const r = document.querySelectorAll("#paso-acciones .kit-respuesta-ops button")[${k}].getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
  await toque(p.x, p.y); await w(400);
}
// sigue la flecha del brote: si señala la barra, la sube 10 (o a 50); si señala una predicción, predice según el modelo
async function pasoBrote(meta) {
  for (let k = 0; k < 14; k++) {
    if (await meta()) return;
    const b = await T("blanco()"); if (!b) { await w(300); continue; }
    await revisarTexto(b);
    if (b.id === "vac") { const v = await E("vacunados_pct"), id = (await T("guia()")).id; await vacunar(id === "vacunar" ? Math.max(50, v + 10) : v + 10); continue; }
    if (["pocos", "mitad", "casi_todos"].includes(b.id)) { await tocar(`#predecir .boton[data-pred=${predDe(real(await E("vacunados_pct")).pct)}]`); continue; }
    if (b.id === "b-soltar") { await tocar("#b-soltar"); await hastaQue(async () => !(await E("corriendo")), 30000); await w(300); continue; }
    await seguirFlecha(b.id);
  }
}
async function botonDelPaso(texto) {
  const p = JSON.parse(await evalua(`JSON.stringify((() => { const b = [...document.querySelectorAll("#paso-acciones button")].find((x) => x.textContent.trim() === ${JSON.stringify(texto)}); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })())`));
  if (!p) { anota(`botón «${texto}» en la tarjeta de Guíame`, false); return; }
  await toque(p.x, p.y);
}
const paginas = async () => JSON.parse(await evalua("__vacunas.paginas().then((ps) => JSON.stringify(ps.map((p) => ({ tipo: p.tipo, d: Object.fromEntries(p.datos), foto: !!p.imagen, h: p.hallazgo || '' }))))"));
async function guiaCompleta(ancho, alto) {
  REV = crearRevisor({ cdp, evalua, gancho: "__vacunas", campos: ["#micro-lienzo", "#patio"] });
  await abrir(ancho, alto, true);
  const listas0 = await T("guiasListas()");
  await tocar("#b-guia"); await w(900);
  await revisarPaso(1, ancho, "bacteria"); await seguirFlecha("bacteria");
  await revisarPaso(2, ancho, "virus"); await seguirFlecha("virus");
  await revisarPaso(3, ancho, "ver_bacteria"); await seguirFlecha("ver_bacteria");
  await usarMicro(2); await tocar("#micro-volver");
  await hastaQue(async () => (await T("visor()"))?.listo, 10000); await w(700);
  await revisarPaso(4, ancho, "ver_virus"); await seguirFlecha("ver_virus");
  await usarMicro(2); await tocar("#micro-volver"); await w(500);
  await revisarPaso(5, ancho, "electronico"); await seguirFlecha("electronico");
  await revisarPaso(6, ancho, "hipotesis"); await opcionDelPaso("Cada enfermo contagia a varios");
  await revisarPaso(7, ancho, "predice_nadie"); await opcionDelPaso("Como la mitad");
  anota(`${ancho}: la predicción de Tlamatini es la de la corrida (no se pregunta dos veces)`, (await E("prediccion")) === "mitad" && await evalua("[...document.querySelectorAll('#predecir .boton')].every((b) => b.disabled) && !document.getElementById('b-soltar').disabled"));
  await revisarPaso(8, ancho, "soltar");
  await evalua("window.__vlog = []; document.getElementById('vac').addEventListener('input', (e) => __vlog.push(e.target.value + ' ' + __vacunas.guia().id + ' ' + Math.round(performance.now())), true); window.__vlog2 = []; document.addEventListener('pointerdown', (e) => __vlog2.push(Math.round(e.clientX) + ',' + Math.round(e.clientY) + ' ' + (e.target.id || e.target.className) + ' ' + Math.round(performance.now())), true); 1");
  await pasoBrote(async () => (await E("corridas")) >= 1);
  anota(`${ancho}: la primera corrida sale con nadie vacunado (la mesa no se mueve bajo el dedo)`, (await E("vacunados_pct")) === 0, { v: await E("vacunados_pct"), log: await evalua("__vlog"), toques: await evalua("__vlog2") });          // primera corrida, con nadie vacunado
  await revisarPaso(9, ancho, "compara_nadie");
  anota(`${ancho}: compara lo que predijo con lo que pasó en el patio`, /Predijiste: Como la mitad\. Pasó: Casi todos\. No era lo que esperabas/.test(await evalua("document.getElementById('paso-texto').textContent")) && !/Predijiste/.test(await aviso()));
  { const antes = (await paginas()).filter((x) => !x.h).length;
    await botonDelPaso("Guardar en mi cuaderno"); await w(700);
    const ps = await paginas(), p = ps.filter((x) => !x.h);
    anota(`${ancho}: el cuaderno guarda la predicción, lo que pasó y la corrida, con el patio`, p.length === antes + 1 && p[0].foto && p[0].d["Mi predicción"] === "Como la mitad" && p[0].d["Lo que pasó"] === "Casi todos" && /^se enfermó \d+ %/.test(p[0].d["Corrida 1: 0 % vacunados"]), { p: p[0] }); }
  await botonDelPaso("Seguir");
  await revisarPaso(10, ancho, "vacunar");
  await pasoBrote(async () => (await E("max_vac_corrida")) >= 50);
  await revisarPaso(11, ancho, "detener");
  await pasoBrote(async () => E("detuvo"));
  await revisarPaso(12, ancho, "contrastar"); await opcionDelPaso("El virus no encontró a quién pasar");
  await revisarPaso(13, ancho, "balanza");
  if ((await E("vista")) !== "balanza") await seguirFlecha("balanza");
  for (let k = 0; k < 10 && (await E("tarjetas_bien")) < 8; k++) {      // la flecha señala los dos platillos: el alumno decide cuál
    await revisarTexto(await T("blanco()"));
    await tocar(`#p-${await T(`ladoDe(${JSON.stringify(await evalua("document.querySelector('.tarjeta').dataset.id"))})`)}`);
  }
  await revisarPaso(14, ancho, "concluir");
  await seguirFlecha("concluir"); await cdp("Input.insertText", { text: "Vacunarse protege a los demás y los riesgos son leves." }); await w(300);
  await seguirFlecha("concluir");
  await hastaQue(async () => (await T("guiasListas()")) > listas0, 5000);
  await foto(`cel${ancho}-guia-lista.png`);
  anota(`${ancho}: Guíame: en cada acción el texto pide justo lo que señala la flecha`, textoPide.length >= 15 && textoPide.every(Boolean), { revisados: textoPide.length });
  textoPide.length = 0;
  const s = await T("sesion()");
  anota(`${ancho}: Guíame completa con toques reales (14 pasos, brote detenido, 8 tarjetas, sin errores contados)`, (await T("guiasListas()")) === listas0 + 1 && (await E("detuvo")) && (await E("tarjetas_bien")) === 8 && Object.values(s.errores || {}).every((x) => x === 0), { g: await T("guia()"), err: s.errores, corridas: await T("corridas()") });
  {
    const ps = await paginas();
    anota(`${ancho}: los tres descubrimientos, una vez cada uno; ni la hipótesis ni la conclusión se guardan`, ps.filter((x) => x.h).map((x) => x.h).sort().join() === "bebes,detenido,virus" && !/contagia a varios|Vacunarse protege/.test(JSON.stringify(ps)), { h: ps.filter((x) => x.h).map((x) => x.h) });
    await tocar("#vistas button[data-vista=brote]"); await tocar("#b-guardar"); await w(700);
    anota(`${ancho}: «Guardar en mi cuaderno» guarda todas las corridas`, Object.keys((await paginas())[0].d).filter((k) => /^Corrida/.test(k)).length === (await E("corridas")));
    { const alto = await evalua("document.getElementById('aviso').offsetHeight"), dice = await evalua("document.getElementById('aviso-texto').textContent");
      anota(`${ancho}: el aviso de «Guardado» se ve y no se estira`, alto > 20 && alto < 200 && dice === "Guardado en tu cuaderno.", { alto, dice }); }
    await foto(`cel${ancho}-brote-guardar.png`);
    await tocar("#b-cuaderno"); await w(600);
    anota(`${ancho}: «Mi cuaderno» abre el cuaderno`, await evalua("document.querySelectorAll('dialog.cv-amatl[open] article').length >= 2"));
    await foto(`cel${ancho}-cuaderno.png`);
    await evalua("document.querySelector('dialog.cv-amatl').close()");
  }
  const r = REV.resumen(); anota(`blindaje ${ancho} × ${alto} @3: en todo el Guíame la foto y el patio no quedan en negro y no sale ningún aviso de error`, r.fallas.length === 0 && r.campos >= 1, r); REV = null;
}
// ANCHOS=390 o ANCHOS=360,390: solo esos anchos (corta en la PC; en GitHub, los tres)
const SOLO_ANCHOS = (process.env.ANCHOS || "").split(",").filter(Boolean).map(Number);
if (va("guia")) for (const [a, h] of [[360, 800], [390, 844], [412, 915]].filter(([x]) => !SOLO_ANCHOS.length || SOLO_ANCHOS.includes(x))) await guiaCompleta(a, h);

// ---------------------------------------------------------------- Ponte a prueba, el reto y la evidencia
if (va("prueba")) {
  await cel();
  await tocar("#b-prueba"); await w(400);
  await foto("cel-prueba.png");
  const preguntas = await T("L.preguntas.length");
  for (let k = 0; k < preguntas; k++) {
    await evalua(`(() => { const q = __vacunas.L.preguntas.find((p) => p[0] === document.getElementById("prueba-q").textContent);
      [...document.querySelectorAll("#prueba-cuerpo .prueba-op")].find((b) => +b.dataset.k === q[2]).click(); })()`); await w(200);
    await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Siguiente|Ver resultado/.test(b.textContent))?.click()"); await w(200);
  }
  const ex = (await T("sesion()")).examenes?.at(-1);
  anota(`examen: todas bien (${preguntas} de secundaria)`, ex && ex.bien === preguntas && ex.de === preguntas, { ex });
  await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Reto práctico|Reto/.test(b.textContent))?.click()"); await w(300);
  await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Empezar reto|Repetir reto/.test(b.textContent))?.click()"); await w(900);
  anota("el reto arranca en «Brote» sin corridas y con el reloj", (await T("reto()")) === "menos_corridas" && (await E("vista")) === "brote" && (await E("corridas")) === 0 && !(await evalua("document.getElementById('reto-reloj').hidden")));
  await foto("cel-reto.png");
  await vacunar(70); await brote(predDe(real(70).pct));
  await vacunar(90); await brote(predDe(real(90).pct));
  await tocar("#por-que .kit-respuesta-ops button:nth-child(1)"); await w(900);
  const r = (await T("sesion()")).retos || [];
  anota("reto «el menor número de corridas»: detenido en 2 corridas y explicado: logrado", r.length === 1 && r[0].ok === true, { r });
  await foto("cel-reto-logrado.png");
  await evalua("__vacunas.prueba().abrir(false)"); await tocar("#b-resumen"); await w(400);
  await foto("cel-resumen.png");
  const txt = await evalua("document.getElementById('resumen-lista').textContent");
  anota("resumen con corridas, predicciones y la corrida que detuvo el brote", /Brotes soltados/.test(txt) && /Corridas hasta detener el brote2 \(con 90/.test(txt.replace(/\s+/g, " ").replace(/brote /, "brote")), { txt: txt.slice(0, 500) });
}

// ---------------------------------------------------------------- compu (mouse)
if (va("extras")) {
  await abrir(1280, 720, false);
  await foto("pc-agentes.png");
  await tocar('#vistas button[data-vista=brote]'); await w(500);
  await vacunar(50);
  anota("compu: la barra de vacunados se mueve con el mouse", (await E("vacunados_pct")) === 50, { v: await E("vacunados_pct") });
  await brote("mitad");
  await foto("pc-brote.png");
  await evalua("__vacunas.abrirGuia(true)"); await w(900);
  await foto("pc-guiame.png");
  anota("compu: la tarjeta de Guíame no tapa la mesa", await evalua("(() => { const t = document.getElementById('pasos').getBoundingClientRect(), m = document.getElementById('mesa').getBoundingClientRect(); return t.left >= m.right || t.right <= m.left || t.top >= m.bottom || t.bottom <= m.top; })()"));
  await tocar("#b-ajustes"); await w(300);
  anota("«Ajustes» abre los del kit (letra, contraste, movimiento y sonido)", await evalua("(() => { const b = document.querySelector('.cv-aj-listo'), t = [...document.querySelectorAll('.cv-aj-renglon')].filter((x) => x.checkVisibility()).map((x) => x.textContent).join(' '); return !!b?.checkVisibility() && ['Letra', 'Contraste', 'Movimiento', 'Volumen'].every((n) => t.includes(n)); })()"));
  await foto("pc-ajustes.png");
}

console.log("\n" + res.filter((r) => r.ok).length + " de " + res.length + " pruebas bien");
if (consola.length) console.log("consola:\n" + [...new Set(consola)].join("\n"));
anota("consola limpia", consola.length === 0, { n: consola.length });
writeFileSync(join(SALIDA, "resultado.json"), JSON.stringify(res, null, 1));
ws.close(); ch.kill(); srv.close(); process.exit(res.every((r) => r.ok) ? 0 : 1);
