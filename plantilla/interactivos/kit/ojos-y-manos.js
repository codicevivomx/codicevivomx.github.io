// Kit · la interfaz única de «Ojos y manos» (Gato la aprobó el 27 dic): arriba se lee, en medio trabajan las manos, abajo se decide.
// F fabrica las piezas; quien es dueño de la práctica las coloca. Ejemplo: ejemplos/ojos-y-manos.html
//
//   import { ojosYManos } from "../kit/ojos-y-manos.js";
//   const U = ojosYManos({
//     raiz: $("app"),                          // el elemento .ax de la pantalla. La página enlaza kit/ojos-y-manos.css y, después, interfaz/luz.css
//     menu: { partes, dentro, practicas, muestras, prueba, trata, salir },   // funciones: el renglón que no trae la suya no sale
//     calidad: T,                              // el Tlahcuilo de la pieza (elegir, eleccion, nivel). Sin él, solo se guarda la elección
//     alCambiar: (clave, valor) => {},         // Ajustes, al momento: calidad, verManos, zurdo, botones, volumen, letraGrande, menosMovimiento, luzSalon
//   });
//   U.paso({ frase: "Llévala debajo del objetivo", largo: "La muestra va…", n: 2, de: 5 });   // largo: solo al tocar la frase
//   U.decide("Mirar", alTocar) · U.decide("Soltar", alTocar, { lista: false }) · U.lista(true) · U.decide(null)   // null: no hay nada que decidir
//   U.adentro(alRegresar) · U.adentro(null)    // la esquina: Regresar adentro de algo, Menú en la mesa
//   const G = U.rotulo("Grande", (hacia) => mover(hacia));  G.poner(x, y);  G.quitar();   // con «Mover con botones» salen − y +
//
// Zona de las manos: lo único que puede entrar lleva data-manos="rotulo" (lo pone U.rotulo) o data-manos="cerca" (el círculo «de cerca», lo
// pone la pieza). Lo revisa interfaz/pruebas/revisar-lugar.js.
import * as ajustes from "./ajustes.js";

const pt = (/** @type {number} */ x, /** @type {number} */ y, r = 1.55) => `<circle class="pt" cx="${x}" cy="${y}" r="${r}"/>`;
// la familia de interfaz/iconos.js (guion clásico, no se puede importar): trazo redondo y un punto lleno
/** @type {Record<string, string>} */
const DIBUJO = {
  menu: `<path d="M5 7h14M5 12h14M5 17h6.5"/>${pt(17, 17)}`,
  regresar: `<path d="M12.5 5.5 6 12l6.5 6.5"/>${pt(17.5, 12)}`,
  ajustes: `<path d="M4 8h7.6M17.4 8H20M4 16h2.6M12.4 16H20"/><circle cx="14.5" cy="8" r="2.6"/>${pt(9.5, 16, 2.6)}`,
  cerrar: `<path d="m6.3 6.3 3 3M17.7 6.3l-3 3M6.3 17.7l3-3M17.7 17.7l-3-3"/>${pt(12, 12)}`,
  bajar: `<path d="M5.5 9 12 15.5 18.5 9"/>`,
  mas: `<path d="M12 5.5v13M5.5 12h13"/>`,
  menos: `<path d="M5.5 12h13"/>`,
  partes: `<circle cx="9" cy="14.8" r="5.2"/><path d="M12.8 11 17 6.5h3"/>${pt(9, 14.8)}`,
  dentro: `<path d="M11 4.6a7.5 7.5 0 0 0 0 14.8zM14.6 4.9a7.5 7.5 0 0 1 0 14.2"/>${pt(17.2, 12)}`,
  practicas: `<path d="m4.4 7.2 1.7 1.7 3-3.2M12.6 7.4h7M4.4 16l1.7 1.7 3-3.2M12.6 16.4h3.2"/>${pt(19.4, 16.4)}`,
  muestras: `<path d="M3.5 8h17v8h-17zM15.4 8v8"/>${pt(9.4, 12, 2)}`,
  prueba: `<path d="M6.5 20.5V4.5h11.2l-2.6 4 2.6 4H6.5"/>${pt(10.6, 8.5)}`,
};
const ic = (/** @type {string} */ n) => `<svg class="om-ic" viewBox="0 0 24 24" aria-hidden="true">${DIBUJO[n]}</svg>`;

