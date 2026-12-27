// captura-balanza.mjs — Prueba la página de la balanza en Chrome sin ventana (CDP, sin dependencias; Node ≥ 22), como
// captura-estereo.mjs del carril A: celular vertical (412 × 915, DPR 2.625, táctil) y compu (1280 × 720).
//     node plantilla/modelos/balanza/fuentes/captura-balanza.mjs [carpeta de salida]
//     (por defecto %TEMP%\carril-C\balanza-capturas; al repo van en webp a la mitad: fuentes/capturas-pagina/)
// env: PUERTO (8003, carril C) · SITIO: carpeta que tiene kit/ y microscopio-demo/ (por defecto plantilla/interactivos/).
//      La página /balanza/ siempre se sirve desde el repo; lo demás, desde SITIO.
//      SOLO=grupo[,grupo]: arranque | toques | fisica | errores | guia | lectura | conocer | prueba | visibles | tecnica | niveles | brazos | sal | maestro | extras
// Revisa: arranque sin errores, toques reales en el 3D (pesas, perilla, muestras, platillo; la cámara no gira con el dedo
// en un control), el fiel (equilibrio, oscilación, topes), cada error con su consecuencia y su conteo, Guíame completa con
// el archivo de datos, la lectura de cerca con los controles alternativos del kit, Conocer, Ponte a prueba, retos y evidencia.
import "../../kit-instrumentos/fuentes/armado-al-dia.mjs";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, mkdtempSync, readFile, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { crearRevisor } from "../../kit-instrumentos/fuentes/blindaje.mjs";
import { abrirChrome } from "../../kit-instrumentos/fuentes/chrome-temporal.mjs";
import { medirMotores } from "./medir-motores.mjs";
import { pruebaTlamatini } from "../../kit-instrumentos/fuentes/tlamatini-pieza.mjs";
import { huella } from "../../kit-instrumentos/fuentes/juntar-modelos.mjs";
import { PAQUETES } from "./armar-paquetes.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url));
const PAGINA = join(AQUI, "..", "..", "..", "interactivos", "balanza");
const SITIO = process.env.SITIO || join(PAGINA, "..");
const DATOS = join(AQUI, "..", "..", "..", "datos-instrumentos", "balanza.json");
const PUERTO = +(process.env.PUERTO || 8003);
const SALIDA = process.argv[2] || join(tmpdir(), "carril-C", "balanza-capturas");
const SOLO = (process.env.SOLO || "").split(",").filter(Boolean);
const va = (g) => !SOLO.length || SOLO.includes(g);
mkdirSync(SALIDA, { recursive: true });
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".glb": "model/gltf-binary", ".webp": "image/webp", ".json": "application/json", ".woff2": "font/woff2" };
const srv = createServer((q, r) => {
  const u = decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html");
  const f = u.startsWith("/balanza/") ? join(PAGINA, u.slice(9)) : /^\/(interfaz|pagina|biblioteca)\//.test(u) ? join(SITIO, "..", u) : /^\/(contenido|plantilla)\//.test(u) ? join(SITIO, "..", "..", u) : join(SITIO, u);   // «¿Por qué?» lee sus textos de contenido/
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(PUERTO);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 900000);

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
  let t; const tope = new Promise((_, mal) => { t = setTimeout(() => mal(new Error("sin respuesta en 60 s: " + expr.slice(0, 120))), 60e3); });      // una promesa que nunca acaba gastaba el turno entero
  const r = (await Promise.race([cdp("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true }), tope]).finally(() => clearTimeout(t))).result;
  if (r.exceptionDetails) throw new Error(expr.slice(0, 80) + " → " + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
  return r.result.value;
};
await cdp("Runtime.enable"); await cdp("Page.enable"); await cdp("Network.enable");

async function foto(archivo) {
  const r = await cdp("Page.captureScreenshot", { format: "png" });
  writeFileSync(join(SALIDA, archivo), Buffer.from(r.result.data, "base64"));
  console.log("captura", archivo);
}
let MOVIL = true;
async function abrir(ancho, alto, movil, consulta = "?captura=1", dpr = movil ? 2.625 : 1) {
  await medirMotores(evalua, "balanza");
  MOVIL = movil;
  await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: dpr, mobile: movil });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil, maxTouchPoints: movil ? 5 : 1 });
  await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/balanza/index.html${conCalidad(consulta)}` });
  for (let i = 0; i < 80; i++) { if (await evalua("!!window.__balanza && (__balanza.listo() || !document.getElementById('portada').hidden)").catch(() => false)) break; await w(400); }
  await evalua("localStorage.clear()");
  await w(1500);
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
// 24 dic (Maitl): llevar una muestra como el alumno: se toma arrastrándola, el dedo corrige hasta que se ve sobre su destino
// ([x, z] en la mesa; sin él, el platillo) y se deja con el botón «Soltar». `soltar: false` la deja en la mano
// 26 dic: la lectura de cerca que se abrió sola para la pesa roja se cierra sola; se espera como la persona
const enBalanza = async () => { for (let t = 0; t < 40 && (await E("modo")) !== "normal"; t++) await w(100); await w(100); };
async function llevarA(id, destino = [-0.14, 0], { soltar = true } = {}) {
  await enBalanza();
  for (let t = 0; t < 40 && (await B("viajando()")); t++) await w(100);
  await w(300);
  // la tarjeta del Guíame cambia de alto y la mesa se recorre suave, sin contar como viaje: se espera a que se asiente (25 dic, la sal a 360 px)
  for (let t = 0, f = await franja(); t < 40 && f.debe && ["a", "b", "i"].some((k) => Math.abs(f.es[k] - f.debe[k]) > 1); t++) { await w(100); f = await franja(); }
  const p = await B(`pantallaMuestra("${id}")`), r = JSON.parse(await evalua("JSON.stringify(document.getElementById('lienzo').getBoundingClientRect())"));
  let x = p.x, y = p.y; const mete = (v, a, b) => Math.min(b, Math.max(a, v));
  await puntero("abajo", x, y); await w(40);
  for (let k = 1; k <= 4; k++) { await puntero("mover", x += 3, y); await w(30); }
  if (!(await B("agarre()")).mano) { console.log("   no se dejó tomar:", id, JSON.stringify(p), "ahora está en", JSON.stringify(await B(`pantallaMuestra("${id}")`)), JSON.stringify(await franja()), await evalua(`(() => { const e = document.elementFromPoint(${p.x}, ${p.y}); return JSON.stringify([e?.tagName, e?.id, String(e?.className), __balanza.nodoEn(${p.x}, ${p.y}), __balanza.E.modo, document.getElementById("aviso").hidden]); })()`)); await puntero("arriba", x, y); await w(400); return false; }
  await w(500);
  let d = 99;
  for (let k = 0; k < 40 && d > 3; k++) {
    const o = (await B("agarre()")).objetos.find((q) => q.id === id), a = await B(`pantallaDe([${o.x}, ${o.y}, ${o.z}])`), b = await B(`pantallaDe([${destino[0]}, ${o.y}, ${destino[1]}])`);
    d = Math.hypot(b.x - a.x, b.y - a.y);
    x = mete(x + mete((b.x - a.x) * 0.7, -40, 40), r.left + 2, r.right - 2); y = mete(y + mete((b.y - a.y) * 0.7, -40, 40), r.top + 2, r.bottom - 2);
    await puntero("mover", x, y); await w(70);
  }
  await puntero("arriba", x, y); await w(200);
  if (soltar) { const s = JSON.parse(await evalua("JSON.stringify((({ x, y, width, height }) => ({ x: x + width / 2, y: y + height / 2 }))(document.querySelector('.maitl-soltar').getBoundingClientRect()))")); await toque(s.x, s.y); await w(700); }
  return d <= 3;
}
const EN_MESA = [0.16, 0.235];                        // un lugar libre de la mesa, lejos de las casas
const B = (expr) => evalua(`JSON.stringify(__balanza.${expr})`).then((t) => (t === undefined ? undefined : JSON.parse(t)));
const E = (campo) => B(`E.${campo}`);
const S = (campo) => B(`estado().${campo}`);
const franja = () => evalua("JSON.stringify({ es: __balanza.camaraKit().marco(), debe: __balanza.camaraKit().medirMarco() })").then(JSON.parse);
const errores = async (e) => (await B("sesion()")).errores[e] || 0;
const res = [];
const anota = (prueba, ok, extra = {}) => { res.push({ prueba, ok: !!ok, ...extra }); console.log(ok ? "ok " : "FALLA", prueba, Object.keys(extra).length ? JSON.stringify(extra) : ""); };
const pon = (o) => evalua(`(Object.assign(__balanza.E, ${JSON.stringify(o)}), __balanza.cambio(), true)`);
const vista = async (n) => { await evalua(`__balanza.irA("${n}", true)`); await w(900); };
async function quieto(ms = 6000) { await w(350); for (let t = 0; t < ms; t += 150) { if (await B("quieto()")) return true; await w(150); } return false; }
const pesas = (a, b, c) => evalua(`(__balanza.moverPesa("mover_500", ${a}, true), __balanza.moverPesa("mover_100", ${b}, true), __balanza.moverPesa("mover_10", ${c}, true), true)`);
// 16 dic (técnica real): ojos a la altura del fiel, frotar con el paño y sostener el dedo
const aAltura = async () => { await evalua("__balanza.ponerCam([0.2, 0.13, 0.75], [0.203, 0.108, 0.02])"); await w(250); };
async function frotar(x, y, idas = 5, a = 30) {
  await puntero("abajo", x, y); await w(50);
  let de = x;
  for (let i = 0; i < idas; i++) { const hasta = x + (i % 2 ? -a : a); for (let k = 1; k <= 6; k++) { await puntero("mover", de + (hasta - de) * k / 6, y); await w(25); } de = hasta; }
  await puntero("arriba", de, y); await w(600);
}
const libre = () => evalua("(() => { const r = document.getElementById('lienzo').getBoundingClientRect(); for (let y = r.top + r.height * 0.45; y < r.bottom - 40; y += 16) for (let x = r.left + 24; x < r.right - 24; x += 16) { const el = document.elementFromPoint(x, y); if (el?.tagName === 'CANVAS' && !__balanza.nodoEn(x, y)) return [x, y]; } return null; })()");
// «agáchate»: arrastrar hacia arriba en un espacio vacío hasta ver el fiel de frente (como lo pide el paso «altura»)
// si no llega, imprime cada intento (dónde halló lugar vacío) y qué hizo la cámara: [ms, paso, vista, viajando, a la altura, grados sobre el fiel]
let seRegresa = false;
async function agacharse() {
  await enBalanza();
  await evalua(`(() => { const B = __balanza, t0 = performance.now(); let ult = ""; window.__agacha = []; window.__agachaT = setInterval(() => {
    const c = B.cam(), q = [B.guia().id, B.vista(), B.viajando(), B.estado().a_la_altura, Math.round(Math.atan2(c[1] - 0.108, Math.hypot(c[0] - 0.203, c[2] - 0.02)) * 180 / Math.PI)], h = q.join();
    if (h !== ult) { ult = h; window.__agacha.push([Math.round(performance.now() - t0), ...q]); } }, 40); })()`);
  const intentos = [];
  for (let k = 0; k < 4 && !(await S("a_la_altura")); k++) { const l = await libre(); intentos.push(l); if (!l) break; await arrastrar(l[0], l[1], 0, -Math.min(220, l[1] - 70), 14); }
  const ok = await S("a_la_altura"), traza = await evalua("(clearInterval(window.__agachaT), JSON.stringify(window.__agacha))");
  // 25 dic: al llegar a la altura el paso cambiaba y la cámara se regresaba sola a «brazos»; los reintentos de aquí lo escondían
  seRegresa = JSON.parse(traza).some((/** @type {any[]} */ q) => /^leer/.test(q[1]) && q[3]);
  if (!ok || seRegresa) console.log("   no llegó a la altura, o se regresó; lugares vacíos:", JSON.stringify(intentos), "cámara:", traza);
  return ok;
}
const aviso = () => evalua("!document.getElementById('o-aviso').hidden ? document.getElementById('o-aviso').textContent : document.getElementById('aviso').hidden ? '' : document.getElementById('aviso-texto').textContent");      // también el de la lectura de cerca

// ---------------------------------------------------------------- los datos de la página son los del carril
{
  const igual = (a, b) => { try { return readFileSync(a).equals(readFileSync(b)); } catch { return false; } };
  anota("balanza.json de la página = datos-instrumentos/balanza.json", igual(join(PAGINA, "balanza.json"), DATOS));
  const N = JSON.parse(readFileSync(join(PAGINA, "niveles.json"), "utf8")), viejas = Object.keys(N.niveles).filter((n) => N.huellas[n] !== huella(PAQUETES.balanza, n));
  anota("los paquetes de los tres niveles son de los modelos de hoy (si no: armar-paquetes.mjs)", viejas.length === 0, { viejas });
}

// ---------------------------------------------------------------- portada y vista normal
if (va("arranque")) {
  await abrir(412, 915, true, "");
  await foto("cel-portada.png");
  await evalua("document.getElementById('empezar').click()");
  for (let i = 0; i < 60 && !(await evalua("__balanza.listo()")); i++) await w(400);
  await w(2000);
  anota("arranca desde la portada", await evalua("__balanza.listo() && document.getElementById('cargando').hidden"));
  anota("el kit entiende todo el archivo de datos", (await B("L.faltan")).length === 0 && (await B("L.sinEntender")).length === 0, { faltan: await B("L.faltan"), sinEntender: await B("L.sinEntender") });
  anota("estado inicial: en la mesa, vacía y en cero", (await S("en_cero")) && (await S("carga")) === 0 && (await S("lectura")) === 0 && (await E("cargada")) === "en_mesa");
  await foto("cel-inicio.png");
  for (const v of ["brazos", "fiel", "platillo", "cero"]) { await vista(v); await foto(`cel-vista-${v}.png`); }
  await abrir(1280, 720, false);
  await foto("pc-inicio.png");
}

// ---------------------------------------------------------------- toques reales en el 3D (cel)
if (va("toques")) {
  await cel();
  const enPantalla = (c) => B(`pantallaControl("${c}")`);
  const cam = () => evalua("JSON.stringify(__balanza.cam())");
  async function probar3d(nombre, control, dx, dy, campo, vistaN, extra = () => true) {
    await vista(vistaN);
    const p = await enPantalla(control), antes = await E(campo), cam0 = await cam();
    const bajo = await B(`nodoEn(${p.x}, ${p.y})`);
    await arrastrar(p.x, p.y, dx, dy);
    const despues = await E(campo), cam1 = await cam();
    anota(`3D: ${nombre}`, antes !== despues && cam0 === cam1 && (await extra(despues)), { antes, despues, bajo, camara_quieta: cam0 === cam1 });
  }
  await probar3d("arrastrar la pesa de 100 g (cae en una muesca)", "mover_100", 110, 0, "jinete_100", "brazos", (v) => v % 10 === 0 && v > 0);
  await probar3d("arrastrar la pesa de 500 g (cae en una muesca)", "mover_500", 150, 0, "jinete_500", "brazos", (v) => v % 100 === 0 && v > 0);
  await probar3d("arrastrar la pesa de 10 g (libre)", "mover_10", 77, 0, "jinete_10", "brazos", (v) => v > 0 && v < 10);
  await foto("cel-pesas-movidas.png");
  // 13 dic (kit/gestos.js): la perilla de cero se gira (el dedo da vuelta alrededor de ella); un arrastre recto casi no la mueve
  await vista("cero");
  { const c = await enPantalla("girar_cero"), cam0 = await cam();
    await puntero("abajo", c.x, c.y + 4); await w(50);
    for (let k = 1; k <= 4; k++) { await puntero("mover", c.x, c.y + 9 * k); await w(28); }
    for (let k = 1; k <= 18; k++) { const a = (90 + 360 * k / 18) * Math.PI / 180; await puntero("mover", c.x + 36 * Math.cos(a), c.y + 36 * Math.sin(a)); await w(28); }
    await puntero("arriba", c.x, c.y + 36); await w(500);
    const v = await E("cero");
    anota("3D: girar la perilla de cero una vuelta con el dedo la mueve ≈ 0.3 g", Math.abs(Math.abs(v) - 0.3) < 0.06 && cam0 === (await cam()), { cero: v }); }
  await pesas(0, 0, 0); await pon({ cero: 0 });
  // modo fino: cerca de una muesca la pesa avanza lento y sale la lupa sobre la escala
  await vista("brazos");
  { const p = await enPantalla("mover_100"), ex = await B('pantallaControl("mover_100")');
    await puntero("abajo", p.x, p.y); await w(50);
    for (let k = 1; k <= 3; k++) { await puntero("mover", p.x + 3 * k, p.y); await w(40); }
    let f = await B("finos()"); for (let t = 0; t < 10 && !f.mover_100.visible; t++) { await w(100); f = await B("finos()"); }   // sale en el siguiente cuadro
    anota("modo fino: al arrastrar una pesa cerca de su muesca sale la lupa", f.mover_100.visible && f.mover_100.cerca, { f, ex });
    await puntero("arriba", p.x + 9, p.y); await w(400);
    anota("modo fino: al soltar, la lupa se va", !(await B("finos()")).mover_100.visible); }
  await pesas(0, 0, 0);
  await vista("completa"); await w(300);
  anota("«Ver todo»: la balanza y las muestras caben, sin piezas cortadas (CAM.verTodo)", (await B("cortadas()")).length === 0, { cortadas: await B("cortadas()") });
  // muestras: arrastrar al platillo, quitar con un toque, vidrio de reloj
  await vista("completa");
  {
    const m = await B('pantallaMuestra("piedra")'), cam0 = await cam();
    const llego = await llevarA("piedra", undefined, { soltar: false });
    anota("Maitl: al levantar el dedo la piedra sigue en la mano, sobre el platillo", llego && (await B("agarre()")).mano?.zona === "platillo" && (await E("muestra")) === "ninguna", { mano: (await B("agarre()")).mano });
    await foto("cel-piedra-en-la-mano.png");
    await B("soltar()"); await w(700);
    anota("3D: arrastrar la piedra al platillo", (await E("muestra")) === "piedra" && cam0 === (await cam()), { muestra: await E("muestra"), bajo: await B(`nodoEn(${m.x}, ${m.y})`) });
    await quieto();
    anota("con la piedra el fiel sube al tope", Math.abs((await E("ang")) - 1.3) < 0.01, { ang: await E("ang") });
    await foto("cel-piedra-en-el-platillo.png");
    const p2 = await B('pantallaMuestra("piedra")');
    await toque(p2.x, p2.y);
    anota("realismo «quitar»: un toque a la piedra la toma (y avisa a dónde se arrastra)", (await B("agarre()")).mano?.id === "piedra" && (await E("muestra")) === "ninguna" && /Arrástrala/.test(await aviso()), { aviso: await aviso() });
    await B("soltar()"); await w(700); anota("soltarla sobre el platillo la vuelve a poner", (await E("muestra")) === "piedra");
    await llevarA("piedra", EN_MESA, { soltar: false });
    if (MOVIL) {                                     // decisión 2: un dedo la mueve, dos dedos mueven la cámara sin soltarla
      const l = JSON.parse(await evalua("JSON.stringify(document.getElementById('lienzo').getBoundingClientRect())")), x = l.x + l.width / 2, y = l.y + l.height * 0.4, c0 = await cam(), o0 = (await B("agarre()")).objetos.find((q) => q.id === "piedra");
      const dos = (tipo, k) => cdp("Input.dispatchTouchEvent", { type: tipo, touchPoints: k < 0 ? [] : [{ x: x - 40 - k, y, id: 1 }, { x: x + 40 + k, y: y + 10, id: 2 }] });
      await dos("touchStart", 0); for (let k = 5; k <= 50; k += 5) { await dos("touchMove", k); await w(30); } await dos("touchEnd", -1); await w(500);
      const a = await B("agarre()"), o1 = a.objetos.find((q) => q.id === "piedra");
      anota("decisión 2: con la piedra en la mano, dos dedos mueven la cámara y no la sueltan", c0 !== (await cam()) && a.mano?.id === "piedra" && Math.hypot(o1.x - o0.x, o1.z - o0.z) < 0.01, { movio: +Math.hypot(o1.x - o0.x, o1.z - o0.z).toFixed(4) });
    }
    await B("soltar()"); await w(700); await vista("completa");
    { const o = (await B("agarre()")).objetos.find((q) => q.id === "piedra"); anota("decisión 1: lo que se suelta en la mesa se queda donde cae", Math.hypot(o.x - EN_MESA[0], o.z - EN_MESA[1]) < 0.02 && o.sobre === "mesa", o);
      const c0 = await cam(); await llevarA("piedra", [0.1, 0.37]); const q = (await B("agarre()")).objetos.find((x) => x.id === "piedra"); anota("decisión 1: si se sale de la mesa, regresa a su lugar", Math.hypot(q.x, q.z - 0.2) < 0.13 && q.sobre === "mesa", { q, cam: c0 === (await cam()) }); }
    anota("realismo «quitar»: arrastrar la piedra fuera del platillo la deja en la mesa (y el platillo queda con polvo)", (await E("muestra")) === "ninguna" && (await E("platillo_limpio")) === false);
    await vista("platillo");
    const pp = await enPantalla("poner_muestra");
    await foto("cel-platillo-con-polvo.png");
    await toque(pp.x, pp.y); await w(300);
    anota("realismo «limpiar»: un toque al platillo no lo limpia (avisa que se frota)", (await E("platillo_limpio")) === false && /Frota/.test(await aviso()), { aviso: await aviso() });
    const camF = await cam();
    await frotar(pp.x, pp.y);
    anota("3D: frotar el platillo de ida y vuelta con el paño lo limpia (y no gira la cámara)", (await E("platillo_limpio")) === true && camF === (await cam()), { bajo: await B(`nodoEn(${pp.x}, ${pp.y})`), pasadas: await B("pasadas()") });
    await vista("completa");
    const v = await B('pantallaMuestra("vidrio_reloj")');
    const bajo = await B(`nodoEn(${v.x}, ${v.y})`);
    await toque(v.x, v.y);
    anota("realismo «poner»: un toque al vidrio de reloj lo toma, no lo pone (avisa a dónde se lleva)", (await E("recipiente")) === false && /Llévala/.test(await aviso()), { aviso: await aviso() });
    await B("soltar()"); await w(500);
    await llevarA("vidrio_reloj");
    anota("3D: llevar el vidrio de reloj al platillo lo pone (18.4 g)", (await E("recipiente")) === true && Math.abs((await S("carga")) - 18.4) < 1e-6, { bajo, v, recipiente: await E("recipiente"), carga: await S("carga"), aviso: await aviso() });
    await evalua("__balanza.ponerRecipiente(false)");
    anota("Maitl: nada encimado, flotando ni teletransportado", (await B("maitl()")).revisar.length === 0, { quejas: (await B("maitl()")).revisar });
  }
  // arrastrar fuera de un control sí gira la cámara
  {
    await vista("completa");
    const cam0 = await cam();
    const lib = await evalua("(() => { for (let y = 330; y < 520; y += 20) for (let x = 30; x < 380; x += 20) { const el = document.elementFromPoint(x, y); if (el?.tagName === 'CANVAS' && !__balanza.nodoEn(x, y)) return [x, y]; } return null; })()");
    await arrastrar(lib[0], lib[1], 120, 0); await w(600);
    anota("arrastrar fuera de los controles gira la cámara", cam0 !== (await cam()), { lib });
  }
}

// ---------------------------------------------------------------- el fiel
if (va("fisica")) {
  await cel(); await vista("fiel");
  await evalua('__balanza.ponerMuestra("moneda_10")'); await w(250);
  anota("al poner la moneda el fiel se mueve (no está quieto)", (await E("fiel_quieto")) === false);
  await pesas(0, 10, 0.3);
  const t0 = Date.now(), paro = await quieto(8000);
  anota("se detiene solo en menos de 4 s", paro && Date.now() - t0 < 4000, { ms: Date.now() - t0 });
  anota("moneda de $10 (10.329 g) con 10 + 0.3: fiel en cero", (await S("en_cero")) && Math.abs(await E("ang")) < 0.05, { ang: await E("ang"), deseq: await S("desequilibrio") });
  await foto("cel-fiel-en-cero.png");
  await pesas(0, 20, 0.3); await quieto();
  anota("una muesca de más: el fiel cae al tope de abajo", Math.abs((await E("ang")) + 1.3) < 0.01 && (await errores("se_paso")) === 0, { ang: await E("ang") });
  await foto("cel-fiel-abajo.png");
  await pesas(0, 10, 0.2); await quieto();
  anota("0.1 g de menos: el fiel queda un poco arriba, fuera de la raya", (await E("ang")) > 0.05 && !(await S("en_cero")), { ang: await E("ang") });
}

// ---------------------------------------------------------------- errores con consecuencia
if (va("errores")) {
  await cel(); await vista("completa");
  await pon({ cero: 0.5 }); await evalua('__balanza.ponerMuestra("moneda_5")'); await w(400);
  anota("error «sin_cero»: poner la muestra con el cero corrido", (await errores("sin_cero")) === 1 && /cero/.test(await aviso()), { aviso: await aviso() });
  await foto("cel-error-sin-cero.png");
  await evalua("__balanza.quitarMuestra()"); await pon({ cero: 0, platillo_limpio: true });
  await evalua('__balanza.ponerMuestra("sal")'); await w(500);
  anota("error «directo_al_platillo»: la sal se riega y mancha", (await errores("directo_al_platillo")) === 1 && (await E("platillo_limpio")) === false && (await E("mancha_fuerte")) === true);
  await vista("platillo"); await foto("cel-error-sal-regada.png");
  await evalua("__balanza.quitarMuestra()"); await evalua("__balanza.limpiarPlatillo()"); await w(900);
  await evalua("__balanza.ponerRecipiente(true)"); await evalua('__balanza.ponerMuestra("sal")'); await w(500);
  anota("sal en el vidrio de reloj: sin error y pesa 10 + 18.4 g", (await errores("directo_al_platillo")) === 1 && Math.abs((await S("carga")) - 28.4) < 1e-6);
  await foto("cel-sal-en-vidrio.png");
  await evalua("__balanza.quitarMuestra()"); await evalua("__balanza.ponerRecipiente(false)");
  await vista("completa");
  await evalua('__balanza.ponerMuestra("crisol_caliente")'); await pesas(0, 30, 2.5); await w(3000);
  anota("error «caliente»: el fiel tiembla y no se detiene", (await errores("caliente")) === 1 && (await E("fiel_quieto")) === false);
  await evalua("__balanza.quitarMuestra()"); await pesas(0, 0, 0);
  await evalua('__balanza.ponerMuestra("botella_1l")'); await pesas(500, 100, 10); await quieto();
  anota("error «sobrecarga»: con las tres pesas al máximo el fiel sigue arriba", (await errores("sobrecarga")) === 1 && Math.abs((await E("ang")) - 1.3) < 0.01);
  await foto("cel-error-sobrecarga.png");
  await evalua("__balanza.quitarMuestra()"); await pesas(0, 0, 0);
  // responder con el fiel moviéndose
  await evalua('__balanza.ponerMuestra("moneda_10")'); await pesas(0, 10, 0.3);
  const acepto = await evalua("__balanza.responder('10.3')");
  anota("error «leer_moviendose»: no acepta la respuesta con el fiel oscilando", acepto === false && (await errores("leer_moviendose")) === 1);
  await quieto();
  { const e0 = await errores("paralaje"), r = await evalua("__balanza.responder('10.3')"), nota = await evalua("document.getElementById('respuesta-nota').textContent");
    anota("error «paralaje»: con el fiel quieto pero visto desde arriba no acepta la respuesta", r === false && (await errores("paralaje")) === e0 + 1 && /altura/.test(nota), { r, e0, e: await errores("paralaje"), nota, altura: await S("a_la_altura") }); }
  await aAltura();
  anota("con el fiel quieto y los ojos a su altura sí la acepta", (await evalua("__balanza.responder('10,3')")) === true && /Bien/.test(await aviso()), { aviso: await aviso() });
  { const cuenta = async () => [await errores("paralaje"), await errores("leer_moviendose")].join(), antes = await cuenta();
    await evalua("__balanza.ponerCam([0.2, 0.6, 0.6], [0.203, 0.108, 0.02])"); await pon({}); await w(500); const alta = !(await S("a_la_altura")), alSubir = await cuenta();
    await aAltura(); await pon({ recargado: true }); await w(500); await pon({ recargado: false }); await w(300);
    anota("después de contestar bien, subir la vista o recargarse no cuenta como error de lectura", alta && alSubir === antes && (await cuenta()) === antes, { antes, alSubir, luego: await cuenta() }); await quieto(); }
  await evalua("__balanza.quitarMuestra()"); await pesas(0, 0, 0); await evalua("__balanza.limpiarPlatillo()"); await w(800);
  // pesa fuera de su muesca (sin encaje automático, como en los retos)
  await pon({ encaje: false }); await evalua('__balanza.moverPesa("mover_100", 34, true)'); await w(400);
  anota("error «entre_muescas»: sin encaje, la pesa se queda chueca en 34 g", (await errores("entre_muescas")) === 1 && (await E("jinete_100")) === 34);
  await vista("brazos"); await foto("cel-error-entre-muescas.png");
  await evalua('__balanza.moverPesa("mover_100", 31, true)'); await w(300);
  anota("cerca de la muesca sí cae (31 → 30 g)", (await E("jinete_100")) === 30);
  await pon({ encaje: true }); await pesas(0, 0, 0);
  // cargarla: de la base va a su lugar; del platillo se ladea
  await vista("completa");
  const base = await B('pantallaControl("cargar")');
  // 17 dic (Gato, M10): un toque en la base ya no la guarda (es fácil tocarla sin querer); se guarda arrastrándola
  await toque(base.x, base.y); await w(900);
  anota("3D: un toque en la base no la guarda (avisa que se arrastra)", (await E("cargada")) === "en_mesa" && /arrástrala/.test(await aviso()), { bajo: await B(`nodoEn(${base.x}, ${base.y})`), cargada: await E("cargada") });
  { const l = await B("pantallaLugar()"); await arrastrar(base.x, base.y, (l.x - base.x) * 0.4, (l.y - base.y) * 0.4, 8); await w(900); }
  anota("3D: soltarla a medio camino la regresa a la mesa", (await E("cargada")) === "en_mesa", { cargada: await E("cargada"), lugar: await E("lugar") });
  { const b = await B('pantallaControl("cargar")'), l = await B("pantallaLugar()"); await arrastrar(b.x, b.y, l.x - b.x, l.y - b.y, 16); await w(1200); }
  anota("3D: arrastrar la base (vacía y en ceros) hasta su lugar la guarda", (await E("cargada")) === "guardada", { cargada: await E("cargada"), lugar: await E("lugar") });
  await foto("cel-guardada.png");
  const pl = await B("pantallaPlatillo()");
  await toque(pl.x, pl.y); await w(500);
  await foto("cel-error-mal-cargada.png");
  await w(1800);
  anota("error «mal_cargada»: del platillo se ladea, las pesas se corren y el cero se mueve", (await errores("mal_cargada")) === 1 && (await E("cero")) !== 0 && (await E("jinete_10")) > 0 && (await E("cargada")) === "guardada", { cero: await E("cero") });
  const b2 = await B('pantallaControl("cargar")');
  await toque(b2.x, b2.y); await w(600);
  anota("realismo «mesa»: un toque a la base guardada no la lleva (avisa que se arrastra)", (await E("cargada")) === "guardada" && /arrástrala/.test(await aviso()), { cargada: await E("cargada"), aviso: await aviso() });
  { const m = await B("pantallaMesa()"); await arrastrar(b2.x, b2.y, (m.x - b2.x) * 0.3, (m.y - b2.y) * 0.3, 8); await w(900); }
  anota("realismo «mesa»: soltarla a medio camino la regresa a su lugar", (await E("cargada")) === "guardada", { cargada: await E("cargada") });
  { const b = await B('pantallaControl("cargar")'), m = await B("pantallaMesa()"); await arrastrar(b.x, b.y, m.x - b.x, m.y - b.y, 16); }
  anota("3D: llevarla de la base (despacio) la deja en la mesa, sin brinco del fiel", (await E("cargada")) === "en_mesa" && !/despacio/.test(await aviso()), { bajo: await B(`nodoEn(${b2.x}, ${b2.y})`), cargada: await E("cargada"), aviso: await aviso() });
  await pon({ cargada: "guardada", lugar: 1 }); await vista("guardada"); await quieto();
  { const b = await B('pantallaControl("cargar")'), m = await B("pantallaMesa()"), v0 = Math.abs(await E("vel"));
    const t0 = Date.now() / 1000, ev = (tipo, k, ms) => cdp("Input.dispatchTouchEvent", { type: tipo, timestamp: t0 + ms / 1000, touchPoints: tipo === "touchEnd" ? [] : [{ x: b.x + (m.x - b.x) * k, y: b.y + (m.y - b.y) * k }] });
    await ev("touchStart", 0, 0); await w(60); await ev("touchMove", 0.1, 60); await ev("touchMove", 0.5, 85); await ev("touchMove", 1, 110); await ev("touchEnd", 1, 115); await w(700);   // con la hora del dedo: el Chrome de pruebas reparte los eventos más lento que un dedo   // de un jalón, sin pausas
    anota("realismo «mesa»: bajarla de golpe la deja en la mesa pero el fiel brinca y avisa", (await E("cargada")) === "en_mesa" && /despacio/.test(await aviso()), { cargada: await E("cargada"), aviso: await aviso(), v0, bajada: await B("bajada()"), d: Math.hypot(m.x - b.x, m.y - b.y) }); }
}

// ---------------------------------------------------------------- Guíame con el archivo de datos
// Blindaje (8 dic): Guíame se recorre dos veces. Primero en un cel de 390 × 844 con devicePixelRatio 3, y tras cada paso
// se revisa (kit-instrumentos/fuentes/blindaje.mjs) que la vista 3D no quedó vacía, que la lectura de cerca no quedó en
// negro (captura de pantalla) y que no salió ningún aviso de error; luego, como siempre, en 412 × 915.
const anotaG = anota, fotoG = foto;
// 10 dic: los tres anchos (360, 390 y 412) con DPR 3 y el revisor en los tres; las fotos sin prefijo son las de 412.
if (va("guia")) for (const [AN, AL, CEL] of [[360, 800, true], [390, 844, true], [412, 915, true], ...MAS].filter(([a]) => !process.env.ANCHO || process.env.ANCHO.split(",").includes(String(a)))) {
  const R = crearRevisor({ cdp, evalua, gancho: "__balanza" });
  const anota = (t, ok, x) => anotaG(`${t} [${AN} × ${AL} @3]`, ok, x), foto = AN === 412 ? fotoG : (a) => fotoG(a.replace(/^cel-/, `cel${AN}-`));
  await abrir(AN, AL, CEL, undefined, CEL ? 3 : 1);
  await evalua("__balanza.abrirGuia(true)"); await w(1200);
  const paso = () => B("guia()");
  anota("Guíame arranca con la balanza guardada y desajustada", (await E("cargada")) === "guardada" && (await E("cero")) === 0.4 && (await S("lectura")) === 23.5 && (await paso()).id === "cargar", await paso());
  await foto("cel-guiame-1.png");
  let ids = [];                                    // un paso que ya se cumple se marca solo: llegar a uno posterior también cuenta
  const pasado = (p, id) => p.id === id || p.id === null || ids.indexOf(p.id) > ids.indexOf(id);
  const esperar = async (idSig, ms = 4000) => { let p = await paso(); for (let t = 0; t < ms && !pasado(p, idSig); t += 100) { await w(100); p = await paso(); } return pasado(p, idSig); };
  // 10 dic (estándar §3): en cada paso, la cámara ya está en la pieza que hay que tocar (sin llamar irA) y la flecha encima
  const vistaOk = [];
  const revisarVista = async (n) => {
    if (n === "p10") { const c = await deCerca("mover_10"); vistaOk.push(c.ok); if (!c.ok) anota("Guíame: en el paso «p10» la pesa roja se abre de cerca, con su flecha", false, c); return; }
    for (let t = 0; t < 40 && (await B("viajando()")); t++) await w(100);
    await w(300);
    const v = await B("aLaVista()");
    if (!v) return;
    const ok = v.dentro && v.tocable && v.libre && v.flecha === true;
    vistaOk.push(ok);
    if (!ok) anota(`Guíame: en el paso «${n}» se ve la pieza que hay que tocar y la flecha está sobre ella`, false, v);
  };
  const acciones = [
    ["cargar", "mesa", async () => { const b = await B('pantallaControl("cargar")'), m = await B("pantallaMesa()"); await arrastrar(b.x, b.y, m.x - b.x, m.y - b.y, 16); }],   // llevarla de la base (14 dic)
    ["mesa", "limpio", () => w(2200)],
    ["limpio", "ceros", async () => { const p = await B('pantallaControl("poner_muestra")'); await frotar(p.x, p.y); await foto("cel-guiame-pano.png"); }],
    ["ceros", "ajustar", () => pesas(0, 0, 0)],
    ["ajustar", "poner", () => pon({ cero: 0 })],
    ["poner", "p100", () => llevarA("piedra")],   // con el dedo, de la mesa al platillo   // «p500» se marca solo: la piedra pesa menos de 100 g
    ["p100", "p10", () => pesas(0, 80, 0)],
    ["p10", "altura", () => pesas(0, 80, 6.4)],
    ["altura", "cerca", async () => { await quieto(); const ok = await agacharse(); await foto("cel-guiame-altura.png"); if (!ok) anota("Guíame «altura»: arrastrar hacia arriba en un espacio vacío baja la vista a la altura del fiel", false, { cam: await B("cam()") }); }],
    ["cerca", "leer", async () => { await quieto(); const p = await B('pantallaControl("balanza_brazo")'); await toque(p.x, p.y); await w(600); }],   // con el dedo, en los brazos
    ["leer", "quitar", async () => { await evalua("[...document.querySelectorAll('#paso-acciones button')][0].click()"); await w(300); await foto("cel-guiame-respuesta.png"); await evalua("document.getElementById('respuesta-valor').value = '86.4'; document.getElementById('respuesta-ok').click()"); await w(400); await evalua("__balanza.cerrarOcular()"); await w(600); }],
    ["quitar", "guardar", () => llevarA("piedra", EN_MESA)],   // con el dedo, del platillo a la mesa
    ["guardar", "limpiar", () => pesas(0, 0, 0)],
    ["limpiar", "guardarla", () => evalua("__balanza.limpiarPlatillo()")],
    ["guardarla", null, async () => { await w(900); const b = await B('pantallaControl("cargar")'), l = await B("pantallaLugar()"); await arrastrar(b.x, b.y, l.x - b.x, l.y - b.y, 16); console.log("   guardarla:", JSON.stringify({ b, l, bajo: await B(`nodoEn(${b.x}, ${b.y})`), m: await B("pantallaMesa()"), lugar: await E("lugar"), aviso: await aviso() })); await w(1500); }],
  ];
  let todo = true; const tapados = [];
  ids = acciones.map(([de]) => de);
  for (const [de, a, f] of acciones) {
    const antes = await paso();
    if (antes.id !== de && pasado(antes, de)) continue;
    if (antes.id !== de) { todo = false; anota(`Guíame: debía estar en «${de}»`, false, antes); break; }
    if (de === "ajustar") anota("Guíame resalta el control del paso (perilla de cero)", antes.control === "girar_cero", antes);
    if (de === "p10") { await w(600); anota("«en_cero» no se cumple antes de equilibrar", (await paso()).id === "p10"); await foto("cel-guiame-p10.png"); }
    if (R && de === "leer") { await w(900); await R.revisar("paso «leer», lectura de cerca"); await foto("cel-guiame-lectura.png"); }
    if (de !== "mesa" && de !== "altura") await revisarVista(de);   // «altura» no se toca: se mira
    if (process.env.FOTOS) await foto(`cel-g-${String(ids.indexOf(de) + 1).padStart(2, "0")}-${de}.png`);      // FOTOS=1: una captura por paso
    await f(); await w(300);
    if (await evalua("(() => { const a = document.getElementById('aviso'), p = document.getElementById('paso-texto'); if (a.hidden || !p.getClientRects().length) return false; const x = a.getBoundingClientRect(), y = p.getBoundingClientRect(); return x.top < y.bottom && x.bottom > y.top; })()")) tapados.push(de);
    let ok = a ? await esperar(a, 7000) : (await paso()).paso === (await paso()).de;
    for (let t = 0; !a && !ok && t < 40; t++) { await w(100); const p = await paso(); ok = p.paso === p.de; }   // el último paso: con la PC cargada la animación tarda
    if (R) await R.revisar(`paso «${de}»`);
    if (!ok) { todo = false; anota(`Guíame: paso «${de}»`, false, await paso()); break; }
  }
  anota("Guíame completa con el archivo de datos (16 de 16)", todo && (await paso()).paso === 16, await paso());
  anota("pasos contados en la evidencia", (await B("sesion()")).pasos === 16, { pasos: (await B("sesion()")).pasos });
  anota("Guíame: en cada paso se ve lo que hay que tocar y la flecha está encima", vistaOk.length >= 10 && vistaOk.every(Boolean), { revisados: vistaOk.length });
  anota("Guíame: ningún aviso tapa la instrucción del paso", !tapados.length, { tapados });
  await foto("cel-guiame-listo.png");
  if (R) { const r = R.resumen(); anotaG(`blindaje ${AN} × ${AL} @3: en todo el Guíame nada queda en negro ni vacío y no sale ningún aviso de error`, r.fallas.length === 0 && r.vistas >= 11 && r.campos >= 1, r); await evalua("localStorage.clear()"); }
}

// la pesa se ve de cerca (se abrió sola) y su flecha cae sobre ella, sin mano ni panel encima
async function deCerca(c) {
  for (let t = 0; t < 40 && !(await B("flecha()")); t++) await w(100);
  const f = await B("flecha()"), mano = await B("mano()");
  const libre = f && await evalua(`document.elementFromPoint(${f.x}, ${f.y})?.id === "campo"`);
  return { ok: !!f && f.c === c && libre && !mano.visible, f, libre, mano: mano.visible };
}

// ---------------------------------------------------------------- 24 dic: el misterio, la práctica de las monedas y el cuaderno
if (va("monedas")) {
  const TLA = pruebaTlamatini({ evalua, gancho: "__balanza", anota, foto: (n) => foto(`cel-${n}.png`) });
  const paso = () => B("guia()"), hasta = async (id, ms = 9000) => { for (let t = 0; t < ms; t += 100) { if ((await paso()).id === id) return true; await w(100); } return false; };
  await cdp("Page.navigate", { url: "about:blank" }); await cdp("Storage.clearDataForOrigin", { origin: `http://localhost:${PUERTO}`, storageTypes: "indexeddb" });   // «guia» ya guardó la primera masa, y un descubrimiento se guarda una sola vez
  await abrir(360, 800, true, "?bienvenida=0", 3);      // sin «captura»: después de «Empezar» sale el misterio
  await evalua("document.getElementById('empezar').click()");
  await TLA.misterio("misterio");
  await evalua("__balanza.cuaderno().paginas().then(() => true)");      // que el cuaderno acabe de crear su base: al irse a medias, la página siguiente no podía abrirla
  await cel();
  await evalua("__balanza.elegirPractica('monedas'); __balanza.abrirGuia(true); true"); await w(1200);
  await TLA.predice("diez_pesos", 0);
  await hasta("moneda_10"); await llevarA("moneda_10"); await w(900);
  // 26 dic (Gato se atoró aquí): se juega solo con lo que dice la pantalla: el texto, la flecha, la pista y hacia dónde está el fiel
  const texto = () => evalua("[...document.querySelectorAll('#paso-texto, #o-pista-guia')].find((e) => e.getClientRects().length)?.textContent || ''");
  const pista = () => evalua("[...document.querySelectorAll('#paso-nota, #o-pista-nota')].filter((e) => e.getClientRects().length).map((e) => e.textContent).join('')");
  const grande = async (id) => {                    // la pesa que señala la flecha, hacia donde dice el texto
    for (let k = 0; k < 14 && (await paso()).id === id; k++) {
      const t = await texto(), lado = /izquierda/.test(t) ? -1 : /derecha/.test(t) ? 1 : 0, v = await B("aLaVista()"), p = await B(`pantallaControl("${(await paso()).control}")`);
      if (!lado || !v?.flecha || !v.libre) return { ok: false, t, v };
      await arrastrar(p.x, p.y, lado * 24, 0);
    }
    return { ok: (await paso()).id !== id, texto: await texto(), j: [await E("jinete_500"), await E("jinete_100")] };
  };
  const roja = async (id) => {                      // de cerca: mira si el fiel está arriba o abajo y mueve; al cambiar de lado, la mitad
    const c = await deCerca("mover_10"); if (!c.ok) return c;
    let px = 40, antes = 0, k = 0;
    for (; k < 40 && (await paso()).id === id; k++) {
      const f = await B("flecha()"), d = Math.sign(await S("desequilibrio")); if (!f) break;
      if (antes && d !== antes) px = Math.max(8, px / 2); antes = d;
      const enLupa = f.y > (await evalua("(() => { const r = document.getElementById('campo').getBoundingClientRect(); return r.top + r.height * 0.6; })()"));
      await arrastrar(f.x, f.y + (enLupa ? 16 : -14), d * px, 0); await quieto(2500);
    }
    return { ok: (await paso()).id !== id, movidas: k, j: await E("jinete_10") };
  };
  let r;
  anota("monedas: con la moneda puesta sigue la pesa grande, y ahí se explica qué es el fiel", (await paso()).id === "grande_10" && (await paso()).control === "mover_100" && /aguja que marca el equilibrio/.test(await texto()), { t: await texto() });
  await w(1000); await foto("cel-monedas-grande.png");
  { const b = await B('pantallaControl("cargar")'); await toque(b.x, b.y); anota("monedas: tocar la base a medio pesar no habla de guardarla", !/guardarla/.test(await aviso()), { a: await aviso(), b, en: await B(`nodoEn(${b.x}, ${b.y})`) }); if ((await E("modo")) !== "normal") await evalua("__balanza.cerrarOcular()"); await w(700); }
  await w(10500); anota("monedas: a los 10 s sin avanzar, la pista dice qué pesa y hacia dónde", /pesa de 100 g hacia la derecha/.test(await pista()), { p: await pista() }); await foto("cel-monedas-pista.png");
  r = await grande("grande_10"); anota("monedas: siguiendo la pantalla, la pesa grande queda en 10", r.ok && (await E("jinete_100")) === 10, r);
  r = await deCerca("mover_10"); anota("monedas: la pesa roja se abre sola de cerca, con su flecha y sin mano encima", r.ok && /Ya casi: ahora mueve la pesa roja, poquito a poco/.test(await texto()), { ...r, t: await texto() }); await foto("cel-monedas-roja.png");
  await w(10500); anota("monedas: también con la roja, la pista a los 10 s", /pesa roja un poquito hacia la derecha/.test(await pista()), { p: await pista() }); await foto("cel-monedas-roja-pista.png");
  r = await roja("chica_10"); await foto("cel-monedas-equilibrio.png");
  anota("monedas: siguiendo la pantalla, la de $10 se equilibra con 10 y 0.3", r.ok && (await E("jinete_100")) === 10 && Math.abs((await E("jinete_10")) - 0.33) <= 0.051 && (await paso()).id === "moneda_1", { ...r, p: await paso() });
  await llevarA("moneda_10", EN_MESA); await llevarA("moneda_1"); await w(900);
  r = await grande("grande_1"); anota("monedas: con la de $1 la pesa grande regresa a su cero", r.ok && (await E("jinete_100")) === 0, r);
  r = await roja("chica_1"); anota("monedas: siguiendo la pantalla, la de $1 se equilibra cerca de 3.9", r.ok && Math.abs((await E("jinete_10")) - 3.95) <= 0.051, r); await enBalanza();
  { const v = await evalua("JSON.stringify([...document.querySelectorAll('#paso-acciones button')].map((b) => [b.textContent, Math.round(b.getBoundingClientRect().height)]))"); anota("monedas: al equilibrar la de $1 la lectura se cierra y se ven «Seguir» y «Guardar en mi cuaderno»", (await E("modo")) === "normal" && JSON.parse(v).length === 2 && JSON.parse(v).every((b) => b[1] >= 40), { modo: await E("modo"), v }); } await foto("cel-monedas-compara.png");
  { await w(2500); const v = await evalua("(() => { const el = document.getElementById('lienzo'), r = el.getBoundingClientRect(), t = document.getElementById('pasos').getBoundingClientRect(), p = [[-0.03, 0.1066, 0.0176], [0.2065, 0.108, 0.0275]].map((x) => __balanza.pantallaDe(x)); return JSON.stringify({ ok: p.every((q) => q.x > r.left && q.x < r.right && q.y > t.bottom), p, tarjeta: Math.round(t.bottom), marco: __balanza.cam() }); })()").then(JSON.parse); anota("monedas: con la comparación abierta los brazos y el fiel quedan completos debajo de la tarjeta", v.ok, v); await foto("cel-monedas-compara-quieta.png"); }
  await TLA.compara("diez_pesos", 1, { guardar: true });
  await hasta("quitar"); await llevarA("moneda_1", EN_MESA); await hasta("guardar"); await pesas(0, 0, 0);
  let fin = false; for (let t = 0; t < 40 && !fin; t++) { const p = await paso(); fin = p.paso === p.de; await w(100); }
  anota("práctica «Pesar dos monedas» completa con Guíame (10 de 10)", fin, await paso());
  // el descubrimiento: la primera masa bien leída queda en el cuaderno
  await evalua("__balanza.abrirGuia(false)"); await evalua('__balanza.ponerMuestra("piedra")'); await pesas(0, 80, 6.4); await quieto(); await aAltura();
  const n0 = await evalua("__balanza.cuaderno().paginas().then((x) => x.length)");
  await evalua("__balanza.responder('86.4')"); await w(1500);
  anota("Amatl: la primera masa bien leída queda en el cuaderno", (await evalua("__balanza.cuaderno().paginas().then((x) => x.length)")) === n0 + 1);
  await foto("cel-primera-masa.png");
}

// ---------------------------------------------------------------- lectura de cerca y controles alternativos (kit)
if (va("lectura")) {
  await cel();
  await evalua('__balanza.ponerMuestra("moneda_5")'); await pesas(0, 0, 7.1);
  await evalua("__balanza.abrirOcular()"); await quieto(); await w(400);
  await foto("cel-lectura.png");
  anota("la lectura de cerca no tiene botones sueltos: − / +, perillas y «Pesas a cero» en «Controles alternativos»", await evalua("!!document.querySelector('#alternativos .b-pasos') && !!document.querySelector('#alternativos #consola') && !!document.querySelector('#alternativos #o-limpiar') && !document.getElementById('alternativos').open"));
  await evalua("document.getElementById('alternativos').open = true"); await w(300);
  await foto("cel-lectura-alternativos.png");
  anota("controles alternativos: «Pesas a cero» y «Pasar el paño» caben enteros en el panel", await evalua("(() => { const p = document.querySelector('#alternativos .mandos').getBoundingClientRect(); return ['o-limpiar', 'o-pano'].every((i) => { const b = document.getElementById(i).getBoundingClientRect(); return b.height > 0 && b.top >= p.top && b.bottom <= p.bottom; }); })()"));
  anota("controles alternativos: la pesa de 10 g se lee en décimas, como la balanza", await evalua("/^\\d+\\.\\d g$/.test(document.querySelector('#consola .perilla-valor').textContent.trim())"));
  async function perilla(c, dy, campo) {
    const q = JSON.parse(await evalua(`JSON.stringify((() => { const r = document.querySelector('#consola [data-control="${c}"] svg').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })())`));
    const antes = await E(campo);
    await arrastrar(q.x, q.y, 0, dy);
    anota(`perilla del kit: ${c}`, antes !== (await E(campo)), { antes, despues: await E(campo) });
  }
  await perilla("mover_10", -50, "jinete_10");
  await perilla("girar_cero", -40, "cero");
  await pon({ cero: 0 });
  await evalua("document.querySelector('.b-paso[data-control=mover_100] button[data-d=\"1\"]').click()"); await w(200);
  anota("botón + de la pesa de 100 g: una muesca", (await E("jinete_100")) === 10);
  await evalua("document.querySelector('.b-paso[data-control=mover_100] button[data-d=\"-1\"]').click()");
  await evalua("document.querySelector('#consola [data-control=mover_10]').dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))"); await w(200);
  const j0 = await E("jinete_10");
  await evalua("document.querySelector('#consola [data-control=mover_10]').dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }))"); await w(200);
  anota("teclado en la perilla de la pesa de 10 g", (await E("jinete_10")) > j0, { antes: j0, despues: await E("jinete_10") });
  {
    await pesas(0, 0, 3);
    const r = JSON.parse(await evalua("JSON.stringify(document.getElementById('campo').getBoundingClientRect())"));
    const y100 = r.y + r.height * 0.1, x = r.x + r.width * 0.09;
    await arrastrar(x, y100, r.width * 0.71 * 0.4, 0);
    anota("arrastrar la pesa de 100 g en el dibujo", (await E("jinete_100")) === 40, { j: await E("jinete_100") });
    const antes = await E("jinete_10");
    await arrastrar(r.x + r.width / 2, r.y + r.height * 0.87, 60, 0);
    anota("arrastrar en la lupa mueve fino la pesa de 10 g", Math.abs((await E("jinete_10")) - antes) > 0.05 && Math.abs((await E("jinete_10")) - antes) < 0.5, { antes, despues: await E("jinete_10") });
  }
  await pesas(0, 0, 7.1); await evalua("document.getElementById('o-suma').click()"); await quieto(); await w(300);
  await foto("cel-lectura-suma.png");
  anota("el lector de pantalla recibe la lectura", /pesa de 10 g en 7\.1/.test(await evalua("document.getElementById('ocular-info').textContent")));
  await evalua("document.getElementById('o-verfoto').click()"); await w(400);
  anota("lectura real del archivo de datos (246.3 g)", /246\.3/.test(await evalua("document.getElementById('foto-pie').textContent")));
  await foto("cel-lectura-real.png");
  await evalua("document.getElementById('foto-cerrar').click()");
  await evalua("__balanza.abrirCajon(true)"); await w(300);
  await foto("cel-muestras.png");
  anota("lista de muestras: vacío, vidrio de reloj y 9 muestras, sin decir la masa", (await evalua("document.querySelectorAll('#cajon-lista button').length")) === 11 && !/10\.3|86\.4/.test(await evalua("document.getElementById('cajon-lista').textContent")));
  await evalua("document.querySelector('#cajon-lista [data-muestra=piedra]').click()"); await w(300);
  anota("elegir en la lista pone la muestra", (await E("muestra")) === "piedra");
  await evalua("__balanza.cerrarOcular()"); await w(600);
  anota("regresa a la vista normal", (await E("modo")) === "normal");
  await abrir(1280, 720, false);
  await evalua('__balanza.ponerMuestra("piedra")'); await pesas(0, 80, 6.4); await evalua("__balanza.abrirOcular()"); await quieto(); await w(300);
  await foto("pc-lectura.png");
}

// ---------------------------------------------------------------- Conocer: ficha y recorrido
if (va("conocer")) {
  await cel();
  await evalua("__balanza.modoConocer(true)"); await evalua("__balanza.ficha('balanza_jinete_10g')"); await w(900);
  anota("ficha de la pesa de 10 g", (await evalua("document.getElementById('ficha-titulo').textContent")) === "Pesa de 10 g" && (await B("seleccion()")) === "balanza_jinete_10g");
  await foto("cel-ficha.png");
  {                                               // en Conocer, tocar una parte abre su ficha y no mueve nada
    await evalua("document.getElementById('ficha-cerrar').click()"); await vista("completa");
    const p = await B('pantallaControl("poner_muestra")');
    await toque(p.x, p.y);
    anota("Conocer: tocar el platillo abre su ficha (no pasa el paño ni mueve nada)", (await B("seleccion()")) === "balanza_platillo", { sel: await B("seleccion()") });
  }
  await evalua("__balanza.abrirRecorrido()"); await w(1300);
  await foto("cel-recorrido-1.png");
  const n = await B("L.orden.length");
  for (const k of [3, 7]) { await evalua(`__balanza.irParte(${k})`); await w(1300); await foto(`cel-recorrido-${k + 1}.png`); }
  await evalua(`__balanza.irParte(${n - 1})`); await w(1300);
  anota("recorrido llega a la última parte", (await evalua("document.getElementById('rec-num').textContent")) === `${n} de ${n}`);
  await abrir(1280, 720, false);
  await evalua("__balanza.modoConocer(true)"); await evalua("__balanza.ficha('balanza_fiel')"); await w(900);
  await foto("pc-ficha.png");
}

// ---------------------------------------------------------------- Ponte a prueba, retos y evidencia
if (va("prueba")) {
  await cel();
  await evalua("__balanza.prueba().abrir(true)"); await w(400);
  await foto("cel-prueba.png");
  const preguntas = await B("L.preguntas.length");
  for (let k = 0; k < preguntas; k++) {
    const ok = await B(`L.preguntas[${k}][2]`);
    await evalua(`document.querySelectorAll('#prueba-cuerpo .prueba-op')[${ok}].click()`); await w(250);
    await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Siguiente|Ver resultado/.test(b.textContent))?.click()"); await w(250);
  }
  await foto("cel-prueba-final.png");
  const ex = (await B("sesion()")).examenes.at(-1);
  anota("examen: todas bien", ex && ex.bien === preguntas && ex.de === preguntas, { ex });
  const empezar = async () => {
    await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /^Reto práctico|Saltar al reto|Repetir reto/.test(b.textContent))?.click()"); await w(300);
    await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Empezar reto/.test(b.textContent))?.click()"); await w(900);
  };
  await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Reto práctico/.test(b.textContent))?.click()"); await w(300);
  await foto("cel-reto-texto.png");
  await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Empezar reto/.test(b.textContent))?.click()"); await w(900);
  anota("reto 1 (moneda) activo, sin encaje automático", (await evalua("__balanza.prueba().reto.activo")) && (await B("reto()")) === "moneda" && (await E("encaje")) === false);
  await foto("cel-reto.png");
  await evalua('__balanza.ponerMuestra("moneda_10")'); await pesas(0, 10, 0.3); await quieto(); await aAltura();
  await evalua("__balanza.responder('10.3')"); await w(500);
  const retos1 = (await B("sesion()")).retos;
  anota("reto de la moneda logrado al responder 10.3 g", retos1.length === 1 && retos1[0].ok === true, { retos1 });
  await foto("cel-reto-logrado.png");
  anota("al lograrlo, el siguiente reto es «desajustada»", (await B("reto()")) === "desajustada");
  await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Repetir reto/.test(b.textContent))?.click()"); await w(900);
  anota("reto 2 empieza con el cero corrido y las pesas movidas", (await E("cero")) === 0.8 && (await S("lectura")) === 36.2 && (await evalua("__balanza.prueba().reto.activo")));
  // se salta el ajuste del cero: pesa la piedra con el cero corrido → no lo logra, y dice por qué
  await pesas(0, 0, 0); await evalua('__balanza.ponerMuestra("piedra")'); await pesas(0, 80, 7.2); await quieto(); await aAltura();
  await evalua("__balanza.responder('87.2')"); await w(500);
  const retos2 = (await B("sesion()")).retos;
  anota("reto «desajustada» sin ajustar el cero: no se logra y dice qué faltó", retos2.length === 2 && retos2[1].ok === false && /cero/.test(await evalua("document.getElementById('prueba-cuerpo').textContent")), { texto: await evalua("document.querySelector('#prueba-cuerpo .prueba-explica').textContent") });
  await foto("cel-reto-fallado.png");
  await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Repetir reto/.test(b.textContent))?.click()"); await w(900);
  await pesas(0, 0, 0); await pon({ cero: 0 }); await evalua('__balanza.ponerMuestra("piedra")'); await pesas(0, 80, 6.4); await quieto(); await aAltura();
  await evalua("__balanza.responder('86.4')"); await w(500);
  anota("reto «desajustada» bien hecho: logrado", (await B("sesion()")).retos.at(-1).ok === true);
  // 16 dic: retos «sal» (por diferencia, con el vidrio) y «crisol» (esperar a que se enfríe)
  anota("al lograrlo, el siguiente reto de secundaria es «crisol» («sal» es de prepa)", (await B("reto()")) === "crisol", { reto: await B("reto()") });
  await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Repetir reto/.test(b.textContent))?.click()"); await w(900);
  anota("reto «crisol» empieza con el crisol al rojo, enfriándose", (await E("crisol_c")) > 400 && (await E("crisol_enfria")) === true && (await evalua("__balanza.prueba().reto.activo")), { c: await E("crisol_c") });
  await pon({ crisol_c: 30 }); await evalua('__balanza.ponerMuestra("crisol_caliente")'); await pesas(0, 30, 2.5); await quieto(); await aAltura();
  await evalua("__balanza.responder('32.5')"); await w(500);
  anota("reto «crisol»: ya frío, logrado", (await B("sesion()")).retos.at(-1).ok === true, { reto: (await B("sesion()")).retos.at(-1) });
  const nRespuestas = (await B("sesion()")).respuestas.length;
  await evalua("__balanza.prueba().abrir(false)"); await evalua("__balanza.abrirResumen(true)"); await w(400);
  await foto("cel-resumen.png");
  const txt = await evalua("document.getElementById('resumen-lista').textContent");
  anota("resumen con los errores del archivo de datos y las respuestas", /Pesar sin ajustar el cero/.test(txt) && /Respuestas escritas/.test(txt) && new RegExp(`${nRespuestas} / `).test(txt), { txt: txt.slice(0, 400), nRespuestas });
  // nivel prepa: el reto «sal» (por diferencia, con el vidrio de reloj)
  await abrir(412, 915, true, "?captura=1&nivel=prepa");
  await evalua("__balanza.prueba().abrir(true)"); await w(400); await evalua('__balanza.ponerReto("sal")'); await empezar();
  anota("reto «sal» (prepa) activo", (await B("reto()")) === "sal" && (await evalua("__balanza.prueba().reto.activo")), { reto: await B("reto()") });
  await evalua('(__balanza.ponerRecipiente(true), __balanza.ponerMuestra("sal"), true)'); await pesas(0, 20, 8.4); await quieto(); await aAltura();
  await evalua("__balanza.responder('10')"); await w(500);
  anota("reto «sal»: en el vidrio de reloj y restando 18.4 g, logrado", (await B("sesion()")).retos.at(-1)?.ok === true, { reto: (await B("sesion()")).retos.at(-1) });
}

