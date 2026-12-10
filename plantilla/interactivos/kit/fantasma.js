// Clic fantasma (pedido de C, probeta 8 dic): en el cel, al tocar algo que abre otra vista (la escala de cerca, una
// ficha), el navegador manda el «click» del dedo ~300 ms después, y ese clic cae en el botón que quedó debajo en la vista
// nueva (p. ej. «Lectura real»). Cualquier página con «tocar para abrir» lo tiene.
// Arreglo: al abrir una vista por un toque, los clics dentro de esa vista durante los primeros ms se tragan. Si la vista
// se abrió con el teclado (sin dedo reciente), no se traga nada: Enter abre y el siguiente Enter ya funciona.
//
//   import { abrioPorToque } from "../kit/fantasma.js";
//   function abrirOcular() { …; abrioPorToque($("ocular")); }
//   // o en general: tragarClics(contenedor, 450)
let ultimoDedo = -Infinity;
const anotar = () => { ultimoDedo = performance.now(); };
if (typeof document !== "undefined") {
  document.addEventListener("pointerdown", anotar, true);
  document.addEventListener("touchstart", anotar, { capture: true, passive: true });
}

// traga los clics en «raiz» durante «ms» (fase de captura: no llegan a ningún botón)
export function tragarClics(raiz = document, ms = 450) {
  const hasta = performance.now() + ms;
  const f = (e) => {
    if (performance.now() > hasta) { raiz.removeEventListener("click", f, true); return; }
    e.stopPropagation(); e.preventDefault();
  };
  raiz.addEventListener("click", f, true);
  setTimeout(() => raiz.removeEventListener("click", f, true), ms + 50);
}

// la vista se acaba de abrir: si fue con el dedo (o el ratón) hace menos de «reciente» ms, traga el clic que viene
export function abrioPorToque(raiz = document, { ms = 450, reciente = 700 } = {}) {
  if (performance.now() - ultimoDedo > reciente) return false;
  tragarClics(raiz, ms);
  return true;
}