// Lo de las manos. shortcut: vive aparte de kit/ajustes.js porque agregarlo allá obliga a rearmar todas las piezas; pasarlo cuando la primera
// pieza use esta hoja.
const CLAVE = "codice-manos";
/** @type {Record<string, boolean>} */
const MANOS = { verManos: true, zurdo: false, botones: false, luzSalon: false };
try { const g = JSON.parse(localStorage.getItem(CLAVE) || "{}"); for (const k in MANOS) if (typeof g[k] === "boolean") MANOS[k] = g[k]; } catch { /* sin almacén: lo de fábrica */ }
/** lo que el alumno eligió: { verManos, zurdo, botones, luzSalon } */
export const manos = () => ({ ...MANOS });

/** @param {string} html @returns {any} */
const crea = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
let serie = 0;

/** Cambia un texto difuminando: el viejo se va y en su lugar entra el nuevo; nunca se ven los dos encimados. */
const destino = new WeakMap();
function cambia(/** @type {HTMLElement} */ e, /** @type {string} */ texto) {
  if (!destino.has(e) && e.textContent === texto) return;
  const saliendo = destino.has(e); destino.set(e, texto);
  if (saliendo) return;
  const pon = () => { e.textContent = destino.get(e); destino.delete(e); };
  if (!e.textContent) { pon(); e.animate({ opacity: [0, 1] }, 260); return; }
  // el texto lo cambia el reloj, no el fin de la animación: si al aparato le cuesta dibujar, la palabra no se atrasa
  e.animate({ opacity: [+getComputedStyle(e).opacity, 0, 0, 1], offset: [0, .34, .42, 1] }, 440); setTimeout(pon, 165);
}

/**
 * @param {{ raiz: HTMLElement, menu?: Record<string, (() => void) | undefined>, calidad?: any, alCambiar?: (clave: string, valor: any) => void }} op
 */
