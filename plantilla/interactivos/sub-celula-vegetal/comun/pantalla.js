/* global P, ic */
// La pantalla de los dos sub-simuladores (célula y paramecio) con la interfaz 1.0 (plantilla/interfaz/): la barra, el pie con UNA
// instrucción, «Más» (calidad y los mismos gestos con botones) y la señal: un punto azul sobre lo que toca hacer ahora.
// Quién manda: practica.js de cada pieza dice qué y dónde; aquí solo se pinta. Estilos: interfaz.css.
import { crearAjustes } from "../../kit/ajustes-pantalla.js";

const $ = (id) => /** @type {any} */ (document.getElementById(id));
const NIVELES = [["ligera", "Ligera"], ["alta", "Alta"], ["deluxe", "Deluxe"]];

/** @param {string} nombre @param {{ regreso?: string, cuaderno?: boolean }} [op] */
export const barra = (nombre, { regreso = "", cuaderno = true } = {}) => `<header class="barra ax" data-tema="oscuro">
  ${regreso ? `<a id="volver-unidad" class="boton icono" href="${regreso}" aria-label="Regresar a la unidad">${ic("regresar")}</a>` : ""}
  <h1>${nombre} <small>40×</small></h1>
  ${cuaderno ? P.icono("Mi cuaderno", "cuaderno", { id: "b-cuaderno" }) : ""}${P.icono("Ajustes", "ajustes", { id: "b-ajustes", "aria-haspopup": "dialog" })}
</header>`;

/** @param {string[][]} mandos @param {boolean} [guardar] */
export const pie = (mandos, guardar = true) => `<footer class="abajo">
  <p id="pista" role="status">Cargando…</p>
  ${guardar ? `<button id="b-guardar" type="button" class="boton" hidden>${ic("cuaderno")}Guardar</button>` : ""}
  <details class="alternativos" id="alternativos"><summary>${ic("bajar")}Con botones</summary>
    <div class="mandos">${mandos.map(([k, t]) => P.boton(t, { "data-hacer": k })).join("")}</div>
    <p class="rot">Calidad del dibujo</p>
    ${P.pestanas("Calidad del dibujo", NIVELES.map((n) => n[1]), 1, "", NIVELES.map(([n]) => ({ "data-calidad": n }))).replace("<div ", '<div id="calidad" ')}
  </details>
</footer>`;

export const lado = (rotulo, medida) => `<div class="al-lado">
  <output id="porciento" class="medida" aria-live="off">${medida}</output>
  <div id="perilla" class="perilla" role="slider" tabindex="0" aria-label="Micrométrico: enfoque fino" aria-valuemin="0" aria-valuemax="100"><i></i></div>
  <span class="rotulo">${rotulo}</span></div>`;

/** conecta lo que ya está en la página @param {{ nivel: string, alNivel: (n: string) => void, alSonar?: () => void }} op */
export function conectar({ nivel, alNivel, alSonar }) {
  const A = crearAjustes({ alSonar });
  $("b-ajustes").addEventListener("click", () => A.abrir());
  const pone = (n) => { for (const b of $("calidad").children) { const si = b.dataset.calidad === n; b.setAttribute("aria-selected", String(si)); b.tabIndex = si ? 0 : -1; } };
  pone(nivel);
  $("calidad").addEventListener("elegida", (e) => alNivel(e.target.dataset.calidad));
  const senal = document.createElement("i"); senal.id = "senal"; senal.className = "senal"; senal.hidden = true; senal.setAttribute("aria-hidden", "true"); $("escena").append(senal);
  let firma = "", dicho = "";
  return {
    di(texto) { if (texto !== dicho) { $("pista").textContent = texto; dicho = texto; } },
    /** dónde va el dedo ahora, en px de la página; null: no hay nada que tocar @param {{ x: number, y: number } | null} p */
    senala(p) {
      const r = p && $("escena").getBoundingClientRect(), k = p ? `${Math.round(p.x - r.left)}|${Math.round(p.y - r.top)}` : "";
      if (k === firma) return; firma = k; senal.hidden = !p;
      if (p) { const [x, y] = k.split("|"); senal.style.left = x + "px"; senal.style.top = y + "px"; }
    },
  };
}
