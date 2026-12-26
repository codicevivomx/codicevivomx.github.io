// probar-tarjeta.mjs — El celular le quita la tarjeta gráfica a la página (en el iPhone pasa al cambiar de app). Dos casos, en cada pieza con 3D:
//   vuelve     se pierde y regresa a los 0.8 s: la pieza dibuja otra vez, sin recargar y sin aviso de error
//   no vuelve  no regresa: la página se abre de nuevo sola (3 s a la vista) y queda dibujando; una segunda vez seguida ya no recarga, sale el aviso
//   turno.mjs "probar-tarjeta" "node probar-tarjeta.mjs <salida>"      RAIZ=<plantilla de otra copia> · PIEZAS=a,b
import { dirname, join } from "node:path"; import { fileURLToPath } from "node:url"; import { arrancar } from "./probador.mjs";
const RAIZ = process.env.RAIZ || join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), SALIDA = process.argv[2] || join(process.env.TEMP || ".", "tarjeta");
const PIEZAS = (process.env.PIEZAS || "probeta,balanza,dinamometro,prensa-jeringas,termometro,ph,mechero,separacion,estereoscopio,microscopio-demo,entrar-celula").split(",");
let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8306 });
await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: `(() => { window.__abrio = Math.random(); window.__gl = []; window.__dib = 0; const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { const c = g.call(this, t, ...a); if (c && /webgl/.test(t) && !__gl.includes(c)) __gl.push(c); return c; };
  for (const G of [WebGL2RenderingContext, WebGLRenderingContext]) for (const k of ["drawElements", "drawArrays", "drawElementsInstanced", "drawArraysInstanced"]) { const f = G.prototype[k]; if (f) G.prototype[k] = function (...a) { if (this.canvas.isConnected && !this.isContextLost()) __dib++; return f.apply(this, a); }; } })()` });
const LISTA = `!!(document.readyState === "complete" && (!document.getElementById("cargando") || document.getElementById("cargando").hidden))`;
const entra = async () => { await A.evalua(`(() => { const b = ["empezar", "b-haz"].map((id) => document.getElementById(id)).find((x) => x?.offsetParent); b?.click(); return b ? 1 : 0; })()`); for (let k = 0; k < 60 && !(await A.evalua(`${LISTA} && __dib > 0`)); k++) await A.w(250); await A.w(800); };
const pierde = `(() => { window.__x = __gl.filter((g) => g.canvas.isConnected && !g.isContextLost()).map((g) => g.getExtension("WEBGL_lose_context")); __x.forEach((x) => x.loseContext()); return __x.length; })()`;
/** ¿dibuja si se le mueve la vista? */
const dibuja = async () => { const a = await A.evalua("__dib"); await A.arrastrar(120, 420, 90, 20, 8, 30); await A.w(500); return (await A.evalua("__dib")) - a; };
try { for (const p of PIEZAS) { try {
  await A.cdp("Storage.clearDataForOrigin", { origin: "http://localhost:" + (8306 + +(process.env.TURNO_DESFASE || 0)), storageTypes: "all" }); await A.abrir(`interactivos/${p}/index.html?calidad=ligera`, { ancho: 433, alto: 900, listo: LISTA }); await A.evalua("sessionStorage.clear(), 1"); await entra();
  const id = await A.evalua("__abrio"), n = await A.evalua(pierde); await A.w(800); const antes = await A.evalua("__dib"); await A.evalua("__x.forEach((x) => x.restoreContext()), 1"); await A.w(2500); const sola = (await A.evalua("__dib")) - antes;      // sola: sin tocar nada, o en reposo se queda en blanco
  let d = await dibuja(); const av = await A.evalua(`(window.__avisosError || []).join(" | ")`); ok(n > 0 && sola > 0 && (await A.evalua("__abrio")) === id && !av, `${p}, vuelve: ${n} tarjeta(s), ${sola} dibujos sin tocar y ${d} al mover la vista, sin recargar${av ? " · AVISO " + av : ""}`);
  await A.evalua(pierde); let k = 0; while ((await A.evalua("window.__abrio").catch(() => id)) === id && k++ < 30) await A.w(300); await A.w(1200); await entra(); d = await A.evalua("__dib"); ok(k < 30 && d > 0, `${p}, no vuelve: ${k < 30 ? `se abrió sola en ${(k * 0.3).toFixed(1)} s` : "no se abrió"} y dibuja (${d})`);
  const id2 = await A.evalua("__abrio"); await A.evalua(pierde); await A.w(5200); ok((await A.evalua("__abrio")) === id2, `${p}, otra vez seguida: no se queda recargando · ${await A.evalua(`(window.__avisosError || []).length ? "sale el aviso" : "sin aviso"`)}`);
} catch (e) { ok(false, `${p}: ${/** @type {any} */ (e).message}`); } } } finally { await A.cerrar(); }
console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