export function ojosYManos({ raiz, menu = {}, calidad = null, alCambiar = () => {} }) {
  ajustes.reflejarEnPagina();
  const id = `om${++serie}`;
  const U = crea(`<div class="om" data-om>
    <button type="button" class="om-v om-esquina"><span data-de="menu">${ic("menu")}<b>Menú</b></span><span data-de="regresar">${ic("regresar")}<b>Regresar</b></span></button>
    <div class="om-v om-frase" data-vacia><button type="button" aria-expanded="false" aria-controls="${id}-largo"><span class="om-dicho" data-om-frase></span><span class="om-oculto"></span>
      <span class="om-rayas" aria-hidden="true"><span></span>${ic("bajar")}</span></button><div id="${id}-largo" class="om-largo"><p></p></div></div>
    <button type="button" class="om-v om-ajustes" aria-label="Ajustes" aria-haspopup="dialog">${ic("ajustes")}<b>Ajustes</b></button>
    <button type="button" class="om-v om-decide" data-fuera><i></i><span></span></button>
    <p class="om-oculto" role="status"></p></div>`);
  raiz.append(U);
  const $ = (/** @type {string} */ s) => U.querySelector(s);
  const esquina = $(".om-esquina"), frase = $(".om-frase"), toca = $(".om-frase > button"), dicho = $(".om-dicho"), cuenta = toca.querySelector(".om-oculto"), rayas = $(".om-rayas > span"),
    largo = $(".om-largo > p"), decide = $(".om-decide"), voz = U.lastElementChild;

  // ------------------------------------------------------------ las hojas: salen de la orilla donde se tocó
  /** @param {string} titulo @param {HTMLElement} cuerpo */
  function hoja(titulo, cuerpo) {
    const h = crea(`<dialog class="om-hoja" data-nitido aria-labelledby="${id}-${titulo}"><header><h2 id="${id}-${titulo}">${titulo}</h2><button type="button" class="om-v om-cierra" aria-label="Cerrar">${ic("cerrar")}</button></header></dialog>`);
    h.append(cuerpo); U.append(h);
    h.querySelector(".om-cierra").onclick = () => h.close();
    // tocar fuera la cierra. El clic en el velo llega al dialog; se mide porque su propio relleno también es dialog
    h.addEventListener("click", (/** @type {MouseEvent} */ e) => { const r = h.getBoundingClientRect(); if (e.target === h && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) h.close(); });
    return (/** @type {HTMLElement} */ boton) => {
      const r = boton.getBoundingClientRect();
      h.dataset.lado = r.left + r.width / 2 < innerWidth / 2 ? "izquierda" : "derecha";
      h.dataset.alto = r.top + r.height / 2 < innerHeight / 2 ? "arriba" : "abajo";
      cierraFrase(); h.showModal();
    };
  }

  // ------------------------------------------------------------ menú
  const RENGLONES = { partes: "Conocer las partes", dentro: "Ver por dentro", practicas: "Prácticas", muestras: "Muestras", prueba: "Ponte a prueba" };
  const lista = crea(`<div class="om-lista"></div>`), pie = crea(`<div class="om-pie"></div>`);
  /** @param {HTMLElement} donde @param {string} clave @param {string} html */
  const renglon = (donde, clave, html) => { if (!menu[clave]) return; const b = crea(`<button type="button" class="om-v">${html}</button>`); b.onclick = () => { b.closest("dialog").close(); menu[clave]?.(); }; donde.append(b); };
  for (const [k, t] of Object.entries(RENGLONES)) renglon(lista, k, ic(k) + t);
  renglon(pie, "trata", "De qué trata"); renglon(pie, "salir", "Salir");
  if (pie.children.length) lista.append(pie);
  const abreMenu = hoja("Menú", lista);

  /** @type {(() => void) | null} */ let regreso = null;
  esquina.onclick = () => (regreso ? regreso() : abreMenu(esquina));
  /** @param {(() => void) | null} fn */
  function adentro(fn) {
    regreso = fn;
    esquina.dataset.modo = fn ? "regresar" : "menu"; esquina.setAttribute("aria-label", fn ? "Regresar" : "Menú");
    if (fn) esquina.removeAttribute("aria-haspopup"); else esquina.setAttribute("aria-haspopup", "dialog");
  }
  adentro(null);

  // ------------------------------------------------------------ ajustes
  const NIVELES = { auto: "Automática", ligera: "Ligera", alta: "Alta", deluxe: "Deluxe" };
  const A = crea(`<div class="om-lista">
    <fieldset><legend>Calidad</legend><div class="om-cuatro">${Object.entries(NIVELES).map(([k, t]) => `<label class="om-v"><input type="radio" name="${id}-calidad" value="${k}">${t}</label>`).join("")}</div><p class="om-nivel" role="status"></p></fieldset>
    <fieldset><legend>Tus manos</legend></fieldset><fieldset><legend>Sonido</legend></fieldset><fieldset><legend>Para ver mejor</legend></fieldset></div>`);
  const [gCalidad, gManos, gSonido, gVer] = A.children, nivel = A.querySelector(".om-nivel");
  const eleccion = () => calidad?.eleccion || ajustes.leer("calidad");
  // Automática no dice cuál tocó: se escribe
  const diceNivel = (/** @type {string} */ t = "") => cambia(nivel, t || (eleccion() === "auto" && calidad?.nivel ? `Ahora: ${NIVELES[/** @type {"alta"} */ (calidad.nivel)] || calidad.nivel}` : ""));
  gCalidad.addEventListener("change", async (/** @type {any} */ e) => {
    const v = /** @type {"alta"} */ (e.target.value);
    if (calidad?.elegir) { diceNivel(`Preparando ${NIVELES[v]}`); try { await calidad.elegir(v); diceNivel(); } catch { diceNivel("No se pudo. Sigue la de antes."); } }
    else ajustes.poner("calidad", v);
    alCambiar("calidad", v);
  });
  /** @param {HTMLElement} donde @param {string} clave @param {string} texto @param {() => boolean} lee @param {(v: boolean) => void} pon */
  const interruptor = (donde, clave, texto, lee, pon) => {
    const i = crea(`<label class="om-inter"><span>${texto}</span><input type="checkbox" role="switch"><i></i></label>`), c = i.querySelector("input");
    c.addEventListener("change", () => { pon(c.checked); alCambiar(clave, c.checked); });
    leer.push(() => { c.checked = lee(); }); donde.append(i);
  };
  /** @type {Array<() => void>} */ const leer = [() => { for (const r of A.querySelectorAll("[type=radio]")) r.checked = r.value === eleccion(); diceNivel(); }];
  const deManos = (/** @type {string} */ k) => /** @type {const} */ ([() => MANOS[k], (/** @type {boolean} */ v) => { MANOS[k] = v; try { localStorage.setItem(CLAVE, JSON.stringify(MANOS)); } catch { /* queda en memoria */ } refleja(); }]);
  function refleja() {
    U.dataset.botones = MANOS.botones ? "si" : "no";
    if (MANOS.luzSalon) raiz.dataset.luz = "prendida"; else delete raiz.dataset.luz;
  }
  refleja();
  interruptor(gManos, "verManos", "Ver tus manos", ...deManos("verManos"));
  interruptor(gManos, "zurdo", "Soy zurdo", ...deManos("zurdo"));
  interruptor(gManos, "botones", "Mover con botones", ...deManos("botones"));
  const volumen = crea(`<label class="om-volumen"><span>Volumen</span><output></output><input type="range" min="0" max="100" step="5"></label>`), v = volumen.querySelector("input");
  const pintaVolumen = () => { v.style.setProperty("--v", String(v.value / 100)); volumen.querySelector("output").textContent = +v.value ? `${v.value} %` : "Sin sonido"; v.setAttribute("aria-valuetext", +v.value ? `${v.value} %` : "Sin sonido"); };
  v.addEventListener("input", () => { pintaVolumen(); ajustes.poner("volumen", v.value / 100); alCambiar("volumen", v.value / 100); });
  leer.push(() => { v.value = String(Math.round(ajustes.leer("volumen") * 100)); pintaVolumen(); }); gSonido.append(volumen);
  interruptor(gVer, "letraGrande", "Letra grande", () => ajustes.leer("letraGrande"), (x) => { ajustes.poner("letraGrande", x); });
  interruptor(gVer, "menosMovimiento", "Menos movimiento", ajustes.movimientoReducido, (x) => { ajustes.poner("reducirMovimiento", x ? "si" : "no"); });
  interruptor(gVer, "luzSalon", "Luz del salón", ...deManos("luzSalon"));
  const abreAjustes = hoja("Ajustes", A), bAjustes = $(".om-ajustes");
  bAjustes.onclick = () => { for (const f of leer) f(); abreAjustes(bAjustes); };

  // ------------------------------------------------------------ la frase
  function cierraFrase() { frase.removeAttribute("data-abierta"); toca.setAttribute("aria-expanded", "false"); }
  toca.onclick = () => { const abre = !frase.hasAttribute("data-abierta"); frase.toggleAttribute("data-abierta", abre); toca.setAttribute("aria-expanded", String(abre)); };
  addEventListener("pointerdown", (e) => { if (!frase.contains(/** @type {Node} */ (e.target))) cierraFrase(); });      // al seguir trabajando, la explicación se guarda sola
  /** @param {{ frase: string, largo?: string, n?: number, de?: number }} p */
  function paso({ frase: f, largo: l = "", n = 0, de = 0 }) {
    cierraFrase(); frase.toggleAttribute("data-vacia", !f);
    cambia(dicho, f); cambia(largo, l); voz.textContent = f;
    toca.disabled = !l;
    cuenta.textContent = de ? `. Paso ${n} de ${de}` : "";                        // las rayitas no llevan número a la vista; a quien no ve, sí se le dice
    while (rayas.children.length > de) rayas.lastChild.remove();
    while (rayas.children.length < de) rayas.append(document.createElement("i"));
    [...rayas.children].forEach((r, k) => { r.dataset.es = k + 1 < n ? "hecha" : k + 1 === n ? "ahora" : "falta"; });
  }

  // ------------------------------------------------------------ el botón de abajo
  /** @type {((lista: boolean) => void) | null} */ let alDecidir = null;
  let esLista = true;
  const ponLista = (/** @type {boolean} */ s) => { esLista = s; decide.classList.toggle("principal", s); };      // .principal: el único azul
  decide.onclick = () => alDecidir?.(esLista);
  /** Sin texto se va. «Soltar» en el camino: { lista: false }, de vidrio; al llegar, U.lista(true) lo pone azul. Siempre se puede tocar.
   * @param {string | null} texto @param {(lista: boolean) => void} [fn] @param {{ lista?: boolean }} [o] */
  function decideCon(texto, fn, { lista: s = true } = {}) {
    alDecidir = texto && fn ? fn : null;
    const dice = decide.lastElementChild, escondido = decide.hasAttribute("data-fuera");
    if (texto) { if (escondido && !destino.has(dice)) dice.textContent = texto; else cambia(dice, texto); ponLista(s); }
    decide.toggleAttribute("data-fuera", !texto);                                  // al irse conserva su palabra y su color mientras se difumina
  }

  // ------------------------------------------------------------ rótulos
  /** @param {string} texto @param {(hacia: 1 | -1) => void} alMover */
  function rotulo(texto, alMover) {
    const r = crea(`<div class="om-v om-rotulo" data-manos="rotulo" data-fuera role="group" aria-label="${texto}"><b>${texto}</b><div role="group"></div></div>`);
    let t = 0;
    for (const [hacia, icono, nombre] of /** @type {Array<[1 | -1, string, string]>} */ ([[-1, "menos", "menos"], [1, "mas", "más"]])) {
      const b = crea(`<button type="button" aria-label="${texto}, ${nombre}">${ic(icono)}</button>`);
      const da = (/** @type {number} */ ms) => { alMover(hacia); t = window.setTimeout(da, ms, 80); };       // sostenido, repite
      b.addEventListener("pointerdown", (/** @type {PointerEvent} */ e) => { if (e.button) return; clearTimeout(t); da(380); });
      for (const s of ["pointerup", "pointercancel", "pointerleave"]) b.addEventListener(s, () => clearTimeout(t));
      b.addEventListener("click", (/** @type {MouseEvent} */ e) => { if (!e.detail) alMover(hacia); });      // teclado y lector de pantalla
      b.addEventListener("contextmenu", (/** @type {Event} */ e) => e.preventDefault());
      r.lastElementChild.append(b);
    }
    let x = 0, y = 0;
    // al crecer (letra grande o − y +) no se sale de la pantalla
    const acomoda = () => { const a = r.offsetWidth / 2 + 8; r.style.left = `${Math.max(a, Math.min(U.clientWidth - a, x))}px`; r.style.top = `${y}px`; };
    const mide = new ResizeObserver(acomoda); mide.observe(r); mide.observe(U);
    U.append(r); r.offsetWidth; r.removeAttribute("data-fuera");                   // nace difuminado
    return { nodo: r, poner(/** @type {number} */ nx, /** @type {number} */ ny) { x = nx; y = ny; acomoda(); },
      quitar() { clearTimeout(t); r.setAttribute("data-fuera", ""); mide.disconnect(); setTimeout(() => r.remove(), 500); } };
  }

  return { nodo: U, paso, decide: decideCon, lista: ponLista, adentro, rotulo };
}
