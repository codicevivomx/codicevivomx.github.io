/* global ic */
import { instalarAvisos } from "../kit/aviso-error.js";
import { SALIDA } from "./salida.js";
instalarAvisos("el-canal");
// Mientras no se toca «Empezar» solo hay una imagen y un botón: el 3D se pide después.
for (const e of document.querySelectorAll("[data-ic]")) e.outerHTML = ic(/** @type {HTMLElement} */ (e).dataset.ic);
const b = /** @type {HTMLButtonElement} */ (document.getElementById("b-haz")), haz = /** @type {HTMLElement} */ (document.getElementById("haz")); let pedido = null;
function empezar() {
  return pedido ||= (async () => {
    b.setAttribute("aria-busy", "true"); b.disabled = true;
    try { const m = await import("./canal.js"); await m.empezar(); b.removeEventListener("click", empezar); } catch (err) { console.error("canal:", err); haz.textContent = "Este aparato no pudo abrir el 3D."; b.hidden = true; } finally { b.removeAttribute("aria-busy"); b.disabled = false; }
  })();
}
b.addEventListener("click", empezar);
// la portada ya se ve completa: su imagen, sus letras y su botón
Promise.all([/** @type {HTMLImageElement} */ (document.getElementById("fija")).decode().catch(() => {}), document.fonts.ready]).then(() => requestAnimationFrame(() => requestAnimationFrame(() => SALIDA.lista())));
/** @type {any} */ (globalThis).__canal = { empezar, estado: () => ({ etapa: "portada" }) };
