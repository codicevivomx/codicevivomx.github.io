// captura-demo.mjs — Prueba la demo del microscopio en Chrome sin ventana (CDP, sin dependencias; Node ≥ 22):
// celular vertical emulado (412 × 915, DPR 2.625, táctil) y compu/proyector (1280 × 720). Sirve la carpeta de la demo
// en http://localhost:PUERTO (8001, carril A), toma capturas y prueba con toques reales cada control del 3D (arrastre o toque), revisando
// que el estado cambie y que la cámara NO gire mientras el dedo está en un control.
//     node plantilla/modelos/microscopio/fuentes/captura-demo.mjs <carpeta de salida>
import { revisarSonido } from "../../../interactivos/kit/caquiztli-nucleo.js";
import { GUIONES } from "../../../interactivos/kit/sonidos/guiones.js";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, mkdtempSync, readFile, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { crearRevisor } from "../../kit-instrumentos/fuentes/blindaje.mjs";
import "../../kit-instrumentos/fuentes/armado-al-dia.mjs";
import { abrirChrome } from "../../kit-instrumentos/fuentes/chrome-temporal.mjs";
import { rutaServida } from "../../kit-instrumentos/fuentes/ruta-servida.mjs";

const DEMO = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos", "microscopio-demo");
// carril A (docs/metodo-paralelo.md): puerto 8001 y su propia carpeta temporal; PUERTO cambia el servidor (y el de Chrome)
const PUERTO = +(process.env.PUERTO || 8001);
// CALIDAD=ligera|media|alta agrega ?calidad= a cada página (kit/calidad.js): el Guíame y los controles deben pasar igual en las tres
// (la calidad va antes del «#»: pegada al final se volvía parte del tema «#b» y ni el tema ni la calidad llegaban)
const conCalidad = (c = "") => { if (!process.env.CALIDAD) return c; const [ruta, ancla] = (c || "index.html").split("#");
  return `${ruta}${ruta.includes("?") ? "&" : "?"}calidad=${process.env.CALIDAD}${ancla === undefined ? "" : "#" + ancla}`; };
