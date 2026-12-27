// captura-estereo.mjs — Prueba la demo del estereoscópico en Chrome sin ventana (CDP, sin dependencias; Node ≥ 22), como
// captura-demo.mjs del microscopio: celular vertical (412 × 915, DPR 2.625, táctil) y compu (1280 × 720). Sirve
// plantilla/interactivos/ (la página en /estereoscopio/, el kit en /kit/) en http://localhost:PUERTO (8001, carril A).
//     node plantilla/modelos/estereoscopio/fuentes/captura-estereo.mjs [carpeta de salida]   (por defecto %TEMP%\carril-A\estereo-capturas;
//     al repo van en webp a la mitad: fuentes/capturas/)
// Revisa: arranque sin errores, toques reales en los controles del 3D (la cámara no gira con el dedo en un control),
// perillas del kit en la vista por los oculares, lo que se ve con cada luz/placa/muestra, Guíame completa con el archivo
// de datos, Conocer (ficha y recorrido), Ponte a prueba, reto y evidencia. Los cps del campo: medir-estereo.mjs.
// SOLO=guia: nada más los recorridos de Guíame en cel (cerca de 3 min) · SOLO=torreta: las etiquetas 2× y 4× ·
// SOLO=resto: lo que va después de los recorridos · ANCHOS=360,390,412: solo esos recorridos.
// PANTALLAS=aulas: solo el Guíame completo en las pantallas de las aulas (tableta 768 × 1024 y 1024 × 768 con DPR 2;
// pizarra táctil 1920 × 1080 con DPR 1, navegador de compu con toque), por los oculares y en la vista normal.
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

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const PUERTO = +(process.env.PUERTO || 8001);
// CALIDAD=ligera|media|alta agrega ?calidad= a cada página (kit/calidad.js): el Guíame y los controles deben pasar igual en las tres
const conCalidad = (c = "") => (process.env.CALIDAD ? `${c}${c.includes("?") ? "&" : "?"}calidad=${process.env.CALIDAD}` : c);
const SALIDA = process.argv[2] || join(tmpdir(), "carril-A", "estereo-capturas");
mkdirSync(SALIDA, { recursive: true });
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".glb": "model/gltf-binary", ".webp": "image/webp", ".json": "application/json", ".woff2": "font/woff2" };
const srv = createServer((q, r) => {
  const f = rutaServida(RAIZ, q.url);
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(PUERTO);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 900000);

const ch = abrirChrome(["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`,
  "--hide-scrollbars", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "about:blank"]);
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
const evalua = async (expr) => { const r = (await cdp("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true })).result; if (r.exceptionDetails) throw new Error(expr.slice(0, 80) + " → " + (r.exceptionDetails.exception?.description || r.exceptionDetails.text)); return r.result.value; };
await cdp("Runtime.enable"); await cdp("Page.enable"); await cdp("Network.enable");

async function foto(archivo) {
  const r = await cdp("Page.captureScreenshot", { format: "png" });
  writeFileSync(join(SALIDA, archivo), Buffer.from(r.result.data, "base64"));
  console.log("captura", archivo);
}
let MOVIL = true;
// tactil: con toque aunque no sea cel (la pizarra digital: navegador de compu, pantalla táctil)
async function abrir(ancho, alto, movil, consulta = "?captura=1", dpr = movil ? 2.625 : 1, tactil = movil) {
  MOVIL = tactil;
  await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: dpr, mobile: movil });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: tactil, maxTouchPoints: tactil ? 5 : 1 });
  await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/estereoscopio/index.html${conCalidad(consulta)}` });
  for (let i = 0; i < 80; i++) { if (await evalua("!!window.__estereo && (__estereo.listo() || !document.getElementById('portada').hidden)").catch(() => false)) break; await w(400); }
  await evalua("localStorage.clear()");
  await w(1500);
}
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
const E = (campo) => evalua(`JSON.stringify(__estereo.E.${campo})`);
const camara = () => evalua("JSON.stringify([__estereo.camara?.() ?? null])");
const res = [];
const anota = (prueba, ok, extra = {}) => { res.push({ prueba, ok: !!ok, ...extra }); console.log(ok ? "ok " : "FALLA", prueba, Object.keys(extra).length ? JSON.stringify(extra) : ""); };
const pon = (o) => evalua(`(Object.assign(__estereo.E, ${JSON.stringify(o)}), __estereo.cambio(), true)`);

// ---------------------------------------------------------------- portada y vista normal
const SALTAR = process.env.PANTALLAS === "aulas" || ["guia", "resto"].includes(process.env.SOLO ?? "");   // en las aulas solo el Guíame (lo demás ya se prueba en cel y compu)
if (!SALTAR) {
await abrir(412, 915, true, "");
await foto("cel-portada.png");
await evalua("document.getElementById('empezar').click()");
for (let i = 0; i < 60 && !(await evalua("__estereo.listo()")); i++) await w(400);
await w(2000);
anota("arranca desde la portada", await evalua("__estereo.listo() && document.getElementById('cargando').hidden"));
await foto("cel-inicio.png");
await abrir(1280, 720, false);
await foto("pc-inicio.png");
}

const enfocar = (m) => evalua(`(() => { const z = { hormiga: 1.35, hoja: 0.55, chia: 0.85, nopal: 3.9, abeja: 3.6, catarina: 2.6, escarabajo: 1.6, pluma: 0.3, musgo: 2.5 }["${m}"]; __estereo.E.altura = 55.4 + z; __estereo.cambio(); return true; })()`);
const SOLO_GUIA = process.env.SOLO === "guia";
const SOLO_RESTO = process.env.SOLO === "resto", SOLO_ANCHOS = (process.env.ANCHOS || "").split(",").filter(Boolean).map(Number);
if (!SOLO_GUIA && !SOLO_RESTO) {
// ---------------------------------------------------------------- toques reales en el 3D (cel)
await abrir(412, 915, true);
await evalua("__estereo.irA('completa', true)"); await w(800);
async function enPantalla(c) { return JSON.parse(await evalua(`JSON.stringify(__estereo.pantallaControl("${c}"))`)); }
async function probar3d(control, gesto, campo, vistaN) {
  await evalua(`__estereo.irA("${vistaN}", true)`); await w(900);
  const p = await enPantalla(control);
  if (!p) return anota(`3D: ${control}`, false, { motivo: "sin punto" });
  const sobre = await evalua(`document.elementFromPoint(${p.x}, ${p.y})?.tagName`);
  const antes = await E(campo), cam0 = await evalua("JSON.stringify(__estereo.cam())");
  if (gesto === "toque") await toque(p.x, p.y); else await arrastrar(p.x, p.y, gesto[0], gesto[1]);
  const despues = await E(campo), cam1 = await evalua("JSON.stringify(__estereo.cam())");
  anota(`3D: ${control} (${gesto === "toque" ? "toque" : "arrastre"})`, antes !== despues && cam0 === cam1, { antes, despues, sobre, camara_quieta: cam0 === cam1 });
}
await probar3d("selector", "toque", "aumento", "completa");
await probar3d("interruptor_arriba", "toque", "luz_arriba", "luces");
await probar3d("interruptor_abajo", "toque", "luz_abajo", "luces");
await probar3d("enfoque", [0, -80], "altura", "enfoque");
await probar3d("tubos", [60, 0], "ipd", "oculares");
await probar3d("placa", "toque", "placa", "platina");
await w(800);
await foto("cel-luces-prendidas.png");

// ---------------------------------------------------------------- la torreta: el par sobre la muestra es el que dice la etiqueta
// Se mide en las mallas (sin juntar), no en E.aumento, y se buscan por el nombre de su material: su color ya cambió una vez. La etiqueta 4X se reconoce porque son trazos rectos (menos vértices
// que el 2X) y el par 4× porque sus lentes son más chicas. «Sobre la muestra» = a izquierda y derecha del eje, como los ojos.
await abrir(412, 915, true, "?captura=1&juntar=0");
const torreta = () => evalua(`(() => {
  const sel = __estereo.partes().estereo_selector, V = sel.position.constructor, eje = sel.getWorldPosition(new V()), let_ = { frente: 0, fuera: 0 }, r = { x: 0, z: 0 };
  sel.updateMatrixWorld(true);
  sel.traverse((o) => { const de = o.isMesh && !o.userData.cvContorno && o.material.name; if (de !== "grabado_blanco" && de !== "lente") return;
    const P = o.geometry.attributes.position, v = new V();
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld).sub(eje); const x = v.x * 1000, z = v.z * 1000;
      if (de === "grabado_blanco") let_[x * 0.616 + z * 0.788 > 28 ? "frente" : "fuera"]++;      // el lugar de lectura: 52° a la derecha del frente
      else if (Math.abs(x) > Math.abs(z)) r.x = Math.max(r.x, Math.abs(z)); else r.z = Math.max(r.z, Math.abs(x)); } });
  return { etiqueta: !let_.frente || !let_.fuera ? null : let_.frente < let_.fuera ? 4 : 2, par: !r.x || !r.z ? null : r.x < r.z ? 4 : 2, let_, radio_mm: { sobre: +r.x.toFixed(2), alLado: +r.z.toFixed(2) }, giro: Math.round(sel.rotation.y * 180 / Math.PI) };
})()`);
await evalua('__estereo.irA("completa", true)');
for (const a of [2, 4, 2]) {
  await evalua(`__estereo.cambiarAumento(${a})`); await w(1500);
  const t = await torreta();
  anota(`torreta a ${a}×: la etiqueta a la vista y el par sobre la muestra dicen ${a}×`, t?.etiqueta === a && t.par === a && t.giro === (a === 4 ? 90 : 0), t || {});
  await evalua("__estereo.ponerCam([0.12, 0.14, 0.22], [0, 0.12, 0])"); await w(500); await foto(`cel-torreta-${a}x.png`);
}
if (process.env.SOLO === "torreta") { ch.kill(); srv.close(); process.exit(res.some((r) => !r.ok) ? 1 : 0); }   // mientras se programa
// arrastrar fuera de un control sí gira la cámara
{
  await evalua("__estereo.irA('completa', true)"); await w(900);
  const cam0 = await evalua("JSON.stringify(__estereo.cam())");
  const lib = await evalua("(() => { for (let y = 760; y > 200; y -= 20) for (let x = 30; x < 380; x += 20) { const el = document.elementFromPoint(x, y); if (el?.tagName === 'CANVAS' && !__estereo.nodoEn?.(x, y)) return [x, y]; } return null; })()");
  await arrastrar(lib[0], lib[1], 120, 0); await w(600);
  anota("arrastrar fuera de los controles gira la cámara", cam0 !== (await evalua("JSON.stringify(__estereo.cam())")));
}

// ---------------------------------------------------------------- por los oculares: lo que se ve
await abrir(412, 915, true);
await evalua("__estereo.abrirOcular()"); await w(600);
// los cuadros por segundo se miden aparte con GPU real: medir-estereo.mjs (aquí Chrome va por software y no es medida)
const escenas = [
  ["hormiga", { luz_arriba: true, luz_abajo: false, placa: "blanca", aumento: 2 }, "hormiga-20x-arriba"],
  ["hormiga", { luz_arriba: true, luz_abajo: false, placa: "blanca", aumento: 4 }, "hormiga-40x-arriba"],
  ["hormiga", { luz_arriba: false, luz_abajo: true, placa: "cristal", aumento: 2 }, "hormiga-silueta"],
  ["hoja", { luz_arriba: false, luz_abajo: true, placa: "cristal", aumento: 2 }, "hoja-20x-abajo"],
  ["hoja", { luz_arriba: true, luz_abajo: false, placa: "blanca", aumento: 4 }, "hoja-40x-arriba"],
  ["chia", { luz_arriba: true, luz_abajo: false, placa: "negra", aumento: 2 }, "chia-20x-negra"],
  ["chia", { luz_arriba: true, luz_abajo: false, placa: "blanca", aumento: 4 }, "chia-40x-blanca"],
  ["nopal", { luz_arriba: true, luz_abajo: false, placa: "blanca", aumento: 2 }, "nopal-20x"],
  ["nopal", { luz_arriba: true, luz_abajo: false, placa: "blanca", aumento: 4 }, "nopal-40x"],
  // ronda 2 (13 dic): muestras nuevas, solo de foto
  ["abeja", { luz_arriba: true, luz_abajo: false, placa: "blanca", aumento: 2 }, "abeja-20x"],
  ["abeja", { luz_arriba: true, luz_abajo: false, placa: "blanca", aumento: 4 }, "abeja-40x"],
  ["catarina", { luz_arriba: true, luz_abajo: false, placa: "blanca", aumento: 2 }, "catarina-20x"],
  ["catarina", { luz_arriba: true, luz_abajo: false, placa: "blanca", aumento: 4 }, "catarina-40x"],
  ["escarabajo", { luz_arriba: true, luz_abajo: false, placa: "blanca", aumento: 2 }, "escarabajo-20x"],
  ["escarabajo", { luz_arriba: true, luz_abajo: false, placa: "blanca", aumento: 4 }, "escarabajo-40x"],
  ["pluma", { luz_arriba: true, luz_abajo: false, placa: "negra", aumento: 2 }, "pluma-20x"],
  ["pluma", { luz_arriba: true, luz_abajo: false, placa: "negra", aumento: 4 }, "pluma-40x"],
  ["musgo", { luz_arriba: true, luz_abajo: false, placa: "negra", aumento: 2 }, "musgo-20x"],
  ["musgo", { luz_arriba: true, luz_abajo: false, placa: "negra", aumento: 4 }, "musgo-40x"],
];
// cuánto del campo ocupa la muestra: 16 puntos en un anillo al 80 % del radio; cuenta los que no son la placa lisa
const lleno = () => evalua(`(() => { const c = document.getElementById("campo"), g = c.getContext("2d"), R = Math.min(c.width, c.height) / 2 * 0.8; let n = 0;
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, d = g.getImageData(c.width / 2 + Math.cos(a) * R - 6, c.height / 2 + Math.sin(a) * R - 6, 12, 12).data; let mn = 255, mx = 0;
    for (let k = 0; k < d.length; k += 4) { const v = (d[k] + d[k + 1] + d[k + 2]) / 3; mn = Math.min(mn, v); mx = Math.max(mx, v); } if (mx - mn > 6) n++; } return n; })()`);
for (const [m, o, nombre] of escenas) {
  await evalua(`__estereo.ponerMuestra("${m}")`);
  await pon({ ...o, ipd: 60, dioptria: 0, ojo: "ninguno", selVis: o.aumento === 4 ? Math.PI / 2 : 0 });
  for (let i = 0; i < 40 && !(await evalua("__estereo.fotoLista()")); i++) await w(250);   // la foto de cada muestra llega por red
  await enfocar(m); await w(900);
  await foto(`cel-ocular-${nombre}.png`);
  if (nombre === "hoja-20x-abajo" || nombre === "pluma-20x") { const n = await lleno(); anota(`${m} a 20×: la foto llena el campo (antes la hoja era un rectangulito)`, n >= 14, { puntosConTextura: n, de: 16 }); }
  if (/^(abeja|catarina|escarabajo|pluma|musgo)-20x$/.test(nombre)) anota(`muestra nueva: ${m} carga su foto real`, await evalua("__estereo.fotoLista()"));
}
// brillo medio del campo: con la muestra opaca y solo luz de abajo, el centro se ve oscuro (silueta)
const brillo = () => evalua(`(() => { const c = document.getElementById("campo"), g = c.getContext("2d"); const d = g.getImageData(c.width/2 - 20, c.height/2 - 20, 40, 40).data; let s = 0; for (let i = 0; i < d.length; i += 4) s += d[i] + d[i+1] + d[i+2]; return s / (d.length / 4) / 3; })()`);
const nitidez = () => evalua(`(() => { const c = document.getElementById("campo"), g = c.getContext("2d"); const W = 160, d = g.getImageData(c.width/2 - W/2, c.height/2 - W/2, W, W).data; let s = 0; for (let y = 0; y < W; y++) for (let x = 1; x < W; x++) { const i = (y*W + x)*4; s += Math.abs(d[i] - d[i-4]); } return s / (W*W); })()`);
await evalua(`__estereo.ponerMuestra("chia")`); await pon({ luz_arriba: true, luz_abajo: false, placa: "blanca", aumento: 2, selVis: 0, ipd: 60, dioptria: 0, ojo: "ninguno" }); await enfocar("chia"); await w(400);
const bArriba = await brillo(), nEnfocado = await nitidez();
await pon({ altura: 55.4 + 0.85 + 6 }); await w(400);
const nBorroso = await nitidez();
anota("fuera de foco se ve borroso", nBorroso < nEnfocado * 0.7, { enfocado: +nEnfocado.toFixed(2), borroso: +nBorroso.toFixed(2) });
await enfocar("chia");
await pon({ placa: "cristal" }); await evalua("__estereo.luz('arriba', false)"); await evalua("__estereo.luz('abajo', true)"); await w(400);
const bSilueta = await brillo();
anota("luz de abajo con la chía: silueta oscura", bSilueta < bArriba * 0.5, { arriba: Math.round(bArriba), silueta: Math.round(bSilueta) });
anota("error «silueta» en la evidencia", (await evalua("__estereo.sesion().errores?.silueta ?? 0")) >= 1, { sesion: await evalua("JSON.stringify(__estereo.sesion())") });
await evalua("__estereo.luz('abajo', false)"); await evalua("__estereo.luz('arriba', true)");
// zoom de verdad: la hoja a 40× se acerca con + hasta el detalle de la foto original; solo se bajan los cuadros que se ven
await evalua(`__estereo.ponerMuestra("hoja")`); await pon({ luz_arriba: true, luz_abajo: false, placa: "cristal", aumento: 4, selVis: Math.PI / 2, ipd: 60, dioptria: 0, ojo: "ninguno" }); await enfocar("hoja"); await w(600);
const kbMos = () => evalua(`Math.round(performance.getEntriesByType("resource").filter((e) => e.name.includes("/mosaicos/")).reduce((s, e) => s + (e.transferSize || e.encodedBodySize || 0), 0) / 1024)`);
const nHoja = await nitidez(), kb0 = await kbMos(), lupaVis = await evalua('!document.getElementById("o-lupa").hidden');
for (let i = 0; i < 6; i++) { await evalua('document.getElementById("o-lupa-mas").click()'); await w(150); }
await w(1200);
const lupa = await evalua("__estereo.E.lupa"), nLupa = await nitidez(), kb1 = await kbMos();
await foto("cel-ocular-hoja-lupa.png");
anota("lupa: + acerca la foto hasta su detalle y baja solo lo visible", lupaVis && lupa > 1.5 && kb1 - kb0 < 400 && nLupa > 0, { lupa: +lupa.toFixed(2), kbAntes: kb0, kbDespues: kb1, nitidez40: +nHoja.toFixed(2), nitidezLupa: +nLupa.toFixed(2) });
await evalua("__estereo.cambiarAumento(2)"); await w(300);
anota("lupa: al cambiar de aumento vuelve a ×1", (await evalua("__estereo.E.lupa")) === 1);
await evalua(`__estereo.ponerMuestra("chia")`); await pon({ luz_arriba: true, luz_abajo: false, placa: "blanca", aumento: 2, selVis: 0 }); await enfocar("chia"); await w(300);
await pon({ ipd: 72 }); await w(400); await foto("cel-ocular-dos-circulos.png");
anota("tubos abiertos: dos círculos", !(await evalua("__estereo.estado().un_circulo")));
// lección 2: se espera a que el campo se pinte con el estado nuevo y deje de cambiar (el primer desenfoque fuerte arma
// niveles nuevos de la foto y con la PC ocupada tardaba más que los 400 ms fijos de antes: la prueba fallaba sin bug)
const campoNuevo = async () => {
  const n0 = await evalua("__estereo.pintadas()");
  for (let i = 0; i < 100 && (await evalua("__estereo.pintadas()")) < n0 + 2; i++) await w(100);
  let a = await nitidez();
  for (let i = 0; i < 20; i++) { await w(300); const b = await nitidez(); if (b === a) break; a = b; }
  return a;
};
await pon({ ipd: 60, dioptria: 4, ojo: "der" }); const nDiopMal = await campoNuevo(); await foto("cel-ocular-dioptria-mal.png");
await pon({ dioptria: 2 }); const nDiopMedio = await campoNuevo();
await pon({ dioptria: 0 }); const nDiopBien = await campoNuevo();
anota("dioptría movida: el ojo izquierdo se ve borroso", nDiopMal < nDiopBien * 0.8, { mal: nDiopMal, medio: nDiopMedio, bien: nDiopBien });
anota("al girar el anillo de dioptrías el ojo izquierdo se va enfocando", nDiopMal <= nDiopMedio && nDiopMedio < nDiopBien, { mal: nDiopMal, medio: nDiopMedio, bien: nDiopBien });
await pon({ ojo: "izq", dioptria: 4 }); const nDerecho = await campoNuevo();
anota("la dioptría solo mueve el ojo izquierdo: tapado el izquierdo, el derecho sigue nítido", nDerecho > nDiopBien * 0.9, { derecho: nDerecho, bien: nDiopBien });
await pon({ dioptria: 0 });
await pon({ ojo: "ninguno" });

// bug del cel (8 dic): con un ojo tapado el campo quedaba negro. Hormiga, 20×, luz de arriba, placa blanca, enfocada, un
// círculo: el centro del campo (cuadro de 0.6 del círculo, así el cuerpo oscuro de la hormiga no basta para «negro»)
// debe verse con cada ojo tapado casi igual que con los dos; también con la dioptría movida (ahí se ve el lienzo izquierdo).
const brilloCampo = () => evalua(`(() => { const c = document.getElementById("campo"), g = c.getContext("2d"); const L = Math.round(Math.min(c.height * 0.92, c.width * 0.62) * 0.6); const d = g.getImageData(Math.round(c.width/2 - L/2), Math.round(c.height/2 - L/2), L, L).data; let s = 0; for (let i = 0; i < d.length; i += 4) s += d[i] + d[i+1] + d[i+2]; return s / (d.length / 4) / 3; })()`);
await evalua(`__estereo.ponerMuestra("hormiga")`);
await pon({ luz_arriba: true, luz_abajo: false, placa: "blanca", aumento: 2, selVis: 0, ipd: 60, dioptria: 0, ojo: "ninguno", lupa: 1, sx: 0, sy: 0 }); await enfocar("hormiga");
for (let i = 0; i < 20 && !(await evalua("__estereo.fotoLista()")); i++) await w(300);
await w(500);
const bDos = await brilloCampo();
for (const [ojo, dioptria] of [["izq", 0], ["der", 0], ["der", 4], ["izq", 4]]) {
  await pon({ ojo, dioptria }); await w(400);
  const b = await brilloCampo();
  anota(`ojo tapado (${ojo}, dioptría ${dioptria}): el centro del campo no queda negro`, b > 60 && b > bDos * 0.6, { brillo: +b.toFixed(1), dosOjos: +bDos.toFixed(1), unCirculo: await evalua("__estereo.estado().un_circulo") });
  if (ojo === "izq" && dioptria === 0) await foto("cel-ocular-hormiga-ojo-tapado.png");
}
await pon({ ojo: "ninguno", dioptria: 0 });

// perillas del kit con toques reales
async function perilla(c, dx, dy, campo) {
  const q = JSON.parse(await evalua(`JSON.stringify((() => { const el = document.querySelector('#consola [data-control="${c}"]') || [...document.querySelectorAll('#consola .perilla')].find((e) => e.textContent.includes("${c}")); const r = el.getBoundingClientRect(); return { x: r.left + r.width/2, y: r.top + r.height/2 }; })())`));
  const antes = await E(campo);
  await arrastrar(q.x, q.y, dx, dy);
  anota(`perilla del kit: ${c}`, antes !== (await E(campo)), { antes, despues: await E(campo) });
}
// Kit v3: en la vista de oculares el estereoscópico está abajo, de cerca, y sus perillas 3D se giran con el dedo
anota("oculares: el estereoscópico 3D queda abajo del campo", await evalua("(() => { const c = document.querySelector('#lienzo-o canvas'), k = document.getElementById('campo'); return !!c && c.getBoundingClientRect().top >= k.getBoundingClientRect().bottom - 2 && c.getBoundingClientRect().height > 200; })()"));
anota("oculares: las perillas 2D solo están en los controles alternativos (cerrados)", await evalua("(() => { const d = document.getElementById('alternativos'); return !d.open && d.contains(document.getElementById('consola')) && !document.getElementById('consola').checkVisibility({ contentVisibilityAuto: true, visibilityProperty: true }); })()"));
anota("el campo es la foto real de la muestra", await evalua("__estereo.fotoLista()"));
async function perilla3d(c, dx, dy, campo) {
  const q = JSON.parse(await evalua(`JSON.stringify(__estereo.pantallaControl("${c}"))`));
  const antes = await E(campo);
  await arrastrar(q.x, q.y, dx, dy);
  anota(`perilla 3D en los oculares: ${c}`, antes !== (await E(campo)), { antes, despues: await E(campo) });
}
await perilla3d("enfoque", 0, -50, "altura");
await perilla3d("tubos", 30, 0, "ipd");
await perilla3d("dioptrias", 30, 0, "dioptria");
await foto("cel-ocular-3d.png");
await evalua("document.getElementById('alternativos').open = true"); await w(400);
await perilla("enfoque", 0, -70, "altura");
await perilla("tubos", 0, -60, "ipd");
await perilla("dioptrias", 0, -50, "dioptria");
// arrastrar el campo mueve la muestra en la misma dirección (imagen derecha)
{
  const r = JSON.parse(await evalua("JSON.stringify(document.getElementById('campo').getBoundingClientRect())"));
  const sx0 = +(await E("sx"));
  await arrastrar(r.x + r.width / 2, r.y + r.height / 2, 40, 0);
  anota("arrastrar el campo: la muestra va hacia el mismo lado", +(await E("sx")) > sx0, { sx: await E("sx") });
}
await evalua("__estereo.cerrarOcular()"); await w(600);
anota("regresa a la vista normal", (await E("modo")) === '"normal"');

}
// ---------------------------------------------------------------- Guíame con el archivo de datos
// Blindaje (8 dic): Guíame se recorre dos veces. Primero en un cel de 390 × 844 con devicePixelRatio 3 y mirando por
// los oculares (como lo usa el alumno): tras cada paso se revisa (kit-instrumentos/fuentes/blindaje.mjs) que la vista 3D
// no quedó vacía, que el campo no quedó en negro (captura de pantalla; solo cuando hay luz) y que no salió ningún aviso
// de error. Además, con cada ojo tapado.
const paso = async () => JSON.parse(await evalua("JSON.stringify(__estereo.guia())"));
const idPaso = () => evalua("__estereo.paso()?.id ?? null");
// lección 1: lo que se hace tocando una pieza 3D se prueba con el dedo, en el punto donde la pieza se ve (aLaVista)
const vis = async (c) => JSON.parse(await evalua(`JSON.stringify(__estereo.aLaVista("${c}"))`));
const llegue = async () => { for (let t = 0; t < 30 && (await evalua("__estereo.viajando()")); t++) await w(100); };
const tocarPieza = async (c) => { await llegue(); const v = await vis(c); if (v) await toque(v.x, v.y); await w(500); };
const dejarLuz = async (arriba, abajo) => { if ((await E("luz_abajo")) !== String(abajo)) await tocarPieza("interruptor_abajo"); if ((await E("luz_arriba")) !== String(arriba)) await tocarPieza("interruptor_arriba"); };
const META_HORMIGA = 55.4 + 1.35;
async function afinarConDedo() {                     // gira las perillas negras con el dedo hasta enfocar (como el alumno)
  await llegue();
  for (let k = 0; k < 8 && (await idPaso()) === "afina"; k++) {
    const v = await vis("enfoque"); if (!v) break;
    const a0 = +(await E("altura"));
    await arrastrar(v.x, v.y, 0, -14, 4);
    const a1 = +(await E("altura")), porPx = (a1 - a0) / -14;
    if (!porPx || (await idPaso()) !== "afina") continue;
    const dy = Math.max(-160, Math.min(160, (META_HORMIGA - a1) / porPx));
    await arrastrar(v.x, v.y, 0, dy, Math.max(4, Math.round(Math.abs(dy) / 12)));
  }
}
// una predicción o una comparación se contesta tocando su tarjeta: la primera opción, o «Seguir»
async function contestar() {
  const b = JSON.parse(await evalua(`JSON.stringify((() => { const bs = [...document.querySelectorAll("#paso-acciones button")].filter((x) => x.getClientRects().length), b = bs.find((x) => x.textContent.trim() === "Seguir") || bs[0]; if (!b) return null; const r = b.getBoundingClientRect(); const x = r.left + r.width / 2, y = r.top + r.height / 2, e = document.elementFromPoint(x, y); return { x, y, texto: b.textContent.trim(), encima: e === b || b.contains(e) ? null : e && (e.id || e.className || e.tagName) }; })())`));
  if (b) await toque(b.x, b.y); return b;
}
/** @type {Record<string, () => Promise<any>>} */
const HACER = {
  placa: () => pon({ placa: "blanca" }),
  luz: () => dejarLuz(true, false),
  aumento2: () => tocarPieza("selector"),
  tubos: () => pon({ ipd: 60 }),
  enfoca: () => enfocar("hormiga"),
  dioptria: () => pon({ dioptria: 0 }),
  luz_abajo: async () => { await pon({ placa: "cristal" }); await w(400); await dejarLuz(false, true); },
  luz_regresa: () => dejarLuz(true, false),
  aumento4: async () => { await pon({ altura: META_HORMIGA + 0.6 }); await tocarPieza("selector"); },      // a 4× hay que volver a enfocar
  afina: afinarConDedo,
  apaga: () => dejarLuz(false, false),
  regresa: () => tocarPieza("selector"),
};
// Guíame paso a paso, por el id del paso: aguanta que se agreguen pasos. Devuelve los que pidió, en orden
async function recorrer({ fin = "limpia", antes = async (/** @type {string} */ _n) => {}, despues = async (/** @type {string} */ _n) => {}, falla = (/** @type {string} */ n, /** @type {any} */ p) => { anota(`Guíame: paso «${n}»`, false, p); } } = {}) {
  const vistos = [];
  for (let n = await idPaso(); n && n !== fin && vistos.length < 30; n = await idPaso()) {
    vistos.push(n);
    await antes(n);
    let boton = null;
    if (HACER[n]) await HACER[n](); else if (!/^(predice|compara)_/.test(n) || !(boton = await contestar())) { falla(n, { motivo: "la prueba no conoce este paso" }); break; }
    for (let t = 0; t < 30 && (await idPaso()) === n; t++) await w(100);       // con la PC cargada el cuadro tarda
    if ((await idPaso()) === n) {
      falla(n, { ...(await paso()), boton }); await foto(`falla-${n}.png`);
      // la falla ya quedó en rojo; si el botón no se alcanza con el dedo, se oprime por código solo para poder revisar lo que sigue
      if (boton) { await evalua(`[...document.querySelectorAll("#paso-acciones button")].find((x) => x.textContent.trim() === ${JSON.stringify(boton.texto)})?.click()`); await w(500); }
      if ((await idPaso()) === n) break;
    }
    await despues(n);
  }
  return vistos;
}
// 10 dic (Gato no encontró las perillas en el paso de 4×): Guíame completo en 360, 390 y 412 px con DPR 3. En cada paso,
// lo que pide tocar está a la vista (dentro del lienzo, sin nada encima) y la flecha sobre ello. En 360 y 390 desde los
// oculares; en 412, en la vista normal (la cámara va a la vista de la pieza).
const anotaG = anota, fotoG = foto;
// [ancho, alto, por los oculares, DPR, cel]
const AULAS = process.env.PANTALLAS === "aulas";
const ANCHOS = AULAS
  ? [[768, 1024, true, 2, true], [768, 1024, false, 2, true], [1024, 768, true, 2, true], [1024, 768, false, 2, true], [1920, 1080, true, 1, false], [1920, 1080, false, 1, false]]
  : [[360, 800, true, 3, true], [390, 844, true, 3, true], [412, 915, false, 3, true]];
for (const [ANCHO, ALTO, OCULAR, DPR, CEL] of ANCHOS) {
if (SOLO_RESTO || (SOLO_ANCHOS.length && !SOLO_ANCHOS.includes(ANCHO))) continue;
const B390 = OCULAR;
const R = crearRevisor({ cdp, evalua, gancho: "__estereo" });
const NOM = AULAS ? `aula${ANCHO}x${ALTO}-${OCULAR ? "oculares" : "3d"}-` : `cel${ANCHO}-`;
const anota = (t, ok, x) => anotaG(`${t} [${ANCHO} × ${ALTO} @${DPR}${AULAS ? (OCULAR ? ", oculares" : ", vista normal") : ""}]`, ok, x), foto = (a) => fotoG(a.replace(/^cel-/, NOM));
await abrir(ANCHO, ALTO, CEL, undefined, DPR, true);
await evalua("__estereo.abrirGuia(true)"); await w(500);
if (OCULAR) { await evalua("__estereo.abrirOcular()"); for (let i = 0; i < 20 && !(await evalua("__estereo.fotoLista()")); i++) await w(300); await w(900); await R.revisar("al abrir los oculares"); }
if (AULAS) {                                        // nada se sale de la pantalla y los botones visibles miden ≥ 40 px y caben
  const m = JSON.parse(await evalua(`JSON.stringify((() => { const d = document.documentElement, malos = [];
    for (const b of document.querySelectorAll("#app button, #app summary")) { if (!b.offsetParent || b.closest(".e-credito") || (b.tagName !== "SUMMARY" && b.closest("details:not([open])"))) continue;   /* lo de un «Controles alternativos» cerrado no se ve; el crédito de la foto es texto */ const r = b.getBoundingClientRect(); if (r.width === 0) continue;
      if (r.left < -1 || r.right > innerWidth + 1 || r.top < -1 || r.bottom > innerHeight + 1 || Math.min(r.width, r.height) < 40) malos.push((b.id || b.textContent.trim().slice(0, 18)) + ":" + [r.x, r.y, r.width, r.height].map(Math.round).join(",")); }
    return { desborda: d.scrollWidth > innerWidth + 1 || d.scrollHeight > innerHeight + 1, malos }; })())`));
  anota("nada se sale de la pantalla y los botones miden ≥ 40 px", !m.desborda && m.malos.length === 0, m);
}
// lo que pide el paso se ve: espera a que la cámara llegue y mide la pieza y la flecha
const vistaOk = [];
const revisarVista = async (n) => {
  for (let t = 0; t < 30 && (await evalua("__estereo.viajando()")); t++) await w(100);
  await w(250);
  const v = JSON.parse(await evalua("JSON.stringify(__estereo.aLaVista())"));
  if (!v) return;                                   // paso sin pieza (limpiar): sus botones están en la tarjeta
  const ok = v.dentro && v.tocable && v.libre && v.flecha === true;
  vistaOk.push(ok);
  if (!ok) anota(`Guíame: en el paso «${n}» se ve la pieza que hay que tocar y la flecha está sobre ella`, false, v);
  await foto(`cel-guiame-${n}.png`);
};
await foto("cel-guiame-1.png");
let pasoOk = true;
const vistos = await recorrer({
  antes: revisarVista,
  despues: async (n) => {
    await w(500); await R.revisar(`paso «${n}»`);
    if (B390 && (n === "enfoca" || n === "afina")) for (const ojo of ["izq", "der", "ninguno"]) { await pon({ ojo }); await w(600); await R.revisar(`paso «${n}», ojo ${ojo}`); if (ojo === "izq") await foto(`cel-guiame-${n}-ojo-tapado.png`); }
    if (n === "tubos") await foto("cel-guiame-4.png");
  },
  falla: (n, p) => { pasoOk = false; anota(`Guíame: paso «${n}»`, false, p); },
});
const orden = ["placa", "luz", "aumento2", "tubos", "enfoca", "dioptria", "predice_luz", "luz_abajo", "compara_luz", "luz_regresa", "predice_aumento", "aumento4", "afina", "compara_aumento", "apaga", "regresa"].filter((n) => vistos.includes(n));
anota("Guíame: pide predecir antes y comparar después, en su orden", vistos.join() === orden.join() && ["predice_luz", "compara_luz", "predice_aumento", "compara_aumento"].every((n) => vistos.includes(n)), { vistos });
anota("Guíame avanza con lo que se hace, hasta «limpia»", pasoOk && (await idPaso()) === "limpia", { ...(await paso()), id: await idPaso() });
anota("Guíame: en cada paso se ve lo que hay que tocar y la flecha está encima", vistaOk.length >= 6 && vistaOk.every(Boolean), { revisados: vistaOk.length });
await evalua("document.querySelector('#paso-acciones button:nth-child(2)').click()"); await w(300);   // con el dedo: error
anota("limpia con el dedo: error «mancha»", (await evalua("__estereo.sesion().errores?.mancha ?? 0")) >= 1);
await evalua("document.querySelector('#paso-acciones button:nth-child(3)').click()"); await w(300);   // funda sin limpiar: no
anota("no se guarda sin limpiar", !JSON.parse(await E("funda")));
await evalua("document.querySelector('#paso-acciones button:nth-child(1)').click()"); await w(300);
await evalua("document.querySelector('#paso-acciones button:nth-child(3)').click()"); await w(500);
const total = +(await evalua("document.getElementById('pasos-barra-txt').textContent.split('/')[1]"));
anota("Guíame completa: el último paso queda hecho", total > 0 && (await paso()).paso === total, { ...(await paso()), total });
await foto("cel-guiame-listo.png");
if (R) { const r = R.resumen(); anota("blindaje: en todo el Guíame nada queda en negro ni vacío y no sale ningún aviso de error", r.fallas.length === 0 && r.vistas >= 9 && (!OCULAR || r.campos >= 8), r); await evalua("localStorage.clear()"); }
}

if (AULAS || SOLO_GUIA) {                           // solo el Guíame en las pantallas de las aulas
  const malos = res.filter((r) => !r.ok);
  writeFileSync(join(SALIDA, "resultado.json"), JSON.stringify({ fecha: new Date().toISOString(), ok: res.length - malos.length, fallas: malos.length, res }, null, 2));
  console.log(`\n${res.length - malos.length} ok, ${malos.length} fallas`);
  ch.kill(); srv.close(); process.exit(malos.length ? 1 : 0);
}
// ---------------------------------------------------------------- 4× ya puesto: no pide girar el selector (10 dic)
{
  await abrir(390, 844, true, undefined, 3);
  // el orden real: a 2× se enfoca; en el paso de dioptrías el alumno ya giró el selector a 4× (y se desenfocó)
  await evalua("__estereo.abrirGuia(true)"); await evalua("__estereo.abrirOcular()"); await w(800);
  await pon({ luz_arriba: true, placa: "blanca", ipd: 60, ojo: "ninguno" }); await enfocar("hormiga"); await w(800);
  await evalua("__estereo.cambiarAumento(4)"); await pon({ altura: 55.4 + 1.35 + 0.6 }); await w(600);
  const pedidos = await recorrer({ fin: "afina" });                 // dioptrías, la predicción y la prueba de la luz de abajo, y la del aumento
  await pon({ altura: 55.4 + 1.35 + 0.6 }); await llegue(); await w(800);
  const g = JSON.parse(await evalua("JSON.stringify(__estereo.guia())"));
  const txt = await evalua("document.getElementById('o-pista-guia').textContent + ' | ' + document.getElementById('paso-texto').textContent");
  anota("Guíame con el selector ya en 4×: pasa directo a enfocar con las perillas negras (no pide girar el selector)",
    g.control === "enfoque" && !pedidos.includes("aumento4") && /perillas negras de enfoque/.test(txt) && !/selector/.test(txt), { ...g, pedidos, txt });
  const v = JSON.parse(await evalua("JSON.stringify(__estereo.aLaVista())"));
  anota("en ese paso las perillas negras están a la vista y la flecha encima", v && v.dentro && v.tocable && v.libre && v.flecha === true, v);
  await foto("cel390-guiame-ya-en-4x.png");
  // el aumento solo se cambia girando el selector: ni «4×» en la fila ni «Cambiar a 2×» en la barra (van en alternativos)
  const fuera = await evalua("!document.querySelector('.o-fila > #o-aumento') && !!document.querySelector('#alternativos #o-revolver-2') && !document.querySelector('.o-barra #o-revolver-2')");
  anota("el botón del aumento solo está en «Controles alternativos»", fuera);
  // las luces igual (10 dic): se prenden con los interruptores del aparato; «Arriba» y «Abajo» salieron de la fila
  const luces = JSON.parse(await evalua(`(async () => { const a = document.getElementById("o-luz-arriba"), b = document.getElementById("o-luz-abajo"), d = document.getElementById("alternativos");
    const enAlt = !!a && !!b && d.contains(a) && d.contains(b) && !document.querySelector(".o-fila > #o-luz-arriba, .o-fila > #o-luz-abajo");
    const antes = [__estereo.E.luz_arriba, __estereo.E.luz_abajo];
    d.open = true; await new Promise((r) => setTimeout(r, 300));
    const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
    const cabe = ra.width >= 44 && ra.height >= 44 && rb.width >= 44 && rb.height >= 44 && ra.left >= 0 && rb.right <= innerWidth + 0.5 && rb.bottom <= innerHeight + 0.5;
    a.click(); b.click(); for (let q = 0; q < 20 && a.getAttribute("aria-pressed") !== String(__estereo.E.luz_arriba); q++) await new Promise((r) => setTimeout(r, 50));
    const despues = [__estereo.E.luz_arriba, __estereo.E.luz_abajo], oprimidos = [a.getAttribute("aria-pressed"), b.getAttribute("aria-pressed")];
    a.click(); b.click(); d.open = false;
    return JSON.stringify({ enAlt, cabe, antes, despues, oprimidos, a: [Math.round(ra.width), Math.round(ra.height)], abajo: Math.round(rb.bottom), alto: innerHeight }); })()`));
  anota("los botones de luz solo están en «Controles alternativos», caben y funcionan", luces.enAlt && luces.cabe && luces.despues[0] !== luces.antes[0] && luces.despues[1] !== luces.antes[1] && luces.oprimidos[0] === String(luces.despues[0]), luces);
  await evalua("localStorage.clear()");
}

// ---------------------------------------------------------------- Conocer: ficha y recorrido
await abrir(412, 915, true);
await evalua("__estereo.modoConocer(true)"); await evalua("__estereo.ficha('estereo_selector')"); await w(900);
anota("ficha del selector", (await evalua("document.getElementById('ficha-titulo').textContent")).length > 3 && (await evalua("__estereo.seleccion()")) === "estereo_selector");
await foto("cel-ficha.png");
await evalua("__estereo.abrirRecorrido()"); await w(1300);
await foto("cel-recorrido-1.png");
const nPartes = await evalua("__estereo.L.orden.length");
await evalua(`__estereo.irParte(${nPartes - 1})`); await w(1300);
anota("recorrido llega a la última parte", (await evalua("document.getElementById('rec-num').textContent")) === `${nPartes} de ${nPartes}`);
await abrir(1280, 720, false);
await evalua("__estereo.modoConocer(true)"); await evalua("__estereo.ficha('estereo_anillo_dioptrias')"); await w(900);
await foto("pc-ficha.png");

// ---------------------------------------------------------------- Ponte a prueba, reto y evidencia
await abrir(412, 915, true);
await evalua("__estereo.prueba().abrir(true)"); await w(400);
await foto("cel-prueba.png");
const preguntas = await evalua("__estereo.L.preguntas.length");
for (let k = 0; k < preguntas; k++) {
  const ok = await evalua(`__estereo.L.preguntas[${k}][2]`);
  await evalua(`document.querySelectorAll('#prueba-cuerpo .prueba-op')[${ok}].click()`); await w(250);
  await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Siguiente|Ver resultado|Continuar/.test(b.textContent))?.click()"); await w(250);
}
await foto("cel-prueba-final.png");
anota("examen: todas bien", (await evalua("JSON.stringify(__estereo.sesion().examenes.at(-1) || null)")).includes(String(preguntas)), { examen: await evalua("JSON.stringify(__estereo.sesion().examenes.at(-1) || null)") });
await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /reto/i.test(b.textContent))?.click()"); await w(300);
await evalua("[...document.querySelectorAll('#prueba-cuerpo button')].find((b) => /Empezar reto/.test(b.textContent))?.click()"); await w(600);
anota("reto empieza movido", (await E("altura")) === "75" && (await E("muestra")) === '"chia"' && (await evalua("__estereo.prueba().reto.activo")));
await evalua("__estereo.luz('arriba', true)"); await pon({ ipd: 60, dioptria: 0 }); await enfocar("chia"); await evalua("__estereo.cambiarAumento(4)"); await w(800);
anota("reto superado", !(await evalua("__estereo.prueba().reto.activo")) && (await evalua("__estereo.sesion().retos.length")) > 0, { reto: await evalua("JSON.stringify(__estereo.sesion().retos)") });
await foto("cel-reto.png");
await evalua("__estereo.abrirResumen(true)"); await w(400);
await foto("cel-resumen.png");
anota("resumen con errores del archivo de datos", (await evalua("document.getElementById('resumen-lista').textContent")).includes("Luz de abajo"));

// ---------------------------------------------------------------- foto real y cajón
await abrir(412, 915, true);
await evalua("__estereo.abrirOcular()"); await evalua("__estereo.abrirCajon(true)"); await w(400);
await foto("cel-cajon.png");
anota("cajón con 9 muestras", (await evalua("document.querySelectorAll('#cajon-lista button').length")) === 9);
await evalua("__estereo.abrirCajon(false)"); await evalua("__estereo.ponerMuestra('chia')"); await evalua("__estereo.abrirFoto(true)"); await w(1500);
anota("foto real de la chía cargada", await evalua("document.getElementById('foto-img').complete && document.getElementById('foto-img').naturalWidth > 0"));
await foto("cel-foto-real.png");

anota("sin errores en la consola", !consola.length && !(await evalua("(window.__errores || []).length")), { consola: consola.slice(0, 8) });
const malos = res.filter((r) => !r.ok);
writeFileSync(join(SALIDA, "resultado.json"), JSON.stringify({ fecha: new Date().toISOString(), ok: res.length - malos.length, fallas: malos.length, res }, null, 2));
console.log(`\n${res.length - malos.length} ok, ${malos.length} fallas`);
ch.kill(); srv.close(); process.exit(malos.length ? 1 : 0);
