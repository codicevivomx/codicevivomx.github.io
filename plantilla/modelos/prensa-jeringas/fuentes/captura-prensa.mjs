// captura-prensa.mjs — Prueba la página de la prensa hidráulica de jeringas en Chrome sin ventana (CDP, sin dependencias;
// Node ≥ 22), como captura-dinamometro.mjs: celular vertical (390 × 844, 360 × 800 y 412 × 915, todos con DPR 3; táctil) y
// compu (1280 × 720).
//     node plantilla/modelos/prensa-jeringas/fuentes/captura-prensa.mjs [carpeta de salida]
//     (por defecto %TEMP%\carril-C\prensa-capturas)
// env: PUERTO (8003, carril C) · SITIO: carpeta que tiene kit/ (por defecto plantilla/interactivos/) · CALIDAD=ligera|media|alta
//      SOLO=grupo[,grupo]: arranque | toques | errores | tarjetas | guia | anchos | conocer | prueba | extras | niveles | tlamatini | leer (corta: solo los dos pasos donde se lee el dinamómetro) | sello (corta: la flecha en los pasos donde se leen los sellos, y dos dedos)
// Imprime una línea por prueba («ok …» o «FALLA …») y al final «N de M pruebas bien». Tope: 25 min.
// Revisa: copias idénticas, arranque sin errores, toques reales en el 3D (la punta al vaso, llenar, sacar el aire, conectar,
// al tope, la pesa al platillo, empujar), cada error con su consecuencia y su conteo, Guíame completa (40 pasos) con toques y
// respuestas escritas en los tres anchos (estándar §3: la pieza del paso a la vista, tocable ahí y con la flecha encima;
// blindaje en cada paso), Conocer, Ponte a prueba, los tres retos y la evidencia.
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, mkdtempSync, readFile, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { COPIAS } from "./copiar-a-la-pagina.mjs";
import { PIEZAS } from "./armar-paquetes.mjs";
import { huellaDe, NIVELES } from "../../kit-instrumentos/fuentes/juntar-paquetes.mjs";
import { pruebaTlamatini } from "../../kit-instrumentos/fuentes/tlamatini-pieza.mjs";
import { crearRevisor } from "../../kit-instrumentos/fuentes/blindaje.mjs";
import { abrirChrome } from "../../kit-instrumentos/fuentes/chrome-temporal.mjs";
import { rutaServida } from "../../kit-instrumentos/fuentes/ruta-servida.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url));
const PAGINA = join(AQUI, "..", "..", "..", "interactivos", "prensa-jeringas");
const SITIO = process.env.SITIO || join(PAGINA, "..");
const PUERTO = +(process.env.PUERTO || 8003);
const SALIDA = process.argv[2] || join(tmpdir(), "carril-C", "prensa-capturas");
const SOLO = (process.env.SOLO || "").split(",").filter(Boolean);
const va = (g) => !SOLO.length || SOLO.includes(g);
mkdirSync(SALIDA, { recursive: true });
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".glb": "model/gltf-binary", ".webp": "image/webp", ".json": "application/json", ".woff2": "font/woff2", ".mp3": "audio/mpeg" };
const srv = createServer((q, r) => {
  const u = decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html");
  const f = u.startsWith("/prensa-jeringas/") ? join(PAGINA, u.slice(17)) : rutaServida(SITIO, q.url);
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(PUERTO);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 1500000);

const ch = abrirChrome(["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`,
  "--hide-scrollbars", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "about:blank"]);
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

let MOVIL = true, VP = { w: 390, h: 844 };
async function foto(archivo) {
  const r = await cdp("Page.captureScreenshot", { format: "webp", quality: 82, clip: { x: 0, y: 0, width: VP.w, height: VP.h, scale: VP.w >= 1024 ? 1 : 0.5 } });
  writeFileSync(join(SALIDA, archivo.replace(/\.png$/, ".webp")), Buffer.from(r.result.data, "base64"));
}
async function abrir(ancho, alto, movil, consulta = "?captura=1", dpr = 3) {
  MOVIL = movil; VP = { w: ancho, h: alto };
  await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: movil ? dpr : 1, mobile: movil });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil, maxTouchPoints: movil ? 5 : 1 });
  await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/prensa-jeringas/index.html${conCalidad(consulta)}` });
  for (let i = 0; i < 80; i++) { if (await evalua("!!window.__prensa && (__prensa.listo() || !document.getElementById('portada').hidden)").catch(() => false)) break; await w(400); }
  await w(1500);
}
const cel = () => abrir(390, 844, true);
async function puntero(tipo, x, y) {
  if (MOVIL) await cdp("Input.dispatchTouchEvent", { type: { abajo: "touchStart", mover: "touchMove", arriba: "touchEnd" }[tipo], touchPoints: tipo === "arriba" ? [] : [{ x, y }] });
  else await cdp("Input.dispatchMouseEvent", { type: { abajo: "mousePressed", mover: "mouseMoved", arriba: "mouseReleased" }[tipo], x, y, button: "left", buttons: tipo === "arriba" ? 0 : 1, clickCount: 1 });
}
async function toque(x, y) { await puntero("abajo", x, y); await w(60); await puntero("arriba", x, y); await w(500); }
async function arrastrar(x, y, dx, dy, pasos = 14, espera = 30) {
  await puntero("abajo", x, y);
  for (let k = 1; k <= pasos; k++) { await puntero("mover", x + (dx * k) / pasos, y + (dy * k) / pasos); await w(espera); }
  await w(120);
  await puntero("arriba", x + dx, y + dy); await w(600);
}
const T = (expr) => evalua(`JSON.stringify(__prensa.${expr})`).then((t) => (t === undefined ? undefined : JSON.parse(t)));
const E = (campo) => T(`E.${campo}`);
const errores = async (e) => (await T("sesion()")).errores[e] || 0;
const res = [];
const anota = (prueba, ok, extra = {}) => { res.push({ prueba, ok: !!ok, ...extra }); console.log(ok ? "ok " : "FALLA", prueba, Object.keys(extra).length ? JSON.stringify(extra) : ""); };
const vista = async (n) => { await evalua(`__prensa.irA("${n}", true)`); await w(900); };
async function hastaQue(cond, ms = 15000) { for (let t = 0; t < ms; t += 100) { if (await cond()) return true; await w(100); } return false; }
async function quieto(ms = 15000) { await w(300); for (let t = 0; t < ms; t += 150) { if (await T("quieto()")) return true; await w(150); } return false; }
const P = (que) => T(`pantalla(${JSON.stringify(que)})`);
async function tocarEn(que) { await hastaQue(async () => !(await T("viajando()")), 4000); const p = await P(que); if (!p) { anota(`${que}: se encuentra en pantalla`, false); return false; } await toque(p.x, p.y); await quieto(); return true; }
async function arrastrarDe(que, a, pasos = 16) {
  await hastaQue(async () => !(await T("viajando()")), 4000);
  const p = await P(que), q = typeof a === "string" ? await P(a) : a;
  if (!p || !q) { anota(`arrastrar ${que} → ${typeof a === "string" ? a : "punto"}: se encuentra en pantalla`, false, { p, q }); return false; }
  await arrastrar(p.x, p.y, q.x - p.x, q.y - p.y, pasos); await quieto(); return true;
}
// la pesa al centro del platillo, como un alumno que la ve encima (con el desfase con que la agarró); dx: corrida a propósito
async function pesaAlPlatillo(dx = 0) {
  await hastaQue(async () => !(await T("viajando()")), 4000);
  const p = await P("carga"); if (!p) { anota("la pesa se encuentra en pantalla", false); return false; }
  const q = await T(`destinoCarga(${p.x}, ${p.y})`);
  await arrastrar(p.x, p.y, q.x - p.x + dx, q.y - p.y, 20); await quieto(); return true;
}
// un émbolo (o la pinza) con el dedo, despacio: hasta v mL (o v m)
async function deslizar(que, v, pasos = 30, espera = 40) {
  await hastaQue(async () => !(await T("viajando()")), 4000);
  const a = await T(`arrastreA(${JSON.stringify(que)}, ${v})`);
  if (!a || a.x == null) { anota(`${que}: se encuentra en pantalla para arrastrarlo`, false, { a }); return false; }
  await arrastrar(a.x, a.y, 0, a.dy, pasos, espera); await quieto(); return true;
}
const limpio = (o = {}) => evalua(`(__prensa.abrirGuia(false), __prensa.empezarDe(${JSON.stringify(o)}), true)`).then(quieto);
async function escribir(valor, caja = "#paso-acciones") {
  let ok = false;
  for (let k = 0; k < 4 && !ok; k++) {
    if (k) await w(400);
    const hay = await evalua(`(() => { const i = document.querySelector("${caja} .kit-respuesta-valor"); if (!i) return false; i.value = ""; i.focus(); return true; })()`);
    if (!hay) continue;
    await cdp("Input.insertText", { text: String(valor) });
    ok = await evalua(`document.querySelector("${caja} .kit-respuesta-valor")?.value === ${JSON.stringify(String(valor))}`);
  }
  if (!ok) { anota(`campo para escribir en ${caja}`, false); return false; }
  const b = await evalua(`(() => { const r = document.querySelector("${caja} .kit-respuesta button[type=submit]").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
  await toque(b.x, b.y); await w(300);
  return evalua(`(() => { const n = document.querySelector("${caja} .kit-respuesta-nota"); return n && !n.hidden ? n.textContent : ""; })()`);
}
// tocar la opción (botón) que empieza con el texto
async function elegir(inicio, caja = "#paso-acciones") {
  const b = await evalua(`(() => { const b = [...document.querySelectorAll("${caja} .kit-respuesta-ops button")].find((x) => x.textContent.startsWith(${JSON.stringify(inicio)})); if (!b) return null; b.scrollIntoView({ block: "nearest" }); const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
  if (!b) { anota(`opción «${inicio}» en pantalla`, false); return "sin opción"; }
  await toque(b.x, b.y); await w(300);
  return evalua(`(() => { const n = document.querySelector("${caja} .kit-respuesta-nota"); return n && !n.hidden ? n.textContent : ""; })()`);
}
const regla = async (k) => Math.round(await T(`lecturaRegla(${k})`));
async function leerN() { await hastaQue(() => T("discoQuieto()"), 10000); return +(await T("lecturaN()")).toFixed(2); }

{
  const igual = (a, b) => { try { return readFileSync(a).equals(readFileSync(b)); } catch { return false; } };
  const malas = COPIAS.filter(([de, a]) => !igual(de, join(PAGINA, a))).map(([, a]) => a);
  anota("la página trae copias idénticas de los datos, la portada y los 4 .glb", malas.length === 0, { malas });
  const H = JSON.parse(readFileSync(join(PAGINA, "niveles.json"), "utf8")).huellas, viejos = NIVELES.filter((n) => H[n] !== huellaDe(PIEZAS, n));
  anota("los paquetes de los tres niveles salen de los modelos de hoy (si no: node armar-paquetes.mjs)", !viejos.length, { viejos });
}

// SONDA="expresión": abre el cel, evalúa y sale (para depurar)
if (process.env.SONDA) { await cel(); if (process.env.VISTA) await vista(process.env.VISTA); console.log(JSON.stringify(await evalua(process.env.SONDA), null, 0)); await foto("sonda.png"); ws.close(); ch.kill(); srv.close(); process.exit(0); }
// qué realces (borde rojo) se están dibujando: three.js solo esconde lo que vale exactamente false
const realces = () => evalua("(() => { const X = __prensa.tla(); return Object.entries(X.vestidos[X.nivel].datos.realces).filter(([, ms]) => ms.some((m) => m.visible !== false)).map(([c]) => c); })()");
if (va("arranque")) {
  await abrir(390, 844, true, "");
  await foto("cel-portada.png");
  await evalua("document.getElementById('empezar').click()");
  for (let i = 0; i < 60 && !(await evalua("__prensa.listo()")); i++) await w(400);
  await w(2000);
  anota("arranca desde la portada", await evalua("__prensa.listo() && document.getElementById('cargando').hidden"));
  anota("el kit entiende todo el archivo de datos", (await T("L.faltan")).length === 0 && (await T("L.sinEntender")).length === 0, { faltan: await T("L.faltan"), sinEntender: await T("L.sinEntender") });
  await foto("cel-bienvenida.png");
  await cel();
  await foto("cel-inicio.png");
  { const r = await realces(); anota("sin guía no hay bordes rojos en la mesa", r.length === 0, r); }
  const info = await T("info()");
  anota("presupuesto (§16): ≤ 120 mil triángulos y ≤ 200 llamadas en la vista completa", info.tri <= 120000 && info.llamadas <= 200, info);
  for (const v of ["chico", "regla_grande", "arquimedes", "repuestos"]) { await vista(v); await foto(`cel-vista-${v}.png`);
    if (v === "regla_grande") { const p = await P("regla"); anota("la pestaña «Regla» enseña la regla, también antes de moverla", !!p && p.x > 0 && p.x < 390 && p.y > 0 && p.y < 844, { p }); } }
  await abrir(1280, 720, false);
  await foto("pc-inicio.png");
}

// ---------------------------------------------------------------- toques reales: llenar, sacar el aire, conectar y empujar
if (va("toques")) {
  await cel();
  await vista("punta");
  await arrastrarDe("punta", "vaso");
  anota("arrastrar la punta de la manguera al vaso la mete en el agua", (await E("punta")) === "vaso");
  await vista("chico");
  await deslizar("embolo_chico", 5);
  const s1 = await T("estado()");
  anota("jalar el émbolo chico hasta 5: entra primero el aire de la manguera y luego agua", s1.aire_mL > 2 && s1.agua_chica_mL > 1 && s1.h_lleno1, { v: s1.embolo_chico_mL, aire: s1.aire_mL, agua: s1.agua_chica_mL });
  await foto("cel-toque-lleno-con-aire.png");
  await deslizar("embolo_chico", 0);
  const s2 = await T("estado()");
  anota("empujarlo hasta el fondo con la punta en el agua saca el aire en burbujas", s2.aire_mL === 0 && s2.h_purgado, { aire: s2.aire_mL });
  await deslizar("embolo_chico", 5);
  const s3 = await T("estado()");
  anota("al volver a llenarlo ya es pura agua", s3.aire_mL === 0 && s3.h_lleno2 && Math.abs(s3.agua_chica_mL - 5) < 0.35, { agua: s3.agua_chica_mL });
  await vista("punta");
  await arrastrarDe("punta", "boquilla");
  anota("la punta a la boquilla: conectada, floja", (await E("punta")) === "grande" && (await E("manguera")) === "floja");
  await vista("boquilla");
  { const p = await P("punta"); if (p) await arrastrar(p.x, p.y, 0, -24, 8); await quieto(); }
  anota("arrastrarla hacia arriba la mete hasta el tope", (await E("manguera")) === "bien");
  await vista("platillo");
  await pesaAlPlatillo();
  anota("la pesa al centro del platillo", (await E("carga_en")) === "platillo" && (await E("carga_centrada")), { centrada: await E("carga_centrada"), off: await T("P.carga_off"), carga: await P("carga"), plato: await P("centro_platillo") });
  await vista("chico");
  const h0 = await T("estado().h_salida_mm");
  await deslizar("embolo_chico", 0, 44, 45);
  const s4 = await T("estado()");
  anota("empujar despacio hasta el fondo: el grande sube ≈ 15.8 mm con la pesa, sin errores", s4.h_empuje1 && Math.abs(s4.h_salida_mm - h0 - 15.8) < 1.2 && Object.values((await T("sesion()")).errores).every((x) => x === 0), { sube: +(s4.h_salida_mm - h0).toFixed(1), rapidez: s4.rapidez_max_mm_s, err: (await T("sesion()")).errores });
  await vista("platillo"); await foto("cel-toque-empujado.png");
}

// ---------------------------------------------------------------- errores con consecuencia y conteo
const LISTO = { punta: "grande", manguera: "bien", embolo_chico_mL: 5, agua_chica_mL: 5, carga_en: "platillo", trapo_en: "base", h_lleno2: true };
if (va("errores")) {
  await cel();
  // aire
  await limpio({ ...LISTO, agua_chica_mL: 4, aire_mL: 1 }); await vista("chico");
  await deslizar("embolo_chico", 3.5);
  anota("aire: el émbolo baja y el grande casi no sube; aviso y se cuenta", (await errores("aire")) === 1, { err: await errores("aire") });
  await foto("cel-error-aire.png");
  // manguera floja con la pesa: se zafa
  await limpio({ ...LISTO, manguera: "floja" }); await vista("chico");
  await deslizar("embolo_chico", 3);
  anota("manguera floja: se zafa, charco azul y la pesa cae; se cuenta", (await errores("manguera_zafada")) === 1 && (await E("charco")) && (await E("punta")) !== "grande", { punta: await E("punta") });
  await vista("completa"); await foto("cel-error-zafada.png");
  // de golpe
  await limpio(LISTO); await vista("chico");
  { const a = await T("arrastreA('embolo_chico', 0)"); await arrastrar(a.x, a.y, 0, a.dy, 4, 10); await quieto(); }
  anota("empujar de golpe: la pesa brinca y cae; se cuenta", (await errores("de_golpe")) === 1 && (await E("carga_en")) === "mesa");
  // doblada
  await limpio(LISTO); await vista("completa");
  let pm = null, bm = null;
  await hastaQue(async () => !(await T("viajando()")), 4000);      // como en los demás casos: primero termina de acomodarse la cámara
  { const p = pm = await P("manguera"); if (p) { bm = await evalua(`__prensa.bajo(${p.x}, ${p.y})?.control ?? null`); await arrastrar(p.x, p.y, 40, 0, 8); } await quieto(); }
  anota("arrastrar la manguera de lado la dobla: el agua no pasa; se cuenta", (await E("manguera")) === "doblada" && (await errores("manguera_doblada")) === 1, { pm, bm, manguera: await E("manguera") });
  await foto("cel-error-doblada.png");
  { const p = await P("manguera"); if (p) await arrastrar(p.x, p.y, -40, 0, 8); await quieto(); }
  anota("y otra vez de lado la endereza", (await E("manguera")) === "bien");
  // descentrada
  await limpio({ ...LISTO, carga_en: "mesa" }); await vista("platillo");
  await pesaAlPlatillo(30);
  const cent = await E("carga_centrada");
  await vista("chico"); await deslizar("embolo_chico", 2);
  anota("la pesa en la orilla: el émbolo se atora; se cuenta", cent === false && (await errores("carga_descentrada")) === 1, { cent });
  // un solo recorrido: comparar sin leer los dos
  await limpio({ ...LISTO, embolo_chico_mL: 0, agua_chica_mL: 0, agua_salida_mL: 10, h_empuje1: true, lect_chica_antes: 84 });
  await evalua("__prensa.abrirGuia(true)"); await w(600);
  const r1 = await evalua(`__prensa.responder("respuesta_comparar", "Chico: recorre más · Grande: empuja más")`); await w(600);
  anota("comparar con un solo recorrido: no se acepta y se cuenta", typeof r1 === "string" && (await errores("un_solo_recorrido")) === 1, { r1 });
  await evalua("__prensa.abrirGuia(false)");
  // jalar el grande con la manguera floja
  await limpio({ ...LISTO, manguera: "floja", carga_en: "mesa" }); await vista("platillo");
  const aJ = await T("arrastreA('embolo_salida', 8)"), bJ = aJ && await T(`bajo(${aJ.x}, ${aJ.y})?.control`);
  await deslizar("embolo_salida", 8);
  anota("jalar el émbolo grande con la manguera floja: entra aire; se cuenta", (await errores("jalar_el_grande")) === 1, { aJ, bJ, aire: await E("aire_salida_mL"), agua: await E("agua_salida_mL"), m: await E("manguera") });
  // toca el fondo
  await limpio({ colgado: true }); await vista("pinza");
  { const meta = await T("pinzaSumergida()"); await deslizar("pinza", meta - 0.03); }
  anota("bajar la pinza de más: el cilindro toca el fondo y marca menos; se cuenta", (await E("toca_fondo")) && (await errores("toca_el_fondo")) === 1);
  await vista("vaso_arq"); await foto("cel-error-fondo.png");
  const n = (await T("sesion()")).errores;
  anota("cada error contó una vez", Object.keys(n).length === 8 && Object.values(n).every((x) => x === 1), n);
}

// ---------------------------------------------------------------- Guíame completa, con la mano (prueba del alumno nuevo)
let REV = null;
async function revisarPaso(n, ancho, idp) {
  const ok0 = await hastaQue(async () => (await T("guia()")).id === idp, 9000);
  await w(900);
  const pos = () => evalua("(() => { const f = document.querySelector('.kit-senal'), c = document.getElementById('pasos').getBoundingClientRect(); const r = f && !f.hidden ? f.getBoundingClientRect() : null; return Math.round(r ? r.top : 0) + ',' + Math.round(c.bottom); })()");
  let antes = await pos();
  for (let k = 0; k < 20; k++) { await w(300); const ahora = await pos(); if (ahora === antes) break; antes = ahora; }
  const g = await T("guia()");
  const v = JSON.parse(await evalua(`JSON.stringify((() => {
    const t = document.getElementById("paso-texto"), card = document.getElementById("pasos").getBoundingClientRect();
    const f = document.querySelector(".kit-senal"), fr = f && !f.hidden ? f.getBoundingClientRect() : null;
    const tapa = fr && fr.left < card.right && fr.right > card.left && fr.top < card.bottom && fr.bottom > card.top;
    const campo = document.querySelector("#paso-acciones .kit-respuesta, #paso-acciones .aparatos");
    const cr = campo && !document.getElementById("paso-acciones").hidden ? campo.getBoundingClientRect() : null;
    return { flecha: !!fr, tapa: !!tapa, dentro: fr ? fr.left >= 0 && fr.right <= innerWidth && fr.top >= 0 && fr.bottom <= innerHeight : null,
      cortado: t.scrollHeight > t.clientHeight + 2 || t.scrollWidth > t.clientWidth + 2, texto: t.textContent,
      campo: cr ? cr.bottom <= innerHeight + 1 && cr.top >= 0 : null };
  })())`));
  const conFlecha = g.control != null;
  for (let k = 0; k < 40 && (await T("viajando()")); k++) await w(100);
  const vis = conFlecha ? await T("aLaVista()") : null;
  const aLaVista = !vis || (vis.dentro && vis.tocable && vis.libre && vis.flecha === true);
  const pide = { trapo: "Trapo", pesa: "Pesa 100 g", pesa2: "Pesa 100 g", cambiar: "50 mL", colgar: "Aluminio" }[idp];   // el nombre de lo que el paso pide usar siempre se ve
  if (pide) { const n = await evalua(`[...document.querySelectorAll('#rotulos .rotulo')].filter((e) => e.checkVisibility({ visibilityProperty: true })).map((e) => e.textContent)`); anota(`${ancho}: «${idp}» — se ve el nombre «${pide}»`, n.includes(pide), { n }); }
  const mal = await encimados();
  const ok = mal.length === 0 && ok0 && g.id === idp && !v.cortado && (!conFlecha || (v.flecha && !v.tapa && v.dentro)) && v.campo !== false && aLaVista;
  anota(`${ancho}: paso ${n} «${idp}» — ${conFlecha ? "la pieza a la vista y la flecha sobre ella" : "sin pieza que señalar"}, texto completo${v.campo != null ? ", campo a la vista" : ""}`, ok, ok ? {} : { ...v, g, vis, mal });
  await foto(`cel${ancho}-guia-${String(n).padStart(2, "0")}-${idp}.png`);
  if (REV) await REV.revisar(`paso ${n}`);
}
async function guiaCompleta(ancho, alto) {
  REV = crearRevisor({ cdp, evalua, gancho: "__prensa", campos: [] });
  await guiaCompleta0(ancho, alto);
  { const f = await evalua("window.__rotulos?.fallas || []"); anota(`nombres ${ancho} × ${alto}: en todo el Guíame ninguno se queda encima de un botón, la ayuda o la flecha, y el del paso siempre se ve`, !f.length, { f }); }
  const r = REV.resumen(); REV = null;
  anota(`blindaje ${ancho} × ${alto} @3: en todo el Guíame nada queda en negro ni vacío y no sale ningún aviso de error`, r.fallas.length === 0 && r.vistas >= 20, r);
}
const TLA = pruebaTlamatini({ evalua, gancho: "__prensa", anota, foto: (n) => foto(`${n}.png`) });
async function guiaCompleta0(ancho, alto) {
  await abrir(ancho, alto, true, undefined, 3);
  const listas0 = await T("guiasListas()");
  await evalua("document.getElementById('b-guia').click()"); await w(1400);
  let n = 0;
  const paso = async (id) => {
    if (process.env.HASTA && n >= +process.env.HASTA) { console.log("ESTADO", JSON.stringify(await T("estado()")), JSON.stringify(await T("P"))); throw new Error("HASTA"); }
    return revisarPaso(++n, ancho, id);
  };
  await paso("trapo"); await arrastrarDe("trapo", "frente_base");
  await paso("punta_vaso"); await arrastrarDe("punta", "vaso");
  await paso("llenar"); await deslizar("embolo_chico", 5);
  await paso("purgar"); await deslizar("embolo_chico", 0);
  await paso("llenar2"); await deslizar("embolo_chico", 5);
  await paso("conectar"); await arrastrarDe("punta", "boquilla");
  await paso("tope"); { const p = await P("punta"); if (p) await arrastrar(p.x, p.y, 0, -24, 8); await quieto(); }
  await paso("pesa"); await pesaAlPlatillo();
  await paso("leer_chica"); await escribir(await regla(5));
  await paso("regla"); { const r = await realces(); anota(`${ancho}: el borde rojo sale solo en lo que pide la guía (la regla)`, r.join() === "regla", r); } await arrastrarDe("regla", "entre");
  await paso("leer_grande"); await escribir(await regla(20));
  await TLA.predice("recorrido", 1, `${ancho}: `);
  await paso("empujar"); await deslizar("embolo_chico", 0, 44, 45);
  await paso("leer_grande2"); await escribir(await regla(20));
  await paso("leer_chica2"); await escribir(await regla(5));
  await paso("comparar"); await elegir("Chico: recorre");
  await TLA.compara("recorrido", 2, { nombre: `${ancho}: `, guardar: ancho === 390 });
  await paso("regresar"); await deslizar("embolo_chico", 5, 40, 40);
  await paso("quitar"); await arrastrarDe("carga", "mesa_carga");
  await paso("desconectar"); await arrastrarDe("punta", "mesa_punta");
  await paso("cambiar"); await arrastrarDe("jeringa_50", "abrazadera", 20);
  await paso("platillo"); await arrastrarDe("plato", "apoyo", 20);
  await paso("conectar2"); await arrastrarDe("punta", "boquilla");
  await paso("tope2"); { const p = await P("punta"); if (p) await arrastrar(p.x, p.y, 0, -24, 8); await quieto(); }
  await paso("pesa2"); await pesaAlPlatillo();
  await paso("empujar2"); await deslizar("embolo_chico", 0, 44, 45);
  await paso("cuanto"); await elegir("Menos");
  await paso("colgar"); await arrastrarDe("cilindro", "gancho", 20);
  await paso("peso_aire"); await escribir(await leerN());
  await TLA.predice("en_el_agua", 1, `${ancho}: `);
  await paso("sumergir"); await deslizar("pinza", await T("pinzaSumergida()"), 30, 40);
  await paso("peso_agua"); await escribir(await leerN());
  await TLA.compara("en_el_agua", 2, { nombre: `${ancho}: ` });
  await paso("empuje"); await escribir(+((await E("lect_aire_N")) - (await E("lect_agua_N"))).toFixed(2));
  await paso("aparatos");
  for (const a of await T("L.datos.resultado.aparatos")) for (let k = 0; k < (a.principio === "Pascal" ? 1 : 2); k++) {
    const b = await evalua(`(() => { const r = document.querySelector('[data-aparato="${a.id}"]').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
    await toque(b.x, b.y);
  }
  await paso("subir"); await deslizar("pinza", 0.46, 30, 40);
  await paso("descolgar"); await arrastrarDe("cilindro", "mesa_cilindro");
  await paso("quitar2"); await arrastrarDe("carga", "mesa_carga");
  await paso("soltar"); await arrastrarDe("punta", "mesa_punta");
  await paso("sacar_salida"); await arrastrarDe("salida", "vaso", 20);
  await paso("vaciar_salida"); await deslizar("embolo_salida", 0, 30, 40);
  await paso("secar"); await arrastrarDe("trapo", "jeringas", 20);
  // el émbolo se detiene en el tope: sale con un segundo jalón que empieza ahí (ya no se zafa sin querer)
  await paso("sacar_chico"); await deslizar("embolo_chico", 9, 40, 40); await deslizar("embolo_chico", 12, 40, 40);
  await paso("sacar_salida_embolo"); await deslizar("embolo_salida", 70, 40, 40); await deslizar("embolo_salida", 80, 40, 40);   // la de 50 mL sale pasando 75.3
  await quieto(); await hastaQue(async () => (await T("guiasListas()")) > listas0, 4000);
  const g = await T("guia()");
  anota(`${ancho}: Guíame completa con toques reales y respuestas escritas (40 pasos, sin errores)`, (await T("guiasListas()")) === listas0 + 1 && Object.values((await T("sesion()")).errores).every((x) => x === 0), { g, err: (await T("sesion()")).errores });
  await foto(`cel${ancho}-guia-lista.png`);
}
if (va("tarjetas")) for (const [a, h] of [[360, 800], [390, 844], [412, 915]]) {
  await abrir(a, h, true); await evalua("__prensa.abrirGuia(true)"); await w(600);
  const malas = [];
  const pasos = await T("L.guiame.length");
  for (let k = 0; k < pasos; k++) {
    await evalua(`__prensa.irPaso(${k})`); await w(250);
    const m = await evalua(`(() => { const l = document.querySelector('#lienzo canvas').getBoundingClientRect(), c = document.getElementById('pasos').getBoundingClientRect(); return { id: __prensa.guia().id, abajo: Math.round(c.bottom - l.top), mitad: Math.round(l.height / 2) }; })()`);
    if (m.abajo >= m.mitad) malas.push(m);
  }
  anota(`${a}: la tarjeta de Guíame no pasa de la mitad del lienzo en ningún paso`, !malas.length, { malas });
}
if (va("guia")) {
  await guiaCompleta(390, 844);
  anota("Guíame cuenta los 40 pasos en la evidencia", (await T("sesion()")).pasos >= 38, { pasos: (await T("sesion()")).pasos });
  await evalua("__prensa.abrirTabla(true)"); await w(500);
  const filas = await evalua("document.getElementById('tabla-filas').textContent + ' | ' + document.getElementById('tabla-nota').textContent");
  anota("la tabla anota las cuatro lecturas y los dos recorridos", /bajó \d+/.test(filas) && /subió \d+/.test(filas), { filas });
  await foto("cel390-tabla.png");
}
// los dos pasos donde se lee el dinamómetro, sin recorrer toda la guía: a 9 px por rayita de 0.1 N ya se distinguen
if (va("leer")) for (const [a, h] of JSON.parse(process.env.ANCHOS || "[[360,800]]")) {
  const al = async (id) => { await evalua(`__prensa.irPaso(${await evalua(`__prensa.L.guiame.findIndex((p) => p.id === "${id}")`)})`); await w(1800); for (let k = 0; k < 40 && (await T("viajando()")); k++) await w(100); await quieto(); };
  await abrir(a, h, true, undefined, 3); await evalua("document.getElementById('b-guia').click()"); await w(1400);
  await al("colgar"); await arrastrarDe("cilindro", "gancho", 20); anota(`${a}: el cilindro queda colgado`, await E("colgado"));
  for (const idp of ["peso_aire", "peso_agua", "empuje"]) {
    if (idp === "peso_agua") { await al("sumergir"); await deslizar("pinza", await T("pinzaSumergida()"), 30, 40); await quieto(); }
    await al(idp); const marca = await leerN();
    const g = await T("guia()"), px = await T("pxPorN()"), vis = await T("aLaVista()"), giro = await evalua("document.querySelector('.kit-senal').style.getPropertyValue('--giro')");
    anota(`${a}: «${idp}»: las rayitas del dinamómetro se distinguen, el disco está a la vista y la flecha entra de lado`, g.id === idp && px / 10 >= 9 && vis.dentro && vis.libre && vis.flecha === true && marca > 0.2 && giro === "-90deg", { giro, g: g.id, px_por_rayita: +(px / 10).toFixed(1), marca, vis });
    const borde = await T("bordeTubo()"), alt = await evalua("(() => { const q = document.querySelector('#alternativos summary').getBoundingClientRect(); return [Math.round(q.left), Math.round(q.right), Math.round(q.width), Math.round(q.height)]; })()");
    anota(`${a}: «${idp}»: «Controles alternativos» queda fuera del tubo y no tapa la escala`, alt[2] > 0 && alt[3] >= 44 && alt[0] >= borde && alt[1] <= a, { boton: alt, tubo: borde });
    const r = await cdp("Page.captureScreenshot", { format: "png" }); writeFileSync(join(SALIDA, `leer-${a}-${idp}.png`), Buffer.from(r.result.data, "base64"));
  }
}
if (va("anchos")) for (const [a, h] of JSON.parse(process.env.ANCHOS || "[[360,800],[412,915]]")) await guiaCompleta(a, h);

// ---------------------------------------------------------------- Conocer
if (va("conocer")) {
  // cada pieza abre SU ficha, también si el dedo cae a 3 px de la pesa o a 5 de la regla (25 dic: la pesa abría la de la base y la prueba lo daba por bueno)
  const J = "prensa_jeringas_", camaraQuieta = async () => { let a = "", n = 0; await hastaQue(async () => { const b = JSON.stringify((await T("encuadre()")).cam); n = b === a ? n + 1 : 0; a = b; return n >= 4; }, 6000); };
  for (const [a, h] of [[390, 844], [1366, 768]]) {
    await abrir(a, h, a < 600);
    const mal = [], abre = [];
    for (const [que, nodo, dx] of [["carga", J + "carga", 0], ["carga", J + "carga", a < 600 ? 8 : 14], ["embolo_chico", J + "embolo_chico", 0], ["plato", J + "plato", 0], ["punta", J + "manguera", 0], ["regla", J + "regla", 0], ["orilla de la regla", J + "regla", -5], ["trapo", J + "trapo", 0],
      ["cilindro", "dinamometro_cilindro", 0], ["jeringa_10", J + "barril_diez", 0], ["jeringa_50", J + "barril_cincuenta", 0], ["base", J + "base", 0]]) {
      await evalua("__prensa.modoConocer(false)"); await evalua("__prensa.modoConocer(true)"); await vista("completa"); await camaraQuieta();
      // la base: un punto suyo que no quede junto a nada chico
      const p = que === "base" ? await evalua(`(() => { const c = __prensa.pantalla("carga"); for (let y = c.y - 160; y < c.y; y += 4) for (let x = c.x - 160; x < c.x + 40; x += 4) if (document.elementFromPoint(x, y)?.tagName === "CANVAS" && __prensa.parteBajo(x, y) === "prensa_jeringas_base") return { x, y }; return null; })()`)
        : /regla/.test(que) ? await evalua(`(() => { const c = __prensa.pantalla("regla"), xs = []; for (let k = -40; k <= 40; k++) if (__prensa.parteBajo(c.x + k, c.y, true) === "prensa_jeringas_regla") xs.push(c.x + k); return xs.length ? { x: ${que === "regla"} ? xs[xs.length >> 1] : xs[0], y: c.y, ancho: xs.length } : null; })()`) : await P(que);   // la regla que se ve: su centro y su orilla izquierda
      if (!p) { mal.push(que + ": no se encuentra"); continue; }
      await toque(p.x + dx, p.y); await w(500);
      const sel = await T("seleccion()"); abre.push(que + (dx ? "+" + dx : "")); if (sel !== nodo) mal.push(`${que}${dx ? "+" + dx : ""} → ${sel}`);
      if (que === "carga" && !dx) await foto(`${a < 600 ? "cel" : "pc"}-ficha.png`);
    }
    anota(`Conocer a ${a} × ${h}: cada pieza abre su propia ficha y nada se mueve`, !mal.length && abre.length === 12 && (await E("carga_en")) === "mesa" && (await E("punta")) === "mesa", { mal, abre: abre.length, punta: await E("punta") });
    const ms = await evalua(`(() => { const p = __prensa.pantalla("carga"), t = performance.now(); for (let k = 0; k < 20; k++) __prensa.parteBajo(p.x + 14, p.y); return +((performance.now() - t) / 20).toFixed(1); })()`);
    anota(`${a} × ${h}: buscar la ficha tarda menos de 60 ms`, ms < 60, { ms });
  }
  await cel(); await evalua("__prensa.modoConocer(true)"); await w(400);
  await evalua("__prensa.abrirRecorrido()"); await w(1300);
  const n = await T("fichas()");
  for (let k = 1; k < n; k++) { await evalua(`__prensa.irParte(${k})`); await w(1100); if (k % 4 === 0 || k === n - 1) await foto(`cel-recorrido-${k + 1}.png`); }
  anota(`recorrido de las ${n} fichas`, n === 18 && (await evalua("document.getElementById('rec-num').textContent")) === `${n} de ${n}` && (await E("partes_vistas")));
}

// ---------------------------------------------------------------- Ponte a prueba y retos
// nada tapa nada: el aviso, el reloj del reto, los nombres, la lupa y las tarjetas
function encimados() { return evalua(`(() => { const r = (e) => e && !e.closest("[hidden]") && getComputedStyle(e).display !== "none" && getComputedStyle(e).visibility !== "hidden" ? e.getBoundingClientRect() : null;
  const c = [["aviso", "#aviso"], ["reloj", "#reto-reloj"], ["campo", "#reto-campo"], ["paso", "#pasos"], ["lupa", "#lupa"], ["alternativos", "#alternativos"]].flatMap(([n, s]) => { const q = r(document.querySelector(s)); return q && q.width ? [[n, q]] : []; });
  document.querySelectorAll(".rotulo").forEach((e) => { const q = r(e); if (q && q.width) c.push(["«" + e.textContent + "»", q]); });
  const mal = [];
  for (let i = 0; i < c.length; i++) for (let j = i + 1; j < c.length; j++) { const [a, p] = c[i], [b, q] = c[j]; 
    if (Math.min(p.right, q.right) - Math.max(p.left, q.left) > 1 && Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top) > 1) mal.push(a + " y " + b); }
  return mal; })()`); }
if (va("prueba")) {
  await abrir(390, 844, true, "?captura=1&nivel=prepa");   // con prepa: los tres retos
  await evalua("__prensa.prueba().abrir(true)"); await w(400);
  const preguntas = await T("L.preguntas.length");
  for (let k = 0; k < preguntas; k++) {
    await evalua(`(() => { const q = __prensa.L.preguntas.find((p) => p[0] === document.getElementById("prueba-q").textContent);
      [...document.querySelectorAll("#prueba-cuerpo .prueba-op")].find((b) => +b.dataset.k === q[2]).click(); })()`); await w(250);
    await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Siguiente|Ver resultado/.test(b.textContent))?.click()"); await w(250);
  }
  const ex = (await T("sesion()")).examenes.at(-1);
  anota(`examen: todas bien (${preguntas})`, ex && ex.bien === preguntas && ex.de === preguntas, { ex });
  await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Reto práctico/.test(b.textContent))?.click()"); await w(300);
  const empezar = async () => { await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Empezar reto|Repetir reto/.test(b.textContent))?.click()"); await w(900); };
  const sig = async () => { await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Siguiente reto/.test(b.textContent))?.click()"); await w(300); };
  const hechos = [];
  for (let i = 0; i < 3; i++) {
    const id = await T("reto()");
    await empezar();
    { const mal = await encimados(); anota(`reto «${id}»: al empezar nada se encima (reloj, campo, nombres, aviso)`, mal.length === 0, { mal }); }
    await foto(`cel-reto-${id}-inicio.png`);
    if (id === "menor_fuerza") {
      await vista("platillo"); await arrastrarDe("carga", "mesa_carga");
      await vista("punta"); await arrastrarDe("punta", "vaso");
      await vista("chico"); await deslizar("embolo_chico", 0); await deslizar("embolo_chico", 5);
      await vista("repuestos"); await arrastrarDe("jeringa_50", "abrazadera", 20);
      await arrastrarDe("plato", "apoyo", 20);
      await vista("punta"); await arrastrarDe("punta", "boquilla");
      await vista("boquilla"); { const p = await P("punta"); if (p) await arrastrar(p.x, p.y, 0, -24, 8); await quieto(); }
      await vista("platillo"); await pesaAlPlatillo();
      await vista("chico"); await deslizar("embolo_chico", 0, 44, 45);
    } else if (id === "predecir_recorrido") {
      await escribir(16, "#reto-campo");
      await vista("chico"); await deslizar("embolo_chico", 0, 44, 45);
    } else if (id === "calcular_fuerza") {
      await escribir(0.42, "#reto-campo");
    }
    await w(800);
    const r = (await T("sesion()")).retos.at(-1);
    hechos.push(id);
    anota(`reto «${id}»: logrado con toques y respuestas`, r && r.ok === true, { r, err: (await T("sesion()")).errores, e: await T("estado()") });
    await foto(`cel-reto-${id}.png`);
    await sig();
  }
  anota("los tres retos se ofrecen", new Set(hechos).size === 3, { hechos });
  await evalua("__prensa.prueba().abrir(false)"); await evalua("__prensa.abrirResumen(true)"); await w(400);
  await foto("cel-resumen.png");
}

// ---------------------------------------------------------------- compu, controles alternativos y sonido
// ---------------------------------------------------------------- al leer los sellos, la punta de la flecha llega al sello (no a la madera) y dos dedos acercan sin perder el paso
if (va("sello")) for (const [a, h] of JSON.parse(process.env.ANCHOS || "[[360,800],[433,940],[1366,768]]")) {
  await abrir(a, h, a < 600);
  for (const [idp, que, en] of [["leer_chica", "sello_chico", "chica"], ["leer_grande", "sello_grande", "entre"], ["comparar", "sello_grande", "entre"], ["leer_chica2", "sello_chico", "entre"]]) {
    await evalua("__prensa.abrirGuia(true)"); await w(300); await evalua(`(__prensa.empezarDe(${JSON.stringify({ ...LISTO, regla_en: en })}), true)`); await quieto();      // abrir la guía empieza de cero: el estado va después
    await evalua(`__prensa.irPaso(${await evalua(`__prensa.L.guiame.findIndex((p) => p.id === "${idp}")`)})`); await w(1300);
    await hastaQue(async () => !(await T("viajando()")), 6000); await quieto();
    const mide = async () => { const g = await T("guia()"), v = await T("aLaVista()"), s = await evalua(`(() => { const p = __prensa.pantalla("${que}"); return p && { x: p.x, y: p.y }; })()`); return { paso: g?.id, dx: s && v?.punta ? Math.round(v.punta[0] - s.x) : null, dy: s && v?.punta ? Math.round(s.y - v.punta[1]) : null, s }; };
    const m = await mide(); anota(`${a}: «${idp}»: la flecha llega al sello`, m.paso === idp && m.dx !== null && Math.abs(m.dx) <= 6 && m.dy >= -2 && m.dy <= 26 && (await E("regla_en")) === en && (await E("embolo_chico_mL")) > 4.5, { ...m, regla: await E("regla_en"), chico: await E("embolo_chico_mL") });
    await foto(`sello-${a}-${idp}.png`);
    if (a < 600 && (idp === "leer_chica" || idp === "comparar") && m.s) {
      const d0 = await T("camaraKit().distancia()"), pts = (d) => [{ x: m.s.x - d / 2, y: m.s.y + 30, id: 0 }, { x: m.s.x + d / 2, y: m.s.y + 50, id: 1 }];
      await cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: pts(50).slice(0, 1) }); await w(70);
      await cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: pts(50) });
      for (let k = 1; k <= 8; k++) { await cdp("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: pts(50 + 8 * k) }); await w(30); }
      await cdp("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); await w(900);
      const d1 = await T("camaraKit().distancia()"), n = await mide();
      anota(`${a}: «${idp}»: dos dedos acercan y el paso sigue`, d1 < d0 * 0.95 && n.paso === idp, { de: +d0.toFixed(3), a: +d1.toFixed(3), paso: n.paso });
      await foto(`sello-${a}-${idp}-dos-dedos.png`);
    }
  }
}

