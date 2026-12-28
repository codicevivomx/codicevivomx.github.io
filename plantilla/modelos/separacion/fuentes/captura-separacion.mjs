// captura-separacion.mjs — Prueba la página «Separación de mezclas» (qui-3) en Chrome sin ventana (CDP, sin dependencias; Node ≥ 22),
// como captura-mechero.mjs: celular vertical (412 × 915, táctil) y compu (1280 × 720); Guíame a 360/390/412 con DPR 3.
//     node plantilla/modelos/separacion/fuentes/captura-separacion.mjs [carpeta de salida]
//     (por defecto %TEMP%\carril-C\separacion-capturas)
// env: PUERTO (8023, carril C) · CALIDAD=ligera|media|alta|deluxe · SOLO=grupo[,grupo]: arranque | niveles | errores | guia | flama | realismo | ronda2 | conocer | prueba | manos | motores | extras
//      ANCHO=360|390|412 (un solo ancho del Guíame) · FOTOS=1 (una captura por paso) · DESDE=tela (depurar: Guíame desde la evaporación) · HASTA=clasificar (el Guíame solo hasta ese paso)
// Los gestos son los reales (kit/gestos.js, 12 dic): llevar e inclinar, apretar, raspar, girar en círculo y pellizcar con dos
// dedos (dedos-separacion.mjs). El uso de cada gesto por separado, con video: captura-gestos.mjs.
// Revisa: copias idénticas, arranque sin errores, toques reales en el 3D, los 13 errores con su consecuencia y su conteo,
// Guíame completo (aLaVista en cada paso y el revisor de blindaje), Conocer, Ponte a prueba con el reto y la evidencia.
import "../../kit-instrumentos/fuentes/armado-al-dia.mjs";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, mkdtempSync, readFile, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { COPIAS } from "./copiar-a-la-pagina.mjs";
import { huella, NIVELES, PAQUETES } from "./armar-paquetes.mjs";
import { revisar } from "../../kit-instrumentos/fuentes/revisar-manifiesto.mjs";
import { crearRevisor } from "../../kit-instrumentos/fuentes/blindaje.mjs";
import { crearDedos } from "./dedos-separacion.mjs";
import { abrirChrome } from "../../kit-instrumentos/fuentes/chrome-temporal.mjs";
import { medirMotores } from "../../balanza/fuentes/medir-motores.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url));
const SITIO = join(AQUI, "..", "..", "..", "interactivos");
const PUERTO = +(process.env.PUERTO || 8023);
const SALIDA = process.argv[2] || join(tmpdir(), "carril-C", "separacion-capturas");
const SOLO = (process.env.SOLO || "").split(",").filter(Boolean);
// TANDA=1|2 (22 dic 2026, carril D, con visto bueno del coordinador): la suite completa pasa de 30 min, así que se corre
// en dos tandas, cada una con su Chrome nuevo. La 1 son los grupos de TANDA_1; la 2, TODOS los demás (un grupo nuevo cae
// en la 2 sin tocar nada). Sin TANDA corre todo, como siempre; SOLO sigue mandando si no hay TANDA.
const TANDA = +(process.env.TANDA || 0), TANDA_1 = ["guia"];
if (![0, 1, 2].includes(TANDA)) { console.error("TANDA debe ser 1 o 2"); process.exit(2); }
let grupoPulso = "";
const va = (g) => { const si = TANDA ? (TANDA === 1) === TANDA_1.includes(g) : !SOLO.length || SOLO.includes(g); if (si) grupoPulso = g; return si; };
mkdirSync(SALIDA, { recursive: true });
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".glb": "model/gltf-binary", ".webp": "image/webp", ".json": "application/json", ".woff2": "font/woff2", ".ogg": "audio/ogg", ".mp3": "audio/mpeg" };
const srv = createServer((q, r) => {
  const u = decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html"), f = join(...(u.startsWith("/contenido/") ? [SITIO, "..", ".."] : /^\/(interfaz|pagina)\//.test(u) ? [SITIO, ".."] : [SITIO]), u);   // los textos de «¿Por qué?» viven en contenido/
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(PUERTO);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 3600000);   // tres Guíame completos de 44 pasos

const ch = abrirChrome(["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`,
  "--hide-scrollbars", ...(process.env.GPU ? [] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"]), "about:blank"]);
// 27 dic: medidas que solo corren si se piden. ANCHO=433|1366|1920 en Guíame; TAM=360|433|1366|1920 cambia la pantalla de los demás grupos (412 si no); GPU=1 usa la tarjeta de video de la PC
const MAS = /** @type {[number, number, boolean][]} */ (process.env.ANCHO ? [[433, 872, true], [1366, 768, false], [1920, 1080, false]] : []);
const TAM = /** @type {Record<string, [number, number, boolean]>} */ ({ 360: [360, 800, true], 433: [433, 872, true], 1366: [1366, 768, false], 1920: [1920, 1080, false], "1920t": [1920, 1080, true] })[process.env.TAM || ""] || [412, 915, true];
// CALIDAD=ligera|media|alta agrega ?calidad= a cada página (kit/calidad.js): el Guíame y los controles deben pasar igual en las tres
const conCalidad = (c = "") => (process.env.CALIDAD ? `${c}${c.includes("?") ? "&" : "?"}calidad=${process.env.CALIDAD}` : c);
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
  if (m.method === "Network.loadingFailed" && !m.params.canceled) consola.push("RED " + m.params.errorText);
});
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evalua = async (expr) => {
  const r = (await cdp("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true })).result;
  if (r.exceptionDetails) throw new Error(expr.slice(0, 80) + " → " + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
  return r.result.value;
};
await cdp("Runtime.enable"); await cdp("Page.enable"); await cdp("Network.enable");
await cdp("Page.addScriptToEvaluateOnNewDocument", { source: "try { localStorage.clear(); } catch {}" });

// Pulso (22 dic 2026, carril D): al abrir la primera página de cada grupo mide qué tan rápida va la máquina (una cuenta fija
// en node y en la página, cuadros por segundo de la página recién abierta y memoria). No decide nada ni cambia ningún
// tope: es para ver en pulso.json si la lentitud se acumula dentro de una misma sesión de Chrome.
const T0_SUITE = Date.now(), pulsos = [];
async function pulso() {
  if (!grupoPulso) return;
  const g = grupoPulso; grupoPulso = "";
  const t = Date.now(); let x = 0; for (let k = 0; k < 2e7; k++) x += k % 7;
  const nodoMs = Date.now() - t + (x < 0 ? 1 : 0);
  const p = await evalua("new Promise((ok) => { const t = performance.now(); let x = 0; for (let k = 0; k < 2e7; k++) x += k % 7; const cpu = performance.now() - t, t1 = performance.now(); let n = 0; const f = () => { n++; if (performance.now() - t1 < 1000) requestAnimationFrame(f); else ok({ cpuMs: Math.round(cpu), cps: Math.round(n * 1000 / (performance.now() - t1)), heapMB: Math.round((performance.memory ? performance.memory.usedJSHeapSize : 0) / 1048576) }); }; requestAnimationFrame(f); })").catch((e) => ({ error: String(e).slice(0, 120) }));
  pulsos.push({ grupo: g, minuto: +((Date.now() - T0_SUITE) / 60000).toFixed(1), vista: VP.w + "x" + VP.h, nodoMs, ...p });
  console.log("pulso", JSON.stringify(pulsos.at(-1)));
  writeFileSync(join(SALIDA, "pulso.json"), JSON.stringify(pulsos, null, 2));
}

let MOVIL = true, VP = { w: 412, h: 915 };
async function foto(archivo) {
  const r = await cdp("Page.captureScreenshot", { format: "webp", quality: 82, clip: { x: 0, y: 0, width: VP.w, height: VP.h, scale: 0.5 } });
  writeFileSync(join(SALIDA, archivo.replace(/\.png$/, ".webp")), Buffer.from(r.result.data, "base64"));
  console.log("captura", archivo.replace(/\.png$/, ".webp"));
}
async function abrir(ancho, alto, movil, consulta = "?captura=1", dpr = movil ? 2.625 : 1) {
  await medirMotores(evalua, "separacion");
  MOVIL = movil; VP = { w: ancho, h: alto };
  await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: dpr, mobile: movil });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil, maxTouchPoints: movil ? 5 : 1 });
  await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/separacion/index.html${conCalidad(consulta)}` });
  for (let i = 0; i < 80; i++) { if (await evalua("!!window.__separacion && (__separacion.listo() || !document.getElementById('portada').hidden)").catch(() => false)) break; await w(400); }
  await w(1500);
  await pulso();
}
const cel = () => abrir(...TAM);
async function puntero(tipo, x, y) {
  if (MOVIL) await cdp("Input.dispatchTouchEvent", { type: { abajo: "touchStart", mover: "touchMove", arriba: "touchEnd" }[tipo], touchPoints: tipo === "arriba" ? [] : [{ x, y }] });
  else await cdp("Input.dispatchMouseEvent", { type: { abajo: "mousePressed", mover: "mouseMoved", arriba: "mouseReleased" }[tipo], x, y, button: "left", buttons: tipo === "arriba" ? 0 : 1, clickCount: 1 });
}
async function toque(x, y) { await puntero("abajo", x, y); await w(60); await puntero("arriba", x, y); await w(500); }
async function arrastrar(x, y, dx, dy, pasos = 12) {
  await puntero("abajo", x, y);
  for (let k = 1; k <= pasos; k++) { await puntero("mover", x + (dx * k) / pasos, y + (dy * k) / pasos); await w(30); }
  await puntero("arriba", x + dx, y + dy); await w(700);
}
const S = (expr) => evalua(`JSON.stringify(__separacion.${expr})`).then((t) => (t === undefined ? undefined : JSON.parse(t)));
const E = (campo) => S(`E.${campo}`);
const errores = async (e) => (await S("sesion()")).errores[e] || 0;
async function hastaQue(f, ms = 8000) { for (let t = 0; t < ms; t += 100) { if (await f()) return true; await w(100); } return false; }
const res = [];
const anota = (prueba, ok, extra = {}) => { res.push({ prueba, ok: !!ok, ...extra }); console.log(ok ? "ok " : "FALLA", prueba, Object.keys(extra).length ? JSON.stringify(extra) : ""); };
// 23 dic: «sal» y «masa2» se atoran solo en GitHub. Lo que hace falta para saber si la acción no ocurrió o si la rechazaron:
// la pesada, la cuchara y lo que contestó la tarjeta, con la hora y los cuadros pintados (qué tan lenta iba la máquina)
const CAMPOS_ATORO = ["en_platillo", "papel_g", "cuchara", "cuchara_g", "sal_inicial_g", "echando", "jinete_500", "jinete_100", "jinete_10", "lectura", "carga", "desequilibrio", "en_cero", "fiel_quieto", "masa_vacia", "masa_final", "capsula", "capsula_c", "huele_a_gas"];
const instante = async () => { const s = await ST(); return { ms: Date.now(), cuadros: await S("cuadros()"), ...Object.fromEntries(CAMPOS_ATORO.map((k) => [k, s[k]])),
  tarjeta: await evalua("(() => { const c = document.getElementById('paso-acciones'), i = c?.querySelector('.kit-respuesta-valor'), n = c?.querySelector('.kit-respuesta-nota'); return { campo: i ? i.value : null, nota: n && !n.hidden ? n.textContent : '' }; })()") }; };
const vista = async (n) => { await evalua(`__separacion.irA("${n}", true)`); await w(900); };
const aviso = () => evalua("document.getElementById('aviso').hidden ? '' : document.getElementById('aviso-texto').textContent");
const reinicia = async (o = {}) => { await evalua(`(__separacion.empezarDe(${JSON.stringify(o)}), __separacion.cambio(), true)`); await w(300); };

const P = (que) => S(`pantalla("${que}")`);
const PC = (c) => S(`pantallaControl("${c}")`);

// ---------------------------------------------------------------- copias
{
  const igual = (a, b) => { try { return readFileSync(a).equals(readFileSync(b)); } catch { return false; } };
  const malas = COPIAS.filter(([de, , a]) => !igual(de, a)).map(([, a]) => a);
  anota("la página trae copias idénticas de los modelos, sustancias.json y la portada", malas.length === 0, { malas });
}

// los paquetes por nivel: hechos con los modelos de hoy, con el mismo esqueleto y dentro de su tope
for (const [paq, { carpeta }] of Object.entries(PAQUETES)) {
  const M = JSON.parse(readFileSync(join(carpeta, "niveles.json"), "utf8")), viejos = NIVELES.filter((n) => M.huellas[n] !== huella(paq, n)), r = revisar(carpeta);
  anota(`paquetes de «${paq}»: al día y con el mismo esqueleto en los tres niveles (si falla: armar-paquetes.mjs)`, !viejos.length && !r.mal.length, { viejos, mal: r.mal, medidas: r.medidas });
}

// ---------------------------------------------------------------- portada y arranque
if (va("arranque")) {
  await abrir(412, 915, true, "");
  await foto("cel-portada.png");
  anota("la portada trae la pregunta de ciencia y los procesos SEP 1 y 3", await evalua("!!document.querySelector('#portada .pregunta') && /1/.test(document.querySelector('.sep-procesos')?.textContent || '') && /3/.test(document.querySelector('.sep-procesos')?.textContent || '')"));
  await evalua("document.getElementById('empezar').click()");
  await hastaQue(() => evalua("__separacion.listo()"), 30000); await w(2000);
  anota("arranca desde la portada", await evalua("__separacion.listo() && document.getElementById('cargando').hidden"));
  for (let t = 0; t < 40 && (await S("viajando()")); t++) await w(100);
  anota("«Ver todo»: toda la mesa cabe, sin piezas cortadas ni tapadas (CAM.verTodo)", (await S("cortadas()")).length === 0, { cortadas: await S("cortadas()") });
  anota("el kit entiende todo el archivo de datos", (await S("L.faltan")).length === 0 && (await S("L.sinEntender")).length === 0, { faltan: await S("L.faltan"), sinEntender: await S("L.sinEntender") });
  anota("la vista 3D no está vacía", !(await S("sonda3d()"))?.plano);
  { const o = await S("orilla()"); anota("la orilla del agua se marca en los cinco líquidos (si falla, cambió kit/liquido.js)", o.faltan === 0 && o.marcados === 5, o); }
  await foto("cel-inicio.png");
}

// ---------------------------------------------------------------- gestos del alumno (con el dedo, donde se ve la pieza)
const ST = () => S("estado()");
// 24 dic: los contenidos son de la mesa de Ollin. Aquí se pone lo que un paso anterior habría dejado; con «caliente», también el recipiente a esa temperatura
const PON = (k, { agua = 0, sal = 0, arena = 0, caliente = null } = {}) => evalua(`(() => { const { OL } = __separacion.mesa(), id = { A: "vasoA", P: "papel", B: "vasoB", C: "capsula" }["${k}"], t = ${caliente};
  OL.poner(id, { agua_g: ${agua}, disuelto_g: { sal: ${agua ? sal : 0} }, solido_g: { arena: ${arena}, sal: ${agua ? 0 : sal} }, ...(t === null ? {} : { temperatura_C: t }) });
  if (t !== null) { OL.fuente(id, { potencia_W: (t - OL.ver(id).temperatura_C) * 51 * 0.84 / (OL.dtMs / 1000) }); OL.darPasos(1); OL.fuente(id, { potencia_W: 0 }); }
  OL.darPasos(1); return true; })()`);
const VACIAR = (k) => evalua(`(__separacion.mesa().tirar("${k}"), true)`);
// la cámara llegó a la pieza del paso: sin viaje y sin moverse en 300 ms (el viaje puede empezar un cuadro después del cambio de paso)
async function camaraQuieta() {          // con la PC lenta (alta, SwiftShader) un cuadro tarda: se cuentan cuadros, no ms
  const otros = async (n) => { const c0 = await S("cuadros()"); for (let t = 0; t < 100 && (await S("cuadros()")) < c0 + n; t++) await w(50); };
  for (let t = 0; t < 40; t++) {
    await otros(2); const a = JSON.stringify(await S("cam()")); await otros(2);
    if (!(await S("viajando()")) && a === JSON.stringify(await S("cam()"))) return;
  }
}
const ultimoToque = {};
async function tocarC(c) { const p = await PC(c); if (!p) return false; Object.assign(ultimoToque, { c, p, gesto: await S("gesto()"), bajo: await S(`bajo(${p.x}, ${p.y})`) }); await toque(p.x, p.y); ultimoToque.soltado = await S("ultimoGesto()"); ultimoToque.rayos1 = await S(`rayos(${p.x}, ${p.y})`); return true; }
// el dedo del alumno para los gestos reales (llevar e inclinar, apretar, raspar, girar, pellizcar)
const D = crearDedos({ cdp, S, PC, P, w, raton: () => !MOVIL });
// la cuchara: cucharadas del frasco al papel; la última apenas inclinada, y se endereza cuando el fiel sube a la raya
async function echar(c) {
  for (let k = 0; k < 7 && (await E("papel_g")) < 9.9; k++) {
    const pos = await D.llevar("cuchara", c); if (!pos) { await D.sube(); return false; }
    const falta = 10 - (await E("papel_g"));
    // lo último, apenas inclinada, como dice Guíame: con la PC lenta, a 0.4 pasó de 9.94 a 10.101 en un cuadro (25 dic)
    const p2 = (await D.dosificar("cuchara", pos, { u: falta > 3 ? 0.9 : 0.4, hasta: async () => (await E("papel_g")) >= 9.4 || (await E("cuchara_g")) === 0, max: 15000, cada: 25 })).pos;
    await D.dosificar("cuchara", p2, { u: 0.32, hasta: async () => (await E("papel_g")) >= 9.92 || (await E("cuchara_g")) === 0, max: 15000, cada: 25 });
    await D.sube(600);
  }
  return true;
}
// la piseta: a la probeta y apretada hasta 50 mL (cerca de la marca el modo fino la frena)
async function llenar() {
  let pos = await D.llevar("piseta", "piseta"); if (!pos) { await D.sube(); return false; }
  // como dice el Guíame: fuerte hasta cerca de la raya y luego apenas (15 dic: con la mano holograma los cuadros de swiftshader
  // duran más y apretando al 95 % hasta 49.8 se pasaba de 50.5)
  ({ pos } = await D.dosificar("piseta", pos, { u: 0.95, hasta: async () => (await E("agua_probeta")) >= 35,      // 24 dic: a 6 cuadros por segundo, soltando en 45 llegó a 51.4
    max: 60000, cada: 25 }));
  await D.dosificar("piseta", pos, { u: 0.4, hasta: async () => (await E("agua_probeta")) >= 49.8, max: 60000, cada: 25 });
  await D.sube(500);
  // con la PC lenta un cuadro echa de más (51.5 mL el 25 dic): se corrige como pide Guíame, a la tarja
  for (let k = 0; k < 3 && (await E("agua_probeta")) > 50.5; k++) {
    await camaraQuieta(); const p = await D.llevar("probeta", "probeta"); if (!p) { await D.sube(); return false; }
    await D.dosificar("probeta", p, { u: 0.45, hasta: async () => (await E("agua_probeta")) <= 50.4, max: 20000, cada: 25 }); await D.sube(600);
    if ((await E("agua_probeta")) < 49.5) { await camaraQuieta(); const q = await D.llevar("piseta", "piseta"); if (!q) { await D.sube(); return false; }   // se fue de más: se rellena, como dice el aviso
      await D.dosificar("piseta", q, { u: 0.3, hasta: async () => (await E("agua_probeta")) >= 49.7, max: 30000, cada: 25 }); await D.sube(500); }
  }
  return true;
}
// 14 dic (lista de realismo): el papel de pesar se lleva al vaso y se ladea; el papel filtro se dobla deslizando y se abre en
// cono con dos dedos; la piseta se aprieta poco sobre el papel; lo demás se lleva arrastrando
async function vaciarPapel(campo) {
  const pos = await D.llevar("papel", "papel_pesar"); if (!pos) { await D.sube(); return false; }
  await D.inclinar("papel", pos, 0.6);
  const cayo = await hastaQue(async () => (await E(campo)) > 0, 8000);      // con el dedo abajo, mirando el papel: se suelta cuando ya cayó
  await D.sube(500); return cayo;
}
async function doblarPapel() {
  for (let i = 0; i < 2 && (await E("dobleces")) < 2; i++) { const p = await PC("papel_filtro"); await arrastrar(p.x - 30, p.y, 70, 0, 8); }
  if (!MOVIL) { await boton("a-doblar"); return (await E("dobleces")) >= 3; }
  const p = await PC("papel_filtro");
  await D.baja(0, p.x - 12, p.y); await w(60); await D.baja(1, p.x + 12, p.y); await w(60);
  for (let k = 1; k <= 6; k++) { await D.mueven([[0, p.x - 12 - 8 * k, p.y], [1, p.x + 12 + 8 * k, p.y]]); await w(30); }
  await D.sube(500); return (await E("dobleces")) >= 3;
}
async function mojarPapel() {
  const pos = await D.llevar("piseta", "piseta"); if (!pos) { await D.sube(); return false; }
  const r = await D.dosificar("piseta", pos, { u: 0.35, hasta: () => E("papel_mojado"), max: 8000 });
  await D.sube(500); return r.ok;
}
async function aContraluz(arriba = 150) { const p = await PC("vaso_filtrado"); await puntero("abajo", p.x, p.y); for (let k = 1; k <= 10; k++) { await puntero("mover", p.x, p.y - arriba * k / 10); await w(30); } const a = await aviso(), c = await S("manos().contraluz"); await puntero("arriba", p.x, p.y - arriba); await w(500); return { aviso: a, contraluz: c }; }
async function vaciarProbeta() {
  const pos = await D.llevar("probeta", "probeta"); if (!pos) { await D.sube(); return false; }
  await D.dosificar("probeta", pos, { u: 0.75, hasta: async () => (await E("agua_probeta")) < 0.5, max: 20000 });
  await D.sube(500); return true;
}
// llevar un vaso a su sitio e inclinarlo hasta que se cumpla algo (u: cuánto; sin u, poco a poco: un poco más cada vez que deja de salir)
async function inclinarHasta(m, c, hasta, { u = null, ms = 30000 } = {}) {
  let pos = await D.llevar(m, c); if (!pos) { await D.sube(); return false; }
  let ok = false, ui = u ?? 0.4;
  for (let t = Date.now(); Date.now() - t < ms;) {
    if (await hasta()) { ok = true; break; }
    pos = await D.inclinar(m, pos, ui); await w(200);
    if (u === null) { const L = (await S("liquidos()"))[m]; if (L.v <= L.cap + 0.05) ui = Math.min(1, ui + 0.05); }
  }
  await D.enderezar(m, pos); await D.sube(400);
  return ok;
}
// llevar una pesa a un valor arrastrándola a lo largo de su brazo
async function pesaA(c, v) {
  for (let i = 0; i < 6; i++) {
    const e = await S(`ejePesa("${c}")`), d = (v - e.v) / e.max;
    if (Math.abs(v - e.v) < 0.03) return true;
    const p = await PC(c); if (!p) return false;
    const k = v >= e.max ? 1.15 : v <= 0 ? 1.15 : 1;
    // un ajuste de menos de 8 px no alcanza a tomar la pesa (el arrastre empieza a los 6 px): primero se aleja y luego regresa
    if (Math.hypot(e.dx * d, e.dy * d) < 8) { const q = e.v > e.max / 2 ? -0.3 : 0.3; await arrastrar(p.x, p.y, e.dx * q, e.dy * q, 12); continue; }
    await arrastrar(p.x, p.y, e.dx * d * k, e.dy * d * k, 16);
  }
  const e = await S(`ejePesa("${c}")`); return Math.abs(v - e.v) < 0.03;
}
// el fiel en la raya: pesa chica al valor que falta (piso de 10 con la mediana)
async function equilibrar() {
  const s = await ST();
  await pesaA("pesa_100", Math.floor((s.carga - s.jinete_500) / 10) * 10);
  const s2 = await ST();
  await pesaA("pesa_10", Math.round((s2.carga - s2.jinete_500 - s2.jinete_100) / 0.05) * 0.05);
  return hastaQue(async () => { const q = await ST(); return q.en_cero && q.fiel_quieto; }, 6000);
}
async function revolver(c = "agitador", vueltas = 12) {
  const p = await PC(c); if (!p) return;
  await puntero("abajo", p.x, p.y); await w(40);
  for (let k = 1; k <= vueltas * 24; k++) { const a = (k / 24) * 2 * Math.PI; await puntero("mover", p.x + 26 * Math.sin(a), p.y + 14 * (1 - Math.cos(a))); await w(16); }
  await puntero("arriba", p.x, p.y); await w(400);
}
async function anilloA() {
  for (let i = 0; i < 8; i++) {
    const s = await ST(); if (s.tallo_toca) return true;
    const p = await PC("anillo"); if (!p) return false;
    const h = s.altura_anillo, meta = 0.185;
    await arrastrar(p.x, p.y, 0, Math.max(-140, Math.min(140, (h - meta) * 900)), 12);
  }
  return (await ST()).tallo_toca;
}
async function verterTodo(c, cuanto, aguanta) {   // en tandas: sin rebasar el papel (o la cápsula)
  const m = c === "vaso_mezcla" ? "A" : "B";
  for (let i = 0; i < 14; i++) {
    if ((await ST())[cuanto] < 1) return true;
    await inclinarHasta(m, c, async () => { const s = await ST(); return s[cuanto] < 1 || aguanta(s); }, { ms: 25000 });
    await hastaQue(async () => !aguanta(await ST(), true), 20000);
  }
  return (await ST())[cuanto] < 1;
}
async function arrastrarA(c, que, pasos = 18) { const a = await PC(c), b = await P(que); if (!a || !b) return false; await arrastrar(a.x, a.y, b.x - a.x, b.y - a.y, pasos); return true; }
// girar la palanca de la llave: el dedo da vuelta alrededor de su eje (como el alumno), primero un poco para ver el sentido
async function girarLlave(grados) {
  const p = await P("llave_punta"), n = 14;
  await puntero("abajo", p.x, p.y); await w(30);
  let q = p;
  for (let k = 1; k <= n; k++) { q = await P(`llave_punta:${p.grados + grados * k / n}`); await puntero("mover", q.x, q.y); await w(30); }
  await puntero("arriba", q.x, q.y); await w(500);
}
async function llaveA(lo, hi) {        // girar hacia la izquierda (grados negativos en la mesa) cierra
  for (let i = 0; i < 6; i++) {
    const v = await E("llave"); if (v >= lo && v <= hi) return true;
    await girarLlave(hi <= 0 ? -v - 15 : ((lo + hi) / 2 - v) * 0.9);   // cerrar del todo: hasta el tope
  }
  const v = await E("llave"); return v >= lo && v <= hi;
}
async function tocarBoton(sel) {
  const r = await evalua(`(() => { const b = ${sel}; if (!b) return null; b.scrollIntoView({ block: "nearest" }); const q = b.getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2]; })()`);
  if (!r) return false; await toque(r[0], r[1]); return true;
}
const opcion = (t) => tocarBoton(`[...document.querySelectorAll("#paso-acciones .kit-respuesta-ops button")].find((b) => b.dataset.valor.startsWith(${JSON.stringify(t)}))`);
const seguir = () => tocarBoton(`[...document.querySelectorAll("#paso-acciones button")].find((b) => b.textContent === "Seguir")`);
const textoPaso = () => evalua("document.getElementById('paso-texto').textContent"), leido = {};      // lo que dijo cada «Compara»
async function escribir(v) {
  await evalua(`(() => { const i = document.querySelector("#paso-acciones .kit-respuesta-valor"); i.value = ${JSON.stringify(String(v))}; })()`);
  return tocarBoton(`document.querySelector("#paso-acciones .kit-respuesta button[type=submit], #paso-acciones .kit-respuesta button")`);
}
// lo que hace el alumno si el cerillo se apagó: cierra la llave si quedó abierta, saca otro, lo raspa y lo lleva a la boca
async function otroCerillo() {
  if ((await E("llave")) > 0) await llaveA(0, 0);
  await hastaQue(async () => !(await E("huele_a_gas")), 45000); await w(300); await camaraQuieta(); await D.sacar(); await D.raspar("cerillo"); await w(300); return arrastrarA("cerillo", "boca", 16);
}
// PC con ratón: no hay dos dedos; las pinzas van por «Controles alternativos», como el alumno
const boton = async (id) => {
  const t = await textoPaso(); if (await S("guia()").then((g) => g.activa)) anota(`PC con ratón: el paso dice cómo hacerlo sin dos dedos (${id})`, /Controles alternativos/.test(t), { t }); await evalua(`(document.getElementById("alternativos").open = true, document.getElementById("${id}").click(), 1)`); await w(500); await evalua("(document.getElementById('alternativos').open = false, 1)"); return true; };
const PAPEL_LLENO = 26;      // mL que ocupa el papel (líquido y arena) al soltar el vaso: lo que sigue cayendo no lo rebasa
const ACCIONES = [
  ["pesa10", () => pesaA("pesa_10", 10)],
  ["sal", () => echar("frasco_sal")],
  ["vaciar_sal", () => vaciarPapel("sal_inicial_g")],
  ["arena", () => echar("frasco_arena")],
  ["vaciar_arena", () => vaciarPapel("arena_inicial_g")],
  ["agua", () => llenar()],
  ["vaciar_agua", () => vaciarProbeta()],
  ["agitar", async () => { for (let i = 0; i < 4 && (await E("sal_suelta_g")) > 0.05; i++) await revolver(); }],
  ["clasificar", () => opcion("Heterogénea")],
  ["doblar", () => doblarPapel()],
  ["asentar", () => arrastrarA("papel_filtro", "boca_embudo", 18)],
  ["mojar", () => mojarPapel()],
  ["anillo", () => anilloA()],
  ["guia", () => arrastrarA("agitador", "punta_guia", 20)],
  ["verter", () => verterTodo("vaso_mezcla", "mezcla_mL", (s, bajando) => s.papel_nivel_mL > (bajando ? 12 : PAPEL_LLENO))],
  ["esperar", () => hastaQue(async () => (await ST()).goteo_mL <= 0.2, 30000)],
  ["revisar", async () => { await aContraluz(); return opcion("Transparente"); }],
  ["pesa_cero", () => pesaA("pesa_10", 0)],
  ["capsula_platillo", () => arrastrarA("capsula", "platillo", 18)],
  ["pesa100", async () => { const s = await ST(); await pesaA("pesa_100", Math.floor(s.carga / 10) * 10); }],
  ["pesa10b", () => equilibrar()],
  ["masa1", async () => escribir((await ST()).lectura.toFixed(2))],
  ["tela", () => arrastrarA("tela", "tela_tripie", 18)],
  ["capsula_tripie", () => arrastrarA("capsula", "tela_tripie", 20)],
  ["predice_capsula", () => opcion("Solo sal")],
  ["pasar", () => verterTodo("vaso_filtrado", "filtrado_mL", (s) => s.capsula_mL > 53)],
  ["sacar", () => D.sacar()],                             // 16 dic: el cerillo del mechero (sacarlo y rasparlo en la lija)
  ["cerillo", () => D.raspar("cerillo")],
  // el cerillo se consume: si se apagó antes de llegar (máquina lenta), la tarjeta pide otro y se saca otro, como el alumno (igual que en captura-mechero)
  ["boca", async () => { await w(500); if ((await ST()).cerillo === "guardado") { await D.sacar(); await D.raspar("cerillo"); } return arrastrarA("cerillo", "boca", 16); }],
  // si se consumió antes de abrir (la prueba mira la cámara 2.5 s y en GitHub todo va más lento), la tarjeta pide otro
  ["gas", async () => {
    for (let k = 0; k < 3 && !(await E("encendido")); k++) {
      if ((await E("cerillo")) !== "encendido_en_la_boca") await otroCerillo();
      await girarLlave(110); await hastaQue(() => E("encendido"), 3000);     // hasta el tope
    }
  }],
  ["azul", async () => { for (let k = 0; k < 8 && (await ST()).tipo_de_flama !== "azul"; k++) await D.girarAlrededor("aire", "collarin", 24, { pasos: 6 }); }],   // de a poco, mirando la flama: pasarse de aire la apaga
  ["hervir", () => hastaQue(async () => (await ST()).capsula_mL < 15, 60000)],
  ["bajar", () => llaveA(15, 45)],
  ["apagar", async () => { await hastaQue(async () => (await ST()).capsula_mL <= 2, 90000); await llaveA(0, 0); }],
  ["secar", () => hastaQue(async () => (await ST()).capsula_mL < 0.05, 60000)],
  ["compara_capsula", async () => { leido.queda = await textoPaso(); await foto("cel-guiame-compara.png"); return seguir(); }],
  ["pinzas", async () => { await w(600); return arrastrarA("pinzas", "borde", 18); }],
  ["apretar", async () => { if (!MOVIL) return boton("a-pinzas"); AG = await D.pellizcar(await P("centro_capsula"), { d0: 100, d1: 50 }); }],          // los dos dedos se quedan cerrados
  ["azulejo", async () => {
    // con FOTOS, la cápsula llega caliente: si ya se enfrió esperando, «Que se enfríe» se cumple solo y no hay qué ver
    if (process.env.FOTOS) { await evalua("(() => { const { OL } = __separacion.mesa(); OL.fuente('capsula', { potencia_W: (95 - OL.ver('capsula').temperatura_C) * 51 * 0.84 / (OL.dtMs / 1000) }); OL.darPasos(1); OL.fuente('capsula', { potencia_W: 0 }); OL.darPasos(1); return true; })()");
      await hastaQue(async () => (await ST()).capsula_c > 60, 15000); }   // la página lee la del contenido, que sube después que la pared: sin esperar, seguía subiendo ya en el platillo
    if (!MOVIL) return boton("a-capsula"); if (!AG) AG = await D.pellizcar(await P("centro_capsula"), { d0: 100, d1: 50 }); AG = await D.llevarPellizco(AG, await P("azulejo"), { pasos: 18 }); await D.abrir(AG, 120); AG = null; }],
  ["enfriar", () => hastaQue(async () => (await ST()).capsula_c < 25.5, 90000)],
  ["capsula_platillo2", () => arrastrarA("capsula", "platillo", 18)],
  ["pesa100c", async () => { const s = await ST(); await pesaA("pesa_100", Math.floor((s.carga - s.jinete_500) / 10) * 10); }],
  ["pesa10c", () => equilibrar()],
  ["masa2", async () => escribir((await ST()).lectura.toFixed(2))],
  ["calcular", async () => escribir((await ST()).recuperacion.toFixed(1))],
  ["explicar", () => opcion("La sal está disuelta")],
  // el papel se levanta cuando ya escurrió: si aún gotea (la máquina lenta), el alumno espera y vuelve a intentar
  ["tirar", async () => { for (let k = 0; k < 4; k++) { await w(k ? 2000 : 400); if (!(await arrastrarA("papel_filtro", "bote", 20))) return false; if (await hastaQue(async () => (await E("papel_filtro")) === "bote", 1500)) return true; } return false; }],
];
let AG = null;                 // el pellizco en curso (pasos «apretar» y «azulejo»: un solo gesto)
const SIN_FLECHA = new Set(["esperar", "hervir", "secar", "enfriar", "calcular", "explicar", "predice_capsula", "compara_capsula"]);   // pasos de esperar, de escribir o de leer

// ---------------------------------------------------------------- Guíame a 360/390/412 con DPR 3, aLaVista en cada paso y el revisor
if (va("guia")) for (const [AN, AL] of [[360, 800], [390, 844], [412, 915], [1552, 762], ...MAS].filter(([a]) => (process.env.ANCHO ? +process.env.ANCHO === a : a < 1000))) {   // 1552: PC con ratón, solo si se pide
  const R = crearRevisor({ cdp, evalua, gancho: "__separacion", campos: [] });
  const anotaG = (t, ok, x) => anota(`${t} [${AN} × ${AL} @3]`, ok, x), fotoG = AN === 412 ? foto : (a) => foto(a.replace(/^cel-/, `cel${AN}-`));
  await abrir(AN, AL, AN < 1000, undefined, AN < 1000 ? 3 : 1);
  await evalua("__separacion.abrirGuia(true)"); await w(1200);
  const paso = () => S("guia()");
  anotaG("Guíame arranca con la mesa lista y nada pesado", (await paso()).id === "pesa10" && (await E("sal_inicial_g")) === 0, await paso());
  await fotoG("cel-guiame-1.png");
  // DESDE=tela (la guía a 360 en dos turnos): salta a la evaporación con la filtración y la primera pesada hechas
  if (process.env.DESDE === "tela") {
    const k = ACCIONES.findIndex(([d]) => d === "tela");
    await evalua(`__separacion.irPaso(${k})`);
    await reinicia({ jinete_100: 50, jinete_10: 1, sal_inicial_g: 10, arena_inicial_g: 10, agua_mL: 50, mezcla_ok: true, dobleces: 3, papel_en_embudo: true, papel_filtro: "embudo", papel_mojado: true, altura_anillo: 0.18, agitador: "guia", filtrado_ok: true, masa_vacia: 51, capsula: "platillo", en_platillo: "la_capsula" });
    await PON("B", { agua: 46, sal: 9.2 }); await PON("P", { agua: 4, arena: 10 });
  }
  const ids = ACCIONES.map(([d]) => d);
  const pasado = (p, d) => p.id === d || p.id === null || ids.indexOf(p.id) > ids.indexOf(d);
  const vistaMal = [];
  const revisarVista = async (n) => {
    await camaraQuieta();
    await hastaQue(async () => !(await S("aLaVista()"))?.tapada, 1500);      // el botón «¿Por qué?» se aparta solo
    const v = await S("aLaVista()");
    if (!v) return;
    const ok = v.dentro && v.tocable && v.libre && !v.tapada && v.flecha === true;
    if (!ok) { vistaMal.push(n); anotaG(`Guíame: en el paso «${n}» se ve la pieza que hay que tocar y la flecha está sobre ella`, false, v); }
  };
  // 12 dic (Gato: en el mechero la cámara hacía zoom y lo deshacía sin parar): sin tocar nada, la cámara se queda quieta
  // 5 s en cada paso (2.5 s con el cerillo prendido: se consume). A 360 px, para no alargar la suite.
  const inquietas = [], avanzaron = [];
  const quieta5 = async (n) => {
    const ms = (await E("cerillo")) !== "guardado" ? 2500 : 5000;
    const c0 = await S("cam()"); let mx = 0, viajes = 0;
    for (let t = 0; t < ms; t += 250) { await w(250); const c = await S("cam()"); mx = Math.max(mx, Math.hypot(c[0] - c0[0], c[1] - c0[1], c[2] - c0[2])); if (await S("viajando()")) viajes++; }
    // 23 dic: en un paso de esperar (hervir: el tiempo corre 30 veces más rápido) el paso puede cumplirse solo dentro de los 5 s; entonces la
    // cámara viaja a la vista del paso siguiente (VISTA_PASO), que es un encuadre pedido y no «moverse sola». Se anota aparte, a la vista.
    if (mx >= 0.0005 || viajes) { const g = await paso(); (g.id === n ? inquietas : avanzaron).push({ n, movio_m: +mx.toFixed(4), viajes, paso_al_final: g.id, mL: await E("capsula_mL") }); }
  };
  let todo = true, vistos = 0, quietos = 0, cortado = false; const conFlecha = [];
  for (let k = 0; k < ACCIONES.length; k++) {
    const [de, f] = ACCIONES[k], sig = ACCIONES[k + 1]?.[0] ?? null;
    const antes = await paso();
    if (antes.id !== de && pasado(antes, de)) continue;           // ya se cumplía: se marcó solo
    if (antes.id !== de) { todo = false; anotaG(`Guíame: debía estar en «${de}»`, false, antes); break; }
    if (!SIN_FLECHA.has(de)) { await revisarVista(de); vistos++; }
    else if (["esperar", "hervir", "secar", "enfriar"].includes(de)) { const v = await S("aLaVista()"); if (v && v.flecha !== null) { conFlecha.push(de); anotaG(`Guíame: en el paso de esperar «${de}» no hay flecha que invite a tocar`, false, v); } }   // 17 dic (M5)
    await camaraQuieta();
    // 13 dic: al apretar las pinzas la cámara se acerca a la cápsula (antes quedaba la vista de toda la mesa y no cabían dos dedos)
    if (de === "apretar") { const [x0, , x1] = (await S("aLaVista()")).pieza, r = (x1 - x0) / 2;      // el ancho de la cápsula: el borde de las pinzas ahora mira a la cámara y sale corto
      anotaG("paso «Apretar las pinzas»: la cámara se acerca a la cápsula", r >= 45, { radio_px: Math.round(r) }); }
    if (AN === 360) { await quieta5(de); quietos++; }
    if (de === "tela" && !process.env.DESDE) anotaG("«¿Por qué?»: al cambiar de etapa se quita la pregunta de la anterior", !(await evalua("[...document.querySelectorAll('.zona-conocer button')].some((b) => b.offsetParent && /mojar/.test(b.textContent))")));
    if (de === "clasificar") { const g = () => evalua("__separacion.contenidos().A.sedimento()"), a = await g(), ok = await hastaQue(async () => (await g()) > 6, 8000); await w(200); anotaG("«Mira el vaso»: la arena baja y se ve en el fondo", ok, { al_llegar_g: a, ahora_g: await g() }); }
    if (de === "revisar") { const g = await evalua("[__separacion.contenidos().P.solidos.arena || 0, __separacion.contenidos().A.solidos.arena || 0]"); anotaG("al terminar de filtrar, la arena está en el papel y no en el vaso", g[0] > 9 && g[1] < 0.5, { papel_g: g[0], vaso_g: g[1] }); }
    if (process.env.FOTOS) await fotoG(`cel-g-${String(k + 1).padStart(2, "0")}-${de}.png`);
    if (de === "agua") {                                   // 24 dic: con agua de más el texto pide la probeta y la flecha seguía en la piseta
      const pon = (mL) => evalua(`(__separacion.E.agua_probeta = ${mL}, __separacion.irPaso(${antes.paso}), 1)`), ctl = async () => (await paso()).control;
      await pon(56); const conMas = await hastaQue(async () => (await ctl()) === "probeta", 3000); await w(600); await fotoG("cel-agua-de-mas.png");
      // 25 dic: el paso se cumplía a media tirada (≤ 50.5 mL) y, si seguía saliendo, la probeta quedaba con menos de 49.5: atorado en el siguiente
      await pon(51.5); await camaraQuieta();
      { const p = await D.llevar("probeta", "probeta"); if (p) await D.dosificar("probeta", p, { u: 0.45, hasta: async () => (await E("agua_probeta")) <= 50.4, max: 20000, cada: 25 });
        await w(500); const id = (await paso()).id, donde = await E("probeta"); await D.sube(600); anotaG("agua de más: mientras se tira en la tarja, el paso no se da por cumplido", !!p && donde === "en_tarja" && id === "agua", { id, donde, mL: await E("agua_probeta") }); }
      await evalua("__separacion.irPaso(" + antes.paso + ")");
      await pon(0); anotaG("agua de más: la flecha pasa a la probeta y luego regresa a la piseta", conMas && await hastaQue(async () => (await ctl()) === "piseta", 3000)); await w(400); await camaraQuieta();
    }
    if (process.env.HASTA === de) { cortado = true; break; }
    const s0 = (await S("sesion()")).pasos;
    D.sinTomar = null;
    const antesDe = await instante(), hizo = await f(), alAcabar = await instante();
  // 23 dic: al terminar, la tarjeta se cierra sola a los AVISO_MS (alListo) y guia() vuelve a paso 0. En una máquina lenta la
  // prueba la leía ya cerrada y la daba por atorada. Vale también «cerrada y con el paso contado en la evidencia», que no caduca.
    const ok = await hastaQue(async () => { const p = await paso(); return sig ? pasado(p, sig) : p.paso >= p.de || (!p.activa && (await S("sesion()")).pasos > s0); }, 12000);
    await R.revisar(`paso «${de}»`);
    // el segundo intento es solo un dato (¿fue pasajero?): el paso ya cuenta como falla
    if (!ok) { todo = false; const sinTomar = D.sinTomar, st = await ST(), otraVez = sinTomar ? await f() : null; anotaG(`Guíame: paso «${de}»`, false, { paso: await paso(), toque: ultimoToque, hizo, sinTomar, otraVez, antesDe, alAcabar, a_los_12_s: await instante(), e: st, aviso: await evalua("document.getElementById('aviso').hidden ? '' : document.getElementById('aviso-texto').textContent") }); await fotoG(`cel-falla-${de}.png`); break; }
  }
  if (cortado) continue;
  const n = await S("L.guiame.length");
  anotaG(`Guíame completo con el archivo de datos (${n} de ${n})`, todo && ((await paso()).paso === n || (await S("sesion()")).pasos === n), await paso());
  anotaG(`en cada paso de tocar, la pieza se ve y la flecha cae en ella (${vistos} pasos)`, todo && !vistaMal.length, { vistaMal });
  anotaG("en los pasos de esperar no hay flecha", todo && !conFlecha.length, { conFlecha });
  if (AN === 360) anotaG(`la cámara se queda quieta sin tocar nada en cada paso (${quietos} pasos)`, quietos >= (process.env.DESDE ? 20 : 40) && !inquietas.length, { inquietas, avanzaron });
  anotaG("pasos contados en la evidencia, sin errores", (await S("sesion()")).pasos === (process.env.DESDE ? n - ids.indexOf(process.env.DESDE) : n) && Object.values((await S("sesion()")).errores).every((v) => !v), { s: await S("sesion()") });
  anotaG("Compara: quedó solo sal, como predijo", /Predijiste: Solo sal\.\s*Pasó: Solo sal\.\s*Tu idea se cumplió/.test(leido.queda || ""), { ...leido });
  anotaG("recupera entre 90 y 100 % de la sal", (await ST()).recuperacion >= 90 && (await ST()).recuperacion <= 101, {   /* dos lecturas de ±0.05 g sobre 10 g pueden dar hasta +1 % (salió 100.1 a 412 px) */ rec: (await ST()).recuperacion });
  await fotoG("cel-guiame-listo.png");
  const r = R.resumen();
  anota(`blindaje ${AN} × ${AL} @3: en todo el Guíame la vista 3D no queda vacía y no sale ningún aviso de error`, r.fallas.length === 0 && r.vistas >= 20, r);
}

// ---------------------------------------------------------------- los 13 errores: cada uno con su consecuencia a la vista y su conteo
const FILTRO = { mezcla_lista: true, dobleces: 3, papel_en_embudo: true, papel_filtro: "embudo", papel_mojado: true, altura_anillo: 0.185, agitador: "guia" };
const ENCENDIDO = { llave: 90, collarin: 50, encendido: true, tela: "tripie", capsula: "tripie" };
const avisa = async (re) => re.test(await aviso());
// ---------------------------------------------------------------- 23 dic: ligera, alta y deluxe (Tlahcuilo): baja lo que se ve, nunca lo que se hace
if (va("niveles")) {
  const elige = async (n) => {
    await evalua(`(document.getElementById('alternativos').open = true, document.querySelector('#nivel-sel [data-nivel="${n}"]').click(), true)`);
    const ok = await hastaQue(() => evalua(`__separacion.tla().nivel === "${n}" && __separacion.fuego()?.nivel === "${n}" && !__separacion.cambiandoNivel()`), 60000);
    await evalua("(document.getElementById('alternativos').open = false, true)"); await w(500); return ok;
  };
  await abrir(360, 800, true); await hastaQue(() => evalua("!!__separacion.mq()"), 30000);
  await evalua("(document.getElementById('aviso-cerrar')?.click(), document.getElementById('alternativos').open = true, document.getElementById('nivel-sel').scrollIntoView({ block: 'center' }), true)"); await w(400);
  const bot = JSON.parse(await evalua("JSON.stringify([...document.querySelectorAll('#nivel-sel button')].map((b) => { const r = b.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right), Math.round(r.height)]; }))"));
  anota("niveles: los cuatro botones caben a 360 px y miden al menos 44 px de alto", bot.length === 4 && bot.every(([a, b, h]) => a >= 0 && b <= 360 && h >= 44), { bot });
  await foto("cel-360-selector.png");
  await cel(); await evalua("document.getElementById('aviso-cerrar')?.click()"); await hastaQue(() => evalua("!!__separacion.mq()"), 30000);
  const toca = {}, CONTROLES = ["pesa_10", "pesa_100", "pesa_500", "frasco_sal", "piseta", "probeta", "agitador", "papel_filtro", "embudo", "anillo", "vaso_mezcla", "vaso_filtrado", "capsula", "tela", "pinzas", "cerillo", "gas", "aire"];
  const lee = async () => JSON.stringify([await S("liquidos()"), await E("jinete_100"), await E("dobleces"), await E("altura_anillo"), await E("llave"), await E("tela"), await E("capsula")]);
  for (const n of NIVELES) {
    anota(`niveles · ${n}: el selector lo pone en la mesa y en el fuego`, await elige(n), await evalua("({ mesa: __separacion.tla().nivel, fuego: __separacion.fuego().nivel, faltan: [...__separacion.tla().faltan(__separacion.tla().nivel), ...__separacion.fuego().faltan(__separacion.fuego().nivel)] })"));
    await reinicia(); await vista("completa"); await foto(`cel-nivel-${n}-completa.png`);
    const puntos = {}; for (const c of CONTROLES) { const p = await PC(c); puntos[c] = p && (await S(`bajo(${p.x}, ${p.y})`))?.control; }
    toca[n] = JSON.stringify(puntos);
    // la práctica con el dedo: pesa, piseta, probeta, papel, anillo, tela, cápsula, llave y collarín
    await vista("balanza"); const pesa = await pesaA("pesa_100", 50); await vista("probeta"); const llena = await llenar(), agua = await E("agua_probeta");
    await vista("agua_vaso"); const vacia = await vaciarProbeta();
    await vista("papel"); const dobla = await doblarPapel(); await vista("soporte"); const anillo = await anilloA();
    await vista("completa"); await arrastrarA("tela", "tela_tripie", 18); const tela = (await E("tela")) === "tripie";
    await reinicia({ tela: "tripie" }); await vista("completa"); await arrastrarA("capsula", "tela_tripie", 18); const capsula = (await E("capsula")) === "tripie";
    await vista("llave"); const llave = await llaveA(60, 90);
    anota(`niveles · ${n}: mismas interacciones con el dedo (pesa, piseta, probeta, papel, anillo, tela, cápsula, llave)`, pesa && llena && agua > 49 && vacia && dobla && anillo && tela && capsula && llave, { pesa, llena, agua, vacia, dobla, anillo, tela, capsula, llave });
    // lo que se ve: agua y arena en el vaso, papel con arena, cápsula con agua sobre la flama y la costra
    await reinicia(FILTRO); await vista("verter"); await w(600); await foto(`cel-nivel-${n}-verter.png`);
    await vista("vaso"); await foto(`cel-nivel-${n}-vaso.png`); await vista("balanza"); await foto(`cel-nivel-${n}-balanza.png`);
    await reinicia(ENCENDIDO); await PON("C", { agua: 40 }); await vista("capsula"); await w(900);
    const f = await S("mq().flamaMedidas()"); anota(`niveles · ${n}: la flama azul topa con la tela`, f.visible && f.arriba <= f.techo + 1e-6 && f.mezcla >= 0.85, f);
    await foto(`cel-nivel-${n}-capsula.png`);
  }
  anota("niveles: bajo el dedo queda la misma pieza en los tres", toca.ligera === toca.alta && toca.alta === toca.deluxe, toca);
  await reinicia({ ...FILTRO, jinete_100: 40, llave: 0 }); await w(500); const antes = await lee();
  const cambia = await elige("ligera") && await elige("alta");
  anota("niveles: cambiar a media práctica no mueve nada ni cambia el agua", cambia && (await lee()) === antes, { antes, despues: await lee() });
}
// ---------------------------------------------------------------- la flama topa con la tela (22 dic: la punta salía por en medio del agua)
if (va("flama")) {
  // 23 dic: el cerillo se consumía en el paso «Abrir el gas» y el Guíame ya no tenía salida (GitHub #282 y #283)
  { await abrir(412, 915, true); await evalua("__separacion.abrirGuia(true)"); await w(800);
    const k = await evalua("__separacion.L.guiame.findIndex((p) => p.id === 'gas')"), base = { tela: "tripie", capsula: "tripie" };
    const lee = async () => { await w(1500); return { ...(await S("guia()")), texto: await evalua("document.getElementById('paso-texto').textContent"), vista: await S("vista()") }; };
    await evalua(`__separacion.irPaso(${k})`); await reinicia({ ...base }); const sin = await lee();
    anota("Guíame «gas» sin cerillo: la tarjeta pide otro, la flecha va al cerillo y la cámara a la caja", sin.id === "gas" && sin.control === "cerillo" && /raspa otro/.test(sin.texto) && sin.vista === "raspar", sin);
    await reinicia({ ...base, llave: 90 }); const abierta = await lee();
    anota("Guíame «gas» con la llave abierta y sin flama: primero pide cerrar la llave", abierta.id === "gas" && abierta.control === "gas" && abierta.vista === "llave" && /ierra la llave/.test(abierta.texto), abierta);
    await evalua("(__separacion.mq().ponerLlave(0), __separacion.cambio(), true)"); await w(300); const cierra = await lee(), libre = await hastaQue(async () => !(await E("huele_a_gas")), 40000); await w(300); const otra = await lee();
    anota("Guíame «gas»: ya cerrada, espera a que se ventile y luego pide otro cerillo", /ventile/.test(cierra.texto) && cierra.control === null && libre && otra.control === "cerillo" && /raspa otro/.test(otra.texto), { cierra, otra });
    await evalua("__separacion.abrirGuia(false)"); await w(300); }
  await cel(); await evalua("document.getElementById('aviso-cerrar')?.click()");
  const F = () => S("mq().flamaMedidas()"), AZUL = 50, casi = 23;     // 23°: apenas pasado el límite entre amarilla y azul
  for (const [nombre, llave, collarin] of [["amarilla, llave a la mitad", 49, 0], ["amarilla, llave al máximo", 90, 0], ["azul, llave a la mitad", 49, AZUL], ["azul, llave al máximo", 90, AZUL], ["azul con poco aire", 90, casi], ["amarilla con algo de aire", 90, 21]]) {
    await reinicia({ ...ENCENDIDO, llave, collarin }); await PON("C", { agua: 40 }); await vista("capsula"); await w(900);
    const l = []; for (let i = 0; i < 12; i++) { l.push(await F()); await w(90); }
    const tipo = await E("tipo_de_flama"), azul = nombre.startsWith("azul"), u = l.at(-1);
    anota(`flama ${nombre}: ningún punto pasa de la cara de abajo de la tela`, l.every((f) => f.visible && f.techo > f.boca && f.arriba <= f.techo + 1e-6), { mm_abajo: +((u.techo - Math.max(...l.map((f) => f.arriba))) * 1000).toFixed(2), abre_mm: +(u.abre * 1000).toFixed(1) });
    if (u.alto > u.techo - u.boca + 0.002) anota(`flama ${nombre}: lo que no cabe se abre a los lados`, u.abre > 0.001, { abre: u.abre });
    anota(`flama ${nombre}: lo que se ve es lo que se lee`, tipo === (azul ? "azul" : "luminosa") && (azul ? u.mezcla >= 0.85 : u.mezcla <= 0.5), { tipo, mezcla: u.mezcla });
    await foto(`cel-flama-${azul ? "azul" : "amarilla"}-${llave}-${collarin}.png`);
  }
  await reinicia({ ...ENCENDIDO, llave: 90, collarin: 0 }); await PON("C", { agua: 40 }); await w(6000);
  anota("con la flama amarilla la tela no llega al rojo", (await F()).tela_c < 525 && (await F()).rojo === 0, await F());
  await reinicia(ENCENDIDO); await PON("C", { agua: 50 }); await vista("capsula");
  anota("con la flama azul la tela se pone al rojo en el centro", await hastaQue(async () => (await F()).rojo > 0.3, 60000), await F());
  await foto("cel-flama-tela-al-rojo.png");
  const antes = await F();
  await reinicia({ ...ENCENDIDO, collarin: 0, tela: "mesa", capsula: "azulejo" }); await w(900);
  const libre = await F();
  anota("sin la tela ni la cápsula, la flama vuelve a su altura completa", libre.techo === null && libre.abre === 0 && libre.arriba > antes.techo && libre.arriba - libre.boca >= libre.alto * 1.19, { libre, techo: antes.techo });
  await vista("completa"); await foto("cel-flama-libre.png");
}
if (va("errores")) {
  await cel(); await evalua("document.getElementById('aviso-cerrar')?.click()");
  // el aviso dura 7.5 s: se lee y se retrata en cuanto pasa el error, no después de enderezar (con la PC lenta ya se había quitado)
  let dijo = ""; const pasa = async (id, archivo) => { if (!(await errores(id))) return false; dijo = await aviso(); await foto(archivo); return true; };
  // 1 · sal sin disolver al papel
  await reinicia({ ...FILTRO, sal_suelta_g: 4 }); await vista("verter");
  await inclinarHasta("A", "vaso_mezcla", () => pasa("no_disolvio", "cel-error-sin-disolver.png"), { ms: 12000 });
  anota("1 · verter con sal sin disolver: se queda en el papel con la arena, se pierde y se cuenta", (await errores("no_disolvio")) === 1 && (await E("sal_perdida_g")) > 3 && /sin disolver/.test(dijo), { aviso: dijo });
  // 2 · rebasar el papel
  await reinicia(FILTRO); await vista("verter"); dijo = "";
  await inclinarHasta("A", "vaso_mezcla", async () => await pasa("rebasar_el_papel", "cel-error-rebaso.png") || (await ST()).mezcla_mL < 1, { u: 1, ms: 25000 });
  anota("2 · dejar el vaso inclinado hasta rebasar el papel: pasa por fuera, el filtrado sale turbio y se cuenta", (await errores("rebasar_el_papel")) === 1 && await hastaQue(() => E("filtrado_turbio"), 4000) && /encima del papel/.test(dijo), { aviso: dijo });
  // 3 · romper el papel con el agitador
  await reinicia(FILTRO); await vista("verter");
  const agi = await PC("agitador"); agi.x -= 10; agi.y += 25;      // más abajo: a 433 la punta queda detrás de «Controles alternativos» (27 dic)
  const bajoAg = await evalua(`(() => { const e = document.elementFromPoint(${agi.x}, ${agi.y}); return (e?.id || e?.className || e?.tagName) + " · " + JSON.stringify(__separacion.bajo?.(${agi.x}, ${agi.y})); })()`); await foto("cel-agitador.png"); await arrastrar(agi.x, agi.y, 0, 60, 10);
  anota("3 · empujar el agitador contra el papel lo rompe y se cuenta; al filtrar sale turbio", (await errores("papel_roto")) === 1 && (await E("papel_roto")) && await avisa(/rompió el papel/), { aviso: await aviso(), agi, bajoAg });
  await inclinarHasta("A", "vaso_mezcla", async () => (await ST()).mezcla_mL < 1, { u: 1, ms: 20000 });
  anota("3 · … y el filtrado sale turbio (arena en el vaso de abajo)", await hastaQue(() => E("filtrado_turbio"), 6000));
  await foto("cel-error-papel-roto.png");
  // 4 · verter sin el agitador de guía
  await reinicia({ ...FILTRO, agitador: "vaso" }); await vista("verter");
  await inclinarHasta("A", "vaso_mezcla", async () => (await errores("salpicar")) > 0, { ms: 12000 });
  anota("4 · verter sin el agitador de guía: salpica (charco en la mesa), se pierde sal y se cuenta", (await errores("salpicar")) === 1 && (await E("sal_perdida_g")) > 0 && await avisa(/salpicó/), { aviso: await aviso() });
  await foto("cel-error-salpico.png");
  // 5 · evaporar un filtrado turbio
  await reinicia(ENCENDIDO); await PON("C", { agua: 20, sal: 9, arena: 1.5 }); await vista("capsula");
  anota("5 · evaporar un filtrado turbio: sale café, pesa de más y se cuenta", await hastaQue(async () => (await errores("evaporar_turbio")) === 1, 30000) && await avisa(/arena/), { aviso: await aviso() });
  await foto("cel-error-turbio.png");
  // 6 · flama alta al final
  await reinicia(ENCENDIDO); await PON("C", { agua: 3, sal: 9.5, caliente: 95 }); await vista("capsula");
  anota("6 · flama alta con la cápsula casi seca: la sal brinca fuera, se pierde y se cuenta", await hastaQue(async () => (await errores("flama_alta_al_final")) === 1, 20000) && await hastaQue(async () => (await E("sal_perdida_g")) > 0.01, 5000), { perdida: await E("sal_perdida_g") });
  await foto("cel-error-brinca.png");
  // 7 · la cápsula sin tela
  await reinicia({ capsula: "platillo", en_platillo: "capsula" }); await vista("completa");
  await arrastrarA("capsula", "tela_tripie", 20);
  anota("7 · cápsula al tripié sin la tela: se ladea, se tira y se cuenta", (await errores("sin_tela")) === 1 && (await E("capsula")) === "ladeada" && await avisa(/tela/), { aviso: await aviso(), capsula: await E("capsula") });
  await foto("cel-error-sin-tela.png");
  await w(1800);
  // 8 · la cápsula caliente con la mano (16 dic: quema desde 49 °C, avisa desde 44 °C)
  await reinicia({ tela: "tripie", capsula: "tripie" }); await vista("tripie"); await PON("C", { caliente: 48 }); await tocarC("capsula");
  anota("8 · tocar la cápsula a 48 °C: avisa que sigue caliente, no se rompe y no se cuenta", (await errores("con_la_mano")) === 0 && (await E("capsula")) === "tripie" && await avisa(/Todavía se siente caliente/), { aviso: await aviso(), capsula: await E("capsula") });
  await reinicia({ tela: "tripie", capsula: "tripie" }); await PON("C", { caliente: 95 }); await vista("tripie");
  await tocarC("capsula");
  anota("8 · tocar la cápsula caliente con la mano: se rompe, la práctica se detiene y se cuenta", (await errores("con_la_mano")) === 1 && (await E("capsula")) === "rota" && await avisa(/Quema/), { aviso: await aviso() });
  await foto("cel-error-rota.png");
  // 17 dic (M5): con la cápsula rota la llave del gas sigue respondiendo (antes nada respondía y no se podía cerrar el gas)
  await vista("llave"); await girarLlave(40);
  anota("8 · con la cápsula rota, la llave del gas sigue respondiendo", (await E("llave")) > 15 && (await E("capsula")) === "rota", { llave: await E("llave") });
  // 17 dic (M6): pellizcar flojo, abrir y volver a cerrar sin levantar los dedos: el segundo cierre agarra firme
  await reinicia({ tela: "tripie", capsula: "tripie" }); await vista("pinzas");
  await arrastrarA("pinzas", "borde", 18); await vista("llevar");
  {
    const c = await P("centro_capsula"), dos = (d) => D.mueven([[0, c.x - d / 2, c.y], [1, c.x + d / 2, c.y + 2]]);
    await D.pellizcar(c, { d0: 100, d1: 80 });
    const flojo = (await E("pinzas")) === "en_capsula" && (await E("agarre_flojo"));
    for (const d of [88, 96, 104]) { await dos(d); await w(50); }
    const abrio = (await E("pinzas")) === "junto";
    for (let d = 96; d >= 48; d -= 8) { await dos(d); await w(40); }
    await w(120); const firme = (await E("pinzas")) === "en_capsula" && !(await E("agarre_flojo")), pell = await S("pellizco()");
    await D.sube(500);
    anota("9a · pellizcar flojo, abrir y volver a cerrar sin levantar los dedos: el segundo cierre agarra firme", flojo && abrio && firme, { flojo, abrio, firme, pell });
  }
  // 9 · las pinzas mal puestas
  await reinicia({ tela: "tripie", capsula: "tripie" }); await vista("pinzas");
  await arrastrarA("pinzas", "borde", 18); await vista("llevar");
  let ag = await D.pellizcar(await P("centro_capsula"), { d0: 100, d1: 80 });
  anota("9a · pinzas apretadas con poca presión: quedan flojas", (await E("pinzas")) === "en_capsula" && (await E("agarre_flojo")));
  await D.llevarPellizco(ag, await P("azulejo"), { pasos: 16 }); await D.sube(600);
  anota("9b · … al llevarla, la cápsula resbala, se rompe y se cuenta", (await errores("agarre_flojo")) === 1 && (await E("capsula")) === "rota" && await avisa(/resbaló/), { aviso: await aviso() });
  await foto("cel-error-resbala.png");
  // 10 · llena de más
  await reinicia(ENCENDIDO); await PON("C", { agua: 62, sal: 9.5, caliente: 90 }); await vista("capsula");
  anota("10 · cápsula a más de dos tercios: al hervir se derrama, se pierde sal y se cuenta", await hastaQue(async () => (await errores("llena_de_mas")) === 1, 20000) && await hastaQue(async () => (await E("sal_perdida_g")) > 0.5, 2000), { perdida: await E("sal_perdida_g") });
  await foto("cel-error-llena.png");
  // 11 · pesar caliente
  await reinicia({ tela: "tripie", capsula: "tripie" }); await PON("C", { caliente: 180 }); await vista("pinzas");
  await arrastrarA("pinzas", "borde", 18); await vista("completa");
  ag = await D.pellizcar(await P("centro_capsula"), { d0: 90, d1: 40 }); ag = await D.llevarPellizco(ag, await P("platillo"), { pasos: 20 }); await D.abrir(ag, 110);
  anota("11 · pesar la cápsula caliente: el fiel tiembla, no se queda quieto y se cuenta", (await E("en_platillo")) === "la_capsula" && await hastaQue(async () => (await errores("pesar_caliente")) === 1, 4000) && !(await E("fiel_quieto")), { en: await E("en_platillo"), capsula: await E("capsula") });
  await foto("cel-error-pesar-caliente.png");
  // 12 · dejar el mechero solo
  await reinicia(ENCENDIDO); await w(300);
  await evalua("Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); delete document.hidden; true");
  anota("12 · salir de la página con el mechero encendido: «nunca solo» y se cuenta", await hastaQue(async () => (await errores("dejar_solo")) === 1, 2000) && await avisa(/solo/), { aviso: await aviso() });
  await foto("cel-error-solo.png");
  // 13 · la arena al lavabo
  await reinicia({ ...FILTRO }); await VACIAR("A"); await PON("P", { arena: 10 }); await vista("residuos");
  await arrastrarA("papel_filtro", "tarja", 20);
  anota("13 · tirar el papel con arena en la tarja: se tapa, el agua se estanca y se cuenta", (await errores("arena_al_lavabo")) === 1 && (await E("tarja_tapada")) && await avisa(/lavabo/), { aviso: await aviso(), papel: await E("papel_filtro") });
  await foto("cel-error-tarja.png");
  const s = await S("sesion()"), trece = ["no_disolvio", "rebasar_el_papel", "papel_roto", "salpicar", "evaporar_turbio", "flama_alta_al_final", "sin_tela", "con_la_mano", "agarre_flojo", "llena_de_mas", "pesar_caliente", "dejar_solo", "arena_al_lavabo"];
  // (verter de golpe sin la guía también puede rebasar el papel: ese se cuenta otra vez, como en la vida real)
  anota("los 13 errores quedan contados en la evidencia", trece.every((e) => s.errores[e] >= 1), { errores: s.errores });
}

// ---------------------------------------------------------------- Conocer
// ---------------------------------------------------------------- realismo (14 dic): cada paso que era un toque ahora es el movimiento real.
// Por paso: el toque ya no lo hace (avisa el gesto), el gesto sí, y lo que sale mal con el gesto (de golpe, a medias) se nota.
if (va("realismo")) {
  await cel(); await evalua("document.getElementById('aviso-cerrar')?.click()");
  const toca = async (c) => { const p = await PC(c); await toque(p.x, p.y); return aviso(); };
  // vaciar_sal / vaciar_arena
  await reinicia({ en_platillo: "papel_sal", papel_g: 10 }); await vista("agua_vaso");
  anota("realismo «vaciar_sal»: un toque al papel no lo vacía (avisa que se lleva y se ladea)", /ládealo/.test(await toca("papel_pesar")) && (await E("sal_inicial_g")) === 0);
  { const pos = await D.llevar("papel", "papel_pesar"); const g = pos && await D.golpe("papel", pos); await w(300); const s1 = await E("sal_inicial_g"), a = await aviso(); await D.sube(500);
    anota("realismo «vaciar_sal»: ladearlo de golpe tira fuera (no cuenta) y avisa", !!g && s1 === 0 && /De golpe/.test(a), { s1, a }); }
  await hastaQue(async () => (await S("manos().papel.k")) === 0, 15000);      // el papel regresa solo al platillo: tomarlo a medio regreso falla (el dedo cae donde ya no está)
  anota("realismo «vaciar_sal»: llevarlo al vaso y ladearlo despacio lo vacía", await vaciarPapel("sal_inicial_g"), { sal: await E("sal_inicial_g") });
  await reinicia({ sal_inicial_g: 10, sal_suelta_g: 10, en_platillo: "papel_arena", papel_g: 10 }); await vista("agua_vaso");
  anota("realismo «vaciar_arena»: llevar y ladear el papel de la arena la vacía en el vaso", await vaciarPapel("arena_inicial_g"));
  // doblar
  await reinicia({}); await vista("papel");
  anota("realismo «doblar»: un toque al papel filtro no lo dobla", /Desliza/.test(await toca("papel_filtro")) && (await E("dobleces")) === 0);
  { const p = await PC("papel_filtro"); await arrastrar(p.x - 30, p.y, 70, 0, 8); }
  anota("realismo «doblar»: deslizar de orilla a orilla lo dobla a la mitad", (await E("dobleces")) === 1);
  { const p = await PC("papel_filtro"); await arrastrar(p.x - 30, p.y, 70, 0, 8); }
  { const p = await PC("papel_filtro"); await arrastrar(p.x - 30, p.y, 70, 0, 8); }
  anota("realismo «doblar»: con un dedo no se abre el cono (pide dos dedos)", (await E("dobleces")) === 2 && /dos dedos/.test(await aviso()));
  anota("realismo «doblar»: dos dedos que se separan lo abren en cono", await doblarPapel());
  // asentar
  await vista("filtro");
  anota("realismo «asentar»: un toque al embudo no asienta el papel", /Lleva el cono/.test(await toca("embudo")) && !(await E("papel_en_embudo")));
  { const p = await PC("papel_filtro"); await arrastrar(p.x, p.y, 60, 0, 8); }
  anota("realismo «asentar»: soltar el cono lejos del embudo lo deja en la mesa", !(await E("papel_en_embudo")) && (await E("papel_filtro")) === "mesa");
  await arrastrarA("papel_filtro", "boca_embudo", 18);
  anota("realismo «asentar»: llevar el cono al embudo lo asienta", await E("papel_en_embudo"));
  // mojar
  anota("realismo «mojar»: un toque a la piseta no moja el papel", /apriétala/.test(await toca("piseta")) && !(await E("papel_mojado")));
  anota("realismo «mojar»: llevar la piseta sobre el papel y apretar poco lo moja", await mojarPapel());
  await reinicia({ dobleces: 3, papel_en_embudo: true, papel_filtro: "embudo" }); await vista("filtro");
  { const pos = await D.llevar("piseta", "piseta"); if (pos) await D.golpe("piseta", pos); await w(300); await D.sube(500); }
  anota("realismo «mojar»: apretarla de golpe rompe el papel y se cuenta", (await E("papel_roto")) && (await errores("papel_roto")) === 1, { aviso: await aviso() });
  // guia
  await reinicia({ ...FILTRO, agitador: "vaso" }); await PON("A", { agua: 50 }); await vista("verter");
  anota("realismo «guia»: un toque al agitador no lo pasa al pico", /Saca el agitador/.test(await toca("agitador")) && (await E("agitador")) === "vaso");
  await arrastrarA("agitador", "punta_guia", 20);
  anota("realismo «guia»: llevar el agitador al pico del vaso lo deja de guía", (await E("agitador")) === "guia");
  // revisar a contraluz
  await reinicia({ ...FILTRO, filtrado_turbio: true }); await PON("B", { agua: 40, arena: 0.4 }); await vista("soporte");
  { const r = await aContraluz(); anota("realismo «revisar»: levantar el vaso a contraluz deja ver la nube del filtrado turbio", r.contraluz > 0.6 && /nube/.test(r.aviso), r); }
  anota("realismo «revisar»: al soltarlo, el vaso regresa bajo el embudo", (await S("manos().contraluz")) === 0);
  // cápsula al platillo, tela, cápsula a la tela, cápsula fría al platillo
  await reinicia({ capsula: "azulejo" }); await vista("azulejo");
  anota("realismo «capsula_platillo»: un toque a la cápsula no la pasa al platillo", /Lleva la cápsula/.test(await toca("capsula")) && (await E("capsula")) === "azulejo");
  await arrastrarA("capsula", "platillo", 18);
  anota("realismo «capsula_platillo»: llevarla al platillo la pone (el fiel se mueve)", (await E("capsula")) === "platillo" && (await E("en_platillo")) === "la_capsula");
  await vista("completa");
  await arrastrarA("capsula", "tela_tripie", 20);
  anota("realismo «capsula_tripie»: llevarla al tripié sin tela se ladea y se cuenta", (await errores("sin_tela")) === 1, { errores: (await S("sesion()")).errores });
  await hastaQue(async () => (await E("capsula")) === "azulejo", 3000);
  await vista("tela");
  anota("realismo «tela»: un toque a la tela no la pone en el tripié", /Lleva la tela/.test(await toca("tela")) && (await E("tela")) === "mesa");
  await arrastrarA("tela", "tela_tripie", 18);
  anota("realismo «tela»: llevarla al tripié la deja centrada", (await E("tela")) === "tripie");
  await reinicia({ capsula: "platillo", en_platillo: "la_capsula", tela: "tripie" }); await vista("completa");
  await arrastrarA("capsula", "tela_tripie", 20);
  anota("realismo «capsula_tripie»: llevarla del platillo a la tela la deja ahí y libera el platillo", (await E("capsula")) === "tripie" && (await E("en_platillo")) === "nada");
  await reinicia({ capsula: "azulejo", tela: "tripie" }); await vista("azulejo");
  await arrastrarA("capsula", "platillo", 18);
  anota("realismo «capsula_platillo2»: la cápsula fría se lleva del azulejo al platillo", (await E("capsula")) === "platillo");
}

// 18:25 (realismo ronda 2): las correcciones se hacen con el gesto real; inclinar sirve desde cualquier vista; vaciar la
// cuchara de golpe se puede y cuenta; la piseta enseña a apretarla; la mesa del fuego llega después del «listo»
if (va("ronda2")) {
  await cel(); await evalua("document.getElementById('aviso-cerrar')?.click()");
  const toca = async (c) => { const p = await PC(c); await toque(p.x, p.y); return aviso(); };
  anota("arranque en dos etapas: el mechero, la cápsula y las pinzas ya están (llegan después del «listo»)", await evalua("!!__separacion.mq() && __separacion.listo()"));
  // sal de más: se regresa con la cuchara
  await reinicia({ en_platillo: "papel_sal", papel_g: 10.6 }); await vista("balanza");
  anota("sal de más: un toque al papel no la quita (dice cómo: con la cuchara)", /cuchara/.test(await toca("papel_pesar")) && (await E("papel_g")) === 10.6, { a: await aviso() });
  { const pos = await D.llevar("cuchara", "frasco_sal"); let ok = false;
    if (pos) { await D.inclinar("cuchara", pos, 0.5); await w(900); await D.sube(400); ok = await hastaQue(async () => /Regresaste/.test(await aviso()), 5000); }
    const g = await E("papel_g");
    anota("sal de más: con la cuchara se recoge lo que sobra y regresa al frasco", !!pos && ok && g < 10.6 && g >= 9.9, { g, a: await aviso() }); }
  // cuchara de golpe: se puede, tira de más y cuenta
  await reinicia({ en_platillo: "papel_sal" }); await vista("balanza");
  { const pos = await D.llevar("cuchara", "frasco_sal"); if (pos) await D.golpe("cuchara", pos); await D.sube(600); }
  anota("vaciar la cuchara de golpe: se vacía y cuenta como error", await hastaQue(async () => (await errores("cuchara_de_golpe")) === 1, 3000), { errores: (await S("sesion()")).errores });
  // agua de más: la probeta a la tarja y se ladea
  for (const v of ["agua_vaso", "brazos"]) {
    await reinicia({ agua_probeta: 56 }); await vista(v);
    if (v === "agua_vaso") anota("agua de más: un toque a la probeta no la tira (dice: a la tarja)", /tarja/.test(await toca("probeta")) && (await E("agua_probeta")) === 56);
    const pos = await D.llevar("probeta", "probeta"), enTarja = (await E("probeta")) === "en_tarja";
    let r = { ok: false };
    if (pos) r = await D.dosificar("probeta", pos, { u: 0.55, hasta: async () => (await E("agua_probeta")) <= 50.3, max: 20000, cada: 25 });
    await D.sube(600);
    const a = await E("agua_probeta");
    anota(`agua de más (vista «${v}»): inclinar la probeta sobre la tarja la deja en 50 mL`, !!pos && enTarja && a >= 49.5 && a <= 50.5 && (await E("agua_mL")) === 0, { a, enTarja, pos: !!pos });
  }
  // inclinar desde otra vista (de arriba): la probeta con 50 mL al vaso
  await reinicia({ agua_probeta: 50, en_platillo: "nada", sal_inicial_g: 10, arena_inicial_g: 10, sal_suelta_g: 10 }); await vista("brazos");
  anota("desde arriba (vista «brazos»): llevar e inclinar la probeta vacía el agua en el vaso", await vaciarProbeta() && await hastaQue(async () => (await E("agua_mL")) > 45, 6000), { agua: await E("agua_mL") });
  // paso 6: la piseta sobre la boca, quieta: la mano enseña a apretarla
  await reinicia({ sal_inicial_g: 10, arena_inicial_g: 10, sal_suelta_g: 10 }); await vista("probeta");
  { const pos = await D.llevar("piseta", "piseta"); await w(1300); const a = await aviso(), m = await S("mano?.() ?? null").catch(() => null); await D.sube(500);
    anota("paso 6: con la piseta quieta sobre la boca, el aviso dice cómo apretarla", !!pos && /apriétala/i.test(a), { a, m }); }
}
// ---------------------------------------------------------------- Tlamatini, Amatl y «¿Por qué?» (23 dic)
// 24 dic (aviso de G): «deluxe» guardado en Ajustes abría en alta; el enlace manda sobre lo guardado
if (va("ajustes")) {
  // cada página nueva empieza con localStorage vacío (arriba): lo guardado se pone después de ese borrado, antes de que cargue la pieza
  const id = (await cdp("Page.addScriptToEvaluateOnNewDocument", { source: `try { localStorage.setItem("codice-ajustes", '{"v":1,"calidad":"deluxe"}'); } catch {}` })).result.identifier;
  const elegida = () => evalua("__separacion.tla().eleccion");
  await abrir(360, 800, true); const g = await elegida();
  await abrir(360, 800, true, "?captura=1&calidad=ligera"); const e = await elegida();
  await cdp("Page.removeScriptToEvaluateOnNewDocument", { identifier: id });
  anota("ajustes: «deluxe» guardado abre en deluxe, y el enlace manda sobre lo guardado", g === "deluxe" && e === "ligera", { guardado: g, enlace: e });
}
if (va("motores")) {
  await abrir(360, 800, true, "?bienvenida=0", 3);        // sin «captura»: sale el misterio, después de «Empezar»
  await evalua("(document.getElementById('empezar').click(), 1)"); await hastaQue(() => evalua("__separacion.listo() && !!document.getElementById('misterio')"), 40000); await w(600);
  anota("misterio: sale al abrir, con su pregunta", (await evalua("document.getElementById('misterio-titulo')?.textContent || ''")) === JSON.parse(readFileSync(new URL("../../../interactivos/separacion/separacion.json", import.meta.url), "utf8")).tlamatini.misterio.titulo);
  await foto("cel360-misterio.png");
  await tocarBoton("document.querySelector('#misterio button[value=investigar]')"); await w(600);
  anota("misterio: «Investigar» abre Guíame", (await S("guia()")).activa && !(await evalua("!!document.getElementById('misterio')")));
  anota("Tlamatini y Amatl: los datos se entienden completos", !(await evalua("__separacion.tlamatini().faltan.length + __separacion.tlamatini().sinEntender.length + __separacion.cuaderno().faltan.length")));
  await abrir(360, 800, true, "?captura=1", 3);
  const pq = () => evalua("__separacion.porque().estado().id"), k = (id) => evalua(`__separacion.L.guiame.findIndex((p) => p.id === "${id}")`);
  await evalua("__separacion.abrirGuia(true)"); await w(800);
  // «mojar» se cumple con el papel mojado: su pregunta sale después, no antes
  await evalua(`__separacion.irPaso(${await k("mojar")})`); await reinicia({ jinete_10: 1, sal_inicial_g: 10, arena_inicial_g: 10, agua_mL: 50, mezcla_ok: true, dobleces: 3, papel_en_embudo: true, papel_filtro: "embudo" }); await w(500);
  anota("«¿Por qué?»: antes de mojar el papel no sale su pregunta", (await pq()) !== "mojar_el_papel", { pq: await pq() });
  await evalua("(__separacion.E.papel_mojado = true, __separacion.cambio(), 1)");
  anota("«¿Por qué?»: con el papel mojado sale su pregunta", await hastaQue(async () => (await pq()) === "mojar_el_papel", 3000), { pq: await pq(), guia: await S("guia()") });
  await w(900); await foto("cel360-porque.png"); await tocarBoton("document.querySelector('.porque-boton')"); await foto("cel360-porque-abierto.png");
  anota("«¿Por qué?»: al tocarlo se lee qué pasó", (await evalua("document.querySelector('.porque-texto').textContent")).startsWith("Con unas gotas"));
  await reinicia({}); anota("«¿Por qué?»: al empezar de nuevo se quita", (await pq()) === null);
  await evalua("(__separacion.abrirGuia(false), __separacion.E.e_salpico = true, __separacion.cambio(), 1)");
  anota("«¿Por qué?»: al salpicar sale la del agitador", await hastaQue(async () => (await pq()) === "agitador_de_guia", 3000), { pq: await pq() });
  await reinicia({ sal_inicial_g: 10, arena_inicial_g: 10, agua_mL: 50 }); await w(500);
  const pag = JSON.parse(await evalua(`(async () => { for (let i = 0; i < 40; i++) { const p = (await __separacion.cuaderno().paginas()).find((x) => x.hallazgo === "heterogenea"); if (p) { const b = await createImageBitmap(p.imagen), c = document.createElement("canvas"); c.width = b.width; c.height = b.height; const g = c.getContext("2d"); g.drawImage(b, 0, 0); const d = g.getImageData(0, 0, b.width, b.height).data, col = new Set(); for (let n = 0; n < d.length; n += 400) col.add((d[n] >> 4) + "," + (d[n + 1] >> 4) + "," + (d[n + 2] >> 4)); return JSON.stringify({ titulo: p.titulo, colores: col.size }); } await new Promise((r) => setTimeout(r, 100)); } return "null"; })()`));
  anota("Amatl: la mezcla queda en el cuaderno con su foto (no en blanco)", pag?.titulo === "Una mezcla heterogénea" && pag.colores > 20, pag);
  await evalua("__separacion.abrirResumen(true)"); await w(300); await foto("cel360-resumen.png");
  anota("«Mi cuaderno» se alcanza desde Resumen y abre", await tocarBoton("document.querySelector('.cv-amatl-boton')") && await hastaQue(() => evalua("!!document.querySelector('dialog.cv-amatl[open]')"), 3000));
}

if (va("conocer")) {
  await cel();
  await evalua("document.getElementById('b-conocer').click()"); await w(400);
  await evalua("document.getElementById('b-recorrido').click()"); await w(1400);
  anota("recorrido de Conocer: ficha de la primera parte", !(await evalua("document.getElementById('ficha').hidden")) && (await S("seleccion()")) !== null, { sel: await S("seleccion()") });
  await foto("cel-conocer.png");
  const nf = await S("fichas()");
  for (let k = 1; k < nf; k++) { await evalua("document.getElementById('rec-sig').click()"); await w(250); }
  anota(`el recorrido llega a la última parte (${nf})`, (await evalua("document.getElementById('rec-num').textContent")) === `${nf} de ${nf}`);
  await evalua("document.getElementById('ficha-cerrar').click()"); await w(400);
}

// ---------------------------------------------------------------- Ponte a prueba y el reto
if (va("prueba")) {
  await cel();
  await evalua("document.getElementById('b-prueba').click()"); await w(400);
  const preguntas = await S("L.preguntas.length");
  for (let k = 0; k < preguntas; k++) {
    await evalua(`(() => { const q = __separacion.L.preguntas.find((p) => document.getElementById("prueba-cuerpo").textContent.includes(p[0]));
      [...document.querySelectorAll("#prueba-cuerpo .prueba-op")].find((b) => +b.dataset.k === q[2]).click(); })()`); await w(250);
    await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Siguiente|Ver resultado/.test(b.textContent))?.click()"); await w(250);
  }
  const ex = (await S("sesion()")).examenes.at(-1);
  anota(`examen: todas bien (${preguntas} preguntas de la práctica)`, ex && ex.bien === preguntas && ex.de === preguntas, { ex });
  await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Reto práctico/.test(b.textContent))?.click()"); await w(300);
  await foto("cel-reto-texto.png");
  await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Empezar reto|Repetir reto/.test(b.textContent))?.click()"); await w(900);
  anota("reto «filtrado limpio» activo: la mezcla ya disuelta y el papel plano", (await S("reto()")) === "filtrado_limpio" && (await ST()).mezcla_mL > 45 && (await E("dobleces")) === 0);
  await vista("papel"); await doblarPapel();
  await vista("filtro"); await arrastrarA("papel_filtro", "boca_embudo", 18);
  await mojarPapel();
  await vista("soporte"); await anilloA();
  await vista("verter"); await arrastrarA("agitador", "punta_guia", 20);
  await verterTodo("vaso_mezcla", "mezcla_mL", (s, bajando) => s.papel_nivel_mL > (bajando ? 12 : PAPEL_LLENO));
  anota("reto «filtrado limpio»: armar el filtro y verter con el agitador sin rebasar → logrado", await hastaQue(async () => (await S("sesion()")).retos.some((r) => r.ok), 40000), { r: (await S("sesion()")).retos, e: await ST() });
  await foto("cel-reto-logrado.png");
  await evalua("__separacion.prueba().abrir(false)"); await evalua("__separacion.abrirResumen(true)"); await w(400);
  await foto("cel-resumen.png");
  const txt = await evalua("document.getElementById('resumen-lista').textContent");
  anota("resumen con los errores de la práctica y la sal recuperada", /Sal recuperada/.test(txt), { txt: txt.slice(0, 400) });
}

// ---------------------------------------------------------------- compu: mouse y «Controles alternativos»
// ---------------------------------------------------------------- la mano holograma en la piseta (15 dic, interactivos/manos/)
if (va("manos")) {
  await cel(); await evalua("document.getElementById('aviso-cerrar')?.click()");
  const H = () => S("mano()");
  await reinicia({});
  anota("mano: se carga después del arranque", await hastaQue(async () => (await H()).lista, 8000), await H());
  let pos = await D.llevar("piseta", "piseta");
  pos = await D.inclinar("piseta", pos, 0.2); await w(500); const poco = await H();
  anota("mano: al apretar la piseta aparece en pose de apretar", poco.visible && poco.pose === "apretar", poco);
  pos = await D.inclinar("piseta", pos, 0.95); await w(500); const mucho = await H();
  anota("mano: se cierra más mientras más fuerte se aprieta y brilla con el agua saliendo", mucho.peso > poco.peso + 0.2 && mucho.meta > poco.meta, { poco: [poco.peso, poco.meta], mucho: [mucho.peso, mucho.meta], agua: await E("agua_probeta") });
  await foto("mano-piseta.png");
  await D.sube(0); let suelta = await H(); await hastaQue(async () => (suelta = await H()).fase !== "activa", 2000);   // en el primer cuadro después de soltar (150 ms fijos no alcanzaban con la PC lenta)
  anota("mano: al soltar la piseta se deshace en chispas", suelta.chispas && suelta.fase !== "activa", suelta);
  // Guíame: en el paso del agua la mano aprieta la piseta sola una vez
  await evalua("__separacion.abrirGuia(true)"); await w(1200);
  await evalua(`__separacion.irPaso(${ACCIONES.findIndex(([d]) => d === "agua")})`);
  await reinicia({ jinete_10: 1, sal_inicial_g: 10, arena_inicial_g: 10 });
  anota("Guíame: antes de echar el agua, la mano aprieta la piseta sola una vez", await hastaQue(async () => (await S("guia()")).id === "agua" && (await H()).demo, 5000), { guia: await S("guia()"), mano: await H() });
  await w(1500); await foto("mano-demo-piseta.png");
  await evalua("__separacion.abrirGuia(false)");
  // ---- 16 dic: una postura por objeto y el cerillo del mechero (mechero/cerillo.js), con las dos manos
  const HI = () => S("manoIzq()");
  await reinicia({}); await vista("brazos");
  { const p = await PC("pesa_100"); await D.baja(0, p.x, p.y); await w(40); for (let k = 1; k <= 6; k++) { await D.mueve(0, p.x + 6 * k, p.y); await w(40); } await w(350);
    const h = await H(); anota("mano: la pesa de la balanza se pellizca", h.visible && h.pose === "pellizcar", h); await D.sube(400); }
  await reinicia({}); await vista("collarin");
  { await D.girarAlrededor("aire", "collarin", 40, { pasos: 8 }); const h = await H(); anota("mano: el collarín se gira con los dedos (pose «girar»)", h.pose === "girar", h); }
  await reinicia({ tela: "tripie", capsula: "tripie" }); await vista("pinzas");
  { const p = await PC("pinzas"); await D.baja(0, p.x, p.y); await w(40); for (let k = 1; k <= 6; k++) { await D.mueve(0, p.x, p.y - 6 * k); await w(40); } await w(350);
    const h = await H(); anota("mano: las pinzas para crisol se toman con los dedos en los aros (pose «aros»)", h.visible && h.pose === "aros", h); await foto("mano-pinzas.png"); await D.sube(400); }
  await reinicia({ tela: "tripie", capsula: "tripie" }); await PON("C", { caliente: 95 }); await vista("tripie");
  { await tocarC("capsula"); const h = await H(); anota("mano: tocar la cápsula caliente la pone roja", h.peligro && (await E("capsula")) === "rota", h); await foto("mano-roja.png"); }
  await w(1600); await reinicia({}); await vista("mechero");
  anota("cerillo: guardado en su cajón, la caja en la mesa", (await E("cerillo")) === "guardado" && !(await ST()).cerillo_afuera);
  await D.sacar();
  { const h = await H(), i = await HI();
    anota("cerillo: jalarlo lo saca del cajón; la izquierda sostiene la caja y la derecha lo toma (pose «cerillo»)", (await ST()).cerillo_afuera && (await E("cerillo")) === "guardado" && i.visible && i.pose === "cerillo" && h.pose === "cerillo", { h: { visible: h.visible, pose: h.pose }, i: { visible: i.visible, pose: i.pose }, r: await S("raspar()") });
    anota("cerillo: ya afuera, la cámara se acerca a la lija", (await S("vista()")) === "raspar", { vista: await S("vista()") }); }
  await foto("cerillo-afuera.png");
  await D.raspar("cerillo", { ms: 1100, pasos: 22 });
  anota("cerillo: raspado despacio no prende (y lo dice)", (await E("cerillo")) === "guardado" && /despacio/.test(await aviso()), { aviso: await aviso(), r: await S("raspar()") });
  { const l = await P("lija"), h = await P("cabeza"), t0 = Date.now() / 1000;      // rápido, pero arriba de la lija
    await D.baja(0, h.x, h.y); await w(40);
    for (let k = 1; k <= 8; k++) { await D.mueve(0, h.x + (l.fuera.x - h.x) * k / 8, h.y + (l.fuera.y - h.y) * k / 8, t0 + 0.7 * k / 8); await w(60); }
    for (let k = 1; k <= 6; k++) { await D.mueve(0, l.fuera.x + (l.fueraA.x - l.fuera.x) * k / 6, l.fuera.y + (l.fueraA.y - l.fuera.y) * k / 6, t0 + 0.73 + 0.07 * k / 6); await w(12); }
    await D.sube(500);
    anota("cerillo: un jalón rápido fuera de la lija no prende (y lo dice)", (await E("cerillo")) === "guardado" && /lija/.test(await aviso()), { aviso: await aviso(), r: await S("raspar()") }); }
  await D.raspar("cerillo");
  anota("cerillo: un jalón rápido sobre la lija lo prende, como en el mechero", (await E("cerillo")) !== "guardado", { cerillo: await E("cerillo"), r: await S("raspar()") });
  await foto("cerillo-prendido.png");
  // la mano enseña el gesto en los pasos del Guíame (sacar el cerillo; una pieza con su postura)
  await reinicia({}); await evalua("__separacion.abrirGuia(true)"); await w(1200);
  for (const id of ["sacar", "gas"]) {
    await evalua(`__separacion.irPaso(${ACCIONES.findIndex(([d]) => d === id)})`);
    anota(`Guíame «${id}»: la mano hace sola el gesto una vez`, await hastaQue(async () => (await S("demos()")).includes(id), 5000), { demos: await S("demos()"), guia: await S("guia()") });
    await w(900); await foto(`mano-demo-${id}.png`);
  }
  await evalua("__separacion.abrirGuia(false)");
}

if (va("extras")) {
  // 16 dic (mono de A): a 360 × 640 la lista de pasos abierta no queda tapada ni baja hasta los botones
  await abrir(360, 640, true); await reinicia({}); await evalua("__separacion.abrirGuia(true)"); await w(600);
  await evalua("document.getElementById('pasos-barra').click()"); await w(600);
  const tapados = JSON.parse(await evalua(`JSON.stringify((() => { const ac = document.querySelector('.acciones').getBoundingClientRect(), c = document.getElementById('pasos').getBoundingClientRect();
    const t = [...document.querySelectorAll('#pasos-lista li:not([hidden]), #pasos-etapas button')].filter((li) => { const r = li.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !e || !li.contains(e); }).length;
    return { etapas: [...document.querySelectorAll('#pasos-etapas button')].map((b) => (b.click(), [b.textContent, document.querySelectorAll('#pasos-lista li:not([hidden])').length])), n: document.querySelectorAll('#pasos-lista li').length, chicos: [...document.querySelectorAll('#pasos-lista li, #pasos-etapas button')].filter((e) => { const r = e.getBoundingClientRect(); return r.height && (r.height < 44 || r.width < 44); }).length, tapados: t, tarjeta: Math.round(c.bottom), botones: Math.round(ac.top) }; })())`));
  anota("360 × 640: las cuatro etapas y los pasos de una se ven completos (nada encima), miden 44 px y no bajan hasta los botones", tapados.etapas.length === 4 && tapados.etapas.reduce((s, [, n]) => s + n, 0) === tapados.n && !tapados.chicos && tapados.tapados === 0 && tapados.tarjeta <= tapados.botones, tapados);
  await evalua("document.querySelectorAll('#pasos-etapas button')[2].click()"); await w(200);
  anota("360 × 640: la etapa más larga (Evaporar) tampoco baja hasta los botones", await evalua("document.getElementById('pasos').getBoundingClientRect().bottom <= document.querySelector('.acciones').getBoundingClientRect().top"));
  await foto("cel360-lista-pasos.webp");
  await evalua("__separacion.abrirGuia(false)");

  await abrir(1280, 720, false);
  await reinicia({});
  await evalua("document.getElementById('alternativos').open = true"); await w(200);
  const clic = async (id, n = 1) => { for (let i = 0; i < n; i++) { await evalua(`document.getElementById("${id}").click()`); await w(60); } await w(300); };
  await clic("a-p10-mas", 200);
  anota("compu: «Pesa de 10 g: más» lleva la pesa chica al 10", Math.abs((await E("jinete_10")) - 10) < 0.01, { j: await E("jinete_10") });
  for (let i = 0; i < 40 && (await E("papel_g")) < 9.9; i++) await clic("a-echar");
  anota("compu: «Echar una cucharada» pesa la sal con el fiel", (await E("papel_g")) >= 9.9 && (await E("papel_g")) <= 10.1, { g: await E("papel_g") });
  await clic("a-papel");
  anota("compu: «Papel al vaso» vacía la sal", (await E("sal_inicial_g")) > 9.8);
  await vista("completa");
  await arrastrarA("tela", "tela_tripie", 18);
  anota("compu: con el mouse se lleva la tela al tripié", (await E("tela")) === "tripie");
  await evalua("__separacion.abrirGuia(true)"); await w(1400);
  await foto("pc-guiame.png");
}

// kit/ajustes.js todavía no acepta «deluxe» (pedido a A en docs/carriles/C.md): el selector funciona, solo no se recuerda
for (let i; (i = consola.findIndex((c) => /«calidad» no acepta "deluxe"/.test(c))) >= 0;) consola.splice(i, 1);
await medirMotores(evalua, "separacion");
anota("sin errores en la consola", !consola.length && !(await evalua("(window.__errores || []).length")), { consola: consola.slice(0, 8), pagina: await evalua("JSON.stringify(window.__errores || [])") });
const malos = res.filter((r) => !r.ok);
writeFileSync(join(SALIDA, "resultado.json"), JSON.stringify({ fecha: new Date().toISOString(), calidad: process.env.CALIDAD || "auto", ok: res.length - malos.length, fallas: malos.length, res }, null, 2));
console.log(`\n${res.length - malos.length} ok, ${malos.length} fallas`);
ch.kill(); srv.close(); process.exit(malos.length ? 1 : 0);