// ---------------------------------------------------------------- cada muestra se ve en el platillo (cel 360/390/412)
// Apoyada en la cara del platillo (o del vidrio de reloj), sin flotar ni atravesarlo; a su escala real; con la cámara
// viéndola de verdad (rayos a sus vértices sin nada delante ni botones encima); y sigue al platillo cuando sube o baja.
if (va("visibles")) {
  const DIAMETRO = { moneda_10: 28, moneda_5: 25.5, moneda_2: 23, moneda_1: 21, moneda_50c: 17, vidrio_reloj: 75 };
  const bien = (r, { regada = false } = {}) => r && (regada || (r.apoyo_mm > -0.3 && r.apoyo_mm < 0.5)) && r.radio_mm <= 76
    && (regada || r.escala.every((s) => Math.abs(s - 1) < 1e-3)) && r.vistos >= 0.5 && r.vista_px2 >= 30;   // la mitad de su silueta, sin nada delante; 50 centavos ≈ 10 × 4 px
  const ancho = (r, id) => !DIAMETRO[id] || Math.abs(r.tam_mm[0] - DIAMETRO[id]) < 1;
  for (const [an, al] of [[360, 800], [390, 844], [412, 915]]) {
    await abrir(an, al, true); await vista("completa");
    for (const id of await B("muestras()")) {
      const casos = id === "sal" ? [["en el vidrio de reloj", true], ["regada", false]] : [["", id === "vidrio_reloj"]];
      for (const [nota, conVidrio] of casos) {
        await evalua("(__balanza.quitarMuestra(), __balanza.ponerRecipiente(false), true)");
        await pon({ platillo_limpio: true, mancha_fuerte: false, cero: 0 }); await pesas(0, 0, 0);
        if (conVidrio) await evalua("__balanza.ponerRecipiente(true)");
        if (id !== "vidrio_reloj") await evalua(`__balanza.ponerMuestra("${id}")`);
        await quieto(5000);
        const r = await B(`revisarMuestra("${id}")`), vr = conVidrio && id !== "vidrio_reloj" ? await B('revisarMuestra("vidrio_reloj")') : null;
        // pesas de más: el fiel cae al otro tope y el platillo sube; la muestra va con él
        await pesas(500, 100, 10); await quieto(5000);
        const r2 = await B(`revisarMuestra("${id}")`);
        const tope = (await S("carga")) > 610;   // la botella deja el platillo en el tope: no sube
        const sigue = (tope || Math.abs(r2.centro_y - r.centro_y) > 0.001) && Math.abs((r2.y - r.y) - (r2.centro_y - r.centro_y)) < 1e-4 && bien(r2, { regada: nota === "regada" });
        const ok = bien(r, { regada: nota === "regada" }) && ancho(r, id) && sigue && (!vr || bien(vr));
        anota(`${an}px: ${id}${nota ? ` (${nota})` : ""} se ve en el platillo, apoyada y sigue al platillo`, ok, { r, ...(vr ? { vidrio: vr } : {}), sube_mm: +((r2.centro_y - r.centro_y) * 1000).toFixed(2), apoyo2: r2.apoyo_mm });
        if (an === 360 && !ok) await foto(`cel360-falla-${id}.png`);
      }
    }
    await evalua("(__balanza.quitarMuestra(), __balanza.ponerRecipiente(false), true)");
    if (an !== 412) continue;
    await evalua('(__balanza.ponerRecipiente(true), __balanza.ponerMuestra("sal"), true)'); await quieto();
    await foto("cel-sal-en-vidrio-de-reloj.png");
    for (const id of ["moneda_50c", "botella_1l"]) {
      await evalua(`(__balanza.quitarMuestra(), __balanza.ponerRecipiente(false), __balanza.ponerMuestra("${id}"), true)`); await quieto();
      await foto(`cel-${id}-en-el-platillo.png`);
    }
  }
}

