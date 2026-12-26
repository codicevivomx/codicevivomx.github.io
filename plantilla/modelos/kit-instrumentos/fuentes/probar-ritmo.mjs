// probar-ritmo.mjs — Los límites para celular (Gato, 25 dic), contados por fuera del kit: lo que pide y dibuja la página de verdad.
//   node probar-ritmo.mjs <salida> tope      60 cuadros con pantalla de 60, 120 y 144; adornos a 30; cancelar; ?medir
//   node probar-ritmo.mjs <salida> quieto    si nada cambia, no se dibuja (todas las piezas, 3 s quietas; tabla)
//   node probar-ritmo.mjs <salida> marco     escondida, transparente o fuera de pantalla: 0 cuadros, 0 dibujos, callada; al verse, sigue; al quitarla, suelta la tarjeta
//   node probar-ritmo.mjs <salida> lento     CPU frenada 6 veces: cuántos cuadros da cada pieza y qué bajó sola (usa la tarjeta de la PC)
// SEG=10 quieto: cuántos segundos se mira (3 si no se dice); un solo dibujo ya es falla. GUIA=1 quieto: con Guíame abierto, 12 s después (la señal ya debió dejar de moverse). RAIZ=<carpeta plantilla de otra copia> prueba esa copia; PIEZAS=a,b solo esas.
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const AQUI = dirname(fileURLToPath(import.meta.url)), RAIZ = process.env.RAIZ || join(AQUI, "..", "..", ".."), SALIDA = process.argv[2] || join(process.env.TEMP || ".", "ritmo"), MODO = process.argv[3] || "tope";
const I = "interactivos/", TODAS = { probeta: "probeta", balanza: "balanza", dinamometro: "dinamometro", prensa: "prensa-jeringas", termometro: "termometro", ph: "ph", mechero: "mechero", separacion: "separacion", estereoscopio: "estereoscopio", microscopio: "microscopio-demo", clasifica: "clasifica", vacunas: "vacunas", celula: "sub-celula-vegetal/c", paramecio: "sub-paramecio" };
const GUIA = !!process.env.GUIA, SEG = +(process.env.SEG || 3), PIEZAS = (process.env.PIEZAS || Object.keys(TODAS).join(",")).split(","), url = (/** @type {string} */ p) => `${I}${/** @type {any} */ (TODAS)[p] || p}/index.html`;
let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
// Va antes que todo, en cada marco. HZ: la pantalla que se simula (0: la del navegador). Cuenta lo que se entrega y los cuadros con dibujo.
const CUENTA = (/** @type {number} */ hz) => `(() => { const HZ = ${hz}, nativo = window.requestAnimationFrame.bind(window), C = window.__cuenta = { pantalla: 0, d3: 0, d2: 0, gl: [], audio: [] }; let h3 = false, h2 = false, cola = [], id = 0, vivo = false, toca = 0;
  const cierra = () => { if (h3) C.d3++; if (h2) C.d2++; h3 = h2 = false; };
  if (HZ) { const paso = 1000 / HZ, canal = new MessageChannel(); canal.port1.onmessage = () => { if (performance.now() < toca) canal.port2.postMessage(0); else late(); };      // no con setTimeout: en Windows no baja de unos 15 ms y la «pantalla de 144» daba 65
    const late = () => { vivo = false; const t = performance.now(), q = cola; cola = []; C.pantalla++; for (const x of q) try { x[1]?.(t); } catch (e) { setTimeout(() => { throw e; }); } cierra(); if (cola.length) pide(); };
    const pide = () => { if (vivo) return; vivo = true; const t = performance.now(); toca = Math.max(toca + paso, t); canal.port2.postMessage(0); };
    window.requestAnimationFrame = (f) => { cola.push([++id, f]); pide(); return id; }; window.cancelAnimationFrame = (n) => { const x = cola.find((y) => y[0] === n); if (x) x[1] = null; }; }
  else window.requestAnimationFrame = (f) => nativo((t) => { try { f(t); } finally { C.pantalla++; cierra(); } });
  for (const G of [window.WebGL2RenderingContext, window.WebGLRenderingContext]) for (const k of ["drawElements", "drawArrays", "drawElementsInstanced", "drawArraysInstanced"]) { const f = G?.prototype[k]; if (f) G.prototype[k] = function (...a) { h3 = true; return f.apply(this, a); }; }
  for (const k of ["fill", "stroke", "drawImage", "fillRect", "putImageData", "fillText"]) { const f = CanvasRenderingContext2D.prototype[k]; CanvasRenderingContext2D.prototype[k] = function (...a) { if (this.canvas.isConnected) h2 = true; return f.apply(this, a); }; }
  const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { const c = g.call(this, t, ...a); if (c && /webgl/.test(t) && !C.gl.includes(c)) C.gl.push(c); return c; };
  const AC = window.AudioContext; if (AC) window.AudioContext = class extends AC { constructor(...a) { super(...a); C.audio.push(this); } };
})()`;
const LISTA = `!!(document.readyState === "complete" && (!document.getElementById("cargando") || document.getElementById("cargando").hidden))`;
/** abre la pieza ya adentro de la práctica, sin portada ni avisos encima */
const ENTRA = `(async () => { const e = document.getElementById("empezar"); if (e?.offsetParent) e.click(); for (let k = 0; k < 60 && !(${LISTA}); k++) await new Promise((r) => setTimeout(r, 250)); for (const d of document.querySelectorAll("dialog[open]")) d.close(); const p = document.getElementById("pasos"); if (p) p.hidden = true; return true; })()`;
const mide = (/** @type {any} */ A, /** @type {number} */ ms, w = "window") => A.evalua(`(async () => { const V = ${w}, a = { ...V.__cuenta }, r = V.__ritmo?.cuenta || 0, t = performance.now(); await new Promise((x) => setTimeout(x, ${ms})); const s = (performance.now() - t) / 1000, b = V.__cuenta; return JSON.stringify({ pantalla: (b.pantalla - a.pantalla) / s, d3: (b.d3 - a.d3) / s, d2: (b.d2 - a.d2) / s, ritmo: ((V.__ritmo?.cuenta || 0) - r) / s }); })()`).then(JSON.parse);
const r1 = (/** @type {number} */ x) => x.toFixed(1);
const abre = async (/** @type {number} */ hz, /** @type {number} */ puerto, gpu = false) => { const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto, gpu }); await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: CUENTA(hz) }); return A; };

