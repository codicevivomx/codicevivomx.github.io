// probar-toques-navegar.mjs — experimento (24 dic): ¿cuándo deja Chrome de entregar el dedo a la página después de cambiar de página? Veinte caminos,
// cada uno en su propio Chrome. Nació porque la mesa «agarres» de Maitl falla si antes se abrió «huecos»: solo llega mousedown.
// uso, con turno: node probar-toques-navegar.mjs     (puertos 8100 a 8119; no falla: solo cuenta qué llegó)
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), LISTA = "!!window.__mesas && __mesas.listo()";
const ANOTA = `addEventListener("DOMContentLoaded", () => 0); window.__log = []; for (const t of ["touchstart","touchend","touchcancel","pointerdown","mousedown","click"]) addEventListener(t, (e) => __log.push(t === "pointerdown" ? t + ":" + e.pointerType : t), { capture: true, passive: true });`;
let puerto = 8100;
const SOLO = process.env.SOLO?.split(",");      // SOLO=11,12: nada más esos
async function caso(nombre, pasos, sinFijar = /** @type {string[]} */ (["dedos"])) {
  if (SOLO && !SOLO.includes(nombre.split(" ")[0])) return;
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
  await caso("8 · como el 3, sin fijar «reducir movimiento»", dosMesas, ["dedos", "media"]);
  // resultado del 24 dic: solo se pierde tras dos dedos (3, 8, 9 y 10). Lo que sigue: ¿le pasaría a un alumno?
  await caso("11 · dos dedos que se levantan uno y luego otro, como una persona", async (X) => { await X.abre("huecos"); await X.toca("touchStart", [[150, 400], [210, 400]]); await X.A.w(60); await X.toca("touchMove", [[190, 400], [250, 400]]); await X.toca("touchEnd", [[190, 400]]); await X.A.w(60); await X.toca("touchEnd", []); await X.A.w(500); await X.abre("agarres"); await X.uno("agarres"); });
  await caso("12 · dos dedos y se va por el enlace de la página", async (X) => { await X.abre("huecos"); await X.dos(); await X.A.evalua(`(document.querySelector('a[href*="mesa=agarres"]').click(), true)`); await X.A.w(4000); await X.uno("agarres"); await X.uno("agarres, otra vez"); });
  await caso("14 · como el 3, con el probador de hoy: levanta uno por uno", dosMesas, []);
  await caso("13 · dos dedos, página en blanco, navegar", async (X) => { await X.abre("huecos"); await X.dos(); await X.A.cdp("Page.navigate", { url: "about:blank" }); await X.A.w(400); await X.abre("agarres"); await X.uno("agarres"); });
  // El 14 falló igual que el 3: soltar uno por uno NO era la causa (24 dic, 16:41). El 11 también movía menos y esperaba. Aquí cambia una cosa a la vez.
  const gesto = async (/** @type {any} */ X, { pasos = 10, espera = 60, juntos = true, unoPorUno = true, abre = false } = {}) => {
    const p = (/** @type {number} */ k) => [[(abre ? 150 - 6 * k : 150 + 6 * k), 400], [210 + 6 * k, 400]];
    if (!juntos) { await X.toca("touchStart", [p(0)[0]]); await X.A.w(70); } await X.toca("touchStart", p(0)); await X.A.w(60);
    for (let k = 1; k <= pasos; k++) { await X.toca("touchMove", p(k)); await X.A.w(16); }
    if (espera) await X.A.w(espera); if (unoPorUno) { await X.toca("touchEnd", [p(pasos)[0]]); if (espera) await X.A.w(espera); } await X.toca("touchEnd", []); await X.A.w(500);
  };
  const luego = async (/** @type {any} */ X, a = "agarres") => { await X.abre(a); await X.uno(a); };
  await caso("15 · como el 11, pero con diez movimientos", async (X) => { await X.abre("huecos"); await gesto(X); await luego(X); });
  await caso("16 · un movimiento, sueltan juntos", async (X) => { await X.abre("huecos"); await gesto(X, { pasos: 1, unoPorUno: false }); await luego(X); });
  await caso("17 · como una persona: un dedo, luego el otro, abre, se detiene y suelta", async (X) => { await X.abre("huecos"); await gesto(X, { juntos: false, abre: true, espera: 120 }); await luego(X); });
  await caso("18 · como el 17 y un toque antes de irse", async (X) => { await X.abre("huecos"); await gesto(X, { juntos: false, abre: true, espera: 120 }); await X.uno("huecos"); await luego(X); });
  await caso("19 · diez movimientos, sueltan sin detenerse", async (X) => { await X.abre("huecos"); await gesto(X, { espera: 0 }); await luego(X); });
  await caso("20 · como el 3, y luego recarga", async (X) => { await X.abre("huecos"); await X.dos(); await luego(X); await X.A.cdp("Page.reload"); await X.A.w(4000); await X.uno("recargada"); });
  await caso("21 · como el 3, de agarres a encajes", async (X) => { await X.abre("agarres"); await X.dos(); await luego(X, "encajes"); });
  await caso("22 · como el 3, sin tocar «agarres»: a huecos otra vez", async (X) => { await X.abre("huecos"); await X.dos(); await luego(X, "huecos"); });
} finally { process.exit(0); }
