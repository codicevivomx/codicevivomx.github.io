// Kit · la interfaz única de «Ojos y manos» (Gato aprobó el diseño el 27 dic): arriba se lee, en medio trabajan las manos, abajo se decide.
// Las medidas salen de las imágenes de Diseño. F fabrica las piezas; quien es dueño de la práctica las coloca. Ejemplo: ejemplos/ojos-y-manos.html
//
//   import { ojosYManos } from "../kit/ojos-y-manos.js";
//   const U = ojosYManos({
//     raiz: $("app"),                          // el elemento .ax de la pantalla. La página enlaza kit/ojos-y-manos.css y, después, interfaz/luz.css
//     lienzo: $("lienzo"),                     // donde se dibuja el instrumento, sobre transparente: el velo de la frase queda ATRÁS de él y solo aclara el fondo
//     nombre: "Microscopio",                   // el título del menú
//     menu: { partes, dentro, prueba, trata, salir },   // funciones: el renglón que no trae la suya no sale
//     practica: () => ({ nombre: "Observar una cebolla", pasos: ["Prende la luz", …], n: 3, seguir, otraVez, porMiCuenta }),   // la lista de Prácticas. n: en qué paso va; 0, sin empezar
//     muestras: () => ({ lista: [{ clave, nombre, foto }], puesta: "cebolla", enSuLugar: true,      // false: está elegida y todavía no está puesta: dice «Elegida» y no «Puesta»
//       elegir: (clave) => {}, foto: "campo.webp",      // la rejilla de Muestras; foto: la del renglón del menú
//       modo: "dibujo", ponModo: (modo) => {}, nombres: false, ponNombres: (si) => {}, creditos: () => {} }),                 // modo: dibujo, realista o foto. Lo que no trae su función no sale
//       // en lugar de foto, fotos: { dibujo, realista, foto }: la miniatura sigue al modo y solo se baja la que se ve. Sin foto (null), en Foto sale la realista y lo dice
//     cuaderno: () => {},                      // Mi cuaderno. Sin él, el botón no sale
//     calidad: T,                              // el Tlahcuilo de la pieza (elegir, eleccion). Sin él, solo se guarda la elección
//     enPantalla: (id) => "M10 20L30 40…Z",    // dónde se ve lo que el paso senala, lo que mira o la "mano": su silueta, su caja { left, top, right, bottom }, el letrero de la pantalla que lo nombra (rotulo.nodo) o, para la mano, una lista de puntos. En px de la pantalla; null si no se ve o si la vista se mueve. Se pregunta en cada cuadro: guarda lo que cueste
//     alCambiar: (clave, valor) => {},         // Ajustes, al momento: calidad, verManos, zurdo, botones, volumen, letraGrande, modoClase, menosMovimiento, altoContraste
//   });
//   U.paso({ frase: "Lleva la laminilla a la platina", largo: "La muestra va…", n: 2, de: 8 });   // largo: solo al tocar la frase. Las rayitas son tantas como pasos; sin n, no salen
//   U.paso({ frase: "Revólver", texto: "Cambia el objetivo que queda sobre la muestra." });        // texto: siempre a la vista, en lugar de las rayitas
//   U.paso({ frase: "¡Ya se ven las células!", largo: "Cada…", n: 7, de: 8, bien: true });           // bien: un logro que se queda, con su palomita y su explicación. No se repite con U.logro
//   U.paso({ frase: "Prende la luz", donde: "Interruptor, a la derecha de la base.", senala: "interruptor", mira: ["foco"], n: 1, de: 8 });      // los nombres son los de comodidad.json. donde: siempre a la vista, junto con las rayitas. senala: el kit lo marca desde el principio, por fuera, y se quita mientras el dedo trabaja; ya hecho, va sin él. mira: lo que nada debe tapar; el campo del ocular ya cuenta
//     ayuda: { lado: "arriba", hacia: "arriba" }                // en el paso, opcional. La mano ayudante sale sola, al lado de lo que se señala; lado: dónde se pone; hacia: a dónde va el gesto (sin él, hacia la parte); junto: al lado de otra cosa. Junto a un letrero (por el ocular) solo sale con hacia: por ejemplo, para regresar de un tope
//   U.tienes({ frase: "La tienes: llévala al círculo", senala: "circulo", ayuda: { junto: "mano", hacia: "izquierda" } }) · U.tienes(null)      // mientras lo lleva en la mano, esto toma el lugar de la frase del paso; el destino sigue marcado aunque arrastre
//   U.aviso("Ya no baja más. Gira hacia arriba.");            // cinco segundos en el lugar del dónde: la instrucción no se va. Si trae dos frases, la primera (qué pasó) va en negrita y después, qué hacer. Para lo que comodidad.json llama todavia_no, tope y parece. U.aviso("") lo quita
//   U.posiciones({ control: "revolver", ...controles.revolver, puesta: "10×" }) · U.posiciones(null)      // un número junto a cada una de sus `posiciones`, con el color de `se_reconoce`. Va oscura la que nombra la frase del paso; cuando también es la puesta, con palomita.
//     // dónde está cada una lo dice enPantalla("4×", "revolver"); la que no se ve, null. Tocar o arrastrar un número es hacerlo en su parte. Al cambiar la puesta, se llama otra vez
//   U.pregunta(punto, preguntas.boton, () => ({ x, y })) · U.pregunta(null)     // una de `encontrar`, tal como viene: { pregunta, respuesta }. Va en el lugar de la frase; la respuesta sale solo al tocar «Ver la respuesta», que se abre ahí mismo, abajo: ni la imagen ni la pregunta se mueven
//     // la función dice dónde se ve ahora lo que pregunta (`en`), en px de la pantalla: el kit le pone un aro de luz. null si no se ve. Se pregunta en cada cuadro
//     // si hay un botón azul, la pregunta espera a que se quite. Con otra frase (U.paso) u otro botón (U.decide), la pregunta se va
//   U.error("Baja la platina antes de girar.") · U.logro("¡Ya se ven las células!")                // toman el lugar de la frase y se van solos
//   Abajo solo hay una cosa a la vez, y null la quita:
//   U.decide("Empezar", alTocar) · U.decide("Soltar", alTocar, { lista: false }) · U.lista(true) · U.decide(null)
//   U.decide("Acercarme más", alTocar, { otro: { dice: "Ver otra muestra", hace: verOtra } })      // un segundo camino, de vidrio, junto al principal; si no cabe, arriba de él. Solo donde hay dos caminos de verdad, como al terminar
//   U.decide("Prender la luz", alTocar, { alterno: true })     // un botón que hace el paso: de vidrio, y solo sale con «Mover con botones». El azul empieza, confirma o sigue; nunca hace el paso
//   U.conocer({ anterior, mas, siguiente }) · U.conocer(null)
//   U.respuestas(["El grande", "El chico", "Los dos"], (k) => {}) · U.respuestas(null)
//   U.resultado({ tuya: "El grande", buena: "El chico", porque: "Es el chico: el grande puede romper el vidrio." }, alSeguir)   // no era: «Todavía no»
//   U.resultado({ tuya: "El chico", bien: "¡Bien! Solo el chico", porque: "El grande puede romper el vidrio." }, alSeguir)      // sin «buena», acertó
//   Soltar fuera de su lugar también sirve: la pieza regresa la cosa a donde vive y quita el botón. No es un error.
//   U.adentro(alRegresar) · U.adentro(null)    // la esquina: Regresar adentro de algo, Menú en la mesa
//   U.reloj(alTocar) · U.reloj(null)           // Ponte a prueba: debajo de Ajustes
//   U.ocular(lo que se ve, { x, y, d }) · U.ocular(null)    // el campo crece desde el brillo del ocular: su centro y su ancho en la pantalla
//   Para señalar, en px de la pantalla. Lo que regresan trae mueve(…), para cuando se mueve la cámara, y quitar():
//   U.contorno("M10 20L30 40…Z")               // la silueta de la parte la da la pieza; el kit le pone luz por detrás, solo por fuera. Si la silueta cambia, la luz se quita y regresa ya quieta. Una luz a la vez: la nueva apaga la anterior
//     // { aire: 5 }: la luz empieza 5 px más allá, para una parte con marco negro
//   U.muestras()                                // abre la hoja de Muestras sin pasar por el menú: al elegir una (también la puesta) se cierra y avisa con elegir()
//   U.senala("Prisma (esquema)", { x, y }, { x, y })    // de qué punto sale la línea y dónde va el rótulo; nunca se sale de la pantalla
//   U.cerca("Piñón y cremallera", nodo, { x, y })       // el círculo «de cerca»: lo de adentro lo dibuja la pieza y su lugar lo pone el kit
//   const G = U.rotulo({ control: "macro", lado: "izquierda", espeja: true, hace: "Acerca", que: "tornillo grande" }, (hacia) => mover(hacia));  G.quitar();      // tal como viene en `letreros` de comodidad.json
//     // G.cambia(letreros.enfocar_lejos[0])      a mitad del paso, «Enfoca» por «Acerca»: el mismo letrero, difuminado y del mismo lado. mover recibe (hacia, control), para saber cuál mueve
//     // con `tambien` («Recorre»: carroX y carroY), «Mover con botones» le pone cuatro flechas: izquierda y derecha llegan con control; arriba y abajo, con el primero de tambien. Arriba y derecha son 1
//     // el letrero del oficio: su dibujo, el verbo y con qué. Hay dibujo para acerca, enfoca y recorre. También sale de un control: U.rotulo(controles.macro, mover, "izquierda", { de: "macro" }) toma el verbo de oficio.hace y su nombre
//     // control (o de): el que nombra. En PC y proyector el letrero va junto a él. Sin espeja (o con fijo: true), no cambia de lado con «Soy zurdo». Con «Mover con botones», − y + van en el letrero
//   U.sol({ luz: { lee: () => .7, pon: (v) => {} }, contraste: { lee, pon } }) · U.sol(null)      // el botón de sol, solo por el ocular; abre Luz y Contraste, de 0 a 1. Mientras, U.nodo.dataset.hoja es "luz": la pieza esconde las manos
//
// Zona de las manos: lo único que puede entrar lleva data-manos, y lo pone el kit: "rotulo", "respuestas" (al contestar no hay manos), "cerca", "ayuda" o "luz".
// Lo revisa interfaz/pruebas/revisar-lugar.js.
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
  arriba: `<path d="M5.5 15.2 12 8.7l6.5 6.5"/>`,
  abajo: `<path d="M5.5 8.8 12 15.3l6.5-6.5"/>`,
  flecha: `<path d="m6 9 6 6 6-6"/><path d="m6 15 6-6 6 6"/>`,      // abre y cierra: se difumina de una a otra
  despues: `<path d="M8.8 5.5 15.3 12l-6.5 6.5"/>`,
  hecho: `<path d="m6.2 12.6 3.9 3.9 7.7-8.6"/>`,
  mano: `<path d="M9.3 14.4V9.6a1.55 1.55 0 0 1 3.1 0v3.5l4.3 1c1.3.3 2.1 1.4 1.9 2.7l-.3 2c-.2 1.3-1.3 2.2-2.6 2.2h-3.4c-1 0-1.9-.4-2.5-1.2l-3.1-3.9c-.9-1.2.6-2.7 1.8-1.9z"/>${pt(10.85, 4.6, 2.1)}`,      // el ayudante de interfaz/ayudantes.js
  bien: `<path d="M19.8 10.2A8 8 0 1 1 15.4 4.8M8.4 11.6l3.1 3.1L19 7"/>`,
  partes: `<path d="M5.3 4.1H12l8.3 8.2-8.3 8.3-8.2-8.4V5.6a1.5 1.5 0 0 1 1.5-1.5z"/>${pt(7.9, 8.3)}`,
  dentro: `<circle cx="12" cy="12" r="9.3" stroke-dasharray="4 3.3" stroke-dashoffset="2"/><circle cx="12" cy="12" r="4"/>${pt(12, 12)}`,
  practicas: `<path d="M9.2 6H21M9.2 12H21M9.2 18h7.4"/>${pt(4.4, 6, 1.9)}<circle cx="4.4" cy="12" r="1.7"/><circle cx="4.4" cy="18" r="1.7"/>`,
  muestras: `<rect x="2.4" y="7.2" width="19.2" height="9.6" rx="2.2"/><path d="M15.8 7.2v9.6"/>${pt(8.8, 12, 2)}`,
  sol: `<circle cx="12" cy="12" r="4.5"/><path d="M12 2.4v2.4M12 19.2v2.4M2.4 12h2.4M19.2 12h2.4M5.2 5.2l1.7 1.7M17.1 17.1l1.7 1.7M5.2 18.8l1.7-1.7M17.1 6.9l1.7-1.7"/>`,
  contraste: `<circle cx="12" cy="12" r="9"/><path class="pt" d="M12 3a9 9 0 0 1 0 18z"/>`,
  prueba: `<circle cx="12" cy="12" r="9.1"/><path d="M9.3 9.7a2.8 2.8 0 1 1 4.3 2.4c-1 .6-1.6 1.1-1.6 2"/>${pt(12, 17, 1.3)}`,
};
// el dibujo de cada oficio, por su verbo. Uno que no está sale sin dibujo
/** @type {Record<string, string>} */
const OFICIO = {
  acerca: `<path d="M7.2 1.9h9.6l-2.1 5.2H9.3zM12 18.8v-7.3M8.7 14.7l3.3-3.3 3.3 3.3M2.1 22.2h19.8"/>`,
  enfoca: `<path d="M3 8V6a3 3 0 0 1 3-3h2M16 3h2a3 3 0 0 1 3 3v2M21 16v2a3 3 0 0 1-3 3h-2M8 21H6a3 3 0 0 1-3-3v-2"/><circle cx="12" cy="12" r="4.4"/>${pt(12, 12, 1.5)}`,
  recorre: `<path d="M12 2.2v19.6M2.2 12h19.6M9 5.2l3-3 3 3M9 18.8l3 3 3-3M5.2 9l-3 3 3 3M18.8 9l3 3-3 3"/>`,
};
// la raya de cada lente, por cómo la nombra `se_reconoce`. Un color que no está sale sin raya
const RAYA = [["roja", "#db4128"], ["amarilla", "#e5c643"], ["azul", "#6badde"], ["blanca", "#eff0e8"]];
const ic = (/** @type {string} */ n) => `<svg class="om-ic" viewBox="0 0 24 24" aria-hidden="true">${DIBUJO[n] || OFICIO[n]}</svg>`;