// ---------------------------------------------------------------- técnica real de la triple brazo (16 dic), en 360/390/412 y PC
if (va("tecnica")) for (const [AN, AL, CEL] of [[360, 800, true], [390, 844, true], [412, 915, true], [1280, 720, false], ...MAS].filter(([a]) => !process.env.ANCHO || process.env.ANCHO.split(",").includes(String(a)))) {   // ANCHO=412,1280: solo esos (la suite tiene tope de 15 min)
  const anota = (t, ok, x) => anotaG(`${t} [${AN} × ${AL}]`, ok, x), foto = (a) => fotoG(`tec${AN}-${a}`);
  const hastaQue = async (f, ms = 5000) => { for (let t = 0; t < ms; t += 150) { if (await f()) return true; await w(150); } return false; };
  const H = () => B("mano()");
  const soltarTodo = async () => { await puntero("arriba", 5, 5); await w(300); };
  const Q = "?captura=1&calidad=media";          // el Chrome de pruebas dibuja por software (calidad ligera, sin temblor del aire)
  await abrir(AN, AL, CEL, Q); await vista("completa");
  anota("manos holograma: cargan después del arranque", await hastaQue(async () => (await H()).lista, 9000), await H());
  // ---- ojos a la altura del fiel
  anota("desde la vista normal (de arriba) no se está a la altura del fiel", (await S("a_la_altura")) === false);
  anota("«agacharse»: arrastrar hacia arriba en un espacio vacío deja los ojos a la altura del fiel", await agacharse(), { cam: await B("cam()") });
  await foto("altura.png");
  // ---- posturas por objeto: la mano acompaña al dedo
  await vista("brazos");
  { const p = await B('pantallaControl("mover_100")');
    await puntero("abajo", p.x, p.y); await w(60); for (let k = 1; k <= 6; k++) { await puntero("mover", p.x + 8 * k, p.y); await w(40); } await w(350);
    const h = await H(), d = await B(`manoA(__balanza.mundoDe("balanza_jinete_100g"))`);
    anota("mano: la pesa se pellizca (la mano va sobre la pesa que se arrastra)", h.visible && h.pose === "pellizcar" && d !== null && d < 0.05, { h, d });
    await foto("mano-pesa.png"); await soltarTodo(); await pesas(0, 0, 0); }
  await vista("cero");
  { const c = await B('pantallaControl("girar_cero")');
    await puntero("abajo", c.x, c.y + 4); await w(50);
    for (let k = 1; k <= 4; k++) { await puntero("mover", c.x, c.y + 9 * k); await w(28); }
    for (let k = 1; k <= 8; k++) { const a = (90 + 180 * k / 8) * Math.PI / 180; await puntero("mover", c.x + 36 * Math.cos(a), c.y + 36 * Math.sin(a)); await w(28); } await w(350);
    const h = await H();
    anota("mano: el tornillo de cero se gira con los dedos (pose «girar»)", h.visible && h.pose === "girar", h);
    await soltarTodo(); await pon({ cero: 0 }); }
  // pedidos de Gato (16 dic): la perilla que llega al tope lo dice; en «Ajustar el cero» se ven la perilla y el fiel juntos
  { let dijo = "", cero = null;
    for (const sentido of [1, -1]) {
      await pon({ cero: 1.5 }); await evalua("document.getElementById('aviso').hidden = true"); await vista("cero");
      const c = await B('pantallaControl("girar_cero")');
      await puntero("abajo", c.x, c.y + 4); await w(50);
      for (let k = 1; k <= 4; k++) { await puntero("mover", c.x, c.y + 9 * k); await w(28); }
      for (let k = 1; k <= 10; k++) { const g = (90 + sentido * 200 * k / 10) * Math.PI / 180; await puntero("mover", c.x + 36 * Math.cos(g), c.y + 36 * Math.sin(g)); await w(28); } await w(200);
      dijo = await aviso(); cero = await E("cero"); await soltarTodo();
      if (/tope/.test(dijo)) break;
    }
    anota("perilla de cero: al seguir girando en el tope avisa que ya no da más (y no pasa de 1.5 g)", /tope/.test(dijo) && cero === 1.5, { dijo, cero });
    await pon({ cero: 0 }); }
  { await evalua("__balanza.abrirGuia(true)"); await w(800);
    await pon({ cargada: "en_mesa", lugar: 0 }); await w(400);   // primero llega a la mesa: la vista se mide con la balanza ya en su sitio
    await pon({ platillo_limpio: true, cero: 0.6 }); await pesas(0, 0, 0);
    for (let k = 0; k < 16; k++) { await evalua(`__balanza.irPaso(${k})`); await w(250); if ((await B("guia()")).id === "ajustar") break; } await w(1800);
    const m = JSON.parse(await evalua(`JSON.stringify((() => { const b = __balanza, r = document.querySelector('#lienzo canvas').getBoundingClientRect(), t = document.getElementById('pasos').getBoundingClientRect(), ac = document.querySelector('.acciones').getBoundingClientRect();
      // 18 dic: la barra solo cuenta si está encima del lienzo (a 1280 va en la columna de la derecha, x 940-1280)
      const tapaBarra = ac.left < r.right && ac.right > r.left;
      const libre = (p) => !!p && p.x > r.left + 8 && p.x < r.right - 8 && p.y > r.top + 8 && p.y < Math.min(r.bottom, tapaBarra ? ac.top : r.bottom) - 8 && !(p.x > t.left && p.x < t.right && p.y > t.top && p.y < t.bottom);
      const per = b.pantallaControl("girar_cero"), fiel = b.pantallaDe(b.mundoDe("balanza_fiel"));
      return { paso: b.guia()?.id, vista: b.vista(), per, fiel, perOk: libre(per), fielOk: libre(fiel), separados: per && fiel ? Math.round(Math.abs(fiel.x - per.x)) : 0, ancho: Math.round(r.width),
        lienzo: [r.left, r.top, r.right, r.bottom].map(Math.round), tarjeta: [t.left, t.top, t.right, t.bottom].map(Math.round), botones: [ac.left, ac.top, ac.right, ac.bottom].map(Math.round) }; })())`));
    anota("paso «Ajustar el cero»: la perilla y el fiel se ven juntos, libres de la tarjeta y los botones", m.paso === "ajustar" && m.vista === "ajuste" && m.perOk && m.fielOk && (!CEL || m.separados > m.ancho * 0.5), m);
    await foto("ajuste.png");
    // paso de la pesa de 10 g: «ya casi» cuando el fiel se acerca a la raya (lejos no dice nada)
    await pon({ cero: 0 }); await evalua('__balanza.ponerMuestra("piedra")'); await w(300);
    const carga = (await B("estado()")).carga, c500 = Math.floor(carga / 100) * 100, c100 = Math.floor((carga - c500) / 10) * 10, resto = +(carga - c500 - c100).toFixed(1);
    await pesas(c500, c100, 0);
    for (let k = 0; k < 16; k++) { await evalua(`__balanza.irPaso(${k})`); await w(250); if ((await B("guia()")).id === "p10") break; }
    await evalua("document.getElementById('aviso').hidden = true");
    const lejosV = resto > 2 ? resto - 2 : resto + 2;
    await evalua(`__balanza.moverPesa("mover_10", ${lejosV})`); await w(200); const lejos = await aviso();
    await evalua(`__balanza.moverPesa("mover_10", ${+(resto - 0.3).toFixed(1)})`); await w(200); const casi = await aviso();
    anota("pesa de 10 g: «ya casi» al acercarse el fiel a la raya, y lejos no", (await B("guia()")).id === "p10" && /Muy cerca/.test(casi) && !/Muy cerca/.test(lejos), { carga, resto, lejos, casi });
    await evalua("__balanza.abrirGuia(false)"); await evalua("__balanza.quitarMuestra()"); await pesas(0, 0, 0); await pon({ cero: 0, platillo_limpio: true }); await vista("completa"); }
  await vista("completa");
  { const m = await B('pantallaMuestra("piedra")'), pl = await B("pantallaPlatillo()");
    await puntero("abajo", m.x, m.y); await w(60); for (let k = 1; k <= 8; k++) { await puntero("mover", m.x + (pl.x - m.x) * k / 16, m.y + (pl.y - m.y) * k / 16); await w(35); } await w(350);
    const h = await H();
    anota("mano: la piedra se toma a mano llena (pose «apretar»)", h.visible && h.pose === "apretar", h);
    const bajo = await evalua("(() => { const s = document.querySelector('.maitl-soltar'); if (!s || s.hidden) return 'no salió «Soltar»'; const r = s.getBoundingClientRect(); return [...document.querySelectorAll('button')].filter((b) => b !== s && b.checkVisibility({ visibilityProperty: true }) && (({ left, right, top, bottom }) => left < r.right && right > r.left && top < r.bottom && bottom > r.top)(b.getBoundingClientRect())).map((b) => b.textContent.trim()).join(' · '); })()");
    anota("«Soltar» no se encima en otro botón", bajo === "", { bajo });
    await foto("mano-piedra.png"); await puntero("arriba", m.x, m.y); await B("soltar()"); await w(700); await evalua("__balanza.quitarMuestra()"); await pon({ platillo_limpio: true }); }
  // ---- de la pesa grande a la chica
  await evalua('__balanza.ponerMuestra("piedra")'); await vista("brazos");
  { const e0 = await errores("orden_pesas"), p = await B('pantallaControl("mover_10")');
    await arrastrar(p.x, p.y, 60, 0);
    anota("error «orden_pesas»: mover la pesa de 10 g antes que la de 100 g se cuenta y avisa", (await errores("orden_pesas")) === e0 + 1 && (await E("jinete_10")) > 0, { j10: await E("jinete_10"), aviso: await aviso() });
    await pesas(0, 0, 0); await pon({ orden_mal: false });
    const p1 = await B('pantallaControl("mover_100")');
    await arrastrar(p1.x, p1.y, 40, 0);
    anota("de la grande a la chica: mover primero la de 100 g no es error", (await errores("orden_pesas")) === e0 + 1 && (await E("jinete_100")) > 0, { j100: await E("jinete_100") }); }
  await pesas(0, 80, 6.4); await quieto();
  // ---- no recargarse en la mesa
  await vista("completa");
  { let l = null;                                 // un punto de la mesa, junto a la balanza, sin nada encima
    for (const p of [[-0.3, 0, 0.27], [0.3, 0, 0.28], [0, 0, 0.3], [-0.38, 0, 0.12], [0.38, 0, 0.12]]) {
      const q = await B(`pantallaDe(${JSON.stringify(p)})`);
      if (await evalua(`[[0, 0], [0, 28], [0, -28], [28, 0], [-28, 0]].every(([a, b]) => document.elementFromPoint(${q.x} + a, ${q.y} + b)?.tagName === 'CANVAS') && !__balanza.nodoEn(${q.x}, ${q.y})`)) { l = [q.x, q.y]; break; }      // lejos de los botones: a 6 px de uno, el toque es del botón
    }
    if (!l) { anota("hay un punto libre de la mesa junto a la balanza", false, await franja()); l = await libre(); }
    const e0 = await errores("recargarse");
    await puntero("abajo", l[0], l[1]); await w(1100);
    const rec = await E("recargado");
    await w(1500);
    anota("error «recargarse»: un dedo quieto en la mesa hace brincar el fiel y no lo deja parar", rec === true && (await errores("recargarse")) === e0 + 1 && (await E("fiel_quieto")) === false, { l, rec, quieto: await E("fiel_quieto") });
    await foto("recargarse.png");
    await puntero("arriba", l[0], l[1]); await w(300);
    anota("al quitar la mano de la mesa el fiel se vuelve a detener", (await E("recargado")) === false && (await quieto(8000)));
  }
  await evalua("__balanza.quitarMuestra()"); await pesas(0, 0, 0); await pon({ platillo_limpio: true });
  // ---- nada caliente: el crisol recién salido del fuego
  await pon({ crisol_c: 600, crisol_enfria: false }); await vista("completa"); await w(500);
  anota("física visible: el aire tiembla sobre el crisol caliente y se ve al rojo", (await B("temblor()")) === true && (await B("brasa()")) === true, { temblor: await B("temblor()"), brasa: await B("brasa()") });
  await foto("crisol-caliente.png");
  { const c = await B('pantallaMuestra("crisol_caliente")'), pl = await B("pantallaPlatillo()"), e0 = await errores("tocar_caliente");
    await puntero("abajo", c.x, c.y); await w(60); for (let k = 1; k <= 5; k++) { await puntero("mover", c.x + (pl.x - c.x) * k / 12, c.y + (pl.y - c.y) * k / 12); await w(35); } await w(250);
    const h = await H();
    for (let k = 6; k <= 12; k++) { await puntero("mover", c.x + (pl.x - c.x) * k / 12, c.y + (pl.y - c.y) * k / 12); await w(30); } await puntero("arriba", pl.x, pl.y); await w(500);
    anota("error «tocar_caliente»: a 600 °C no se deja tomar, la mano se pone roja y se cuenta", (await E("muestra")) === "ninguna" && (await errores("tocar_caliente")) === e0 + 1 && h.peligro, { h, muestra: await E("muestra"), e0, e: await errores("tocar_caliente") });
    await foto("crisol-quema.png");
    anota("tocarlo lo deja enfriándose (ya no está al fuego)", (await E("crisol_enfria")) === true);
    await w(1700); await pon({ crisol_c: 46, crisol_enfria: false }); await w(200);
    const c2 = await B('pantallaMuestra("crisol_caliente")');
    await toque(c2.x, c2.y); await B("soltar()"); await w(300);
    anota("entre 44 y 49 °C avisa que sigue caliente, sin quemadura", /Todavía se siente caliente/.test(await aviso()) && (await errores("tocar_caliente")) === e0 + 1, { aviso: await aviso(), c: await E("crisol_c") });
    await pon({ crisol_c: 46, crisol_enfria: false }); await hastaQue(async () => !(await B("brasa()")), 5000);      // al tocarlo se empieza a enfriar: en la nube, más lenta, ya iba abajo de 44
    anota("a 46 °C el aire ya no tiembla ni se ve al rojo, pero pesarlo todavía mueve el fiel", (await B("brasa()")) === false && (await S("caliente")) === false && (await S("crisol_frio")) === false, { brasa: await B("brasa()"), caliente: await S("caliente"), frio: await S("crisol_frio"), muestra: await E("muestra"), c: await E("crisol_c") });
    await pon({ crisol_c: 80, crisol_enfria: true }); const t0 = Date.now();
    anota("se enfría solo: de 80 °C baja de 44 °C en menos de 15 s", (await hastaQue(async () => (await E("crisol_c")) < 44, 15000)) && (await S("crisol_frio")), { ms: Date.now() - t0, c: await E("crisol_c") }); }
  // ---- práctica «Pesar un polvo» (por diferencia), con Guíame y la mano que enseña
  const paso = () => B("guia()");
  let orden = [];
  const llega = (id, ms = 7000) => hastaQue(async () => { const p = await paso(); return p.paso >= orden.indexOf(id); }, ms);
  const sinViaje = async () => { for (let t = 0; t < 40 && (await B("viajando()")); t++) await w(100); await w(300); };
  const escribir = async (v) => { await evalua("[...document.querySelectorAll('#paso-acciones button')][0].click()"); await w(300); await evalua(`document.getElementById('respuesta-valor').value = '${v}'; document.getElementById('respuesta-ok').click()`); await w(500); };
  const llevar = (id) => llevarA(id), sacar = (id) => llevarA(id, id === "sal" ? [0.2, 0.12] : EN_MESA);
  const frotarPlatillo = async () => { for (let t = 0; t < 40 && (await B("viajando()")); t++) await w(100); await w(400); const p = await B('pantallaControl("poner_muestra")'); await frotar(p.x, p.y); };
  await evalua("localStorage.clear()"); await abrir(AN, AL, CEL, Q);
  await evalua('document.getElementById("practica").value = "polvo"; document.getElementById("practica").dispatchEvent(new Event("change"))'); await evalua("__balanza.abrirGuia(true)"); await w(1500);
  anota("práctica «polvo»: empieza en la mesa, limpia y en cero, en el paso del vidrio de reloj", (await B("practica()")) === "polvo" && (await E("cargada")) === "en_mesa" && (await S("en_cero")) && (await paso()).id === "vidrio" && (await paso()).de === 10, await paso());
  anota("mano que enseña: en el paso hace sola el gesto (llevar el vidrio)", await hastaQue(async () => (await B("demos()")).includes("vidrio"), 4000), { demos: await B("demos()") });
  await foto("polvo-1.png");
  let bien = true; orden = (await B("L.datos.practicas.polvo.guia")).map((x) => x.id);
  const sigue = async (id, f) => { if (!bien) return; await f(); bien = await llega(id); if (!bien) anota(`práctica: debía llegar a «${id}»`, false, { ...(await paso()), aviso: await aviso(), agarre: await B("agarre()"), franja: await franja() }); };
  await w(2000);
  await sigue("pv", () => llevar("vidrio_reloj"));
  await sigue("altura", async () => { await pesas(0, 10, 8.4); await quieto(); });
  await sigue("leer_v", async () => { await sinViaje(); await quieto(); if (!(await agacharse())) anota("práctica «polvo»: en el paso «altura» se puede bajar la vista con el dedo", false, { cam: await B("cam()") }); anota("práctica «polvo»: al llegar a la altura la cámara no se regresa sola", !seRegresa); });
  if (bien) { await sinViaje(); anota("ya a la altura del fiel, el paso de leer no mueve la cámara", (await S("a_la_altura")) === true); }
  await sigue("sal", () => escribir("18.4"));
  await sigue("ps", () => llevar("sal"));
  await sigue("restar", async () => { await pesas(0, 20, 8.4); await quieto(); });
  if (bien) { await evalua("__balanza.cerrarOcular()"); await vista("brazos"); await sinViaje(); const e0 = await errores("paralaje"); await escribir("10");      // de cerca ya se ve de frente: ahí sí se puede responder; el error es desde la balanza
    anota("práctica «polvo»: en la segunda pesada, responder viendo desde arriba no pasa (paralaje)", (await paso()).id === "restar" && (await errores("paralaje")) === e0 + 1 && /altura/.test(await evalua("document.getElementById('respuesta-nota').textContent")), { p: (await paso()).id, modo: await E("modo"), e0, e: await errores("paralaje"), cam: await B("cam()") });
    await evalua("__balanza.abrirRespuesta(false)"); await aAltura(); }
  if (bien) { await escribir("28.4"); anota("práctica «polvo»: escribir lo que marcan los brazos sin restar el vidrio no pasa", (await paso()).id === "restar" && /réstale/.test(await aviso()), { aviso: await aviso() }); }
  await sigue("quitar", () => escribir("10"));
  await sigue("guardar", async () => { await sacar("sal"); await sacar("vidrio_reloj"); });
  // la sal fue en el vidrio: el platillo sigue limpio y el último paso se cumple solo al poner las pesas en cero
  if (bien) { await pesas(0, 0, 0); bien = await hastaQue(async () => { const p = await paso(); return p.paso === p.de; }, 6000); }
  anota("práctica «Pesar un polvo» completa con Guíame (10 de 10), sin regar la sal", bien && (await errores("directo_al_platillo")) === 0, await paso());
  await foto("polvo-listo.png");
  // ---- práctica «Pesar algo que estuvo al fuego»
  await evalua("__balanza.abrirGuia(false)"); await evalua("__balanza.elegirPractica('caliente')"); const c0 = await evalua("(__balanza.abrirGuia(true), __balanza.E.crisol_c)"); await w(1500);      // al empezar: se enfría mientras la prueba espera
  anota("práctica «caliente»: empieza con el crisol al rojo en el paso de esperar", (await paso()).id === "esperar" && c0 > 400 && (await paso()).de === 8, { p: await paso(), c0, c: await E("crisol_c") });
  await foto("caliente-1.png");
  bien = true; orden = (await B("L.datos.practicas.caliente.guia")).map((x) => x.id);
  { const e0 = await errores("tocar_caliente");
    await llevar("crisol_caliente");
    anota("práctica «caliente»: llevarlo antes de tiempo quema y no avanza", (await errores("tocar_caliente")) === e0 + 1 && (await paso()).id === "esperar" && (await E("muestra")) === "ninguna"); }
  await sigue("crisol", async () => { await w(1700); await pon({ crisol_c: 60 }); });   // el resto de la espera (≈ 5 s) corre de verdad
  await sigue("pc", () => llevar("crisol_caliente"));
  await sigue("altura", async () => { await pesas(0, 30, 2.5); await quieto(); });
  await sigue("leer", async () => { await sinViaje(); await quieto(); await agacharse(); anota("práctica «caliente»: al llegar a la altura la cámara no se regresa sola", !seRegresa); });
  await sigue("quitar", async () => { await sinViaje(); await escribir("32.5"); });
  await sigue("guardar", () => sacar("crisol_caliente"));
  await sigue("limpiar", () => pesas(0, 0, 0));
  // 23 dic: al terminar, la tarjeta se cierra sola a los AVISO_MS (alListo) y guia() vuelve a paso 0. En una máquina lenta la
  // prueba la leía ya cerrada y la daba por atorada. Vale también «cerrada y con el paso contado en la evidencia», que no caduca.
  if (bien) { await pon({ platillo_limpio: false }); const s0 = (await B("sesion()")).pasos; await frotarPlatillo(); bien = await hastaQue(async () => { const p = await paso(); return p.paso === p.de || (!p.activa && (await B("sesion()")).pasos > s0); }, 6000); }
  anota("práctica «Pesar algo que estuvo al fuego» completa con Guíame (8 de 8), sin pesarlo caliente", bien && (await errores("caliente")) === 0, await paso());
  await foto("caliente-listo.png");
  // ---- sin manos: el interruptor las apaga y todo sigue igual
  await evalua("document.getElementById('a-manos').click()"); await w(200);
  await evalua("__balanza.abrirGuia(false)"); await vista("brazos");
  { const p = await B('pantallaControl("mover_100")');
    await puntero("abajo", p.x, p.y); await w(60); for (let k = 1; k <= 6; k++) { await puntero("mover", p.x + 8 * k, p.y); await w(40); } await w(300);
    anota("«Manos holograma» apagado: no sale la mano y la pesa se mueve igual", !(await H()).visible && (await E("agarrado")) === "mover_100", await H());
    await soltarTodo(); }
  await evalua("localStorage.clear()");
}

