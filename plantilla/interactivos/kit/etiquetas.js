// Kit · etiquetas 3D que no se enciman (pulido del 12 dic, el cel de Gato: en el pH se amontonaban Vinagre, Limón,
// Agua, Agua con jabón y Bicarbonato). Un acomodador para los rótulos que siguen a una pieza (frascos, muestras, pesas):
//   1. cada rótulo prueba cuatro lugares junto a su pieza: abajo, arriba, abajo en un segundo renglón y arriba en un
//      segundo renglón; se queda con el primero donde no toca a otro rótulo ni se sale de la zona libre;
//   2. si aun así dos chocan, no se muestra ninguno de los que chocan: solo queda a la vista el de la pieza TOCADA y el
//      de la pieza del PASO actual (esos se colocan primero y nunca se esconden).
// El rótulo de la pieza tocada o del paso lleva la clase `elegida` (para resaltarlo en el CSS de la pieza).
//
//   const ET = crearEtiquetas({ contenedor: $("rotulos"), camara, lienzo });
//   ET.poner([{ id: "vinagre", texto: "Vinagre", punto: () => frasco.getWorldPosition(v) }, …]);   // crea los <span class="rotulo">
//   ET.colocar({ tocada: E.agarrado, paso: guia.control });       // en cada cuadro (o al moverse la cámara)
//   ET.el(id) → su <span> (para clases propias) · ET.visibles() → ids a la vista
// Quien ya pinta sus rótulos por su cuenta no tiene que hacer nada: kit/rotulos-auto.js los acomoda solo. El cálculo
// (sin DOM ni three) está en kit/acomodo.js: acomodar(cajas, { zona, primero }).
import * as THREE from "three";
import { acomodar } from "./acomodo.js";

export { acomodar };

export function crearEtiquetas({ contenedor, camara, lienzo, clase = "rotulo", zonaLibre = null }) {
  const lista = [], v = new THREE.Vector3();
  const ET = {
    poner(items) {
      for (const it of lista) it.el.remove();
      lista.length = 0;
      for (const it of items) {
        const el = document.createElement("span");
        el.className = clase; el.textContent = it.texto; el.setAttribute("aria-hidden", "true"); el.hidden = true;
        contenedor.append(el);
        lista.push({ ...it, el, w: 0, h: 0 });
      }
    },
    texto(id, t) { const it = lista.find((x) => x.id === id); if (it && it.el.textContent !== t) { it.el.textContent = t; it.w = 0; } },
    el: (id) => lista.find((x) => x.id === id)?.el || null,
    visibles: () => lista.filter((x) => !x.el.hidden).map((x) => x.id),
    colocar({ tocada = null, paso = null, mostrar = true } = {}) {
      if (!mostrar) { for (const it of lista) it.el.hidden = true; return; }
      const r = lienzo.getBoundingClientRect(), c = contenedor.getBoundingClientRect(), cajas = [];
      const primero = [tocada, paso].flat().filter((x) => x != null);
      for (const it of lista) {
        if (it.visible && !it.visible()) { it.el.hidden = true; continue; }
        v.copy(typeof it.punto === "function" ? it.punto() : it.punto).project(camara);
        const x = r.left - c.left + (v.x + 1) / 2 * r.width, y = r.top - c.top + (1 - v.y) / 2 * r.height;
        if (v.z > 1 || x < 0 || x > c.width || y < 0 || y > c.height) { it.el.hidden = true; continue; }
        if (!it.w) { it.el.hidden = false; it.el.style.left = "0px"; it.el.style.top = "0px"; it.w = it.el.offsetWidth; it.h = it.el.offsetHeight; }
        cajas.push({ id: it.id, x, y, w: it.w, h: it.h });
      }
      const z = zonaLibre?.() || { x0: 2, y0: 2, x1: c.width - 2, y1: c.height - 2 };
      const lug = acomodar(cajas, { zona: z, primero });
      for (const it of lista) {
        const l = lug[it.id];
        if (!l) { it.el.hidden = true; continue; }
        it.el.hidden = false;
        it.el.style.transform = "none"; it.el.style.margin = "0";
        it.el.style.left = `${Math.round(l.x)}px`; it.el.style.top = `${Math.round(l.y)}px`;
        it.el.classList.toggle("elegida", primero.includes(it.id));
        it.el.dataset.lugar = String(l.lugar);
      }
    },
    quitar() { for (const it of lista) it.el.remove(); lista.length = 0; },
  };
  return ET;
}
