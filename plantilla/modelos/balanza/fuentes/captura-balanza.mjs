// captura-balanza.mjs — Prueba la página de la balanza en Chrome sin ventana (CDP, sin dependencias; Node ≥ 22), como
// captura-estereo.mjs del carril A: celular vertical (412 × 915, DPR 2.625, táctil) y compu (1280 × 720).
//     node plantilla/modelos/balanza/fuentes/captura-balanza.mjs [carpeta de salida]
//     (por defecto %TEMP%\carril-C\balanza-capturas; al repo van en webp a la mitad: fuentes/capturas-pagina/)
// env: PUERTO (8003, carril C) · SITIO: carpeta que tiene kit/ y microscopio-demo/ (por defecto plantilla/interactivos/).
//      La página /balanza/ siempre se sirve desde el repo; lo demás, desde SITIO.
//      SOLO=grupo[,grupo]: arranque | toques | fisica | errores | guia | lectura | conocer | prueba | visibles | extras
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
  const f = u.startsWith("/balanza/") ? join(PAGINA, u.slice(9)) : join(SITIO, u);
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(PUERTO);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 900000);

const ch = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`,
  `--user-data-dir=${mkdtempSync(join(tmpdir(), "cdp-"))}`, "--hide-scrollbars", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "about:blank"], { stdio: "ignore" });
// CALIDAD=ligera|media|alta agrega ?calidad= a cada página (kit/calidad.js): el Guíame y los controles deben pasar igual en las tres
const conCalidad = (c = "") => (process.env.CALIDAD ? `${c}${c.includes("?") ? "&" : "?"}calidad=${process.env.CALIDAD}` : c);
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

async function foto(archivo) {
  const r = await cdp("Page.captureScreenshot", { format: "png" });
  writeFileSync(join(SALIDA, archivo), Buffer.from(r.result.data, "base64"));
  console.log("captura", archivo);
}
let MOVIL = true;
async function abrir(ancho, alto, movil, consulta = "?captura=1", dpr = movil ? 2.625 : 1) {
  MOVIL = movil;
  await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: dpr, mobile: movil });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil, maxTouchPoints: movil ? 5 : 1 });
  await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/balanza/index.html${conCalidad(consulta)}` });
  for (let i = 0; i < 80; i++) { if (await evalua("!!window.__balanza && (__balanza.listo() || !document.getElementById('portada').hidden)").catch(() => false)) break; await w(400); }
  await evalua("localStorage.clear()");
  await w(1500);
}
const cel = () => abrir(412, 915, true);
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
const B = (expr) => evalua(`JSON.stringify(__balanza.${expr})`).then((t) => (t === undefined ? undefined : JSON.parse(t)));
const E = (campo) => B(`E.${campo}`);
const S = (campo) => B(`estado().${campo}`);
const errores = async (e) => (await B("sesion()")).errores[e] || 0;
const res = [];
const anota = (prueba, ok, extra = {}) => { res.push({ prueba, ok: !!ok, ...extra }); console.log(ok ? "ok " : "FALLA", prueba, Object.keys(extra).length ? JSON.stringify(extra) : ""); };
const pon = (o) => evalua(`(Object.assign(__balanza.E, ${JSON.stringify(o)}), __balanza.cambio(), true)`);
const vista = async (n) => { await evalua(`__balanza.irA("${n}", true)`); await w(900); };
async function quieto(ms = 6000) { await w(350); for (let t = 0; t < ms; t += 150) { if (await B("quieto()")) return true; await w(150); } return false; }
const pesas = (a, b, c) => evalua(`(__balanza.moverPesa("mover_500", ${a}, true), __balanza.moverPesa("mover_100", ${b}, true), __balanza.moverPesa("mover_10", ${c}, true), true)`);
const aviso = () => evalua("document.getElementById('aviso').hidden ? '' : document.getElementById('aviso-texto').textContent");

