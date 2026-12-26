/* global ic */
import { instalarAvisos } from "../kit/aviso-error.js";
import { leer } from "../kit/ajustes.js";
import { SALIDA } from "./salida.js";
instalarAvisos("entrar-celula");
// «Preparar para proyector»: la portada ya abre con la letra grande (--e: 1.65). En celular no cambia; al tocar «Empezar», los ajustes siguen a cargo.
if (leer("modoClase") && matchMedia("(min-width: 900px)").matches) document.documentElement.dataset.modoClase = "si";
// Lo único que carga al abrir: la imagen fija y un botón. El 3D (three, el microscopio y la foto) se pide al tocar «Empezar».
for (const e of document.querySelectorAll("[data-ic]")) e.outerHTML = ic(/** @type {HTMLElement} */ (e).dataset.ic);
const b = /** @type {HTMLButtonElement} */ (document.getElementById("b-haz")), haz = /** @type {HTMLElement} */ (document.getElementById("haz"));
let pedido = null;
function empezar() {
  return pedido ||= (async () => {
    b.setAttribute("aria-busy", "true");      // sin «disabled»: la interfaz le quita la ruedita y deja la letra gris. «pedido» ya cuida que no se abra dos veces
    await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));      // primero se ve la ruedita; luego, el trabajo pesado
    try { const m = await import("./entrar.js"); await m.empezar(); b.removeEventListener("click", empezar); } catch (err) {
      console.error("entrar:", err); haz.textContent = "Este aparato no pudo abrir el 3D. La práctica con el microscopio sí funciona."; b.hidden = true;
      const a = document.createElement("a"); a.className = "boton principal"; a.href = "../sub-celula-vegetal/c/"; a.textContent = "Ir a la práctica"; b.after(a);
    } finally { b.removeAttribute("aria-busy"); }
  })();
}
b.addEventListener("click", empezar);
// la portada ya se ve completa: su imagen, sus letras y su botón
Promise.all([/** @type {HTMLImageElement} */ (document.getElementById("fija")).decode().catch(() => {}), document.fonts.ready]).then(() => requestAnimationFrame(() => requestAnimationFrame(() => SALIDA.lista())));
/** @type {any} */ (globalThis).__entrar = { empezar, estado: () => ({ etapa: "portada" }) };
