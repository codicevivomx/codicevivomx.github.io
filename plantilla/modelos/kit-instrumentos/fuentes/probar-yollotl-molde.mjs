// Yollotl en el molde (kit/yollotl-molde.js), en Chrome: qué cuesta la pieza sin él y con él. Con turno.mjs.   node probar-yollotl-molde.mjs [carpeta]
//   PIEZA=dinamometro-molde/index.html · SOLO=uso,calidad
import { tmpdir } from "node:os"; import { dirname, join } from "node:path"; import { fileURLToPath } from "node:url"; import { arrancar } from "./probador.mjs";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), SALIDA = process.argv[2] || join(tmpdir(), "carril-A", "yollotl-molde"), PIEZA = process.env.PIEZA || "dinamometro-molde/index.html", SOLO = process.env.SOLO?.split(",");
let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { if (!c) mal++; console.log(c ? "  ok " : "  MAL", t); };
/** @param {any} A @param {string} q */
const abrir = async (A, q) => { await A.abrir(`interactivos/${PIEZA}?${q}`, { ancho: 433, alto: 880, listo: `location.search === ${JSON.stringify("?" + q)} && window.__pieza?.abierta === true` }); await A.w(1200); };
/** cuánto trabajó la página en ese rato: dibujos, cuadros y ms de código por segundo (los dice Chrome, no la pieza) @param {any} A @param {number} ms */
async function mide(A, ms) {
  const m = async () => { const r = (await A.cdp("Performance.getMetrics")).result.metrics, x = (/** @type {string} */ n) => r.find((/** @type {any} */ y) => y.name === n).value, e = await A.evalua("[__pieza.motores.Tlahcuilo.CAL.dibujados, __ritmo.cuenta, performance.now()]"); return { tarea: x("TaskDuration"), codigo: x("ScriptDuration"), d: e[0], c: e[1], t: e[2] }; };
  const a = await m(); await A.w(ms); const b = await m(), s = (b.t - a.t) / 1000; return { dibujos: +((b.d - a.d) / s).toFixed(1), cuadros: +((b.c - a.c) / s).toFixed(1), codigo: +((b.codigo - a.codigo) * 1000 / s).toFixed(1), tarea: +((b.tarea - a.tarea) * 1000 / s).toFixed(1) };
}
const PIDE = `(() => { const T = __pieza.motores.Tlahcuilo, f = () => { if (window.__alto) return; T.pedir(); requestAnimationFrame(f); }; window.__alto = false; f(); })()`;
const TAPA = `(() => { const d = document.createElement("div"); d.id = "tapa"; d.style.cssText = "position:fixed;inset:0;z-index:99999;background:#101b2e"; document.body.append(d); })()`;
const abreAjustes = `(() => { const b = document.querySelector("#barra button"); b.click(); return !!b; })()`;

