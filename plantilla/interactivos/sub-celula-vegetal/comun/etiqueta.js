// La etiqueta de una parte en el ocular (célula y paramecio): el nombre va A UN LADO de la parte, unido a ella por una
// línea, y la sigue cuadro a cuadro. Nunca la tapa: quien la pone dice dónde está la parte (a) y dónde empieza el
// espacio libre junto a ella (b); el letrero se acomoda de b hacia afuera. Se quita sola a los pocos segundos, al
// desenfocar o cuando la parte sale del campo.
//
//   const etiqueta = crearEtiqueta(elLetrero, elLinea);       // los dos, hijos del marco del ocular
//   etiqueta.poner("Núcleo", () => ({ a: { x, y }, b: { x, y } }) | null);   // px de la página; null = ya no se ve
//   etiqueta.seguir(borrosa);                                  // cada cuadro
const entre = (a, x, b) => Math.max(a, Math.min(b, x));

export function crearEtiqueta(el, linea) {
  let e = null, firma = "";
  const quitar = () => { e = null; firma = ""; el.hidden = true; linea.hidden = true; };
  function seguir(borrosa = false) {
    if (!e) return;
    const pt = !borrosa && performance.now() / 1000 < e.hasta ? e.punto() : null;
    if (!pt) { quitar(); return; }
    const m = el.parentElement.getBoundingClientRect();
    const ax = pt.a.x - m.left, ay = pt.a.y - m.top, bx = pt.b.x - m.left, by = pt.b.y - m.top;
    const d = Math.hypot(bx - ax, by - ay), nx = d > 0.5 ? (bx - ax) / d : 0, ny = d > 0.5 ? (by - ay) / d : -1;
    const lejos = Math.abs(nx) * e.w / 2 + Math.abs(ny) * e.h / 2;       // de b al centro del letrero, para que todo quede del otro lado
    let cx = e.w >= m.width ? m.width / 2 : entre(e.w / 2, bx + nx * lejos, m.width - e.w / 2);
    let cy = entre(e.h / 2, by + ny * lejos, m.height - e.h / 2);
    // el ocular es redondo: el letrero entero queda dentro del círculo (antes solo dentro del cuadro, y una esquina se
    // salía por el aro). Si no cabe ahí, se recorre hacia el centro lo menos posible.
    const ox = m.width / 2, oy = m.height / 2, R = Math.min(ox, oy) - 8;
    const fuera = (x, y) => Math.hypot(Math.abs(x - ox) + e.w / 2, Math.abs(y - oy) + e.h / 2) > R;
    if (fuera(cx, cy) && !fuera(ox, oy)) {
      let lo = 0, hi = 1;
      for (let i = 0; i < 10; i++) { const k = (lo + hi) / 2; if (fuera(cx + (ox - cx) * k, cy + (oy - cy) * k)) lo = k; else hi = k; }
      cx += (ox - cx) * hi; cy += (oy - cy) * hi;
    }
    const k = [ax, ay, cx, cy].map((v) => v.toFixed(1)).join("|");
    if (k === firma) return;
    firma = k;
    el.style.left = cx.toFixed(1) + "px"; el.style.top = cy.toFixed(1) + "px";
    linea.style.left = ax.toFixed(1) + "px"; linea.style.top = ay.toFixed(1) + "px";
    linea.style.width = Math.hypot(cx - ax, cy - ay).toFixed(1) + "px";
    linea.style.transform = `rotate(${Math.atan2(cy - ay, cx - ax).toFixed(4)}rad)`;
  }
  return {
    poner(texto, punto, segundos = 5) {
      el.textContent = texto; el.hidden = false; linea.hidden = false; firma = "";
      e = { punto, hasta: performance.now() / 1000 + segundos, w: el.offsetWidth, h: el.offsetHeight };
      seguir();
    },
    seguir, quitar,
    activa: () => !!e,
  };
}
