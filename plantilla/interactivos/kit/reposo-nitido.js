// Tlahcuilo · el cuadro nítido en reposo (25 dic 2026, pedido de G: en ligera, a 390 px, los números del dinamómetro no se leían).
// Ligera dibuja a un punto por píxel de CSS y sin suavizado. Con la vista quieta sobra tiempo: se repite el último cuadro con más puntos,
// y antes del siguiente se regresa a los de siempre. Ese cuadro no cuenta para la calidad automática.
// Cambiar los puntos borra el lienzo; por eso se cambia y se pinta en la misma tarea, y ningún cuadro sale vacío.
// El primero se mide de verdad (readPixels espera a la tarjeta): si tarda más de TOPE_MS, en ese aparato ya no se repite.
export const REPOSO_MS = 260, PUNTOS = 2, TOPE_MS = 120;

/**
 * @param {{ renderer: any, pintar: (esc: any, cam: any) => void, puede: () => boolean, ocupado?: () => boolean, anota?: (que: string, mas?: any) => void,
 *   ahora?: () => number, reloj?: { poner: (f: () => void, ms: number) => any, quitar: (id: any) => void }, puntos?: () => number }} op
 */
export function crearReposoNitido({ renderer, pintar, puede, ocupado, anota, ahora = () => performance.now(), reloj = { poner: (f, ms) => setTimeout(f, ms), quitar: (id) => clearTimeout(id) }, puntos = () => Math.min(PUNTOS, globalThis.devicePixelRatio || 1) }) {
  const N = { activa: false, nitido: false, cuadros: 0, ms: /** @type {number | null} */ (null), lento: false, antes, despues, prender, apagar };
  let base = 1, puestos = 1, cita = /** @type {any} */ (null), ultimo = /** @type {any[] | null} */ (null);
  const cancelar = () => { if (cita !== null) reloj.quitar(cita); cita = null; };
  const citar = () => { cancelar(); cita = reloj.poner(entrar, REPOSO_MS); };
  /** Antes de dibujar un cuadro normal: de vuelta a los puntos de siempre. */
  function antes() {
    cancelar();
    if (!N.nitido) return;
    N.nitido = false;
    if (renderer.getPixelRatio() === puestos) renderer.setPixelRatio(base);       // si alguien ya puso otros (cambió la calidad), se respetan
  }
  /** Después de un cuadro normal: si nadie dibuja en un momento, entra el nítido. */
  function despues(/** @type {any} */ esc, /** @type {any} */ cam) {
    ultimo = [esc, cam];
    if (N.activa && !N.lento) citar();
  }
  function entrar() {
    cita = null;
    if (!N.activa || N.lento || N.nitido || !ultimo || !puede() || globalThis.document?.hidden) return;
    if (ocupado?.()) return citar();                                              // con un dedo abajo, después
    base = renderer.getPixelRatio(); puestos = puntos();
    const gl = renderer.getContext();
    if (puestos <= base || gl.isContextLost?.()) return;
    const t0 = ahora();
    renderer.setPixelRatio(puestos); N.nitido = true; N.cuadros++;
    pintar(ultimo[0], ultimo[1]);
    if (N.ms === null) {
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
      N.ms = ahora() - t0;
      if (N.ms > TOPE_MS) { N.lento = true; anota?.("cuadro nítido lento: ya no se repite", { ms: Math.round(N.ms) }); }
    }
  }
  function prender() { N.activa = true; if (ultimo && !N.lento) citar(); }
  /** Deja de haber cuadros nítidos; si hay uno puesto, se vuelve a pintar normal. */
  function apagar() { N.activa = false; const estaba = N.nitido; antes(); if (estaba && ultimo && !renderer.getContext().isContextLost?.()) pintar(ultimo[0], ultimo[1]); }
  return N;
}
