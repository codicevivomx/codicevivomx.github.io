// Kit · Tlamatini, «con mis palabras»: una caja corta donde el alumno explica lo que vio. No se califica y se puede saltar. El porqué sale
// después, junto a lo que escribió. Su hoja de estilos es escribe.css.
//
//   import { crearEscribe } from "../kit/escribe.js";
//   const X = crearEscribe({ cuaderno: C });                               // C: de crearCuaderno (kit/cuaderno.js)
//   const r = await X.abrir({ id: "porque_sal", pregunta: "¿Por qué la aguja no se movió?", porque: "Al revolver, la sal se separó…" });
//     r → { texto: "…" } escribió · { salto: true } no quiso · { cerrado: true } alguien llamó a X.cerrar()
//   X.cerrar();      al reiniciar o cambiar de paso. Si todavía no había contestado, no se guarda nada
//
// Lo escrito se queda en el cuaderno de ESTE aparato: este archivo no usa red, no pide nombre y no lo manda a ningún lado. «Terminar clase», en el
// cuaderno, también lo borra. Hasta que contesta o salta, el porqué no está en la página: ni oculto, ni para el lector de pantalla.
// La promesa se cumple al tocar «Seguir», ya leído el porqué. Una caja a la vez: abrir otra cierra la anterior.
import { vestir } from "./interfaz.js";

export const LARGO = 280;
/** @typedef {{ id: string, pregunta: string, porque: string }} Pide  @typedef {{ texto: string } | { salto: true } | { cerrado: true }} Respuesta */
/** @param {string} tag @param {string} [clase] @param {string} [texto] @returns {any} */
const el = (tag, clase, texto) => { const e = document.createElement(tag); if (clase) e.className = clase; if (texto != null) e.textContent = texto; return e; };

/** @param {{ cuaderno?: { guardar: (p: any) => Promise<any> } | null, junto?: Element }} o  junto: de dónde toma el tema claro u oscuro */
export function crearEscribe({ cuaderno = null, junto } = {}) {
  /** @type {null | (() => void)} */ let quitar = null;

  function abrir(/** @type {Pide} */ { id, pregunta, porque }) {
    if (!id || !pregunta || !porque) throw new Error("escribe: hacen falta id, pregunta y porque");
    quitar?.();
    return new Promise((/** @type {(r: Respuesta) => void} */ listo) => {
      const d = vestir(el("dialog", "cv-escribe"), junto || document.querySelector(".ax")), n = `cv-escribe-${id}`;
      const titulo = el("h2", "", pregunta), caja = el("textarea"), nota = el("p", "cv-escribe-nota", "Se queda en tu cuaderno, en este aparato. No se califica ni se envía."), pie = el("div", "cv-escribe-pie"), salta = el("button", "", "Saltar"), va = el("button", "principal", "Listo");
      titulo.id = n; titulo.tabIndex = -1; nota.id = n + "-nota"; d.setAttribute("aria-labelledby", n);
      Object.assign(caja, { rows: 3, maxLength: LARGO, placeholder: "Escríbelo como se lo contarías a alguien.", autocomplete: "off", spellcheck: true }); caja.setAttribute("aria-labelledby", n); caja.setAttribute("aria-describedby", nota.id);
      salta.type = va.type = "button"; va.disabled = true; pie.append(salta, va); d.append(titulo, caja, nota, pie);

      /** @type {Respuesta | null} */ let r = null; let fin = false, guarda = false;
      const V = globalThis.visualViewport, acomoda = () => { d.style.setProperty("--arriba", `${Math.round(V?.offsetTop || 0)}px`); d.style.setProperty("--alto", `${Math.round(V?.height || innerHeight)}px`); };      // con el teclado abierto, lo que queda visible
      const termina = () => { if (fin) return; fin = true; quitar = null; V?.removeEventListener("resize", acomoda); V?.removeEventListener("scroll", acomoda); if (d.open) d.close(); d.remove(); listo(r || { cerrado: true }); };
      quitar = termina;

      /** ya contestó: ahora sí, el porqué */
      function sigue(/** @type {Respuesta} */ como, /** @type {string} */ aviso = "") {
        if (fin) return; r = como; const seguir = el("button", "principal", "Seguir"); seguir.type = "button"; seguir.addEventListener("click", termina);
        const partes = "texto" in como ? [el("h3", "", "Tú dijiste"), el("p", "cv-escribe-tuyo", como.texto)] : []; if (aviso) partes.push(el("p", "cv-escribe-nota", aviso));
        const solo = el("div", "cv-escribe-pie"); solo.append(seguir); d.replaceChildren(titulo, ...partes, el("h3", "", "Lo que pasó"), el("p", "cv-escribe-porque", porque), solo); d.dataset.ya = "si"; d.scrollTop = 0; titulo.focus({ preventScroll: true });
      }
      caja.addEventListener("input", () => { va.disabled = !caja.value.trim(); });
      caja.addEventListener("focus", () => { setTimeout(() => { if (!fin) d.scrollTop = 0; }, 350); });      // al salir el teclado, la pregunta sigue a la vista
      salta.addEventListener("click", () => sigue({ salto: true }));
      va.addEventListener("click", async () => {
        const texto = caja.value.trim().replace(/\s*\n\s*/g, " "); if (!texto || guarda) return; guarda = true; va.disabled = salta.disabled = true;
        const pagina = cuaderno ? await cuaderno.guardar({ tipo: "palabras", titulo: pregunta, datos: [["Con mis palabras", texto], ["Lo que pasó", porque]] }).catch(() => null) : null;
        sigue({ texto }, cuaderno && !pagina ? "No se pudo guardar en tu cuaderno." : "");
      });
      d.addEventListener("cancel", (/** @type {Event} */ e) => e.preventDefault());      // «Escape» no borra lo que lleva escrito: para salir está «Saltar»
      V?.addEventListener("resize", acomoda); V?.addEventListener("scroll", acomoda); acomoda();
      document.body.append(d); d.showModal(); titulo.focus({ preventScroll: true });      // primero lee; el teclado sale cuando toca la caja
    });
  }
  return { abrir, cerrar() { quitar?.(); }, get abierta() { return !!quitar; } };
}
