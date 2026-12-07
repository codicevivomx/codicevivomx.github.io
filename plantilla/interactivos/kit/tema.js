// Selector de estilo A / B (comparación). Recuerda la elección en este navegador si se puede.
{
  const raiz = document.documentElement;
  let t = (location.hash === "#b" || location.hash === "#a") ? location.hash.slice(1) : null;
  if (!t) { try { t = localStorage.getItem("cv-tema"); } catch (e) {} }
  if (t !== "a" && t !== "b") t = "b";
  const marcar = () => document.querySelectorAll(".tema-sel button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.tema === raiz.dataset.tema)));
  const poner = (v) => { raiz.dataset.tema = v; marcar(); try { localStorage.setItem("cv-tema", v); } catch (e) {} };
  raiz.dataset.tema = t;
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest(".tema-sel button");
    if (b) poner(b.dataset.tema);
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", marcar); else marcar();
  new MutationObserver(marcar).observe(document.documentElement, { childList: true, subtree: true });
}
