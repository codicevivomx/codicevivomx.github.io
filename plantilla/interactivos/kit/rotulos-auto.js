// Kit · los rótulos de las piezas no se enciman (pulido del 12 dic, el cel de Gato: en el pH se amontonaban Vinagre,
// Limón, Agua, Agua con jabón y Bicarbonato). Se instala solo (lo importan guiame.js y resaltado.js) y acomoda los
// rótulos que la pieza ya pinta con la carcasa común: <span class="rotulo"> dentro de `#rotulos`, colocados por la
// pieza con left/top en cada cuadro. La pieza no cambia nada: el kit los corre con la propiedad `translate` (que se
// suma a su lugar) a un segundo o tercer renglón y, si aun así chocan, esconde todos menos el de la pieza TOCADA (el
// rótulo más cercano al último toque, por 4 s) y los que la pieza marque con la clase `elegida` o `del-paso`.
// Una pieza nueva puede usar mejor kit/etiquetas.js (crearEtiquetas), que hace lo mismo desde el principio.
// `?rotulos=no` lo apaga (pruebas). window.__rotulos: { vistos, corridos, escondidos } de la última pasada.
import { acomodar } from "./acomodo.js";

let puesto = false;
export function instalarRotulos({ cada = 120 } = {}) {
  if (puesto || typeof document === "undefined" || /[?&]rotulos=no\b/.test(location.search)) return;
  puesto = true;
  const estilo = document.createElement("style");
  estilo.textContent = ".rotulo.kit-encimado { visibility: hidden !important; }";
  document.head.append(estilo);
  let toque = null, tAnt = 0;
  addEventListener("pointerdown", (e) => { toque = { x: e.clientX, y: e.clientY, t: performance.now() }; }, true);
  const R = (window.__rotulos = { vistos: 0, corridos: 0, escondidos: 0 });
  function pasada(t) {
    requestAnimationFrame(pasada);
    if (t - tAnt < cada) return;
    tAnt = t;
    const cont = document.getElementById("rotulos");
    if (!cont || cont.hidden || !cont.getClientRects().length) return;
    const z = cont.getBoundingClientRect(), cajas = [], els = new Map();
    let k = 0;
    for (const el of /** @type {NodeListOf<HTMLElement>} */ (cont.querySelectorAll(".rotulo"))) {
      if (el.hidden || el.style.display === "none") { el.classList.remove("kit-encimado"); continue; }
      const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
      const dx = /** @type {any} */ (el).__kx || 0, dy = /** @type {any} */ (el).__ky || 0, id = "r" + k++;       // su lugar propio: sin lo que el kit ya lo corrió
      cajas.push({ id, x: r.left - dx + r.width / 2, y: r.top - dy, w: r.width, h: r.height });
      els.set(id, el);
    }
    R.vistos = cajas.length; R.corridos = 0; R.escondidos = 0;
    if (!cajas.length) return;
    // la ayuda de abajo: el rótulo que caería encima se esconde, y solo ese («Peso y masa» a 360, 25 dic). No entra al acomodo: ahí un choque los quita todos
    const p = document.getElementById("pista"), rp = p?.textContent.trim() && p.checkVisibility({ visibilityProperty: true, opacityProperty: true }) ? p.getBoundingClientRect() : null;
    // y la flecha del paso, igual: el nombre que le queda debajo se cortaba («Ag▾a» en el pH, en PC). La que viaja no: pasaría escondiéndolos
    const s = document.querySelector(".kit-senal:not([hidden]):not([data-viaja])"), rs = s?.getBoundingClientRect();
    // y los botones de abajo («Bote» quedaba encima de «Ver la carta» en el pH, a 412; lo vio E): cuenta cada botón, no toda la franja
    const bs = [...document.querySelectorAll(".acciones > *")].filter((b) => b.checkVisibility({ visibilityProperty: true, opacityProperty: true })).map((b) => b.getBoundingClientRect());
    const tapan = [rp, rs, ...bs].filter((q) => q?.width);
    const primero = [];
    for (const c of cajas) if (els.get(c.id).matches(".elegida, .del-paso, [data-elegida]")) primero.push(c.id);
    if (toque && t - toque.t < 4000) {                     // la pieza tocada: el rótulo más cercano al dedo (≤ 90 px)
      let mejor = null, d0 = 90;
      for (const c of cajas) { const d = Math.hypot(c.x - toque.x, c.y - 20 - toque.y); if (d < d0) { d0 = d; mejor = c.id; } }
      if (mejor && !primero.includes(mejor)) primero.push(mejor);
    }
    // su lugar; si choca, uno, dos o tres renglones más abajo (nunca hacia arriba: ahí está la pieza)
    const lug = acomodar(cajas, { zona: { x0: z.left + 2, y0: z.top, x1: z.right - 2, y1: z.bottom }, primero, margen: 2,
      lugares: (c) => [0, 1, 2, 3].map((n) => ({ x: c.x - c.w / 2, y: c.y + n * (c.h + 3) })) });
    for (const c of cajas) {
      const el = els.get(c.id), l0 = lug[c.id], l = l0 && tapan.some((q) => l0.x < q.right && l0.x + c.w > q.left && l0.y < q.bottom && l0.y + c.h > q.top) ? null : l0;
      el.classList.toggle("kit-encimado", !l);
      if (!l) { R.escondidos++; continue; }
      const dx = Math.round(l.x - (c.x - c.w / 2)), dy = Math.round(l.y - c.y);
      if (dx || dy) R.corridos++;
      if (dx !== (el.__kx || 0) || dy !== (el.__ky || 0)) { el.__kx = dx; el.__ky = dy; el.style.translate = dx || dy ? `${dx}px ${dy}px` : ""; }
    }
  }
  requestAnimationFrame(pasada);
}
instalarRotulos();
