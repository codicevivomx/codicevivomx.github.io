// probar-pagina.mjs — prueba de la página «Tenochtitlan, 1519»: datos (cada dato con su fuente), y la página en cel
// (360, 390 y 412 px, DPR 3, con toques) y en PC (1280, con mouse), en Chrome sin ventana (CDP, sin dependencias; Node ≥ 22).
// Revisa: sin errores en consola ni en la red, etiqueta a la vista, el viaje (al deslizar, cada tarjeta lleva la cámara
// a su lugar, la imagen se queda fija y las etiquetas caen en el punto de la maqueta sin taparse), toques de 40 px,
// los deslizadores con dedo y con mouse, la línea de tiempo de las etapas, y guarda capturas en docs/historia/capturas/.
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
    for (const p of e.pasos || []) datos.push([e.id + "/" + p.id, p.texto, p.fuentes]);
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
  const vj = escena("viaje"), V = JSON.parse(readFileSync(join(PAG, "viaje.json"), "utf8")).pasos;
  revisa(vj.pasos.length >= 5 && vj.pasos.length <= 10, `el viaje tiene de 5 a 10 paradas (${vj.pasos.length})`);
  // cada parada del viaje tiene su cámara en datos.json, su vista fija y, desde la segunda, sus 4 videos (ida y vuelta, cel y PC)
  {
    const ids = vj.pasos.map((p) => p.id), enDatos = D.viaje.pasos.map((p) => p.id);
    const faltan = vj.pasos.flatMap((p, i) => [`img/${p.imagen}-960.webp`, `img/${p.imagen}-1920.webp`, ...(i ? [960, 1280].flatMap((a) => ["ida", "vuelta"].map((s) => `vuelos/${p.id}-${s}-${a}.mp4`)) : [])]).filter((f) => !existsSync(join(PAG, f)));
    revisa(ids.join() === enDatos.join() && faltan.length === 0, `las ${ids.length} paradas del viaje son las de datos.json, con su vista fija y sus videos de ida y vuelta` + (faltan.length ? ": faltan " + faltan.join(", ") : ""));
    const pesos = ids.slice(1).flatMap((id) => ["ida", "vuelta"].map((s) => [id + "-" + s, existsSync(join(PAG, `vuelos/${id}-${s}-960.mp4`)) ? statSync(join(PAG, `vuelos/${id}-${s}-960.mp4`)).size / 1024 : 0]));
    const mayor = pesos.reduce((a, b) => (b[1] > a[1] ? b : a), ["", 0]);
    revisa(mayor[1] < 900, `cada vuelo del cel pesa menos de 900 KB (el mayor: ${mayor[0]}, ${mayor[1].toFixed(0)} KB)`);
    // etiquetas: su lugar sale de la maqueta (proyección con la cámara de la parada), no de contenido.json
    const pr = JSON.parse(readFileSync(join(TEN, "referencias", D.viaje.carpeta, "etiquetas.json"), "utf8")).pasos, malas = [];
    vj.pasos.forEach((p, i) => p.etiquetas.forEach((t, j) => {
      const q = pr[i].etiquetas.find((x) => x.id === t.punto), v = V[i].etiquetas[j];
      if (!q || !q.dentro || !v || v.id !== t.punto || v.x !== q.x || v.y !== q.y || "x" in t || "y" in t) malas.push(p.id + "/" + t.punto);
      // la misma cuenta, aparte: cámara de agujero con la posición, la mira y la lente de la parada
      const c = D.viaje.pasos[i].camara, P3 = D.viaje.pasos[i].etiquetas.find((x) => x.id === t.punto).punto;
      const resta = (a, b) => a.map((x, k) => x - b[k]), cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], punto = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], uni = (a) => { const n = Math.hypot(...a); return a.map((x) => x / n); };
      const f = uni(resta(c.mira, c.pos)), der = uni(cruz(f, [0, 0, 1])), arr = cruz(der, f), d = resta(P3, c.pos), z = punto(d, f);
      const x = 0.5 + punto(d, der) / z * c.lente_mm / c.sensor_mm, y = 0.5 - punto(d, arr) / z * c.lente_mm / c.sensor_mm * 16 / 9;
      if (q && (Math.abs(x - q.x) > 0.003 || Math.abs(y - q.y) > 0.003)) malas.push(p.id + "/" + t.punto + " (cuenta aparte: " + x.toFixed(3) + ", " + y.toFixed(3) + ")");
    }));
    const cuantas = vj.pasos.reduce((a, p) => a + p.etiquetas.length, 0);
    revisa(malas.length === 0 && vj.pasos.every((p) => p.etiquetas.length >= 1 && p.etiquetas.length <= 5), `las ${cuantas} etiquetas caen dentro de su imagen, en el punto que proyecta la cámara de su parada (maqueta y cuenta aparte coinciden)` + (malas.length ? ": " + malas.join(", ") : ""));
    // maqueta o pintada, vista por vista
    const vistas = Object.entries(C.vistas).filter(([k]) => k !== "nota"), usadas = [...vj.pasos.map((p) => p.imagen), ...D.etapas.orden.map((_, i) => "etapa-" + (i + 1)), escena("corte").imagen, escena("corte").imagen_corte, escena("hoy").antes];
    const sinArchivo = vistas.filter(([k, v]) => v === "pintada" && ![960, 1920].every((a) => existsSync(join(PAG, "img", `${k}-pintada-${a}.webp`)))).map(([k]) => k);
    revisa(vistas.every(([, v]) => v === "maqueta" || v === "pintada") && usadas.every((u) => C.vistas[u]) && sinArchivo.length === 0, `las ${vistas.length} vistas dicen si van de maqueta o pintadas (hoy: ${vistas.filter(([, v]) => v === "pintada").length} pintadas) y las pintadas tienen su archivo` + (sinArchivo.length ? ": faltan " + sinArchivo.join(", ") : ""));
    const c8 = D.camaras.find((c) => c.id === "8-zocalo-foto"), cz = JSON.parse(readFileSync(join(TEN, "fuentes", "camara-zocalo.json"), "utf8"));
    revisa(!!c8 && cz.error_medio_pct_del_ancho <= 2 && escena("hoy").antes === "zocalo-1519", `«Antes y ahora» usa la vista calcada de la foto (error medio ${cz.error_medio_px} px, ${cz.error_medio_pct_del_ancho} % del ancho; tope 2 %)`);
    const pal = D.elementos.find((x) => x.id === "palacio_moctezuma").medidas.poligono, izt = D.elementos.find((x) => x.id === "calzada_iztapalapa").medidas, [a, b] = izt.linea;
    const libre = pal.every(([x, y]) => x - (a[0] + (y - a[1]) / (b[1] - a[1]) * (b[0] - a[0])) >= izt.ancho / 2);
    revisa(libre, "la plataforma del palacio de Moctezuma no tapa la calzada de Iztapalapa");
    revisa(escena("crecio") && escena("crecio").de === "corte" && D.etapas.orden.every((_, i) => [960, 1920].every((w_) => existsSync(join(PAG, "img", `etapa-${i + 1}-${w_}.webp`)))), "la línea de tiempo tiene los 8 cuadros de las etapas en 960 y 1920");
  }
  const etapas = escena("corte").etapas;
  revisa(etapas.map((x) => x.id).join() === "VII,VI,V,IVb,IVa,III,II,I" && etapas.every((x) => D.elementos.some((el) => el.nombre.includes(`etapa ${x.id} (${x.fecha})`))),
    "el corte lleva las 8 fases de la VII a la I, con las fechas de datos.json");
  revisa(etapas.filter((x) => x.medidas === "sin medidas").every((x) => /no hay medidas publicadas/.test(x.texto)) && etapas.filter((x) => x.medidas === "sin medidas").length === 5,
    "las 5 etapas sin medidas lo dicen en su texto");
  revisa(/^Recreación basada en .+\. Imágenes provisionales de maqueta\.$/.test(C.etiqueta.texto) && /^Recreación con IA basada en /.test(C.etiqueta.texto_final),
    "etiqueta: «Recreación basada en … Imágenes provisionales de maqueta.» y lista la que dirá «Recreación con IA basada en…»");
  const cr = escena("hoy").credito;
  revisa(/CC BY-SA 2\.0/.test(cr.texto) && /Recortada/.test(cr.texto) && cr.url.startsWith("https://commons.wikimedia.org/") && cr.licencia.includes("creativecommons.org/licenses/by-sa/2.0"),
    "la foto de hoy lleva autor, licencia libre, enlace y el aviso de que se recortó");
  // imágenes: existen en los dos tamaños y el cel carga poco
  const nombres = ["aerea", "templo", "corte", "zocalo", "zocalo-1519"], kb = (f) => statSync(join(PAG, "img", f)).size / 1024;
  revisa(nombres.every((n) => [960, 1920].every((a) => existsSync(join(PAG, "img", `${n}-${a}.webp`)))) && existsSync(join(PAG, "img", "corte-etapas.png")),
    "imágenes WebP en 960 (cel) y 1920 (PC) y mapa de etapas");
  const cel = nombres.reduce((s, n) => s + kb(n + "-960.webp"), 0) + kb("corte-etapas.png");
  revisa(cel < 500, `las imágenes fijas de las partes pesan en cel ${cel.toFixed(0)} KB (tope 500; las etapas y las paradas del viaje se piden después)`);
  const html = readFileSync(join(PAG, "index.html"), "utf8") + readFileSync(join(PAG, "pagina.js"), "utf8");
  revisa(!/base64,|<audio|AudioContext|new Audio\(/.test(html), "sin imágenes en base64 y sin sonido");
}

