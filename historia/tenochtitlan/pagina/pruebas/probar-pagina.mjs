// probar-pagina.mjs — prueba de la página «Tenochtitlan, 1519»: datos (cada dato con su fuente), y la página en cel
// (360, 390 y 412 px, DPR 3, con toques) y en PC (1280, con mouse), en Chrome sin ventana (CDP, sin dependencias; Node ≥ 22).
// Revisa: sin errores en consola ni en la red, etiqueta a la vista, ningún punto tapa otro ni se sale, toques de 40 px,
// los deslizadores con dedo y con mouse, y guarda capturas de cada parada en docs/historia/capturas/.
// Carril B: puerto 8002. Con el semáforo (lecciones 13):
//     CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-pagina" "node historia/tenochtitlan/pagina/pruebas/probar-pagina.mjs"
import { createServer } from "node:http";
import { existsSync, mkdirSync, readFile, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { abrirChrome } from "../../../../plantilla/modelos/kit-instrumentos/fuentes/chrome-temporal.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url)), PAG = join(AQUI, ".."), TEN = join(PAG, ".."), REPO = join(TEN, "..", "..");
const SALIDA = process.argv[2] || join(REPO, "docs", "historia", "capturas");
mkdirSync(SALIDA, { recursive: true });
const fallas = [];
const revisa = (ok, texto) => { console.log((ok ? "  ok  " : "  FALLA  ") + texto); if (!ok) fallas.push(texto); };
const C = JSON.parse(readFileSync(join(PAG, "contenido.json"), "utf8")), F = JSON.parse(readFileSync(join(PAG, "fuentes.json"), "utf8")).fuentes;
const D = JSON.parse(readFileSync(join(TEN, "datos.json"), "utf8"));
const escena = (id) => C.escenas.find((e) => e.id === id);

// ---------- 1. Los datos ----------
console.log("datos");
{
  const datos = [];   // todo texto que afirma algo, con sus fuentes
  for (const e of C.escenas) {
    for (const p of e.puntos || []) datos.push([e.id + "/" + p.id, p.texto, p.fuentes]);
    for (const p of e.etapas || []) datos.push([e.id + "/" + p.id, p.texto, p.fuentes]);
    for (const [i, p] of (e.datos || []).entries()) datos.push([e.id + "/" + i, p.texto, p.fuentes]);
    if (e.cerrado) datos.push([e.id + "/cerrado", e.cerrado.texto, e.cerrado.fuentes]);
  }
  const sinFuente = datos.filter(([, , f]) => !Array.isArray(f) || !f.length).map(([n]) => n);
  revisa(sinFuente.length === 0, `los ${datos.length} datos llevan fuente` + (sinFuente.length ? ": faltan " + sinFuente.join(", ") : ""));
  const citadas = [...new Set(datos.flatMap(([, , f]) => f.map(([c]) => c)))];
  revisa(citadas.every((c) => D.fuentes[c] && F[c] && F[c].url === D.fuentes[c].url && F[c].corto), `las ${citadas.length} fuentes citadas están en datos.json y en fuentes.json (al día)`);
  const tabla = readFileSync(join(REPO, "docs", "historia", "tenochtitlan-fuentes.md"), "utf8");
  revisa(citadas.every((c) => tabla.includes("| " + c + " |")), "y todas salen en docs/historia/tenochtitlan-fuentes.md");
  const largos = datos.filter(([, t]) => t.split(/\s+/).length > 48).map(([n, t]) => n + " (" + t.split(/\s+/).length + ")");
  revisa(largos.length === 0, "textos cortos: ninguno pasa de 48 palabras" + (largos.length ? ": " + largos.join(", ") : ""));
  const n1 = escena("llegada").puntos.length;
  revisa(n1 >= 4 && n1 <= 6, `la llegada tiene de 4 a 6 puntos (${n1})`);
  const fuera = C.escenas.flatMap((e) => (e.puntos || []).filter((p) => !(p.x > 0 && p.x < 1920 && p.y > 0 && p.y < 1080)).map((p) => p.id));
  revisa(fuera.length === 0, "todos los puntos caen dentro de la imagen de 1920 × 1080");
  const etapas = escena("corte").etapas;
  revisa(etapas.map((x) => x.id).join() === "VII,VI,V,IVb,IVa,III,II,I" && etapas.every((x) => D.elementos.some((el) => el.nombre.includes(`etapa ${x.id} (${x.fecha})`))),
    "el corte lleva las 8 fases de la VII a la I, con las fechas de datos.json");
  revisa(etapas.filter((x) => x.medidas === "sin medidas").every((x) => /no hay medidas publicadas/.test(x.texto)) && etapas.filter((x) => x.medidas === "sin medidas").length === 5,
    "las 5 etapas sin medidas lo dicen en su texto");
  revisa(C.etiqueta.provisional && /^Recreación basada en .+\. Imágenes provisionales de maqueta\.$/.test(C.etiqueta.texto) && /^Recreación con IA basada en /.test(C.etiqueta.texto_final),
    "etiqueta: «Recreación basada en … Imágenes provisionales de maqueta.» y lista la que dirá «Recreación con IA basada en…»");
  const cr = escena("hoy").credito;
  revisa(/CC BY-SA 2\.0/.test(cr.texto) && /Recortada/.test(cr.texto) && cr.url.startsWith("https://commons.wikimedia.org/") && cr.licencia.includes("creativecommons.org/licenses/by-sa/2.0"),
    "la foto de hoy lleva autor, licencia libre, enlace y el aviso de que se recortó");
  // imágenes: existen en los dos tamaños y el cel carga poco
  const nombres = ["aerea", "templo", "corte", "zocalo"], kb = (f) => statSync(join(PAG, "img", f)).size / 1024;
  revisa(nombres.every((n) => [960, 1920].every((a) => existsSync(join(PAG, "img", `${n}-${a}.webp`)))) && ["aerea-profundidad.webp", "templo-profundidad.webp", "corte-etapas.png"].every((f) => existsSync(join(PAG, "img", f))),
    "imágenes WebP en 960 (cel) y 1920 (PC), mapas de profundidad y mapa de etapas");
  const cel = nombres.reduce((s, n) => s + kb(n + "-960.webp"), 0) + kb("aerea-profundidad.webp") + kb("templo-profundidad.webp") + kb("corte-etapas.png");
  revisa(cel < 400, `todas las imágenes del cel pesan ${cel.toFixed(0)} KB (tope 400)`);
  const html = readFileSync(join(PAG, "index.html"), "utf8") + readFileSync(join(PAG, "pagina.js"), "utf8") + readFileSync(join(PAG, "relieve.js"), "utf8");
  revisa(!/base64,|<audio|AudioContext|new Audio\(/.test(html), "sin imágenes en base64 y sin sonido");
}

// ---------- 2. La página ----------
const PUERTO = +(process.env.PUERTO || 8002);
const TIPOS = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json", ".woff2": "font/woff2", ".png": "image/png" };
const pedidos = [];
const srv = createServer((q, r) => {
  const ruta = decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html"), f = join(REPO, ruta);
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } pedidos.push([ruta, d.length]); r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(PUERTO);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 280000);
const ch = abrirChrome(["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`, "--hide-scrollbars", "--enable-unsafe-swiftshader", "about:blank"]);
const w = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 60 && !ws; i++) {
  try { const l = await (await fetch(`http://127.0.0.1:${PUERTO + 1336}/json`)).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {}
  await w(250);
}
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map(); const consola = [];
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  if (m.method === "Runtime.exceptionThrown") consola.push("ERROR " + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
  if (m.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(m.params.type)) consola.push(m.params.type + ": " + m.params.args.map((a) => a.value ?? a.description).join(" "));
  if (m.method === "Log.entryAdded" && ["error", "warning"].includes(m.params.entry.level)) consola.push("registro: " + m.params.entry.text + " " + (m.params.entry.url || ""));
  if (m.method === "Network.loadingFailed" && !/ERR_ABORTED/.test(m.params.errorText)) consola.push("red: " + m.params.errorText);
  if (m.method === "Network.responseReceived" && m.params.response.status >= 400) consola.push(m.params.response.status + " " + m.params.response.url);
});
const cdp = (method, params = {}) => new Promise((r) => { const n = ++id; pend.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
const js = async (expr) => { const r = (await cdp("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true })).result; if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
await cdp("Runtime.enable"); await cdp("Page.enable"); await cdp("Network.enable"); await cdp("Log.enable");
const URL_ = `http://localhost:${PUERTO}/historia/tenochtitlan/pagina/`;
// espera una condición (lecciones 2), con tope; nunca un tiempo fijo
async function espera(cond, tope = 12000) { const t0 = Date.now(); while (Date.now() - t0 < tope) { if (await js(cond)) return true; await w(80); } return false; }
const QUIETA = `new Promise((r) => { let y = scrollY, n = 0; const f = () => { if (scrollY === y) { if (++n > 4) return r(true); } else { y = scrollY; n = 0; } requestAnimationFrame(f); }; f(); })`;
async function ir(sel) { await js(`document.documentElement.style.scrollBehavior = "auto"; document.querySelector(${JSON.stringify(sel)}).scrollIntoView({ block: "start" })`); await js(QUIETA); }
const caja = (sel) => js(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; })()`);
// baja lo necesario para que el elemento quede a la vista, debajo de la etiqueta fija
async function aLaVista(sel) {
  await js(`(() => { const e = document.querySelector(${JSON.stringify(sel)}), r = e.getBoundingClientRect(), tope = document.querySelector("#etiqueta").getBoundingClientRect().bottom + 8;
    if (r.top < tope || r.bottom > innerHeight - 8) scrollBy(0, r.top - tope - Math.max(0, (innerHeight - tope - r.height) / 2)); })()`);
  await js(QUIETA);
}
let movil = false;
async function toca(x, y) {
  // un toque de persona: el dedo se queda 70 ms (un toque instantáneo justo después de arrastrar no cuenta como toque en Chrome)
  if (movil) { await w(320); await cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] }); await w(70); await cdp("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); }
  else { await cdp("Input.dispatchMouseEvent", { type: "mouseMoved", x, y }); await cdp("Input.dispatchMouseEvent", { type: "mousePressed", x, y, button: "left", clickCount: 1 }); await cdp("Input.dispatchMouseEvent", { type: "mouseReleased", x, y, button: "left", clickCount: 1 }); }
}
async function arrastra(x0, y0, x1, y1, pasos = 8) {
  const en = (k) => [x0 + (x1 - x0) * k / pasos, y0 + (y1 - y0) * k / pasos];
  if (movil) {
    await cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: x0, y: y0 }] });
    for (let k = 1; k <= pasos; k++) { const [x, y] = en(k); await cdp("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y }] }); }
    await cdp("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  } else {
    await cdp("Input.dispatchMouseEvent", { type: "mouseMoved", x: x0, y: y0 });
    await cdp("Input.dispatchMouseEvent", { type: "mousePressed", x: x0, y: y0, button: "left", buttons: 1, clickCount: 1 });
    for (let k = 1; k <= pasos; k++) { const [x, y] = en(k); await cdp("Input.dispatchMouseEvent", { type: "mouseMoved", x, y, button: "left", buttons: 1 }); }
    await cdp("Input.dispatchMouseEvent", { type: "mouseReleased", x: x1, y: y1, button: "left", clickCount: 1 });
  }
}
// arrastra la perilla de un deslizador hasta una fracción de su carrera (0 a 1)
async function desliza(sel, hasta) {
  await aLaVista(sel);
  const r = await caja(sel), d = await js(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); return (e.value - e.min) / (e.max - e.min); })()`);
  const perilla = 30, x = (k) => r.x + perilla / 2 + (r.w - perilla) * k, y = r.y + r.h / 2;
  await arrastra(x(d), y, x(hasta), y);
}
async function captura(nombre, sel) {
  // las imágenes a la vista ya cargaron (con tope: una imagen que no llega no cuelga la prueba; la captura lo delata)
  await js(`Promise.race([new Promise((r) => setTimeout(r, 5000)), Promise.all([...document.querySelectorAll(${JSON.stringify(sel)} + " img")].filter((i) => i.checkVisibility() && !i.complete).map((i) => new Promise((r) => { i.onload = i.onerror = r; })))])`);
  const r = await js(`(() => { const e = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(), t = document.querySelector("#etiqueta").getBoundingClientRect(); return { x: 0, y: e.top + scrollY - t.height, w: innerWidth, h: e.height + t.height + 16, vista: innerHeight }; })()`);
  // la etiqueta fija queda arriba de la parada, como la ve el alumno
  await js(`scrollTo(0, ${r.y})`); await js(QUIETA);
  const alto = Math.min(r.h, 2400);
  await cdp("Emulation.setDeviceMetricsOverride", { ...metrica, height: Math.ceil(alto) });
  await js(`scrollTo(0, ${r.y})`); await js(QUIETA); await js("new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))");
  const s = await cdp("Page.captureScreenshot", { format: "webp", quality: 82 });
  writeFileSync(join(SALIDA, `${nombre}-${sufijo}.webp`), Buffer.from(s.result.data, "base64"));
  await cdp("Emulation.setDeviceMetricsOverride", metrica);
  await js(QUIETA);
}
let metrica = {}, sufijo = "";
const toca2 = (a, b) => a.x < b.x + b.w - 0.5 && b.x < a.x + a.w - 0.5 && a.y < b.y + b.h - 0.5 && b.y < a.y + a.h - 0.5;

for (const [nombre, ancho, alto, dpr, esMovil] of [["360", 360, 740, 3, true], ["390", 390, 844, 3, true], ["412", 412, 915, 3, true], ["pc", 1280, 800, 1, false]]) {
  console.log(`página · ${nombre === "pc" ? "PC 1280 (mouse)" : nombre + " px, DPR 3 (toques)"}`);
  movil = esMovil; sufijo = nombre; metrica = { width: ancho, height: alto, deviceScaleFactor: dpr, mobile: esMovil };
  const antes = pedidos.length, t0 = Date.now();
  await cdp("Emulation.setDeviceMetricsOverride", metrica);
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: esMovil });
  await cdp("Page.navigate", { url: "about:blank" }); await cdp("Page.navigate", { url: URL_ });
  revisa(await espera("document.documentElement.dataset.listo === '1' && document.fonts.status === 'loaded' && document.querySelector('#llegada img').complete"), `carga y arma las 5 paradas (${Date.now() - t0} ms)`);
  if (esMovil) {
    const primeros = pedidos.slice(antes), peso = primeros.reduce((s, [, n]) => s + n, 0) / 1024;
    revisa(primeros.every(([r]) => !r.includes("-1920.webp")) && peso < 260, `al abrir en cel no baja imágenes de PC; primera carga ${peso.toFixed(0)} KB en ${primeros.length} archivos (tope 260)`);
  }
  revisa(await js("document.documentElement.scrollWidth <= innerWidth"), "sin desborde horizontal");
  revisa(await js(`document.querySelectorAll(".parada").length === 5 && document.querySelector("h1").textContent === ${JSON.stringify(C.titulo)} && document.querySelector("#pregunta").textContent === ${JSON.stringify(C.pregunta)}`), "título, pregunta que guía y 5 paradas");
  revisa(await js(`document.querySelector("#etiqueta-texto").textContent === ${JSON.stringify(C.etiqueta.texto)} && document.querySelectorAll(".marca").length === 5 && [...document.querySelectorAll(".marca")].every((m) => m.textContent === "imagen provisional")`),
    "etiqueta «Recreación basada en… Imágenes provisionales de maqueta» y marca «imagen provisional» en las 5 imágenes de maqueta");
  await captura("0-portada", ".portada");

  // --- etiqueta a la vista en cada parada ---
  { const malas = [];
    for (const e of C.escenas) { await ir("#" + e.id + " .escenario"); if (!(await js(`(() => { const r = document.querySelector("#etiqueta").getBoundingClientRect(); return r.top >= 0 && r.bottom <= 80 && r.width === innerWidth && document.elementFromPoint(20, r.top + r.height / 2).closest("#etiqueta") !== null; })()`))) malas.push(e.id); }
    revisa(malas.length === 0, "la etiqueta sigue a la vista, arriba, en las 5 paradas" + (malas.length ? ": no en " + malas.join(", ") : "")); }

  // --- paradas 1 y 3: puntos ---
  for (const idE of ["llegada", "frente"]) {
    const e = escena(idE), n = C.escenas.indexOf(e) + 1;
    await ir("#" + idE);
    const geo = await js(`(() => { const s = document.querySelector("#${idE}"), c = (el) => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; };
      return { esc: c(s.querySelector(".escenario")), marca: c(s.querySelector(".marca")), tarjeta: c(s.querySelector(".tarjeta")), puntos: [...s.querySelectorAll(".punto")].map((b) => ({ id: b.dataset.punto, ...c(b) })) }; })()`);
    const chicos = geo.puntos.filter((p) => p.w < 40 || p.h < 40).map((p) => p.id);
    const salidos = geo.puntos.filter((p) => p.x < geo.esc.x || p.y < geo.esc.y || p.x + p.w > geo.esc.x + geo.esc.w || p.y + p.h > geo.esc.y + geo.esc.h).map((p) => p.id);
    const encima = []; let cerca = 1e9;
    for (let i = 0; i < geo.puntos.length; i++) {
      if (toca2(geo.puntos[i], geo.marca)) encima.push(geo.puntos[i].id + "/marca");
      if (toca2(geo.puntos[i], geo.tarjeta)) encima.push(geo.puntos[i].id + "/tarjeta");
      for (let j = i + 1; j < geo.puntos.length; j++) {
        const a = geo.puntos[i], b = geo.puntos[j]; if (toca2(a, b)) encima.push(a.id + "/" + b.id);
        cerca = Math.min(cerca, Math.max(Math.abs(a.x - b.x) - a.w, Math.abs(a.y - b.y) - a.h));
      }
    }
    revisa(geo.puntos.length === e.puntos.length && chicos.length === 0, `${n}: ${geo.puntos.length} puntos de ${geo.puntos[0].w.toFixed(0)} px (mínimo 40)`);
    revisa(salidos.length === 0, `${n}: todos los puntos caben en la imagen` + (salidos.length ? ": se salen " + salidos.join(", ") : ""));
    revisa(encima.length === 0, `${n}: ningún punto tapa a otro, ni a la marca, ni lo tapa la tarjeta (el hueco más chico: ${cerca.toFixed(0)} px)` + (encima.length ? ": " + encima.join(", ") : ""));
    await captura(`${n}-${idE}`, "#" + idE);
    // cada punto se toca de verdad y enseña su dato con su fuente
    const malos = [];
    for (const [i, p] of e.puntos.entries()) {
      await aLaVista(`#${idE} .escenario`);
      const r = await caja(`#${idE} [data-punto="${p.id}"]`);
      // lo que se toca en el centro del punto es el punto (nada lo tapa)
      if (!(await js(`document.elementFromPoint(${r.x + r.w / 2}, ${r.y + r.h / 2}) === document.querySelector('#${idE} [data-punto="${p.id}"]')`))) malos.push(p.id + " tapado");
      await toca(r.x + r.w / 2, r.y + r.h / 2);
      const ok = await espera(`(() => { const t = document.querySelector("#${idE} .tarjeta"); return t.querySelector("h3")?.textContent === ${JSON.stringify(String(i + 1) + p.nombre)} && t.querySelector(".dato").textContent === ${JSON.stringify(p.texto)}
        && t.querySelectorAll(".fuente a").length === ${p.fuentes.length} && document.querySelector('#${idE} [data-punto="${p.id}"]').getAttribute("aria-pressed") === "true"; })()`, 3000);
      if (!ok) malos.push(p.id);
    }
    revisa(malos.length === 0 && await js(`document.querySelector("#${idE} .cuenta").textContent === "Puntos vistos: ${e.puntos.length} de ${e.puntos.length}"`),
      `${n}: al tocar cada punto sale su nombre, su texto y su fuente (${e.puntos.length} de ${e.puntos.length})` + (malos.length ? ": fallan " + malos.join(", ") : ""));
    await captura(`${n}-${idE}-dato`, "#" + idE);
  }

  // --- parada 2: recorrido ---
  {
    await ir("#recorrido");
    const con3d = await espera(`document.querySelector("#recorrido .escenario").dataset.efecto === "3d" && +document.querySelector("#recorrido .escenario").dataset.cuadros > 2`, 15000);
    revisa(con3d, "2: el efecto 3D carga (WebGL) y dibuja");
    await aLaVista("#recorrido .escenario");
    // mover la imagen con el dedo o el mouse: se sigue dibujando y no cambia el recorrido
    const e2 = await caja("#recorrido .escenario"), c0 = +(await js(`document.querySelector("#recorrido .escenario").dataset.cuadros`));
    await arrastra(e2.x + e2.w * 0.3, e2.y + e2.h / 2, e2.x + e2.w * 0.75, e2.y + e2.h / 2 + 4);
    revisa(await espera(`+document.querySelector("#recorrido .escenario").dataset.cuadros > ${c0 + 3}`, 4000) && await js(`document.querySelector("#recorrido .escenario").dataset.progreso === "0.00"`), "2: la imagen se mueve con el " + (esMovil ? "dedo" : "mouse"));
    await captura("2-recorrido-inicio", "#recorrido");
    await desliza("#recorrido input[type=range]", 0.4);   // menos de la mitad: el botón sigue diciendo «Bajar»
    revisa(await espera(`Math.abs(+document.querySelector("#recorrido .escenario").dataset.progreso - 0.4) < 0.08 && document.querySelector("#recorrido .estado").textContent === ${JSON.stringify(escena("recorrido").pasos[1])}`, 3000),
      `2: el deslizador responde al ${esMovil ? "dedo" : "mouse"} (a medio camino: «${escena("recorrido").pasos[1]}»)`);
    await captura("2-recorrido-medio", "#recorrido");
    await aLaVista("#recorrido .accion");
    { const b = await caja("#recorrido .accion"); await toca(b.x + b.w / 2, b.y + b.h / 2); }
    revisa(await espera(`document.querySelector("#recorrido .escenario").dataset.progreso === "1.00" && document.querySelector("#recorrido .estado").textContent === ${JSON.stringify(escena("recorrido").pasos[2])} && document.querySelector("#recorrido .accion").textContent === ${JSON.stringify(escena("recorrido").regresar)}`, 9000),
      "2: «Bajar al templo» lleva hasta el cuadro final");
    await captura("2-recorrido-final", "#recorrido");
    revisa(await js(`document.querySelector("#recorrido video") === null`) && escena("recorrido").video.archivo === "", "2: el hueco del video está listo y vacío (recorrido.video.archivo)");
  }

  // --- parada 4: el corte ---
  {
    const e = escena("corte");
    await ir("#corte");
    revisa(await espera(`document.querySelector("#corte .escenario").dataset.mapa === "listo"`, 8000) && await js(`!document.querySelector("#corte .escenario").classList.contains("abierto")`), "4: empieza cerrado («Por fuera»)");
    revisa(await js(`document.querySelector("#corte .tarjeta h3").textContent === "Por fuera · 1519" && !/null|undefined/.test(document.querySelector("#pagina").textContent)`), "4: tarjeta «Por fuera · 1519»; en toda la página no asoma ningún «null»");
    revisa(await espera(`[...document.querySelectorAll("#corte img")].every((i) => i.complete && i.naturalWidth > 0)`, 6000), "4: la imagen del corte ya está cargada aunque empiece oculta");
    await captura("4-corte-cerrado", "#corte");
    const quieto = `getComputedStyle(document.querySelector("#corte .capa-corte")).clipPath`;
    const abierto = () => espera(`(() => { const c = ${quieto}; return /inset\\(0(px|%)?( 0(px|%)?)*\\)/.test(c); })()`, 4000);
    // con el dedo o el mouse hasta el fondo: la etapa I
    await desliza("#corte input[type=range]", 1);
    revisa(await espera(`document.querySelector("#corte .escenario").dataset.etapa === "I" && document.querySelector("#corte .tarjeta h3").textContent === "Etapa I · 1325-1375"`, 3000) && await abierto(),
      `4: el deslizador responde al ${esMovil ? "dedo" : "mouse"}: hasta el fondo abre el corte y llega a la etapa I`);
    await captura("4-corte-etapa-I", "#corte");
    await desliza("#corte input[type=range]", 0);
    revisa(await espera(`document.querySelector("#corte .escenario").dataset.etapa === "" && !document.querySelector("#corte .escenario").classList.contains("abierto")`, 3000), "4: de regreso se cierra");
    // paso a paso con el botón: cada etapa enseña lo que se sabe y su fuente, y su contorno queda pintado
    const malas = [];
    for (const [i, x] of e.etapas.entries()) {
      await aLaVista('#corte .ir[aria-label="Etapa más antigua"]');
      const b = await caja('#corte .ir[aria-label="Etapa más antigua"]'); await toca(b.x + b.w / 2, b.y + b.h / 2);
      const ok = await espera(`(() => { const s = document.querySelector("#corte"), t = s.querySelector(".tarjeta"); return s.querySelector(".escenario").dataset.etapa === "${x.id}" && t.querySelector("h3").textContent === "Etapa ${x.id} · ${x.fecha}"
        && t.querySelector(".rasgo").textContent === ${JSON.stringify(x.medidas)} && t.querySelector(".dato").textContent === ${JSON.stringify(x.texto)} && t.querySelectorAll(".fuente a").length === ${x.fuentes.length}; })()`, 3000);
      // el contorno ocre de la etapa elegida está en el velo
      const contorno = await js(`(() => { const c = document.querySelector("#corte canvas"), d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] === 226 && d[i + 1] === 169 && d[i + 2] === 75 && d[i + 3] === 255) n++; return n; })()`);
      if (!ok || contorno < 400) malas.push(x.id + (ok ? " sin contorno (" + contorno + ")" : ""));
      if (["VII", "VI", "IVb"].includes(x.id)) { await abierto(); await captura("4-corte-etapa-" + x.id, "#corte"); }
      void i;
    }
    revisa(malas.length === 0, "4: las 8 etapas, una por una: fecha, si tiene medidas, lo que se sabe, su fuente y su contorno en la imagen" + (malas.length ? ": fallan " + malas.join(", ") : ""));
    revisa(await js(`document.querySelector('#corte .ir[aria-label="Etapa más antigua"]').disabled`), "4: en la etapa I ya no se puede ir más adentro");
  }

  // --- parada 5: antes y ahora ---
  {
    await ir("#hoy");
    await aLaVista("#hoy .escenario");
    await js(`Promise.all([...document.querySelectorAll("#hoy img")].map((i) => i.complete ? 1 : new Promise((r) => { i.onload = i.onerror = r; })))`);
    revisa(await js(`document.querySelector("#hoy .escenario").dataset.pos === "50" && [...document.querySelectorAll("#hoy img")].every((i) => i.naturalWidth > 0)`), "5: empieza a la mitad, con las dos imágenes cargadas");
    await captura("5-hoy", "#hoy");
    await aLaVista("#hoy .escenario");
    const r = await caja("#hoy .escenario");
    await arrastra(r.x + r.w * 0.5, r.y + r.h * 0.5, r.x + r.w * 0.2, r.y + r.h * 0.5 + 3);
    revisa(await espera(`Math.abs(+document.querySelector("#hoy .escenario").dataset.pos - 20) <= 2 && Math.abs(+document.querySelector("#hoy input").value - 20) <= 2`, 3000), `5: la raya sigue al ${esMovil ? "dedo" : "mouse"} sobre la imagen (a 20 %)`);
    await desliza("#hoy input[type=range]", 0.8);
    revisa(await espera(`Math.abs(+document.querySelector("#hoy .escenario").dataset.pos - 80) <= 4`, 3000), `5: y también con el deslizador de abajo (a 80 %)`);
    await captura("5-hoy-80", "#hoy");
    revisa(await js(`document.querySelectorAll("#hoy .hechos li").length === ${escena("hoy").datos.length} && [...document.querySelectorAll("#hoy .hechos li")].every((l) => l.querySelector(".fuente a")) && document.querySelector("#credito-foto").textContent.includes("CC BY-SA 2.0") && document.querySelectorAll("#credito-foto a").length === 2`),
      "5: cada dato con su fuente, y el crédito de la foto con su licencia");
  }

  // --- cierre: fuentes ---
  await ir("#fuentes");
  revisa(await js(`document.querySelectorAll("#lista-fuentes li").length === ${Object.keys(F).length} && [...document.querySelectorAll(".fuente a")].every((a) => document.querySelector(a.getAttribute("href")))`), `cierre: las ${Object.keys(F).length} fuentes con su enlace, y cada cita de las tarjetas lleva a la suya`);
  revisa(await js(`document.querySelector("#sep").textContent.includes(${JSON.stringify(C.sep.contenido)}) && document.querySelector("#sep").textContent.includes("pp. 82-84")`), "cierre: contenido y proceso de la SEP, con su página");
  await captura("6-fuentes", "#fuentes");

  // --- toque mínimo de 40 px en todo lo que se toca ---
  { const chicos = await js(`[...document.querySelectorAll("a, button, input")].filter((e) => e.checkVisibility() && !e.classList.contains("saltar")).map((e) => { const r = e.getBoundingClientRect(); return [e.className || e.tagName, e.textContent.trim().slice(0, 24), Math.round(r.width), Math.round(r.height)]; }).filter(([, , w, h]) => h < 40 || w < 40).map((x) => x.join(" "))`);
    revisa(chicos.length === 0, "todo lo que se toca mide 40 px o más" + (chicos.length ? ": " + [...new Set(chicos)].slice(0, 6).join(" | ") : "")); }
  revisa(await js("document.documentElement.scrollWidth <= innerWidth && document.querySelector('#aviso').hidden"), "al terminar: sin desborde y sin aviso de error");
}
revisa(consola.length === 0, "consola y red sin errores ni advertencias" + (consola.length ? ": " + [...new Set(consola)].slice(0, 8).join(" | ") : ""));
console.log(fallas.length ? `\n${fallas.length} falla(s)` : "\nTodo bien", "· capturas en", SALIDA);
ch.kill(); srv.close(); process.exit(fallas.length ? 1 : 0);
