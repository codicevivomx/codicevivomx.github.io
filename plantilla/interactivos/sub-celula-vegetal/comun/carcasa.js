/* global ic */
// La carcasa de las actividades de mesa (Clasifica y Vacunas) sobre la interfaz 1.0: arriba el nombre y las pestañas, en medio
// la mesa y abajo un panel con UNA instrucción y el botón que sigue. Estilos: carcasa.css. El HTML vive en cada index.html.
import { crearAjustes } from "../../kit/ajustes-pantalla.js";
import * as ajustes from "../../kit/ajustes.js";
import { alternarSonido, sonidoActivo } from "../../kit/sonido.js";
import { toqueFirme } from "../../kit/toque-firme.js";

const $ = (id) => /** @type {any} */ (document.getElementById(id));

/** íconos, Ajustes, el sonido como lo pide Ajustes (desde el primer toque) y el menú «Más» @param {{ alSonar?: () => void }} [op] */
export function conectarCarcasa({ alSonar } = {}) {
  for (const e of document.querySelectorAll("[data-ic]")) e.outerHTML = ic(/** @type {HTMLElement} */ (e).dataset.ic);
  toqueFirme($("escena"), $("mesa"));      // los botones fijos responden aunque la mesa todavía se deslice
  const A = crearAjustes({ alSonar });
  $("b-ajustes").addEventListener("click", () => A.abrir());
  let tocada = false;
  const comoAjustes = () => { if (tocada && sonidoActivo() !== ajustes.leer("volumen") > 0) alternarSonido(); };
  addEventListener("pointerdown", () => { if (!tocada) { tocada = true; comoAjustes(); } }, true);
  ajustes.alCambiar(comoAjustes, "volumen");
  const mas = $("mas");
  document.addEventListener("click", (e) => { if (mas.open && (!mas.contains(e.target) || e.target.closest(".mas-lista button"))) mas.open = false; });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && mas.open) { mas.open = false; mas.querySelector("summary").focus(); } });
}

/** cambia algo del panel sin que la mesa se recorra bajo el dedo: si el panel se achica y la mesa estaba hasta abajo, se rellena
    lo que falta (el relleno se quita solo al desplazar) @param {() => void} f */
export function sinBrinco(f) {
  const m = $("mesa"), antes = m.scrollTop;
  f();
  m.style.setProperty("--relleno", "0px");
  const falta = antes - (m.scrollHeight - m.clientHeight);
  if (falta > 0) m.style.setProperty("--relleno", `${falta}px`);
  if (m.scrollTop !== antes) m.scrollTo({ top: antes, behavior: "instant" });
}

/** la única instrucción de la pantalla; vacía cuando la guía o la pregunta ya la dicen @param {string} t */
export function decir(t) { const h = $("haz"); if (h.textContent !== t) h.textContent = t; h.hidden = !t; }

/** el acento va en un solo botón: el que toca ahora @param {HTMLElement[]} botones @param {HTMLElement | null} cual */
export function acento(botones, cual) { for (const b of botones) b.classList.toggle("principal", b === cual); }
