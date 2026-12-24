// probar-toques-navegar.mjs — experimento (24 dic): ¿cuándo deja Chrome de entregar el dedo a la página después de cambiar de página? Diez caminos,
// cada uno en su propio Chrome. Nació porque la mesa «agarres» de Maitl falla si antes se abrió «huecos»: solo llega mousedown.
// uso, con turno: node probar-toques-navegar.mjs     (puertos 8100 a 8109; no falla: solo cuenta qué llegó)
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), LISTA = "!!window.__mesas && __mesas.listo()";
const ANOTA = `addEventListener("DOMContentLoaded", () => 0); window.__log = []; for (const t of ["touchstart","touchend","touchcancel","mousedown","click"]) addEventListener(t, (e) => __log.push(t), { capture: true, passive: true });`;
let puerto = 8100;
async function caso(nombre, pasos, sinFijar = /** @type {string[]} */ ([])) {
  const A = await arrancar({ raiz: RAIZ, salida: join(tmpdir(), "toques-navegar"), puerto: puerto++, sinFijar });
  const err = [], toca = async (type, pts) => { const r = await A.cdp("Input.dispatchTouchEvent", { type, touchPoints: pts.map((p, i) => ({ x: p[0], y: p[1], id: i })) }); if (r.error) err.push(`${type}: ${r.error.message}`); };
  await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: ANOTA });
  const X = { A, toca,
    async abre(mesa, alto = 640) { await A.abrir(`maitl/mesas/index.html?mesa=${mesa}`, { ancho: 360, alto, dpr: 3, listo: LISTA }); await A.w(300); },
    async uno(que) { await A.evalua("__log.length = 0"); await toca("touchStart", [[180, 400]]); await A.w(50); await toca("touchEnd", []); await A.w(500); console.log(`   ${que}: ${await A.evalua("__log.join(' ')") || "nada"}`); },
    async dos() { await toca("touchStart", [[150, 400], [210, 400]]); for (let k = 1; k <= 10; k++) { await toca("touchMove", [[150 + 6 * k, 400], [210 + 6 * k, 400]]); await A.w(16); } await toca("touchEnd", []); await A.w(500); } };
  try { console.log(`== ${nombre}`); await pasos(X); } catch (e) { console.log("   se cortó:", e.message); }
  if (err.length) console.log("   errores de Chrome:", [...new Set(err)].join(" | ")); A.cerrar(); await A.w(500);
}
try {
  await caso("1 · navegar sin tocar antes", async (X) => { await X.abre("huecos"); await X.abre("agarres"); await X.uno("agarres"); });
  await caso("2 · un toque, navegar", async (X) => { await X.abre("huecos"); await X.uno("huecos"); await X.abre("agarres"); await X.uno("agarres"); await X.A.w(3000); await X.uno("agarres, 3 s después"); });
  await caso("3 · dos dedos, navegar", async (X) => { await X.abre("huecos"); await X.dos(); await X.uno("huecos tras dos dedos"); await X.abre("agarres"); await X.uno("agarres"); });
  await caso("4 · un toque, página en blanco, navegar", async (X) => { await X.abre("huecos"); await X.uno("huecos"); await X.A.cdp("Page.navigate", { url: "about:blank" }); await X.A.w(400); await X.abre("agarres"); await X.uno("agarres"); });
  await caso("5 · la misma mesa dos veces", async (X) => { await X.abre("agarres"); await X.uno("primera"); await X.abre("agarres"); await X.uno("segunda"); });
  await caso("6 · huecos después de agarres", async (X) => { await X.abre("agarres"); await X.uno("agarres"); await X.abre("huecos"); await X.uno("huecos"); });
  await caso("7 · con captura de pantalla antes del toque", async (X) => { await X.abre("huecos"); await X.uno("huecos"); await X.abre("agarres"); await X.A.foto("a.png"); await X.uno("agarres"); });
  // lo que cambió el probador desde que las dos mesas pasaron juntas (24 dic, 7:20, reporte de A)
  const dosMesas = async (/** @type {any} */ X) => { await X.abre("huecos"); await X.dos(); await X.uno("huecos tras dos dedos"); await X.abre("agarres"); await X.uno("agarres"); };
  await caso("8 · como el 3, sin fijar «reducir movimiento»", dosMesas, ["media"]);
  await caso("9 · como el 3, sin volver a prender los toques", dosMesas, ["toque"]);
  await caso("10 · como el 3, sin ninguno de los dos: el probador de aquella corrida", dosMesas, ["media", "toque"]);
} finally { process.exit(0); }
