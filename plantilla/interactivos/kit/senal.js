// Kit v3 · la flecha de Guíame sobre la pieza (docs/estandar-instrumentos.md §3): además del contorno, una flecha que
// brinca encima de la pieza del paso, para que se vea DÓNDE está aunque sea chica. Si la pieza queda fuera de la
// pantalla, la flecha se pega a la orilla y apunta hacia ella.
//
// crearSenal({ contenedor, camara, lienzo }) → { apuntar(objetos | null), colocar(), el }
//   objetos: Object3D[] de la pieza (p. ej. las mallas de su contorno) · colocar(): después de cada render
import * as THREE from "three";

export function crearSenal({ contenedor, camara, lienzo }) {
  const el = document.createElement("div");
  el.className = "kit-senal"; el.hidden = true; el.setAttribute("aria-hidden", "true");
  el.innerHTML = '<svg viewBox="0 0 40 48"><path d="M20 4v30M8 24l12 14 12-14"/></svg>';
  contenedor.appendChild(el);
  const caja = new THREE.Box3(), v = new THREE.Vector3();
  let objetos = null;

  function apuntar(lista) { objetos = lista && lista.length ? lista : null; if (!objetos) el.hidden = true; }
  function colocar() {
    if (!objetos) { el.hidden = true; return; }
    caja.makeEmpty();
    for (const o of objetos) caja.expandByObject(o);   // el contorno mismo (su «madre» puede ser una pieza mayor: el interruptor cuelga de la base)
    if (caja.isEmpty()) { el.hidden = true; return; }
    const r = lienzo.getBoundingClientRect(), b = (el.parentElement || contenedor).getBoundingClientRect();
    if (!r.width || !r.height) { el.hidden = true; return; }
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, detras = 0;
    for (let i = 0; i < 8; i++) {
      v.set(i & 1 ? caja.max.x : caja.min.x, i & 2 ? caja.max.y : caja.min.y, i & 4 ? caja.max.z : caja.min.z).project(camara);
      if (v.z > 1) { detras++; continue; }
      const x = (v.x + 1) / 2 * r.width, y = (1 - v.y) / 2 * r.height;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y);
    }
    if (detras === 8) { el.hidden = true; return; }
    let x = (x0 + x1) / 2, y = y0 - 10, giro = 0;
    const m = 30;
    if (x < m || x > r.width - m || y < m + 26 || y > r.height - m) {     // fuera (o al ras): a la orilla, apuntando hacia la pieza
      const cx = r.width / 2, cy = r.height / 2, px = Math.min(r.width - m, Math.max(m, x)), py = Math.min(r.height - m, Math.max(m + 26, y));
      if (px !== x || py !== y + 0) giro = Math.atan2(y - cy, x - cx) * 180 / Math.PI - 90;
      x = px; y = py;
    }
    el.hidden = false;
    el.style.left = `${r.left - b.left + x}px`;
    el.style.top = `${r.top - b.top + y}px`;
    el.style.setProperty("--giro", `${giro}deg`);
  }
  return { apuntar, colocar, el };
}
