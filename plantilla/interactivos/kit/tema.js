// Estilo de la página. El público ve siempre el estilo A (claro), sin selector. El estilo B (oscuro) y el selector A/B
// solo existen con ?estilo=b en la dirección (kit v3). Para las pruebas automáticas siguen sirviendo #a y #b (sin selector).
{
  const raiz = document.documentElement;
  const q = new URLSearchParams(location.search).get("estilo");
  const conSelector = q === "b" || q === "a";
  let t = (location.hash === "#b" || location.hash === "#a") ? location.hash.slice(1) : conSelector ? q : "a";
  const marcar = () => document.querySelectorAll(".tema-sel button").forEach((/** @type {any} */ b) => b.setAttribute("aria-pressed", String(b.dataset.tema === raiz.dataset.tema)));
  raiz.dataset.tema = t;

  // interfaz 1.0 (docs/adoptar-interfaz.md): class="ax" va en <body>, nunca en <html>. Lo de atrás decide claro u oscuro: la
  // mesa es clara; el ocular y sus controles, oscuros; el cuadro 3D dentro del ocular, claro otra vez. Desde 1600 px (pizarra,
  // proyector) todo crece junto. Se pone en cuanto existe cada parte, antes de que se dibuje.
  const VISTE = /** @type {[string, () => string][]} */ ([["body", () => deDia()], ["#ocular, #ocular .mandos", () => "oscuro"], [".o-zona-mandos", () => deDia()]]);
  const deDia = () => (raiz.dataset.tema === "b" ? "oscuro" : "claro"), grande = matchMedia("(min-width: 1600px)");
  const vestir = () => {
    for (const [sel, tema] of VISTE) document.querySelectorAll(sel).forEach((/** @type {any} */ e) => {
      if (!e.classList.contains("ax")) e.classList.add("ax");
      if (e.dataset.tema !== tema()) e.dataset.tema = tema();
      e.toggleAttribute("data-nitido", raiz.hasAttribute("data-ligera"));     // calidad ligera: sin vidrio (kit/calidad.js)
      if (grande.matches) e.dataset.tamano = "proyector"; else delete e.dataset.tamano;
    });
  };
  const alArmar = new MutationObserver(vestir);
  alArmar.observe(raiz, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", () => { alArmar.disconnect(); vestir(); });
  grande.addEventListener("change", vestir); raiz.addEventListener("nitidez", vestir);
  if (conSelector) {
    raiz.dataset.selectorTema = "";
    document.addEventListener("click", (e) => {
      const o = /** @type {any} */ (e.target), b = o.closest && o.closest(".tema-sel button");
      if (b) { raiz.dataset.tema = b.dataset.tema; marcar(); vestir(); }
    });
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", marcar); else marcar();
  }
}
