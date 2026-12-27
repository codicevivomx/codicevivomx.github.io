// probar-yollotl-pieza.mjs — kit/yollotl.js en Chrome con una pieza de verdad, sin conectarla: la prueba lo mete en el marco. No mide velocidad.
//   node probar-yollotl-pieza.mjs <salida> tapada    tapada 10 s: 0 dibujos y callada; al destaparla sigue y se ve igual
//   node probar-yollotl-pieza.mjs <salida> vida      10 veces abrir y cerrar: un solo marco, 0 tarjetas vivas al cerrar; memoria de cada vuelta
//   PIEZA=probeta-modelo (la de fábrica) · VUELTAS=10 · siempre con turno.mjs
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), SALIDA = process.argv[2] || join(process.env.TEMP || ".", "yollotl"), MODO = process.argv[3] || "tapada", PIEZA = process.env.PIEZA || "probeta-modelo", VUELTAS = +(process.env.VUELTAS || 10);
let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
// va antes que todo en cada marco: cuenta los cuadros con dibujo, los sonidos abiertos y, en la página, todas las tarjetas
const CUENTA = `(() => { const C = window.__cuenta = { d: 0, audio: [] }, T = top.__tarjetas ||= []; let si = false; const n = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = (f) => n((t) => { si = false; try { f(t); } finally { if (si) C.d++; } });
  for (const G of [window.WebGL2RenderingContext, window.WebGLRenderingContext]) for (const k of ["drawElements", "drawArrays", "drawElementsInstanced", "drawArraysInstanced"]) { const f = G?.prototype[k]; if (f) G.prototype[k] = function (...a) { si = true; return f.apply(this, a); }; }
  for (const k of ["fill", "stroke", "drawImage", "fillRect", "putImageData", "fillText"]) { const f = CanvasRenderingContext2D.prototype[k]; CanvasRenderingContext2D.prototype[k] = function (...a) { if (this.canvas.isConnected) si = true; return f.apply(this, a); }; }
  const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { const c = g.call(this, t, ...a); if (c && /webgl/.test(t) && !T.includes(c)) T.push(c); return c; };
  const AC = window.AudioContext; if (AC) window.AudioContext = class extends AC { constructor(...a) { super(...a); C.audio.push(this); } }; })()`;
const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8312 });
/** abre la pieza con el puesto y le mete Yollotl; regresa cuando ya se ve */
const ABRE = `(async () => { await U.abrir({ url: "/interactivos/${PIEZA}/index.html?calidad=ligera&bienvenida=0", pon: (m) => { m.style.cssText = "position:fixed;inset:0;width:100%;height:100%;border:0"; document.body.append(m); } }); window.W = U.marco.contentWindow;
  const espera = async (f) => { for (let k = 0; k < 200; k++) { try { if (f()) return true; } catch { /* todavía carga */ } await new Promise((r) => setTimeout(r, 150)); } return false; };
  const lista = await espera(() => { W = U.marco.contentWindow; const d = W.document, c = d.getElementById("cargando"); return d.readyState === "complete" && d.body.childElementCount && (!c || c.hidden); }); if (!lista) return "no abrió";
  W.document.getElementById("empezar")?.offsetParent && W.document.getElementById("empezar").click(); await espera(() => !W.document.getElementById("cargando") || W.document.getElementById("cargando").hidden);
  await W.eval('import("/interactivos/kit/yollotl.js").then((m) => { m.crearYollotl({ pieza: "${PIEZA}" }).lista(); })'); return "lista"; })()`;
