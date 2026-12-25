// Fotos de la comparación de texturas (aspectos.html). Con turno:
//   CARRIL=F node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs captura-aspectos "node plantilla/interactivos/prototipo-personajes/pruebas/captura-aspectos.mjs <salida> <orden.json>"
// orden.json: [{ n, w, h, dpr, consulta, gira, recorta: [x, y, ancho, alto] }] · Si el archivo cambia en los 90 s siguientes, repite sin soltar el turno (tope 9 min).
import { appendFileSync, readFileSync, statSync, writeFileSync } from "node:fs"; import { join } from "node:path";
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
const [salida, orden] = process.argv.slice(2), A = await arrancar({ raiz: process.cwd(), puerto: 8056, salida, gpu: true }), t0 = Date.now(), dice = (...x) => { console.log(...x); appendFileSync(join(salida, "registro.txt"), x.join(" ") + "\n"); };
async function una(T) {
  const w = T.w || 433, h = T.h || 936; A.consola.length = 0;
  try {
    await A.abrir(`plantilla/interactivos/prototipo-personajes/aspectos.html?${T.consulta || ""}`, { ancho: w, alto: h, movil: w < 700, dpr: T.dpr || 1, listo: "!!window.__aspectos" });
    const ms = await A.evalua(`(()=>{const t=performance.now();for(let i=0;i<5;i++)__aspectos.gira(${T.gira || 0});return Math.round(performance.now()-t)/5})()`), clip = T.recorta && { x: T.recorta[0], y: T.recorta[1], width: T.recorta[2], height: T.recorta[3], scale: 1 };
    await A.w(150); writeFileSync(join(salida, `${T.n}.png`), Buffer.from((await A.cdp("Page.captureScreenshot", { format: "png", ...(clip ? { clip } : {}) })).result.data, "base64")); dice(T.n, ms, "ms", await A.evalua("__aspectos.info.render.triangles"));
  } catch (e) { dice(T.n, "FALLA", e.message.slice(0, 500)); }
  if (A.consola.length) dice("  consola:", [...new Set(A.consola)].slice(0, 5).join(" | ").slice(0, 2600));
}
let visto = 0, ocioso = Date.now(); while (Date.now() - t0 < 540000 && Date.now() - ocioso < 90000) { const m = statSync(orden).mtimeMs; if (m !== visto) { visto = m; let L = []; try { L = JSON.parse(readFileSync(orden, "utf8")); } catch { dice("orden mal escrita"); } for (const T of L) await una(T); dice("LISTO", new Date().toTimeString().slice(0, 8)); ocioso = Date.now(); if (!L.length) break; } await A.w(500); }
await A.cerrar?.(); process.exit(0);
