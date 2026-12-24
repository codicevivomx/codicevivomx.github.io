// probar-toque-repetido.mjs — ¿con qué frecuencia deja de llegar el dedo tras cambiar de página? Sigue a probar-toques-navegar.mjs, que corría cada camino
// una sola vez y se contradijo (24 dic: el 20 pasó y el 19, casi igual, no). Aquí cada caso se repite en un Chrome nuevo y hay dos controles:
// sin gesto de dos dedos, y con páginas vacías que no traen nada de Amoxtli (si también lo pierden, no es de los motores).
// Resultado del 24 dic, 16:56 (llega / 6): vacías 6 y 6; mesas sin gesto 6, con dos dedos 3, por enlace 4; balanza a termómetro con dos dedos 1, y 3 s después 6.
// uso, con turno: VECES=6 [TANDA=2 OTRA=<interactivos de otra versión>] node probar-toque-repetido.mjs     (puertos desde 8130; no falla: solo cuenta)
import { arrancar } from "./probador.mjs";
import { mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const INTER = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), VACIAS = join(tmpdir(), "toque-vacias"), VECES = Number(process.env.VECES || 6);
mkdirSync(VACIAS, { recursive: true });
for (const n of ["a", "b"]) writeFileSync(join(VACIAS, `${n}.html`), `<!doctype html><meta name="viewport" content="width=device-width"><title>${n}</title><style>body{margin:0;height:100vh;touch-action:none}</style><a href="${n === "a" ? "b" : "a"}.html">otra</a>`);
const ANOTA = `window.__log = []; for (const t of ["touchstart","touchend","pointerdown","mousedown","click"]) addEventListener(t, (e) => __log.push(t === "pointerdown" ? t + ":" + e.pointerType : t), { capture: true, passive: true });`;
const mesa = (/** @type {string} */ m) => ({ url: `maitl/mesas/index.html?mesa=${m}`, listo: "!!window.__mesas && __mesas.listo()" }), sola = (/** @type {string} */ u) => ({ url: u, listo: "document.readyState === 'complete'" });
const MESAS = [INTER, mesa("huecos"), mesa("agarres")], VACIO = [VACIAS, sola("a.html"), sola("b.html")], PIEZAS = [INTER, sola("balanza/index.html?captura=1"), sola("termometro/index.html?captura=1")];
let puerto = 8130;
async function una(/** @type {any[]} */ [raiz, de, a], /** @type {{ dos?: boolean, enlace?: string, calma?: number }} */ { dos = false, enlace = "", calma = 0 }) {
  const A = await arrancar({ raiz, salida: tmpdir(), puerto: puerto++ });
  const toca = (/** @type {string} */ type, /** @type {number[][]} */ pts) => A.cdp("Input.dispatchTouchEvent", { type, touchPoints: pts.map((p, id) => ({ x: p[0], y: p[1], id })) });
  const uno = async () => { await A.evalua("__log.length = 0"); await toca("touchStart", [[180, 400]]); await A.w(50); await toca("touchEnd", []); await A.w(500); return String(await A.evalua("__log.join(' ')")); };
  try {
    await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: ANOTA });
    const abre = async (/** @type {any} */ p) => { await A.abrir(p.url, { ancho: 360, alto: 640, dpr: 3, listo: p.listo }); await A.w(300); };
    await abre(de);
    if (dos) { await toca("touchStart", [[150, 400], [210, 400]]); for (let k = 1; k <= 10; k++) { await toca("touchMove", [[150 - 6 * k, 400], [210 + 6 * k, 400]]); await A.w(16); } await toca("touchEnd", []); await A.w(500 + calma); }
    if (enlace) { await A.evalua(`(document.querySelector('${enlace}').click(), true)`); await A.w(4000); } else await abre(a);
    const ya = await uno(); await A.w(3000); return { ya, luego: await uno() };
  } catch (e) { return { ya: "se cortó: " + /** @type {Error} */ (e).message.slice(0, 90), luego: "" }; } finally { A.cerrar(); await A.w(500); }
}
const llega = (/** @type {string} */ s) => s.includes("pointerdown:touch");
const OTRA = process.env.OTRA ? [process.env.OTRA, PIEZAS[1], PIEZAS[2]] : null;
const SEGUNDA = [["balanza a termómetro, sin gesto", PIEZAS, {}], ["balanza a termómetro, dos dedos y 4 s de calma", PIEZAS, { dos: true, calma: 4000 }], ["mesas, dos dedos y 4 s de calma", MESAS, { dos: true, calma: 4000 }],
  ...(OTRA ? [["otra versión: balanza a termómetro, sin gesto", OTRA, {}], ["otra versión: balanza a termómetro, dos dedos", OTRA, { dos: true }]] : [])];
try {
  for (const [nombre, donde, como] of /** @type {[string, any[], any][]} */ (process.env.TANDA === "2" ? SEGUNDA : [
    ["vacías, sin gesto", VACIO, {}], ["vacías, dos dedos", VACIO, { dos: true }], ["mesas, sin gesto", MESAS, {}], ["mesas, dos dedos", MESAS, { dos: true }],
    ["mesas, dos dedos y enlace", MESAS, { dos: true, enlace: `a[href*="mesa=agarres"]` }], ["balanza a termómetro, dos dedos", PIEZAS, { dos: true }]])) {
    const r = []; for (let i = 0; i < VECES; i++) r.push(await una(donde, como));
    console.log(`${nombre}: llega ${r.filter((x) => llega(x.ya)).length} de ${VECES}; 3 s después, ${r.filter((x) => llega(x.luego)).length} de ${VECES}`);
    [...new Set(r.filter((x) => !llega(x.ya)).map((x) => x.ya || "nada"))].forEach((x) => console.log("   cuando no: " + x));
  }
} finally { process.exit(0); }