if (MODO === "tope") for (const hz of [60, 120, 144]) {
  const A = await abre(hz, 8301); console.log(`== pantalla de ${hz}`);
  try {
    await A.abrir(url("clasifica") + "?medir", { ancho: 433, alto: 900, listo: LISTA });
    const r = JSON.parse(await A.evalua(`(async () => { let n = 0, ad = 0, no = 0, sale = false; const t0 = performance.now(), huecos = []; let u = 0; const f = (t) => { n++; if (u) huecos.push(t - u); u = t; if (!sale) requestAnimationFrame(f); }; requestAnimationFrame(f); const pideAdorno = window.__ritmo ? (g) => __ritmo.adorno(g) : requestAnimationFrame; const g = () => { ad++; if (!sale) pideAdorno(g); }; pideAdorno(g);
      cancelAnimationFrame(requestAnimationFrame(() => no++)); const id = requestAnimationFrame(() => no++); requestAnimationFrame(() => 0); cancelAnimationFrame(id); const x = pideAdorno(() => no++); cancelAnimationFrame(x); await new Promise((r) => setTimeout(r, 4000)); sale = true; const s = (performance.now() - t0) / 1000; huecos.sort((a, b) => a - b); return JSON.stringify({ cps: n / s, ad: ad / s, no, p95: huecos[Math.floor(huecos.length * 0.95)] }); })()`));
    const pantalla = +(await A.evalua("window.__ritmo ? 1000 / __ritmo.pantalla : 0")); if (hz > 60 && pantalla) ok(Math.abs(pantalla - hz) < hz * 0.12, `la pantalla simulada sí da ${Math.round(pantalla)} por segundo`);
    ok(r.cps <= 61.5 && r.cps >= Math.min(hz, 60) - 5, `cuadros entregados por segundo: ${r1(r.cps)} (tope 60); 95 de cada 100 a menos de ${r1(r.p95)} ms`);
    ok(r.ad <= 31.5 && r.ad >= 25, `adornos: ${r1(r.ad)} por segundo (tope 30)`); ok(r.no === 0, "lo cancelado no corre");
    const m = await A.evalua(`document.getElementById("medidor")?.textContent || ""`); ok(/cps · /.test(m) && /pantalla \d+/.test(m), "?medir se ve: " + m.split("\n").join(" / ")); await A.foto(`medir-${hz}.png`);
  } finally { await A.cerrar(); }
}

