// probar-sesion.mjs — Una sesión larga en la muestra (límites para celular de Gato, 25 dic): 10 minutos seguidos, abriendo y cerrando las cuatro
// prácticas tres veces, con la CPU frenada 6 veces y una pantalla de 144. Falla si al cerrar queda un marco o una tarjeta viva, o si la memoria crece.
//   turno.mjs --medida "probar-sesion" "node probar-sesion.mjs <raíz del repositorio con la muestra> <salida> [segundos por práctica, 45]"
import { execFileSync } from "node:child_process"; import { arrancar } from "./probador.mjs";
const [RAIZ, SALIDA, SEG = "45"] = process.argv.slice(2), CUALES = ["probeta", "celula", "canal", "flama"], PUERTO = 8310;
const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: PUERTO, gpu: true }); let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: `(() => { const T = top.__tarjetas ||= [], g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { const c = g.call(this, t, ...a); if (c && /webgl/.test(t) && !T.some((x) => x.c === c)) T.push({ c, marco: window !== top }); return c; };
  let q = [], id = 0, vivo = false, toca = 0; const paso = 1000 / 144, canal = new MessageChannel(); canal.port1.onmessage = () => { if (performance.now() < toca) return canal.port2.postMessage(0); vivo = false; const t = performance.now(), x = q; q = []; for (const y of x) try { y[1]?.(t); } catch (e) { setTimeout(() => { throw e; }); } if (q.length) pide(); };
  const pide = () => { if (vivo) return; vivo = true; const t = performance.now(); toca = Math.max(toca + paso, t); canal.port2.postMessage(0); };
  window.requestAnimationFrame = (f) => { q.push([++id, f]); pide(); return id; }; window.cancelAnimationFrame = (n) => { const x = q.find((y) => y[0] === n); if (x) x[1] = null; }; })()` });
// la memoria de verdad: la de todos los procesos de este Chrome (página y tarjeta gráfica), en MB
const nav = new WebSocket((await (await fetch(`http://127.0.0.1:${PUERTO + +(process.env.TURNO_DESFASE || 0) + 1336}/json/version`)).json()).webSocketDebuggerUrl); await new Promise((r) => nav.addEventListener("open", r)); let nid = 0;
const pids = () => new Promise((r) => { const i = ++nid, oye = (/** @type {any} */ e) => { const m = JSON.parse(e.data); if (m.id === i) { nav.removeEventListener("message", oye); r(m.result.processInfo); } }; nav.addEventListener("message", oye); nav.send(JSON.stringify({ id: i, method: "SystemInfo.getProcessInfo" })); });
async function memoria() { for (let k = 0; k < 3; k++) { await A.cdp("HeapProfiler.collectGarbage"); await A.w(400); } const m = Object.fromEntries((await A.cdp("Performance.getMetrics")).result.metrics.map((/** @type {any} */ x) => [x.name, x.value])), P = /** @type {any[]} */ (await pids());
  const mb = (/** @type {any[]} */ l) => l.length ? Math.round(+execFileSync("powershell", ["-NoProfile", "-Command", `(Get-Process -Id ${l.map((x) => x.id).join(",")} -ErrorAction SilentlyContinue | Measure-Object PrivateMemorySize64 -Sum).Sum`]).toString() / 1048576) : 0;
  return { js: Math.round(m.JSHeapUsedSize / 1048576), nodos: m.Nodes, docs: m.Documents, pagina: mb(P.filter((x) => x.type === "renderer")), grafica: mb(P.filter((x) => /gpu/i.test(x.type))) }; }
try {
  await A.cdp("Performance.enable"); await A.abrir("plantilla/muestra/index.html?medir", { ancho: 433, alto: 961, dpr: 2.8, listo: "!!window.__muestra" }); await A.w(9000); await A.cdp("Emulation.setCPUThrottlingRate", { rate: 6 });
  const t0 = Date.now(), M = [await memoria()]; console.log("al abrir", JSON.stringify(M[0]));
  for (let v = 1; v <= 3; v++) { for (const p of CUALES) {
    await A.evalua(`(__muestra.abre("${p}"), 1)`); let k = 0; while (!(await A.evalua(`!!document.getElementById("practica")?.classList.contains("lista")`)) && k++ < 120) await A.w(250); await A.w(1500);
    const lee = async () => JSON.parse(await A.evalua(`(() => { const w = document.querySelector("#practica iframe")?.contentWindow; return JSON.stringify({ n: w?.__ritmo?.cuenta || 0, t: performance.now(), h: (w?.__calidad?.historia || []).slice(1).map((x) => x.razon), dib: w?.__calidad?.dibujados || 0 }); })()`));
    const r = []; let a = await lee(); const fin = Date.now() + +SEG * 1000; for (let i = 0; Date.now() < fin; i++) { if (i % 60 === 0) await A.puntero("abajo", 216, 380); await A.puntero("mover", 216 + 80 * Math.sin(i / 9), 380 + 40 * Math.cos(i / 7)); if (i % 60 === 59) await A.puntero("arriba", 216, 380); await A.w(30); const b = await lee(); if (b.t - a.t > 5000) { r.push(Math.round((b.n - a.n) * 1000 / (b.t - a.t))); a = b; } }
    await A.puntero("arriba", 216, 380); a = await lee(); if (v !== 2) await A.foto(`sesion-${v}-${p}.png`);
    await A.evalua("(history.back(), 1)"); k = 0; while ((await A.evalua(`document.querySelectorAll("#practica iframe").length`)) && k++ < 40) await A.w(250); await A.w(1200);
    const q = JSON.parse(await A.evalua(`JSON.stringify({ m: document.querySelectorAll("iframe").length, g: __tarjetas.filter((x) => x.marco && !x.c.isContextLost()).length })`)); await A.evalua("(__tarjetas.splice(0, 1e9, ...__tarjetas.filter((x) => !x.c.isContextLost())), 1)");
    ok(!q.m && !q.g && r.some((/** @type {any} */ x) => +x > 0), `vuelta ${v}, ${p}: cuadros por segundo cada 5 s ${r.join(" ")}${r.some((/** @type {any} */ x) => +x > 0) ? "" : " · NO ABRIÓ"}${a.h.length ? ` · bajó: ${a.h.join(" → ")}` : ""} · al cerrar ${q.m} marcos y ${q.g} tarjetas vivas`); }
    M.push(await memoria()); console.log(`vuelta ${v} (${((Date.now() - t0) / 6e4).toFixed(1)} min)`, JSON.stringify(M.at(-1))); }
  const [, a, , c] = M; ok(c.js <= a.js * 1.1 + 2 && c.docs <= a.docs + 1, `memoria del código, de la primera a la tercera vuelta: ${a.js} → ${c.js} MB; documentos ${a.docs} → ${c.docs}`); ok(c.pagina <= a.pagina * 1.12 + 10, `memoria de la página: ${a.pagina} → ${c.pagina} MB`); ok(c.grafica <= a.grafica * 1.12 + 10, `memoria de la tarjeta gráfica: ${a.grafica} → ${c.grafica} MB`);
  if (A.consola.length) console.log("consola:", [...new Set(A.consola)].slice(0, 6).join(" | ").slice(0, 700));
} catch (e) { ok(false, String(/** @type {any} */ (e).stack || e)); } finally { nav.close(); await A.cerrar(); }
console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
