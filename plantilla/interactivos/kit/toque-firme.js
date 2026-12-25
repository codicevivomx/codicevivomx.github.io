// Kit · toque firme: los botones fijos responden aunque la lista todavía se esté deslizando (24 dic, «Mi cuaderno» a veces no abría).
// La causa: si la lista va con impulso, Chrome gasta el toque en detenerla. Al botón le llegan «pointerdown» y «pointerup», pero nunca «click».
// Sobre la lista está bien: así se detiene. En un botón que está fuera de ella, el alumno toca y no pasa nada.
//
//   toqueFirme(document.getElementById("escena"), document.getElementById("mesa"));      // zona con botones, y la lista que se desliza
//
// `fijo` es para un botón que a ratos se queda pegado a la orilla y a ratos se va con la página: mientras viaja, el toque solo la detiene.
// Si el dedo bajó y subió en el mismo lugar y el «click» no llega en ESPERA, se da aquí. Nunca se dan dos por un toque.
const ESPERA = 120, QUIETO_PX = 12, LARGO = 500, BOTON = "button, summary, a[href]";

/** @param {HTMLElement} zona @param {HTMLElement | null} [lista] lo que se desliza: sus botones quedan como siempre
 *  @param {() => boolean} [fijo] si el botón está quieto en la pantalla en este momento */
export function toqueFirme(zona, lista = null, fijo = () => true) {
  /** @type {{ b: HTMLElement, id: number, x: number, y: number, t: number } | null} */
  let abajo = null;
  let pendiente = 0, dado = false;
  zona.addEventListener("pointerdown", (e) => {
    const en = /** @type {Element} */ (e.target), b = /** @type {HTMLElement | null} */ (en.closest(BOTON));
    dado = false;                                                       // un dedo nuevo: el «click» que llegue ya es suyo
    abajo = b && e.pointerType === "touch" && e.isPrimary && !lista?.contains(b) && fijo() ? { b, id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp } : null;
  }, true);
  zona.addEventListener("pointercancel", () => { abajo = null; }, true);
  zona.addEventListener("pointerup", (e) => {
    const a = abajo; abajo = null;
    if (!a || e.pointerId !== a.id || e.timeStamp - a.t > LARGO || Math.hypot(e.clientX - a.x, e.clientY - a.y) > QUIETO_PX) return;
    clearTimeout(pendiente);
    pendiente = window.setTimeout(() => { pendiente = 0; if (a.b.isConnected) { a.b.click(); dado = true; } }, ESPERA);
  }, true);
  zona.addEventListener("click", (e) => {
    if (!e.isTrusted) return;
    if (pendiente) { clearTimeout(pendiente); pendiente = 0; }          // llegó el de verdad: no hace falta el nuestro
    else if (dado) { dado = false; e.stopImmediatePropagation(); e.preventDefault(); }      // llegó tarde, y ese toque ya contó
  }, true);
}