if (MODO === "quieto") { const A = await abre(0, 8302);
  try { for (const p of PIEZAS) { try { await A.abrir(url(p) + "?calidad=ligera", { ancho: 433, alto: 900, listo: LISTA }); await A.evalua(ENTRA); if (GUIA) await A.evalua(`(() => { const p = document.getElementById("pasos"), b = [...document.querySelectorAll("button")].find((x) => /^\\s*Guíame/.test(x.textContent) && x.offsetParent); if (p) p.hidden = false; if (b && b.getAttribute("aria-pressed") !== "true") b.click(); return 1; })()`); await A.w(GUIA ? 12000 : 3500); const r = await mide(A, SEG * 1000), q = r.d3 + r.d2 === 0; if (!q) mal++; console.log(`  ${q ? "quieta" : "DIBUJA"}  ${p}: ${SEG} s · 3D ${r1(r.d3)} · 2D ${r1(r.d2)} cuadros por segundo sin tocar nada`); } catch (e) { ok(false, `${p}: ${/** @type {any} */ (e).message}`); } } } finally { await A.cerrar(); } }

if (MODO === "marco") { const A = await abre(0, 8303);
  try { for (const p of process.env.PIEZAS ? PIEZAS : ["probeta", "celula", "ph", "clasifica"]) { console.log(`== ${p}`);
    await A.abrir("interactivos/kit/sonidos/catalogo.json", { ancho: 433, alto: 900 });
    await A.evalua(`(async () => { document.body.innerHTML = '<div id="caja" style="position:fixed;inset:0;background:#fff"><iframe id="m" style="border:0;width:100%;height:100%"></iframe></div>'; const m = document.getElementById("m"), c = document.getElementById("caja"); c.style.visibility = "hidden"; const l = new Promise((r) => { m.onload = r; }); m.src = "/${url(p)}?calidad=ligera"; await l; window.W = m.contentWindow; return true; })()`);
    const lista = await A.evalua(`(async () => { W.eval('document.getElementById("empezar")?.click()'); for (let k = 0; k < 100; k++) { if (W.eval(${JSON.stringify(LISTA)})) return k * 200; await new Promise((r) => setTimeout(r, 200)); } return -1; })()`);
    ok(lista >= 0, `abierta con el marco escondido, carga completa (${lista} ms)`); await A.w(11500);
    let r = await mide(A, 2000, "W"); ok(r.pantalla === 0 && r.d3 === 0 && r.d2 === 0, `escondida desde el principio, ya sin sus primeros cuadros: ${r1(r.pantalla)} cuadros, ${r1(r.d3 + r.d2)} dibujos por segundo`);
    await A.evalua(`caja.style.visibility = ""; W.eval(${JSON.stringify(ENTRA)})`); const t0 = Date.now(); await A.w(400); do { r = await mide(A, 1500, "W"); } while (r.pantalla <= 5 && Date.now() - t0 < 15000);   // sin tocarla: por software, el primer dibujo puede tardar segundos
    const viva = r.pantalla; ok(viva > 5, `al verse, sigue sola: ${r1(r.pantalla)} cuadros por segundo, medidos a los ${r1((Date.now() - t0) / 1000)} s`); await A.foto(`marco-${p}.png`);
    await A.toque(216, 450, 300); const suena = await A.evalua(`W.__cuenta.audio.map((a) => a.state).join(",")`);
    for (const [como, pon, quita] of [["transparente", `caja.style.opacity = "0"`, `caja.style.opacity = ""`], ["fuera de la pantalla", `caja.style.transform = "translateX(140%)"`, `caja.style.transform = ""`], ["sin caja (display)", `caja.style.display = "none"`, `caja.style.display = ""`]]) {
      await A.evalua(pon + "; 1"); await A.w(700); r = await mide(A, 1200, "W"); const audio = await A.evalua(`W.__cuenta.audio.map((a) => a.state).join(",")`);
      ok(r.pantalla === 0 && r.d3 + r.d2 === 0 && !/running/.test(audio), `${como}: ${r1(r.pantalla)} cuadros, ${r1(r.d3 + r.d2)} dibujos; sonido ${suena || "sin abrir"} → ${audio || "sin abrir"}`);
      await A.evalua(quita + "; 1"); await A.w(500); r = await mide(A, 800, "W"); ok(r.pantalla > 5, `  y vuelve: ${r1(r.pantalla)} cuadros por segundo`); }
    const q = JSON.parse(await A.evalua(`(async () => { const gl = W.__cuenta.gl.slice(), au = W.__cuenta.audio.slice(); document.getElementById("m").remove(); await new Promise((r) => setTimeout(r, 400)); return JSON.stringify({ n: gl.length, vivas: gl.filter((g) => !g.isContextLost()).length, suena: au.filter((a) => a.state === "running").length }); })()`));
    ok(q.vivas === 0 && q.suena === 0, `al quitar el marco: ${q.vivas} tarjetas vivas de ${q.n}, ${q.suena} sonidos abiertos`);
  } const e = A.consola.filter((/** @type {string} */ x) => !/WebGL|GPU stall|Context Lost|CONTEXT_LOST/i.test(x)); ok(!e.length, `consola limpia ${e.slice(0, 3).join(" | ").slice(0, 300)}`); } finally { await A.cerrar(); } }