// ---------------------------------------------------------------- los datos de la página son los del carril
{
  const igual = (a, b) => { try { return readFileSync(a).equals(readFileSync(b)); } catch { return false; } };
  anota("balanza.json de la página = datos-instrumentos/balanza.json", igual(join(PAGINA, "balanza.json"), DATOS));
  anota("balanza.glb de la página = modelos/balanza/balanza.glb", igual(join(PAGINA, "balanza.glb"), join(AQUI, "..", "balanza.glb")));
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
    const f = await B("finos()");
    anota("modo fino: al arrastrar una pesa cerca de su muesca sale la lupa", f.mover_100.visible && f.mover_100.cerca, { f, ex });
    await puntero("arriba", p.x + 9, p.y); await w(400);
    anota("modo fino: al soltar, la lupa se va", !(await B("finos()")).mover_100.visible); }
  await pesas(0, 0, 0);
  await vista("completa"); await w(300);
  anota("«Ver todo»: la balanza y las muestras caben, sin piezas cortadas (CAM.verTodo)", (await B("cortadas()")).length === 0, { cortadas: await B("cortadas()") });
  // muestras: arrastrar al platillo, quitar con un toque, vidrio de reloj
  await vista("completa");
  {
    const m = await B('pantallaMuestra("piedra")'), pl = await B("pantallaPlatillo()"), cam0 = await cam();
    await arrastrar(m.x, m.y, pl.x - m.x, pl.y - m.y, 16);
    anota("3D: arrastrar la piedra al platillo", (await E("muestra")) === "piedra" && cam0 === (await cam()), { muestra: await E("muestra"), bajo: await B(`nodoEn(${m.x}, ${m.y})`) });
    await quieto();
    anota("con la piedra el fiel sube al tope", Math.abs((await E("ang")) - 1.3) < 0.01, { ang: await E("ang") });
    await foto("cel-piedra-en-el-platillo.png");
    const p2 = await B('pantallaMuestra("piedra")');
    await toque(p2.x, p2.y);
    anota("realismo «quitar»: un toque a la piedra no la mueve (avisa que se arrastra)", (await E("muestra")) === "piedra" && /Arrástrala/.test(await aviso()), { aviso: await aviso() });
    await arrastrar(p2.x, p2.y, 0, 160, 14);
    anota("realismo «quitar»: arrastrar la piedra fuera del platillo la regresa a la mesa (y el platillo queda con polvo)", (await E("muestra")) === "ninguna" && (await E("platillo_limpio")) === false);
    await vista("platillo");
    const pp = await enPantalla("poner_muestra");
    await foto("cel-platillo-con-polvo.png");
    await toque(pp.x, pp.y); await w(900);
    anota("3D: tocar el platillo vacío pasa el paño", (await E("platillo_limpio")) === true, { bajo: await B(`nodoEn(${pp.x}, ${pp.y})`) });
    await vista("completa");
    const v = await B('pantallaMuestra("vidrio_reloj")');
    const bajo = await B(`nodoEn(${v.x}, ${v.y})`);
    await toque(v.x, v.y);
    anota("realismo «poner»: un toque al vidrio de reloj no lo mueve (avisa que se lleva)", (await E("recipiente")) === false && /Llévala/.test(await aviso()), { aviso: await aviso() });
    const pl2 = await B("pantallaPlatillo()");
    await arrastrar(v.x, v.y, pl2.x - v.x, pl2.y - v.y, 16);
    anota("3D: llevar el vidrio de reloj al platillo lo pone (18.4 g)", (await E("recipiente")) === true && Math.abs((await S("carga")) - 18.4) < 1e-6, { bajo, v, recipiente: await E("recipiente"), carga: await S("carga"), aviso: await aviso() });
    await evalua("__balanza.ponerRecipiente(false)");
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
  anota("sal en el vidrio de reloj: sin error y pesa 25 + 18.4 g", (await errores("directo_al_platillo")) === 1 && Math.abs((await S("carga")) - 43.4) < 1e-6);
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
  anota("con el fiel quieto sí la acepta", (await evalua("__balanza.responder('10,3')")) === true && /Bien/.test(await aviso()), { aviso: await aviso() });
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
  await toque(base.x, base.y); await w(2600);
  anota("3D: tocar la base (vacía y en ceros) la guarda", (await E("cargada")) === "guardada", { bajo: await B(`nodoEn(${base.x}, ${base.y})`), cargada: await E("cargada") });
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
    await puntero("abajo", b.x, b.y); await w(60); for (const k of [0.1, 0.5, 1]) await puntero("mover", b.x + (m.x - b.x) * k, b.y + (m.y - b.y) * k); await puntero("arriba", m.x, m.y); await w(700);   // de un jalón, sin pausas
    anota("realismo «mesa»: bajarla de golpe la deja en la mesa pero el fiel brinca y avisa", (await E("cargada")) === "en_mesa" && /despacio/.test(await aviso()), { cargada: await E("cargada"), aviso: await aviso(), v0, bajada: await B("bajada()"), d: Math.hypot(m.x - b.x, m.y - b.y) }); }
}

