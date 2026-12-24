// Kit · viste con la interfaz 1.0 lo que el kit pone en una página (kit/interfaz.css). El tema y el tamaño son los de la
// página donde cae; si la página todavía no usa la interfaz, claro y tamaño normal.
/** @template {HTMLElement} T @param {T} e @param {Element | null} [junto] @returns {T} */
export function vestir(e, junto = document.body) {
  const pagina = /** @type {HTMLElement | null | undefined} */ (junto?.closest(".ax"));
  e.classList.add("ax");
  for (const k of ["tema", "tamano"]) { const v = pagina?.dataset[k]; if (v) e.dataset[k] = v; else delete e.dataset[k]; }
  return e;
}
