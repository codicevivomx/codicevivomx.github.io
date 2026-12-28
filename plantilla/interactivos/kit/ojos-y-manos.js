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
//     muestras: () => ({ lista: [{ clave, nombre, foto }], puesta: "cebolla", elegir: (clave) => {}, foto: "campo.webp",      // la rejilla de Muestras; foto: la del renglón del menú
//       modo: "dibujo", ponModo: (modo) => {}, nombres: false, ponNombres: (si) => {}, creditos: () => {} }),                 // modo: dibujo, realista o foto. Lo que no trae su función no sale
//     cuaderno: () => {},                      // Mi cuaderno. Sin él, el botón no sale
//     calidad: T,                              // el Tlahcuilo de la pieza (elegir, eleccion). Sin él, solo se guarda la elección
//     enPantalla: (id) => "M10 20L30 40…Z",    // dónde se ve lo que el paso senala, lo que mira o la "mano": su silueta, su caja { left, top, right, bottom }, el letrero de la pantalla que lo nombra (rotulo.nodo) o, para la mano, una lista de puntos. En px de la pantalla; null si no se ve o si la vista se mueve. Se pregunta en cada cuadro: guarda lo que cueste
//     alCambiar: (clave, valor) => {},         // Ajustes, al momento: calidad, verManos, zurdo, botones, volumen, letraGrande, modoClase, menosMovimiento, altoContraste. Con el teclado, «botones» avisa solo
//   });
//   U.paso({ frase: "Lleva la laminilla a la platina", largo: "La muestra va…", n: 2, de: 8 });   // largo: solo al tocar la frase. Las rayitas son tantas como pasos; sin n, no salen
//   U.paso({ frase: "Revólver", texto: "Cambia el objetivo que queda sobre la muestra." });        // texto: siempre a la vista, en lugar de las rayitas
//   U.paso({ frase: "¡Ya se ven las células!", largo: "Cada…", n: 7, de: 8, bien: true });           // bien: un logro que se queda, con su palomita y su explicación. No se repite con U.logro
//   U.paso({ frase: "Prende la luz", donde: "Interruptor, a la derecha de la base.", senala: "interruptor", mira: ["foco"], n: 1, de: 8 });      // los nombres son los de comodidad.json. donde: siempre a la vista, junto con las rayitas. senala: el kit lo marca desde el principio, por fuera, y se quita mientras el dedo trabaja; ya hecho, va sin él. mira: lo que nada debe tapar; el campo del ocular ya cuenta
//   U.aviso("Sigue en tu mano. Llévala a la platina.");       // cinco segundos en el lugar del dónde: la instrucción no se va. Para lo que comodidad.json llama en_la_mano, todavia_no, tope y parece. U.aviso("") lo quita
//   U.error("Baja la platina antes de girar.") · U.logro("¡Ya se ven las células!")                // toman el lugar de la frase y se van solos
//   Abajo solo hay una cosa a la vez, y null la quita:
//   U.decide("Empezar", alTocar) · U.decide("Soltar", alTocar, { lista: false }) · U.lista(true) · U.decide(null)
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
//   U.contorno("M10 20L30 40…Z")               // la silueta de la parte la da la pieza; el kit le pone la orilla blanca y ámbar, por fuera
//   U.senala("Prisma (esquema)", { x, y }, { x, y })    // de qué punto sale la línea y dónde va el rótulo; nunca se sale de la pantalla
//   U.cerca("Piñón y cremallera", nodo, { x, y })       // el círculo «de cerca»: lo de adentro lo dibuja la pieza y su lugar lo pone el kit
//   const G = U.rotulo({ nombre: "Grande", oficio: { hace: "Acerca la muestra" } }, (hacia) => mover(hacia), "izquierda");  G.quitar();      // hace: 4 palabras o menos   // con «Mover con botones» salen − y +; «Soy zurdo» cambia el lado
//
// Zona de las manos: lo único que puede entrar lleva data-manos, y lo pone el kit: "rotulo", "respuestas" (al contestar no hay manos) o "cerca".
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
  flecha: `<path d="m6 9 6 6 6-6"/><path d="m6 15 6-6 6 6"/>`,      // abre y cierra: se difumina de una a otra
  despues: `<path d="M8.8 5.5 15.3 12l-6.5 6.5"/>`,
  hecho: `<path d="m6.2 12.6 3.9 3.9 7.7-8.6"/>`,
  bien: `<path d="M19.8 10.2A8 8 0 1 1 15.4 4.8M8.4 11.6l3.1 3.1L19 7"/>`,
  partes: `<path d="M5.3 4.1H12l8.3 8.2-8.3 8.3-8.2-8.4V5.6a1.5 1.5 0 0 1 1.5-1.5z"/>${pt(7.9, 8.3)}`,
  dentro: `<circle cx="12" cy="12" r="9.3" stroke-dasharray="4 3.3" stroke-dashoffset="2"/><circle cx="12" cy="12" r="4"/>${pt(12, 12)}`,
  practicas: `<path d="M9.2 6H21M9.2 12H21M9.2 18h7.4"/>${pt(4.4, 6, 1.9)}<circle cx="4.4" cy="12" r="1.7"/><circle cx="4.4" cy="18" r="1.7"/>`,
  muestras: `<rect x="2.4" y="7.2" width="19.2" height="9.6" rx="2.2"/><path d="M15.8 7.2v9.6"/>${pt(8.8, 12, 2)}`,
  prueba: `<circle cx="12" cy="12" r="9.1"/><path d="M9.3 9.7a2.8 2.8 0 1 1 4.3 2.4c-1 .6-1.6 1.1-1.6 2"/>${pt(12, 17, 1.3)}`,
};
const ic = (/** @type {string} */ n) => `<svg class="om-ic" viewBox="0 0 24 24" aria-hidden="true">${DIBUJO[n]}</svg>`;

