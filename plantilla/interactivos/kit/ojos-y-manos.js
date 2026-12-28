// Kit · la interfaz única de «Ojos y manos» (Gato aprobó el diseño el 27 dic): arriba se lee, en medio trabajan las manos, abajo se decide.
// Las medidas salen de las imágenes de Diseño. F fabrica las piezas; quien es dueño de la práctica las coloca. Ejemplo: ejemplos/ojos-y-manos.html
//
//   import { ojosYManos } from "../kit/ojos-y-manos.js";
//   const U = ojosYManos({
//     raiz: $("app"),                          // el elemento .ax de la pantalla. La página enlaza kit/ojos-y-manos.css y, después, interfaz/luz.css
//     lienzo: $("lienzo"),                     // donde se dibuja el instrumento, sobre transparente: el velo de la frase queda ATRÁS de él y solo aclara el fondo
//     nombre: "Microscopio",                   // el título del menú
//     menu: { partes, dentro, practicas, muestras, prueba, trata, salir },   // funciones: el renglón que no trae la suya no sale
//     muestra: () => ({ nombre: "Cebolla", foto: "cebolla.webp" }),          // lo que dice el renglón Muestras. El de Prácticas dice solo en qué paso va
//     cuaderno: () => {},                      // Mi cuaderno. Sin él, el botón no sale
//     calidad: T,                              // el Tlahcuilo de la pieza (elegir, eleccion). Sin él, solo se guarda la elección
//     alCambiar: (clave, valor) => {},         // Ajustes, al momento: calidad, verManos, zurdo, botones, volumen, letraGrande, menosMovimiento, luzSalon
//   });
//   U.paso({ frase: "Lleva la laminilla a la platina", largo: "La muestra va…", n: 2, de: 7 });   // largo: solo al tocar la frase
//   U.paso({ frase: "Revólver", texto: "Cambia el objetivo que queda sobre la muestra." });        // texto: siempre a la vista, en lugar de las rayitas
//   U.error("Baja la platina antes de girar.") · U.logro("¡Ya se ven las células!")                // toman el lugar de la frase y se van solos
//   Abajo solo hay una cosa a la vez, y null la quita:
//   U.decide("Empezar", alTocar) · U.decide("Soltar", alTocar, { lista: false }) · U.lista(true) · U.decide(null)
//   U.conocer({ anterior, mas, siguiente }) · U.conocer(null)
//   U.respuestas(["El grande", "El chico", "Los dos"], (k) => {}) · U.respuestas(null)
//   U.adentro(alRegresar) · U.adentro(null)    // la esquina: Regresar adentro de algo, Menú en la mesa
//   U.reloj(alTocar) · U.reloj(null)           // Ponte a prueba: debajo de Ajustes
//   U.ocular(lo que se ve, { x, y, d }) · U.ocular(null)    // el campo crece desde el brillo del ocular: su centro y su ancho en la pantalla
//   const G = U.rotulo("Grande", (hacia) => mover(hacia), "izquierda");  G.quitar();   // con «Mover con botones» salen − y +; «Soy zurdo» cambia el lado
//
// Zona de las manos: lo único que puede entrar lleva data-manos: "rotulo" (lo pone U.rotulo), "respuestas" (al contestar no hay manos) o "cerca"
// (el círculo «de cerca», lo pone la pieza). Lo revisa interfaz/pruebas/revisar-lugar.js.
import * as ajustes from "./ajustes.js";

