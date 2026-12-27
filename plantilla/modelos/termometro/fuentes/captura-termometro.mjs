// captura-termometro.mjs — Prueba la página del termómetro en Chrome sin ventana (CDP, sin dependencias; Node ≥ 22), como
// captura-balanza.mjs: celular vertical (412 × 915, DPR 2.625, táctil) y compu (1280 × 720).
//     node plantilla/modelos/termometro/fuentes/captura-termometro.mjs [carpeta de salida]
//     (por defecto %TEMP%\carril-C\termometro-capturas; al repo van en webp a la mitad: fuentes/capturas-pagina/)
// env: PUERTO (8003, carril C) · SITIO: carpeta que tiene kit/ y microscopio-demo/ (por defecto plantilla/interactivos/).
//      La página /termometro/ siempre se sirve desde el repo; lo demás, desde SITIO.
//      SOLO=grupo[,grupo]: arranque | niveles (Tlahcuilo) | toques | motores (Maitl, Amatl y el letrero en dos renglones) | fisica | errores | guia | lectura | conocer | prueba | extras · guia-pc (Guíame completo con ratón a 1366 × 768; solo si se pide)
// Revisa: arranque sin errores, toques reales en el 3D (bajar, sacar, servir, encender, dedo en el bulbo; la cámara no gira
// con el dedo en un control), la física (la columna tarda, el agua hierve y se queda quieta, el hielo), cada error con su
// consecuencia y su conteo, Guíame completa con el archivo de datos, la lectura de cerca con sus controles alternativos,
// Conocer, Ponte a prueba, los tres retos y la evidencia.
import "../../kit-instrumentos/fuentes/armado-al-dia.mjs";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, mkdtempSync, readFile, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { COPIAS } from "./copiar-a-la-pagina.mjs";
import { PAQUETES } from "./armar-paquetes.mjs";
import { huella } from "../../kit-instrumentos/fuentes/juntar-modelos.mjs";
import { crearRevisor } from "../../kit-instrumentos/fuentes/blindaje.mjs";
import { pruebaTlamatini } from "../../kit-instrumentos/fuentes/tlamatini-pieza.mjs";
import { abrirChrome } from "../../kit-instrumentos/fuentes/chrome-temporal.mjs";
import { ambienteDeLugar } from "../../../interactivos/kit/ollin/lugares.js";
import { ambienteDeAltitud } from "../../../interactivos/kit/ollin/ambiente.js";