// Quien llega con Tab no puede arrastrar: los botones salen solos, sin guardarse. null: nadie lo ha usado; false: los apagó en Ajustes
/** @type {boolean | null} */ let conTeclado = null;
/** lo que el alumno eligió en Ajustes: { verManos, zurdo, botones } */
export const manos = () => ({ verManos: ajustes.leer("verManos"), zurdo: ajustes.leer("zurdo"), botones: ajustes.leer("botones") || conTeclado === true });

const LOGRO_MS = 1600, ERROR_MS = 5000;

/** @param {string} html @returns {any} */
const crea = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const letra = (/** @type {string} */ s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");      // «pH < 7» no es una etiqueta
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

/** @typedef {{ frase: string, texto?: string, largo?: string, n?: number, de?: number, bien?: boolean, donde?: string, senala?: string | null, mira?: string[] }} Paso */
/** @typedef {string | { left: number, top: number, right: number, bottom: number } | HTMLElement} Lugar una silueta, como la escribe un <path>, una caja o un letrero; en px de la pantalla */
/** @typedef {{ x: number, y: number }} Punto */
/** @typedef {{ nombre: string, pasos: string[], n?: number, seguir: () => void, otraVez: () => void, porMiCuenta?: () => void }} Practica */
/** @typedef {{ lista: Array<{ clave: string, nombre: string, foto: string }>, puesta: string, elegir: (clave: string) => void, foto?: string, modo?: string, ponModo?: (modo: string) => void,
 *   nombres?: boolean, ponNombres?: (si: boolean) => void, creditos?: () => void }} Muestras */
/**
 * @param {{ raiz: HTMLElement, lienzo?: HTMLElement | null, nombre?: string, menu?: Record<string, (() => void) | undefined>, practica?: () => Practica, muestras?: () => Muestras,
 *   cuaderno?: () => void, calidad?: any, enPantalla?: (id: string) => any, alCambiar?: (clave: string, valor: any) => void }} op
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
    <div class="om-abajo"><div data-de="decide" data-fuera><div class="om-fichas" data-manos="respuestas"></div><button type="button" class="om-v om-decide"><i></i><span></span></button></div>
      <div data-de="conocer" class="om-conocer" role="group" aria-label="Las partes" data-fuera>${boton("", "Parte anterior", "antes")}<button type="button" class="om-v">Más</button>${boton("", "Parte siguiente", "despues")}</div>
      <div data-de="respuestas" class="om-respuestas" role="group" aria-label="Respuestas" data-manos="respuestas" data-fuera></div></div>
    <p class="om-oculto" role="status"></p></div>`);
  const velo = crea(`<div class="om-velo" data-fuera></div>`);
  raiz.append(U);
  // el velo, entre el fondo y el instrumento. Un lienzo sin posición quedaría debajo de él
  if (lienzo) { lienzo.before(velo); if (getComputedStyle(lienzo).position === "static") lienzo.style.position = "relative"; } else raiz.prepend(velo);
  const $ = (/** @type {string} */ s) => U.querySelector(s);
  const esquina = $(".om-esquina"), frase = $(".om-frase"), toca = $(".om-frase > button"), dicho = $(".om-dicho"), cuenta = toca.querySelector(".om-oculto"), rayas = $(".om-rayas"), texto = $(".om-texto"), otros = $(".om-aviso"),
    largo = $(".om-largo"), decide = $(".om-decide"), voz = U.lastElementChild, noche = $(".om-noche"), campo = $(".om-campo"), trazos = $(".om-trazos"), fichas = $(".om-fichas");
  const fuera = (/** @type {Element} */ e, /** @type {boolean} */ si) => e.toggleAttribute("data-fuera", si);
  const nace = (/** @type {Element} */ e) => { e.getBoundingClientRect(); fuera(e, false); };      // entra difuminado
  const seVa = (/** @type {Element[]} */ ...L) => { for (const e of L) fuera(e, true); setTimeout(() => { for (const e of L) e.remove(); }, 500); };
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
    return () => { cierraFrase(); h.scrollTop = 0; h.showModal(); U.dataset.hoja = cual; velos(); };
  }
  const velos = () => fuera(velo, !dicho.textContent || !!U.dataset.hoja);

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
  function pagina(dice, nodo, ya = false) {
    const esMenu = nodo === menuEn, pon = /** @type {Array<[HTMLElement, () => void]>} */ ([[titulo, () => { titulo.textContent = dice; }], [cara, () => { cara.innerHTML = ic(esMenu ? "cerrar" : "antes"); }], [cuerpo, () => { cuerpo.replaceChildren(nodo); cuerpo.closest("dialog").scrollTop = 0; }]]);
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
  function paginaMuestras() {
    const m = /** @type {() => Muestras} */ (muestras)(), p = crea(`<div class="om-muestras"><div class="om-rejilla" role="group" aria-label="Muestras">${m.lista.map((x) => `<button type="button" class="om-muestra" aria-pressed="${x.clave === m.puesta}"><img src="${x.foto}" alt=""><b>${letra(x.nombre)}</b><small>Puesta</small></button>`).join("")}</div>
      <fieldset><legend>Cómo se ve</legend>${segmentos("modo", { dibujo: "Dibujo", realista: "Realista", foto: "Foto" })}</fieldset><button type="button" class="om-creditos"><span>Créditos de las fotos</span></button></div>`), [rejilla, ver, creditos] = p.children;
    [...rejilla.children].forEach((b, k) => { b.onclick = () => { if (b.getAttribute("aria-pressed") === "true") return; difumina(rejilla, () => { for (const x of rejilla.children) x.setAttribute("aria-pressed", String(x === b)); }); m.elegir(m.lista[k].clave); }; });
    if (m.ponModo) { for (const r of ver.querySelectorAll("input")) r.checked = r.value === m.modo; ver.addEventListener("change", (/** @type {any} */ e) => m.ponModo?.(e.target.value)); } else ver.remove();
    if (m.ponNombres) { const i = crea(inter("Nombres de las partes")), c = i.querySelector("input"); c.checked = !!m.nombres; c.onchange = () => m.ponNombres?.(c.checked); creditos.before(i); }
    if (m.creditos) creditos.onclick = cierraY(m.creditos); else creditos.remove();
    return p;
  }
  function abreMenu() {
    const p = lista.querySelector("[data-de=practicas] small"), f = lista.querySelector("[data-de=muestras] img"), va = practica?.(), es = muestras?.(), cual = es?.lista.find((x) => x.clave === es.puesta);
    if (p && va) p.textContent = enQuePaso(va.n || 0, va.pasos.length);
    if (f) { f.previousElementSibling.lastElementChild.textContent = cual?.nombre || ""; const foto = es?.foto || cual?.foto; f.hidden = !foto; if (foto) f.src = foto; }
    pagina(nombre, menuEn, true); hojaMenu();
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
  addEventListener("keydown", (e) => { if (e.key !== "Tab" || conTeclado !== null || ajustes.leer("botones") || !matchMedia("(any-pointer: fine)").matches) return;      /* algunos teclados de celular mandan Tab */ conTeclado = true; refleja(); for (const f of leer) f(); alCambiar("botones", true); }, true);
  interruptor(gOtros, "botones", "Mover con botones", () => manos().botones, (x) => { conTeclado = x && null; ajustes.poner("botones", x); refleja(); });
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
  function abreFrase(/** @type {boolean} */ si) { fuera(largo, !si); toca.setAttribute("aria-expanded", String(si)); }
  function cierraFrase() { abreFrase(false); }
  /** La flecha dice que la frase se abre: solo sale si hay explicación, y va en el mismo renglón que la última palabra. @param {string} f @param {boolean} abre */
  function ponFrase(f, abre) {
    const k = abre ? f.lastIndexOf(" ") + 1 : f.length; dicho.textContent = f.slice(0, k);
    if (abre) dicho.append(crea(`<span class="om-pega">${letra(f.slice(k))}${ic("flecha")}</span>`));
  }
  toca.onclick = () => abreFrase(largo.hasAttribute("data-fuera"));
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
  function dice() {                                                                // manda el error, luego el logro y al final el paso
    const que = avisos.error ? "error" : avisos.logro ? "logro" : "paso"; let p = (que === "paso" ? null : avisos[/** @type {"error"} */ (que)]) || base;
    clearTimeout(reloj); visto = que;
    // la frase también se vacía un momento cuando se mueve la vista: solo cuenta si sigue vacía
    const conAviso = aviso && que === "paso" && !nota && !sinLugar(), falta = !conAviso || "hoja" in U.dataset ? 0 : p.frase ? (p.donde ? ERROR_MS : 0) : solo ? ERROR_MS : 1200; if (p.frase) solo = false;
    if (falta !== plazo) { clearTimeout(relojSolo); plazo = falta; if (falta) relojSolo = window.setTimeout(() => { plazo = 0; solo = falta === 1200; if (!solo) aviso = null; dice(); }, falta); }
    if (conAviso && solo) p = aviso;
    const junto = conAviso && p !== aviso && p.frase ? `${aviso.frase}. ${aviso.texto}` : "";
    if (que !== "paso") reloj = window.setTimeout(() => { avisos[/** @type {"error"} */ (que)] = null; dice(); }, que === "logro" ? LOGRO_MS : ERROR_MS);
    const { frase: f, texto: t = "", donde = "", largo: l = "", n = 0, de = 0 } = p, debajo = (que === "paso" && nota) || (junto ? "" : t || donde), cara = p.bien ? "logro" : que, clave = JSON.stringify([cara, f, t, debajo, l, n, de, junto]); if (clave === escrito) return; escrito = clave;
    cierraFrase(); voz.textContent = [f, debajo, junto].filter(Boolean).map((x) => x.replace(/\.$/, "")).join(". ");
    frase.toggleAttribute("data-vacia", !f && !debajo); if (!f && !debajo) { velo.setAttribute("data-fuera", ""); return; }
    difumina(toca, () => {
      frase.dataset.que = cara; ponFrase(f, !!l); texto.textContent = debajo; otros.textContent = junto; largo.firstElementChild.textContent = l; toca.disabled = !l;
      const van = t ? 0 : de; cuenta.textContent = de ? `. Paso ${n} de ${de}` : "";   // las rayitas no llevan número a la vista; a quien no ve, sí se le dice
      rayas.replaceChildren(...Array.from({ length: van }, (_, k) => { const i = document.createElement("i"); if (k >= n) i.dataset.es = "falta"; return i; }));
      velos();
    }, !dicho.textContent);
  }
  /** @param {Paso} p */
  function paso(p) { if (p.n !== base.n || p.frase !== base.frase) { avisos.error = null; nota = ""; } if (p.frase && p.frase !== base.frase && performance.now() - avisoDesde > ERROR_MS && !sinLugar()) aviso = null; base = p; senalaPaso(); if (!avisos.error && visto !== "logro") dice(); else if (visto === "error" && !avisos.error) dice(); }
  const cabe = (/** @type {string} */ t) => { if (t.trim().split(/\s+/).length > 10) console.warn(`Ojos y manos: «Todavía no» y «${t}» pasan de 12 palabras`); };      // las pruebas de cada pieza fallan con esto
  /** Lo que salió mal: arriba dice «Todavía no» y aquí va solo qué revisar. @param {string} revisa */
  function error(revisa) { cabe(revisa); avisos.error = { frase: "Todavía no", texto: revisa }; dice(); }
  /** @param {string} que */
  function ponNota(que) { clearTimeout(relojNota); nota = que; if (que) relojNota = window.setTimeout(ponNota, ERROR_MS, ""); dice(); }
  /** @param {string} f */
  function logro(f) { avisos.logro = { frase: f, n: base.n, de: base.de }; if (!avisos.error) dice(); }
  // el velo llega hasta donde llega lo escrito. En celular, el campo del ocular empieza después; mientras se mira no vuelve a subir, para que la imagen no brinque
  let libre = 0;
  new ResizeObserver(() => { const h = Math.round(frase.offsetTop + frase.offsetHeight); velo.style.setProperty("--om-hasta", `${h}px`); libre = campo.hasAttribute("data-fuera") ? h : Math.max(libre, h); U.style.setProperty("--om-libre", `${libre + 4}px`); sube(); }).observe(frase);

  // ------------------------------------------------------------ abajo: una sola cosa a la vez
  const ABAJO = Object.fromEntries([...$(".om-abajo").children].map((/** @type {any} */ e) => [e.dataset.de, e]));
  let abajo = "";
  const ponAbajo = (/** @type {string} */ cual) => { abajo = cual; for (const k in ABAJO) fuera(ABAJO[k], k !== cual); sube(); };
  const quitaAbajo = (/** @type {string} */ cual) => { if (abajo === cual) ponAbajo(""); };

  /** @type {((lista: boolean) => void) | null} */ let alDecidir = null;
  let esLista = true;
  /** @type {(() => void) | null} */ let alterno = null;
  senales.add(() => alterno?.());
  const ponLista = (/** @type {boolean} */ s) => { esLista = s; decide.classList.toggle("principal", s); };      // .principal: el único azul
  decide.onclick = () => alDecidir?.(esLista);
  /** Sin texto se va. «Soltar» en el camino: { lista: false }, de vidrio; al llegar, U.lista(true) lo pone azul. Siempre se puede tocar.
   * alterno: hace el paso por el alumno. Va de vidrio y solo existe con «Mover con botones»: sale y se va solo al prenderlo o apagarlo.
   * @param {string | null} pide @param {(lista: boolean) => void} [fn] @param {{ lista?: boolean, alterno?: boolean }} [o] */
  function decideCon(pide, fn, { lista: s = true, alterno: a = false } = {}, arriba = "") {
    const dice = a && U.dataset.botones !== "si" ? null : pide; alterno = a ? () => decideCon(pide, fn, { alterno: true }) : null; if (a) s = false;
    alDecidir = dice && fn ? fn : null; if (!dice) { quitaAbajo("decide"); return; }             // al irse conserva su palabra y su color mientras se difumina
    const e = decide.lastElementChild, seVe = +getComputedStyle(ABAJO.decide).opacity > 0, pon = () => { fichas.innerHTML = arriba; };      // lo que todavía se ve cambia difuminando
    if (seVe) cambia(e, dice); else e.textContent = dice;
    if (seVe && (arriba || fichas.firstChild)) difumina(fichas, pon); else pon();
    ponLista(s); ponAbajo("decide");
  }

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
    const g = ABAJO.respuestas, aire = parseFloat(getComputedStyle(g).rowGap) * 2.4;
    if (abajo === "respuestas" && !g.hasAttribute("data-fila")) frase.style.setProperty("--om-top", `${Math.round(g.getBoundingClientRect().top - U.getBoundingClientRect().top - aire - frase.offsetHeight / 2)}px`); else frase.style.removeProperty("--om-top");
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
    fuera(noche, !nodo); fuera(campo, !nodo); if (aviso) { avisoDesde = performance.now(); dice(); }
    if (!espera.has(toca)) difumina(toca, () => {});                               // la frase pasa de tinta a blanco cuando no se ve
    clearTimeout(anochece); anochece = window.setTimeout(() => { if (nodo) U.dataset.tema = "oscuro"; else delete U.dataset.tema; largo.toggleAttribute("data-manos", !!nodo);      /* en celular va debajo del campo; el dedo la atraviesa */ }, 165);
  }

  // ------------------------------------------------------------ señalar una parte: contorno, rótulo con su línea y círculo «de cerca». Todo en px de la pantalla
  const traza = (/** @type {string} */ html) => { const g = crea(`<svg><g data-fuera>${html}</g></svg>`).firstElementChild; trazos.append(g); return g; };
  /** @param {string} d la silueta, como la escribe un <path> */
  function contorno(d) {
    const c = `${id}-c${++serie}`, g = traza(`<clipPath id="${c}"><path clip-rule="evenodd"/></clipPath><g clip-path="url(#${c})"><path class="om-orilla-blanca"/><path class="om-orilla-ambar"/></g>`), [hueco, ...orillas] = g.querySelectorAll("path");
    const mueve = (/** @type {string} */ s) => { for (const p of orillas) p.setAttribute("d", s); hueco.setAttribute("d", `M-9999-9999H9999V9999H-9999Z${s}`); };      // el recorte deja las orillas solo por fuera: la parte no se tapa
    mueve(d); nace(g); return { nodo: g, mueve, quitar: () => seVa(g) };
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

  // ------------------------------------------------------------ la señal del paso: su control, marcado por fuera desde el principio
  const REGRESA_MS = 600;
  /** @type {any} */ let marca = null; let deQuien = "", marcada = "", desde = 0;
  const siluetaDe = (/** @type {Lugar | null | undefined} */ r) => {
    if (!r) return ""; if (typeof r === "string") return r; const a = 4, redondo = r instanceof Element ? parseFloat(getComputedStyle(r).borderTopLeftRadius) + a : 10; if (r instanceof Element) r = r.getBoundingClientRect(); const x = r.left - a, y = r.top - a, w = r.right - r.left + 2 * a, h = r.bottom - r.top + 2 * a, q = Math.min(redondo, w / 2, h / 2), e = (/** @type {number} */ i, /** @type {number} */ j) => `a${q} ${q} 0 0 1 ${i * q} ${j * q}`;
    return `M${x + q} ${y}h${w - 2 * q}${e(1, 1)}v${h - 2 * q}${e(-1, 1)}h${2 * q - w}${e(-1, -1)}v${2 * q - h}${e(1, -1)}Z`;
  };
  function sigueSenal() {
    const cual = base.senala || "", d = cual && performance.now() >= desde ? siluetaDe(enPantalla?.(cual)) : "";
    if (marca && (!d || cual !== deQuien)) { marca.quitar(); marca = null; } deQuien = cual;
    if (d && !marca) { marca = contorno(d); marca.nodo.dataset.senal = cual; } else if (d && d !== marcada) marca.mueve(d); marcada = d;
    if (cual) requestAnimationFrame(sigueSenal); else sigue = false;
  }
  let sigue = false;
  function senalaPaso() { if (sigue || !base.senala) return; if (!enPantalla) { console.warn(`Ojos y manos: el paso señala «${base.senala}» y falta enPantalla para señalarlo`); return; } sigue = true; sigueSenal(); }
  // mientras el dedo trabaja no hay nada que señalar; si se suelta sin terminar, regresa. Los botones de la interfaz no cuentan, salvo los del letrero que se señala
  addEventListener("pointerdown", (e) => { const t = /** @type {Node} */ (e.target), s = base.senala && enPantalla?.(base.senala); if (!U.contains(t) || (s instanceof Element && s.contains(t))) desde = Infinity; }, true);
  for (const s of ["pointerup", "pointercancel"]) addEventListener(s, () => { if (desde === Infinity) desde = performance.now() + REGRESA_MS; }, true);

  // ------------------------------------------------------------ rótulos de los controles: su nombre y qué hacen
  /** @param {string | { nombre: string, oficio?: { hace?: string } }} que lo que declara la pieza en `controles` @param {(hacia: 1 | -1) => void} alMover @param {"izquierda" | "derecha"} lado el de quien usa la derecha */
  function rotulo(que, alMover, lado) {
    const { nombre: dice, oficio } = typeof que === "string" ? { nombre: que, oficio: undefined } : que, hace = oficio?.hace || "";
    const r = crea(`<div class="om-v om-rotulo" data-manos="rotulo" data-lado="${lado}" data-fuera role="group"><b>${letra(dice)}</b>${hace && `<small>${letra(hace)}</small>`}<div role="group"></div></div>`); r.setAttribute("aria-label", hace ? `${dice}: ${hace}` : dice);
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
    campo.after(r); nace(r);
    return { nodo: r, quitar() { clearTimeout(t); seVa(r); } };
  }

  refleja();
  // para interfaz/pruebas/revisar-tapado.js: qué se usa, qué se mira y dónde está. El campo del ocular lo pone el kit
  U.mide = () => ({ senala: base.senala, mira: [...new Set([...(base.mira || []), ...(campo.hasAttribute("data-fuera") ? [] : ["campo"])])], frase: base.frase, enPantalla: (/** @type {string} */ que) => (que === "campo" ? campo : enPantalla?.(que)), declara: !!enPantalla });
  return { nodo: U, paso, aviso: ponNota, error, logro, decide: decideCon, lista: ponLista, conocer, respuestas, resultado, adentro, reloj: ponReloj, ocular, contorno, senala, cerca, rotulo };
}
