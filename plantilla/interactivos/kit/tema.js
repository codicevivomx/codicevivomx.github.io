// Estilo de la página. El público ve siempre el estilo A (claro), sin selector. El estilo B (oscuro) y el selector A/B
// solo existen con ?estilo=b en la dirección (kit v3). Para las pruebas automáticas siguen sirviendo #a y #b (sin selector).
{
  const raiz = document.documentElement;
  const q = new URLSearchParams(location.search).get("estilo");
  const conSelector = q === "b" || q === "a";
  let t = (location.hash === "#b" || location.hash === "#a") ? location.hash.slice(1) : conSelector ? q : "a";
  const marcar = () => document.querySelectorAll(".tema-sel button").forEach((/** @type {any} */ b) => b.setAttribute("aria-pressed", String(b.dataset.tema === raiz.dataset.tema)));
  raiz.dataset.tema = t;
  if (conSelector) {
    raiz.dataset.selectorTema = "";
    document.addEventListener("click", (e) => {
      const o = /** @type {any} */ (e.target), b = o.closest && o.closest(".tema-sel button");
      if (b) { raiz.dataset.tema = b.dataset.tema; marcar(); }
    });
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", marcar); else marcar();
  }
}