const AQUI = dirname(fileURLToPath(import.meta.url));
const PAGINA = join(AQUI, "..", "..", "..", "interactivos", "termometro");
const SITIO = process.env.SITIO || join(PAGINA, "..");
const PUERTO = +(process.env.PUERTO || 8003);
const SALIDA = process.argv[2] || join(tmpdir(), "carril-C", "termometro-capturas");
const SOLO = (process.env.SOLO || "").split(",").filter(Boolean);
const va = (g) => !SOLO.length || SOLO.includes(g);
mkdirSync(SALIDA, { recursive: true });
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".glb": "model/gltf-binary", ".webp": "image/webp", ".json": "application/json", ".woff2": "font/woff2" };
const srv = createServer((q, r) => {
  const u = decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html");
  const f = u.startsWith("/termometro/") ? join(PAGINA, u.slice(12)) : join(SITIO, /^\/(interfaz|pagina)\//.test(u) ? ".." : "", u);      // la interfaz 1.0 y su letra viven junto a interactivos/
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(PUERTO);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 1500000);

const ch = abrirChrome(["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`,
  "--hide-scrollbars", ...(process.env.GPU === "si" ? [] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"]), "about:blank"]);      // GPU=si: con la tarjeta gráfica, para jugarla aprisa en la PC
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

let MOVIL = true, VP = { w: 412, h: 915 };
async function foto(archivo) {                     // webp a la mitad (como las capturas de la balanza)
  const r = await cdp("Page.captureScreenshot", { format: "webp", quality: 82, clip: { x: 0, y: 0, width: VP.w, height: VP.h, scale: 0.5 } });
  writeFileSync(join(SALIDA, archivo.replace(/\.png$/, ".webp")), Buffer.from(r.result.data, "base64"));
  console.log("captura", archivo.replace(/\.png$/, ".webp"));
}
async function abrir(ancho, alto, movil, consulta = "?captura=1", dpr = movil ? 2.625 : 1) {
  MOVIL = movil; VP = { w: ancho, h: alto };
  await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: dpr, mobile: movil });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil, maxTouchPoints: movil ? 5 : 1 });
  await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/termometro/index.html${conCalidad(consulta)}` });
  for (let i = 0; i < 80; i++) { if (await evalua("!!window.__termometro && (__termometro.listo() || !document.getElementById('portada').hidden)").catch(() => false)) break; await w(400); }
  await w(1500);
}
const cel = () => abrir(412, 915, true);
async function puntero(tipo, x, y) {
  if (MOVIL) await cdp("Input.dispatchTouchEvent", { type: { abajo: "touchStart", mover: "touchMove", arriba: "touchEnd" }[tipo], touchPoints: tipo === "arriba" ? [] : [{ x, y }] });
  else await cdp("Input.dispatchMouseEvent", { type: { abajo: "mousePressed", mover: "mouseMoved", arriba: "mouseReleased" }[tipo], x, y, button: "left", buttons: tipo === "arriba" ? 0 : 1, clickCount: 1 });
}
async function toque(x, y) { await puntero("abajo", x, y); await w(60); await puntero("arriba", x, y); await w(500); }
async function sostener(x, y, ms) { await puntero("abajo", x, y); await w(ms); await puntero("arriba", x, y); await w(300); }
async function arrastrar(x, y, dx, dy, pasos = 12) {
  await puntero("abajo", x, y);
  for (let k = 1; k <= pasos; k++) { await puntero("mover", x + (dx * k) / pasos, y + (dy * k) / pasos); await w(30); }
  await puntero("arriba", x + dx, y + dy); await w(700);
}
const T = (expr) => evalua(`JSON.stringify(__termometro.${expr})`).then((t) => (t === undefined ? undefined : JSON.parse(t)));
const E = (campo) => T(`E.${campo}`);
const S = (campo) => T(`estado().${campo}`);
const errores = async (e) => (await T("sesion()")).errores[e] || 0;
async function hastaQue(f, ms = 8000) { for (let t = 0; t < ms; t += 100) { if (await f()) return true; await w(100); } return false; }   // espera una condición, no un tiempo fijo
// los ojos a nivel con el dedo, arrastrando en el dibujo (como el alumno; «Ojos a nivel» quedó en Controles alternativos)
async function ojosANivel() {
  const r = JSON.parse(await evalua("JSON.stringify(document.getElementById('campo').getBoundingClientRect())"));
  const x = r.x + r.width * 0.25, y = r.y + r.height * 0.5; let k = null;
  for (let i = 0; i < 8; i++) {
    const o = await E("ojos"); if (Math.abs(o) <= 1) return true;
    const dy = k ? Math.max(-150, Math.min(150, o * k)) : Math.sign(o) * 40;
    await arrastrar(x, y, 0, dy); await hastaQue(async () => (await E("ojosMeta")) === null, 3000);
    const d = o - (await E("ojos")); if (Math.abs(d) > 0.5) k = dy / d;
  }
  return Math.abs(await E("ojos")) <= 1;
}
const HIERVE = +ambienteDeLugar().ebullicion_C.toFixed(1);      // sin elegir lugar: el mismo número que el mechero
const res = [];
const anota = (prueba, ok, extra = {}) => { res.push({ prueba, ok: !!ok, ...extra }); console.log(ok ? "ok " : "FALLA", prueba, Object.keys(extra).length ? JSON.stringify(extra) : ""); };
const pon = (o) => evalua(`(Object.assign(__termometro.E, ${JSON.stringify(o)}), __termometro.cambio(), true)`);
const vista = async (n) => { await evalua(`__termometro.irA("${n}", true)`); await w(900); };
const asentar = async () => { await evalua("__termometro.asentar()"); await w(300); };
async function quieto(ms = 40000) { await w(350); for (let t = 0; t < ms; t += 200) { if (await T("quieto()")) return true; await w(200); } return false; }
const aviso = () => evalua("(() => { const a = document.getElementById('aviso'), o = document.getElementById('o-aviso'); return !a.hidden ? document.getElementById('aviso-texto').textContent : !o.hidden ? o.textContent : ''; })()");
const nota = () => evalua("document.getElementById('respuesta-nota').hidden ? '' : document.getElementById('respuesta-nota').textContent");
const lee = async () => +(await S("lectura")).toFixed(1);
const minutos = async (n) => { for (let k = 0; k < n; k++) await evalua("__termometro.esperarMinuto()"); await w(200); };
async function escribir(v, modo = "leer") {        // abre el diálogo y escribe, como el alumno
  await evalua(`__termometro.abrirRespuesta(true, "${modo}")`); await w(150);
  const valor = v === "lectura" ? (await lee()).toFixed(1) : String(v);
  await evalua(`document.getElementById('respuesta-valor').value = ${JSON.stringify(valor)}; document.getElementById('respuesta-ok').click()`); await w(250);
  return { aceptada: await evalua("document.getElementById('respuesta').hidden"), valor };
}
const cerrarRespuesta = () => evalua("__termometro.abrirRespuesta(false)");

// ---------------------------------------------------------------- los datos y modelos de la página son los del carril
{
  const igual = (a, b) => { try { return readFileSync(a).equals(readFileSync(b)); } catch { return false; } };
  const malas = COPIAS.filter(([de, a]) => !igual(de, join(PAGINA, a))).map(([, a]) => a);
  anota("la página trae copias idénticas de termometro.json, la portada y los 4 .glb", malas.length === 0, { malas });
}

// ---------------------------------------------------------------- portada y vista normal
if (va("arranque")) {
  await abrir(412, 915, true, "");
  await foto("cel-portada.png");
  await evalua("document.getElementById('empezar').click()");
  for (let i = 0; i < 60 && !(await evalua("__termometro.listo()")); i++) await w(400);
  await w(2000);
  anota("arranca desde la portada", await evalua("__termometro.listo() && document.getElementById('cargando').hidden"));
  anota("el kit entiende todo el archivo de datos", (await T("L.faltan")).length === 0 && (await T("L.sinEntender")).length === 0, { faltan: await T("L.faltan"), sinEntender: await T("L.sinEntender") });
  anota("estado inicial: en la pinza, fuera del agua, vaso con 200 mL, 23 °C", (await S("sujeto")) === "pinza" && (await S("inmersion_mm")) === 0 && Math.round(await E("volumen_del_vaso")) === 200 && (await lee()) === 23);
  const m = await T("medidas()");
  anota("montaje: el vaso sobre la tela y la pinza en la varilla (sin traspasar)", m.telaY > 0.2 && m.telaY < 0.23 && m.pinza[1] < 0.62 && m.pinza[1] > 0.5, m);
  await foto("cel-inicio.png");
  for (const v of ["columna", "bulbo", "mechero"]) { await vista(v); await foto(`cel-vista-${v}.png`); }
  await abrir(1280, 720, false);
  await foto("pc-inicio.png");
}

// ---------------------------------------------------------------- Tlahcuilo: los tres niveles, sin recargar y sin perder nada
if (va("niveles")) {
  const N = JSON.parse(readFileSync(join(PAGINA, "niveles.json"), "utf8")), viejas = Object.keys(N.niveles).filter((n) => N.huellas[n] !== huella(PAQUETES.mesa, n));
  anota("los paquetes de los tres niveles son de los modelos de hoy (si no: armar-paquetes.mjs)", viejas.length === 0, { viejas });
  await abrir(433, 872, true); await pon({ alto: 30 }); await asentar(); await quieto();
  const como = async () => JSON.stringify([await E("sujeto"), await E("alto"), Math.round(await E("volumen_del_vaso")), await E("cerillo"), await E("llave"), await lee()]), antes = await como(), se = /** @type {Record<string, any>} */ ({});
  for (const n of ["ligera", "alta", "deluxe"]) {
    await evalua(`(__termometro.tla().elegir("${n}"), true)`); const llego = await hastaQue(async () => evalua(`__termometro.tla().nivel === "${n}" && !__termometro.tla().cambiando`), 60000); await w(1200);
    const p = await T('pantalla("termo")'); se[n] = { llego, tocable: await evalua(`__termometro.bajo(${p.x}, ${p.y})?.control === "termo"`) }; const v0 = consola.length;
    for (const v of ["completa", "mechero"]) { await vista(v); await w(700); await foto(`cel433-${n}-${v}.png`); }
    se[n].avisos = consola.length - v0;
  }
  anota("ligera, alta y deluxe entran sin recargar y se sigue tocando igual", Object.values(se).every((x) => x.llego && x.tocable && !x.avisos), se); anota("al cambiar de nivel no se pierde nada", (await como()) === antes, { antes, luego: await como() });
}

// ---------------------------------------------------------------- toques reales en el 3D (cel)
if (va("toques")) {
  await cel();
  const cam = () => evalua("JSON.stringify(__termometro.cam())");
  await vista("completa");
  {
    const p = await T('pantalla("termo")'), cam0 = await cam(), antes = await E("alto");
    await arrastrar(p.x, p.y, 0, 95);
    anota("3D: arrastrar el termómetro hacia abajo lo mete al agua (la cámara no gira)", (await E("alto")) < antes && (await S("inmersion_mm")) > 14 && cam0 === (await cam()), { antes, alto: await E("alto"), inm: await S("inmersion_mm"), bajo: await T(`bajo(${p.x}, ${p.y})`) });
    await foto("cel-bajado.png");
    const p2 = await T('pantalla("termo")');
    await arrastrar(p2.x, p2.y, 0, 160);
    anota("3D: hasta abajo, el bulbo toca el fondo", (await S("toca")) === "fondo", { alto: await E("alto") });
    await evalua("__termometro.moverAlto(10, true)");
  }
  {
    const p = await T('pantalla("termo")');
    await toque(p.x, p.y); await w(900);
    anota("3D: tocar el termómetro dentro del agua lo saca a la mano", (await E("sujeto")) === "mano", { sujeto: await E("sujeto") });
    await foto("cel-en-la-mano.png");
    const p2 = await T('pantalla("termo")');
    await toque(p2.x, p2.y); await w(900);
    anota("3D: tocarlo en la mano lo regresa a la pinza, a la misma altura", (await E("sujeto")) === "pinza" && (await E("alto")) === 10);
  }
  {
    await evalua("__termometro.llenar('vaciar')");
    const p = await T('pantalla("vaso")');
    for (let k = 0; k < 2; k++) await toque(p.x, p.y);
    anota("3D: dos toques al vaso sirven 100 mL", Math.round(await E("volumen_del_vaso")) === 100, { v: await E("volumen_del_vaso"), bajo: await T(`bajo(${p.x}, ${p.y})`) });
    await evalua("__termometro.llenar('llave')");
  }
  {                                               // el mechero como en la vida real: cerillo, gas, aire y apagar, con las manos
    await vista("mechero"); await w(600);
    const c = await T('pantalla("caja")'); await toque(c.x, c.y); await w(400);
    anota("3D: tocar la caja raspa un cerillo (encendido, lejos)", (await E("cerillo")) === "encendido_lejos", { cer: await E("cerillo"), bajo: await T(`bajo(${c.x}, ${c.y})`) });
    await foto("cel-mechero-cerillo.png");
    const k = await T('pantalla("cerillo")'), b = await T('pantalla("boca")');
    await arrastrar(k.x, k.y, b.x - k.x, b.y - k.y, 16); await w(300);
    anota("3D: arrastrar el cerillo a la boca del tubo lo deja ahí", (await E("cerillo")) === "encendido_en_la_boca", { cer: await E("cerillo"), k, b });
    const l = await T('pantalla("palanca")'); await toque(l.x, l.y); await w(900);
    anota("3D: tocar la llave abre el gas y enciende: flama amarilla con el aire cerrado", (await E("encendido")) && (await E("llave")) === 90 && (await E("tipo_de_flama")) === "luminosa", { llave: await E("llave"), tipo: await E("tipo_de_flama"), bajo: await T(`bajo(${l.x}, ${l.y})`) });
    await foto("cel-mechero-amarilla.png");
    const a = await T('pantalla("collarin")'); await arrastrar(a.x, a.y, 100, 0); await w(500);
    anota("3D: arrastrar el anillo de aire de lado vuelve la flama azul", (await E("tipo_de_flama")) === "azul", { aire: await E("collarin"), tipo: await E("tipo_de_flama") });
    await foto("cel-mechero-encendido.png");
    const l2 = await T('pantalla("palanca")'); await toque(l2.x, l2.y); await w(900);
    anota("3D: otro toque a la llave cierra el gas y apaga", (await E("tipo_de_flama")) === "apagada" && (await E("llave")) === 0);
    // caza de bugs (16 dic): soltada casi cerrada (menos de 8°) la llave cae a 0; si no, «apagar» no se cumplía
    { await evalua("(__termometro.mq().ponerLlave(5), __termometro.cambio(), true)"); await w(200);
      const q = await T('pantalla("palanca")'); await arrastrar(q.x, q.y, 8, 0, 4); await w(400);
      const v = await E("llave"); anota("3D: la llave soltada casi cerrada cae a 0 (nunca queda entre 0 y 8°)", v === 0 || v >= 8, { llave: v });
      await evalua("(__termometro.mq().ponerLlave(0), __termometro.cambio(), true)"); await w(200); }
    // error con consecuencia: con el cerillo prendido y lejos, abrir el gas y llegar tarde → llamarada (sin flama, el gas bloquea otro cerillo)
    await evalua("__termometro.mq().aire(0)"); await w(600);
    const c2 = await T('pantalla("caja")'); await toque(c2.x, c2.y); await w(300);
    const l3 = await T('pantalla("palanca")'); await toque(l3.x, l3.y);
    await hastaQue(async () => (await E("gas_suelto_s")) > 3.3, 8000);
    anota("error «fuga»: gas sin flama, avisa y se cuenta", (await errores("fuga")) === 1 && /^Huele a gas/.test(await aviso()), { aviso: await aviso() });
    const k2 = await T('pantalla("cerillo")'), b2 = await T('pantalla("boca")'); await arrastrar(k2.x, k2.y, b2.x - k2.x, b2.y - k2.y, 16); await w(200);
    await foto("cel-mechero-llamarada.png");
    anota("error «gas_antes»: abrir el gas y encender tarde da una llamarada", (await errores("gas_antes")) === 1, { llam: await E("llamarada"), gs: await E("gas_suelto_s") });
    await evalua("__termometro.mq().gas(0)"); await hastaQue(async () => !(await E("huele_a_gas")), 40000); await w(300); await vista("completa");
  }
  {                                               // el dedo en el bulbo (fuera del agua)
    await evalua(`__termometro.moverAlto(105, true)`); await asentar(); await vista("bulbo");
    const p = await T('pantalla("bulbo")');
    await puntero("abajo", p.x, p.y); await w(1800);
    const dedo = await E("dedo_en_bulbo"), obj = await S("temperatura_del_bulbo");
    await foto("cel-dedo-en-el-bulbo.png");
    await puntero("arriba", p.x, p.y); await w(400);
    anota("error «tocar_el_bulbo»: el dedo sostenido calienta el bulbo hacia 34 °C", dedo && obj === 34 && (await errores("tocar_el_bulbo")) === 1 && (await E("sujeto")) === "pinza", { dedo, obj, bajo: await T(`bajo(${p.x}, ${p.y})`) });
    anota("al soltar, el dedo ya no está", (await E("dedo_en_bulbo")) === false);
  }
  {                                               // arrastrar fuera de los controles sí gira la cámara
    await vista("completa");
    const cam0 = await cam();
    const lib = await evalua("(() => { for (let y = 560; y < 700; y += 20) for (let x = 30; x < 380; x += 20) { const el = document.elementFromPoint(x, y); if (el?.tagName === 'CANVAS' && !__termometro.bajo(x, y)) return [x, y]; } return null; })()");
    await arrastrar(lib[0], lib[1], 120, 0); await w(600);
    anota("arrastrar fuera de los controles gira la cámara", cam0 !== (await cam()), { lib });
  }
}

// ---------------------------------------------------------------- los motores: el control de Maitl, el cuaderno de Amatl y lo que no se encima
if (va("motores")) {
  await abrir(433, 872, true, "?captura=1&cuaderno=1"); await vista("completa");
  await evalua("(window.__vibra = [], navigator.vibrate = (ms) => (window.__vibra.push(ms), true))");
  const M = () => T("maitl()"), m0 = await M();
  anota("Maitl: los controles están bien declarados, también los del mechero", m0.revisar.length === 0 && m0.mechero.revisar.length === 0, { revisar: m0.revisar, mechero: m0.mechero.revisar });
  const p = await T('pantalla("termo")'); await puntero("abajo", p.x, p.y);
  for (let k = 1; k <= 30; k++) { await puntero("mover", p.x, p.y + k * 12); await w(20); }
  const m1 = await M(), a1 = await E("alto");
  await puntero("mover", p.x, p.y + 330); await w(60); const a2 = await E("alto"); await foto("cel433-fondo.png"); await puntero("arriba", p.x, p.y + 330); await w(300);
  anota("Maitl: topa con el fondo y al regresar el dedo sube de inmediato", m1.alto.tope === -1 && a1 === 0 && a2 > 0, { tope: m1.alto.tope, a1, a2, vibra: await evalua("JSON.stringify(window.__vibra)") });
  await evalua("__termometro.moverAlto(10)"); anota("el botón y el dedo mueven el mismo control", Math.abs((await M()).alto.valor - 10) < 0.06 && (await E("alto")) === 10);
  await asentar(); await evalua("__termometro.abrirOcular()"); await w(600);
  const r = JSON.parse(await evalua("JSON.stringify(document.getElementById('campo').getBoundingClientRect())")), x = r.x + r.width * 0.25, y = r.y + r.height * 0.5;
  for (let k = 0; k < 8 && Math.abs(await E("ojos")) > 5; k++) { const o = await E("ojos"); await arrastrar(x, y, 0, Math.sign(o) * Math.min(80, Math.abs(o) * (r.height * 0.4 / 120))); }
  await w(500); anota("los ojos encajan a nivel al soltar cerca", (await E("ojos")) === 0, { ojos: await E("ojos") }); await foto("cel433-a-nivel.png");
  await escribir("lectura"); await w(700); await evalua("__termometro.cerrarOcular()"); await evalua("__termometro.mechero(true)");
  for (let k = 0; k < 11; k++) { await asentar(); await escribir("lectura", "anotar"); await minutos(1); }
  await asentar(); await w(900); await foto("cel433-hierve.png"); await evalua("__termometro.elegir('se_queda_igual')"); await w(900);
  const pags = await evalua("__termometro.cuaderno().paginas().then((l) => JSON.stringify(l.map((q) => ({ h: q.hallazgo || null, t: q.titulo, foto: !!q.imagen, d: q.datos }))))").then(JSON.parse);
  anota("Amatl: quedan los tres descubrimientos, con su imagen y lo que leyó el alumno", ["ojos_a_nivel", "hervor", "no_sube_mas"].every((h) => pags.some((q) => q.h === h && q.foto && q.d.length)), { pags });
  await evalua("__termometro.elegir('se_queda_igual')"); await w(400); anota("la curva no se guarda dos veces", (await evalua("__termometro.cuaderno().paginas().then((l) => l.length)")) === pags.length);
  await evalua("__termometro.cuaderno().abrir()"); await w(900); await foto("cel433-cuaderno.png"); await evalua("document.querySelector('.cv-amatl-cuerpo').scrollTo(0, 420)"); await w(300); await foto("cel433-cuaderno-2.png"); await evalua("document.querySelector('dialog.cv-amatl')?.close()");
  // dos dedos, el primero sobre una pieza: acerca la cámara y no toca nada (lo encontró G en sus piezas, 24 dic)
  await cel();
  for (const que of ["termo", "vaso", "caja", "palanca"]) {
    await vista("completa"); const lee4 = async () => JSON.stringify([await E("sujeto"), await E("alto"), Math.round(await E("volumen_del_vaso")), await E("cerillo"), await E("llave"), await T("vista()")]);
    const antes = await lee4(), d0 = await T("camaraKit().distancia()"), p = await T(`pantalla("${que}")`), s = p.x > VP.w / 2 ? -1 : 1, pts = (/** @type {number} */ d) => [{ x: p.x, y: p.y, id: 0 }, { x: p.x + s * d, y: p.y + 24, id: 1 }];
    await cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: pts(0).slice(0, 1) }); await w(70); await cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: pts(60) });
    for (let k = 1; k <= 8; k++) { await cdp("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: pts(60 + 10 * k) }); await w(30); }
    await cdp("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); await w(900);
    const luego = await lee4(), d1 = await T("camaraKit().distancia()"); anota(`pellizco con un dedo sobre «${que}»: acerca y no toca nada`, luego === antes && d1 < d0 * 0.9, { antes, luego, acerca: +(d1 / d0).toFixed(2) });
  }
  // con Guíame abierto, «Controles alternativos» no tapa los cuatro botones ni la tarjeta del paso (lo vio D a 360 × 640)
  for (const [an, al] of [[360, 640], [360, 800], [433, 872]]) {
    await abrir(an, al, true); await evalua("__termometro.abrirGuia(true)"); await w(1400);
    const c = JSON.parse(await evalua("JSON.stringify((() => { const q = (e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round); }, a = q(document.querySelector('#alternativos summary')); return { a, tapa: ['b-guia', 'b-responder', 'b-conocer', 'b-prueba', 'b-ocular', 'pasos'].filter((i) => { const b = q(document.getElementById(i)); return b[2] > b[0] && a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3]; }) }; })())"));
    anota(`con Guíame, «Controles alternativos» no tapa nada [${an} × ${al}]`, c.tapa.length === 0, c); await foto(`cel${an}x${al}-guiame-libre.png`);
  }
  // el letrero de estado en dos renglones no encima «Controles alternativos» en las vistas (lo vio D a 412 px)
  for (const [an, al] of [[360, 800], [412, 915], [433, 872]]) {
    await abrir(an, al, true); await vista("completa");
    await evalua("document.getElementById('estado').textContent = 'En la pinza, fuera del agua · marca 23.0 °C · min 12'"); await w(500);
    const c = JSON.parse(await evalua("JSON.stringify([['alt', '#alternativos summary'], ['vis', '#vistas'], ['est', '#estado']].map(([n, s]) => { const q = document.querySelector(s).getBoundingClientRect(); return [n, Math.round(q.left), Math.round(q.top), Math.round(q.right), Math.round(q.bottom)]; }))"));
    const libre = (/** @type {any[]} */ q, /** @type {any[]} */ s) => q[1] >= s[3] || s[1] >= q[3] || q[2] >= s[4] || s[2] >= q[4];
    anota(`«Controles alternativos», las vistas y el letrero no se enciman [${an}]`, libre(c[0], c[1]) && libre(c[0], c[2]) && libre(c[1], c[2]), { c }); await foto(`cel${an}-letrero.png`);
  }
}

// ---------------------------------------------------------------- la física
if (va("fisica")) {
  await cel(); await vista("bulbo");
  await evalua("__termometro.llenar('tibia')");
  await evalua("__termometro.moverAlto(10, true)"); await w(1200);
  const l1 = await lee();
  anota("en agua tibia la columna tarda: al segundo todavía no llega ni está estable", l1 < 39 && l1 > 23 && !(await S("estable")), { l1 });
  const t0 = Date.now(), ok = await quieto(60000);
  await hastaQue(async () => Math.abs((await lee()) - (await S("temperatura_del_bulbo"))) < 0.2, 20000);   // «quieta» es menos de 0.2 °C en 3 s: la punta todavía se acerca
  const l2 = await lee();
  const bul = await S("temperatura_del_bulbo"), agua = await E("temperatura_del_agua");
  anota("se detiene sola en la temperatura del bulbo, un poco abajo de la del agua (inmersión parcial; el agua tibia se enfría)", ok && Math.abs(l2 - bul) < 0.2 && bul < agua && agua > 37, { l2, bul, agua, s: Math.round((Date.now() - t0) / 1000) });
  await evalua("__termometro.llenar('llave')"); await asentar();
  await evalua("__termometro.mechero(true)");
  await w(600); const fl = await T("mq().flamaMedidas()");
  anota("la flama no pasa de la tela del anillo", fl.visible && fl.arriba <= fl.techo + 1e-6 && fl.techo > fl.boca, fl);
  await minutos(3);
  const t3 = await E("temperatura_del_agua"), vaso3 = await T("agua()"); await foto("cel-calentando.png");
  await minutos(7);
  const t10 = await E("temperatura_del_agua");
  anota("con flama el agua sube: la calcula Ollin (≈ 5 min y medio de 20 °C a hervir)", t3 > 50 && t3 < 75 && t10 === HIERVE && Math.abs(vaso3.temperatura_liquido_C - t3) < 0.3, { t3, t10, ollin: vaso3.temperatura_liquido_C });
  await minutos(4);
  anota("hirviendo la temperatura se queda igual aunque la flama siga", (await E("temperatura_del_agua")) === HIERVE && (await S("hirviendo")));
  anota("hirviendo el agua se va en vapor: el nivel baja", (await E("volumen_del_vaso")) < 195 && (await E("volumen_del_vaso")) > 100, { v: await E("volumen_del_vaso") });
  await asentar();
  const lh = await lee();
  anota("la lectura hirviendo queda un poco abajo de la del agua (inmersión de 52 mm, no 76)", lh > HIERVE - 1 && lh < HIERVE, { lh });
  await w(500); await foto("cel-hierve.png");
  await evalua("__termometro.mechero(false)"); await evalua("__termometro.llenar('hielo')"); await evalua("__termometro.mechero(true)");
  await minutos(1);
  const h1 = await E("hielo"), th = await E("temperatura_del_agua"); await foto("cel-hielo-a-medias.png");
  await minutos(4);
  const t5 = await E("temperatura_del_agua"), h5 = await E("hielo"); await minutos(1); const t6 = await E("temperatura_del_agua");
  anota("con hielo y flama sube poco mientras queda hielo, y más aprisa al acabarse", h1 > 50 && h1 < 90 && th < 10 && h5 < 5 && t6 - t5 > th, { h1, th, h5, t5, t6 });
  await evalua("__termometro.mechero(false)");
}

// ---------------------------------------------------------------- errores con consecuencia
if (va("errores")) {
  await cel(); await vista("completa");
  await evalua("__termometro.moverAlto(10, true)"); await asentar();
  let r = await escribir("lectura");
  anota("error «paralaje»: con los ojos 80 mm arriba no acepta y los baja solos", !r.aceptada && (await errores("paralaje")) === 1 && /arriba/.test(await nota()), { nota: await nota() });
  await cerrarRespuesta(); await w(1500);
  anota("consecuencia: los ojos quedan a nivel", (await E("ojos")) === 0);
  await evalua("__termometro.llenar('tibia')"); await w(500);
  r = await escribir("lectura");
  anota("error «leer_antes»: con la columna moviéndose no acepta", !r.aceptada && (await errores("leer_antes")) === 1);
  await cerrarRespuesta(); await asentar();
  r = await escribir("lectura");
  anota("con los ojos a nivel y la columna quieta sí acepta", r.aceptada && /Bien/.test(await aviso()), { aviso: await aviso() });
  await evalua("__termometro.sujetar()"); await w(1200);
  r = await escribir("lectura");
  anota("error «sacarlo_para_leer»: en la mano no acepta", !r.aceptada && (await errores("sacarlo_para_leer")) === 1 && /bajando/.test(await nota()));
  await cerrarRespuesta(); await evalua("__termometro.sujetar()"); await w(1000);
  await evalua("__termometro.moverAlto(105, true)"); await asentar();
  r = await escribir("lectura");
  anota("error «medio_sumergido»: con el bulbo fuera no acepta", !r.aceptada && (await errores("medio_sumergido")) === 1);
  await cerrarRespuesta();
  await evalua("__termometro.moverAlto(0, true)"); await evalua("__termometro.mechero(true)"); await w(600);
  anota("error «toca_el_fondo»: al calentar con el bulbo en el fondo marca el vidrio (+6 °C)", (await errores("toca_el_fondo")) === 1 && (await S("temperatura_del_bulbo")) > (await E("temperatura_del_agua")) + 5 && (await E("toco_el_vaso")));
  await vista("bulbo"); await foto("cel-error-toca-el-fondo.png");
  // choque térmico: caliente al agua con hielo
  await evalua("__termometro.moverAlto(10, true)"); await minutos(10); await asentar();
  await evalua("__termometro.mechero(false)"); await evalua("__termometro.moverAlto(105, true)"); await evalua("__termometro.llenar('hielo')");
  await evalua("__termometro.moverAlto(10, true)"); await w(700);
  anota("error «choque_termico»: caliente al agua con hielo, el bulbo se estrella", (await errores("choque_termico")) === 1 && (await E("estrellado")) === true, { err: (await T("sesion()")).errores, l: await lee(), agua: await E("temperatura_del_agua"), inm: await S("inmersion_mm") });
  await foto("cel-error-choque.png");
  await evalua("__termometro.abrirOcular()"); await w(600); await foto("cel-error-choque-lectura.png"); await evalua("__termometro.cerrarOcular()");
  await evalua("__termometro.llenar('llave')"); await pon({ estrellado: false });
  // columna cortada
  await pon({ columna_cortada: true }); await asentar();
  r = await escribir("lectura");
  anota("error «columna_cortada»: medir con la columna cortada no se acepta", !r.aceptada && (await errores("columna_cortada")) === 1);
  await cerrarRespuesta(); await pon({ columna_cortada: false });
  // orilla
  await evalua("__termometro.moverAlto(105, true)"); await asentar(); await vista("completa");
  await evalua("__termometro.dejarEnOrilla()"); await w(900);
  await foto("cel-error-orilla.png");
  await w(1500);
  anota("error «orilla»: acostado en la orilla rueda y cae", (await errores("orilla")) === 1 && /cae/.test(await aviso()), { aviso: await aviso() });
  await evalua("__termometro.guardarEnEstuche()"); await w(900);
  anota("guardarlo en su estuche lo deja guardado y fuera de la orilla", (await E("guardado")) && !(await E("en_la_orilla")) && (await E("sujeto")) === "mesa");
  await vista("estuche"); await foto("cel-en-su-estuche.png");
}

// ---------------------------------------------------------------- Guíame con el archivo de datos
// Blindaje (8 dic): Guíame se recorre dos veces. Primero en un cel de 390 × 844 con devicePixelRatio 3, y tras cada paso
// se revisa (kit-instrumentos/fuentes/blindaje.mjs) que la vista 3D no quedó vacía, que la lectura de cerca no quedó en
// negro (captura de pantalla) y que no salió ningún aviso de error; luego, como siempre, en 412 × 915.
const anotaG = anota, fotoG = foto;
// ---------------------------------------------------------------- el misterio (Tlamatini) y el cuaderno (Amatl)
if (va("tlamatini")) {
  const TLA = pruebaTlamatini({ evalua, gancho: "__termometro", anota, foto: (n) => foto(`${n}.png`) });
  await abrir(360, 800, true, "?bienvenida=0", 3);      // sin «captura»: después de «Empezar» sale el misterio
  await evalua("document.getElementById('empezar').click()");
  await TLA.misterio("cel-misterio");
  // el hervor sale del lugar de Ajustes, igual que en el mechero; cerca del mar la pregunta de la altura no sale
  for (const [ajuste, nombre, sale] of [[{}, "La Ciudad de México está muy", true], [{ ciudad: "jalisco-guadalajara" }, "Guadalajara está", true], [{ ciudad: "guerrero-acapulco-de-juarez" }, "", false], [{ altitud: 2671 }, "Tu lugar está", true]]) {
    const { identifier } = (await cdp("Page.addScriptToEvaluateOnNewDocument", { source: `localStorage.setItem("codice-ajustes", ${JSON.stringify(JSON.stringify(ajuste))})` })).result;
    await abrir(360, 800, true, undefined, 3);
    const debe = +(ajuste.altitud ? ambienteDeAltitud(ajuste.altitud) : ambienteDeLugar(ajuste.ciudad)).ebullicion_C.toFixed(1);
    await evalua("__termometro.abrirGuia(true); __termometro.irPaso(7)"); await w(900);      // 7: predice_altura, antes del cerillo
    const v = { hierve: await E("ebullicion"), id: (await T("guia()")).id, texto: await evalua("document.getElementById('paso-texto').textContent") };
    anota(`el hervor es el de Ollin y ${sale ? "la pregunta habla de ese lugar" : "en la playa no se pregunta por la altura"} (${ajuste.ciudad || ajuste.altitud || "sin elegir"}: ${debe} °C)`, v.hierve === debe && (sale ? v.id === "predice_altura" && v.texto.startsWith(nombre) : v.id === "cerillo" && debe > 99.5), v);
    await cdp("Page.removeScriptToEvaluateOnNewDocument", { identifier });
  }
}
// 9 dic: los tres anchos (360, 390 y 412) con DPR 3 y el revisor en los tres; las fotos sin prefijo son las de 412.
// ANCHO=360 (o 1920, con guia-pc): solo esa pantalla
for (const [AN, AL] of [...(va("guia") ? [[360, 800], [390, 844], [412, 915]] : []), ...(SOLO.includes("guia-pc") ? [[1366, 768], ...(process.env.ANCHO === "1920" ? [[1920, 1080]] : [])] : [])].filter(([a]) => !process.env.ANCHO || +process.env.ANCHO === a)) {
  const R = crearRevisor({ cdp, evalua, gancho: "__termometro" });
  const anota = (t, ok, x) => anotaG(`${t} [${AN} × ${AL} @3]`, ok, x), foto = AN === 412 ? fotoG : (a) => fotoG(a.replace(/^cel-/, `cel${AN}-`));
  await abrir(AN, AL, AN < 600, undefined, AN < 600 ? 3 : 1);
  await evalua("__termometro.abrirGuia(true)"); await w(1200);
  const paso = () => T("guia()"), TLA = pruebaTlamatini({ evalua, gancho: "__termometro", anota, foto: (n) => foto(`cel-${n}.png`) });
  anota("Guíame arranca con el termómetro en su estuche y el vaso vacío", (await E("sujeto")) === "mesa" && (await E("volumen_del_vaso")) === 0 && (await paso()).id === "revisar", await paso());
  await foto("cel-guiame-1.png");
  const esperar = async (idSig, ms = 6000) => { let p = await paso(); for (let t = 0; t < ms && p.id !== idSig; t += 100) { await w(100); p = await paso(); } return p.id === idSig; };
  const accion = (k) => evalua(`[...document.querySelectorAll('#paso-acciones button')][${k}].click()`);
  async function anotarBien() { await accion(0); await w(150); const v = (await lee()).toFixed(1); await evalua(`document.getElementById('respuesta-valor').value = '${v}'; document.getElementById('respuesta-ok').click()`); await w(250); }
  // 10 dic (estándar §3): en cada paso, la cámara ya está en la pieza que hay que tocar (sin llamar irA) y la flecha encima
  const vistaOk = [];
  const revisarVista = async (n) => {
    for (let t = 0; t < 40 && (await T("viajando()")); t++) await w(100);
    await w(300);
    const v = await T("aLaVista()");
    if (!v) return;
    const ok = v.dentro && v.tocable && v.libre && v.flecha === true;
    vistaOk.push(ok);
    if (!ok) { v.tapa = await evalua(`document.elementFromPoint(${v.x}, ${v.y})?.closest("[id]")?.id ?? ""`); await foto(`cel-guiame-falla-${n}.png`); anota(`Guíame: en el paso «${n}» se ve la pieza que hay que tocar y la flecha está sobre ella`, false, v); }
  };
  const acciones = [
    // Kit v3: el paso dice qué tocar en el objeto; tocar el termómetro lo revisa (sin pasar por «Conocer»)
    ["revisar", "sujetar", async () => { const p = await T('pantalla("termo")'); await toque(p.x, p.y); await foto("cel-guiame-revisar.png"); anota("Guíame «revisar»: tocar el termómetro lo revisa y sigue en su estuche", (await E("revisado")) && (await S("sujeto")) === "mesa"); }],
    ["sujetar", "agua", async () => { const p = await T('pantalla("termo")'); await toque(p.x, p.y); await w(900); }],
    ["agua", "bajar", async () => { const p = await T('pantalla("vaso")'); for (let k = 0; k < 4; k++) await toque(p.x, p.y); }],
    ["bajar", "cerca", async () => { const p = await T('pantalla("termo")'); await arrastrar(p.x, p.y, 0, 110); if ((await S("inmersion_mm")) < 40 || (await S("toca")) !== "nada") await evalua("__termometro.moverAlto(10, true)"); /* en 390 px el mismo arrastre llega al fondo */ await foto("cel-guiame-bajar.png"); }],
    ["cerca", "ojos", async () => { const p = await T('pantalla("termo")'); await toque(p.x, p.y); await w(500); anota("Guíame «cerca»: tocar el termómetro abre la lectura de cerca (y no lo saca del agua)", !(await evalua("document.getElementById('ocular').hidden")) && (await S("inmersion_mm")) >= 40); }],
    ["ojos", "leer", async () => { await foto("cel-guiame-ojos.png"); anota("Guíame «ojos»: los ojos a nivel arrastrando en el dibujo", await ojosANivel(), { ojos: await E("ojos") }); }],
    ["leer", "predice_altura", async () => { await asentar(); await evalua("__termometro.cerrarOcular()"); await w(400); await accion(0); await w(200); await foto("cel-guiame-respuesta.png"); const v = (await lee()).toFixed(1); await evalua(`document.getElementById('respuesta-valor').value = '${v}'; document.getElementById('respuesta-ok').click()`); }],
    ["predice_altura", "cerillo", () => TLA.predice("altura", 1)],
    ["cerillo", "boca", async () => { const c = await T('pantalla("caja")'); await toque(c.x, c.y); await w(300); }],
    ["boca", "gas", async () => { const k = await T('pantalla("cerillo")'), b = await T('pantalla("boca")'); await arrastrar(k.x, k.y, b.x - k.x, b.y - k.y, 16); await foto("cel-guiame-cerillo.png"); }],
    ["gas", "azul", async () => {
      if ((await E("cerillo")) !== "encendido_en_la_boca" && !(await E("encendido"))) {   // se consumió: otro cerillo, como el alumno
        anota("Guíame «gas» con el cerillo apagado: el texto pide otro y la flecha va a la caja", /apagó/.test(await evalua("document.getElementById('paso-texto').textContent")) && (await T("guia()")).control === "cerillo");
        const c = await T('pantalla("caja")'); await toque(c.x, c.y); await w(300); const k = await T('pantalla("cerillo")'), b = await T('pantalla("boca")'); await arrastrar(k.x, k.y, b.x - k.x, b.y - k.y, 16);
      }
      const l = await T('pantalla("palanca")'); await toque(l.x, l.y); await w(900); await foto("cel-guiame-gas.png"); }],
    ["azul", "predice_sigue", async () => { const a = await T('pantalla("collarin")'); await arrastrar(a.x, a.y, 100, 0); await w(400); await foto("cel-guiame-azul.png"); }],
    ["predice_sigue", "anotar", () => TLA.predice("sigue", 1)],
    ["anotar", "hervir", async () => { for (let k = 0; k < 5; k++) { await asentar(); await anotarBien(); await accion(1); } await evalua("__termometro.abrirOcular()"); await w(500); await foto("cel-guiame-tabla.png"); await evalua("__termometro.cerrarOcular()"); }],
    ["hervir", "compara_altura", async () => { for (let k = 0; k < 9 && !(await S("hirviendo")); k++) await minutos(1); /* hasta que hierva: si hierve de más, el agua baja (8 mL/min) */ for (let k = 0; k < 2; k++) { await asentar(); await anotarBien(); if (k === 0) await accion(1); /* tras la segunda, el paso cambia: el botón 1 ya sería «Se queda igual» */ } await foto("cel-guiame-hervir.png"); }],
    ["compara_altura", "concluir", () => TLA.compara("altura", 0, { guardar: true })],
    ["concluir", "compara_sigue", () => accion(1)],   // «Se queda igual»
    ["compara_sigue", "apagar", () => TLA.compara("sigue", 1)],
    ["apagar", "sacar", async () => { const l = await T('pantalla("palanca")'); await toque(l.x, l.y); await w(900); }],
    ["sacar", "enfriar", async () => { const p = await T('pantalla("termo")'); await arrastrar(p.x, p.y, 0, -160); if ((await S("inmersion_mm")) > 0) await evalua("__termometro.moverAlto(105, true)"); }],
    ["enfriar", "guardado", async () => { await w(400); await asentar(); }],
    ["guardado", null, async () => { await accion(0); await w(1200); }],
  ];
  let todo = true;
  for (const [de, a, f] of acciones) {
    const antes = await paso();
    if (antes.id !== de) { todo = false; anota(`Guíame: debía estar en «${de}»`, false, antes); break; }
    if (de === "gas") anota("Guíame resalta el control del paso (la llave del gas)", antes.control === "gas", antes);
    await w(700);                                  // el encuadre se acomoda cuando cambia el alto de la tarjeta del paso
    await revisarVista(de); if (AN > 600) await foto(`cel-paso-${String(antes.paso).padStart(2, "0")}-${de}.png`);
    await f();
    const ok = a ? await esperar(a, 8000) : (await paso()).paso === (await paso()).de;
    if (R) await R.revisar(`paso «${de}»`);
    if (R && de === "anotar") { await evalua("__termometro.abrirOcular()"); await w(900); await R.revisar("paso «anotar», lectura de cerca con la tabla"); await evalua("__termometro.cerrarOcular()"); await w(500); }
    if (!ok) { todo = false; anota(`Guíame: paso «${de}»`, false, { paso: await paso(), e: await T("estado()") }); break; }
  }
  anota("Guíame completa con el archivo de datos (22 de 22)", todo && (await paso()).paso === 22, await paso());
  anota("pasos contados en la evidencia", (await T("sesion()")).pasos === 22, { pasos: (await T("sesion()")).pasos });
  anota("Guíame: en cada paso se ve lo que hay que tocar y la flecha está encima", vistaOk.length >= 12 && vistaOk.every(Boolean), { revisados: vistaOk.length });
  anota("la tabla tiene la curva: sube y se queda quieta al hervir", (await E("lecturas_anotadas")) >= 7 && (await E("lecturas_en_ebullicion")) >= 2);
  await foto("cel-guiame-listo.png");
  if (R) { const r = R.resumen(); anotaG(`blindaje ${AN} × ${AL} @3: en todo el Guíame nada queda en negro ni vacío y no sale ningún aviso de error`, r.fallas.length === 0 && r.vistas >= 13 && r.campos >= 1, r); await evalua("localStorage.clear()"); }
}

// ---------------------------------------------------------------- lectura de cerca y controles alternativos
if (va("lectura")) {
  await cel();
  await evalua("__termometro.moverAlto(10, true)"); await asentar();
  await evalua("__termometro.abrirOcular()"); await w(600);
  await foto("cel-lectura.png");
  {
    const r = JSON.parse(await evalua("JSON.stringify(document.getElementById('campo').getBoundingClientRect())"));
    const antes = await E("ojos");
    await arrastrar(r.x + r.width * 0.25, r.y + r.height * 0.5, 0, 60);
    anota("arrastrar hacia abajo en el dibujo baja los ojos", (await E("ojos")) < antes - 20, { antes, despues: await E("ojos") });
  }
  await evalua("document.querySelector('.b-paso[data-control=mirar] button[data-ojos=\"1\"]').click()"); await w(200);
  const o1 = await E("ojos");
  await evalua("document.querySelector('.b-paso[data-control=mirar]').dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }))"); await w(200);
  anota("ojos: botón + y flecha ↑ suben 5 mm cada uno", (await E("ojos")) === o1 + 5, { o1, o2: await E("ojos") });
  await evalua("document.getElementById('o-nivel').click()"); await w(300);
  await foto("cel-lectura-a-nivel.png");
  const a0 = await E("alto");
  await evalua("document.querySelector('.b-paso[data-control=bajar] button[data-alto=\"-1\"]').click()"); await w(200);
  anota("botón − de «Sumergido» baja el termómetro 5 mm", (await E("alto")) === a0 - 5);
  await evalua("__termometro.cerrarOcular()"); await w(400);
  await evalua("document.getElementById('alternativos').open = true"); await w(200);
  for (const id of ["a-cerillo", "a-acercar", "a-gas"]) { await evalua(`document.getElementById('${id}').click()`); await w(500); }
  await evalua("document.getElementById('a-aire').click()"); await w(900);
  await foto("cel-alternativos.png");
  anota("«Controles alternativos»: raspar, llevar a la boca, abrir el gas y el aire encienden la flama azul", (await E("tipo_de_flama")) === "azul", { tipo: await E("tipo_de_flama"), cer: await E("cerillo") });
  anota("el montaje no tiene botones sueltos: solo «Controles alternativos»", await evalua("!document.getElementById('o-mechero') && !!document.querySelector('#alternativos .t-altura')"));
  await evalua("document.getElementById('alternativos').open = false"); await evalua("__termometro.abrirOcular()"); await w(500);
  await evalua("document.getElementById('o-esperar').click()"); await w(200);
  anota("«Esperar 1 min» adelanta el reloj", (await E("minuto")) >= 1);
  await evalua("__termometro.mq().gas(0)");
  anota("el lector de pantalla recibe la lectura y los ojos", /marca .* grados\. Tus ojos están a la altura/.test(await evalua("document.getElementById('ocular-info').textContent")), { t: await evalua("document.getElementById('ocular-info').textContent") });
  await evalua("document.getElementById('o-verfoto').click()"); await w(400);
  anota("lectura real del archivo de datos (hielo con agua, 0 °C)", /0 °C/.test(await evalua("document.getElementById('foto-pie').textContent")));
  await evalua("document.getElementById('foto-otra').click()"); await w(300);
  await foto("cel-lectura-real.png");
  await evalua("document.getElementById('foto-cerrar').click()");
  await evalua("__termometro.abrirCajon(true)"); await w(300);
  await foto("cel-vaso.png");
  anota("lista del vaso: vaciar, de la llave, tibia y con hielo, sin decir la temperatura", (await evalua("document.querySelectorAll('#cajon-lista button').length")) === 4 && !/\d+ °C/.test(await evalua("document.getElementById('cajon-lista').textContent")));
  await evalua("document.querySelector('#cajon-lista [data-muestra=hielo]').click()"); await w(300);
  anota("elegir «hielo con agua» llena el vaso cerca de 0 °C con hielo", (await E("temperatura_del_agua")) < 0.5 && (await E("hielo")) > 95, { t: await E("temperatura_del_agua"), g: await E("hielo") });
  await evalua("__termometro.cerrarOcular()"); await w(600);
  anota("regresa a la vista normal", (await E("modo")) === "normal");
  await vista("bulbo"); await foto("cel-hielo.png");
  await abrir(1280, 720, false);
  await evalua("__termometro.moverAlto(10, true)"); await asentar(); await evalua("__termometro.abrirOcular()"); await w(600);
  await foto("pc-lectura.png");
}

// ---------------------------------------------------------------- Conocer: ficha y recorrido
if (va("conocer")) {
  await cel();
  await evalua("__termometro.modoConocer(true)"); await evalua("__termometro.ficha('termometro_bulbo')"); await w(900);
  anota("ficha del bulbo", (await evalua("document.getElementById('ficha-titulo').textContent")) === "Bulbo" && (await T("seleccion()")) === "termometro_bulbo");
  await foto("cel-ficha.png");
  {
    await evalua("document.getElementById('ficha-cerrar').click()"); await vista("completa");
    const p = await T('pantalla("termo")');
    await toque(p.x, p.y);
    anota("Conocer: tocar el termómetro abre la ficha de la escala y cuenta como revisado (no lo mueve)", (await T("seleccion()")) === "termometro_cuerpo" && (await E("revisado")) && (await E("sujeto")) === "pinza", { sel: await T("seleccion()") });
  }
  await evalua("__termometro.abrirRecorrido()"); await w(1300);
  await foto("cel-recorrido-1.png");
  const n = await T("fichas()");
  for (const k of [3, 5]) { await evalua(`__termometro.irParte(${k})`); await w(1300); await foto(`cel-recorrido-${k + 1}.png`); }
  anota("recorrido de las 6 fichas (escala, línea de inmersión y vástago comparten nodo)", n === 6 && (await evalua("document.getElementById('rec-num').textContent")) === "6 de 6" && (await evalua("document.getElementById('ficha-titulo').textContent")) === "Tapa con ojal");
  await evalua("__termometro.irParte(3)"); await w(1300);
  anota("la ficha de la línea de inmersión acerca la cámara a su punto", (await evalua("document.getElementById('ficha-titulo').textContent")) === "Línea de inmersión");
  await abrir(1280, 720, false);
  await evalua("__termometro.modoConocer(true)"); await evalua("__termometro.ficha('termometro_columna')"); await w(900);
  await foto("pc-ficha.png");
}

// ---------------------------------------------------------------- Ponte a prueba, retos y evidencia
if (va("prueba")) {
  await cel();
  await evalua("__termometro.prueba().abrir(true)"); await w(400);
  await foto("cel-prueba.png");
  const preguntas = await T("L.preguntas.length");
  for (let k = 0; k < preguntas; k++) {
    const ok = await T(`L.preguntas[${k}][2]`);
    await evalua(`document.querySelectorAll('#prueba-cuerpo .prueba-op')[${ok}].click()`); await w(250);
    await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Siguiente|Ver resultado/.test(b.textContent))?.click()"); await w(250);
  }
  const ex = (await T("sesion()")).examenes.at(-1);
  anota("examen: todas bien (6 de secundaria)", ex && ex.bien === preguntas && ex.de === preguntas && preguntas === 6, { ex });
  await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Reto práctico/.test(b.textContent))?.click()"); await w(300);
  await foto("cel-reto-texto.png");
  const empezar = async () => { await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Empezar reto|Repetir reto/.test(b.textContent))?.click()"); await w(900); };
  await empezar();
  anota("reto 1 (leer_tres) activo: termómetro puesto a 17 °C y los ojos arriba", (await evalua("__termometro.prueba().reto.activo")) && (await T("reto()")) === "leer_tres" && Math.abs((await lee()) - 17) < 0.2 && (await E("ojos")) === 80);
  await foto("cel-reto-leer-tres.png");
  for (let k = 0; k < 3; k++) { await evalua("document.getElementById('o-nivel').click()"); await w(200); await escribir("lectura"); await w(300); }
  const r1 = (await T("sesion()")).retos;
  anota("reto «leer_tres»: tres lecturas a nivel (17, 46 y 83 °C), logrado", r1.length === 1 && r1[0].ok === true, { r1, bien: await E("lecturas_bien"), err: (await T("sesion()")).errores });
  await foto("cel-reto-logrado.png");
  anota("al lograrlo, el siguiente reto es «hervir»", (await T("reto()")) === "hervir");
  await empezar();
  await evalua("__termometro.moverAlto(10, true)"); await evalua("__termometro.mechero(true)");
  for (let k = 0; k < 3; k++) { await asentar(); await escribir("lectura", "anotar"); await minutos(1); }
  await minutos(8); await asentar();
  await escribir("lectura");
  const r2 = (await T("sesion()")).retos;
  anota("reto «hervir»: anota, lo lleva a hervir y escribe 92.x °C: logrado", r2.length === 2 && r2[1].ok === true, { r2, err: (await T("sesion()")).errores, texto: await evalua("document.getElementById('prueba-cuerpo').textContent") });
  anota("al lograrlo, el siguiente reto es «columna»", (await T("reto()")) === "columna");
  await empezar();
  await asentar();
  anota("reto «columna»: arranca con la columna cortada (marca 4 °C de más)", (await E("columna_cortada")) && Math.abs((await lee()) - 27) < 0.6, { l: await lee() });
  await escribir("lectura");
  const r3 = (await T("sesion()")).retos;
  anota("reto «columna»: medir con él lo pierde y dice qué faltó", r3.length === 3 && r3[2].ok === false && /no medir/.test(await evalua("document.getElementById('prueba-cuerpo').textContent")));
  await cerrarRespuesta();
  await foto("cel-reto-fallado.png");
  await empezar();
  await evalua("__termometro.abrirOcular()"); await w(500); await foto("cel-reto-columna.png");
  await evalua("document.getElementById('o-avisar').click()"); await w(500);
  anota("reto «columna»: avisar sin medir lo logra", (await T("sesion()")).retos.at(-1).ok === true);
  await evalua("__termometro.cerrarOcular()");
  await evalua("__termometro.prueba().abrir(false)"); await evalua("__termometro.abrirResumen(true)"); await w(400);
  await foto("cel-resumen.png");
  const txt = await evalua("document.getElementById('resumen-lista').textContent");
  anota("resumen con los errores de esta página y las lecturas escritas", /Leer de lado \(paralaje\)/.test(txt) && /Lecturas escritas/.test(txt) && !/Agitar/.test(txt) && /4 \/ 3/.test(txt), { txt: txt.slice(0, 500) });
}

// ---------------------------------------------------------------- compu: mouse
if (va("extras")) {
  await abrir(1280, 720, false);
  await vista("completa");
  const p = await T('pantalla("termo")'), a0 = await E("alto");
  await arrastrar(p.x, p.y, 0, 60);
  anota("compu: arrastrar el termómetro con el mouse lo baja", (await E("alto")) < a0, { alto: await E("alto") });
  await evalua("document.getElementById('alternativos').open = true"); await w(200);
  await evalua("document.getElementById('t-bajar').click()"); await w(200);
  const a1 = await E("alto");
  await evalua("document.getElementById('t-subir').click()"); await w(200);
  anota("botones ▲ ▼ de «Controles alternativos» mueven 5 mm", (await E("alto")) === a1 + 5);
  await evalua("__termometro.abrirGuia(true)"); await w(1400);
  await foto("pc-guiame.png");
  const lejos = await evalua("(() => { const f = document.querySelector('.kit-senal').getBoundingClientRect(), c = __termometro.pantalla('caja'); return Math.round(Math.hypot(f.left + f.width / 2 - c.x, f.bottom - c.y)); })()");
  anota("compu: en el paso 1 la flecha no cae sobre la caja de cerillos", lejos > 60, { px: lejos });
  const encima = () => evalua(`(() => { const q = (s) => [...document.querySelectorAll(s)].filter((e) => e.checkVisibility()), r = (e) => e.getBoundingClientRect(), m = q("#alternativos summary, #alternativos .mandos"), b = q("#escena button, #vistas button, .conocer-banda span").filter((e) => !e.closest("#alternativos"));
    return b.filter((e) => m.some((x) => { const A = r(e), B = r(x); return A.right > B.left + 1 && A.left < B.right - 1 && A.bottom > B.top + 1 && A.top < B.bottom - 1; })).map((e) => e.textContent.trim()); })()`);      // 25 dic: en PC tapaba «Ponte a prueba» y «Volver a Usar»
  { const abierto = await encima(); await evalua("document.getElementById('alternativos').open = false"); await w(150); const cerrado = await encima(); await evalua("__termometro.abrirGuia(false)"); await evalua("__termometro.modoConocer(true)"); await w(500); await foto("pc-conocer.png"); const conocer = await encima();
    anota("compu: «Controles alternativos» no tapa ningún botón, con Guíame (abierto y cerrado) ni en Conocer", ![...abierto, ...cerrado, ...conocer].length, { abierto, cerrado, conocer });
    await evalua("__termometro.modoConocer(false)"); await evalua("document.getElementById('alternativos').open = true"); await evalua("__termometro.abrirGuia(true)"); await w(900); }
  anota("compu: la tarjeta de Guíame no tapa el termómetro en su estuche", await evalua("(() => { const t = document.getElementById('pasos').getBoundingClientRect(), b = __termometro.pantalla('termo'); return !(b.x > t.left && b.x < t.right && b.y > t.top && b.y < t.bottom); })()"));
}

anota("sin errores en la consola", !consola.length && !(await evalua("(window.__errores || []).length")), { consola: consola.slice(0, 8), pagina: await evalua("JSON.stringify(window.__errores || [])") });
const malos = res.filter((r) => !r.ok);
writeFileSync(join(SALIDA, "resultado.json"), JSON.stringify({ fecha: new Date().toISOString(), ok: res.length - malos.length, fallas: malos.length, res }, null, 2));
console.log(`\n${res.length - malos.length} ok, ${malos.length} fallas`);
ch.kill(); srv.close(); process.exit(malos.length ? 1 : 0);
