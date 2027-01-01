// «Sube / Baja un poco la platina»: con el dedo (también si tiembla al levantarse) y con − y +, desde donde sea, sin quedarse sin salida. Con turno.
//   ANCHO=433 node probar-tornillo-grande.mjs     (RAIZ=<plantilla/interactivos de otra copia> para comparar con antes)
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const AQUI = dirname(fileURLToPath(import.meta.url)), ANCHO = +(process.env.ANCHO || 433), ALTO = { 360: 740, 433: 872, 1366: 768 }[ANCHO] || 872, PC = ANCHO >= 900;
const A = await arrancar({ raiz: process.env.RAIZ || resolve(AQUI, "../../../interactivos"), salida: join(tmpdir(), "carril-A", "tornillo"), puerto: 8476, gpu: true });
let mal = 0; const ok = (/** @type {any} */ b, /** @type {string} */ t, /** @type {any} */ d = "") => { if (!b) mal++; console.log(`${b ? "  ok " : "  MAL"} ${t} · ${typeof d === "string" ? d : JSON.stringify(d)}`); };
const J = async (/** @type {string} */ e) => JSON.parse((await A.evalua(`JSON.stringify(${e})`)) ?? "null"), mm = () => J("+(__demo.E.platina * 1000).toFixed(3)"), cerca = () => J("__demo.ojos().PASOS[4].es() === 'platina_cerca'");
const pon = async (/** @type {number} */ v) => { await A.evalua(`(() => { const E = __demo.E; E.platina = E.macroCrudo = ${v / 1000}; __demo.cambio(); return 1; })()`); await A.w(120); };
const INICIOS = [0.2, 0.16, -0.2, 1.5, -1.5, -5];
try {
  for (const botones of [0, 1]) {
    await A.abrir(`microscopio-demo/index.html?captura=1&ojos=1&calidad=alta&fuente${botones ? "&botones=1" : ""}`, { ancho: ANCHO, alto: ALTO, movil: !PC, dpr: PC ? 1 : 2, listo: "!!window.__demo?.ojos?.()?.P.activa" });
    await A.evalua("(() => { const D = __demo, O = D.objetos(), E = D.E; E.luz = true; O.aLaPlatina(); E.laminilla = true; E.lam = 0; E.rev = E.revVis = 0; D.cambio(); D.ojos().irAPaso(4, 0); return 1; })()"); await A.w(1500);
    const x = ANCHO * (PC ? 0.39 : 0.25), y = ALTO * 0.72;
    if (!botones) {
      const dedo = async (/** @type {number} */ px, /** @type {number[]} */ tiembla = []) => { await A.puntero("abajo", x, y); let q = y; const n = Math.max(1, Math.round(Math.abs(px) / 6)); for (let k = 0; k < n; k++) { q += px / n; await A.puntero("mover", x, q); await A.w(16); } for (const t of tiembla) { q += t; await A.puntero("mover", x, q); await A.w(16); } await A.puntero("arriba", x, q); await A.w(260); };
      for (const v of INICIOS) for (const [n, t] of /** @type {[string, number[]][]} */ ([["firme", []], ["tiembla 3 px al levantar", [Math.sign(-v) * 3]], ["tiembla 6 px", [Math.sign(-v) * 3, Math.sign(-v) * 3]]])) {
        await pon(v); const de = await mm(); let k = 0; for (; k < 3 && !(await cerca()); k++) { const g = await mm(); await dedo(Math.sign(g) * Math.max(40, Math.min(150, Math.abs(g) * 16)), t); }
        ok(await cerca() && k <= (Math.abs(v) > 4 ? 2 : 1), `dedo, ${n}, desde ${v} mm`, { de, queda: await mm(), arrastres: k });
      }
      await pon(0); await dedo(-60); const g = await mm(); ok(g > 0.5, "ya en su lugar, un arrastre a propósito sí lo mueve", g);
      await pon(0.2); await dedo(12); ok(await cerca(), "un arrastre corto de 12 px, desde 0.2 mm", await mm());
      await pon(0.45); await dedo(9); ok(await cerca(), "si se levanta el dedo a medio mm, se asienta", await mm());
    } else {
      const b = async (/** @type {string} */ que) => J(`(() => { const r = document.querySelector('.om-rotulo:not([data-fuera]) button[data-va=${que}]')?.getBoundingClientRect(); return r && [r.left + r.width / 2, r.top + r.height / 2]; })()`);
      const toca = async (/** @type {string} */ que, ms = 60) => { const p = await b(que); if (!p) return false; await A.puntero("abajo", p[0], p[1]); await A.w(ms); await A.puntero("arriba", p[0], p[1]); await A.w(260); return true; };
      await pon(-5); let a = await mm(); await toca("mas"); console.log("     un toque de + mueve", +((await mm()) - a).toFixed(3), "mm"); await pon(3); a = await mm(); await toca("menos"); console.log("     un toque de − mueve", +((await mm()) - a).toFixed(3), "mm (desde", a, ")");
      for (const v of INICIOS) { await pon(v); const de = await mm(); let k = 0; for (; k < 6 && !(await cerca()); k++) if (!(await toca(await mm() > 0 ? "menos" : "mas"))) break; ok(await cerca() && k <= (Math.abs(v) > 4 ? 4 : 2), `botones, desde ${v} mm`, { de, queda: await mm(), toques: k }); }
      for (const [v, que] of /** @type {[number, string][]} */ ([[-5, "mas"], [3, "menos"]])) { await pon(v); const de = await mm(); await toca(que, 1600); ok(await cerca(), `con «${que}» sostenido, desde ${v} mm, se detiene en su lugar`, { de, queda: await mm() }); }
    }
  }
} catch (e) { mal++; console.log("  MAL", String(e).slice(0, 300)); }
const er = A.consola.filter((/** @type {string} */ x) => /^ERROR/.test(x)); if (er.length) { mal++; console.log("  MAL", er[0].slice(0, 300)); }
A.cerrar(); console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