// ---------------------------------------------------------------- dos dedos, uno sobre una pieza: acerca la cámara; ni toca, ni descuelga, ni cambia de vista
if (va("pellizco")) {
  await cel();
  for (const que of ["regla","embolo_chico","cilindro"]) {
    await limpio(LISTO); await evalua("(__prensa.colgar(true), true)"); await quieto();
    await vista("completa"); await evalua("document.querySelector('#aviso button')?.click()"); await hastaQue(async () => !(await T("viajando()")), 3000);
    const lee = async () => JSON.stringify({ vista: await T("vista()"), colgado: await E("colgado"), chico: +(await E("embolo_chico_mL")).toFixed(2), aviso: await evalua("document.getElementById('aviso').hidden ? '' : document.getElementById('aviso').textContent.trim()") }), antes = await lee(), d0 = await T("camaraKit().distancia()"), p = await P(que);
    if (!p) { anota(`pellizco sobre ${que}: se encontró dónde poner el dedo`, false); continue; }
    const s = p.x > VP.w / 2 ? -1 : 1, pts = (d) => [{ x: p.x, y: p.y, id: 0 }, { x: p.x + s * d, y: p.y + 24, id: 1 }];
    await cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: pts(0).slice(0, 1) }); await w(70);      // un dedo cae primero, como en la mano
    await cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: pts(60) });
    for (let k = 1; k <= 8; k++) { await cdp("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: pts(60 + 10 * k) }); await w(30); }
    await cdp("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); await w(900);
    const luego = await lee(), d1 = await T("camaraKit().distancia()");
    anota(`pellizco sobre ${que}: acerca y no mueve nada más`, luego === antes && d1 < d0 * 0.9, { antes, luego, acerca: +(d1 / d0).toFixed(2) });
    await foto(`cel-pellizco-${que.replace(/\W/g, "-")}.png`);
  }
}

if (va("extras")) {
  // «Conocer» en cel, PC y proyector: nada tapa su banda ni sus botones (25 dic: la tapaba «Controles alternativos»)
  for (const [a, h] of [[433, 960], [1366, 768], [1920, 1080]]) {
    await abrir(a, h, a < 600); await evalua("__prensa.modoConocer(true)"); await vista("completa"); await w(700);
    const tapa = await evalua(`(() => { const b = document.getElementById("conocer-banda"), mal = new Set(); let n = 0;
      for (const e of [b.querySelector("span"), ...b.querySelectorAll("button")]) { const r = e.getBoundingClientRect(); if (!r.width) { mal.add("no se ve: " + e.textContent); continue; }
        for (let i = 0; i <= 8; i++) for (const y of [0.25, 0.5, 0.75]) { const q = document.elementFromPoint(r.left + 2 + (r.width - 4) * i / 8, r.top + r.height * y); n++; if (!q || !b.contains(q)) mal.add(e.textContent.slice(0, 24) + " ← " + (q?.id || q?.textContent?.slice(0, 24) || "nada")); } }
      return { n, mal: [...mal] }; })()`);
    anota(`Conocer a ${a} × ${h}: nada tapa la banda`, tapa.n > 50 && !tapa.mal.length, tapa);
    await foto(`conocer-${a}.png`);
    await evalua("__prensa.modoConocer(false)"); await w(300);
    anota(`${a} × ${h}: al volver a Usar regresa «Controles alternativos»`, await evalua("document.getElementById('alternativos').checkVisibility()"));
  }
  // en PC y proyector están los seis nombres de la mesa (la jeringa de 20 mL está montada y no lleva)
  for (const [a, h] of [[1366, 768], [1920, 1080]]) {
    await abrir(a, h, false); await vista("completa"); await w(700);
    const n = await evalua(`[...document.querySelectorAll("#rotulos .rotulo")].filter((e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true })).map((e) => e.textContent)`), mal = await encimados();
    anota(`${a} × ${h}: los seis nombres de la mesa se ven y nada se encima`, n.join() === "Agua azul,Trapo,Pesa 100 g,10 mL,50 mL,Aluminio" && !mal.length, { n, mal });
    await foto(`pc-nombres-${a}.png`);
  }
  await abrir(1280, 720, false);
  await vista("punta"); await arrastrarDe("punta", "vaso");
  anota("compu: con el mouse la punta va al vaso", (await E("punta")) === "vaso");
  await evalua("__prensa.abrirGuia(true)"); await w(1400);
  await foto("pc-guiame.png");
  await evalua("__prensa.abrirGuia(false)");
  await cel();
  await evalua("document.querySelector('#alternativos').open = true"); await w(300);
  const n = await evalua("document.querySelectorAll('#mandos button, #mandos input').length");
  await evalua("[...document.querySelectorAll('#mandos button')].find((b) => /al vaso/.test(b.textContent)).click()");
  anota("controles alternativos: hay botón o deslizador para cada gesto y funcionan", n >= 20 && (await E("punta")) === "vaso", { n });
  await foto("cel-alternativos.png");
  await evalua("document.getElementById('b-sonido').click()"); await w(300);
  anota("el botón de sonido lo prende", await evalua("__prensa.sonido()"));
}

// ---------------------------------------------------------------- Tlamatini y Amatl: el misterio al abrir y el cuaderno
if (va("tlamatini")) { await abrir(433, 960, true, "?bienvenida=0"); await evalua("document.getElementById('empezar').click()"); await TLA.misterio("cel-misterio"); }

// ---------------------------------------------------------------- Tlahcuilo: la misma práctica en los tres niveles (cel de 433 px)
if (va("niveles")) {
  for (const n of NIVELES) {
    await abrir(433, 960, true, `?captura=1&calidad=${n}`);
    await hastaQue(async () => (await T("tla().nivel")) === n && !(await T("tla().cambiando")), 12000); await w(400);
    anota(`${n}: la mesa se dibuja en su nivel`, (await T("tla().nivel")) === n, { nivel: await T("tla().nivel"), historia: (await T("tla().historia")).map((h) => `${h.que} ${h.nivel || ""}`) });
    await foto(`nivel-${n}-mesa.png`);
    await limpio(LISTO); await vista("chico"); await foto(`nivel-${n}-jeringas.png`);
    const h0 = await T("estado().h_salida_mm"); await deslizar("embolo_chico", 0, 44, 45);
    const sube = (await T("estado().h_salida_mm")) - h0;
    anota(`${n}: con el dedo se empuja y la pesa sube 15.8 mm`, Math.abs(sube - 15.8) < 1.2 && (await E("carga_en")) === "platillo", { sube: +sube.toFixed(1) });
    await foto(`nivel-${n}-empujado.png`);
    await limpio({ colgado: true }); await vista("pinza"); await deslizar("pinza", await T("pinzaSumergida()"), 30, 40);
    const N = await leerN();
    anota(`${n}: el cilindro dentro del agua marca 0.41 N`, Math.abs(N - 0.41) < 0.015, { N });
    await vista("vaso_arq"); await foto(`nivel-${n}-agua.png`);
  }
  await abrir(433, 960, true, "?captura=1"); await limpio({ ...LISTO, embolo_chico_mL: 3, agua_chica_mL: 3, agua_salida_mL: 7 });
  const antes = await T("estado()");
  for (const n of ["ligera", "deluxe", "alta"]) {
    await evalua(`(__prensa.tla().elegir("${n}"), true)`); await hastaQue(async () => (await T("tla().nivel")) === n && !(await T("tla().cambiando")), 12000);
    const s = await T("estado()");
    anota(`cambiar a ${n} a media práctica no mueve nada`, (await T("tla().nivel")) === n && s.carga_en === "platillo" && Math.abs(s.h_salida_mm - antes.h_salida_mm) < 0.01 && Math.abs(s.h_chico_mm - antes.h_chico_mm) < 0.01, { nivel: await T("tla().nivel"), h: s.h_salida_mm });
  }
}

console.log("\n" + res.filter((r) => r.ok).length + " de " + res.length + " pruebas bien");
if (consola.length) console.log("consola:\n" + [...new Set(consola)].join("\n"));
anota("consola limpia", consola.length === 0, { n: consola.length });
writeFileSync(join(SALIDA, "resultado.json"), JSON.stringify(res, null, 1));
ws.close(); ch.kill(); srv.close(); process.exit(res.every((r) => r.ok) ? 0 : 1);