const dibujos = (/** @type {number} */ ms) => A.evalua(`(async () => { const a = W.__cuenta.d; await new Promise((r) => setTimeout(r, ${ms})); return W.__cuenta.d - a; })()`);
const sonidos = () => A.evalua(`W.__cuenta.audio.map((a) => a.state).join(",") || "sin abrir"`), vivas = () => A.evalua("__tarjetas.filter((g) => !g.isContextLost()).length");
try {
  await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: CUENTA }); await A.abrir("interactivos/kit/sonidos/catalogo.json", { ancho: 433, alto: 900 });
  await A.evalua(`(async () => { document.body.innerHTML = ""; window.U = (await import("/interactivos/kit/yollotl.js")).crearPuesto(); return 1; })()`);
  if (MODO === "tapada") {
    ok(await A.evalua(ABRE) === "lista", `${PIEZA}: abre con el puesto`); await A.w(2500); await A.toque(216, 450, 300); await A.w(1500); await A.foto("1-antes.png"); const s0 = await sonidos();
    // la pieza quieta no dibuja: se le pide un dibujo en cada cuadro, para que «0» sea de Yollotl y no de que estaba quieta
    await A.evalua(`W.eval('(() => { const c = document.createElement("canvas"); c.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;opacity:0.01"; document.body.append(c); const x = c.getContext("2d"), f = () => { x.fillRect(0, 0, 1, 1); requestAnimationFrame(f); }; f(); window.__quita = () => c.remove(); return 1; })()')`);
    const viva = await dibujos(1500); ok(viva > 5, `a la vista dibuja: ${viva} cuadros en 1.5 s`);
    await A.evalua("(U.tapar(true), 1)"); await A.w(300); const n = await dibujos(10000), s1 = await sonidos(), e = await A.evalua("W.__yollotl.estado");
    ok(e === "tapada" && n === 0, `${e} 10 s: ${n} dibujos`); ok(!/running/.test(s1), `sonido: ${s0} → ${s1}`);
    await A.evalua("(U.tapar(false), 1)"); await A.w(500); const v = await dibujos(1500), s2 = await sonidos(); ok(v > 5, `al destaparla sigue: ${v} cuadros en 1.5 s`); ok(!/running/.test(s0) || /running/.test(s2), `y vuelve a sonar: ${s2}`);
    await A.evalua("W.__quita(); 1"); await A.w(800); await A.foto("2-despues.png"); console.log("     compara 1-antes.png y 2-despues.png: deben verse iguales");
  } else {
    const memoria = async () => { await A.cdp("HeapProfiler.collectGarbage"); await A.w(300); return Math.round((await A.cdp("Runtime.getHeapUsage")).result.usedSize / 1048576); }, M = [];
    for (let k = 1; k <= VUELTAS; k++) {
      const r = await A.evalua(ABRE), dentro = await vivas(), marcos = await A.evalua(`document.querySelectorAll("iframe").length`); await A.w(400);
      const c = await A.evalua("U.cerrar().then((r) => JSON.stringify(r))"), quedan = await A.evalua(`document.querySelectorAll("iframe").length`), t = await vivas(); await A.evalua("(__tarjetas.length = 0, window.W = null, 1)"); M.push(await memoria());
      ok(r === "lista" && marcos === 1 && quedan === 0 && t === 0 && JSON.parse(c)?.contesto, `vuelta ${k}: ${r} · ${marcos} marco y ${dentro} tarjetas abiertas · al cerrar ${quedan} marcos y ${t} tarjetas · ${c} · ${M.at(-1)} MB`);
    }
    if (VUELTAS > 3) ok(M.at(-1) <= M[2] * 1.15 + 3, `memoria del código, de la tercera a la última vuelta: ${M[2]} → ${M.at(-1)} MB`);
  }
  const e = A.consola.filter((/** @type {string} */ x) => !/WebGL|GPU stall|Context Lost|CONTEXT_LOST/i.test(x)); ok(!e.length, `consola limpia ${e.slice(0, 3).join(" | ").slice(0, 300)}`);
} catch (e) { ok(false, String(/** @type {any} */ (e).stack || e).slice(0, 500)); } finally { await A.cerrar(); }
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); process.exit(mal ? 1 : 0);
