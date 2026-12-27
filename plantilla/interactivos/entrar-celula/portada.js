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
const INVITA = haz.textContent, PRACTICA = "../sub-celula-vegetal/c/";
let pedido = null, codigo = /** @type {any} */ (null), fallas = 0;
/** queda en la lista del aviso técnico (kit/aviso-error.js) sin abrirlo: si después falla algo más, se ve qué falló primero */
function anotar(/** @type {any} */ err) {
  const t = `abrir: ${err?.message || err}`.slice(0, 160), w = /** @type {any} */ (window);
  for (const l of ["__avisosError", "__errores"]) if (!(w[l] ||= []).includes(t)) w[l].push(t);
}
const existe = (/** @type {string} */ url) => fetch(url, { method: "HEAD", cache: "no-store" }).then((r) => r.ok, () => false);
async function traerCodigo() {
  try { return codigo ||= await import("./entrar.js"); } catch (err) {
    if (!(err instanceof TypeError) || !/import|fetch|load/i.test(err.message)) throw err;
    // hay navegadores que recuerdan que un módulo no llegó y ya no lo piden: si la red ya volvió, se abre la página de nuevo
    if (fallas && await existe(import.meta.url)) { location.reload(); await new Promise(() => {}); }
    throw Object.assign(err, { falta: "entrar.js" });
  }
}
async function avisar(/** @type {any} */ err) {
  console.error("entrar:", err); anotar(err); fallas++;
  if (err?.falta) { haz.textContent = "No se pudo cargar. Revisa tu internet."; b.textContent = "Intentar otra vez"; pedido = null; return; }
  haz.textContent = "Este aparato no pudo abrir el 3D."; b.hidden = true;
  if (!await existe(PRACTICA)) return;
  haz.textContent += " La práctica con el microscopio sí funciona.";
  const a = document.createElement("a"); a.className = "boton principal"; a.href = PRACTICA; a.textContent = "Ir a la práctica"; b.after(a);
}
function empezar() {
  return pedido ||= (async () => {
    b.setAttribute("aria-busy", "true");      // sin «disabled»: la interfaz le quita la ruedita y deja la letra gris. «pedido» ya cuida que no se abra dos veces
    await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));      // primero se ve la ruedita; luego, el trabajo pesado
    haz.textContent = INVITA;
    try { const m = await traerCodigo(); await m.empezar(); b.removeEventListener("click", empezar); } catch (err) { await avisar(err); } finally { b.removeAttribute("aria-busy"); }
  })();
}
b.addEventListener("click", empezar);
// la portada ya se ve completa: su imagen, sus letras y su botón
Promise.all([/** @type {HTMLImageElement} */ (document.getElementById("fija")).decode().catch(() => {}), document.fonts.ready]).then(() => requestAnimationFrame(() => requestAnimationFrame(() => SALIDA.lista())));
/** @type {any} */ (globalThis).__entrar = { empezar, estado: () => ({ etapa: "portada" }) };
