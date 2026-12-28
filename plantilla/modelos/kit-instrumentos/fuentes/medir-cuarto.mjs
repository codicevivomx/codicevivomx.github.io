// Tiempo por cuadro del microscopio, antes y después de la mesa y el cuarto (microscopio-demo/mesa.js). Con turno:  FUENTE=1 (sin armar)
// Mismas vistas, seis tandas alternadas de 40 cuadros; se espera a la tarjeta leyendo un punto. El valor es el de en medio.
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const A = await arrancar({ raiz: resolve(dirname(fileURLToPath(import.meta.url)), "../../../interactivos"), salida: process.env.FOTOS || ".", puerto: 8464, gpu: true });
for (const [ancho, alto, dpr] of [[433, 872, 2], [1920, 1080, 1]]) for (const calidad of ["ligera", "alta"]) {
  await A.abrir(`microscopio-demo/index.html?captura=1&ojos=1&calidad=${calidad}${process.env.FUENTE ? "&fuente" : ""}`, { ancho, alto, movil: ancho < 900, dpr, listo: "!!window.__demo?.ojos?.()?.P.activa" }); await A.evalua("__demo.cuarto().lista"); await A.w(1500);
  const r = JSON.parse(await A.evalua(`(async () => { const { renderer, escena, camara } = __demo.tres(), M = __demo.cuarto(), g = renderer.getContext(), h = M.nodo.getContext("webgl"), p = new Uint8Array(4), L = { sin: [], con: [] };
    const tanda = (con) => { const x = camara.position.x, t = performance.now(); for (let i = 0; i < 40; i++) { camara.position.x = x + 0.0004 * (i % 7); camara.updateMatrixWorld(); if (con) M.cuadro(); __tlahcuilo.dibujar(escena, camara); if (con) h.readPixels(0, 0, 1, 1, h.RGBA, h.UNSIGNED_BYTE, p); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, p); } camara.position.x = x; return (performance.now() - t) / 40; };
    tanda(true); tanda(false); for (let k = 0; k < 6; k++) { for (const c of k % 2 ? [true, false] : [false, true]) L[c ? "con" : "sin"].push(tanda(c)); await new Promise((o) => setTimeout(o, 120)); }
    const m = (l) => +([...l].sort((a, b) => a - b).slice(2, 4).reduce((a, b) => a + b) / 2).toFixed(2); return JSON.stringify({ sin: m(L.sin), con: m(L.con) }); })()`));
  console.log(`${ancho}×${alto} ${calidad}: antes ${r.sin} ms · después ${r.con} ms`);
}
A.cerrar(); process.exit(0);