/** lo que el alumno eligió en Ajustes: { verManos, zurdo, botones } */
export const manos = () => ({ verManos: ajustes.leer("verManos"), zurdo: ajustes.leer("zurdo"), botones: ajustes.leer("botones") });      // solo se prenden en Ajustes: Tab nada más enseña el foco (Gato, 28 dic)

const LOGRO_MS = 1600, ERROR_MS = 5000;

/** @param {string} html @returns {any} */
const crea = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const letra = (/** @type {string} */ s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");      // «pH < 7» no es una etiqueta
let serie = 0;
const ELEGIDA = "Elegida";      // en Muestras: la que se escogió y todavía no está puesta (Gato, 2 ene)

/** Cambia algo difuminando: lo viejo se va y en su lugar entra lo nuevo; nunca se ven los dos encimados. */
const espera = new WeakMap();
function difumina(/** @type {HTMLElement} */ e, /** @type {() => void} */ pon, vacio = false) {
  const saliendo = espera.has(e); if (vacio && !saliendo) { pon(); e.animate({ opacity: [0, 1] }, 260); return; }
  espera.set(e, pon); if (saliendo) return;
  // lo cambia el reloj, no el fin de la animación: si al aparato le cuesta dibujar, la palabra no se atrasa
  e.animate({ opacity: [+getComputedStyle(e).opacity, 0, 0, 1], offset: [0, .34, .42, 1] }, 440); setTimeout(() => { const f = espera.get(e); espera.delete(e); f(); }, 165);
}
const cambia = (/** @type {HTMLElement} */ e, /** @type {string} */ texto) => { if (espera.has(e) || e.textContent !== texto) difumina(e, () => { e.textContent = texto; }, !e.textContent); };

/** @typedef {"derecha" | "izquierda" | "arriba" | "abajo"} Hacia */
/** @typedef {{ frase: string, texto?: string, largo?: string, n?: number, de?: number, bien?: boolean, donde?: string, senala?: string | null, mira?: string[], ayuda?: { lado?: Hacia, hacia?: Hacia, junto?: string } }} Paso */
/** @typedef {string | { left: number, top: number, right: number, bottom: number } | HTMLElement} Lugar una silueta, como la escribe un <path>, una caja o un letrero; en px de la pantalla */
/** @typedef {{ x: number, y: number }} Punto */
/** @typedef {{ nombre: string, pasos: string[], n?: number, seguir: () => void, otraVez: () => void, porMiCuenta?: () => void }} Practica */
/** @typedef {{ clave: string, nombre: string, foto?: string, fotos?: { dibujo: string, realista: string, foto?: string | null } }} Muestra */
/** @typedef {{ lista: Muestra[], puesta: string, elegir: (clave: string) => void, foto?: string, modo?: string, ponModo?: (modo: string) => void,
 *   enSuLugar?: boolean, nombres?: boolean, ponNombres?: (si: boolean) => void, creditos?: () => void }} Muestras */
/**
 * @param {{ raiz: HTMLElement, lienzo?: HTMLElement | null, nombre?: string, menu?: Record<string, (() => void) | undefined>, practica?: () => Practica, muestras?: () => Muestras,
 *   cuaderno?: () => void, calidad?: any, enPantalla?: (id: string, control?: string) => any, alCambiar?: (clave: string, valor: any) => void }} op
 */
export function ojosYManos({ raiz, lienzo = null, nombre = "Menú", menu = {}, practica, muestras, cuaderno, calidad = null, enPantalla, alCambiar = () => {} }) {
  ajustes.reflejarEnPagina(); ajustes.conservarMano();
  const id = `om${++serie}`, boton = (/** @type {string} */ clase, /** @type {string} */ dice, /** @type {string} */ icono, mas = "") => `<button type="button" class="om-v ${clase}" aria-label="${dice}"${mas}>${ic(icono)}</button>`;
  const U = crea(`<div class="om" data-om>
    <div class="om-noche" data-fuera></div><div class="om-campo" data-fuera></div><svg class="om-trazos" aria-hidden="true"></svg>
    <button type="button" class="om-v om-redondo om-esquina"><span data-de="menu">${ic("menu")}</span><span data-de="regresar">${ic("regresar")}</span></button>
    <div class="om-frase" data-vacia><button type="button" aria-expanded="false" aria-controls="${id}-largo"><span class="om-titulo">${ic("bien")}<span class="om-dicho" data-om-frase></span></span><span class="om-oculto"></span>
      <span class="om-rayas" aria-hidden="true"></span><span class="om-texto"></span><span class="om-texto om-aviso"></span></button><div id="${id}-largo" class="om-largo" data-fuera><p></p></div></div>
    <div class="om-lado">${cuaderno ? boton("om-redondo om-cuaderno", "Mi cuaderno", "cuaderno") : ""}${boton("om-redondo om-ajustes", "Ajustes", "ajustes", ' aria-haspopup="dialog"')}${boton("om-redondo om-reloj", "Reloj", "reloj", " data-fuera")}</div>
    <div class="om-abajo"><div data-de="decide" data-fuera><div class="om-fichas" data-manos="respuestas"></div><button type="button" class="om-v om-decide"><i></i><span></span></button><button type="button" class="om-v om-otro" hidden></button></div>
      <div data-de="conocer" class="om-conocer" role="group" aria-label="Las partes" data-fuera>${boton("", "Parte anterior", "antes")}<button type="button" class="om-v">Más</button>${boton("", "Parte siguiente", "despues")}</div>
      <div data-de="respuestas" class="om-respuestas" role="group" aria-label="Respuestas" data-manos="respuestas" data-fuera></div>
      <div data-de="respuesta" data-manos="respuestas" data-fuera><div id="${id}-respuesta" class="om-v om-respuesta" role="group" aria-label="Respuesta"><p></p><button type="button" aria-label="Cerrar la respuesta">${ic("cerrar")}</button></div></div>
      <div data-de="luz" data-manos="luz" data-fuera><div id="${id}-luz" class="om-v om-luz" role="group" aria-label="Luz y contraste"></div></div></div>
    ${boton("om-redondo om-sol", "Luz y contraste", "sol", ` aria-expanded="false" aria-controls="${id}-luz" data-manos="luz" data-fuera`)}
    <p class="om-oculto" role="status"></p></div>`);
  const velo = crea(`<div class="om-velo" data-fuera></div>`);
  raiz.append(U);
  // el velo, entre el fondo y el instrumento. Un lienzo sin posición quedaría debajo de él
  if (lienzo) { lienzo.before(velo); if (getComputedStyle(lienzo).position === "static") lienzo.style.position = "relative"; } else raiz.prepend(velo);
  const $ = (/** @type {string} */ s) => U.querySelector(s);
  const esquina = $(".om-esquina"), frase = $(".om-frase"), toca = $(".om-frase > button"), dicho = $(".om-dicho"), cuenta = toca.querySelector(".om-oculto"), rayas = $(".om-rayas"), texto = $(".om-texto"), otros = $(".om-aviso"),
    largo = $(".om-largo"), decide = $(".om-decide"), otro = $(".om-otro"), voz = U.lastElementChild, noche = $(".om-noche"), campo = $(".om-campo"), trazos = $(".om-trazos"), fichas = $(".om-fichas");
  const fuera = (/** @type {Element} */ e, /** @type {boolean} */ si) => e.toggleAttribute("data-fuera", si);
  // entra difuminado. Los que nacen juntos se miden una sola vez: cada medida acomoda toda la página
  const porNacer = /** @type {Set<Element>} */ (new Set()), nace = (/** @type {Element} */ e) => { if (!porNacer.size) queueMicrotask(() => { const L = [...porNacer]; porNacer.clear(); L[0]?.getBoundingClientRect(); for (const x of L) fuera(x, false); }); porNacer.add(e); };
  const seVa = (/** @type {Element[]} */ ...L) => { for (const e of L) porNacer.delete(e); for (const e of L) fuera(e, true); setTimeout(() => { for (const e of L) e.remove(); }, 500); };
  if (cuaderno) $(".om-cuaderno").onclick = cuaderno;

  // ------------------------------------------------------------ las hojas: de arriba a abajo desde la orilla donde se tocó
  /** @param {string} cual @param {string} titulo @param {HTMLElement} cuerpo */
  function hoja(cual, titulo, cuerpo) {
    const h = crea(`<dialog class="om-hoja" data-cual="${cual}" data-nitido aria-labelledby="${id}-${cual}"><header><h2 id="${id}-${cual}">${titulo}</h2>${boton("om-redondo om-cierra", "Cerrar", "cerrar")}</header></dialog>`);
    h.append(cuerpo); U.append(h);
    h.querySelector(".om-cierra").onclick = () => h.close();
    // tocar fuera la cierra. El clic en el velo llega al dialog; se mide porque su propio relleno también es dialog
    h.addEventListener("click", (/** @type {MouseEvent} */ e) => { const r = h.getBoundingClientRect(); if (e.target === h && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) h.close(); });
    h.addEventListener("close", () => { delete U.dataset.hoja; velos(); if (aviso) { quitaReloj(); avisoDesde = performance.now(); dice(); } });
    return () => { cierraFrase(); abreLuz(false); h.scrollTop = 0; h.showModal(); U.dataset.hoja = cual; velos(); };
  }
  const velos = () => fuera(velo, !dicho.textContent || frase.hasAttribute("data-vacia") || !!U.dataset.hoja);      // la frase que se fue deja su texto: sin esto, al cerrar una hoja quedaba un velo blanco sin nada que leer (1 ene)

  // ------------------------------------------------------------ menú
  const RENGLONES = { partes: "Conocer las partes", dentro: "Ver por dentro", practicas: "Prácticas", muestras: "Muestras", prueba: "Ponte a prueba" };
  const cuerpo = crea(`<div class="om-paginas"><div class="om-menu"><div class="om-lista" role="group" aria-label="Qué hacer"></div><div class="om-pie"></div></div></div>`), menuEn = cuerpo.firstElementChild, [lista, pie] = menuEn.children;
  const cierraY = (/** @type {() => void} */ fn) => () => { cuerpo.closest("dialog").close(); fn(); };
  /** @param {HTMLElement} donde @param {(() => void) | undefined} fn @param {string} html @param {string} [clase] @param {string} [clave] */
  const renglon = (donde, fn, html, clase = "om-renglon", clave = "") => { if (!fn) return; const b = crea(`<button type="button" class="${clase}" data-de="${clave}">${html}</button>`); b.onclick = fn; donde.append(b); };
  /** @type {Record<string, (() => void) | undefined>} */
  const HACE = { ...Object.fromEntries(Object.entries(menu).map(([k, f]) => [k, f && cierraY(f)])), practicas: practica && (() => pagina("Prácticas", paginaPracticas())), muestras: muestras && (() => pagina("Muestras", paginaMuestras())) };
  for (const [k, t] of Object.entries(RENGLONES)) renglon(lista, HACE[k], `${ic(k)}<span><b>${t}</b><small></small></span>${k === "muestras" ? `<img alt="" hidden>` : ""}${ic("despues")}`, "om-renglon", k);
  renglon(pie, HACE.trata, "De qué trata", "om-v", "trata"); renglon(pie, HACE.salir, "Salir", "om-v", "salir");
  const hojaMenu = hoja("menu", nombre, cuerpo), titulo = cuerpo.parentElement.querySelector("h2"), cierra = cuerpo.parentElement.querySelector(".om-cierra"), cara = crea("<span></span>"); cierra.replaceChildren(cara);
  /** Prácticas y Muestras se abren en la misma hoja: la × se vuelve una flecha que regresa al menú. @param {string} dice @param {HTMLElement} nodo */
  function pagina(dice, nodo, ya = false, sola = false) {
    const esMenu = nodo === menuEn || sola, pon = /** @type {Array<[HTMLElement, () => void]>} */ ([[titulo, () => { titulo.textContent = dice; }], [cara, () => { cara.innerHTML = ic(esMenu ? "cerrar" : "antes"); }], [cuerpo, () => { cuerpo.replaceChildren(nodo); cuerpo.closest("dialog").scrollTop = 0; }]]);
    for (const [e, f] of pon) if (ya) f(); else difumina(e, f);
    cierra.setAttribute("aria-label", esMenu ? "Cerrar" : "Regresar al menú"); cierra.onclick = esMenu ? () => cuerpo.closest("dialog").close() : () => pagina(nombre, menuEn);
    if (!ya) cierra.focus();                                                       // el renglón tocado se va: el foco no se pierde
  }
  const enQuePaso = (/** @type {number} */ n, /** @type {number} */ de) => (n ? `Vas en el paso ${n} de ${de}` : `${de} pasos`);
  function paginaPracticas() {
    const { nombre: cual, pasos, n = 0, seguir, otraVez, porMiCuenta } = /** @type {() => Practica} */ (practica)();
    const p = crea(`<div class="om-practica"><h3>${letra(cual)}</h3><p>${enQuePaso(n, pasos.length)}</p><ol>${pasos.map((t, k) => { const es = k + 1 < n ? "hecho" : k + 1 === n ? "va" : "falta"; return `<li data-es="${es}"${es === "va" ? ' aria-current="step"' : ""}><i aria-hidden="true">${es === "hecho" ? ic("hecho") : k + 1}</i><span>${letra(t)}${es === "hecho" ? '<span class="om-oculto">, hecho</span>' : ""}</span></li>`; }).join("")}</ol>
      <button type="button" class="om-v om-decide principal"><i></i><span>${n ? `Seguir en el paso ${n}` : "Empezar"}</span></button><div class="om-lista" role="group" aria-label="De otra manera"></div></div>`);
    p.querySelector(".om-decide").onclick = cierraY(seguir);
    const otras = p.lastElementChild; if (n) renglon(otras, cierraY(otraVez), `<span><b>Empezar otra vez</b><small>Desde el paso 1</small></span>${ic("despues")}`);
    renglon(otras, porMiCuenta && cierraY(porMiCuenta), `<span><b>Por mi cuenta</b><small>Sin pasos. Usa lo que quieras</small></span>${ic("despues")}`);
    return p;
  }
  /** la miniatura de una muestra según cómo se ve @param {Muestra} x @param {string} [modo] */
  const fotoDe = (x, modo) => x.foto || x.fotos?.[/** @type {"dibujo"} */ (modo)] || x.fotos?.realista || "", sinFoto = (/** @type {Muestra} */ x, /** @type {string} */ modo = "") => modo === "foto" && !!x.fotos && !x.fotos.foto;
  /** @param {boolean} [deUna] se abrió desde la caja de la mesa: al elegir se cierra */
  function paginaMuestras(deUna = false) {
    const m = /** @type {() => Muestras} */ (muestras)(), p = crea(`<div class="om-muestras"><div class="om-rejilla" role="group" aria-label="Muestras">${m.lista.map((x) => `<button type="button" class="om-muestra" aria-pressed="${x.clave === m.puesta}"><img src="${fotoDe(x, m.modo)}" alt=""><b>${letra(x.nombre)}</b><i${sinFoto(x, m.modo) ? "" : " data-fuera"}>Realista</i><small>${m.enSuLugar === false ? ELEGIDA : "Puesta"}</small></button>`).join("")}</div>
      <fieldset><legend>Cómo se ve</legend>${segmentos("modo", { dibujo: "Dibujo", realista: "Realista", foto: "Foto" })}</fieldset><button type="button" class="om-creditos"><span>Créditos de las fotos</span></button></div>`), [rejilla, ver, creditos] = p.children;
    [...rejilla.children].forEach((b, k) => { b.onclick = () => { if (deUna) { cierraY(() => m.elegir(m.lista[k].clave))(); return; } if (b.getAttribute("aria-pressed") === "true") return; difumina(rejilla, () => { for (const x of rejilla.children) { x.setAttribute("aria-pressed", String(x === b)); if (m.enSuLugar !== undefined) x.querySelector("small").textContent = ELEGIDA; } }); m.elegir(m.lista[k].clave); }; });
    if (m.ponModo) { for (const r of ver.querySelectorAll("input")) r.checked = r.value === m.modo; ver.addEventListener("change", (/** @type {any} */ e) => { m.ponModo?.(e.target.value); miniaturas(e.target.value); }); } else ver.remove();
    // primero se baja la nueva y luego se difumina: nunca queda un círculo vacío. Si no llega, se queda la que estaba
    let quiere = m.modo; function miniaturas(/** @type {string} */ modo) {
      quiere = modo; m.lista.forEach((x, k) => { if (!x.fotos) return; const b = rejilla.children[k], img = b.querySelector("img"), src = fotoDe(x, modo), nueva = new Image(); nueva.src = src;
        nueva.decode().then(() => { if (quiere !== modo) return; const pon = () => { img.src = src; fuera(b.querySelector("i"), !sinFoto(x, modo)); }; if (img.getAttribute("src") === src && !espera.has(img)) pon(); else difumina(img, pon); }, () => {}); });
    }
    if (m.ponNombres) { const i = crea(inter("Nombres de las partes")), c = i.querySelector("input"); c.checked = !!m.nombres; c.onchange = () => m.ponNombres?.(c.checked); creditos.before(i); }
    if (m.creditos) creditos.onclick = cierraY(m.creditos); else creditos.remove();
    return p;
  }
  function abreMenu() {
    const p = lista.querySelector("[data-de=practicas] small"), f = lista.querySelector("[data-de=muestras] img"), va = practica?.(), es = muestras?.(), cual = es?.lista.find((x) => x.clave === es.puesta);
    if (p && va) p.textContent = enQuePaso(va.n || 0, va.pasos.length);
    if (f) { f.previousElementSibling.lastElementChild.textContent = cual?.nombre || ""; const foto = es?.foto || (cual && fotoDe(cual, es?.modo)); f.hidden = !foto; if (foto) f.src = foto; }
    pagina(nombre, menuEn, true); hojaMenu();
  }

  /** la misma hoja de Muestras sin pasar por el menú: la abre la caja que se toca en la mesa (Gato, 1 ene) */
  function abreMuestras() { pagina("Muestras", paginaMuestras(true), true, true); hojaMenu(); }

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
  const inter = (/** @type {string} */ dice, nota = "") => `<label class="om-inter"><span>${dice}${nota && ` <small>${nota}</small>`}</span><input type="checkbox" role="switch"><i></i></label>`;
  const A = crea(`<div class="om-grupos"><fieldset><legend>Calidad</legend>${segmentos("calidad", NIVELES)}<p class="om-nivel" role="status"></p></fieldset>
    <fieldset><legend>Tus manos</legend>${segmentos("mano", { si: "Con mano", no: "Sin mano" })}</fieldset><fieldset><legend>Sonido</legend></fieldset><fieldset><legend>Para ver mejor</legend></fieldset><fieldset><legend>Controles alternativos</legend></fieldset></div>`);
  const [gCalidad, gManos, gSonido, gVer, gOtros] = A.children, nivel = A.querySelector(".om-nivel");
  const eleccion = () => calidad?.eleccion || ajustes.leer("calidad");
  gCalidad.addEventListener("change", async (/** @type {any} */ e) => {
    const v = /** @type {"alta"} */ (e.target.value);
    if (calidad?.elegir) { cambia(nivel, `Preparando ${NIVELES[v]}`); try { await calidad.elegir(v); cambia(nivel, ""); } catch { cambia(nivel, "No se pudo. Sigue la de antes."); } }
    else ajustes.poner("calidad", v);
    alCambiar("calidad", v);
  });
  gManos.addEventListener("change", (/** @type {any} */ e) => { if (e.target.type !== "radio") return; const si = e.target.value === "si"; ajustes.poner("verManos", si); alCambiar("verManos", si); });
  /** @param {HTMLElement} donde @param {string} clave @param {string} dice @param {() => boolean} lee @param {(v: boolean) => void} pon @param {string} [nota] */
  const interruptor = (donde, clave, dice, lee, pon, nota) => {
    const i = crea(inter(dice, nota)), c = i.querySelector("input"), arriba = () => i.getBoundingClientRect().top; let y = NaN;
    // el renglón que se toca no se mueve de su lugar, aunque crezca la letra: otro toque ahí prendía el de junto (medido el 28 dic)
    i.addEventListener("pointerdown", () => { y = arriba(); });
    c.addEventListener("change", () => { pon(c.checked); alCambiar(clave, c.checked); if (y >= 0) i.closest("dialog").scrollTop += arriba() - y; else i.scrollIntoView({ block: "nearest" }); y = NaN; });
    leer.push(() => { c.checked = lee(); }); donde.append(i);
  };
  /** @type {Array<() => void>} */ const leer = [() => { for (const r of gCalidad.querySelectorAll("input")) r.checked = r.value === eleccion(); for (const r of gManos.querySelectorAll("[type=radio]")) r.checked = (r.value === "si") === ajustes.leer("verManos"); }];
  const deAjustes = (/** @type {string} */ k) => /** @type {const} */ ([() => ajustes.leer(k), (/** @type {boolean} */ v) => { ajustes.poner(k, v); }]);
  /** @type {Set<() => void>} */ const senales = new Set();
  let antes = { zurdo: false, botones: false };                                   // los dos vienen apagados: lo que ya esté prendido se avisa al abrir
  function refleja() {
    const m = manos(), prendio = (m.zurdo && !antes.zurdo) || (m.botones && !antes.botones); antes = m;
    U.dataset.botones = m.botones ? "si" : "no"; U.dataset.zurdo = m.zurdo ? "si" : "no"; for (const f of senales) f(); if (prendio || aviso) avisa();
  }
  const contraste = (/** @type {boolean} */ si) => { if (si) raiz.dataset.luz = "prendida"; else delete raiz.dataset.luz; };
  if (ajustes.leer("altoContraste")) contraste(true);                    // sin elegirlo, se queda lo que puso la página
  ajustes.alCambiar((c) => { if (c.clave === "altoContraste") contraste(c.valor); refleja(); });
  gOtros.append(crea(`<p class="om-para">Para quien no puede arrastrar, usa teclado o escribe con la izquierda.</p>`));
  interruptor(gOtros, "botones", "Mover con botones", ...deAjustes("botones"), "Salen − y + en cada paso");
  interruptor(gOtros, "zurdo", "Soy zurdo", ...deAjustes("zurdo"));
  const volumen = crea(`<div class="om-volumen"><label for="${id}-volumen">Volumen</label><input id="${id}-volumen" type="range" min="0" max="100" step="5"><label class="om-inter"><span class="om-oculto">Sonido</span><input type="checkbox" role="switch"><i></i></label></div>`), [v, suena] = volumen.querySelectorAll("input");
  let conSonido = 60;                                                              // a cuánto regresa al prenderlo
  const pintaVolumen = () => { v.style.setProperty("--v", String(v.value / 100)); suena.checked = +v.value > 0; if (+v.value) conSonido = +v.value; v.setAttribute("aria-valuetext", +v.value ? `${v.value} %` : "Sin sonido"); };
  const ponVolumen = () => { pintaVolumen(); ajustes.poner("volumen", v.value / 100); alCambiar("volumen", v.value / 100); };
  v.addEventListener("input", ponVolumen); suena.addEventListener("change", () => { v.value = String(suena.checked ? conSonido : 0); ponVolumen(); });
  leer.push(() => { v.value = String(Math.round(ajustes.leer("volumen") * 100)); pintaVolumen(); }); gSonido.append(volumen);
  interruptor(gVer, "letraGrande", "Letra grande", ...deAjustes("letraGrande"));
  interruptor(gVer, "modoClase", "Modo clase", ...deAjustes("modoClase"), "Letra para el proyector"); gVer.lastElementChild.classList.add("om-ancha");
  interruptor(gVer, "menosMovimiento", "Menos movimiento", ajustes.movimientoReducido, (x) => { ajustes.poner("reducirMovimiento", x ? "si" : "no"); });
  // la luz del salón de verdad, no la de la escena: apagado de fábrica aunque la escena sea clara
  interruptor(gVer, "altoContraste", "Más contraste", () => raiz.dataset.luz === "prendida", (x) => { ajustes.poner("altoContraste", x); contraste(x); }, "Para proyector con la luz prendida");
  const abreAjustes = hoja("ajustes", "Ajustes", A);
  $(".om-ajustes").onclick = () => { for (const f of leer) f(); abreAjustes(); if (aviso) gOtros.scrollIntoView({ block: "end" }); };      // si se acaba de avisar, se abre donde se apagan

  // ------------------------------------------------------------ la frase. En su lugar salen también el error y el logro: nunca dos mensajes a la vez
  function abreFrase(/** @type {boolean} */ si) { if (si) largo.scrollTop = 0; fuera(largo, !si); toca.setAttribute("aria-expanded", String(si)); }
  function cierraFrase() { abreFrase(false); }
  /** La flecha dice que la frase se abre: solo sale si hay explicación, y va en el mismo renglón que la última palabra. @param {string} f @param {boolean} abre */
  function ponFrase(f, abre) {
    const k = abre ? f.lastIndexOf(" ") + 1 : f.length; dicho.textContent = f.slice(0, k);
    if (abre) dicho.append(crea(`<span class="om-pega">${letra(f.slice(k))}${ic("flecha")}</span>`));
  }
  toca.onclick = () => abreFrase(largo.hasAttribute("data-fuera")); largo.onclick = cierraFrase;
  // al mover algo la explicación se guarda sola: con el dedo, con la rueda o con el teclado. En captura, por si la pieza detiene el evento
  for (const que of ["pointerdown", "wheel", "keydown"]) addEventListener(que, (e) => { if (!frase.contains(/** @type {Node} */ (e.target))) cierraFrase(); }, { capture: true, passive: true });
  /** @type {Paso} */ let base = { frase: "" };
  /** @type {{ error: Paso | null, logro: Paso | null }} */ const avisos = { error: null, logro: null };
  let visto = "", escrito = "", reloj = 0;
  // un control alternativo prendido se avisa al abrir y al prenderlo: debajo de la frase, cinco segundos por lo menos y hasta que cambie el paso. Si el paso dice dónde, toma ese lugar cinco segundos; si no hay frase, sale solo, otros cinco
  let nota = "", relojNota = 0;                                                    // lo que avisa la pieza (U.aviso)
  /** @type {Paso | null} */ let aviso = null; let avisoDesde = 0, solo = false, relojSolo = 0, plazo = 0;
  const sinLugar = () => innerWidth < 900 && !campo.hasAttribute("data-fuera");      // en celular, el campo del ocular llega hasta la frase: ahí ya se ven − y +, y el aviso sale al regresar a la mesa
  const quitaReloj = () => { clearTimeout(relojSolo); plazo = 0; solo = false; };
  function avisa() {
    const L = [antes.botones && "«Mover con botones»", antes.zurdo && "«Soy zurdo»"].filter(Boolean), dos = L.length > 1;
    aviso = L.length ? { frase: `${L.join(" y ")} ${dos ? "están prendidos" : "está prendido"}`, texto: `Se ${dos ? "apagan" : "apaga"} en Ajustes.` } : null; avisoDesde = performance.now(); quitaReloj(); dice();
  }
  /** Primero qué pasó, en negrita; luego, qué hacer. Cada parte va entera: si no caben juntas, en dos renglones. @param {string} t */
  const enDos = (t) => { const k = t.search(/[.!?…]\s/) + 1; return k ? [crea(`<b>${letra(t.slice(0, k))}</b>`), " ", crea(`<span>${letra(t.slice(k + 1))}</span>`)] : [t]; };
  function dice() {                                                                // manda el error, luego el logro y al final el paso
    const que = avisos.error ? "error" : avisos.logro ? "logro" : "paso"; let p = (que === "paso" ? null : avisos[/** @type {"error"} */ (que)]) || delPaso();
    clearTimeout(reloj); visto = que;
    // la frase también se vacía un momento cuando se mueve la vista: solo cuenta si sigue vacía
    const conAviso = aviso && que === "paso" && !nota && !sinLugar(), falta = !conAviso || "hoja" in U.dataset ? 0 : p.frase ? (p.donde ? ERROR_MS : 0) : solo ? ERROR_MS : 1200; if (p.frase) solo = false;
    if (falta !== plazo) { clearTimeout(relojSolo); plazo = falta; if (falta) relojSolo = window.setTimeout(() => { plazo = 0; solo = falta === 1200; if (!solo) aviso = null; dice(); }, falta); }
    if (conAviso && solo) p = aviso;
    const junto = conAviso && p !== aviso && p.frase ? `${aviso.frase}. ${aviso.texto}` : "";
    if (que !== "paso") reloj = window.setTimeout(() => { avisos[/** @type {"error"} */ (que)] = null; dice(); }, que === "logro" ? LOGRO_MS : ERROR_MS);
    const { frase: f, texto: t = "", donde = "", largo: l = "", n = 0, de = 0 } = p, avisado = que === "paso" && nota, debajo = avisado || (junto ? "" : t || donde), cara = p.bien ? "logro" : que, clave = JSON.stringify([cara, f, t, debajo, l, n, de, junto]); if (clave === escrito) return; escrito = clave;
    cierraFrase(); voz.textContent = [f, debajo, junto].filter(Boolean).map((x) => x.replace(/\.$/, "")).join(". ");
    frase.toggleAttribute("data-vacia", !f && !debajo); if (!f && !debajo) { velo.setAttribute("data-fuera", ""); return; }
    difumina(toca, () => {
      frase.dataset.que = cara; ponFrase(f, !!l); texto.replaceChildren(...(avisado ? enDos(debajo) : debajo ? [debajo] : [])); texto.toggleAttribute("data-chico", debajo !== t); otros.textContent = junto; largo.firstElementChild.textContent = l; toca.disabled = !l;
      const van = t ? 0 : de; cuenta.textContent = de ? `. Paso ${n} de ${de}` : "";   // las rayitas no llevan número a la vista; a quien no ve, sí se le dice
      rayas.replaceChildren(...Array.from({ length: van }, (_, k) => { const i = document.createElement("i"); if (k >= n) i.dataset.es = "falta"; return i; }));
      velos();
    }, !dicho.textContent);
  }
  /** @type {Partial<Paso> | null} */ let enMano = null;
  /** lo que se lee y se señala ahora: el paso o, mientras lo lleva en la mano, a dónde va @returns {Paso} */
  const delPaso = () => (enMano ? { ...base, donde: "", texto: "", senala: null, ayuda: undefined, ...enMano } : base);
  /** «La tienes»: toma el lugar de la frase del paso y regresa sola a ella con null @param {Partial<Paso> | null} que */
  function tienes(que) { enMano = que; senalaPaso(); dice(); }
  /** @param {Paso} p */
  function paso(p) { if (p.n !== base.n) enMano = null; if (viva && p.frase !== viva.pregunta) terminaPregunta(); if (p.n !== base.n || p.frase !== base.frase) { avisos.error = null; nota = ""; } if (p.frase && p.frase !== base.frase && performance.now() - avisoDesde > ERROR_MS && !sinLugar()) aviso = null; base = p; senalaPaso(); if (!avisos.error && visto !== "logro") dice(); else if (visto === "error" && !avisos.error) dice(); }
  const cabe = (/** @type {string} */ t) => { if (t.trim().split(/\s+/).length > 10) console.warn(`Ojos y manos: «Todavía no» y «${t}» pasan de 12 palabras`); };      // las pruebas de cada pieza fallan con esto
  /** Lo que salió mal: arriba dice «Todavía no» y aquí va solo qué revisar. @param {string} revisa */
  function error(revisa) { cabe(revisa); avisos.error = { frase: "Todavía no", texto: revisa }; dice(); }
  /** @param {string} que */
  function ponNota(que) { clearTimeout(relojNota); nota = que; if (que) relojNota = window.setTimeout(ponNota, ERROR_MS, ""); dice(); }
  /** @param {string} f */
  function logro(f) { avisos.logro = { frase: f, n: base.n, de: base.de }; if (!avisos.error) dice(); }
  // el velo llega hasta donde llega lo escrito. En celular, el campo del ocular empieza después; mientras se mira no vuelve a subir, para que la imagen no brinque
  let libre = 0;
  new ResizeObserver(() => { const h = Math.round(frase.offsetTop + frase.offsetHeight); for (const x of [velo, largo]) x.style.setProperty("--om-hasta", `${h}px`); libre = campo.hasAttribute("data-fuera") ? h : Math.max(libre, h); U.style.setProperty("--om-libre", `${libre + 4}px`); sube(); }).observe(frase);

  // ------------------------------------------------------------ abajo: una sola cosa a la vez
  const ABAJO = Object.fromEntries([...$(".om-abajo").children].map((/** @type {any} */ e) => [e.dataset.de, e]));
  let abajo = "";
  let conLuz = false;      // Luz y Contraste, mientras está abierta, va en lugar de lo que haya abajo; al cerrarla, regresa
  const ponAbajo = (/** @type {string} */ cual) => { abajo = cual; for (const k in ABAJO) fuera(ABAJO[k], k !== (conLuz ? "luz" : cual)); sube(); };
  const quitaAbajo = (/** @type {string} */ cual) => { if (abajo === cual) ponAbajo(""); if (!abajo && porHacer) porHacer(); };

  /** @type {((lista: boolean) => void) | null} */ let alDecidir = null;
  let esLista = true;
  /** @type {(() => void) | null} */ let alterno = null;
  senales.add(() => alterno?.());
  const ponLista = (/** @type {boolean} */ s) => { esLista = s; decide.classList.toggle("principal", s); };      // .principal: el único azul
  decide.onclick = () => alDecidir?.(esLista);
  /** @type {(() => void) | undefined} */ let alOtro; otro.onclick = () => alOtro?.();
  /** Sin texto se va. «Soltar» en el camino: { lista: false }, de vidrio; al llegar, U.lista(true) lo pone azul. Siempre se puede tocar.
   * alterno: hace el paso por el alumno. Va de vidrio y solo existe con «Mover con botones»: sale y se va solo al prenderlo o apagarlo.
   * @param {string | null} pide @param {(lista: boolean) => void} [fn] @param {{ lista?: boolean, alterno?: boolean, otro?: { dice: string, hace: () => void } }} [o] */
  function decideCon(pide, fn, { lista: s = true, alterno: a = false, otro: o } = {}, arriba = "") {
    const dice = a && U.dataset.botones !== "si" ? null : pide; alterno = a ? () => decideCon(pide, fn, { alterno: true }) : null; if (a) s = false;
    alDecidir = dice && fn ? fn : null; if (!dice) { quitaAbajo("decide"); return; }             // al irse conserva su palabra y su color mientras se difumina
    const e = decide.lastElementChild, seVe = +getComputedStyle(ABAJO.decide).opacity > 0, pon = () => { fichas.innerHTML = arriba; };      // lo que todavía se ve cambia difuminando
    if (seVe) cambia(e, dice); else e.textContent = dice;
    if (seVe && (arriba || fichas.firstChild)) difumina(fichas, pon); else pon();
    alOtro = o?.hace; const ponOtro = () => { otro.hidden = !o; if (o) otro.textContent = o.dice; }; if (seVe && !(otro.hidden && !o)) difumina(otro, ponOtro); else ponOtro();
    ponLista(s); ponAbajo("decide");
  }

  // si los dos botones no caben en un renglón, el segundo va arriba y los letreros del oficio le dejan su lugar (1 ene: a 360 quedaban debajo de él)
  new ResizeObserver(() => { const dos = !otro.hidden && otro.offsetTop !== decide.offsetTop; if (U.hasAttribute("data-dos-pisos") !== dos) U.toggleAttribute("data-dos-pisos", dos); }).observe(ABAJO.decide);

  // ---- algo que encontrar. La respuesta se abre desde su botón y se cierra con la ✕: nunca sale ni se va sola
  /** @typedef {{ pregunta: string, respuesta: string }} Pregunta */
  /** @type {Pregunta | null} */ let viva = null; /** @type {any} */ let aro = null; /** @type {(() => void) | null} */ let porHacer = null;
  const hojaR = $(".om-respuesta"), [dichoR, cierraR] = hojaR.children;
  function terminaPregunta() { viva = null; aro?.quitar(); aro = null; U.removeAttribute("data-respuesta"); quitaAbajo("respuesta"); quitaAbajo("decide"); }
  /** @param {Pregunta | null} q @param {string} [boton] @param {() => Punto | null} [donde] dónde se ve lo que pregunta */
  function pregunta(q, boton = "Ver la respuesta", donde) {
    porHacer = null; if (viva) terminaPregunta(); if (!q) return;
    if (abajo === "decide" && esLista) { porHacer = () => pregunta(q, boton, donde); return; }
    paso({ frase: q.pregunta, n: base.n, de: base.de, mira: base.mira }); viva = q; dichoR.textContent = q.respuesta; decideCon(boton, () => abreRespuesta(true), { lista: false });
    if (donde) { const a = aro = ponAro(), sigue = () => { if (aro !== a) return; a.mueve(donde()); requestAnimationFrame(sigue); }; sigue(); }
  }
  function abreRespuesta(/** @type {boolean} */ si) {
    if (si === (abajo === "respuesta")) return; const foco = (si ? decide : hojaR).matches(":is(:focus-visible, :has(:focus-visible))"), b = decide.getBoundingClientRect(); abreLuz(false); U.toggleAttribute("data-respuesta", si); ponAbajo(si ? "respuesta" : "decide");
    // el mismo botón crece hacia arriba: la hoja empieza recortada a su tamaño
    if (si) { voz.textContent = dichoR.textContent; const h = hojaR.getBoundingClientRect(); if (!ajustes.movimientoReducido()) hojaR.animate({ clipPath: [`inset(${Math.max(0, b.top - h.top)}px ${Math.max(0, h.right - b.right)}px ${h.bottom - b.bottom}px ${b.left - h.left}px round ${getComputedStyle(decide).borderTopLeftRadius})`, `inset(0 round ${getComputedStyle(hojaR).borderTopLeftRadius})`] }, { duration: 200, easing: "ease-out" }); }
    if (foco) (si ? cierraR : decide).focus();
  }
  cierraR.onclick = () => abreRespuesta(false); hojaR.addEventListener("keydown", (/** @type {KeyboardEvent} */ e) => { if (e.key === "Escape") abreRespuesta(false); });

  /** Ponte a prueba, al contestar: tu respuesta y, si no era, también la buena; las dos arriba de Seguir. Sin «buena», acertó.
   * @param {{ tuya: string, buena?: string, bien?: string, aun?: string, porque: string }} r @param {() => void} alSeguir */
  function resultado({ tuya, buena, bien = "¡Bien!", aun = "", porque }, alSeguir) {
    if (buena && !aun) cabe(porque);                                             // «aun»: lo que se dice si no era. Una predicción no se reprueba: «Pasó otra cosa»
    paso({ frase: buena ? aun || "Todavía no" : bien, texto: porque, n: base.n, de: base.de });
    const ficha = (/** @type {string} */ t, /** @type {boolean} */ si, /** @type {string} */ que) => `<p class="om-ficha" data-es="${si ? "si" : "no"}">${ic(si ? "bien" : "cerrar")}<span><span class="om-oculto">${que}: </span>${letra(t)}</span></p>`;
    decideCon("Seguir", alSeguir, {}, ficha(tuya, !buena, "Tu respuesta") + (buena ? ficha(buena, true, "La buena") : ""));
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
    g.toggleAttribute("data-fila", suma + parseFloat(getComputedStyle(g).columnGap) * (L.length - 1) <= g.clientWidth); sube();
  }
  /** En PC las respuestas apiladas llegan hasta la pregunta si son largas: entonces ella sube lo que haga falta. */
  function sube() {
    const g = ABAJO.respuestas;      // se mide solo si hace falta: medir obliga a acomodar toda la página
    if (abajo === "respuestas" && !g.hasAttribute("data-fila")) frase.style.setProperty("--om-top", `${Math.round(g.getBoundingClientRect().top - U.getBoundingClientRect().top - parseFloat(getComputedStyle(g).rowGap) * 2.4 - frase.offsetHeight / 2)}px`); else frase.style.removeProperty("--om-top");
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
    fuera(noche, !nodo); fuera(campo, !nodo); veSol(); if (aviso) { avisoDesde = performance.now(); dice(); }
    if (!espera.has(toca)) difumina(toca, () => {});                               // la frase pasa de tinta a blanco cuando no se ve
    clearTimeout(anochece); anochece = window.setTimeout(() => { if (nodo) U.dataset.tema = "oscuro"; else delete U.dataset.tema; largo.toggleAttribute("data-manos", !!nodo);      /* en celular va debajo del campo; el dedo la atraviesa */ }, 165);
  }

  // ------------------------------------------------------------ el sol: Luz y Contraste, solo por el ocular. Por fuera del campo, para no tapar la muestra
  const sol = $(".om-sol"), luz = $(".om-luz"), LUCES = { luz: ["Luz", "sol"], contraste: ["Contraste", "contraste"] };
  /** @type {Partial<Record<"luz" | "contraste", { lee: () => number, pon: (v: number) => void }>> | null} */ let luces = null;
  /** @param {typeof luces} que de 0 a 1. El renglón que no trae la suya no sale */
  function ponSol(que) {
    luces = que; luz.replaceChildren(...Object.entries(LUCES).filter(([k]) => que?.[/** @type {"luz"} */ (k)]).flatMap(([k, [dice, dibujo]]) => [...crea(`<div>${ic(dibujo)}<label for="${id}-riel-${k}">${dice}</label><input id="${id}-riel-${k}" type="range" min="0" max="100" data-de="${k}"></div>`).children]));
    for (const i of luz.querySelectorAll("input")) i.oninput = () => { pintaLuz(i); que?.[/** @type {"luz"} */ (i.dataset.de)]?.pon(i.value / 100); }; veSol();
  }
  const pintaLuz = (/** @type {any} */ i) => { i.style.setProperty("--v", String(i.value / 100)); i.setAttribute("aria-valuetext", `${i.value} %`); };
  function veSol() { const si = !!luces && !campo.hasAttribute("data-fuera"); fuera(sol, !si); if (!si) abreLuz(false); }
  function abreLuz(/** @type {boolean} */ si) {
    if (si === conLuz) return; if (si && abajo === "respuesta") abreRespuesta(false); conLuz = si; sol.setAttribute("aria-expanded", String(si)); if (si) { cierraFrase(); for (const i of luz.querySelectorAll("input")) { i.value = String(Math.round((luces?.[/** @type {"luz"} */ (i.dataset.de)]?.lee() ?? 0) * 100)); pintaLuz(i); } U.dataset.hoja = "luz"; } else delete U.dataset.hoja; ponAbajo(abajo);
  }
  sol.onclick = (/** @type {MouseEvent} */ e) => { abreLuz(!conLuz); if (conLuz && !e.detail) luz.querySelector("input")?.focus(); };      // con teclado, directo a la primera
  addEventListener("pointerdown", (e) => { const t = /** @type {Node} */ (e.target); if (conLuz && !luz.contains(t) && !sol.contains(t)) abreLuz(false); }, true);      // tocar fuera la cierra
  addEventListener("keydown", (e) => { if (conLuz && e.key === "Escape") { abreLuz(false); sol.focus(); } });
  // pegado a la orilla de la pantalla si el campo casi la llena; si no, en diagonal
  new ResizeObserver(() => { const r = campo.offsetWidth / 2 + sol.offsetWidth * 34 / 48, tope = U.clientWidth - campo.offsetLeft - campo.offsetWidth / 2 - sol.offsetWidth / 2 - $(".om-lado").offsetTop, x = tope < r ? tope : r * Math.SQRT1_2; U.style.setProperty("--om-sol-x", `${x}px`); U.style.setProperty("--om-sol-y", `${Math.sqrt(r * r - x * x)}px`); }).observe(campo);

  // ------------------------------------------------------------ señalar una parte: su luz, rótulo con su línea y círculo «de cerca». Todo en px de la pantalla
  const traza = (/** @type {string} */ html) => { const g = crea(`<svg><g data-fuera>${html}</g></svg>`).firstElementChild; trazos.append(g); return g; };
  // la luz va solo por fuera y nunca sigue a lo que se mueve: se apaga, y ya quieto se vuelve a dibujar una vez
  const QUIETO_MS = 250, LUZ = { azul: [8, 11], blanca: [4, 5], borde: 1.4 }, escala = () => ayuda.offsetWidth / 48;      // cuánto crece y cuánto se difumina cada una, en px a 360
  /** @type {any} */ let prendida = null;      // una sola a la vez
  /** @param {any} nodo @param {(s: any) => void} pinta */
  function prende(nodo, pinta) {
    prendida?.quitar(); let ya = "", t = 0;
    const mueve = (/** @type {any} */ s) => { const k = s ? JSON.stringify(s) : ""; if (k === ya) return; ya = k; clearTimeout(t); fuera(nodo, true); if (s) t = window.setTimeout(() => { pinta(s); nace(nodo); }, QUIETO_MS); };
    return prendida = { nodo, mueve, quitar() { clearTimeout(t); seVa(nodo); } };
  }
  const difuso = (/** @type {string} */ c) => `<filter id="${c}" filterUnits="userSpaceOnUse"><feGaussianBlur/></filter>`, sinCentro = (/** @type {string} */ c, /** @type {string} */ hueco) => `<mask id="${c}m" maskUnits="userSpaceOnUse"><rect fill="#fff"/>${hueco}</mask>`;
  /** hasta dónde se pinta y cuánto se difumina cada filtro de una luz @param {any} g @param {number[]} caja @param {number[]} L */
  const mideLuz = (g, [x, y, w, h], L) => { for (const e of g.querySelectorAll("filter, mask, rect")) for (const [k, v] of Object.entries({ x, y, width: w, height: h })) e.setAttribute(k, String(v)); g.querySelectorAll("feGaussianBlur").forEach((/** @type {any} */ f, /** @type {number} */ i) => f.setAttribute("stdDeviation", String(L[i]))); };
  /** @param {string} d la silueta, como la escribe un <path> @param {{ aire?: number, letrero?: HTMLElement | null }} [o] */
  function contorno(d, { aire = 0, letrero = null } = {}) {
    if (letrero) {      // un letrero ya es una caja: le bastan dos sombras
      const n = crea('<i class="om-brillo" data-fuera></i>'), L = prende(n, () => { const r = letrero.getBoundingClientRect(), u = U.getBoundingClientRect(); n.style.cssText = `left: ${r.left - u.left}px; top: ${r.top - u.top}px; width: ${r.width}px; height: ${r.height}px; border-radius: ${getComputedStyle(letrero).borderRadius}`; });
      trazos.after(n); L.mueve(d); return L;
    }
    const c = `${id}-c${++serie}`, g = traza(`${difuso(c + "a")}${difuso(c + "b")}${difuso(c + "h")}${sinCentro(c, `<path fill="#000" stroke="#000" filter="url(#${c}h)"/>`)}<g mask="url(#${c}m)"><path class="om-luz-azul" filter="url(#${c}a)"/><path class="om-luz-blanca" filter="url(#${c}b)"/></g>`), [hueco, azul, blanca] = g.querySelectorAll("path");
    const L = prende(g, (/** @type {string} */ s) => {
      const e = escala(), r = cajaDe(s), m = (aire + LUZ.azul[0] + 3 * LUZ.azul[1]) * e; mideLuz(g, [r.left - m, r.top - m, r.right - r.left + 2 * m, r.bottom - r.top + 2 * m], [LUZ.azul[1] * e, LUZ.blanca[1] * e, LUZ.borde * e]);
      for (const [p, crece] of [[hueco, 0], [azul, LUZ.azul[0]], [blanca, LUZ.blanca[0]]]) { p.setAttribute("d", s); p.setAttribute("stroke-width", String(2 * (aire + crece) * e)); }
    });
    L.mueve(d); return L;
  }
  /** el aro de lo que pregunta «Ver la respuesta», dentro del campo: se corta con él */
  function ponAro() {
    const c = `${id}-c${++serie}`, s = crea(`<svg class="om-aro" data-fuera aria-hidden="true">${difuso(c + "a")}${difuso(c + "b")}${difuso(c + "h")}${sinCentro(c, `<circle r="26" filter="url(#${c}h)"/>`)}<g mask="url(#${c}m)"><circle class="om-luz-azul" r="31" stroke-width="13" filter="url(#${c}a)"/><circle class="om-luz-blanca" r="29" stroke-width="6" filter="url(#${c}b)"/></g></svg>`), g = s.lastElementChild; mideLuz(s, [-72, -72, 144, 144], [8, 2.6, 1.4]);
    campo.append(s); return prende(s, (/** @type {Punto} */ p) => { const r = campo.getBoundingClientRect(); g.setAttribute("transform", `translate(${p.x - r.left} ${p.y - r.top}) scale(${escala()})`); });
  }
  /** La línea va del punto a la orilla de lo que lo nombra; la de un círculo se queda corta, para no tapar lo que señala. @param {any} nodo @param {any} hasta @param {string} html @param {Punto} punto @param {(p?: Punto) => void} [coloca] */
  function senal(nodo, hasta, html, punto, coloca = () => {}) {
    const g = traza(html); trazos.after(nodo);
    const pon = () => {
      const r = hasta.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, dx = punto.x - x, dy = punto.y - y;
      const k = Math.min(1, hasta === nodo ? Math.min(r.width / 2 / Math.abs(dx), r.height / 2 / Math.abs(dy)) : r.width / 2 / Math.hypot(dx, dy));
      const corta = hasta === nodo ? 0 : 14 / Math.max(14, Math.hypot(dx, dy));
      for (const e of g.children) e.setAttribute("d", `M${punto.x - dx * corta} ${punto.y - dy * corta}L${x + dx * k} ${y + dy * k}`);
    };
    const mueve = (/** @type {Punto} */ p, /** @type {Punto | undefined} */ donde) => { punto = p; coloca(donde); pon(); };
    mueve(punto, undefined); senales.add(pon); const mide = new ResizeObserver(() => { coloca(); pon(); }); mide.observe(nodo); mide.observe(U);
    const sigue = () => { pon(); if (nodo.getAnimations().length) requestAnimationFrame(sigue); }; nodo.addEventListener("transitionrun", (/** @type {TransitionEvent} */ e) => { if (e.propertyName === "translate") sigue(); });      // el círculo sube cuando hay un botón abajo, y su línea va con él
    nace(g); nace(nodo); return { nodo, mueve, quitar() { senales.delete(pon); mide.disconnect(); seVa(g, nodo); } };
  }
  /** @param {string} dice @param {Punto} punto de dónde sale la línea @param {Punto} donde el centro del rótulo; si no cabe, se recorre hasta el margen */
  function senala(dice, punto, donde) {
    const r = crea(`<p class="om-senal" data-manos="rotulo" data-fuera>${letra(dice)}</p>`); let en = donde;
    return senal(r, r, `<path class="om-linea"/>`, punto, (p) => {
      en = p || en; const u = U.getBoundingClientRect(), orilla = esquina.offsetLeft, medio = r.offsetWidth / 2;
      r.style.left = `${Math.max(orilla + medio, Math.min(U.clientWidth - orilla - medio, en.x - u.left))}px`; r.style.top = `${en.y - u.top}px`;
    });
  }
  /** @param {string} dice @param {Node} nodo lo que se ve de cerca @param {Punto} punto qué parte es */
  function cerca(dice, nodo, punto) {
    const f = crea(`<figure class="om-cerca" data-manos="cerca" data-fuera><div></div><figcaption class="om-senal">${letra(dice)}</figcaption></figure>`); f.firstElementChild.append(nodo);
    return senal(f, f.firstElementChild, `<path class="om-orilla-linea"/><path class="om-linea"/>`, punto);
  }

  // ------------------------------------------------------------ la seña del paso: la luz de su control y, a un lado, la mano ayudante. Los dos salen desde el principio; el gesto, a los 2.5 s
  // shortcut: es el RITMO de kit/frases.js (E), que aún no está en esta rama; ya unida, se toma de ahí
  const GESTO = { mano: 2500, repite: [6000, 12000, 24000], intento: 4000, dura: 1900 }, REGRESA_MS = 600;
  /** @type {any} */ let marca = null; let deQuien = "", marcada = "", desde = 0;
  /** @type {Posiciones | null} */ let corona = null; /** @type {any[]} */ let numeros = [];      // los números de sus posiciones, más abajo
  /** @type {Record<Hacia, [number, number]>} */ const HACIA = { derecha: [1, 0], izquierda: [-1, 0], arriba: [0, -1], abajo: [0, 1] };
  /** @type {Record<Hacia, Hacia>} */ const AL_REVES = { derecha: "izquierda", izquierda: "derecha", arriba: "abajo", abajo: "arriba" };
  const LADOS = /** @type {Hacia[]} */ (["derecha", "izquierda", "arriba", "abajo"]);
  const ayuda = crea(`<div class="om-v om-redondo om-ayuda" data-tema="oscuro" data-manos="ayuda" data-fuera aria-hidden="true">${ic("mano")}<svg class="om-va" viewBox="0 0 24 24"><path d="m6 9.5 6 6 6-6"/></svg></div>`), regla = traza("<path/>").firstElementChild; trazos.after(ayuda);
  const cajaDe = (/** @type {any} */ r) => {
    if (!r) return null; if (r instanceof Element) return r.getBoundingClientRect(); if (typeof r === "string") { regla.setAttribute("d", r); const b = regla.getBBox(); return { left: b.x, top: b.y, right: b.x + b.width, bottom: b.y + b.height }; }
    if (!Array.isArray(r)) return r; const x = r.map((p) => p.x), y = r.map((p) => p.y); return r.length ? { left: Math.min(...x), top: Math.min(...y), right: Math.max(...x), bottom: Math.max(...y) } : null;
  };
  let puesta = /** @type {{ lado: Hacia, va: Hacia, x: number, y: number } | null} */ (null), centro = [0, 0], medida = "", medidaEn = 0, deCual = "", quieto = 0, veces = 0, intento = false, mueve = 0;
  const cruza = (/** @type {any} */ r, /** @type {any} */ q) => r.left < q.right && q.left < r.right && r.top < q.bottom && q.top < r.bottom;
  const deLaInterfaz = (/** @type {string} */ mas = "") => [...U.querySelectorAll(`.om-esquina, .om-lado > button, .om-frase, .om-rotulo, .om-cerca, .om-abajo > *${mas}`)].filter((x) => !x.matches("[data-fuera], [data-vacia]")).map((x) => x.getBoundingClientRect());
  const loQueSeMira = (/** @type {Paso} */ p) => [...(p.mira || []).map((x) => cajaDe(enPantalla?.(x))), campo.hasAttribute("data-fuera") ? null : cajaDe(campo), ...numeros.map((q) => q.c)].filter(Boolean);
  /** Va al lado de su parte, nunca encima: donde lo pide el paso y, si ahí no cabe, donde haya lugar sin pisar la interfaz ni lo que hay que mirar. Si no cabe en ninguno, queda solo la luz. @param {any} c @param {Paso} p @param {boolean} letrero */
  function lugarDeAyuda(c, p, letrero) {
    const a = ayuda.offsetWidth, e = a / 48, { lado, hacia } = p.ayuda || {}, corre = [0, -6, -12], ocupa = deLaInterfaz(", .om-numero"), mira = loQueSeMira(p), sube = letrero && innerWidth >= 900 ? 16 * e : 0;      // en PC el letrero queda casi en la orilla de abajo: ella sube para que quepa su flecha
    // de lado, antes que encima del aparato: si choca por poco, sube hasta 12
    const lugares = /** @type {Array<[Hacia | undefined, number, number]>} */ (letrero ? [lado, puesta?.lado, ...LADOS].flatMap((l) => [[l, 12, 0], [l, 7, 0]]) : [...[lado, puesta?.lado].flatMap((l) => corre.map((s) => [l, 0, s])), ...corre.flatMap((s) => LADOS.slice(0, 2).map((l) => [l, 0, s])), ...LADOS.slice(2).map((l) => [l, 0, 0])]);
    for (const [l, cerca, s] of lugares) {
      if (!l) continue; const [i, j] = HACIA[l], va = hacia || AL_REVES[l], entre = va === AL_REVES[l], lejos = (cerca || 7 + (entre ? 24 : 19)) * e + a / 2;      // 7: lo que ocupa la seña. Con la flecha en medio, un poco más. Junto a un letrero, pegada
      const x = (c.left + c.right) / 2 + i * ((c.right - c.left) / 2 + lejos), y = (c.top + c.bottom) / 2 + j * ((c.bottom - c.top) / 2 + lejos) - sube + Math.abs(i) * s * e, [fi, fj] = HACIA[va].map((q) => q * 21 * e), r = { left: x - a / 2 + Math.min(0, fi), right: x + a / 2 + Math.max(0, fi), top: y - a / 2 + Math.min(0, fj), bottom: y + a / 2 + Math.max(0, fj) };
      if (r.left >= 8 && r.top >= 8 && r.right <= innerWidth - 8 && r.bottom <= innerHeight - 12 && !ocupa.some((q) => cruza(r, q)) && (l === lado || !mira.some((q) => cruza(r, q)))) return { lado: l, va, x: x - a / 2, y: y - a / 2 };
    }
    return null;
  }
  /** @param {Paso} p @param {any} d dónde está lo que se señala @param {number} t */
  function ponAyuda(p, d, t) {
    const clave = `${p.n} ${p.frase} ${p.senala}`; if (clave !== deCual) { deCual = clave; veces = 0; intento = false; puesta = null; medida = ""; }
    // el dedo manda. Tampoco sale si se mueve con botones, si el azul ya dice qué toca o si lo que se señala es un letrero y no hay hacia dónde
    const letrero = d instanceof Element, junto = p.ayuda?.junto ? enPantalla?.(p.ayuda.junto) : letrero ? cajaDe(d) : d, va = !!d && !!junto && desde !== Infinity && (!letrero || !!p.ayuda?.hacia) && U.dataset.botones !== "si" && !(abajo === "decide" && esLista);
    if (va) { const m = JSON.stringify(junto); if (m !== medida || t - medidaEn > 250) { medida = m; medidaEn = t; const c = cajaDe(junto); puesta = lugarDeAyuda(c, p, letrero); centro = [(c.left + c.right) / 2, (c.top + c.bottom) / 2]; } }
    const ve = va && !!puesta; if (ve && puesta) { ayuda.style.translate = `${puesta.x.toFixed(1)}px ${puesta.y.toFixed(1)}px`; ayuda.dataset.hacia = puesta.va; }
    if (ayuda.hasAttribute("data-fuera") === ve) fuera(ayuda, !ve);
    if (!ve || U.dataset.hoja) { quieto = t; mueve = 0; } else if (mueve && t - mueve > GESTO.dura) { mueve = 0; quieto = t; veces++; intento = false; } else if (!mueve && t - quieto > (intento ? GESTO.intento : veces ? GESTO.repite[Math.min(veces, 3) - 1] : GESTO.mano)) mueve = t;
    ayuda.toggleAttribute("data-gesto", !!mueve);
  }
  // el toque es de quien lo recibió: un botón que sale debajo del dedo (al tomar la laminilla, «Soltar») no se oprime al levantarlo
  let bajoEnU = true, olvida = 0;      // se olvida enseguida: un lector de pantalla oprime sin bajar el dedo
  addEventListener("pointerdown", (e) => { if (e.isTrusted) { clearTimeout(olvida); bajoEnU = U.contains(/** @type {Node} */ (e.target)); } }, true);
  for (const s of ["pointerup", "pointercancel"]) addEventListener(s, (e) => { if (e.isTrusted) olvida = window.setTimeout(() => { bajoEnU = true; }, 300); }, true);
  addEventListener("click", (e) => { if (e.isTrusted && e.detail && !bajoEnU && U.contains(/** @type {Node} */ (e.target))) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  // todo ayudante se toca de verdad (docs/interfaz.md): lo que el dedo hace en él le llega a la pieza como si estuviera sobre la parte
  /** @type {{ id: number, x: number, y: number, a: Element } | null} */ let presta = null;
  const pasa = (/** @type {any} */ e) => presta?.a.dispatchEvent(new PointerEvent(e.type, { bubbles: true, cancelable: true, composed: true, pointerId: presta.id, pointerType: e.pointerType, isPrimary: true, button: e.button, buttons: e.buttons, detail: e.detail, clientX: e.clientX + presta.x, clientY: e.clientY + presta.y }));
  addEventListener("pointerdown", (e) => {
    if (!e.isTrusted) return; presta = null; const t = /** @type {Node} */ (e.target), c = numeros.find((q) => q.nodo.contains(t))?.c, [x, y] = c ? [(c.left + c.right) / 2, (c.top + c.bottom) / 2] : ayuda.contains(t) ? centro : []; if (x === undefined) return;
    e.stopImmediatePropagation(); const a = document.elementsFromPoint(x, y).find((q) => !U.contains(q)) || lienzo; if (a) { presta = { id: e.pointerId, x: x - e.clientX, y: y - e.clientY, a }; pasa(e); }
  }, true);
  for (const s of ["pointermove", "pointerup", "pointercancel", "click"]) addEventListener(s, (e) => { if (presta && e.isTrusted && (s === "click" || /** @type {PointerEvent} */ (e).pointerId === presta.id)) { e.stopImmediatePropagation(); pasa(e); } }, true);
  const siluetaDe = (/** @type {Lugar | null | undefined} */ r) => {
    if (!r) return ""; if (typeof r === "string") return r; const a = r instanceof Element ? 0 : 4, redondo = r instanceof Element ? parseFloat(getComputedStyle(r).borderTopLeftRadius) : 10; if (r instanceof Element) r = r.getBoundingClientRect(); const x = r.left - a, y = r.top - a, w = r.right - r.left + 2 * a, h = r.bottom - r.top + 2 * a, q = Math.min(redondo, w / 2, h / 2), e = (/** @type {number} */ i, /** @type {number} */ j) => `a${q} ${q} 0 0 1 ${i * q} ${j * q}`;
    return `M${x + q} ${y}h${w - 2 * q}${e(1, 1)}v${h - 2 * q}${e(-1, 1)}h${2 * q - w}${e(-1, -1)}v${2 * q - h}${e(1, -1)}Z`;
  };
  /** @type {Map<string, HTMLElement>} */ const letreros = new Map();
  const conMasMenos = (/** @type {string} */ que) => U.dataset.botones === "si" && letreros.has(que);      // ahí lo que se toca es el letrero, con − y +
  const lugarDe = (/** @type {string} */ que) => enPantalla?.(que) || (!campo.hasAttribute("data-fuera") && letreros.get(que)) || null;
  function sigueSenal() {
    // a dónde va lo que se lleva sigue marcado mientras se arrastra
    // en cuanto queda en su lugar ya no hay qué señalar: solo la palomita
    const t = performance.now(), p = delPaso(), listo = !!corona && corona.control === p.senala && numeros.some((q) => q.es === corona?.puesta && q.pide.test(p.frase)), cual = (!listo && p.senala) || "", en = cual && (t >= desde - QUIETO_MS || enMano) && !conMasMenos(cual) ? lugarDe(cual) : null, d = siluetaDe(en); colocaNumeros(p, t); ponAyuda(p, t >= desde || enMano ? en : null, t);      // la luz espera a que todo esté quieto: se le avisa antes para que salga a tiempo
     for (const [de, r] of letreros) acercaLetrero(de, r);
    texto.toggleAttribute("data-listo", listo && !nota);
    if (marca && (!d || cual !== deQuien)) { marca.quitar(); marca = null; } deQuien = cual;
    if (d && !marca) { marca = contorno(d, { aire: AIRE[cual], letrero: en instanceof HTMLElement ? en : null }); marca.nodo.dataset.senal = cual; } else if (d && d !== marcada) marca.mueve(d); marcada = d;
    if (cual || letreros.size || numeros.length) requestAnimationFrame(sigueSenal); else sigue = false;
  }
  const AIRE = /** @type {Record<string, number>} */ ({ interruptor: 5 });      // su marco negro es otra parte: la luz empieza después de él
  let sigue = false;
  function senalaPaso() { const { senala: que } = delPaso(); if (sigue || (!que && !letreros.size && !numeros.length)) return; if (!enPantalla) { console.warn(`Ojos y manos: el paso señala «${que || corona?.control}» y falta enPantalla para señalarlo`); return; } sigue = true; sigueSenal(); }
  // mientras el dedo trabaja no hay nada que señalar; si se suelta sin terminar, regresa. Los botones de la interfaz no cuentan, salvo los del letrero que se señala
  addEventListener("pointerdown", (e) => { const t = /** @type {Node} */ (e.target), { senala: que } = delPaso(), s = que && lugarDe(que); if (!U.contains(t) || (s instanceof Element && s.contains(t))) { desde = Infinity; intento = true; veces = 0; } }, true);
  for (const s of ["pointerup", "pointercancel"]) addEventListener(s, () => { if (desde === Infinity) desde = performance.now() + REGRESA_MS; }, true);

  // ------------------------------------------------------------ el letrero del oficio: su dibujo, el verbo y con qué se hace
  /** @typedef {{ control: string, tambien?: string[], lado: "izquierda" | "derecha", espeja?: boolean, hace: string, que: string }} Letrero */
  /** @typedef {string | Letrero | { nombre: string, oficio?: { hace?: string } }} DeLetrero lo que declara la pieza en `letreros` o en `controles` */
  const lee = (/** @type {DeLetrero} */ q) => {
    const L = typeof q === "string" ? { que: q, hace: "" } : "que" in q ? q : { que: q.nombre, hace: q.oficio?.hace || "" }, { hace } = L, dice = L.que[0].toUpperCase() + L.que.slice(1);
    return { ...("control" in L ? L : { control: "" }), hace, dice, verbo: hace ? hace.split(" ")[0] : dice, con: hace && dice[0].toLowerCase() + dice.slice(1) };
  };
  /** @param {DeLetrero} q @param {(hacia: 1 | -1, control: string) => void} alMover @param {"izquierda" | "derecha"} [lado] el de quien usa la derecha @param {{ de?: string, fijo?: boolean }} [o] */
  function rotulo(q, alMover, lado = "izquierda", o = {}) {
    let v = lee(q), t = 0; if ("lado" in v) { lado = v.lado; o = { de: v.control, fijo: !v.espeja, ...o }; }
    let { de = "" } = o; const otro = ("tambien" in v && v.tambien?.[0]) || "", r = crea(`<div class="om-v om-rotulo" data-manos="rotulo" data-lado="${lado}" data-fuera role="group"></div>`); r.toggleAttribute("data-fijo", !!o.fijo); r.toggleAttribute("data-flechas", !!otro);
    /** @type {Array<[any, string]>} */ const B = [];
    const cara = () => {
      const { hace, dice, verbo, con } = v, dibujo = verbo.toLowerCase(); r.setAttribute("aria-label", hace ? `${dice}: ${hace}` : dice); for (const [b, como] of B) b.setAttribute("aria-label", `${dice}, ${como}`);
      for (const x of r.querySelectorAll(":scope > .om-ic, :scope > span")) x.remove();
      // con − y + por el ocular solo cabe la última palabra: «grande», «chico»
      B[0][0].after(...(OFICIO[dibujo] ? [crea(ic(dibujo))] : []), crea(`<span><b>${letra(verbo)}</b>${con && `<small>${letra(con)}</small><small class="om-corto">${letra(con.split(" ").pop() || "")}</small>`}</span>`));
    };
    for (const [hacia, icono, como, cual] of /** @type {Array<[1 | -1, string, string, string?]>} */ (otro ? [[-1, "antes", "a la izquierda"], [1, "arriba", "arriba", otro], [-1, "abajo", "abajo", otro], [1, "despues", "a la derecha"]] : [[-1, "menos", "menos"], [1, "mas", "más"]])) {
      const b = crea(`<button type="button" data-va="${icono}">${ic(icono)}</button>`), mueve = () => alMover(hacia, cual || de); B.push([b, como]);
      const da = (/** @type {number} */ ms) => { mueve(); t = window.setTimeout(da, ms, 80); };       // sostenido, repite
      b.addEventListener("pointerdown", (/** @type {PointerEvent} */ e) => { if (e.button) return; clearTimeout(t); da(380); });
      for (const s of ["pointerup", "pointercancel", "pointerleave"]) b.addEventListener(s, () => clearTimeout(t));
      b.addEventListener("click", (/** @type {MouseEvent} */ e) => { if (!e.detail) mueve(); });      // teclado y lector de pantalla
      b.addEventListener("contextmenu", (/** @type {Event} */ e) => e.preventDefault()); r.append(b);
    }
    cara(); r.dataset.control = de; campo.after(r); if (de) { letreros.set(de, r); acercaLetrero(de, r); if (enPantalla) senalaPaso(); } nace(r);
    const deja = () => { clearTimeout(t); if (letreros.get(de) === r) letreros.delete(de); };
    return {
      nodo: r, quitar() { deja(); seVa(r); },
      /** A mitad del paso mueve otra cosa: «Enfoca» por «Acerca». Es el mismo letrero y no cambia de lado; lo que se tenía apretado se suelta. @param {DeLetrero} q */
      cambia(q) { const a = lee(q); if (a.control === de && a.verbo === v.verbo) return; deja(); v = a; de = r.dataset.control = a.control || de; if (de) letreros.set(de, r); difumina(r, cara); },
    };
  }
  /** En PC y proyector va junto a su control, del lado que toca; en celular y por el ocular, en su lugar de siempre. @param {string} de @param {HTMLElement} r */
  function acercaLetrero(de, r) {
    if (!campo.hasAttribute("data-fuera") || innerWidth < 900) {      // primero lo que no mide
      r.removeAttribute("data-junto"); return; }
    const c = cajaDe(enPantalla?.(de)); if (!c) return; const e = r.offsetHeight / 50, u = U.getBoundingClientRect(), ancho = r.offsetWidth, izq = c.left - 17 * e - ancho, der = c.right + 17 * e, izquierda = (r.dataset.lado === "izquierda") !== (U.dataset.zurdo === "si" && !r.hasAttribute("data-fijo"));
    const x = (izquierda ? izq > frase.offsetLeft + frase.offsetWidth : der + ancho > u.width - 8) ? izq : der; r.style.setProperty("--x", `${x - u.left}px`); r.style.setProperty("--y", `${(c.top + c.bottom) / 2 - 16 * e - r.offsetHeight / 2 - u.top}px`); r.setAttribute("data-junto", "");
  }

  // ------------------------------------------------------------ las posiciones de un control («4×», «10×»…): un número junto a cada parte, por fuera de todas. La de en medio lleva su línea
  /** @typedef {{ control: string, posiciones?: Array<{ es: string, se_reconoce?: string }>, puesta?: string }} Posiciones */
  /** @param {Posiciones | null} que */
  function ponPosiciones(que) {
    if (que?.control !== corona?.control) {
      for (const q of numeros) seVa(q.nodo, q.guia);
      numeros = (que?.posiciones || []).map(({ es, se_reconoce: raya = "" }) => {
        const color = RAYA.find(([c]) => raya.includes(c))?.[1], nodo = crea(`<p class="om-numero" data-manos="rotulo" data-fuera>${color ? `<i style="background: ${color}"></i>` : ""}<b>${letra(es)}</b>${ic("hecho")}<span class="om-oculto"></span></p>`), guia = traza(`<path class="om-guia-orilla"/><path class="om-guia"/><circle class="om-guia"/>`);
        return { es, nodo, guia, c: null, va: null, lado: "", x: 0, y: 0, hasta: 0, pide: new RegExp(`(^|[^\\p{L}\\d])${es.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}\\d])`, "u") };
      });
      trazos.after(...numeros.map((q) => q.nodo));
    }
    corona = que; senalaPaso();
  }
  let medidaN = "", medidaNEn = 0;
  function colocaNumeros(/** @type {Paso} */ p, /** @type {number} */ t) {
    if (!numeros.length) return; const enMesa = campo.hasAttribute("data-fuera"), e = ayuda.offsetWidth / 48;
    for (const q of numeros) {
      q.c = enMesa ? cajaDe(enPantalla?.(q.es, corona?.control)) : null; const es = q.pide.test(p.frase) ? (corona?.puesta === q.es ? "si" : "pide") : "";
      if (q.nodo.dataset.es !== es) { q.nodo.dataset.es = es; q.nodo.lastElementChild.textContent = { si: ", en su lugar", pide: ", la que pide el paso" }[es] || ""; }
    }
    const m = JSON.stringify([innerWidth, numeros.map((q) => [q.c, q.nodo.dataset.es])]); if (m !== medidaN || t - medidaNEn > 250) { medidaN = m; medidaNEn = t; repartelos(p, e); }
    for (const q of numeros) {
      const { va, nodo, guia } = q;
      // de un lado a otro no cruza por encima de las lentes: se difumina allá y sale acá
      if (!va || va.lado !== q.lado) { if (q.lado) { q.lado = ""; q.hasta = t + 180; fuera(nodo, true); fuera(guia, true); } if (!va || t < q.hasta) continue; q.lado = va.lado; q.x = va.x; q.y = va.y; fuera(nodo, false); }
      for (const k of /** @type {const} */ (["x", "y"])) q[k] = Math.abs(va[k] - q[k]) < .5 ? va[k] : q[k] + (va[k] - q[k]) * .3;
      nodo.style.translate = `${q.x.toFixed(1)}px ${q.y.toFixed(1)}px`; if (guia.hasAttribute("data-fuera") === va.linea) fuera(guia, !va.linea); if (!va.linea) continue;
      const der = va.lado === "derecha", x = der ? q.c.right - 4 * e : q.c.left + 4 * e, y = q.c.top + (q.c.bottom - q.c.top) * .7, [orilla, linea, punto] = guia.children;
      for (const g of [orilla, linea]) g.setAttribute("d", `M${x} ${y}L${q.x + (der ? 0 : va.w)} ${q.y + va.h / 2}`); punto.setAttribute("cx", String(x)); punto.setAttribute("cy", String(y));
    }
  }
  /** Cada número, del lado de su parte y a su altura; si dos se enciman, se abren parejo. No tapa ninguna parte, ni lo que se mira, ni la interfaz: si no hay dónde, no sale. */
  function repartelos(/** @type {Paso} */ p, /** @type {number} */ e) {
    const L = numeros.filter((q) => { q.va = null; return q.c; }), izq = Math.min(...L.map((q) => q.c.left)), der = Math.max(...L.map((q) => q.c.right)), aire = 9.5 * e, junto = 6 * e, estorba = [...deLaInterfaz(), ...loQueSeMira(p)];
    for (const q of L) {
      const w = q.nodo.offsetWidth, h = q.nodo.offsetHeight, cabe = { izquierda: izq - aire - w >= 8, derecha: der + aire + w <= innerWidth - 8 }; let lado = /** @type {"izquierda" | "derecha"} */ (q.c.left + q.c.right < izq + der ? "izquierda" : "derecha");
      if (!cabe[lado]) lado = lado === "derecha" ? "izquierda" : "derecha"; if (cabe[lado]) q.va = { lado, w, h, x: lado === "derecha" ? der + aire : izq - aire - w, y: (q.c.top + q.c.bottom) / 2, linea: lado === "derecha" ? q.c.right < der - junto : q.c.left > izq + junto };
    }
    for (const lado of ["izquierda", "derecha"]) {
      const S = L.filter((q) => q.va?.lado === lado).sort((a, b) => a.va.y - b.va.y); /** @type {Array<{ y: number, h: number, L: any[] }>} */ const G = [];
      for (const q of S) { let g = { y: q.va.y, h: q.va.h, L: [q] }; for (let a = G.at(-1); a && a.y + a.h / 2 + junto > g.y - g.h / 2; a = G.at(-1)) { G.pop(); g = { y: (a.y * a.L.length + g.y * g.L.length) / (a.L.length + g.L.length), h: a.h + junto + g.h, L: [...a.L, ...g.L] }; } G.push(g); }
      for (const g of G) { let y = g.y - g.h / 2; for (const q of g.L) { q.va.y = y; y += q.va.h + junto; } }
      const pisa = (/** @type {any} */ q, /** @type {number} */ dy) => estorba.some((r) => cruza({ left: q.va.x, right: q.va.x + q.va.w, top: q.va.y + dy, bottom: q.va.y + dy + q.va.h }, r));
      const dy = Array.from({ length: 31 }, (_, k) => (k % 2 ? -1 : 1) * Math.ceil(k / 2) * 4 * e).find((d) => !S.some((q) => pisa(q, d))) || 0; for (const q of S) if (pisa(q, dy)) q.va = null; else q.va.y += dy;
    }
  }

  refleja();
  // para interfaz/pruebas/revisar-tapado.js: qué se usa, qué se mira y dónde está. El campo del ocular lo pone el kit
  U.mide = () => ({ senala: delPaso().senala, mira: [...new Set([...(delPaso().mira || []), ...(campo.hasAttribute("data-fuera") ? [] : ["campo"])])], frase: delPaso().frase, posiciones: numeros.filter((q) => q.c).map((q) => ({ es: q.es, lugar: enPantalla?.(q.es, corona?.control), numero: !q.nodo.hasAttribute("data-fuera") })), enPantalla: (/** @type {string} */ que) => (que === "campo" ? campo : lugarDe(que)), declara: !!enPantalla });
  return { nodo: U, paso, tienes, sol: ponSol, aviso: ponNota, error, logro, decide: (/** @type {Parameters<typeof decideCon>} */ ...a) => { if (viva) terminaPregunta(); decideCon(a[0], a[1], a[2]); }, lista: ponLista, muestras: abreMuestras, conocer, respuestas, resultado, pregunta, posiciones: ponPosiciones, adentro, reloj: ponReloj, ocular, contorno, senala, cerca, rotulo };
}
