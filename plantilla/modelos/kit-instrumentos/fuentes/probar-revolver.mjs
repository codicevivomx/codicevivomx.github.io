// El revólver sigue al dedo (D lo notó el 1 ene: por su cuenta, al arrastrarlo poco, regresaba a donde estaba). Con turno:
//   DONDE=libre|paso (sin él, los dos) · ANCHO=360|433|1920 · RAIZ=copia · FUENTE=1 (sin armar) · FOTOS=carpeta
// Arrastra con el dedo desde el disco, a los dos lados, por su cuenta y en el paso del objetivo: gira mientras se mueve, queda en la lente siguiente y no mueve la vista.
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const AQUI = dirname(fileURLToPath(import.meta.url)), ANCHO = +(process.env.ANCHO || 433), ALTO = { 360: 740, 433: 872, 1920: 1080 }[ANCHO] || 872, PC = ANCHO >= 900;
const A = await arrancar({ raiz: resolve(process.env.RAIZ || join(AQUI, "../../../interactivos")), salida: resolve(process.env.FOTOS || join(AQUI, "capturas-dedo")), puerto: 8481 });
let mal = 0; const ok = (b, t, d = "") => { if (!b) mal++; console.log(`${b ? "  ok " : "  MAL"} ${t}${d !== "" ? ` · ${JSON.stringify(d)}` : ""}`); return b; };
const J = (e) => A.evalua(`JSON.stringify(${e})`).then((s) => JSON.parse(s ?? "null")), hasta = async (e, ms = 6000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await A.evalua(`!!(${e})`)) return true; await A.w(60); } return false; };
const quieta = async () => { await hasta("!__demo.ojos().O.viajando() && Math.abs(__demo.E.revVis - __demo.E.rev) < 0.01"); await A.w(300); };
/** el disco: dónde se puede tocar y qué tan ancho se ve */
const disco = () => J(`(() => { const P = []; for (let y = 60; y < innerHeight * 0.8; y += 8) for (let x = innerWidth * 0.2; x < innerWidth * 0.9; x += 8) if (document.elementFromPoint(x, y) === __demo.tres().renderer.domElement && __demo.controlEn(x, y) === "revolver") P.push([x, y]); if (!P.length) return null; const X = P.map((p) => p[0]), a = Math.min(...X), b = Math.max(...X), c = P.reduce((s, p) => [s[0] + p[0] / P.length, s[1] + p[1] / P.length], [0, 0]), m = P.reduce((q, p) => (Math.hypot(p[0] - c[0], p[1] - c[1]) < Math.hypot(q[0] - c[0], q[1] - c[1]) ? p : q)); return { ancho: b - a, x: m[0], y: m[1] }; })()`);
try {
  for (const donde of ["por su cuenta", "en el paso"].filter((d) => !process.env.DONDE || (d === "en el paso") === (process.env.DONDE === "paso"))) {
    await A.abrir(`microscopio-demo/index.html?captura=1&ojos=1&calidad=alta${process.env.FUENTE ? "&fuente" : ""}`, { ancho: ANCHO, alto: ALTO, movil: !PC, dpr: PC ? 1 : 2, listo: "!!window.__demo?.ojos?.()?.P.activa" }); await hasta("__demo.ojos().D.lista", 15000);
    const pon = async () => { if (donde === "en el paso") await A.evalua("(__demo.E.rev = __demo.E.revVis = 1, __demo.cambio(), __demo.ojos().irAPaso(3), 1)"); await quieta(); };
    await A.evalua("(__demo.E.luz = true, __demo.ojos().modo('libre'), __demo.ponerLaminilla(), __demo.cambio(), 1)"); await hasta("!__demo.cambiando()", 4000); await pon(); await A.w(700); await quieta();
    const d = await disco(); if (!ok(!!d, `${donde}: el disco se puede tocar`, d)) continue; await A.foto(`revolver-${ANCHO}-${donde === "en el paso" ? "paso" : "libre"}.png`);
    for (const px of [20, -20, 40, -40, 60, -60, 110, -110]) {
      await pon(); const q = d, a = await J("({ r: __demo.E.rev, c: __demo.camara() })"); await A.puntero("abajo", q.x, q.y); let va = 0; for (let k = 1; k <= 8; k++) { await A.puntero("mover", q.x + px * k / 8, q.y); await A.w(20); } va = await A.evalua("__demo.E.rev") - a.r; await A.puntero("arriba", q.x + px, q.y); await A.w(900); const b = await J("({ r: __demo.E.rev, c: __demo.camara() })"), giro = +(b.r - a.r).toFixed(2);
      const pide = Math.abs(px) >= (donde === "en el paso" ? (PC ? 70 : 60) : PC ? 60 : 40);      // de cerca y en PC el disco se ve más grande: el mismo cuarto de vuelta pide más dedo. En PC y de cerca son 110 px: con 60 no llega a la mitad y regresa
      (pide ? (t, x) => ok(Math.abs(giro) >= 1 && Math.abs(giro) <= 2, t, x) : (t, x) => console.log("  ver ", t, JSON.stringify(x)))(`${donde}, arrastrar ${px} px: cambia de lente`, { disco: d.ancho, conElDedo: +va.toFixed(2), queda: giro });
    }
  }
  ok(!(await J("window.__errores || []")).length, "sin errores");
} catch (e) { ok(false, "la prueba terminó", String(e)); } finally { A.cerrar(); }
console.log(mal ? `${mal} MAL` : "todo bien"); process.exit(mal ? 1 : 0);
