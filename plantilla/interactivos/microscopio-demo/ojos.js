// Microscopio · los ojos y las manos del personaje (27 dic, secuencia aprobada por Gato): ocho cuadros, de llegar a la mesa a guardar lo que se ve.
// Arriba se lee, en medio trabajan las manos, abajo se decide. La cámara y «de cerca» son del kit (kit/camara.js, crearOjos); las manos,
// también (kit/pieza/mano-personaje.js, crearDosManos). Aquí: los cuadros, qué mano toca cada parte y cuándo se da por hecho cada paso.
// demo.js manda en el estado (E) y presta lo suyo en `X`. La frase, los botones, el menú y Ajustes son de F (kit/ojos-y-manos.js); lo que abren, de interfaz.js.
import * as THREE from "three";
import { crearOjos } from "../kit/camara.js";
import { crearManos, registrarMano } from "../kit/manos.js";
import { crearDosManos, MANO_PERSONAJE } from "../kit/pieza/mano-personaje.js";
import { manoVisible, movimientoReducido } from "../kit/ajustes.js";
import { ojosYManos, manos as misManos } from "../kit/ojos-y-manos.js";
import { crearHojas } from "./interfaz.js";
import { crearFino } from "../kit/maitl-fino.js";
import { crearBusca } from "./busca.js";
import { leeMeta, crearRitmo, leePaso, leeTope, RITMO } from "../kit/frases.js";
import { crearOficios } from "../kit/oficio-mano.js";
import COMODIDAD from "./comodidad.json" with { type: "json" };      // pasos, controles, segunda parte y avisos: lo que se lee, se señala y toma cada mano

/** Metros desde el centro del microscopio; el alumno está en +z. Todas a 46°. `corre`: imagen recorrida, en partes de la pantalla */
export const CUADROS = {
  llegas: { p: [0, 0.43, 0.53], t: [0, 0.165, 0.02] },      // 31 dic: más cerca, el microscopio llena la vista (antes 0.66 y se veía chico)
  limpia: { p: [0, 0.56, 0.74], t: [0, 0.13, 0.06] },      // con la lente sucia, por mi cuenta: el librito del papel, completo y arriba del botón. Con 0.5 y 0.68 asomaba 20 px y el toque se lo llevaba «Mirar por el ocular» (1 ene)
  luz: { p: [0.335, 0.355, 0.505], t: [0.028, 0.165, 0] },
  laminilla: { p: [0.141, 0.421, 0.578], t: [0.067, 0.163, 0.05] },      // la caja, completa, y el ocular sin tocar la frase a 360
  pones: { p: [0, 0.25, 0.36], t: [0, 0.12, 0], corre: [0.08, 0] },
  objetivo: { p: [-0.15, 0.31, 0.52], t: [0.012, 0.172, 0] },
  platina: { p: [-0.42, 0.20, 0.36], t: [0.018, 0.186, 0.016], corre: [0.12, 0] },      // para zurdos, en espejo: se mira del lado de la mano que gira
  asomas: { p: [0, 0.429, 0.210], t: [0, 0.326, 0.102] },
  pega: { p: [0, 0.3654, 0.1435], t: [0, 0.3258, 0.1022], corre: [0, -0.154] },
  enfocas: { p: [0, 0.481, 0.346], t: [0, 0.08, -0.03], corre: [0, 0.2] },
};
const espejo = (/** @type {{ p: number[], t: number[] }} */ c) => ({ p: [-c.p[0], c.p[1], c.p[2]], t: [-c.t[0], c.t[1], c.t[2]], corre: [-0.09, 0] });      // y se recorre: de ese lado está la perilla del carro, y la mano quedaba en la orilla
const LOGRO_MS = 1500, MANO_TRAS_MS = 200, ALZA_PX = 72;
// el tornillo grande deja la platina aquí (metros del foco): cerca, pero todavía borroso, para que el chico tenga algo que hacer
// (la regla es de Maitl, kit/maitl-fino.js): donde hace alto, el foco queda a media carrera del chico, y el chico llega hasta abajo
export const FINO = crearFino({ recorre: 0.0003, llega: -0.0003, acepta: 0.00015 }), NITIDO = 0.25;
const OSCURO = 0.3;      // OSCURO: con menos claridad que esta (luz y diafragma juntos), no se distingue nada; es la misma de guia()
// lo de las manos se elige en Ajustes y se guarda en el aparato. En las pruebas, ?zurdo=1, ?botones=1 y ?manos=0 mandan mientras no se toque en Ajustes
const Q = new URLSearchParams(location.search), enlace = (/** @type {string} */ c) => (Q.has(c) ? Q.get(c) !== "0" : null), tocado = new Set();
const lee = (/** @type {"zurdo" | "botones" | "verManos"} */ k, /** @type {string} */ c) => (tocado.has(k) ? null : enlace(c)) ?? misManos()[k];
export const zurdo = () => lee("zurdo", "zurdo"), conBotones = () => lee("botones", "botones");
const hayManos = () => manoVisible() && lee("verManos", "manos");
// lo que la pieza avisa por su cuenta, en 10 palabras o menos: F le pone «Todavía no». Lo que no está aquí, no se dice
const ERRORES = /** @type {[RegExp, string][]} */ ([
  [/ya traes algo|deja en su lugar/i, COMODIDAD.avisos.mano_ocupada.dice],
  [/tuvo que bajar/i, COMODIDAD.avisos.baja_sola.dice], [/alto/i, COMODIDAD.avisos.choque.dice], [/por las orillas/i, "Toma la laminilla por una orilla."], [/prende la luz/i, COMODIDAD.avisos.oscuro.dice],
  [/primero pon una laminilla/i, "Primero pon una laminilla en la platina."], [/necesita una gota/i, "El de 100× necesita una gota de aceite."], [/no cabe el gotero/i, "Con el de 100× no cabe el gotero. Gíralo."], [/se mancha/i, "Con aceite solo se usa el de 100×."], [/primero abre la pinza/i, COMODIDAD.avisos.pinza_cerrada.dice] ]);

const CSS = `
#ojos-aro { position: fixed; left: 0; top: 0; z-index: 6; pointer-events: none; width: 64px; height: 64px; margin: -32px 0 0 -32px; border-radius: 50%; border: 4px solid #fff; box-shadow: 0 0 0 2px #10213f, inset 0 0 0 2px #10213f; opacity: 0; transition: opacity .18s ease-out; }
#ojos-aro[data-ver] { opacity: 1; }
#ojos-orilla { position: fixed; inset: 0; z-index: 5; pointer-events: none; opacity: 0; background: radial-gradient(ellipse 78% 62% at var(--ox, 50%) var(--oy, 50%), transparent 30%, rgb(6 12 26 / .82) 100%); }
#ojos-brillo { position: fixed; left: 0; top: 0; z-index: 5; pointer-events: none; border-radius: 50%; opacity: 0; background: radial-gradient(circle, #fff 0 24%, #f3f8fd 36%, rgb(226 238 250 / .5) 41%, rgb(226 238 250 / .16) 55%, transparent 70%); }
/* al acercar el ojo no hay nada que tocar: los botones se van y vuelven ya de noche */
.om :is(.om-esquina, .om-lado) { transition: opacity .2s, visibility .2s; } .om[data-asoma] :is(.om-esquina, .om-lado) { opacity: 0; visibility: hidden; }
/* de cerca, el tubo queda junto a la frase: va en renglones cortos, como en el cuadro 4 de Diseño */
@media (max-width: 899.9px) { .om[data-cerca] .om-titulo { max-width: 5.4em; } } @media (max-width: 399.9px) { .om[data-cerca] .om-rayas { width: calc(74px * var(--e)); } }      /* de cerca, el cabezal llega hasta ahí: las rayitas caben antes de él */
/* la mesa a pantalla completa, con la interfaz única encima: la de antes se guarda */
html.con-ojos :is(.barra, .vistas, .mini, #pista, .acciones, .maitl-flecha, .maitl-altura, #flecha-n, #flecha, #aviso, #pasos, .zona-conocer, .etiqueta, .etiqueta-linea, #ocular, .sonido-btn) { display: none !important; }
html.con-ojos #escena[hidden] { display: block !important; } html.con-ojos .escena::after { display: none; }
#mesa { display: none; } html.con-ojos #mesa { display: block; position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
html.con-ojos #lienzo { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; }
#lienzo { transition: opacity .45s ease-out; } html.ojos-espera :is(#lienzo, .om) { opacity: 0; }
/* el campo de la pieza, adentro del de F: ahí manda su tamaño */
.om-campo > .campo { position: relative !important; width: 100% !important; height: 100% !important; max-width: none !important; margin: 0 !important; border: 0; border-radius: 50%; box-shadow: none; pointer-events: none; }
/* la imagen se mueve con el dedo siempre, también en la práctica (28 dic) */
.om .om-campo:not([data-fuera]) > .campo canvas { pointer-events: auto; touch-action: none; }
/* con los ojos cerca de una parte, el instrumento llega hasta arriba: el velo pasa delante de él para que la ficha se lea */
.om::before { content: ""; position: absolute; inset: 0 0 auto; height: 218px; pointer-events: none; opacity: 0; transition: opacity .5s; --c: var(--tema-velo, #eef3f9); background: linear-gradient(var(--c) 62%, color-mix(in srgb, var(--c) 82%, #0000) 74%, color-mix(in srgb, var(--c) 34%, #0000) 88%, #0000); } .om[data-junto]::before { opacity: .96; } @media (max-width: 899.9px) { .om[data-cerca]::before { height: 170px; opacity: .94; } }      /* al soltar la laminilla, el tubo quedaba detrás de lo que se lee (G, 28 dic) */
.om-rotulo[data-arriba] { margin-bottom: 92px; }
.micro-hoja { padding: 0 var(--om-orilla) 24px; font-weight: 500; line-height: 1.45; } .micro-hoja p { margin: 0 0 12px; } .micro-hoja b { font-weight: 700; } .micro-hoja a { color: inherit; pointer-events: auto; }
@media (prefers-reduced-motion: reduce) { #ojos-aro { transition: none; } }
`;

