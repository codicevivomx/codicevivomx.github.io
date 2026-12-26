// captura-ph.mjs — Prueba la página del pH en Chrome sin ventana (CDP, sin dependencias; Node ≥ 22), como
// captura-probeta.mjs: celular vertical (360 × 800, 390 × 844, 412 × 915; DPR 2.625, táctil) y compu (1280 × 720).
//     node plantilla/modelos/tiras-ph/fuentes/captura-ph.mjs [carpeta de salida]
//     (por defecto %TEMP%\carril-C\ph-capturas; al repo van en webp a la mitad: fuentes/capturas-pagina/)
// env: PUERTO (8003, carril C) · SITIO: carpeta que tiene kit/ (por defecto plantilla/interactivos/).
//      SOLO=grupo[,grupo]: arranque | toques | errores | guia | carta | conocer | prueba | anchos | extras · guia-pc (Guíame completo con ratón a 1366 × 768; solo si se pide)
// Revisa: arranque sin errores, toques reales en el 3D (sacar tira, gotero, gota, comparar arrastrando la tira, tirar,
// el gotero de plástico del vaso), cada error con su consecuencia y su conteo, Guíame completa con el archivo de datos y
// su texto (prueba del alumno nuevo: flecha y contorno visibles, nada cortado), la carta de cerca, Conocer, Ponte a
// prueba, los dos retos y la evidencia.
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
import { crearRevisor, leerPNG } from "../../kit-instrumentos/fuentes/blindaje.mjs";
import { pruebaTlamatini } from "../../kit-instrumentos/fuentes/tlamatini-pieza.mjs";
import { abrirChrome } from "../../kit-instrumentos/fuentes/chrome-temporal.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url));
const PAGINA = join(AQUI, "..", "..", "..", "interactivos", "ph");
const SITIO = process.env.SITIO || join(PAGINA, "..");
const PUERTO = +(process.env.PUERTO || 8003);
const SALIDA = process.argv[2] || join(tmpdir(), "carril-C", "ph-capturas");
const SOLO = (process.env.SOLO || "").split(",").filter(Boolean);
const va = (g) => !SOLO.length || SOLO.includes(g);
mkdirSync(SALIDA, { recursive: true });
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".glb": "model/gltf-binary", ".webp": "image/webp", ".json": "application/json", ".woff2": "font/woff2" };
const srv = createServer((q, r) => {
  const u = decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html");
  const f = u.startsWith("/ph/") ? join(PAGINA, u.slice(4)) : join(SITIO, /^\/(interfaz|pagina)\//.test(u) ? ".." : "", u);      // la interfaz 1.0 y su letra viven junto a interactivos/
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
  await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/ph/index.html${conCalidad(consulta)}` });
  for (let i = 0; i < 80; i++) { if (await evalua("!!window.__ph && (__ph.listo() || !document.getElementById('portada').hidden)").catch(() => false)) break; await w(400); }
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
const T = (expr) => evalua(`JSON.stringify(__ph.${expr})`).then((t) => (t === undefined ? undefined : JSON.parse(t)));
const E = (campo) => T(`E.${campo}`);
const errores = async (e) => (await T("sesion()")).errores[e] || 0;
const res = [];
const anota = (prueba, ok, extra = {}) => { res.push({ prueba, ok: !!ok, ...extra }); console.log(ok ? "ok " : "FALLA", prueba, Object.keys(extra).length ? JSON.stringify(extra) : ""); };
const vista = async (n) => { await evalua(`__ph.irA("${n}", true)`); await w(900); };
async function quieto(ms = 20000) { await w(350); for (let t = 0; t < ms; t += 200) { if (await T("quieto()")) return true; await w(200); } return false; }
const aviso = () => evalua("(() => { const a = document.getElementById('aviso'), o = document.getElementById('o-aviso'); return !a.hidden ? document.getElementById('aviso-texto').textContent : !o.hidden ? o.textContent : ''; })()");

{
  const igual = (a, b) => { try { return readFileSync(a).equals(readFileSync(b)); } catch { return false; } };
  const malas = COPIAS.filter(([de, a]) => !igual(de, join(PAGINA, a))).map(([, a]) => a);
  anota("la página trae copias idénticas de los datos, la portada y los 2 .glb", malas.length === 0, { malas });
}

if (va("arranque")) {
  await abrir(412, 915, true, "");
  await foto("cel-portada.png");
  await evalua("document.getElementById('empezar').click()");
  for (let i = 0; i < 60 && !(await evalua("__ph.listo()")); i++) await w(400);
  await w(2000);
  anota("arranca desde la portada", await evalua("__ph.listo() && document.getElementById('cargando').hidden"));
  anota("el kit entiende todo el archivo de datos", (await T("L.faltan")).length === 0 && (await T("L.sinEntender")).length === 0, { faltan: await T("L.faltan"), sinEntender: await T("L.sinEntender") });
  anota("pH de los frascos", true, { v: await T("ph('vinagre')"), l: await T("ph('limon')"), a: await T("ph('agua')"), j: await T("ph('agua_jabonosa')"), b: await T("ph('bicarbonato')") });
  anota("medidas", true, await T("medidas()"));
  await evalua("document.getElementById('bienvenida-saltar')?.click()"); await w(400);      // la bienvenida oscurece la mesa, y el misterio que sigue también
  await evalua("document.querySelector('#misterio button[value=explorar]')?.click()"); await w(400);
  await foto("cel-inicio.png");
  { const o = await T("orilla()"); anota("la orilla del nivel se marca en los cinco frascos y el vaso (si falla, cambió kit/liquido.js)", o.faltan === 0 && o.marcados === 6, o); }
  for (const v of ["frascos", "tira"]) { await vista(v); await foto(`cel-vista-${v}.png`); }
  await vista("frascos");
  { const a = await T('nivelEn("vinagre")'), r = await cdp("Page.captureScreenshot", { format: "png", clip: { x: 0, y: a.y - 80, width: VP.w, height: 160, scale: 1 } }); writeFileSync(join(SALIDA, "cel-nivel-frascos.png"), Buffer.from(r.result.data, "base64")); }
  for (const id of ["agua", "vinagre", "limon", "agua_jabonosa", "bicarbonato"]) {   // en una columna de 20 px sobre el nivel, la raya es más oscura que lo de arriba y lo de abajo
    const p = await T(`nivelEn("${id}")`), r = await cdp("Page.captureScreenshot", { format: "png", clip: { x: p.x - 1, y: p.y - 10, width: 2, height: 20, scale: 1 } });
    const { w: an, h: al, n, d } = leerPNG(Buffer.from(r.result.data, "base64")), fila = [];
    for (let y = 0; y < al; y++) { let s = 0; for (let x = 0; x < an; x++) { const i = (y * an + x) * n; s += 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; } fila.push(s / an); }
    const media = (a, b) => { const t = fila.slice(Math.round(al * a), Math.round(al * b)); return t.reduce((x, y) => x + y, 0) / t.length; };
    const raya = Math.min(...fila.slice(Math.round(al * 0.3), Math.round(al * 0.7))), arriba = media(0, 0.25), abajo = media(0.75, 1);
    anota(`el nivel se distingue en el frasco: ${id}`, Math.min(arriba, abajo) - raya >= 20, { x: Math.round(p.x), y: Math.round(p.y), raya: Math.round(raya), arriba: Math.round(arriba), abajo: Math.round(abajo) });
  }
  await abrir(1280, 720, false);
  await foto("pc-inicio.png");
}
// ---------------------------------------------------------------- toques reales en el 3D (cel)
const P = (que) => T(`pantalla(${JSON.stringify(que)})`);
async function tocarEn(que, nombre) { const p = await P(que); if (!p) { anota(`${nombre || que}: se encuentra en pantalla`, false); return false; } await toque(p.x, p.y); await quieto(); return true; }
async function arrastrarDe(que, a, pasos = 14) { const p = await P(que), q = typeof a === "string" ? await P(a) : a; if (!p || !q) return false; await arrastrar(p.x, p.y, q.x - p.x, q.y - p.y, pasos); await quieto(); return true; }
const limpio = (o = {}) => evalua(`(__ph.abrirGuia(false), __ph.abrirCerca && __ph.cerrarCerca(), __ph.empezarDe(${JSON.stringify(o)}), true)`).then(quieto);
const cerca = () => evalua("!document.getElementById('ocular').hidden");
async function cartaA(n) {                          // en la carta de cerca: arrastra la tira junto al campo n
  const a = await T("pantallaCarta('tira')"), b = await T(`pantallaCarta(${n})`);
  await arrastrar(a.x, a.y, b.x - a.x, b.y - a.y, 10); await w(300);
}
async function anotarCon(clas) { await w(500); await evalua(`document.querySelector('.o-anotar[data-clas=${clas}]').click()`); await w(400); }
// mide una sustancia completa con toques reales: tira, gotero, gota, regresar, comparar, anotar, volver, tirar
async function medir(id, campo, clas, { foto: f } = {}) {
  if ((await E("tira")) !== "ninguna") await arrastrarDe("tira", "bote");
  await tocarEn("envase");
  await tocarEn(`frasco:${id}`);
  await tocarEn("gotero");
  await tocarEn(`frasco:${id}`);
  await tocarEn("tira");
  if (f) await foto(`${f}-carta.png`);
  await cartaA(campo);
  await anotarCon(clas);
  await evalua("document.getElementById('o-volver').click()"); await w(900);
}
if (va("toques")) {
  await cel();
  anota("abre sin la bienvenida encima (captura)", await evalua("!document.querySelector('.kit-bienvenida:not([hidden])')"));
  await tocarEn("envase");
  anota("tocar el envase saca una tira seca al azulejo", (await E("tira")) === "seca" && (await E("envase_cerrado")) === false);
  await foto("cel-tira-nueva.png");
  await tocarEn("frasco:vinagre");
  anota("tocar el frasco saca su gotero sobre la tira", (await E("gotero_fuera")) === "vinagre" && (await E("gotero_sobre")) === "la_tira");
  await foto("cel-gotero-fuera.png");
  await tocarEn("gotero");
  anota("tocar el gotero deja caer UNA gota en la zona", (await E("gotas_en_la_tira")) === 1 && (await E("tira")) === "mojada" && (await E("tira_de")) === "vinagre", { gotas: await E("gotas_en_la_tira") });
  await foto("cel-gota.png");
  await tocarEn("frasco:vinagre");
  anota("tocar el frasco otra vez regresa el gotero, limpio", (await E("gotero_fuera")) === "nada" && !(await T("FR.vinagre.contaminado")));
  await tocarEn("tira");
  anota("tocar la tira abre la carta de cerca", await cerca());
  anota("la carta dice en pantalla que es ilustrativa", await evalua("(() => { const p = document.querySelector('.carta-ilustrativa'), r = p?.getBoundingClientRect(); return !!r && r.height > 0 && r.top >= 0 && /usa la de tu envase/.test(p.textContent); })()"));
  await foto("cel-carta.png");
  const a = await T("pantallaCarta('tira')"), b = await T("pantallaCarta(3)");
  await puntero("abajo", a.x, a.y); for (let k = 1; k <= 8; k++) { await puntero("mover", a.x + (b.x - a.x) * k / 8, a.y + (b.y - a.y) * k / 8); await w(40); }
  await foto("cel-carta-arrastrando.png");
  await puntero("arriba", b.x, b.y); await w(400);
  anota("arrastrar la tira la deja junto al 3 de la carta", (await E("posicion_en_la_carta")) === 3);
  await foto("cel-carta-junto.png");
  await anotarCon("acido");
  anota("«Ácido» anota el vinagre con pH 3 en la tabla", (await E("medido_vinagre")) === true && (await T("E.tabla.vinagre.ph")) === 3 && (await E("tira")) === "anotada");
  await evalua("document.getElementById('o-volver').click()"); await w(900);
  await arrastrarDe("tira", "bote");
  anota("arrastrar la tira al bote la tira", (await E("tira")) === "ninguna");
  await tocarEn("envase");
  anota("con el envase abierto se saca otra tira", (await E("tira")) === "seca");
  // la tapa: un toque en ella cierra el envase
  const pt = await P("tapa");
  if (pt) { await toque(pt.x, pt.y); await quieto(); }
  anota("tocar la tapa roja cierra el envase", (await E("envase_cerrado")) === true, { pt });
  // el vaso chico: gotas de vinagre y de bicarbonato con el gotero sobre el vaso; burbujas; la pipeta mide
  await arrastrarDe("tira", "bote");
  await tocarEn("frasco:vinagre");
  anota("sin tira, el gotero sale sobre el vaso chico", (await E("gotero_sobre")) === "el_vaso");
  for (let k = 0; k < 10; k++) { const p = await P("gotero"); await toque(p.x, p.y); await w(150); }
  await quieto();
  anota("10 toques: 10 gotas de vinagre en el vaso", (await E("vaso_vinagre_gotas")) === 10, { n: await E("vaso_vinagre_gotas") });
  await tocarEn("frasco:vinagre");
  await tocarEn("frasco:bicarbonato");
  const g = await P("gotero"); await sostener(g.x, g.y, 3500); await w(200);
  const nb = await E("vaso_bicarbonato_gotas");
  anota("sostener el gotero de bicarbonato: gotas seguidas y burbujas", nb >= 4 && (await T("VC.m.burbujas")) > 0, { nb, burbujas: await T("VC.m.burbujas") });
  await foto("cel-burbujas.png");
  // la cámara se acercó a ver las burbujas: los frascos vuelven a verse cuando regresa sola (lo halló D el 25 dic)
  const t0 = Date.now(), regreso = await quieto(), ms = Date.now() - t0;
  anota("al soltar el gotero, la cámara regresa sola a toda la mesa en menos de 6 s", regreso && ms < 6000 && (await T("vasoCerca()")).vista === "completa", { ms, ...(await T("vasoCerca()")) });
  await tocarEn("frasco:bicarbonato");
  await tocarEn("envase");
  await tocarEn("pipeta");
  await quieto(30000);
  anota("la pipeta toma del vaso y pone una gota en la tira", (await E("tira")) === "mojada" && (await E("tira_de")) === "mezcla" && (await E("tiras_vaso")) === 1, { tira_de: await E("tira_de") });
  await foto("cel-tira-del-vaso.png");
  await abrir(360, 800, true);
  await medir("limon", 2, "acido", { foto: "cel360-limon" });
  anota("a 360: el limón se mide con toques y queda en la tabla", (await E("medido_limon")) === true);
}
// ---------------------------------------------------------------- los motores: la punta y la carta con Maitl, el cuaderno de Amatl, el pellizco
if (va("niveles")) {      // Tlahcuilo: los tres niveles, sin recargar y sin perder nada
  const N = JSON.parse(readFileSync(join(PAGINA, "niveles.json"), "utf8")), viejas = Object.keys(N.niveles).filter((n) => N.huellas[n] !== huella(PAQUETES.mesa, n));
  anota("los paquetes de los tres niveles son de los modelos de hoy (si no: armar-paquetes.mjs)", viejas.length === 0, { viejas });
  await abrir(433, 872, true); await quieto(); await tocarEn("envase"); await tocarEn("frasco:limon"); { const p = await P("gotero"); await toque(p.x, p.y); } await quieto();
  const como = async () => JSON.stringify([await E("tira"), await E("ph_de_la_tira"), await E("gotero_fuera"), await evalua("__ph.mundo().ver('tira').volumen_mL")]), antes = await como(), se = /** @type {Record<string, any>} */ ({});
  for (const n of ["ligera", "alta", "deluxe"]) {
    await evalua(`(__ph.tla().elegir("${n}"), true)`); let llego = false; for (let k = 0; k < 300 && !llego; k++) { llego = await evalua(`__ph.tla().nivel === "${n}" && !__ph.tla().cambiando`); await w(200); } await w(1000); const v0 = consola.length;
    for (const v of ["completa", "tira"]) { await evalua(`document.querySelector('[data-vista=${v}]').click()`); await w(1500); await foto(`cel433-${n}-${v}.png`); }
    const p = await P("gotero"); se[n] = { llego, tocable: await evalua(`__ph.bajo?.(${p?.x}, ${p?.y})?.control === "gotero"`), avisos: consola.length - v0 };
  }
  anota("ligera, alta y deluxe entran sin recargar y se sigue tocando igual", Object.values(se).every((x) => x.llego && x.tocable && !x.avisos), se); anota("al cambiar de nivel no se pierde nada", (await como()) === antes, { antes, luego: await como() });
}
if (va("motores")) {
  await abrir(433, 872, true, "?captura=1&cuaderno=1");
  const M = () => T("maitl()"); anota("Maitl: los controles están bien declarados", (await M()).revisar.length === 0, { revisar: (await M()).revisar });
  await tocarEn("envase"); await tocarEn("frasco:bicarbonato");
  const g0 = await P("gotero"); await puntero("abajo", g0.x, g0.y); for (let k = 1; k <= 4; k++) { await puntero("mover", g0.x, g0.y + k * 4); await w(40); }
  const m1 = await M(); await foto("cel433-punta-cerca.png"); await puntero("arriba", g0.x, g0.y + 16); await quieto();
  anota("la punta baja con el dedo y, si no llega, no toca nada", m1.punta.valor > 0 && (await E("punta_toco")) === false && (await errores("tocar_con_la_punta")) === 0, { punta: m1.punta.valor });
  await puntero("abajo", g0.x, g0.y); for (let k = 1; k <= 14; k++) { await puntero("mover", g0.x, g0.y + k * 10); await w(30); }
  const m2 = await M(); await foto("cel433-punta-toca.png"); await puntero("arriba", g0.x, g0.y + 140); await quieto();
  anota("si llega, toca una sola vez y se cuenta", m2.punta.tope === -1 && (await E("punta_toco")) === true && (await errores("tocar_con_la_punta")) === 1, { punta: m2.punta });
  await evalua("__ph.empezarDe({ frascos_nuevos: true })"); await quieto(); await tocarEn("envase"); await tocarEn("frasco:agua"); await evalua("document.querySelector('[data-vista=tira]').click()"); await w(1100); { const p = await P("gotero"); await puntero("abajo", p.x, p.y); await w(60); await puntero("arriba", p.x, p.y); for (let k = 0; k < 8; k++) { await w(160); await foto(`cel433-moja-${k}.png`); } } await evalua("document.querySelector('[data-vista=completa]').click()"); await w(1100); await quieto(); await tocarEn("frasco:agua"); await tocarEn("tira");
  await evalua("(window.__vibra = [], navigator.vibrate = (ms) => (window.__vibra.push(ms), true))");
  const a = await T("pantallaCarta('tira')"), b = await T("pantallaCarta(8)"), c = await T("pantallaCarta(12)");
  await puntero("abajo", a.x, a.y); for (let k = 1; k <= 5; k++) { await puntero("mover", a.x + (b.x - a.x) * k / 5, a.y + (b.y - a.y) * k / 5); await w(60); } for (let k = 1; k <= 12; k++) { await puntero("mover", b.x + (c.x - b.x) * k / 12, c.y); await w(90); }
  await puntero("arriba", c.x, c.y); await w(300);
  anota("la carta da un clic por campo al pasar la tira", (await E("posicion_en_la_carta")) === 12 && JSON.parse(await evalua("JSON.stringify(window.__vibra)")).length >= 4, { pos: await E("posicion_en_la_carta"), vibra: await evalua("JSON.stringify(window.__vibra)") });
  await evalua("document.getElementById('o-volver').click()"); await w(700);
  // lo que cambió de camino al pasar a Ollin: contaminar, reusar, lavar y frascos nuevos
  const ver = async (/** @type {string} */ id) => JSON.parse(await evalua(`JSON.stringify(__ph.mundo().ver("${id}"))`));
  await evalua("__ph.empezarDe({ frascos_nuevos: true })"); await quieto(); await tocarEn("envase"); await tocarEn("frasco:vinagre"); { const p = await P("gotero"); await toque(p.x, p.y); } await quieto(); await tocarEn("frasco:vinagre");
  const t1 = await ver("tira"), v1 = await ver("vinagre"); anota("una gota: 0.05 mL pasan del frasco a la tira", Math.abs(t1.volumen_mL - 0.05) < 1e-9 && Math.abs(v1.volumen_mL - 19.95) < 1e-9, { tira: t1.volumen_mL, frasco: v1.volumen_mL });
  await tocarEn("frasco:bicarbonato"); await arrastrarDe("gotero", "punto_tira"); { const p = await P("gotero"); await puntero("abajo", p.x, p.y); for (let k = 1; k <= 14; k++) { await puntero("mover", p.x, p.y + k * 10); await w(30); } await puntero("arriba", p.x, p.y + 140); } await quieto();
  const pu = await ver("punta"), t2 = await ver("tira"); anota("reusar y tocar: la tira trae las dos sustancias y la punta se lleva de la primera", t2.mL.vinagre > 0 && t2.mL.bicarbonato > 0 && pu.mL.vinagre > 0 && (await E("tira_reusada")) === true && (await E("ph_de_la_tira")) === 0, { tira: t2.mL, punta: pu.mL });
  await tocarEn("frasco:bicarbonato"); await quieto(); const b1 = await ver("bicarbonato"), pu2 = await ver("punta"); anota("al regresarlo, eso queda en el frasco: contaminado, y la punta limpia", b1.mL.vinagre > 0 && pu2.volumen_mL === 0 && (await T("FR.bicarbonato.contaminado")) === true, { bicarbonato: b1.mL });
  await evalua("__ph.abrirCajon(true)"); await evalua("document.querySelector('#cajon-lista [data-accion=frascos]').click()"); await w(300); const b2 = await ver("bicarbonato"); anota("«Frascos nuevos»: 20 mL limpios", b2.volumen_mL === 20 && b2.mL.vinagre === 0 && (await E("frascos_contaminados")) === 0, { b2: b2.mL });
  await arrastrarDe("tira", "bote"); await quieto(); anota("al tirar la tira no queda nada en ella", (await ver("tira")).volumen_mL === 0);
  await evalua("__ph.unaGotaDe('limon')"); await w(2300); await quieto(); const va = await ver("vaso"); await evalua("__ph.abrirCajon(true)"); await evalua("document.querySelector('#cajon-lista [data-accion=lavar]').click()"); await w(300); const vb = await ver("vaso");
  anota("lavar el vaso chico lo deja vacío y sin pH", va.mL.limon > 0 && vb.volumen_mL === 0 && vb.ph === null && vb.carbono_mol === 0, { antes: va.mL, despues: vb.volumen_mL });
  // el cuaderno: burbujas, el vinagre neutro y la escala en orden
  await evalua("__ph.empezarDe({ frascos_nuevos: true })"); await quieto();
  for (const [id, n, clas] of [["limon", 2, "acido"], ["vinagre", 3, "acido"], ["agua", 7, "neutro"], ["bicarbonato", 8, "basico"], ["agua_jabonosa", 10, "basico"]]) { await evalua(`__ph.nuevaTira(); __ph.unaGotaDe("${id}")`); await w(2300); await quieto(); await evalua(`__ph.abrirCerca(); __ph.ponerEnCarta(${n}); __ph.anotar("${clas}"); __ph.cerrarCerca(); __ph.tirarTira()`); await w(900); }
  await evalua("for (const id of ['limon', 'vinagre', 'agua', 'bicarbonato', 'agua_jabonosa']) __ph.ordenar(id); __ph.abrirTabla(false)");
  await tocarEn("frasco:vinagre"); for (let k = 0; k < 4; k++) { const p = await P("gotero"); await toque(p.x, p.y); await w(200); } await tocarEn("frasco:vinagre");
  await tocarEn("frasco:bicarbonato"); { const p = await P("gotero"); await puntero("abajo", p.x, p.y); const ve = /** @type {any[]} */ ([]); for (let k = 0; k < 9; k++) { await w(220); await foto(`cel433-burb-${k}.png`); ve.push(JSON.parse(await evalua("JSON.stringify(__ph.vasoCerca())"))); } anota("mientras burbujea, la cámara se acerca al vaso y hay burbujas y espuma", ve.some((x) => x.vista === "vaso" && x.vivas > 5 && x.espuma > 0.05), ve.at(-1)); await puntero("arriba", p.x, p.y); } await w(600); await foto("cel433-burbujas.png"); { let volvio = false; for (let k = 0; k < 60 && !volvio; k++) { await w(250); volvio = (await evalua("__ph.vasoCerca().vista")) === "completa"; } await quieto(); anota("al terminar la reacción, la cámara regresa sola a toda la mesa", volvio); }      // cuadro por cuadro (regla 15)
  anota("Ollin: la página lee el pH y las burbujas del mundo", (await evalua("__ph.mundo().fallas")) === 0 && (await evalua("Math.abs(__ph.mundo().ver('vaso').ph - __ph.ph('mezcla'))")) < 1e-9 && (await evalua("__ph.mundo().ver('vaso').burbujas_mol_s")) > 0, { vaso: await evalua("JSON.stringify(__ph.mundo().ver('vaso'))") }); await tocarEn("frasco:bicarbonato");
  await w(1200); const pags = JSON.parse(await evalua("__ph.cuaderno().paginas().then((l) => JSON.stringify(l.map((q) => ({ h: q.hallazgo || null, foto: !!q.imagen, d: q.datos }))))"));
  anota("Amatl: quedan las burbujas y la escala en orden, con su imagen", ["burbujas", "escala_en_orden"].every((h) => pags.some((q) => q.h === h && q.foto && q.d.length)), { pags });
  await evalua("__ph.cuaderno().abrir()"); await w(900); await foto("cel433-cuaderno.png"); await evalua("document.querySelector('.cv-amatl-cuerpo').scrollTo(0, 420)"); await w(300); await foto("cel433-cuaderno-2.png"); await evalua("document.querySelector('dialog.cv-amatl')?.close()");
}
// ---------------------------------------------------------------- cada error con su consecuencia y su conteo (cel)
async function tiraCon(id, gotas = 1) {              // tira nueva con gotas de id (toques reales); deja el gotero en su frasco
  if ((await E("tira")) !== "ninguna") await arrastrarDe("tira", "bote");
  await tocarEn("envase"); await tocarEn(`frasco:${id}`);
  for (let k = 0; k < gotas; k++) { const p = await P("gotero"); await toque(p.x, p.y); await w(250); }
  await quieto(); await tocarEn(`frasco:${id}`);
}
if (va("errores")) {
  await cel();
  await tiraCon("agua", 5);
  anota("chorro: 5 gotas empapan la tira, escurre y se cuenta", (await errores("chorro")) === 1 && (await T("TIRA.gotas")) === 5 && (await aviso()).length > 0, { aviso: await aviso() });
  await foto("cel-error-chorro.png");
  await tiraCon("vinagre");
  await arrastrarDe("tira", "boca:limon");
  anota("sumergir: meter la tira al limón lo contamina y se cuenta (solo sumergir)", (await errores("sumergir")) === 1 && (await errores("reusar")) === 0 && (await T("FR.limon.contaminado")) === true, { aviso: await aviso() });
  await foto("cel-error-sumergir.png");
  await tiraCon("agua");
  await arrastrarDe("zona", { x: 200, y: 600 });
  anota("dedos: agarrar la tira por la zona deja mancha y se cuenta", (await errores("dedos")) === 1 && (await E("zona_tocada")) === true && /dedo|piel/i.test(await aviso()), { aviso: await aviso() });
  await tiraCon("vinagre");
  await tocarEn("frasco:agua");
  anota("con la tira mojada de vinagre, el gotero de agua sale sobre el vaso (no sobre la tira)", (await E("gotero_sobre")) === "el_vaso");
  await arrastrarDe("gotero", "punto_tira");
  const pg = await P("gotero"); await toque(pg.x, pg.y); await quieto();
  anota("reusar: otra gota en la tira usada mezcla colores y se cuenta", (await errores("reusar")) === 1 && (await E("tira_reusada")) === true, { aviso: await aviso() });
  await foto("cel-error-reusar.png");
  await tocarEn("frasco:agua");
  await evalua("__ph.empezarDe({ frascos_nuevos: true })"); await quieto();
  await tocarEn("envase"); await tocarEn("frasco:bicarbonato");
  const pb = await P("gotero"); await arrastrar(pb.x, pb.y, 0, 140, 10); await quieto();
  anota("tocar con la punta: arrastrar el gotero hacia abajo toca la tira y se cuenta", (await errores("tocar_con_la_punta")) === 1 && (await E("punta_toco")) === true);
  await tocarEn("frasco:bicarbonato");
  anota("…y al regresarlo, el frasco de bicarbonato queda contaminado", (await T("FR.bicarbonato.contaminado")) === true);
  await evalua("__ph.empezarDe({ frascos_nuevos: true })"); await quieto();
  await tocarEn("frasco:limon");
  await arrastrarDe("gotero", "boca:agua");
  anota("gotero cambiado: el gotero del limón en el frasco de agua se cuenta y contamina el agua", (await errores("gotero_cambiado")) === 1 && (await T("FR.agua.contaminado")) === true, { aviso: await aviso() });
  await foto("cel-error-gotero-cambiado.png");
  await evalua("__ph.empezarDe({ frascos_nuevos: true })"); await quieto();
  // al anotar
  await tiraCon("vinagre");
  await tocarEn("tira"); await cartaA(10); await anotarCon("acido");
  anota("color equivocado: junto al 10 no se anota; la tira queda junto al 10 y junto al 3", (await errores("color_equivocado")) === 1 && (await E("medido_vinagre")) === false && (await E("fantasma")) === 3, { fantasma: await E("fantasma") });
  await foto("cel-error-color.png");
  await cartaA(3); await anotarCon("basico");
  anota("clasificar mal: el 3 como básico no se anota y la escala se ilumina", (await errores("clasificar_mal")) === 1 && (await E("medido_vinagre")) === false && !!(await E("escala")));
  await foto("cel-error-clasificar.png");
  await anotarCon("acido");
  anota("…corregido: el 3 como ácido sí se anota", (await E("medido_vinagre")) === true);
  await evalua("document.getElementById('o-volver').click()"); await w(800);
  await tiraCon("limon");
  await evalua("__ph.TIRA.tMojada -= 35000"); await w(1200);
  await tocarEn("tira");
  await foto("cel-error-tarde-carta.png");
  await cartaA(2); await anotarCon("acido");
  anota("leer tarde: después de 30 s no se anota y se cuenta", (await errores("leer_tarde")) === 1 && (await E("medido_limon")) === false, { aviso: await aviso() });
  await evalua("document.getElementById('o-volver').click()"); await w(800);
  const n = (await T("sesion()")).errores;
  anota("cada error contó una vez", Object.values(n).every((x) => x === 1) && Object.keys(n).length === 9, n);
}
// ---------------------------------------------------------------- Guíame completa, con la mano (prueba del alumno nuevo)
// En cada paso: la flecha del kit se ve y no la tapa la tarjeta; el texto del paso no se corta. En la carta de cerca: el
// texto del paso está en la pista y no se corta.
async function hastaQue(cond, ms = 15000) { for (let t = 0; t < ms; t += 100) { if (await cond()) return true; await w(100); } return false; }
// blindaje (kit-instrumentos/fuentes/blindaje.mjs): en la pasada de 390 × 844 @3, cada paso revisa que la vista 3D no
// quedó vacía, que #campo no quedó en negro y que no salió ningún aviso de error en pantalla
let REV = null;
// las fotos y el revisor no le gastan al alumno sus 30 s: al terminar de revisar, la tira queda recién mojada (en GitHub se vencía sola, corrida #344)
const aTiempo = () => evalua("__ph.TIRA.muestra && (__ph.TIRA.tMojada = performance.now())");
async function revisarPaso(...a) { const r = await revisarPaso0(...a); if (REV) await REV.revisar(`paso ${a[0]}`); await aTiempo(); return r; }
async function revisarPaso0(n, ancho, id) {
  await hastaQue(async () => (await T("guia()")).id === id, 6000);
  await w(700); for (let k = 0; k < 40 && (await T("viajando()")); k++) await w(100); await w(300);
  const g = await T("guia()");
  const v = JSON.parse(await evalua(`JSON.stringify((() => {
    const t = document.getElementById("paso-texto"), card = document.getElementById("pasos").getBoundingClientRect();
    const f = document.querySelector(".kit-senal"), fr = f && !f.hidden ? f.getBoundingClientRect() : null;
    const cerca = __ph.E.modo === "ocular";
    const tapa = fr && fr.left < card.right && fr.right > card.left && fr.top < card.bottom && fr.bottom > card.top;
    const pista = document.getElementById("o-pista-guia");
    const guiada = document.querySelector(".o-anotar.guiada, .o-btn.guiada");
    const bajoFlecha = !cerca && fr ? [...document.querySelectorAll("#rotulos .rotulo")].filter((e) => { const r = e.getBoundingClientRect(); return e.checkVisibility({ visibilityProperty: true }) && r.left < fr.right && r.right > fr.left && r.top < fr.bottom && r.bottom > fr.top; }).map((e) => e.textContent) : [];
    return { id: ${JSON.stringify(g.id)}, cerca, flecha: !!fr, tapa: !!tapa, dentro: fr ? fr.left >= 0 && fr.right <= innerWidth && fr.top >= 0 && fr.bottom <= innerHeight : null,
      cortado: cerca ? pista.scrollHeight > pista.clientHeight + 2 || pista.scrollWidth > pista.clientWidth + 2 : t.scrollHeight > t.clientHeight + 2,
      texto: cerca ? pista.textContent : t.textContent, guiada: !!guiada, bajoFlecha, fuera: cerca && pista.closest(".o-zona-mandos").getBoundingClientRect().right > innerWidth + 1 };
  })())`));
  if (id.startsWith("cerca")) { const p = await P("tira"); v.bajoFlecha.push(...JSON.parse(await evalua(`JSON.stringify([...document.querySelectorAll("#rotulos .rotulo")].filter((e) => { const r = e.getBoundingClientRect(); return e.checkVisibility({ visibilityProperty: true }) && Math.abs(${p.x} - (r.left + r.right) / 2) < r.width / 2 + 12 && Math.abs(${p.y} - (r.top + r.bottom) / 2) < r.height / 2; }).map((e) => e.textContent + " (sobre la tira)"))`))); }      // el color de la tira, libre
  // 10 dic (estándar §3): en la mesa, la cámara ya muestra la pieza del paso, el dedo la agarra ahí y la flecha cae sobre ella
  if (!v.cerca) { for (let k = 0; k < 40 && (await T("viajando()")); k++) await w(100); v.vista = await T("aLaVista()"); }
  // un aviso que quedó encima de la pieza se quita solo en medio segundo (kit/paneles.js); con el dibujo lento de la prueba se le da más y se dice cuánto tardó
  const bien = (/** @type {any} */ x) => !x || (x.dentro && x.tocable && x.libre && x.flecha === true), t0 = Date.now(); if (!v.cerca && !bien(v.vista)) { for (let k = 0; k < 10 && !bien(v.vista); k++) { await w(150); v.vista = await T("aLaVista()"); } if (bien(v.vista)) console.log(`   (${ancho}: en el paso ${n} la pieza quedó libre ${Date.now() - t0} ms después)`); }
  const vis = !v.vista || (v.vista.dentro && v.vista.tocable && v.vista.libre && v.vista.flecha === true);
  const ok = g.id === id && !v.bajoFlecha.length && (v.cerca ? !v.cortado && !v.fuera && v.texto.startsWith(`Paso ${g.paso + 1} de`) : v.flecha && !v.tapa && v.dentro && !v.cortado && vis);
  anota(`${ancho}: paso ${n} «${id}» — ${v.cerca ? "de cerca, texto completo" : "la pieza a la vista, la flecha sobre ella y el texto completo"}`, ok, ok ? {} : { ...v, g, aviso: await evalua(`JSON.stringify((() => { const q = (e) => { const r = e?.getBoundingClientRect?.() || e; return r ? [r.left, r.top, r.right, r.bottom].map(Math.round) : null; }, a = document.getElementById("aviso"), s = document.querySelector(".kit-senal"); return { visto: !a.hidden, aviso: q(a), estilo: a.style.cssText, flecha: q(s), pieza: q(s.__caja), cuenta: window.__paneles, en: q(a.offsetParent) }; })())`) });
  await foto(`${ancho === 412 ? "cel" : `cel${ancho}`}-guia-${String(n).padStart(2, "0")}-${id}.png`);
}
const TLA = pruebaTlamatini({ evalua, gancho: "__ph", anota, foto: (n) => foto(`${n}.png`) });
const clasDe = (n) => (n < 7 ? "acido" : n === 7 ? "neutro" : "basico");
async function aLaMesa() { await hastaQue(async () => (await E("modo")) === "normal", 4000); if ((await E("modo")) !== "normal") await evalua("document.getElementById('o-volver').click()"); await w(700); await quieto(); }
async function gotasHasta(campo, meta, ms = 40000) {  // dedo sostenido en el gotero hasta que el vaso tenga meta gotas
  const p = await P("gotero"); await puntero("abajo", p.x, p.y);
  await hastaQue(async () => (await E(campo)) >= meta, ms);
  await puntero("arriba", p.x, p.y); await quieto();
}
async function compararYAnotar() { await cartaA(await E("ph_de_la_tira")); await anotarCon(clasDe(await E("ph_de_la_tira"))); }
async function guiaCompleta(ancho, alto) {
  // 9 dic: los tres anchos con DPR 3 y el revisor en los tres (lecciones: Guíame completo a 360/390/412 @3)
  REV = crearRevisor({ cdp, evalua, gancho: "__ph", campos: ["#campo"] });
  await guiaCompleta0(ancho, alto);
  { const f = await evalua("window.__rotulos?.fallas || []"); anota(`nombres ${ancho} × ${alto}: en todo el Guíame ninguno se queda encima de un botón, la ayuda o la flecha, y el del paso siempre se ve`, !f.length, { f }); }
  if (REV) { const r = REV.resumen(); anota(`blindaje ${ancho} × ${alto} @3: en todo el Guíame nada queda en negro ni vacío y no sale ningún aviso de error`, r.fallas.length === 0 && r.vistas >= 10 && r.campos >= 1, r); REV = null; }
}
async function guiaCompleta0(ancho, alto) {
  await abrir(ancho, alto, ancho < 600, undefined, ancho < 600 ? 3 : 1);
  await evalua("document.getElementById('b-guia').click()"); await w(1400);
  await revisarPaso(1, ancho, "tira_nueva"); await tocarEn("envase");
  await revisarPaso(2, ancho, "sacar_gotero"); await tocarEn("frasco:vinagre");
  await revisarPaso(3, ancho, "una_gota"); await tocarEn("gotero");
  await revisarPaso(4, ancho, "regresar"); await tocarEn("frasco:vinagre");
  await revisarPaso(5, ancho, "cerca"); await tocarEn("tira");
  await revisarPaso(6, ancho, "comparar"); await cartaA(await E("ph_de_la_tira"));
  await revisarPaso(7, ancho, "anotar"); await anotarCon("acido");
  await aLaMesa();
  await revisarPaso(8, ancho, "tirar"); await arrastrarDe("tira", "bote");
  // 10 dic (estándar §3): el agua con jabón, un paso por acción
  await revisarPaso(9, ancho, "tira2"); await tocarEn("envase");
  await revisarPaso(10, ancho, "gotero2"); await tocarEn("frasco:agua_jabonosa");
  await revisarPaso(11, ancho, "gota2"); await tocarEn("gotero");
  await revisarPaso(12, ancho, "regresar2"); await tocarEn("frasco:agua_jabonosa");
  await revisarPaso(13, ancho, "cerca2"); await tocarEn("tira");
  await revisarPaso(14, ancho, "comparar2"); await cartaA(await E("ph_de_la_tira"));
  await revisarPaso(15, ancho, "jabon_anotar"); await anotarCon(clasDe(await E("ph_de_la_tira")));
  await aLaMesa();
  await revisarPaso(16, ancho, "tirar2"); await arrastrarDe("tira", "bote");
  await revisarPaso(17, ancho, "sacar3"); await tocarEn("frasco:vinagre");
  await revisarPaso(18, ancho, "vinagre_al_vaso"); await gotasHasta("vaso_vinagre_gotas", 10);
  await revisarPaso(19, ancho, "regresar3"); await tocarEn("frasco:vinagre");
  await TLA.predice("mezcla", 0, `${ancho}: `);
  await revisarPaso(20, ancho, "sacar4"); await tocarEn("frasco:bicarbonato");
  await revisarPaso(21, ancho, "bicarbonato_al_vaso"); await gotasHasta("vaso_bicarbonato_gotas", 20);
  await revisarPaso(22, ancho, "regresar4"); await tocarEn("frasco:bicarbonato");
  await quieto(40000);
  await revisarPaso(23, ancho, "tira3"); await tocarEn("envase");
  await revisarPaso(24, ancho, "medir_vaso"); await tocarEn("pipeta"); await quieto(30000);
  await revisarPaso(25, ancho, "cerca3"); await tocarEn("tira");
  await revisarPaso(26, ancho, "comparar3");
  if (ancho === 412) {                                // el alumno se tarda más de 30 s: la guía lo lleva a repetir la medida y no se queda atorada
    const pide = async (re, f) => { const bien = await hastaQue(async () => re.test(await evalua("document.getElementById('paso-texto').textContent")), 5000); if (!bien) textos.push(await evalua("document.getElementById('paso-texto').textContent")); await f(); };
    const textos = [];
    await evalua("__ph.TIRA.tMojada -= 35000");
    await pide(/más de 30 segundos.*Volver a la mesa/, aLaMesa);
    await pide(/ya se corrió: arrástrala al bote/, () => arrastrarDe("tira", "bote"));
    await pide(/sale una tira nueva/, () => tocarEn("envase"));
    await pide(/gotero de plástico/, async () => { await tocarEn("pipeta"); await quieto(30000); });
    await pide(/Toca la tira para verla de cerca/, () => tocarEn("tira"));
    await pide(/junto al color de la carta/, aTiempo);
    anota("Guíame: con la tira vencida pide repetir la medida, un toque a la vez, y regresa a comparar", !textos.length && (await T("guia()")).id === "comparar3", { textos });
  }
  await cartaA(await E("ph_de_la_tira"));
  await revisarPaso(27, ancho, "leer_vaso"); await anotarCon(clasDe(await E("ph_de_la_tira")));
  const lecturas = [await E("lectura_vaso")];
  await TLA.compara("mezcla", 1, { nombre: `${ancho}: `, guardar: true });
  await aLaMesa();
  // «hasta que marque 7» se repite: cada vez, el texto pide solo lo que sigue y la flecha va a esa pieza
  const textos7 = [];
  const texto7 = async () => { const x = (await evalua("document.getElementById('paso-texto').textContent")) || ""; textos7.push(x); return x; };
  if ((await E("lectura_vaso")) !== 7) await revisarPaso(28, ancho, "hasta_7");
  for (let k = 0; k < 6 && (await E("lectura_vaso")) !== 7; k++) {
    if (k === 0) anota(`${ancho}: «hasta 7» pide primero tirar la tira usada`, /tira usada al bote/.test(await texto7()), { textos7 });
    await arrastrarDe("tira", "bote");
    if (k === 0) anota(`${ancho}: «hasta 7» pide luego el bicarbonato`, /frasco del bicarbonato/.test(await texto7()), { textos7 });
    await tocarEn("frasco:bicarbonato"); await gotasHasta("vaso_bicarbonato_gotas", (await E("vaso_bicarbonato_gotas")) + 8); await tocarEn("frasco:bicarbonato");
    await quieto(40000);
    await tocarEn("envase"); await tocarEn("pipeta"); await quieto(30000);
    await tocarEn("tira"); await compararYAnotar(); lecturas.push(await E("lectura_vaso"));
    await aLaMesa();
  }
  anota(`${ancho}: neutralizar: la tira del vaso llega a 7`, (await E("lectura_vaso")) === 7, { lecturas, bic: await E("vaso_bicarbonato_gotas") });
  await revisarPaso(29, ancho, "limpiar");
  // 23 dic: al terminar, la tarjeta se cierra sola a los AVISO_MS y guia() vuelve a paso 0; en una máquina lenta se leía ya cerrada.
  // Vale también «cerrada y con el último paso contado en la evidencia», que no caduca (igual que en mechero, separación y balanza).
  const s0 = (await T("sesion()")).pasos;
  await arrastrarDe("tira", "bote");
  { const p = await P("tapa"); await toque(p.x, p.y); await quieto(); }
  await w(800);
  const g = await T("guia()");
  anota(`${ancho}: Guíame completa con toques reales (31 pasos, sin errores)`, (g.paso === g.de || (!g.activa && (await T("sesion()")).pasos > s0)) && Object.values((await T("sesion()")).errores).every((x) => x === 0), { g, err: (await T("sesion()")).errores });
  await foto(`${ancho === 412 ? "cel" : `cel${ancho}`}-guia-lista.png`);
}
if (va("guia")) {
  await guiaCompleta(412, 915);
  anota("Guíame cuenta los 31 pasos en la evidencia", (await T("sesion()")).pasos >= 30, { pasos: (await T("sesion()")).pasos });
}
if (SOLO.includes("guia-pc")) await guiaCompleta(1366, 768);
if (va("anchos")) for (const [a, h] of [[360, 800], [390, 844]]) if (!process.env.ANCHO || +process.env.ANCHO === a) await guiaCompleta(a, h);
// ---------------------------------------------------------------- el misterio (Tlamatini) y el cuaderno (Amatl)
if (va("tlamatini")) {
  await abrir(360, 800, true, "?bienvenida=0", 3);      // sin «captura»: después de «Empezar» sale el misterio
  await evalua("document.getElementById('empezar').click()");
  await TLA.misterio("cel-misterio");
}
// ---------------------------------------------------------------- la carta de cerca: teclado, la tabla y Material
if (va("carta")) {
  await cel();
  await evalua("__ph.nuevaTira(); __ph.unaGotaDe('agua')"); await w(2500); await quieto();
  await evalua("__ph.abrirCerca()"); await w(700);
  await evalua("document.getElementById('campo').focus()");
  for (let k = 0; k < 7; k++) { await cdp("Input.dispatchKeyEvent", { type: "keyDown", key: "ArrowRight", code: "ArrowRight", windowsVirtualKeyCode: 39 }); await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "ArrowRight", code: "ArrowRight", windowsVirtualKeyCode: 39 }); await w(80); }
  anota("teclado: → mueve la tira campo por campo (7 veces: junto al 7)", (await E("posicion_en_la_carta")) === 7 && /junto al 7/.test(await evalua("document.getElementById('ocular-info').textContent")));
  await anotarCon("neutro");
  anota("el agua junto al 7, «Neutro»: se anota", (await E("medido_agua")) === true);
  await evalua("document.getElementById('o-volver').click()"); await w(700);
  // Material: los controles alternativos hacen lo mismo que la mano
  await evalua("__ph.abrirCajon(true)"); await w(300);
  await foto("cel-material.png");
  await evalua("document.querySelector('#cajon-lista [data-accion=tirar]').click()"); await w(1200);
  await evalua("__ph.abrirCajon(true)"); await evalua("document.querySelector('#cajon-lista [data-accion=tira]').click()"); await w(1500);
  await evalua("__ph.abrirCajon(true)"); await evalua("document.querySelector('#cajon-lista [data-accion=gota-bicarbonato]').click()"); await w(3500); await quieto();
  anota("Material: «Tirar», «Tira nueva» y «Una gota de bicarbonato» (el gotero sale, gotea y regresa)", (await E("tira_de")) === "bicarbonato" && (await E("gotas_en_la_tira")) === 1 && (await E("gotero_fuera")) === "nada");
  await evalua("__ph.abrirCerca()"); await w(600); await cartaA(8); await anotarCon("basico"); await evalua("document.getElementById('o-volver').click()"); await w(600);
  await evalua("__ph.abrirTabla(true)"); await w(400);
  const filas = await evalua("[...document.querySelectorAll('#tabla-filas tr')].map((t) => t.textContent).join(' | ')");
  anota("la tabla trae agua 7 neutro y bicarbonato 8 básico; la escala los pone en su número", /Agua7neutro/.test(filas) && /Bicarbonato8básico/.test(filas) && /Bicarbonato/.test(await evalua("document.querySelector('#tabla-escala .esc-campo:nth-child(8)').textContent")), { filas });
  await foto("cel-tabla.png");
  await evalua("__ph.abrirTabla(false)");
}

// ---------------------------------------------------------------- Conocer: fichas y recorrido
if (va("conocer")) {
  await cel();
  await evalua("__ph.modoConocer(true)"); await vista("completa");
  const p = await P("frasco:agua") || await T("pantalla('boca:agua')");
  await toque(p.x, p.y); await w(900);
  anota("Conocer: tocar un frasco abre su ficha (no saca el gotero)", !!(await T("seleccion()")) && (await E("gotero_fuera")) === "nada", { sel: await T("seleccion()") });
  await foto("cel-ficha.png");
  const elegida = async (/** @type {string} */ que) => {      // la pieza se marca, queda a la vista y su letrero no se sale (25 dic: el frasco no se marcaba y la cámara iba a la nada)
    let v = await T("elegida()"); for (let k = 0; k < 40 && v?.viaje; k++) { await w(150); v = await T("elegida()"); } await w(300); v = await T("elegida()");
    anota(`${que}: la pieza se marca, está a la vista y su letrero cabe`, !!v && v.mallas > 0 && v.ala && v.cabe, v || {});
  };
  await elegida("Conocer, tocar el frasco");
  await evalua("__ph.abrirRecorrido()");
  const n = await T("fichas()");
  for (let k = 0; k < n; k++) { if (k) await evalua(`__ph.irParte(${k})`); await elegida(`recorrido ${k + 1}`); await foto(`cel-recorrido-${k + 1}.png`); }
  anota(`recorrido de las ${n} fichas`, n === 8 && (await evalua("document.getElementById('rec-num').textContent")) === `${n} de ${n}`);
  await abrir(1280, 720, false);
  await evalua("__ph.modoConocer(true)"); await evalua("__ph.ficha('tiras_ph_carta')"); await w(900);
  await foto("pc-ficha.png");
}

// ---------------------------------------------------------------- Ponte a prueba, los dos retos y la evidencia
if (va("prueba")) {
  await cel();
  await evalua("__ph.prueba().abrir(true)"); await w(400);
  await foto("cel-prueba.png");
  const preguntas = await T("L.preguntas.length");
  for (let k = 0; k < preguntas; k++) {
    await evalua(`(() => { const q = __ph.L.preguntas.find((p) => p[0] === document.getElementById("prueba-q").textContent) || __ph.L.preguntas.find((p) => document.getElementById("prueba-cuerpo").textContent.includes(p[0]));
      [...document.querySelectorAll("#prueba-cuerpo .prueba-op")].find((b) => +b.dataset.k === q[2]).click(); })()`); await w(250);
    await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Siguiente|Ver resultado/.test(b.textContent))?.click()"); await w(250);
  }
  const ex = (await T("sesion()")).examenes.at(-1);
  anota(`examen: todas bien (${preguntas} de secundaria)`, ex && ex.bien === preguntas && ex.de === preguntas, { ex });
  await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Reto práctico/.test(b.textContent))?.click()"); await w(300);
  await foto("cel-reto-texto.png");
  const empezar = async () => { await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Empezar reto|Repetir reto/.test(b.textContent))?.click()"); await w(900); };
  await empezar();
  anota("reto 1 (cinco) activo: frascos nuevos, sin tira", (await evalua("__ph.prueba().reto.activo")) && (await T("reto()")) === "cinco" && (await E("tira")) === "ninguna");
  for (const [id, n, c] of [["vinagre", 3, "acido"], ["limon", 2, "acido"], ["agua", 7, "neutro"], ["agua_jabonosa", 10, "basico"], ["bicarbonato", 8, "basico"]]) await medir(id, n, c);
  await arrastrarDe("tira", "bote");
  await evalua("document.getElementById('b-tabla').click()"); await w(400);
  for (const id of ["limon", "vinagre", "agua", "bicarbonato", "agua_jabonosa"]) { await evalua(`document.querySelector('#tabla-orden [data-sustancia=${id}]').click()`); await w(200); }
  await w(600);
  const r1 = (await T("sesion()")).retos;
  anota("reto «cinco»: las cinco con toques, una tira cada una, ordenadas: logrado", r1.length === 1 && r1[0].ok === true, { r1, med: await E("sustancias_medidas"), err: (await T("sesion()")).errores });
  await foto("cel-reto-cinco-logrado.png");
  await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Siguiente reto/.test(b.textContent))?.click()"); await w(300);
  anota("al lograrlo, «Siguiente reto» lleva a «neutralizar»", (await T("reto()")) === "neutralizar");
  await empezar();
  anota("reto «neutralizar»: arranca con 10 gotas de vinagre en el vaso", (await E("vaso_vinagre_gotas")) === 10 && (await E("vaso_bicarbonato_gotas")) === 0);
  await tocarEn("frasco:bicarbonato"); await gotasHasta("vaso_bicarbonato_gotas", 34); await tocarEn("frasco:bicarbonato"); await quieto(40000);
  const lect = [];
  for (let k = 0; k < 5 && (await E("lectura_vaso")) !== 7; k++) {
    if ((await E("tira")) !== "ninguna") await arrastrarDe("tira", "bote");
    if (k > 0) { await tocarEn("frasco:bicarbonato"); await gotasHasta("vaso_bicarbonato_gotas", (await E("vaso_bicarbonato_gotas")) + 3); await tocarEn("frasco:bicarbonato"); await quieto(40000); }
    await tocarEn("envase"); await tocarEn("pipeta"); await quieto(30000);
    await tocarEn("tira"); await compararYAnotar(); lect.push([await E("vaso_bicarbonato_gotas"), await E("lectura_vaso")]);
    await aLaMesa();
  }
  await w(600);
  const r2 = (await T("sesion()")).retos;
  anota("reto «neutralizar»: bicarbonato con el gotero, medir con la pipeta hasta 7: logrado", r2.length === 2 && r2[1].ok === true, { lect, r2: r2[1], tiras: await E("tiras_vaso") });
  await foto("cel-reto-neutralizar.png");
  await evalua("__ph.prueba().abrir(false)"); await evalua("__ph.abrirResumen(true)"); await w(400);
  await foto("cel-resumen.png");
  const txt = await evalua("document.getElementById('resumen-lista').textContent");
  anota("resumen de la sesión con retos y lecturas", /2 \/ 2/.test(txt), { txt: txt.slice(0, 600) });
}

// ---------------------------------------------------------------- compu: mouse
if (va("extras")) {
  await abrir(1280, 720, false);
  await medir("limon", 2, "acido");
  anota("compu: con el mouse se mide el limón (tira, gotero, carta y anotar)", (await E("medido_limon")) === true);
  await evalua("__ph.abrirGuia(true)"); await w(1400);
  await foto("pc-guiame.png");
  anota("compu: la tarjeta de Guíame no tapa el envase", await evalua("(() => { const t = document.getElementById('pasos').getBoundingClientRect(), b = __ph.pantalla('envase'); return !b || !(b.x > t.left && b.x < t.right && b.y > t.top && b.y < t.bottom); })()"));
  await evalua("__ph.abrirGuia(false); __ph.nuevaTira()"); await w(1500); await quieto();
  await evalua("__ph.unaGotaDe('vinagre')"); await w(3000); await quieto();
  await evalua("__ph.abrirCerca()"); await w(700);
  await foto("pc-carta.png");
}


console.log("\n" + res.filter((r) => r.ok).length + " de " + res.length + " pruebas bien");
if (consola.length) console.log("consola:\n" + [...new Set(consola)].join("\n"));
anota("consola limpia", consola.length === 0, { n: consola.length });
writeFileSync(join(SALIDA, "resultado.json"), JSON.stringify(res, null, 1));
ws.close(); ch.kill(); srv.close(); process.exit(res.every((r) => r.ok) ? 0 : 1);