// ---------------------------------------------------------------- Guíame con el archivo de datos
// Blindaje (8 dic): Guíame se recorre dos veces. Primero en un cel de 390 × 844 con devicePixelRatio 3, y tras cada paso
// se revisa (kit-instrumentos/fuentes/blindaje.mjs) que la vista 3D no quedó vacía, que la lectura de cerca no quedó en
// negro (captura de pantalla) y que no salió ningún aviso de error; luego, como siempre, en 412 × 915.
const anotaG = anota, fotoG = foto;
// 10 dic: los tres anchos (360, 390 y 412) con DPR 3 y el revisor en los tres; las fotos sin prefijo son las de 412.
if (va("guia")) for (const [AN, AL] of [[360, 800], [390, 844], [412, 915]]) {
  const R = crearRevisor({ cdp, evalua, gancho: "__balanza" });
  const anota = (t, ok, x) => anotaG(`${t} [${AN} × ${AL} @3]`, ok, x), foto = AN === 412 ? fotoG : (a) => fotoG(a.replace(/^cel-/, `cel${AN}-`));
  await abrir(AN, AL, true, undefined, 3);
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
    ["limpio", "ceros", async () => { const p = await B('pantallaControl("poner_muestra")'); await toque(p.x, p.y); await foto("cel-guiame-pano.png"); }],
    ["ceros", "ajustar", () => pesas(0, 0, 0)],
    ["ajustar", "poner", () => pon({ cero: 0 })],
    ["poner", "p100", async () => { const m = await B('pantallaMuestra("piedra")'), pl = await B("pantallaPlatillo()"); await arrastrar(m.x, m.y, pl.x - m.x, pl.y - m.y, 16); }],   // con el dedo, de la mesa al platillo   // «p500» se marca solo: la piedra pesa menos de 100 g
    ["p100", "p10", () => pesas(0, 80, 0)],
    ["p10", "cerca", () => pesas(0, 80, 6.4)],
    ["cerca", "leer", async () => { await quieto(); const p = await B('pantallaControl("balanza_brazo")'); await toque(p.x, p.y); await w(600); }],   // con el dedo, en los brazos
    ["leer", "quitar", async () => { await evalua("[...document.querySelectorAll('#paso-acciones button')][0].click()"); await w(300); await foto("cel-guiame-respuesta.png"); await evalua("document.getElementById('respuesta-valor').value = '86.4'; document.getElementById('respuesta-ok').click()"); await w(400); await evalua("__balanza.cerrarOcular()"); await w(600); }],
    ["quitar", "guardar", async () => { const p = await B('pantallaMuestra("piedra")'); await arrastrar(p.x, p.y, 0, 160, 14); }],   // con el dedo, del platillo a la mesa
    ["guardar", "limpiar", () => pesas(0, 0, 0)],
    ["limpiar", "guardarla", () => evalua("__balanza.limpiarPlatillo()")],
    ["guardarla", null, async () => { await w(900); const b = await B('pantallaControl("cargar")'); await toque(b.x, b.y); await w(2400); }],
  ];
  let todo = true;
  ids = acciones.map(([de]) => de);
  for (const [de, a, f] of acciones) {
    const antes = await paso();
    if (antes.id !== de && pasado(antes, de)) continue;
    if (antes.id !== de) { todo = false; anota(`Guíame: debía estar en «${de}»`, false, antes); break; }
    if (de === "ajustar") anota("Guíame resalta el control del paso (perilla de cero)", antes.control === "girar_cero", antes);
    if (de === "p10") { await w(600); anota("«en_cero durante 1 s» no se cumple antes de equilibrar", (await paso()).id === "p10"); await foto("cel-guiame-p10.png"); }
    if (R && de === "leer") { await w(900); await R.revisar("paso «leer», lectura de cerca"); await foto("cel-guiame-lectura.png"); }
    if (de !== "mesa") await revisarVista(de);
    await f();
    let ok = a ? await esperar(a, 7000) : (await paso()).paso === (await paso()).de;
    for (let t = 0; !a && !ok && t < 40; t++) { await w(100); const p = await paso(); ok = p.paso === p.de; }   // el último paso: con la PC cargada la animación tarda
    if (R) await R.revisar(`paso «${de}»`);
    if (!ok) { todo = false; anota(`Guíame: paso «${de}»`, false, await paso()); break; }
  }
  anota("Guíame completa con el archivo de datos (15 de 15)", todo && (await paso()).paso === 15, await paso());
  anota("pasos contados en la evidencia", (await B("sesion()")).pasos === 15, { pasos: (await B("sesion()")).pasos });
  anota("Guíame: en cada paso se ve lo que hay que tocar y la flecha está encima", vistaOk.length >= 10 && vistaOk.every(Boolean), { revisados: vistaOk.length });
  await foto("cel-guiame-listo.png");
  if (R) { const r = R.resumen(); anotaG(`blindaje ${AN} × ${AL} @3: en todo el Guíame nada queda en negro ni vacío y no sale ningún aviso de error`, r.fallas.length === 0 && r.vistas >= 11 && r.campos >= 1, r); await evalua("localStorage.clear()"); }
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
    const y100 = r.y + r.height * 0.12, x = r.x + r.width * 0.09;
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
  await evalua('__balanza.ponerMuestra("moneda_10")'); await pesas(0, 10, 0.3); await quieto();
  await evalua("__balanza.responder('10.3')"); await w(500);
  const retos1 = (await B("sesion()")).retos;
  anota("reto de la moneda logrado al responder 10.3 g", retos1.length === 1 && retos1[0].ok === true, { retos1 });
  await foto("cel-reto-logrado.png");
  anota("al lograrlo, el siguiente reto es «desajustada»", (await B("reto()")) === "desajustada");
  await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Repetir reto/.test(b.textContent))?.click()"); await w(900);
  anota("reto 2 empieza con el cero corrido y las pesas movidas", (await E("cero")) === 0.8 && (await S("lectura")) === 36.2 && (await evalua("__balanza.prueba().reto.activo")));
  // se salta el ajuste del cero: pesa la piedra con el cero corrido → no lo logra, y dice por qué
  await pesas(0, 0, 0); await evalua('__balanza.ponerMuestra("piedra")'); await pesas(0, 80, 7.2); await quieto();
  await evalua("__balanza.responder('87.2')"); await w(500);
  const retos2 = (await B("sesion()")).retos;
  anota("reto «desajustada» sin ajustar el cero: no se logra y dice qué faltó", retos2.length === 2 && retos2[1].ok === false && /cero/.test(await evalua("document.getElementById('prueba-cuerpo').textContent")), { texto: await evalua("document.querySelector('#prueba-cuerpo .prueba-explica').textContent") });
  await foto("cel-reto-fallado.png");
  await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Repetir reto/.test(b.textContent))?.click()"); await w(900);
  await pesas(0, 0, 0); await pon({ cero: 0 }); await evalua('__balanza.ponerMuestra("piedra")'); await pesas(0, 80, 6.4); await quieto();
  await evalua("__balanza.responder('86.4')"); await w(500);
  anota("reto «desajustada» bien hecho: logrado", (await B("sesion()")).retos.at(-1).ok === true);
  await evalua("__balanza.prueba().abrir(false)"); await evalua("__balanza.abrirResumen(true)"); await w(400);
  await foto("cel-resumen.png");
  const txt = await evalua("document.getElementById('resumen-lista').textContent");
  anota("resumen con los errores del archivo de datos y las respuestas", /Pesar sin ajustar el cero/.test(txt) && /Respuestas escritas/.test(txt) && /3 \/ 2/.test(txt), { txt: txt.slice(0, 400) });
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

// ---------------------------------------------------------------- compu: mouse y rueda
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

anota("sin errores en la consola", !consola.length && !(await evalua("(window.__errores || []).length")), { consola: consola.slice(0, 8), pagina: await evalua("JSON.stringify(window.__errores || [])") });
const malos = res.filter((r) => !r.ok);
writeFileSync(join(SALIDA, "resultado.json"), JSON.stringify({ fecha: new Date().toISOString(), ok: res.length - malos.length, fallas: malos.length, res }, null, 2));
console.log(`\n${res.length - malos.length} ok, ${malos.length} fallas`);
ch.kill(); srv.close(); process.exit(malos.length ? 1 : 0);
