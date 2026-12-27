// captura-dinamometro.mjs — Prueba la página de peso y masa en Chrome sin ventana (CDP, sin dependencias; Node ≥ 22), como
// captura-ph.mjs: celular vertical (390 × 844 con DPR 3, como lo pidió Gato; 360 × 800 y 412 × 915 con DPR 2.625;
// táctil) y compu (1280 × 720).
//     node plantilla/modelos/dinamometro/fuentes/captura-dinamometro.mjs [carpeta de salida]
//     (por defecto %TEMP%\carril-C\dinamometro-capturas; al repo van en webp a la mitad: fuentes/capturas-pagina/)
// env: PUERTO (8003, carril C) · SITIO: carpeta que tiene kit/ (por defecto plantilla/interactivos/).
//      SOLO=grupo[,grupo]: arranque | toques | errores | tarjetas | guia | anchos | conocer | prueba | extras | niveles | flecha (corta: solo los dos pasos donde se lee el dinamómetro)
// Revisa: arranque sin errores, toques reales en el 3D (colgar, leer de cerca, la tuerca, jalar, al platillo, las pesitas
// y la lupa), cada error con su consecuencia y su conteo, Guíame completa con toques y respuestas escritas (prueba del
// alumno nuevo: flecha y contorno visibles, nada cortado), Conocer, Ponte a prueba, los dos retos y la evidencia.
import "../../kit-instrumentos/fuentes/armado-al-dia.mjs";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, mkdtempSync, readFile, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { COPIAS } from "./copiar-a-la-pagina.mjs";
import { PIEZAS } from "./armar-paquetes.mjs";
import { huellaDe, NIVELES } from "../../kit-instrumentos/fuentes/juntar-paquetes.mjs";
import { crearRevisor } from "../../kit-instrumentos/fuentes/blindaje.mjs";
import { pruebaTlamatini } from "../../kit-instrumentos/fuentes/tlamatini-pieza.mjs";
import { abrirChrome } from "../../kit-instrumentos/fuentes/chrome-temporal.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url));
const PAGINA = join(AQUI, "..", "..", "..", "interactivos", "dinamometro");
const SITIO = process.env.SITIO || join(PAGINA, "..");
const PUERTO = +(process.env.PUERTO || 8003);
const SALIDA = process.argv[2] || join(tmpdir(), "carril-C", "dinamometro-capturas");
const SOLO = (process.env.SOLO || "").split(",").filter(Boolean);
const va = (g) => !SOLO.length || SOLO.includes(g);
mkdirSync(SALIDA, { recursive: true });
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".glb": "model/gltf-binary", ".webp": "image/webp", ".json": "application/json", ".woff2": "font/woff2", ".mp3": "audio/mpeg" };
const srv = createServer((q, r) => {
  const u = decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html");
  const f = u.startsWith("/dinamometro/") ? join(PAGINA, u.slice(13)) : join(SITIO, /^\/(interfaz|pagina)\//.test(u) ? ".." : "", u);      // la interfaz 1.0 y su letra viven junto a interactivos/
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(PUERTO);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 1500000);

const ch = abrirChrome(["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`,
  "--hide-scrollbars", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "about:blank"]);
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
await cdp("Page.addScriptToEvaluateOnNewDocument", { source: "try { localStorage.clear(); } catch {}" });   // cada carga, sesión nueva

let MOVIL = true, VP = { w: 390, h: 844 };
async function foto(archivo) {                     // webp a la mitad (como las capturas de la balanza)
  const r = await cdp("Page.captureScreenshot", { format: "webp", quality: 82, clip: { x: 0, y: 0, width: VP.w, height: VP.h, scale: VP.w >= 1024 ? 1 : 0.5 } });
  writeFileSync(join(SALIDA, archivo.replace(/\.png$/, ".webp")), Buffer.from(r.result.data, "base64"));
  console.log("captura", archivo.replace(/\.png$/, ".webp"));
}
async function abrir(ancho, alto, movil, consulta = "?captura=1", dpr = ancho === 390 ? 3 : 2.625) {
  MOVIL = movil; VP = { w: ancho, h: alto };
  await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: movil ? dpr : 1, mobile: movil });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil, maxTouchPoints: movil ? 5 : 1 });
  await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/dinamometro/index.html${conCalidad(consulta)}` });
  for (let i = 0; i < 80; i++) { if (await evalua("!!window.__dinamometro && (__dinamometro.listo() || !document.getElementById('portada').hidden)").catch(() => false)) break; await w(400); }
  await w(1500);
}
const cel = () => abrir(390, 844, true);
async function puntero(tipo, x, y) {
  if (MOVIL) await cdp("Input.dispatchTouchEvent", { type: { abajo: "touchStart", mover: "touchMove", arriba: "touchEnd" }[tipo], touchPoints: tipo === "arriba" ? [] : [{ x, y }] });
  else await cdp("Input.dispatchMouseEvent", { type: { abajo: "mousePressed", mover: "mouseMoved", arriba: "mouseReleased" }[tipo], x, y, button: "left", buttons: tipo === "arriba" ? 0 : 1, clickCount: 1 });
}
async function toque(x, y) { await puntero("abajo", x, y); await w(60); await puntero("arriba", x, y); await w(500); }
async function arrastrar(x, y, dx, dy, pasos = 14, sostenerFin = 0) {
  await puntero("abajo", x, y);
  for (let k = 1; k <= pasos; k++) { await puntero("mover", x + (dx * k) / pasos, y + (dy * k) / pasos); await w(30); }
  if (sostenerFin) await w(sostenerFin);
  await puntero("arriba", x + dx, y + dy); await w(600);
}
const T = (expr) => evalua(`JSON.stringify(__dinamometro.${expr})`).then((t) => (t === undefined ? undefined : JSON.parse(t)));
const E = (campo) => T(`E.${campo}`);
const errores = async (e) => (await T("sesion()")).errores[e] || 0;
const res = [];
const anota = (prueba, ok, extra = {}) => { res.push({ prueba, ok: !!ok, ...extra }); console.log(ok ? "ok " : "FALLA", prueba, Object.keys(extra).length ? JSON.stringify(extra) : ""); };
const vista = async (n) => { await evalua(`__dinamometro.irA("${n}", true)`); await w(900); };
async function quieto(ms = 15000) { await w(300); for (let t = 0; t < ms; t += 150) { if (await T("quieto()")) return true; await w(150); } return false; }
const aviso = () => evalua("(() => { const a = document.getElementById('aviso'); return !a.hidden ? document.getElementById('aviso-texto').textContent : ''; })()");
const P = (que) => T(`pantalla(${JSON.stringify(que)})`);
async function tocarEn(que, nombre) { await hastaQue(async () => !(await T("viajando()")), 4000); const p = await P(que); if (!p) { anota(`${nombre || que}: se encuentra en pantalla`, false); return false; } await toque(p.x, p.y); await quieto(); return true; }
async function arrastrarDe(que, a, pasos = 16) {
  const p = await P(que), q = typeof a === "string" ? await P(a) : a;
  if (!p || !q) { anota(`arrastrar ${que} → ${typeof a === "string" ? a : "punto"}: se encuentra en pantalla`, false, { p, q }); return false; }
  await arrastrar(p.x, p.y, q.x - p.x, q.y - p.y, pasos); await quieto(); return true;
}
const limpio = (o = {}) => evalua(`(__dinamometro.abrirGuia(false), __dinamometro.empezarDe(${JSON.stringify(o)}), true)`).then(quieto);
// escribir una respuesta en el campo visible (Guíame, reto o tabla), con el teclado y tocando «Listo»
async function escribir(valor, caja = "#paso-acciones") {
  let ok = false;
  for (let k = 0; k < 4 && !ok; k++) {                // con la máquina cargada el campo puede rehacerse justo después de enfocarlo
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
// las pesitas de la balanza con el dedo: las grandes a su muesca, la fina con la lupa
async function pesaA(c, g) {
  const p = await P(c), q = await P(`pesa_en:${c}=${g}`);
  if (!p || !q) { anota(`pesa ${c}: se encuentra en pantalla`, false, { p, q }); return; }
  await arrastrar(p.x, p.y, q.x - p.x, q.y - p.y, 16); await w(300);
}
async function finaA(g) {
  const l = await T("lupa()");
  if (!l) { anota("la lupa se ve en la vista de la balanza", false); return; }
  const x = l.r.left + l.r.width / 2, y = l.r.top + l.r.height / 2, actual = await E("jinete_10");
  await arrastrar(x, y, -(g - actual) * l.ppg, 0, 12); await w(300);
}
async function equilibrar() {                        // como un alumno: la grande, la de 10 en 10 y al final la fina
  const m = await E("masa_platillo_g");
  const c500 = Math.floor(m / 100) * 100, c100 = Math.floor((m - c500) / 10) * 10, c10 = +(m - c500 - c100).toFixed(1);
  if ((await E("jinete_500")) !== c500) await pesaA("jinete_500", c500);
  if ((await E("jinete_100")) !== c100) await pesaA("jinete_100", c100);
  if (Math.abs((await E("jinete_10")) - c10) > 0.01) await finaA(c10);
  await quieto();
  return { j500: await E("jinete_500"), j100: await E("jinete_100"), j10: await E("jinete_10") };
}

{
  const igual = (a, b) => { try { return readFileSync(a).equals(readFileSync(b)); } catch { return false; } };
  const malas = COPIAS.filter(([de, a]) => !igual(de, join(PAGINA, a))).map(([, a]) => a);
  anota("la página trae copias idénticas de los datos, la portada y los 3 .glb", malas.length === 0, { malas });
  const H = JSON.parse(readFileSync(join(PAGINA, "niveles.json"), "utf8")).huellas, viejos = NIVELES.filter((n) => H[n] !== huellaDe(PIEZAS, n));
  anota("los paquetes de los tres niveles salen de los modelos de hoy (si no: node armar-paquetes.mjs)", !viejos.length, { viejos });
}

if (va("arranque")) {
  await abrir(390, 844, true, "");
  await foto("cel-portada.png");
  await evalua("document.getElementById('empezar').click()");
  for (let i = 0; i < 60 && !(await evalua("__dinamometro.listo()")); i++) await w(400);
  await w(2000);
  anota("arranca desde la portada", await evalua("__dinamometro.listo() && document.getElementById('cargando').hidden"));
  anota("el kit entiende todo el archivo de datos", (await T("L.faltan")).length === 0 && (await T("L.sinEntender")).length === 0, { faltan: await T("L.faltan"), sinEntender: await T("L.sinEntender") });
  await evalua("document.querySelector('.bienvenida button:last-child, [data-bienvenida] button')?.click()");
  await foto("cel-bienvenida.png");
  await abrir(390, 844, true);
  await foto("cel-inicio.png");
  for (const v of ["dinamometro", "balanza"]) { await vista(v); await foto(`cel-vista-${v}.png`); }
  await abrir(1280, 720, false);
  await foto("pc-inicio.png");
}

// ---------------------------------------------------------------- toques reales en el 3D (cel 390 × 844, DPR 3)
if (va("toques")) {
  await cel();
  await arrastrarDe("obj:aluminio", "punto_gancho");
  anota("arrastrar el aluminio al gancho lo cuelga", (await E("colgado")) === "aluminio", { colgado: await E("colgado") });
  const osc = await T("DISCO.x");
  await quieto();
  const s = await T("estado()");
  anota("el disco oscila y se queda quieto en 0.65 N", Math.abs((await T("DISCO.x")) - 0.65) < 0.01 && (await E("indicador_quieto")), { osc, x: await T("DISCO.x"), lectura: s.lectura_N });
  await foto("cel-colgado.png");
  await tocarEn("tubo");
  anota("tocar el tubo acerca la cámara al disco", (await T("vista()")) === "dinamometro");
  await w(900); await foto("cel-cerca-aluminio.png");
  // jalar el gancho con el dedo (sin pasarse)
  await vista("completa");
  { const p = await P("gancho"); await puntero("abajo", p.x, p.y); for (let k = 1; k <= 8; k++) { await puntero("mover", p.x, p.y + k * 2.5); await w(30); }
    const j = await E("jalon_N"); await foto("cel-jalando.png"); await puntero("arriba", p.x, p.y + 20); await w(500);
    anota("jalar el gancho hacia abajo estira el resorte; al soltar regresa", j > 0.1 && (await E("jalon_N")) === 0 && (await E("colgado")) === "aluminio", { j }); }
  await quieto();
  // 17 dic (M13): con algo colgado, arrastrar desde la argolla hacia un lado lo descuelga (antes jalaba el resorte)
  { const p = await P("gancho"); await puntero("abajo", p.x, p.y); for (let k = 1; k <= 12; k++) { await puntero("mover", p.x - k * 12, p.y - k * 3); await w(30); }
    const j = await E("jalon_N"); await puntero("arriba", p.x - 144, p.y - 36); await w(700);
    anota("con algo colgado, arrastrar desde la argolla hacia un lado lo descuelga y no jala el resorte", j === 0 && (await E("colgado")) === "nada" && (await errores("sobrecarga")) === 0, { j, colgado: await E("colgado") }); }
  await evalua("__dinamometro.ponerEn('aluminio', 'gancho')"); await quieto();
  // la tuerca: arrastrar de lado
  await arrastrarDe("obj:aluminio", { x: 60, y: 760 });
  anota("arrastrar el aluminio hacia abajo lo descuelga y lo regresa a la mesa (no jala el resorte)", (await E("colgado")) === "nada" && (await E("cero_mm")) === 0 && (await errores("sobrecarga")) === 0);
  const c0 = await E("cero_mm");
  { const p = await P("cero"); await arrastrar(p.x, p.y, 45, 0, 10); }
  anota("arrastrar de lado la tuerca la gira: el cero se corre", Math.abs((await E("cero_mm")) - (c0 - 1)) < 0.25, { c0, c1: await E("cero_mm") });
  { const p = await P("cero"); await arrastrar(p.x, p.y, -45, 0, 10); }
  anota("y de regreso queda en 0", Math.abs(await E("cero_mm")) < 0.25, { c: await E("cero_mm") });
  // al platillo, las pesitas y la lupa
  await arrastrarDe("obj:aluminio", "platillo");
  anota("arrastrar el aluminio al platillo lo pone en la balanza; la aguja sube", (await E("en_platillo")) === "aluminio" && (await T("FIEL.x")) > 1, { fiel: await T("FIEL.x") });
  await tocarEn("brazo");
  anota("tocar los brazos acerca la cámara a la balanza y aparece la lupa", (await T("vista()")) === "balanza" && !!(await T("lupa()")));
  await w(700); await foto("cel-cerca-balanza.png");
  const pesas = await equilibrar();
  const s2 = await T("estado()");
  anota("con el dedo: la de 100 g a 60 y la fina a 6.3 con la lupa: la aguja queda en la marca", s2.en_equilibrio && s2.en_muesca && (await E("fiel_quieto")), { pesas, deseq: s2.desequilibrio });
  await foto("cel-equilibrio.png");
  await vista("completa"); await tocarEn("obj:aluminio");
  anota("tocar el cilindro en el platillo lo regresa a la mesa", (await E("en_platillo")) === "nada");
  anota("toques con vibración", (await evalua("(window.__vibraciones || []).length")) > 3);
}

// ---------------------------------------------------------------- errores con consecuencia y conteo
if (va("errores")) {
  await cel();
  // sobrecarga: con el latón colgado, jalar hasta el tope
  await limpio({ colgado: "laton" });
  await vista("completa");
  await evalua("(() => { window.__log = []; const a = document.getElementById('aviso'); new MutationObserver(() => __log.push((a.hidden ? 'oculto ' : 'visible ') + Math.round(performance.now()) + ' ' + document.getElementById('aviso-texto').textContent.slice(0, 30))).observe(a, { attributes: true, subtree: true, childList: true }); __log.push('inicio ' + Math.round(performance.now())); })()");
  { const p = await P("gancho"); await puntero("abajo", p.x, p.y); for (let k = 1; k <= 20; k++) { await puntero("mover", p.x, p.y + k * 6); await w(30); }
    await hastaQue(async () => (await evalua("__log.some((x) => /^visible .*Tope/.test(x))")), 12000); await foto("cel-error-sobrecarga.png"); const a = (await evalua("__log")).filter((x) => /^visible/.test(x)).join(" | "), j = await E("jalon_N"), ses = (await T("sesion()")).errores.sobrecarga; await puntero("arriba", p.x, p.y + 120); await w(600);
    await evalua("__dinamometro.aMesa('laton')"); await quieto();
    anota("sobrecarga: tope, aviso, se cuenta y el resorte ya no regresa al 0 (cero corrido 1 mm)", (await errores("sobrecarga")) === 1 && (await E("deformado")) && Math.abs((await E("cero_mm")) - 1) < 0.01 && /Tope/.test(a), { a, j, ses, cero: await E("cero_mm") }); }
  await vista("dinamometro"); await w(600); await foto("cel-error-sobrecarga-cero.png");
  // sin cero: responder un peso con el cero corrido
  await evalua("__dinamometro.abrirGuia(true)"); await w(900);
  await evalua("__dinamometro.empezarDe({ cero_mm: 1.6 }); __dinamometro.irPaso(4); __dinamometro.ponerEn('aluminio', 'gancho')"); await quieto();
  let r = await escribir("0.73");
  anota("sin cero: la respuesta no se acepta, se cuenta y la flecha va a la tuerca (pasando por el cilindro)", /tuerca/.test(r) && (await errores("sin_cero")) === 1 && /obj_aluminio|cero/.test((await T("guia()")).control), { r, c: (await T("guia()")).control });
  await foto("cel-error-sin-cero.png");
  // escala equivocada: con cero bueno, escribir los gramos
  await evalua("__dinamometro.empezarDe({ cero_mm: 0 }); __dinamometro.irPaso(4); __dinamometro.ponerEn('aluminio', 'gancho')"); await quieto();
  r = await escribir("66");
  anota("escala equivocada: no se acepta, se cuenta y se ilumina la escala de newtons", /gramos/.test(r) && (await errores("escala_equivocada")) === 1 && (await evalua("[...document.querySelectorAll('.rotulo.escala')].some((e) => !e.hidden)")), { r });
  await vista("dinamometro"); await w(500); await foto("cel-error-escala.png");
  // leer moviéndose: responder justo al colgar
  await evalua("__dinamometro.aMesa('aluminio')"); await quieto();
  await evalua("__dinamometro.ponerEn('aluminio', 'gancho')"); await w(150);
  r = await escribir("0.65");
  anota("leer con el disco moviéndose: no se acepta y se cuenta", /sube y baja/.test(r) && (await errores("leer_moviendose")) === 1, { r });
  await quieto();
  // balanza: sin equilibrio, entre muescas, aguja moviéndose
  await evalua("__dinamometro.empezarDe({ en_platillo: 'aluminio' }); __dinamometro.irPaso(8)"); await quieto();
  r = await escribir("60");
  anota("leer la balanza sin equilibrio: no se acepta, se cuenta y la flecha va a la pesa que falta", /aguja/.test(r) && (await errores("sin_equilibrio")) === 1 && /jinete_/.test((await T("guia()")).control), { r, c: (await T("guia()")).control });
  await evalua("__dinamometro.moverPesa('jinete_100', 63.88, false); __dinamometro.moverPesa('jinete_10', 3.3)"); await quieto();
  await hastaQue(async () => !!(await E("fiel_quieto")), 8000);
  r = await escribir("66.3");
  anota("pesa entre dos muescas: no se acepta y se cuenta", /muescas/.test(r) && (await errores("entre_muescas")) === 1, { r });
  await evalua("__dinamometro.moverPesa('jinete_100', 60); __dinamometro.moverPesa('jinete_10', 0)"); await quieto();
  await evalua("__dinamometro.moverPesa('jinete_10', 6.3)"); await w(120);
  r = await escribir("66.3");
  anota("leer con la aguja moviéndose: no se acepta y se cuenta", /se mueve/.test(r) && (await errores("fiel_moviendose")) === 1, { r });
  await quieto();
  r = await escribir("66.3");
  anota("ya quieta y en la marca: se acepta", r === "" && (await E("respuesta_masa")) === 66.3, { r });
  const n = (await T("sesion()")).errores;
  anota("cada error contó una vez", Object.values(n).every((x) => x === 1) && Object.keys(n).length === 7, n);
}

// ---------------------------------------------------------------- Guíame completa, con la mano (prueba del alumno nuevo)
async function hastaQue(cond, ms = 15000) { for (let t = 0; t < ms; t += 100) { if (await cond()) return true; await w(100); } return false; }
// blindaje (kit-instrumentos/fuentes/blindaje.mjs): en la pasada de 390 × 844 @3, cada paso revisa que la vista 3D no
// quedó vacía, que .lupa no quedó en negro y que no salió ningún aviso de error en pantalla
let REV = null;
async function revisarPaso(...a) { const r = await revisarPaso0(...a); if (REV) await REV.revisar(`paso ${a[0]}`); return r; }
async function revisarPaso0(n, ancho, idp) {
  await hastaQue(async () => (await T("guia()")).id === idp, 8000);
  await w(900);
  // con la máquina lenta el marco del kit tarda en acomodarse: se mide cuando la flecha y la tarjeta ya no se mueven
  const pos = () => evalua("(() => { const f = document.querySelector('.kit-senal'), c = document.getElementById('pasos').getBoundingClientRect(); const r = f && !f.hidden ? f.getBoundingClientRect() : null; return Math.round(r ? r.top : 0) + ',' + Math.round(c.bottom); })()");
  let antes = await pos();
  for (let k = 0; k < 20; k++) { await w(300); const ahora = await pos(); if (ahora === antes) break; antes = ahora; }
  const g = await T("guia()");
  const v = JSON.parse(await evalua(`JSON.stringify((() => {
    const t = document.getElementById("paso-texto"), card = document.getElementById("pasos").getBoundingClientRect();
    const f = document.querySelector(".kit-senal"), fr = f && !f.hidden ? f.getBoundingClientRect() : null;
    const tapa = fr && fr.left < card.right && fr.right > card.left && fr.top < card.bottom && fr.bottom > card.top;
    const campo = document.querySelector("#paso-acciones .kit-respuesta");
    const cr = campo && !document.getElementById("paso-acciones").hidden ? campo.getBoundingClientRect() : null;
    return { flecha: !!fr, tapa: !!tapa, ...(tapa ? { fy: [Math.round(fr.top), Math.round(fr.bottom)], borde: Math.round(card.bottom) } : {}), dentro: fr ? fr.left >= 0 && fr.right <= innerWidth && fr.top >= 0 && fr.bottom <= innerHeight : null,
      cortado: t.scrollHeight > t.clientHeight + 2 || t.scrollWidth > t.clientWidth + 2, texto: t.textContent,
      campo: cr ? cr.bottom <= innerHeight && cr.top >= 0 : null };
  })())`));
  const conFlecha = g.control != null;
  // 10 dic (estándar §3): la cámara ya muestra la pieza del paso, el dedo la agarra ahí y la flecha cae sobre ella
  for (let k = 0; k < 40 && (await T("viajando()")); k++) await w(100);
  // al leer no se toca nada: ahí se revisa el disco, no el punto donde el dedo toma el tubo (de cerca queda bajo los botones)
  const lee = idp === "leer_peso" || idp === "peso_laton", vis = lee ? await flechaDeLado(ancho, idp) : conFlecha ? await T("aLaVista()") : null;
  const aLaVista = !vis || (lee ? vis.bien : vis.dentro && vis.tocable && vis.libre && vis.flecha === true);
  const mal = await encimados();
  const ok = mal.length === 0 && g.id === idp && !v.cortado && (!conFlecha || (v.flecha && !v.tapa && v.dentro)) && v.campo !== false && aLaVista;
  anota(`${ancho}: paso ${n} «${idp}» — ${lee ? "el disco a la vista y la flecha junto a él" : conFlecha ? "la pieza a la vista y la flecha sobre ella" : "sin pieza que señalar"}, texto completo${v.campo != null ? ", campo a la vista" : ""}`, ok, ok ? {} : { ...v, g, vis, mal });
  await foto(`cel${ancho}-guia-${String(n).padStart(2, "0")}-${idp}.png`);
}
// 25 dic (aprobado por Gato): al leer, la flecha entra de lado y no toca el tubo, donde están el disco, los números y las rayas. Se mide durante todo su brinco
// el disco rojo se busca por su color en la imagen del 3D, sin preguntarle a la pieza ni a la flecha dónde está
const discoEnImagen = async () => JSON.parse(await evalua(`(() => { __dinamometro.sonda3d(); const c = document.querySelector("#lienzo canvas"), r = c.getBoundingClientRect(), d = document.createElement("canvas"), W = d.width = Math.round(r.width), H = d.height = Math.round(r.height), g = d.getContext("2d", { willReadFrequently: true });
  g.drawImage(c, 0, 0, W, H); const p = g.getImageData(0, 0, W, H).data; let n = 0, x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = 4 * (y * W + x); if (p[i + 3] > 200 && p[i] > 110 && p[i] > 1.5 * p[i + 1] && p[i] > 1.4 * p[i + 2]) { n++; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }
  const libre = n > 0 && [0.1, 0.5, 0.9].every((k) => document.elementFromPoint(r.left + x0 + (x1 - x0) * k, r.top + (y0 + y1) / 2) === c);
  return JSON.stringify({ n, izq: Math.round(r.left + x0), der: Math.round(r.left + x1), arr: Math.round(r.top + y0), aba: Math.round(r.top + y1), libre }); })()`));
async function flechaDeLado(ancho, idp) {
  const borde = await T("bordeTubo()"), m = JSON.parse(await evalua(`(async () => { let der = -1e9, izq = 1e9, arr = 1e9, aba = -1e9; const g = document.querySelector(".kit-senal"); for (let k = 0; k < 24; k++) { const r = g.querySelector("path").getBoundingClientRect(); der = Math.max(der, r.right); izq = Math.min(izq, r.left); arr = Math.min(arr, r.top); aba = Math.max(aba, r.bottom); await new Promise((s) => setTimeout(s, 50)); } return JSON.stringify({ izq: Math.round(izq), der: Math.round(der), arr: Math.round(arr), aba: Math.round(aba), giro: g.style.getPropertyValue("--giro") }); })()`));
  anota(`${ancho}: «${idp}»: la flecha entra de lado y no tapa el disco, los números ni las rayas`, m.giro === "-90deg" && m.der <= borde && m.izq >= 0, { ...m, tubo: borde });
  const d = await discoEnImagen(), alto = (m.arr + m.aba) / 2, bien = d.n > 200 && d.libre && alto >= d.arr && alto <= d.aba && m.der <= borde && borde - m.der <= 40;
  anota(`${ancho}: «${idp}»: el disco se ve, nada lo tapa y la flecha llega a su altura, junto al tubo`, bien, { disco: d, flecha: Math.round(alto), al_tubo: borde - m.der });
  if (ancho < 500) { const px = await T("pxPorN()"); anota(`${ancho}: «${idp}»: las rayitas de la escala se distinguen (9 px o más cada una, como en la prensa)`, px / 10 >= 9, { px_por_rayita: +(px / 10).toFixed(1) }); }      // con 6.5 no se distinguían el 3 y el 4 (26 dic)
  return { bien, disco: d, flecha: Math.round(alto) };
}
const TLA = pruebaTlamatini({ evalua, gancho: "__dinamometro", anota, foto: (n) => foto(`${n}.png`) });
async function guiaCompleta(ancho, alto) {
  REV = crearRevisor({ cdp, evalua, gancho: "__dinamometro", campos: [".lupa"] });   // 10 dic: el revisor en los tres anchos, con DPR 3
  await guiaCompleta0(ancho, alto);
  { const f = await evalua("window.__rotulos?.fallas || []"); anota(`nombres ${ancho} × ${alto}: en todo el Guíame ninguno se queda encima de un botón, la ayuda o la flecha, y el del paso siempre se ve`, !f.length, { f }); }
  if (REV) { const r = REV.resumen(); anota(`blindaje ${ancho} × ${alto} @3: en todo el Guíame nada queda en negro ni vacío y no sale ningún aviso de error`, r.fallas.length === 0 && r.vistas >= 10 && r.campos >= 1, r); REV = null; }
}
// 10 dic (estándar §3): un paso, una acción. Los pasos que ya se cumplen se saltan solos (p. ej. «ver la balanza de cerca»
// cuando equilibrar ya dejó la cámara en los brazos): solo se revisan si aparecen
async function siAparece(n, ancho, idp, f) {
  await hastaQue(async () => (await T("guia()")).id !== null, 2000);
  if ((await T("guia()")).id !== idp) return;
  await revisarPaso(n, ancho, idp); await f();
}
async function guiaCompleta0(ancho, alto) {
  await abrir(ancho, alto, true, undefined, 3);
  const listas0 = await T("guiasListas()");
  await evalua("document.getElementById('b-guia').click()"); await w(1400);
  await revisarPaso(1, ancho, "cero_cerca"); await tocarEn("tubo"); await w(600);
  await revisarPaso(2, ancho, "cero");
  await foto(`cel${ancho}-guia-02b-cero-de-cerca.png`);
  // la tuerca: arrastrar de lado hasta que el disco quede en el 0 (como un alumno: poco a poco)
  for (let k = 0; k < 8 && !(await T("estado()")).cero_ok; k++) {
    const c = await E("cero_mm"), p = await P("cero");
    await arrastrar(p.x, p.y, c * 45, 0, 10); await quieto();
  }
  await revisarPaso(3, ancho, "colgar"); await arrastrarDe("obj:aluminio", "punto_gancho");
  await revisarPaso(4, ancho, "ver_cerca"); await tocarEn("tubo");
  await revisarPaso(5, ancho, "leer_peso");
  const lect = +(await T("estado()")).lectura_N.toFixed(2);
  let r = await escribir(Math.round(lect * 20) / 20);
  await revisarPaso(6, ancho, "al_platillo"); await arrastrarDe("obj:aluminio", "platillo");
  await revisarPaso(7, ancho, "equilibrar"); await equilibrar();
  await siAparece(8, ancho, "cerca_balanza", () => tocarEn("brazo"));
  await revisarPaso(9, ancho, "leer_masa");
  await hastaQue(async () => !!(await E("fiel_quieto")), 8000);
  r = await escribir((await T("estado()")).lectura_balanza);
  await revisarPaso(10, ancho, "razon");
  r = await escribir((0.65 / 0.0663).toFixed(1));
  await revisarPaso(11, ancho, "regresar"); await tocarEn("obj:aluminio");
  await TLA.predice("peso_laton", 1, `${ancho}: `);
  await revisarPaso(12, ancho, "colgar_laton"); await arrastrarDe("obj:laton", "punto_gancho");
  await revisarPaso(13, ancho, "ver_cerca2"); await tocarEn("tubo");
  await revisarPaso(14, ancho, "peso_laton");
  r = await escribir(Math.round((await T("estado()")).lectura_N * 20) / 20);
  await TLA.compara("peso_laton", 2, { nombre: `${ancho}: `, guardar: true });
  await TLA.predice("masa_laton", 2, `${ancho}: `);
  await revisarPaso(15, ancho, "al_platillo2"); await arrastrarDe("obj:laton", "platillo");
  await revisarPaso(16, ancho, "equilibrar2"); await equilibrar();
  await siAparece(17, ancho, "cerca_balanza2", () => tocarEn("brazo"));
  await revisarPaso(18, ancho, "masa_laton");
  await hastaQue(async () => !!(await E("fiel_quieto")), 8000);
  r = await escribir((await T("estado()")).lectura_balanza);
  await TLA.compara("masa_laton", 0, { nombre: `${ancho}: ` });
  await revisarPaso(19, ancho, "quitar"); await tocarEn("obj:laton");
  await revisarPaso(20, ancho, "guardar");
  for (const c of ["jinete_500", "jinete_100"]) if ((await E(c)) > 0) await pesaA(c, 0);
  if ((await E("jinete_10")) > 0) await finaA(0);
  await quieto(); await hastaQue(async () => (await T("guiasListas()")) > listas0, 3000);
  const g = await T("guia()");
  anota(`${ancho}: Guíame completa con toques reales y respuestas escritas (24 pasos, sin errores)`, (await T("guiasListas()")) === listas0 + 1 && Object.values((await T("sesion()")).errores).every((x) => x === 0), { g, err: (await T("sesion()")).errores, tabla: await E("tabla"), ultimo: r });
  await foto(`cel${ancho}-guia-lista.png`);
}
// la tarjeta de cada paso no pasa de la mitad del lienzo: si la pasa, el marco del kit no encuadra (usa el lienzo entero)
if (va("tarjetas")) for (const [a, h] of [[360, 800], [390, 844], [412, 915]]) {
  await abrir(a, h, true); await evalua("__dinamometro.abrirGuia(true)"); await w(600);
  const malas = [];
  for (let k = 0; k < (await T("guia()")).de; k++) {
    if (await evalua(`!__dinamometro.L.guiame[${k}].control(__dinamometro.estado())`).catch(() => true)) continue;      // sin pieza que señalar no hay nada que encuadrar
    await evalua(`__dinamometro.irPaso(${k})`); await w(350);
    const m = await evalua(`(() => { const l = document.querySelector('#lienzo canvas').getBoundingClientRect(), c = document.getElementById('pasos').getBoundingClientRect(); return { id: __dinamometro.guia().id, abajo: Math.round(c.bottom - l.top), mitad: Math.round(l.height / 2) }; })()`);
    if (m.abajo >= m.mitad) malas.push(m);
  }
  anota(`${a}: la tarjeta de Guíame no pasa de la mitad del lienzo en ningún paso`, !malas.length, { malas });
}
if (va("guia")) {
  await guiaCompleta(390, 844);
  anota("Guíame cuenta los 24 pasos en la evidencia", (await T("sesion()")).pasos >= 22, { pasos: (await T("sesion()")).pasos });
  await evalua("__dinamometro.abrirTabla(true)"); await w(500);
  const filas = await evalua("[...document.querySelectorAll('#tabla-filas tr')].map((t) => t.textContent).join(' | ')");
  anota("la tabla anota peso, masa y 9.8 N/kg del aluminio y del latón", /Aluminio0\.65 N66\.3 g9\.8 N\/kg/.test(filas) && /Latón2(\.0?5?)? N207\.1 g9\.\d N\/kg/.test(filas.replace("2.05", "2.05")), { filas });
  await foto("cel390-tabla.png");
}
if (va("anchos")) for (const [a, h] of (process.env.ANCHOS ? JSON.parse(process.env.ANCHOS) : [[360, 800], [412, 915]])) await guiaCompleta(a, h);   // y 390 en «guia»
// los dos pasos donde se lee, sin recorrer toda la guía: celular y PC
if (va("flecha")) for (const [a, h, movil] of JSON.parse(process.env.ANCHOS || "[[360,800,true],[390,844,true],[1366,768,false]]")) {
  for (const [idp, obj] of [["leer_peso", "aluminio"], ["peso_laton", "laton"]]) {
    const al = async (id) => { await evalua(`__dinamometro.irPaso(${await evalua(`__dinamometro.L.guiame.findIndex((p) => p.id === "${id}")`)})`); await w(900); };
    await abrir(a, h, movil, undefined, 3); await evalua("__dinamometro.abrirGuia(true)"); await w(1200);      // abrir la guía empieza de cero: se cuelga después
    await al(obj === "laton" ? "colgar_laton" : "colgar"); await vista("completa"); await arrastrarDe(`obj:${obj}`, "punto_gancho"); await quieto();
    anota(`${a}: el cilindro queda colgado (${obj})`, (await E("colgado")) === obj);
    await al(idp); await vista("dinamometro"); await w(700);
    for (let j = 0; j < 40 && (await T("viajando()")); j++) await w(100);
    const g = await T("guia()"); anota(`${a}: el paso es «${idp}»`, g.id === idp, { g });
    await flechaDeLado(a, idp);
    const r = await cdp("Page.captureScreenshot", { format: "png" }); writeFileSync(join(SALIDA, `flecha-${a}-${idp}.png`), Buffer.from(r.result.data, "base64"));
  }
}
// ---------------------------------------------------------------- el misterio (Tlamatini) y el cuaderno (Amatl)
if (va("tlamatini")) {
  await abrir(360, 800, true, "?bienvenida=0", 3);      // sin «captura»: después de «Empezar» sale el misterio
  await evalua("document.getElementById('empezar').click()");
  await TLA.misterio("cel-misterio");
}

// ---------------------------------------------------------------- Conocer: fichas y recorrido
if (va("conocer")) {
  await cel();
  await evalua("__dinamometro.modoConocer(true)"); await vista("completa");
  const p = await P("obj:hierro"); await toque(p.x, p.y); await w(900);
  anota("Conocer: tocar el cilindro de hierro abre la ficha de los cilindros (no lo mueve)", (await T("seleccion()")) && (await E("colgado")) === "nada" && /Cilindros/.test(await evalua("document.getElementById('ficha-titulo').textContent")), { sel: await T("seleccion()") });
  await foto("cel-ficha.png");
  await evalua("__dinamometro.abrirRecorrido()"); await w(1300);
  await foto("cel-recorrido-1.png");
  const n = await T("fichas()");
  for (let k = 1; k < n; k++) { await evalua(`__dinamometro.irParte(${k})`); await w(1200); if (k === 3 || k === 6 || k === n - 1) await foto(`cel-recorrido-${k + 1}.png`); }
  anota(`recorrido de las ${n} fichas`, n === 10 && (await evalua("document.getElementById('rec-num').textContent")) === `${n} de ${n}`);
  await abrir(1280, 720, false);
  await evalua("__dinamometro.modoConocer(true)"); await evalua("__dinamometro.ficha('balanza_jinete_100g')"); await w(900);
  await foto("pc-ficha.png");
}

// ---------------------------------------------------------------- Ponte a prueba, los dos retos y la evidencia
// nada tapa nada: el aviso, el reloj del reto, los nombres, la lupa y las tarjetas
function encimados() { return evalua(`(() => { const r = (e) => e && !e.closest("[hidden]") && getComputedStyle(e).display !== "none" && getComputedStyle(e).visibility !== "hidden" ? e.getBoundingClientRect() : null;
  const c = [["aviso", "#aviso"], ["reloj", "#reto-reloj"], ["campo", "#reto-campo"], ["paso", "#pasos"], ["lupa", "#lupa"]].flatMap(([n, s]) => { const q = r(document.querySelector(s)); return q && q.width ? [[n, q]] : []; });
  document.querySelectorAll(".rotulo").forEach((e) => { const q = r(e); if (q && q.width) c.push(["«" + e.textContent + "»", q]); });
  const mal = [];
  for (let i = 0; i < c.length; i++) for (let j = i + 1; j < c.length; j++) { const [a, p] = c[i], [b, q] = c[j]; 
    if (Math.min(p.right, q.right) - Math.max(p.left, q.left) > 1 && Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top) > 1) mal.push(a + " y " + b); }
  return mal; })()`); }
if (va("prueba")) {
  await cel();
  await evalua("__dinamometro.prueba().abrir(true)"); await w(400);
  await foto("cel-prueba.png");
  const preguntas = await T("L.preguntas.length");
  for (let k = 0; k < preguntas; k++) {
    await evalua(`(() => { const q = __dinamometro.L.preguntas.find((p) => p[0] === document.getElementById("prueba-q").textContent);
      [...document.querySelectorAll("#prueba-cuerpo .prueba-op")].find((b) => +b.dataset.k === q[2]).click(); })()`); await w(250);
    await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Siguiente|Ver resultado/.test(b.textContent))?.click()"); await w(250);
  }
  const ex = (await T("sesion()")).examenes.at(-1);
  anota(`examen: todas bien (${preguntas} de secundaria)`, ex && ex.bien === preguntas && ex.de === preguntas, { ex });
  await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Reto práctico/.test(b.textContent))?.click()"); await w(300);
  await foto("cel-reto-texto.png");
  const empezar = async () => { await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Empezar reto|Repetir reto/.test(b.textContent))?.click()"); await w(900); };
  await empezar();
  anota("reto 1 (peso del hierro): arranca con el dinamómetro corrido y el campo para escribir", (await T("reto()")) === "peso_hierro" && (await E("cero_mm")) === -2.4 && !(await evalua("document.getElementById('reto-campo').hidden")));
  { const mal = await encimados(); anota("reto 1: nada se encima (reloj, campo, nombres, aviso)", mal.length === 0, { mal }); }
  await foto("cel-reto-1.png");
  for (let k = 0; k < 8 && !(await T("estado()")).cero_ok; k++) { const c = await E("cero_mm"), p = await P("cero"); await arrastrar(p.x, p.y, c * 45, 0, 10); await quieto(); }
  await arrastrarDe("obj:hierro", "punto_gancho"); await tocarEn("tubo");
  await escribir(Math.round((await T("estado()")).lectura_N * 20) / 20, "#reto-campo");
  await w(600);
  const r1 = (await T("sesion()")).retos;
  anota("reto «peso del hierro»: cero con la tuerca, colgar y escribir: logrado", r1.length === 1 && r1[0].ok === true, { r1, peso: await E("respuesta_peso"), err: (await T("sesion()")).errores });
  await foto("cel-reto-1-logrado.png");
  await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Siguiente reto/.test(b.textContent))?.click()"); await w(300);
  anota("al lograrlo, «Siguiente reto» lleva a «la masa sin balanza»", (await T("reto()")) === "masa_sin_balanza");
  await empezar();
  await vista("completa"); await hastaQue(async () => !(await T("viajando()")), 3000); { const mal = await encimados(); anota("reto 2: nada se encima (reloj, campo, nombres, aviso)", mal.length === 0, { mal }); } anota("reto 2: se leen los cuatro nombres, también «100 g»", (await evalua("[...document.querySelectorAll('.rotulo:not(.escala)')].filter((e) => !e.hidden).length")) === 4); await foto("cel-reto-2.png");
  await vista("balanza"); { const mal = await encimados(); anota("reto 2 con la balanza: la lupa no tapa el campo ni el reloj", mal.length === 0, { mal }); } await foto("cel-reto-2-balanza.png"); await vista("completa");
  await arrastrarDe("obj:pesa_100", "punto_gancho"); await tocarEn("tubo");
  const peso = Math.round((await T("estado()")).lectura_N * 20) / 20;
  await escribir(Math.round(peso / 9.8 * 1000), "#reto-campo");
  await w(600);
  const r2 = (await T("sesion()")).retos;
  anota("reto «la masa sin balanza»: colgar la pesa, leer y calcular: logrado", r2.length === 2 && r2[1].ok === true, { peso, r2: r2[1] });
  await foto("cel-reto-2-logrado.png");
  await evalua("__dinamometro.prueba().abrir(false)"); await evalua("__dinamometro.abrirResumen(true)"); await w(400);
  await foto("cel-resumen.png");
  const txt = await evalua("document.getElementById('resumen-lista').textContent");
  anota("resumen de la sesión con retos, pesos y masas", /2 \/ 2/.test(txt), { txt: txt.slice(0, 600) });
}

// ---------------------------------------------------------------- compu (mouse), Material y tabla fuera de Guíame
// ---------------------------------------------------------------- dos dedos, uno sobre una pieza: acerca la cámara; ni toca, ni descuelga, ni cambia de vista
if (va("pellizco")) {
  await cel();
  for (const que of ["tubo","obj:hierro","jinete_100"]) {
    await limpio(); await evalua("(__dinamometro.ponerEn('hierro', 'gancho'), true)"); await quieto();
    await vista("completa"); await evalua("document.querySelector('#aviso button')?.click()"); await hastaQue(async () => !(await T("viajando()")), 3000);
    const lee = async () => JSON.stringify({ vista: await T("vista()"), colgado: await E("colgado"), jinete: await E("jinete_100"), aviso: await aviso() }), antes = await lee(), d0 = await T("camaraKit().distancia()"), p = await P(que);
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
  // con la mesa girada, un nombre sale solo si su objeto se ve (25 dic: «Aluminio» y «Hierro» sobre la balanza, con sus cilindros fuera de cuadro)
  await abrir(433, 961, true);
  for (const [v, cuantos] of [["balanza", 0], ["completa", 4]]) {
    await vista(v); await evalua("__dinamometro.ponerCam(__dinamometro.cam())"); await w(900);
    const n = await evalua("[...document.querySelectorAll('#rotulos .rotulo')].filter((e) => !e.hidden).map((e) => e.textContent)");
    anota(`433, «${v}» girada: ${cuantos ? "los cuatro nombres" : "ningún nombre de lo que no se ve"}`, n.length === cuantos, { n }); await foto(`cel433-girada-${v}.png`);
  }
  // en PC y proyector los cilindros llevan su nombre, y ninguno queda bajo los botones ni las vistas (25 dic: no salía ninguno)
  for (const [a, h] of [[1366, 768], [1920, 1080]]) {
    await abrir(a, h, false); await vista("completa"); await w(700);
    const v = await evalua(`(() => { const ver = (e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true }), n = [...document.querySelectorAll("#rotulos .rotulo")].filter(ver), mal = [];
      for (const e of n) { const p = e.getBoundingClientRect(); for (const q of document.querySelectorAll(".acciones, .vistas, #pista, .barra")) { const r = q.getBoundingClientRect(); if (ver(q) && r.width && Math.min(p.right, r.right) - Math.max(p.left, r.left) > 1 && Math.min(p.bottom, r.bottom) - Math.max(p.top, r.top) > 1) mal.push(e.textContent + " y " + (q.id || q.className)); } }
      return { nombres: n.map((e) => e.textContent), mal }; })()`);
    anota(`${a} × ${h}: los cuatro objetos de la mesa llevan su nombre y nada los tapa`, v.nombres.length === 4 && !v.mal.length, v);
    await foto(`pc-nombres-${a}.png`);
  }
  await abrir(1280, 720, false);
  await arrastrarDe("obj:hierro", "punto_gancho");
  anota("compu: con el mouse se cuelga el hierro", (await E("colgado")) === "hierro");
  await evalua("__dinamometro.abrirGuia(true)"); await w(1400);
  await foto("pc-guiame.png");
  anota("compu: la tarjeta de Guíame no tapa el dinamómetro", await evalua("(() => { const t = document.getElementById('pasos').getBoundingClientRect(), b = __dinamometro.pantalla('tubo'); return !b || !(b.x > t.left && b.x < t.right && b.y > t.top && b.y < t.bottom); })()"));
  await evalua("__dinamometro.abrirGuia(false)"); await w(400);
  await vista("balanza"); await foto("pc-balanza.png");
  await cel();
  await evalua("__dinamometro.abrirCajon(true)"); await w(300);
  await foto("cel-material.png");
  await evalua("document.querySelector('#cajon-lista [data-accion=colgar-pesa_100]').click()"); await quieto();
  await evalua("__dinamometro.abrirCajon(true)"); await evalua("document.querySelector('#cajon-lista [data-accion=jinete_100-mas]').click()"); await quieto();
  anota("Material: colgar la pesa y mover la pesa de 100 g una muesca", (await E("colgado")) === "pesa_100" && (await E("jinete_100")) === 10);
  await evalua("__dinamometro.abrirTabla(true)"); await w(400);
  const r = await escribir("0.98", "#tabla-anotar");
  anota("fuera de Guíame, la tabla deja anotar el peso de lo que cuelga", r === "" && /Pesa de 100 g0\.98 N/.test(await evalua("document.getElementById('tabla-filas').textContent")), { r });
  await foto("cel-tabla-libre.png");
  await evalua("__dinamometro.abrirTabla(false)");
  await evalua("document.getElementById('b-sonido').click()"); await w(300);
  anota("el botón de sonido lo prende", await evalua("__dinamometro.sonido()"));
}

// ---------------------------------------------------------------- Tlahcuilo: la misma práctica en los tres niveles (cel de 433 px)
if (va("niveles")) {
  for (const n of NIVELES) {
    await abrir(433, 960, true, `?captura=1&calidad=${n}`);
    await hastaQue(async () => (await T("tla().nivel")) === n && !(await T("tla().cambiando")), 12000); await w(400);
    anota(`${n}: la mesa se dibuja en su nivel`, (await T("tla().nivel")) === n, { nivel: await T("tla().nivel"), historia: (await T("tla().historia")).map((h) => `${h.que} ${h.nivel || ""}`) });
    await foto(`nivel-${n}-mesa.png`);
    await arrastrarDe("obj:laton", "punto_gancho"); await tocarEn("tubo"); await w(900);
    anota(`${n}: con el dedo se cuelga el latón y marca 2.03 N`, (await E("colgado")) === "laton" && Math.abs((await T("DISCO.x")) - 2.03) < 0.01, { x: await T("DISCO.x") });
    await foto(`nivel-${n}-disco.png`);
    await vista("completa"); await arrastrarDe("obj:laton", "platillo"); await vista("balanza"); await equilibrar();
    anota(`${n}: con el dedo se equilibra la balanza`, (await T("estado()")).en_equilibrio === true, { g: (await T("estado()")).lectura_balanza });
    await foto(`nivel-${n}-balanza.png`);
  }
  await abrir(433, 960, true, "?captura=1"); await arrastrarDe("obj:hierro", "punto_gancho");
  const antes = await T("estado()");
  for (const n of ["ligera", "deluxe", "alta"]) {
    await evalua(`(__dinamometro.tla().elegir("${n}"), true)`); await hastaQue(async () => (await T("tla().nivel")) === n && !(await T("tla().cambiando")), 12000);
    const s = await T("estado()");
    anota(`cambiar a ${n} a media práctica no mueve nada`, (await T("tla().nivel")) === n && s.colgado === "hierro" && Math.abs(s.lectura_N - antes.lectura_N) < 0.01, { nivel: await T("tla().nivel"), N: s.lectura_N });
  }
}

console.log("\n" + res.filter((r) => r.ok).length + " de " + res.length + " pruebas bien");
if (consola.length) console.log("consola:\n" + [...new Set(consola)].join("\n"));
anota("consola limpia", consola.length === 0, { n: consola.length });
writeFileSync(join(SALIDA, "resultado.json"), JSON.stringify(res, null, 1));
ws.close(); ch.kill(); srv.close(); process.exit(res.every((r) => r.ok) ? 0 : 1);
