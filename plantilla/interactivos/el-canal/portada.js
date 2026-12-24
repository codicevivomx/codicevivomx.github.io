// Mientras no se toca «Empezar» solo hay una imagen: el 3D se pide después.
const b = /** @type {HTMLButtonElement} */ (document.getElementById("b-haz")); let pedido = false;
const cargar = () => import("./canal.js");
async function empezar(ev) { if (pedido) return; pedido = true; ev.stopImmediatePropagation(); b.removeEventListener("click", empezar, true); b.textContent = "Un momento…"; b.disabled = true;
  try { const m = await cargar(); await m.empezar(); } catch (e) { console.error(e); pedido = false; b.addEventListener("click", empezar, true); b.textContent = "Intentar otra vez"; } b.disabled = false; }
b.addEventListener("click", empezar, true); if (new URLSearchParams(location.search).has("captura")) cargar();
