// revision-uso.mjs <micro|estereo> [carpeta de capturas] — uso libre de principio a fin, SIN Guíame, con toques reales
// (CDP) en un cel de 360 × 640 con DPR 3 (11 dic, regla de Gato: «cada instrumento se usa libre, como en el laboratorio;
// cada acción se hace a mano y cómoda en un cel de 360 px»). En cada momento toma una captura y revisa la pantalla:
//   · nada encimado: dos botones no se pisan y ningún botón queda tapado por otra cosa;
//   · nada cortado por la orilla ni desbordado a lo ancho;
//   · nada demasiado chico para el dedo (botones de menos de 40 px);
//   · un panel a la vez (guía, ficha, cajón, foto, prueba, resumen);
//   · en el 3D: cada control se ve dentro del lienzo, sin nada encima, y el dedo lo agarra (también a 12 px del centro);
//   · nada se atora: cada gesto cambia lo que debe cambiar.
// Con el semáforo: node turno.mjs "revision-uso" "node revision-uso.mjs micro && node revision-uso.mjs estereo"
import "./armado-al-dia.mjs";
import { createServer } from "node:http";
import { mkdirSync, readFile, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { abrirChrome } from "./chrome-temporal.mjs";
import { rutaServida } from "./ruta-servida.mjs";

const pieza = process.argv[2] === "estereo" ? "estereo" : "micro", M = pieza === "micro";
const SAL = process.argv[3] || join(tmpdir(), "revision-uso-" + pieza); mkdirSync(SAL, { recursive: true });
const DIR = M ? "microscopio-demo" : "estereoscopio", H = M ? "__demo" : "__estereo";
const [ANCHO, ALTO] = (process.env.TAM || "360x640").split("x").map(Number);
const RAIZ = process.env.RAIZ || fileURLToPath(new URL("../../../interactivos", import.meta.url)), PUERTO = 8067;
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json", ".glb": "model/gltf-binary", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".mp3": "audio/mpeg", ".wasm": "application/wasm" };
const srv = createServer((q, r) => { const f = rutaServida(RAIZ, q.url); readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); }); }).listen(PUERTO);
const ch = abrirChrome(["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`, "--hide-scrollbars", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "about:blank"]);
const w = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 60 && !ws; i++) { try { const l = await (await fetch(`http://127.0.0.1:${PUERTO + 1336}/json`)).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {} await w(250); }
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map(), errores = [];
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } if (m.method === "Runtime.exceptionThrown") errores.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); });
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (x) => { const r = (await cdp("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true })).result; if (r.exceptionDetails) throw new Error(x.slice(0, 90) + " → " + (r.exceptionDetails.exception?.description || r.exceptionDetails.text)); return r.result?.value; };
const jev = async (x) => JSON.parse(await ev(`JSON.stringify(${x})`) ?? "null");
const dedo = (type, puntos) => cdp("Input.dispatchTouchEvent", { type, touchPoints: puntos.map(([x, y, i]) => ({ x, y, id: i, radiusX: 4, radiusY: 4, force: 1 })) });
// con la página quieta (dibuja solo cuando algo cambia) Chrome sin ventana retiene el touchEnd hasta el siguiente cuadro
// y el toque «dura» segundos: unos cuadros vacíos mientras dura el toque lo evitan (en un cel la pantalla siempre da cuadros)
const cuadros = () => ev(`(() => { let n = 0; const f = () => { if (n++ < 40) requestAnimationFrame(f); }; f(); })()`);
async function toque(x, y, espera = 500) { await cuadros(); await dedo("touchStart", [[x, y, 1]]); await w(50); await dedo("touchEnd", []); await w(espera); }
async function arrastre(x, y, dx, dy, pasos = 12, t = 24) {
  await dedo("touchStart", [[x, y, 1]]); await w(40);
  for (let k = 1; k <= pasos; k++) { await dedo("touchMove", [[x + dx * k / pasos, y + dy * k / pasos, 1]]); await w(t); }
  await dedo("touchEnd", []); await w(500);
}
// espera a que se cumpla algo (lección 2: condición, no tiempo fijo); regresa si se cumplió
async function hasta(expr, ms = 6000) { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await ev(`!!(${expr})`).catch(() => false)) return true; await w(120); } return false; }
const centro = (sel) => jev(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; const b = e.getBoundingClientRect(); return b.width ? { x: b.left + b.width / 2, y: b.top + b.height / 2 } : null; })()`);
async function tocar(sel, espera = 600) { const p = await centro(sel); if (!p) return false; await toque(p.x, p.y, espera); return true; }

// ---- la revisión de la pantalla, dentro de la página
const AUDITA = `(() => {
  const W = innerWidth, Hh = innerHeight, sale = [];
  const nombre = (e) => e.id ? "#" + e.id : (e.getAttribute("aria-label") || e.textContent || e.className || e.tagName).toString().trim().slice(0, 28);
  const seVe = (e) => { if (!e.getClientRects().length) return false; for (let o = e; o && o.nodeType === 1; o = o.parentElement) { const s = getComputedStyle(o); if (s.visibility === "hidden" || s.display === "none" || +s.opacity < 0.05) return false; } return true; };
  const rodante = (e) => { for (let o = e.parentElement; o && o !== document.body; o = o.parentElement) { const s = getComputedStyle(o); if (/auto|scroll/.test(s.overflowY + s.overflowX) && (o.scrollHeight > o.clientHeight + 2 || o.scrollWidth > o.clientWidth + 2)) return o; } return null; };
  const modal = [...document.querySelectorAll("[role=dialog]:not([hidden]), details.alternativos[open]")].filter(seVe).pop() || null;   // con un panel encima solo cuenta lo suyo
  const toc = [...document.querySelectorAll("button, a[href], input, select, summary, [role=button], [role=slider]")].filter((e) => seVe(e) && !e.disabled && (!modal || modal.contains(e)) && !(e.tagName === "A" && e.closest("p")));
  const cajas = toc.map((e) => ({ e, b: e.getBoundingClientRect(), r: rodante(e) })).filter((c) => c.b.right > 0 && c.b.left < W && c.b.bottom > 0 && c.b.top < Hh);
  for (const c of cajas) {
    const b = c.b, n = nombre(c.e);
    if (c.r) { const q = c.r.getBoundingClientRect(); if (b.bottom < q.top + 4 || b.top > q.bottom - 4) continue; }
    if (Math.min(b.width, b.height) < 39.5 && !c.e.closest(".solo-lector") && c.e.type !== "range") sale.push("chico: " + n + " " + Math.round(b.width) + "×" + Math.round(b.height));
    if (!c.r && (b.left < -1 || b.right > W + 1 || b.top < -1 || b.bottom > Hh + 1)) sale.push("cortado por la orilla: " + n + " [" + [b.left, b.top, b.right, b.bottom].map(Math.round) + "]");
    const x = Math.min(W - 2, Math.max(2, b.left + b.width / 2)), y = Math.min(Hh - 2, Math.max(2, b.top + b.height / 2)), t = document.elementFromPoint(x, y);
    if (t && t !== c.e && !c.e.contains(t) && !t.contains(c.e) && !(c.r && !c.r.contains(t))) sale.push("tapado: " + n + " ← " + nombre(t));
  }
  for (let i = 0; i < cajas.length; i++) for (let j = i + 1; j < cajas.length; j++) {
    const a = cajas[i], c = cajas[j];
    if (a.e.contains(c.e) || c.e.contains(a.e)) continue;
    if (a.e.matches(".cajon-panel > .cerrar") || c.e.matches(".cajon-panel > .cerrar")) continue;   // la X del cajón flota sobre la lista para no perderse al bajar
    const ix = Math.min(a.b.right, c.b.right) - Math.max(a.b.left, c.b.left), iy = Math.min(a.b.bottom, c.b.bottom) - Math.max(a.b.top, c.b.top);
    if (ix > 4 && iy > 4) {            // se pisan: solo cuenta si los dos están a la vista en ese cruce (no una capa sobre otra)
      const x = Math.max(a.b.left, c.b.left) + ix / 2, y = Math.max(a.b.top, c.b.top) + iy / 2, t = document.elementFromPoint(x, y);
      const ta = document.elementFromPoint(a.b.left + a.b.width / 2, a.b.top + a.b.height / 2), tc = document.elementFromPoint(c.b.left + c.b.width / 2, c.b.top + c.b.height / 2);
      const va = ta && (ta === a.e || a.e.contains(ta)), vc = tc && (tc === c.e || c.e.contains(tc));
      if (va && vc && t) sale.push("encimados: " + nombre(a.e) + " y " + nombre(c.e) + " (" + Math.round(ix) + "×" + Math.round(iy) + ")");
    }
  }
  for (const e of document.querySelectorAll(".estado, .aviso, .pista, .paso-texto, .guia-texto, .rotulo, .etiqueta, h1, h2")) {
    if (!seVe(e) || !e.textContent.trim()) continue;
    const b = e.getBoundingClientRect();
    if (b.right <= 0 || b.left >= W || b.bottom <= 0 || b.top >= Hh || rodante(e)) continue;
    if (b.left < -1 || b.right > W + 1 || b.top < -1 || b.bottom > Hh + 1) sale.push("texto cortado por la orilla: " + nombre(e) + " [" + [b.left, b.top, b.right, b.bottom].map(Math.round) + "]");
  }
  if (document.documentElement.scrollWidth > W + 1) sale.push("la página se desborda a lo ancho: " + document.documentElement.scrollWidth);
  const abiertos = [["guía", "#pasos:not(.minimizada):not([hidden])"], ["ficha", "#ficha:not([hidden])"], ["cajón", "#cajon:not([hidden])"], ["foto", "#foto-tarjeta:not([hidden])"], ["prueba", "#prueba:not([hidden])"], ["resumen", "#resumen:not([hidden])"]]
    .filter(([, s]) => { const e = document.querySelector(s); return e && seVe(e); }).map(([n]) => n);
  if (abiertos.length > 1) sale.push("más de un panel abierto: " + abiertos.join(" + "));
  const av = [...document.querySelectorAll(".aviso")].filter(seVe);
  for (const a of av) { const b = a.getBoundingClientRect(); for (const c of cajas) { if (a.contains(c.e)) continue; const ix = Math.min(b.right, c.b.right) - Math.max(b.left, c.b.left), iy = Math.min(b.bottom, c.b.bottom) - Math.max(b.top, c.b.top); if (ix > 4 && iy > 4 && !a.closest("[role=dialog]")) { sale.push("el aviso tapa " + nombre(c.e)); break; } } }
  return { sale, abiertos, errores: (window.__avisosError || []).length };
})()`;
// un control del 3D: a la vista, sin nada encima, y el dedo lo agarra (también a 12 px del centro)
// «agarra»: hay un punto, a 24 px o menos del centro de la pieza, donde el dedo toma ESE control (las piezas coaxiales,
// como el micro dentro del macro, se toman por su aro). «area»: en cuántos puntos de una rejilla de 5 × 5 (cada 10 px)
// alrededor de ese punto lo sigue tomando: con 5 o más (unos 500 px²) el dedo lo agarra cómodo.
const AGARRA = (c) => M ? `((x, y) => ${H}.controlEn(x, y) === ${JSON.stringify(c)})` : `((x, y) => ${H}.controlDeNodo(x, y) === ${JSON.stringify(c)})`;
const controlA = (c) => jev(`(() => { const p = ${H}.pantallaControl(${JSON.stringify(c)}); if (!p) return { c: ${JSON.stringify(c)}, falta: true };
  const agarra = ${AGARRA(c)};
  let q = null;
  for (const r of [0, 8, 16, 24]) { for (let a = 0; a < (r ? 8 : 1) && !q; a++) { const x = p.x + r * Math.cos(a * Math.PI / 4), y = p.y + r * Math.sin(a * Math.PI / 4); if (agarra(x, y)) q = { x, y }; } if (q) break; }
  const t = document.elementFromPoint(p.x, p.y); let area = 0;
  if (q) for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) if (agarra(q.x + i * 10, q.y + j * 10)) area++;
  return { c: ${JSON.stringify(c)}, x: Math.round(p.x), y: Math.round(p.y), q, dentro: p.x > 4 && p.x < innerWidth - 4 && p.y > 4 && p.y < innerHeight - 4, libre: !!t && t.tagName === "CANVAS", agarra: !!q, area }; })()`);

const momentos = []; let n = 0, fallas = 0;
async function momento(nombre, { controles = [], espera = [], nota = "", lejos = false, mini = false } = {}) {
  const notas = [];
  await w(350);
  const k = String(++n).padStart(2, "0"), archivo = `${pieza}-${k}-${nombre.replace(/[^a-z0-9áéíóúñ]+/gi, "-").toLowerCase().slice(0, 40)}.png`;
  writeFileSync(join(SAL, archivo), Buffer.from((await cdp("Page.captureScreenshot", { format: "png" })).result.data, "base64"));
  const a = await jev(AUDITA), malas = [...a.sale];
  for (const c of controles) { const r = await controlA(c); if (r.falta) malas.push(`control ${c}: no existe`); else { if (!r.dentro) malas.push(`control ${c}: fuera de la pantalla (${r.x}, ${r.y})`); else if (!r.libre) malas.push(`control ${c}: tapado por un botón`); else if (!r.agarra) malas.push(`control ${c}: el dedo no lo agarra`); else if (r.area < 5 && !lejos) (mini ? notas : malas).push(`control ${c}: zona de toque chica (${r.area} de 25 puntos alrededor)`); } }
  for (const [texto, cond] of espera) if (!cond) malas.push("se atoró: " + texto);
  if (a.errores) malas.push("aviso de error en pantalla");
  fallas += malas.length;
  momentos.push({ k, nombre, archivo, malas, nota, notas });
  console.log(`${malas.length ? "✗" : "✓"} ${k} ${nombre}${nota ? " · " + nota : ""}${malas.length ? "\n     " + malas.join("\n     ") : ""}${notas.length ? "\n     · " + notas.join("\n     · ") : ""}`);
}
const E = (k) => ev(`${H}.E.${k}`);
async function enfocar(control, meta, veces = 18) {
  let paso = control === "macro" ? 40 : 30, signo = 0, f = await jev(`${H}.estadoFoco()`);
  for (let k = 0; k < veces && Math.abs(f.focoT) > meta; k++) {
    const s = f.focoT < 0 ? -1 : 1; if (signo && s !== signo) paso = Math.max(5, paso / 2); signo = s;
    const antes = f.focoT, p = await pc(control); await arrastre(p.x, p.y, 0, s * paso, 8);
    f = await jev(`${H}.estadoFoco()`);
    if (Math.abs(f.focoT - antes) < 1e-6) break;                  // llegó a su tope: no da más
  }
  return f;
}
const pc = async (c) => { const r = await controlA(c); return r.q || { x: r.x, y: r.y }; };   // donde el dedo sí toma el control

try {
  await cdp("Runtime.enable"); await cdp("Page.enable");
  await cdp("Emulation.setDeviceMetricsOverride", { width: ANCHO, height: ALTO, deviceScaleFactor: 3, mobile: true });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
  await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/${DIR}/index.html?captura=frio&calidad=ligera${process.env.CONSULTA ? "&" + process.env.CONSULTA : ""}` });
  await hasta(`document.getElementById("empezar")?.offsetParent && document.readyState === "complete"`, 20000);
  await momento("portada");
  await tocar("#empezar", 300);
  await hasta(`(() => { const c = document.getElementById("cargando"); return (!c || c.hidden) && !!window.${H}; })()`, 40000);
  await w(1500);
  if (await ev(`!!document.getElementById("bienvenida-saltar")?.offsetParent`)) { await momento("bienvenida"); await tocar("#bienvenida-saltar", 700); }
  if (await ev(`!!document.getElementById("misterio")`)) { await momento("misterio"); await tocar("#misterio button[value=explorar]", 700); }

  if (M) {
    // ================================================================ microscopio, uso libre
    // con todo el microscopio a la vista en 360 px las piezas quedan a pocos px una de otra: aquí solo se pide que cada
    // una se pueda tomar; lo cómodo se revisa en las vistas de cerca («Tornillos», «Platina», «Luz») y bajo el ocular
    await momento("mesa al llegar", { lejos: true, controles: ["macro", "micro", "revolver", "interruptor", "intensidad", "diafragma", "carroX", "carroY", "pinza"] });
    // prender la luz en el interruptor
    let p = await pc("interruptor"); await toque(p.x, p.y, 600);
    await momento("luz prendida (interruptor)", { espera: [["tocar el interruptor prende la luz", await E("luz") === true]] });
    // subir la luz con su perilla
    let v0 = await E("intensidad"); p = await pc("intensidad"); await arrastre(p.x, p.y, 0, -46);
    await momento("perilla de luz", { espera: [["arrastrar la perilla de luz cambia la intensidad", await E("intensidad") !== v0]] });
    // el revólver: un toque pasa al objetivo que sigue
    v0 = await E("rev"); p = await pc("revolver"); await toque(p.x, p.y, 300); await hasta(`${H}.E.rev !== ${v0} && Math.abs(${H}.E.revVis - ${H}.E.rev) < 0.01`, 5000);
    await momento("revólver a 10×", { espera: [["tocar el revólver cambia de objetivo", await E("rev") !== v0]] });
    for (let k = 0; k < 2; k++) { p = await pc("revolver"); const r0 = await E("rev"); await toque(p.x, p.y, 300); await hasta(`${H}.E.rev !== ${r0} && Math.abs(${H}.E.revVis - ${H}.E.rev) < 0.01`, 5000); }
    await momento("revólver de vuelta a 4×", { espera: [["dos toques más (40× y, saltando el 100×, 4×) regresan a 4×", (((await E("rev")) % 4) + 4) % 4 === 0]] });
    // macro y micro desde la mesa
    v0 = await E("platina"); p = await pc("macro"); await arrastre(p.x, p.y, 0, -60);
    await momento("macrométrico en la mesa", { espera: [["arrastrar el macro sube la platina", await E("platina") !== v0]] });
    v0 = await E("micro"); p = await pc("micro"); await arrastre(p.x, p.y, 0, -40);
    await momento("micrométrico en la mesa", { espera: [["arrastrar el micro lo gira", await E("micro") !== v0]] });
    // carro y diafragma
    v0 = await E("carroX"); p = await pc("carroX"); await arrastre(p.x, p.y, 40, 0);
    const cx = await E("carroX"); v0 = cx !== v0;
    let v1 = await E("carroY"); p = await pc("carroY"); await arrastre(p.x, p.y, 40, 0);
    await momento("carro (dos perillas)", { espera: [["la perilla X del carro mueve la laminilla", v0], ["la perilla Y del carro mueve la laminilla", await E("carroY") !== v1]] });
    v0 = await E("diafragma"); p = await pc("diafragma"); await arrastre(p.x, p.y, 40, 0); if (await E("diafragma") === v0) await arrastre(p.x, p.y, -40, 0);
    await momento("diafragma", { espera: [["arrastrar la palanca del diafragma lo mueve", await E("diafragma") !== v0]] });
    // «Ver todo» (doble toque en vacío regresa la vista) y los botones de acercar
    for (const b of await jev(`[...document.querySelectorAll("#vistas button")].filter((b) => b.offsetParent).map((b, i) => i)`)) {
      const q = await jev(`(() => { const b = [...document.querySelectorAll("#vistas button")].filter((b) => b.offsetParent)[${b}]; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, t: b.textContent.trim() }; })()`);
      await toque(q.x, q.y, 300); await hasta(`!${H}.viajando()`, 4000);
      const DE = { Tornillos: ["macro", "micro"], "Revólver": ["revolver"], Platina: ["carroX", "carroY", "pinza", "diafragma"], Luz: ["interruptor", "intensidad"] };
      await momento(`vista «${q.t}»`, { controles: DE[q.t] || [] });
    }
    // cambiar la laminilla a mano: cajón → elegir → abrir pinza → sacar → meter → soltar
    await tocar("#b-laminilla", 700);
    await momento("cajón de laminillas");
    await ev(`document.querySelector("#cajon [data-muestra=hoja]").scrollIntoView({ block: "center" })`); await w(300);
    await tocar("#cajon [data-muestra=hoja]", 900);
    if (await ev(`!document.getElementById("cajon").hidden`)) await tocar("#cajon-cerrar", 500);
    await momento("laminilla elegida (falta ponerla)", { nota: await ev(`document.getElementById("pista").textContent.slice(0, 80)`) });
    const vm = (c) => jev(`${H}.vectorMano(${JSON.stringify(c)})`);
    let v = await vm("pinza"); p = await pc("pinza"); await arrastre(p.x, p.y, v.vx * 1.6, v.vy * 1.6, 10, 40);
    await momento("pinza abierta", { espera: [["arrastrar la pinza la abre", (await E("pinza")) > 0.5]] });
    if (await E("laminilla")) { v = await vm("laminilla"); p = await pc("laminilla"); await arrastre(p.x, p.y, v.vx * 1.6, v.vy * 1.6, 10, 40); }
    await momento("laminilla fuera", { espera: [["deslizar la laminilla la saca", await E("laminilla") === false]] });
    if ((await E("pinza")) < 0.5) { v = await vm("pinza"); p = await pc("pinza"); await arrastre(p.x, p.y, v.vx * 1.6, v.vy * 1.6, 10, 40); }
    v = await vm("laminilla"); p = await pc("laminilla"); await arrastre(p.x, p.y, -v.vx * 1.6, -v.vy * 1.6, 10, 40);
    const puesta = await E("laminilla");
    if ((await E("pinza")) > 0.1) { p = await pc("pinza"); await toque(p.x, p.y, 700); }
    await momento("laminilla nueva puesta", { espera: [["deslizar la laminilla la pone", puesta === true], ["es la que se eligió (hoja)", await E("muestra") === "hoja"], ["la pinza se suelta con un toque", (await E("pinza")) < 0.1]] });
    // por el ocular
    await ev(`${H}.irA("completa", true)`); await w(500);
    await tocar("#b-ocular", 400); await hasta(`!document.getElementById("ocular").hidden`, 4000); await w(1500);
    const CTR = ["macro", "micro", "revolver", "interruptor", "intensidad", "diafragma", "carroX", "carroY"];
    // 13 dic: en un lienzo chico el 3D entra acercado al mando que pide la pista (los tornillos): ahí se revisan esos;
    // los demás mandos se alcanzan con «Ver todo», como lo haría una persona, y se revisan en esa vista
    const acercado = await ev(`document.getElementById("o-vertodo").textContent.trim() === "Ver todo" && !!document.getElementById("o-vertodo").offsetParent`);
    if (acercado) {
      await hasta(`!${H}.viajando()`, 4000).catch(() => {});
      await momento("ocular al entrar, acercado a la pista", { controles: ["macro", "micro"], mini: true });
      await tocar("#o-vertodo", 400); await hasta(`!${H}.viajando()`, 4000).catch(() => {}); await w(400);
    }
    await momento(acercado ? "ocular con «Ver todo»" : "ocular al entrar", { controles: CTR, mini: true, espera: acercado ? [["«Ver todo» cambia a «Acercar»", await ev(`document.getElementById("o-vertodo").textContent.trim() === "Acercar"`)]] : [] });
    // enfocar con macro y micro (a mano, hasta que se vea nítido o 14 intentos)
    let f = await enfocar("macro", 0.6);   // a 4× el micro recorre menos de una tolerancia: el grueso se hace con el macro
    await momento("enfoque grueso con el macro", { espera: [["el macro acerca el foco", Math.abs(f.focoT) < 30]], nota: `foco ${f.focoT.toFixed(1)} tolerancias` });
    f = await enfocar("micro", 0.9);
    await momento("enfoque fino con el micro", { espera: [["el micro deja la imagen nítida", Math.abs(f.focoT) < 1.5]], nota: `foco ${f.focoT.toFixed(2)} tolerancias` });
    v0 = await E("carroX"); p = await pc("carroX"); await arrastre(p.x, p.y, 36, 0);
    await momento("carro en el ocular", { espera: [["el carro se mueve desde el ocular", await E("carroX") !== v0]] });
    v0 = await E("diafragma"); p = await pc("diafragma"); await arrastre(p.x, p.y, 36, 0); if (await E("diafragma") === v0) await arrastre(p.x, p.y, -36, 0);
    await momento("diafragma en el ocular", { espera: [["el diafragma se mueve desde el ocular", await E("diafragma") !== v0]] });
    for (const meta of [1, 2]) {
      await hasta(`!${H}.viajando()`, 4000).catch(() => {});      // la cámara del mini 3D sigue a la pista: se toca cuando ya llegó
      const r0 = await E("rev"); p = await pc("revolver"); await ev(`${H}.controlEn(${p.x}, ${p.y})`); await ev(`(window.__registro = [], 1)`); await toque(p.x, p.y, 300); await hasta(`${H}.E.rev !== ${r0} && Math.abs(${H}.E.revVis - ${H}.E.rev) < 0.01`, 5000).catch(() => {});
      // con la página quieta, Chrome sin ventana a veces entrega el touchEnd más de 700 ms después del touchStart (la página
      // está desocupada: se midió con el perfilador) y el toque cuenta como toque largo; en ese caso se repite una vez
      if (await E("rev") === r0) { console.log(`     (toque repetido: el arnés lo entregó en ${await ev(`window.__registro?.[0]?.ms`)} ms)`); await toque(p.x, p.y, 300); await hasta(`${H}.E.rev !== ${r0} && Math.abs(${H}.E.revVis - ${H}.E.rev) < 0.01`, 5000).catch(() => {}); }
      f = await enfocar("micro", 0.9);
      if (Math.abs(f.focoT) > 2 && meta < 2) { await enfocar("macro", 1.2); f = await enfocar("micro", 0.9); }   // el micro topó: la pista manda al macro
      await momento(`objetivo ${[4, 10, 40][meta]}× y afinar`, { controles: CTR, mini: true, espera: [["el revólver cambia desde el ocular", (((await E("rev")) % 4) + 4) % 4 === meta], ["se afina con el micro", Math.abs(f.focoT) < 2]], nota: `foco ${f.focoT.toFixed(2)} · rev ${await E("rev")} · platina ${(await E("platina")).toFixed(5)} micro ${(await E("micro")).toFixed(5)}` });
    }
    await tocar("#o-estilo", 900); await momento("estilo Realista");
    await tocar("#o-senalar", 900); await momento("Señalar"); await tocar("#o-senalar", 500);
    if (await ev(`!document.getElementById("o-verfoto").hidden`)) { await tocar("#o-verfoto", 1500); await momento("foto real", { espera: [["«Foto real» abre la tarjeta", await ev(`!document.getElementById("foto-tarjeta").hidden`)]] }); await tocar("#foto-cerrar", 500); }
    else {
      // 13 dic: en las laminillas con foto dentro del campo (como la raíz) no hay tarjeta aparte: el botón de estilo pasa
      // de Realista a Foto y la foto real se recorre y se enfoca en el mismo campo, con su crédito a la vista
      await tocar("#o-estilo", 2500);
      const enCampo = await ev(`${H}.vistaEstilo() === "foto"`), credito = await ev(`document.getElementById("o-texturas").textContent.startsWith("Foto: ") && document.getElementById("o-texturas").classList.contains("visible")`);
      await momento("foto real dentro del campo", { espera: [["el botón de estilo llega a «Foto» (foto real en el campo)", enCampo], ["el crédito de la foto está a la vista", credito]] });
      await tocar("#o-estilo", 700);
    }
    await tocar("#o-laminilla", 800); await momento("cajón desde el ocular");
    await ev(`document.querySelector("#cajon .cajon-panel").scrollTop = 300`); await w(300);
    await tocar("#cajon-cerrar", 500);
    await momento("cajón cerrado con su botón (después de bajar la lista)", { espera: [["el botón de cerrar sigue a la vista al bajar la lista", await ev(`document.getElementById("cajon").hidden`)]] });
    await ev(`document.querySelector("#alternativos > summary").click()`); await w(500); await momento("controles alternativos abiertos"); await ev(`document.querySelector("#alternativos > summary").click()`); await w(300);
    if (await ev(`document.getElementById("o-vertodo").textContent.trim() !== "Acercar"`)) await tocar("#o-vertodo", 900);   // ya en «Ver todo» el botón dice «Acercar»: no se toca
    await momento("ocular · Ver todo", { controles: CTR, mini: true });
    await tocar("#o-volver", 400); await hasta(`document.getElementById("ocular").hidden`, 4000); await w(900);
    await momento("de vuelta en la mesa");
    // Conocer y Guíame: un panel a la vez
    await tocar("#b-conocer", 800); await momento("Conocer");
    p = await pc("revolver"); await toque(p.x, p.y, 900); await momento("Conocer · ficha del revólver");
    await tocar("#b-usar", 700); await momento("Volver a Usar", { espera: [["«Volver a Usar» sale de Conocer", await ev(`document.getElementById("conocer-banda").hidden`)]] });
    await tocar("#b-guia", 900); await momento("Guíame abierto");
    await tocar("#pasos-min", 600); await momento("Guíame minimizado");
    await tocar("#b-conocer", 800); await momento("Conocer con la guía en pastilla");
    await tocar("#b-usar", 600);
    await tocar("#pasos-pastilla", 600); await tocar("#pasos-cerrar", 600);
    await tocar("#b-prueba", 900); await momento("Ponte a prueba"); await tocar("#prueba-cerrar", 500);
    // guardar: bajar platina, 4×, apagar
    await ev(`${H}.irA("completa", true)`); await w(500);
    p = await pc("interruptor"); await toque(p.x, p.y, 600);
    await momento("luz apagada", { espera: [["el interruptor apaga", await E("luz") === false]] });
  } else {
    // ================================================================ estereoscópico, uso libre
    const CTR = ["enfoque", "selector", "tubos", "dioptrias", "interruptor_arriba", "interruptor_abajo", "placa", "pinza"];
    await momento("mesa al llegar", { lejos: true, controles: CTR });
    let p = await pc("interruptor_arriba"); let v0 = await jev(`[${H}.E.luz_arriba, ${H}.E.luz_abajo]`); await toque(p.x, p.y, 700);
    await momento("luz de arriba (interruptor)", { espera: [["tocar el interruptor de arriba cambia la luz", JSON.stringify(await jev(`[${H}.E.luz_arriba, ${H}.E.luz_abajo]`)) !== JSON.stringify(v0)]] });
    p = await pc("interruptor_abajo"); v0 = await jev(`[${H}.E.luz_arriba, ${H}.E.luz_abajo]`); await toque(p.x, p.y, 700);
    await momento("luz de abajo (interruptor)", { espera: [["tocar el interruptor de abajo cambia la luz", JSON.stringify(await jev(`[${H}.E.luz_arriba, ${H}.E.luz_abajo]`)) !== JSON.stringify(v0)]] });
    v0 = await E("altura"); p = await pc("enfoque"); await arrastre(p.x, p.y, 0, -50);
    await momento("perilla de enfoque", { espera: [["arrastrar la perilla de enfoque sube o baja el cabezal", await E("altura") !== v0]] });
    v0 = await E("aumento"); p = await pc("selector"); await arrastre(p.x, p.y, 40, 0); if (await E("aumento") === v0) { await arrastre(p.x, p.y, -40, 0); } if (await E("aumento") === v0) await toque(p.x, p.y, 700);
    await momento("selector de aumentos", { espera: [["el selector cambia de aumento", await E("aumento") !== v0]] });
    v0 = await E("ipd"); p = await pc("tubos"); await arrastre(p.x, p.y, 30, 0); if (await E("ipd") === v0) await arrastre(p.x, p.y, -30, 0);
    await momento("tubos (distancia entre ojos)", { espera: [["arrastrar un tubo cambia la distancia entre ojos", await E("ipd") !== v0]] });
    v0 = await E("dioptria"); p = await pc("dioptrias"); await arrastre(p.x, p.y, 30, 0); if (await E("dioptria") === v0) await arrastre(p.x, p.y, 0, -30);
    await momento("anillo de dioptrías", { espera: [["arrastrar el anillo cambia las dioptrías", await E("dioptria") !== v0]] });
    v0 = await E("placa"); p = await pc("placa"); await toque(p.x, p.y, 900);
    await momento("placa (blanca o negra)", { espera: [["tocar la placa la voltea", await E("placa") !== v0]] });
    for (const b of await jev(`[...document.querySelectorAll("#vistas button")].filter((b) => b.offsetParent).map((b, i) => i)`)) {
      const q = await jev(`(() => { const b = [...document.querySelectorAll("#vistas button")].filter((b) => b.offsetParent)[${b}]; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, t: b.textContent.trim() }; })()`);
      await toque(q.x, q.y, 1200); await momento(`vista «${q.t}»`);
    }
    await tocar("#b-laminilla", 800); await momento("cajón de muestras");
    const otra = await ev(`(() => { const b = [...document.querySelectorAll("#cajon [data-muestra]")].find((b) => b.dataset.muestra !== ${H}.E.muestra); return b ? b.dataset.muestra : ""; })()`);
    await tocar(`#cajon [data-muestra=${otra}]`, 1200);
    if (await ev(`!document.getElementById("cajon").hidden`)) await tocar("#cajon-cerrar", 500);
    await momento("muestra cambiada", { espera: [["elegir otra muestra la cambia", await E("muestra") === otra]] });
    await tocar("#b-ocular", 400); await hasta(`!document.getElementById("ocular").hidden`, 4000); await w(1800);
    const CO = ["enfoque", "selector", "tubos", "dioptrias", "interruptor_arriba", "interruptor_abajo"];
    await momento("oculares al entrar", { controles: CO });
    v0 = await E("altura"); p = await pc("enfoque"); await arrastre(p.x, p.y, 0, -40);
    await momento("enfoque desde los oculares", { espera: [["la perilla de enfoque responde en los oculares", await E("altura") !== v0]] });
    v0 = await E("aumento"); p = await pc("selector"); await arrastre(p.x, p.y, 40, 0); if (await E("aumento") === v0) await arrastre(p.x, p.y, -40, 0); if (await E("aumento") === v0) await toque(p.x, p.y, 700);
    await momento("selector desde los oculares", { controles: CO, espera: [["el selector responde en los oculares", await E("aumento") !== v0]] });
    v0 = await E("ipd"); p = await pc("tubos"); await arrastre(p.x, p.y, 30, 0); if (await E("ipd") === v0) await arrastre(p.x, p.y, -30, 0);
    await momento("tubos desde los oculares", { espera: [["los tubos responden en los oculares", await E("ipd") !== v0]] });
    v0 = await E("dioptria"); p = await pc("dioptrias"); await arrastre(p.x, p.y, 30, 0); if (await E("dioptria") === v0) await arrastre(p.x, p.y, 0, -30);
    await momento("dioptrías desde los oculares", { espera: [["el anillo responde en los oculares", await E("dioptria") !== v0]] });
    await tocar("#o-ojo", 900); await momento("un ojo / dos ojos"); await tocar("#o-ojo", 500);
    await tocar("#o-placa", 900); await momento("placa desde los oculares");
    if (await ev(`!!document.getElementById("o-verfoto").offsetParent`)) { await tocar("#o-verfoto", 1500); await momento("foto real", { espera: [["«Foto real» abre la tarjeta", await ev(`!document.getElementById("foto-tarjeta").hidden`)]] }); await tocar("#foto-cerrar", 500); }
    await tocar("#o-lupa-mas", 700); await momento("foto acercada (+)"); await tocar("#o-lupa-menos", 500);
    await tocar("#o-laminilla", 800); await momento("cajón desde los oculares"); await tocar("#cajon-cerrar", 500);
    await ev(`document.querySelector("#alternativos > summary").click()`); await w(500); await momento("controles alternativos abiertos"); await ev(`document.querySelector("#alternativos > summary").click()`); await w(300);
    await tocar("#o-vertodo", 900); await momento("oculares · Ver todo", { controles: CO });
    await tocar("#o-volver", 400); await hasta(`document.getElementById("ocular").hidden`, 4000); await w(900);
    await momento("de vuelta en la mesa");
    await tocar("#b-conocer", 800); await momento("Conocer");
    p = await pc("selector"); await toque(p.x, p.y, 900); await momento("Conocer · ficha del selector");
    await tocar("#b-usar", 700); await momento("Volver a Usar", { espera: [["«Volver a Usar» sale de Conocer", await ev(`document.getElementById("conocer-banda").hidden`)]] });
    await tocar("#b-guia", 900); await momento("Guíame abierto");
    await tocar("#pasos-min", 600); await momento("Guíame minimizado");
    await tocar("#b-conocer", 800); await momento("Conocer con la guía en pastilla"); await tocar("#b-usar", 600);
    await tocar("#pasos-pastilla", 600); await tocar("#pasos-cerrar", 600);
    await tocar("#b-prueba", 900); await momento("Ponte a prueba"); await tocar("#prueba-cerrar", 500);
  }
} catch (e) { fallas++; console.log("✗ ERROR " + (e.stack || e.message)); }
finally { ws.close(); ch.kill(); srv.close(); }
if (errores.length) { fallas += errores.length; console.log("✗ errores de página:\n  " + [...new Set(errores)].slice(0, 6).join("\n  ")); }
writeFileSync(join(SAL, `${pieza}-momentos.json`), JSON.stringify(momentos, null, 1));
console.log(`\n${pieza}: ${momentos.length} momentos, ${momentos.filter((m) => !m.malas.length).length} limpios · ${fallas} hallazgos · capturas en ${SAL}`);
process.exit(fallas ? 1 : 0);
