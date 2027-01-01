// La entrada del microscopio (portada B de Diseño, aprobada por Gato el 31 dic): una sola foto se queda puesta desde la portada hasta que el 3D ya se dibujó
// detrás en la misma pose. La foto se desvanece sobre su doble, y de ahí la cabeza se levanta hasta «llegas». Así «Empezar» no brinca.
// Las fotos las pone index.html (#foto-entrada), solo la que toca: ocular-* con portada; de-pie-* si se entra directo (?directo=1 o ?captura). Se toman con
// modelos/kit-instrumentos/fuentes/foto-entrada.mjs: si cambian esta pose, «llegas», la mesa, el modelo o la tinta, se toman otra vez.
import { movimientoReducido } from "../kit/ajustes.js";

/** la pose de la portada. Va fija: no sigue a «llegas». En PC la columna de lo que se lee ya corre 0.125 */
export const cuadroPortada = () => ({ id: "portada", p: [0.01, 0.412, 0.202], t: [0, 0.195, 0.02], corre: innerWidth >= 900 ? [0.045, 0.05] : [0.02, 0.12] });
const FUNDE_MS = 300, SUBE_MS = 1200, TOPE_MS = 3000;
const espera = (/** @type {number} */ ms) => new Promise((r) => setTimeout(r, ms)), cuadro = () => Promise.race([new Promise((r) => requestAnimationFrame(r)), espera(120)]);

/** ya hay modelo: del retrato al 3D @param {{ ojos: any, mesa: any, cambio: () => void }} o */
export async function llega({ ojos, mesa, cambio }) {
  const raiz = document.documentElement, foto = document.getElementById("foto-entrada"), sube = !!foto && !raiz.classList.contains("entra-directo");
  if (sube) { raiz.classList.add("ojos-llega"); ojos.O.poner(cuadroPortada()); }      // sin letreros ni toques hasta que la cabeza llega
  raiz.classList.remove("ojos-espera"); if (!foto) return;
  try {
    // el cuarto del fondo entra en 0.4 s: se espera detrás de la foto
    await Promise.race([mesa?.lista, espera(TOPE_MS)]); const t = performance.now(); do { cambio(); await cuadro(); } while (mesa?.cuadro() && performance.now() - t < 900);
    cambio(); await cuadro(); await cuadro();
    foto.style.opacity = "0"; await espera(FUNDE_MS);
    for (const t1 = performance.now(); +getComputedStyle(foto).opacity > 0.005 && performance.now() - t1 < 1500;) await cuadro();      // con el celular cargado la foto tarda más que el reloj: la cabeza no se mueve hasta que ya no se ve
    if (sube) { ojos.O.ir("llegas", { dur: SUBE_MS }); if (!movimientoReducido()) { await espera(SUBE_MS); await cuadro(); await cuadro(); } }      // los letreros salen con la cabeza ya quieta: armarlos a media subida la congelaba 0.4 s en un celular lento
  } finally { foto.remove(); raiz.classList.remove("ojos-llega"); }
}