/** @type {Record<string, () => Promise<void>>} */
const CASOS = {
  async uso() {
    const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8420, gpu: true }), R = /** @type {any} */ ({});
    try {
      await A.cdp("Performance.enable");
      for (const [k, q] of [["antes", "v=0"], ["con", "yollotl=callado&v=1"], ["sin", "v=2"]]) {
        await abrir(A, q); const pedidos = await A.evalua(`performance.getEntriesByType("resource").filter((r) => /yollotl/.test(r.name)).length`); ok(k !== "con" ? pedidos === 0 : pedidos === 2, `${k}: ${pedidos} archivos de Yollotl`);
        await A.w(9500); const r = R[k] = { quieta: await mide(A, 5000) }; await A.foto(`${k}.png`);
        await A.evalua(PIDE); r.moviendo = await mide(A, 3000); if (k !== "antes") { await A.evalua(TAPA); await A.w(700); r.cubierta = await mide(A, 2500); await A.evalua(`document.getElementById("tapa").remove()`); }
        if (k === "con") {
          await A.w(400); const v = await mide(A, 1500); ok(v.dibujos > 30, `al quitarla vuelve a dibujar (${v.dibujos} por segundo)`); await A.evalua(abreAjustes); await A.w(900); const j = await mide(A, 1500); ok(j.dibujos > 30, `con Ajustes sigue dibujando: arriba se ve una franja de la pieza (${j.dibujos})`); await A.foto("con-ajustes.png");
          await A.evalua("__yollotl.tapar(true)"); await A.w(300); const t = await mide(A, 3000); ok(t.dibujos === 0 && t.codigo < 3, `tapada: ${t.dibujos} dibujos y ${t.codigo} ms de código por segundo`); const c = await A.evalua("__yollotl.cuenta()"); ok(c.andando === 0, `sus ${c.relojes} relojes, detenidos`);
          await A.evalua("__yollotl.tapar(false)"); await A.w(400); const d = await mide(A, 1500); ok(d.dibujos > 30, `al destaparla sigue (${d.dibujos} por segundo)`); await A.evalua("window.__alto = true"); await A.w(10500); ok(await A.evalua("__yollotlMolde.quieta"), "vuelve a quedarse quieta");
          const ms = await A.evalua(`new Promise((r) => { const t = performance.now(), T = __pieza.motores.Tlahcuilo, n = T.CAL.dibujados; document.body.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true })); T.pedir(); (function f() { if (T.CAL.dibujados > n) r(performance.now() - t); else requestAnimationFrame(f); })(); })`); ok(ms < 40, `y un toque la despierta: dibuja a los ${ms.toFixed(0)} ms`);
          console.log("     por qué:", (await A.evalua(`__yollotlMolde.por.map((x) => x.que + ": " + x.razon).join(" | ")`))); console.log("     cuenta:", JSON.stringify(await A.evalua("__yollotlMolde.cuenta()")));
        }
      }
      for (const k of ["quieta", "moviendo", "cubierta"]) console.log(`     ${k}: ${R.antes[k] ? `sin, primera vez ${JSON.stringify(R.antes[k])} · ` : ""}sin ${JSON.stringify(R.sin[k])} · con ${JSON.stringify(R.con[k])}`);
      ok(R.con.quieta.dibujos === 0 && R.con.quieta.codigo < R.sin.quieta.codigo * 0.6, `quieta: ${R.sin.quieta.codigo} → ${R.con.quieta.codigo} ms de código por segundo`); ok(R.con.cubierta.dibujos === 0, `con algo opaco encima: ${R.sin.cubierta.dibujos} → ${R.con.cubierta.dibujos} dibujos por segundo, ${R.sin.cubierta.codigo} → ${R.con.cubierta.codigo} ms de código`);
      ok(R.con.moviendo.cuadros < 62 && R.con.moviendo.dibujos >= R.sin.moviendo.dibujos * 0.95, `en movimiento no pierde cuadros (${R.sin.moviendo.dibujos} → ${R.con.moviendo.dibujos}) ni pasa de 60`);
      ok(!A.consola.length, `consola limpia ${A.consola.slice(0, 3).join(" | ").slice(0, 300)}`);
    } finally { A.cerrar(); }
  },
  // dibujada por el procesador, sin tarjeta gráfica: no llega a 45 y tiene que bajar, y decir por qué
  async calidad() {
    const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8430 });
    try {
      await abrir(A, "v=2"); await A.evalua(`localStorage.setItem("codice-ajustes", JSON.stringify({ v: 1, calidad: "alta" }))`); await abrir(A, "yollotl&v=3"); const n0 = await A.evalua("__pieza.motores.Tlahcuilo.CAL.dpr()"); await A.evalua(PIDE); await A.w(14000);
      const h = await A.evalua(`__yollotlMolde.por.filter((x) => /calidad/.test(x.que)).map((x) => x.que + ": " + x.razon)`), n1 = await A.evalua("[__pieza.motores.Tlahcuilo.CAL.dpr(), __pieza.motores.Tlahcuilo.CAL.nivel, __pieza.motores.Tlahcuilo.CAL.cps]"); ok(h.length && n1[0] < n0, `lenta, baja: nitidez ${n0} → ${n1[0].toFixed(2)}, ${n1[1]}, ${n1[2]} cuadros por segundo`); for (const x of h) console.log("     ", x);
      ok(h.every((/** @type {string} */ x) => /cuadros por segundo; lo que más tardó: \S+/.test(x)), "y dice por qué"); await A.foto("letrero.png");
    } finally { A.cerrar(); }
  },
};
for (const n of Object.keys(CASOS)) if (!SOLO || SOLO.includes(n)) { console.log(`== ${n}`); try { await CASOS[n](); } catch (e) { ok(false, `${n} se cortó: ${String(e).slice(0, 300)}`); } }
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); process.exit(mal ? 1 : 0);