// GPU=1 usa la tarjeta de la PC en vez del dibujo por software: así se prueba «alta» como la vería un aparato que sí la elige
const GPU = process.env.GPU === "1";
const SALIDA = process.argv[2] || join(tmpdir(), "carril-A", "microscopio-demo-capturas");
mkdirSync(SALIDA, { recursive: true });
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".glb": "model/gltf-binary", ".webp": "image/webp", ".json": "application/json" };
const srv = createServer((q, r) => {
  const f = rutaServida(join(DEMO, ".."), q.url);     // se sirve plantilla/interactivos/: la página en /microscopio-demo/ y el kit común en /kit/
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(PUERTO);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 4500000);   // 75 min (con el grupo «blindaje»; antes 45): la suite completa (con «laminillas») pasa de 20

const ch = abrirChrome(["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`,
  "--hide-scrollbars", ...(GPU ? [] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"]), "about:blank"]);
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
});
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evalua = async (expr) => (await cdp("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true })).result.result.value;
await cdp("Runtime.enable");
await cdp("Page.enable");

async function foto(archivo) {
  const r = await cdp("Page.captureScreenshot", { format: "png" });
  writeFileSync(join(SALIDA, archivo), Buffer.from(r.result.data, "base64"));
  console.log("captura", archivo);
}
// tactil: con toque aunque no sea cel (la pizarra digital: navegador de compu con pantalla táctil)
async function abrir(ancho, alto, movil, consulta, dpr = movil ? 2.625 : 1, tactil = movil) {
  await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: dpr, mobile: movil });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: tactil, maxTouchPoints: tactil ? 5 : 1 });
  await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/microscopio-demo/${conCalidad(consulta)}` });
  for (let i = 0; i < 240; i++) {            // hasta 2 min: en la máquina de GitHub 30 s a veces no alcanzaban y se probaba la página a medio cargar
    if (await evalua("!!document.getElementById('cargando') && (document.getElementById('cargando').hidden || !document.getElementById('portada').hidden)")) break;
    await w(500);
  }
  // con ?captura=… la página quita «Cargando», pide las texturas y hasta entonces abre el ocular o la ficha. En una máquina lenta eso pasa de los 2 s:
  // la prueba medía «Perillas» todavía oculto (0, 0) y tocaba la esquina (demo-2, corrida #352). Se espera a la vista que se pidió
  const pide = /captura=(ocular|ficha)/.exec(consulta)?.[1];
  for (let i = 0; pide && i < 240 && (await evalua(`document.getElementById("${pide}").hidden`)); i++) await w(250);
  await w(2000);
}
async function vista(ancho, alto, movil, consulta, archivo) { await abrir(ancho, alto, movil, consulta); await foto(archivo); }

let MOVIL = true;      // toques (cel) o ratón (compu)
async function puntero(tipo, x, y) {
  if (MOVIL) await cdp("Input.dispatchTouchEvent", { type: { abajo: "touchStart", mover: "touchMove", arriba: "touchEnd" }[tipo], touchPoints: tipo === "arriba" ? [] : [{ x, y }] });
  else await cdp("Input.dispatchMouseEvent", { type: { abajo: "mousePressed", mover: "mouseMoved", arriba: "mouseReleased" }[tipo], x, y, button: "left", buttons: tipo === "arriba" ? 0 : 1, clickCount: 1 });
}
async function toque(x, y) { await puntero("abajo", x, y); await w(60); await puntero("arriba", x, y); await w(400); }
async function arrastrar(x, y, dx, dy, pasos = 12, espera = 700) {
  await puntero("abajo", x, y);
  for (let k = 1; k <= pasos; k++) { await puntero("mover", x + (dx * k) / pasos, y + (dy * k) / pasos); await w(30); }
  await puntero("arriba", x + dx, y + dy);
  await w(espera);
}
// punto con margen dentro de la zona de toque de un control, que caiga sobre el lienzo 3D (no bajo un botón o texto)
async function puntoDe(control) {
  for (let i = 0; i < 2; i++) {
    const q = JSON.parse(await evalua(`JSON.stringify(__demo.pantallaControl("${control}", ${i}) || null)`) || "null");
    if (!q) continue;
    const p = JSON.parse(await evalua(`JSON.stringify((() => { const lienzo = document.querySelector("canvas[data-engine]") || document.querySelector(".lienzo canvas, .lienzo-o canvas");
      const ok = (u, v) => __demo.controlEn(u, v) === "${control}" && document.elementFromPoint(u, v)?.tagName === "CANVAS" && document.elementFromPoint(u, v).closest(".lienzo, .lienzo-o");
      for (let r = 0; r <= 60; r += 4) for (let a = 0; a < 6.28; a += 0.4) { const x = Math.round(${q.x} + r * Math.cos(a)), y = Math.round(${q.y} + r * Math.sin(a));
        if (x > 4 && x < innerWidth - 4 && y > 4 && y < innerHeight - 4 && ok(x, y) && ok(x + 4, y) && ok(x - 4, y) && ok(x, y + 4) && ok(x, y - 4)) return { x, y }; } return null; })())`));
    if (p) return p;
  }
  return null;
}
async function camaraQuieta() {     // espera a que el encuadre deje de recolocarse (tamaño final de la página)
  let a = await evalua("JSON.stringify(__demo.camara())");
  for (let i = 0; i < 20; i++) { await foto0(); await w(150); const b = await evalua("JSON.stringify(__demo.camara())"); if (a === b) return; a = b; }
}
async function foto0() { }
async function probar(control, gesto, campo) {
  await camaraQuieta();
  const p = await puntoDe(control);
  if (!p) return { control, ok: false, motivo: "zona no alcanzable" };
  const antes = await evalua(`__demo.${campo}`), cam0 = await evalua("JSON.stringify(__demo.camara())");
  if (gesto === "toque") await toque(p.x, p.y); else await arrastrar(p.x, p.y, gesto[0], gesto[1]);
  const despues = await evalua(`__demo.${campo}`), cam1 = await evalua("JSON.stringify(__demo.camara())");
  return { control, antes, despues, ok: antes !== despues && cam0 === cam1, camara_quieta: cam0 === cam1 };
}
// perillas de la consola del ocular (toques reales sobre el elemento)
async function perillaEn(c) { return JSON.parse(await evalua(`JSON.stringify(__demo.perilla("${c}"))`)); }
async function arrastrarCirculo(cx, cy, r, g0, g1, pasos = 12, espera = 700) {   // grados en pantalla (0 = derecha, 90 = abajo): g1 > g0 gira a la derecha
  const pt = (g) => [cx + r * Math.cos(g * Math.PI / 180), cy + r * Math.sin(g * Math.PI / 180)];
  await puntero("abajo", ...pt(g0));
  for (let k = 1; k <= pasos; k++) { await puntero("mover", ...pt(g0 + (g1 - g0) * k / pasos)); await w(30); }
  await puntero("arriba", ...pt(g1));
  await w(espera);
}
async function probarPerilla(c, gesto, campo) {
  const q = await perillaEn(c);
  const antes = await evalua(`__demo.${campo}`), cam0 = await evalua("JSON.stringify(__demo.camara())");
  if (gesto === "toque") await toque(q.x, q.y);
  else if (gesto === "circulo") await arrastrarCirculo(q.x, q.y, q.r * 0.85, -90, 0);
  else await arrastrar(q.x, q.y, gesto[0], gesto[1]);
  const despues = await evalua(`__demo.${campo}`), cam1 = await evalua("JSON.stringify(__demo.camara())");
  return { perilla: c, gesto: typeof gesto === "string" ? gesto : "vertical", antes, despues, ok: antes !== despues && cam0 === cam1, camara_quieta: cam0 === cam1 };
}
const guiada = async () => evalua("document.querySelector('.perilla.guiado')?.dataset.control || null");
const res = [];
// ---- grupos y tandas. SOLO=<grupo>[,<grupo>…] corre solo esos grupos; TANDA=1…4 corre una tanda (ninguna pasa de
// 30 min de semáforo: regla de Gato, 16 dic). Sin SOLO ni TANDA corre todo, como siempre (≈ 29 min).
// Medido el 16 dic (319 pruebas): tanda 1 ≈ 10 min · 2 ≈ 6 min · 3 ≈ 8 min · 4 ≈ 4 min. Cada grupo imprime «TIEMPO <grupo>: N s»;
// al final dice cuántas pasaron y sale con 1 si alguna falló (antes salía siempre con 0).
//     for t in 1 2 3 4; do node turno.mjs "captura-demo" "TANDA=$t node …/captura-demo.mjs"; done
const GRUPOS = ["base", "guia", "muestras", "estilo", "urgente", "revolver", "usabilidad", "alternativos", "recorrido", "prueba", "laminillas", "blindaje", "aulas"];
const TANDAS = { 1: "base,guia,muestras,estilo", 2: "urgente,revolver,usabilidad,alternativos,recorrido,prueba", 3: "laminillas", 4: "blindaje" };
const TANDA = process.env.TANDA || "";
if (TANDA && !TANDAS[TANDA]) { console.log(`TANDA=${TANDA} no existe: van de 1 a ${Object.keys(TANDAS).length}`); process.exit(2); }
const SOLO = (TANDA ? TANDAS[TANDA] : process.env.SOLO || "").split(",").map((s) => s.trim()).filter(Boolean);
{ const raros = SOLO.filter((g) => !GRUPOS.includes(g)); if (raros.length) { console.log(`SOLO: no existe el grupo «${raros.join("», «")}». Grupos: ${GRUPOS.join(", ")}`); process.exit(2); } }
// como antes de las tandas: con uno solo de estos grupos también corre la guía
const CON_GUIA = !TANDA && SOLO.length === 1 && ["urgente", "revolver", "usabilidad", "alternativos", "recorrido", "prueba"].includes(SOLO[0]);
let grupo = null, tGrupo = 0;
const cierraGrupo = () => { if (grupo) console.log(`TIEMPO ${grupo}: ${((Date.now() - tGrupo) / 1000).toFixed(0)} s`); grupo = null; };
const va = (g) => { cierraGrupo(); const si = g === "aulas" ? SOLO.includes(g) : !SOLO.length || SOLO.includes(g) || (g === "guia" && CON_GUIA); if (si) { grupo = g; tGrupo = Date.now(); } return si; };

if (va("base")) {
// ---------------------------------------------------------------- capturas de la vista normal
await vista(412, 915, true, "index.html", "cel-portada.png");
await vista(412, 915, true, "index.html?captura=enfocado", "cel-inicio.png");
await vista(1280, 720, false, "index.html?captura=enfocado", "pc-inicio.png");

// ---------------------------------------------------------------- transición al ocular y de regreso (cel), con el botón real
await abrir(412, 915, true, "index.html?captura=enfocado");
await evalua("document.getElementById(\"b-ocular\").click()");
for (const [ms, nombre] of [[450, "a"], [550, "b"], [700, "c"], [700, "d"]]) { await w(ms); await foto(`cel-transicion-${nombre}.png`); }
res.push({ prueba: "entrar al ocular", ok: (await evalua("__demo.modo()")) === "ocular" });
await evalua("document.getElementById(\"o-volver\").click()");
await w(500); await foto("cel-salida-a.png");
await w(1600); await foto("cel-salida-b.png");
res.push({ prueba: "salir del ocular", ok: (await evalua("__demo.modo()")) === "normal" });

// ---------------------------------------------------------------- vista compuesta, guía y controles en el encuadre 3D
for (const [ancho, alto, movil, pre] of [[412, 915, true, "cel"], [1280, 720, false, "pc"]]) {
  MOVIL = movil;
  await vista(ancho, alto, movil, "index.html?captura=ocular-apagado", `${pre}-ocular-guia-interruptor.png`);
  res.push({ prueba: `${pre}: guía con luz apagada`, guia: await evalua("__demo.guia()"), ok: (await evalua("__demo.guia()")) === "interruptor" });
  res.push({ ...(await probar("interruptor", "toque", "E.luz")), vista: pre });
  await w(300);
  await foto(`${pre}-ocular-guia-macro.png`);
  res.push({ prueba: `${pre}: guía muy borroso con flecha en el 3D`, guia: await evalua("__demo.guia()"), ok: (await evalua("__demo.guia()")) === "macro" && !(await evalua("document.getElementById('flecha').hidden")) });
  res.push({ ...(await probar("macro", [0, -110], "E.platina")), vista: pre });
  res.push({ ...(await probar("micro", [0, -40], "E.micro")), vista: pre });
  res.push({ ...(await probar("intensidad", [0, -40], "E.intensidad")), vista: pre });
  res.push({ ...(await probar("diafragma", [40, 0], "E.diafragma")), vista: pre });
  await foto(`${pre}-ocular-tras-controles.png`);
}
// guía cerca del foco y enfocado (cel)
MOVIL = true;
await vista(412, 915, true, "index.html?captura=ocular-borroso", "cel-ocular-guia-micro.png");
res.push({ prueba: "cel: guía cerca del foco", guia: await evalua("__demo.guia()"), ok: (await evalua("__demo.guia()")) === "micro" });
await vista(412, 915, true, "index.html?captura=ocular", "cel-ocular-enfocado.png");
res.push({ prueba: "cel: enfocado sin resaltar", guia: await evalua("__demo.guia()"), ok: (await evalua("__demo.guia()")) === null });

}
if (va("guia")) {
// fricción (tacto real, 19 dic): el macro se detiene en cuanto se suelta, aunque el arrastre haya sido rápido (antes seguía girando)
await abrir(412, 915, true, "index.html?captura=ocular-lejos");
{
  await camaraQuieta();
  // que termine la precarga de baldosas (en ratos libres; sin GPU cada una tarda > 0.1 s y retrasaría los eventos)
  for (let i = 0; i < 60 && (await evalua("__demo.pendientes()")) > 0; i++) await w(500);
  const p = await puntoDe("macro");
  // arrastre rápido con eventos de puntero en la página (los táctiles de CDP tardan ~300 ms cada uno sin GPU)
  const r = JSON.parse(await evalua(`new Promise(async (listo) => {
    const el = document.querySelector(".lienzo-o canvas"), ev = (t, y) => el.dispatchEvent(new PointerEvent(t, { clientX: ${p.x}, clientY: y, pointerId: 7, pointerType: "touch", isPrimary: true, bubbles: true }));
    const espera = (ms) => new Promise((r) => setTimeout(r, ms));
    // soltar en el mismo turno que el último movimiento (un «flick»): es el gesto que antes daba inercia
    const antes = __demo.E.platina;
    ev("pointerdown", ${p.y}); for (let k = 1; k <= 5; k++) { await espera(16); ev("pointermove", ${p.y} - k * 14); } ev("pointerup", ${p.y} - 70);
    const a = __demo.E.platina; await espera(600);            // sin GPU el primer cuadro tras soltar puede tardar > 0.5 s
    listo(JSON.stringify({ antes, a, b: __demo.E.platina }));
  })`));
  const a = r.a, b = r.b;
  res.push({ prueba: "el macro se mueve con el dedo y se detiene al soltarlo (fricción de tacto.json)", antes: r.antes, al_soltar: a, despues_600ms: b, gesto: JSON.parse(await evalua("JSON.stringify((window.__registro || []).slice(-1))")), ok: a !== r.antes && b === a });
}

// ---------------------------------------------------------------- fichas en 3 líneas y «Guíame» (6 pasos) con toques reales
MOVIL = true;
await vista(412, 915, true, "index.html?captura=ficha", "cel-ficha.png");
await vista(1280, 720, false, "index.html?captura=ficha", "pc-ficha.png");
await abrir(412, 915, true, "index.html?captura=inicio");
await evalua("document.getElementById(\"b-guia\").click()");
await w(500);
const pasoGuia = async (nombre) => res.push({ prueba: "guíame: " + nombre, paso: await evalua("__demo.paso()"), guia: await evalua("__demo.guia()") });
await pasoGuia("al abrir");
await foto("cel-guia-1.png");
await evalua("__demo.irA(\"luz\", true)"); res.push({ ...(await probar("interruptor", "toque", "E.luz")), vista: "guíame" });
await pasoGuia("luz prendida (el 4× ya estaba: se marca solo)");
await evalua("__demo.irA(\"completa\", true)"); await w(400); await foto("cel-guia-3.png");
await evalua("__demo.irA(\"tornillos\", true)"); res.push({ ...(await probar("macro", [0, -100], "E.platina")), vista: "guíame" });
// 23 dic: el paso se cumple cuando el tornillo chico ya puede terminar de enfocar; el grande se sigue girando con el dedo
for (let k = 0; k < 6 && (await evalua("__demo.paso()")) === 2; k++) { await probar("macro", [0, -60], "E.platina"); await w(700); }
res.push({ prueba: "guíame: «Sube la platina» se cumple girando el tornillo grande con el dedo", platina: await evalua("__demo.E.platina"), ok: (await evalua("__demo.paso()")) === 3 });
await pasoGuia("platina cerca del foco");
await foto("cel-guia-4.png");
await evalua("__demo.E.platina = -0.0002; __demo.abrirGuia && 0");     // como si se hubiera afinado con el macro
res.push({ ...(await probar("micro", [0, -50], "E.micro")), vista: "guíame" });
await pasoGuia("enfocado con el micro");
await evalua("__demo.irA(\"luz\", true)"); res.push({ ...(await probar("diafragma", [30, 0], "E.diafragma")), vista: "guíame" });
await pasoGuia("diafragma ajustado");
await evalua("__demo.irA(\"revolver\", true)"); res.push({ ...(await probar("revolver", [130, 0], "E.rev")), vista: "guíame" });
await w(800);
await pasoGuia("10× (sigue: enfoca a 10× con el tornillo chico)");
// 10 dic: «Enfoca a 10×» es su propio paso; se afina con el dedo en el micrométrico hasta que el paso se marca
await evalua("__demo.irA(\"tornillos\", true)"); await w(700);
for (let k = 0; k < 8 && (await evalua("__demo.paso()")) === 6; k++) {
  const pm = await puntoDe("micro"); if (!pm) break;
  const f0 = JSON.parse(await evalua("JSON.stringify(__demo.estadoFoco())")).focoT;
  await arrastrar(pm.x, pm.y, 0, -12, 4, 300); await w(300);
  const f1 = JSON.parse(await evalua("JSON.stringify(__demo.estadoFoco())")).focoT, porPx = (f1 - f0) / -12;
  if (!porPx || (await evalua("__demo.paso()")) !== 6) continue;
  const dy = Math.max(-150, Math.min(150, -f1 / porPx));
  await arrastrar(pm.x, pm.y, 0, dy, Math.max(4, Math.round(Math.abs(dy) / 12)), 400); await w(400);
}
res.push({ prueba: "guíame: «Enfoca a 10×» se cumple girando el tornillo chico con el dedo", paso: await evalua("__demo.paso()"), guia: await evalua("__demo.guia()"), ok: (await evalua("__demo.paso()")) === 7 });
// 18 dic · Caquiztli: lo que sonó (o habría sonado: la suite va sin audio) en cada paso recorrido con el dedo
{
  const reg = JSON.parse(await evalua("JSON.stringify(window.__caquiztli.registro())"));
  const G = GUIONES.microscopio, pasos = ["Prende la luz", "Sube la platina", "Enfoca", "Diafragma", "Objetivo 10×", "Enfoca a 10×"];
  const f = revisarSonido(reg, G.pasos, { pasos, siempreNunca: G.siempreNunca });
  res.push({ prueba: "sonido por paso de Guíame: cada paso recorrido suena lo suyo y nada choca (kit/sonidos/guiones.js)", fallas: f, renglones: reg.filter((r) => r.paso).length, ok: f.length === 0 });
}
// B. cuidar al terminar: bajar platina, 4×, quitar laminilla, limpiar (el dedo deja mancha), bajar la luz y apagar
await evalua("(() => { __demo.E.platina = __demo.E.macroCrudo = -0.01; __demo.E.micro = 0; __demo.cambio(); })()"); await w(400);
await pasoGuia("platina abajo → regresa a 4×");
await evalua("(() => { __demo.E.rev = __demo.E.revVis = 0; __demo.cambio(); })()"); await w(400);
const accionesPaso = async () => JSON.parse(await evalua("JSON.stringify([...document.querySelectorAll('#paso-acciones button')].map((b) => b.textContent))"));
const tocarAccion = (t) => evalua(`[...document.querySelectorAll('#paso-acciones button')].find((b) => b.textContent === ${JSON.stringify(t)}).click()`);
const acc1 = await accionesPaso();
res.push({ prueba: "cuidar: paso «Quita la laminilla» sin botón (§12: con la mano)", paso: await evalua("__demo.paso()"), acciones: acc1, guia: await evalua("__demo.guia()"), ok: (await evalua("__demo.paso()")) === 9 && acc1.length === 0 && (await evalua("__demo.guia()")) === "pinza" });
// la pinza y la laminilla con la mano: se arrastran en la dirección en que se mueven en pantalla
await evalua("__demo.irA('platina', true)"); await w(700);
const arrastrarMano = async (c, u) => { const v = JSON.parse(await evalua(`JSON.stringify(__demo.vectorMano("${c}"))`)), p = (await puntoDe(c)) || JSON.parse(await evalua(`JSON.stringify(__demo.pantallaControl("${c}", 0))`)); await arrastrar(p.x, p.y, v.vx * u, v.vy * u, 10, 500); };   // cerrada: la laminilla no se agarra (gira la cámara)
await evalua("__demo.aviso(''); window.__sonidos = []");
await arrastrarMano("laminilla", 1); await w(300);
res.push({ prueba: "mano: con la pinza cerrada la laminilla no se mueve", lam: await evalua("__demo.E.lam"), ok: (await evalua("__demo.E.lam")) === 0 && (await evalua("__demo.E.laminilla")) === true });
await arrastrarMano("pinza", 0.5); await w(700);
res.push({ prueba: "mano: la pinza a medias regresa sola con clic", pinza: await evalua("__demo.E.pinza"), sonidos: await evalua("JSON.stringify(window.__sonidos)"), ok: (await evalua("__demo.E.pinza")) === 0 && (await evalua("(window.__sonidos || []).includes('microscopio/pinza.cierra') || !window.__sonidoActivo")) !== false });
await arrastrarMano("pinza", 1.6); await w(700);
res.push({ prueba: "mano: la pinza hasta su tope se queda abierta", pinza: await evalua("__demo.E.pinza"), guia: await evalua("__demo.guia()"), ok: (await evalua("__demo.E.pinza")) === 1 && (await evalua("__demo.guia()")) === "laminilla" });
await foto("cel-mano-pinza-abierta.png");
// un punto de la zona central de la laminilla que se vea (entre sus dos orillas; el objetivo puede tapar el centro exacto)
const centroLam = async () => { const a = JSON.parse(await evalua("JSON.stringify(__demo.pantallaControl('laminilla', 0))")), b = JSON.parse(await evalua("JSON.stringify(__demo.pantallaControl('laminilla', 1))"));
  for (const t of [0.5, 0.45, 0.55, 0.4, 0.6, 0.35, 0.65]) for (const dy of [0, 12, -12, 24, -24]) { const p = { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t + dy };
    if ((await evalua(`__demo.controlEn(${p.x}, ${p.y})`)) === "huella") return p; }
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
const h0 = await evalua("__demo.sesion().errores.huella || 0"), pc = await centroLam();
await toque(pc.x, pc.y); await w(200);
res.push({ prueba: "mano: tocar la laminilla por el centro avisa (huellas) y cuenta el error", punto: pc, nota: await evalua("document.getElementById('paso-nota').textContent"), huellas: (await evalua("__demo.sesion().errores.huella || 0")) - h0, lam: await evalua("__demo.E.lam"), ok: /orillas/.test(await evalua("document.getElementById('paso-nota').textContent")) && (await evalua("__demo.sesion().errores.huella || 0")) - h0 === 1 && (await evalua("__demo.E.lam")) === 0 });
await arrastrarMano("laminilla", 1.6); await w(500);
res.push({ prueba: "cuidar: la laminilla sale por una orilla (3D, chip y campo)", laminilla: await evalua("__demo.E.laminilla"), lam: await evalua("__demo.E.lam"), chip: await evalua("document.getElementById('b-laminilla').textContent"), paso: await evalua("__demo.paso()"), ok: (await evalua("__demo.E.laminilla")) === false && (await evalua("__demo.E.lam")) === 1 && (await evalua("document.getElementById('b-laminilla').textContent")) === "Sin laminilla" && (await evalua("__demo.paso()")) === 10 });
await foto("cel-mano-laminilla-afuera.png");
await tocarAccion("Con el dedo"); await w(400);
const manchaOk = await evalua("__demo.E.mancha"), errMancha = await evalua("__demo.sesion?.().errores.mancha ?? -1");
res.push({ prueba: "cuidar: tocar la lente con el dedo deja mancha (error contado)", mancha: manchaOk, errMancha, paso: await evalua("__demo.paso()"), ok: manchaOk === true && (await evalua("__demo.paso()")) === 10 });
await evalua("__demo.abrirOcular(true)"); await w(700); await foto("cel-cuidar-mancha.png"); await evalua("__demo.cerrarOcular()"); await w(900);
await tocarAccion("Papel para lentes"); await w(400);
res.push({ prueba: "cuidar: el papel para lentes limpia mancha y polvo", mancha: await evalua("__demo.E.mancha"), polvo: await evalua("__demo.E.polvo"), paso: await evalua("__demo.paso()"), ok: (await evalua("__demo.E.mancha")) === false && (await evalua("__demo.E.polvo")) === false && (await evalua("__demo.paso()")) === 11 });
await evalua("(() => { __demo.E.intensidad = 0.1; __demo.cambio(); })()"); await w(400);
await evalua("document.getElementById('b-luz').click()"); await w(500);
res.push({ prueba: "cuidar: luz baja y apagado → ¡Listo!", paso: await evalua("__demo.paso()"), texto: await evalua("document.getElementById('paso-num').textContent"), ok: (await evalua("__demo.paso()")) === 13 && (await evalua("document.getElementById('paso-num').textContent")) === "¡Listo!" });
await foto("cel-cuidar-listo.png");
// §12: «¡Listo!» se va solo (~4 s) y deja libre el microscopio; con la guía activa, un aviso va dentro de su caja
await w(4300);
res.push({ prueba: "§12: «¡Listo!» se cierra solo a los ~4 s", pasos: await evalua("document.getElementById('pasos').hidden"), ok: (await evalua("document.getElementById('pasos').hidden")) === true });
await evalua("document.getElementById('b-guia').click()"); await w(300);
await evalua("__demo.aviso('Aviso de prueba')"); await w(200);
const nota = JSON.parse(await evalua("JSON.stringify({ nota: document.getElementById('paso-nota').textContent, suelto: !document.getElementById('aviso').hidden })"));
res.push({ prueba: "§12: con la guía, el aviso va dentro de su caja (un solo mensaje)", ...nota, ok: nota.nota === "Aviso de prueba" && !nota.suelto });
await w(4200);
res.push({ prueba: "§12: el aviso se va solo a los ~4 s", ok: (await evalua("document.getElementById('paso-nota').textContent")) === "" });
await evalua("document.getElementById('b-guia').click()"); await w(300);
await evalua("__demo.irA(\"completa\", true)"); await w(400); await foto("cel-guia-fin.png");
await vista(1280, 720, false, "index.html?captura=inicio", "pc-guia-0.png");
await evalua("document.getElementById(\"b-guia\").click()"); await w(600); await foto("pc-guia-1.png");

}
// ---------------------------------------------------------------- cajón de laminillas: 3 muestras × 3 aumentos, selector real
if (va("muestras")) {
  MOVIL = true;
  for (const m of ["cebolla", "mejilla", "hoja", "raiz", "diatomeas"]) for (const k of [0, 1, 2]) {
    await vista(412, 915, true, `index.html?captura=ocular&m=${m}&k=${k}`, `cel-muestra-${m}-${[4, 10, 40][k]}x.png`);
    const t = await evalua("document.getElementById(\"ocular-pista\").textContent");
    res.push({ prueba: `muestra ${m} a ${[4, 10, 40][k]}×`, texto: t, ok: t.startsWith("¡Enfocado!") });
  }
  await vista(1280, 720, false, "index.html?captura=ocular&m=hoja&k=2", "pc-muestra-hoja-40x.png");
  await vista(412, 915, true, "index.html?captura=enfocado&cajon=1", "cel-cajon.png");
  await vista(1280, 720, false, "index.html?captura=enfocado&cajon=1", "pc-cajon.png");
  // selector real: botón «Laminilla» → elegir la mejilla (vista normal) y la hoja (dentro del ocular)
  await abrir(412, 915, true, "index.html?captura=enfocado");
  const tocarEl = async (sel) => { const r = JSON.parse(await evalua(`JSON.stringify((() => { const e = document.querySelector(${JSON.stringify(sel)}); e.scrollIntoView({ block: "nearest" }); const b = e.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; })())`)); await toque(r.x, r.y); };
  await tocarEl("#b-laminilla"); await tocarEl("#cajon [data-muestra=mejilla]");
  res.push({ prueba: "selector en la vista normal: pide cambiarla con la mano", pendiente: await evalua("__demo.E.pendiente"), aviso: await evalua("document.getElementById(\"aviso-texto\").textContent"), ok: (await evalua("__demo.E.pendiente")) === "mejilla" && (await evalua("__demo.E.muestra")) === "cebolla" && (await evalua("document.getElementById(\"cajon\").hidden")) });
  await evalua("__demo.cambioRapido()"); await w(200);
  res.push({ prueba: "selector: quitar y poner (Controles alternativos) cambia la laminilla", muestra: await evalua("__demo.E.muestra"), ok: (await evalua("__demo.E.muestra")) === "mejilla" && (await evalua("__demo.E.laminilla")) === true });
  await w(400); await foto("cel-mini-mejilla.png");
  await evalua("__demo.abrirOcular(true)"); await w(500);
  // §12: desde el ocular, el cajón cambia la laminilla con una animación corta y te quedas en el ocular (mismo aumento)
  const rev0 = await evalua("__demo.E.rev");
  const tocarCajon = async (m) => {              // abre el cajón, lleva la ficha a la vista y la toca
    for (let i = 0; i < 3 && (await evalua("document.getElementById(\"cajon\").hidden")); i++) { await tocarEl("#o-laminilla"); await w(200); }
    await evalua(`document.querySelector("#cajon [data-muestra=${m}]").scrollIntoView({ block: "center" })`); await w(200);
    await tocarEl(`#cajon [data-muestra=${m}]`);
  };
  const cambiarO = async (m, fotoMedio) => {
    await tocarCajon(m);
    const t0 = Date.now(); let medio = false, tMedio = 0;
    for (let i = 0; i < 40 && (await evalua("__demo.cambiando()")); i++) { if (fotoMedio && !medio && Date.now() - t0 > 450) { medio = true; const a = Date.now(); await foto(fotoMedio); tMedio = Date.now() - a; } await w(100); }
    const r = JSON.parse(await evalua("JSON.stringify({ modo: __demo.modo(), muestra: __demo.E.muestra, lam: __demo.E.laminilla, pinza: __demo.E.pinza, rev: __demo.E.rev, carro: [__demo.E.carroX, __demo.E.carroY], cambiando: __demo.cambiando() })"));
    return { ...r, ms: Date.now() - t0 - tMedio };
  };
  const c1 = await cambiarO("hoja", "cel-ocular-cambio-medio.png");
  res.push({ prueba: "selector en el ocular: animación y te quedas en el ocular", ...c1, ok: c1.modo === "ocular" && c1.muestra === "hoja" && c1.lam && c1.pinza === 0 && c1.rev === rev0 && !c1.cambiando && c1.ms < 2600 });
  const seq = [];
  for (const m of ["cebolla", "diatomeas", "raiz", "mejilla"]) seq.push(await cambiarO(m));
  res.push({ prueba: "ocular: cebolla → diatomeas → raíz → mejilla seguido", seq: seq.map((r) => `${r.muestra}/${r.modo}/${r.ms}ms`).join(" "), errores: await evalua("(window.__errores || []).length"),
    ok: seq.map((r) => r.muestra).join() === "cebolla,diatomeas,raiz,mejilla" && seq.every((r) => r.modo === "ocular" && r.lam && r.pinza === 0 && r.rev === rev0) && (await evalua("(window.__errores || []).length")) === 0 });
  // §12: en el ocular sin laminilla, «No hay laminilla» con su botón «Poner laminilla» (animación corta, sin salir)
  await evalua("__demo.quitarLaminilla()"); await w(400);
  const sl = JSON.parse(await evalua("JSON.stringify({ texto: document.getElementById(\"o-pista-guia\").textContent, boton: !document.getElementById(\"o-poner-lam\").hidden, chip: document.getElementById(\"o-laminilla\").textContent.trim() })"));
  await foto("cel-ocular-sin-laminilla.png");
  await tocarEl("#o-poner-lam");
  for (let i = 0; i < 50 && ((await evalua("__demo.cambiando()")) || !(await evalua("__demo.E.laminilla"))); i++) await w(100);
  const sl2 = JSON.parse(await evalua("JSON.stringify({ modo: __demo.modo(), lam: __demo.E.laminilla, muestra: __demo.E.muestra, boton: !document.getElementById(\"o-poner-lam\").hidden, pinza: __demo.E.pinza })"));
  res.push({ prueba: "ocular sin laminilla: aviso y botón «Poner laminilla» (te quedas en el ocular)", ...sl, despues: sl2,
    ok: /No hay laminilla/.test(sl.texto) && sl.boton && sl2.modo === "ocular" && sl2.lam && sl2.muestra === "mejilla" && !sl2.boton && sl2.pinza === 0 });
  // dos elecciones sin esperar: entra la última
  await tocarCajon("cebolla"); await w(100);
  await tocarCajon("hoja");
  for (let i = 0; i < 50 && (await evalua("__demo.cambiando()")); i++) await w(100);
  res.push({ prueba: "ocular: elegir otra a media animación entra la última", muestra: await evalua("__demo.E.muestra"), ok: (await evalua("__demo.E.muestra")) === "hoja" && (await evalua("__demo.modo()")) === "ocular" });
  // con Guíame (enseña el cambio a mano): sale del ocular, dice por qué, guía en la pinza y al terminar regresa solo
  await evalua("__demo.cerrarOcular()"); for (let i = 0; i < 20 && (await evalua("__demo.modo()")) !== "normal"; i++) await w(300);
  await evalua("document.getElementById(\"b-guia\").click()"); await w(500);
  await evalua("__demo.abrirOcular(true)"); await w(400);
  await tocarCajon("cebolla");
  for (let i = 0; i < 20 && (await evalua("__demo.modo()")) !== "normal"; i++) await w(300);
  // el aviso llega un momento después de salir del ocular (y dura 4 s): se espera a verlo, no 300 ms
  const dice = async (re) => { for (let i = 0; i < 30 && !re.test(await evalua("document.getElementById(\"paso-nota\").textContent + document.getElementById(\"aviso-texto\").textContent")); i++) await w(100); };
  await dice(/Cambia la laminilla/);
  const g1 = JSON.parse(await evalua("JSON.stringify({ modo: __demo.modo(), pendiente: __demo.E.pendiente, nota: document.getElementById(\"paso-nota\").textContent + document.getElementById(\"aviso-texto\").textContent, pista: __demo.guia() })"));
  res.push({ prueba: "Guíame en el ocular: sale y avisa «Cambia la laminilla»", ...g1, ok: g1.modo === "normal" && g1.pendiente === "cebolla" && /Cambia la laminilla/.test(g1.nota) && g1.pista === "pinza" });
  await evalua("__demo.quitarLaminilla()"); await w(200); await evalua("__demo.ponerLaminilla()");
  for (let i = 0; i < 20 && (await evalua("__demo.modo()")) !== "ocular"; i++) await w(300);
  res.push({ prueba: "Guíame: al poner la nueva regresa solo al ocular", modo: await evalua("__demo.modo()"), muestra: await evalua("__demo.E.muestra"), ok: (await evalua("__demo.modo()")) === "ocular" && (await evalua("__demo.E.muestra")) === "cebolla" });
  // con Guíame, «Poner laminilla» te saca del ocular (se pone con la mano), avisa por qué y al ponerla regresa solo
  await evalua("__demo.quitarLaminilla()"); await w(400);
  await tocarEl("#o-poner-lam");
  for (let i = 0; i < 20 && (await evalua("__demo.modo()")) !== "normal"; i++) await w(300);
  await dice(/Pon la laminilla/);
  const g2 = JSON.parse(await evalua("JSON.stringify({ modo: __demo.modo(), nota: document.getElementById(\"paso-nota\").textContent, lam: __demo.E.laminilla })"));
  await evalua("__demo.ponerLaminilla()");
  for (let i = 0; i < 20 && (await evalua("__demo.modo()")) !== "ocular"; i++) await w(300);
  res.push({ prueba: "Guíame: «Poner laminilla» saca del ocular con aviso y regresa solo", ...g2, vuelve: await evalua("__demo.modo()"), ok: g2.modo === "normal" && /Pon la laminilla/.test(g2.nota) && !g2.lam && (await evalua("__demo.modo()")) === "ocular" });
  await evalua("__demo.cerrarOcular()"); for (let i = 0; i < 20 && (await evalua("__demo.modo()")) !== "normal"; i++) await w(300);
  await evalua("document.getElementById(\"b-guia\").click()"); await w(300);
  await evalua("__demo.cambioRapido && __demo.ponerMuestra ? __demo.ponerMuestra(\"hoja\") : 0"); await evalua("__demo.abrirOcular(true)"); await w(500);
  await w(400); await foto("cel-ocular-hoja.png");
  const ms = await evalua(`(() => { const c = document.getElementById("campo"); const t0 = performance.now(); for (let i = 0; i < 5; i++) { __demo.E.carroX += 0.0001; } return 0; })()`);
  // «Dibujo ↔ Realista»: el deslizador cambia el acabado del campo en todas las muestras y aumentos (sin fotos)
  const firma = `(() => { const c = document.getElementById("campo"), g = c.getContext("2d"), d = g.getImageData(c.width / 4, c.height / 4, c.width / 2, c.height / 2).data; let s = 0; for (let i = 0; i < d.length; i += 4) s += d[i] * 3 + d[i + 1] * 5 + d[i + 2] * 7; return s / d.length; })()`;
  const pix = `(() => { const c = document.getElementById("campo"); return c.getContext("2d").getImageData(c.width / 4, c.height / 4, c.width / 2, c.height / 2).data; })()`;
  const guardarPix = `(() => { window.__pix = ${pix}; return 0; })()`;
  const difPix = `(() => { const a = window.__pix, b = ${pix}; let t = 0; for (let i = 0; i < a.length; i += 4) t += Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]); return +(t / (a.length / 4) / 3).toFixed(2); })()`;
  const estilo = (v) => evalua(`__demo.ponerEstilo(${v})`);
  for (const m of ["cebolla", "mejilla", "hoja"]) for (const k of [0, 1, 2, 3]) {
    await abrir(412, 915, true, `index.html?captura=ocular&m=${m}&k=${k}`); await w(400);
    await evalua(guardarPix);
    await estilo(1); await w(500);
    const dif = await evalua(difPix);
    const r = JSON.parse(await evalua(`JSON.stringify({ valor: __demo.estilo(), texto: document.getElementById("o-estilo-txt").textContent, errores: (window.__errores || []).length })`));
    res.push({ prueba: `realista: ${m} a ${[4, 10, 40, 100][k]}×`, ...r, dif, ok: dif > 4 && r.valor === 1 && r.texto === "Realista" && r.errores === 0 });
    if (k === 1) await foto(`cel-realista-${m}-10x.png`);
  }
  await abrir(412, 915, true, "index.html?captura=ocular&m=hoja&k=1"); await w(400);
  await evalua(guardarPix); await estilo(1); await w(400); const dR = await evalua(difPix); await estilo(0.5); await w(400); const dM = await evalua(difPix);
  res.push({ prueba: "realista: a la mitad mezcla los dos", difRealista: dR, difMitad: dM, texto: await evalua("document.getElementById('o-estilo').getAttribute('aria-label')"),
    ok: dM > dR * 0.25 && dM < dR * 0.75 });
  // raíz y diatomeas (§12, tres vistas): el botón recorre Dibujo → Realista → Foto → Dibujo, y cada vista se ve distinta
  for (const mt of ["raiz", "diatomeas"]) for (const k of [0, 1, 2]) {
    await abrir(412, 915, true, `index.html?captura=ocular&m=${mt}&k=${k}`); await w(600);
    const vistaR = () => evalua(`JSON.stringify({ v: __demo.vistaEstilo(), t: document.getElementById("o-estilo-txt").textContent })`).then(JSON.parse);
    const pasos = [await vistaR()]; const difs = [], sinFoto = mt === "diatomeas" && k < 2, vistas = sinFoto ? ["dibujo", "realista", "dibujo"] : ["dibujo", "realista", "foto", "dibujo"];   // diatomeas: a 4× y 10× no se distingue ninguna, no hay foto
    const minimo = k && mt === "raiz" ? 3 : mt === "diatomeas" ? 0.5 : 1;   // a 4× el corte es un puntito; diatomeas: vidrio casi gris
    for (let i = 1; i < vistas.length; i++) {
      await evalua(guardarPix); await evalua("document.getElementById('o-estilo').click()"); await w(900);
      // con calidad alta (campo a 2 px por px) y GPU por software, hornear la vista nueva tarda más de 0.9 s: se espera
      // a que el campo cambie de verdad (tope 8 s) en vez de medirlo a medio hacer
      for (let q = 0; q < 14 && (await evalua(difPix)) <= minimo; q++) await w(500);
      difs.push(await evalua(difPix)); pasos.push(await vistaR());
      if (k === (mt === "raiz" ? 1 : 2)) await foto(`cel-${mt}-${[4, 10, 40][k]}x-${pasos.at(-1).v}.png`);
    }
    if (mt === "diatomeas" && k === 2) {          // crédito corto bajo el campo; los nombres completos, en la ficha del cajón
      const cr = JSON.parse(await evalua("JSON.stringify({ corto: document.getElementById(\"o-texturas\").textContent, ficha: document.querySelector(\"#cajon [data-muestra=diatomeas] .laminilla-credito\")?.textContent || \"\" })"));
      res.push({ prueba: "diatomeas: crédito corto «Kloster et al. (CC BY 4.0)» y completo en la ficha", ...cr, ok: cr.corto === "Foto: Kloster et al. (CC BY 4.0)" && /Burfeid-Castellanos/.test(cr.ficha) && /Beszteri/.test(cr.ficha) && /CC BY 4.0/.test(cr.ficha) });
    }
    if (mt === "diatomeas" && !sinFoto) {         // foto por niveles: solo baja el nivel que pide el aumento
      const bajados = JSON.parse(await evalua("JSON.stringify(performance.getEntriesByType(\"resource\").map((r) => r.name.match(/diat-([0-9.]+)\.webp/)?.[1]).filter(Boolean))"));
      // el nivel fino depende de la resolución del campo (§16: en «ligera» se dibuja a 1 px por px de CSS y el nivel 1 ya
      // llena cada píxel); con 1.5 o más, a 40× tiene que bajar el 0.5
      const dprCampo = await evalua("globalThis.__calidad?.dprCampo?.() ?? devicePixelRatio");
      res.push({ prueba: `diatomeas ${[4, 10, 40][k]}×: foto por niveles`, bajados, dprCampo, ok: bajados.includes("0.5") || bajados.includes("0.25") || (dprCampo < 1.5 && bajados.includes("1")) });
    }
    const errores = await evalua("(window.__errores || []).length");
    res.push({ prueba: `${mt} ${[4, 10, 40][k]}×: ${vistas.join(" → ")}`, pasos: pasos.map((p) => p.t).join(" → "), difs, errores,
      ok: pasos.map((p) => p.v).join() === vistas.join() && pasos.map((p) => p.t.toLowerCase()).join() === vistas.join() && difs.every((d) => d > minimo) && errores === 0 });   // a 4× el corte es un puntito; diatomeas: vidrio casi gris (Dibujo → Realista da entre 0.9 y 1.2 según la corrida; sin cambio da 0)
  }
  // en realista, ir y volver con el carro tampoco redibuja (las baldosas realistas también van en caché)
  await estilo(1); await w(400);
  for (const d of [0.0002, -0.0002]) { await evalua(`(() => { __demo.E.carroX += ${d}; __demo.cambio(); })()`); await w(300); }
  const r0 = JSON.parse(await evalua("JSON.stringify(__demo.baldosas())"));
  for (let i = 0; i < 6; i++) { await evalua(`(() => { __demo.E.carroX += ${i % 2 ? -0.0002 : 0.0002}; __demo.cambio(); })()`); await w(120); }
  const r1 = JSON.parse(await evalua("JSON.stringify(__demo.baldosas())"));
  res.push({ prueba: "realista: caché, ir y volver no redibuja", antes: r0, despues: r1, ok: r1[1] === r0[1] });
  await estilo(0); await w(200);
  // fila compacta: el botón «Dibujo/Realista» cambia con un fundido; arrastrarlo de lado mezcla
  const centroDe = async (sel) => JSON.parse(await evalua(`JSON.stringify((() => { const b = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return { x: Math.round(b.x + b.width / 2), y: Math.round(b.y + b.height / 2) }; })())`));
  await abrir(412, 915, true, "index.html?captura=ocular&m=cebolla&k=1"); await w(500);
  await tocarEl("#o-estilo"); for (let i = 0; i < 30 && (await evalua("__demo.estilo()")) < 1; i++) await w(200);
  const e1 = JSON.parse(await evalua(`JSON.stringify({ v: __demo.estilo(), txt: document.getElementById("o-estilo-txt").textContent, pulsado: document.getElementById("o-estilo").getAttribute("aria-pressed") })`));
  res.push({ prueba: "fila: tocar «Dibujo» pasa a «Realista»", ...e1, ok: e1.v === 1 && e1.txt === "Realista" && e1.pulsado === "true" });
  const eb = await centroDe("#o-estilo"); await arrastrar(eb.x, eb.y, -70, 0, 10, 400);
  const e2 = await evalua("__demo.estilo()");
  res.push({ prueba: "fila: arrastrar el botón de estilo mezcla", v: e2, ok: e2 > 0.3 && e2 < 0.7 });
  await estilo(0); await w(200);
  // 10 dic (regla «como en la vida real»): el objetivo se cambia girando el revólver en 3D; su botón solo vive en
  // «Controles alternativos» y sigue funcionando
  const sinFila = await evalua("!document.getElementById('o-aumento') && !document.getElementById('o-revolver-2') && !!document.querySelector('#alternativos #o-revolver')");
  const revAlt = await evalua("__demo.E.rev");
  await evalua("document.getElementById('o-revolver').click()"); await w(1800);
  const txtRev = await evalua("document.getElementById('o-revolver').textContent"), revAlt2 = await evalua("__demo.E.rev");
  res.push({ prueba: "el revólver no tiene botón en la fila ni en la barra; «Girar revólver» de alternativos sí lo gira", sinFila, txt: txtRev, revAlt, revAlt2, ok: sinFila && revAlt2 !== revAlt && /ahora \d+×/.test(txtRev) });
  // el campo es el protagonista: ≈ 82 % del ancho (11 dic: antes 88; el 3D de abajo creció), una sola fila debajo, todo dentro de la pantalla
  await abrir(412, 915, true, "index.html?captura=ocular&m=cebolla&k=1"); await w(600);
  const lay = JSON.parse(await evalua(`JSON.stringify((() => { const c = document.getElementById("campo").getBoundingClientRect(), bs = [...document.querySelectorAll(".o-fila > .o-btn:not([hidden]), .o-fila > details > summary")].map((b) => b.getBoundingClientRect());
    return { campo: Math.round(c.width), filas: new Set(bs.map((b) => Math.round(b.top))).size, botones: bs.length, abajo: Math.round(Math.max(...bs.map((b) => b.bottom))), dentro: bs.every((b) => b.left >= 0 && b.right <= innerWidth), alto3d: Math.round(document.getElementById("lienzo-o").getBoundingClientRect().height) }; })())`));
  res.push({ prueba: "ocular cel: campo ≈ 82 % del ancho y una sola fila", ...lay, ok: lay.campo >= 335 && lay.filas === 1 && lay.botones >= 5 && lay.dentro && lay.alto3d >= 320 });
  await foto("cel-ocular-normal.png");
  // «ojo en el ocular»: doble toque en el campo; franja con macro, micro y luz; «Salir» o doble toque regresan
  const cc = await centroDe("#campo");
  const dobleToque = async () => { await puntero("abajo", cc.x, cc.y); await w(50); await puntero("arriba", cc.x, cc.y); await w(110); await puntero("abajo", cc.x, cc.y); await w(50); await puntero("arriba", cc.x, cc.y); await w(700); };
  const sinPrecarga = async () => { for (let i = 0; i < 60 && (await evalua("__demo.pendientes()")) > 0; i++) await w(500); await w(300); };   // sin GPU, hornear retrasa los toques
  await sinPrecarga();
  // y que la página se asiente (sin GPU los toques llegan al ritmo de los cuadros): cuadros en 1.5 s
  const cuadros = await evalua("new Promise((r) => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 1500) requestAnimationFrame(f); else r(n); }; requestAnimationFrame(f); })");
  const carro0 = await evalua("__demo.E.carroX");
  await dobleToque();
  const ojo = JSON.parse(await evalua(`JSON.stringify({ ojo: __demo.ojo(), campo: Math.round(document.getElementById("campo").getBoundingClientRect().width), franja: getComputedStyle(document.querySelector(".ojo-franja")).display, mandos: getComputedStyle(document.querySelector(".o-zona-mandos")).display, carro: __demo.E.carroX })`));
  res.push({ prueba: "ojo en el ocular: el doble toque agranda el campo", ...ojo, cuadros, ok: ojo.ojo && ojo.campo > 480 && ojo.franja === "grid" && ojo.mandos === "none" && ojo.carro === carro0 });
  await foto("cel-ocular-ojo.png");
  await evalua("(() => { __demo.E.platina = __demo.E.macroCrudo = -0.006; __demo.E.micro = 0; __demo.cambio(); })()");   // lejos del tope (4×: +4 mm)
  const p0 = await evalua("__demo.E.platina + __demo.E.micro");
  const tm = await centroDe("#ojo-macro"); await arrastrar(tm.x - 40, tm.y, 80, 0, 10, 400);
  const p1 = await evalua("__demo.E.platina + __demo.E.micro");
  const tu = await centroDe("#ojo-micro"); await arrastrar(tu.x - 40, tu.y, 80, 0, 10, 400);
  const p2 = await evalua("__demo.E.platina + __demo.E.micro");
  res.push({ prueba: "ojo en el ocular: macro y micro con arrastre de lado", p0, p1, p2, ok: p1 > p0 && p2 > p1 && p2 - p1 < p1 - p0 });
  const luz0 = await evalua("__demo.E.luz"); await tocarEl("#ojo-luz"); await w(300);
  res.push({ prueba: "ojo en el ocular: tocar «Luz» la apaga", antes: luz0, despues: await evalua("__demo.E.luz"), ok: luz0 && !(await evalua("__demo.E.luz")) });
  await tocarEl("#ojo-luz"); await w(300);
  await tocarEl("#ojo-salir"); await w(500);
  await sinPrecarga();
  res.push({ prueba: "ojo en el ocular: «Salir» regresa", ojo: await evalua("__demo.ojo()"), ok: !(await evalua("__demo.ojo()")) && (await evalua("getComputedStyle(document.querySelector('.o-zona-mandos')).display")) !== "none" });
  await dobleToque(); const o1 = await evalua("__demo.ojo()"); const cc2 = await centroDe("#campo"); await dobleToque(); const o2 = await evalua("__demo.ojo()");
  res.push({ prueba: "ojo en el ocular: otro doble toque regresa", o1, o2, cc, cc2, ok: o1 && !o2 });
  // «Ver foto real»: solo donde hay foto; abre «Así se ve en la vida real» con foto, crédito y nota; Esc cierra
  const tarjeta = `JSON.stringify({ boton: !document.getElementById("o-verfoto").hidden, abierta: !document.getElementById("foto-tarjeta").hidden,
    titulo: document.getElementById("foto-titulo").textContent, enlaces: document.querySelectorAll("#foto-credito a").length,
    nota: document.getElementById("foto-nota").hidden ? "" : document.getElementById("foto-nota").textContent, img: document.getElementById("foto-img").getAttribute("src"),
    mosaico: !document.getElementById("foto-lienzo").hidden, zoom: document.getElementById("foto-lienzo").dataset.zoom,
    cargada: document.getElementById("foto-lienzo").dataset.listo === "1" || document.getElementById("foto-img").naturalWidth > 0, foco: document.activeElement?.id,
    kb: Math.round(performance.getEntriesByType("resource").filter((e) => e.name.includes("/mosaicos/")).reduce((s, e) => s + (e.transferSize || e.encodedBodySize || 0), 0) / 1024) })`;
  // 13 dic (ronda 2): cebolla, sangre, hoja y maguey llevan la foto DENTRO del campo (modo «Foto»); la tarjeta queda en
  // charco, mejilla y yogur
  await abrir(412, 915, true, "index.html?captura=ocular&m=yogur&k=2"); await w(800);
  await tocarEl("#o-verfoto"); await w(600);
  for (let i = 0; i < 20 && !(await evalua('document.getElementById("foto-lienzo").dataset.listo === "1"')); i++) await w(200);   // el mosaico llega por red
  let t1 = JSON.parse(await evalua(tarjeta));
  res.push({ prueba: "foto real: yogur 40× abre la tarjeta con crédito y nota", ...t1, ok: t1.boton && t1.abierta && t1.titulo === "Así se ve en la vida real" && t1.enlaces === 2 && t1.cargada
    && t1.mosaico && t1.img === null && t1.kb < 150 && t1.nota === "Rayitas y puntitos azules: bacilos y cocos. Sus detalles se ven a 100× con aceite." && t1.foco === "foto-cerrar" });
  await foto("cel-foto-tarjeta-yogur-40x.png");
  // zoom de verdad: + hasta el máximo (1 px del original por px de pantalla) baja solo los cuadros que se ven
  for (let i = 0; i < 6; i++) { await tocarEl("#foto-mas"); await w(200); }
  await w(1200);
  const tz = JSON.parse(await evalua(tarjeta)), masOff = await evalua('document.getElementById("foto-mas").disabled');
  res.push({ prueba: "foto real: + acerca hasta el detalle del original bajando solo lo visible", zoom: tz.zoom, kb: tz.kb, masOff, ok: +tz.zoom > 2 && masOff && tz.kb < 400 });
  await foto("cel-foto-tarjeta-yogur-40x-zoom.png");
  await cdp("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 }); await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 }); await w(300);
  t1 = JSON.parse(await evalua(tarjeta));
  res.push({ prueba: "foto real: Esc cierra la tarjeta", ...t1, ok: !t1.abierta && t1.foco === "o-verfoto" });
  await abrir(412, 915, true, "index.html?captura=ocular&m=mejilla&k=2"); await w(800);
  await tocarEl("#o-verfoto"); await w(1000);
  t1 = JSON.parse(await evalua(tarjeta));
  res.push({ prueba: "foto real: mejilla 40× sin nota", ...t1, ok: t1.abierta && t1.enlaces === 2 && t1.nota === "" && t1.cargada });
  await foto("cel-foto-tarjeta-mejilla-40x.png");
  // 11 dic: «Foto real» no desaparece; donde falta la foto de ese aumento presta la más cercana y lo dice («foto a 40×»)
  for (const [m, k, de] of [["mejilla", 0, "40×"], ["mejilla", 1, "40×"], ["yogur", 0, "40×"], ["yogur", 1, "40×"]]) {
    await abrir(412, 915, true, `index.html?captura=ocular&m=${m}&k=${k}`); await w(800);
    const boton = await evalua('document.getElementById("o-verfoto").textContent.trim()');
    await tocarEl("#o-verfoto"); await w(900);
    t1 = JSON.parse(await evalua(tarjeta));
    res.push({ prueba: `foto real: no desaparece, presta la más cercana y lo dice (${m} ${[4, 10, 40, 100][k]}× → foto a ${de})`, boton, ...t1, ok: t1.boton && t1.abierta && boton === `Foto a ${de}` && t1.nota.startsWith(`Foto a ${de}: a ${[4, 10, 40, 100][k]}× todavía no hay foto real`) });
    if (m === "mejilla" && k === 1) await foto("cel-foto-prestada-mejilla-10x.png");
  }
  await abrir(412, 915, true, "index.html?captura=ocular&m=mejilla&k=2"); await w(800);
  res.push({ prueba: "foto real: donde sí hay foto del aumento el botón dice «Foto real» (mejilla 40×)", ok: (await evalua('document.getElementById("o-verfoto").textContent.trim()')) === "Foto real" && !(await evalua('document.getElementById("o-verfoto").hidden')) });
  // la foto dentro del campo: sin botón aparte; el selector llega a «Foto», el campo se pinta con la foto y sale su crédito
  for (const [m, k] of [["cebolla", 1], ["sangre", 2], ["hoja", 2], ["maguey", 1], ["maguey", 2], ["sangre", 3]]) {
    await abrir(412, 915, true, `index.html?captura=ocular&m=${m}&k=${k}`); await w(800);
    const oculto = await evalua('document.getElementById("o-verfoto").hidden');
    await evalua("__demo.ponerEstilo(1)"); await w(200); await tocarEl("#o-estilo");
    for (let i = 0; i < 30 && !((await evalua('document.getElementById("o-texturas").textContent')) || "").startsWith("Foto: "); i++) await w(200);
    await w(1500);
    const modo = await evalua("__demo.vistaEstilo()"), cred = await evalua('document.getElementById("o-texturas").textContent');
    res.push({ prueba: `foto en el campo: ${m} ${[4, 10, 40, 100][k]}× sin botón aparte, modo «Foto» con crédito`, oculto, modo, cred, ok: oculto && modo === "foto" && cred.startsWith("Foto: ") && /\(.+\)/.test(cred) });
    if (k !== 3 || m === "sangre") await foto(`cel-foto-campo-${m}-${[4, 10, 40, 100][k]}x.png`);
  }
  // caché del campo: mover el carro dentro de lo ya dibujado no vuelve a dibujar células, solo desplaza el bitmap
  await abrir(412, 915, true, "index.html?captura=ocular&m=hoja&k=1");
  await w(500);
  await evalua("(() => { __demo.E.carroX += 0.0002; __demo.cambio(); })()"); await w(300);
  await evalua("(() => { __demo.E.carroX -= 0.0002; __demo.cambio(); })()"); await w(300);
  const b0 = JSON.parse(await evalua("JSON.stringify(__demo.baldosas())"));
  for (let i = 0; i < 6; i++) { await evalua(`(() => { __demo.E.carroX += ${i % 2 ? -0.0002 : 0.0002}; __demo.cambio(); })()`); await w(120); }
  const b1 = JSON.parse(await evalua("JSON.stringify(__demo.baldosas())"));
  res.push({ prueba: "caché: ir y volver con el carro no redibuja la muestra", antes: b0, despues: b1, ok: b0[1] > 0 && b1[1] === b0[1] });
  const tam = JSON.parse(await evalua(`JSON.stringify({ campo: document.getElementById("campo").width, css: document.getElementById("campo").getBoundingClientRect().width,
    mini: document.getElementById("mini-campo").width, miniCss: document.getElementById("mini-campo").getBoundingClientRect().width, dpr: devicePixelRatio })`));
  res.push({ prueba: "resolución: campo ≤ 2 px por px de CSS y mini a la mitad", ...tam,
    ok: tam.campo <= Math.round(tam.css * 2) + 1 && (tam.miniCss === 0 || tam.mini <= Math.round(tam.miniCss * Math.min(tam.dpr, 2) / 2) + 1) });
}
// estilo A (el B es el que queda por defecto): vista normal, ocular y cajón
if (va("estilo")) {
  await vista(412, 915, true, "index.html?captura=enfocado#a", "cel-estilo-a.png");
  await vista(412, 915, true, "index.html?captura=ocular&m=mejilla&k=1#a", "cel-estilo-a-ocular.png");
  await vista(1280, 720, false, "index.html?captura=enfocado&cajon=1#a", "pc-estilo-a-cajon.png");
}
// ---------------------------------------------------------------- arreglos urgentes: carro, centrar, agarre del foco, gestos cruzados
if (va("urgente")) {
  MOVIL = true;
  const centroDe = async (sel) => JSON.parse(await evalua(`JSON.stringify((() => { const b = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return { x: Math.round(b.x + b.width / 2), y: Math.round(b.y + b.height / 2) }; })())`));
  for (const m of ["cebolla", "mejilla", "hoja"]) {
    await abrir(412, 915, true, `index.html?captura=ocular&m=${m}&k=1`);
    const c = await centroDe("#campo");
    await evalua("__demo.E.carroX = 0.024; __demo.E.carroY = 0.014");      // como si se hubiera llevado la laminilla al extremo
    await arrastrar(c.x, c.y, 30, 30, 4, 300);                              // cualquier movimiento aplica el límite
    const t = await evalua("document.getElementById(\"ocular-pista\").textContent");
    res.push({ prueba: `carro al límite (${m})`, carro_mm: [await evalua("+(__demo.E.carroX*1000).toFixed(2)"), await evalua("+(__demo.E.carroY*1000).toFixed(2)")], texto: t, ok: !t.includes("Solo se ve vidrio") });
    if (m === "mejilla") await foto("cel-carro-limite-mejilla.png");
  }
  // 17 dic (mono, semilla 1 a 360 px): cerrar el ocular con el dedo todavía sobre el campo y seguir arrastrando dejaba
  // el carro en NaN (el campo mide 0 px: fov / 0) y de ahí la cámara; la vista 3D quedaba vacía
  {
    await abrir(360, 640, true, "index.html?captura=ocular&m=cebolla&k=1");
    const c = await centroDe("#campo");
    await puntero("abajo", c.x, c.y); await puntero("mover", c.x + 10, c.y + 6); await w(60);
    await evalua("document.getElementById('o-volver').click()"); await w(400);
    for (let k = 1; k <= 6; k++) { await puntero("mover", c.x + 10 + 12 * k, c.y + 6 - 9 * k); await w(30); }
    await puntero("arriba", c.x + 82, c.y - 48); await w(900);
    const e = JSON.parse(await evalua("JSON.stringify({ cx: __demo.E.carroX, cy: __demo.E.carroY, cam: __demo.camara(), modo: __demo.E.modo })"));
    res.push({ prueba: "cerrar el ocular a medio arrastre: el carro y la cámara siguen con números (sin NaN)", ...e,
      ok: Number.isFinite(e.cx) && Number.isFinite(e.cy) && e.cam.every((v) => Number.isFinite(v)) && e.modo === "normal" });
  }
  // «Centrar muestra» y cambio de laminilla
  const b = await centroDe("#o-centrar"); await toque(b.x, b.y);
  res.push({ prueba: "botón Centrar muestra", ok: Math.abs(await evalua("__demo.E.carroX")) < 0.002 && Math.abs(await evalua("__demo.E.carroY")) < 0.002 });
  await evalua("__demo.E.carroX = 0.002; __demo.ponerMuestra(\"cebolla\")");
  res.push({ prueba: "cambiar laminilla centra", ok: (await evalua("__demo.E.carroX")) === 0 });
  // agarre del foco con el macro (4×): desde 3 mm abajo, subir de a poco hasta pasar por el foco
  await abrir(412, 915, true, "index.html?captura=ocular&m=cebolla&k=0");
  await evalua("__demo.E.platina = -0.003");
  await camaraQuieta();
  const pm = await puntoDe("macro");
  let agarro = false;
  for (let k = 0; k < 12 && !agarro; k++) { await arrastrar(pm.x, pm.y, 0, -10, 2, 150); agarro = (await evalua("__demo.E.platina + __demo.E.micro")) === 0; }
  res.push({ prueba: "el macro agarra el foco al pasar cerca (4×)", platina: await evalua("__demo.E.platina"), ok: agarro });
  res.push({ prueba: "registro del agarre", registro: await evalua("JSON.stringify(window.__registro.slice(-14))"), punto: pm });
  await foto("cel-agarre-foco.png");
  // gestos cruzados con toques reales
  await abrir(412, 915, true, "index.html?captura=ocular&m=cebolla&k=1");
  await camaraQuieta();
  const pmac = await puntoDe("macro"), cc = await centroDe("#campo");
  let p0 = await evalua("__demo.E.platina"), x0 = await evalua("__demo.E.carroX");
  await arrastrar(cc.x, cc.y, pmac.x - cc.x, pmac.y - cc.y, 10, 400);      // empieza en el campo y termina sobre el macro
  res.push({ prueba: "arrastre desde el campo: solo laminilla", ok: (await evalua("__demo.E.platina")) === p0 && (await evalua("__demo.E.carroX")) !== x0 });
  p0 = await evalua("__demo.E.platina"); x0 = await evalua("__demo.E.carroX");
  await arrastrar(pmac.x, pmac.y, cc.x - pmac.x, cc.y - pmac.y, 10, 600);  // empieza en el macro y termina sobre el campo
  res.push({ prueba: "arrastre desde el macro: solo tornillo", ok: (await evalua("__demo.E.platina")) !== p0 && (await evalua("__demo.E.carroX")) === x0 });
  await foto("cel-ocular-guia-arriba.png");
}
// ---------------------------------------------------------------- revólver: laminilla mejilla → girar 5 veces rápido → hoja →
// arrastrar el revólver y soltar a medias → abrir ocular → girar dentro del ocular (como en el Motorola). Sin errores ni negro.
if (va("revolver")) {
  MOVIL = true;
  consola.length = 0;
  const centroDe2 = async (sel) => JSON.parse(await evalua(`JSON.stringify((() => { const b = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return { x: Math.round(b.x + b.width / 2), y: Math.round(b.y + b.height / 2) }; })())`));
  const tocar = async (sel) => { const c = await centroDe2(sel); await puntero("abajo", c.x, c.y); await w(40); await puntero("arriba", c.x, c.y); };
  const estado = async () => JSON.parse(await evalua(`JSON.stringify({ rev: __demo.E.rev, revVis: +__demo.E.revVis.toFixed(3), muestra: __demo.E.muestra, modo: __demo.modo(),
    velo: +getComputedStyle(document.getElementById("velo")).opacity, perdido: !!document.querySelector(".lienzo canvas, .lienzo-o canvas")?.getContext("webgl2")?.isContextLost(),
    errores: (window.__errores || []).length })`));
  await abrir(412, 915, true, "index.html?captura=enfocado");
  await tocar("#b-laminilla"); await w(200); await tocar("#cajon [data-muestra=mejilla]"); await evalua("__demo.cambioRapido()"); await w(200);
  await evalua("__demo.irA(\"revolver\", true)"); await camaraQuieta();
  const pr = await puntoDe("revolver");
  for (let k = 0; k < 5; k++) { await puntero("abajo", pr.x, pr.y); await w(30); await puntero("arriba", pr.x, pr.y); await w(60); }
  await w(1200);
  await puntero("abajo", pr.x, pr.y); await w(30); await puntero("arriba", pr.x, pr.y); await w(120);
  await foto("cel-revolver-a-media-vuelta.png");                                            // contornos y materiales a media vuelta
  await w(1200);
  await evalua("__demo.abrirOcular(true)"); await w(500); await evalua("__demo.E.platina = -0.01"); await w(400); await foto("cel-revolver-realce-ocular.png"); await evalua("document.getElementById('o-volver').click()"); await w(2600); await evalua("__demo.irA('revolver', true)"); await w(300);
    res.push({ prueba: "revólver: 5 toques rápidos", ...(await estado()) });
  await tocar("#b-laminilla"); await w(100); await tocar("#cajon [data-muestra=hoja]"); await evalua("__demo.cambioRapido(); __demo.irA(\"revolver\", true)");     // a media animación
  res.push({ prueba: "revólver: cambiar a hoja a media animación", ...(await estado()) });
  await w(800);
  await puntero("abajo", pr.x, pr.y); for (let k = 1; k <= 6; k++) { await puntero("mover", pr.x + k * 9, pr.y); await w(30); } await puntero("arriba", pr.x + 54, pr.y);   // media vuelta
  await evalua("document.getElementById(\"b-ocular\").click()");                         // abrir el ocular enseguida
  for (let i = 0; i < 20 && (await evalua("__demo.modo()")) !== "ocular"; i++) await w(400);   // sin GPU la transición es lenta
  await w(1600);
  const e1 = await estado();
  res.push({ prueba: "revólver: soltar a medias y abrir el ocular", ...e1, ok: e1.rev === Math.round(e1.rev) && Math.abs(e1.revVis - e1.rev) < 0.01 && e1.velo < 0.1 && !e1.perdido && e1.modo === "ocular" });
  await foto("cel-revolver-ocular-hoja.png");
  for (let k = 0; k < 4; k++) { await evalua("document.getElementById('o-revolver').click()"); await w(70); }   // dentro del ocular, rápido (alternativos)
  // se espera a que el revólver encaje (tope 6 s), no un tiempo fijo: sin GPU, dentro del ocular los cuadros son lentos (lección 2)
  for (let q = 0; q < 30; q++) { await w(200); if (await evalua("Math.abs(__demo.E.revVis - __demo.E.rev) < 0.01")) break; }
  await w(300);
  const e2 = await estado();
  res.push({ prueba: "revólver: girar 4 veces rápido dentro del ocular", ...e2, ok: e2.rev === Math.round(e2.rev) && Math.abs(e2.revVis - e2.rev) < 0.01 && e2.velo < 0.1 && !e2.perdido });
  await foto("cel-revolver-ocular-tras-giros.png");
  res.push({ prueba: "revólver: errores en consola", errores: [...new Set(consola)].slice(0, 6), ok: consola.filter((c) => c.startsWith("ERROR")).length === 0 });
}
// ---------------------------------------------------------------- usabilidad (4 dic): arranque fijo, Usar / Conocer, consola
if (va("usabilidad")) {
  MOVIL = true;
  const centro = async (sel) => JSON.parse(await evalua(`JSON.stringify((() => { const b = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return { x: Math.round(b.x + b.width / 2), y: Math.round(b.y + b.height / 2) }; })())`));
  const tocarSel = async (sel) => { await evalua(`document.querySelector(${JSON.stringify(sel)})?.scrollIntoView({ block: "nearest" })`); const c = await centro(sel); await toque(c.x, c.y); };   // el cajón es largo: se trae a la vista lo que se toca
  // §12 Guíame en cel (412 px): tarjeta compacta (2 renglones, barra «n/12» que despliega la cuadrícula), pastilla al
  // minimizar, y en los 13 pasos la tarjeta no tapa el control guiado ni su flecha
  {
    await abrir(412, 915, true, "index.html?captura=inicio"); await camaraQuieta();
    await tocarSel("#b-guia"); await w(600);
    const comp = JSON.parse(await evalua(`JSON.stringify((() => { const t = document.getElementById("paso-texto"), lh = parseFloat(getComputedStyle(t).lineHeight);
      return { renglones: Math.round(t.getBoundingClientRect().height / lh), lista: document.getElementById("pasos-lista").getBoundingClientRect().height,
        barra: document.getElementById("pasos-barra-txt").textContent, alto: Math.round(document.getElementById("pasos").getBoundingClientRect().height) }; })())`));
    await foto("cel-guia-compacta.png");
    await tocarSel("#pasos-barra"); await w(300);
    const desp = await evalua("document.getElementById(\"pasos-lista\").getBoundingClientRect().height");
    await foto("cel-guia-desplegada.png");
    await tocarSel("#pasos-barra"); await w(300);
    res.push({ prueba: "Guíame cel: tarjeta compacta (≤ 2 renglones, barra «1/13» que despliega los 13 pasos)", ...comp, desplegada: desp,
      ok: comp.renglones <= 2 && comp.lista === 0 && comp.barra === "1/13" && desp > 20 && comp.alto < 150 });
    await tocarSel("#pasos-min"); await w(300);
    const mini = JSON.parse(await evalua(`JSON.stringify({ pastilla: document.getElementById("pasos-pastilla").textContent, alto: Math.round(document.getElementById("pasos").getBoundingClientRect().height), mini: __demo.tarjeta().mini })`));
    await foto("cel-guia-pastilla.png");
    await tocarSel("#pasos-pastilla"); await w(300);
    const abierta = await evalua("!document.getElementById(\"pasos\").classList.contains(\"minimizada\")");
    res.push({ prueba: "Guíame cel: minimizar a pastilla «Paso 1 · Prende la luz» y un toque la abre", ...mini, abierta,
      ok: mini.mini && mini.pastilla === "Paso 1 · Prende la luz" && mini.alto <= 48 && abierta });
    // los 13 pasos: estado de cada uno (que el paso NO esté hecho) y la tarjeta lejos del control guiado
    const prep = [
      "E.luz = false",
      "E.luz = true; E.rev = E.revVis = 1",
      "E.luz = true; E.rev = E.revVis = 0; E.platina = -0.01",
      "E.luz = true; E.platina = 0",
      "E.luz = true; E.platina = 0",
      "E.luz = true; E.rev = E.revVis = 0",
      "E.luz = true; E.rev = E.revVis = 1; E.platina = -0.002",
      "E.luz = true; E.rev = E.revVis = 1; E.platina = 0",
      "E.luz = true; E.rev = E.revVis = 1; E.platina = -0.01",
      "E.luz = true; E.rev = E.revVis = 0; E.laminilla = true; E.lam = 0; E.pinza = 0",
      "E.luz = true; E.laminilla = false; E.lam = 1; E.polvo = true",
      "E.luz = true; E.polvo = false; E.mancha = false; E.intensidad = 0.5",
      "E.luz = true; E.intensidad = 0.05",
    ];
    const pasos = [];
    for (let k = 0; k < 13; k++) {
      await evalua(`(() => { const E = __demo.E; ${prep[k]}; __demo.irPaso(${k}); })()`);
      await w(1300);
      const r = JSON.parse(await evalua(`JSON.stringify((() => { const t = document.getElementById("pasos").getBoundingClientRect(), f = document.getElementById("flecha-n");
        const ctl = __demo.guia(), p = ctl && __demo.pantallaControl(ctl), g = !f.hidden ? f.getBoundingClientRect() : p ? { left: p.x - 30, right: p.x + 30, top: p.y - 30, bottom: p.y + 30 } : null;
        const choca = !!g && g.right > t.left && g.left < t.right && g.bottom > t.top && g.top < t.bottom;
        return { paso: __demo.tarjeta().paso, ctl, flecha: !f.hidden, lado: __demo.tarjeta().lado, mini: __demo.tarjeta().mini, choca,
          enPantalla: !g || (g.top > 0 && g.bottom < innerHeight) }; })())`));
      pasos.push(r);
      if (r.choca || r.lado !== "arriba" || r.mini) await foto(`cel-guia-paso-${k + 1}.png`);
    }
    res.push({ prueba: "Guíame cel 412 px: en los 13 pasos la tarjeta no tapa el control guiado ni su flecha", pasos: pasos.map((r, k) => `${k + 1}:${r.ctl || "-"}${r.flecha ? "↗" : ""}/${r.lado}${r.mini ? "·mini" : ""}${r.choca ? "·TAPA" : ""}`).join(" "),
      ok: pasos.every((r, k) => r.paso === k && !r.choca && r.enPantalla) });
    // si la tarjeta le cae encima al control guiado, se va al borde de abajo; si ahí también, pastilla. El encuadre (§12)
    // casi siempre lo evita solo, así que aquí el choque se simula: la flecha dice estar donde está la tarjeta.
    const choque = async (fija) => {
      await evalua(`(() => { const E = __demo.E; E.luz = true; __demo.cambio(); })()`); await w(300);
      await evalua(`(() => { const E = __demo.E; E.luz = false; __demo.irPaso(0); })()`); await w(1000);
      await evalua(`(() => { const f = document.getElementById("flecha-n"), t = document.getElementById("pasos"), r0 = t.getBoundingClientRect();
        f.getBoundingClientRect = ${fija} ? () => r0 : () => t.getBoundingClientRect(); })()`);
      await w(1500);
      const r = JSON.parse(await evalua("JSON.stringify(__demo.tarjeta())"));
      return { lado: r.lado, mini: r.mini };
    };
    const c1 = await choque(true);
    await foto("cel-guia-choque-abajo.png");
    const c2 = await choque(false);
    await foto("cel-guia-choque-pastilla.png");
    await evalua("delete document.getElementById(\"flecha-n\").getBoundingClientRect");
    res.push({ prueba: "Guíame cel: si tapa el control se va abajo; si abajo también, se vuelve pastilla", abajo: c1, ambos: c2,
      ok: c1.lado === "abajo" && !c1.mini && c2.mini });
    // PC sin cambios: sin barra, sin minimizar, con la cuadrícula de pasos a la vista
    await abrir(1280, 720, false, "index.html?captura=inicio"); await w(500);
    await evalua("document.getElementById(\"b-guia\").click()"); await w(500);
    const pc = JSON.parse(await evalua(`JSON.stringify({ barra: getComputedStyle(document.getElementById("pasos-barra")).display, min: getComputedStyle(document.getElementById("pasos-min")).display,
      lista: document.getElementById("pasos-lista").getBoundingClientRect().height, ancho: Math.round(document.getElementById("pasos").getBoundingClientRect().width) })`));
    res.push({ prueba: "Guíame en PC sin cambios (cuadrícula visible, sin barra ni minimizar)", ...pc, ok: pc.barra === "none" && pc.min === "none" && pc.lista > 20 });
    await evalua("document.getElementById(\"b-guia\").click()"); await w(300);
  }
  const inicio = async () => JSON.parse(await evalua(`JSON.stringify({ rev: __demo.E.rev, revVis: __demo.E.revVis, luz: __demo.E.luz, platina: __demo.E.platina, estado: document.getElementById("estado").textContent,
    vista: document.querySelector("#vistas [aria-pressed=true]")?.dataset.vista, camara: __demo.camara(), esperada: __demo.poseCompleta() })`));
  const inicioOk = (e) => e.rev === 0 && e.revVis === 0 && !e.luz && e.estado === "Objetivo 4× · luz apagada" && e.vista === "completa" && JSON.stringify(e.camara) === JSON.stringify(e.esperada);
  // 1) arranque en frío ×3 con «Empezar» tocado de verdad; la 3.ª arranca con la página casi sin alto (como dentro de una app) y luego crece
  for (let n = 1; n <= 3; n++) {
    await abrir(412, n === 3 ? 160 : 915, true, "index.html?captura=frio");
    if (n === 3) await evalua("document.getElementById('empezar').click()"); else await tocarSel("#empezar");   // con 160 px el botón queda fuera de la pantalla
    for (let i = 0; i < 40 && !(await evalua("document.getElementById('cargando').hidden")); i++) await w(300);
    if (n === 3) { await w(500); await cdp("Emulation.setDeviceMetricsOverride", { width: 412, height: 915, deviceScaleFactor: 2.625, mobile: true }); }
    await w(1500);
    const e = await inicio();
    res.push({ prueba: `arranque en frío ${n}${n === 3 ? " (sin alto al empezar)" : ""}`, ...e, ok: inicioOk(e) });
    await foto(`cel-arranque-${n}.png`);
  }
  // 2) «Usar» (por defecto): tocar una parte no abre ficha; el interruptor prende; arrastrar el macro mueve sin ficha
  await abrir(412, 915, true, "index.html?captura=inicio");
  await camaraQuieta();
  const puntoParte = async (nombre) => JSON.parse(await evalua(`JSON.stringify((() => { for (let y = 200; y < 760; y += 6) for (let x = 20; x < 392; x += 6)
    if (__demo.parteEn(x, y) === "${nombre}" && __demo.parteEn(x + 5, y) === "${nombre}" && __demo.parteEn(x, y + 5) === "${nombre}" && document.elementFromPoint(x, y)?.tagName === "CANVAS") return { x, y }; return null; })())`));
  const brazo = await puntoParte("micro_brazo");
  await toque(brazo.x, brazo.y);
  res.push({ prueba: "Usar: tocar el brazo no abre ficha", ok: await evalua("document.getElementById('ficha').hidden") });
  await evalua("__demo.irA('luz', true)"); await w(300);
  const sw = await probar("interruptor", "toque", "E.luz");
  res.push({ prueba: "Usar: tocar el interruptor prende la luz, sin ficha", ...sw, ok: sw.ok && (await evalua("document.getElementById('ficha').hidden")) });
  await evalua("__demo.irA('tornillos', true)"); await w(300);
  const mc = await probar("macro", [0, -80], "E.platina");
  res.push({ prueba: "Usar: arrastrar el macro mueve la platina, sin ficha", ...mc, ok: mc.ok && (await evalua("document.getElementById('ficha').hidden")) });
  await foto("cel-modo-usar.png");
  // 3) «Conocer»: ⓘ activo + banda; tocar una parte → ficha compacta (≤ 1/3 del alto); arrastrar no mueve controles; volver a Usar
  await evalua("__demo.irA('completa', true)"); await w(300);
  await tocarSel("#b-conocer"); await w(300);
  res.push({ prueba: "Conocer: ⓘ activo y banda visible", ok: (await evalua("document.getElementById('b-conocer').getAttribute('aria-pressed')")) === "true" && !(await evalua("document.getElementById('conocer-banda').hidden")) });
  await foto("cel-modo-conocer.png");
  const brazo2 = await puntoParte("micro_brazo");
  await toque(brazo2.x, brazo2.y);
  const f = JSON.parse(await evalua("JSON.stringify((() => { const b = document.getElementById('ficha').getBoundingClientRect(), n = document.getElementById('conocer-banda').getBoundingClientRect(); return { titulo: document.getElementById('ficha-titulo').textContent, alto: Math.round(b.height), arriba: Math.round(n.top), visible: !document.getElementById('ficha').hidden }; })())"));
  res.push({ prueba: "Conocer: tocar el brazo abre la ficha compacta", ...f, ok: f.visible && f.titulo === "Brazo" && f.alto <= 915 / 3 });
  await foto("cel-conocer-ficha.png");
  await evalua("__demo.irA('tornillos', true)"); await w(300);
  const p0 = await evalua("__demo.E.platina"); const pmc = await puntoDe("macro");
  await arrastrar(pmc.x, pmc.y, 0, -80);
  res.push({ prueba: "Conocer: arrastrar sobre el macro no lo mueve (gira la cámara)", ok: (await evalua("__demo.E.platina")) === p0 });
  await toque(pmc.x, pmc.y); await w(200);
  res.push({ prueba: "Conocer: tocar el tornillo muestra su ficha", titulo: await evalua("document.getElementById('ficha-titulo').textContent"), ok: (await evalua("document.getElementById('ficha-titulo').textContent")) === "Tornillo macrométrico" });
  await foto("cel-conocer-ficha-macro.png");
  await tocarSel("#b-usar"); await w(300);
  res.push({ prueba: "Volver a Usar: banda y ficha se cierran", ok: (await evalua("document.getElementById('b-conocer').getAttribute('aria-pressed')")) === "false" && (await evalua("document.getElementById('conocer-banda').hidden")) && (await evalua("document.getElementById('ficha').hidden")) });
  await vista(1280, 720, false, "index.html?captura=ficha", "pc-conocer-ficha.png");
  // 4) ocular: 3D grande con toques reales; perillas dentro de «Controles alternativos»
  MOVIL = true;
  await vista(412, 915, true, "index.html?captura=ocular-apagado", "cel-ocular-3d.png");
  const alto = JSON.parse(await evalua("JSON.stringify({ campo: Math.round(document.querySelector('.o-zona-campo').getBoundingClientRect().height), ancho: Math.round(document.getElementById('campo').getBoundingClientRect().width), o3d: Math.round(document.querySelector('.o-3d').getBoundingClientRect().height) })"));
  res.push({ prueba: "ocular: campo ≈ 82 % del ancho (≤ 52 % del alto) y 3D grande", ...alto, ok: alto.ancho >= 335 && alto.campo / 915 <= 0.52 && alto.o3d >= 320 });   // con el renglón de créditos siempre reservado (14 px + separación)
  for (const c of ["macro", "micro", "intensidad", "interruptor", "diafragma"]) res.push({ prueba: `ocular: zona de ${c} alcanzable en el 3D`, ok: !!(await puntoDe(c)) });
  await tocarSel("#alternativos summary"); await w(400);
  await foto("cel-alternativos.png");
  res.push({ ...(await probarPerilla("intensidad", "toque", "E.luz")), prueba: "alternativos: tocar Luz prende" });
  res.push({ ...(await probarPerilla("macro", [0, -100], "E.platina")), prueba: "alternativos: perilla Macro vertical" });
  res.push({ ...(await probarPerilla("micro", "circulo", "E.micro")), prueba: "alternativos: perilla Micro en círculo" });
  res.push({ ...(await probarPerilla("diafragma", "circulo", "E.diafragma")), prueba: "alternativos: perilla Diafragma en círculo" });
  res.push({ prueba: "alternativos: sin deslizadores", ok: (await evalua("document.querySelectorAll('#alternativos input[type=range]').length")) === 0 });   // el de «Dibujo ↔ Realista» no es un control del microscopio
  await foto("cel-alternativos-tras-perillas.png");
  // 5) sonido: obedece solo al volumen de Ajustes (23 dic). Con 0, callado; con más, suena desde el primer toque. Vibración
  const sonidos = async () => JSON.parse(await evalua("JSON.stringify(window.__sonidos || [])"));
  const volumen = async (v) => {                                             // con el dedo: botón de Ajustes, barra y «Listo»
    await tocarSel("#b-ajustes"); for (let i = 0; i < 40 && !(await evalua('!!document.querySelector(".cv-aj.abierto [data-vol]")')); i++) await w(100); await w(400);
    const antes = JSON.parse(await evalua(`JSON.stringify((() => { const r = document.querySelector(".cv-aj [data-vol]"), c = r.getBoundingClientRect(); return { valor: +r.value, visible: c.height > 0 && c.top >= 0 && c.bottom <= innerHeight }; })())`));
    await evalua(`(() => { const r = document.querySelector(".cv-aj [data-vol]"); r.value = "${v}"; r.dispatchEvent(new Event("input", { bubbles: true })); return true; })()`); await w(300);
    await foto(`cel-ajustes-volumen-${v}.png`);
    await tocarSel(".cv-aj-listo"); await w(500);
    return antes;
  };
  await abrir(412, 915, true, "index.html?captura=inicio");
  await evalua(`localStorage.setItem("codice-ajustes", JSON.stringify({ v: 1, volumen: 0 }))`);
  await abrir(412, 915, true, "index.html?captura=inicio");
  res.push({ prueba: "sonido: no hay botón de sonido; en su lugar está Ajustes", ok: await evalua('!document.getElementById("b-sonido") && document.getElementById("b-ajustes").getBoundingClientRect().height >= 44') });
  await evalua("__demo.irA('luz', true)"); await w(300); await probar("interruptor", "toque", "E.luz");
  res.push({ prueba: "sonido: con el volumen en 0 no suena", sonidos: await sonidos(), ok: (await sonidos()).length === 0 });
  const v0 = await volumen(0.6);
  res.push({ prueba: "sonido: Ajustes abre con el volumen a la vista (0) y al subirlo suena: zumbido del LED (luz ya prendida)", ...v0, sonidos: await sonidos(), ok: v0.visible && v0.valor === 0 && (await sonidos()).includes("zumbido") });
  await probar("interruptor", "toque", "E.luz"); await probar("interruptor", "toque", "E.luz");
  res.push({ prueba: "sonido: clic del interruptor", ok: (await sonidos()).filter((x) => x === "microscopio/interruptor.cambia").length === 2 });
  await evalua("window.__vibraciones = []");
  await evalua("__demo.irA('revolver', true)"); await w(300); await probar("revolver", "toque", "E.rev"); await w(1200);
  res.push({ prueba: "sonido + vibración: clic al encajar el revólver", sonidos: (await sonidos()).slice(-3), vibr: await evalua("JSON.stringify(window.__vibraciones)"), ok: (await sonidos()).includes("microscopio/revolver.encaja") && (await evalua("window.__vibraciones.length")) >= 1 });
  await evalua("__demo.E.rev = 4; __demo.E.revVis = 4; __demo.E.platina = -0.01; window.__vibraciones = []");     // 4× otra vez
  await evalua("__demo.irA('tornillos', true)"); await w(300);
  const n0 = (await sonidos()).filter((x) => x === "roce:microscopio/macro.gira").length;
  await probar("macro", [0, -60], "E.platina");
  res.push({ prueba: "sonido: el macro suena de corrido al girar (roce, no clics)", roces: (await sonidos()).filter((x) => x === "roce:microscopio/macro.gira").length - n0, clics: (await sonidos()).filter((x) => x === "microscopio/macro.gira").length, ok: (await sonidos()).filter((x) => x === "roce:microscopio/macro.gira").length - n0 >= 1 && !(await sonidos()).includes("microscopio/macro") });
  const pmac = await puntoDe("macro"), tope0 = await evalua("__demo.sesion().errores.tope || 0");
  await arrastrar(pmac.x, pmac.y, 0, 400, 16, 600);                         // bajar hasta el tope de abajo (y seguir girando)
  res.push({ prueba: "resumen: forzar el tornillo en el tope cuenta un error", tope: (await evalua("__demo.sesion().errores.tope || 0")) - tope0,
    ok: (await evalua("__demo.sesion().errores.tope || 0")) - tope0 >= 1 });
  res.push({ prueba: "vibración: tope del tornillo", platina: await evalua("__demo.E.platina"), vibr: await evalua("JSON.stringify(window.__vibraciones)"), ok: (await evalua("__demo.E.platina")) === -0.02 && (await evalua("window.__vibraciones.length")) >= 1 });
  await tocarSel("#b-laminilla"); await w(200); await tocarSel("#cajon [data-muestra=hoja]"); await evalua("__demo.cambioRapido()"); await w(300);
  res.push({ prueba: "sonido: vidrio al cambiar laminilla", ok: (await sonidos()).includes("microscopio/laminilla.toca") });
  await evalua("__demo.E.rev = 6; __demo.E.revVis = 6; __demo.E.platina = 0; __demo.E.micro = 0; __demo.E.macroCrudo = 0");    // 40× enfocado
  await evalua("__demo.irA('tornillos', true)"); await w(400);
  const pm2 = await puntoDe("macro"); await arrastrar(pm2.x, pm2.y, 0, -60, 6, 500);
  res.push({ prueba: "sonido: crujido al chocar con 40× (+ aviso en pantalla)", aviso: await evalua("document.getElementById('aviso').textContent"), ok: (await sonidos()).includes("microscopio/objetivo.cruje") && !(await evalua("document.getElementById('aviso').hidden")) });
  await foto("cel-choque-40x.png");
  await evalua("__demo.irA('luz', true)"); await w(300);
  await volumen(0); await evalua("window.__sonidos = []"); await probar("interruptor", "toque", "E.luz");
  res.push({ prueba: "sonido: con el volumen otra vez en 0, se calla", sonidos: await sonidos(), ok: (await sonidos()).length === 0 });
  await evalua('localStorage.removeItem("codice-ajustes"); localStorage.removeItem("codice-volumen")');
  await abrir(412, 915, true, "index.html?captura=inicio");
  await evalua("__demo.irA('luz', true)"); await w(300); await probar("interruptor", "toque", "E.luz");
  res.push({ prueba: "sonido: sin tocar nada en Ajustes (60 %), suena desde el primer toque", sonidos: await sonidos(), ok: (await sonidos()).some((x) => x.startsWith("microscopio/interruptor") || x === "interruptor") });
  await vista(412, 915, true, "index.html?captura=ocular", "cel-ajustes-ocular.png");
  res.push({ prueba: "Ajustes: botón visible en el ocular", ok: await evalua('(() => { const r = document.getElementById("b-ajustes").getBoundingClientRect(); return r.height >= 44 && r.top >= 0 && r.right <= innerWidth; })()') });
}
// ---------------------------------------------------------------- «Controles alternativos»: PC con mouse (clic, arrastre, rueda) y cel
if (va("alternativos")) {
  const centroEl = async (sel) => JSON.parse(await evalua(`JSON.stringify((() => { const b = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return { x: Math.round(b.x + b.width / 2), y: Math.round(b.y + b.height / 2) }; })())`));
  const panel = async () => JSON.parse(await evalua(`JSON.stringify((() => { const d = document.getElementById("alternativos"), b = d.querySelector(".mandos").getBoundingClientRect();
    const dentro = b.top >= 0 && b.left >= 0 && b.bottom <= innerHeight && b.right <= innerWidth;
    const encima = [...document.querySelectorAll(".perilla svg")].every((s) => { const r = s.getBoundingClientRect(); return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)?.closest(".perilla") === s.closest(".perilla"); });
    return { abierto: d.open, dentro, encima, caja: [Math.round(b.left), Math.round(b.top), Math.round(b.right), Math.round(b.bottom)] }; })())`));
  for (const [ancho, alto, movil, pre] of [[1280, 720, false, "pc"], [1920, 1080, false, "pc1080"], [412, 915, true, "cel"]]) {
    MOVIL = movil;
    await abrir(ancho, alto, movil, "index.html?captura=ocular-lejos");
    const sm = await centroEl("#alternativos summary");
    await toque(sm.x, sm.y);                                                     // clic real (mouse en PC, dedo en cel)
    for (let i = 0; i < 40 && !(await evalua('document.getElementById("alternativos").open')); i++) await w(500);      // en una máquina lenta el clic tarda en atenderse
    const pa = await panel();
    res.push({ prueba: `${pre}: alternativos se abre visible y encima`, ...pa, ok: pa.abierto && pa.dentro && pa.encima });
    await foto(`${pre}-alternativos-abierto.png`);
    res.push({ ...(await probarPerilla("macro", [0, -100], "E.platina")), prueba: `${pre}: arrastre en la perilla Macro` });
    res.push({ ...(await probarPerilla("diafragma", "circulo", "E.diafragma")), prueba: `${pre}: perilla Diafragma en círculo` });
    if (!movil) {
      const q = await perillaEn("micro"), m0 = await evalua("__demo.E.micro");
      for (let k = 0; k < 3; k++) { await cdp("Input.dispatchMouseEvent", { type: "mouseWheel", x: q.x, y: q.y, deltaX: 0, deltaY: -100 }); await w(80); }
      await w(300);
      const m1 = await evalua("__demo.E.micro");
      const qi = await perillaEn("intensidad"), i0 = await evalua("__demo.E.intensidad");
      await cdp("Input.dispatchMouseEvent", { type: "mouseWheel", x: qi.x, y: qi.y, deltaX: 0, deltaY: 100 }); await w(300);
      res.push({ prueba: `${pre}: rueda del mouse en Micro (sube) e Intensidad (baja)`, micro: [m0, m1], intensidad: [i0, await evalua("__demo.E.intensidad")], ok: m1 > m0 && (await evalua("__demo.E.intensidad")) < i0 });
    }
    await foto(`${pre}-alternativos-tras-perillas.png`);
    await toque(sm.x, sm.y);
    res.push({ prueba: `${pre}: alternativos se cierra con otro clic`, ok: !(await evalua("document.getElementById('alternativos').open")) });
  }
}
// ---------------------------------------------------------------- Conocer: resaltado con etiqueta y recorrido de las 25 partes (13 dic: se sumó el frasco de aceite de inmersión)
if (va("recorrido")) {
  const centroEl = async (sel) => JSON.parse(await evalua(`JSON.stringify((() => { const b = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return { x: Math.round(b.x + b.width / 2), y: Math.round(b.y + b.height / 2) }; })())`));
  const tecla = async (key) => { for (const t of ["keyDown", "keyUp"]) await cdp("Input.dispatchKeyEvent", { type: t, key, code: key, windowsVirtualKeyCode: { ArrowRight: 39, ArrowLeft: 37, Escape: 27 }[key] }); };
  const quieto = async () => { for (let i = 0; i < 30 && (await evalua("__demo.viajando()")); i++) await w(150); await w(250); };
  // revisión de la parte actual: resaltada, en pantalla (zona libre), etiqueta visible dentro de la pantalla, ficha correcta
  const revisar = async (esperada) => JSON.parse(await evalua(`JSON.stringify((() => { const c = __demo.centroSeleccion(), et = document.getElementById("etiqueta"), b = et.getBoundingClientRect(),
    z = document.querySelector(".zona-conocer").getBoundingClientRect(), lado = z.left > innerWidth / 2;
    return { sel: __demo.seleccion(), titulo: document.getElementById("ficha-titulo").textContent, num: document.getElementById("rec-num").textContent,
      etiqueta: et.hidden ? null : et.textContent, etiquetaDentro: !et.hidden && b.left >= 0 && b.right <= innerWidth && b.top >= 0 && b.bottom <= innerHeight,
      tapa: (() => { const q = __demo.rectSeleccion(); if (!q || et.hidden) return null; const ix = Math.max(0, Math.min(b.right, q.x1) - Math.max(b.left, q.x0)), iy = Math.max(0, Math.min(b.bottom, q.y1) - Math.max(b.top, q.y0)); return +(ix * iy / (b.width * b.height)).toFixed(2); })(),
      lineaVisible: (() => { const sv = document.getElementById("etiqueta-linea"); return !sv.hasAttribute("hidden") && getComputedStyle(sv).display !== "none" && sv.getBoundingClientRect().width > 0; })(),
      linea: (() => { const l = document.querySelector("#etiqueta-linea line"); return Math.round(Math.hypot(l.x2.baseVal.value - l.x1.baseVal.value, l.y2.baseVal.value - l.y1.baseVal.value)); })(),
      enfoque: getComputedStyle(document.querySelector(".barra")).display === "none" && [...document.querySelectorAll("#vistas button")].filter((b) => b.getBoundingClientRect().width > 0).map((b) => b.dataset.vista).join() === "completa",   // kit v3: en modo enfoque solo queda «Ver todo»
      pieza: c && [Math.round(c.x), Math.round(c.y)], piezaVisible: !!c && c.x > 0 && c.x < innerWidth && c.y > 0 && (lado ? c.y < innerHeight : c.y < z.top) }; })())`));
  const parteOk = (r, i, nombre) => r.sel === nombre && r.num === `${i + 1} de 25` && r.etiqueta === r.titulo && r.etiquetaDentro && r.piezaVisible && r.lineaVisible && r.linea >= 16 && (r.tapa === null || r.tapa <= 0.25);
  const tapadas = [];
  // Conocer al tocar (sin recorrido): resaltado + etiqueta
  MOVIL = true;
  await abrir(412, 915, true, "index.html?captura=inicio");
  await toque(...Object.values(await centroEl("#b-conocer")));
  // el punto del tubo más cercano al centro de todos sus puntos (el primero que aparecía quedaba pegado al ocular y el dedo caía ahí)
  const pb = JSON.parse(await evalua(`JSON.stringify((() => { const P = []; for (let y = 200; y < 700; y += 6) for (let x = 20; x < 392; x += 6) if (__demo.parteEn(x, y) === "micro_tubo" && document.elementFromPoint(x, y)?.tagName === "CANVAS") P.push({ x, y });
    if (!P.length) return null; const cx = P.reduce((s, p) => s + p.x, 0) / P.length, cy = P.reduce((s, p) => s + p.y, 0) / P.length; return P.sort((a, b) => Math.hypot(a.x - cx, a.y - cy) - Math.hypot(b.x - cx, b.y - cy))[0]; })())`));
  await toque(pb.x, pb.y); await w(300);
  const rt = await revisar();
  res.push({ prueba: "Conocer: tocar el tubo lo resalta con etiqueta", sel: rt.sel, etiqueta: rt.etiqueta, ok: rt.sel === "micro_tubo" && rt.etiqueta === "Tubo" && rt.etiquetaDentro });
  await foto("cel-conocer-resaltado-tubo.png");
  for (const [ancho, alto, movil, pre, modo] of [[412, 915, true, "cel", "dedo"], [1280, 720, false, "pc", "mouse"], [1280, 720, false, "pc", "teclado"]]) {
    MOVIL = movil;
    await abrir(ancho, alto, movil, "index.html?captura=inicio");
    const bc = await centroEl("#b-conocer"); await toque(bc.x, bc.y);
    const br = await centroEl("#b-recorrido"); await toque(br.x, br.y);
    const malas = [], orden = [];
    for (let i = 0; i < 25; i++) {
      await quieto();
      const r = await revisar(); orden.push(r.sel);
      const nombre = JSON.parse(await evalua("JSON.stringify(__demo.recorrido())")).parte;
      if (!parteOk(r, i, nombre)) malas.push({ i, ...r });
      if (r.tapa > 0) tapadas.push(`${pre}/${modo} ${nombre.replace("micro_", "")} ${r.tapa}`);
      if (i === 0) res.push({ prueba: `recorrido ${pre}: modo enfoque`, enfoque: r.enfoque, ok: movil ? r.enfoque : !r.enfoque });
      if (process.env.HOJA) await foto(`hoja-${pre}-${String(i + 1).padStart(2, "0")}.png`);
      if (["micro_objetivo_40x", "micro_condensador", "micro_base"].includes(nombre) && modo !== "teclado") await foto(`${pre}-recorrido-${nombre.replace("micro_", "")}.png`);
      if (i < 24) { if (modo === "teclado") await tecla("ArrowRight"); else { const s2 = await centroEl("#rec-sig"); await toque(s2.x, s2.y); } }
    }
    res.push({ prueba: `recorrido ${pre} (${modo}): 25 partes en orden, resaltadas, con etiqueta y ficha`, malas, orden: orden.map((x) => x.replace("micro_", "")).join(" → "), ok: malas.length === 0 && orden.length === 25 });
    const fin = JSON.parse(await evalua("JSON.stringify({ sig: document.getElementById('rec-sig').disabled, i: __demo.recorrido().i })"));
    if (modo === "teclado") { await tecla("ArrowLeft"); await quieto(); }
    else { const a2 = await centroEl("#rec-ant"); await toque(a2.x, a2.y); await quieto(); }
    res.push({ prueba: `recorrido ${pre} (${modo}): Siguiente se apaga al final y Anterior regresa`, fin, ahora: await evalua("__demo.recorrido().i"), ok: fin.sig && fin.i === 24 && (await evalua("__demo.recorrido().i")) === 23 });
    if (modo === "teclado") await tecla("Escape"); else { const sx = await centroEl("#ficha-cerrar"); await toque(sx.x, sx.y); }
    await w(1200);
    const fuera = JSON.parse(await evalua("JSON.stringify({ activo: __demo.recorrido().activo, sel: __demo.seleccion(), ficha: document.getElementById('ficha').hidden, etiqueta: document.getElementById('etiqueta').hidden, banda: !document.getElementById('conocer-banda').hidden })"));
    res.push({ prueba: `recorrido ${pre} (${modo}): salir`, ...fuera, ok: !fuera.activo && !fuera.sel && fuera.ficha && fuera.etiqueta && fuera.banda });
  }
  res.push({ prueba: "recorrido: etiquetas que tocan la caja de su pieza (≤ 25 % permitido)", tapadas, ok: true });
  res.push({ prueba: "recorrido: errores en consola", ok: consola.filter((c) => c.startsWith("ERROR")).length === 0 });
}
// ---------------------------------------------------------------- C. Ponte a prueba (§6) y D. resumen de la sesión (§10)
if (va("prueba")) {
  MOVIL = true;
  await abrir(412, 915, true, "index.html?captura=inicio");
  await evalua("localStorage.removeItem('microscopio-sesion-v1')");
  await abrir(412, 915, true, "index.html?captura=inicio");
  await evalua("document.getElementById('b-prueba').click()"); await w(400);
  await foto("cel-prueba-pregunta.png");
  const correctas = [1, 2, 1, 0, 3];
  for (const [i, k] of correctas.entries()) {
    await evalua(`document.querySelector('#prueba-cuerpo .prueba-op[data-k="${i === 2 ? 0 : k}"]').click()`); await w(150);   // la 3.ª, mal a propósito
    if (i === 2) await foto("cel-prueba-explica.png");
    await evalua("document.querySelector('#prueba-cuerpo .prueba-botones .boton').click()"); await w(150);
  }
  const resultado = await evalua("document.querySelector('#prueba-cuerpo .prueba-resultado')?.textContent");
  res.push({ prueba: "ponte a prueba: 5 preguntas con resultado", resultado, ok: resultado === "4 de 5 bien" });
  // reto: logrado (estado puesto directo: mejilla, luz, 40× enfocado)
  await evalua("__demo.empezarReto()"); await w(500);
  const r0 = JSON.parse(await evalua("JSON.stringify({ reto: __demo.reto().activo, muestra: __demo.E.muestra, luz: __demo.E.luz, obj: __demo.E.rev, reloj: !document.getElementById('reto-reloj').hidden })"));
  res.push({ prueba: "reto: empieza apagado, con 4× y la mejilla, con reloj", ...r0, ok: r0.reto && r0.muestra === "mejilla" && !r0.luz && r0.obj === 0 && r0.reloj });
  await foto("cel-reto-reloj.png");
  await evalua("(() => { const E = __demo.E; document.getElementById('b-luz').click(); E.intensidad = 0.5; E.rev = E.revVis = 2; E.platina = E.macroCrudo = 0; E.micro = 0; __demo.cambio(); })()"); await w(900);
  const r1 = await evalua("document.querySelector('#prueba-cuerpo .prueba-resultado')?.textContent || ''");
  res.push({ prueba: "reto: enfocar la mejilla a 40× → logrado con tiempo", resultado: r1, ok: /^¡Lo lograste en \d:\d\d!$/.test(r1) && !(await evalua("__demo.reto().activo")) });
  await foto("cel-reto-logrado.png");
  // reto: se rompe la laminilla (macro hacia arriba con 40×)
  await evalua("__demo.empezarReto()"); await w(400);
  await evalua("(() => { const E = __demo.E; E.rev = E.revVis = 2; E.platina = E.macroCrudo = 0.0004; E.micro = 0; __demo.cambio(); __demo.irA('tornillos', true); })()"); await w(500);
  const pm = await puntoDe("macro"); await arrastrar(pm.x, pm.y, 0, -60, 6, 500); await w(500);
  const r2 = await evalua("document.querySelector('#prueba-cuerpo .prueba-resultado')?.textContent || ''");
  res.push({ prueba: "reto: chocar con 40× rompe la laminilla → no logrado, repetir", resultado: r2, repetir: await evalua("[...document.querySelectorAll('#prueba-cuerpo .boton')].some((b) => b.textContent === 'Repetir reto')"), ok: r2 === "Esta vez no" });
  // D. resumen: contadores locales sin datos personales
  await evalua("[...document.querySelectorAll('#prueba-cuerpo .boton')].find((b) => b.textContent === 'Resumen de la sesión').click()"); await w(400);
  const filas = JSON.parse(await evalua("JSON.stringify(Object.fromEntries([...document.querySelectorAll('#resumen-lista div')].map((d) => [d.querySelector('dt').textContent, d.querySelector('dd').textContent])))"));
  const guardado = await evalua("localStorage.getItem('microscopio-sesion-v1')");
  res.push({ prueba: "resumen de la sesión: retos, errores y preguntas (solo local)", filas, ok: filas["Retos: intentos / logrados"] === "2 / 1" && filas["Choques del objetivo con la laminilla"] === "1" && filas["Preguntas contestadas bien"] === "4 de 5" && !/nombre|correo|email/i.test(guardado) });
  await foto("cel-resumen.png");
  await evalua("__demo.abrirResumen(false); __demo.abrirPrueba(false)"); await w(300);
  // §12: poner la laminilla con la mano (a la inversa): abrir la pinza, deslizarla hasta el centro, soltar la pinza
  await evalua("__demo.quitarLaminilla(); __demo.irA('platina', true)"); await w(900);
  const g0 = await evalua("__demo.guia()"), pista0 = await evalua("document.getElementById('pista').textContent");
  const vM = async (c) => JSON.parse(await evalua(`JSON.stringify(__demo.vectorMano("${c}"))`));
  const pM = async (c) => (await puntoDe(c)) || JSON.parse(await evalua(`JSON.stringify(__demo.pantallaControl("${c}", 0))`));
  let v = await vM("pinza"), p = await pM("pinza"); await arrastrar(p.x, p.y, v.vx * 1.6, v.vy * 1.6, 10, 500); await w(400);
  const pinzaAbierta = await evalua("__demo.E.pinza"), pl = p;
  v = await vM("laminilla"); p = await pM("laminilla"); await arrastrar(p.x, p.y, -v.vx * 1.6, -v.vy * 1.6, 10, 500); await w(400);
  const puesta = await evalua("__demo.E.laminilla");
  p = await pM("pinza"); await toque(p.x, p.y); await w(500);
  res.push({ prueba: "mano: poner la laminilla (pinza, deslizar, soltar)", guia0: g0, pista0, pinzaAbierta, pl, puesta, lam: await evalua("__demo.E.lam"), pinza: await evalua("__demo.E.pinza"), chip: await evalua("document.getElementById('b-laminilla').textContent"),
    ok: g0 === "pinza" && /pinza/.test(pista0) && puesta === true && (await evalua("__demo.E.pinza")) === 0 && /^Laminilla: /.test(await evalua("document.getElementById('b-laminilla').textContent")) });
  await foto("cel-mano-laminilla-puesta.png");
}
if (va("laminillas")) {
  // ---------------------------------------------------------------- laminillas: planos de enfoque, Señalar y guía (fase 1)
  const LAMS = ["cebolla", "mejilla", "hoja", "raiz", "diatomeas", "charco", "sangre", "yogur", "maguey"];   // fase 2: las 4 últimas
  const cuadro = () => evalua("new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 30))))");
  // campo reducido a 64×64 en gris (para comparar imágenes)
  const leerCampo = () => evalua(`(() => { const c = document.getElementById("campo"), t = document.createElement("canvas"); t.width = t.height = 64;
    const g = t.getContext("2d"); g.drawImage(c, 0, 0, 64, 64); const d = g.getImageData(0, 0, 64, 64).data, a = [];
    for (let i = 0; i < d.length; i += 4) a.push(Math.round((d[i] + d[i + 1] + d[i + 2]) / 3)); return a; })()`);
  // «paso suave» se mide con el campo completo, pixel por pixel, y sin contar los cambios de un solo nivel de gris (de 255).
  // Con la tarjeta de video el fondo liso del campo sube o baja un nivel entre un paso de enfoque y otro (redondeo: en la
  // media, 0.27 niveles por paso, parejo en toda la imagen, invisible); en diatomeas a 10× todo el barrido cambia 0.9
  // niveles, así que ese ruido hacía de «salto» (0.49 de 0.91) aunque la imagen se desenfoca pareja. Medido el 23 dic
  // (docs/microscopio-pendientes.md): sin los cambios de un nivel, tarjeta y dibujo por software dan lo mismo (0.14), y
  // un corte de verdad (la mitad de los pasos en un plano y la otra mitad en el otro) sigue dando 1.00.
  const guardarCampo = (i) => evalua(`(() => { const c0 = document.getElementById("campo"), D = c0.width, c = document.createElement("canvas"); c.width = c.height = D; const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(c0, 0, 0);
    const d = g.getImageData(0, 0, D, D).data, a = new Float32Array(D * D); for (let k = 0; k < a.length; k++) a[k] = (d[k * 4] + d[k * 4 + 1] + d[k * 4 + 2]) / 3;
    if (${i} === 0) window.__barrido = []; window.__barrido[${i}] = a; return D; })()`);
  const medirBarrido = () => evalua(`(() => { const B = window.__barrido, dif = (a, b) => { let s = 0; for (let k = 0; k < a.length; k++) { const d = Math.abs(a[k] - b[k]); if (d > 1) s += d; } return +(s / a.length).toFixed(3); };
    const r = { saltos: B.slice(1).map((a, i) => dif(a, B[i])), total: dif(B[0], B[B.length - 1]) }; window.__barrido = null; return JSON.stringify(r); })()`);
  const fotoCampo = async (archivo) => { const u = await evalua(`(() => { const c0 = document.getElementById("campo"), c = document.createElement("canvas"); c.width = c0.width; c.height = c0.height; c.getContext("2d").drawImage(c0, 0, 0); return c.toDataURL("image/png"); })()`); (await import("node:fs")).writeFileSync(archivo, Buffer.from(u.split(",")[1], "base64")); };
  // (se lee de una copia: leer el lienzo del campo lo pasaría a la CPU y cambiaría cómo se pinta y se reduce después)
  const nitidez = () => evalua(`(() => { const c0 = document.getElementById("campo"), D = c0.width, c = document.createElement("canvas"); c.width = c.height = D; const g = c.getContext("2d"); g.drawImage(c0, 0, 0);
    const q = Math.round(D * 0.3), d = g.getImageData(q, q, D - 2 * q, D - 2 * q);
    const w = d.width, h = d.height, v = (x, y) => d.data[(y * w + x) * 4 + 1]; let s = 0, n = 0;
    for (let y = 1; y < h - 1; y += 2) for (let x = 1; x < w - 1; x += 2) { s += Math.abs(v(x + 1, y) - v(x - 1, y)) + Math.abs(v(x, y + 1) - v(x, y - 1)); n++; } return +(s / n).toFixed(2); })()`);
  const dif = (a, b) => +(a.reduce((s, v, i) => s + Math.abs(v - b[i]), 0) / a.length).toFixed(2);
  const enfocarZ = async (z) => { await evalua(`(() => { const f = __demo.estadoFoco(); __demo.E.micro = -(${z}) * f.tol - __demo.E.platina; __demo.cambio(); })()`); await cuadro(); await cuadro(); };
  const tocarSel = async (sel) => { const r = JSON.parse(await evalua(`JSON.stringify((() => { const e = document.querySelector(${JSON.stringify(sel)}); e.scrollIntoView({ block: "nearest" }); const b = e.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; })())`)); await toque(r.x, r.y); };
  const senales = async () => JSON.parse(await evalua("JSON.stringify(__demo.senales())"));
  // geometría de las etiquetas: dentro del círculo, sin encimarse entre sí y sin caer sobre la franja de enfoque (cel)
  const geometria = () => evalua(`(() => { const c = document.getElementById("senales").getBoundingClientRect(), R = c.width / 2, cx = c.left + R, cy = c.top + R;
    const rs = [...document.querySelectorAll("#senales .senal, #senales .senales-plano")].map((e) => e.getBoundingClientRect());
    const dentro = rs.every((r) => [[r.left, r.top], [r.right, r.top], [r.left, r.bottom], [r.right, r.bottom]].every(([x, y]) => Math.hypot(x - cx, y - cy) <= R + 0.5));
    let choques = 0; for (let i = 0; i < rs.length; i++) for (let j = i + 1; j < rs.length; j++) { const a = rs[i], b = rs[j]; if (a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom) choques++; }
    const fr = document.querySelector(".ojo-franja"), f = fr && fr.offsetParent ? fr.getBoundingClientRect() : null;
    const sobreFranja = f ? rs.filter((r) => r.left < f.right && f.left < r.right && r.top < f.bottom && f.top < r.bottom).length : 0;
    const fuera = rs.filter((r) => r.left < 0 || r.right > innerWidth || r.top < 0 || r.bottom > innerHeight).length;
    return { n: rs.length, dentro, choques, sobreFranja, fuera }; })()`);

  const PARTE = process.env.PARTE || "123";       // PARTE=1 (planos), 2 (Señalar), 3 (guía)
  if (PARTE.includes("1")) {
  // 1) planos de enfoque: cada plano se ve distinto (lo que enfoca cambia) y el paso de uno a otro es gradual (sin cortes)
  for (const tema of ["", "#b"]) for (const m of (process.env.LAMS ? process.env.LAMS.split(",") : LAMS)) for (const k of [1, 2]) {
    if (tema && k === 1) continue;
    await abrir(412, 915, true, `index.html?captura=ocular&m=${m}&k=${k}${tema}`);
    // los datos de la laminilla llegan aparte: se esperan (tope 10 s) en vez de darlos por cargados a los 2 s de abrir
    let d = null; for (let i = 0; i < 40 && !(d = JSON.parse(await evalua("JSON.stringify(__demo.laminilla())"))); i++) await w(250);
    if (!d) { res.push({ prueba: `planos ${m} ${[4, 10, 40][k]}×`, ok: false, motivo: "sin datos a los 10 s" }); continue; }
    const imgs = {}, nit = {};
    for (const p of d.planos) { await enfocarZ(p.z); imgs[p.id] = await leerCampo(); nit[p.id] = await nitidez(); }
    const ids = d.planos.map((p) => p.id), difs = ids.filter((x) => x !== "medio").map((x) => dif(imgs.medio, imgs[x]));   // cada plano contra el del medio
    // barrido medio → otro plano en 12 pasos: el salto más grande entre dos pasos, contra el cambio total (FOTOS=<carpeta> guarda cada paso)
    // Si la calidad automática cambia la resolución del campo a medio barrido (pasa en deluxe: de 2 a 1.5 px por px), los
    // pasos de antes y de después no se pueden comparar pixel por pixel: el barrido se repite ya con la resolución nueva.
    const otro = d.planos.find((p) => p.z !== 0), NP = +(process.env.NP || 12); let pasos = [], repetido = 0;
    for (let vez = 0; vez < 3; vez++) {
      pasos = []; const anchos = new Set();
      for (let i = 0; i <= NP; i++) { await enfocarZ(otro.z * i / NP); pasos.push(await leerCampo()); anchos.add(await guardarCampo(i)); if (process.env.FOTOS && !tema) await fotoCampo(`${process.env.FOTOS}/${m}-${[4, 10, 40][k]}x-${String(i).padStart(2, "0")}.png`); }
      if (anchos.size === 1) break; repetido++;
    }
    const bruto = pasos.slice(1).map((a, i) => dif(a, pasos[i])), totalBruto = dif(pasos[0], pasos.at(-1));   // la medida de antes (64 × 64, con el ruido de un nivel): solo se anota
    const { saltos, total } = JSON.parse(await medirBarrido()), maxSalto = Math.max(...saltos);
    res.push({ prueba: `planos ${m} ${[4, 10, 40][k]}× ${tema || "#a"}: cada plano distinto y paso suave`, planos: ids.join("/"), difs, nitidez: nit, total, maxSalto, saltos, razon: +(maxSalto / total).toFixed(2),
      razonAntes: +(Math.max(...bruto) / totalBruto).toFixed(2), ...(repetido ? { repetido } : {}),
      ok: d.planos.length >= 2 && difs.every((x) => x > 0.6) && repetido < 3 && total > 0 && maxSalto < total * 0.45 && (await evalua("(window.__errores || []).length")) === 0 });
    if (m === "cebolla" && k === 2 && !tema) for (const p of d.planos) { await enfocarZ(p.z); await foto(`cel-plano-cebolla-40x-${p.id}.png`); }
  }

  }
  if (PARTE.includes("2")) {
  // 2) Señalar: por aumento y por plano; máx. 4, sin choques, dentro del círculo; cel y PC, estilos A y B
  const esperado = {        // [aumento, plano] → al menos una de estas y ninguna de las prohibidas
    cebolla: [[4, "medio", ["Capa de células"], ["Núcleo"]], [10, "medio", ["Pared celular", "Núcleo"], ["Capa de células", "Nucléolo"]], [40, "medio", ["Núcleo", "Nucléolo", "Citoplasma"], ["Capa de células"]],
      [40, "arriba", ["Granos del citoplasma"], ["Núcleo"]], [40, "abajo", ["Otra capa de células"], ["Pared celular"]]],
    // todavía fuera del cajón: por eso no está en LAMS (la guía se prueba desde ahí)
    morada: [[4, "medio", ["Capa de células"], ["Núcleo"]], [10, "medio", ["Pared celular", "Vacuola"], ["Núcleo"]], [40, "medio", ["Núcleo", "Vacuola"], ["Capa de células"]],
      [40, "arriba", ["Granitos del citoplasma"], ["Núcleo"]]],
    mejilla: [[10, "medio", ["Núcleo", "Célula"], ["Membrana"]], [40, "medio", ["Membrana", "Núcleo"], []], [40, "arriba", ["Célula encimada", "Núcleo"], ["Membrana"]], [40, "abajo", ["Célula de abajo", "Núcleo"], ["Membrana"]]],
    hoja: [[10, "medio", ["Estoma", "Célula de la epidermis"], ["Célula oclusiva"]], [40, "medio", ["Célula oclusiva", "Poro (ostiolo)"], ["Estoma"]], [40, "abajo", ["Cloroplastos del interior"], ["Estoma", "Célula oclusiva"]]],
    raiz: [[4, "medio", ["Corte de raíz"], ["Xilema"]], [10, "medio", ["Epidermis", "Corteza", "Xilema"], ["Endodermis"]], [40, "medio", ["Xilema", "Epidermis", "Corteza", "Endodermis"], []], [40, "abajo", ["Células del otro lado"], ["Xilema"]]],
    diatomeas: [[10, "medio", ["Diatomea"], ["Rafe"]], [40, "medio", ["Diatomea", "Rafe", "Estrías"], []], [40, "arriba", ["Diatomea"], ["Restos y arena"]]],
    // fase 2
    charco: [[4, "medio", ["Paramecio", "Espirogira (alga)"], ["Cilios"]], [10, "medio", ["Paramecio", "Espirogira (alga)"], ["Cilios", "Macronúcleo"]],
      [40, "medio", ["Macronúcleo", "Cilios", "Vacuola contráctil", "Surco oral", "Cloroplasto en espiral"], ["Restos", "Alga de una célula"]],
      [40, "arriba", ["Paramecio", "Cilios"], ["Espirogira (alga)"]], [40, "abajo", ["Alga de una célula", "Restos"], ["Macronúcleo", "Espirogira (alga)"]]],
    sangre: [[4, "medio", ["Frotis de sangre"], ["Glóbulo rojo"]], [10, "medio", ["Glóbulo blanco", "Glóbulo rojo"], ["Centro claro", "Plaqueta"]],
      [40, "medio", ["Glóbulo blanco", "Núcleo (glóbulo blanco)", "Centro claro", "Glóbulo rojo"], ["Frotis de sangre"]], [40, "arriba", ["Colorante (no es célula)"], ["Glóbulo rojo"]]],
    yogur: [[4, "medio", ["Frotis de yogur"], ["Bacilos (Lactobacillus)"]], [10, "medio", ["Grumo de proteína"], ["Bacilos (Lactobacillus)", "Cocos (Streptococcus)"]],
      [40, "medio", ["Bacilos (Lactobacillus)", "Cocos (Streptococcus)"], ["Glóbulo de grasa"]], [40, "arriba", ["Glóbulo de grasa"], ["Bacilos (Lactobacillus)"]]],
    // 8 dic: el maguey morado entra en lugar del nopal (regla de muestras: foto real de alta resolución)
    maguey: [[4, "medio", ["Estoma"], ["Célula oclusiva"]], [10, "medio", ["Estoma", "Célula anexa", "Vacuola morada"], ["Célula oclusiva", "Rafidios"]],
      [40, "medio", ["Célula oclusiva", "Célula anexa"], ["Estoma", "Rafidios"]], [40, "abajo", ["Rafidios"], ["Estoma", "Célula oclusiva"]]],
  };
  const casos = [];
  for (const [m, filas] of Object.entries(esperado)) for (const f of filas) casos.push([m, ...f]);
  let antes = null;
  for (const [m, aum, plano, deben, noDeben] of casos) for (const tema of ["#a", "#b"]) {
    if (tema === "#b" && !(m === "cebolla" || (m === "hoja" && aum === 40))) continue;     // B: muestra de casos
    const k = [4, 10, 40].indexOf(aum), url = `index.html?captura=ocular&m=${m}&k=${k}&t=${tema.slice(1)}${tema}`;   // &t: cambiar solo el # no recarga la página
    if (antes !== url) { await abrir(412, 915, true, url); antes = url; await tocarSel("#o-senalar"); await w(300); }
    const d = JSON.parse(await evalua("JSON.stringify(__demo.laminilla())")), z = d.planos.find((p) => p.id === plano).z;
    await enfocarZ(z); await w(150);
    const s = await senales(), g = await geometria(), temaPag = await evalua("document.documentElement.dataset.tema || ''");
    res.push({ prueba: `señalar ${m} ${aum}× ${plano} ${tema}`, textos: s.textos, plano: s.plano, geo: g, tema: temaPag,
      ok: s.on && temaPag === tema.slice(1) && s.n >= 1 && s.n <= 4 && deben.some((t) => s.textos.includes(t)) && !noDeben.some((t) => s.textos.includes(t)) && g.dentro && g.choques === 0 && g.fuera === 0 });
    if (m === "cebolla" && aum === 40 && plano === "medio") await foto(`cel-senalar-cebolla-40x${tema === "#b" ? "-b" : ""}.png`);
    if (m === "hoja" && aum === 40 && plano === "medio" && tema === "#a") await foto("cel-senalar-hoja-40x.png");
    if (["charco", "sangre", "yogur", "maguey"].includes(m) && tema === "#a" && (aum === 40 || (aum === 10 && plano === "medio"))) await foto(`cel-senalar-${m}-${aum}x-${plano}.png`);
  }
  // desenfocado: no hay señales (solo el aviso); apagar Señalar las quita
  await abrir(412, 915, true, "index.html?captura=ocular&m=cebolla&k=2"); await tocarSel("#o-senalar"); await w(300);
  await enfocarZ(1); await w(150);
  const des = await senales();
  await tocarSel("#o-senalar"); await w(300);
  const apag = JSON.parse(await evalua("JSON.stringify({ oculto: document.getElementById('senales').hidden, pressed: document.getElementById('o-senalar').getAttribute('aria-pressed') })"));
  res.push({ prueba: "señalar: entre dos planos no señala (pide enfocar) y otro toque lo apaga", des, apag, ok: des.n === 0 && /Enfoca/.test(des.plano || "") && apag.oculto && apag.pressed === "false" });
  // Foto real (raíz y diatomeas): puntos marcados sobre la foto
  for (const m of ["raiz", "diatomeas"]) {
    await abrir(412, 915, true, `index.html?captura=ocular&m=${m}&k=${m === "raiz" ? 1 : 2}`);
    await tocarSel("#o-estilo"); await w(700); await tocarSel("#o-estilo"); await w(1200);   // Dibujo → Realista → Foto
    const vista = await evalua("__demo.vistaEstilo()");
    await tocarSel("#o-senalar"); await w(400); await enfocarZ(0); await w(200);
    const s = await senales(), g = await geometria();
    res.push({ prueba: `señalar ${m} ${m === "raiz" ? 10 : 40}× en la foto real`, vista, textos: s.textos, geo: g, ok: vista === "foto" && s.n >= 1 && g.choques === 0 && g.dentro });
    if (m === "raiz") await foto("cel-senalar-raiz-foto-10x.png");
  }
  // «ojo en el ocular» (cel): las etiquetas no caen sobre la franja de enfoque ni fuera de la pantalla
  for (const [m, k] of [["cebolla", 2], ["raiz", 1], ["hoja", 2]]) {
    await abrir(412, 915, true, `index.html?captura=ocular&m=${m}&k=${k}`); await tocarSel("#o-senalar"); await w(300);
    await evalua("__demo.ponerOjo(true)"); await w(700); await enfocarZ(0); await w(200);
    const s = await senales(), g = await geometria();
    res.push({ prueba: `señalar en «ojo en el ocular» ${m} ${[4, 10, 40][k]}×`, textos: s.textos, geo: g, ok: s.n >= 1 && g.sobreFranja === 0 && g.fuera === 0 && g.choques === 0 });
    if (m === "cebolla") await foto("cel-senalar-ojo-cebolla-40x.png");
  }
  // PC
  MOVIL = false;
  for (const [m, k] of [["cebolla", 2], ["raiz", 2], ["diatomeas", 2]]) {
    await abrir(1280, 720, false, `index.html?captura=ocular&m=${m}&k=${k}`); await tocarSel("#o-senalar"); await w(300); await enfocarZ(0); await w(200);
    const s = await senales(), g = await geometria();
    res.push({ prueba: `señalar PC ${m} 40×`, textos: s.textos, geo: g, ok: s.n >= 1 && s.n <= 4 && g.choques === 0 && g.dentro && g.fuera === 0 });
    if (m === "cebolla") await foto("pc-senalar-cebolla-40x.png");
  }
  MOVIL = true;

  }
  if (PARTE.includes("3")) {
  // 3) guía de cada laminilla en el cajón: 5 tarjetas, textos de máx. 2 renglones y mini reto con respuesta y por qué
  for (const [ancho, alto, movil, tema] of [[412, 915, true, "#a"], [412, 915, true, "#b"], [1280, 720, false, "#a"]]) {
    MOVIL = movil;
    await abrir(ancho, alto, movil, `index.html?captura=enfocado&cajon=1&t=${tema.slice(1)}${tema}`);
    for (const m of LAMS) {
      await evalua(`(() => { const d = document.querySelector('[data-guia=${m}]'); d.scrollIntoView({ block: "start" }); })()`); await w(150);
      await tocarSel(`[data-guia=${m}] summary`);
      for (let i = 0; i < 20 && !(await evalua(`document.querySelectorAll('[data-guia=${m}] .guia-tarjeta').length`)); i++) await w(150);
      const info = JSON.parse(await evalua(`JSON.stringify((() => { const d = document.querySelector('[data-guia=${m}]');
        const ps = [...d.querySelectorAll('.guia-tarjeta > p:not([hidden])')].map((p) => { const lh = parseFloat(getComputedStyle(p).lineHeight); return Math.round(p.getBoundingClientRect().height / lh); });
        return { tarjetas: [...d.querySelectorAll('.guia-tarjeta h3')].map((h) => h.textContent), renglones: ps, vacias: [...d.querySelectorAll('.guia-tarjeta > p:not([hidden])')].filter((p) => !p.textContent.trim()).length }; })())`));
      // mini reto: tocar una opción equivocada → la correcta en verde, la elegida marcada y una línea de por qué
      const mal = await evalua(`(() => { const ops = [...document.querySelectorAll('[data-guia=${m}] .reto-op')]; const i = ops.findIndex((b, j) => j !== __demo.laminilla('${m}').guia.reto.correcta); return i; })()`);
      await evalua(`document.querySelectorAll('[data-guia=${m}] .reto-op')[${mal}].scrollIntoView({ block: "center" })`); await w(100);
      await tocarSel(`[data-guia=${m}] .reto-op:nth-child(${mal + 1})`);
      const reto = JSON.parse(await evalua(`JSON.stringify((() => { const d = document.querySelector('[data-guia=${m}]'), p = d.querySelector('.reto-porque');
        return { res: [...d.querySelectorAll('.reto-op')].map((b) => b.dataset.res || ""), porque: p.hidden ? null : p.textContent, renglones: p.hidden ? 0 : Math.round(p.getBoundingClientRect().height / parseFloat(getComputedStyle(p).lineHeight)) }; })())`));
      res.push({ prueba: `guía ${m} ${movil ? "cel" : "PC"} ${tema}`, ...info, reto,
        ok: info.tarjetas.join("|") === "Qué es|Qué buscar|Truco|Error común|Mini reto" && info.vacias === 0 && info.renglones.every((n) => n <= 2) && reto.res.includes("bien") && reto.res.includes("mal") && !!reto.porque && reto.renglones <= 2 });
      if (m === "cebolla") await foto(`${movil ? "cel" : "pc"}-guia-cebolla${tema === "#b" ? "-b" : ""}.png`);
      if (["yogur", "maguey"].includes(m) && tema === "#a") await foto(`${movil ? "cel" : "pc"}-guia-${m}.png`);
    }
  }
  MOVIL = true;
  }
}
// ---------------------------------------------------------------- blindaje en cel (8 dic; estándar, «Blindaje en celular»)
// ---------------------------------------------------------------- aulas (11 dic): tableta y pizarra digital
// Las aulas Mixtli Digital tienen tabletas (768 × 1024 y 1024 × 768, DPR 2) y pizarra digital táctil con proyector
// (1920 × 1080, DPR 1, navegador de compu con toque). En cada pantalla, el Guíame de principio a fin (13 pasos) con
// toques reales: «Guíame» se abre con el dedo; en cada paso la pieza que pide se ve dentro del 3D, nada la tapa (ni la
// tarjeta de la guía) y se alcanza con el dedo; el gesto de ese paso mueve el control y la cámara no se mueve sola; de
// «Sube la platina» a «Baja la platina» también por el ocular. Además: nada se sale de la pantalla y los botones miden
// al menos 40 px (los controles del kit). Las capturas, «aula<ancho>x<alto>-…».
if (va("aulas")) {
  const PANTALLAS = [[768, 1024, 2, true], [1024, 768, 2, true], [1920, 1080, 1, false]];
  const prep = [
    "E.luz = false",
    "E.luz = true; E.rev = E.revVis = 1",
    "E.luz = true; E.rev = E.revVis = 0; E.platina = -0.01",
    "E.luz = true; E.platina = 0",
    "E.luz = true; E.platina = 0",
    "E.luz = true; E.rev = E.revVis = 0",
    "E.luz = true; E.rev = E.revVis = 1; E.platina = -0.002",
    "E.luz = true; E.rev = E.revVis = 1; E.platina = 0",
    "E.luz = true; E.rev = E.revVis = 1; E.platina = -0.01",
    "E.luz = true; E.rev = E.revVis = 0; E.laminilla = true; E.lam = 0; E.pinza = 0",
    "E.luz = true; E.laminilla = false; E.lam = 1; E.polvo = true",
    "E.luz = true; E.polvo = false; E.mancha = false; E.intensidad = 0.5",
    "E.luz = true; E.intensidad = 0.05",
  ];
  // el gesto de cada control y el dato que debe cambiar
  const GESTO = { interruptor: ["toque", "E.luz"], revolver: [[130, 0], "E.rev"], macro: [[0, -100], "E.platina"], micro: [[0, -50], "E.micro"],
    diafragma: [[30, 0], "E.diafragma"], intensidad: [[0, -40], "E.intensidad"] };
  const centroEl = async (sel) => JSON.parse(await evalua(`JSON.stringify((() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e || !e.offsetParent) return null; const b = e.getBoundingClientRect(); return { x: Math.round(b.x + b.width / 2), y: Math.round(b.y + b.height / 2) }; })())`));
  const tocarEl = async (sel) => { const c = await centroEl(sel); if (c) await toque(c.x, c.y); return !!c; };
  // nada se sale de la pantalla (ni se puede desplazar la página) y los botones visibles miden ≥ 44 px y caben
  const maqueta = async () => JSON.parse(await evalua(`JSON.stringify((() => { const d = document.documentElement, malos = [];
    for (const b of document.querySelectorAll("#app button, #app summary, #app select")) { if (!b.offsetParent || b.closest(".e-credito") || (b.tagName !== "SUMMARY" && b.closest("details:not([open])"))) continue;   /* lo de un «Controles alternativos» cerrado no se ve; el crédito de la foto es texto */ const r = b.getBoundingClientRect();
      if (r.width === 0) continue;
      if (r.left < -1 || r.right > innerWidth + 1 || r.top < -1 || r.bottom > innerHeight + 1 || Math.min(r.width, r.height) < 40) malos.push((b.id || b.textContent.trim().slice(0, 18)) + ":" + [r.x, r.y, r.width, r.height].map(Math.round).join(",")); }
    return { desborda: d.scrollWidth > innerWidth + 1 || d.scrollHeight > innerHeight + 1, malos }; })())`));
  for (const [ANCHO, ALTO, DPR, CEL] of PANTALLAS.filter((p) => !process.env.AULA || String(p[0]) === process.env.AULA)) {   // AULA=1024: solo esa pantalla
    const tag = `${ANCHO} × ${ALTO} @${DPR}${CEL ? "" : " (pizarra)"}`, pre = `aula${ANCHO}x${ALTO}`;
    MOVIL = true;                                  // toques reales también en la pizarra
    await abrir(ANCHO, ALTO, CEL, "index.html?captura=inicio", DPR, true);
    const R = crearRevisor({ cdp, evalua, gancho: "__demo", campos: ["#mini-campo", "#campo"] });
    await foto(`${pre}-inicio.png`);
    const m0 = await maqueta();
    res.push({ prueba: `aulas ${tag}: nada se sale de la pantalla y los botones miden ≥ 40 px`, ...m0, ok: !m0.desborda && m0.malos.length === 0 });
    const abrio = (await tocarEl("#b-guia")) && (await evalua("!document.getElementById('pasos').hidden"));
    await w(800);
    const mg = await maqueta();
    res.push({ prueba: `aulas ${tag}: «Guíame» se abre con el dedo y su tarjeta cabe`, abrio, ...mg, ok: abrio && !mg.desborda && mg.malos.length === 0 });
    await foto(`${pre}-guia-1.png`);
    const fallas = [], tapadas = [], enPaso = [];
    for (let k = 0; k < 13; k++) {
      await evalua(`(() => { const E = __demo.E; ${prep[k]}; __demo.irPaso(${k}); __demo.cambio(); })()`); await w(1300);
      enPaso.push(await evalua("__demo.paso()"));
      await R.revisar(`${tag} paso ${k + 1}`);
      const c = await evalua("__demo.guia()");
      await camaraQuieta();
      await foto(`${pre}-paso-${k + 1}.png`);
      if (c) {
        // la pieza del paso dentro del 3D y sin nada encima (la tarjeta de la guía tampoco)
        const v = JSON.parse(await evalua(`JSON.stringify((() => { const p = __demo.pantallaControl("${c}"), lz = document.querySelector("#lienzo canvas");
          if (!p || !lz) return { p: !!p }; const r = lz.getBoundingClientRect(), el = document.elementFromPoint(p.x, p.y);
          return { x: Math.round(p.x), y: Math.round(p.y), dentro: p.x >= r.left + 8 && p.x <= r.right - 8 && p.y >= r.top + 8 && p.y <= r.bottom - 8, libre: el === lz, encima: el === lz ? null : (el?.id || el?.className || el?.tagName) }; })())`));
        const g = GESTO[c];
        let hecho = null;
        if (g) hecho = await probar(c, g[0], g[1]);
        else if (c === "pinza" || c === "laminilla") {
          const p = await puntoDe(c), u = JSON.parse(await evalua(`JSON.stringify(__demo.vectorMano("${c}"))`));
          const a0 = await evalua(`__demo.E.${c === "pinza" ? "pinza" : "lam"}`);
          if (p) await arrastrar(p.x, p.y, u.vx * 1.6, u.vy * 1.6, 12, 0);
          const alSoltar = await evalua(`__demo.E.${c === "pinza" ? "pinza" : "lam"}`); await w(700);
          hecho = { control: c, u, p, alSoltar, antes: a0, despues: await evalua(`__demo.E.${c === "pinza" ? "pinza" : "lam"}`), alcanzable: !!p };
          hecho.ok = !!p && hecho.antes !== hecho.despues;
        }
        if (!(v.dentro && v.libre) || (hecho && !hecho.ok)) fallas.push(`${k + 1} ${c}: ${JSON.stringify({ ...v, gesto: hecho })}`);
      } else {                                     // paso sin pieza (limpiar): sus botones, con el dedo
        const ok = await tocarEl("#paso-acciones button");
        const limpio = await evalua("!__demo.E.polvo && !__demo.E.mancha");
        if (!ok || !limpio) fallas.push(`${k + 1} limpiar: botón ${ok}, limpio ${limpio}`);
      }
      if (k >= 2 && k <= 7) {                      // de «Sube la platina» a «Baja la platina» el alumno mira por el ocular
        await evalua(`(() => { const E = __demo.E; ${prep[k]}; E.intensidad = 0.5; E.diafragma = 0.5; __demo.irPaso(${k}); __demo.abrirOcular(true); })()`); await w(1500);
        await R.revisar(`${tag} paso ${k + 1}, por el ocular`);
        if (k === 2) { const mo = await maqueta(); res.push({ prueba: `aulas ${tag}: por el ocular, nada se sale y los botones miden ≥ 40 px`, ...mo, ok: !mo.desborda && mo.malos.length === 0 }); }
        const v = JSON.parse(await evalua(`JSON.stringify((() => { const c = __demo.guia(), p = c && __demo.pantallaControl(c), lz = document.querySelector("#lienzo-o canvas");
          if (!p || !lz) return { c, p: !!p };
          const r = lz.getBoundingClientRect(), el = document.elementFromPoint(p.x, p.y);
          return { c, x: Math.round(p.x), y: Math.round(p.y), dentro: p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom, libre: el === lz, encima: el === lz ? null : (el?.id || el?.className || el?.tagName) }; })())`));
        if (v.c && !(v.dentro && v.libre)) tapadas.push(`${k + 1}:${JSON.stringify(v)}`);
        await foto(`${pre}-paso-${k + 1}-ocular.png`);
        await evalua("__demo.cerrarOcular()"); await w(900);
      }
    }
    const r1 = R.resumen();
    res.push({ prueba: `aulas ${tag}: en los 13 pasos la pieza se ve, nada la tapa y responde al dedo (cámara quieta)`, fallas, pasos: enPaso.join(), ok: fallas.length === 0 && enPaso.join() === "0,1,2,3,4,5,6,7,8,9,10,11,12" });
    res.push({ prueba: `aulas ${tag}: por el ocular, la pieza de cada paso se ve y nada la tapa`, tapadas, ok: tapadas.length === 0 });
    res.push({ prueba: `aulas ${tag}: nada queda en negro ni vacío y no sale ningún aviso de error`, ...r1, ok: r1.fallas.length === 0 && r1.vistas >= 13 });
    // el Guíame se termina con el dedo: «Apaga» con el interruptor y «¡Listo!»
    await evalua("(() => { const E = __demo.E; E.luz = true; E.intensidad = 0.05; E.polvo = false; E.mancha = false; E.laminilla = false; E.lam = 1; __demo.irPaso(12); __demo.cambio(); })()"); await w(900);
    const fin = await probar("interruptor", "toque", "E.luz"); await w(600);
    res.push({ prueba: `aulas ${tag}: «Apaga» con el dedo termina el Guíame («¡Listo!»)`, ...fin, paso: await evalua("__demo.paso()"), ok: fin.ok && (await evalua("__demo.paso()")) === 13 });
    await foto(`${pre}-guia-listo.png`);
  }
}
// Guíame de principio a fin en un cel de 390 × 844 con devicePixelRatio 3 (desde el 10 dic: 360, 390 y 412): en cada uno de los 13 pasos (con el estado
// de ese paso) y, donde el alumno mira por el ocular, también ahí, se revisa (kit-instrumentos/fuentes/blindaje.mjs) que
// la vista 3D no quedó vacía, que el ocular chico y el campo no quedaron en negro (captura de pantalla; solo cuando hay
// luz suficiente) y que no salió ningún aviso de error. Luego Dibujo, Realista y Foto, y las 9 laminillas a 10×.
if (va("blindaje")) {
  MOVIL = true;
  // 10 dic: en 360, 390 y 412 px con DPR 3; en el ocular, la pieza que pide el paso se ve y nada la tapa
  for (const [ANCHO, ALTO] of [[360, 800], [390, 844], [412, 915]]) {
  await abrir(ANCHO, ALTO, true, "index.html?captura=inicio", 3);
  const R = crearRevisor({ cdp, evalua, gancho: "__demo", campos: ["#mini-campo", "#campo"] });
  await evalua("__demo.abrirGuia(true)"); await w(800);
  const tapadas = [];
  const prep = [
    "E.luz = false",
    "E.luz = true; E.rev = E.revVis = 1",
    "E.luz = true; E.rev = E.revVis = 0; E.platina = -0.01",
    "E.luz = true; E.platina = 0",
    "E.luz = true; E.platina = 0",
    "E.luz = true; E.rev = E.revVis = 0",
    "E.luz = true; E.rev = E.revVis = 1; E.platina = -0.002",
    "E.luz = true; E.rev = E.revVis = 1; E.platina = 0",
    "E.luz = true; E.rev = E.revVis = 1; E.platina = -0.01",
    "E.luz = true; E.rev = E.revVis = 0; E.laminilla = true; E.lam = 0; E.pinza = 0",
    "E.luz = true; E.laminilla = false; E.lam = 1; E.polvo = true",
    "E.luz = true; E.polvo = false; E.mancha = false; E.intensidad = 0.5",
    "E.luz = true; E.intensidad = 0.05",
  ];
  const enPaso = [];
  for (let k = 0; k < 13; k++) {
    await evalua(`(() => { const E = __demo.E; ${prep[k]}; __demo.irPaso(${k}); })()`); await w(1300);
    enPaso.push(await evalua("__demo.paso()"));
    await R.revisar(`paso ${k + 1}`);
    if (k >= 2 && k <= 7) {                        // de «Sube la platina» a «Baja la platina» el alumno mira por el ocular
      await evalua("(() => { const E = __demo.E; E.intensidad = 0.5; E.diafragma = 0.5; __demo.abrirOcular(true); })()"); await w(1500);
      await R.revisar(`paso ${k + 1}, por el ocular`);
      const v = JSON.parse(await evalua(`JSON.stringify((() => { const c = __demo.guia(), p = c && __demo.pantallaControl(c), lz = document.querySelector("#lienzo-o canvas");
        if (!p || !lz) return { c, p: !!p };
        const r = lz.getBoundingClientRect(), el = document.elementFromPoint(p.x, p.y);
        return { c, x: Math.round(p.x), y: Math.round(p.y), dentro: p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom, libre: el === lz }; })())`));
      if (v.c && !(v.dentro && v.libre)) tapadas.push(`${k + 1}:${JSON.stringify(v)}`);
      await foto(`cel${ANCHO}-guia-paso-${k + 1}-ocular.png`);
      await evalua("__demo.cerrarOcular()"); await w(900);
    }
  }
  const r1 = R.resumen();
  res.push({ prueba: `blindaje ${ANCHO} × ${ALTO} @3: en los 13 pasos de Guíame nada queda en negro ni vacío y no sale ningún aviso de error`, ...r1, pasos: enPaso.join(),
    ok: r1.fallas.length === 0 && r1.vistas >= 13 && r1.campos >= 10 && enPaso.join() === "0,1,2,3,4,5,6,7,8,9,10,11,12" });
  res.push({ prueba: `${ANCHO} × ${ALTO} @3: en el ocular, la pieza que pide cada paso se ve y nada la tapa`, tapadas, ok: tapadas.length === 0 });
  }
  // por el ocular: los tres estilos y todas las laminillas (cada una pinta distinto: texturas, patrones, planos, fotos)
  await abrir(390, 844, true, "index.html?captura=ocular", 3);
  const R2 = crearRevisor({ cdp, evalua, gancho: "__demo", campos: ["#mini-campo", "#campo"] });
  const lams = JSON.parse(await evalua("JSON.stringify(Object.keys(__demo.muestras?.() || {}))"));
  for (const id of lams) {
    await evalua(`(() => { const E = __demo.E; __demo.ponerMuestra(${JSON.stringify(id)}); E.luz = true; E.intensidad = 0.5; E.diafragma = 0.5; E.rev = E.revVis = 1; E.platina = 0; __demo.abrirOcular(true); })()`); await w(1600);
    for (const v of [0, 1]) { await evalua(`__demo.ponerEstilo(${v})`); await w(1300); await R2.revisar(`${id} 10× ${v ? "realista" : "dibujo"}`, { campo: true }); }
    await evalua("__demo.ponerEstilo(0)");
  }
  const r2 = R2.resumen();
  res.push({ prueba: `blindaje 390 × 844 @3: las ${lams.length} laminillas a 10× en Dibujo y Realista, ninguna en negro ni vacía, sin avisos`, ...r2,
    ok: lams.length >= 9 && r2.fallas.length === 0 && r2.campos >= lams.length * 2 });
  await foto("cel390-laminillas-fin.png");
}
cierraGrupo();
for (const r of res) console.log("PRUEBA", JSON.stringify(r));
if (consola.length) console.log("consola:", [...new Set(consola)].join(" | "));
// el resumen y el código de salida (16 dic): antes la suite salía 0 aunque hubiera pruebas con ok: false
const fallas = res.filter((r) => r.ok === false);
console.log(`${TANDA ? `tanda ${TANDA} de ${Object.keys(TANDAS).length} · ` : SOLO.length ? `solo ${SOLO.join(", ")} · ` : ""}${res.length - fallas.length} ok, ${fallas.length} fallas`);
ws.close(); ch.kill(); srv.close(); process.exit(fallas.length ? 1 : 0);
