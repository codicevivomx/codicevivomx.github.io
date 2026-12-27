// probar-por-que.mjs — «¿Por qué?» de Tlamatini (kit/por-que.js): los textos de contenido/por-que en su página de prueba, a
// 360, 390 px y 16:9, con toques y teclado; y, sin conectarlo, puesto un momento en las cinco piezas reales para ver que no
// tape nada (REAL=no lo salta; SOLO=mechero corre solo esa pieza). En la PC de Gato, con el semáforo:
//   CARRIL=E PUERTO=8005 node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-por-que" "node plantilla/modelos/kit-instrumentos/fuentes/probar-por-que.mjs [carpeta de capturas]"
import { spawnSync } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, readdirSync, readFile, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { abrirChrome } from "./chrome-temporal.mjs";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", ".."), INTER = join(RAIZ, "plantilla", "interactivos");
const PUERTO = +(process.env.PUERTO || 8005), SALIDA = process.argv[2] || join(tmpdir(), "carril-E", "por-que");
mkdirSync(SALIDA, { recursive: true });
let n = 0; const mal = [];
const ok = (c, que, detalle = "") => { n++; if (!c) mal.push(que); console.log(`${c ? "ok   " : "FALLA"} ${que}${detalle !== "" ? ` · ${detalle}` : ""}`); };
const PIEZAS = ["microscopio", "estereoscopio", "balanza", "mechero", "separacion"];
const YA = ["mechero", "separacion", "balanza"];           // ya traen el suyo (las conectó C); cada pieza nueva se agrega aquí
const textos = Object.fromEntries(PIEZAS.map((p) => [p, JSON.parse(readFileSync(join(RAIZ, "contenido", "por-que", `${p}.json`), "utf8")).momentos]));

// ---- un solo lugar para los textos
{
  const todos = Object.values(textos).flat(), src = ["kit/por-que.js", "por-que/por-que-prueba.js", "por-que/index.html"].map((f) => readFileSync(join(INTER, f), "utf8")).join("\n");
  ok(todos.every((m) => ![m.que_paso, m.por_que, m.regla].some((t) => src.includes(t))), "ningún texto está copiado en el código", todos.length);
  const r = spawnSync(process.execPath, [join(RAIZ, "contenido", "por-que", "revisar.mjs")], { encoding: "utf8" });
  ok(r.status === 0, "contenido/por-que/revisar.mjs: textos completos, y quien hace bien un paso nunca lee que se equivocó", r.stdout.trim());
  const usan = readdirSync(INTER).filter((p) => !["kit", "por-que"].includes(p)).filter((p) => readdirSync(join(INTER, p)).some((f) => /\.(js|html)$/.test(f) && /kit\/por-que/.test(readFileSync(join(INTER, p, f), "utf8"))));
  ok(usan.every((p) => YA.includes(p)), "solo están conectadas las piezas acordadas", usan.join());
}

