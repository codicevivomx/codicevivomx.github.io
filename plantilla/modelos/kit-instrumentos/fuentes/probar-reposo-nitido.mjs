// El cuadro nítido en reposo (kit/reposo-nitido.js): dinamómetro, probeta y termómetro. Con turno.mjs.
// 1. entra con la vista quieta, se queda quieto y se quita al volver a dibujar; ningún cuadro sale vacío ni estirado.
// 2. no baja los cuadros: el mismo viaje de cámara con y sin él, alternados, también con el procesador frenado 4 veces.
// 3. captura cada lectura con y sin él, a 390 × 844. La tarjeta es la de esta PC: no sustituye un celular de verdad.
//   node probar-reposo-nitido.mjs [carpeta] [ids separados por coma]
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const R = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), SAL = process.argv[2] || join(tmpdir(), "carril-A", "reposo-nitido");
const ids = (process.argv[3] || "dinamometro,probeta,termometro").split(",");
const PIEZAS = /** @type {Record<string, { g: string, lectura: string, preparar?: string }>} */ ({
  dinamometro: { g: "__dinamometro", lectura: "dinamometro", preparar: "__dinamometro.ponerEn('aluminio', 'gancho')" },
  probeta: { g: "__probeta", lectura: "escala" },
  termometro: { g: "__termometro", lectura: "columna" },
});
let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(`  ${c ? "ok " : "MAL"} ${t}`); if (!c) mal++; };
const n1 = (/** @type {number} */ x) => x?.toFixed(1);
for (const id of ids) {
  const P = PIEZAS[id], A = await arrancar({ raiz: R, salida: SAL, puerto: 8059, gpu: true });
  try {
    await A.abrir(`${id}/index.html?captura=1&calidad=ligera`, { ancho: 390, alto: 844, dpr: 3, listo: `!!window.${P.g} && (!!${P.g}.reposo || !!window.__tlahcuilo?.nivel)` }); await A.w(2500);
    await A.evalua(`(() => { const p = ${P.g}, T = window.__tlahcuilo; window.__R = { reposo: p.reposo || T.reposo, dibujar: p.dibujar || (() => T.dibujar()), c: document.querySelector("canvas[data-engine]") }; __R.gl = __R.c.getContext("webgl2") || __R.c.getContext("webgl");
      const o = __R.gl.drawElements.bind(__R.gl), a = __R.gl.drawArrays.bind(__R.gl); __R.n = 0; __R.gl.drawElements = (...x) => { __R.n++; o(...x); }; __R.gl.drawArrays = (...x) => { __R.n++; a(...x); }; return 1; })()`);
    console.log(`== ${id} 390 × 844 · ${await A.evalua("(() => { const e = __R.gl.getExtension('WEBGL_debug_renderer_info'); return e ? __R.gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : '?'; })()")}`);
    const info = () => A.evalua("({ nitido: __R.reposo.nitido, activa: __R.reposo.activa, ms: __R.reposo.ms, lento: __R.reposo.lento, cuadros: __R.reposo.cuadros, ancho: __R.c.width, alto: __R.c.height, css: __R.c.clientWidth, cssAlto: __R.c.clientHeight })");
    if (P.preparar) { await A.evalua(`(${P.preparar}, 1)`); await A.w(3500); }
    await A.evalua(`(${P.g}.irA("${P.lectura}"), 1)`); await A.w(3000);
    let n = await info();
    ok(n.activa && n.nitido && !n.lento && Math.abs(n.ancho / n.css - 2) < 0.03, `en la lectura, quieta, entra solo: ${n.ancho} puntos para ${n.css} px; el primero tardó ${n1(n.ms)} ms`);
    await A.foto(`${id}-con.png`);
    const q = await A.evalua("new Promise((r) => { const c = __R.reposo.cuadros, n = __R.n; setTimeout(() => r({ c: __R.reposo.cuadros - c, n: __R.n - n }), 3000); })");
    ok(q.c === 0 && q.n === 0, `ya nítida, 3 s quieta: ${q.c} cuadros nítidos más y ${q.n} llamadas de dibujo`);
    // al volver a dibujar: regresa a sus puntos en la misma tarea y sale pintado
    const v = await A.evalua("(() => { const { gl, c, dibujar, reposo } = __R; dibujar(); const p = new Uint8Array(c.width * c.height * 4); gl.readPixels(0, 0, c.width, c.height, gl.RGBA, gl.UNSIGNED_BYTE, p); let q = 0; for (let i = 3; i < p.length; i += 4) if (p[i]) q++; return { ancho: c.width, css: c.clientWidth, q, nitido: reposo.nitido }; })()");
    ok(!v.nitido && Math.abs(v.ancho - v.css) < 2 && v.q > 1000, `al dibujar regresa a ${v.ancho} puntos y el cuadro sale pintado (${v.q})`);
    await A.evalua("(__R.reposo.apagar(), 1)"); await A.w(700); await A.foto(`${id}-sin.png`);
    const s0 = await info(); ok(!s0.nitido, "apagado no entra");
    await A.evalua("(__R.reposo.prender(), 1)");
    // el mismo viaje, con y sin: cada vez sale desde la vista quieta, para que cuente quitar el nítido
    for (const freno of [1, 4]) {
      await A.cdp("Emulation.setCPUThrottlingRate", { rate: freno });
      const d = { con: /** @type {number[]} */ ([]), sin: /** @type {number[]} */ ([]) }, ini = { con: /** @type {number[]} */ ([]), sin: /** @type {number[]} */ ([]) }; let entro = 0;
      for (let k = 0; k < 4; k++) for (const que of /** @type {("con" | "sin")[]} */ (k % 2 ? ["con", "sin"] : ["sin", "con"])) for (const vista of ["completa", P.lectura]) {
        await A.evalua(`(__R.reposo.${que === "con" ? "prender" : "apagar"}(), 1)`); await A.w(1000);
        const r = await A.evalua(`new Promise((r) => { const c0 = __R.reposo.cuadros, estaba = __R.reposo.nitido, x = []; let u = performance.now(); const t0 = u; ${P.g}.irA("${vista}"); const f = () => { const t = performance.now(); x.push(t - u); u = t; t - t0 < 600 ? requestAnimationFrame(f) : r({ x, c: __R.reposo.cuadros - c0, estaba }); }; requestAnimationFrame(f); })`);
        d[que].push(...r.x.slice(3)); ini[que].push(Math.max(...r.x.slice(0, 3))); if (r.estaba) entro++;
      }
      const p = (/** @type {number[]} */ a, /** @type {number} */ k) => [...a].sort((x, y) => x - y)[Math.min(a.length - 1, Math.floor(a.length * k))];
      console.log(`     procesador ×${freno} · viaje: sin ${n1(p(d.sin, 0.5))} / ${n1(p(d.sin, 0.95))} ms · con ${n1(p(d.con, 0.5))} / ${n1(p(d.con, 0.95))} ms (mediana / 95 %) · primeros cuadros: sin ${n1(p(ini.sin, 0.5))}, con ${n1(p(ini.con, 0.5))} ms`);
      ok(entro > 0, `salió desde el nítido en ${entro} viajes`);
      ok(p(d.con, 0.5) <= p(d.sin, 0.5) + 1.5 && p(d.con, 0.95) <= p(d.sin, 0.95) + 6, "el viaje no pierde cuadros");
      ok(p(ini.con, 0.5) <= p(ini.sin, 0.5) + 17, "al empezar a moverse no se siente: a lo más un cuadro");
    }
    await A.cdp("Emulation.setCPUThrottlingRate", { rate: 1 });
    await A.evalua("(__R.reposo.prender(), 1)");
    await A.evalua("(() => { const e = __R.c.parentElement; e.style.height = (e.clientHeight - 40) + 'px'; return 1; })()"); await A.w(1500);
    n = await info(); const w = n.ancho / n.css, h = n.alto / n.cssAlto;
    ok(Math.abs(w - h) < 0.03 && n.nitido, `tras cambiar de tamaño no queda estirado y vuelve a entrar (${w.toFixed(2)} y ${h.toFixed(2)})`);
    const er = A.consola.filter((/** @type {string} */ x) => x.startsWith("ERROR")); ok(!er.length, "sin errores en la página " + (er[0] || "").slice(0, 200));
  } catch (e) { mal++; console.log("  MAL ", id, String(e).slice(0, 300)); } finally { A.cerrar(); }
}
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); process.exit(mal ? 1 : 0);