// ---------------------------------------------------------------- compu: mouse y rueda
// ---------------------------------------------------------------- 25 dic · Tlahcuilo: los tres niveles, sin recargar y sin perder lo que se pesa
if (va("niveles")) for (const [AN, AL, CEL] of [[360, 800, true], [433, 872, true], [1366, 768, false], [1920, 1080, false]].filter(([a]) => !process.env.ANCHO || process.env.ANCHO.split(",").includes(String(a)))) {
  await abrir(AN, AL, CEL, "?captura=1&calidad=media", CEL ? 2 : 1);
  await evalua('__balanza.ponerMuestra("piedra")'); await pesas(0, 40, 2.5); await quieto();
  await pon({ crisol_c: 600, crisol_enfria: false });
  const como = async () => JSON.stringify([await E("muestra"), await E("jinete_100"), await E("jinete_10"), await E("cero"), +(await E("ang")).toFixed(3), await S("lectura"), await E("lugar")]), antes = await como(), se = /** @type {Record<string, any>} */ ({});
  for (const n of ["ligera", "alta", "deluxe"]) {
    await evalua(`(__balanza.tla().elegir("${n}"), true)`); let llego = false; for (let k = 0; k < 300 && !llego; k++) { llego = await evalua(`__balanza.tla().nivel === "${n}" && !__balanza.tla().cambiando`); await w(200); }
    const v0 = consola.length;
    for (const v of ["completa", "brazos", "fiel"]) { await vista(v); await foto(`nivel-${AN}-${n}-${v}.png`); }
    await vista("brazos"); const p = await B('pantallaControl("mover_100")');
    // lo que no se ve no se dibuja: solo las mallas del nivel de ahora
    const otras = await evalua("(() => { let k = 0; const T = __balanza.tla(); for (const [n, V] of Object.entries(T.vestidos)) if (n !== T.nivel) for (const p of V.perchas.values()) if (p.visible) k++; return k; })()");
    se[n] = { llego, tocable: (await B(`nodoEn(${p.x}, ${p.y})`)) === "balanza_jinete_100g", tiembla: await B("temblor()"), otras, avisos: consola.length - v0 };
  }
  anota(`niveles ${AN}: ligera, alta y deluxe entran sin recargar, se toca igual y solo uno está a la vista`, Object.values(se).every((x) => x.llego && x.tocable && !x.otras && !x.avisos), se);
  anota(`niveles ${AN}: en deluxe el aire sigue temblando sobre el crisol caliente (el Guíame pide mirarlo)`, se.deluxe.tiembla === true);
  anota(`niveles ${AN}: al cambiar no se pierde la pesada`, (await como()) === antes, { antes, luego: await como() });
  const cuenta2s = () => evalua("new Promise((ok) => { const T = __balanza.tla(), d = T.dibujar; let k = 0; T.dibujar = (...a) => { k++; return d(...a); }; setTimeout(() => { T.dibujar = d; ok(k); }, 2000); })");
  await vista("completa"); await quieto(); await pon({}); const aire = await cuenta2s(); await w(7000); const descansa = await cuenta2s();
  anota(`niveles ${AN}: con el crisol a 600 °C sin tocarlo, el aire se mueve un momento y luego no se dibuja nada`, aire > 0 && descansa === 0 && (await E("crisol_c")) === 600, { aire, descansa });
  await pon({ crisol_c: 23 }); await vista("completa"); await quieto(); await w(1500);
  const cuadros = await cuenta2s();
  anota(`niveles ${AN}: en reposo no se dibuja nada`, cuadros === 0, { cuadros });
  if (AN === 433) { const p = await (async () => { await vista("brazos"); return B('pantallaControl("mover_100")'); })(); await arrastrar(p.x, p.y, 60, 0); anota("niveles 433: en deluxe la pesa de 100 g se arrastra con el dedo", (await E("jinete_100")) > 40, { jinete: await E("jinete_100") }); }
}