// ---------- 2. La página ----------
const PUERTO = +(process.env.PUERTO || 8002);
const TIPOS = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json", ".woff2": "font/woff2", ".png": "image/png", ".mp4": "video/mp4" };
const pedidos = [];
const srv = createServer((q, r) => {
  const ruta = decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html"), f = join(REPO, ruta);
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } pedidos.push([ruta, d.length]); r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(PUERTO);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 900000);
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

// Parte 1, el viaje: al deslizar, cada tarjeta lleva la cámara a su lugar (video del vuelo entre paradas vecinas),
// la imagen se queda fija a la vista y las etiquetas caen donde dice la maqueta, sin taparse ni salirse.
async function viaje(e, n) {
  const S = "#viaje", P = e.pasos, ancho = movil ? 960 : 1280, V = JSON.parse(readFileSync(join(PAG, "viaje.json"), "utf8")).pasos;
  const LINEA = `(() => { if (matchMedia("(min-width: 900px)").matches) return innerHeight * 0.6; const f = document.querySelector("${S} .viaje-fijo"), b = Math.max(0, f.getBoundingClientRect().top) + f.offsetHeight; return b + (innerHeight - b) * 0.5; })()`;
  // desliza la página hasta que la tarjeta k cruza la línea que manda
  const aTarjeta = async (k) => { await js(`document.documentElement.style.scrollBehavior = "auto"; scrollBy(0, document.querySelectorAll("${S} .paso-v")[${k}].getBoundingClientRect().top - ${LINEA} + 30)`); await js(QUIETA); };
  // llegó: la vista de la parada está puesta, en reposo, y sus etiquetas ya terminaron de aparecer
  const llega = (id, tope = 20000) => espera(`document.querySelector("${S}").dataset.paso === "${id}" && document.querySelector("${S} .escenario").dataset.estado === "quieto" && getComputedStyle(document.querySelector("${S} .carteles")).opacity === "1"`, tope);
  // si no llega, qué estaba pasando (para el mensaje de la falla)
  const atorada = () => js(`(() => { const s = document.querySelector("${S}"), e = s.querySelector(".escenario"), v = s.querySelector("video"); return "no llega [paso " + s.dataset.paso + ", meta " + s.dataset.meta + ", " + e.dataset.estado + "/" + e.dataset.transicion + ", video " + (v.src.split("/").pop() || "sin src") + " listo " + v.readyState + " red " + v.networkState + " t " + v.currentTime.toFixed(2) + (v.paused ? " en pausa" : "") + (v.error ? " error " + v.error.code : "") + "]"; })()`);
  // la sección queda arriba, con la imagen fija completa a la vista: ahí manda la primera tarjeta
  const alInicio = async () => { await js(`document.documentElement.style.scrollBehavior = "auto"; scrollBy(0, document.querySelector("${S} .viaje-cuerpo").getBoundingClientRect().top - document.querySelector("#etiqueta").getBoundingClientRect().bottom + 2)`); await js(QUIETA); };
  const vuelos = async () => +(await js(`document.querySelector("${S}").dataset.vuelos || 0`));
  // lo que debe cumplirse al llegar a la parada k
  const revisar = (k) => js(`(() => {
    const p = ${JSON.stringify({ id: P[k].id, imagen: P[k].imagen, alt: P[k].alt, titulo: P[k].titulo, textos: P[k].etiquetas.map((t) => t.texto) })}, lug = ${JSON.stringify(V[k].etiquetas)}, malas = [];
    const s = document.querySelector("${S}"), esc = s.querySelector(".escenario"), E = esc.getBoundingClientRect(), L = s.querySelector(".lienzo").getBoundingClientRect(), base = s.querySelector("img.vista");
    const li = s.querySelectorAll(".paso-v")[${k}], barra = document.querySelector("#etiqueta").getBoundingClientRect().bottom;
    if (!(base.naturalWidth > 0 && base.src.includes("img/" + p.imagen + "-"))) malas.push("vista " + base.src.split("/").pop());
    if ([...s.querySelectorAll(".capa-vuelo")].some((c) => getComputedStyle(c).opacity !== "0")) malas.push("queda una capa encima");
    if (esc.getAttribute("aria-label") !== p.alt) malas.push("texto alterno");
    if (!(E.top >= barra - 1 && E.bottom <= innerHeight + 1 && E.left >= 0 && E.right <= innerWidth + 0.5)) malas.push("la imagen no está completa a la vista");
    if (!li.classList.contains("activa") || s.querySelectorAll(".paso-v.activa").length !== 1) malas.push("tarjeta sin marcar");
    const h = li.querySelector("h3").getBoundingClientRect(), F = s.querySelector(".viaje-fijo").getBoundingClientRect();
    if (h.top < barra || h.bottom > innerHeight || (h.top < F.bottom && h.left < F.right && h.right > F.left)) malas.push("el título de la tarjeta no se ve");
    if (matchMedia("(min-width: 900px)").matches ? !(li.getBoundingClientRect().right <= E.left) : !(E.top < h.top)) malas.push("acomodo");
    if (s.querySelector(".cuenta-v").textContent !== "Parada ${k + 1} de ${P.length} · " + p.titulo || s.querySelectorAll(".avance .ya").length !== ${k + 1}) malas.push("avance");
    if (s.querySelector(".marca").hidden || !s.querySelector(".estado-vuelo").hidden) malas.push("marca o aviso");
    const cs = [...s.querySelectorAll(".cartel")], cajas = cs.map((c) => c.querySelector(".caja").getBoundingClientRect()), m = s.querySelector(".marca").getBoundingClientRect();
    if (getComputedStyle(s.querySelector(".carteles")).opacity !== "1") malas.push("etiquetas ocultas");
    if (cs.length !== p.textos.length || cs.some((c, i) => c.querySelector(".caja").textContent !== p.textos[i])) malas.push("etiquetas: " + cs.length + " de " + p.textos.length);
    const choca = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
    cs.forEach((c, i) => {
      const r = cajas[i], pt = c.getBoundingClientRect(), q = lug[i];
      if (Math.abs(pt.left - (L.left + q.x * L.width)) > 1.5 || Math.abs(pt.top - (L.top + q.y * L.height)) > 1.5) malas.push(p.textos[i] + ": punto fuera de su lugar");
      if (!(pt.left > E.left && pt.left < E.right && pt.top > E.top && pt.top < E.bottom)) malas.push(p.textos[i] + ": punto fuera de la imagen");
      if (!(r.left >= E.left && r.right <= E.right && r.top >= E.top && r.bottom <= E.bottom)) malas.push(p.textos[i] + ": se sale");
      if (choca(r, m)) malas.push(p.textos[i] + ": tapa la marca");
      if (c.dataset.libre !== "true") malas.push(p.textos[i] + ": sin lugar libre");
      const f = c.querySelector(".flecha").getBoundingClientRect(); if (!(f.height >= 12)) malas.push(p.textos[i] + ": sin flecha");
      for (let j = i + 1; j < cs.length; j++) if (choca(r, cajas[j])) malas.push(p.textos[i] + " tapa " + p.textos[j]);
    });
    return malas;
  })()`);
  const foto = async (nombre) => { await js("new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))"); const s = await cdp("Page.captureScreenshot", { format: "webp", quality: 82 }); writeFileSync(join(SALIDA, `${nombre}-${sufijo}.webp`), Buffer.from(s.result.data, "base64")); };

  // al llegar a la sección la imagen queda fija y manda la primera tarjeta
  await alInicio();
  const fallan = [], sinVideo = [];
  { const ok = await llega(P[0].id, 8000), malas = ok ? await revisar(0) : [await atorada()]; if (malas.length) fallan.push(P[0].id + " (" + malas.join("; ") + ")"); await foto(`1-viaje-${P[0].id}`); }
  // la parada vecina se prepara sola: su vista y el video del vuelo que sigue
  revisa(await (async () => { const t0 = Date.now(); while (Date.now() - t0 < 6000) { if (pedidos.some(([r]) => r.endsWith(`vuelos/${P[1].id}-ida-${ancho}.mp4`)) && pedidos.some(([r]) => r.includes(`img/${P[1].imagen}-`))) return true; await w(100); } return false; })(),
    `${n}: ya en el viaje, la página adelanta la vista y el vuelo de la parada que sigue`);
  // de la primera a la segunda con el ${"dedo o la rueda"}: deslizar de verdad
  const y0 = await js("scrollY");
  for (let i = 0; i < 40 && (await js(`document.querySelector("${S}").dataset.meta`)) !== P[1].id; i++) {
    // el dedo sube por la tarjeta, de abajo hacia la mitad de la pantalla (toques de verdad: la página se desliza sola)
    if (movil) await arrastra(Math.round(metrica.width / 2), Math.round(metrica.height * 0.86), Math.round(metrica.width / 2), Math.round(metrica.height * 0.6), 12);
    else await cdp("Input.dispatchMouseEvent", { type: "mouseWheel", x: 300, y: 400, deltaX: 0, deltaY: 120 });
    await js(QUIETA);
  }
  revisa((await js(`document.querySelector("${S}").dataset.meta`)) === P[1].id, `${n}: al deslizar con ${movil ? "el dedo" : "la rueda"} manda la tarjeta siguiente («${P[1].titulo}»); la página bajó ${Math.round(await js("scrollY") - y0)} px`);
  for (let k = 1; k < P.length; k++) {
    const antes = pedidos.length, v0 = await vuelos();
    await aTarjeta(k);
    const ok = await llega(P[k].id), malas = ok ? await revisar(k) : [await atorada()];
    if (malas.length) fallan.push(P[k].id + " (" + malas.join("; ") + ")");
    // el vuelo desde la parada anterior se vio completo, en el tamaño de esta pantalla (el archivo pudo pedirse antes, al prepararlo)
    const visto = await js(`(() => { const v = document.querySelector("${S} video"); return v.ended && v.currentTime > 2 && v.videoWidth === ${ancho} && v.src.endsWith("vuelos/${P[k].id}-ida-${ancho}.mp4") && document.querySelector("${S} .escenario").dataset.transicion === "video"; })()`);
    if (!visto || (await vuelos()) !== v0 + 1 || !pedidos.some(([r]) => r.endsWith(`vuelos/${P[k].id}-ida-${ancho}.mp4`))) sinVideo.push(P[k].id);
    void antes;
    if (sufijo === "360" || sufijo === "pc" || P[k].id === "templo") await foto(`1-viaje-${P[k].id}`);
  }
  revisa(fallan.length === 0, `${n}: las ${P.length} paradas se abren al deslizar: imagen fija a la vista, tarjeta marcada y etiquetas en su punto de la maqueta, sin taparse ni salirse` + (fallan.length ? ": " + fallan.join(" · ") : ""));
  revisa(sinVideo.length === 0, `${n}: entre paradas vecinas la cámara vuela (video de ${ancho} px visto completo)` + (sinVideo.length ? ": sin vuelo a " + sinVideo.join(", ") : ""));
  // de regreso: el mismo vuelo al revés
  { const u = P.length - 1, v0 = await vuelos(); await aTarjeta(u - 1);
    const ok = await llega(P[u - 1].id), malas = ok ? await revisar(u - 1) : ["no llega"];
    revisa(ok && malas.length === 0 && (await vuelos()) === v0 + 1 && await js(`document.querySelector("${S} video").src.endsWith("vuelos/${P[u].id}-vuelta-${ancho}.mp4")`), `${n}: al regresar una tarjeta la cámara vuela de vuelta` + (malas.length ? ": " + malas.join("; ") : "")); }
  // salto a una parada lejana: sin vuelo, la vista entra con disolvencia
  { const v0 = await vuelos(); await aTarjeta(2);
    const ok = await llega(P[2].id), malas = ok ? await revisar(2) : ["no llega"];
    revisa(ok && malas.length === 0 && (await vuelos()) === v0 && await js(`document.querySelector("${S} .escenario").dataset.transicion === "fundido"`), `${n}: al saltar a una parada lejana («${P[2].titulo}») la vista entra con disolvencia` + (malas.length ? ": " + malas.join("; ") : "")); }
  // tocar la tarjeta que sigue la trae a la línea y la cámara viaja
  { await js(QUIETA);
    const r = await js(`(() => { const li = document.querySelectorAll("${S} .paso-v")[3], t = li.querySelector(".paso").getBoundingClientRect(); return { x: t.left + 20, y: t.top + t.height / 2, visible: t.top > document.querySelector("${S} .viaje-fijo").getBoundingClientRect().bottom * ${movil ? 1 : 0} && t.bottom < innerHeight }; })()`);
    if (r.visible) { await toca(r.x, r.y); const ok = await llega(P[3].id), malas = ok ? await revisar(3) : ["no llega"]; revisa(ok && malas.length === 0, `${n}: al tocar la tarjeta siguiente, la cámara viaja a ella` + (malas.length ? ": " + malas.join("; ") : "")); }
    else { await aTarjeta(3); await llega(P[3].id); } }
  // con «reducir movimiento»: sin video
  await cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  { const v0 = await vuelos(); await aTarjeta(4);
    const ok = await llega(P[4].id), malas = ok ? await revisar(4) : ["no llega"];
    revisa(ok && malas.length === 0 && (await vuelos()) === v0, `${n}: con «reducir movimiento» la vista cambia sin video` + (malas.length ? ": " + malas.join("; ") : "")); }
  await cdp("Emulation.setEmulatedMedia", { features: [] });
  // el enlace de la tarjeta del templo lleva a la parte de las etapas
  revisa(await js(`(() => { const a = document.querySelector('${S} .paso-v[data-paso="templo"] .enlace'); return !!a && a.getAttribute("href") === "#crecio" && a.textContent === ${JSON.stringify(P.find((p) => p.id === "templo").enlace.texto)}; })()`), `${n}: la tarjeta del Templo Mayor enlaza a «${escena("crecio").titulo}»`);
}
// SOLO=360,pc corre nada más esos tamaños (para afinar; la suite completa va sin SOLO)
const SOLO = (process.env.SOLO || "").split(",").filter(Boolean);
for (const [nombre, ancho, alto, dpr, esMovil] of [["360", 360, 740, 3, true], ["390", 390, 844, 3, true], ["412", 412, 915, 3, true], ["pc", 1280, 800, 1, false]]) {
  if (SOLO.length && !SOLO.includes(nombre)) continue;
  console.log(`página · ${nombre === "pc" ? "PC 1280 (mouse)" : nombre + " px, DPR 3 (toques)"}`);
  movil = esMovil; sufijo = nombre; metrica = { width: ancho, height: alto, deviceScaleFactor: dpr, mobile: esMovil };
  const antes = pedidos.length, t0 = Date.now();
  await cdp("Emulation.setDeviceMetricsOverride", metrica);
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: esMovil });
  await cdp("Page.navigate", { url: "about:blank" }); await cdp("Page.navigate", { url: URL_ });
  revisa(await espera("document.documentElement.dataset.listo === '1' && document.fonts.status === 'loaded' && document.querySelector('#viaje img.vista').complete"), `carga y arma las ${C.escenas.length} partes (${Date.now() - t0} ms)`);
  if (esMovil) {
    const primeros = pedidos.slice(antes), peso = primeros.reduce((s, [, n]) => s + n, 0) / 1024;
    revisa(primeros.every(([r]) => !r.includes("-1920.webp") && !r.endsWith(".mp4") && !/lugar-|etapa-/.test(r)) && peso < 260, `al abrir en cel no baja imágenes de PC, videos, otras paradas ni etapas; primera carga ${peso.toFixed(0)} KB en ${primeros.length} archivos (tope 260)`);
  }
  revisa(await js("document.documentElement.scrollWidth <= innerWidth"), "sin desborde horizontal");
  revisa(await js(`document.querySelectorAll(".parada").length === ${C.escenas.length} && document.querySelector("h1").textContent === ${JSON.stringify(C.titulo)} && document.querySelector("#pregunta").textContent === ${JSON.stringify(C.pregunta)}`), `título, pregunta que guía y ${C.escenas.length} partes`);
  revisa(await js(`document.querySelector("#etiqueta-texto").textContent === ${JSON.stringify(C.etiqueta.texto)} && document.querySelectorAll(".marca").length === ${C.escenas.length} && [...document.querySelectorAll(".marca")].every((m) => m.textContent === "imagen provisional")`),
    "etiqueta «Recreación basada en… Imágenes provisionales de maqueta» y marca «imagen provisional» en las imágenes de maqueta de cada parte");
  await captura("0-portada", ".portada");

  // --- etiqueta a la vista en cada parada ---
  { const malas = [];
    for (const e of C.escenas) { await ir("#" + e.id + " .escenario"); if (!(await js(`(() => { const r = document.querySelector("#etiqueta").getBoundingClientRect(); return r.top >= 0 && r.bottom <= 80 && r.width === innerWidth && document.elementFromPoint(20, r.top + r.height / 2).closest("#etiqueta") !== null; })()`))) malas.push(e.id); }
    revisa(malas.length === 0, "la etiqueta sigue a la vista, arriba, en todas las partes" + (malas.length ? ": no en " + malas.join(", ") : "")); }

  // --- parte 1: el viaje ---
  await viaje(escena("viaje"), 1);

  // --- parte 2: el templo crece (línea de tiempo) ---
  {
    const e = escena("crecio"), n = C.escenas.indexOf(e) + 1, et = [...escena(e.de).etapas].reverse();
    await ir("#crecio");
    revisa(await espera(`document.querySelector("#crecio .escenario").dataset.cuadros === "listos" && [...document.querySelectorAll("#crecio .cuadro")].every((i) => i.naturalWidth > 0)`, 10000), `${n}: los 8 cuadros de las etapas cargan al acercarse`);
    revisa(await js(`document.querySelector("#crecio .escenario").dataset.etapa === "I" && document.querySelector("#crecio .tarjeta h3").textContent === "Etapa I · 1325-1375" && document.querySelectorAll("#crecio .hito").length === 8 && document.querySelector('#crecio .ir[aria-label="Etapa anterior"]').disabled`), `${n}: empieza en la etapa I, con 8 etapas en la línea de tiempo`);
    revisa(await js(`(() => { const q = document.querySelector("#crecio .linea"), l = q.getBoundingClientRect(); return q.scrollWidth <= q.clientWidth && l.left >= 0 && l.right <= innerWidth + 0.5 && [...document.querySelectorAll("#crecio .hito")].every((b) => { const r = b.getBoundingClientRect(); return r.width >= 40 && r.height >= 40; }); })()`), `${n}: las 8 etapas de la línea de tiempo caben en la pantalla sin deslizar y cada una mide 40 px o más`);
    await captura("3b-crecio-I", "#crecio");
    const malas = [];
    for (const [i, x] of et.entries()) {
      await aLaVista(`#crecio .hito[data-etapa="${x.id}"]`);
      const visible = await js(`(() => { const b = document.querySelector('#crecio .hito[data-etapa="${x.id}"]').getBoundingClientRect(); return b.left >= 0 && b.right <= innerWidth; })()`);
      if (!visible) { await js(`document.querySelector('#crecio .hito[data-etapa="${x.id}"]').scrollIntoView({ block: "nearest", inline: "center" })`); await js(QUIETA); }
      const b = await caja(`#crecio .hito[data-etapa="${x.id}"]`); await toca(b.x + b.w / 2, b.y + b.h / 2);
      const ok = await espera(`(() => { const s = document.querySelector("#crecio"), t = s.querySelector(".tarjeta"); return s.querySelector(".escenario").dataset.etapa === "${x.id}" && t.querySelector("h3").textContent === "Etapa ${x.id} · ${x.fecha}"
        && t.querySelector(".rasgo").textContent === ${JSON.stringify(x.medidas)} && t.querySelector(".dato").textContent === ${JSON.stringify(x.medidas === "sin medidas" ? e.esquema : x.texto)} && t.querySelectorAll(".fuente a").length === ${x.fuentes.length}
        && s.querySelectorAll(".cuadro.ver").length === ${i + 1} && s.querySelector('.hito[data-etapa="${x.id}"]').getAttribute("aria-pressed") === "true"; })()`, 3000);
      if (!ok) malas.push(x.id);
      if (["IVb", "VII"].includes(x.id)) { await espera(`[...document.querySelectorAll("#crecio .cuadro.ver")].every((c) => getComputedStyle(c).opacity === "1")`, 3000); await captura("3b-crecio-" + x.id, "#crecio"); }
    }
    revisa(malas.length === 0, `${n}: al tocar cada etapa (de la I a la VII) cambia la imagen y sale su fecha, si tiene medidas y su fuente` + (malas.length ? ": fallan " + malas.join(", ") : ""));
    revisa(await js(`document.querySelector('#crecio .ir[aria-label="Etapa siguiente"]').disabled`), `${n}: en la etapa VII ya no hay siguiente`);
    // «Ver crecer»: vuelve a la I y sube sola hasta la VII
    await aLaVista("#crecio .accion");
    { const b = await caja("#crecio .accion"); await toca(b.x + b.w / 2, b.y + b.h / 2); }
    const empezo = await espera(`document.querySelector("#crecio .escenario").dataset.crece === "1" && document.querySelector("#crecio .accion").textContent === ${JSON.stringify(e.pausa)} && ["I", "II"].includes(document.querySelector("#crecio .escenario").dataset.etapa)`, 3000);
    const llego = await espera(`document.querySelector("#crecio .escenario").dataset.etapa === "VII" && document.querySelector("#crecio .escenario").dataset.crece === "" && document.querySelector("#crecio .accion").textContent === ${JSON.stringify(e.boton)}`, 15000);
    revisa(empezo && llego, `${n}: «Ver crecer» recorre sola de la etapa I a la VII y se detiene`);
    { const b = await caja('#crecio .ir[aria-label="Etapa anterior"]'); await toca(b.x + b.w / 2, b.y + b.h / 2); }
    revisa(await espera(`document.querySelector("#crecio .escenario").dataset.etapa === "VI"`, 3000), `${n}: las flechas van de etapa en etapa`);
  }

  // --- parte 3: el corte ---
  {
    const e = escena("corte");
    await ir("#corte");
    revisa(await espera(`document.querySelector("#corte .escenario").dataset.mapa === "listo"`, 8000) && await js(`!document.querySelector("#corte .escenario").classList.contains("abierto")`), "3: empieza cerrado («Por fuera»)");
    revisa(await js(`document.querySelector("#corte .tarjeta h3").textContent === "Por fuera · 1519" && !/null|undefined/.test(document.querySelector("#pagina").textContent)`), "3: tarjeta «Por fuera · 1519»; en toda la página no asoma ningún «null»");
    revisa(await espera(`[...document.querySelectorAll("#corte img")].every((i) => i.complete && i.naturalWidth > 0)`, 6000), "3: la imagen del corte ya está cargada aunque empiece oculta");
    await captura("4-corte-cerrado", "#corte");
    const quieto = `getComputedStyle(document.querySelector("#corte .capa-corte")).clipPath`;
    const abierto = () => espera(`(() => { const c = ${quieto}; return /inset\\(0(px|%)?( 0(px|%)?)*\\)/.test(c); })()`, 4000);
    // con el dedo o el mouse hasta el fondo: la etapa I
    await desliza("#corte input[type=range]", 1);
    revisa(await espera(`document.querySelector("#corte .escenario").dataset.etapa === "I" && document.querySelector("#corte .tarjeta h3").textContent === "Etapa I · 1325-1375"`, 3000) && await abierto(),
      `3: el deslizador responde al ${esMovil ? "dedo" : "mouse"}: hasta el fondo abre el corte y llega a la etapa I`);
    await captura("4-corte-etapa-I", "#corte");
    await desliza("#corte input[type=range]", 0);
    revisa(await espera(`document.querySelector("#corte .escenario").dataset.etapa === "" && !document.querySelector("#corte .escenario").classList.contains("abierto")`, 3000), "3: de regreso se cierra");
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
    revisa(malas.length === 0, "3: las 8 etapas, una por una: fecha, si tiene medidas, lo que se sabe, su fuente y su contorno en la imagen" + (malas.length ? ": fallan " + malas.join(", ") : ""));
    revisa(await js(`document.querySelector('#corte .ir[aria-label="Etapa más antigua"]').disabled`), "3: en la etapa I ya no se puede ir más adentro");
  }

  // --- parte 4: antes y ahora ---
  {
    await ir("#hoy");
    await aLaVista("#hoy .escenario");
    await js(`Promise.all([...document.querySelectorAll("#hoy img")].map((i) => i.complete ? 1 : new Promise((r) => { i.onload = i.onerror = r; })))`);
    revisa(await js(`document.querySelector("#hoy .escenario").dataset.pos === "50" && [...document.querySelectorAll("#hoy img")].every((i) => i.naturalWidth > 0)`), "4: empieza a la mitad, con las dos imágenes cargadas");
    await captura("5-hoy", "#hoy");
    await aLaVista("#hoy .escenario");
    const r = await caja("#hoy .escenario");
    await arrastra(r.x + r.w * 0.5, r.y + r.h * 0.5, r.x + r.w * 0.2, r.y + r.h * 0.5 + 3);
    revisa(await espera(`Math.abs(+document.querySelector("#hoy .escenario").dataset.pos - 20) <= 2 && Math.abs(+document.querySelector("#hoy input").value - 20) <= 2`, 3000), `4: la raya sigue al ${esMovil ? "dedo" : "mouse"} sobre la imagen (a 20 %)`);
    await desliza("#hoy input[type=range]", 0.8);
    revisa(await espera(`Math.abs(+document.querySelector("#hoy .escenario").dataset.pos - 80) <= 4`, 3000), `4: y también con el deslizador de abajo (a 80 %)`);
    await captura("5-hoy-80", "#hoy");
    revisa(await js(`document.querySelectorAll("#hoy .hechos li").length === ${escena("hoy").datos.length} && [...document.querySelectorAll("#hoy .hechos li")].every((l) => l.querySelector(".fuente a")) && document.querySelector("#credito-foto").textContent.includes("CC BY-SA 2.0") && document.querySelectorAll("#credito-foto a").length === 2`),
      "4: cada dato con su fuente, y el crédito de la foto con su licencia");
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