// La vista se mueve en cada cuadro: el dedo baja de verdad y los movimientos salen de la página, para no medir lo que tarda la prueba en mandarlos.
// Las del molde no giran: ahí se pide el dibujo completo en cada cuadro. Se cuentan los cuadros que dibujaron; si casi no hubo, no se movió y no vale.
const MUEVE = (/** @type {number} */ ms) => `(async () => { const C = __cuenta, M = window.__pieza?.motores?.Tlahcuilo, D = window.__dedo, d = C.d3, t0 = performance.now(); await new Promise((fin) => { let k = 0; const f = () => { const t = performance.now() - t0; if (t > ${ms}) return fin(0); k++;
  if (M) M.despierta ? M.despierta() : M.pedir(); else D?.en.dispatchEvent(new PointerEvent("pointermove", { pointerId: D.id, pointerType: D.tipo, isPrimary: true, buttons: 1, bubbles: true, cancelable: true, clientX: D.x + 90 * Math.sin(k / 9), clientY: D.y + 30 * Math.sin(k / 7) })); requestAnimationFrame(f); }; requestAnimationFrame(f); }); return (C.d3 - d) * 1000 / (performance.now() - t0); })()`;
if (MODO === "lento") { const A = await abre(144, 8304, true); console.log("pieza · cuadros dibujados por segundo con la vista moviéndose, cada 2 s · qué bajó sola");
  try { for (const p of PIEZAS) { try { await A.cdp("Emulation.setCPUThrottlingRate", { rate: 1 }); await A.cdp("Storage.clearDataForOrigin", { origin: `http://localhost:${8304 + +(process.env.TURNO_DESFASE || 0)}`, storageTypes: "all" }); await A.abrir(url(p) + "?bienvenida=0", { ancho: 433, alto: 961, dpr: 2.8, listo: LISTA }); await A.evalua(ENTRA);
    for (let k = 0; k < 80 && p === "probeta-modelo" && !(await A.evalua(`document.getElementById("app").dataset.agua === "lista"`)); k++) await A.w(250);
    await A.w(800); await A.evalua(`([...document.querySelectorAll("button")].find((b) => /^\\s*(Por mi cuenta|Saltar)\\s*$/.test(b.textContent) && b.offsetParent)?.click(), addEventListener("pointerdown", (e) => { window.__dedo = { id: e.pointerId, tipo: e.pointerType, en: e.target, x: e.clientX, y: e.clientY }; }, true), 1)`); await A.w(1500);
    // un lugar de donde sí se mueva algo: se prueba con el procesador normal
    let lugar = /** @type {number[] | null} */ (null); for (const q of [[60, 330], [380, 330], [216, 300], [40, 560], [390, 620]]) { await A.puntero("abajo", q[0], q[1]); const v = await A.evalua(MUEVE(500)); await A.puntero("arriba", q[0], q[1]); await A.w(300); if (v > 20) { lugar = q; break; } }
    if (!lugar) { ok(false, `${p}: no se movió nada, no vale la medida`); await A.foto(`lento-${p}.png`); continue; }
    await A.cdp("Emulation.setCPUThrottlingRate", { rate: 6 }); await A.puntero("abajo", lugar[0], lugar[1]); const t = /** @type {number[]} */ ([]); for (let v = 0; v < 8 || (v < 18 && Math.min(...t.slice(-2)) < 45); v++) t.push(await A.evalua(MUEVE(2000)));      // si va lenta, se le da tiempo de bajar sola hasta donde pueda
    await A.puntero("arriba", lugar[0], lugar[1]);
    const d = JSON.parse(await A.evalua(`JSON.stringify({ h: (window.__calidad?.historia || []).slice(1).map((x) => x.razon), n: window.__calidad?.nivel, tla: window.__tlahcuilo?.nivel, dpr: window.__calidad?.dpr() })`));
    ok(Math.min(...t.slice(-2)) >= 45, `${p}: ${t.map((x) => Math.round(x)).join(" ")} · ${d.h.length ? d.h.join(" → ") : d.n ? "nada" : "no usa la calidad del kit"} · queda ${d.tla || d.n || "?"} a ${d.dpr ? d.dpr.toFixed(2) : "?"} px por px`); await A.foto(`lento-${p}.png`);
  } catch (e) { ok(false, `${p}: ${/** @type {any} */ (e).message}`); } } } finally { await A.cerrar(); } }
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); process.exit(mal ? 1 : 0);
