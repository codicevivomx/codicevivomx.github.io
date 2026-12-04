// captura-demo.mjs — Prueba la demo del microscopio en Chrome sin ventana (CDP, sin dependencias; Node ≥ 22):
// celular vertical emulado (412 × 915, DPR 2.625, táctil) y compu/proyector (1280 × 720). Sirve la carpeta de la demo
// en http://localhost:8766, toma capturas y prueba con toques reales cada control del 3D (arrastre o toque), revisando
// que el estado cambie y que la cámara NO gire mientras el dedo está en un control.
//     node plantilla/modelos/microscopio/fuentes/captura-demo.mjs <carpeta de salida>
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, mkdtempSync, readFile, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const DEMO = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos", "microscopio-demo");
const SALIDA = process.argv[2] || join(tmpdir(), "microscopio-demo-capturas");
mkdirSync(SALIDA, { recursive: true });
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".glb": "model/gltf-binary", ".webp": "image/webp" };
const srv = createServer((q, r) => {
  const f = join(DEMO, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html"));
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(8766);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 600000);

const ch = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--remote-debugging-port=9337",
  `--user-data-dir=${mkdtempSync(join(tmpdir(), "cdp-"))}`, "--hide-scrollbars", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "about:blank"], { stdio: "ignore" });
const w = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 40 && !ws; i++) {
  try { const l = await (await fetch("http://127.0.0.1:9337/json")).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {}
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
async function abrir(ancho, alto, movil, consulta) {
  await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: movil ? 2.625 : 1, mobile: movil });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil, maxTouchPoints: movil ? 5 : 1 });
  await cdp("Page.navigate", { url: `http://localhost:8766/${consulta}` });
  for (let i = 0; i < 60; i++) {
    if (await evalua("!!document.getElementById('cargando') && (document.getElementById('cargando').hidden || !document.getElementById('portada').hidden)")) break;
    await w(500);
  }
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
const res = [];