const pt = (/** @type {number} */ x, /** @type {number} */ y, r = 1.55) => `<circle class="pt" cx="${x}" cy="${y}" r="${r}"/>`;
// la familia de interfaz/iconos.js (guion clásico, no se puede importar). Los del menú, el reloj y la ×, como en las imágenes de Diseño
/** @type {Record<string, string>} */
const DIBUJO = {
  menu: `<path d="M5 7h14M5 12h14M5 17h6.5"/>${pt(17, 17)}`,
  regresar: `<path d="M12.5 5.5 6 12l6.5 6.5"/>${pt(17.5, 12)}`,
  cuaderno: `<path d="M6 4.5h9.5a2.5 2.5 0 0 1 2.5 2.5v10a2.5 2.5 0 0 1-2.5 2.5H6zM9.5 9h5M9.5 12.5h2.5"/>${pt(14.4, 15.8)}`,
  ajustes: `<path d="M4 8h7.6M17.4 8H20M4 16h2.6M12.4 16H20"/><circle cx="14.5" cy="8" r="2.6"/>${pt(9.5, 16, 2.6)}`,
  reloj: `<circle cx="12" cy="13" r="7.4"/><path d="M9.8 2.7h4.4M12 9.4V13l2.4 1.6"/>`,
  cerrar: `<path d="m7.3 7.3 9.4 9.4M16.7 7.3l-9.4 9.4"/>`,
  mas: `<path d="M12 5.5v13M5.5 12h13"/>`,
  menos: `<path d="M5.5 12h13"/>`,
  antes: `<path d="M15.2 5.5 8.7 12l6.5 6.5"/>`,
  despues: `<path d="M8.8 5.5 15.3 12l-6.5 6.5"/>`,
  bien: `<path d="M19.8 10.2A8 8 0 1 1 15.4 4.8M8.4 11.6l3.1 3.1L19 7"/>`,
  partes: `<path d="M5.3 4.1H12l8.3 8.2-8.3 8.3-8.2-8.4V5.6a1.5 1.5 0 0 1 1.5-1.5z"/>${pt(7.9, 8.3)}`,
  dentro: `<circle cx="12" cy="12" r="9.3" stroke-dasharray="4 3.3" stroke-dashoffset="2"/><circle cx="12" cy="12" r="4"/>${pt(12, 12)}`,
  practicas: `<path d="M9.2 6H21M9.2 12H21M9.2 18h7.4"/>${pt(4.4, 6, 1.9)}<circle cx="4.4" cy="12" r="1.7"/><circle cx="4.4" cy="18" r="1.7"/>`,
  muestras: `<rect x="2.4" y="7.2" width="19.2" height="9.6" rx="2.2"/><path d="M15.8 7.2v9.6"/>${pt(8.8, 12, 2)}`,
  prueba: `<circle cx="12" cy="12" r="9.1"/><path d="M9.3 9.7a2.8 2.8 0 1 1 4.3 2.4c-1 .6-1.6 1.1-1.6 2"/>${pt(12, 17, 1.3)}`,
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

const LOGRO_MS = 1600, ERROR_MS = 5000;

/** @param {string} html @returns {any} */
const crea = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
let serie = 0;

/** Cambia algo difuminando: lo viejo se va y en su lugar entra lo nuevo; nunca se ven los dos encimados. */
const espera = new WeakMap();
function difumina(/** @type {HTMLElement} */ e, /** @type {() => void} */ pon, vacio = false) {
  const saliendo = espera.has(e); if (vacio && !saliendo) { pon(); e.animate({ opacity: [0, 1] }, 260); return; }
  espera.set(e, pon); if (saliendo) return;
  // lo cambia el reloj, no el fin de la animación: si al aparato le cuesta dibujar, la palabra no se atrasa
  e.animate({ opacity: [+getComputedStyle(e).opacity, 0, 0, 1], offset: [0, .34, .42, 1] }, 440); setTimeout(() => { const f = espera.get(e); espera.delete(e); f(); }, 165);
}
const cambia = (/** @type {HTMLElement} */ e, /** @type {string} */ texto) => { if (espera.has(e) || e.textContent !== texto) difumina(e, () => { e.textContent = texto; }, !e.textContent); };

/** @typedef {{ frase: string, texto?: string, largo?: string, n?: number, de?: number }} Paso */
/**
 * @param {{ raiz: HTMLElement, lienzo?: HTMLElement | null, nombre?: string, menu?: Record<string, (() => void) | undefined>, muestra?: () => { nombre: string, foto?: string },
 *   cuaderno?: () => void, calidad?: any, alCambiar?: (clave: string, valor: any) => void }} op
 */
export function ojosYManos({ raiz, lienzo = null, nombre = "Menú", menu = {}, muestra, cuaderno, calidad = null, alCambiar = () => {} }) {
  ajustes.reflejarEnPagina();
  const id = `om${++serie}`, boton = (/** @type {string} */ clase, /** @type {string} */ dice, /** @type {string} */ icono, mas = "") => `<button type="button" class="om-v ${clase}" aria-label="${dice}"${mas}>${ic(icono)}</button>`;
  const U = crea(`<div class="om" data-om>
    <div class="om-noche" data-fuera></div><div class="om-campo" data-fuera></div>
    <button type="button" class="om-v om-redondo om-esquina"><span data-de="menu">${ic("menu")}</span><span data-de="regresar">${ic("regresar")}</span></button>
    <div class="om-frase" data-vacia><button type="button" aria-expanded="false" aria-controls="${id}-largo"><span class="om-titulo">${ic("bien")}<span class="om-dicho" data-om-frase></span></span><span class="om-oculto"></span>
      <span class="om-rayas" aria-hidden="true"></span><span class="om-texto"></span></button><div id="${id}-largo" class="om-v om-largo" data-fuera><p></p></div></div>
    <div class="om-lado">${cuaderno ? boton("om-redondo om-cuaderno", "Mi cuaderno", "cuaderno") : ""}${boton("om-redondo om-ajustes", "Ajustes", "ajustes", ' aria-haspopup="dialog"')}${boton("om-redondo om-reloj", "Reloj", "reloj", " data-fuera")}</div>
    <div class="om-abajo"><div data-de="decide" data-fuera><button type="button" class="om-v om-decide"><i></i><span></span></button></div>
      <div data-de="conocer" class="om-conocer" role="group" aria-label="Las partes" data-fuera>${boton("", "Parte anterior", "antes")}<button type="button" class="om-v">Más</button>${boton("", "Parte siguiente", "despues")}</div>
      <div data-de="respuestas" class="om-respuestas" role="group" aria-label="Respuestas" data-manos="respuestas" data-fuera></div></div>
    <p class="om-oculto" role="status"></p></div>`);
  const velo = crea(`<div class="om-velo" data-fuera></div>`);
  raiz.append(U);
  // el velo, entre el fondo y el instrumento. Un lienzo sin posición quedaría debajo de él
  if (lienzo) { lienzo.before(velo); if (getComputedStyle(lienzo).position === "static") lienzo.style.position = "relative"; } else raiz.prepend(velo);
  const $ = (/** @type {string} */ s) => U.querySelector(s);
  const esquina = $(".om-esquina"), frase = $(".om-frase"), toca = $(".om-frase > button"), dicho = $(".om-dicho"), cuenta = toca.querySelector(".om-oculto"), rayas = $(".om-rayas"), texto = $(".om-texto"),
    largo = $(".om-largo"), decide = $(".om-decide"), voz = U.lastElementChild, noche = $(".om-noche"), campo = $(".om-campo");
  const fuera = (/** @type {Element} */ e, /** @type {boolean} */ si) => e.toggleAttribute("data-fuera", si);
  if (cuaderno) $(".om-cuaderno").onclick = cuaderno;

  // ------------------------------------------------------------ las hojas: de arriba a abajo desde la orilla donde se tocó
  /** @param {string} cual @param {string} titulo @param {HTMLElement} cuerpo */
  function hoja(cual, titulo, cuerpo) {
    const h = crea(`<dialog class="om-hoja" data-cual="${cual}" data-nitido aria-labelledby="${id}-${cual}"><header><h2 id="${id}-${cual}">${titulo}</h2>${boton("om-redondo om-cierra", "Cerrar", "cerrar")}</header></dialog>`);
    h.append(cuerpo); U.append(h);
    h.querySelector(".om-cierra").onclick = () => h.close();
    // tocar fuera la cierra. El clic en el velo llega al dialog; se mide porque su propio relleno también es dialog
    h.addEventListener("click", (/** @type {MouseEvent} */ e) => { const r = h.getBoundingClientRect(); if (e.target === h && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) h.close(); });
    h.addEventListener("close", () => { delete U.dataset.hoja; velos(); });
    return () => { cierraFrase(); h.scrollTop = 0; h.showModal(); U.dataset.hoja = cual; velos(); };
  }
  const velos = () => fuera(velo, !dicho.textContent || !!U.dataset.hoja);

  // ------------------------------------------------------------ menú
  const RENGLONES = { partes: "Conocer las partes", dentro: "Ver por dentro", practicas: "Prácticas", muestras: "Muestras", prueba: "Ponte a prueba" };
  const cuerpo = crea(`<div class="om-menu"><div class="om-lista" role="group" aria-label="Qué hacer"></div><div class="om-pie"></div></div>`), [lista, pie] = cuerpo.children;
  /** @param {HTMLElement} donde @param {string} clave @param {string} html @param {string} clase */
  const renglon = (donde, clave, html, clase) => { if (!menu[clave]) return; const b = crea(`<button type="button" class="${clase}" data-de="${clave}">${html}</button>`); b.onclick = () => { b.closest("dialog").close(); menu[clave]?.(); }; donde.append(b); };
  for (const [k, t] of Object.entries(RENGLONES)) renglon(lista, k, `${ic(k)}<span><b>${t}</b><small></small></span>${k === "muestras" ? `<img alt="" hidden>` : ""}${ic("despues")}`, "om-renglon");
  renglon(pie, "trata", "De qué trata", "om-v"); renglon(pie, "salir", "Salir", "om-v");
  const hojaMenu = hoja("menu", nombre, cuerpo);
  function abreMenu() {
    const p = lista.querySelector("[data-de=practicas] small"), m = lista.querySelector("[data-de=muestras]"), es = muestra?.();
    if (p) p.textContent = base.de ? `Vas en el paso ${Math.min(base.n || 1, base.de)} de ${base.de}` : "";       // el mismo número que las rayitas
    if (m) { m.querySelector("small").textContent = es?.nombre || ""; const f = m.querySelector("img"); f.hidden = !es?.foto; if (es?.foto) f.src = es.foto; }
    hojaMenu();
  }

  /** @type {(() => void) | null} */ let regreso = null;
  esquina.onclick = () => (regreso ? regreso() : abreMenu());
  /** @param {(() => void) | null} fn */
  function adentro(fn) {
    regreso = fn;
    esquina.dataset.modo = fn ? "regresar" : "menu"; esquina.setAttribute("aria-label", fn ? "Regresar" : "Menú");
    if (fn) esquina.removeAttribute("aria-haspopup"); else esquina.setAttribute("aria-haspopup", "dialog");
  }
  adentro(null);

  // ------------------------------------------------------------ ajustes
  const NIVELES = { auto: "Automática", ligera: "Ligera", alta: "Alta", deluxe: "Deluxe" };
  /** @param {string} n @param {Record<string, string>} op */
  const segmentos = (n, op) => `<div class="om-segmentos">${Object.entries(op).map(([k, t]) => `<label><input type="radio" name="${id}-${n}" value="${k}">${t}</label>`).join("")}</div>`;
  const A = crea(`<div class="om-grupos"><fieldset><legend>Calidad</legend>${segmentos("calidad", NIVELES)}<p class="om-nivel" role="status"></p></fieldset>
    <fieldset><legend>Tus manos</legend>${segmentos("mano", { si: "Con mano", no: "Sin mano" })}</fieldset><fieldset><legend>Sonido</legend></fieldset><fieldset><legend>Para ver mejor</legend></fieldset></div>`);
  const [gCalidad, gManos, gSonido, gVer] = A.children, nivel = A.querySelector(".om-nivel");
  const eleccion = () => calidad?.eleccion || ajustes.leer("calidad");
  gCalidad.addEventListener("change", async (/** @type {any} */ e) => {
    const v = /** @type {"alta"} */ (e.target.value);
    if (calidad?.elegir) { cambia(nivel, `Preparando ${NIVELES[v]}`); try { await calidad.elegir(v); cambia(nivel, ""); } catch { cambia(nivel, "No se pudo. Sigue la de antes."); } }
    else ajustes.poner("calidad", v);
    alCambiar("calidad", v);
  });
  const ponManos = (/** @type {string} */ k, /** @type {boolean} */ v) => { MANOS[k] = v; try { localStorage.setItem(CLAVE, JSON.stringify(MANOS)); } catch { /* queda en memoria */ } refleja(); };
  gManos.addEventListener("change", (/** @type {any} */ e) => { if (e.target.type !== "radio") return; ponManos("verManos", e.target.value === "si"); alCambiar("verManos", MANOS.verManos); });
  /** @param {HTMLElement} donde @param {string} clave @param {string} dice @param {() => boolean} lee @param {(v: boolean) => void} pon */
  const interruptor = (donde, clave, dice, lee, pon) => {
    const i = crea(`<label class="om-inter"><span>${dice}</span><input type="checkbox" role="switch"><i></i></label>`), c = i.querySelector("input");
    c.addEventListener("change", () => { pon(c.checked); alCambiar(clave, c.checked); });
    leer.push(() => { c.checked = lee(); }); donde.append(i);
  };
  /** @type {Array<() => void>} */ const leer = [() => { for (const r of gCalidad.querySelectorAll("input")) r.checked = r.value === eleccion(); for (const r of gManos.querySelectorAll("[type=radio]")) r.checked = (r.value === "si") === MANOS.verManos; }];
  const deManos = (/** @type {string} */ k) => /** @type {const} */ ([() => MANOS[k], (/** @type {boolean} */ v) => ponManos(k, v)]);
  function refleja() {
    U.dataset.botones = MANOS.botones ? "si" : "no"; U.dataset.zurdo = MANOS.zurdo ? "si" : "no";
    if (MANOS.luzSalon) raiz.dataset.luz = "prendida"; else delete raiz.dataset.luz;
  }
  refleja();
  interruptor(gManos, "zurdo", "Soy zurdo", ...deManos("zurdo"));
  interruptor(gManos, "botones", "Mover con botones", ...deManos("botones"));
  const volumen = crea(`<div class="om-volumen"><label for="${id}-volumen">Volumen</label><input id="${id}-volumen" type="range" min="0" max="100" step="5"><label class="om-inter"><span class="om-oculto">Sonido</span><input type="checkbox" role="switch"><i></i></label></div>`), [v, suena] = volumen.querySelectorAll("input");
  let conSonido = 60;                                                              // a cuánto regresa al prenderlo
  const pintaVolumen = () => { v.style.setProperty("--v", String(v.value / 100)); suena.checked = +v.value > 0; if (+v.value) conSonido = +v.value; v.setAttribute("aria-valuetext", +v.value ? `${v.value} %` : "Sin sonido"); };
  const ponVolumen = () => { pintaVolumen(); ajustes.poner("volumen", v.value / 100); alCambiar("volumen", v.value / 100); };
  v.addEventListener("input", ponVolumen); suena.addEventListener("change", () => { v.value = String(suena.checked ? conSonido : 0); ponVolumen(); });
  leer.push(() => { v.value = String(Math.round(ajustes.leer("volumen") * 100)); pintaVolumen(); }); gSonido.append(volumen);
  interruptor(gVer, "letraGrande", "Letra grande", () => ajustes.leer("letraGrande"), (x) => { ajustes.poner("letraGrande", x); });
  interruptor(gVer, "menosMovimiento", "Menos movimiento", ajustes.movimientoReducido, (x) => { ajustes.poner("reducirMovimiento", x ? "si" : "no"); });
  interruptor(gVer, "luzSalon", "Luz del salón prendida", ...deManos("luzSalon"));
  const abreAjustes = hoja("ajustes", "Ajustes", A);
  $(".om-ajustes").onclick = () => { for (const f of leer) f(); abreAjustes(); };

  // ------------------------------------------------------------ la frase. En su lugar salen también el error y el logro: nunca dos mensajes a la vez
  function abreFrase(/** @type {boolean} */ si) { fuera(largo, !si); toca.setAttribute("aria-expanded", String(si)); }
  function cierraFrase() { abreFrase(false); }
  toca.onclick = () => abreFrase(largo.hasAttribute("data-fuera"));
  addEventListener("pointerdown", (e) => { if (!frase.contains(/** @type {Node} */ (e.target))) cierraFrase(); });      // al seguir trabajando, la explicación se guarda sola
  /** @type {Paso} */ let base = { frase: "" };
  /** @type {{ error: Paso | null, logro: Paso | null }} */ const avisos = { error: null, logro: null };
  let visto = "", escrito = "", reloj = 0;
  function dice() {                                                                // manda el error, luego el logro y al final el paso
    const que = avisos.error ? "error" : avisos.logro ? "logro" : "paso", p = (que === "paso" ? null : avisos[/** @type {"error"} */ (que)]) || base;
    clearTimeout(reloj); visto = que;
    if (que !== "paso") reloj = window.setTimeout(() => { avisos[/** @type {"error"} */ (que)] = null; dice(); }, que === "logro" ? LOGRO_MS : ERROR_MS);
    const { frase: f, texto: t = "", largo: l = "", n = 0, de = 0 } = p, clave = JSON.stringify([que, f, t, l, n, de]); if (clave === escrito) return; escrito = clave;
    cierraFrase(); voz.textContent = [f, t].filter(Boolean).join(". ");
    frase.toggleAttribute("data-vacia", !f); if (!f) { velo.setAttribute("data-fuera", ""); return; }
    difumina(toca, () => {
      frase.dataset.que = que; dicho.textContent = f; texto.textContent = t; largo.firstElementChild.textContent = l; toca.disabled = !l;
      const van = t ? 0 : de; cuenta.textContent = de ? `. Paso ${n} de ${de}` : "";   // las rayitas no llevan número a la vista; a quien no ve, sí se le dice
      rayas.replaceChildren(...Array.from({ length: van }, (_, k) => { const i = document.createElement("i"); if (k >= n) i.dataset.es = "falta"; return i; }));
      velos();
    }, !dicho.textContent);
  }
  /** @param {Paso} p */
  function paso(p) { if (p.n !== base.n || p.frase !== base.frase) avisos.error = null; base = p; if (!avisos.error && visto !== "logro") dice(); else if (visto === "error" && !avisos.error) dice(); }
  /** Lo que salió mal: arriba dice «Todavía no» y aquí va solo qué revisar. @param {string} revisa */
  function error(revisa) {
    if (revisa.trim().split(/\s+/).length > 10) console.warn(`Ojos y manos: «Todavía no» y «${revisa}» pasan de 12 palabras`);      // las pruebas de cada pieza fallan con esto
    avisos.error = { frase: "Todavía no", texto: revisa }; dice();
  }
  /** @param {string} f */
  function logro(f) { avisos.logro = { frase: f, n: base.n, de: base.de }; if (!avisos.error) dice(); }
  // el velo llega hasta donde llega lo escrito
  new ResizeObserver(() => velo.style.setProperty("--om-hasta", `${Math.round(frase.offsetTop + frase.offsetHeight)}px`)).observe(frase);

  // ------------------------------------------------------------ abajo: una sola cosa a la vez
  const ABAJO = Object.fromEntries([...$(".om-abajo").children].map((/** @type {any} */ e) => [e.dataset.de, e]));
  let abajo = "";
  const ponAbajo = (/** @type {string} */ cual) => { abajo = cual; for (const k in ABAJO) fuera(ABAJO[k], k !== cual); };
  const quitaAbajo = (/** @type {string} */ cual) => { if (abajo === cual) ponAbajo(""); };

  /** @type {((lista: boolean) => void) | null} */ let alDecidir = null;
  let esLista = true;
  const ponLista = (/** @type {boolean} */ s) => { esLista = s; decide.classList.toggle("principal", s); };      // .principal: el único azul
  decide.onclick = () => alDecidir?.(esLista);
  /** Sin texto se va. «Soltar» en el camino: { lista: false }, de vidrio; al llegar, U.lista(true) lo pone azul. Siempre se puede tocar.
   * @param {string | null} dice @param {(lista: boolean) => void} [fn] @param {{ lista?: boolean }} [o] */
  function decideCon(dice, fn, { lista: s = true } = {}) {
    alDecidir = dice && fn ? fn : null; if (!dice) { quitaAbajo("decide"); return; }             // al irse conserva su palabra y su color mientras se difumina
    const e = decide.lastElementChild; if (abajo !== "decide" && !espera.has(e)) e.textContent = dice; else cambia(e, dice);
    ponLista(s); ponAbajo("decide");
  }

  /** @param {{ anterior: () => void, mas: () => void, siguiente: () => void } | null} f */
  function conocer(f) {
    if (!f) { quitaAbajo("conocer"); return; }
    const [a, m, s] = ABAJO.conocer.children; a.onclick = f.anterior; m.onclick = f.mas; s.onclick = f.siguiente; ponAbajo("conocer");
  }

  /** Tres en un renglón si caben enteras; si no, apiladas. shortcut: caben hasta cuatro de 85 letras a 360 con letra grande; con más habría que recorrerlas.
   * @param {string[] | null} textos @param {(k: number) => void} [alElegir] */
  function respuestas(textos, alElegir) {
    if (!textos) { quitaAbajo("respuestas"); return; }
    ABAJO.respuestas.replaceChildren(...textos.map((t, k) => { const b = crea(`<button type="button" class="om-v"><span></span></button>`); b.firstElementChild.textContent = t; b.onclick = () => { if (abajo === "respuestas") alElegir?.(k); }; return b; }));
    acomoda(); ponAbajo("respuestas");
  }
  function acomoda() {
    const g = ABAJO.respuestas, L = [...g.children]; if (!L.length) return;
    g.setAttribute("data-fila", ""); const s = getComputedStyle(L[0]), orilla = parseFloat(s.paddingLeft) + parseFloat(s.paddingRight), pide = L.map((b) => b.firstElementChild.offsetWidth + orilla), iguales = parseFloat(s.flexGrow) > 0;
    const suma = iguales ? Math.max(...pide) * L.length : pide.reduce((a, b) => a + b, 0);
    g.toggleAttribute("data-fila", suma + parseFloat(getComputedStyle(g).columnGap) * (L.length - 1) <= g.clientWidth);
  }
  new ResizeObserver(acomoda).observe(ABAJO.respuestas); document.fonts?.ready.then(acomoda);

  /** @param {(() => void) | null} fn */
  function ponReloj(fn) { const b = $(".om-reloj"); if (fn) b.onclick = fn; fuera(b, !fn); }

  // ------------------------------------------------------------ el campo del ocular: del brillo del ocular a su tamaño, y de regreso
  let anochece = 0;
  /** @param {Node | null} nodo lo que se ve @param {{ x: number, y: number, d: number }} [desde] centro y ancho del brillo, en px de la pantalla */
  function ocular(nodo, desde) {
    if (!nodo && noche.hasAttribute("data-fuera")) return;
    if (nodo) {
      campo.style.transition = "none"; campo.replaceChildren(nodo); const r = U.getBoundingClientRect(), a = campo.offsetWidth;
      if (desde) campo.style.setProperty("--desde", `translate(${desde.x - r.left - campo.offsetLeft - a / 2}px, ${desde.y - r.top - campo.offsetTop - a / 2}px) scale(${desde.d / a})`); else campo.style.removeProperty("--desde");
      campo.offsetWidth; campo.style.transition = "";                             // que parta de ahí
    }
    fuera(noche, !nodo); fuera(campo, !nodo);
    if (!espera.has(toca)) difumina(toca, () => {});                               // la frase pasa de tinta a blanco cuando no se ve
    clearTimeout(anochece); anochece = window.setTimeout(() => { if (nodo) U.dataset.tema = "oscuro"; else delete U.dataset.tema; }, 165);
  }

  // ------------------------------------------------------------ rótulos
  /** @param {string} dice @param {(hacia: 1 | -1) => void} alMover @param {"izquierda" | "derecha"} lado el de quien usa la derecha */
  function rotulo(dice, alMover, lado) {
    const r = crea(`<div class="om-v om-rotulo" data-manos="rotulo" data-lado="${lado}" data-fuera role="group" aria-label="${dice}"><b>${dice}</b><div role="group"></div></div>`);
    let t = 0;
    for (const [hacia, icono, como] of /** @type {Array<[1 | -1, string, string]>} */ ([[-1, "menos", "menos"], [1, "mas", "más"]])) {
      const b = crea(`<button type="button" aria-label="${dice}, ${como}">${ic(icono)}</button>`);
      const da = (/** @type {number} */ ms) => { alMover(hacia); t = window.setTimeout(da, ms, 80); };       // sostenido, repite
      b.addEventListener("pointerdown", (/** @type {PointerEvent} */ e) => { if (e.button) return; clearTimeout(t); da(380); });
      for (const s of ["pointerup", "pointercancel", "pointerleave"]) b.addEventListener(s, () => clearTimeout(t));
      b.addEventListener("click", (/** @type {MouseEvent} */ e) => { if (!e.detail) alMover(hacia); });      // teclado y lector de pantalla
      b.addEventListener("contextmenu", (/** @type {Event} */ e) => e.preventDefault());
      r.lastElementChild.append(b);
    }
    campo.after(r); r.offsetWidth; r.removeAttribute("data-fuera");               // nace difuminado
    return { nodo: r, quitar() { clearTimeout(t); r.setAttribute("data-fuera", ""); setTimeout(() => r.remove(), 500); } };
  }

  return { nodo: U, paso, error, logro, decide: decideCon, lista: ponLista, conocer, respuestas, adentro, reloj: ponReloj, ocular, rotulo };
}