const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".woff2": "font/woff2", ".webp": "image/webp", ".glb": "model/gltf-binary" };
const srv = createServer((q, r) => readFile(join(RAIZ, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html")), (e, d) => {
  if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": MIME[extname(q.url.split("?")[0]) || ".html"] || "application/octet-stream" }); r.end(d); })).listen(PUERTO);
abrirChrome(["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`, "--hide-scrollbars", "about:blank"]);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 600000).unref();
const w = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 60 && !ws; i++) { try { const p = (await (await fetch(`http://127.0.0.1:${PUERTO + 1336}/json`)).json()).find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {} await w(250); }
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map(), consola = [];
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  if (m.method === "Runtime.exceptionThrown") consola.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); });
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const js = async (x) => { const r = (await cdp("Runtime.evaluate", { expression: x, awaitPromise: true, returnByValue: true })).result; if (r.exceptionDetails) throw new Error(`${x.slice(0, 90)} → ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}`); return r.result.value; };
const hasta = async (x, que = x, vueltas = 100) => { for (let i = 0; i < vueltas; i++) { if (await js(x)) return true; await w(50); } throw new Error(`no llegó: ${que}`); };
for (const d of ["Runtime", "Page", "Accessibility"]) await cdp(`${d}.enable`);
const pantalla = async (W, H, movil) => { await cdp("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: movil ? 3 : 1, mobile: movil }); await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil }); };
const abrir = async (ruta, lista) => { await cdp("Page.navigate", { url: "about:blank" }); await hasta(`location.href === "about:blank"`); await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/plantilla/interactivos/${ruta}` }); await hasta(lista, `carga ${ruta}`, 600); };
const foto = async (nombre) => { await w(300); const f = await cdp("Page.captureScreenshot", { format: "webp", quality: 80 }); writeFileSync(join(SALIDA, `${nombre}.webp`), Buffer.from(f.result.data, "base64")); };
const punto = (sel) => js(`(() => { const b = document.querySelector(${JSON.stringify(sel)}); if (!b || !b.getClientRects().length) return null; const r = b.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2; return { x, y, libre: b.contains(document.elementFromPoint(x, y)) }; })()`);
const dedo = (type, p) => cdp("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x: p.x, y: p.y }] });
const tocar = async (sel) => { let p = await punto(sel); for (let i = 0; !p?.libre && i < 15; i++) { await w(100); p = await punto(sel); }      // una hoja que se está cerrando todavía lo tapa: hasta 1.5 s
  if (!p?.libre) { await foto("se-detuvo"); throw new Error(`tapado o no está: ${sel}${p ? " · encima: " + (await js(`(()=>{const e=document.elementFromPoint(${p.x},${p.y});return e?(e.id||e.className||e.tagName)+"":"fuera de la pantalla"})()`)) : ""}`); } await dedo("touchStart", p); await dedo("touchEnd", p); await w(60); };
const tecla = async (key, vk, text) => { await cdp("Input.dispatchKeyEvent", { type: text ? "keyDown" : "rawKeyDown", key, code: key, windowsVirtualKeyCode: vk, text }); await cdp("Input.dispatchKeyEvent", { type: "keyUp", key, code: key, windowsVirtualKeyCode: vk }); await w(60); };
const estado = () => js("__porque.PQ.estado()");
const texto = () => js(`document.querySelector(".porque-texto").textContent`);
const BOTON = ".porque-boton", PASO = (k) => `.porque-escalones button:nth-child(${k})`;
// lo visible del componente: 44 px, dentro de la pantalla, sin cortes; y no pisa el lugar del instrumento
const medir = () => js(`(async () => { for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame);   // la página acomoda el instrumento en el cuadro siguiente
   const malos = [], q = document.querySelector(".cv-porque"), c = q.getBoundingClientRect(), i = document.getElementById("instrumento").getBoundingClientRect();
  for (const b of q.querySelectorAll("button")) { const r = b.getBoundingClientRect(); if (!r.width) continue; if (r.height < 44) malos.push("chico " + b.textContent); if (r.left < 0 || r.right > innerWidth || r.top < 0 || r.bottom > innerHeight) malos.push("fuera " + b.textContent); if (b.scrollWidth > b.clientWidth + 1) malos.push("cortado " + b.textContent); }
  const p = q.querySelector(".porque-panel"); if (p.scrollHeight > p.clientHeight + 1) malos.push("hay que deslizar para leer");
  if (c.height && c.left < i.right && c.right > i.left && c.top < i.bottom && c.bottom > i.top) malos.push("tapa el instrumento"); if (i.height < 120) malos.push("instrumento de " + Math.round(i.height) + " px");
  if (document.documentElement.scrollWidth > innerWidth) malos.push("se desliza de lado"); return malos; })()`);

async function recorrido(nombre, W, H, movil) {
  console.log(`\n${nombre}`); await pantalla(W, H, movil);
  const fallas = [], salidos = [];
  for (const p of PIEZAS) {
    await abrir(`por-que/?pieza=${p}`, "!!window.__porque");
    if ((await estado()).id || await js(`!!document.querySelector(".porque-boton").getClientRects().length`)) fallas.push(`${p}: hay botón antes de que pase algo`);
    for (const [k, m] of textos[p].entries()) {
      const di = (t) => fallas.push(`${p}.${m.id}: ${t}`), urge = m.id === "huele_a_gas";
      for (const via of ["#b-paso", "#b-error"]) {
        await js(`(() => { const s = document.getElementById("s-momento"); s.selectedIndex = ${k}; __porque.elegir(); })()`);
        if (await js(`document.querySelector("${via}").disabled`)) continue;
        await js(`__porque.PQ.limpiar(); document.querySelector("${via}").click()`); await hasta(`__porque.PQ.estado().id !== null`, `${m.id} sale`);
        const e = await estado(); if (e.id !== m.id) di(`salió ${e.id}`); if (e.abierto !== urge) di(urge ? "la seguridad no se abrió" : "se abrió solo");
      }
      if (await js(`document.querySelectorAll(".porque-boton").length`) !== 1) di("más de un botón");
      let malos = await medir(); if (malos.length) di(`cerrado: ${malos.join(", ")}`);
      if (!urge) await js(`document.querySelector("${BOTON}").click()`);
      for (const [j, campo] of ["que_paso", "por_que", "regla"].entries()) {
        if (j) await js(`document.querySelector("${PASO(j + 1)}").click()`);
        if (await texto() !== m[campo]) di(`${campo} no es el del JSON`);
        const hay = await js(`[...document.querySelectorAll(".porque-escalones button")].filter((b) => !b.hidden).length`); if (hay !== Math.min(j + 2, 3)) di(`en ${campo} se ofrecen ${hay} escalones`);
        malos = await medir(); if (malos.length) di(`${campo}: ${malos.join(", ")}`);
      }
      await js(`document.querySelector("${BOTON}").click()`); if ((await estado()).abierto) di("no se cierra");
      salidos.push(m.id);
    }
  }
  ok(salidos.length === Object.values(textos).flat().length && !fallas.length, "todos los textos: salen con su evento, no se abren solos, escalones de uno en uno, 44 px y sin tapar", fallas.slice(0, 8).join(" | ") || salidos.length);
}

async function manos(W, H) {
  console.log(`\ntoques, espera y teclado · ${W} px`); await pantalla(W, H, true); await abrir("por-que/?pieza=mechero", "!!window.__porque");
  const elige = (t) => js(`(() => { const s = document.getElementById("s-momento"); s.value = "${t}"; __porque.elegir(); })()`), manda = (t) => js(`__porque.PQ.ocurrio("error", "${t}")`);
  await foto(`${W}-0-antes`); await tocar("#b-practica");
  await elige("cerillo_primero"); await tocar("#b-error"); await hasta(`__porque.PQ.estado().id === "cerillo_primero"`); await foto(`${W}-1-boton`);
  await tocar(BOTON); await tocar(PASO(2)); await foto(`${W}-2-abierto`);
  ok(await js(`!document.getElementById("pasos").getClientRects().length`), "al leer, la tarjeta de Guíame deja su lugar");
  await tocar("#b-practica"); ok(await js(`document.getElementById("b-practica").textContent`) === "Práctica: 2", "con el panel abierto la práctica sigue respondiendo");
  await manda("calada"); let e = await estado(); ok(e.id === "cerillo_primero" && e.abierto && e.espera === "flama_calada" && /arde todo a la vez/.test(await texto()), "otro error no cambia lo que se está leyendo");
  await tocar(BOTON); e = await estado(); ok(e.id === "flama_calada" && !e.abierto, "al cerrar sale el que esperaba, cerrado");
  ok(await js(`!!document.getElementById("pasos").getClientRects().length`), "al cerrar, Guíame regresa como estaba");
  const p = await punto("#b-practica"); await dedo("touchStart", p); await manda("mano_sobre_flama"); ok((await estado()).id === "flama_calada", "con el dedo en la pantalla el botón no cambia");
  await dedo("touchEnd", p); await hasta(`__porque.PQ.estado().id === "mano_arriba"`); ok(true, "al soltar, sale el nuevo");
  // seguridad: completa, encima de lo que se lee, sin robar el foco
  await tocar(BOTON); await js(`document.getElementById("b-practica").focus()`); await manda("fuga"); e = await estado();
  const gas = textos.mechero.find((m) => m.id === "huele_a_gas");
  ok(e.id === "huele_a_gas" && e.abierto && await texto() === gas.que_paso && e.espera === "mano_arriba", "«Huele a gas» sale abierto, con la instrucción completa");
  ok(await js(`document.activeElement.id`) === "b-practica" && (await js(`document.querySelector(".cv-porque [role=alert]").textContent`)).includes(gas.que_paso), "se anuncia como alerta y no mueve el foco"); await foto(`${W}-3-gas`);
  await tocar(BOTON); ok((await estado()).id === "mano_arriba", "al cerrarlo regresa lo que esperaba"); await manda("fuga"); ok((await estado()).abierto, "si vuelve a oler a gas, se abre otra vez"); await tocar(BOTON);
  // teclado
  await js(`document.querySelector("${BOTON}").focus()`); await tecla("Enter", 13, "\r"); ok((await estado()).abierto, "Enter lo abre");
  await tecla("Tab", 9); await tecla("Tab", 9); await tecla(" ", 32, " "); const id2 = (await estado()).id, m2 = textos.mechero.find((m) => m.id === id2);
  ok(await texto() === m2.por_que && await js(`document.activeElement.textContent`) === "Por qué", "Tab y espacio pasan al segundo escalón y el foco se queda");
  const ax = (await cdp("Accessibility.getFullAXTree")).result.nodes.filter((x) => !x.ignored).map((x) => ({ rol: x.role?.value, nombre: x.name?.value, p: Object.fromEntries((x.properties || []).map((q) => [q.name, q.value.value])) }));
  const b = ax.find((x) => x.rol === "button" && x.nombre?.startsWith(m2.titulo)); ok(b?.p.expanded === true, "lector: el botón dice su pregunta y que está abierto", b?.nombre);
  ok((await js(`document.querySelector(".cv-porque [role=status]").textContent`)).includes(m2.por_que), "lector: se anuncia el escalón");
  await tecla("Escape", 27); ok(!(await estado()).abierto && await js(`document.activeElement.className`) === "porque-boton", "Escape cierra y el foco vuelve al botón");
  // guía: lo ya hecho no cuenta; si se cumplen varios, sale el último; al repetir, se limpia
  await abrir("por-que/?pieza=balanza", "!!window.__porque");
  const g = await js(`(async () => { const P = __porque.PQ, ps = [{ id: "ajustar" }, { id: "p500" }, { id: "p10" }], r = []; P.limpiar(); P.guia(ps, 1); await P.listo; r.push(P.estado().id); P.guia(ps, 1); P.guia(ps, 3); await P.listo; await 0; r.push(P.estado().id); P.guia(ps, 0); r.push(P.estado().id); return r; })()`);
  ok(g[0] === null && g[1] === "palanca" && g[2] === null, "Guíame: lo que ya estaba hecho no saca botón, varios a la vez sacan uno", g.join());
}

// ---- un momento con «casos» dice lo que de verdad pasó: si casi no faltó sal, no dice que faltó
async function segunLoQuePaso() {
  console.log("\nsegún lo que pasó"); await abrir("por-que/?pieza=separacion", "!!window.__porque");
  const r = await js(`(async () => { const { crearPorQue } = await import("../kit/por-que.js"), r = []; for (const x of [99.2, 100.1, 91, 104, null]) { const en = document.createElement("div"); document.body.append(en); const P = crearPorQue({ pieza: "separacion", en, ...(x === null ? {} : { estado: () => ({ recuperacion: x }) }) }); await P.listo; const ps = [{ id: "calcular" }]; P.guia(ps, 0); P.guia(ps, 1); await P.listo; await 0; en.querySelector(".porque-boton").click(); r.push(en.querySelector(".porque-texto").textContent); en.remove(); } return r; })()`);
  ok(/casi toda/.test(r[0]) && /casi toda/.test(r[1]) && /menos/.test(r[2]) && /más de 10/.test(r[3]) && /Compáralos/.test(r[4]) && !/menos/.test(r[0] + r[1] + r[4]), "la sal recuperada: casi toda, menos o de más, según lo que marcó", r.join(" | "));
}

// ---- quien hace bien todos los pasos de una pieza nunca lee un texto que salga por un error suyo
async function bienHecho() {
  console.log("\ntodos los pasos bien hechos"); await pantalla(390, 844, true);
  for (const p of PIEZAS) {
    const d = p === "microscopio" ? null : JSON.parse(readFileSync(p === "estereoscopio" ? join(INTER, p, `${p}.json`) : join(RAIZ, "plantilla", "datos-instrumentos", `${p}.json`), "utf8"));
    const listas = d ? [d.guia, ...Object.values(d.practicas || {}).map((x) => x?.guia)].filter(Boolean).map((l) => l.map((x) => ({ id: x.id, titulo: x.titulo })))
      : [[...readFileSync(join(INTER, "microscopio-demo", "demo.js"), "utf8").matchAll(/titulo: "([^"]+)", (?:corto: "[^"]+", )?texto/g)].map((x) => ({ titulo: x[1] }))];
    await abrir(`por-que/?pieza=${p}`, "!!window.__porque");
    const salen = await js(`(async () => { const P = __porque.PQ, r = []; await P.listo; for (const l of ${JSON.stringify(listas)}) { P.guia(l, 0); for (let n = 1; n <= l.length; n++) { P.guia(l, n); await P.listo; await 0; r.push(P.estado().id); } P.limpiar(); } return [...new Set(r)].filter(Boolean); })()`);
    const deben = textos[p].filter((m) => m.sale.paso).map((m) => m.id), malos = salen.filter((x) => !deben.includes(x)), faltan = deben.filter((x) => !salen.includes(x));
    ok(!malos.length && !faltan.length, `${p}: al hacerlo bien sale lo de sus pasos, y nada de un error`, [...malos.map((x) => `sobra ${x}`), ...faltan.map((x) => `falta ${x}`)].join() || salen.length);
  }
}

// ---- en las piezas de verdad, puesto solo por esta prueba: la cámara lo toma en cuenta y no queda encima de nada
const REALES = { microscopio: ["microscopio-demo", "error", "choque"], estereoscopio: ["estereoscopio", "error", "placa_opaca"], balanza: ["balanza", "error", "sin_cero"], mechero: ["mechero", "error", "fuga"], separacion: ["separacion", "error", "salpicar"] };
async function reales(W, H, movil = true) {
  console.log(`\nen las piezas · ${W} px`); await pantalla(W, H, movil);
  for (const [p, [ruta, campo, valor]] of Object.entries(REALES)) {
    if (process.env.SOLO && process.env.SOLO !== p) continue;
    await abrir(`${ruta}/`, `!!document.getElementById("empezar")?.getClientRects().length`);
    await js(`localStorage.clear()`); await abrir(`${ruta}/?captura=1`, `document.readyState === "complete"`);
    await js(`document.getElementById("empezar").click()`); await hasta(`!document.getElementById("escena").hidden && document.getElementById("cargando").hidden`, `${p} arranca`, 900);
    await js(`document.getElementById("b-guia").click()`); await w(1800); await foto(`real-${p}-${W}-0`);
    await js(`(async () => { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "../kit/por-que.css"; const c = new Promise((r) => { l.onload = r; }); document.head.append(l); await c;
      const m = await import("../kit/por-que.js"), suyo = () => document.querySelector(".cv-porque")?.porQue;   // si la página ya trae el suyo, se prueba ese; dos a la vez se estorban
      for (let i = 0; ${YA.includes(ruta)} && !suyo() && i < 100; i++) await new Promise((r) => setTimeout(r, 50));
      if (${YA.includes(ruta)} && !suyo()) throw new Error("${p}: su «¿Por qué?» no llegó");
      window.__porque = { PQ: suyo() ?? m.crearPorQue({ pieza: "${p}" }) }; await __porque.PQ.ocurrio("${campo}", "${valor}"); })()`);
    ok(await js(`document.querySelectorAll(".cv-porque").length`) === 1, `${p}: un solo «¿Por qué?» en la página`);
    const encima = () => js(`(() => { const c = document.querySelector(".cv-porque").getBoundingClientRect(), malos = [];
      for (const s of ["#pasos", ".acciones", ".barra", "#vistas", "#b-sonido", "#pista", "#brazos", "#preparar > summary", "#preparar[open] > div", "#alternativos > summary", "#mini"]) { const e = document.querySelector(s); if (!e || e.closest("[hidden]") || getComputedStyle(e).visibility === "hidden") continue; const q = e.getBoundingClientRect(); if (q.height && q.width && c.left < q.right && c.right > q.left && c.top < q.bottom && c.bottom > q.top) malos.push(s); }
      if (c.left < 0 || c.right > innerWidth || c.top < 0 || c.bottom > innerHeight) malos.push("fuera");
      const b = document.querySelector(".porque-boton").getBoundingClientRect(); if (b.width && !document.querySelector(".cv-porque").contains(document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2))) malos.push("algo tapa el botón"); return malos; })()`);
    const toque = async (sel) => { if (movil) await tocar(sel); else await js(`document.querySelector(${JSON.stringify(sel)}).click()`); };
    // «Prepárate» desplegado: el botón espera y sale al plegarlo
    if (await js(`!!document.querySelector("#preparar[open]")`) && movil) { await js(`__porque.PQ.limpiar()`); await js(`__porque.PQ.ocurrio("error", "gas_antes")`);
      ok(await js(`!document.querySelector(".porque-boton").getClientRects().length`), `${p}: con «Prepárate» desplegado el botón espera`);
      await js(`document.querySelectorAll("#preparar [data-listo]").forEach((b) => b.click())`); await hasta(`!document.getElementById("preparar").open && !!document.querySelector(".porque-boton").getClientRects().length`, "se pliega y sale el botón"); await w(1500); const m = await encima(); ok(!m.length, `${p}: al plegarlo sale y no se encima`, m.join()); await foto(`real-${p}-${W}-1`);
      await js(`document.getElementById("preparar").open = true`); await js(`__porque.PQ.ocurrio("${campo}", "${valor}")`); }
    if (!(await estado()).abierto) { await w(1500); const m = await encima();
      // en la orilla, izquierda o derecha, la cámara no lo cuenta (kit/camara.js: solo estorba lo que cruza el 40 % del centro); y no puede quedar sobre la pieza del paso
      if (W === 360 && await js(`(() => { const q = document.querySelector(".zona-conocer").getBoundingClientRect(); return q.right > innerWidth * 0.3 && q.left < innerWidth * 0.7; })()`)) m.push("estorba al encuadre");
      if (await js(`!!window.__${ruta.replace("-demo", "")}?.aLaVista?.()?.tapada`)) m.push("tapa la pieza del paso");
      ok(!m.length, `${p}: el botón no se encima`, m.join()); await foto(`real-${p}-${W}-1`); await toque(BOTON); }
    await w(1500); const m = await encima(), alto = await js(`Math.round(document.querySelector(".cv-porque").getBoundingClientRect().height)`);
    ok(!m.length, `${p}: abierto no se encima`, `${m.join()} ${alto} px de ${H}`); await foto(`real-${p}-${W}-2`);
    // sin Guíame y cerrado: lo que se quitó regresa, y el botón no cae sobre el renglón de ayuda
    await toque(BOTON); await js(`document.getElementById("pasos-cerrar").click()`); await w(1500); const m3 = await encima(); ok(!m3.length, `${p}: sin Guíame tampoco`, m3.join()); await foto(`real-${p}-${W}-3`);
  }
}
// ---- fuera de .zona-conocer: la unidad de B, que se desplaza, no enlaza demo.css y tiene su propia clase .porque
async function enUnaPagina(W, H) {
  await pantalla(W, H, true); await abrir("unidad-lo-vivo-de-cerca/?nuevo", "!!window.__unidad"); await js(`document.querySelector("#misterio button").click()`);
  await js(`(async () => { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "../kit/por-que.css"; const c = new Promise((r) => { l.onload = r; }); document.head.append(l); await c;
    const en = document.createElement("div"); en.id = "aqui"; document.getElementById("paso").after(en); const m = await import("../kit/por-que.js"); window.__porque = { PQ: m.crearPorQue({ pieza: "microscopio", en }) }; await __porque.PQ.ocurrio("error", "choque"); en.scrollIntoView({ block: "center" }); })()`);
  const m = () => js(`(() => { const malos = [], c = document.querySelector(".cv-porque"), r = c.getBoundingClientRect(), pie = document.querySelector(".pie").getBoundingClientRect(), paso = document.getElementById("paso").getBoundingClientRect();
    if (r.bottom > pie.top + 1 || r.top < paso.bottom - 1) malos.push("se encima"); if (r.left < 0 || r.right > innerWidth || document.documentElement.scrollWidth > innerWidth) malos.push("se sale de lado");
    for (const b of c.querySelectorAll("button")) if (b.getClientRects().length && b.offsetHeight < 44) malos.push("chico"); for (const s of c.querySelectorAll(".solo-lector")) if (s.offsetWidth > 1) malos.push("se ve el texto del lector"); return malos; })()`);
  let x = await m(); ok(!x.length, `en una página que se desplaza · ${W} px: el botón cabe en su lugar`, x.join()); await tocar(BOTON); x = await m(); ok(!x.length && (await estado()).abierto, "  abierto empuja lo de abajo, sin encimarse", x.join()); await foto(`unidad-${W}`);
  await tocar(BOTON); ok(!(await estado()).abierto, "  se cierra");
}
try {
  if (!process.env.SOLO || process.env.SOLO === "unidad") { await enUnaPagina(360, 640); await enUnaPagina(390, 844); }
  if (!process.env.SOLO) {
  await recorrido("cel-360", 360, 640, true); await recorrido("cel-390", 390, 844, true); await recorrido("16:9", 1366, 768, false);
  await manos(360, 640); await manos(390, 844); await segunLoQuePaso(); await bienHecho();
  }
  ok(consola.length === 0, "sin errores en la consola", consola.slice(0, 3).join(" | "));
  if (process.env.REAL !== "no") { await reales(360, 640); await reales(390, 844); await reales(1366, 768, false); }
} catch (e) { ok(false, `se detuvo: ${e.message}`); }
srv.close();
console.log(`\n${mal.length ? `FALLA (${mal.length} de ${n}):\n  ${mal.join("\n  ")}` : `TODO BIEN: ${n} comprobaciones`} · capturas en ${SALIDA}`);
process.exit(mal.length ? 1 : 0);
