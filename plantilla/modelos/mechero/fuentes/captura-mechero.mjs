// captura-mechero.mjs — Prueba la página del mechero de Bunsen en Chrome sin ventana (CDP, sin dependencias; Node ≥ 22), como
// captura-termometro.mjs: celular vertical (412 × 915, táctil) y compu (1280 × 720); Guíame a 360/390/412 con DPR 3.
//     node plantilla/modelos/mechero/fuentes/captura-mechero.mjs [carpeta de salida]
//     (por defecto %TEMP%\carril-C\mechero-capturas)
// env: PUERTO (8003, carril C) · SOLO=grupo[,grupo]: arranque | toques | niveles | sonda | errores | guia | motores | conocer | prueba | manos | ronda2 | ancho | flama | caja | raspar8 | prende | zonas | alambre | contorno | extras | carrera | practicas | posturas | seguro | combustion | tubo | guia2
// Revisa: copias idénticas, arranque sin errores, toques reales en el 3D (prepararse, manguera, cerillo y arrastre a la
// boca, palanca, collarín, alambre), el alambre en la flama (cono, punto caliente, hollín), cada error con su consecuencia y
// su conteo, Guíame completa con el archivo de datos y el revisor de blindaje, Conocer, Ponte a prueba con los 4 retos y
// la evidencia.
import "../../kit-instrumentos/fuentes/armado-al-dia.mjs";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, mkdtempSync, readFile, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { COPIAS } from "./copiar-a-la-pagina.mjs";
import { crearRevisor, leerPNG, brillo } from "../../kit-instrumentos/fuentes/blindaje.mjs";
import { abrirChrome } from "../../kit-instrumentos/fuentes/chrome-temporal.mjs";
import { medirMotores } from "../../balanza/fuentes/medir-motores.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url));
const SITIO = join(AQUI, "..", "..", "..", "interactivos");
const PUERTO = +(process.env.PUERTO || 8003);
const SALIDA = process.argv[2] || join(tmpdir(), "carril-C", "mechero-capturas");
const SOLO = (process.env.SOLO || "").split(",").filter(Boolean);
// TANDA=1|2 (22 dic 2026, carril D, con visto bueno del coordinador): la suite completa pasa de 30 min, así que se corre
// en dos tandas, cada una con su Chrome nuevo. La 1 son los grupos de TANDA_1; la 2, TODOS los demás (un grupo nuevo cae
// en la 2 sin tocar nada). Sin TANDA corre todo, como siempre; SOLO sigue mandando si no hay TANDA.
const TANDA = +(process.env.TANDA || 0), TANDA_1 = ["guia","manos","sonda","guia2"];
if (![0, 1, 2].includes(TANDA)) { console.error("TANDA debe ser 1 o 2"); process.exit(2); }
let grupoPulso = "";
const va = (g) => { const si = TANDA ? (TANDA === 1) === TANDA_1.includes(g) : !SOLO.length || SOLO.includes(g); if (si) grupoPulso = g; return si; };
mkdirSync(SALIDA, { recursive: true });
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".glb": "model/gltf-binary", ".webp": "image/webp", ".json": "application/json", ".woff2": "font/woff2", ".ogg": "audio/ogg", ".mp3": "audio/mpeg" };
const srv = createServer((q, r) => {
  const u = decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html"), f = join(...(u.startsWith("/contenido/") ? [SITIO, "..", ".."] : /^\/(interfaz|pagina)\//.test(u) ? [SITIO, ".."] : [SITIO]), u);   // los textos de «¿Por qué?» viven en contenido/
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(PUERTO);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, +(process.env.TOPE_MS || 2700000));

const ch = abrirChrome(["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`,
  "--hide-scrollbars", ...(process.env.GPU ? [] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"]), "about:blank"]);
// 27 dic: medidas que solo corren si se piden. ANCHO=433|1366|1920 en Guíame; TAM=360|433|1366|1920 cambia la pantalla de los demás grupos (412 si no); GPU=1 usa la tarjeta de video de la PC
const MAS = /** @type {[number, number, boolean][]} */ (process.env.ANCHO ? [[433, 872, true], [1366, 768, false], [1920, 1080, false]] : []);
const TAM = /** @type {Record<string, [number, number, boolean]>} */ ({ 360: [360, 800, true], 433: [433, 872, true], 1366: [1366, 768, false], 1920: [1920, 1080, false] })[process.env.TAM || ""] || [412, 915, true];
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
  await medirMotores(evalua, "mechero");
  MOVIL = movil; VP = { w: ancho, h: alto };
  await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: dpr, mobile: movil });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil, maxTouchPoints: movil ? 5 : 1 });
  await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/mechero/index.html${conCalidad(consulta)}` });
  for (let i = 0; i < 80; i++) { if (await evalua("!!window.__mechero && (__mechero.listo() || !document.getElementById('portada').hidden)").catch(() => false)) break; await w(400); }
  await w(1500);
  if (process.env.FRENO) await cdp("Emulation.setCPUThrottlingRate", { rate: +process.env.FRENO });      // como un celular lento
  await pulso();
}
const cel = () => abrir(...TAM);
async function puntero(tipo, x, y) {
  if (MOVIL) await cdp("Input.dispatchTouchEvent", { type: { abajo: "touchStart", mover: "touchMove", arriba: "touchEnd" }[tipo], touchPoints: tipo === "arriba" ? [] : [{ x, y }] });
  else await cdp("Input.dispatchMouseEvent", { type: { abajo: "mousePressed", mover: "mouseMoved", arriba: "mouseReleased" }[tipo], x, y, button: "left", buttons: tipo === "arriba" ? 0 : 1, clickCount: 1 });
}
async function toque(x, y) { await puntero("abajo", x, y); await w(60); await puntero("arriba", x, y); await w(500); }
// ronda 2 (dos manos): un jalón de `de` a `a` en `ms`, con la hora del dedo (CDP tarda más que un dedo)
async function jalon(de, a, ms = 70, pasos = 6) {
  const t0 = Date.now() / 1000, pt = (k) => ({ x: de.x + (a.x - de.x) * k / pasos, y: de.y + (a.y - de.y) * k / pasos });
  const ir = (tipo, k) => MOVIL
    ? cdp("Input.dispatchTouchEvent", { type: tipo, timestamp: t0 + ms / 1000 * k / pasos, touchPoints: tipo === "touchEnd" ? [] : [pt(k)] })
    : cdp("Input.dispatchMouseEvent", { type: tipo, timestamp: t0 + ms / 1000 * k / pasos, ...pt(k), button: "left", buttons: tipo === "mouseReleased" ? 0 : 1, clickCount: 1 });
  await ir(MOVIL ? "touchStart" : "mousePressed", 0); await w(30);
  for (let k = 1; k <= pasos; k++) { await ir(MOVIL ? "touchMove" : "mouseMoved", k); await w(ms / pasos); }
  await ir(MOVIL ? "touchEnd" : "mouseReleased", pasos); await w(500);
}
async function trazo(pts) {          // pts: [[x, y, ms desde el inicio], …], con la hora del dedo
  const t0 = Date.now() / 1000, ev = (tipo, [x, y, t]) => MOVIL
    ? cdp("Input.dispatchTouchEvent", { type: tipo, timestamp: t0 + t / 1000, touchPoints: tipo === "touchEnd" ? [] : [{ x, y }] })
    : cdp("Input.dispatchMouseEvent", { type: tipo, timestamp: t0 + t / 1000, x, y, button: "left", buttons: tipo === "mouseReleased" ? 0 : 1, clickCount: 1 });
  await ev(MOVIL ? "touchStart" : "mousePressed", pts[0]); await w(30);
  for (let i = 1; i < pts.length; i++) { await ev(MOVIL ? "touchMove" : "mouseMoved", pts[i]); await w(Math.max(8, pts[i][2] - pts[i - 1][2])); }
  await ev(MOVIL ? "touchEnd" : "mouseReleased", pts.at(-1)); await w(500);
}
const recta = (a, b, t0, t1, n = 8) => Array.from({ length: n + 1 }, (_, k) => [a.x + (b.x - a.x) * k / n, a.y + (b.y - a.y) * k / n, t0 + (t1 - t0) * k / n]);
// sacar el cerillo del cajón (a lo largo de la caja) y rasparlo rápido sobre la lija que se ve (o fuera de ella, o despacio)
async function sacar() { const p = await P("sacar"); await arrastrar(p.x, p.y, p.dx * 1.2, p.dy * 1.2, 10); await w(500); }
// 18:25: como la mano real, toma el cerillo por la cabeza (donde haya quedado), lo lleva despacio al inicio y da el trazo
async function rasparLija({ fuera = false, ms = 70 } = {}) {
  const l = await P("lija"), h = await P("cabeza"), de = fuera ? l.fuera : l.de, a = fuera ? l.fueraA : l.a;
  await trazo([...recta(h, de, 0, 700, 8), ...recta(de, a, 730, 730 + ms, 6).slice(1)]); await w(300);   // se acomoda despacio
}
async function sacarYRaspar(o) { await sacar(); await rasparLija(o); }
async function arrastrar(x, y, dx, dy, pasos = 12) {
  await puntero("abajo", x, y);
  for (let k = 1; k <= pasos; k++) { await puntero("mover", x + (dx * k) / pasos, y + (dy * k) / pasos); await w(30); }
  await puntero("arriba", x + dx, y + dy); await w(700);
}
const M = (expr) => evalua(`JSON.stringify(__mechero.${expr})`).then((t) => (t === undefined ? undefined : JSON.parse(t)));
const E = (campo) => M(`E.${campo}`);
// los pasos de Tlamatini: elegir una opción (k), leer la tarjeta y «Seguir»
const botonPaso = async (js) => { const b = await evalua(`(() => { const b = ${js}; if (!b) return null; b.scrollIntoView({ block: "nearest" }); const q = b.getBoundingClientRect(), x = q.x + q.width / 2, y = q.y + q.height / 2; return { x, y, libre: b.contains(document.elementFromPoint(x, y)) }; })()`); if (!b?.libre) return false; await toque(b.x, b.y); return true; };
const elige = (k) => botonPaso(`document.querySelectorAll("#paso-acciones .kit-respuesta-ops .boton")[${k}]`);
const seguir = () => botonPaso(`[...document.querySelectorAll("#paso-acciones button")].find((b) => b.textContent === "Seguir")`);
const textoPaso = () => evalua("document.getElementById('paso-texto').textContent");
const errores = async (e) => (await M("sesion()")).errores[e] || 0;
// «Adelantar el tiempo» con un toque real, si está a la vista
const botonDe = async (id) => JSON.parse(await evalua(`JSON.stringify((() => { const b = document.getElementById("${id}"); return b && b.offsetParent ? b.getBoundingClientRect() : null; })())`));
async function adelantar() { const b = await botonDe("b-adelantar"); if (b) await toque(b.x + b.width / 2, b.y + b.height / 2); return !!b; }
async function hastaQue(f, ms = 8000) { for (let t = 0; t < ms; t += 100) { if (await f()) return true; await w(100); } return false; }
// los Guíame (el del mechero y los de las dos prácticas) se recorren completos, con toques reales, en los tres anchos de
// celular y en PC (18 dic: 1552 × 762, la pantalla donde a Gato le tronó «Combustión»); ANCHO=412 corre uno solo
const TAMANOS = [[360, 800, true], [390, 844, true], [412, 915, true], [1552, 762, false], ...MAS].filter(([a]) => !process.env.ANCHO || +process.env.ANCHO === a);
const res = [];
const anota = (prueba, ok, extra = {}) => { res.push({ prueba, ok: !!ok, ...extra }); console.log(ok ? "ok " : "FALLA", prueba, Object.keys(extra).length ? JSON.stringify(extra) : ""); };
const vista = async (n) => { await evalua(`__mechero.irA("${n}", true)`); await w(900); };
const aviso = () => evalua("document.getElementById('aviso').hidden ? '' : document.getElementById('aviso-texto').textContent");
// 14 dic (lista de realismo): la manguera se revisa recorriéndola con el dedo (de = 0…1 y a = 0…1: qué tramo) y, agrietada,
// se cambia jalándola fuera de las boquillas y llevando la nueva hasta el tope
// mirar: lo que el alumno ve mientras pasa el dedo; devuelve si lo vio en algún momento (el aviso dura 3 s: leerlo al soltar llega tarde en una máquina lenta)
async function recorrer(de = 0, a = 1, mirar = null) {
  let vio = false;
  const eje = await P("manguera_eje"), n = eje.length - 1, en = (k) => { const i = Math.min(n - 1, Math.floor(k * n)), u = k * n - i; return { x: eje[i].x + (eje[i + 1].x - eje[i].x) * u, y: eje[i].y + (eje[i + 1].y - eje[i].y) * u }; };
  de = Math.max(0.14, de);            // en la punta de la llave el dedo agarraría la palanca
  const p0 = en(de); await puntero("abajo", p0.x, p0.y); await w(40);
  for (let k = 1; k <= 20; k++) { const q = en(de + (a - de) * k / 20); await puntero("mover", q.x, q.y); await w(30); if (mirar && !vio) vio = await mirar(); }
  const q = en(a); await puntero("arriba", q.x, q.y); await w(600);
  return vio;
}
async function cambiarManguera() {
  const m = await P("manguera"); await arrastrar(m.x, m.y, 0, 90, 12);
  const m2 = await P("manguera"), c = await P("manguera_casa"); await arrastrar(m2.x, m2.y, c.x - m2.x, c.y - m2.y, 14);
}
const reinicia = async (o = {}) => { await evalua(`(__mechero.empezarDe(${JSON.stringify(o)}), __mechero.cambio(), true)`); await w(300); };
const LISTO = { listo_cabello: true, listo_bata: true, listo_lentes: true, listo_mesa: true, manguera_revisada: true };
const P = (que) => M(`pantalla("${que}")`);
// prepararse con la tarjeta (como el alumno)
async function prepararse() {
  await evalua("document.getElementById('preparar').open = true"); await w(250);
  for (const b of ["listo_cabello", "listo_bata", "listo_lentes", "listo_mesa"]) {
    if (await E(b)) continue;                       // ya marcada: no se desmarca
    const r = JSON.parse(await evalua(`JSON.stringify(document.querySelector('[data-listo="${b}"]').getBoundingClientRect())`));
    await toque(r.x + r.width / 2, r.y + r.height / 2);
  }
  await w(700);
}
// encender con la mano: raspar, arrastrar el cerillo a la boca, abrir la palanca
async function encender() {
  await sacarYRaspar(); await w(800);
  const k = await P("cerillo"), b = await P("boca"); await arrastrar(k.x, k.y, b.x - k.x, b.y - k.y, 16);
  await llaveA(85, 90);
  return hastaQue(() => E("encendido"), 4000);
}
// 13 dic (kit/gestos.js): la llave y el collarín se giran. La palanca: el dedo da vuelta alrededor de su eje en el plano de
// la mesa (como captura-separacion.mjs); girar hacia la izquierda (grados negativos en la mesa) cierra
async function girarLlave(grados, n = 14) {
  const p = await P("llave_punta");
  await puntero("abajo", p.x, p.y); await w(30);
  let q = p;
  // el dedo se detiene en la orilla del vidrio (a 360 px la palanca cerrada queda junto al borde derecho)
  const dentro = (r) => ({ x: Math.min(VP.w - 3, Math.max(3, r.x)), y: Math.min(VP.h - 3, Math.max(3, r.y)) });
  // casi cerrada, la palanca apunta a la cámara: 40° mueven la punta 5 px (menos que la zona muerta). El dedo sigue la
  // tangente 4 veces más lejos, como un dedo real que barre de más; el ángulo se mide alrededor del eje, así llega al tope
  const lejos = grados < 0 && Math.abs(p.grados) < 20 ? 4 : 1;
  for (let k = 1; k <= n; k++) { const r = await P(`llave_punta:${p.grados + grados * k / n}`); q = dentro({ x: p.x + (r.x - p.x) * lejos, y: p.y + (r.y - p.y) * lejos }); await puntero("mover", q.x, q.y); await w(30); }
  await puntero("arriba", q.x, q.y); await w(500);
}
const giros = [];                 // cómo fue quedando la llave en los últimos giros (sale en la falla de «sin errores»)
async function llaveA(lo, hi) {
  for (let i = 0; i < 8; i++) {
    const v = await E("llave"); if (v >= lo && v <= hi) return true;
    // a un tope se gira de más, como la mano (el tope detiene la palanca); el centro y el paralaje comen unos grados.
    // Al cerrar, solo 25° de más: con 60 el dedo salía del lienzo a 390 px y la palanca se quedaba en 30° (fuga)
    await girarLlave(hi <= 0 ? -v - 25 : lo >= 85 ? 120 - v : ((lo + hi) / 2 - v) * 0.9);
    giros.push([+v.toFixed(1), +(await E("llave")).toFixed(1), (await M("guia()")).id]); if (giros.length > 12) giros.shift();
  }
  const v = await E("llave"); return v >= lo && v <= hi;
}
// el collarín: el dedo cae en él, sale a un radio y da la vuelta alrededor del tubo (grados de dedo; + abre, − cierra)
async function girarCollarin(grados, { radio = 36, pasos = 12 } = {}) {
  const p = await P("collarin"), o = await P("collarin_eje");
  const en = (a) => ({ x: o.x + radio * Math.cos(a * Math.PI / 180), y: o.y + radio * Math.sin(a * Math.PI / 180) });
  await puntero("abajo", p.x, p.y); await w(50);
  const a0 = en(90);
  for (let k = 1; k <= 4; k++) { await puntero("mover", p.x + (a0.x - p.x) * k / 4, p.y + (a0.y - p.y) * k / 4); await w(28); }
  for (let k = 1; k <= pasos; k++) { const q = en(90 - grados * k / pasos); await puntero("mover", q.x, q.y); await w(28); }
  await puntero("arriba", en(90 - grados).x, en(90 - grados).y); await w(450);
}
// de a poco, mirando la flama (pasarse de aire la apaga), como el alumno
const aireAzul = async () => { for (let k = 0; k < 10 && (await E("tipo_de_flama")) !== "azul"; k++) await girarCollarin(12); return (await E("tipo_de_flama")) === "azul"; };
const aireCerrado = async () => { for (let k = 0; k < 4 && (await E("collarin")) > 5; k++) await girarCollarin(-220, { pasos: 18 }); return (await E("collarin")) <= 5; };
// el alambre a cierta altura (mm sobre la boca), arrastrando las pinzas arriba o abajo
async function alambreA(mm) {
  for (let i = 0; i < 4; i++) {
    const d = mm - (await E("sonda_mm")); if (Math.abs(d) <= 3) return true;
    const s = await M("nuez()"), k = await M("pxPorMm()");      // 16 dic: como la persona, por la nuez del soporte (no encima de la flama)
    await arrastrar(s.x, s.y, 0, -Math.max(-260, Math.min(260, d * k)), 14);
  }
  return Math.abs(mm - (await E("sonda_mm"))) <= 3;
}

// ---------------------------------------------------------------- copias
{
  const igual = (a, b) => { try { return readFileSync(a).equals(readFileSync(b)); } catch { return false; } };
  const malas = COPIAS.filter(([de, , a]) => !igual(de, a)).map(([, a]) => a);
  anota("la página trae copias idénticas de mechero.json, los tres niveles del modelo y la portada", malas.length === 0, { malas });
}

// ---------------------------------------------------------------- portada y arranque
if (va("arranque")) {
  await abrir(412, 915, true, "");
  await foto("cel-portada.png");
  await evalua("document.getElementById('empezar').click()");
  await hastaQue(() => evalua("__mechero.listo()"), 30000); await w(2000);
  anota("arranca desde la portada", await evalua("__mechero.listo() && document.getElementById('cargando').hidden"));
  anota("el kit entiende todo el archivo de datos", (await M("L.faltan")).length === 0 && (await M("L.sinEntender")).length === 0, { faltan: await M("L.faltan"), sinEntender: await M("L.sinEntender") });
  anota("estado inicial: apagado, llave y collarín cerrados, cerillo en su caja, sin prepararse", (await E("tipo_de_flama")) === "apagada" && (await E("llave")) === 0 && (await E("collarin")) === 0 && (await E("cerillo")) === "guardado" && !(await M("estado().persona_lista")));
  anota("la vista 3D no está vacía", !(await M("sonda3d()"))?.plano);
  anota("sin botones sueltos: los controles del mechero están solo en «Controles alternativos»", await evalua("!document.getElementById('alternativos').open && ['a-cerillo','a-gas','a-aire','a-manguera'].every((i) => document.getElementById(i).closest('details#alternativos'))"));
  await foto("cel-inicio.png");
}

// ---------------------------------------------------------------- toques reales en el 3D
if (va("toques")) {
  await cel();
  await prepararse();
  anota("Prepárate: cuatro toques en la tarjeta (cabello, bata, lentes, mesa) → 4 de 4", (await M("estado().persona_lista")) && (await E("listo_mesa")) && /4 de 4/.test(await evalua("document.getElementById('preparar-n').textContent")));
  const m = await P("manguera"); await toque(m.x, m.y);
  anota("realismo «manguera»: un toque no la revisa (avisa que se recorre)", !(await E("manguera_revisada")) && /Recorre/.test(await aviso()), { bajo: await M(`bajo(${m.x}, ${m.y})`), aviso: await aviso() });
  await recorrer(0, 0.5);
  anota("realismo «manguera»: recorrer solo la mitad no cuenta", !(await E("manguera_revisada")) && /completa/.test(await aviso()), { aviso: await aviso() });
  await recorrer(0, 1);
  anota("realismo «manguera»: recorrerla de punta a punta la revisa", await E("manguera_revisada"));
  await w(1800); await vista("completa");
  { const c = await P("caja"); await toque(c.x, c.y); }
  anota("un toque a la caja ya no prende: pide sacar un cerillo", (await E("cerillo")) === "guardado" && /Saca un cerillo/.test(await aviso()), { aviso: await aviso() });
  await sacarYRaspar();
  anota("raspar el cerillo en la caja lo prende (encendido en la mano)", (await E("cerillo")) === "encendido_lejos");
  // al tomar el cerillo la cámara se acerca a la caja y a la boca; con el cerillo en la boca vuelve a «Ver todo» (la llave)
  const camQuieta = async () => { await w(300); for (let t = 0; t < 40 && (await M("viajando()")); t++) await w(100); await w(200); };
  await camQuieta();
  anota("al tomar el cerillo la cámara se acerca (vista «cerillo»)", (await M("vista()")) === "cerillo");
  const k = await P("cerillo"), b = await P("boca"); await arrastrar(k.x, k.y, b.x - k.x, b.y - k.y, 16);
  anota("arrastrar el cerillo a la boca del tubo lo deja ahí", (await E("cerillo")) === "encendido_en_la_boca");
  await camQuieta();
  anota("con el cerillo en la boca la cámara vuelve a «Ver todo»: la llave queda a la vista", (await M("vista()")) === "completa");
  anota("«Ver todo»: ninguna pieza cortada ni tapada por la tarjeta o los chips (CAM.verTodo)", (await M("cortadas()")).length === 0, { cortadas: await M("cortadas()") });
  const l = await P("palanca"); await toque(l.x, l.y);
  anota("un toque a la palanca no abre el gas: pide girarla", (await E("llave")) === 0 && /Gira la palanca/.test(await aviso()), { aviso: await aviso() });
  await llaveA(85, 90);
  anota("girar la palanca alrededor de su eje abre el gas y prende: flama amarilla (collarín cerrado)", await hastaQue(async () => (await E("tipo_de_flama")) === "luminosa", 4000), { t: await E("tipo_de_flama"), llave: await E("llave") });
  anota("encendido con el cerillo primero: casi sin gas suelto y sin llamarada", (await errores("gas_antes")) === 0);
  await foto("cel-amarilla.png");
  const cam0 = await M("cam()"), ca = await P("collarin"); await toque(ca.x, ca.y);
  anota("un toque al collarín no lo mueve: pide girarlo", (await E("collarin")) === 0 && /Gira el collarín/.test(await aviso()), { aviso: await aviso() });
  anota("girar el collarín alrededor del tubo abre el aire: flama azul", await aireAzul(), { collarin: await E("collarin") });
  anota("con el dedo en un control la cámara no gira", JSON.stringify(await M("cam()")) === JSON.stringify(cam0));
  await vista("flama"); await foto("cel-azul.png"); await vista("completa");
  await llaveA(0, 0);
  anota("girar la palanca de regreso cierra el gas: se apaga", await hastaQue(async () => (await E("tipo_de_flama")) === "apagada", 3000));
  // ninguna pieza se pierde: el cerillo prendido que queda lejos regresa solo a la mano (quemador.js, a más de 20 cm)
  await reinicia(LISTO); await vista("completa"); { await sacarYRaspar(); }
  await evalua("(__mechero.partes.mechero_cerillo.position.y += 2, __mechero.cambio(), true)");
  anota("rescate: el cerillo perdido lejos de la mesa regresa solo", (await E("cerillo")) === "encendido_lejos" && await hastaQue(async () => (await evalua("__mechero.partes.mechero_cerillo.position.y")) < 1, 3000), { cerillo: await E("cerillo"), y: await evalua("__mechero.partes.mechero_cerillo.position.y") });
}

// ---------------------------------------------------------------- 22 dic: ligera, alta y deluxe (Tlahcuilo): baja lo que se ve, nunca lo que se hace
if (va("niveles")) {
  const elige = async (n) => {
    await evalua(`(document.getElementById('alternativos').open = true, document.querySelector('#nivel-sel [data-nivel="${n}"]').click(), true)`);
    const ok = await hastaQue(() => evalua(`__mechero.tla().nivel === "${n}" && !__mechero.tla().cambiando`), 40000);
    await evalua("(document.getElementById('alternativos').open = false, true)"); await w(500); return ok;
  };
  // el color que se ve en un cuadro de la pantalla: el promedio y el pixel más rojo
  const color = async (x, y, m = 5) => {
    const r = await cdp("Page.captureScreenshot", { format: "png", clip: { x: x - m, y: y - m, width: 2 * m, height: 2 * m, scale: 1 } }), { w: an, h: al, n, d } = leerPNG(Buffer.from(r.result.data, "base64"));
    const s = [0, 0, 0]; let rojo = 0; for (let i = 0; i < an * al; i++) { const p = [0, 1, 2].map((k) => d[i * n + k]); p.forEach((v, k) => { s[k] += v / (an * al); }); rojo = Math.max(rojo, p[0] - p[2]); }
    return { rgb: s.map(Math.round), rojo };
  };
  const toca = {}, azules = {};
  await abrir(360, 800, true, "?captura=1");
  await evalua("(document.getElementById('alternativos').open = true, document.getElementById('nivel-sel').scrollIntoView({ block: 'center' }), true)"); await w(400);
  const bot = JSON.parse(await evalua("JSON.stringify([...document.querySelectorAll('#nivel-sel button')].map((b) => { const r = b.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right), Math.round(r.height)]; }))"));
  anota("niveles: los cuatro botones caben a 360 px y miden al menos 44 px de alto", bot.length === 4 && bot.every(([a, b, h]) => a >= 0 && b <= 360 && h >= 44), { bot });
  await foto("cel-360-selector.png");
  await cel();
  for (const n of ["ligera", "alta", "deluxe"]) {
    anota(`niveles · ${n}: el selector lo pone`, (await elige(n)) && await evalua(`document.querySelector('#nivel-sel [data-nivel="${n}"]').getAttribute('aria-pressed') === 'true'`), await evalua("({ nivel: __mechero.tla().nivel, historia: (__mechero.tla().historia || []).slice(-3) })"));
    anota(`niveles · ${n}: el aire tiembla ${n === "deluxe" ? "apagado (pendiente de A)" : n === "ligera" ? "apagado (24 dic, coordinador: en ligera no)" : "encendido"}`, (await M("temblorActivo()")) === (n === "alta"));
    await reinicia({ ...LISTO, manguera_revisada: false }); await vista("completa"); await foto(`cel-nivel-${n}-completa.png`);
    const puntos = {}; for (const q of ["caja", "palanca", "collarin", "manguera"]) { const p = await P(q); puntos[q] = await M(`bajo(${p.x}, ${p.y})`); }
    toca[n] = JSON.stringify(puntos);
    await recorrer(0, 1); const manguera = await E("manguera_revisada"); await w(1500); await vista("completa");
    const prende = await encender(), azul = await aireAzul(); await vista("flama"); await foto(`cel-nivel-${n}-azul.png`); { const b = await P("boca"); azules[n] = (await color(b.x, b.y - 26)).rgb; } await vista("completa");
    const baja = await alambreA(30), rojo = await hastaQue(() => E("alambre_rojo"), 9000); await vista("flama"); await foto(`cel-nivel-${n}-alambre.png`); const s = await M("sondaPantalla()"), brilla = await color(s.x, s.y, 9);
    anota(`niveles · ${n}: el alambre se ve al rojo`, brilla.rojo > 90, brilla); await vista("completa");
    await alambreA(170); await llaveA(0, 0); const apaga = await hastaQue(async () => (await E("tipo_de_flama")) === "apagada", 3000);
    anota(`niveles · ${n}: mismas interacciones con el dedo (manguera, cerillo, llave, collarín, alambre, cerrar)`, manguera && prende && azul && baja && rojo && apaga, { manguera, prende, azul, baja, rojo, apaga });
  }
  anota("niveles: la flama azul se ve igual de azul en los tres", ["alta", "deluxe"].every((n) => azules[n][2] - azules[n][0] > 12 && azules[n].every((v, k) => Math.abs(v - azules.ligera[k]) < 22)), azules);
  anota("niveles: bajo el dedo queda la misma pieza en los tres", toca.ligera === toca.alta && toca.alta === toca.deluxe, toca);
  await reinicia({ ...LISTO, llave: 70, collarin: 55, encendido: true }); await w(500);
  const lee = async () => JSON.stringify([await E("llave"), await E("collarin"), await E("tipo_de_flama")]), antes = await lee();
  await elige("ligera");
  anota("niveles: cambiar con la flama prendida no mueve nada de la práctica", (await lee()) === antes, { antes, despues: await lee() });
}

// ---------------------------------------------------------------- el alambre en la flama
if (va("sonda")) {
  await cel(); await reinicia({ ...LISTO, llave: 90, collarin: 50, encendido: true });
  await w(800);
  anota("el alambre empieza arriba, fuera de la flama", (await E("sonda_mm")) >= 160 && (await E("sonda_c")) < 60);
  anota("arrastrar las pinzas baja el alambre a la punta del cono", await alambreA(30), { mm: await E("sonda_mm") });
  const rojo = await hastaQue(() => E("alambre_rojo"), 8000);
  anota("en el punto más caliente se pone al rojo (> 900 °C)", rojo && (await E("en_punto_caliente")), { c: await E("sonda_c") });
  await vista("flama"); await foto("cel-alambre-rojo.png"); await vista("completa");
  await alambreA(6);
  anota("dentro del cono azul: casi no se calienta y se cuenta", await hastaQue(async () => (await errores("dentro_del_cono")) === 1, 5000) && /cono/.test(await aviso()), { c: await E("sonda_c"), aviso: await aviso() });
  await alambreA(170);
  // flama amarilla: el alambre se tizna
  await reinicia({ ...LISTO, llave: 90, collarin: 0, encendido: true }); await w(400);
  await alambreA(60);
  anota("con la flama amarilla se tizna de hollín y se cuenta", await hastaQue(async () => (await errores("calentar_con_amarilla")) === 1, 5000) && (await E("hollin")), { aviso: await aviso() });
  await foto("cel-hollin.png");
  await evalua("document.getElementById('alternativos').open = true"); await w(200);
  const h0 = await E("sonda_mm"); await evalua("document.getElementById('a-subir').click()"); await w(150);
  anota("▲ de «Controles alternativos» sube el alambre 5 mm", (await E("sonda_mm")) === h0 + 5);
}

// ---------------------------------------------------------------- errores con consecuencia
if (va("errores")) {
  await cel(); await reinicia({});
  await sacarYRaspar();
  anota("raspar sin prepararse: se chamusca, no prende el cerillo y se cuenta", (await errores("sin_proteccion")) === 1 && (await E("cerillo")) === "guardado" && /Prepárate/.test(await aviso()), { aviso: await aviso() });
  // 24 dic: cualquier gas sin flama es un error, también con la llave apenas abierta; hay que cerrar y ventilar para otro cerillo
  for (const g of [20, 40, 90]) {
    await reinicia(LISTO); const antes = await errores("fuga");
    await evalua(`(__mechero.mq().ponerLlave(${g}), __mechero.cambio(), true)`);
    anota(`gas a ${g}° sin flama: avisa como en «por qué» y se cuenta`, await hastaQue(async () => (await errores("fuga")) === antes + 1, 3000) && /^Huele a gas: avisa a tu maestro/.test(await aviso()), { aviso: await aviso() });
    await w(2500); await evalua("__mechero.rasparCerillo()"); await w(200); const conGas = await E("cerillo");
    await evalua("(__mechero.mq().ponerLlave(0), __mechero.cambio(), true)"); await w(150); await evalua("__mechero.rasparCerillo()"); await w(200);
    anota(`gas a ${g}°: no hay otro cerillo, ni con la llave recién cerrada`, conGas === "guardado" && (await E("cerillo")) === "guardado" && (await E("huele_a_gas")), { conGas, despues: await E("cerillo"), aviso: await aviso() });
    if (g !== 40) await foto(`cel-ventilando-${g}.png`);
    const listo = await hastaQue(async () => !(await E("huele_a_gas")), 40000); await evalua("(__mechero.rasparCerillo(), __mechero.mq().acercarCerillo(), __mechero.mq().gas(90))");
    anota(`gas a ${g}°: ya ventilado, el segundo intento prende sin llamarada`, listo && await hastaQue(() => E("encendido"), 3000) && !(await E("huele_a_gas")) && (await errores("gas_antes")) === 0);
  }
  // el Guíame se queda en su paso hasta cerrar y ventilar, aunque la flama ya haya prendido
  await evalua("__mechero.abrirGuia(true)"); await reinicia(LISTO); await evalua("__mechero.pasoGuia('gas')");
  await evalua("(__mechero.rasparCerillo(), __mechero.mq().ponerLlave(90), __mechero.cambio(), true)"); await w(3000);
  await evalua("__mechero.mq().acercarCerillo()");
  anota("cerillo después del gas: llamarada y se cuenta", await hastaQue(async () => (await errores("gas_antes")) === 1, 3000));
  { await w(1500); const texto = () => evalua("document.getElementById('paso-texto').textContent"), a = await M("guia()"), ta = await texto();
    anota("Guíame con gas sin flama: no avanza aunque ya prendió, y manda a la llave", (await E("encendido")) && a.id === "gas" && a.control === "gas" && /ierra la llave/.test(ta), { a, ta });
    await foto("cel-guiame-gas-suelto.png");
    await evalua("(__mechero.mq().ponerLlave(0), __mechero.cambio(), true)"); await hastaQue(async () => !(await E("huele_a_gas")), 40000); await w(400); const b = await M("guia()");
    anota("Guíame ya ventilado: el mismo paso pide otro cerillo", b.id === "gas" && b.control === "cerillo" && /raspa otro/.test(await texto()), { b, t: await texto() });
    await evalua("__mechero.abrirGuia(false)"); }
  await reinicia(LISTO); await evalua("(__mechero.rasparCerillo(), __mechero.mq().ponerLlave(90), true)"); await w(5000); await evalua("__mechero.mq().acercarCerillo()"); await w(120);
  await foto("cel-llamarada.png");
  await reinicia(LISTO);
  await evalua("__mechero.rasparCerillo()");
  anota("cerillo que se consume en los dedos: se cuenta", await hastaQue(async () => (await errores("cerillo_consumido")) === 1, 25000));
  await reinicia({ ...LISTO, llave: 20, collarin: 0, encendido: true }); await w(300);
  await evalua("__mechero.mq().aire(90)");
  anota("mucho aire con poco gas: la flama se cala y se cuenta", await hastaQue(async () => (await errores("calada")) === 1, 3000));
  await reinicia({ ...LISTO, llave: 90, collarin: 0, encendido: true }); await w(300);
  await evalua("__mechero.mq().aire(90)");
  anota("mucho aire con mucho gas: sopla, se apaga y se cuenta", await hastaQue(async () => (await errores("sopla")) === 1, 6000));
  // 13 dic: el collarín se gira siempre (ajustarlo con la flama prendida es el paso normal); solo el cañón quema
  await reinicia({ ...LISTO, llave: 90, collarin: 20, encendido: true, tubo_caliente: true }); await w(300);
  await girarCollarin(12);
  anota("con el tubo caliente el collarín se gira y no quema", (await E("collarin")) > 20 && (await errores("tocar_caliente")) === 0 && !(await E("quemadura")), { collarin: await E("collarin"), aviso: await aviso() });
  const cn = await P("canon"); await toque(cn.x, cn.y);
  anota("tocar el cañón caliente: quema y se cuenta", (await errores("tocar_caliente")) === 1 && /Quema/.test(await aviso()), { bajo: await M(`bajo(${cn.x}, ${cn.y})`) });
  await reinicia({ ...LISTO, llave: 90, collarin: 50, encendido: true }); await w(300);
  await cdp("Emulation.setFocusEmulationEnabled", { enabled: false });
  await evalua("Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); delete document.hidden; true");
  anota("salir de la página con el mechero encendido: «nunca solo» y se cuenta", await hastaQue(async () => (await errores("solo")) === 1, 2000) && /solo/.test(await aviso()));
  // manguera agrietada (reto «algo anda mal»)
  await reinicia({ ...LISTO, manguera_revisada: false, manguera_agrietada: true }); await vista("completa");
  const vioGrieta = await recorrer(1, 0.5, async () => /Aquí está agrietada/.test(await aviso()));            // la grieta está junto al mechero
  anota("realismo «manguera»: la grieta sale cuando el dedo pasa sobre ella (antes de terminar)", !(await E("manguera_revisada")) && vioGrieta, { aviso: await aviso() });
  await recorrer(0, 1);
  anota("revisar la manguera agrietada: se ve la grieta y se avisa", (await E("manguera_revisada")) && (await E("manguera_agrietada")) && /agrietada/.test(await aviso()));
  { const m2 = await P("manguera"); await toque(m2.x, m2.y); }
  anota("realismo «cambiarla»: un toque no la cambia (avisa que se jala)", (await E("manguera_agrietada")) && /Jala/.test(await aviso()), { aviso: await aviso() });
  { const m2 = await P("manguera"); await arrastrar(m2.x, m2.y, 0, 90, 12); }
  anota("realismo «cambiarla»: jalarla la saca de las boquillas (falta meter la nueva)", (await E("manguera_agrietada")) && /mete la nueva/.test(await aviso()), { aviso: await aviso() });
  { const m2 = await P("manguera"), c = await P("manguera_casa"); await arrastrar(m2.x, m2.y, c.x - m2.x, c.y - m2.y, 14); }
  anota("realismo «cambiarla»: llevar la nueva hasta las boquillas la deja puesta", !(await E("manguera_agrietada")), { aviso: await aviso() });
}

// ¿el botón «¿Por qué?» cerrado queda sobre la pieza que pide el paso? A 360 px va en la orilla que la cámara no cuenta, y en
// separación tapó la piseta (24 dic): el dedo abría la tarjeta en vez de tomar la pieza
const tapada = ([a0, b0, a1, b1], mx = (a1 - a0) * 0.15, my = (b1 - b0) * 0.15, [x0, y0, x1, y1] = [a0 + mx, b0 + my, a1 - mx, b1 - my]) => evalua(`(() => { const q = document.querySelector(".cv-porque:not(.abierto, .urge) .porque-boton")?.getBoundingClientRect(); return !!q?.width && ${x0} < q.right && ${x1} > q.left && ${y0} < q.bottom && ${y1} > q.top; })()`);

// ---------------------------------------------------------------- Guíame a 360/390/412 con DPR 3 y el revisor
if (va("guia")) for (const [AN, AL, MOV] of TAMANOS) {
  const R = crearRevisor({ cdp, evalua, gancho: "__mechero", campos: [] });
  const anotaG = (t, ok, x) => anota(`${t} [${AN} × ${AL} @3]`, ok, x), fotoG = AN === 412 ? foto : (a) => foto(a.replace(/^cel-/, `cel${AN}-`));
  await abrir(AN, AL, MOV, undefined, MOV ? 3 : 1);
  await evalua("__mechero.abrirGuia(true)"); await w(1200);
  const paso = () => M("guia()");
  anotaG("Guíame arranca apagado y sin prepararse", (await paso()).id === "listo" && !(await E("listo_bata")), await paso());
  await fotoG("cel-guiame-1.png");
  if (!MOV) {   // 24 dic (Gato): en la PC la tarjeta tapaba «Práctica» y lo alto del soporte
    await w(1200); const z = await M("zonas()"), pr = JSON.parse(await evalua("JSON.stringify((({ left, top, right, bottom }) => [left, top, right, bottom].map(Math.round))(document.querySelector('.practica-sel').getBoundingClientRect()))"));
    const encima = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
    anotaG("la tarjeta de Guíame no tapa «Práctica» ni el soporte del alambre", !encima(z.tarjeta, pr) && !encima(z.tarjeta, z.soporte) && !encima(z.tarjeta, z.alambre), { tarjeta: z.tarjeta, practica: pr, soporte: z.soporte, alambre: z.alambre });
  }
  const esperar = async (idSig, ms = 8000) => { let p = await paso(); for (let t = 0; t < ms && p.id !== idSig; t += 100) { await w(100); p = await paso(); } return p.id === idSig; };
  // 10 dic (estándar §3): en cada paso, la cámara ya está en la pieza que hay que tocar (sin llamar irA) y la flecha encima
  const vistaOk = [];
  const revisarVista = async (n) => {
    for (let t = 0; t < 40 && (await M("viajando()")); t++) await w(100);
    await w(300);
    const v = await M("aLaVista()");
    if (!v) return;
    v.tapada = await tapada(v.pieza);
    const ok = v.dentro && v.tocable && v.libre && !v.tapada && v.flecha === true;
    vistaOk.push(ok);
    if (!ok) anotaG(`Guíame: en el paso «${n}» se ve la pieza que hay que tocar y la flecha está sobre ella`, false, v);
  };
  // 12 dic (Gato: la cámara hacía zoom y lo deshacía sin parar): sin tocar nada, 5 s de cámara quieta en cada paso
  // (2.5 s con el cerillo prendido)
  const quietas = [];
  const quieta5 = async (n) => {
    for (let t = 0; t < 40 && (await M("viajando()")); t++) await w(100);
    const vueltas = (await E("cerillo")) !== "guardado" ? 10 : 20;          // con el cerillo prendido, 2.5 s (se consume)
    const c0 = await M("cam()"); let mx = 0, viajes = 0;
    // si el Guíame ya pasó al siguiente paso, su viaje es de ese paso
    for (let t = 0; t < vueltas; t++) { await w(250); if ((await paso()).id !== n) break; const c = await M("cam()"); mx = Math.max(mx, Math.hypot(c[0] - c0[0], c[1] - c0[1], c[2] - c0[2])); if (await M("viajando()")) viajes++; }
    const ok = mx < 0.0005 && !viajes; quietas.push(ok);
    if (!ok) anotaG(`Guíame: en el paso «${n}» la cámara se queda quieta 5 s sin tocar nada`, false, { movio_m: +mx.toFixed(4), viajes });
  };
  const otroCerillo = async () => { await sacarYRaspar(); await w(500); const k = await P("cerillo"), b = await P("boca"); await arrastrar(k.x, k.y, b.x - k.x, b.y - k.y, 16); };
  const acciones = [
    ["listo", "manguera", async () => { anotaG("Guíame abre y resalta «Prepárate»", await evalua("document.getElementById('preparar').open && document.getElementById('preparar').classList.contains('guiada')")); await prepararse(); }],
    // «aire» (collarín cerrado antes de encender) ya se cumple: se marca solo y sigue «cerillo»
    ["manguera", "sacar", async () => { await recorrer(0, 1); await w(600); await fotoG("cel-guiame-manguera.png"); }],
    ["sacar", "cerillo", async () => { await w(900); await fotoG("cel-guiame-sacar.png"); await sacar(); }],
    ["cerillo", "boca", async () => { await fotoG("cel-guiame-raspar.png"); await rasparLija(); await w(400); }],
    // el cerillo se consume: si se apaga antes de llegar, la tarjeta pide otro (como el alumno)
    ["boca", "gas", async () => { if ((await E("cerillo")) === "guardado") { await sacarYRaspar(); await w(400); } const k = await P("cerillo"), b = await P("boca"); await arrastrar(k.x, k.y, b.x - k.x, b.y - k.y, 16); await fotoG("cel-guiame-cerillo.png"); }],
    ["gas", "azul", async () => {
      if ((await E("cerillo")) !== "encendido_en_la_boca" && !(await E("encendido"))) {
        anotaG("Guíame «gas» con el cerillo apagado: el texto pide otro y la flecha va al cerillo", /cerillo/.test(await evalua("document.getElementById('paso-texto').textContent")) && (await paso()).control === "cerillo");
        await otroCerillo();
      }
      await llaveA(85, 90); await w(900); await fotoG("cel-guiame-gas.png"); }],
    ["predice_parte_caliente", "caliente", async () => { await fotoG("cel-guiame-predice.png"); await elige(1); }],
    ["compara_parte_caliente", "apagar", async () => { await w(300); await fotoG("cel-guiame-compara.png");
      anotaG("Compara: dice qué predijo, qué pasó y por qué", /Predijiste: Justo arriba.*Pasó: Justo arriba.*Tu idea se cumplió/.test(await textoPaso()), await textoPaso()); await seguir(); }],
    // regresión (13 dic, bug del paso 7): a los 20 s de prender, tubo_caliente bloqueaba el collarín y el Guíame quedaba sin
    // salida. Se esperan 30 s con la flama prendida (en un solo ancho: tarda) y luego se abre el collarín hasta flama azul.
    ["azul", "predice_parte_caliente", async () => {
      if (AN === 412) {
        await w(30000);
        anotaG("paso 7: tras 30 s de flama el tubo ya está caliente", await E("tubo_caliente"));
      }
      const ok = await aireAzul();
      if (AN === 412) anotaG("paso 7: con el tubo caliente el collarín abre hasta flama azul, sin quemar", ok && (await errores("tocar_caliente")) === 0, { collarin: await E("collarin"), t: await E("tipo_de_flama"), aviso: await aviso() });
      await w(400); await fotoG("cel-guiame-azul.png"); }],
    ["caliente", "compara_parte_caliente", async () => {
      // la punta del cono sube y baja con la llave: primero un poco arriba (ya al rojo: el texto pide bajarlo) y luego en su lugar
      const punta = async () => (await M("estado()")).punta_del_cono;
      await alambreA(await punta() + 16); const alto = await hastaQue(async () => (await M("estado()")).alambre_alto, 6000); await w(300);
      anotaG("alambre al rojo arriba de la punta: el texto pide bajarlo", alto && /bájalo un poco más/.test(await textoPaso()), { mm: await E("sonda_mm"), punta: await punta(), texto: await textoPaso() });
      await alambreA(await punta() + 4); await hastaQue(() => E("alambre_rojo"), 6000); await fotoG("cel-guiame-caliente.png"); }],
    ["apagar", "enfriar", async () => { await alambreA(170); await llaveA(0, 0); await w(900); }],
    ["enfriar", "cerrar", async () => { const b = await adelantar(); await fotoG("cel-guiame-adelantar.png"); anotaG("«enfriar» en tiempo real: sale «Adelantar el tiempo»", b); await hastaQue(async () => !(await E("tubo_caliente")), 60000); }],
    ["cerrar", null, async () => { await aireCerrado(); await w(600); }],
  ];
  const sonidos = {};
  if (AN === 412) { await evalua("document.getElementById('b-sonido').click()"); await w(300); }
  // 23 dic: al terminar, la tarjeta se cierra sola a los AVISO_MS (alListo) y guia() vuelve a paso 0. En una máquina lenta la
  // prueba la leía ya cerrada y la daba por atorada. Vale también «cerrada y con el paso contado en la evidencia», que no caduca.
  const acabo = async (s0) => { const p = await paso(); return p.paso === p.de || (!p.activa && (await M("sesion()")).pasos > s0); };
  let todo = true;
  const enOrden = await M("L.guiame.map((p) => p.id)"); acciones.sort((x, y) => enOrden.indexOf(x[0]) - enOrden.indexOf(y[0]));
  for (const [de, a, f] of acciones) {
    const antes = await paso();
    if (antes.id !== de) { todo = false; anotaG(`Guíame: debía estar en «${de}»`, false, antes); break; }
    if (de === "gas") anotaG("Guíame resalta el control del paso (la llave del gas)", antes.control === "gas", antes);
    await w(700);
    await revisarVista(de);
    await quieta5(de);
    const mano0 = await errores("mano_sobre_flama");
    await evalua("window.__sonidos = []");
    const s0 = (await M("sesion()")).pasos;
    await f();
    sonidos[de] = [...new Set(await evalua("window.__sonidos || []"))];
    if ((await errores("mano_sobre_flama")) > mano0) anotaG(`Guíame «${de}»: la mano no pasa por encima de la flama`, false, { aviso: await aviso(), agarre: await M("agarreMundo()"), boca: await M("boca()") });
    // «enfriar» se marca solo si el tubo ya está frío al apagar (nunca pedir lo ya hecho)
    if (a === "enfriar") { await esperar("cerrar", 1500); if ((await paso()).id === "cerrar") { acciones.splice(acciones.findIndex((x) => x[0] === "enfriar"), 1); continue; } }
    const ok = a ? await esperar(a, 9000) : await hastaQue(() => acabo(s0), 9000);
    await R.revisar(`paso «${de}»`);
    if (!ok) { todo = false; const c = await P("caja"); anotaG(`Guíame: paso «${de}»`, false, { paso: await paso(), caja: c, bajo: await M(`bajo(${c.x}, ${c.y})`), gesto: await M("gesto()"), aviso: await aviso(), E: JSON.parse(await evalua("JSON.stringify((({ llave, collarin, cerillo, encendido, tipo_de_flama, gas_suelto_s, huele_a_gas, sonda_mm, sonda_c }) => ({ llave, collarin, cerillo, encendido, tipo_de_flama, gas_suelto_s, huele_a_gas, sonda_mm, sonda_c }))(__mechero.E))")) }); break; }
  }
  const n = await M("L.guiame.length");
  anotaG(`Guíame completa con el archivo de datos (${n} de ${n})`, todo && ((await paso()).paso === n || (await M("sesion()")).pasos === n), await paso());
  anotaG("pasos contados en la evidencia, sin errores", (await M("sesion()")).pasos === n && Object.values((await M("sesion()")).errores).every((v) => !v), { s: await M("sesion()") });
  anotaG("Guíame: en cada paso se ve lo que hay que tocar y la flecha está encima", vistaOk.length >= 8 && vistaOk.every(Boolean), { revisados: vistaOk.length });
  await quieta5("fin");
  anotaG("Guíame: la cámara se queda quieta 5 s sin tocar nada en cada paso", quietas.length >= 9 && quietas.every(Boolean), { revisados: quietas.length, mal: quietas.filter((x) => !x).length });
  await fotoG("cel-guiame-listo.png");
  // Gato (16 dic, sonidos cruzados): en cada paso solo suena lo suyo. SUYOS: lo que puede sonar; DEBE: lo que tiene que
  // sonar. Lo de la flama y el gas (bucles) acompaña a cualquier paso con el mechero prendido.
  if (AN === 412) {
    // 17 dic · Caquiztli: se anotan los eventos (pieza/cosa.hecho); RESP: los sintetizados de respaldo mientras baja el archivo
    const RESP = ["tope", "interruptor", "gota", "crujido"];
    const FLAMA = ["mechero/alambre.chasquea", "mechero/fuga.sisea", "roce:mechero/fuga.sisea", "mechero/flama.enciende", "mechero/flama.llamarada", "mechero/flama.cala"];
    const CERILLO = ["roce:mechero/cerillo.sale", "mechero/cerillo.raspa", "mechero/cerillo.prende", "mechero/cerillo.cae", ...RESP];
    const SUYOS = { listo: ["mechero/preparar.marca", ...RESP], manguera: ["mechero/manguera.revisa", "mechero/manguera.conecta", "mechero/manguera.saca", "roce:mechero/manguera.desliza", ...RESP],
      sacar: ["roce:mechero/cerillo.sale", ...RESP], cerillo: CERILLO, boca: CERILLO,
      gas: [...CERILLO, ...FLAMA, "roce:mechero/llave.gira", "mechero/llave.tope"], azul: [...FLAMA, "roce:mechero/collarin.gira", "mechero/collarin.tope", ...RESP],
      caliente: [...FLAMA, "mechero/sonda.mueve", ...RESP], apagar: [...FLAMA, "mechero/sonda.mueve", "roce:mechero/llave.gira", "mechero/llave.tope", ...RESP],
      enfriar: [], cerrar: ["roce:mechero/collarin.gira", "mechero/collarin.tope", ...RESP] };
    const DEBE = { sacar: ["roce:mechero/cerillo.sale"], cerillo: ["mechero/cerillo.prende"], gas: ["mechero/llave.tope", "mechero/flama.enciende"], apagar: ["mechero/llave.tope"] };
    const ajenos = Object.entries(sonidos).flatMap(([p, l]) => l.filter((x) => !/^bucle:/.test(x) && !(SUYOS[p] || []).includes(x)).map((x) => `${p}: ${x}`));
    const faltan = Object.entries(DEBE).flatMap(([p, l]) => l.filter((x) => sonidos[p] && !sonidos[p].includes(x)).map((x) => `${p}: ${x}`));
    anotaG("Guíame: en cada paso suena lo suyo (ningún sonido de otro objeto ni de otra pieza)", todo && !ajenos.length && !faltan.length, { ajenos, faltan, sonidos });
  }
  const r = R.resumen();
  anota(`blindaje ${AN} × ${AL} @3: en todo el Guíame la vista 3D no queda vacía y no sale ningún aviso de error`, r.fallas.length === 0 && r.vistas >= 8, r);
}

// ---------------------------------------------------------------- Conocer
if (va("conocer")) {
  await cel();
  await evalua("document.getElementById('b-conocer').click()"); await w(400);
  await evalua("document.getElementById('b-recorrido').click()"); await w(1400);
  anota("recorrido de Conocer: ficha de la primera parte", !(await evalua("document.getElementById('ficha').hidden")) && (await M("seleccion()")) !== null, { sel: await M("seleccion()") });
  await foto("cel-conocer.png");
  const nf = await M("fichas()");
  for (let k = 1; k < nf; k++) { await evalua("document.getElementById('rec-sig').click()"); await w(250); }
  anota(`el recorrido llega a la última parte (${nf})`, (await evalua("document.getElementById('rec-num').textContent")) === `${nf} de ${nf}`);
  await evalua("document.getElementById('ficha-cerrar').click()"); await w(400);
}

// ---------------------------------------------------------------- Ponte a prueba y retos
if (va("prueba")) {
  await cel();
  await evalua("document.getElementById('b-prueba').click()"); await w(400);
  const preguntas = await M("L.preguntas.length");
  for (let k = 0; k < preguntas; k++) {
    await evalua(`(() => { const q = __mechero.L.preguntas.find((p) => document.getElementById("prueba-cuerpo").textContent.includes(p[0]));
      [...document.querySelectorAll("#prueba-cuerpo .prueba-op")].find((b) => +b.dataset.k === q[2]).click(); })()`); await w(250);
    await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Siguiente|Ver resultado/.test(b.textContent))?.click()"); await w(250);
  }
  const ex = (await M("sesion()")).examenes.at(-1);
  anota(`examen: todas bien (${preguntas} de secundaria)`, ex && ex.bien === preguntas && ex.de === preguntas, { ex });
  await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Reto práctico/.test(b.textContent))?.click()"); await w(300);
  await foto("cel-reto-texto.png");
  const empezar = async () => { await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Empezar reto|Repetir reto/.test(b.textContent))?.click()"); await w(900); };
  const logrados = async () => (await M("sesion()")).retos.filter((r) => r.ok).length;
  const siguiente = async () => { await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Siguiente reto/.test(b.textContent))?.click()"); await w(400); };
  // 1 · encender
  await empezar();
  anota("reto «encender» activo: todo apagado", (await M("reto()")) === "encender" && (await E("tipo_de_flama")) === "apagada");
  await prepararse(); await encender();
  await aireAzul();
  anota("reto «encender»: prepararse, encender y 5 s de flama azul → logrado", await hastaQue(async () => (await logrados()) === 1, 10000), { r: (await M("sesion()")).retos });
  await foto("cel-reto-logrado.png");
  // 2 · algo anda mal
  await siguiente();
  anota("el siguiente reto es «algo_anda_mal»", (await M("reto()")) === "algo_anda_mal");
  await empezar();
  anota("reto «algo anda mal»: manguera agrietada, collarín abierto y sin cabello ni mesa", (await E("manguera_agrietada")) && (await E("collarin")) === 90 && !(await E("listo_cabello")));
  await vista("completa");
  await recorrer(0, 1); await cambiarManguera(); await vista("completa");
  await aireCerrado();
  await prepararse();
  anota("reto «algo anda mal»: cambiar la manguera, cerrar el collarín y prepararse → logrado", await hastaQue(async () => (await logrados()) === 2, 6000), { e: await M("estado()") });
  // 3 · punto caliente
  await siguiente(); await empezar();
  anota("reto «punto caliente» activo: flama azul encendida", (await M("reto()")) === "punto_caliente" && (await E("tipo_de_flama")) === "azul");
  await alambreA(30);
  anota("reto «punto caliente»: el alambre al rojo en la punta del cono → logrado", await hastaQue(async () => (await logrados()) === 3, 10000));
  // 4 · apagar bien
  await siguiente(); await empezar();
  await alambreA(170);
  await llaveA(0, 0); await w(900);
  await aireCerrado();
  anota("reto «apagar bien»: cerrar la llave y luego el collarín → logrado", await hastaQue(async () => (await logrados()) === 4, 6000), { e: await M("estado()") });
  await evalua("__mechero.prueba().abrir(false)"); await evalua("__mechero.abrirResumen(true)"); await w(400);
  await foto("cel-resumen.png");
  const txt = await evalua("document.getElementById('resumen-lista').textContent");
  anota("resumen con los errores de esta página y los encendidos", /Encendidos/.test(txt) && /cerillo primero/.test(txt), { txt: txt.slice(0, 500) });
}

// ---------------------------------------------------------------- compu: mouse
// ---------------------------------------------------------------- la mano holograma (15 dic, interactivos/manos/)
// acompaña cada gesto (pellizcar el cerillo, recorrer la manguera, girar palanca y collarín), brilla más cuando va bien,
// destella al lograrlo, nunca tapa el dedo, se deshace en chispas al soltar; en el Guíame lo hace sola una vez; se apaga
if (va("manos")) {
  await cel();
  const H = () => M("mano()");
  await reinicia(LISTO); await vista("completa");
  anota("mano: se carga después del arranque (no en él)", await hastaQue(async () => (await H()).lista, 8000), await H());
  const d0 = (await H()).destellos; { await sacarYRaspar(); }
  const h1 = await H();
  anota("mano: al raspar aparece con el cerillo entre las yemas y destella al prender", h1.visible && h1.pose === "cerillo" && (await E("cerillo")) === "encendido_lejos" && h1.destellos > d0, h1);
  await w(700); await foto("mano-cerillo.png");
  // llevarlo a la boca sin soltar: brilla más mientras más cerca
  const k = await P("cerillo"), b = await P("boca");
  await puntero("abajo", k.x, k.y); await w(40);
  for (let i = 1; i <= 6; i++) { await puntero("mover", k.x + (b.x - k.x) * i / 12, k.y + (b.y - k.y) * i / 12); await w(40); }
  await w(400); const lejos = await H();
  anota("mano: nunca tapa el dedo (hueco en el punto del dedo)", lejos.hueco > 0 && lejos.dedo[0] > 0, { dedo: lejos.dedo, hueco: lejos.hueco });
  for (let i = 7; i <= 12; i++) { await puntero("mover", k.x + (b.x - k.x) * i / 12, k.y + (b.y - k.y) * i / 12); await w(40); }
  await w(400); const cerca = await H();
  anota("mano: el azul crece al acercar el cerillo a la boca", cerca.visible && cerca.pose === "cerillo" && cerca.meta > lejos.meta + 0.2, { lejos: lejos.meta, cerca: cerca.meta });
  await foto("mano-cerillo-boca.png");
  // soltarlo lejos de la boca: la mano lo suelta (chispas) y el cerillo cae a la mesa y se apaga
  await puntero("mover", k.x, k.y - 60); await w(60); await puntero("arriba", k.x, k.y - 60); await w(120);
  const suelta = await H();
  anota("realismo «cerillo»: soltarlo lejos de la boca lo tira (cae y se apaga) y la mano se deshace en chispas", (await E("cerillo")) === "guardado" && (await M("mq().cayendo()")) && suelta.chispas && /cayó/.test(await aviso()), { ...suelta, aviso: await aviso() });
  await foto("mano-suelta.png");
  anota("realismo «cerillo»: tirado, vuelve a su caja", await hastaQue(async () => !(await M("mq().cayendo()")), 3000));
  // manguera: los dedos recorren por donde pasa el dedo; sobre la grieta parpadea
  await reinicia({ ...LISTO, manguera_revisada: false, manguera_agrietada: true }); await vista("manguera"); await w(400);
  { const eje = await P("manguera_eje"), gr = await P("grieta"), n = eje.length - 1, en = (t) => { const i = Math.min(n - 1, Math.floor(t * n)), u = t * n - i; return { x: eje[i].x + (eje[i + 1].x - eje[i].x) * u, y: eje[i].y + (eje[i + 1].y - eje[i].y) * u }; };
    const de = Math.max(0.14, gr.k - 0.3), p0 = en(de); await puntero("abajo", p0.x, p0.y); await w(40);
    let vioRecorrer = null, parpadeo = 0;
    for (let i = 1; i <= 14; i++) { const q = en(de + (gr.k + 0.02 - de) * i / 14); await puntero("mover", q.x, q.y); await w(40); const h = await H(); if (h.pose === "recorrer" && h.visible) vioRecorrer ||= h; parpadeo = Math.max(parpadeo, h.parpadeo); }
    anota("mano: recorre la manguera bajo el dedo y parpadea al pasar por la grieta", vioRecorrer && parpadeo === 1 && (await evalua("__mechero.aviso && document.getElementById('aviso-texto').textContent")).includes("agrietada"), { pose: vioRecorrer?.pose, parpadeo });
    const dob = await M("doblez()");
    await w(250); await foto("mano-manguera.png");
    const q = en(gr.k + 0.02); await puntero("arriba", q.x, q.y); await w(900);
    const quieta = await M("doblez()");
    anota("manguera: el hule se dobla bajo el dedo (la grieta baja con él) y regresa al soltar", dob.fuerza > 0.5 && quieta.fuerza === 0 && dob.grietaY < quieta.grietaY - 0.0001, { dob, quieta });
    await w(600); await foto("manguera-grieta.png");
  }
  // palanca y collarín: pose de girar siguiendo el giro
  await reinicia(LISTO); await vista("completa");
  { const p = await P("llave_punta"); await puntero("abajo", p.x, p.y); await w(30);
    for (let i = 1; i <= 8; i++) { const r = await P(`llave_punta:${p.grados + 50 * i / 8}`); await puntero("mover", r.x, r.y); await w(40); }
    await w(300); const h = await H();
    anota("mano: gira con la palanca del gas", h.visible && h.pose === "girar" && (await E("llave")) > 10, { ...h, llave: await E("llave") });
    await foto("mano-llave.png");
    await puntero("arriba", p.x, p.y); await w(300);
    anota("mano: al soltar la palanca se deshace", (await H()).fase === "deshace" || !(await H()).visible);
  }
  await reinicia(LISTO);   // la palanca quedó abierta sin flama: huele a gas y no hay cerillo hasta ventilar
  await evalua("__mechero.mq().mechero(true)"); await w(300); await vista("collarin");
  { const p = await P("collarin"), o = await P("collarin_eje"), en = (a) => ({ x: o.x + 36 * Math.cos(a * Math.PI / 180), y: o.y + 36 * Math.sin(a * Math.PI / 180) });
    await puntero("abajo", p.x, p.y); await w(50);
    for (let i = 0; i <= 10; i++) { const q = en(90 - 60 * i / 10); await puntero("mover", q.x, q.y); await w(40); }
    await w(300); const h = await H();
    anota("mano: gira con el collarín; con flama encendida brilla según lo azul", h.visible && h.pose === "girar" && h.meta >= 0.35, { ...h, flama: await E("tipo_de_flama") });
    await foto("mano-collarin.png");
    const q = en(30); await puntero("arriba", q.x, q.y); await w(400);
  }
  // Guíame: en el paso de la manguera la mano la recorre sola una vez; el dedo la corta
  await evalua("__mechero.abrirGuia(true)"); await w(1200); await prepararse();
  anota("Guíame: antes de revisar la manguera, la mano lo hace sola una vez", await hastaQue(async () => (await M("guia()")).control === "manguera" && (await H()).demo, 4000), { guia: await M("guia()"), mano: await H() });
  await w(900); await foto("mano-demo-manguera.png");
  await hastaQue(async () => !(await H()).demo, 4000);
  anota("Guíame: la demostración no se repite en el mismo paso", (await w(800), !(await H()).demo));
  await evalua("__mechero.abrirGuia(false)"); await w(300);
  // interruptor en «Calidad» (Controles alternativos): apagada no aparece
  await evalua("(document.getElementById('a-manos').click(), true)"); await w(100);
  await reinicia(LISTO); await vista("completa"); { await sacarYRaspar(); }
  const off = await H();
  anota("«Calidad · Manos holograma» apagado: la mano no aparece (y queda guardado)", !off.encendida && !off.visible && (await evalua("localStorage.getItem('cv-manos')")) === "0", off);
  await evalua("(document.getElementById('a-manos').click(), true)");
  // cuadros con la mano a la vista contra sin ella (mismo equipo de prueba: swiftshader, no un cel)
  const fps = () => evalua("new Promise((ok) => { let n = 0; const t0 = performance.now(); const f = () => { __mechero.cambio(); n++; if (performance.now() - t0 < 2000) requestAnimationFrame(f); else ok(Math.round(n / ((performance.now() - t0) / 1000))); }; requestAnimationFrame(f); })");
  await reinicia(LISTO); await vista("completa"); const sin = await fps();
  { await sacarYRaspar(); } await w(400); const con = await fps();
  anota("mano: con la mano a la vista no baja de 30 cuadros por segundo (swiftshader, sin tarjeta)", con >= 30, { sin, con });
}

// ---------------------------------------------------------------- manos, ronda 2 (Gato, en su cel)
// la mano sigue al dedo en todo el arrastre; tamaño real; el cerillo a dos manos (nunca prende sin raspado rápido sobre la
// lija); los tres estilos (capturas para docs/pulido/manos)
if (va("ronda2")) {
  await cel();
  const H = () => M("mano()"), HI = () => M("manoIzq()"), cer = () => M("cer()");
  await reinicia(LISTO); await vista("completa");
  await hastaQue(async () => (await H()).lista && (await HI()).lista, 8000);
  { const h = await H(), m = await M("mechero()");
    anota("tamaño real: la mano mide ≈ 19 cm y el mechero ≈ 15 cm", h.largo > 0.17 && h.largo < 0.21 && m.alto > 0.12 && m.alto < 0.18, { mano_m: h.largo, mechero_m: +m.alto.toFixed(3) }); }
  // --- el cerillo nunca prende sin raspado rápido sobre la lija
  const apagado = async () => (await E("cerillo")) === "guardado";
  { const c = await P("caja"); await toque(c.x, c.y); }
  anota("cerillo: un toque a la caja no lo prende", await apagado(), { aviso: await aviso() });
  await reinicia(LISTO); await vista("completa");
  { const l = await P("lija"); await jalon(l.de, l.a, 70); }   // rápido sobre la lija, pero sin sacarlo antes (hacia la izquierda no sale)
  anota("cerillo: un jalón rápido sobre la lija sin sacarlo antes no lo prende", await apagado() && (await cer()).fase !== "afuera", await cer());
  await reinicia(LISTO); await vista("completa");
  await sacar();
  const c1 = await cer(), izq = await HI();
  anota("sacar: jalarlo a lo largo de la caja lo deja afuera, apagado, y la izquierda levanta la caja", c1.fase === "afuera" && await apagado() && c1.k > 0.9 && izq.visible && izq.pose === "cerillo" && izq.lado === "izq", { cer: c1, izq: { visible: izq.visible, pose: izq.pose } });
  await w(300); await foto("ronda2-sacar.png");
  anota("sacar: al soltarlo afuera la cámara se acerca a la caja (vista «Raspar»)", await hastaQue(async () => (await M("vista()")) === "raspar" && !(await M("viajando()")), 3000), { vista: await M("vista()") });
  await rasparLija({ ms: 900 });
  anota("raspar despacio sobre la lija no prende", await apagado() && /despacio|más rápido/i.test(await aviso()), { aviso: await aviso() });
  await rasparLija({ fuera: true });
  anota("raspar rápido fuera de la lija (en el aire) no prende", await apagado() && /Fuera de la lija/.test(await aviso()), { aviso: await aviso(), cer: await cer() });
  await rasparLija();
  anota("raspar rápido sobre la lija lo prende en la mano", (await E("cerillo")) === "encendido_lejos" && (await cer()).fase === null, await cer());
  await w(200); await foto("ronda2-raspado.png");
  anota("prendido: la izquierda baja la caja a la mesa y la suelta", await hastaQue(async () => (await cer()).k === 0 && !(await HI()).visible, 4000), { cer: await cer(), izq: (await HI()).fase });
  anota("prendido: la cámara se aleja (vista «Cerillo»: caja y boca)", await hastaQue(async () => (await M("vista()")) === "cerillo", 2000));
  // --- la mano sigue al dedo en todo el arrastre (cerillo a la boca, palanca, collarín)
  const sigue = async (de, a, n = 14) => {
    await puntero("abajo", de.x, de.y); await w(80); let off0 = null, peor = 0, vis = 0;
    for (let i = 1; i <= n; i++) {
      const q = typeof a === "function" ? a(i / n) : { x: de.x + (a.x - de.x) * i / n, y: de.y + (a.y - de.y) * i / n };
      await puntero("mover", q.x, q.y); await w(60);
      const g = await M("agarrePantalla()"); if (!g || !(await H()).visible) continue; vis++;
      const off = { x: g.x - q.x, y: g.y - q.y }; if (i === 1) continue;   // la 1.ª muestra aún trae el salto del toque al camino
      off0 ||= off; peor = Math.max(peor, Math.hypot(off.x - off0.x, off.y - off0.y));
    }
    return { vis, n, peor: Math.round(peor) };
  };
  const fin = async (q) => { await puntero("arriba", q.x, q.y); await w(500); };
  await w(600);
  { const k = await P("cerillo"), b = await P("boca"), r = await sigue(k, b);
    anota("la mano sigue al dedo todo el arrastre del cerillo (se separa < 25 px de donde empezó respecto al dedo)", r.vis === r.n && r.peor < 25, r); await fin(b); }
  await reinicia(LISTO); await vista("completa");
  { const p = await P("llave_punta"); const pts = []; for (let i = 0; i <= 10; i++) pts.push(await P(`llave_punta:${p.grados + 60 * i / 10}`));
    const r = await sigue(p, (k) => pts[Math.round(k * 10)], 10);
    const d = await M("agarrePantalla()"), ult = pts[10], lejos = Math.round(Math.hypot(d.x - ult.x, d.y - ult.y));
    anota("la mano sigue al dedo al girar la palanca (la toma donde está el dedo)", r.vis === r.n && r.peor < 25 && lejos < 30, { ...r, dedo_px: lejos }); await fin(ult); }
  await evalua("__mechero.mq().mechero(true)"); await w(300); await vista("collarin");
  { const p = await P("collarin"), o = await P("collarin_eje"), en = (a) => ({ x: o.x + 36 * Math.cos(a * Math.PI / 180), y: o.y + 36 * Math.sin(a * Math.PI / 180) });
    const r = await sigue(p, (k) => en(90 - 60 * k), 10);
    anota("la mano sigue al dedo al girar el collarín", r.vis === r.n && r.peor < 25, r); await fin(en(30)); }
  // --- Guíame: en «Saca un cerillo» la cámara va a «Raspar» y la izquierda ya sostiene la caja arriba
  await reinicia(LISTO); await evalua("__mechero.abrirGuia(true)"); await w(1200); await prepararse(); await recorrer(0, 1);
  anota("Guíame «Saca un cerillo»: vista «Raspar» y la caja en la mano izquierda", await hastaQue(async () => (await M("guia()")).id === "sacar" && (await M("vista()")) === "raspar" && (await cer()).k === 1 && (await HI()).visible, 5000), { guia: await M("guia()"), vista: await M("vista()"), cer: await cer() });
  await w(1500); await foto("ronda2-guiame-sacar.png");
  await evalua("__mechero.abrirGuia(false)"); await w(300);
  // --- los tres estilos: se eligen en «Controles alternativos → Calidad», se recuerdan, y al irse dejan lo suyo
  for (const [e, chispas] of [["suave", 0], ["cristal", 12], ["holograma", 50]]) {
    await evalua(`(() => { const s = document.getElementById('a-manos-estilo'); s.value = '${e}'; s.dispatchEvent(new Event('change')); return true; })()`);
    await reinicia(LISTO); await vista("raspar"); await sacar();
    const l = await P("lija"); await puntero("abajo", l.de.x, l.de.y); await w(50); await puntero("mover", (l.de.x + l.a.x) / 2, (l.de.y + l.a.y) / 2); await w(900);
    await foto(`estilo-${e}.png`);
    await puntero("arriba", (l.de.x + l.a.x) / 2, (l.de.y + l.a.y) / 2); await evalua("(__mechero.empezarDe({}), __mechero.cambio(), true)"); await w(120);
    const h = await H();
    anota(`estilo «${e}»: se guarda y al irse deja ${chispas ? chispas + "+ chispas" : "solo un desvanecido"}`, h.estilo === e && (await evalua("localStorage.getItem('cv-manos-estilo')")) === e && (chispas ? h.chispasN >= chispas : h.chispasN === 0), { estilo: h.estilo, fase: h.fase, chispasN: h.chispasN, uVida: h.uVida });
  }
  // 17 dic (ajustes.js): con «Preparar para proyector» la mano no sale; al quitarlo vuelve (el cambio llega como de otra pestaña)
  const proy = (v) => evalua(`(() => { const k = 'codice-ajustes', o = JSON.parse(localStorage.getItem(k) || '{}'); o.modoClase = ${v}; localStorage.setItem(k, JSON.stringify(o)); window.dispatchEvent(new StorageEvent('storage', { key: k })); return true; })()`);
  await reinicia(LISTO); await vista("raspar"); await proy(true); await w(200); await sacar();
  { const l = await P("lija"); await puntero("abajo", l.de.x, l.de.y); await w(50); await puntero("mover", (l.de.x + l.a.x) / 2, (l.de.y + l.a.y) / 2); await w(700);
    const h = await H(); await puntero("arriba", (l.de.x + l.a.x) / 2, (l.de.y + l.a.y) / 2);
    await proy(false); await w(200);
    anota("«Preparar para proyector»: la mano no sale mientras está puesto", !h.visible && (await H()).encendida, { visible: h.visible, fase: h.fase }); }
}

// ---------------------------------------------------------------- bugs de Gato en su cel (12:40)
// (a) ancho: ningún elemento más ancho que la pantalla ni desplazamiento de lado, con manos prendidas y apagadas y el panel
//     de «Controles alternativos» abierto y cerrado (el panel cerrado salía ~150 px por la derecha)
if (va("ancho")) {
  for (const [an, al] of [[360, 800], [390, 844], [412, 915]]) {
    await abrir(an, al, true, "?captura=1", 3);
    const mide = () => evalua(`(() => { const malos = []; for (const e of document.querySelectorAll("body *")) { const r = e.getBoundingClientRect(); if (r.width && r.height && (r.right > ${an} + 0.5 || r.left < -0.5)) malos.push((e.id ? "#" + e.id : e.tagName.toLowerCase() + "." + [...e.classList].join(".")) + " " + Math.round(r.left) + "→" + Math.round(r.right)); }
      return JSON.stringify({ sw: document.documentElement.scrollWidth, bw: document.body.scrollWidth, malos: malos.slice(0, 5) }); })()`).then(JSON.parse);
    const ok = (m) => m.sw <= an && m.bw <= an && !m.malos.length;
    const r = {};
    r["manos, panel cerrado"] = await mide();
    const sm = JSON.parse(await evalua("JSON.stringify(document.querySelector('#alternativos summary').getBoundingClientRect())"));
    await toque(sm.x + sm.width / 2, sm.y + sm.height / 2); await w(400); r["manos, panel abierto"] = await mide();
    const c = JSON.parse(await evalua("JSON.stringify(document.getElementById('a-manos').getBoundingClientRect())")); await toque(c.x + c.width / 2, c.y + c.height / 2); await w(400);
    r["sin manos, panel abierto"] = await mide();
    await toque(sm.x + sm.width / 2, sm.y + sm.height / 2); await w(400); r["sin manos, panel cerrado"] = await mide();
    await reinicia(LISTO); await sacarYRaspar(); await w(600); r["sin manos, cerillo prendido"] = await mide();
    for (const [k, m] of Object.entries(r)) anota(`ancho ${an} px · ${k}: nada más ancho que la pantalla, sin desplazamiento de lado`, ok(m), m);
  }
}
// (b) la flama no se apaga sola: un movimiento junto al eje del collarín ya no lo hace brincar (59° → 90° antes) y la
//     flama sigue; y si de verdad sopla, su aviso no queda tapado por el del gas
// 18:25 (Gato: «la flama debería verse mucho mejor»): flama con shader (flama.js). El collarín la cambia de forma continua:
// cerrado, amarilla y alta; abriendo, más corta y azul con el cono marcado; muy abierto, sopla. Capturas de cada etapa.
if (va("flama2")) {
  await cel(); await reinicia(LISTO); await evalua("__mechero.mq().mechero(true)"); await evalua("__mechero.mq().ponerAire(0)"); await vista("flama"); await w(800);
  const altos = [];
  for (const a of [0, 15, 30, 45, 60, 75]) {
    await evalua(`__mechero.mq().ponerAire(${a})`); await w(700);
    const z = (await M("zonas()")).flama; altos.push(z ? z[3] - z[1] : 0);
    await foto(`flama-aire-${String(a).padStart(2, "0")}.png`);
  }
  const shader = await evalua("__mechero.mq().flama()?.material?.isShaderMaterial === true");
  anota("flama nueva: es un shader (no polígonos) y se acorta poco a poco al abrir el collarín", shader && altos.every((h, i) => i === 0 || h <= altos[i - 1] + 2) && altos[0] > altos[5] * 1.8, { altos });
  await evalua("__mechero.mq().ponerAire(60)"); await w(500);
  anota("flama nueva: con el collarín cerrado es amarilla y con 60° azul", (await E("tipo_de_flama")) === "azul" && (await (async () => { await evalua("__mechero.mq().ponerAire(0)"); await w(500); return E("tipo_de_flama"); })()) === "luminosa");
  await evalua("__mechero.mq().ponerAire(90)"); await w(900); await foto("flama-sopla.png");
  anota("flama nueva: muy abierto, sopla (se despega)", (await E("tipo_de_flama")) === "sopla", { tipo: await E("tipo_de_flama") });
}
if (va("flama")) {
  // caza de bugs (16 dic): la llave girada despacio (pasos de ~1.3° de dedo) sale de su tope; antes cada paso de menos de 3° se regresaba
  { await cel(); await reinicia(LISTO); await girarLlave(60, 45);
    anota("llave del gas: girada despacio sale del tope (no se traba)", (await E("llave")) > 30, { llave: await E("llave") }); }
  // con el cerillo afuera (sin prender) los demás controles siguen respondiendo: se puede cerrar el gas
  { await reinicia(LISTO); await llaveA(85, 90); await sacar(); await vista("completa"); const f0 = (await M("cer()")).fase; await llaveA(0, 0);
    anota("cerillo afuera: la llave del gas sigue respondiendo (se puede cerrar)", f0 === "afuera" && (await E("llave")) === 0, { fase: f0, llave: await E("llave") }); await reinicia(LISTO); }
  // Gato (16 dic): el collarín va de cerrado a abierto en un gesto (un cuarto de vuelta del dedo) y regresa sin soltar
  { await cel(); await reinicia(LISTO); await vista("collarin");
    const p = await P("collarin"), o = await P("collarin_eje"), en = (a) => ({ x: o.x + 36 * Math.cos(a * Math.PI / 180), y: o.y + 36 * Math.sin(a * Math.PI / 180) });
    await puntero("abajo", p.x, p.y); await w(50);
    for (let k = 1; k <= 4; k++) { await puntero("mover", p.x + (en(90).x - p.x) * k / 4, p.y + (en(90).y - p.y) * k / 4); await w(28); }
    for (let k = 1; k <= 12; k++) { const q = en(90 - 95 * k / 12); await puntero("mover", q.x, q.y); await w(28); }
    const abierto = await E("collarin");
    for (let k = 1; k <= 12; k++) { const q = en(-5 + 100 * k / 12); await puntero("mover", q.x, q.y); await w(28); }
    const cerrado = await E("collarin"); await puntero("arriba", en(95).x, en(95).y); await w(300);
    anota("collarín: un cuarto de vuelta del dedo lo abre del todo y, sin soltar, de regreso lo cierra", abierto >= 85 && cerrado <= 5, { abierto, cerrado }); }
  await cel(); await reinicia(LISTO); await evalua("__mechero.mq().mechero(true)"); await evalua("__mechero.mq().ponerAire(14)"); await w(300); await vista("collarin");
  const o = await P("collarin_eje"), p = await P("collarin");
  await puntero("abajo", p.x, p.y); await w(40);
  for (let k = 1; k <= 4; k++) { await puntero("mover", o.x - 20, o.y - 10 + 10 * k / 4); await w(30); }
  const a0 = await E("collarin"); await puntero("mover", o.x + 20, o.y + 3); await w(40); const a1 = await E("collarin"); await puntero("arriba", o.x + 20, o.y + 3);
  anota("collarín: un movimiento que pasa junto al eje no lo hace brincar (≤ 15°)", Math.abs(a1 - a0) <= 15, { antes: Math.round(a0), despues: Math.round(a1) });
  await w(4000);
  anota("collarín: tras ese movimiento la flama sigue prendida 4 s después", (await E("encendido")) && (await E("tipo_de_flama")) !== "sopla", { tipo: await E("tipo_de_flama"), aire: Math.round(await E("collarin")) });
  await evalua("__mechero.mq().ponerAire(90)"); await hastaQue(async () => !(await E("encendido")), 5000); await w(2600);
  anota("flama que sopla: se apaga con su aviso (demasiado aire) y no lo tapa «Huele a gas»", /Demasiado aire/.test(await aviso()), { aviso: await aviso() });
  // el paso 8 del Guíame, sin tocar nada: la flama sigue
  await reinicia(LISTO); await evalua("__mechero.abrirGuia(true)"); await w(1200); await prepararse(); await recorrer(0, 1); await w(800);
  await sacarYRaspar(); await w(900); { const k = await P("cerillo"), b = await P("boca"); await arrastrar(k.x, k.y, b.x - k.x, b.y - k.y, 16); }
  await llaveA(85, 90); await w(800); await girarCollarin(15); await w(10000);
  anota("Guíame paso 8 (llave abierta, aire bajo): 10 s sin tocar nada, la flama sigue", (await M("guia()")).id === "azul" && (await E("encendido")), { paso: (await M("guia()")).id, aire: Math.round(await E("collarin")), enc: await E("encendido") });
  await evalua("__mechero.abrirGuia(false)"); await w(300);
}
// (c) la caja: en alto, apartada del mechero; prendido el cerillo, vuelve a la mesa a un lado y el cerillo sale en la derecha
if (va("caja")) {
  await cel(); await reinicia(LISTO); await vista("completa");
  const casa = await M("cajaYBase()");
  anota("caja en la mesa: a un lado del mechero (≥ 1 cm de la base)", casa.sep > 0.01 && !casa.toca, casa);
  await sacar(); const alto = await M("cajaYBase()");
  anota("caja en la mano izquierda: en alto y apartada de la base (≥ 1 cm), sin tocarla", alto.sep > 0.01 && !alto.toca && alto.y > casa.y + 0.03, alto);
  await rasparLija(); await hastaQue(async () => (await M("cer()")).k === 0, 4000); const fin = await M("cajaYBase()");
  const lejos = await M("cerilloFuera()");
  anota("prendido: la caja vuelve a la mesa a un lado (no sobre el mechero) y el cerillo queda fuera, en la derecha", (await E("cerillo")) === "encendido_lejos" && Math.abs(fin.y - casa.y) < 0.001 && fin.sep > 0.01 && lejos > 0.02, { fin, cerillo_a_caja_m: lejos });
}
// (d) raspar como en la vida real: 8 trazos a 360 px (4 direcciones × 2 velocidades); rápidos prenden, lentos no
if (va("raspar8")) {
  await abrir(360, 800, true, "?captura=1", 3);
  const dirs = [["a lo largo, hacia afuera", 0], ["a lo largo, hacia uno", 180], ["en diagonal hacia abajo", 35], ["en diagonal hacia arriba", -145]];
  for (const [nombre, gira] of dirs) for (const [vel, ms] of [["rápido", 80], ["lento", 700]]) {
    await reinicia(LISTO); await vista("raspar");
    await sacar(); await w(300);
    const l = await P("lija"), mx = (l.de.x + l.a.x) / 2, my = (l.de.y + l.a.y) / 2, ang = Math.atan2(l.a.y - l.de.y, l.a.x - l.de.x) + gira * Math.PI / 180, L = 34;
    const c0 = await M("chispas()"), h = await P("cabeza"), S = { x: mx - Math.cos(ang) * L, y: my - Math.sin(ang) * L }, F = { x: mx + Math.cos(ang) * L, y: my + Math.sin(ang) * L };
    // 18:25: se toma el cerillo por la cabeza, se lleva despacio al inicio del trazo y se da el jalón
    await trazo([...recta(h, S, 0, 350, 6), ...recta(S, F, 380, 380 + ms, 8).slice(1)]);
    const prendio = (await E("cerillo")) !== "guardado";
    anota(`raspar ${nombre}, ${vel}: ${vel === "rápido" ? "prende" : "no prende"}`, vel === "rápido" ? prendio : !prendio, { cer: await M("cer()"), inicio: [Math.round(mx - Math.cos(ang) * L), Math.round(my - Math.sin(ang) * L)], lija: [l.de, l.a].map((p) => [Math.round(p.x), Math.round(p.y)]), aviso: await aviso(), chispa: (await M("chispas()")) > c0 });
    // el aviso que sale tras un raspado fallido no se queda con el siguiente trazo (tapaba la caja en la vista «Raspar»)
    if (vel === "lento") { const q = { x: Math.round(l.a.x), y: Math.round(l.a.y) };   /* la punta más cercana al aviso */
      anota(`tras raspar ${nombre} lento, el aviso no tapa la lija: el toque llega al 3D`, !(await aviso()) || (await evalua(`document.elementFromPoint(${q.x}, ${q.y})?.tagName`)) === "CANVAS", { aviso: await aviso(), lija: q }); }
  }
  // casi bueno: sobre la lija, un poco lento: chispa sin prender y la mano enseña el trazo
  await reinicia(LISTO); await vista("raspar"); await sacar(); await w(300);
  { const l = await P("lija"), c0 = await M("chispas()"); await jalon(l.de, l.a, Math.round(Math.hypot(l.a.x - l.de.x, l.a.y - l.de.y) / 0.35), 8);   // ≈ 0.35 px/ms: más de VMIN × CASI y menos de VMIN
    anota("raspar casi bien (un poco lento): chispa sin prender y la mano enseña el trazo", (await E("cerillo")) === "guardado" && (await M("chispas()")) > c0 && (await M("mano()")).demo, { aviso: await aviso(), mano: (await M("mano()")).demo }); }
}

// 18:25 (Gato: «el cerillo prende sin raspar»): solo prende un trazo rápido que pase la cabeza sobre la lija. Reproducciones:
// sacarlo de un jalón, frotar despacio y luego un jalón rápido fuera, tocar junto a la lija sin tomar el cerillo, y las demos.
if (va("prende")) {
  await abrir(360, 800, true, "?captura=1", 3);
  const apagado = async () => (await E("cerillo")) === "guardado";
  // revisión de A (16 dic). #4: reiniciar a media «Raspar un cerillo» (su chispa sale 300 ms después) no deja chispa ni cuenta viva
  { await reinicia(LISTO); await evalua("__mechero.rasparCerillo()"); await w(60); await reinicia(LISTO); await w(700);
    const f = await M("fisica()"); anota("reiniciar a medio raspado no deja la chispa pendiente (ni contadores vivos)", f.chispasPrende === 0 && (await apagado()), { chispasPrende: f.chispasPrende }); }
  // #3: un solo tramo largo que empieza en la lija y sigue de largo (su punto medio queda fuera) también cuenta y prende
  { await reinicia(LISTO); await vista("raspar"); await sacar(); await w(300);
    const l = await P("lija"), h = await P("cabeza"), fin = { x: l.a.x + (l.a.x - l.de.x) * 1.5, y: l.a.y + (l.a.y - l.de.y) * 1.5 };
    await trazo([...recta(h, l.de, 0, 700, 8), [fin.x, fin.y, 730 + 175]]); await w(300);
    anota("raspón de un solo tramo largo que cruza la lija prende (aunque su punto medio quede fuera)", !(await apagado()), { cer: await M("cer()"), aviso: await aviso(), largo: Math.round(Math.hypot(fin.x - l.de.x, fin.y - l.de.y)) }); }
  // #2: en pantalla grande (lija larga) un raspón de 64 px a 0.6 px/ms prende: el largo pedido ya no crece con la pantalla
  { await abrir(1280, 720, false); await reinicia(LISTO); await vista("raspar"); await sacar(); await w(300);
    const l = await P("lija"), h = await P("cabeza"), L = Math.hypot(l.a.x - l.de.x, l.a.y - l.de.y), k = Math.min(1, 64 / L), fin = { x: l.de.x + (l.a.x - l.de.x) * k, y: l.de.y + (l.a.y - l.de.y) * k };
    await trazo([...recta(h, l.de, 0, 700, 8), ...recta(l.de, fin, 730, 730 + 105, 6).slice(1)]); await w(300);
    anota("pantalla grande: un raspón de 64 px rápido sobre la lija prende", !(await apagado()), { lija_px: Math.round(L), cer: await M("cer()"), aviso: await aviso() });
    await abrir(360, 800, true, "?captura=1", 3); }
  // 1. sacarlo de un jalón rápido (y seguir de largo): sale, pero no prende
  await reinicia(LISTO); await vista("raspar");
  { const p = await P("sacar"); await trazo(recta(p, { x: p.x + p.dx * 2.2, y: p.y + p.dy * 2.2 }, 0, 90, 10));
    anota("sacar el cerillo de un jalón rápido no lo prende", (await apagado()) && (await M("cer()")).fase === "afuera", { cer: await M("cer()") }); }
  // 2. ya afuera: frotar despacio sobre la lija y, sin soltar, un jalón rápido lejos de ella: no prende
  await reinicia(LISTO); await vista("raspar"); await sacar(); await w(300);
  { const l = await P("lija"), lejos = { x: l.a.x, y: l.a.y + 120 };
    await trazo([...recta(l.de, l.a, 0, 900, 12), ...recta(l.a, lejos, 920, 980, 6).slice(1)]);
    anota("frotar despacio y luego jalar rápido fuera de la lija no prende", await apagado(), { cer: await M("cer()"), aviso: await aviso() }); }
  // 3b. tocar la lija (sin tomar el cerillo) y frotar rápido a lo largo: no lo toma ni lo prende
  await reinicia(LISTO); await vista("raspar"); await sacar(); await w(300);
  { const l = await P("lija"), h = await P("cabeza"), lejos = Math.hypot(l.a.x - h.x, l.a.y - h.y) > 40 ? l.a : l.de, otra = lejos === l.a ? l.de : l.a;
    await trazo(recta(lejos, { x: lejos.x + (otra.x - lejos.x) * 0.3, y: lejos.y + (otra.y - lejos.y) * 0.3 }, 0, 60, 6));
    anota("frotar la lija con el dedo sin tomar el cerillo no lo prende", await apagado(), { cer: await M("cer()"), h, lejos }); }
  // 3. un trazo rápido que empieza junto a la lija sin tomar el cerillo, y se va lejos: no prende
  await reinicia(LISTO); await vista("raspar"); await sacar(); await w(300);
  { const l = await P("lija"), m = { x: (l.de.x + l.a.x) / 2, y: (l.de.y + l.a.y) / 2 + 30 };
    await trazo(recta(m, { x: m.x, y: m.y + 150 }, 0, 80, 8));
    anota("un trazo rápido que empieza junto a la lija y se aleja no prende", await apagado(), { cer: await M("cer()") }); }
  // 4. rápido sobre la lija: sí prende (lo que debe seguir funcionando)
  await reinicia(LISTO); await vista("raspar"); await sacar(); await w(300);
  { const l = await P("lija"); await trazo(recta(l.de, l.a, 0, 80, 8)); anota("rápido sobre la lija: prende", !(await apagado()), { cer: await M("cer()") }); }
  // 5. ninguna demo de la mano deja el cerillo prendido
  for (const c of ["cerillo", "manguera", "gas", "aire"]) {
    await reinicia(LISTO); await evalua(`__mechero.demoMano("${c}")`); await hastaQue(async () => !(await M("mano()")).demo, 4000); await w(300);
    anota(`la demo «${c}» de la mano no prende el cerillo`, (await apagado()) && !(await E("encendido")), { cerillo: await E("cerillo") });
  }
  await evalua("__mechero.abrirGuia(true)"); await w(800); await prepararse(); await reinicia(LISTO);
  await hastaQue(async () => ["sacar", "cerillo"].includes((await M("guia()")).id), 15000);
  for (let i = 0; i < 2; i++) { await hastaQue(async () => !(await M("mano()")).demo, 4000); await w(400); }
  anota("Guíame: la demo del paso del cerillo no lo deja prendido", await apagado(), { guia: await M("guia()"), cerillo: await E("cerillo") });
  await evalua("__mechero.abrirGuia(false)");
}

// 18:25 (Gato): (b) en el paso 9 la flecha caía sobre la tarjeta del Guíame y la vista «Flama» tapaba alambre o flama;
// (d) los avisos y la mano tapaban la acción. A 360, 390 y 412 px (DPR 3).
const cruza = (a, b) => !!a && !!b && a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
const dentroDe = (a, b) => !!a && !!b && a[0] >= b[0] - 1 && a[1] >= b[1] - 1 && a[2] <= b[2] + 1 && a[3] <= b[3] + 1;
const area = (a) => (a ? Math.max(0, a[2] - a[0]) * Math.max(0, a[3] - a[1]) : 0);
const recorta = (a, b) => [Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.min(a[2], b[2]), Math.min(a[3], b[3])];
if (va("zonas")) for (const [AN, AL] of [[360, 800], [390, 844], [412, 915]]) {
  const anotaZ = (t, ok, x) => anota(`${t} [${AN}]`, ok, x);
  await abrir(AN, AL, true, "?captura=1", 3);
  await evalua("__mechero.abrirGuia(true)"); await w(600);
  await reinicia(LISTO); await evalua("document.getElementById('preparar').open = false"); await evalua("(__mechero.mq().mechero(true), __mechero.pasoGuia('caliente'), __mechero.cambio(), true)"); await w(400);
  for (let t = 0; t < 40 && (await M("viajando()")); t++) await w(100);
  await w(500);
  const z = await M("zonas()"), g = await M("guia()");
  const libre = z.libre;
  anotaZ("paso 9 (alambre): la flecha apunta al alambre, no a la tarjeta", g.id === "caliente" && z.flecha && z.alambre && z.flecha[0] >= z.alambre[0] - 12 && z.flecha[0] <= z.alambre[2] + 12 && z.flecha[1] >= z.alambre[1] - 40 && z.flecha[1] <= z.alambre[3] + 4 && !(z.tarjeta && dentroDe([...z.flecha, ...z.flecha], z.tarjeta)), { g, ...z });
  anotaZ("paso 9: alambre y flama a la vista, sin la tarjeta encima", dentroDe(recorta(z.alambre, [z.flama[0] - 40, -1e4, z.flama[2] + 40, 1e4]), libre) && dentroDe(z.flama, libre), { libre, alambre: z.alambre, flama: z.flama });
  anotaZ("paso 9: una marca tenue en la punta del cono azul", !!z.marca, { marca: z.marca });
  const d0 = await M("mano()"); anotaZ("paso 9: la mano demuestra el gesto una vez", d0.demo || (await hastaQue(async () => (await M("mano()")).demo, 1500)), d0);
  await foto(`zonas-${AN}-alambre.png`);
  await evalua("__mechero.irA('completa', true)"); await w(400); await evalua("__mechero.irA('flama', true)"); await w(700);
  { const z2 = await M("zonas()"); anotaZ("vista «Flama» (con Guíame): alambre y flama sin la tarjeta encima", dentroDe(recorta(z2.alambre, [z2.flama[0] - 40, -1e4, z2.flama[2] + 40, 1e4]), z2.libre) && dentroDe(z2.flama, z2.libre) && !cruza(z2.flama, z2.tarjeta), z2); }
  await evalua("__mechero.abrirGuia(false)"); await w(300);
  // (d) vista «Raspar» con el cerillo afuera: un aviso va arriba, sin tapar caja, lija ni cerillo; la mano ≤ 1/3 de la pantalla
  await reinicia(LISTO); await vista("raspar"); await sacar(); await w(600);
  await evalua("__mechero.aviso('Muy despacio: así no prende. Raspa el cerillo de un jalón rápido sobre la lija.')"); await w(400);
  { const z3 = await M("zonas()"), pant = AN * AL;
    anotaZ("aviso en la franja de arriba, sin tapar caja, cerillo ni lija", z3.aviso && z3.aviso[3] <= AL * 0.3 && !cruza(z3.aviso, z3.caja) && !cruza(z3.aviso, z3.cerillo), z3);
    anotaZ("vista «Raspar»: la mano no ocupa más de un tercio de la pantalla", z3.mano && area(recorta(z3.mano, z3.lienzo)) <= pant / 3, { mano: z3.mano, fraccion: +(area(recorta(z3.mano || [0, 0, 0, 0], z3.lienzo)) / pant).toFixed(2) });
    await foto(`zonas-${AN}-raspar.png`); }
}

// 18:25 (c) (Gato: «mientras arrastraba el alambre el aire bajó solo de 61 % a 21 %»). Con el alambre bajado a la punta del
// cono, el dedo vuelve a tomarlo (con el error de un dedo: ±14 px) y lo mueve: el collarín no se mueve nunca.
// 18:25 (Gato: «con poco gas, flama chiquita; la palanca se ve cruzada solo en 0»): la palanca de cuarto de vuelta no da gas
// en sus primeros 8°; al soltarla ahí cae a 0 (cruzada) y la flama crece con el gas desde muy chica
if (va("llave")) {
  await abrir(360, 800, true, "?captura=1", 3);
  const alto = async () => { const z = (await M("zonas()")).flama; return z ? z[3] - z[1] : 0; };
  await reinicia({ ...LISTO, llave: 90, collarin: 0, encendido: true }); await w(400);
  const a90 = await M("estado().altura_flama"), h90 = await alto();
  await reinicia({ ...LISTO, llave: 20, collarin: 0, encendido: true }); await w(400);
  const a20 = await M("estado().altura_flama"), h20 = await alto();
  anota("llave a 20°: flama chiquita (menos de un tercio de la de llave abierta)", a20 < 0.3 && a90 === 1 && h20 > 0 && h20 < h90 * 0.45, { a20, a90, h20, h90 });
  await reinicia({ ...LISTO, llave: 5, collarin: 0, encendido: true }); await w(400);
  anota("llave a 5°: aún no pasa gas, la flama se apaga", (await M("estado().gas")) === 0 && !(await E("encendido")), { gas: await M("estado().gas"), enc: await E("encendido") });
  await reinicia({ ...LISTO, llave: 5 }); await w(300);
  { const p = await P("llave_punta"); await puntero("abajo", p.x, p.y); await w(60); await puntero("arriba", p.x, p.y); await w(300); }
  anota("al soltar la palanca casi cerrada cae a 0 (se ve cruzada solo en 0)", (await E("llave")) === 0, { llave: await E("llave") });
}
if (va("alambre")) for (const v of ["flama", "completa"]) for (const [AN, AL] of [[360, 800], [412, 915]]) {
  await abrir(AN, AL, true, "?captura=1", 3);
  await evalua("__mechero.abrirGuia(true)"); await w(500);
  await reinicia(LISTO); await evalua("document.getElementById('preparar').open = false");
  await evalua("(__mechero.mq().mechero(true), __mechero.mq().ponerAire(55), __mechero.pasoGuia('caliente'), __mechero.cambio(), true)"); await w(300);
  await vista(v); await w(400);
  const aire0 = await E("collarin");
  // bajar el alambre a 4 mm sobre la punta del cono, como el alumno
  { const s = await M("nuez()"), ppm = await M("pxPorMm()"), meta = (await M("estado()")).punta_del_cono + 4;
    await arrastrar(s.x, s.y, 0, ((await E("sonda_mm")) - meta) * ppm, 14); }
  const malos = []; let toques = 0;
  for (const lx of [-0.02, 0, 0.012, 0.03, 0.05, 0.07]) for (const dy of [-14, 0, 14]) for (const dx of [-10, 10]) {
    const p = await P(`sonda:${lx}`); if (!p) continue;
    const x = Math.round(p.x + dx), y = Math.round(p.y + dy), b = await M(`bajo(${x}, ${y})`);
    if (b?.control === "aire" || b?.control === "gas") malos.push({ lx, dx, dy, x, y, b: b.control });
    if (dx === 10 && lx === 0.03) { toques++; await arrastrar(x, y, 0, dy > 0 ? -12 : 12, 6); }
  }
  const aire1 = await E("collarin");
  anota(`alambre en vista «${v}» [${AN}]: cerca del alambre ningún toque agarra el collarín o la llave, y el aire no cambia`, !malos.length && Math.abs(aire1 - aire0) < 0.5, { aire0, aire1, malos: malos.slice(0, 6), n_malos: malos.length, sonda_mm: await E("sonda_mm"), toques });
  await foto(`alambre-${v}-${AN}.png`);
  await evalua("__mechero.abrirGuia(false)");
}

// la reproducción: sin Guíame, junto al alambre (o su soporte) hay puntos donde la zona de 20 px del kit le da el dedo al
// collarín sin tocarlo («aire*»). En el paso del alambre, bajar el dedo desde ahí no mueve el collarín.
if (va("alambre")) for (const v of ["completa"]) {
  await abrir(360, 800, true, "?captura=1", 3);
  await reinicia(LISTO); await evalua("document.getElementById('preparar').open = false");
  await evalua("(__mechero.mq().mechero(true), __mechero.mq().ponerAire(55), __mechero.moverSonda(170), __mechero.cambio(), true)"); await w(300);
  await vista(v); await w(400);
  const riesgo = (g) => { const e = Object.entries(g), sonda = e.filter(([, id]) => id.startsWith("sonda")).map(([k]) => k.split(",").map(Number));
    return e.filter(([, id]) => id === "aire*").map(([k]) => k.split(",").map(Number)).filter(([x, y]) => sonda.some(([a, b]) => Math.hypot(a - x, b - y) < 30)); };
  const antes = riesgo(await M("rejilla(6)"));
  // el mecanismo, fuera del paso (así sigue el kit): desde ese punto, bajar el dedo gira el collarín
  if (antes.length) { await arrastrar(antes[0][0], antes[0][1], 0, 80, 10); anota(`(c) reproducción: sin Guíame, bajar el dedo junto al alambre gira el collarín (zona de 20 px del kit)`, Math.abs((await E("collarin")) - 55) > 2, { aire: await E("collarin"), punto: antes[0] }); }
  await evalua("__mechero.abrirGuia(true)"); await w(400); await evalua("document.getElementById('preparar').open = false");
  await evalua("(__mechero.empezarDe(" + JSON.stringify(LISTO) + "), __mechero.mq().mechero(true), __mechero.mq().ponerAire(55), __mechero.moverSonda(170), __mechero.pasoGuia('caliente'), __mechero.cambio(), true)"); await w(300); await vista(v); await w(400);
  const ahora = riesgo(await M("rejilla(6)")), aire0 = await E("collarin");
  for (const [x, y] of antes.slice(0, 3)) await arrastrar(x, y, 0, 80, 10);
  anota(`(c) vista «${v}», paso del alambre: junto al alambre el collarín no se agarra por la zona del kit y bajar el dedo no le quita aire`, antes.length > 0 && !ahora.length && Math.abs((await E("collarin")) - aire0) < 0.5,
    { puntos_sin_guia: antes.length, puntos_en_el_paso: ahora.length, aire0, aire1: await E("collarin"), ej: antes.slice(0, 3) });
  await evalua("__mechero.abrirGuia(false)");
}

// 15 dic (bug de Gato en su cel, paso 2): al recorrer la manguera el contorno rojo del realce se estiraba en una franja
// hasta arriba de la pantalla. Ningún vértice del contorno se aleja más de 1 cm de la manguera en todo el recorrido.
if (va("contorno")) {
  await cel();
  await reinicia({ ...LISTO, manguera_revisada: false }); await evalua("__mechero.abrirGuia(true)"); await w(1200); await prepararse();
  await hastaQue(async () => (await M("guia()")).control === "manguera", 4000); await w(1200);
  const n = await M("contornoManguera(true)");
  const eje = await P("manguera_eje"), m = eje.length - 1, en = (t) => { const i = Math.min(m - 1, Math.floor(t * m)), u = t * m - i; return { x: eje[i].x + (eje[i + 1].x - eje[i].x) * u, y: eje[i].y + (eje[i + 1].y - eje[i].y) * u }; };
  let peor = 0; const p0 = en(0.14); await puntero("abajo", p0.x, p0.y); await w(40);
  for (let k = 1; k <= 24; k++) { const q = en(0.14 + 0.84 * k / 24); await puntero("mover", q.x, q.y); await w(50); peor = Math.max(peor, await M("contornoManguera()")); if (k === 12) await foto("contorno-manguera-recorrido.png"); }
  await puntero("arriba", en(0.98).x, en(0.98).y); await w(600);
  anota("contorno rojo de la manguera: ningún vértice se aleja más de 1 cm durante el recorrido", n > 0 && peor < 0.01, { vertices: n, peor_mm: +(peor * 1000).toFixed(2) });
  await evalua("__mechero.abrirGuia(false)");
}

if (va("extras")) {
  // mono (17 dic): «Prepárate» y «Controles alternativos» no quedan abiertos a la vez (uno encima del otro tapaban el lienzo)
  { await cel(); await reinicia({}); await evalua("document.querySelector('#preparar > summary').click()"); await w(200); await evalua("document.querySelector('#alternativos > summary').click()"); await w(200);
    const ab = JSON.parse(await evalua("JSON.stringify([document.getElementById('preparar').open, document.getElementById('alternativos').open])"));
    anota("«Prepárate» y «Controles alternativos» no quedan abiertos a la vez", ab[1] && !ab[0], { preparar: ab[0], alternativos: ab[1] });
    await evalua("document.getElementById('b-conocer').click()"); await w(200);
    const c1 = JSON.parse(await evalua("JSON.stringify([__mechero.E.conocer, document.getElementById('alternativos').open])"));
    await evalua("document.querySelector('#preparar > summary').click()"); await w(200);
    const c2 = JSON.parse(await evalua("JSON.stringify([__mechero.E.conocer, document.getElementById('preparar').open])"));
    anota("un panel a la vez: Conocer cierra los paneles y abrir «Prepárate» sale de Conocer", c1[0] && !c1[1] && !c2[0] && c2[1], { c1, c2 });
    await evalua("document.getElementById('preparar').open = false"); }
  await abrir(1280, 720, false);
  await vista("completa");
  await reinicia(LISTO);
  await sacarYRaspar();
  anota("compu: con el mouse se raspa el cerillo (jalón rápido)", (await E("cerillo")) === "encendido_lejos");
  await evalua("document.getElementById('alternativos').open = true"); await w(200);
  await evalua("document.getElementById('a-acercar').click(); document.getElementById('a-gas').click()");
  anota("compu: «Llevarlo a la boca» y «Gas: abrir» de Controles alternativos prenden el mechero", await hastaQue(() => E("encendido"), 3000));
  await evalua("document.getElementById('a-aire').click()");
  anota("compu: «Aire: abrir» da flama azul", await hastaQue(async () => (await E("tipo_de_flama")) === "azul", 3000));
  await evalua("__mechero.abrirGuia(true)"); await w(1400);
  await foto("pc-guiame.png");
}

// ---------------------------------------------------------------- prácticas nuevas (16 dic): arranque de cada una
// 18 dic (prueba de Gato en PC, 1552 × 762: «Cannot read properties of undefined (reading 'userData')» al abrir «Combustión»):
// la cápsula llegaba antes que las pinzas y el ciclo ya las usaba. Aquí un modelo de cada práctica llega 1.5 s tarde.
if (va("carrera")) for (const [AN, AL, MOV] of [[1552, 762, false], [412, 915, true]]) {
  await abrir(AN, AL, MOV);
  await evalua(`(() => { const f = window.fetch; window.fetch = (u, ...a) => (/pinzas\.glb|tubo-ensayo\.glb/.test(String(u)) ? new Promise((r) => setTimeout(r, 1500)).then(() => f(u, ...a)) : f(u, ...a)); })()`);
  for (const id of ["combustion", "tubo"]) {
    await evalua(`(__mechero.practica("${id}"), true)`);
    const llego = await hastaQue(async () => !!(await P(id === "combustion" ? "pinzas" : "pinza").catch(() => null)), 9000);
    await w(600);
    anota(`práctica «${id}» con un modelo que llega tarde: no truena y termina de cargar [${AN} × ${AL}]`, llego && !(await evalua("(window.__errores || []).length")) && !consola.some((c) => /ERROR/.test(c)), { llego, errores: await evalua("JSON.stringify(window.__errores || [])"), consola: consola.slice(0, 3) });
  }
}
if (va("practicas")) {
  await cel();
  for (const id of ["combustion", "tubo"]) {
    await evalua(`__mechero.practica("${id}")`).catch((e) => anota(`práctica «${id}»: elegirla no truena`, false, { e: e.message.slice(0, 300) })).then(() => evalua(`__mechero.pr().elegir("${id}")`).catch((e) => console.log("PILA", e.message.slice(0, 900)))); await w(2500);
    { const e = (await M("sesion()")).errores; anota(`práctica «${id}»: elegirla no cuenta ningún error`, Object.values(e).every((v) => !v), e); }
    anota(`práctica «${id}»: carga sin errores`, !(await evalua("(window.__errores || []).length")), { errores: await evalua("JSON.stringify(window.__errores || [])") });
    const q = {};
    for (const k of (id === "combustion" ? ["pinzas", "pinzas_punta", "capsula", "borde", "azulejo", "papel", "flama"] : ["pinza", "tubo_agarre", "tubo_fondo", "gradilla_hueco", "flama"])) q[k] = await P(k);
    anota(`práctica «${id}»: carga sus objetos y los ubica en pantalla`, Object.values(q).every((p) => p && isFinite(p.x) && p.x > 0 && p.x < VP.w && p.y > 0 && p.y < VP.h), q);
    await foto(`cel-practica-${id}.png`);
  }
}

// ---------------------------------------------------------------- 16 dic: técnica segura y las dos prácticas nuevas
// un dedo que se queda puesto entre pasos (tomar, llevar, sostener, soltar), como la mano real
const dedo = { x: 0, y: 0 };
async function bajar(p) { dedo.x = p.x; dedo.y = p.y; await puntero("abajo", p.x, p.y); await w(50); }
let pasoVisto = null; const fueraDePantalla = [];     // 17 dic: un dedo real no sale de la pantalla (los aros quedaban fuera al cerrar las pinzas)
async function llevar(p, pasos = 10, ms = 30) { const a = { ...dedo }; if (p.x < 0 || p.y < 0 || p.x > VP.w || p.y > VP.h) fueraDePantalla.push({ x: Math.round(p.x), y: Math.round(p.y), de: [Math.round(a.x), Math.round(a.y)], paso: pasoVisto }); for (let k = 1; k <= pasos; k++) { dedo.x = a.x + (p.x - a.x) * k / pasos; dedo.y = a.y + (p.y - a.y) * k / pasos; await puntero("mover", dedo.x, dedo.y); await w(ms); } }
async function subir() { await puntero("arriba", dedo.x, dedo.y); await w(450); }
// lleva lo que sostiene el dedo hasta que el punto `que` (pantalla) quede en `meta` (3 correcciones, como el ojo)
async function hastaQueQuede(que, meta, pasos = 10) { for (let i = 0; i < 4; i++) { const p = await P(que); if (Math.hypot(meta.x - p.x, meta.y - p.y) < 4) return; await llevar({ x: dedo.x + meta.x - p.x, y: dedo.y + meta.y - p.y }, pasos); } }
// mientras pasa algo: ¿la mano entró a la columna caliente? ¿se puso roja?
async function vigilar(ms, f = async () => {}) {
  const r = { dentro: 0, rojo: false, muestras: 0 };
  for (let t = 0; t < ms; t += 150) {
    await f(t);
    const a = await M("agarreMundo()"); if (a && (await M(`enCalor(${JSON.stringify(a)})`))) r.dentro++;
    if ((await M("mano()")).peligro) r.rojo = true; r.muestras++; await w(Math.max(10, 150 - 60));
  }
  return r;
}
const PRACT = { ...LISTO, llave: 70, collarin: 55, encendido: true };
async function practica(id) { await evalua(`__mechero.practica("${id}")`); await w(1800); await evalua("__mechero.irA('completa', true)"); await w(900); }
const sobreFlama = (mm) => P(`flama:${mm}`);      // un punto del eje de la flama, a tantos mm sobre la boca

// ---------------------------------------------------------------- 17 dic: el paso de las pinzas (Gato no entendió qué hacer)
if (va("paso_pinzas")) {
  await abrir(412, 915, true, undefined, 3);
  await practica("combustion");
  const inicio = await M("pr().mangoMundo()");
  await evalua("__mechero.abrirGuia(true)");
  const Q = (k) => M(`pr().Q.${k}`);
  await w(300); const texto = await evalua("document.querySelector('#pasos')?.textContent || ''");
  anota("pinzas: el texto del paso nombra lo que se agarra («por los aros»)", /aros/.test(texto), { texto: texto.slice(0, 160) });
  // la mano enseña el gesto una vez: las pinzas se abren, viajan con la mano hasta el borde y se cierran; luego regresan
  const vio = await hastaQue(() => M("pr().enDemo()"), 4000);
  let abiertas = 0, cerca = Infinity;
  for (let t = 0; t < 3200 && (await M("pr().enDemo()")); t += 100) {
    abiertas = Math.max(abiertas, Math.abs(await M("pr().abiertas()")));
    const a = await P("pinzas_punta"), b = await P("borde"); cerca = Math.min(cerca, Math.hypot(a.x - b.x, a.y - b.y));
    if (cerca < 25 && t > 600) await foto("cel-pinzas-demo.png").catch(() => {});
    await w(100);
  }
  const fin = await M("pr().mangoMundo()");
  anota("pinzas: la mano lo demuestra y las pinzas viajan con ella, abiertas, hasta el borde de la cápsula", vio && abiertas > 0.05 && cerca < 25, { vio, abiertas, cerca });
  anota("pinzas: al terminar la demostración todo regresa (no cambia el estado)", (await Q("pinzas")) === "mesa" && Math.hypot(fin.x - inicio.x, fin.y - inicio.y, fin.z - inicio.z) < 0.001 && Math.abs(await M("pr().abiertas()")) < 1e-3, { pinzas: await Q("pinzas"), inicio, fin });
  // la flecha apunta a los aros, no al hueco entre los brazos. La flecha baja en vertical y queda ≈ 17 px arriba de los
  // aros: se compara de lado (en línea recta el hueco queda a 16–18 px de la punta y la prueba salía a la suerte)
  await w(400);
  const fa = await M("flechaEnAncla()"), hueco = await P("pinzas");
  anota("pinzas: la flecha apunta a los aros (lo que la mano agarra)", fa && fa.d < 45 && Math.abs(fa.f.x - fa.p.x) < Math.abs(fa.f.x - hueco.x), { fa, hueco });
  await foto("cel-pinzas-flecha.png");
  // el gesto real: el dedo baja en el aro, las pinzas se abren al acercarlas y se cierran en el borde
  const aro = await M("pr().aros()");
  fueraDePantalla.length = 0; await bajar(aro); await llevar({ x: dedo.x - 6, y: dedo.y + 4 }, 3);
  const g1 = await M("pr().gesto()");
  await llevar({ x: dedo.x - 20, y: dedo.y - 6 }, 4);
  const ab1 = Math.abs(await M("pr().abiertas()"));
  await hastaQueQuede("pinzas_punta", await P("borde"), 14);
  anota("pinzas: con las puntas en el borde, los aros siguen en la pantalla (el dedo no se sale)", !fueraDePantalla.length, fueraDePantalla.slice(0, 4));
  anota("pinzas: tomarlas por el aro las lleva (abiertas al acercarlas) y se cierran en el borde", g1?.lleva === "pinzas" && ab1 > 0.05 && (await Q("pinzas")) === "en_capsula" && Math.abs(await M("pr().abiertas()")) < 0.04, { g1, ab1, pinzas: await Q("pinzas"), punta: await P("pinzas_punta"), borde: await P("borde"), dedo, aBorde: await M("pr().aBorde()"), Qp: await M("pr().Q") });
  await subir();
}

// ---------------------------------------------------------------- 17 dic: física visible (cada fenómeno aparece y se enfría)
if (va("fisica")) {
  const F = () => M("fisica()"), DOCS = join(AQUI, "..", "..", "..", "..", "docs", "pulido", "fisica");
  mkdirSync(DOCS, { recursive: true });
  const fotoF = async (n) => { const r = await cdp("Page.captureScreenshot", { format: "webp", quality: 85, clip: { x: 0, y: 0, width: VP.w, height: VP.h, scale: 0.75 } }); writeFileSync(join(DOCS, n + ".webp"), Buffer.from(r.result.data, "base64")); };
  // en ligera: la mitad de partículas (lo demás igual)
  await abrir(412, 915, true, "?captura=1&calidad=ligera", 3); await reinicia({ ...PRACT }); await w(600);
  { const f = await F(), mx = await M("humoMax()"); anota("física, calidad ligera: el aire no tiembla (24 dic, coordinador) y baja las partículas a la mitad", !f.temblor && mx[0] === 25 && mx[1] === 30, { f, mx }); }
  await abrir(412, 915, true, "?captura=1&calidad=media", 3);
  // la flama: el aire tiembla encima (más en la azul que en la amarilla) y nada si está apagada
  await reinicia({ ...PRACT }); await w(600);
  const fa = await F(); await reinicia({ ...PRACT, collarin: 0 }); await w(600); const fy = await F(); await reinicia({ ...LISTO }); await w(400); const f0 = await F();
  anota("física: el aire tiembla sobre la flama (azul más que amarilla; apagada, nada)", fa.temblor && fa.flama > fy.flama && fy.flama > 0 && f0.flama === 0, { azul: fa.flama, amarilla: fy.flama, apagada: f0.flama });
  // la flama amarilla echa humo oscuro; la azul no
  await reinicia({ ...PRACT, collarin: 0 }); await vista("flama");
  const hy = await hastaQue(async () => (await F()).humoOscuro > 2, 4000); await w(800);
  // (17 dic) copiar la pantalla para el temblor hacía que Chrome a veces presentara el lienzo vacío justo aquí: la primera captura
  // tras la espera salía en blanco. Ahora la escena se pinta en una textura: la zona del mechero debe tener contraste
  { const r = await cdp("Page.captureScreenshot", { format: "png", clip: { x: 0, y: VP.h * 0.3, width: VP.w, height: VP.h * 0.45, scale: 0.5 } }), b = brillo(leerPNG(Buffer.from(r.result.data, "base64")));
    anota("física: con el aire temblando, el lienzo nunca se presenta vacío (la primera captura trae la escena)", b.max - b.min > 80, b); }
  anota("física: con temblor la escena sale idéntica a pintarla directo (81 puntos, en la flama y en la vista completa)", (await M("igualConTemblor()")).mx <= 2, await M("igualConTemblor()"));
  await fotoF("flama-amarilla-humo");
  await reinicia({ ...PRACT }); await w(3200);
  anota("física: la flama amarilla echa humo oscuro y la azul no", hy && (await F()).humoOscuro === 0, { azul: (await F()).humoOscuro });
  // el alambre al rojo: cereza en la flama azul; al sacarlo se enfría, el brillo y el temblor bajan solos
  await reinicia({ ...PRACT, sonda_mm: 30 }); await vista("flama");
  const rojo = await hastaQue(async () => { const f = await F(); return f.brilloAlambre > 0.5 && /^#(c|d|e|f)/.test(f.colorAlambre) && f.alambre > 0.5; }, 8000); const fr = await F(); await fotoF("alambre-al-rojo");   // 22 dic (D): las tres a la vez dentro de los mismos 8 s; antes se leía el color justo al cruzar el brillo
  await evalua("__mechero.sondaA(170)"); const baja = [];   // 23 dic: toda la bajada; dos lecturas fijas caían las dos en el brillo máximo cuando GitHub iba lento (#293)
  const apaga = await hastaQue(async () => { const f = await F(); baja.push([f.brilloAlambre, f.alambre]); return f.brilloAlambre === 0; }, 12000); await hastaQue(async () => (await F()).alambre === 0, 20000); const e3 = await F();   // el aire deja de temblar ya frío (< 120 °C)
  anota("física: el alambre en la flama se pone al rojo (color de su temperatura) y el aire tiembla encima", rojo && /^#(c|d|e|f)/.test(fr.colorAlambre) && fr.alambre > 0.5, fr);
  anota("física: fuera de la flama el alambre se enfría poco a poco: brillo y temblor bajan hasta apagarse", apaga && e3.alambre === 0 && baja.every((x, i) => !i || x[0] <= baja[i - 1][0] + 0.001) && baja.some((x) => x[0] > 0 && x[0] < fr.brilloAlambre - 0.02), { antes: fr.brilloAlambre, baja, al_final: e3.alambre });
  // el cerillo: chispa al prender, humo mientras arde, la madera se ennegrece desde la cabeza; al apagarlo, un hilo de humo
  await reinicia(LISTO); await vista("completa");
  await evalua("__mechero.rasparCerillo()"); await w(700);
  const ch = (await F()).chispasPrende; await hastaQue(async () => (await F()).humo > 3, 4000); const c1 = await F(); await w(3000); const c2 = await F(); await fotoF("cerillo-humo-y-madera-quemada");
  anota("física: al prender el cerillo salen chispas, humea y la madera se ennegrece y crece lo quemado", ch >= 1 && c1.humo > 3 && c2.carbon > c1.carbon && c1.carbon > 0, { ch, humo: c1.humo, carbon: [c1.carbon, c2.carbon] });
  await evalua("__mechero.mq().guardarCerillo()"); await w(500); const g1 = await F(); await hastaQue(async () => (await F()).humo === 0, 15000); const g2 = await F();   // sigue la bajada: en una máquina lenta el humo tarda más
  anota("física: al apagar el cerillo queda un hilo de humo que se va", g1.humo > 0 && g2.humo === 0 && g1.carbon === 0, { g1: g1.humo, g2: g2.humo });
  // las pinzas: con la cápsula en la flama, las puntas se ponen al rojo y el aire tiembla sobre la cápsula; afuera se enfrían
  await practica("combustion");
  await bajar(await M("pr().aros()")); await hastaQueQuede("pinzas_punta", await P("borde"), 14); await hastaQueQuede("capsula_fondo", await sobreFlama(25), 14);
  const pr = await hastaQue(async () => (await F()).pr.puntas > 0.05, 12000); const p1 = (await F()).pr; await fotoF("pinzas-puntas-al-rojo");
  anota("física: las puntas de las pinzas se calientan con la cápsula en la flama, brillan y el aire tiembla sobre la cápsula", pr && p1.pinzas_c > 525 && p1.temblorCapsula > 0, p1);
  await hastaQueQuede("capsula_fondo", await P("azulejo"), 16); await subir(); await w(500);
  const q1 = (await F()).pr; await w(3000); const q2 = (await F()).pr;
  anota("física: fuera de la flama, las puntas y la cápsula se enfrían poco a poco (brillo y temblor bajan)", q2.pinzas_c < q1.pinzas_c && q2.puntas <= q1.puntas && q2.temblorCapsula < q1.temblorCapsula && q2.temblorCapsula > 0, { q1, q2 });
  // el tubo: burbujitas en el fondo antes de hervir, vapor por la boca y el vidrio de arriba se empaña; luego se seca
  await practica("tubo");
  // el agua se calienta con watts en la mesa de Ollin (la prueba no escribe la temperatura): k va de 0, frío, a 1, su punto de ebullición
  const ponerTubo = async ({ k = 0, ...o }) => { await reinicia({ ...PRACT, pinza: "en_tubo", tubo: "fuera", ...o });
    await evalua(`(() => { const O = __mechero.mq().mundo, v = O.ver("tubo"), m = 22 + ${k} * (v.ebullicion_C - 22); O.fuente("tubo", { potencia_W: 150 }); for (let i = 0; i < 4000 && O.ver("tubo").temperatura_liquido_C < m; i++) O.darPasos(1); O.fuente("tubo", { potencia_W: 0 }); return true; })()`); };
  await ponerTubo({ k: 0.55 }); await w(500); const f60 = await F(), t60 = f60.pr;
  await ponerTubo({ k: 0.97 }); await w(2500); const t97 = (await F()).pr; await fotoF("tubo-vapor-y-vidrio-empanado");
  anota("física: a medio camino de hervir, burbujitas pegadas al fondo y la pared, sin vapor todavía", t60.pegadas > 0 && !t60.subiendo && f60.vapor === 0, { ...t60, vapor: f60.vapor });
  anota("física: cerca de hervir suben burbujas, sale vapor por la boca y el vidrio de arriba se empaña", t97.subiendo && (await F()).vapor > 3 && t97.vaho > 0.05 && t97.vahoVisible, { t97, vapor: (await F()).vapor });
  // 18 dic (Gato: «el aire caliente deforma el tubo: se ve doblado»): con el aire temblando, lo que se sostiene sale igual
  // que sin temblor (9 puntos a lo largo del tubo y 3 de su pinza)
  { const a = await P("tubo_fondo"), b = await P("tubo_agarre"), c = await P("pinza"), pts = [];
    for (let i = 0; i <= 8; i++) pts.push([a.x + (b.x - a.x) * i / 8, a.y + (b.y - a.y) * i / 8]);
    for (let i = 1; i <= 3; i++) pts.push([b.x + (c.x - b.x) * i / 3, b.y + (c.y - b.y) * i / 3]);
    const r = await M(`firmeIgual(${JSON.stringify(pts)})`);
    anota("física: el aire caliente no deforma lo que se sostiene (el tubo y su pinza salen idénticos con temblor)", r.temblando && r.mx <= 3, r); }
  await ponerTubo({ tubo_vaho: 0.6 }); await w(600); const s1 = (await F()).pr; await w(3000); const s2 = (await F()).pr;
  anota("física: frío, el vapor se acaba y el vidrio se seca poco a poco", s2.vaho < s1.vaho && s2.vaho > 0 && (await F()).vapor === 0 && s2.pegadas === 0, { s1: s1.vaho, s2: s2.vaho });
}

if (va("seguro")) { pasoVisto = "grupo seguro";
  await cel(); await vista("completa"); await reinicia(PRACT); await w(800);
  anota("técnica segura: arranca con flama prendida (sin errores)", await E("encendido"));
  // el alumno toma el alambre justo encima de la flama: la mano se pone roja y el aviso dice por qué; no se mueve
  const mm0 = await E("sonda_mm"), x0 = await P("sonda:0.0");
  await bajar(x0); const rojo = (await M("mano()")).peligro, av = await aviso(); await llevar({ x: x0.x, y: x0.y + 60 }, 8); await subir();
  anota("técnica segura: tomar el alambre encima de la flama prendida → mano roja, aviso con el porqué y el alambre no baja",
    rojo && /flama|pinza|nuez/i.test(av) && Math.abs((await E("sonda_mm")) - mm0) < 3 && (await errores("mano_sobre_flama")) >= 1,
    { peligro: rojo, aviso: av, mm: await E("sonda_mm"), mm0, errores: (await M("sesion()")).errores });
  // regresión: tomado desde la nuez de su pinza (a un lado), sí baja y la mano nunca pasa por la columna caliente
  await reinicia(PRACT); await w(600);
  const nz = await M("nuez()"); await bajar(nz);
  const v = await vigilar(1400, async (t) => { if (t < 1200) await llevar({ x: nz.x, y: nz.y + 120 * Math.min(1, (t + 150) / 1200) }, 1); });
  await subir();
  anota("técnica segura: el alambre baja desde la nuez, la mano se queda afuera de la columna caliente y no se pone roja",
    (await E("sonda_mm")) < mm0 - 10 && v.dentro === 0 && !v.rojo, { mm: await E("sonda_mm"), mm0, ...v });
  // regresión: el cerillo prendido llega a la boca desde un costado; si el dedo pasa por encima de la flama, la mano rodea
  await reinicia({ ...LISTO }); await w(500);
  await sacarYRaspar(); await w(500);
  const k = await P("cerillo"), b = await P("boca");
  await bajar(k);
  const v2 = await vigilar(2400, async (t) => { const u = Math.min(1, (t + 150) / 2200), arriba = Math.sin(u * Math.PI) * 140;
    await llevar({ x: k.x + (b.x - k.x) * u, y: k.y + (b.y - k.y) * u - arriba }, 1); });
  await subir();
  anota("técnica segura: con el dedo pasando por encima de la flama, la mano del cerillo rodea la columna caliente (nunca entra)", v2.dentro === 0, v2);
  await foto("cel-seguro.png");
  // 18 dic (Gato: «la mano a veces no se pone roja cerca de la flama»): un solo lugar lo decide con la temperatura junto a
  // la mano. Los aros de las pinzas (donde va la mano) sobre la flama: roja TODO el tiempo que esté ahí; al alejarla, no
  // con la flama prendida, la mano llega junto a ella al tomar el alambre por encima (el cerillo ya se guardó y los aros
  // de las pinzas quedan 10 cm hacia el alumno, lejos del calor). El dedo se queda ahí 3 s: roja todo ese tiempo; al
  // soltar, la mano se va (no se queda roja sobre la flama)
  await reinicia(PRACT); await w(800);
  await bajar(await P("sonda:0.0")); await w(200);
  const mu = []; for (let i = 0; i < 20; i++) { mu.push([(await M("mano()")).peligro, await M("calorMano()")]); await w(150); }
  anota("peligro: con la mano junto a la flama, la mano está roja todo el tiempo (20 muestras en 3 s)", mu.length === 20 && mu.every(([r, c]) => r && c >= 49), { rojas: mu.filter(([r]) => r).length, calor: mu.map(([, c]) => c).slice(0, 6), aviso: await aviso(), agarre: await M("agarreMundo()"), boca: await M("boca()"), mano: (await M("mano()")).visible });
  await foto("cel-peligro-rojo.png");
  await subir(); await w(1200);
  anota("peligro: al soltar, la mano se va de la flama y deja de estar roja", !(await M("mano()")).visible && !(await M("mano()")).peligro && (await M("calorMano()")) < 44, { calor: await M("calorMano()"), visible: (await M("mano()")).visible, roja: (await M("mano()")).peligro });
  { const b = await M("boca()"); anota("peligro: el aire quema arriba de la boca y no a un lado de ella (ahí se acerca el cerillo)", (await M(`aireEn(${JSON.stringify([b[0], b[1] + 0.06, b[2]])})`)) > 60 && (await M(`aireEn(${JSON.stringify([b[0] + 0.03, b[1], b[2]])})`)) < 30 && (await M(`aireEn(${JSON.stringify([b[0] + 0.09, b[1] + 0.06, b[2]])})`)) < 30); }
}

// ---------------------------------------------------------------- 18 dic: una postura por objeto (la mano toma cada cosa como en la vida real)
if (va("posturas")) {
  const DOCS = join(AQUI, "..", "..", "..", "..", "docs", "pulido", "posturas"); mkdirSync(DOCS, { recursive: true });
  const fotoP = async (n) => { const r = await cdp("Page.captureScreenshot", { format: "webp", quality: 85, clip: { x: 0, y: 0, width: VP.w, height: VP.h, scale: 0.75 } }); writeFileSync(join(DOCS, n + ".webp"), Buffer.from(r.result.data, "base64")); };
  await abrir(412, 915, true, "?captura=1&calidad=media", 3);   // mano 2 (huesos); al final, la mano 1 en calidad ligera
  // pinzas de crisol: el pulgar en un aro y el medio en el otro
  await practica("combustion"); await reinicia(PRACT); await w(600);
  await bajar(await M("pr().aros()")); await llevar({ x: dedo.x - 12, y: dedo.y - 20 }, 6); await w(900);
  { const m = await M("mano()"), ar = await M("pr().aros3d()"), d = [await M(`manoA(${JSON.stringify(ar[0])})`), await M(`manoA(${JSON.stringify(ar[1])})`)], ag = await M("agarreMundo()"), en = await M("pr().manoEn()");
    anota("postura «aros»: al tomar las pinzas de crisol, la mano mete los dedos en los dos aros", m.pose === "aros" && d.every((x) => x < 0.012) && Math.hypot(ag[0] - en[0], ag[1] - en[1], ag[2] - en[2]) < 0.012, { pose: m.pose, aAros_mm: d.map((x) => Math.round(x * 1000)), agarre: ag, en, aros: ar, h: await M("manoHuesos()"), post: await M("postura('pinzas')") }); }
  await evalua("__mechero.irA('completa', true)"); await fotoP("pinzas-de-crisol-dedos-en-los-aros"); await subir();
  // pinza de madera: el puño en el extremo del mango, lejos del resorte
  await practica("tubo"); await reinicia(PRACT); await w(600);
  await bajar(await P("pinza")); await llevar({ x: dedo.x + 6, y: dedo.y - 14 }, 6); await w(900);
  { const m = await M("mano()"), z = await M("pr().pinza3d()"), dm = await M(`manoA(${JSON.stringify(z.mango)})`), dq = await M(`manoA(${JSON.stringify(z.quijada)})`);
    anota("postura «mango»: la pinza de madera se toma con el puño en el extremo del mango, lejos del resorte", m.pose === "mango" && dm < 0.012 && dq > 0.08, { pose: m.pose, alMango_mm: Math.round(dm * 1000), aLaQuijada_mm: Math.round(dq * 1000), z, ag: await M("agarreMundo()"), h: await M("manoHuesos()"), post: await M("postura('pinza')") }); }
  await fotoP("pinza-de-madera-puno-en-el-mango"); await subir();
  // cerillo: entre las yemas, por la cola; la cabeza libre
  await practica("encender").catch(() => {}); await reinicia({ ...LISTO }); await w(500);
  await sacarYRaspar(); await w(400);
  await bajar(await P("cerillo")); await llevar({ x: dedo.x - 10, y: dedo.y - 30 }, 6); await w(900);
  { const m = await M("mano()"), c = await M("cerillo3d()"), da = await M(`manoA(${JSON.stringify(c.agarre)})`), dc = await M(`manoA(${JSON.stringify(c.cabeza)})`);
    anota("postura «cerillo»: el cerillo va entre las yemas, tomado por la cola, con la cabeza libre", m.pose === "cerillo" && da < 0.01 && dc > 0.015, { pose: m.pose, alPalito_mm: Math.round(da * 1000), aLaCabeza_mm: Math.round(dc * 1000), c, ag: await M("agarreMundo()"), h: await M("manoHuesos()"), mano: m }); }
  await fotoP("cerillo-entre-los-dedos"); await subir();
  // calidad ligera (mano 1, shape keys): las mismas tres posturas
  await abrir(412, 915, true, "?captura=1&calidad=ligera", 3); await practica("combustion"); await reinicia(PRACT); await w(600);
  await bajar(await M("pr().aros()")); await llevar({ x: dedo.x - 12, y: dedo.y - 20 }, 6); await w(900);
  { const m = await M("mano()"), ar = await M("pr().aros3d()"), d = [await M(`manoA(${JSON.stringify(ar[0])})`), await M(`manoA(${JSON.stringify(ar[1])})`)];
    anota("postura «aros» en calidad ligera (mano 1): también entra en los dos aros", m.pose === "aros" && d.every((x) => x < 0.014), { pose: m.pose, aAros_mm: d.map((x) => Math.round(x * 1000)) }); }
  await subir();
}

// pinzas de crisol de cerca, con la mano de siempre y con la sólida (pedido de A): recién tomadas en la mesa, a 3.5 cm y con la cápsula en alto
if (SOLO.includes("aros")) for (const mano of ["holograma", "solida"]) {
  await abrir(412, 915, true, `?captura=1&calidad=media&mano=${mano}`, 3);
  await practica("combustion"); await reinicia(PRACT); await w(600);
  const deCerca = async (n) => {
    const [p, q] = await M("pr().aros3d()"), c = p.map((v, i) => (v + q[i]) / 2), m = await M("mano()");
    for (const [lado, d] of [["alumno", [0.1, 0.16, 0.2]], ["costado", [0.24, 0.06, -0.1]]]) {
      await evalua(`(__mechero.mirar(${JSON.stringify(c.map((v, i) => v + d[i]))}, ${JSON.stringify(c)}), true)`); await w(700); await foto(`aros-${mano}-${n}-${lado}.png`);
    }
    await evalua("__mechero.irA('completa', true)"); await w(300);
    anota(`aros de cerca · ${mano} · ${n}`, m.visible && m.pose === "aros", { alto_mm: Math.round(c[1] * 1000), aAros_mm: [await M(`manoA(${JSON.stringify(p)})`), await M(`manoA(${JSON.stringify(q)})`)].map((x) => Math.round(x * 1000)), post: await M("postura('pinzas')"), h: await M("manoHuesos()") });
  };
  await bajar(await M("pr().aros()")); await w(900); await deCerca("mesa");
  await llevar({ x: dedo.x - 12, y: dedo.y - 20 }, 6); await w(900); await deCerca("tomadas");
  await hastaQueQuede("pinzas_punta", await P("borde"), 14); await hastaQueQuede("capsula_fondo", await sobreFlama(25), 14); await w(900); await deCerca("en-alto");
  await subir();
}

if (va("combustion")) { pasoVisto = "grupo combustion";
  await cel(); await practica("combustion"); await reinicia(PRACT); await w(600);
  const Q = (k) => M(`pr().Q.${k}`);
  // un toque no hace nada: solo dice cómo
  const c0 = await P("capsula"); await toque(c0.x, c0.y);
  anota("combustión: un toque en la cápsula no la mueve; el aviso dice que va con pinzas", (await Q("capsula")) === "azulejo" && /pinzas/.test(await aviso()), { aviso: await aviso() });
  // las pinzas por su mango, sus puntas al borde, y sin soltar se levanta y se lleva a la flama azul
  await bajar(await P("pinzas"));
  await hastaQueQuede("pinzas_punta", await P("borde"), 14);
  const tomo = (await Q("pinzas")) === "en_capsula";
  await hastaQueQuede("capsula_fondo", await sobreFlama(25), 14);
  { const f = await M("mq().flamaMedidas()");
    anota("combustión: la flama topa con el fondo de la cápsula y no la cruza", f.visible && f.techo !== null && f.arriba <= f.techo + 1e-6, f); }
  const v = await vigilar(5200);
  anota("combustión: tomar las pinzas, cerrarlas en el borde y llevarla a la flama azul es un solo arrastre", tomo && (await Q("capsula_en_flama")), { tomo, enFlama: await Q("capsula_en_flama"), Q: await M("pr().Q") });
  anota("combustión: en la flama azul la cápsula queda limpia (sin hollín) y la mano por los mangos, afuera del calor",
    (await Q("capsula_hollin")) < 0.02 && (await Q("capsula_azul_s")) >= 4 && v.dentro === 0 && !v.rojo, { hollin: await Q("capsula_hollin"), azul: await Q("capsula_azul_s"), ...v });
  await foto("cel-combustion-azul.png");
  // regresión: pasarla de un lado al otro de la flama: la mano, en los mangos, nunca entra a la columna caliente
  const f = await P("flama");
  const v1 = await vigilar(1500, async (t) => llevar({ x: Math.max(24, f.x - 160 * Math.min(1, (t + 150) / 1400) - 20), y: dedo.y }, 1)   /* cruza la flama sin salir de la pantalla (un dedo real no sale) */);
  anota("combustión: al pasar la cápsula al otro lado de la flama, la mano (en los mangos) nunca entra a la columna caliente", v1.dentro === 0, { ...v1, aviso: await aviso() });
  await hastaQueQuede("capsula_fondo", await P("azulejo"), 16); await subir();
  anota("combustión: soltar sobre el azulejo la deja ahí (las pinzas a la mesa)", (await Q("capsula")) === "azulejo" && (await Q("pinzas")) === "mesa", await M("pr().Q"));
  // flama amarilla: cerrar el collarín (la otra mano), tomar de nuevo y sostener: el hollín crece con el tiempo
  await aireCerrado(); await w(500);
  anota("combustión: con el collarín cerrado la flama es amarilla", (await E("tipo_de_flama")) === "luminosa", { t: await E("tipo_de_flama") });
  await bajar(await P("pinzas")); await hastaQueQuede("pinzas_punta", await P("borde"), 14); await hastaQueQuede("capsula_fondo", await sobreFlama(25), 14);
  // se mide al llegar y 1 s después (se llena en 6 s): con la máquina cargada, acercarla tarda y la espera fija lo llenaba
  const h1 = await Q("capsula_hollin"); await w(1000); const h2 = await Q("capsula_hollin");
  anota("combustión: en la flama amarilla el hollín negro crece con el tiempo", h1 < 1 && (h2 > h1 + 0.1 || h2 === 1), { h1, h2 });
  await w(1500);
  { const a = await P("capsula_arriba"), b = await P("capsula_fondo");
    anota("combustión: la mano no tapa la cápsula ni su hollín (lo protagonista)", !(await M(`tapaMano(${a.x}, ${a.y})`)) && !(await M(`tapaMano(${b.x}, ${b.y})`)), { a, b, agarre: await M("agarrePantalla()") }); }
  await foto("cel-combustion-hollin.png");
  // error: soltar las pinzas con la cápsula sobre la flama → cae junto al mechero, aviso y conteo
  await subir();
  anota("error: soltar las pinzas sobre la flama → la cápsula cae, aviso y se cuenta", (await Q("capsula")) === "mesa" && (await errores("soltar_en_flama")) === 1 && /flama|cae|pinzas/i.test(await aviso()), { Q: await Q("capsula"), aviso: await aviso(), e: (await M("sesion()")).errores });
  // error: tomarla con los dedos caliente → mano roja, aviso «quema»
  const c1 = await P("capsula"); await bajar(c1); await llevar({ x: c1.x + 30, y: c1.y }, 4); await subir();
  anota("error: tomar la cápsula caliente con los dedos → la mano se pone roja, «quema» y se cuenta", (await M("mano()")).peligro && /quema/i.test(await aviso()) && (await errores("capsula_caliente_mano")) === 1, { aviso: await aviso(), e: (await M("sesion()")).errores });
  // error: limpiarla con el papel caliente
  const pp = await P("papel"); await bajar(pp); await hastaQueQuede("papel_centro", await P("capsula_arriba"), 14);
  for (let i = 0; i < 6; i++) await llevar({ x: dedo.x + (i % 2 ? -30 : 30), y: dedo.y }, 4, 25);
  await subir();
  anota("error: frotar el papel en la cápsula caliente → no limpia, mano roja y se cuenta", (await errores("limpiar_caliente")) >= 1 && (await Q("capsula_hollin")) > 0.5, { e: (await M("sesion()")).errores, h: await Q("capsula_hollin") });
  // fría (el tiempo pasa): frotar de ida y vuelta la limpia; un toque no
  // 16 dic: entre el aviso de 44 y la quemadura de 49 tocarla solo avisa (se prueba a 48 y a 80 porque se va enfriando)
  { const antes = await errores("capsula_caliente_mano"), cc = await P("capsula");
    await w(2600); await evalua("__mechero.pr().Q.capsula_c = 48"); await bajar(cc); await llevar({ x: cc.x + 30, y: cc.y }, 4); await subir(); const a47 = await aviso(), e47 = await errores("capsula_caliente_mano");
    await w(2600); await evalua("__mechero.pr().Q.capsula_c = 80"); const c2 = await P("capsula"); await bajar(c2); await llevar({ x: c2.x + 30, y: c2.y }, 4); await subir();
    anota("tomar la cápsula a 48 °C solo avisa; a 80 °C quema y se cuenta", /Todavía se siente caliente/.test(a47) && e47 === antes && (await errores("capsula_caliente_mano")) === antes + 1, { a47, antes, e47, e49: await errores("capsula_caliente_mano"), aviso: await aviso(), c: await Q("capsula_c"), cc, c2: await P("capsula"), Q: await Q("capsula") }); }
  await evalua("__mechero.pr().Q.capsula_c = 22"); await w(300);
  const h3 = await Q("capsula_hollin"); const pp2 = await P("papel"); await toque(pp2.x, pp2.y);
  anota("combustión: un toque en el papel no limpia", (await Q("capsula_hollin")) === h3, { h3, h: await Q("capsula_hollin") });
  await bajar(await P("papel")); await hastaQueQuede("papel_centro", await P("capsula_arriba"), 14);
  for (let i = 0; i < 16 && (await Q("capsula_hollin")) > 0; i++) await llevar({ x: dedo.x + (i % 2 ? -30 : 30), y: dedo.y + (i % 2 ? -4 : 4) }, 4, 25);
  await foto("cel-combustion-limpiar.png");
  await subir();
  anota("combustión: frotando el papel de ida y vuelta (gesto real) el hollín se quita", (await Q("capsula_hollin")) <= 0.05, { h: await Q("capsula_hollin") });
}

if (va("tubo")) { pasoVisto = "grupo tubo";
  await cel(); await practica("tubo"); await reinicia(PRACT); await w(600);
  const Q = (k) => M(`pr().Q.${k}`);
  const t0 = await P("tubo"); await toque(t0.x, t0.y);
  anota("tubo: un toque no lo saca; el aviso dice que va con la pinza de madera", (await Q("tubo")) === "gradilla" && /pinza/.test(await aviso()), { aviso: await aviso() });
  // la pinza de madera, por su mango, al tubo cerca de la boca; sin soltar, lo sube fuera de la gradilla
  await bajar(await P("pinza")); await hastaQueQuede("pinza_quijada", await P("pinza_meta"), 14);
  const tomo = (await Q("pinza")) === "en_tubo", k = await M("pxPorMm()");
  await llevar({ x: dedo.x, y: dedo.y - 110 * k }, 12);
  await llevar({ x: dedo.x + 40, y: dedo.y }, 6); await subir();
  anota("tubo: tomar con la pinza y subirlo fuera de la gradilla es un solo arrastre (y se queda en la mano al soltar)", tomo && (await Q("tubo")) === "fuera", { tomo, Q: await M("pr().Q") });
  // inclinarlo: el dedo lleva el fondo (la muñeca gira); boca hacia la cámara → aviso de peligro
  // el dedo lleva el fondo del tubo de donde está a donde va (la muñeca gira la pinza), como la mano real
  let ultimoInclinar = null;
  const inclinar = async (grados) => {
    const tf = await P("tubo_fondo"), c = await P("pinza_meta"), a0 = (tf.x >= c.x ? 1 : -1) * (await Q("tubo_inclinacion"));
    await bajar(tf); ultimoInclinar = { tf, bajo: await M(`bajo(${tf.x}, ${tf.y})`), pasos: [] };
    for (let k = 1; k <= 12; k++) { const m = await M(`pr().puntoFondo(${a0 + (grados - a0) * k / 12})`); await llevar(m, 2, 30); ultimoInclinar.pasos.push(await Q("tubo_inclinacion")); }
    ultimoInclinar.g = await M("pr().gesto()"); await w(700); await subir();
  };
  await inclinar(-45); await w(700);
  const ang = await Q("tubo_inclinacion");
  anota("tubo: el dedo lleva el fondo a un lado: inclinado entre 35° y 60°, la boca hacia un lado (no hacia quien mira)", ang >= 35 && ang <= 60 && !(await Q("boca_a_la_camara")) && !(await errores("boca_hacia_alguien")), { ang, boca: await Q("boca_a_la_camara"), e: (await M("sesion()")).errores });
  // error: el alumno rodea el tubo con la vista (un dedo en lo vacío gira la cámara) hasta quedar frente a la boca
  for (let i = 0; i < 8 && !(await errores("boca_hacia_alguien")); i++) { await arrastrar(VP.w * 0.5, 230, -120, 0, 10); await w(400); }
  anota("error: la boca del tubo hacia la cámara (una persona) → aviso de peligro, mano roja y se cuenta", (await errores("boca_hacia_alguien")) >= 1 && /boca|persona|nadie/i.test(await aviso()), { ang: await Q("tubo_inclinacion"), e: (await M("sesion()")).errores, aviso: await aviso() });
  await vista("completa"); await hastaQue(async () => !(await M("viajando()")), 4000); await w(500);
  // a la flama tomándolo de la pinza; quieto → el agua brinca y sale (error)
  const antesG = await M("gesto()"), pz0 = await P("pinza"); await bajar(pz0); const g0 = await M("pr().gesto()"); await hastaQueQuede("tubo_fondo", await sobreFlama(40), 14);
  const enF = { antesG, pz0, bajo: await M(`bajo(${pz0.x}, ${pz0.y})`), g0, g: await M("pr().gesto()"), fondo: await M("pr().fondo()"), tf: await P("tubo_fondo"), meta: await sobreFlama(40), enFlama: await Q("tubo_en_flama") };
  let brinco = false; const t0b = Date.now(), v = { dentro: 0 };      // en tiempo real: hasta que brinca (no un tiempo fijo)
  while (!brinco && Date.now() - t0b < 120000) { const x = await vigilar(1000, async () => { brinco ||= (await errores("tubo_quieto")) >= 1; }); if (x.dentro) Object.assign(v, x); }
  anota("error: el fondo quieto en la flama → el agua brinca y salpica, se pierde agua, aviso y se cuenta",
    (await errores("tubo_quieto")) >= 1 && (await Q("tubo_ml")) < 8, { ml: await Q("tubo_ml"), c: await Q("tubo_c"), ...enF });
  anota("tubo: la mano lo sostiene por la pinza, afuera de la columna caliente", v.dentro === 0, v);
  await foto("cel-tubo-brinco.png");
  // moviéndolo de lado a lado en la flama: hierve sin brincar
  const antes = await errores("tubo_quieto");
  let hierve = false;
  for (let i = 0, t0 = Date.now(); Date.now() - t0 < 240000 && !hierve; i++) { await llevar({ x: dedo.x + (i % 2 ? -26 : 26), y: dedo.y }, 3, 40); if (i % 4 === 3) hierve = await Q("tubo_hierve"); }
  anota("tubo: moviéndolo de lado a lado en la flama, el agua hierve sin brincar", hierve && (await errores("tubo_quieto")) === antes, { hierve, c: await Q("tubo_c"), e: (await M("sesion()")).errores });
  { const c = await Q("tubo_c"), teb = await M('mq().mundo.ver("ambiente").ebullicion_agua_C');
    anota("tubo: hierve al punto de ebullición del lugar (Ciudad de México, no a 100) y el aviso explica por qué", Math.abs(c - teb) < 1.5 && teb > 92 && teb < 93 && /Ciudad de México hierve a unos 93 °C/.test(await aviso()), { c, teb, aviso: await aviso() }); }
  { const a = await P("tubo_fondo"), b = await P("tubo");
    anota("tubo: la mano no tapa el tubo ni el agua (lo protagonista)", !(await M(`tapaMano(${a.x}, ${a.y})`)) && !(await M(`tapaMano(${b.x}, ${b.y})`)), { a, b, agarre: await M("agarrePantalla()") }); }
  await foto("cel-tubo-hierve.png");
  await subir();
  // regresar: derecho y a su hueco
  // como la persona: lo aparta de la flama arriba de la gradilla, lo endereza y lo baja a su hueco
  const hueco = await P("gradilla_hueco"), kk = await M("pxPorMm()");
  await bajar(await P("pinza")); await hastaQueQuede("pinza_meta", await P("gradilla_hueco:110"), 16); await subir();
  await inclinar(0);
  await bajar(await P("pinza")); await hastaQueQuede("pinza_meta", await P("gradilla_hueco"), 16); await subir();
  anota("tubo: derecho, se regresa a la gradilla y la pinza a la mesa", (await Q("tubo")) === "gradilla", { ang: await Q("tubo_inclinacion"), fondo: await M("pr().fondo()"), Q: await Q("tubo"), ultimoInclinar });
  // el vidrio sigue caliente bajo el dedo aunque ya no hierva; al adelantar el tiempo se enfría y se puede tocar
  const tq = await P("tubo"); await toque(tq.x, tq.y); const quema = await aviso();
  anota("tubo: recién dejado, tocarlo con el dedo quema (manda el vidrio)", /Quema/.test(quema) && (await Q("tubo_vidrio_c")) >= 49, { quema, vidrio: await Q("tubo_vidrio_c") });
  const m0 = await M("mq().mundo.t_s"), hubo = await adelantar(), reloj = await evalua("document.getElementById('tiempo-reloj').textContent"); await foto("cel-tubo-adelantar.png");
  anota("«Adelantar el tiempo» no ocupa lugar: la cámara no se reacomoda al salir ni al quitarse", await evalua("!document.getElementById('tiempo').hidden && getComputedStyle(document.getElementById('tiempo')).position === 'absolute'"));
  const frio = await hastaQue(async () => (await Q("tubo_vidrio_c")) <= 44, 120000); await w(400);
  anota("«Adelantar el tiempo»: a la vista, con reloj; enfría el tubo y se detiene solo", hubo && /^Avanzó \d+:\d\d min$/.test(reloj) && frio && !(await M("mq().adelantando()")) && (await M("mq().mundo.t_s")) - m0 > 60, { hubo, reloj, frio, mesa_s: (await M("mq().mundo.t_s")) - m0 });
  await w(3500); await toque(tq.x, tq.y); anota("tubo: frío, el dedo ya no quema", !/Quema/.test(await aviso()), { aviso: await aviso() });
}

// ---------------------------------------------------------------- Tlamatini, Amatl y «¿Por qué?» (23 dic)
if (va("motores")) {
  await abrir(360, 800, true, "?bienvenida=0", 3);        // sin «captura»: sale el misterio, después de «Empezar»
  await evalua("(document.getElementById('empezar').click(), 1)"); await hastaQue(() => evalua("__mechero.listo() && !!document.getElementById('misterio')"), 40000); await w(600);
  anota("misterio: sale al abrir, con su pregunta", (await evalua("document.getElementById('misterio-titulo')?.textContent || ''")).startsWith("¿Dónde calienta"));
  await foto("cel360-misterio.png");
  await botonPaso("document.querySelector('#misterio button[value=investigar]')"); await w(600);
  anota("misterio: «Investigar» abre Guíame", (await M("guia()")).activa && !(await evalua("!!document.getElementById('misterio')")));
  const T = JSON.parse(await evalua("JSON.stringify(Object.entries(__mechero.tlamatini()).map(([k, t]) => [k, t.faltan, t.sinEntender]))"));
  await evalua("__mechero.abrirGuia(false)"); await evalua('__mechero.practica("combustion")'); await w(2500);
  anota("misterio: cada práctica trae el suyo", (await evalua("document.getElementById('misterio-titulo')?.textContent || ''")).startsWith("¿Una flama"));
  await evalua("document.getElementById('misterio')?.close()"); await evalua('__mechero.practica("tubo")'); await w(2500); await evalua("document.getElementById('misterio')?.close()");
  const T2 = JSON.parse(await evalua("JSON.stringify(Object.entries(__mechero.tlamatini()).map(([k, t]) => [k, t.faltan, t.sinEntender]))"));
  anota("Tlamatini: todas las predicciones se entienden y encuentran su paso", T.length === 3 && T2.every(([, a, b]) => !a.length && !b.length), T2);
  anota("Amatl: la colección está completa", !(await evalua("__mechero.cuaderno().faltan.length")));
  // «¿Por qué?»: sale con el error que ya pasó; el del gas se abre solo y dice qué hacer
  await abrir(360, 800, true, "?captura=1", 3); await reinicia(LISTO);
  const pq = () => evalua("__mechero.porque().estado().id");
  await evalua("(__mechero.mq().ponerLlave(60), 1)"); await hastaQue(async () => (await pq()) === "huele_a_gas", 6000); await w(500); await foto("cel360-gas.png");
  const gas = JSON.parse(await evalua("JSON.stringify([__mechero.porque().estado().abierto, document.querySelector('.porque-texto').textContent, document.querySelector('#lienzo canvas').getBoundingClientRect().height - document.querySelector('.cv-porque').getBoundingClientRect().height])"));
  anota("«¿Por qué?»: con olor a gas se abre solo y dice «Avisa a tu maestro y sal»", (await E("huele_a_gas")) && gas[0] && gas[1].includes("Avisa a tu maestro y sal"), { gas, aviso: await aviso() });
  await evalua("(__mechero.mq().ponerLlave(0), 1)"); await botonPaso("document.querySelector('.porque-boton')");
  anota("«¿Por qué?»: el del gas se puede cerrar", !(await M("porque().estado()")).abierto);
  await reinicia(LISTO); await evalua("(__mechero.mq().mechero(true), 1)"); await w(600);
  await evalua("(__mechero.mq().ponerAire(55), 1)"); await hastaQue(async () => (await E("tipo_de_flama")) === "azul", 4000); await w(1500);
  // el descubrimiento se guarda con su foto, y la foto no está en blanco
  const pag = JSON.parse(await evalua(`(async () => { for (let i = 0; i < 40; i++) { const p = (await __mechero.cuaderno().paginas()).find((x) => x.hallazgo === "flama_azul"); if (p) { const b = await createImageBitmap(p.imagen), c = document.createElement("canvas"); c.width = b.width; c.height = b.height; const g = c.getContext("2d"); g.drawImage(b, 0, 0); const d = g.getImageData(0, 0, b.width, b.height).data; const col = new Set(); for (let k = 0; k < d.length; k += 400) col.add((d[k] >> 4) + "," + (d[k + 1] >> 4) + "," + (d[k + 2] >> 4)); return JSON.stringify({ titulo: p.titulo, colores: col.size }); } await new Promise((r) => setTimeout(r, 100)); } return "null"; })()`));
  anota("Amatl: la flama azul queda en el cuaderno con su foto (no en blanco)", pag?.titulo === "La flama azul" && pag.colores > 20, pag);
  await evalua("(__mechero.E.mano_en_flama = true, __mechero.cambio(), 1)"); await hastaQue(async () => (await pq()) === "mano_arriba", 3000);
  anota("«¿Por qué?»: después de quemarse sale su pregunta", (await pq()) === "mano_arriba" && !(await evalua("document.querySelector('.porque-boton').hidden")), { pq: await pq() });
  await w(400); await foto("cel360-porque.png"); await botonPaso("document.querySelector('.porque-boton')"); await foto("cel360-porque-abierto.png");
  anota("«¿Por qué?»: al tocarlo se lee qué pasó", (await evalua("document.querySelector('.porque-texto').textContent")).startsWith("Tu mano no tocó"));
  await reinicia(LISTO); anota("«¿Por qué?»: al empezar de nuevo se quita", (await pq()) === null);
  await evalua("__mechero.abrirResumen(true)"); await w(300); await foto("cel360-resumen.png");
  anota("«Mi cuaderno» se alcanza desde Resumen y abre", await botonPaso("document.querySelector('.cv-amatl-boton')") && await hastaQue(() => evalua("!!document.querySelector('dialog.cv-amatl[open]')"), 3000));
  await w(500); await foto("cel360-cuaderno.png");
}

// ---------------------------------------------------------------- Guíame de las prácticas 2 y 3 a 360/390/412 con DPR 3
// (lecciones 1: completo con toques reales en los tres anchos; cada paso con la pieza a la vista, la flecha encima y la
// demostración de la mano cuando el dedo está libre; el revisor de blindaje en cada paso)
// 25 dic: tomar la llave mientras la cámara todavía se acerca. El dedo, quieto; si la cámara sigue, la palanca gira sola (y puede reabrir el gas)
if (va("viaje")) {
  await abrir(360, 800, true, undefined, 3); await reinicia({ ...LISTO, llave: 60, collarin: 24, encendido: true }); await evalua("(__mechero.irA('completa'), 1)"); await w(1500);
  const cuando = async (vista) => {
    await evalua(`(__mechero.irA("${vista}"), 1)`); await w(150);
    const p = await P("palanca"), viajaba = await M("viajando()"); await puntero("abajo", p.x, p.y); const v0 = await E("llave"), tomo = (await M("gesto()"))?.control;
    for (let i = 0; i < 12; i++) { await puntero("mover", p.x + (i % 2 ? 7 : 8), p.y); await w(70); }
    const v = await E("llave"), sigue = await M("viajando()"); await puntero("arriba", p.x + 8, p.y); await w(1500); return { vista, viajaba, tomo, sigue, antes: v0, despues: v, al_soltar: await E("llave"), encendido: await E("encendido") };
  };
  const ida = await cuando("llave"); await evalua("(__mechero.irA('completa'), 1)"); await w(1500); const otra = await cuando("collarin");
  anota("con el dedo quieto en la llave, la cámara no la gira", [ida, otra].every((x) => x.viajaba && x.tomo === "gas" && Math.abs(x.despues - x.antes) < 25), { ida, otra });
}
// 25 dic: la fuga al apagar. Con el dedo en la llave, el letrero de arriba cambia de alto (dos renglones → uno) y la franja libre se mueve:
// la mesa no debe correrse bajo el dedo ni girar la llave sola
if (va("franja")) {
  await abrir(360, 800, true, undefined, 3); await evalua("__mechero.practica(\"combustion\")"); await w(1500); await evalua("__mechero.abrirGuia(true)"); await w(5000);
  await evalua("(__mechero.irA(\"llave\"), 1)"); await w(1500);
  const p = await P("llave_punta"), marco = () => M("camaraKit().marco()"), v0 = await E("llave"); await puntero("abajo", p.x, p.y); await w(60); const q = await P(`llave_punta:${p.grados - 20}`); await puntero("mover", (p.x + q.x) / 2, (p.y + q.y) / 2); await w(60); await puntero("mover", q.x, q.y); await w(300);   // pasa los 6 px: antes de eso la pieza no cuenta el gesto
  const v1 = await E("llave"), m1 = await marco(), tomo = (await M("gesto()"))?.control;
  await evalua("(document.querySelector(\"#estado\").style.minHeight = \"70px\", 1)");
  const pasos = []; for (let i = 0; i < 25; i++) { await puntero("mover", q.x + i % 2, q.y); await w(50); pasos.push(Math.round(await E("llave"))); }   // el dedo sigue moviéndose mientras cambia: así salió la fuga
  const v2 = await E("llave"), m2 = await marco(); await puntero("arriba", q.x, q.y); await w(900); const m3 = await marco();
  anota("con el dedo en la llave, un cambio del letrero no mueve la mesa ni gira la llave", tomo === "gas" && Math.abs(v1 - v0) > 10 && pasos.every((v) => Math.abs(v - v1) < 4) && Math.abs(m2.a - m1.a) < 1, { tomo, llave: [v0, v1, v2], pasos, marco: [m1, m2], al_soltar: m3 });
}
if (va("guia2")) for (const [AN, AL, MOV] of TAMANOS) {
  for (const id of ["combustion", "tubo"]) {
    if (fueraDePantalla.length) anota("antes del Guíame: el dedo nunca sale de la pantalla (grupos seguro, combustión y tubo)", false, fueraDePantalla.splice(0).slice(0, 6));
    const R = crearRevisor({ cdp, evalua, gancho: "__mechero", campos: [] });
    const anotaG = (t, ok, x) => anota(`${id}: ${t} [${AN} × ${AL} @3]`, ok, x), fotoG = (n) => foto(`cel${AN === 412 ? "" : AN}-guia-${id}-${n}.png`);
    await abrir(AN, AL, MOV, undefined, MOV ? 3 : 1);
    await evalua(`__mechero.practica("${id}")`); await w(1500);
    await evalua("__mechero.abrirGuia(true)"); await w(1500);
    const paso = () => M("guia()").then((g) => { pasoVisto = g?.id; return g; }), Q = (k) => M(`pr().Q.${k}`);
    const esperar = async (idSig, ms = 9000) => { for (let t = 0; t < ms; t += 100) { if ((await paso()).id === idSig) return true; await w(100); } return false; };
    const vistas = [], demos = [], malos = [], flechas = [];
    // al empezar cada paso: la pieza a la vista con la flecha encima y, con el dedo libre, la mano lo demuestra
    const revisar = async (n, { demo = false } = {}) => {
      for (let t = 0; t < 40 && (await M("viajando()")); t++) await w(100);
      await w(300);
      const v = await M("aLaVista()");
      if (v) { v.tapada = await tapada(v.pieza); const ok = v.dentro && v.tocable && v.libre && !v.tapada && v.flecha === true; vistas.push(ok); if (!ok) malos.push({ n, v }); }
      const fa = await M("flechaEnAncla()"); if (fa) { flechas.push(fa.d < 45); if (fa.d >= 45) malos.push({ n, fa }); }
      if (demo) { const ok = await hastaQue(async () => (await M("demosHechos()")).includes(n), 2500); demos.push(ok); if (!ok) malos.push({ n, demo: false, hechos: await M("demosHechos()") }); await hastaQue(async () => !(await M("mano()")).demo, 4000); }
      await R.revisar(`${id} «${n}»`);
    };
    const pasos = [];
    // llegó al paso n (o ya lo pasó: un gesto largo puede cumplir varios pasos seguidos)
    const ids = await M("L.guiame.map((p) => p.id)");
    const yaPaso = async (n) => (await paso()).paso >= ids.indexOf(n);
    const llega = async (n, ms = 9000) => { const ok = await hastaQue(() => yaPaso(n), ms); pasos.push([n, ok]); if (!ok) anotaG(`debía llegar a «${n}»`, false, { paso: await paso(), Q: await M("pr().Q"), aviso: await aviso() }); return ok; };
    anotaG("Guíame arranca en el primer paso, con el mechero prendido", (await paso()).id === (id === "combustion" ? "c_tomar" : "predice_hervor") && (await E("encendido")), await paso());
    await fotoG("1");
    if (id === "tubo") { await elige(1); await llega("t_tomar", 3000); }
    if (id === "combustion") {
      const llevarYSostener = async (sig, cond) => {
        await bajar(await M("pr().aros()")); await hastaQueQuede("pinzas_punta", await P("borde"), 14);    // por el aro, como dice el paso
        if ((await Q("pinzas")) !== "en_capsula") anotaG("diagnóstico: no se cerraron en el borde", false, { aBorde: await M("pr().aBorde()"), g: await M("pr().gesto()"), punta: await P("pinzas_punta"), borde: await P("borde"), dedo, cap: await Q("capsula"), c: await Q("capsula_c") });
        await hastaQueQuede("capsula_fondo", await sobreFlama(25), 14);
        await llega(sig.en, 3000); await hastaQue(cond, 9000); await fotoG(sig.en);
        await llega(sig.dejar, 3000);
        await hastaQueQuede("capsula_fondo", await P("azulejo"), 16); await subir();
      };
      await revisar("c_tomar", { demo: true });
      await llevarYSostener({ en: "c_azul", dejar: "c_dejar" }, async () => (await Q("capsula_azul_s")) >= 4);
      if (await llega("predice_fondo_amarilla")) { await fotoG("predice"); await elige(1); }
      if (await llega("c_amarilla")) { await revisar("c_amarilla", { demo: true }); await aireCerrado(); }
      if (await llega("c_tomar2")) { await revisar("c_tomar2", { demo: true }); await llevarYSostener({ en: "c_hollin", dejar: "c_dejar2" }, async () => (await Q("capsula_hollin")) >= 0.6); }
      if (await llega("compara_fondo_amarilla")) { await fotoG("compara"); anotaG("Compara: el fondo quedó negro, como predijo", /Tu idea se cumplió/.test(await textoPaso()), await textoPaso()); await seguir(); }
      if (await llega("c_porque")) {
        await revisar("c_porque"); await fotoG("porque");
        if (!MOV) { const b = await P("boca"), t = await evalua("JSON.stringify(document.getElementById('pasos').getBoundingClientRect())").then(JSON.parse); anotaG("«¿Por qué?»: la tarjeta no tapa la flama", b.x > t.right + 8 || b.y > t.bottom + 8, { boca: b, tarjeta: [t.left, t.top, t.right, t.bottom].map(Math.round) }); }
        const boton = async (k) => JSON.parse(await evalua(`JSON.stringify(document.querySelectorAll('#pasos .kit-respuesta-ops .boton')[${k}]?.getBoundingClientRect() || null)`));
        const b0 = await boton(0); if (b0) await toque(b0.x + b0.width / 2, b0.y + b0.height / 2);
        anotaG("«¿por qué?»: la respuesta equivocada no avanza y da una pista", (await paso()).id === "c_porque" && /aire|collar|ox/i.test(await evalua("document.querySelector('#pasos .kit-respuesta-nota')?.textContent || ''")), { b0 });
        const b1 = await boton(1); if (b1) await toque(b1.x + b1.width / 2, b1.y + b1.height / 2);
      }
      if (await llega("c_enfriar")) { await revisar("c_enfriar"); anotaG("«c_enfriar» en tiempo real: sale «Adelantar el tiempo»", await adelantar()); }
      if (await llega("c_limpiar", 60000)) {
        await revisar("c_limpiar", { demo: true });
        await bajar(await P("papel")); await hastaQueQuede("papel_centro", await P("capsula_arriba"), 14);
        for (let i = 0; i < 20 && (await paso()).id === "c_limpiar"; i++) await llevar({ x: dedo.x + (i % 2 ? -30 : 30), y: dedo.y + (i % 2 ? -4 : 4) }, 4, 25);
        await fotoG("limpiar"); await subir();
      }
    } else {
      await revisar("t_tomar", { demo: true });
      await bajar(await P("pinza")); await hastaQueQuede("pinza_quijada", await P("pinza_meta"), 14);
      await llega("t_sacar", 3000);
      await hastaQueQuede("pinza_meta", await P("gradilla_hueco:110"), 12);
      // la cámara viaja al salir el tubo: se espera y se suelta justo arriba del hueco (23 dic: ahí se regresaba solo a la gradilla)
      for (let t = 0; t < 40 && (await M("viajando()")); t++) await w(100);
      await hastaQueQuede("pinza_meta", await P("gradilla_hueco:110"), 12); const altoTubo = await M("pr().fondo()"); await subir(); await w(300);
      anotaG("el tubo recién sacado se queda en la pinza al soltarlo", (await Q("tubo")) === "fuera" && (await Q("pinza")) === "en_tubo", { altoTubo, Q: await M("pr().Q") });
      if (await llega("t_inclinar")) {
        await revisar("t_inclinar", { demo: true });
        const tf = await P("tubo_fondo"), c = await P("pinza_meta"); await bajar(tf);
        for (let k = 1; k <= 12; k++) await llevar(await M(`pr().puntoFondo(${-45 * k / 12})`), 2, 30);
        await w(500); await subir(); await fotoG("inclinar");
      }
      if (await llega("t_flama")) {
        await revisar("t_flama", { demo: true });
        await bajar(await P("pinza")); await hastaQueQuede("tubo_fondo", await sobreFlama(40), 14);
        if (await llega("t_mover", 3000)) {
          const d0 = { mango: await M("pr().mangoMundo().toArray()"), eje: await M("pr().tuboEje()"), rojo: (await M("mano()")).peligro, tf: await P("tubo_fondo"), meta: await sobreFlama(40), boca: await M("boca()"), enF: await Q("tubo_en_flama"), fondo: await M("pr().fondo()"), g: await M("pr().gesto()"), cam: await M("cam()") };
          for (let i = 0, t0 = Date.now(); Date.now() - t0 < 240000 && (await paso()).id === "t_mover"; i++) { await llevar({ x: dedo.x + (i % 2 ? -26 : 26), y: dedo.y }, 3, 40); }
          if ((await paso()).id === "t_mover") anotaG("t_mover: diagnóstico", false, { d0, enF: await Q("tubo_en_flama"), c: await Q("tubo_c"), fondo: await M("pr().fondo()"), g: await M("pr().gesto()"), cam: await M("cam()") });
          await fotoG("mover");
        }
        await llega("t_regresar", 3000);
        const hueco = await P("gradilla_hueco"), kk = await M("pxPorMm()");
        await hastaQueQuede("pinza_meta", await P("gradilla_hueco:110"), 16); await subir();
        await revisar("t_regresar", { demo: true });
        const tf = await P("tubo_fondo"), c = await P("pinza_meta"), a0 = (tf.x >= c.x ? 1 : -1) * (await Q("tubo_inclinacion"));
        const bajoTf = await M(`bajo(${tf.x}, ${tf.y})`); await bajar(tf); const gTf = await M("pr().gesto()"); for (let k = 1; k <= 12; k++) await llevar(await M(`pr().puntoFondo(${a0 - a0 * k / 12})`), 2, 30); await w(400); await subir();
        if (Math.abs(await Q("tubo_inclinacion")) > 8) anotaG("diagnóstico: el tubo no se enderezó", false, { tf, bajoTf, gTf, a0, inc: await Q("tubo_inclinacion"), aviso: await aviso() });
        await bajar(await P("pinza")); await hastaQueQuede("pinza_meta", await P("gradilla_hueco"), 16); await subir();
      }
    }
    if (id === "tubo" && await llega("compara_hervor", 9000)) {
      await fotoG("compara"); anotaG("Compara: predijo 100 °C y aquí hirvió a menos", /Predijiste: A 100 °C\. Pasó: A menos de 100 °C\./.test(await textoPaso()), await textoPaso()); await seguir(); }
    const fin = id === "combustion" ? "c_apagar" : "t_apagar";
    if (await llega(fin, 9000)) { await revisar(fin, { demo: true });
      // cuadro por cuadro: [ms, llave, encendido, cámara viajando, dedo puesto]; sale en la falla de «sin errores»
      await evalua("(window.__traza = [], (function f(t) { const m = __mechero, u = [Math.round(t), +m.E.llave.toFixed(0), +m.E.encendido, +m.viajando(), +!!m.gesto()]; if (u.slice(1).join() !== window.__traza.at(-1)?.slice(1).join()) window.__traza.push(u); if (window.__traza.length < 120) requestAnimationFrame(f); })(0), 1)");
      await llaveA(0, 0); }
    const n = await M("L.guiame.length");
    const ok = await hastaQue(async () => (await paso()).paso === n, 6000);
    anotaG(`Guíame completa con toques reales (${n} de ${n})`, ok, { paso: await paso(), pasos });
    anotaG("el dedo nunca tiene que salir de la pantalla", !fueraDePantalla.length, fueraDePantalla.splice(0).slice(0, 4));
    anotaG("la flecha apunta a lo que la mano agarra (aros, mango de la pinza, fondo del tubo) en cada paso", flechas.length >= 2 && flechas.every(Boolean), { revisados: flechas.length, malos: malos.filter((x) => x.fa) });
    anotaG("en cada paso se ve la pieza y la flecha está encima", vistas.length >= 4 && vistas.every(Boolean), { revisados: vistas.length, malos: malos.filter((x) => x.v) });
    anotaG("la mano demuestra cada gesto nuevo con el dedo libre", demos.length >= 4 && demos.every(Boolean), { revisados: demos.length, malos: malos.filter((x) => x.demo === false) });
    anotaG("sin errores contados en la evidencia", Object.values((await M("sesion()")).errores).every((v) => !v), { ...(await M("sesion()")).errores, giros, traza: (await M("E.huele_a_gas")) || (await errores("fuga")) ? await evalua("JSON.stringify(window.__traza)") : "" });
    await fotoG("listo");
    const r = R.resumen();
    anotaG("blindaje: la vista 3D no queda vacía y no sale ningún aviso de error", r.fallas.length === 0, r);
  }
}

// kit/ajustes.js todavía no acepta «deluxe» (pedido a A en docs/carriles/C.md): el selector funciona, solo no se recuerda
for (let i; (i = consola.findIndex((c) => /«calidad» no acepta "deluxe"/.test(c))) >= 0;) consola.splice(i, 1);
await medirMotores(evalua, "mechero");
anota("sin errores en la consola", !consola.length && !(await evalua("(window.__errores || []).length")), { consola: consola.slice(0, 8), pagina: await evalua("JSON.stringify(window.__errores || [])") });
const malos = res.filter((r) => !r.ok);
writeFileSync(join(SALIDA, "resultado.json"), JSON.stringify({ fecha: new Date().toISOString(), ok: res.length - malos.length, fallas: malos.length, res }, null, 2));
console.log(`\n${res.length - malos.length} ok, ${malos.length} fallas`);
ch.kill(); srv.close(); process.exit(malos.length ? 1 : 0);