/** @param {Record<string, any>} X lo que presta demo.js */
export function crearPractica(X) {
  const { E, camara, controles, lienzo, escena, partes, $ } = X, v = new THREE.Vector3(), w = new THREE.Vector3(), q = new THREE.Quaternion();
  registrarMano("personaje", MANO_PERSONAJE);
  if (!document.getElementById("ojos-css")) { const s = document.createElement("style"); s.id = "ojos-css"; s.textContent = CSS; document.head.append(s); }
  const aro = document.createElement("span"); aro.id = "ojos-aro"; const orilla = document.createElement("div"), brillo = document.createElement("div"); orilla.id = "ojos-orilla"; brillo.id = "ojos-brillo"; for (const x of [aro, orilla, brillo]) { x.setAttribute("aria-hidden", "true"); $("app").append(x); }

  let sucia = false;      // por mi cuenta y con la lente sucia: hace falta el papel. No cambia mientras se lleva algo
  const laminillaEn = () => partes.micro_laminilla.getWorldPosition(new THREE.Vector3());
  const O = crearOjos({ camara, controles, lienzo, cuadros: { ...CUADROS, platina: () => { const c = zurdo() ? espejo(CUADROS.platina) : CUADROS.platina; return innerWidth < 400 ? { ...c, corre: [Math.sign(c.corre[0]) * 0.05, 0.02] } : c; },      // en celular angosto, el botón de Ajustes tocaba el ocular
      pega: () => { const r = lienzo.getBoundingClientRect(), c = /** @type {HTMLElement} */ (document.querySelector(".om-campo")), d = c.offsetWidth, z = 0.011 * r.height / (2 * Math.tan(camara.fov * Math.PI / 360)) / (d / 2), n = [0, 0.6916, 0.7224]; return { p: [0, 0.3258 + n[1] * z, 0.1022 + n[2] * z], t: [0, 0.3258, 0.1022], corre: [0, (c.offsetTop + d / 2) / r.height - 0.5] }; },
      enfocas: () => (innerWidth >= 900 ? { ...CUADROS.enfocas, corre: [0, 0.3] } : CUADROS.enfocas),      // en PC el campo tapaba el objetivo y media laminilla
      llegas: () => (sucia ? CUADROS.limpia : CUADROS.llegas), mesa: () => X.poseMesa() }, dePie: "llegas", ocupado: () => X.dedoEnObjeto(), reducido: movimientoReducido, cambio: X.cambio, mueve: X.mueve, proyecta: X.proyectar, regresaA: () => (P.modo === "pasos" ? PASOS[P.paso].cuadro : "llegas"),
    // cada cosa que se lleva: a dónde, desde dónde se mira y a qué distancia. Lo demás lo hace el kit
    cerca: {
      laminilla: [{ id: "platina", seVe: () => yaEncima(), punto: CUADROS.pones.t, lugar: () => X.frentePlatina(), direccion: [0, 0.13, 0.36], distancia: Math.hypot(0.13, 0.36), corre: CUADROS.pones.corre, entra: 0.095, sale: 0.125, hecho: () => E.laminilla && !X.asentando() }],      // a la caja no se acerca: la platina quedaba detrás de la frase (F, 28 dic)
      gotero: [{ id: "gota", punto: () => laminillaEn().add(w.set(0, 0.02, 0)), direccion: [0.2, 0.5, 1], distancia: 0.21, hecho: () => E.aceite }],
      papel: [{ id: "ocular", punto: () => partes.micro_ocular.getWorldPosition(new THREE.Vector3()).add(w.set(0, 0.02, 0)), lugar: () => [0, 0.3258, 0.1022], direccion: [0.75, 0.35, 0.8], distancia: 0.24, hecho: () => !E.mancha && !E.polvo }],
    } });
  const D = crearDosManos({ escena, lienzo, camara: () => camara, cargador: X.cargador, crearManos, calidad: X.calidad(), zurdo, reducido: movimientoReducido, piso: -0.0035 });

  // ---- los pasos. «largo»: la explicación, de 25 palabras o menos, solo al tocar la frase
  // modo: «pasos» (los ocho cuadros), «libre» (por mi cuenta), «partes» (Conocer) o «prueba». Los dos últimos los lleva interfaz.js
  const P = { activa: false, modo: "pasos", paso: 0, desde: 0, hechoDesde: 0, demo: 0, guardada: false, micro: 0, cierre: false, faltaDesde: 0, otra: false, vista: 0, explora: false };      // otra: ya guardó lo de 40×. vista: desde cuándo se ve nítida; se lee qué es y luego se invita a recorrer
  // explorar siempre (Gato, 31 dic): en un paso se mueve cualquier cosa. Si no es lo del paso, la guía espera (ni avanza ni regresa sola) hasta tocar «Seguir con la práctica»
  const guia = () => P.modo === "pasos" && !P.explora, suelto = () => P.modo === "libre" || P.explora;
  /** los pasos, como salen en Prácticas. Las rayitas son estas mismas: llegar no cuenta, y la última se llena hasta que se ve nítida. `n` de cada paso: en cuál va */
  const LISTA = ["Prende la luz", "Toma la laminilla", "Ponla en la luz", "Elige el objetivo de 4×", "Sube la platina", "Asómate al ocular", "Enfoca con el tornillo chico"];
  const DATO = /** @type {Record<string, any>} */ (Object.fromEntries(COMODIDAD.pasos.map((p) => [p.id, p]))), CTRL = /** @type {Record<string, any>} */ (COMODIDAD.controles), DOS = COMODIDAD.segunda, DICE = COMODIDAD.avisos, OTRA = /** @type {Record<string, any>} */ (COMODIDAD.por_muestra), LETRERO = COMODIDAD.letreros, ENF = 5, LEE_MS = 4500;      // ENF: el paso de enfocar; los que siguen son la segunda parte, opcional
  const enLaLuz = () => X.enSuLugar() || X.asentando() || E.laminilla, cebolla = () => X.muestraElegida() === "cebolla";
  // `decide`: el botón de abajo, [texto, qué hace, si va de vidrio]. `boton`: el que sale además con «Mover con botones»
  // lo que se lee, lo que se señala y el botón azul salen de comodidad.json: `es` dice cuál de sus pasos toca ahora
  const PASOS = /** @type {any[]} */ ([
    { id: "llegas", n: 0, cuadro: "llegas", decide: () => [DATO.llegas.boton.dice, () => siguiente()] },
    { id: "luz", n: 1, cuadro: "luz", hecho: () => E.luz, espera: 700, boton: () => [DATO.luz.alternativo, () => X.luz(true)], pista: "interruptor" },
    { id: "laminilla", n: () => (enLaLuz() ? 3 : 2), cuadro: "laminilla", es: () => (enLaLuz() ? "laminilla_suelta" : X.lleva() === "laminilla" ? "laminilla_lleva" : "laminilla"), hecho: () => E.laminilla && !X.asentando(), espera: LOGRO_MS - 100,
      boton: () => (E.laminilla || X.asentando() || X.regresa() ? null : [DATO.laminilla.alternativo, () => X.llevarSola()]), pista: "laminilla", hacia: () => "izquierda" },
    { id: "objetivo", n: 4, cuadro: "objetivo", hecho: () => X.objetivo() === 0 && !X.girando(), espera: 600, boton: () => [DATO.objetivo.alternativo, () => X.siguienteObjetivo()], pista: "revolver", hacia: () => X.haciaObjetivo(0) },
    { id: "platina", n: () => (cercaDelFoco() ? 6 : 5), cuadro: "platina", es: () => (cercaDelFoco() ? "platina_cerca" : E.platina > FINO.arriba ? "platina_baja" : "platina"),
      decide: () => (listaPlatina() ? [DATO.platina_cerca.boton.dice, () => { X.abrirOcular(); }] : null), pista: "macro", hacia: () => (E.platina > FINO.arriba ? "abajo" : "arriba") },
    { id: "enfocar", n: () => (P.guardada || nitida() ? 7 : 6), va: 7, cuadro: "enfocas", ocular: true, es: () => (P.guardada ? "guardado" : !nitida() ? conQue("enfocar") : P.vista >= 0 ? "enfocar_nitida" : !BUSCA.hay() ? "recorre" : BUSCA.halla() ? "encontrada" : "busca"),
      decide: () => (P.guardada ? [DATO.guardado.boton.dice, salirDelOcular] : nitida() && P.vista < 0 ? [DATO.recorre.boton.dice, guardar, !BUSCA.hecha(), false, BUSCA.pregunta() && !BUSCA.contestada() ? { dice: COMODIDAD.preguntas.boton, hace: responde } : undefined] : null), get pista() { return nitida() ? "" : "micro"; } },      // ya nítida, el gesto que toca no es enfocar
    // la segunda parte (Gato, 28 dic): opcional, a 10× y a 40×. Se entra desde el cierre; quien no entra ya terminó
    { id: "segunda", n: 0, cuadro: "objetivo", decide: () => [DATO.segunda.boton.dice, () => irAPaso(SEGUNDA + 1)] },
    { id: "objetivo_10", n: 1, cuadro: "objetivo", es: () => (enLente(1) ? "objetivo_10_listo" : "objetivo_10"), decide: () => (enLente(1) ? [DATO.objetivo_10_listo.boton.dice, () => mira(SEGUNDA + 2)] : null), boton: () => [DATO.objetivo_10.alternativo, () => X.siguienteObjetivo()], pista: "revolver", hacia: () => X.haciaObjetivo(1) },
    { id: "enfocar_10", n: () => (nitida() ? 3 : 2), cuadro: "enfocas", ocular: true, es: () => (nitida() ? "centra" : conQue("enfocar_10")), decide: () => (nitida() ? [DATO.centra.boton.dice, () => masDeCerca(SEGUNDA + 3)] : null), pista: "micro" },
    { id: "objetivo_40", n: 4, cuadro: "objetivo", es: () => (enLente(2) ? "objetivo_40_listo" : "objetivo_40"), decide: () => (enLente(2) ? [DATO.objetivo_40_listo.boton.dice, () => mira(SEGUNDA + 4)] : null), boton: () => [DATO.objetivo_40.alternativo, () => X.siguienteObjetivo()], pista: "revolver", hacia: () => X.haciaObjetivo(2) },
    { id: "enfocar_40", n: 5, cuadro: "enfocas", ocular: true, es: () => (P.otra ? "guardado_40" : nitida() ? "nucleo" : conQue("enfocar_40")), decide: () => (P.otra ? [DATO.guardado_40.boton.dice, salirDelOcular] : nitida() ? [DATO.nucleo.boton.dice, guardar] : null), pista: "micro" },
  ]);
  // la meta de «Recorre» (Gato, 1 ene): buscar una burbuja de aire. Se guarda cuando sea; el botón se pone azul al encontrarla
  const BUSCA = crearBusca({ encontrar: COMODIDAD.encontrar, muestra: X.muestraElegida, campo: X.campoDe, carro: () => [E.carroX * 1e6, E.carroY * 1e6] });
  /** la respuesta se abre en el lugar de las explicaciones, debajo del campo: nada tapa la imagen. Tocar la pregunta hace lo mismo */
  const responde = () => { BUSCA.contesta(); const b = /** @type {HTMLElement | null} */ (U.nodo.querySelector(".om-frase button")); if (b?.getAttribute("aria-expanded") !== "true") b?.click(); };
  for (const p of PASOS) p.texto = () => toca().accion;      // lo leen las pruebas
  const SEGUNDA = ENF + 1, enLente = (/** @type {number} */ k) => X.objetivo() === k && !X.girando(), conQue = (/** @type {string} */ id) => (alcanza() && !acerca() ? id : X.objetivo() < 2 ? "enfocar_lejos" : "enfocar_lejos_40");      // si el chico no alcanza, la frase de E dice con qué se arregla
  function mira(/** @type {number} */ k) { irAPaso(k); X.abrirOcular(); }
  /** lo del paso, con lo que cambia si la muestra no es la cebolla */
  const dato = (/** @type {string} */ id) => { const m = X.muestraElegida(), o = OTRA[id]; return !o || m === "cebolla" ? DATO[id] : { ...DATO[id], ...o.otras, ...o[m] }; };
  const haySegunda = () => DOS.muestras.includes(X.muestraElegida()) && !P.otra, enSegunda = () => P.modo === "pasos" && P.paso > ENF;
  /** el paso de comodidad.json que toca ahora, ya leído: { id, tipo, accion, donde, para, senala, mira } */
  function toca() { const p = pasoDe(), id = p.es?.() || p.id, d = dato(id), t = leePaso(d, { zurdo: zurdo(), hacia: d.accion_hacia ? (E.platina < FINO.alto ? "arriba" : "abajo") : "" }); return { id, tipo: d.tipo, senala: d.senala, mira: d.mira || [], ...t }; }
  /** del ocular a la mesa, a cambiar de lente */
  async function masDeCerca(/** @type {number} */ k) { P.micro = 0; if (E.modo === "ocular") await X.cerrarOcular(); irAPaso(k); }
  // «cerca» se mide solo con el grande: así, esté donde esté el chico, siempre le alcanza para enfocar (28 dic; antes el paso podía quedar sin salida)
  // y si aun así no alcanza, con 4× y 10× el grande toma el lugar del chico sin salir del ocular; con 40× y 100× el grande rompe el vidrio: se regresa al 4× (Gato, 28 dic)
  let acercando = false; const acerca = () => { if (!X.dedoAbajo()) acercando = E.modo === "ocular" && X.objetivo() < 2 && !alcanza(); return acercando; };
  const cercaDelFoco = () => X.objetivo() === 0 && FINO.cerca(E.platina), alcanza = () => FINO.alcanza(E.platina - X.corre(), X.justo()), listaPlatina = () => cercaDelFoco() && !X.dedoEnObjeto();
  let yaNitida = false; const nitida = () => yaNitida && !aOscuras(), aOscuras = () => E.modo === "ocular" && X.claridad() < OSCURO && !P.guardada;      // enfocada pero sin luz no cuenta como vista
  /** lo que usa cada paso, con todos sus momentos. La pinza y la perilla de la luz van junto con lo que se pide: no cuentan como otra cosa */
  const USA = /** @type {Record<string, Set<string>>} */ ({}), delPaso = (/** @type {string} */ c) => (USA[pasoDe().id] ||= new Set([...COMODIDAD.pasos.filter((x) => x.de === pasoDe().id).flatMap((x) => x.usa || []), ...({ laminilla: ["pinza", "huella"], luz: ["intensidad"] }[pasoDe().id] || [])])).has(c);
  /** se movió un control o se tomó algo: si no es lo del paso, se está explorando */
  function toco(/** @type {string} */ c) {
    if (!P.activa || !guia() || !P.paso || E.modo !== "normal" || delPaso(c)) return;
    if (c === "micro" && pasoDe().id === "platina") { U.aviso(DICE.es_el_chico.dice); return; }      // está en el centro del grande y se toca sin querer: se mueve, y se dice cuál sigue
    P.explora = true; P.demo = P.hechoDesde = P.faltaDesde = 0; pintar(); X.cambio();
  }
  /** a lo primero que falte. Con aceite en la laminilla el de 40× ya no enfoca: regresa a su caja, donde se limpia, y se vuelve a tomar */
  async function seguirPractica() {
    if (!P.explora) return; if (E.modo === "ocular") await X.cerrarOcular();
    if (E.aceite) { X.guardaLaminilla(); irAPaso(2); await X.animar(1200, () => {}); if (P.paso === 2) U.aviso("Con aceite solo se usa el de 100×."); return; }
    if (enSegunda()) irAPaso(pasoDe().ocular ? P.paso - 1 : P.paso); else siguiente(0);
  }
  let quiereMirar = 0; const porLlegar = () => !!X.regresa() || X.asentando() || O.viajando();
  /** tocar el ocular: lo mismo que su botón, en cualquier momento */
  function mirar() {
    if (!P.activa || E.modo !== "normal" || enDentro() || P.modo === "partes" || P.modo === "prueba" || X.lleva()) return;
    if (porLlegar()) { quiereMirar ||= performance.now(); X.cambio(); return; }      // el toque no se pierde: entra en cuanto la vista llega (Gato, 1 ene)
    quiereMirar = 0;
    if (!E.luz) { aviso("prende la luz"); return; } if (!E.laminilla) { aviso("primero pon una laminilla"); return; }
    const d = guia() ? pasoDe().decide?.() : null; if (d && d[0] === DATO.platina_cerca.boton.dice) { d[1](); return; }
    if (P.modo === "pasos") P.explora = true; X.abrirOcular();
  }
  // la caja de laminillas (Gato, 1 ene): tocarla abre la lista de Muestras de siempre. Al elegir, la laminilla queda señalada en la caja hasta que se toma
  const CAJA = "micro_caja_laminillas", VER_OTRA = DATO.cierre.otro.dice; let yaAbrio = false, elegida = false, conTecla = false;
  const puedeCaja = () => P.activa && E.modo === "normal" && !enDentro() && P.modo !== "partes" && P.modo !== "prueba";
  function abreCaja(/** @type {any} */ ev = null) {
    if (!puedeCaja() || hoja) return; yaAbrio = true; U.muestras(); X.cambio(); if (!ev) return;
    // el mismo toque manda después su «click», que caería en la hoja recién abierta: ese no cuenta
    const t = performance.now(), come = (/** @type {MouseEvent} */ e) => { if (performance.now() - t < 500 && Math.hypot(e.clientX - ev.clientX, e.clientY - ev.clientY) < 12) { e.stopPropagation(); e.preventDefault(); } }; addEventListener("click", come, true); setTimeout(() => removeEventListener("click", come, true), 500);
  }
  // cada cosa de la mesa dice qué es y para qué sirve (Gato, 1 ene: el papel para lentes parecía un pañuelo): la primera vez que se toca o se toma y, después, al tocarla sin arrastrar.
  // En la práctica guiada sale siempre que se toca o se toma, sin avanzar ni sacar del paso; al soltarla o quitarse, regresa la frase del paso (Gato, 2 ene)
  const QUE_ES = /** @type {Record<string, any>} */ (COMODIDAD.objetos), DE_MANO = /** @type {Record<string, string>} */ ({ papel: "papel", gotero: "frasco" }), NOMBRE_MS = 6000, MINIMO_MS = 2000, yaDichos = new Set();
  let nombre = /** @type {{ id: string, de: number, hasta: number } | null} */ (null), dedoEn = /** @type {{ id: string, x: number, y: number, de: number } | null} */ (null), tenia = "", conPolvo = false;
  const enLaMesa = () => P.activa && (P.modo === "libre" || P.modo === "pasos") && E.modo === "normal" && !enDentro();
  function nombra(/** @type {string} */ id, otraVez = false) {
    if (!QUE_ES[id] || !enLaMesa() || (P.cierre && id === "caja") || (!otraVez && !guia() && yaDichos.has(id))) return;
    yaDichos.add(id); nombre = { id, de: performance.now(), hasta: performance.now() + NOMBRE_MS }; U.aviso(""); X.cambio(); setTimeout(() => X.cambio(), NOMBRE_MS + 50);
  }
  /** lo llama la página antes que nadie: la cámara y Maitl detienen el toque para repartirlo. Aquí solo se escucha */
  function oye(/** @type {PointerEvent} */ ev) {
    if (ev.type === "pointermove") { if (dedoEn?.de === ev.pointerId && Math.hypot(ev.clientX - dedoEn.x, ev.clientY - dedoEn.y) > 8) dedoEn = null; return; }
    if (ev.type !== "pointerdown") { const d = dedoEn; dedoEn = null; if (ev.type === "pointerup" && d?.de === ev.pointerId) nombra(d.id, true); return; }
    dedoEn = null; if (ev.target !== lienzo || !ev.isPrimary || !enLaMesa()) return; const id = X.queObjeto(ev), lleva = X.lleva(); if (!id || (lleva && DE_MANO[lleva] !== id)) return;
    dedoEn = { id, x: ev.clientX, y: ev.clientY, de: ev.pointerId }; nombra(id);
  }
  /** lo que se lee ahora de esa cosa. Mientras la lleva se queda, hasta que Maitl avisa que sigue en la mano; con la lista de Muestras abierta, espera */
  function queEs() {
    const l = X.lleva() || "", suya = !!nombre && DE_MANO[l] === nombre.id, t = performance.now(), polvo = !!(E.polvo || E.mancha); if (l !== tenia) { if (!l && guia() && nombre && DE_MANO[tenia] === nombre.id) nombre.hasta = Math.min(nombre.hasta, Math.max(t, nombre.de + MINIMO_MS)); tenia = l; if (DE_MANO[l]) { nombra(DE_MANO[l]); return queEs(); } }
    if (conPolvo && !polvo && nombre?.id === "papel" && !guia()) nombre = null; conPolvo = polvo; if (!nombre) return null; if (hoja) nombre.hasta = Math.max(nombre.hasta, t + LEE_MS);
    const lleva = suya && guia(), sigue = suya ? sigueEnLaMano() : "";      // en la práctica se queda mientras la trae: «Sigue en tu mano» no se mezcla con lo que pide el paso
    if (!enLaMesa() || (l && !suya) || (guia() && X.controlEnGesto()) || (t > nombre.hasta && !lleva && (!suya || sigue))) { nombre = null; return null; }
    const p = guia() && !l ? deLoQueToca(0) : null;      // mientras se lee, lo del paso sigue con su luz
    return { ...(p ? { senala: p.senala, mira: p.mira } : {}), frase: QUE_ES[nombre.id].nombre, donde: (lleva && t > nombre.hasta && sigue) || QUE_ES[nombre.id].para };
  }
  /** con teclado: no se ve; al llegar a él, la luz rodea la caja, y Enter la abre */
  const tecla = document.createElement("button"); tecla.type = "button"; tecla.className = "om-oculto"; tecla.setAttribute("aria-label", "Caja de laminillas"); tecla.setAttribute("aria-haspopup", "dialog"); tecla.onclick = () => abreCaja();
  tecla.onfocus = () => { conTecla = true; elegida = false; X.cambio(); }; tecla.onblur = () => { conTecla = false; X.cambio(); };
  /** qué se ilumina en la mesa fuera de lo que pide el paso @returns {string | undefined} */
  const luzDeCaja = () => (!puedeCaja() || X.lleva() ? undefined : elegida && E.lamEn === "caja" ? "laminilla" : conTecla || (suelto() && !P.cierre && !yaAbrio) ? CAJA : undefined);
  const pasoDe = () => PASOS[P.paso], valor = (/** @type {any} */ x) => (typeof x === "function" ? x() : x);
  function irAPaso(/** @type {number} */ k, dur = undefined) {
    P.modo = "pasos"; P.cierre = P.explora = false; if (k !== P.paso && !DE_MANO[X.lleva() || ""]) nombre = null; P.paso = k; P.desde = performance.now(); P.hechoDesde = 0; P.demo = P.faltaDesde = 0; if (k <= ENF) P.otra = false; P.vista = 0; if (pasoDe().ocular) { yaNitida = false; P.micro = 0; } O.alejarse(); D.quitarTodas();
    if (E.modo === "normal" && !pasoDe().ocular) O.ir(pasoDe().cuadro, dur === undefined ? {} : { dur }); pintar(); X.cambio();
  }
  /** al siguiente que falte: lo que ya está hecho no se pide */
  function siguiente(de = P.paso) { let k = de + 1; if (de <= ENF) { while (k < ENF && PASOS[k].hecho?.()) k++; k = Math.min(k, ENF); } irAPaso(k); }
  async function guardar() { const r = await X.guardar(); if (r) { if (enSegunda()) P.otra = true; else P.guardada = true; pintar(); } }
  function entrar() { P.activa = true; P.guardada = P.otra = false; yaNitida = false; P.micro = 0; E.conocer = false; BUSCA.olvida(); document.documentElement.classList.add("con-ojos"); H.quita(); E.micro = FINO.llega; O.poner("llegas"); irAPaso(0, 0); D.cargar(); X.ajustar(); }

  // ---- la interfaz: los pasos y «por mi cuenta» se pintan aquí; Conocer y Ponte a prueba, en interfaz.js
  /** @type {any} */ let pintado = null, decidido = null, rotulado = null, dentro = null, tenida = "", lista = true, rotulos = /** @type {any[]} */ ([]), yaDicha = false, hoja = "", venia = "pasos";
  const H = crearHojas(X, () => R);
  const U = ojosYManos({ raiz: $("app"), lienzo: $("lienzo"), nombre: "Microscopio", menu: H.menu, muestras: () => { const m = H.muestras(); return { ...m, enSuLugar: E.laminilla && X.muestraElegida() === E.muestra, elegir: (/** @type {string} */ id) => { if (id !== X.muestraElegida()) m.elegir(id); else { elegida = true; pintar(); X.cambio(); } } }; }, cuaderno: X.cuaderno, calidad: X.calidadDeVer, enPantalla,
    practica: () => ({ nombre: cebolla() ? "Observar una cebolla" : `Observar: ${X.MUESTRAS[X.muestraElegida()].corto.toLowerCase()}`, pasos: LISTA, n: P.guardada || enSegunda() ? 0 : pasoDe().va || valor(pasoDe().n), seguir, otraVez, porMiCuenta: () => modo("libre") }),
    alCambiar: (clave) => { if (["zurdo", "botones", "verManos"].includes(clave)) tocado.add(clave); D.quitarTodas(); pintar(); X.cambio(); } });
  U.nodo.append(tecla);
  // lo prendido por el enlace de las pruebas (?zurdo=1, ?botones=1): el kit solo refleja lo que se eligió en Ajustes
  const delEnlace = () => { for (const [k, si] of /** @type {[string, boolean][]} */ ([["botones", conBotones()], ["zurdo", zurdo()]])) { const v = si ? "si" : "no"; if (U.nodo.dataset[k] !== v) U.nodo.dataset[k] = v; } };
  U.sol({ luz: { lee: () => E.intensidad, pon: (v) => X.regula("intensidad", v) }, contraste: { lee: () => 1 - E.diafragma, pon: (v) => X.regula("diafragma", 1 - v) } });      // cerrar el diafragma da contraste
  H.conecta(U); if (Q.has("zurdo") || Q.has("botones")) { delEnlace(); new MutationObserver(delEnlace).observe(U.nodo, { attributes: true, attributeFilter: ["data-botones", "data-zurdo"] }); }
  function seguir() { if (P.explora) seguirPractica(); else if (P.guardada) otraVez(); else if (P.modo !== "pasos") { modo("libre"); siguiente(0); } else if (!P.paso) siguiente(); }
  async function otraVez() { if (E.modo === "ocular") await X.cerrarOcular(); modo("libre"); X.reinicia(); entrar(); siguiente(); }
  function modo(/** @type {string} */ m) {
    if (X.lleva()) X.soltar(true);
    if (m !== P.modo) { if (enDentro()) saleDeDentro(); H.quita(); U.decide(null); U.adentro(null); for (const x of rotulos) x.quitar(); rotulos = []; pintado = decidido = rotulado = dentro = null; }
    P.cierre = P.explora = false; P.modo = m; E.conocer = m === "partes" || m === "prueba"; P.demo = 0; D.quitarTodas(); if (m === "libre") O.verTodo(); pintar(); X.cambio();
  }
  // ---- «Ver por dentro» (por-dentro.js): tres vistas; en cada una se mueve algo y se ve qué hace. Un rótulo a la vez
  const ESQUEMA = "Lentes, prisma y rayo son un esquema: su lugar exacto cambia en cada microscopio.";
  const VISTAS = /** @type {any[]} */ ([
    { id: "pinon", cuadro: "platina", frase: () => "El piñón sube la platina", texto: () => "Empuja la cremallera.", mas: "Gira el tornillo grande y míralo. El piñón y la cremallera también son un esquema.", rotulos: () => [["Grande", (/** @type {number} */ h) => X.arrastrar("macro", 0, -20 * h), "izquierda"]] },
    { id: "luz", cuadro: "luz", frase: () => (E.luz ? "La luz sube hasta tu ojo" : "Prende la luz"), texto: () => (E.luz ? "Pasa por la muestra y las lentes." : "Así ves su camino."), mas: ESQUEMA, senala: ["Prisma (esquema)", "prisma"], rotulos: () => [["Luz", (/** @type {number} */ h) => X.luz(h > 0), "derecha"]] },
    { id: "diafragma", get cuadro() { return innerWidth < 900 ? { p: [0.33, 0.27, 0.585], t: [0.03, 0.16, 0] } : { p: [0.2, 0.17, 0.36], t: [0.004, 0.082, 0.004] }; },      // en celular, más lejos: el cabezal quedaba detrás de la frase
      cerca: () => VID.nodoHaz, frase: () => "El diafragma angosta la luz", texto: () => (E.luz ? "Mueve su palanca y mira el haz." : "Prende la luz para verlo."), mas: ESQUEMA, senala: ["Condensador (esquema)", "condensador"], rotulos: () => [E.luz ? ["Diafragma", (/** @type {number} */ h) => X.diafragma(h * 0.12), "izquierda"] : ["Luz", (/** @type {number} */ h) => X.luz(h > 0), "izquierda"]] },      // uno solo, del lado libre: el círculo va del otro
  ]);
  /** @type {any} */ let VID = null; let vistaD = 0, masD = false, yaD = false, conLuz = false, dichoD = "", senal = /** @type {any} */ (null), cualSenal = "", rotulosD = /** @type {any[]} */ ([]), yendo = 0;
  const enDentro = () => P.modo === "dentro";
  async function verDentro() {
    if (E.modo !== "normal") return; VID ||= X.porDentro(); modo("dentro"); U.adentro(regresar); VID.abre();
    dichoD = ""; vistaD = 0; masD = yaD = false; clearTimeout(yendo); yendo = window.setTimeout(() => { if (enDentro()) irAVista(0); }, VID.VELO_MS);      // primero se vuelve de vidrio; después caminan los ojos
    ponNav(); X.cambio();
  }
  const ponNav = () => U.conocer({ anterior: () => irAVista(vistaD + VISTAS.length - 1), siguiente: () => irAVista(vistaD + 1), mas: () => { masD = !masD; dichoD = ""; X.cambio(); } });
  function irAVista(/** @type {number} */ k) { vistaD = k % VISTAS.length; masD = false; dichoD = ""; quitaSenal(); for (const x of rotulosD) x.quitar(); rotulosD = []; yaD = true; O.ir(VISTAS[vistaD].cuadro, { dur: 700 }); X.cambio(); }
  function quitaSenal() { senal?.quitar(); senal = null; cualSenal = ""; }
  function saleDeDentro() { clearTimeout(yendo); quitaSenal(); for (const x of rotulosD) x.quitar(); rotulosD = []; U.conocer(null); U.nodo.removeAttribute("data-dentro"); VID?.cierra(); }
  function pintaDentro() {
    const q = VISTAS[vistaD], t = { frase: q.frase(), texto: masD ? q.mas : q.texto() }, k = JSON.stringify(t); U.nodo.setAttribute("data-dentro", q.id); if (k !== dichoD) { dichoD = k; U.paso(t); }
    const quieto = yaD && VID.abierto() && !O.viajando() && !hoja, r = lienzo.getBoundingClientRect(), en = (/** @type {number[]} */ p) => { v.fromArray(p).project(camara); return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height }; };
    if (!quieto) { quitaSenal(); return; }
    const p3 = VID.punto(q.senala ? q.senala[1] : "pinon"); if (!p3) return; const p = en(p3), PC = innerWidth >= 900, lado = zurdo() && q.id === "pinon" ? -1 : 1, donde = { x: p.x + lado * (PC ? 190 : innerWidth * 0.25), y: p.y + (PC ? -46 : 52) };
    if (cualSenal !== q.id) { quitaSenal(); cualSenal = q.id; senal = q.senala && !q.cerca ? U.senala(q.senala[0], p, donde) : U.cerca(q.senala ? q.senala[0] : "Piñón y cremallera", q.cerca ? q.cerca() : VID.nodo, p); } else senal.mueve(p, q.senala && !q.cerca ? donde : undefined);
    const pide = conBotones(); if (pide !== !!rotulosD.length || (pide && q.id === "diafragma" && conLuz !== E.luz)) { conLuz = E.luz; for (const x of rotulosD) x.quitar(); rotulosD = pide ? q.rotulos().map((/** @type {any[]} */ a) => U.rotulo(a[0], a[1], a[2])) : []; }
  }
  /** de Conocer o de la prueba, a lo que se estaba haciendo */
  function regresar() { const p = venia, d = enDentro(); if (d) { modo("libre"); O.detener?.(); window.setTimeout(() => { if (P.modo !== "libre") return; if (p !== "pasos") O.verTodo(); else if (P.paso && !P.guardada) siguiente(0); else irAPaso(0); }, VID.VELO_MS); return; } modo("libre"); if (p !== "pasos") return; if (P.paso && !P.guardada) siguiente(0); else irAPaso(0); }
  // con Ajustes abierto el microscopio se corre a lo que queda libre; al cerrar, los ojos vuelven a donde estaban
  const donde = () => (P.modo === "pasos" ? pasoDe().cuadro : P.modo === "partes" ? H.poseDe(H.parte()) : P.modo === "prueba" ? "platina" : enDentro() ? VISTAS[vistaD].cuadro : "llegas");
  new MutationObserver(() => {
    const h = U.nodo.dataset.hoja || "", antes = hoja; if (h === antes) return; hoja = h; if (h === "luz") D.quitarTodas(); if (!h) H.alCerrar(); X.cambio();
    if (!P.activa || E.modo !== "normal") return;
    if (h === "ajustes") O.ir(H.poseAjustes()); else if (antes === "ajustes") O.ir(donde());
  }).observe(U.nodo, { attributes: true, attributeFilter: ["data-hoja"] });

  // ---- lo que se lee y lo que se decide
  function aviso(/** @type {string} */ t) { const e = ERRORES.find(([r]) => r.test(t)); if (e && (P.modo === "pasos" || P.modo === "libre")) U.error(e[1]); }
  // quieta a la vista: en 100 ms no pasó de un píxel. Al soltar, la inercia sigue segundos sin que se note: esperar el cero exacto apagaba la luz y calculaba la silueta cada cuadro
  let deVista = /** @type {number[]} */ ([]), vistaDesde = 0;
  function vistaQuieta() {
    const m = camara.matrixWorld.elements, lejos = camara.position.distanceTo(controles.target), t = performance.now(), ancho = innerWidth + innerHeight / 1e4, tol = t - vistaDesde >= 100 ? 0.004 : 0.001;      // ya quieta, lo que falta de inercia es cerca de un píxel: no se vuelve a calcular
    if (deVista[16] !== ancho || m.some((/** @type {number} */ x, /** @type {number} */ k) => Math.abs(x - deVista[k]) > (k < 12 ? tol : tol * lejos))) { deVista = [...m, ancho]; vistaDesde = t; ++vez; }
    return t - vistaDesde >= 100;
  }
  let vez = 0;      // cada vez que la vista cambia: lo guardado ya no sirve
  // dónde se ve lo que el paso señala o lo que mira: su silueta, y en el ocular el letrero de esa mano. Solo con la vista quieta; se guarda mientras nada cambie
  const SILUETAS = /** @type {Record<string, string>} */ ({}); let poseVista = "", poseSil = "";
  const pose = () => [innerWidth, innerHeight, E.platina.toFixed(5), E.micro.toFixed(6), E.lamEn, E.lam, E.rev, X.lleva()].join();
  function enPantalla(/** @type {string} */ id) {
    if (E.modo === "ocular") return id === "imagen" ? campo : id === "sol" ? U.nodo.querySelector(".om-sol") : null;      // de los tornillos se señala su letrero: lo hace el kit
    if (id === "destino") return destino();
    if (id === "mano" && X.lleva() === "laminilla") return laLlevada();
    if (id === "imagen" || id === "mano" || !P.activa || E.modo !== "normal" || O.viajando() || X.girando() || X.lleva() || X.asentando() || X.regresa()) return null;
    if (!vistaQuieta()) return null; const k = vez + pose(); if (k !== poseVista) { poseVista = k; return null; }      // todavía se mueve
    if (k !== poseSil) { poseSil = k; for (const x in SILUETAS) delete SILUETAS[x]; }
    return (SILUETAS[id] ??= H.silueta(CTRL[id]?.nodo || id) || "") || null;
  }
  /** a dónde va la laminilla que ya trae en la mano. La luz la pone Maitl en la platina (`forma`): aquí solo se dice dónde queda, sin trazo, y la silueta de la platina no se enciende */
  let poseDestino = -1, trazoDestino = "";
  const aPantalla = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ z) => { const r = lienzo.getBoundingClientRect(); v.set(x, y, z).project(camara); return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height }; };
  function destino() { if (E.modo !== "normal" || X.lleva() !== "laminilla" || !vistaQuieta()) return null; if (vez !== poseDestino) { poseDestino = vez; const l = laminillaEn(), p = aPantalla(l.x, l.y, l.z); trazoDestino = `M${p.x.toFixed(1)} ${p.y.toFixed(1)}`; } return trazoDestino; }
  /** en la pantalla, ¿la laminilla ya se ve encima de la platina? Cuenta si una quinta parte de ella la tapa, con todo y el canto de enfrente (Gato, 1 ene: un poco adelante se veía puesta y la vista no se acercaba) */
  function yaEncima() {
    const caja = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ z, /** @type {number} */ a, /** @type {number} */ b) => { const P = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([i, k]) => aPantalla(x + i * a, y, z + k * b)), X = P.map((p) => p.x), Y = P.map((p) => p.y); return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)]; };
    const p = laminillaEn(), l = caja(p.x, p.y, p.z, 0.0375, 0.0125), s = partes.micro_platina.position.y, m = caja(0, s, 0, 0.065, 0.072), canto = caja(0, s - 0.012, 0, 0.065, 0.072); m[3] = Math.max(m[3], canto[3]); const ancho = Math.min(l[2], m[2]) - Math.max(l[0], m[0]), alto = Math.min(l[3], m[3]) - Math.max(l[1], m[1]);
    return ancho > 0 && alto > 0 && ancho * alto > 0.2 * (l[2] - l[0]) * (l[3] - l[1]);
  }
  /** las cuatro esquinas de la laminilla que trae: junto a ella sale la mano que señala. Ya sobre la platina no: no cabía a la izquierda, brincaba al otro lado y quedaba encima del guante (1 ene) */
  function laLlevada() { const l = X.llevado(); return l && !X.OBJETOS().sobrePlatina() && E.modo === "normal" && !O.viajando() ? [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([i, k]) => aPantalla(l.x + i * 0.0375, l.y, l.z + k * 0.0125)) : null; }
  const MIRA = "Mirar por el ocular", GUARDA = "Guardar lo que veo", guardaLibre = async () => { if (await X.guardar()) U.logro("Guardado en tu cuaderno"); };
  /** con «Mover con botones», la caja también se abre con uno */
  const otraDeLaCaja = () => (conBotones() ? { dice: VER_OTRA, hace: () => abreCaja() } : undefined);
  /** lo único que se puede decidir ahora: [texto, qué hace, si va de vidrio]. Con algo en la mano, siempre se puede soltar @returns {any[] | null} */
  function opcion() {
    if (E.modo === "viaje") return null; if (X.lleva()) return ["Soltar", () => X.soltar(), !X.enSuLugar()];
    if (P.explora) return ["Seguir con la práctica", seguirPractica, false, false, E.modo === "ocular" ? (nitida() ? { dice: GUARDA, hace: guardaLibre } : undefined) : E.luz && E.laminilla && !X.asentando() ? { dice: MIRA, hace: mirar } : undefined];
    const todo = O.girado && !O.viajando() && E.modo === "normal" ? ["Ver todo", () => { O.ir(donde()); }, true] : null;
    if (P.modo === "pasos") return pasoDe().decide?.() || todo || (conBotones() && pasoDe().boton?.() ? [...pasoDe().boton(), true, true, pasoDe().id === "laminilla" ? otraDeLaCaja() : undefined] : null);
    if (E.modo === "ocular") return nitida() ? [GUARDA, guardaLibre] : null;
    if (todo) return todo; if (P.cierre && (haySegunda() || !conBotones())) { const { boton: b, otro } = dato(P.otra ? "cierre_40" : "cierre"); return [b.dice, b.a === "segunda" ? () => irAPaso(SEGUNDA) : otraMas, false, false, otro ? { dice: otro.dice, hace: otraMas } : undefined]; }      // el segundo camino, de vidrio (Gato, 28 dic)
    if (E.luz && E.laminilla && !X.asentando()) return [MIRA, mirar, false, false, otraDeLaCaja()];
    return !conBotones() || X.regresa() || X.asentando() ? null : !E.luz ? ["Prender la luz", () => X.luz(true), false, false, otraDeLaCaja()] : ["Tomar la laminilla", () => X.llevarSola(), false, false, otraDeLaCaja()];
  }
  /** al dejar de mirar: contesta la pregunta con la que se empezó */
  const cierre = () => { const t = leePaso(dato(P.otra ? "cierre_40" : "cierre")); return { frase: t.accion, donde: t.donde, largo: t.para, bien: true }; };
  function otraMas() { P.cierre = false; const n = U.nodo; n.querySelector(".om-esquina")?.click(); n.querySelector(".om-renglon[data-de=muestras]")?.click(); }
  /** lo que sigue en la mano sin un dedo encima: Maitl avisa al segundo y medio y aquí se dice, sin quitar la frase del paso */
  function sigueEnLaMano() { const id = P.modo === "pasos" || P.modo === "libre" ? X.enEspera() : null; return id ? X.dedo.enLaMano(id, id === "laminilla" ? X.enSuLugar() : id === "gotero" ? E.aceite : !E.mancha && !E.polvo) : ""; }
  /** lo que se lee en el paso, con su lugar y su seña. Lo que ya se logró va con su palomita */
  function deLoQueToca(/** @type {number} */ n) {
    const t = toca(), junta = t.id === "laminilla_suelta" && !X.lleva();      // ya la soltó: no se le pide otra vez
    if (aOscuras()) { const d = DICE.poca_luz.dice, i = d.indexOf(". "); return { frase: d.slice(0, i), donde: d.slice(i + 2), n, de: enSegunda() ? 5 : LISTA.length, senala: "sol", mira: ["imagen"] }; }
    const Q = t.id === "encontrada" ? BUSCA.halla() : null; if (Q && BUSCA.pregunta()) return { frase: Q.pregunta, largo: Q.respuesta, n, de: LISTA.length, mira: t.mira };
    const va = t.id === "busca" ? BUSCA.hacia() : "", hecha = t.id === "recorre" && BUSCA.hecha();
    if (Q || va || hecha) return { frase: t.accion, donde: Q?.pregunta.startsWith(t.donde.slice(0, -1)) ? "" : t.donde, largo: t.para, n, de: LISTA.length, senala: Q || hecha ? null : t.senala, mira: t.mira, ...(va ? { ayuda: { hacia: va } } : {}), ...(Q ? { bien: true } : {}) };
    return { frase: t.accion, donde: junta ? "" : t.donde, largo: t.para, n, de: !pasoDe().n ? 0 : enSegunda() ? 5 : LISTA.length, senala: t.tipo === "accion" && !X.asentando() ? t.senala : null, mira: t.mira, ...(pasoDe().hacia ? { ayuda: { hacia: pasoDe().hacia() } } : {}), ...(t.tipo === "logro" && E.modo === "ocular" ? { bien: true } : {}) };
  }
  /** explorando, el ocular gris: la misma frase de la práctica dice con qué se arregla (Gato, 1 ene) */
  const grisPorque = () => { const id = E.luz && E.laminilla && !aOscuras() && !nitida() ? conQue("") : ""; if (!id) return null; const d = dato(id), t = leePaso(d, { zurdo: zurdo(), hacia: "" }); return { frase: t.accion, donde: t.donde, largo: t.para, senala: d.senala, mira: d.mira || [] }; };
  function pintar() {
    if (!P.activa || P.modo === "partes" || P.modo === "prueba") return; if (enDentro()) { pintaDentro(); return; } const enOcular = E.modo === "ocular", viaje = E.modo === "viaje", p = pasoDe(), libre = suelto(); venia = P.modo; U.nodo.toggleAttribute("data-libre", libre); U.nodo.toggleAttribute("data-cerca", !libre && p.id === "laminilla" && enLaLuz());
    const cruza = O.viajando() && (p.id === "laminilla" || p.id === "objetivo");      // mientras la cabeza va y viene de la platina, el ocular pasa por atrás de la frase: se apaga y al llegar sale la nueva
    const es = queEs(), n = valor(p.n), que = libre && P.cierre && !viaje && !X.lleva() ? cierre() : es ? /** @type {any} */ (es) : libre && enOcular && grisPorque() ? /** @type {any} */ (grisPorque()) : viaje || libre || cruza ? { frase: "" } : deLoQueToca(n), mano = es ? "" : sigueEnLaMano(); if (mano && que.frase) que.donde = mano; else if (mano) { const i = mano.indexOf(". "); Object.assign(que, i < 0 ? { frase: mano.replace(/\.$/, "") } : { frase: mano.slice(0, i), texto: mano.slice(i + 2) }); } const luz = viaje || cruza ? undefined : luzDeCaja(); if (luz && (libre || luz === CAJA)) que.senala = luz; tecla.hidden = !puedeCaja(); if (X.lleva()) elegida = false; const k = JSON.stringify(que); if (k !== pintado) { pintado = k; U.paso(que); }
    // «La tienes»: mientras la lleva, lo que se señala es a dónde va, y la mano que señala sale junto a ella
    const lleva = !libre && !viaje && !cruza && p.id === "laminilla" && X.lleva() === "laminilla" && !enLaLuz() ? JSON.stringify(que) : ""; if (lleva !== tenida) { tenida = lleva; U.tienes(lleva ? { frase: que.frase, donde: que.donde, largo: que.largo, senala: "destino", ayuda: { junto: "mano", hacia: "izquierda" } } : null); }
    const o = opcion(), t = o ? o[0] + (o[4] ? ` | ${o[4].dice}` : "") : ""; if (t !== decidido) { decidido = t; lista = !o?.[2]; U.decide(o ? o[0] : null, () => { const hoy = opcion(); if (hoy?.[0] === o?.[0]) hoy[1](); pintar(); X.cambio(); }, { lista, alterno: !!o?.[3], ...(o?.[4] ? { otro: o[4] } : {}) }); } else if (o && lista !== !o[2]) { lista = !o[2]; U.lista(lista); }
    const d = enOcular ? "ocular" : ""; if (d !== dentro) { dentro = d; U.adentro(d ? salirDelOcular : null); }
    // el letrero del oficio: en el ocular, el de cada mano; en la platina, el del grande. Por mi cuenta, solo con «Mover con botones»
    const aMano = conBotones() && !viaje && !X.lleva(), r = enOcular ? `ocular ${conBotones()} ${acerca()}` : libre && aMano && E.laminilla ? "ambos" : !viaje && !X.lleva() && !libre && p.id === "platina" && !listaPlatina() && !O.viajando() ? "grande" : "";
    if (r !== rotulado) { rotulado = r; for (const x of rotulos) x.quitar(); rotulos = enOcular ? alMirar() : r ? [U.rotulo(letrero(LETRERO.platina[0]), (h) => { P.micro = 1; X.arrastrar("macro", 0, -20 * h); }), ...(r === "ambos" ? [U.rotulo(letrero({ ...LETRERO.enfocas[0], lado: "derecha", espeja: true }), chico)] : [])] : []; }
  }
  const letrero = (/** @type {any} */ l) => /** @type {{ control: string, lado: "izquierda" | "derecha", espeja?: boolean, hace: string, que: string }} */ (l), chico = (/** @type {number} */ h) => { P.micro = 1; X.arrastrar("micro", 0, -18 * h); };
  /** en el ocular, qué hace cada mano, igual para zurdos. Con botones, «Recorre» trae sus cuatro flechas (F, 28 dic) */
  /** con «Mover con botones», la seña de hacia dónde mover es la luz en su flecha */
  let flecha = /** @type {any} */ (null), cualFlecha = "";
  function senalaFlecha() {
    const va = conBotones() && guia() && E.modo === "ocular" && !hoja && toca().id === "busca" ? BUSCA.hacia() : "", b = va ? U.nodo.querySelector(`.om-rotulo [data-va="${{ derecha: "antes", izquierda: "despues", arriba: "abajo", abajo: "arriba" }[va]}"]`) : null, c = b ? va : "";      // la flecha lleva la vista hacia la burbuja; el dedo, la burbuja hacia el centro
    if (c === cualFlecha) return; cualFlecha = c; flecha?.quitar(); flecha = b ? U.contorno("M0 0", { letrero: b }) : null;
  }
  function alMirar() {
    const paso = 24, [e, r] = acerca() ? LETRERO.enfocar_lejos : LETRERO.enfocas;
    const L = [acerca() ? U.rotulo(letrero(e), (h) => X.arrastrar("macro", 0, -4 * h)) : U.rotulo(letrero(e), chico), U.rotulo(letrero(r), (h, c) => (c === "carroY" ? X.correMuestra(0, paso * h) : X.correMuestra(-paso * h, 0)))];
    return L;
  }
  // cuadro 6: la punta del objetivo, de cerca (lupa.js). Se queda hasta tocar «Mirar por el ocular»: ahí se ve a qué distancia quedó
  /** @type {any} */ let lupa = null; let meta = "", deMeta = /** @type {any} */ (null), marco = /** @type {any} */ (null);
  function deCerca() {
    const p = P.activa && guia() && E.modo === "normal" && !hoja && !O.viajando() && pasoDe().id === "platina" && !X.girando();      // con «Menos movimiento» la vista llega antes de que pare el revólver
    if (!p) { if (marco) { marco.quitar(); lupa.suelta(); } marco = null; return; }
    lupa ||= X.lupa(() => Object.values(D.H).map((h) => h.MANO.raiz)); v.copy(laminillaEn()).project(camara); const r = lienzo.getBoundingClientRect(), en = { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height };
    if (!marco) marco = U.cerca("El objetivo, de cerca", lupa.nodo, en); else marco.mueve(en);
  }
  /** justo antes de dibujar la escena */
  function antesDeDibujar(/** @type {number} */ t, /** @type {number} */ dt = 16) { VID?.antes(Math.min(0.05, dt / 1000)); if (marco) { const d = leeMeta((FINO.alto - E.platina) * 1000, cercaDelFoco()); if (d !== meta || marco !== deMeta) { meta = d; deMeta = marco; lupa.nodo.setAttribute("aria-label", d); const l = marco.nodo.querySelector("figcaption"); if (l) l.textContent = d; } }      // cuánto falta va en el letrero del círculo (Diseño, sección 16); quien usa lector de pantalla oye lo mismo
    if (marco) lupa.cuadro(t, [E.platina, E.micro, E.luz, E.carroX, E.carroY, X.objetivo()].join(), cercaDelFoco() ? 0 : FINO.alto - E.platina); }
  async function salirDelOcular() { if (E.modo !== "ocular") return; const fin = guia() && P.guardada && (!enSegunda() || P.otra); await X.cerrarOcular(); if (fin) { modo("libre"); P.cierre = true; pintar(); } else if (!guia()) O.verTodo(); else if (enSegunda() && alcanza()) irAPaso(P.paso - 1); else { P.guardada = false; irAPaso(ENF - 1); } }

  // ---- entrar y salir del ocular: la cabeza baja y el campo crece desde el brillo de la lente (el campo y la noche son de F)
  const campo = /** @type {HTMLElement} */ (document.querySelector("#ocular .campo")), ancho = { w: innerWidth }, columna = () => (ancho.w >= 900 ? ancho.w * 0.25 : 0); addEventListener("resize", () => { ancho.w = innerWidth; }, true);      // en PC, lo que se lee va a la izquierda: la escena se centra al 62.5 %, como la de F
  /** la lente del ocular en la pantalla: centro y radio, en px */
  // al asomarse, la pantalla se mide una vez y no en cada cuadro (si cambia de tamaño, otra vez): medirla después de mover algo obliga a acomodar toda la página
  let fijo = /** @type {{ r: DOMRect, c?: { a: number, x: number, y: number, de: string } | null } | null} */ (null); addEventListener("resize", () => { if (fijo) fijo = { r: lienzo.getBoundingClientRect() }; });
  function lente() { const r = fijo?.r || lienzo.getBoundingClientRect(); camara.updateMatrixWorld(); v.set(0, 0.3258, 0.1022).project(camara); w.setFromMatrixColumn(camara.matrixWorld, 0).multiplyScalar(0.011).add(new THREE.Vector3(0, 0.3258, 0.1022)).project(camara); const x = r.left + (v.x + 1) / 2 * r.width; return { x, y: r.top + (1 - v.y) / 2 * r.height, r: Math.max(6, Math.abs(r.left + (w.x + 1) / 2 * r.width - x)) }; }
  const va = (/** @type {string} */ cual, /** @type {number} */ dur) => new Promise((r) => { O.ir(cual, { dur, al: () => r(0) }); });
  const oscurece = (/** @type {number} */ k) => { const l = lente(); orilla.style.setProperty("--ox", `${l.x}px`); orilla.style.setProperty("--oy", `${l.y}px`); orilla.style.opacity = String(k); };
  // la luz que ya se asoma en la lente: crece al acercarse, y el campo nace de ella
  function lucero(/** @type {number} */ k) { if (!k) { brillo.style.opacity = "0"; return; } const l = lente(), d = 2.5 * l.r; brillo.style.width = brillo.style.height = `${d}px`; brillo.style.transform = `translate(${l.x - d / 2}px, ${l.y - d / 2}px)`; brillo.style.opacity = String(E.luz && E.laminilla ? k : 0); }
  let asoma = false; const OC = /** @type {any} */ (globalThis).__ocular || "manos"; if (OC === "real") document.documentElement.classList.add("ocular-real");
  async function asomarse(/** @type {boolean} */ entra) {
    const cel = innerWidth < 900;      // se pregunta antes de mover nada: después, obliga a acomodar la página
    fijo = { r: lienzo.getBoundingClientRect() }; if (!entra) D.quitarTodas(); asoma = entra; U.nodo.toggleAttribute("data-asoma", true); pintar();
    if (OC !== "antes" && cel) {      // PRUEBA (28 dic, Gato): la cabeza entra en la lente; el campo es la lente misma y nunca se despega de ella
      const negro = (/** @type {number} */ k) => { const l = lente(); orilla.style.opacity = "1"; orilla.style.background = `radial-gradient(circle at ${l.x}px ${l.y}px, transparent ${l.r}px, rgb(5 7 11 / ${(0.94 * k).toFixed(3)}) ${l.r * 1.12}px, rgb(5 7 11 / ${k.toFixed(3)}) ${l.r * 1.9}px)`; };
      const F = /** @type {HTMLElement} */ (document.querySelector(".om-campo")), N = /** @type {HTMLElement} */ (document.querySelector(".om-noche"));
      // el campo va pegado a la lente en cada cuadro: se ve ADENTRO de ella desde lejos y crece con ella
      const pegado = (/** @type {number} */ o) => { fijo ||= { r: lienzo.getBoundingClientRect() }; const de = U.nodo.style.getPropertyValue("--om-libre"); if (fijo.c?.de !== de) { const r = U.nodo.getBoundingClientRect(), a = F.offsetWidth; fijo.c = { a, x: r.left + F.offsetLeft + a / 2, y: r.top + F.offsetTop + a / 2, de }; } const l = lente(), c = fijo.c; F.style.transform = `translate(${l.x - c.x}px, ${l.y - c.y}px) scale(${2 * l.r / c.a})`; F.style.opacity = String(o); };
      const suelto = () => { F.style.transition = F.style.transform = F.style.opacity = ""; };
      if (entra) {
        await Promise.all([va("asomas", 520), X.animar(520, (/** @type {number} */ k) => { lucero(k); })]);
        N.style.transition = "none"; N.style.opacity = "0"; const l = lente(); U.ocular(campo, { x: l.x, y: l.y, d: 2 * l.r }); F.style.transition = "none"; pegado(0); X.cambio();
        await Promise.all([va("pega", 1000), X.animar(1000, (/** @type {number} */ k) => { negro(Math.max(0, (k - 0.2) / 0.8) ** 1.3); const o = Math.min(1, k / 0.4); lucero(Math.max(0.001, 1 - o)); pegado(o); })]);
        lucero(0); negro(1); pegado(1); O.ir("enfocas", { dur: 1 }); orilla.style.background = "#05070b"; suelto(); N.style.opacity = ""; await X.animar(120, () => {}); N.style.transition = "";
        if (OC === "manos") await X.animar(600, (/** @type {number} */ k) => { orilla.style.opacity = String(1 - k); N.style.opacity = String(k); });
        orilla.style.opacity = "0"; orilla.style.background = ""; N.style.opacity = ""; P.micro = 0; yaNitida = false;
      } else {
        orilla.style.background = "#05070b"; N.style.transition = "none"; await X.animar(OC === "manos" ? 260 : 1, (/** @type {number} */ k) => { orilla.style.opacity = String(k); N.style.opacity = String(1 - k); });
        F.style.transition = "none"; await va("pega", 1); negro(1); pegado(1);
        await Promise.all([va("asomas", 800), X.animar(800, (/** @type {number} */ k) => { negro((1 - k) ** 1.3); const o = Math.min(1, (1 - k) / 0.4); pegado(o); lucero(Math.max(0.001, 1 - o)); })]);
        U.ocular(null); suelto(); N.style.transition = N.style.opacity = "";
        await Promise.all([va("llegas", 480), X.animar(480, (/** @type {number} */ k) => { lucero(Math.max(0.001, 1 - k)); })]); lucero(0); orilla.style.opacity = "0"; orilla.style.background = "";
      }
      fijo = null; asoma = false; U.nodo.removeAttribute("data-asoma"); return;
    }
    if (entra) {
      await Promise.all([va("asomas", 620), X.animar(620, (/** @type {number} */ k) => { oscurece(k); lucero(Math.max(0, (k - 0.35) / 0.65)); })]);
      // el campo crece desde el centro de la lente; la cabeza no se mueve hasta que ya la cubrió (antes se asomaba una medialuna gris)
      const l = lente(); U.ocular(campo, { x: l.x, y: l.y, d: 2 * l.r }); X.cambio(); await X.animar(260, () => {});
      await Promise.all([va("enfocas", 540), X.animar(540, (/** @type {number} */ k) => { orilla.style.opacity = String(1 - k); brillo.style.opacity = String(Math.max(0, 1 - 4 * k)); })]); lucero(0); P.micro = 0; yaNitida = false;
    }
    else { U.ocular(null); await Promise.all([va("asomas", 400), X.animar(400, oscurece)]); await Promise.all([va("llegas", 300), X.animar(300, (/** @type {number} */ k) => oscurece(1 - k))]); }
    fijo = null; asoma = false; U.nodo.removeAttribute("data-asoma");
  }

  // ---- las manos: qué toca cada una, por dónde y qué no debe tapar
  // la muñeca gira con la perilla hasta donde se midieron las posturas (20°); de ahí en adelante los dedos resbalan. Al soltar regresa suave
  const TUERCE = /** @type {Record<string, { v: number, de: number }>} */ ({}), TOPE = 0.35;
  function torcer(/** @type {number} */ dt) { for (const c of ["macro", "micro", "intensidad", "revolver"]) { const s = (TUERCE[c] ||= { v: 0, de: X.giro(c) }), g = X.giro(c), d = g - s.de; s.de = g; if (X.controlEnGesto() === c) s.v += d * Math.max(0, 1 - (Math.sign(d) === Math.sign(s.v) ? Math.abs(s.v) / TOPE : 0)); else s.v *= Math.exp(-dt / 0.18); s.v = Math.max(-TOPE, Math.min(TOPE, s.v)); } }
  const tuerce = (/** @type {string} */ c) => TUERCE[c]?.v || 0;
  const nodo = (/** @type {any} */ n, /** @type {number[]} */ p) => n.localToWorld(new THREE.Vector3(...p));
  const vidrio = () => { const p = laminillaEn(); return { id: "vidrio", x: p.x, y: p.y + 0.001, z: p.z, radio: 0.016, plano: true }; };
  const hueco = () => { const p = laminillaEn(); return { id: "hueco", x: 0, y: p.y + 0.012, z: 0, radio: 0.014 }; };
  // los dos tornillos de ese lado, en una sola zona: se ve qué se está girando (28 dic; antes la mano los tapaba por completo)
  const tornillos = (/** @type {number} */ s) => { const p = X.punto("micro_tornillo_macro", [s * 0.03, 0, 0]); return { id: "tornillos", x: p.x, y: p.y, z: p.z, radio: 0.014 }; };
  const CANTO = -0.8;      // rad: la muñeca de canto. Así se ven el índice y el pulgar; de frente, el dorso los escondía y tapaba lo que se lleva (probado lado a lado, 27 dic)
  /** mirando por el ocular: la izquierda en el tornillo chico y la derecha en el carro, también para zurdos (opción B, Gato, 28 dic) */
  const alOjo = () => E.modo === "ocular" || asoma, delCarro = () => (X.controlEnGesto() === "carroY" ? "carroY" : "carroX");
  // qué mano, con qué postura y por dónde la dice la tabla de oficios (C). Se mide la pieza que se ve, sin zonas de toque ni contornos. Mirando por el ocular el chico va con la izquierda, para todos
  const nodoDe = (/** @type {string} */ n, x = partes[n] || escena.getObjectByName(n)) => x && Object.create(x, { traverse: { value: (/** @type {(o: any) => void} */ f) => x.traverse((/** @type {any} */ o) => { if (!o.userData.control && !o.userData.cvContorno && !o.userData.cvContornoJunto) f(o); }) } });
  const OF = crearOficios({ controles: CTRL, nodo: (/** @type {string} */ n) => nodoDe(n), zurdo });
  const deC = (/** @type {string} */ id, /** @type {any} */ o, oficio = id) => ({ ...OF.sigue(id, performance.now() / 1000, { ...o, ocular: alOjo() }), oficio });      // sigue: del chico al grande sale, cambia de postura afuera y entra (C, 28 dic)
  // el diafragma conserva su postura de siempre. Solo si al tomarlo la platina está hasta abajo llega como midió C (f6e74778): con la otra, la caja entraba 5.6 mm en la palma.
  // Se decide al tomarlo y dura hasta que esa mano se va: nunca cambia a media acción (Gato, 31 dic)
  const ABAJO = { eje: [0.347, 0.718, 0.603], llega: [0.06, -0.928, 0.367] }, HASTA_ABAJO_M = 0.002; let diafragmaEn = -1e9, diafragmaAbajo = false;
  function delDiafragma() {
    const t = performance.now(), d = deC("diafragma", { queda_s: 0.2 }); if (t - diafragmaEn > 600) diafragmaAbajo = E.platina <= X.platinaMin + HASTA_ABAJO_M; diafragmaEn = t;
    if (!diafragmaAbajo) return d; const e = new THREE.Vector3(...ABAJO.eje).normalize(); return { ...d, punto: d.punto.clone().addScaledVector(w.fromArray(d.eje), 0.0015).addScaledVector(e, -0.0015), eje: e.toArray(), llega: ABAJO.llega };      // la yema toca en el mismo lugar
  }
  const DE = /** @type {Record<string, () => any>} */ ({
    // la platina no es igual de los dos lados: cada mano lleva su postura (C, dd4c19df)
    // por el ocular la toma la izquierda, con la postura que C midió ahí
    macro: () => alOjo() ? ({ ...deC("macro", { gira: -tuerce("macro"), queda_s: 1e6, ve: [vidrio(), tornillos(-1), hueco()] }, "grande"), saca: true }) : ({ oficio: "grande", mide: true, postura: zurdo() ? "girar_grande_der" : "girar_grande", punto: X.punto("micro_tornillo_macro", [(zurdo() ? 1 : -1) * 0.0265, 0, 0]), eje: [zurdo() ? 1 : -1, 0, 0], gira: (zurdo() ? 1 : -1) * tuerce("macro"), queda_s: E.modo === "ocular" ? 1e6 : 0.6, ve: [vidrio(), tornillos(zurdo() ? 1 : -1), hueco()] }),
    micro: () => ({ ...deC("micro", { gira: tuerce("micro"), queda_s: E.modo === "ocular" ? 1e6 : 0.6, ve: [vidrio(), tornillos(alOjo() || zurdo() ? -1 : 1), hueco()] }, "chico"), ...(alOjo() ? { saca: true } : {}) }),      // por el ocular, cada mano entra y sale por su lado
    // la mano se queda quieta en la orilla y el disco gira entre los dedos, como se midió
    revolver: () => { const e = w.set(0, 1, 0).applyQuaternion(partes.revolver0), o = partes.micro_objetivo_4x.getWorldPosition(new THREE.Vector3()); return { oficio: "revolver", mide: true, postura: "girar_orilla", punto: partes.micro_revolver.getWorldPosition(new THREE.Vector3()).addScaledVector(e, 0.006), eje: e.toArray(), queda_s: 0.25, ve: [{ id: "numero", x: o.x, y: o.y - 0.012, z: o.z, radio: 0.011 }] }; },
    interruptor: () => { const p = partes.micro_interruptor.getWorldPosition(new THREE.Vector3()); return { oficio: "luz", lado: "der", mide: true, postura: "senalar", eje: [1, 0, 0], punto: p.add(w.set(0.0033, 0, 0)), queda_s: 0.4, ve: [{ id: "interruptor", x: p.x, y: p.y, z: p.z, radio: 0.009 }] }; },
    intensidad: () => deC("intensidad", { gira: tuerce("intensidad") }, "luz"),
    diafragma: delDiafragma,
    pinza: () => { const p = X.puntaPinza(); return { oficio: "pinza", postura: "pellizcar", ladea: CANTO, punto: p, queda_s: 0.2, ve: [{ id: "pinza", x: p.x, y: p.y, z: p.z, radio: 0.009 }] }; },
    carroX: () => perilla("carroX"), carroY: () => perilla("carroY"),
    // la laminilla y el interruptor, siempre con la derecha, también para zurdos (Gato, 27 dic)
    // la toma por la pura orilla, 3 mm más afuera de donde se midió: así la mano libra la pinza y el de 40×. Al soltarla se va a lo largo del vidrio y un poco hacia arriba (1 ene)
    laminilla: () => { const eje = new THREE.Vector3(1, 0, 0).applyQuaternion(partes.micro_laminilla.getWorldQuaternion(q)).toArray(); return { oficio: "lleva", saca: [eje[0], eje[1] + 0.15, eje[2]], lado: "der", mide: true, postura: "laminilla", eje, punto: nodo(partes.micro_laminilla, [0.0428, 0.0006, 0]), queda_s: 0.02, ve: [vidrio()] }; },
    gotero: () => { const a = nodo(partes.micro_aceite_gotero, [0, -0.05, 0]); return { ...deC("gotero", { queda_s: 0.15, ve: [{ id: "punta", x: a.x, y: a.y, z: a.z, radio: 0.01 }, vidrio()] }, "lleva"), saca: true, viene: [-0.3, 0, 0] }; },
    papel: () => { const d = deC("papel", { queda_s: 0.02, ve: [{ id: "lente", x: 0, y: 0.3258, z: 0.1022, radio: 0.012 }] }, "lleva"); return { ...d, saca: d.punto.y < 0.08 ? [0.7, 0.8, 0.3] : true, ...(d.punto.y < 0.08 ? { llega: [0, 0.7, 1] } : {}) }; },      // junto a la mesa, la muñeca llega de frente
  });
  function perilla(/** @type {string} */ n) { return { ...deC(n, { queda_s: E.modo === "ocular" ? 1e6 : 0.25 }, "carro"), ...(alOjo() ? { saca: [1, 0.3, -0.3] } : {}) }; }
  DE.huella = DE.laminilla; DE.aceite = DE.gotero;

  // sin mano (proyector, Ajustes o ?manos=0): un aro blanco marca qué se tomó
  function marcar(/** @type {string | null} */ que) {
    const d = que && DE[que] ? DE[que]() : null; if (!d) { aro.removeAttribute("data-ver"); return; }
    const r = lienzo.getBoundingClientRect(); camara.updateMatrixWorld(); v.copy(d.punto).project(camara); aro.style.transform = `translate(${(r.left + (v.x + 1) / 2 * r.width).toFixed(1)}px, ${(r.top + (1 - v.y) / 2 * r.height).toFixed(1)}px)`; aro.setAttribute("data-ver", "");
  }
  let llegoEn = 0, centrada = false;
  /** lo que tienen las manos ahora: lo que toca el dedo, lo que llevan o, si pasaron 8 s sin nada, el gesto que toca */
  function manos(/** @type {number} */ t, /** @type {number} */ dt) {
    torcer(dt);
    const p = P.activa && P.modo === "pasos" ? pasoDe() : null, visible = hayManos() && !E.conocer && !hoja; if (O.viajando()) llegoEn = t;
    let que = X.controlEnGesto() || X.lleva() || X.regresa() || null, otra = null;      // si se suelta fuera de su lugar, la mano la lleva a su casa. Ya sobre la luz, la deja caer desde arriba y se va
    if (P.activa && asoma) { otra = delCarro(); que = "micro"; }      // al bajar la cabeza, las manos ya van a su lugar
    else if (P.activa && E.modo === "ocular" && !O.viajando()) { if (t - llegoEn > MANO_TRAS_MS) { otra = delCarro(); que = acerca() ? "macro" : "micro"; } } else if (E.modo === "viaje") que = null;
    if (!que && p?.pista && P.demo) que = ensayo();
    if (!visible) { D.esconder(); marcar(P.activa && !E.conocer && !hoja && E.modo !== "viaje" ? X.controlEnGesto() || X.lleva() || (P.demo ? que : null) : null); return D.paso(dt); }
    aro.removeAttribute("data-ver"); D.cargar();
    for (const c of [que, otra]) if (c && DE[c]) { const d = Object.assign(DE[c](), R.prueba?.[c]); if (P.demo && c === que && !X.controlEnGesto() && !X.lleva()) Object.assign(d, demoDe(c, t, d)); d.ve = (d.ve || []).map((/** @type {any} */ x) => ({ ...x, fuera: true })); if (enDentro()) d.ve = [];      // por dentro, la mano sigue azul: no se aclara
      D.poner(d.oficio, d); }      // solo se aclara lo que estorba, nunca la mano entera
    return D.paso(dt);
  }
  // la seña sale desde el principio y, a los 2.5 s sin tocar nada, la mano hace el gesto sin mover nada (Gato, 28 dic). Cuándo lo repite lo dice el ritmo de kit/frases.js
  const DEMO_MS = RITMO.gesto, RI = crearRitmo();
  /** la mano ayudante del kit ya enseña el gesto junto a la parte: dos a la vez se estorban. Donde ella no sale, lo hace la mano de la escena */
  const ayudante = () => !!U.nodo.querySelector(".om-ayuda:not([data-fuera])");
  function ensayo() { return pasoDe().pista; }
  function demoDe(/** @type {string} */ c, /** @type {number} */ t, /** @type {any} */ d) {
    const k = Math.min(1, (t - P.demo) / DEMO_MS), s = Math.sin(Math.PI * Math.min(1, Math.max(0, (k - 0.2) / 0.65)));
    if (c === "macro" || c === "micro") return { gira: (d.gira || 0) - 0.6 * s, queda_s: 0.1 }; if (c === "interruptor") return { punto: d.punto.clone().add(w.set(0.012 * (1 - s), 0.012 * (1 - s), 0)), queda_s: 0.1 };
    if (c === "laminilla") return { punto: d.punto.clone().add(w.set(-0.03 * s, 0.05 * s, -0.02 * s)), queda_s: 0.1 }; return { queda_s: 0.1 };
  }

  // ---- cada cuadro
  let sinMover = 0;      // ms que las manos no se movieron porque ese cuadro no las dibuja (`salta`)
  function cuadro(/** @type {number} */ t, /** @type {number} */ dt, salta = false) {
    if (X.OBJETOS()) O.llevar(t, X.llevado(), X.dedoAbajo());
    if (quiereMirar) { if (X.dedoEnObjeto() || X.lleva() || hoja || E.modo !== "normal" || t - quiereMirar > 5000) quiereMirar = 0; else if (!porLlegar()) mirar(); }      // si mientras tanto toma otra cosa, ya no
    // ya cerca y sin el dedo, la mano termina de llevarla al hueco: «Justo en la luz» solo sale cuando la muestra está en el rayo
    if (X.lleva() === "laminilla" && O.enCerca() === "platina" && !X.dedoEnObjeto()) { if (!centrada) { centrada = true; X.centra(); } } else centrada = false;
    if (P.activa) {
      if (E.modo === "normal" && !X.lleva() && !X.regresa() && !X.dedoAbajo() && !O.viajando() && !hoja) { const ya = P.modo === "libre" && (E.mancha || E.polvo); if (ya !== sucia) { sucia = ya; if (P.modo === "libre") O.verTodo(); } }
      if (X.dedoAbajo() || X.lleva() || X.asentando() || O.viajando() || hoja || E.modo === "viaje") { if (X.controlEnGesto() || X.lleva()) P.cierre = false; }
      const lleva = X.lleva(); if (lleva && !DE_MANO[lleva]) toco(lleva); if (E.aceite) toco("gotero");      // tomar el papel o el gotero no saca del paso; poner la gota sí: con ella el de 40× ya no enfoca
      if (E.modo === "ocular") { if (guia() && !pasoDe().ocular && P.paso < ENF) irAPaso(ENF); if (X.controlEnGesto() === "micro") P.micro = 1; if (!yaNitida && !X.dedoAbajo() && X.nitidez() < NITIDO) yaNitida = true; else if (yaNitida && !(P.guardada && !enSegunda()) && !P.otra && X.nitidez() > NITIDO * 1.6) yaNitida = false; }
      // primero se lee qué se está viendo y luego se invita a recorrer; si ya la está moviendo, de una vez
      if (!nitida()) P.vista = Math.min(P.vista, 0); else if (P.vista >= 0) { P.vista ||= t; if (t - P.vista > LEE_MS || String(X.controlEnGesto()).startsWith("carro")) P.vista = -1; }
      if (guia()) {
        const p = pasoDe(), hecho = !X.dedoAbajo() && !hoja && !!p.hecho?.() && E.modo === "normal"; if (!hecho) P.hechoDesde = 0; else { P.hechoDesde ||= t; if (t - P.hechoDesde > (p.espera || 0)) siguiente(); }
        // todo se mueve, así que algo puede deshacerse (se apagó la luz, se giró a otro objetivo): la práctica regresa a pedirlo, no se atora
        const falta = X.dedoAbajo() || hoja || E.modo !== "normal" || O.viajando() || X.girando() || X.asentando() || (P.guardada && !enSegunda()) ? -1 : PASOS.findIndex((x, k) => k < (enSegunda() ? 3 : P.paso) && x.hecho && !x.hecho()); if (falta < 0) P.faltaDesde = 0; else { P.faltaDesde ||= t; if (t - P.faltaDesde > 600) irAPaso(falta); }
        const que = toca(), r = RI.paso(t, { clave: `${P.paso} ${que.id}`, gesto: que.senala || "", llego: !O.viajando(), dedo: X.dedoAbajo(), hecho: !!p.hecho?.(), ocupado: !!nombre || que.tipo !== "accion" || !p.pista || !!hoja || !!X.lleva() || X.asentando() || !!X.regresa() || E.modo === "viaje" }); P.demo = r.ensena && !ayudante() ? P.demo || t : 0;
      }
      BUSCA.cuadro(t, guia() && E.modo === "ocular" && !hoja && nitida() && P.vista < 0 && !P.guardada && pasoDe().id === "enfocar");
      pintar(); senalaFlecha(); deCerca(); H.cuadro();
    }
    if (salta) { sinMover += dt; return false; } const de = Math.min(120, dt + sinMover); sinMover = 0; return manos(t, de / 1000);
  }
  /** @type {any} */ const R = { oye, busca: BUSCA, prueba: null, diafragmaAbajo: () => diafragmaAbajo, O, D, P, CUADROS, PASOS, LISTA, U, H, entrar, modo, regresar, cuadro, vistaQuieta, antesDeDibujar, lupa: () => marco && lupa, aviso, asomarse, columna, irAPaso, lente, ALZA_PX, /** un tornillo llegó al final de su recorrido: si todavía no se ve nítida, se dice hacia dónde seguir */
    tope: (/** @type {string} */ c) => { if (E.modo === "ocular" && (c === "macro" || c === "micro") && X.nitidez() < NITIDO) return;      // si ya se ve nítida, no hay nada que corregir
      if ((P.modo === "pasos" || P.modo === "libre") && CTRL[c]?.tope && X.controlEnGesto() && !(c === "micro" && guia() && pasoDe().id === "platina") && !(c === "macro" && P.modo === "pasos" && cercaDelFoco())) U.aviso(leeTope(CTRL[c], { alcanza: c !== "micro" || E.modo !== "ocular" || alcanza(), lente: X.lente() })); },      // si el chico ya no alcanza, dice con qué seguir; con 40× y 100× no se manda al grande
    /** la tocaron y no se abrió: para qué sirve y hacia dónde se arrastra */ pinza: (/** @type {string} */ hacia) => U.aviso(DICE.pinza.dice.replace("{hacia}", hacia)),
    paso: () => (enDentro() ? "dentro" : P.cierre ? (P.otra ? "cierre_40" : "cierre") : pasoDe().id), toca, espera: (/** @type {string} */ dice) => U.aviso(dice), tocaParte: H.toca, verDentro, dentro: { reviste: () => VID?.reviste(), de: () => VID, vista: () => VISTAS[vistaD].id, ir: irAVista }, enDentro, conPasos: () => P.activa && (guia() || enDentro()), toco, mirar, seguirPractica,
    mitades: () => P.activa && (enDentro() ? VISTAS[vistaD].id === "pinon" : guia() ? E.modo === "ocular" || X.dedo.mitades(pasoDe().id) : E.modo === "ocular"),
    /** se eligió otra laminilla en Muestras: la de antes va a su caja y se vuelve a tomar */
    abreCaja, otraMuestra: () => { elegida = true; nombre = null; P.guardada = false; BUSCA.olvida(); if (P.modo === "pasos" && P.paso > 2) irAPaso(2); else if (P.modo !== "pasos") modo("libre"); pintar(); },
    /** qué mueve un dedo en lo vacío, según su mitad de la pantalla: uno o dos controles. Lo dice comodidad.json: en el ocular, el chico y el carro, igual para zurdos; en la platina, el grande @returns {string[]} */
    enMitad: (/** @type {number} */ x) => { const izq = x < (innerWidth + columna()) / 2; if (izq && E.modo === "ocular" && acerca()) return ["macro"]; return X.dedo.mitad(E.modo === "ocular" ? "enfocar" : "platina", izq) || [izq !== zurdo() ? "macro" : "micro"]; } };
  return R;
}
