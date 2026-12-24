// captura-probeta.mjs — Prueba la página de la probeta en Chrome sin ventana (CDP, sin dependencias; Node ≥ 22), como
// captura-termometro.mjs: celular vertical (360 × 800, 390 × 844, 412 × 915; DPR 2.625, táctil) y compu (1280 × 720).
//     node plantilla/modelos/probeta/fuentes/captura-probeta.mjs [carpeta de salida]
//     (por defecto %TEMP%\carril-C\probeta-capturas; al repo van en webp a la mitad: fuentes/capturas-pagina/)
// env: PUERTO (8003, carril C) · SITIO: carpeta que tiene kit/ (por defecto plantilla/interactivos/).
//      SOLO=grupo[,grupo]: arranque | toques | errores | guia | lectura | conocer | prueba | anchos | extras
// Revisa: arranque sin errores, toques reales en el 3D (verter sosteniendo el vaso, el gotero, inclinar, meter el sólido;
// la cámara no gira con el dedo en un control), cada error con su consecuencia y su conteo, Guíame completa con el
// archivo de datos y su texto (prueba del alumno nuevo: flecha y contorno visibles, nada cortado), la lectura de cerca
// (paralaje, menisco, gotero), Conocer, Ponte a prueba, los dos retos y la evidencia.
import "../../kit-instrumentos/fuentes/armado-al-dia.mjs";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, mkdtempSync, readFile, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { COPIAS } from "./copiar-a-la-pagina.mjs";
import { crearRevisor } from "../../kit-instrumentos/fuentes/blindaje.mjs";
import { pruebaTlamatini } from "../../kit-instrumentos/fuentes/tlamatini-pieza.mjs";
import { abrirChrome } from "../../kit-instrumentos/fuentes/chrome-temporal.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url));
const PAGINA = join(AQUI, "..", "..", "..", "interactivos", "probeta");
const SITIO = process.env.SITIO || join(PAGINA, "..");
const PUERTO = +(process.env.PUERTO || 8003);
const SALIDA = process.argv[2] || join(tmpdir(), "carril-C", "probeta-capturas");
const SOLO = (process.env.SOLO || "").split(",").filter(Boolean);
const va = (g) => !SOLO.length || SOLO.includes(g);
mkdirSync(SALIDA, { recursive: true });
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".glb": "model/gltf-binary", ".webp": "image/webp", ".json": "application/json", ".woff2": "font/woff2" };
const srv = createServer((q, r) => {
  const u = decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html");
  const f = u.startsWith("/probeta/") ? join(PAGINA, u.slice(9)) : join(SITIO, /^\/(interfaz|pagina)\//.test(u) ? ".." : "", u);      // la interfaz 1.0 y su letra viven junto a interactivos/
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
  await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/probeta/index.html${conCalidad(consulta)}` });
  for (let i = 0; i < 80; i++) { if (await evalua("!!window.__probeta && (__probeta.listo() || !document.getElementById('portada').hidden)").catch(() => false)) break; await w(400); }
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
const T = (expr) => evalua(`JSON.stringify(__probeta.${expr})`).then((t) => (t === undefined ? undefined : JSON.parse(t)));
const E = (campo) => T(`E.${campo}`);
const S = (campo) => T(`estado().${campo}`);
const errores = async (e) => (await T("sesion()")).errores[e] || 0;
const res = [];
const anota = (prueba, ok, extra = {}) => { res.push({ prueba, ok: !!ok, ...extra }); console.log(ok ? "ok " : "FALLA", prueba, Object.keys(extra).length ? JSON.stringify(extra) : ""); };
const pon = (o) => evalua(`(Object.assign(__probeta.E, ${JSON.stringify(o)}), __probeta.cambio(), true)`);
const vista = async (n) => { await evalua(`__probeta.irA("${n}", true)`); await w(900); };
async function quieto(ms = 20000) { await w(350); for (let t = 0; t < ms; t += 200) { if (await T("quieto()")) return true; await w(200); } return false; }
const aviso = () => evalua("(() => { const a = document.getElementById('aviso'), o = document.getElementById('o-aviso'); return !a.hidden ? document.getElementById('aviso-texto').textContent : !o.hidden ? o.textContent : ''; })()");
const r1 = (x) => Math.round(x * 10) / 10;
// escribe en el campo de Guíame (o el de la lectura de cerca) como el alumno: devuelve el texto de rechazo o ''
async function escribirGuia(v, donde = "#paso-acciones") {
  await evalua(`(() => { const f = document.querySelector('${donde} .kit-respuesta'); f.querySelector('input').value = ${JSON.stringify(String(v))}; f.querySelector('button[type=submit]').click(); })()`); await w(300);
  return evalua(`(() => { const n = document.querySelector('${donde} .kit-respuesta-nota'); return n && !n.hidden ? n.textContent : ''; })()`);
}
async function escribir(v) {                       // el diálogo «Escribir lo que marca» (barra y retos)
  await evalua("__probeta.abrirRespuesta(true)"); await w(150);
  await evalua(`document.getElementById('respuesta-valor').value = ${JSON.stringify(String(v))}; document.getElementById('respuesta-ok').click()`); await w(300);
  return { aceptada: await evalua("document.getElementById('respuesta').hidden"), nota: await evalua("document.getElementById('respuesta-nota').hidden ? '' : document.getElementById('respuesta-nota').textContent") };
}

{
  const igual = (a, b) => { try { return readFileSync(a).equals(readFileSync(b)); } catch { return false; } };
  const malas = COPIAS.filter(([de, a]) => !igual(de, join(PAGINA, a))).map(([, a]) => a);
  anota("la página trae copias idénticas de probeta.json, la portada y los 2 .glb", malas.length === 0, { malas });
}

if (va("arranque")) {
  await abrir(412, 915, true, "");
  await foto("cel-portada.png");
  await evalua("document.getElementById('empezar').click()");
  for (let i = 0; i < 60 && !(await evalua("__probeta.listo()")); i++) await w(400);
  await w(2000);
  anota("arranca desde la portada", await evalua("__probeta.listo() && document.getElementById('cargando').hidden"));
  anota("el kit entiende todo el archivo de datos", (await T("L.faltan")).length === 0 && (await T("L.sinEntender")).length === 0, { faltan: await T("L.faltan"), sinEntender: await T("L.sinEntender") });
  anota("estado inicial: vacía, de pie, con protector; vaso con 200 mL", (await S("nivel")) === 0 && (await E("inclinacion")) === 0 && (await E("protector")) === "puesto" && (await E("vaso")) === 200);
  anota("medidas", true, await T("medidas()"));
  await foto("cel-inicio.png");
  for (const v of ["escala", "boca"]) { await vista(v); await foto(`cel-vista-${v}.png`); }
  await abrir(1280, 720, false);
  await foto("pc-inicio.png");
}

// ---------------------------------------------------------------- toques reales en el 3D (cel)
const empiezaVacia = (o = {}) => evalua(`(__probeta.abrirGuia(false), Object.assign(__probeta.E, { agua: 0, solido: 0, sumergido: 0, inclinacion: 0, rota: false, derramado: false, charco: false, de_golpe: false, objetivo: 0, ojos: 0, vaso: 200, respondio: false, respuesta: "nada", pregunta: "nivel", solido_elegido: "piedra" }, ${JSON.stringify(o)}), __probeta.cambio(), true)`);
async function sacarConGotero(p, ms) {               // dedo en el gotero y arrastrar hacia abajo: lo mete y saca agua
  await puntero("abajo", p.x, p.y);
  for (let k = 1; k <= 8; k++) { await puntero("mover", p.x, p.y + k * 8); await w(30); }
  await w(ms); await puntero("arriba", p.x, p.y + 64); await w(600);
}
// como el alumno que mira y corrige: gota a gota hacia arriba, el gotero hacia abajo. En una máquina lenta el dedo se levanta tarde y se
// pasa de 37.3 (corrida #344): con una sola corrección no siempre alcanzaba
async function ajustarA37() {
  for (let k = 0; k < 20; k++) {
    const n = await S("nivel"); if (n >= 36.8 && n <= 37.2) return;
    const g = await T("pantallaGoteroCampo()");
    if (n > 37.2) await sacarConGotero(g, 150); else await toque(g.x, g.y);
    await w(1200);
  }
}
if (va("toques")) {
  await cel();
  await vista("completa");
  await empiezaVacia();
  const cam = () => evalua("JSON.stringify(__probeta.cam())");
  {
    const c0 = await cam(), p = await T('pantalla("vaso")');
    await sostener(p.x, p.y, 3200);
    const a = await E("agua");
    anota("dedo 3.2 s en el vaso: sube, se inclina y vierte (el primer segundo despacio)", a > 6 && a < 20 && !(await E("vertiendo")), { agua: a });
    anota("con el dedo en el vaso la cámara no gira", c0 === (await cam()));
    await quieto();
    await foto("cel-vertido.png");
  }
  {
    await pon({ agua: 40 });
    const p = await T('pantalla("gotero")'), a0 = await E("agua");
    await toque(p.x, p.y); await w(900);
    anota("un toque al gotero: va a la boca y cae UNA gota (0.05 mL)", Math.abs((await E("agua")) - a0 - 0.05) < 0.001, { agua: await E("agua") });
    await foto("cel-gotero.png");
    // el gotero regresa a su lugar 1.5 s después del toque: se espera a que llegue y se vuelve a buscar (lección 2)
    for (let i = 0; i < 40 && !(await evalua("__probeta.G.pose === 'casa' && __probeta.G.k >= 1 && !__probeta.G.cayendo")); i++) await w(150);
    const p2 = await T('pantalla("gotero")'), a1 = await E("agua");
    await sostener(p2.x, p2.y, 2500);
    anota("dedo 2.5 s en el gotero: gotas cada vez más seguidas (≥ 5)", (await E("agua")) - a1 >= 0.25, { mas: r1((await E("agua")) - a1) });
    await w(2200); await quieto();
    const a2 = await E("agua"), q = await T('pantalla("gotero")');
    await sacarConGotero(q, 2000);
    anota("arrastrar el gotero hacia abajo lo mete en el agua y saca (≈ 0.5 mL/s)", a2 - (await E("agua")) > 0.5 && a2 - (await E("agua")) < 2, { menos: r1(a2 - (await E("agua"))) });
    await w(2200); await quieto();
  }
  {
    await pon({ agua: 50 }); await quieto();
    const p = await T('pantalla("probeta")');
    await arrastrar(p.x, p.y, -110, 30);
    const i = await E("inclinacion");
    anota("arrastrar la boca de la probeta a la izquierda la inclina", i > 20 && i < 80, { inclinacion: i });
    await foto("cel-inclinada.png");
    const s = await T('pantalla("solido")'), b = await T('pantalla("boca")');
    await arrastrar(s.x, s.y, b.x - s.x, b.y - s.y, 16); await w(1400);
    anota("arrastrar la piedra a la boca con la probeta inclinada: resbala (sin golpe)", (await E("solido")) === 9 && !(await E("de_golpe")) && !(await E("rota")), { solido: await E("solido") });
    await foto("cel-piedra-dentro.png");
    const q = await T('pantalla("probeta")');
    await toque(q.x, q.y); await w(400);
    anota("tocar la probeta inclinada la pone de pie", (await E("inclinacion")) === 0);
    anota("con la piedra dentro el nivel sube 9 mL", Math.abs((await S("nivel")) - 59) < 0.01, { nivel: await S("nivel") });
    const q2 = await T('pantalla("probeta")'); await toque(q2.x, q2.y); await w(500);
    anota("tocar la probeta de pie abre la escala de cerca", (await E("modo")) === "ocular");
    await foto("cel-cerca-piedra.png");
    await evalua("__probeta.cerrarOcular()"); await w(600);
  }
  {
    await quieto();
    const p = await T('pantalla("probeta")');
    await arrastrar(p.x, p.y, -150, 90, 20);
    for (let k = 0; k < 3 && (await E("inclinacion")) < 95; k++) { const q = await T('pantalla("probeta")'); await arrastrar(q.x, q.y, -120, 120, 16); }
    await w(2500);
    anota("boca abajo sobre la tina: sale el agua y la piedra (sin derramar en la mesa)", (await E("agua")) < 0.1 && (await E("solido")) === 0 && !(await E("derramado")), { agua: await E("agua"), incl: await E("inclinacion"), derramado: await E("derramado") });
    await foto("cel-vaciando.png");
    const q = await T('pantalla("base")'); await toque(q.x, q.y);
    anota("tocar la probeta boca abajo la pone de pie", (await E("inclinacion")) === 0);
  }
  {
    await empiezaVacia({ agua: 30 }); await quieto();
    const s = await T('pantalla("solido")'), b = await T('pantalla("boca")');
    await arrastrar(s.x, s.y, b.x - s.x, b.y - s.y, 16); await w(1200);
    anota("la piedra con la probeta de pie: cae de golpe, salpica y la estrella", (await E("de_golpe")) && (await E("rota")) && (await errores("solido_de_golpe")) === 1, { agua: await E("agua") });
    anota("aviso del golpe con su consecuencia", /golpe/.test(await aviso()));
    await w(1500);
    anota("estrellada, el agua se sale poco a poco", (await E("agua")) < 28);
    await foto("cel-de-golpe.png");
    await evalua("__probeta.abrirCajon(true)"); await w(300);
    await foto("cel-material.png");
    anota("Material: 3 sólidos, llenar el vaso y otra probeta", (await evalua("document.querySelectorAll('#cajon-lista button').length")) === 5);
    await evalua("document.querySelector('#cajon-lista [data-muestra=otra]').click()"); await w(300);
    anota("«Otra probeta»: entera, vacía y de pie", !(await E("rota")) && (await E("agua")) === 0);
  }
}

// ---------------------------------------------------------------- errores con consecuencia
if (va("errores")) {
  await cel();
  await empiezaVacia({ agua: 108 }); await quieto();
  const p = await T('pantalla("vaso")');
  await sostener(p.x, p.y, 2400); await w(300);
  anota("verter de más: pasa de 112 mL, se derrama por el pico a la mesa y cuenta", (await E("derramado")) && (await errores("derrame")) === 1 && (await S("nivel")) <= 112.01, { nivel: await S("nivel") });
  await foto("cel-derrame.png");
  await empiezaVacia({ agua: 37.6, objetivo: 37 }); await w(500);
  anota("pasarse de la raya pedida cuenta y lleva al gotero", (await errores("se_paso")) === 1 && /gotero/.test(await aviso()) && (await T("guia()")).control === null);
  await evalua("__probeta.abrirOcular()"); await w(500);
  await foto("cel-pasado-gotero.png");
  const g = await T("pantallaGoteroCampo()");
  anota("en la escala de cerca el gotero se ve y se puede tocar", !!g);
  await sacarConGotero(g, 1600);
  anota("arrastrar el gotero del dibujo hacia abajo saca agua (regresar a 37)", (await E("agua")) < 37.3, { agua: await E("agua") });
  await evalua("__probeta.cerrarOcular()"); await w(500);
  // respuestas mal leídas: paralaje, orilla, inclinada (con su consecuencia)
  await empiezaVacia({ agua: 50, ojos: 90 });
  let r = await escribir(51.5);
  anota("escribir con los ojos arriba: rechaza, cuenta paralaje y los ojos bajan solos a nivel", !r.aceptada && /ojos/.test(r.nota) && (await errores("paralaje")) === 1, r);
  await w(1500);
  anota("… los ojos quedaron a nivel", Math.abs(await E("ojos")) <= 0.5, { ojos: await E("ojos") });
  await evalua("document.getElementById('respuesta-cerrar').click()");
  r = await escribir(51);
  anota("leer en la orilla de la curva (+1 mL): cuenta y dibuja las dos líneas", !r.aceptada && /orilla/.test(r.nota) && (await errores("orilla_del_menisco")) === 1, { ...r, nivel: await S("nivel"), ojos: await E("ojos"), objetivo: await E("objetivo"), pregunta: await E("pregunta") });
  await evalua("document.getElementById('respuesta-cerrar').click(); __probeta.abrirOcular()"); await w(500);
  await foto("cel-orilla.png");
  await evalua("__probeta.cerrarOcular()"); await w(400);
  await pon({ inclinacion: 30 });
  r = await escribir(50);
  anota("leer con la probeta inclinada: cuenta y pide ponerla de pie", !r.aceptada && /de pie/.test(r.nota) && (await errores("inclinada")) === 1, r);
  await evalua("document.getElementById('respuesta-cerrar').click()");
  await pon({ inclinacion: 0 });
  r = await escribir(50);
  anota("leer bien (ojos a nivel, lo más bajo, de pie): aceptada", r.aceptada, r);
  await empiezaVacia({ agua: 6 }); await quieto();
  await evalua("__probeta.meterSolido()"); await w(1500);
  anota("piedra con poca agua: asoma, cuenta «no cubre»", (await errores("no_cubre")) === 1 && !(await S("cubierta")), { sumergido: await E("sumergido") });
  await foto("cel-no-cubre.png");
}

// ---------------------------------------------------------------- Guíame completa, con la mano (prueba del alumno nuevo)
// En cada paso: la flecha del kit (o el gotero del dibujo) se ve y no la tapa la tarjeta; el texto del paso no se corta.
// blindaje (kit-instrumentos/fuentes/blindaje.mjs): en la pasada de 390 × 844 @3, cada paso revisa que la vista 3D no
// quedó vacía, que #campo no quedó en negro y que no salió ningún aviso de error en pantalla
let REV = null;
async function revisarPaso(...a) { const r = await revisarPaso0(...a); if (REV) await REV.revisar(`paso ${a[0]}`); return r; }
async function revisarPaso0(n, ancho) {
  const g = await T("guia()");
  const v = JSON.parse(await evalua(`JSON.stringify((() => {
    const t = document.getElementById("paso-texto"), card = document.getElementById("pasos").getBoundingClientRect();
    const f = document.querySelector(".kit-senal"), fr = f && !f.hidden ? f.getBoundingClientRect() : null;
    const cerca = __probeta.E.modo === "ocular";
    const tapa = fr && fr.left < card.right && fr.right > card.left && fr.top < card.bottom && fr.bottom > card.top;
    const pista = document.getElementById("o-pista-guia"), campo = document.getElementById("o-campo");
    return { id: ${JSON.stringify(g.id)}, cerca, flecha: !!fr, tapa: !!tapa, dentro: fr ? fr.left >= 0 && fr.right <= innerWidth && fr.top >= 0 && fr.bottom <= innerHeight : null,
      cortado: cerca ? pista.scrollHeight > pista.clientHeight + 2 || pista.scrollWidth > pista.clientWidth + 2 : t.scrollHeight > t.clientHeight + 2,
      texto: cerca ? pista.textContent : t.textContent, campoCerca: campo && !campo.hidden };
  })())`));
  // en la mesa: flecha visible y sin tapar; de cerca: el texto del paso está en la pista y no se corta
  // 10 dic (estándar §3): en la mesa, además, la cámara ya muestra la pieza del paso y la flecha cae sobre ella
  if (!v.cerca) { for (let t = 0; t < 40 && (await T("viajando()")); t++) await w(100); await w(250); v.vista = await T("aLaVista()"); }
  const vis = !v.vista || (v.vista.dentro && v.vista.tocable && v.vista.libre && v.vista.flecha === true);
  const ok = v.cerca ? !v.cortado && v.texto.startsWith(`Paso ${g.paso + 1} de`) : v.flecha && !v.tapa && v.dentro && !v.cortado && vis;
  anota(`${ancho}: paso ${g.paso + 1} «${g.id}» — ${v.cerca ? "de cerca, texto completo" : "la pieza a la vista, la flecha sobre ella y el texto completo"}`, ok, ok ? {} : v);
  await foto(`${ancho === 412 ? "cel" : `cel${ancho}`}-guia-${String(g.paso + 1).padStart(2, "0")}-${g.id}.png`);
}
async function hastaQue(cond, ms = 15000) { for (let t = 0; t < ms; t += 100) { if (await cond()) return true; await w(100); } return false; }
const TLA = pruebaTlamatini({ evalua, gancho: "__probeta", anota, foto: (n) => foto(`${n}.png`) });
async function guiaCompleta(ancho, alto) {
  REV = crearRevisor({ cdp, evalua, gancho: "__probeta", campos: ["#campo"] });   // 10 dic: el revisor en los tres anchos, todos con DPR 3
  await guiaCompleta0(ancho, alto);
  if (REV) { const r = REV.resumen(); anota(`blindaje ${ancho} × ${alto} @3: en todo el Guíame nada queda en negro ni vacío y no sale ningún aviso de error`, r.fallas.length === 0 && r.vistas >= 10 && r.campos >= 1, r); REV = null; }
}
async function guiaCompleta0(ancho, alto) {
  await abrir(ancho, alto, true, undefined, 3);
  await evalua("document.getElementById('b-guia').click()"); await w(1400);
  const paso = async () => (await T("guia()")).id;
  const tocarProbeta = async (que = "probeta") => { const p = await T(`pantalla("${que}")`); await toque(p.x, p.y); await w(500); };
  // cuidado: revisar
  await revisarPaso(1, ancho);
  await tocarProbeta();
  // verter con el dedo en el vaso hasta 45–50 mL
  await revisarPaso(2, ancho);
  { const p = await T('pantalla("vaso")'); await puntero("abajo", p.x, p.y); await hastaQue(async () => (await E("agua")) >= 46); await puntero("arriba", p.x, p.y); await w(1200); }
  await revisarPaso(3, ancho);
  await tocarProbeta();
  await revisarPaso(4, ancho);
  // ojos: arrastrar hacia abajo en el dibujo hasta ojos a nivel
  for (let k = 0; k < 6 && !(await S("ojos_a_nivel")); k++) {
    const c = JSON.parse(await evalua("JSON.stringify(document.getElementById('campo').getBoundingClientRect())"));
    const o = await E("ojos"), d = Math.max(-c.height * 0.4, Math.min(c.height * 0.4, o * c.height * 0.4 / 120 / 1));
    await arrastrar(c.left + c.width * 0.25, c.top + c.height * 0.5, 0, d, 10);
  }
  await revisarPaso(5, ancho);
  // gotas: dedo en el gotero del dibujo hasta la raya de 50
  { const g = await T("pantallaGoteroCampo()"); await puntero("abajo", g.x, g.y); await hastaQue(async () => (await S("nivel")) >= 49.85, 30000); await puntero("arriba", g.x, g.y); await w(1500); }
  if ((await S("nivel")) > 50.2) { const g = await T("pantallaGoteroCampo()"); await sacarConGotero(g, 400); await w(1600); }
  await revisarPaso(6, ancho);
  anota(`${ancho}: el campo para escribir sale en la escala de cerca`, await hastaQue(() => evalua("!document.getElementById('o-campo').hidden"), 6000));
  await escribirGuia(r1(await S("nivel")), "#o-campo");
  await hastaQue(async () => (await E("modo")) === "normal", 4000);
  await revisarPaso(7, ancho);
  { const p = await T('pantalla("probeta")'); await arrastrar(p.x, p.y, -110, 30); }
  await TLA.predice("nivel", 2, `${ancho}: `);
  await revisarPaso(8, ancho);
  { const s = await T('pantalla("solido")'), b = await T('pantalla("boca")'); await arrastrar(s.x, s.y, b.x - s.x, b.y - s.y, 16); await w(1400); }
  await revisarPaso(9, ancho);
  await tocarProbeta("base");
  await revisarPaso(10, ancho);
  await tocarProbeta();                            // cerca2: de cerca
  await hastaQue(async () => (await paso()) !== "cerca2", 4000);
  if ((await paso()) === "ojos2") {               // el agua subió: ojos a nivel otra vez (si ya lo están, el paso se salta solo)
    await revisarPaso(11, ancho);
    for (let k = 0; k < 6 && !(await S("ojos_a_nivel")); k++) {
      const c = JSON.parse(await evalua("JSON.stringify(document.getElementById('campo').getBoundingClientRect())"));
      const o = await E("ojos"), d = Math.max(-c.height * 0.4, Math.min(c.height * 0.4, o * c.height * 0.4 / 120 / 1));
      await arrastrar(c.left + c.width * 0.25, c.top + c.height * 0.5, 0, d, 10);
    }
  }
  await hastaQue(async () => (await paso()) === "leer2", 4000);
  await revisarPaso(12, ancho);
  await escribirGuia(9, "#o-campo");
  await TLA.compara("nivel", 1, { nombre: `${ancho}: `, guardar: true });
  await hastaQue(async () => (await paso()) === "vaciar", 3000);
  if ((await E("modo")) === "ocular") await evalua("__probeta.cerrarOcular()");
  await w(600);
  await revisarPaso(11, ancho);
  for (let k = 0; k < 6 && (await E("inclinacion")) < 95; k++) { const q = await T('pantalla("probeta")'); await arrastrar(q.x, q.y, -130, 110, 16); }
  await w(1500);
  if ((await paso()) === "escurrir") await revisarPaso(12, ancho);
  await w(2500);
  if ((await paso()) === "guardar") await revisarPaso(13, ancho);
  await tocarProbeta("base");
  await w(800);
  const g = await T("guia()");
  anota(`${ancho}: Guíame completa con toques reales (17 pasos, sin derramar)`, g.paso === g.de && !(await E("derramado")), { g, derramado: await E("derramado"), err: (await T("sesion()")).errores });
  await foto(`${ancho === 412 ? "cel" : `cel${ancho}`}-guia-lista.png`);
}
if (va("guia")) {
  await guiaCompleta(412, 915);
  anota("Guíame cuenta los 17 pasos en la evidencia", (await T("sesion()")).pasos >= 17);
}
if (va("anchos")) for (const [a, h] of [[360, 800], [390, 844]]) await guiaCompleta(a, h);
// ---------------------------------------------------------------- el misterio (Tlamatini) y el cuaderno (Amatl)
if (va("tlamatini")) {
  await abrir(360, 800, true, "?bienvenida=0", 3);      // sin «captura»: después de «Empezar» sale el misterio
  await evalua("document.getElementById('empezar').click()");
  await TLA.misterio("cel-misterio");
}

// ---------------------------------------------------------------- lectura de cerca: paralaje, controles alternativos, lectura real
if (va("lectura")) {
  await cel();
  await empiezaVacia({ agua: 68, ojos: 60 });
  await evalua("__probeta.abrirOcular()"); await w(600);
  const info = () => evalua("document.getElementById('ocular-info').textContent");
  const parece = async () => +(/tocar ([\d.]+)/.exec(await info())?.[1]);
  const arriba = await parece();
  await foto("cel-lectura-ojos-arriba.png");
  await pon({ ojos: -60 }); await w(800);
  const abajo = await parece();
  await foto("cel-lectura-ojos-abajo.png");
  anota("paralaje: con los ojos arriba parece más; abajo, menos (como en la de verdad)", arriba > 68.3 && abajo < 67.7, { arriba, abajo });
  await evalua("document.getElementById('o-nivel').click()"); await w(300);
  anota("«Ojos a nivel»: se lee lo real", (await parece()) === 68 && /a la altura del agua/.test(await info()), { t: await info() });
  await foto("cel-lectura-a-nivel.png");
  const o1 = await E("ojos");
  await evalua("document.querySelector('.b-paso[data-control=mirar] button[data-ojos=\"1\"]').click()"); await w(150);
  await evalua("document.querySelector('.b-paso[data-control=mirar]').dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }))"); await w(200);
  anota("ojos: botón + y flecha ↑ suben 5 mm cada uno", (await E("ojos")) === o1 + 10);
  const a0 = await E("agua");
  await evalua("document.querySelector('.b-paso[data-control=gotero] button[data-gota=\"1\"]').click()"); await w(1500);
  anota("botón + del gotero: una gota", Math.abs((await E("agua")) - a0 - 0.05) < 1e-6, { agua: await E("agua") });
  await evalua("document.querySelector('.b-paso[data-control=gotero] button[data-gota=\"-1\"]').click()"); await w(200);
  anota("botón − del gotero: saca una gota", Math.abs((await E("agua")) - a0) < 1e-6);
  await evalua("document.getElementById('o-verter10').click()"); await w(200);
  anota("«+ 10 mL» vierte del vaso", Math.abs((await E("agua")) - a0 - 10) < 1e-6 && (await E("vaso")) === 190);
  await evalua("document.getElementById('o-verfoto').click()"); await w(400);
  anota("lectura real del archivo de datos (68 mL: 60 y 8 rayas)", /68 mL/.test(await evalua("document.getElementById('foto-pie').textContent")));
  await foto("cel-lectura-real.png");
  await evalua("document.getElementById('foto-otra').click()"); await w(300);
  anota("lectura real con sólido (piedra: 50 → 59)", /59 mL/.test(await evalua("document.getElementById('foto-pie').textContent")));
  await evalua("document.getElementById('foto-cerrar').click(); __probeta.cerrarOcular()"); await w(500);
  await empiezaVacia({ agua: 50, inclinacion: 0 });
  await evalua("__probeta.meterSolido()"); await w(1600);
  await evalua("__probeta.abrirOcular()"); await w(600);
  await foto("cel-lectura-golpe.png");
  await evalua("document.querySelector('#cajon-lista [data-muestra=otra]') || __probeta.abrirCajon(true)"); await w(200);
  await evalua("document.querySelector('#cajon-lista [data-muestra=otra]').click()"); await w(200);
  await abrir(1280, 720, false);
  await empiezaVacia({ agua: 37, ojos: 0 });
  await evalua("__probeta.abrirOcular()"); await w(600);
  await foto("pc-lectura.png");
}

// ---------------------------------------------------------------- Conocer: fichas y recorrido
if (va("conocer")) {
  await cel();
  await evalua("__probeta.modoConocer(true)");
  await vista("completa");
  const p = await T('pantalla("probeta")');
  await toque(p.x, p.y); await w(900);
  anota("Conocer: tocar la probeta abre su ficha (no la mueve)", !!(await T("seleccion()")) && (await E("inclinacion")) === 0 && (await E("modo")) === "normal", { sel: await T("seleccion()") });
  await foto("cel-ficha.png");
  await evalua("__probeta.abrirRecorrido()"); await w(1300);
  await foto("cel-recorrido-1.png");
  const n = await T("fichas()");
  for (let k = 1; k < n; k++) { await evalua(`__probeta.irParte(${k})`); await w(1200); if (k === 3 || k === n - 1) await foto(`cel-recorrido-${k + 1}.png`); }
  anota(`recorrido de las ${n} fichas`, n === 7 && (await evalua("document.getElementById('rec-num').textContent")) === `${n} de ${n}`);
  await abrir(1280, 720, false);
  await evalua("__probeta.modoConocer(true)"); await evalua("__probeta.ficha('probeta_protector')"); await w(900);
  await foto("pc-ficha.png");
}

// ---------------------------------------------------------------- Ponte a prueba, los dos retos y la evidencia
if (va("prueba")) {
  await cel();
  await evalua("__probeta.prueba().abrir(true)"); await w(400);
  await foto("cel-prueba.png");
  const preguntas = await T("L.preguntas.length");
  for (let k = 0; k < preguntas; k++) {          // las opciones vienen revueltas: se busca la buena por su índice original
    await evalua(`(() => { const q = __probeta.L.preguntas.find((p) => p[0] === document.getElementById("prueba-q").textContent) || __probeta.L.preguntas.find((p) => document.getElementById("prueba-cuerpo").textContent.includes(p[0]));
      [...document.querySelectorAll("#prueba-cuerpo .prueba-op")].find((b) => +b.dataset.k === q[2]).click(); })()`); await w(250);
    await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Siguiente|Ver resultado/.test(b.textContent))?.click()"); await w(250);
  }
  const ex = (await T("sesion()")).examenes.at(-1);
  anota(`examen: todas bien (${preguntas} de secundaria)`, ex && ex.bien === preguntas && ex.de === preguntas, { ex });
  await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Reto práctico/.test(b.textContent))?.click()"); await w(300);
  await foto("cel-reto-texto.png");
  const empezar = async () => { await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Empezar reto|Repetir reto/.test(b.textContent))?.click()"); await w(900); };
  await empezar();
  anota("reto 1 (justo_37) activo: probeta vacía, 37 pedidos, ojos arriba", (await evalua("__probeta.prueba().reto.activo")) && (await T("reto()")) === "justo_37" && (await S("nivel")) === 0 && (await E("ojos")) === 90);
  // como el alumno: vierte con el vaso, termina con el gotero, ojos a nivel, escribe
  { const p = await T('pantalla("vaso")'); await puntero("abajo", p.x, p.y); await hastaQue(async () => (await E("agua")) >= 33); await puntero("arriba", p.x, p.y); await w(1200); }
  { const p = await T('pantalla("probeta")'); await toque(p.x, p.y); await w(600); }
  { const g = await T("pantallaGoteroCampo()"); await puntero("abajo", g.x, g.y); await hastaQue(async () => (await S("nivel")) >= 36.85, 40000); await puntero("arriba", g.x, g.y); await w(1500); }
  await ajustarA37();
  await foto("cel-reto-37-cerca.png");
  let r = await escribir(r1(await S("nivel")));
  const r1d = (await T("sesion()")).retos;
  anota("reto «justo_37»: escribir con los ojos arriba lo pierde y dice que faltó", r1d.length === 1 && r1d[0].ok === false && /ojos a la altura/i.test(await evalua("document.getElementById('prueba-cuerpo').textContent")), { r, r1d });
  await evalua("document.getElementById('respuesta-cerrar').click(); __probeta.cerrarOcular()"); await w(300);
  await foto("cel-reto-fallado.png");
  await empezar();
  { const p = await T('pantalla("vaso")'); await puntero("abajo", p.x, p.y); await hastaQue(async () => (await E("agua")) >= 33); await puntero("arriba", p.x, p.y); await w(1200); }
  { const p = await T('pantalla("probeta")'); await toque(p.x, p.y); await w(600); }
  { const g = await T("pantallaGoteroCampo()"); await puntero("abajo", g.x, g.y); await hastaQue(async () => (await S("nivel")) >= 36.85, 40000); await puntero("arriba", g.x, g.y); await w(1500); }
  await ajustarA37();
  await evalua("document.getElementById('o-nivel').click()"); await w(300);
  r = await escribir(r1(await S("nivel")));
  const r2 = (await T("sesion()")).retos;
  anota("reto «justo_37»: vaso, gotero, ojos a nivel y escribir: logrado", r2.length === 2 && r2[1].ok === true, { r2, nivel: await S("nivel"), err: (await T("sesion()")).errores });
  await foto("cel-reto-logrado.png");
  await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Siguiente reto/.test(b.textContent))?.click()"); await w(300);
  anota("al lograrlo, «Siguiente reto» lleva a «piedra»", (await T("reto()")) === "piedra");
  await empezar();
  anota("reto «piedra»: arranca vacía, con la piedra en la mesa y pregunta el volumen", (await E("pregunta")) === "volumen" && (await S("nivel")) === 0);
  { const p = await T('pantalla("vaso")'); await puntero("abajo", p.x, p.y); await hastaQue(async () => (await E("agua")) >= 40); await puntero("arriba", p.x, p.y); await w(1200); }
  { const p = await T('pantalla("probeta")'); await arrastrar(p.x, p.y, -110, 30); }
  { const s = await T('pantalla("solido")'), b = await T('pantalla("boca")'); await arrastrar(s.x, s.y, b.x - s.x, b.y - s.y, 16); await w(1400); }
  { const p = await T('pantalla("base")'); await toque(p.x, p.y); await w(500); }
  { const p = await T('pantalla("probeta")'); await toque(p.x, p.y); await w(600); }
  await evalua("document.getElementById('o-nivel').click()"); await w(300);
  await foto("cel-reto-piedra.png");
  r = await escribir(9);
  const r3 = (await T("sesion()")).retos;
  anota("reto «piedra»: inclinada, resbala, de pie y escribe 9 mL: logrado", r3.length === 3 && r3[2].ok === true, { r3, err: (await T("sesion()")).errores, txt: (await evalua("document.getElementById('prueba-cuerpo').textContent")).slice(0, 300) });
  await evalua("__probeta.prueba().abrir(false)"); await evalua("__probeta.abrirResumen(true)"); await w(400);
  await foto("cel-resumen.png");
  const txt = await evalua("document.getElementById('resumen-lista').textContent");
  anota("resumen con los errores de esta página y las lecturas escritas", /Lecturas escritas/.test(txt) && /logrados3 \/ 2/.test(txt) && /paralaje\)1/.test(txt) && !/burbujas/i.test(txt), { txt: txt.slice(0, 600) });
}

// ---------------------------------------------------------------- compu: mouse
if (va("extras")) {
  await abrir(1280, 720, false);
  await empiezaVacia({ agua: 50 });
  await vista("completa");
  const p = await T('pantalla("probeta")');
  await arrastrar(p.x, p.y, -90, 20);
  anota("compu: arrastrar la boca con el mouse inclina la probeta", (await E("inclinacion")) > 15, { i: await E("inclinacion") });
  await evalua("__probeta.ponerDePie(); __probeta.abrirGuia(true)"); await w(1400);
  await foto("pc-guiame.png");
  anota("compu: la tarjeta de Guíame no tapa la probeta", await evalua("(() => { const t = document.getElementById('pasos').getBoundingClientRect(), b = __probeta.pantalla('probeta'); return !(b.x > t.left && b.x < t.right && b.y > t.top && b.y < t.bottom); })()"));
}

anota("sin errores en la consola", !consola.length && !(await evalua("(window.__errores || []).length")), { consola: consola.slice(0, 8), pagina: await evalua("JSON.stringify(window.__errores || [])") });
const malos = res.filter((r) => !r.ok);
writeFileSync(join(SALIDA, "resultado.json"), JSON.stringify({ fecha: new Date().toISOString(), ok: res.length - malos.length, fallas: malos.length, res }, null, 2));
console.log(`\n${res.length - malos.length} ok, ${malos.length} fallas`);
ch.kill(); srv.close(); process.exit(malos.length ? 1 : 0);