// ---------------------------------------------------------------- 25 dic · los números de los brazos se leen en el cel, en la calidad más baja
if (va("brazos")) for (const [AN, AL] of [[360, 800], [433, 872]].filter(([a]) => !process.env.ANCHO || process.env.ANCHO.split(",").includes(String(a)))) {
  await abrir(AN, AL, true, "?captura=1&calidad=ligera", 3);
  await evalua('__balanza.ponerMuestra("piedra")'); await pesas(0, 80, 3); await evalua("__balanza.abrirGuia(true)"); await w(600); await pon({ cargada: "en_mesa", lugar: 0, cero: 0 }); await evalua('__balanza.ponerMuestra("piedra")'); await w(600);
  let k = -1; for (let i = 0; i < 20 && k < 0; i++) { await evalua(`__balanza.irPaso(${i})`); if ((await B("guia()")).id === "p100") k = i; }      // la pesa grande se mueve en la balanza; la roja, de cerca (26 dic)
  await pesas(0, 60, 0); await quieto(); for (let t = 0; t < 40 && (await B("viajando()")); t++) await w(100); await w(600);
  await foto(`brazos-${AN}-p100.png`);
  const v = await evalua(`(() => { const el = document.getElementById("lienzo"), r = el.getBoundingClientRect(), ve = (p) => { const q = __balanza.pantallaDe(p); return q.x > r.left && q.x < r.right && !!document.elementFromPoint(q.x, q.y)?.closest("#lienzo"); };
    return JSON.stringify({ paso: __balanza.guia().id, vista: __balanza.vista(), fiel: ve([0.203, 0.108, 0.02]), ancho: +((__balanza.pantallaDe([0.2065, 0.108, 0.0275]).x - __balanza.pantallaDe([-0.03, 0.1066, 0.0176]).x) / r.width).toFixed(2) }); })()`).then(JSON.parse);
  const p = await B('pantallaControl("mover_100")');
  anota(`brazos ${AN}: al mover la pesa de 100 g se ven la pesa y el fiel, y las escalas ocupan casi todo el ancho`, v.paso === "p100" && v.vista === "brazos" && v.fiel && v.ancho > 0.75 &&      // del 0 de las escalas a la punta del fiel (medidas del modelo)
    (await B(`nodoEn(${p.x}, ${p.y})`)) === "balanza_jinete_100g", v);
  const libreP = async () => { for (let t = 0; t < 40 && (await B("viajando()")); t++) await w(100); await w(500); const v = await B("aLaVista()"), q = await evalua("(() => { const r = document.getElementById('pasos').getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom)]; })()"); return { ok: !!v?.dentro && v.tocable && v.libre && v.flecha === true, v, tarjeta: q }; };
  { const l = await libreP(); anota(`brazos ${AN}: la tarjeta no tapa la pesa de 100 g`, l.ok, l); }
  await w(5000); await foto(`brazos-${AN}-p100-sin-mano.png`);
  await w(6000); { const l = await libreP(), nota = await evalua("document.getElementById('paso-nota').textContent"); anota(`brazos ${AN}: con la pista de los 10 s tampoco la tapa`, l.ok && /Pista/.test(nota), { ...l, nota }); } await foto(`brazos-${AN}-p100-pista.png`);
  await pesas(0, 80, 3); await w(600); { const c = await deCerca("mover_10"); anota(`brazos ${AN}: la pesa roja se abre sola de cerca, con su flecha y sin mano`, c.ok, c); } await foto(`brazos-${AN}-p10.png`);
  await pesas(0, 80, 6.1); await quieto(); await foto(`brazos-${AN}-p10-cerca.png`);
  // con el equilibrio la lectura se cierra sola, pero no con la pesa en el dedo (26 dic)
  await pesas(0, 80, 6.4); await pon({ agarrado: "mover_10" }); await w(3500); anota(`brazos ${AN}: con la pesa roja en el dedo la lectura de cerca no se cierra`, (await E("modo")) === "ocular", { modo: await E("modo") });
  await pon({ agarrado: "nada" }); await enBalanza(); anota(`brazos ${AN}: con el equilibrio regresa sola a la balanza`, (await E("modo")) === "normal", { modo: await E("modo") });
  k = -1; for (let i = 0; i < 20 && k < 0; i++) { await evalua(`__balanza.irPaso(${i})`); if ((await B("guia()"))?.id === "leer") k = i; }      // por su nombre: los pasos que ya se cumplen se saltan
  await evalua("__balanza.abrirOcular()"); await w(3000); anota(`brazos ${AN}: en el paso «leer» la lectura de cerca se queda abierta`, k >= 0 && (await E("modo")) === "ocular", { k, modo: await E("modo") });
  // todo texto del dibujo: 12 px o más en pantalla, a la nitidez de la pantalla y sin encimarse
  const letras = (id, repinta) => evalua(`(() => { const c = document.getElementById("${id}"), T = [], P = CanvasRenderingContext2D.prototype, f = P.fillText;
    P.fillText = function (t, x, y) { if (this.canvas === c) { const w = this.measureText(t).width, h = parseFloat(this.font.match(/([\\d.]+)px/)[1]), a = this.textAlign === "left" ? x : this.textAlign === "right" ? x - w : x - w / 2; T.push({ t, a, b: a + w, y, h }); } return f.apply(this, arguments); };
    ${repinta}; return new Promise((ok) => setTimeout(() => { P.fillText = f; const px = c.width / c.getBoundingClientRect().width, U = [...new Map(T.map((q) => [q.t + Math.round(q.a) + "," + Math.round(q.y), q])).values()], choca = [];
      U.forEach((q, i) => U.slice(i + 1).forEach((r) => { if (q.a < r.b && r.a < q.b && Math.abs(q.y - r.y) < (q.h + r.h) * 0.36) choca.push(q.t + " / " + r.t); }));
      ok(JSON.stringify({ textos: U.length, menor: +(Math.min(...U.map((q) => q.h)) / px).toFixed(1), px: +px.toFixed(2), fuera: U.filter((q) => q.a < 0 || q.b > c.width || q.y - q.h * 0.4 < 0 || q.y + q.h * 0.4 > c.height).map((q) => q.t), choca })); }, 700)); })()`).then(JSON.parse);
  const bien = (/** @type {any} */ x) => x.textos > 10 && x.menor >= 11.6 && x.px >= 2.9 && !x.fuera.length && !x.choca.length;
  let x = await letras("campo", "__balanza.cambio()"); anota(`brazos ${AN}: la lectura de cerca se lee`, bien(x), x); await foto(`brazos-${AN}-lectura.png`);
  await evalua("document.getElementById('o-suma').click()"); await w(300);
  await pesas(500, 100, 9.9); x = await letras("campo", "__balanza.cambio()"); anota(`brazos ${AN}: con la suma y las pesas al tope también`, bien(x), x); await foto(`brazos-${AN}-suma-tope.png`);
  await pesas(0, 80, 6.4); await quieto(); await foto(`brazos-${AN}-suma.png`);
  x = await letras("foto-lectura", "__balanza.abrirFoto()"); anota(`brazos ${AN}: «Lectura real» se lee`, bien(x), x); await foto(`brazos-${AN}-real.png`);
}
// ---------------------------------------------------------------- 26 dic · la sal del kit, quieta y en movimiento: sal-*.png y, cuadro por cuadro, sal-*-mov-NN.jpg
if (va("sal")) for (const [AN, AL, CAL, CEL] of [[360, 800, "ligera", true], [433, 872, "ligera", true], [433, 872, "deluxe", true], [1366, 768, "alta", false]]) {
  const n = `${AN}-${CAL}`, m0 = consola.length; await abrir(AN, AL, CEL, `?captura=1&calidad=${CAL}`, CEL ? 3 : 1);
  if (CAL !== "ligera") for (let t = 0; t < 200 && (await B("tla()?.nivel")) !== CAL; t++) await w(100);
  await vista("completa"); await sinViajeSal(); await foto(`sal-${n}-mesa.png`);
  // graba lo que la página pinta de verdad, y en cada cuadro hasta dónde llegan los granos
  const graba = async (nombre, accion, ms) => {
    const cuadros = []; const oye = (e) => { const m = JSON.parse(e.data); if (m.method === "Page.screencastFrame") { cuadros.push(m.params.data); cdp("Page.screencastFrameAck", { sessionId: m.params.sessionId }); } };
    ws.addEventListener("message", oye); await cdp("Page.startScreencast", { format: "jpeg", quality: 88, everyNthFrame: 1 });
    const pasos = await evalua(`(() => { const L = []; const mira = () => { L.push(__balanza.sal()); if (seguir) requestAnimationFrame(mira); }; let seguir = true; ${accion}; mira(); return new Promise((ok) => setTimeout(() => { seguir = false; ok(L); }, ${ms})); })()`);
    await cdp("Page.stopScreencast"); await w(200); ws.removeEventListener("message", oye);
    cuadros.forEach((d, i) => writeFileSync(join(SALIDA, `sal-${n}-${nombre}-mov-${String(i).padStart(2, "0")}.jpg`), Buffer.from(d, "base64")));
    return { cuadros: cuadros.length, pasos };
  };
  const brinco = (L, k) => Math.max(0, ...L.slice(1).map((x, i) => Math.abs(x[k] - L[i][k])));
  await vista("platillo"); await sinViajeSal();
  let g = await graba("regar", '__balanza.ponerMuestra("sal")', 4000), r = g.pasos.at(-1);
  anota(`sal ${n}: se riega poco a poco, sin brincar`, r.radio > 38 && r.radio <= 46 && brinco(g.pasos, "radio") < 8, { de: g.pasos[0].radio, a: r.radio, brinco: brinco(g.pasos, "radio"), cuadros: g.cuadros }); await foto(`sal-${n}-regada.png`);
  await evalua("__balanza.quitarMuestra()"); await w(2500); r = await B("sal()"); anota(`sal ${n}: al levantarla quedan granos en el platillo`, r.resto > 50, r); await foto(`sal-${n}-queda.png`);
  g = await graba("limpiar", "__balanza.limpiarPlatillo()", 3000); r = g.pasos.at(-1); anota(`sal ${n}: con el paño se van poco a poco y no queda ni un grano`, r.resto === 0 && brinco(g.pasos, "resto") < g.pasos[0].resto * 0.3, { de: g.pasos[0].resto, brinco: brinco(g.pasos, "resto"), cuadros: g.cuadros });
  await evalua("(__balanza.ponerRecipiente(true), true)"); await w(500); await graba("vidrio", '__balanza.ponerMuestra("sal")', 2000); await foto(`sal-${n}-vidrio.png`);
  await vista("completa"); await sinViajeSal(); await foto(`sal-${n}-vidrio-completa.png`);
  const malos = consola.slice(m0).filter((x) => /ERROR|error:|THREE|shader/i.test(x)); anota(`sal ${n}: el dibujo compila sin avisos`, !malos.length, malos.slice(0, 3));
}
async function sinViajeSal() { for (let t = 0; t < 40 && (await B("viajando()")); t++) await w(100); await w(600); }
if (va("maestro")) for (const [AN, AL, CEL] of [[360, 800, true], [1366, 768, false]]) {
  await cdp("Emulation.setDeviceMetricsOverride", { width: AN, height: AL, deviceScaleFactor: CEL ? 2 : 1, mobile: CEL });
  await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/biblioteca/maestros/clase.html?pieza=balanza` }); await w(3500);
  const m = JSON.parse(await evalua("JSON.stringify({ titulo: document.getElementById('f-titulo').textContent, ancho: document.documentElement.scrollWidth, alto: document.documentElement.scrollHeight, imagen: document.getElementById('f-imagen').naturalWidth })"));
  anota(`ficha del maestro a ${AN}: abre con su imagen y no se sale de lado`, /balanza/i.test(m.titulo) && m.ancho <= AN && m.imagen > 0, m);
  for (let y = 0, n = 1; y < m.alto && n < 9; y += AL - 40, n++) { await evalua(`scrollTo(0, ${y})`); await w(250); await foto(`maestro-${AN}-${n}.png`); }
}

if (va("extras")) {
  await abrir(1280, 720, false);
  await vista("brazos");
  const p = await B('pantallaControl("mover_10")');
  await arrastrar(p.x, p.y, 120, 0);
  anota("compu: arrastrar la pesa de 10 g con el mouse", (await E("jinete_10")) > 0, { j: await E("jinete_10") });
  await foto("pc-brazos.png");
  await evalua("__balanza.abrirGuia(true)"); await w(1400);
  await foto("pc-guiame.png");
  anota("compu: la tarjeta de Guíame no tapa la balanza guardada", await evalua("(() => { const t = document.getElementById('pasos').getBoundingClientRect(), b = __balanza.pantallaControl('cargar'); return !(b.x > t.left && b.x < t.right && b.y > t.top && b.y < t.bottom); })()"));
}

// ---------------------------------------------------------------- 24 dic: dos dedos, el primero sobre una pieza: acerca la cámara, se ve y no toca nada
// Va al final y sin cambiar de página: después de un gesto de dos dedos y un cambio de página, Chrome ya no entrega bien los dedos simulados (docs/relevo/D.md)
if (va("pellizco")) {
  await cel();
  const dedos = (type, touchPoints) => cdp("Input.dispatchTouchEvent", { type, touchPoints });
  const pinta = async () => (await cdp("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 320, width: 412, height: 380, scale: 1 } })).result.data;
  for (const que of ["cargar", "mover_100", "girar_cero", "poner_muestra"]) {
    await vista("completa"); await evalua("document.querySelector('#aviso button')?.click()"); await quieto();
    const lee = async () => JSON.stringify({ cargada: await E("cargada"), lugar: await E("lugar"), jinete: await E("jinete_100"), muestra: await E("muestra"), agarrado: await E("agarrado"), modo: await E("modo"), aviso: await aviso() });
    const antes = await lee(), d0 = await B("camaraKit().distancia()"), f0 = await pinta(), p = await B(`pantallaControl("${que}")`);
    if (!p) { anota(`pellizco sobre ${que}: se encontró dónde poner el dedo`, false); continue; }
    const bajo = await B(`nodoEn(${p.x}, ${p.y})`), s = p.x > 206 ? -1 : 1, pts = (d) => [{ x: p.x, y: p.y, id: 0 }, { x: p.x + s * d, y: p.y + 24, id: 1 }];
    await dedos("touchStart", pts(0).slice(0, 1)); await w(70); await dedos("touchStart", pts(60));
    for (let k = 1; k <= 8; k++) { await dedos("touchMove", pts(60 + 10 * k)); await w(30); }
    await dedos("touchEnd", []); await w(900);
    const luego = await lee(), d1 = await B("camaraKit().distancia()");
    anota(`pellizco sobre ${que}: acerca y no mueve nada más`, bajo && luego === antes && d1 < d0 * 0.9, { bajo, antes, luego, acerca: +(d1 / d0).toFixed(2) });
    anota(`pellizco sobre ${que}: el acercamiento se dibuja`, (await pinta()) !== f0);
    await foto(`cel-pellizco-${que}.png`);
  }
  await vista("completa"); const l = await libre(), e1 = await errores("recargarse");   // 17 dic: el dedo ancla de un pellizco no es «recargarse»
  await dedos("touchStart", [{ x: l[0], y: l[1], id: 1 }]); await w(150);
  await dedos("touchStart", [{ x: l[0], y: l[1], id: 1 }, { x: l[0] + 60, y: l[1] - 80, id: 2 }]); await w(1100);
  const rec2 = await E("recargado"); await dedos("touchEnd", []); await w(400);
  anota("un pellizco (dos dedos) no cuenta como recargarse en la mesa", rec2 === false && (await errores("recargarse")) === e1, { rec2 });
  await vista("brazos"); const pz = await B('pantallaControl("mover_100")'); await arrastrar(pz.x, pz.y, 120, 0);
  anota("después de pellizcar, la pesa se sigue moviendo con un dedo", (await E("jinete_100")) > 0, { jinete: await E("jinete_100") });
}

await medirMotores(evalua, "balanza");
anota("sin errores en la consola", !consola.length && !(await evalua("(window.__errores || []).length")), { consola: consola.slice(0, 8), pagina: await evalua("JSON.stringify(window.__errores || [])") });
const malos = res.filter((r) => !r.ok);
writeFileSync(join(SALIDA, "resultado.json"), JSON.stringify({ fecha: new Date().toISOString(), ok: res.length - malos.length, fallas: malos.length, res }, null, 2));
console.log(`\n${res.length - malos.length} ok, ${malos.length} fallas`);
ch.kill(); srv.close(); process.exit(malos.length ? 1 : 0);