if (!process.env.SOLO) {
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
  res.push({ prueba: `${pre}: guía muy borroso`, guia: await evalua("__demo.guia()"), ok: (await evalua("__demo.guia()")) === "macro" });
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
if (process.env.SOLO !== "muestras") {
// inercia: un arrastre rápido sigue moviendo la platina después de soltar
await abrir(412, 915, true, "index.html?captura=ocular-lejos");
{
  await camaraQuieta();
  const p = await puntoDe("macro");
  // arrastre rápido con eventos de puntero en la página (los táctiles de CDP tardan ~300 ms cada uno sin GPU)
  const r = JSON.parse(await evalua(`new Promise(async (listo) => {
    const el = document.querySelector(".lienzo-o canvas"), ev = (t, y) => el.dispatchEvent(new PointerEvent(t, { clientX: ${p.x}, clientY: y, pointerId: 7, pointerType: "touch", isPrimary: true, bubbles: true }));
    const espera = (ms) => new Promise((r) => setTimeout(r, ms));
    ev("pointerdown", ${p.y}); for (let k = 1; k <= 5; k++) { await espera(16); ev("pointermove", ${p.y} - k * 14); } await espera(10); ev("pointerup", ${p.y} - 70);
    const a = __demo.E.platina; await espera(450); listo(JSON.stringify({ a, b: __demo.E.platina }));
  })`));
  const a = r.a, b = r.b;
  res.push({ prueba: "inercia del macro al soltar", al_soltar: a, despues_400ms: b, ok: b > a });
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
await pasoGuia("platina cerca del foco");
await foto("cel-guia-4.png");
await evalua("__demo.E.platina = -0.0002; __demo.abrirGuia && 0");     // como si se hubiera afinado con el macro
res.push({ ...(await probar("micro", [0, -50], "E.micro")), vista: "guíame" });
await pasoGuia("enfocado con el micro");
await evalua("__demo.irA(\"luz\", true)"); res.push({ ...(await probar("diafragma", [30, 0], "E.diafragma")), vista: "guíame" });
await pasoGuia("diafragma ajustado");
await evalua("__demo.irA(\"revolver\", true)"); res.push({ ...(await probar("revolver", [130, 0], "E.rev")), vista: "guíame" });
await w(800);
await pasoGuia("10× (fin)");
await evalua("__demo.irA(\"completa\", true)"); await w(400); await foto("cel-guia-fin.png");
await vista(1280, 720, false, "index.html?captura=inicio", "pc-guia-0.png");
await evalua("document.getElementById(\"b-guia\").click()"); await w(600); await foto("pc-guia-1.png");

}
// ---------------------------------------------------------------- cajón de laminillas: 3 muestras × 3 aumentos, selector real
if (!process.env.SOLO || process.env.SOLO === "muestras") {
  MOVIL = true;
  for (const m of ["cebolla", "mejilla", "hoja"]) for (const k of [0, 1, 2]) {
    await vista(412, 915, true, `index.html?captura=ocular&m=${m}&k=${k}`, `cel-muestra-${m}-${[4, 10, 40][k]}x.png`);
    const t = await evalua("document.getElementById(\"ocular-pista\").textContent");
    res.push({ prueba: `muestra ${m} a ${[4, 10, 40][k]}×`, texto: t, ok: t.startsWith("¡Enfocado!") });
  }
  await vista(1280, 720, false, "index.html?captura=ocular&m=hoja&k=2", "pc-muestra-hoja-40x.png");
  await vista(412, 915, true, "index.html?captura=enfocado&cajon=1", "cel-cajon.png");
  await vista(1280, 720, false, "index.html?captura=enfocado&cajon=1", "pc-cajon.png");
  // selector real: botón «Laminilla» → elegir la mejilla (vista normal) y la hoja (dentro del ocular)
  await abrir(412, 915, true, "index.html?captura=enfocado");
  const tocarEl = async (sel) => { const r = JSON.parse(await evalua(`JSON.stringify((() => { const b = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; })())`)); await toque(r.x, r.y); };
  await tocarEl("#b-laminilla"); await tocarEl("#cajon [data-muestra=mejilla]");
  res.push({ prueba: "selector en la vista normal", muestra: await evalua("__demo.E.muestra"), ok: (await evalua("__demo.E.muestra")) === "mejilla" && (await evalua("document.getElementById(\"cajon\").hidden")) });
  await w(400); await foto("cel-mini-mejilla.png");
  await evalua("__demo.abrirOcular(true)"); await w(500);
  await tocarEl("#o-laminilla"); await tocarEl("#cajon [data-muestra=hoja]");
  res.push({ prueba: "selector en el ocular", muestra: await evalua("__demo.E.muestra"), ok: (await evalua("__demo.E.muestra")) === "hoja" });
  await w(400); await foto("cel-ocular-hoja.png");
  const ms = await evalua(`(() => { const c = document.getElementById("campo"); const t0 = performance.now(); for (let i = 0; i < 5; i++) { __demo.E.carroX += 0.0001; } return 0; })()`);
}
// estilo A (el B es el que queda por defecto): vista normal, ocular y cajón
if (!process.env.SOLO) {
  await vista(412, 915, true, "index.html?captura=enfocado#a", "cel-estilo-a.png");
  await vista(412, 915, true, "index.html?captura=ocular&m=mejilla&k=1#a", "cel-estilo-a-ocular.png");
  await vista(1280, 720, false, "index.html?captura=enfocado&cajon=1#a", "pc-estilo-a-cajon.png");
}
// ---------------------------------------------------------------- arreglos urgentes: carro, centrar, agarre del foco, gestos cruzados
if (!process.env.SOLO || process.env.SOLO === "urgente") {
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
  res.push({ prueba: "arrastre desde el macro: solo perilla", ok: (await evalua("__demo.E.platina")) !== p0 && (await evalua("__demo.E.carroX")) === x0 });
  await foto("cel-ocular-guia-arriba.png");
}
// ---------------------------------------------------------------- revólver: laminilla mejilla → girar 5 veces rápido → hoja →
// arrastrar el revólver y soltar a medias → abrir ocular → girar dentro del ocular (como en el Motorola). Sin errores ni negro.
if (!process.env.SOLO || process.env.SOLO === "revolver") {
  MOVIL = true;
  consola.length = 0;
  const centroDe2 = async (sel) => JSON.parse(await evalua(`JSON.stringify((() => { const b = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return { x: Math.round(b.x + b.width / 2), y: Math.round(b.y + b.height / 2) }; })())`));
  const tocar = async (sel) => { const c = await centroDe2(sel); await puntero("abajo", c.x, c.y); await w(40); await puntero("arriba", c.x, c.y); };
  const estado = async () => JSON.parse(await evalua(`JSON.stringify({ rev: __demo.E.rev, revVis: +__demo.E.revVis.toFixed(3), muestra: __demo.E.muestra, modo: __demo.modo(),
    velo: +getComputedStyle(document.getElementById("velo")).opacity, perdido: !!document.querySelector(".lienzo canvas, .lienzo-o canvas")?.getContext("webgl2")?.isContextLost(),
    errores: (window.__errores || []).length })`));
  await abrir(412, 915, true, "index.html?captura=enfocado");
  await tocar("#b-laminilla"); await w(200); await tocar("#cajon [data-muestra=mejilla]"); await w(200);
  await evalua("__demo.irA(\"revolver\", true)"); await camaraQuieta();
  const pr = await puntoDe("revolver");
  for (let k = 0; k < 5; k++) { await puntero("abajo", pr.x, pr.y); await w(30); await puntero("arriba", pr.x, pr.y); await w(60); }
  await w(1200);
  await puntero("abajo", pr.x, pr.y); await w(30); await puntero("arriba", pr.x, pr.y); await w(120);
  await foto("cel-revolver-a-media-vuelta.png");                                            // contornos y materiales a media vuelta
  await w(1200);
  await evalua("__demo.abrirOcular(true)"); await w(500); await evalua("__demo.E.platina = -0.01"); await w(400); await foto("cel-revolver-realce-ocular.png"); await evalua("document.getElementById('o-volver').click()"); await w(2600); await evalua("__demo.irA('revolver', true)"); await w(300);
    res.push({ prueba: "revólver: 5 toques rápidos", ...(await estado()) });
  await tocar("#b-laminilla"); await w(100); await tocar("#cajon [data-muestra=hoja]");     // a media animación
  res.push({ prueba: "revólver: cambiar a hoja a media animación", ...(await estado()) });
  await w(800);
  await puntero("abajo", pr.x, pr.y); for (let k = 1; k <= 6; k++) { await puntero("mover", pr.x + k * 9, pr.y); await w(30); } await puntero("arriba", pr.x + 54, pr.y);   // media vuelta
  await evalua("document.getElementById(\"b-ocular\").click()");                         // abrir el ocular enseguida
  for (let i = 0; i < 20 && (await evalua("__demo.modo()")) !== "ocular"; i++) await w(400);   // sin GPU la transición es lenta
  await w(1600);
  const e1 = await estado();
  res.push({ prueba: "revólver: soltar a medias y abrir el ocular", ...e1, ok: e1.rev === Math.round(e1.rev) && Math.abs(e1.revVis - e1.rev) < 0.01 && e1.velo < 0.1 && !e1.perdido && e1.modo === "ocular" });
  await foto("cel-revolver-ocular-hoja.png");
  for (let k = 0; k < 4; k++) { await tocar("#o-revolver-2"); await w(70); }              // dentro del ocular, rápido
  await w(1500);
  const e2 = await estado();
  res.push({ prueba: "revólver: girar 4 veces rápido dentro del ocular", ...e2, ok: e2.rev === Math.round(e2.rev) && Math.abs(e2.revVis - e2.rev) < 0.01 && e2.velo < 0.1 && !e2.perdido });
  await foto("cel-revolver-ocular-tras-giros.png");
  res.push({ prueba: "revólver: errores en consola", errores: [...new Set(consola)].slice(0, 6), ok: consola.filter((c) => c.startsWith("ERROR")).length === 0 });
}
for (const r of res) console.log("PRUEBA", JSON.stringify(r));
if (consola.length) console.log("consola:", [...new Set(consola)].join(" | "));
ws.close(); ch.kill(); srv.close(); process.exit(0);
