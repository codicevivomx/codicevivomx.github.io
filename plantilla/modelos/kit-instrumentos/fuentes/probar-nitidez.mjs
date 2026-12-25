// Tlahcuilo: el cuadro nítido en reposo (kit/nitidez.js). Con turno.mjs.
// Comprueba que entra con la vista quieta, que se quita al volver a dibujar, que ningún cuadro sale vacío y que sobrevive a cambiar de tamaño;
// mide lo que tarda en entrar y en quitarse, también con el procesador frenado 4 veces (no sustituye un celular de verdad).
//   node probar-nitidez.mjs [carpeta] [ids separados por coma]
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const R = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), SAL = process.argv[2] || join(tmpdir(), "carril-A", "nitidez"), ids = (process.argv[3] || "termometro,separacion").split(",");
let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(`  ${c ? "ok " : "MAL"} ${t}`); if (!c) mal++; };
// pinta algo: cuántos de 4 000 puntos del lienzo tienen alfa, leídos en la misma tarea en que se dibujó
const MEDIR = `(() => { const T = __tlahcuilo, c = document.querySelector("canvas[data-engine]"), gl = c.getContext("webgl2"), N = T.nitidez;
  const hay = () => { const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, p = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, p); let n = 0; const s = Math.max(1, Math.floor(w * h / 4000)); for (let i = 0; i < w * h; i += s) if (p[i * 4 + 3]) n++; return n; };
  const punto = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)), med = (a) => a.sort((x, y) => x - y)[a.length >> 1];
  const normal = [], regreso = []; N.apagar(); T.dibujar(); punto();
  for (let i = 0; i < 12; i++) { const t = performance.now(); T.dibujar(); punto(); normal.push(performance.now() - t); }
  const pintadoN = hay(); return { ancho: gl.drawingBufferWidth, css: c.clientWidth, normal: med(normal), pintadoN }; })()`;
for (const id of ids) {
  const A = await arrancar({ raiz: R, salida: SAL, puerto: 8059 });
  try {
    await A.abrir(`${id}/index.html?captura=1&calidad=ligera`, { ancho: 390, alto: 844, dpr: 2, listo: "!!window.__tlahcuilo && !!__tlahcuilo.nivel" }); await A.w(2500);
    console.log(`== ${id} 390 × 844`);
    ok(!(await A.evalua("__tlahcuilo.nitidez.activa")), "apagado si la pieza no lo pide");
    const m = await A.evalua(MEDIR); await A.foto(`${id}-sin.png`);
    await A.evalua("(__tlahcuilo.nitidez.prender(), 1)"); await A.w(1200);
    const n = await A.evalua(`(() => { const N = __tlahcuilo.nitidez, c = document.querySelector("canvas[data-engine]"); return { nitido: N.nitido, ms: N.ms, lento: N.lento, ancho: c.width, css: c.clientWidth }; })()`);
    console.log(`     cuadro normal ${m.normal.toFixed(1)} ms · el nítido ${n.ms?.toFixed(1)} ms`);
    ok(n.nitido || n.lento, `con la vista quieta entra (${n.ancho} puntos de ancho para ${n.css} px${n.lento ? "; lento: ya no se repite" : ""})`); await A.foto(`${id}-con.png`);
    // al volver a moverse: el mismo cuadro regresa a sus puntos y sale pintado
    const v = await A.evalua(`(() => { const T = __tlahcuilo, c = document.querySelector("canvas[data-engine]"), gl = c.getContext("webgl2"), t = performance.now(); T.dibujar(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); const ms = performance.now() - t, w = c.width, h = c.height, p = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, p); let q = 0; for (let i = 3; i < p.length; i += 4) if (p[i]) q++; return { ms, ancho: c.width, pintados: q, nitido: T.nitidez.nitido }; })()`);
    ok(!v.nitido && Math.abs(v.ancho - m.ancho) < 2 && v.pintados > 1000, `al dibujar otra vez regresa a ${v.ancho} puntos y el cuadro sale pintado (${v.ms.toFixed(1)} ms)`);
    // de seguido: nunca entra a media acción
    const s = await A.evalua(`new Promise((r) => { const T = __tlahcuilo, c0 = T.nitidez.cuadros, t0 = performance.now(); const f = () => { T.dibujar(); performance.now() - t0 < 1200 ? requestAnimationFrame(f) : r(T.nitidez.cuadros - c0); }; f(); })`);
    ok(s === 0, "mientras se dibuja de seguido no entra ninguno");
    await A.w(900);
    const r = await A.evalua(`new Promise((r) => { const c = document.querySelector("canvas[data-engine]"), e = c.parentElement; e.style.height = (e.clientHeight - 40) + "px"; setTimeout(() => r({ nitido: __tlahcuilo.nitidez.nitido, w: c.width / c.clientWidth, h: c.height / c.clientHeight }), 1200); })`);
    ok(Math.abs(r.w - r.h) < 0.03, `tras cambiar de tamaño el lienzo no queda estirado (${r.w.toFixed(2)} y ${r.h.toFixed(2)} puntos por px)`);
    await A.cdp?.("Emulation.setCPUThrottlingRate", { rate: 4 }).catch(() => {});
    const k = await A.evalua(`new Promise((r) => { const T = __tlahcuilo, N = T.nitidez, gl = document.querySelector("canvas[data-engine]").getContext("webgl2"), px = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)), entra = [], sale = []; let i = 0; const f = () => { N.ms = null; N.lento = false; T.dibujar(); setTimeout(() => { entra.push(N.ms); const t = performance.now(); T.dibujar(); px(); sale.push(performance.now() - t); ++i < 6 ? f() : r({ entra, sale }); }, 700); }; f(); })`);
    console.log(`     con el procesador frenado ×4 (${A.cdp ? "sí" : "NO se pudo frenar"}): entra en ${k.entra.map((/** @type {number} */ x) => x?.toFixed(0)).join(", ")} ms · se quita en ${k.sale.map((/** @type {number} */ x) => x.toFixed(0)).join(", ")} ms`);
    const er = A.consola.filter((/** @type {string} */ x) => x.startsWith("ERROR")); ok(!er.length, "sin errores en la página " + (er[0] || "").slice(0, 200));
  } catch (e) { mal++; console.log("  MAL ", id, String(e).slice(0, 300)); } finally { A.cerrar(); }
}
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); process.exit(mal ? 1 : 0);
