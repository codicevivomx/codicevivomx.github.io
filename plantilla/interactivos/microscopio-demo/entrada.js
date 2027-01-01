// La entrada del microscopio (portada B de Diseño, aprobada por Gato el 31 dic; texto y tiempos, el 1 ene): una sola foto se queda puesta desde la portada hasta que el 3D
// ya se dibujó detrás en la misma pose. Al tocar «Empezar» el botón espera con su rueda; luego el texto y la foto se van sobre su doble, la cabeza se separa del ocular,
// se ladea a la derecha y ya está en «Prende la luz»: no sale otra pantalla con otro «Empezar». Si se entra directo (?directo=1 o ?captura) se llega a la mesa, al cuadro 1, que sí lo trae.
// Las fotos las pone index.html (#foto-entrada), solo la que toca: ocular-* con portada; de-pie-* si se entra directo. Se toman con
// modelos/kit-instrumentos/fuentes/foto-entrada.mjs: si cambian esta pose, «llegas», la mesa, el modelo o la tinta, se toman otra vez.
import { movimientoReducido } from "../kit/ajustes.js";

/** la pose de la portada. Va fija: no sigue a «llegas». En PC la columna de lo que se lee ya corre 0.125 */
export const cuadroPortada = () => ({ id: "portada", p: [0.01, 0.412, 0.202], t: [0, 0.195, 0.02], corre: innerWidth >= 900 ? [0.045, 0.05] : [0.02, 0.12] });
const PRIMERO = 1;      // «Prende la luz», en los pasos de ojos.js
const FUNDE_MS = 300, LADEA_MS = 900, TOPE_MS = 3000, CAJA = [0.12, 0.72];      // CAJA: entre qué partes del viaje aparece la caja del contacto
const espera = (/** @type {number} */ ms) => new Promise((r) => setTimeout(r, ms)), cuadro = () => Promise.race([new Promise((r) => requestAnimationFrame(r)), espera(120)]);

/** ya hay modelo: del retrato al 3D. caja(k): cuánto se ve la caja del contacto, de 0 a 1 @param {{ ojos: any, mesa: any, cambio: () => void, caja: (k: number) => void }} o */
export async function llega({ ojos, mesa, cambio, caja }) {
  const raiz = document.documentElement, foto = document.getElementById("foto-entrada"), portada = document.getElementById("portada"), sube = !!foto && !raiz.classList.contains("entra-directo"), quieto = movimientoReducido();
  if (sube) {
    raiz.classList.add("ojos-llega"); ojos.irAPaso(PRIMERO, 0);      // sin letreros ni toques hasta que la cabeza llega; la frase se arma detrás de la foto
    if (!quieto) { caja(0); ojos.O.poner(cuadroPortada()); }      // con «Menos movimiento» detrás de la foto ya está el paso 1: un solo difuminado
  }
  raiz.classList.remove("ojos-espera"); if (!foto) return;
  try {
    // el cuarto del fondo entra en 0.4 s: se espera detrás de la foto
    await Promise.race([mesa?.lista, espera(TOPE_MS)]); const t = performance.now(); do { cambio(); await cuadro(); } while (mesa?.cuadro() && performance.now() - t < 900);
    cambio(); await cuadro(); await cuadro();
    if (portada) portada.hidden = true; raiz.classList.remove("portada-espera");
    foto.style.opacity = "0"; await espera(FUNDE_MS);
    for (const t1 = performance.now(); +getComputedStyle(foto).opacity > 0.005 && performance.now() - t1 < 1500;) await cuadro();      // con el celular cargado la foto tarda más que el reloj: la cabeza no se mueve hasta que ya no se ve
    if (sube && !quieto) {
      let ya = false; ojos.O.ir("luz", { dur: LADEA_MS, al: () => { ya = true; } });
      for (const t2 = performance.now(); !ya && performance.now() - t2 < 4 * LADEA_MS;) { await cuadro(); const q = Math.max(0, Math.min(1, ((performance.now() - t2) / LADEA_MS - CAJA[0]) / (CAJA[1] - CAJA[0]))); caja(q * q * (3 - 2 * q)); }
      caja(1); await cuadro(); await cuadro();      // los letreros salen con la cabeza ya quieta: armarlos a medio camino la congelaba 0.4 s en un celular lento
    }
  } finally { if (portada) portada.hidden = true; caja(1); foto.remove(); raiz.classList.remove("ojos-llega", "portada-espera"); }
}
