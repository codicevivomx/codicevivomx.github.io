// probar-amatl.mjs — Amatl (kit/cuaderno.js) y Tlamatini (crearTlamatini, kit/guiame.js) en su página de prueba, con toques
// reales a 360, 390 y 412 px (DPR 3) y en 16:9 (1920 × 1080). En la PC de Gato, con el semáforo:
//   CARRIL=E PUERTO=8005 node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-amatl" "node plantilla/modelos/kit-instrumentos/fuentes/probar-amatl.mjs [carpeta de capturas]"
import { createServer } from "node:http";
import { mkdirSync, readFile, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { abrirChrome } from "./chrome-temporal.mjs";

const PLANTILLA = join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), INTER = join(PLANTILLA, "interactivos");
const PUERTO = +(process.env.PUERTO || 8005), SALIDA = process.argv[2] || join(tmpdir(), "carril-E", "amatl");
mkdirSync(SALIDA, { recursive: true });
let n = 0; const mal = [];
const ok = (c, que, detalle = "") => { n++; if (!c) mal.push(que); console.log(`${c ? "ok   " : "FALLA"} ${que}${detalle !== "" ? ` · ${detalle}` : ""}`); };

// ---- 1 · el código: el cuaderno no usa red ni tiene dónde escribir datos personales; ni colores crema o café
{
  const src = readFileSync(join(INTER, "kit", "cuaderno.js"), "utf8").replace(/^\s*\/\/.*$/gm, "");
  ok(!/\bfetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|https?:/.test(src), "cuaderno.js no usa red");
  ok(!/<input|<textarea|contenteditable|prompt\(/i.test(src), "cuaderno.js no tiene campos para escribir");
  for (const f of ["cuaderno.css", "tlamatini.css", "por-que.css"]) {
    const css = readFileSync(join(INTER, "kit", f), "utf8").replace(/\/\*[\s\S]*?\*\//g, ""), color = /#[0-9a-f]{3,8}\b(?![^{;]*\{)|rgba?\([^)]*\)/gi, vars = css.match(/--[\w-]+:\s*[^;}]+/g) || [];
    ok(!color.test(css.replace(/--[\w-]+:\s*[^;}]+/g, "").replace(/#misterio/g, "")), `${f}: todos los colores están en variables`);
    const calidos = vars.filter((v) => !/peligro/.test(v)).filter((v) => { const h = v.match(/#([0-9a-f]{3,6})\b/i)?.[1]; if (!h) return false; const c = (h.length === 3 ? [...h].map((x) => x + x) : h.match(/../g)).map((x) => parseInt(x, 16)); return c[0] - c[2] > 6; });
    ok(calidos.length === 0, `${f}: sin crema ni café`, calidos.join());
  }
  for (const [f, doc] of [["guiame.js", "tlamatini-cambios.md"], ["cuaderno.js", "amatl-cambios.md"]]) {
    const v = readFileSync(join(INTER, "kit", f), "utf8").match(/export const VERSION = "([\d.]+)"/)?.[1];
    ok(!!v && readFileSync(join(PLANTILLA, "..", "docs", doc), "utf8").split("\n").find((l) => /^\| \d/.test(l))?.includes(`| ${v} |`), `${f}: su versión es la primera fila de docs/${doc}`, v);
  }
}

// ---- 2 · Chrome
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".woff2": "font/woff2" };
const srv = createServer((q, r) => readFile(join(PLANTILLA, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html")), (e, d) => {
  if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": MIME[extname(q.url.split("?")[0]) || ".html"] || "application/octet-stream" }); r.end(d); })).listen(PUERTO);
abrirChrome(["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`, "--hide-scrollbars", "about:blank"]);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 420000).unref();
const w = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 60 && !ws; i++) { try { const p = (await (await fetch(`http://127.0.0.1:${PUERTO + 1336}/json`)).json()).find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {} await w(250); }
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map(), consola = [];
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  if (m.method === "Runtime.exceptionThrown") consola.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") consola.push(m.params.args.map((a) => a.value ?? a.description).join(" ")); });
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const js = async (x) => { const r = (await cdp("Runtime.evaluate", { expression: x, awaitPromise: true, returnByValue: true })).result; if (r.exceptionDetails) throw new Error(`${x.slice(0, 90)} → ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}`); return r.result.value; };
const hasta = async (x, que = x) => { for (let i = 0; i < 100; i++) { if (await js(x)) return true; await w(50); } throw new Error(`no llegó: ${que}`); };
for (const d of ["Runtime", "Page", "Network"]) await cdp(`${d}.enable`);
const URL_ = `http://localhost:${PUERTO}/interactivos/amatl/`;
let tactil = true, ancho = 0;
async function pantalla(W, H, dpr, movil) { tactil = movil; ancho = W; await cdp("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: dpr, mobile: movil }); await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil }); }
async function abrir(q = "") { await cdp("Page.navigate", { url: "about:blank" }); await hasta(`location.href === "about:blank"`); await cdp("Page.navigate", { url: URL_ + q }); await hasta("!!window.__amatl", "la página carga"); }
async function limpio() { await cdp("Page.navigate", { url: "about:blank" }); await cdp("Storage.clearDataForOrigin", { origin: `http://localhost:${PUERTO}`, storageTypes: "all" }); }
const foto = async (nombre) => { await w(250); const f = await cdp("Page.captureScreenshot", { format: "webp", quality: 85 }); writeFileSync(join(SALIDA, `${nombre}.webp`), Buffer.from(f.result.data, "base64")); };
// toque de verdad en el centro del botón; antes se exige que esté dentro de la pantalla y sin nada encima
const punto = (sel, texto) => js(`(() => { const b = [...document.querySelectorAll(${JSON.stringify(sel)})].find((x) => x.getClientRects().length && ${texto ? `x.textContent.trim() === ${JSON.stringify(texto)}` : "true"});
  if (!b) return null; b.scrollIntoView({ block: "nearest" }); const r = b.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2, e = document.elementFromPoint(x, y); return { x, y, libre: !!e && b.contains(e) }; })()`);
async function dedo(tipo, x, y) {
  if (tactil) await cdp("Input.dispatchTouchEvent", { type: { baja: "touchStart", mueve: "touchMove", sube: "touchEnd" }[tipo], touchPoints: tipo === "sube" ? [] : [{ x, y }] });
  else await cdp("Input.dispatchMouseEvent", { type: { baja: "mousePressed", mueve: "mouseMoved", sube: "mouseReleased" }[tipo], x, y, button: "left", buttons: tipo === "sube" ? 0 : 1, clickCount: 1 });
}
async function tocar(sel, texto) {
  await hasta(`[...document.querySelectorAll(${JSON.stringify(sel)})].some((x) => x.getClientRects().length${texto ? ` && x.textContent.trim() === ${JSON.stringify(texto)}` : ""})`, `botón ${texto || sel}`);
  const p = await punto(sel, texto); if (!p.libre) throw new Error(`tapado o fuera de la pantalla: ${texto || sel}`);
  await dedo("baja", p.x, p.y); await dedo("sube", p.x, p.y); await w(60);
}
const paginas = () => js(`__amatl.C.paginas().then((ps) => ps.map((p) => ({ id: p.id, tipo: p.tipo, titulo: p.titulo, fecha: p.fecha, datos: p.datos, pieza: p.pieza, imagen: p.imagen ? (p.imagen.size || p.imagen.length) : 0 })))`);
const espera = (k) => hasta(`__amatl.C.paginas().then((ps) => ps.length === ${k})`, `${k} páginas`);
const paso = () => js(`document.getElementById("paso-texto").textContent`);
const tecla = async (key, code = key, vk = 27) => { for (const type of ["keyDown", "keyUp"]) await cdp("Input.dispatchKeyEvent", { type, key, code, windowsVirtualKeyCode: vk }); await w(60); };
// nada desbordado, cortado ni chico entre los controles visibles de `raiz`
const revisar = (raiz) => js(`(() => { const R = document.querySelector(${JSON.stringify(raiz)}), malos = [];
  for (const b of R.querySelectorAll("button, input")) { const r = b.getBoundingClientRect(); if (!r.width) continue; const t = b.textContent.trim().slice(0, 24);
    if (b.offsetHeight < 44) malos.push("chico " + t); if (r.left < -0.5 || r.right > ${ancho} + 0.5) malos.push("fuera " + t); if (b.scrollWidth > b.clientWidth + 1) malos.push("cortado " + t); }
  if (innerWidth !== ${ancho} || document.documentElement.scrollWidth > ${ancho}) malos.push("la página se desliza de lado"); return malos; })()`);

async function recorrido(nombre, W, H, dpr, movil, tono) {
  console.log(`\n${nombre} · ${tono}`);
  await pantalla(W, H, dpr, movil); await limpio(); await abrir();
  ok(await js(`document.getElementById("misterio")?.open && document.activeElement.value === "investigar"`), "el misterio sale al abrir, con el foco en «Investigar»");
  ok((await revisar("#misterio")).length === 0, "misterio: botones completos", (await revisar("#misterio")).join()); await foto(`${nombre}-1-misterio`);
  await tocar("#misterio button", "Investigar");
  ok(/Echa 100 mL/.test(await paso()), "«Investigar» abre Guíame en el primer paso");
  // todos los controles a la vista, sin deslizar, también con la tarjeta de Guíame abierta
  await tocar("#b-llenar"); await hasta(`/Qué crees que pase/.test(document.getElementById("paso-texto").textContent)`);
  const vistos = await js(`[...document.querySelectorAll(".am-pagina button")].filter((b) => { const r = b.getBoundingClientRect(); return r.width && !(r.top >= 0 && r.bottom <= innerHeight + 0.5 && b.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2))); }).map((b) => b.textContent)`);
  ok(vistos.length === 0, "todos los controles a la vista y sin nada encima", vistos.join());
  ok(await js(`document.getElementById("vista").clientHeight >= 120`), "los vasos se ven", await js(`document.getElementById("vista").clientHeight`));
  const m = await revisar(".am-pagina"); ok(m.length === 0, "controles de 44 px o más, sin cortes", m.join()); await foto(`${nombre}-2-predice`);
  // predicción equivocada a propósito, y la de número con coma
  await tocar("#paso-acciones button", "Habrá más agua");
  ok(/A qué altura/.test(await paso()), "la segunda predicción sale antes del experimento");
  await tocar("#paso-acciones input"); await cdp("Input.insertText", { text: "9,8" }); await tocar("#paso-acciones button", "Eso creo");
  ok(/Pasa toda el agua/.test(await paso()), "ya predicho, toca el experimento");
  await tocar("#b-verter"); await hasta(`/^Predijiste/.test(document.getElementById("paso-texto").textContent)`);
  const t1 = await paso(); ok(/Predijiste: Habrá más agua\. Pasó: Habrá la misma agua, más alta\. No era lo que esperabas/.test(t1), "compara: dice lo predicho, lo que pasó y por qué", t1);
  ok((await revisar("#pasos")).length === 0 && await js(`(() => { const p = document.getElementById("paso-texto"), r = p.getBoundingClientRect(); return p.scrollHeight <= p.clientHeight + 1 && r.top >= 0 && r.bottom <= innerHeight; })()`), "el texto de la comparación se lee completo"); await foto(`${nombre}-3-compara`);
  await tocar("#paso-acciones button", "Guardar en mi cuaderno"); await espera(2);
  await tocar("#paso-acciones button", "Guardado"); await w(150); ok((await paginas()).length === 2, "la comparación se guarda una sola vez");
  await tocar("#paso-acciones button", "Seguir");
  const t2 = await paso(); ok(/Predijiste: 9\.8 cm\. Pasó: 10 cm\. Tu idea se cumplió/.test(t2), "compara un número dentro de la tolerancia", t2);
  await tocar("#paso-acciones button", "Seguir"); ok(await js(`document.getElementById("paso-num").textContent === "¡Listo!"`), "Guíame termina");
  // Amatl. El tono lo dice la página, no el reloj del aparato (interfaz 1.0)
  if (tono === "oscuro") await js(`document.body.classList.add("ax"); document.body.dataset.tema = "oscuro"`);
  await tocar("#b-foto"); await espera(3); await tocar("#b-medir"); await espera(4);
  await tocar("#b-dibujar"); ok(/No escribas tu nombre/.test(await js(`document.querySelector(".cv-amatl-dibujo").innerText`)), "dibujo: avisa «No escribas tu nombre»");
  await tocar(".cv-amatl button", "Guardar"); ok(/en blanco/.test(await js(`document.querySelector(".cv-amatl-aviso").textContent`)), "una hoja en blanco no se guarda");
  const c = await js(`(() => { const r = document.querySelector(".cv-amatl canvas").getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, cabe: r.top >= 0 && r.bottom <= innerHeight && r.width > 200 }; })()`);
  ok(c.cabe, "la hoja de dibujo cabe completa", `${Math.round(c.w)} × ${Math.round(c.h)}`);
  const tinta = () => js(`(() => { const c = document.querySelector(".cv-amatl canvas"), d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] < 128) n++; return n; })()`);
  const trazo = async (y) => { await dedo("baja", c.x + c.w * 0.2, c.y + c.h * y); for (let i = 1; i <= 8; i++) { await w(16); await dedo("mueve", c.x + c.w * (0.2 + i * 0.07), c.y + c.h * y); } await dedo("sube", c.x + c.w * 0.76, c.y + c.h * y); };
  await trazo(0.3); const una = await tinta(); await trazo(0.6); const dos = await tinta(); await tocar(".cv-amatl button", "Deshacer"); let tras = dos; for (let i = 0; i < 40 && tras === dos; i++) { await w(50); tras = await tinta(); }
  ok(una > 100 && dos > una * 1.7 && Math.abs(tras - una) < una * 0.02, "el lápiz pinta donde va el dedo y «Deshacer», tocado de inmediato, quita el último trazo", `${una} → ${dos} → ${tras}`);
  ok((await revisar(".cv-amatl")).length === 0, "dibujo: controles completos", (await revisar(".cv-amatl")).join()); await foto(`${nombre}-4-dibujo`);
  await tocar(".cv-amatl button", "Guardar"); await espera(5);
  const ps = await paginas(); ok(["dibujo", "foto", "medicion", "hallazgo"].every((t) => ps.some((p) => p.tipo === t)) && ps.filter((p) => p.tipo !== "medicion").every((p) => p.imagen > 500), "guarda dibujo, foto, medición y hallazgo");
  await hasta(`document.querySelectorAll(".cv-amatl-cuerpo .cv-amatl-pagina").length === 5`);
  const mc = await revisar(".cv-amatl"); ok(mc.length === 0, "cuaderno: nada cortado ni chico", mc.join());
  ok(await js(`document.querySelectorAll(".cv-amatl-coleccion [data-hallado]").length === 1 && /antes de echar agua/.test(document.querySelector(".cv-amatl-coleccion li:not([data-hallado])").textContent)`), "colección: lo encontrado y la pista de lo que falta"); await foto(`${nombre}-5-cuaderno`);
  // contraste de lo que se lee (4.5 a 1)
  const bajos = await js(`(() => { const n = (c) => c.match(/[\\d.]+/g).map(Number), L = (c) => { const [r, g, b] = n(c).map((v) => (v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }, malos = [];
    for (const e of document.querySelectorAll(".cv-amatl :is(h2, h3, h4, small, p, dt, dd, li, button)")) { if (!e.getClientRects().length || !e.textContent.trim()) continue; let f = e; while (n(getComputedStyle(f).backgroundColor)[3] === 0) f = f.parentElement;
      const [a, b] = [L(getComputedStyle(e).color), L(getComputedStyle(f).backgroundColor)].sort((x, y) => y - x), k = (a + 0.05) / (b + 0.05); if (k < 4.5) malos.push(e.tagName + " " + e.textContent.trim().slice(0, 16) + " " + k.toFixed(1)); } return malos; })()`);
  ok(bajos.length === 0, "cuaderno: todo el texto se lee (contraste de 4.5 o más)", bajos.join());
  // borrar pide dos toques, y tocar otra cosa cancela
  await tocar(".cv-amatl-pagina button", "Borrar"); ok((await paginas()).length === 5, "un solo toque no borra");
  await tocar(".cv-amatl h2"); ok(await js(`![...document.querySelectorAll(".cv-amatl-pagina button")].some((b) => /otra vez/.test(b.textContent))`), "tocar otra cosa cancela el borrado");
  await tocar(".cv-amatl-pagina button", "Borrar"); await tocar(".cv-amatl-pagina button", "¿Borrar? Toca otra vez"); await espera(4);
  // terminar clase
  await tocar(".cv-amatl footer button", "Terminar clase"); await foto(`${nombre}-6-terminar`);
  ok((await revisar(".cv-amatl")).length === 0 && await js(`/imprímelo/.test(document.querySelector(".cv-amatl-fin").innerText)`), "«Terminar clase» ofrece imprimir antes de borrar");
  await tocar(".cv-amatl-fin button", "Dejar limpio"); ok((await paginas()).length === 4, "«Dejar limpio» pide confirmación");
  await tocar(".cv-amatl-fin button", "Sí, borrar todo el cuaderno"); await espera(0);
  await abrir("?captura=1"); ok((await paginas()).length === 0 && !(await js(`!!document.getElementById("misterio")`)), "tras recargar sigue limpio (y con ?captura= no sale el misterio)");
}

try {
  await recorrido("360", 360, 640, 3, true, "claro"); await recorrido("390", 390, 844, 3, true, "oscuro"); await recorrido("412", 412, 915, 3, true, "oscuro"); await recorrido("pc", 1366, 768, 1, false, "claro"); await recorrido("16x9", 1920, 1080, 1, false, "claro");

  console.log("\nlo guardado en cv-cuaderno");
  await pantalla(390, 844, 3, true); await limpio(); await abrir("?captura=1");
  const PX = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
  const viejas = Array.from({ length: 12 }, (_, i) => ({ pieza: "sub-celula-vegetal", titulo: "Célula de cebolla", fecha: 1766300000000 + i, dibujo: PX, partes: ["núcleo"], plasmolisis: true, recuperada: false, ahora: 80, minimo: 62, gotas: 5 }));
  const crudo = JSON.stringify([null, ...viejas]);
  await js(`localStorage.setItem("cv-cuaderno", ${JSON.stringify(crudo)})`); await abrir("?captura=1");
  let ps = await paginas();
  ok(ps.length === 12 && ps[0].fecha === 1766300000011 && ps[0].datos.some(([k, v]) => k === "Mínimo" && v === "62 %"), "las 12 páginas de la célula aparecen con sus datos");
  ok(await js(`localStorage.getItem("cv-cuaderno")`) === crudo, "cv-cuaderno queda intacto");
  await js(`(() => { const l = JSON.parse(localStorage.getItem("cv-cuaderno")).filter(Boolean); l.push({ ...l[0], fecha: 1766300000099 }); localStorage.setItem("cv-cuaderno", JSON.stringify(l.slice(-12))); })()`);     // lo que hace la célula al guardar
  ps = await paginas(); ok(ps.length === 13, "aunque la célula recorte su lista a 12, aquí no se pierde ninguna", ps.length);
  await js(`document.querySelector(".cv-amatl-boton").click()`); await hasta(`document.querySelectorAll(".cv-amatl-pagina").length === 13`);
  await js(`(() => { const b = document.querySelector(".cv-amatl-pagina button"); b.click(); b.click(); })()`); await espera(12);
  await abrir("?captura=1"); ok((await paginas()).length === 12 && await js(`JSON.parse(localStorage.getItem("cv-cuaderno")).length === 11`), "una página vieja borrada no regresa al recargar");
  ok(await js(`(async () => { const p = Storage.prototype.setItem; await __amatl.C.abrir(); Storage.prototype.setItem = () => { throw new DOMException("lleno", "QuotaExceededError"); };
    const b = document.querySelector(".cv-amatl-pagina button"); b.click(); b.click(); await new Promise((r) => setTimeout(r, 300)); Storage.prototype.setItem = p; const t = document.querySelector(".cv-amatl-aviso").textContent; document.querySelector(".cv-amatl").close(); return /No se pudo hacer/.test(t); })()`)
    && (await paginas()).length === 12, "si no se puede borrar una página vieja lo dice, y la página sigue completa");
  for (const x of ["{roto", "{}", "7", "null"]) { await js(`localStorage.setItem("cv-cuaderno", ${JSON.stringify(x)})`); ok((await paginas()).length === 12 && await js(`localStorage.getItem("cv-cuaderno")`) === x, `cv-cuaderno dañado (${x}) no truena ni se toca`); }
  await limpio(); await abrir("?captura=1"); await js(`localStorage.setItem("cv-cuaderno", ${JSON.stringify(JSON.stringify([{ pieza: "sub-paramecio", titulo: "Paramecio", fecha: 1766300000200, dibujo: PX, partes: ["macronúcleo"], latidos: { charco: 6, diluida: null, sal: 3 }, comidas: 0, seguido: true, gotas: 2 }]))})`); await abrir("?captura=1");
  ps = await paginas();
  { const dt = ps[0]?.datos || [], lat = dt.filter(([k]) => k.startsWith("Latidos"));
    ok(ps.length === 1 && lat.length === 2 && lat[0][1] === "6" && lat[1][0].includes("con sal") && lat[1][1] === "3" && dt.some(([k, v]) => k.startsWith("Vacuolas") && v === "0"), "la página del paramecio conserva sus latidos contados y sus vacuolas", dt); }

  console.log("\ncasos difíciles");
  await limpio(); await abrir("?captura=1");
  await js(`Promise.all([1, 2].map(() => __amatl.C.hallazgo("vaso_vacio"))).then(() => __amatl.C.hallazgo("vaso_vacio"))`);
  const f1 = (await paginas()); await w(20); await js(`__amatl.C.hallazgo("vaso_vacio")`); const f2 = await paginas();
  ok(f1.length === 1 && f2[0].fecha === f1[0].fecha, "un hallazgo repetido no se duplica ni cambia su fecha");
  // un lienzo 3D se borra en cuanto el navegador lo pinta: se pide el hallazgo en el mismo cuadro y la foto trae su color
  const rojo = await js(`new Promise((ok) => requestAnimationFrame(async () => { const c = document.createElement("canvas"); c.width = c.height = 64; document.body.append(c); const g = c.getContext("webgl"); g.clearColor(1, 0, 0, 1); g.clear(g.COLOR_BUFFER_BIT);
    const p = await __amatl.C.hallazgo("misma_agua", { imagen: c }), b = await createImageBitmap(p.imagen), d = document.createElement("canvas").getContext("2d"); d.drawImage(b, 0, 0); c.remove(); ok([...d.getImageData(20, 20, 1, 1).data]); }))`);
  ok(rojo[0] > 200 && rojo[1] < 60, "el hallazgo de un lienzo 3D guarda lo que se veía, no una hoja en blanco", rojo);
  // 1.4.0: con «centro», la foto de un lienzo ancho queda cuadrada alrededor de lo que se mira y sin salirse; sin él, completa. Se borran: no cambian la cuenta de abajo
  const cuadros = await js(`(async () => { const c = document.createElement("canvas"); c.width = 800; c.height = 400; const g = c.getContext("2d"); g.fillStyle = "#00f"; g.fillRect(0, 0, 800, 400); g.fillStyle = "#f00"; g.fillRect(600, 100, 200, 200); const r = [];
    for (const x of [{}, { centro: [0.875, 0.5], lado: 0.5 }, { centro: [1, 0.5] }]) { const p = await __amatl.C.guardar({ tipo: "foto", titulo: "recorte", imagen: c, ...x }), b = await createImageBitmap(p.imagen), d = Object.assign(document.createElement("canvas"), { width: b.width, height: b.height }).getContext("2d"); d.drawImage(b, 0, 0); r.push([b.width, b.height, d.getImageData(5, b.height / 2, 1, 1).data[0]]); }
    await new Promise((ok) => { const q = indexedDB.open("cv-amatl"); q.onsuccess = () => { const s = q.result.objectStoreNames[0], o = q.result.transaction(s, "readwrite").objectStore(s), k = o.openCursor(); k.onsuccess = () => { const u = k.result; if (!u) { q.result.close(); ok(1); return; } if (u.value.titulo === "recorte") u.delete(); u.continue(); }; }; }); return r; })()`);
  ok(cuadros[0].join().startsWith("800,400,") && cuadros[1].join().startsWith("200,200,") && cuadros[1][2] > 200 && cuadros[2].join().startsWith("400,400,") && cuadros[2][2] < 60, "«centro» recorta la foto en cuadro alrededor de lo que se mira", cuadros);
  await js(`__amatl.C.guardar({ tipo: "medicion", titulo: "<img src=x onerror=window.__xss=1>", datos: [["<b>a</b>", "<i>b</i>"]] }).then(() => __amatl.C.abrir())`); await w(200);
  ok(!(await js(`window.__xss || document.querySelector(".cv-amatl-pagina b, .cv-amatl-pagina i")`)), "los textos entran como texto, no como HTML");
  ok(await js(`__amatl.C.guardar({ tipo: "foto", titulo: "x", imagen: Object.assign(document.createElement("canvas"), { width: 0 }) }).then((r) => r === null && /No se pudo guardar/.test(document.getElementById("estado").textContent))`), "una imagen vacía avisa y no truena");
  ok(await js(`(async () => { const p = IDBObjectStore.prototype.put; IDBObjectStore.prototype.put = () => { throw new DOMException("lleno", "QuotaExceededError"); }; const r = await __amatl.C.guardar({ tipo: "medicion", titulo: "x" }); IDBObjectStore.prototype.put = p; return r === null && /está lleno/.test(document.getElementById("estado").textContent); })()`), "sin espacio: lo dice y no se pierde lo demás", (await paginas()).length);
  await cdp("Network.emulateNetworkConditions", { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
  ok(await js(`__amatl.C.guardar({ tipo: "foto", titulo: "Sin internet", imagen: document.getElementById("vista") }).then((r) => !!r)`) && (await paginas()).some((p) => p.titulo === "Sin internet"), "sin internet guarda y lee");
  await cdp("Network.emulateNetworkConditions", { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  // imprimir: 30 páginas en papel, sin la pantalla de la pieza
  await js(`(async () => { for (let i = 0; i < 26; i++) await __amatl.C.guardar({ tipo: "foto", titulo: "Foto " + i, imagen: document.getElementById("vista") }); window.print = () => { window.__impreso = 1; }; await __amatl.C.imprimir(); })()`);
  await cdp("Emulation.setEmulatedMedia", { media: "print" });
  ok(await js(`window.__impreso === 1 && document.querySelectorAll(".cv-amatl-hoja .cv-amatl-pagina").length === 30 && !document.querySelector(".cv-amatl-hoja button") && [...document.body.children].every((e) => e.matches(".cv-amatl-hoja") === (getComputedStyle(e).display !== "none") || e.tagName === "SCRIPT")`), "al imprimir solo sale el cuaderno, sin botones");
  await cdp("Emulation.setEmulatedMedia", { media: "" });
  const pdf = Buffer.from((await cdp("Page.printToPDF", { paperWidth: 8.5, paperHeight: 11 })).result.data, "base64"); writeFileSync(join(SALIDA, "impreso.pdf"), pdf);
  const hojas = (pdf.toString("latin1").match(/\/Type\s*\/Page\b/g) || []).length; ok(hojas >= 7 && hojas <= 12, "30 páginas del cuaderno ocupan varias hojas (ninguna cortada en la primera)", `${hojas} hojas`);
  await js(`dispatchEvent(new Event("afterprint"))`); ok(await js(`!document.querySelector(".cv-amatl-hoja") && !document.documentElement.dataset.cvImprime`), "después de imprimir la página queda como estaba");
  await js(`__amatl.C.imprimir().then(() => __amatl.C.abrir()).then(() => document.querySelector(".cv-amatl").close())`); await w(100);
  ok(await js(`!document.querySelector(".cv-amatl-hoja") && !document.documentElement.dataset.cvImprime`), "si el cel no avisa que terminó de imprimir, cerrar el cuaderno quita la hoja");
  ok(await js(`(async () => { let n = 0; navigator.storage.persist = () => { n++; return Promise.resolve(true); }; const g = () => __amatl.C.guardar({ tipo: "medicion", titulo: "x" });
    await g(); const chrome = n; Object.defineProperty(navigator, "userAgent", { value: "Mozilla/5.0 (Android 14; Mobile; rv:130.0) Gecko/130.0 Firefox/130.0", configurable: true }); await g(); return chrome === 1 && n === 1; })()`), "en Firefox no pide permiso para guardar; en los demás sí asegura el almacén");
  // un solo tropiezo al abrir el almacén no manda el cuaderno a memoria
  await limpio(); const s1 = (await cdp("Page.addScriptToEvaluateOnNewDocument", { source: `{ const o = IDBFactory.prototype.open; let n = 0; IDBFactory.prototype.open = function (...a) { if (!n++) throw new DOMException("tropiezo", "UnknownError"); return o.apply(this, a); }; }` })).result.identifier;
  await abrir("?captura=1"); await tocar("#b-medir"); await espera(1); const dijo = await js(`document.getElementById("estado").textContent`);
  await cdp("Page.removeScriptToEvaluateOnNewDocument", { identifier: s1 }); await abrir("?captura=1");
  ok(/^Guardado/.test(dijo) && (await paginas()).length === 1, "si el almacén falla una sola vez, se reintenta y la página queda guardada", dijo);
  // sin almacén (navegador privado)
  const s = (await cdp("Page.addScriptToEvaluateOnNewDocument", { source: `IDBFactory.prototype.open = () => { throw new DOMException("bloqueado", "SecurityError"); };` })).result.identifier;
  await abrir("?captura=1"); await tocar("#b-medir");
  ok((await paginas()).length === 1 && /no deja guardar/.test(await js(`document.getElementById("estado").textContent`)), "sin IndexedDB funciona en memoria y lo avisa");
  await cdp("Page.removeScriptToEvaluateOnNewDocument", { identifier: s });

  console.log("\nTlamatini: datos y orden");
  await limpio(); await abrir(); await tecla("Escape");
  ok(await js(`!document.getElementById("misterio") && document.getElementById("pasos").hidden`), "Esc cierra el misterio y deja explorar");
  const r = await js(`(async () => { const { crearTlamatini, crearGuiame } = await import("../kit/guiame.js"); const base = [{ id: "a", titulo: "A", texto: "a", hecho: (s) => s.a }, { id: "b", titulo: "B", texto: "b", hecho: (s) => s.b }];
    const sin = crearTlamatini(undefined).conPasos(base), T = crearTlamatini({ predicciones: [
      { id: "ok", antes_de: "a", compara_tras: "b", pregunta: "?", opciones: [{ texto: "Sí", si: "x == 1" }, { texto: "No", si: "x == 2" }] }, { id: "lejos", antes_de: "zzz", pregunta: "?", resultado: "x" },
      { id: "alreves", antes_de: "b", compara_tras: "a", pregunta: "?", resultado: "x" }, { id: "rara", antes_de: "a", pregunta: "?", resultado: "cosa rara y" }, { id: "vacia", antes_de: "a", pregunta: "?", opciones: [] }] });
    const D = crearTlamatini({ predicciones: [1, 2].map((n) => ({ id: "d" + n, antes_de: "a", pregunta: "?", resultado: "x" })) }).conPasos(base), GD = crearGuiame({ pasos: D, sesion: null, listo: "" });
    GD.llenarLista(); GD.reiniciar(true); GD.evaluar({ a: false, x: 5 }); D[0].responder("d1", 5); D[1].responder("d2", 5); GD.evaluar({ a: true, x: 5 }); GD.evaluar({ a: true, x: 9 }); const juntas = D[3].texto() + D[4].texto();
    const P = T.conPasos(base), G = crearGuiame({ pasos: P, sesion: null, listo: "" }); G.llenarLista(); G.reiniciar(true);
    G.evaluar({ a: false, b: false, x: 0 }); const enPredice = G.G.paso; P[0].responder("ok", "Sí"); G.evaluar({ a: true, b: true, x: 0 }); const nada = P[3].texto(), esp = G.G.paso;
    G.evaluar({ a: true, b: true, x: 1 }); const fija = P[3].texto() === nada; G.reiniciar(true); G.evaluar({ a: false, b: false, x: 0 }); const olvida = G.G.paso; G.reiniciar(true); G.evaluar({ a: true, b: true, x: 1 });
    return { juntas, igual: sin.length === 2 && sin.every((p, i) => p === base[i]), ids: P.map((p) => p.id).join(), sin: T.sinEntender.length, faltan: T.faltan.length, enPredice, esp, nada, fija, olvida, salta: G.G.paso }; })()`);
  ok(r.igual, "sin «tlamatini», los pasos son exactamente los mismos objetos");
  ok(r.ids === "predice_ok,a,b,compara_ok" && r.sin === 1 && r.faltan === 2, "una predicción mal escrita no sale y queda anotada", JSON.stringify([r.ids, r.sin, r.faltan]));
  ok(r.enPredice === 0 && r.esp === 3 && /no se alcanzó a ver/.test(r.nada) && r.fija, "si no pasó ninguna opción lo dice, y el resultado no cambia después", r.nada);
  ok((r.juntas.match(/Pasó: 5\./g) || []).length === 2, "dos predicciones del mismo paso miran el mismo momento, aunque el mundo siga cambiando", r.juntas);
  ok(r.olvida === 0, "al reiniciar se vuelve a predecir"); ok(r.salta === 4, "si el experimento ya se vio, no pide adivinarlo");
  console.log("\nTlamatini: recordar y leer el resultado");
  await limpio(); await abrir("?captura=1"); await tocar("#b-guia"); await tocar("#b-llenar"); await tocar("#paso-acciones button", "Habrá más agua");
  ok(await js(`__amatl.T.prediccion("cantidad") === "Habrá más agua" && __amatl.T.resultado("cantidad") === null`), "antes de comparar hay predicción y no hay resultado");
  await abrir("?captura=1"); ok(await js(`__amatl.T.prediccion("cantidad")`) === "Habrá más agua", "al recargar recuerda lo que predijo");
  await tocar("#b-guia"); await tocar("#b-llenar"); await hasta(`/A qué altura/.test(document.getElementById("paso-texto").textContent)`); ok(true, "Guíame no vuelve a preguntar lo ya contestado");
  await tocar("#paso-acciones input"); await cdp("Input.insertText", { text: "7" }); await tocar("#paso-acciones button", "Eso creo"); await tocar("#b-verter"); await hasta(`!!__amatl.T.resultado("altura")`);
  const leido = () => js(`["cantidad", "altura"].map((k) => __amatl.T.resultado(k))`), r1 = await leido();
  ok(r1[0].paso === "Habrá la misma agua, más alta" && !r1[0].coincide && r1[1].predijiste === "7 cm" && /Te faltaron 3 cm/.test(r1[1].texto) && (await paginas()).every((p) => p.tipo === "hallazgo"), "el resultado se lee sin guardarlo en el cuaderno", r1[1].texto);
  await abrir("?captura=1"); ok(JSON.stringify(await leido()) === JSON.stringify(r1), "al recargar, el resultado es el mismo");
  await js(`(() => { const k = "cv-tlamatini:amatl", g = JSON.parse(localStorage.getItem(k)); g.cantidad.dicho = "una opción que ya no existe"; g.altura.dicho = "x"; localStorage.setItem(k, JSON.stringify(g)); })()`); await abrir("?captura=1");
  ok(await js(`__amatl.T.prediccion("cantidad") === null && __amatl.T.prediccion("altura") === null`), "si los datos de la pieza cambiaron, lo viejo no se usa");
  await js(`localStorage.setItem("cv-tlamatini:amatl", "{roto")`); await abrir("?captura=1"); ok(await js(`__amatl.T.prediccion("altura") === null`), "un recuerdo dañado no truena");
  await tocar("#b-guia"); await tocar("#b-llenar"); await tocar("#paso-acciones button", "Habrá menos agua"); await js(`localStorage.setItem("cv-tlamatini:otra", '{"x":{"dicho":1}}'); __amatl.C.abrir()`);
  await tocar(".cv-amatl footer button", "Terminar clase"); await tocar(".cv-amatl-fin button", "Dejar limpio"); await tocar(".cv-amatl-fin button", "Sí, borrar todo el cuaderno"); await w(200);
  ok(await js(`__amatl.T.prediccion("cantidad") === null && !Object.keys(localStorage).some((k) => k.startsWith("cv-tlamatini"))`), "«Terminar clase» también borra lo que predijo, en todas las piezas");
  const m0 = await js(`(async () => { const { crearTlamatini } = await import("../kit/guiame.js"); const T = crearTlamatini({ predicciones: [{ id: "q", antes_de: "a", pregunta: "?", resultado: "x" }] }); const [pre, , com] = T.conPasos([{ id: "a", hecho: () => false }]); pre.responder(null, 4); com.hecho({ x: 4 }); const r = T.resultado("q"), k = Object.keys(localStorage).filter((x) => x.startsWith("cv-tlamatini")).length; pre.reiniciar(); return [r.coincide, r.paso, k, T.prediccion("q")]; })()`);
  ok(JSON.stringify(m0) === JSON.stringify([true, "4", 0, null]), "sin «recordar» no guarda nada, y sirve con pasos propios", JSON.stringify(m0));
  ok(await js(`__amatl.C.faltan.length === 0 && import("../kit/cuaderno.js").then((k) => k.crearCuaderno({ datos: { id: "z", coleccion: [{ id: "a", nombre: "A", pista: "p" }, { id: "a", nombre: "B" }] } }).faltan.length === 2)`), "la colección se lee del archivo de la pieza y dice lo mal escrito");

  // predicciones que se repiten, fuera de Guíame, y la página «Clasificación»: puestas solo por esta prueba, con el patio de Vacunas como ejemplo
  for (const [W, H, movil] of [[360, 640, true], [390, 844, true], [1366, 768, false]]) {
    console.log(`\nTlamatini: predecir otra vez · ${W}`); await pantalla(W, H, movil ? 3 : 1, movil); await limpio(); await abrir("?captura=1");
    await js(`(async () => { const { crearTlamatini } = await import("../kit/guiame.js"), en = document.createElement("fieldset"); en.id = "repite"; en.style.minWidth = "0"; document.querySelector(".am-lado").replaceChildren(en);
      const d = { predicciones: [{ id: "nadie", antes_de: "soltar", pregunta: "Con nadie vacunado: ¿cuántos se enfermarán?", porque: "Cada enfermo contagia a varios.", opciones: [{ texto: "Pocos", si: "pct <= 20" }, { texto: "Como la mitad", si: "pct > 20 y pct <= 65" }, { texto: "Casi todos", si: "pct > 65" }] },
        { id: "brote", repetible: true, como: "nadie", pregunta: "Con esta vacunación: ¿cuántos del patio se enfermarán?" }, { id: "alto", repetible: true, pregunta: "¿A qué altura llega?", resultado: "h", unidad: "cm", tolerancia: 0.5 }, { id: "huerfana", repetible: true, como: "nada", pregunta: "?" }] };
      const T = crearTlamatini(d, { recordar: "prueba", cambio: () => { __r.cambios++; }, alGuardar: (r) => __amatl.C.guardar({ tipo: "medicion", titulo: r.pregunta, datos: [["Predijiste", r.predijiste], ["Pasó", r.paso]] }) });
      window.__r = { T, en, d, crearTlamatini, cambios: 0 }; __r.V = T.repetir("brote", { en }); })()`);
    ok(await js(`__r.V.mirar({ pct: 3 }) === null && __r.V.prediccion() === null`), "sin haber predicho no compara nada");
    await tocar("#repite button", "Pocos"); await tocar("#repite button", "Casi todos");
    ok(await js(`__r.V.prediccion() === "Casi todos" && __r.cambios === 2 && [...document.querySelectorAll('#repite [aria-pressed="true"]')].map((b) => b.textContent).join() === "Casi todos" && /Tu predicción: Casi todos/.test(document.getElementById("repite").innerText)`), "se elige, se ve marcada y se puede cambiar antes de empezar"); await foto(`repite-${W}-1`);
    await js(`__r.en.disabled = true`); ok(await js(`document.querySelector("#repite button").matches(":disabled")`), "mientras corre el experimento, el <fieldset> no deja cambiarla"); await js(`__r.en.disabled = false`);
    const v1 = await js(`__r.V.mirar({ pct: 80 })`), v1b = await js(`__r.V.mirar({ pct: 5 })`);
    ok(v1.coincide && v1.paso === "Casi todos" && v1b === null && /Tu idea se cumplió/.test(v1.texto) && !/contagia a varios/.test(v1.texto), "al terminar compara una sola vez, sin el porqué del otro caso", v1.texto);
    const mr = await revisar("#repite"); ok(mr.length === 0, "botones completos", mr.join()); await foto(`repite-${W}-2`);
    await tocar("#repite button", "Guardar en mi cuaderno"); await hasta(`/Guardado/.test(document.getElementById("repite").innerText)`); ok((await paginas()).length === 1, "esa vuelta se guarda en el cuaderno");
    await tocar("#repite button", "Predecir otra vez"); ok(await js(`__r.V.prediccion() === null && document.activeElement.textContent === "Pocos" && __r.T.resultado("brote") === null`), "«Predecir otra vez» pregunta de nuevo, con el foco en la primera opción");
    await tocar("#repite button", "Pocos"); const v2 = await js(`__r.V.mirar({ pct: 40 })`); ok(!v2.coincide && v2.predijiste === "Pocos" && v2.paso === "Como la mitad", "la segunda vuelta compara lo suyo", v2.texto);
    if (W !== 390) continue;
    ok(await js(`__r.T.resultado("brote").paso === "Como la mitad" && __r.crearTlamatini(__r.d, { recordar: "prueba" }).repetir("brote", { en: document.createElement("div") }).mirar({ pct: 1 }) === null`), "con «recordar», la última vuelta sigue al recargar");
    ok(await js(`(() => { const n = document.querySelectorAll(".cv-predice").length, V = __r.T.repetir("brote", { en: __r.en }); return V === __r.V && document.querySelectorAll(".cv-predice").length === n; })()`), "pedirla dos veces no la duplica");
    await js(`__r.V.otra(); __r.N = __r.T.repetir("alto", { en: __r.en })`); await tocar("#repite input"); await cdp("Input.insertText", { text: "7" }); await tocar("#repite button", "Eso creo");
    const v3 = await js(`__r.N.mirar({ h: 10 })`); ok(v3.predijiste === "7 cm" && /Te faltaron 3 cm/.test(v3.texto), "también con un número", v3.texto);
    ok(await js(`(() => { const base = [{ id: "soltar", hecho: () => false }], T = __r.crearTlamatini(__r.d), ids = T.conPasos(base).map((p) => p.id).join(); T.repetir("huerfana", { en: document.createElement("div") }); let truena = 0; try { T.repetir("nadie", { en: __r.en }); } catch { truena = 1; } return ids === "predice_nadie,soltar,compara_nadie" && T.faltan.length === 1 && truena === 1; })()`), "las repetibles no entran a Guíame; lo mal escrito queda anotado");
    await js(`dispatchEvent(new Event("cv-amatl-vacio"))`); ok(await js(`__r.T.prediccion("alto") === null && !/Predijiste/.test(document.getElementById("repite").innerText)`), "«Terminar clase» también la borra de la pantalla");
  }
  console.log("\nAmatl: página «Clasificación»");
  await pantalla(360, 640, 3, true); await limpio(); await abrir("?captura=1");
  await js(`__amatl.C.guardar({ tipo: "clasificacion", titulo: "Así clasifiqué a 6 seres vivos", imagen: document.getElementById("vista"), alt: "Mis grupos", datos: [["Grupo 1", "Nopal, Helecho, Euglena (no cumple)"], ["Lo decidí por (grupo 1)", "cómo se nutre: hace su alimento con luz; cómo se reproduce: de las dos formas"], ["Grupo 2", "Levadura, Moho"], ["Lo decidí por (grupo 2)", "cómo se nutre: absorbe"], ["Sin grupo todavía", "1"]] }).then(() => __amatl.C.abrir())`); await w(300);
  const pc = await paginas(), mcl = await revisar(".cv-amatl"); ok(pc[0].tipo === "clasificacion" && /^Clasificación · /.test(await js(`document.querySelector(".cv-amatl-pie").textContent`)) && mcl.length === 0, "se guarda, dice «Clasificación» y nada queda cortado", mcl.join());
  await js(`document.querySelector(".cv-amatl-pagina").scrollIntoView()`); await foto("clasificacion-360");

  // la tarjeta del misterio sin demo.css, en una página que se desplaza: la unidad de B, con la hoja puesta solo por esta prueba
  for (const [W, H, movil] of [[360, 640, true], [390, 844, true], [1920, 1080, false]]) {
    await pantalla(W, H, movil ? 3 : 1, movil); await limpio(); await cdp("Page.navigate", { url: URL_.replace("amatl/", "unidad-lo-vivo-de-cerca/") }); await hasta("!!window.__unidad", "la unidad carga");
    const alto = await js("document.documentElement.scrollHeight");
    await js(`new Promise((ok) => { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "../kit/tlamatini.css"; l.onload = () => ok(1); document.head.append(l); })`);
    const marco = await js(`(() => { const p = document.querySelector("#misterio .kit-bienvenida-panel"), r = p.getBoundingClientRect(), s = getComputedStyle(p); return { dentro: r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight, fondo: s.backgroundColor, borde: s.borderRadius }; })()`);
    ok(marco.dentro && marco.fondo === "rgb(255, 255, 255)" && parseFloat(marco.borde) >= 20 && (await revisar("#misterio")).length === 0, `${W}: el misterio trae su marco sin demo.css`, JSON.stringify(marco)); await foto(`unidad-${W}-misterio`);
    await tocar("#misterio button", "Por mi cuenta"); ok(await js("document.documentElement.scrollHeight") === alto && await js(`getComputedStyle(document.body).overflowY !== "hidden"`), `${W}: la página se sigue desplazando`);
  }

  // la red dibujada: se une con toques, el trazo dice qué tan segura es y se imprime en negro sobre blanco
  const SERES = `[["alga", "Algas microscópicas"], ["planta", "Plantas y sus restos"], ["para", "Paramecio"], ["zoo", "Zooplancton"], ["insecto", "Insectos del agua"], ["acocil", "Acocil"], ["mex", "Mexclapique"], ["charal", "Charal"], ["ajolote", "Ajolote"], ["garza", "Garza"], ["carpa", "Carpa"], ["tilapia", "Tilapia"]].map(([id, nombre]) => ({ id, nombre }))`;
  for (const [W, H, movil] of [[360, 640, true], [390, 844, true], [1366, 768, false], [1920, 1080, false]]) {
    console.log(`\nAmatl: la red · ${W}`); await pantalla(W, H, movil ? 3 : 1, movil); await limpio(); await abrir("?captura=1"); await js(`__amatl.C.red({ titulo: "Mi red", seres: ${SERES} })`);
    const caben = () => js(`(() => { const R = document.querySelector(".cv-amatl-red-hoja"), h = R.getBoundingClientRect(), bs = [...R.querySelectorAll("button")], rs = bs.map((b) => b.getBoundingClientRect()), malos = [];
      bs.forEach((b, i) => { const r = rs[i]; if (r.height < 44 || r.width < 44) malos.push("chico " + b.textContent + " " + Math.round(r.height)); if (b.scrollHeight > b.clientHeight + 1 || b.scrollWidth > b.clientWidth + 1) malos.push("cortado " + b.textContent); if (r.left < h.left || r.right > h.right || r.top < h.top || r.bottom > h.bottom) malos.push("fuera " + b.textContent);
        for (let j = 0; j < i; j++) if (r.left < rs[j].right && r.right > rs[j].left && r.top < rs[j].bottom && r.bottom > rs[j].top) malos.push(b.textContent + " sobre " + bs[j].textContent); }); return malos; })()`);
    const m = await caben(), m2 = await revisar(".cv-amatl"); ok(!m.length && !m2.length, "doce seres: cajas de 44 px o más, sin encimarse ni cortarse", [...m, ...m2].join());
    await tocar(".cv-amatl button", "Guardar"); ok(/no tiene flechas/.test(await js(`document.querySelector(".cv-amatl-aviso").textContent`)), "una red sin flechas no se guarda");
    await tocar("[data-ser=acocil]"); ok(await js(`/Quién se come a «Acocil»/.test(document.querySelector(".cv-amatl-red-pide").textContent) && document.querySelector("[data-ser=acocil]").getAttribute("aria-pressed") === "true"`), "el primer toque escoge y pregunta quién se lo come"); ok(await js(`document.querySelector(".cv-amatl-aviso").textContent === ""`), "tocar un ser quita el aviso y no saca otro");
    await tocar("[data-trazo=otro]"); await tocar("[data-ser=ajolote]"); await tocar("[data-trazo=aqui]"); await tocar("[data-ser=ajolote]"); await tocar("[data-ser=garza]");
    ok(JSON.stringify(await js("__amatl.C.flechas()")) === JSON.stringify([{ de: "acocil", a: "ajolote", trazo: "otro" }, { de: "ajolote", a: "garza", trazo: "aqui" }]), "dos flechas, de quien es comido a quien se lo come, cada una con su trazo");
    await tocar("[data-ser=ajolote]"); await tocar("[data-ser=garza]"); ok((await js("__amatl.C.flechas()")).length === 1, "la misma pareja otra vez la quita"); await tocar(".cv-amatl footer button", "Deshacer"); ok((await js("__amatl.C.flechas()")).length === 2, "«Deshacer» la regresa"); await foto(`red-${W}`);
    await tocar(".cv-amatl footer button", "Guardar"); await espera(1); const [p] = await paginas(); ok(p.tipo === "red" && p.imagen > 5000 && JSON.stringify(p.datos) === JSON.stringify([["Visto aquí", "Ajolote → Garza"], ["Visto en otro lado", "Acocil → Ajolote"]]), "la página trae el dibujo y sus flechas escritas", JSON.stringify(p.datos)); await hasta(`!!document.querySelector(".cv-amatl-pagina[data-tipo=red] img")`); await foto(`red-${W}-guardada`);
    if (W !== 390) continue;
    const gris = await js(`(async () => { const [p] = await __amatl.C.paginas(), i = await createImageBitmap(p.imagen), c = new OffscreenCanvas(i.width, i.height), g = c.getContext("2d"); g.drawImage(i, 0, 0); const d = g.getImageData(0, 0, c.width, c.height).data; let color = 0, negro = 0; for (let k = 0; k < d.length; k += 4) { if (Math.max(d[k], d[k + 1], d[k + 2]) - Math.min(d[k], d[k + 1], d[k + 2]) > 8) color++; if (d[k] < 80) negro++; } return { color, negro, w: i.width, tipo: p.imagen.type }; })()`);
    ok(gris.color === 0 && gris.negro > 5000 && gris.tipo === "image/png", "la imagen es de negro sobre blanco: se imprime igual sin color", JSON.stringify(gris));
    await js(`__amatl.C.red({ seres: ${SERES} })`); ok((await js("__amatl.C.flechas()")).length === 2, "al volver a abrirla sigue lo que ya había unido"); await js(`__amatl.C.red({ seres: ${SERES}, flechas: [{ de: "alga", a: "zoo", trazo: "duda" }] })`); ok((await js("__amatl.C.flechas()")).length === 1, "la pieza puede traer sus flechas");
    ok(await js(`(async () => { let n = 0; for (const x of [{ seres: [] }, { seres: [{ id: "a", nombre: "A" }, { id: "a", nombre: "B" }] }, { seres: ${SERES}, flechas: [{ de: "alga", a: "nadie" }] }]) await __amatl.C.red(x).catch(() => n++); return n; })()`) === 3, "unos datos mal escritos se dicen, no salen a medias");
    ok(await js(`import("../kit/cuaderno-red.js").then(({ lugares }) => Array.from({ length: 13 }, (_, k) => lugares(k + 2)).every((l, k) => l.length === k + 2 && l.every((a, i) => a[0] >= 0.15 && a[0] <= 0.85 && l.slice(0, i).every((b) => Math.abs(a[0] - b[0]) >= 0.3 || Math.abs(a[1] - b[1]) >= 0.145))))`), "de 2 a 14 seres, ninguna caja se encima");
    const tapadas = await js(`import("../kit/cuaderno-red.js").then(({ lugares, camino }) => [10, 12].map((n) => { const s = lugares(n); let k = 0; for (const a of s) for (const b of s) if (a !== b && camino(a, b, s).some((p) => s.some((q) => q !== a && q !== b && Math.abs(p[0] - q[0]) < 0.15 && Math.abs(p[1] - q[1]) < 0.0725))) k++; return k; }))`);
    ok(tapadas[0] === 0 && tapadas[1] <= 4, "las flechas no pasan detrás de otra caja (con doce, solo las dos diagonales)", tapadas.join());
    await tecla("Escape");
  }

  console.log("\nTlamatini: «no se sabe»");
  await pantalla(390, 844, 3, true); await limpio(); await abrir("?captura=1");
  const nose = await js(`(async () => { const { crearTlamatini, crearGuiame } = await import("../kit/guiame.js"), ops = [{ texto: "Sube", si: "x == 1" }, { texto: "Baja", si: "x == 2" }], d = { predicciones: [
      { id: "nunca", antes_de: "a", pregunta: "?", no_se_sabe: true, opciones: [{ texto: "Sube" }, { texto: "Baja" }], porque: "Nadie lo ha medido." }, { id: "aveces", antes_de: "a", pregunta: "?", no_se_sabe: "quita == 9", opciones: ops }, { id: "numero", antes_de: "a", pregunta: "?", no_se_sabe: true, unidad: "g" }, { id: "rota", antes_de: "a", pregunta: "?", no_se_sabe: "cosa rara y", opciones: ops }] };
    const base = [{ id: "a", titulo: "A", texto: "a", hecho: (s) => s.a }], uno = (T, s, dichos) => { const P = T.conPasos(base); for (const [id, v] of dichos) P.find((p) => p.id === "predice_" + id).responder(null, v); for (const p of P) if (p.id.startsWith("compara")) p.hecho(s); return P; };
    const T = crearTlamatini(d, { recordar: "nose" }), P = uno(T, { a: true, quita: 9, x: 1 }, [["nunca", "Sube"], ["aveces", "Baja"], ["numero", 4]]), U = crearTlamatini(d); uno(U, { a: true, quita: 3, x: 1 }, [["aveces", "Sube"]]);
    const G = crearGuiame({ pasos: P, sesion: null, listo: "" }); G.llenarLista(); G.G.activa = true; document.getElementById("pasos").hidden = false; G.evaluar({ a: true, quita: 9, x: 1 }); const c = document.getElementById("pasos");
    return { nunca: T.resultado("nunca"), aveces: T.resultado("aveces").coincide, numero: T.resultado("numero").texto, medido: U.resultado("aveces").coincide, recuerda: (() => { const R = crearTlamatini(d, { recordar: "nose" }); R.conPasos(base); return R.resultado("nunca")?.texto === T.resultado("nunca").texto; })(), sin: T.sinEntender.length, marca: c.dataset.resultado, renglones: c.querySelectorAll(".cv-renglon").length, igual: document.getElementById("paso-texto").textContent === T.resultado("nunca").texto }; })()`);
  ok(nose.nunca.coincide === null && nose.nunca.paso === "Todavía no se sabe" && nose.nunca.texto === "Predijiste: Sube. Lo que pasaría: todavía no se sabe. Tu idea queda como pregunta para investigar. Nadie lo ha medido.", "dice que no se sabe, sin marcar acierto ni error", nose.nunca.texto);
  ok(nose.aveces === null && nose.medido === true && /^Predijiste: 4 g\. Lo que pasaría/.test(nose.numero) && nose.sin === 1, "puede depender del caso, sirve con un número y dice lo mal escrito", JSON.stringify([nose.aveces, nose.medido, nose.sin]));
  ok(nose.recuerda, "al recargar sigue diciendo que no se sabe"); ok(nose.marca === "nose" && nose.renglones === 3 && nose.igual, "se ve en tres renglones y se lee igual de corrido", JSON.stringify([nose.marca, nose.renglones, nose.igual])); await foto("no-se-sabe-390");

  ok(consola.length === 0, "sin errores en la consola", consola.join(" | ").slice(0, 300));
} catch (e) { ok(false, "la prueba llegó al final", e.stack); await foto("falla").catch(() => {}); }
console.log(`\n${n} revisiones · capturas en ${SALIDA}\n${mal.length ? `FALLARON ${mal.length}:\n  ${mal.join("\n  ")}` : "TODO BIEN"}`);
srv.close(); process.exit(mal.length ? 1 : 0);
