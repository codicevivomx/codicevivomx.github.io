// Demo del microscopio (piloto escolar). Modelo: microscopio.glb (laboratorio, aprobado 3 dic), nodos «micro_*» con
// el pivote en su eje (glTF: Y arriba, el frente del aparato hacia +Z, sin giros salvo el revólver).
// Se maneja como el de verdad: cada control tiene una zona de toque invisible (más grande que la pieza); arrastrar
// sobre ella lo gira o lo mueve (con inercia al soltar), y mientras el dedo está en un control la cámara no gira.
// «Mirar por el ocular»: la cámara viaja al ocular, la viñeta se cierra y se abre el campo; abajo (o a la derecha)
// queda un encuadre 3D fijo de los controles para enfocar sin dejar de mirar, con una guía que resalta qué mover.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { crearCamara, encuadrar, quitarInercia } from "../kit/camara.js";
import { crearDedos, foto } from "../kit/dedos.js";
import { crearQueToca } from "../kit/rayo.js";
import { ordenarToques, pxPorMetro, aPantalla, MIN_PX } from "../kit/toques.js";
import { leeTope } from "../kit/frases.js";
import { crearDedo, crearUnDedo, leerDedo } from "../kit/maitl-dedo.js";
import COMODIDAD from "./comodidad.json" with { type: "json" };
import { crearCalidad, limitarTexturas, detalleLejano, contornosChicos } from "../kit/calidad.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { MUESTRAS, TEJIDO, muestra, contarVisibles, versionFotos, precargarFoto, ponerPlanos, versionPlanos, cargarDibujo, fotoDe } from "./celulas.js";
import { CampoRapido } from "./campo.js";
import { instalarAvisos, reportar } from "../kit/aviso-error.js";
import { prenderSeguro, seguro, vigilarNegro, vigilarVista3d } from "../kit/lienzo-seguro.js";
instalarAvisos("microscopio");
// la bienvenida (primera visita) no hace falta para arrancar: se pide cuando el instrumento ya está (estándar §16)
const bienvenida = (o) => import("../kit/bienvenida.js").then((m) => m.bienvenida(o)).catch((err) => reportar(err, "bienvenida"));
import * as TEX from "./texturas.js";
import { contorno, materialRealce, uSolVista, uAtenuar, LED_ON, LED_OFF, materiales, halo } from "../kit/npr.js";
import { crearTlahcuilo } from "../kit/tlahcuilo.js";
import manifiesto from "./niveles.json" with { type: "json" };
import { crearSesion, filasResumen, llenarResumen } from "../kit/evidencia.js";
import { crearPrueba } from "../kit/prueba.js";
import { crearGuiame, textoDe } from "../kit/guiame.js";
import { crearResaltado, llenarFicha } from "../kit/resaltado.js";
import { crearPerilla, girarPerilla } from "../kit/perillas.js";

// Qué modelo carga cada nivel lo dice niveles.json (Tlahcuilo, docs/tlahcuilo.md §4): aquí no hay nombres de archivo.
// arranque ligero: el paquete ligera empieza a bajar en cuanto carga la página (mientras se lee la portada), no al tocar «Empezar»
const modeloPrevio = fetch(manifiesto.niveles.ligera.archivo).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(r.status))));
modeloPrevio.catch(() => {});
import { luzLED, vibrar, volumenActual } from "../kit/sonido.js";
import { crearRayo } from "./rayo.js";
import { crearMesa } from "./mesa.js";
import { crearLupa } from "./lupa.js";
import { crearCaja, separaCable } from "./cable.js";
import { crearPorDentro } from "./por-dentro.js";
import { crearSonido } from "../kit/caquiztli.js";
import { reflejarEnPagina, leer as leerAjuste } from "../kit/ajustes.js";
import { leerTacto } from "../kit/tacto.js";
import { crearControles, limitarVibracion, VIBRA } from "../kit/maitl-controles.js";
import datosTacto from "./tacto.json" with { type: "json" };
import { crearObjetos } from "./objetos.js";
import { crearPractica, FINO, NITIDO } from "./ojos.js";
import { llega } from "./entrada.js";
// 23 dic · los otros tres motores (docs/receta-conectar-pieza.md): Ollin (óptica), Tlamatini (misterio y predicciones) y Amatl (cuaderno)
import { crearMundo } from "../kit/ollin/nucleo.js";
import { optica } from "../kit/ollin/optica.js";
import FICHA from "../../datos-instrumentos/microscopio.json" with { type: "json" };
import { crearTlamatini } from "../kit/guiame.js";
import { crearCuaderno } from "../kit/cuaderno.js";
import datosTlamatini from "./tlamatini.json" with { type: "json" };

// Enlace para las unidades (pedido de B, 23 dic; docs/microscopio-unidad.md):
//   ?incognita=1    no dice qué muestra es: ni el nombre ni la tinción en botones, guía, foto ni etiqueta de la laminilla
//   ?muestra=<id>   arranca con esa laminilla puesta (cebolla, mejilla, charco…)
//   ?guia=enfocar   Guíame corto: prender, 4×, subir, enfocar, 10× y afinar; se abre solo
// Avisos en document: «muestra-enfocada» (detail = { muestra, aumento } o null) y «guia-terminada» (detail = { guia }).
const ENLACE = new URLSearchParams(location.search);
const INCOGNITA = ENLACE.get("incognita") === "1", GUIA_CORTA = ENLACE.get("guia") === "enfocar";
// El misterio, las predicciones y los descubrimientos que se guardan solos no salen en las capturas y pruebas (?captura=,
// como la tarjeta del misterio y la bienvenida del kit), salvo con «&misterio=1»; tampoco en los modos de la unidad de B.
const CON_MISTERIO = (!ENLACE.has("captura") || ENLACE.get("misterio") === "1") && !INCOGNITA && !GUIA_CORTA;
// 23 dic · la laminilla, el gotero del aceite y el papel para lentes se llevan con la mano (objetos.js, sobre Maitl). En los
// modos de la unidad de B, que solo enfocan, la mesa se queda como estaba.
const CON_OBJETOS = !INCOGNITA && !GUIA_CORTA;
// 27 dic · mirar desde los ojos y usar las dos manos (ojos.js): los ocho cuadros aprobados por Gato. «?ojos=0» lo apaga. En las
// capturas y pruebas (?captura=), igual que el misterio, solo con «&ojos=1»: las pruebas de antes revisan la interfaz de antes.
const CON_OJOS = CON_OBJETOS && ENLACE.get("ojos") !== "0" && (!ENLACE.has("captura") || ENLACE.get("ojos") === "1");
/** @type {ReturnType<typeof crearPractica> | null} */
let OJ = null;
const enPractica = () => !!OJ?.P.activa;
if (INCOGNITA) document.body.classList.add("incognita");
// 17 dic · Caquiztli (docs/sonido.md §0): la pieza dice qué pasó y el motor elige el sonido por material y acción
// (los eventos y sus etiquetas están en kit/sonidos/eventos.js; aquí no se nombra ningún archivo). El volumen y los
// sonidos vetados salen de kit/ajustes.js, igual que letra grande, alto contraste, movimiento y modo clase (en <html>).
// paso: el título del paso de Guíame vigente, para que el registro diga qué sonó en cada paso (kit/sonidos/guiones.js)
const S = crearSonido({ pieza: "microscopio", paso: () => (GUIA.activa ? PASOS[GUIA.paso]?.titulo ?? "¡Listo!" : null) });
reflejarEnPagina();

const $ = (id) => document.getElementById(id);
const limitar = (v, a, b) => Math.min(Math.max(v, a), b);
const suave = (k) => (k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2);

// ---------------------------------------------------------------- fichas (docs/microscopio-tutorial.md)
// cada ficha: [nombre, para qué sirve, cómo se usa, error común]
const FICHAS = {
  micro_ocular: ["Ocular (10×)", "Amplía 10 veces la imagen que forma el objetivo.", "Acerca un ojo sin tocar la lente y deja el otro abierto.", "Tocar la lente con el dedo: la imagen queda con una mancha borrosa."],
  micro_tubo: ["Tubo", "Lleva la imagen del objetivo hasta el ocular.", "No se mueve: solo sostiene el ocular en su lugar.", "Cargar el microscopio por el tubo: se puede desajustar."],
  micro_revolver: ["Revólver", "Cambia el objetivo que queda sobre la muestra.", "Gíralo de lado hasta que haga clic en el objetivo que quieres.", "Dejarlo a medias: ningún objetivo queda alineado y no se ve nada."],
  micro_objetivo_4x: ["Objetivo 4×", "Es el aumento más bajo: 10 × 4 = 40× en total.", "Empieza siempre con él para encontrar la muestra.", "Empezar directo en 40×: el campo es tan chico que no encuentras nada."],
  micro_objetivo_10x: ["Objetivo 10×", "Aumento medio: 10 × 10 = 100× en total.", "Cámbiate a él cuando ya enfocaste con el 4×; afina solo con el tornillo chico (micrométrico).", "Volver a usar el grande (macrométrico): pierdes el enfoque que ya tenías."],
  micro_objetivo_40x: ["Objetivo 40×", "Aumento alto: 10 × 40 = 400× en total; se ven los núcleos.", "Enfoca solo con el tornillo chico (micrométrico): queda a menos de 1 mm de la laminilla.", "Usar el grande (macrométrico): el objetivo choca y rompe la laminilla."],
  micro_objetivo_100x: ["Objetivo 100×", "Aumento máximo: 10 × 100 = 1000× en total.", "Lleva una gota de aceite de inmersión sobre la laminilla (nivel prepa).", "Usarlo sin aceite: la imagen se ve borrosa y oscura."],
  micro_platina: ["Platina", "Sostiene la laminilla sobre el orificio por donde pasa la luz.", "Súbela o bájala con los tornillos de enfoque.", "Subirla mirando por el ocular: el objetivo puede chocar con la laminilla."],
  micro_pinza: ["Pinza", "Sujeta la laminilla para que no se mueva.", "Ábrela, apoya la laminilla contra la mordaza y suéltala con cuidado.", "Soltarla de golpe: la laminilla se puede romper."],
  micro_aceite: ["Aceite de inmersión", "Llena el espacio entre la laminilla y el objetivo de 100× para que la luz no se desvíe y la imagen salga nítida.", "Enfoca a 40×, toca el frasco para poner una gota sobre la laminilla y gira el revólver al 100×.", "Regresar al 40× con aceite en la laminilla: ese objetivo es «seco», se mancha y todo se ve borroso."],
  micro_laminilla: ["Laminilla", "Vidrio delgado donde va la muestra.", "Ponla con la muestra centrada sobre el orificio de la platina.", "Confundir una burbuja con una célula: la burbuja es redonda, de borde negro grueso y centro claro."],
  micro_carro: ["Carro", "Mueve la laminilla con precisión para recorrer la muestra.", "Usa sus dos perillas: una para cada dirección.", "Olvidar que la imagen se mueve al revés y buscar hacia el otro lado."],
  micro_carro_perilla_x: ["Perilla del carro (X)", "Mueve la laminilla a la izquierda y a la derecha.", "Arrástrala de lado; la imagen se mueve al lado contrario.", "Girarla rápido con aumento alto: la muestra se sale del campo."],
  micro_carro_perilla_y: ["Perilla del carro (Y)", "Mueve la laminilla hacia adelante y hacia atrás.", "Arrástrala de lado; la imagen se mueve al revés.", "Moverla sin mirar: pierdes la zona que estabas viendo."],
  micro_condensador: ["Condensador", "Concentra la luz sobre la muestra.", "Déjalo arriba, casi pegado a la platina.", "Bajarlo mucho: la imagen se ve oscura y sin detalle."],
  micro_diafragma_palanca: ["Diafragma", "Regula cuánta luz pasa y el contraste.", "Mueve la palanca hasta que se vean bien los bordes de las células.", "Dejarlo muy abierto (imagen lavada) o muy cerrado (imagen oscura)."],
  micro_tornillo_macro: ["Tornillo macrométrico", "Enfoque grueso: sube y baja la platina varios milímetros.", "Úsalo con 4× y 10×; sube la platina mirando de lado.", "Usarlo con 40× (el objetivo choca con la laminilla) o forzarlo al llegar al tope."],
  micro_tornillo_micro: ["Tornillo micrométrico", "Enfoque fino: mueve la platina muy poco.", "Gíralo despacio mientras miras por el ocular.", "Buscar el enfoque con él desde muy lejos: tardas muchísimo."],
  micro_cremallera: ["Cremallera y piñón", "Convierten el giro de los tornillos en la subida y bajada de la platina: el piñón (rueda dentada del eje) empuja la cremallera (barra dentada). Lo que ves es un esquema: enseña cómo engranan.", "Gira el tornillo grande o el chico: el piñón gira y la cremallera sube o baja con la platina.", "Forzar el tornillo al llegar al tope: se barren los dientes y la platina ya no sube pareja."],
  micro_guia_platina: ["Guía de la platina", "Riel en cola de milano del brazo: la platina se desliza por él sin ladearse.", "No se toca: la platina sube y baja por ella al girar los tornillos.", "Forzar la platina con la mano o apretar el tornillo en el tope: la guía se atora o se desajusta."],
  micro_luz_led: ["Fuente de luz LED", "Ilumina la muestra desde abajo.", "Se prende con el interruptor y se regula con la perilla de intensidad.", "Mirar directo a la luz al máximo: deslumbra."],
  micro_interruptor: ["Interruptor", "Prende y apaga la luz.", "Tócalo; empieza siempre con la intensidad baja.", "Prender con la intensidad al máximo: al mirar todo se ve blanco."],
  micro_perilla_luz: ["Perilla de intensidad", "Regula qué tan fuerte es la luz.", "Arrástrala hacia arriba para subirla, poco a poco.", "Dejarla al máximo: la imagen se lava y cansa la vista."],
  micro_brazo: ["Brazo", "Une la base con la cabeza; por aquí se carga.", "Carga con una mano en el brazo y la otra bajo la base.", "Cargarlo de un solo lado: se ladea y se puede caer."],
  micro_base: ["Base", "Sostiene todo el microscopio y guarda la fuente de luz.", "Ponlo sobre una mesa firme, lejos de la orilla.", "Dejarlo en la orilla de la mesa: se puede caer."],
};

// objetivos en el orden del revólver (k × 90° alrededor de su eje). max: lo más que puede subir la platina sin chocar.
// Ollin (docs/ollin-optica.md; plan en docs/ollin-plan-balanza-microscopio.md): la mesa es el instrumento de la ficha
// (plantilla/datos-instrumentos/microscopio.json). De aquí salen el aumento, el campo que se ve y dónde el objetivo toca
// la laminilla; la mano escribe en un solo lugar (aOllin) y la página lee con OL.ver("micro").
// Sigue en la página, hasta que Gato lo apruebe viéndolo (pasos 6 a 10 del plan): cuánto emborrona el desenfoque (tol),
// el brillo, el 40× manchado y que la platina baje sola al girar el revólver.
const OL = crearMundo({ modulos: [optica], calibracion: {}, semilla: 1 });
OL.optico("micro", FICHA.optica);
const FOCO_UM = FICHA.optica.foco_um;                  // altura de la platina en la que la muestra queda en foco (la página guarda 0 ahí)
// tope de la platina que es del modelo 3D y no de la óptica: con 4× y 10× los objetivos que no se usan libran la
// laminilla y el carro (§11, nada se traspasa). Con 40× y 100× el tope es el contacto con la laminilla: lo da Ollin.
const TOPE_MODELO = [0.004, 0.003, Infinity, Infinity], TOL = [0.0009, 0.00018, 0.00004, 0.00002];   // tol: dibujo del desenfoque (de la página)
const OBJ = FICHA.optica.objetivos.map((_, k) => {     // se le pregunta a Ollin una vez por objetivo, con la muestra en foco
  OL.optico("micro", { objetivo: k, platina_um: FOCO_UM }); OL.darPasos(1);
  const v = OL.ver("micro");
  return { clave: `${v.aumento_objetivo}x`, aum: v.aumento_objetivo, total: v.aumento_total, fov: Math.round(v.campo_mm * 1000),
    max: Math.min(TOPE_MODELO[k], Math.round(v.distancia_libre_um) / 1e6), toca: TOPE_MODELO[k] === Infinity, tol: TOL[k], aceite: !!FICHA.optica.objetivos[k].inmersion };
});
OL.optico("micro", { objetivo: 0, platina_um: 0 }); OL.darPasos(1);
const PLATINA_Y = 0.12, PLATINA_MIN = -0.02, MICRO = FINO.recorre, CARRO_X = 0.025, CARRO_Y = 0.015;
// Dónde empieza la platina (Gato, 1 ene: más abajo). Es lo menos que deja pasar la mano con la laminilla entre la pinza y los objetivos de 10× y 40×, medido con viaje-mano.mjs: a −18.5 mm ya roza la pinza
const INICIO = CON_OJOS ? -0.019 : -0.01;

const E = {
  luz: false, intensidad: 0.3, diafragma: 0.5, rev: 0, revVis: 0, revVel: 0, platina: INICIO, micro: 0, carroX: 0, carroY: 0,
  modo: "normal", arrastrandoRev: false, muestra: "cebolla", macroCrudo: INICIO,
  conocer: false,             // «Usar» (tocar mueve las piezas) o «Conocer» (tocar muestra la ficha)
  polvo: true,                // A3: motas de polvo en el ocular (modo Realista) hasta limpiarlo con papel para lentes
  laminilla: true,            // la laminilla está sobre la platina (Guíame la quita al final)
  mancha: false,              // huella del dedo en la lente: imagen con una mancha borrosa hasta limpiarla
  aceite: false,              // gota de aceite de inmersión sobre la laminilla (para el 100×); se va al quitar la laminilla
  // desde el primer cuadro (16 dic): sin ellos, al arrancar en frío la pinza giraba «NaN», su caja contagiaba al punto
  // que mira la cámara y la vista 3D quedaba vacía (lo cazó «arranque en frío» de la suite)
  pinza: 0, pinzaVuelve: false, lam: 0, pendiente: null,
  lamEn: "platina",           // dónde está la laminilla: «platina», «mano», «caja» o «mesa» (objetos.js)
};
const INICIAL = { luz: false, intensidad: 0.3, diafragma: 0.5, rev: 0, revVis: 0, revVel: 0, revT: 0, revInicio: 0, platina: INICIO, micro: 0,
  carroX: 0, carroY: 0, arrastrandoRev: false, macroCrudo: INICIO, revClic: true, laminilla: true, mancha: false,
  pinza: 0, pinzaVuelve: false, lam: 0, pendiente: null };
// con los ocho cuadros llega con el 10×, la luz apagada y la laminilla en su caja (el reto empieza como siempre: 4× y puesta)
const LLEGA = CON_OJOS ? { rev: 1, revVis: 1, laminilla: false, lam: 1, intensidad: 0.85 } : {};      // 0.85: con el diafragma a la mitad, el fondo del campo sale blanco
// pinza: 0 cerrada … 1 abierta (en su tope); lam: 0 en la platina … 1 afuera
const objActual = () => ((Math.round(E.rev) % 4) + 4) % 4;
// La mano → el mundo, en un solo lugar: la página guarda metros desde el foco; Ollin, micrómetros desde abajo.
// pedida: hasta dónde quiere subir el tornillo grande (sin recortar: si el objetivo toca la laminilla, Ollin detiene la
// platina y avisa «toca_laminilla»). Sin ella va la platina de la página, que ya está dentro de sus topes.
let ollinRoto = false;
function aOllin(pedida = null) {
  const k = objActual(), cabe = E.platina + E.micro <= OBJ[k].max + 1e-9;      // a media vuelta del revólver el objetivo nuevo aún no entra
  // sin pedida, la platina solo se escribe si cambió: reescribirla al ras del tope le borraría a Ollin que el objetivo
  // sigue tocando la laminilla (y el siguiente empujón contaría otro choque)
  const um = pedida === null ? Math.min(FOCO_UM + (E.platina + E.micro) * 1e6, FOCO_UM + OBJ[k].max * 1e6 - 1e-3) : FOCO_UM + (pedida + E.micro) * 1e6;
  const igual = pedida === null && Math.abs(um - OL.ver("micro").platina_um) < 2e-3;
  try {
    OL.optico("micro", { ...(cabe || pedida !== null ? { objetivo: k } : {}), ...(igual ? {} : { platina_um: um }), iris: limitar(E.diafragma, 0, 1), lampara: E.luz ? limitar(E.intensidad, 0, 1) : 0, aceite: !!(E.aceite && E.laminilla) });
    OL.darPasos(1);
  } catch (err) { if (!ollinRoto) { ollinRoto = true; reportar(err, "óptica (Ollin)"); } }
  return OL.ver("micro");
}

// ---------------------------------------------------------------- controles directos y sus zonas de toque
// zonas: [x, y, z, radio] (esfera) o [x, y, z, radio, alto] (disco de eje Y), en el marco local del nodo (sobre su eje)
const CONTROLES = {
  macro: { nodo: "micro_tornillo_macro", zonas: [[0.026, 0, 0, 0.029], [-0.026, 0, 0, 0.029]] },
  micro: { nodo: "micro_tornillo_micro", zonas: [[0.043, 0, 0, 0.021], [-0.043, 0, 0, 0.021]] },
  revolver: { nodo: "micro_revolver", zonas: [[0, 0.012, 0, 0.045]] },
  carroY: { nodo: "micro_carro_perilla_y", zonas: [[0, 0, 0, 0.021, 0.0095]] },      // discos apilados: no se enciman
  carroX: { nodo: "micro_carro_perilla_x", zonas: [[0, -0.0005, 0, 0.028, 0.0095]] },   // más ancho: asoma debajo de la de arriba
  diafragma: { nodo: "micro_diafragma_palanca", zonas: [[0.017, 0, 0.027, 0.017]] },
  intensidad: { nodo: "micro_perilla_luz", zonas: [[0.007, 0, 0, 0.022]] },
  interruptor: { nodo: "micro_interruptor", zonas: [[0.004, 0, 0, 0.021]] },
  pinza: { nodo: "micro_pinza", zonas: [[-0.0045, 0, 0.014, 0.008]] },                          // el brazo curvo de la pinza
  laminilla: { nodo: "micro_laminilla", zonas: [[0.031, 0.0007, 0, 0.009], [-0.031, 0.0007, 0, 0.009]] },   // sus orillas
  aceite: { nodo: "micro_aceite", zonas: [[0, 0.024, 0, 0.024]] },                             // el frasco gotero, junto a la base
};
// §12: la laminilla se quita y se pone con la mano. La pinza gira sobre su resorte (abre hasta su tope y ahí se queda);
// con la pinza abierta, la laminilla se desliza por una orilla hacia el frente (o hacia adentro para ponerla).
const PINZA_ANG = 0.9, LAM_Z = 0.062, LAM_CENTRO = 0.016;          // rad · m hacia el frente · media zona de la muestra (no se toca)
// afuera = hacia el frente de la platina (hacia quien la usa): por ahí no hay nada en el camino (§11)
const laminillaMovible = () => E.pinza > 0.5 || E.lam > 0 || !E.laminilla;
function vectorMano(c) {              // px de pantalla por unidad (0…1) de la pinza o la laminilla, donde están ahora
  const k = c === "pinza" ? E.pinza : E.lam, h = 0.05, k0 = Math.min(k, 1 - h);
  const a = puntoMano(c, k0).project(camara), b = puntoMano(c, k0 + h).project(camara);
  const r = renderer.domElement.getBoundingClientRect();
  return { vx: (b.x - a.x) / 2 * r.width / h, vy: -(b.y - a.y) / 2 * r.height / h };
}
function avance(c, dx, dy) {          // cuánto avanza con el arrastre (px → 0…1), según cómo se ve en pantalla
  const { vx, vy } = vectorMano(c), n2 = vx * vx + vy * vy;
  return n2 < 1 ? 0 : (dx * vx + dy * vy) / n2;
}
function puntoMano(c, k) {            // punto del mundo que lleva la mano: la punta de la pinza o el centro de la laminilla
  const n = c === "pinza" ? partes.micro_pinza : partes.micro_laminilla;
  if (c === "pinza") {
    const q = n.userData.q0.clone().multiply(qTmp.setFromAxisAngle(EJE_Y, k * PINZA_ANG));
    return n.parent.localToWorld(new THREE.Vector3(-0.0085, 0, 0.022).applyQuaternion(q).add(n.position));
  }
  return n.parent.localToWorld(n.userData.p0.clone().setZ(n.userData.p0.z + k * LAM_Z));
}
let avisoPinza = 0;
// Tacto real (19 dic; docs/maitl-tacto.md): la fricción de cada control es un dato de tacto.json. Con fricción 1 se
// detiene en cuanto se suelta (un tornillo real no sigue girando solo: auditoría de C); con menos, sigue y frena.
const TACTO = leerTacto(datosTacto);
// Controles (Maitl etapa 2, 21 dic · kit/maitl-controles.js): la fricción, las muescas del revólver y los topes salen de
// tacto.json. La página solo dice cuánto avanza el dedo (px → unidades del control) y qué pasa cuando el valor cambia.
// La pinza y la laminilla siguen aquí: entran a Maitl con los agarres (etapa 4).
const CEDE = 2 * Math.PI / 180;                        // lo que se dobla un control contra su tope duro
const VALOR_DE = { macro: () => E.macroCrudo, micro: () => E.micro, revolver: () => E.rev, carroX: () => E.carroX, carroY: () => E.carroY, diafragma: () => E.diafragma, intensidad: () => E.intensidad };
// El carro no deja salir la muestra del campo (limitarCarro: una elipse en el marco de la muestra). Su tope de verdad es
// ese, no el recorrido de la platina: aquí se calcula para un eje con el otro quieto, y Maitl avisa y vibra ahí.
function topeCarro(eje) {
  const F = topeFoto(); if (F) { const l = F.tope[eje === "carroX" ? 0 : 1] * 1e-6; return [-l, l]; }
  const d = TACTO.controles[eje], m = muestra(E.muestra), cg = Math.cos(m.giro), sg = Math.sin(m.giro);
  const L = m.limite || TEJIDO;      // la muestra completa, hasta su orilla (Gato, 31 dic; antes, el 70 %)
  const enX = eje === "carroX", otro = -(enX ? E.carroY : E.carroX) * 1e6;        // µm, como en limitarCarro
  const a0 = enX ? cg : sg, a1 = enX ? -sg : cg, b0 = enX ? otro * sg : otro * cg, b1 = enX ? otro * cg : -otro * sg;
  const A = (a0 / L.rx) ** 2 + (a1 / L.ry) ** 2, B = 2 * (a0 * b0 / L.rx ** 2 + a1 * b1 / L.ry ** 2), C = (b0 / L.rx) ** 2 + (b1 / L.ry) ** 2 - 1;
  const disc = B * B - 4 * A * C;
  if (!(A > 0) || !(disc > 0)) return null;                                       // el otro eje ya está en la orilla: se queda con lo que tenía
  const r = Math.sqrt(disc), w1 = (-B - r) / (2 * A), w2 = (-B + r) / (2 * A);
  return [Math.max(d.min, -Math.max(w1, w2) * 1e-6), Math.min(d.max, -Math.min(w1, w2) * 1e-6)];
}
const TOPES_DE = { macro: () => [PLATINA_MIN, OBJ[objActual()].max - E.micro], micro: () => [-MICRO, Math.min(MICRO, OBJ[objActual()].max - E.platina)],   // los que dependen del objetivo
  carroX: () => topeCarro("carroX"), carroY: () => topeCarro("carroY") };                                                                             // y los de la muestra
// en la práctica, el recorrido que pide el paso cabe en un movimiento del pulgar (dedo.arrastre_px): sin eso, el grande pide 250 px (1 cm) y el chico 300 (sus 0.6 mm)
const rapidez = (c, px) => (OJ?.conPasos() && objActual() === 0 ? DEDO.rapidez(c, px) : 1);
const AVANCE_DE = { macro: (dx, dy) => -dy * 0.00004 * rapidez("macro", -INICIO / 0.00004),      // 100 px ≈ 4 mm; con 4× y 10× «agarra» el foco al pasar cerca
  // fino: 100 px ≈ 0.2 mm (una vuelta). En la práctica, despacio cerca del foco y rápido lejos: lo nítido nunca se brinca, tampoco a 40× (kit/maitl-fino.js)
  micro: (dx, dy) => (OJ?.conPasos() ? FINO.avanza(E.platina + E.micro - corre(), -dy, justo()) : -dy * 0.000002),
  revolver: (dx) => sentidoRevolver() * dx / pxPorLente(), carroX: (dx) => dx * 0.0001, carroY: (dx) => dx * 0.0001, diafragma: (dx) => dx / 160, intensidad: (dx, dy) => -dy / 160 };
// el disco sigue al dedo: un cuarto de vuelta pide el mismo arco que se ve en la pantalla. Con 110 px fijos, por su cuenta se ve chico (72 px) y un arrastre de 40 lo giraba un poco y lo regresaba (D, 1 ene)
const DISCO_M = 0.034, LENTE_PX = [48, 110];
function pxPorLente() { const r = DISCO_M * pxPorMetro(camara, renderer.domElement, partes.micro_revolver.getWorldPosition(new THREE.Vector3())); return r ? limitar(r * Math.PI / 2, LENTE_PX[0], LENTE_PX[1]) : LENTE_PX[1]; }
// los objetivos van hacia donde va el dedo (28 dic, G): se mira hacia qué lado de la pantalla corre el que está más cerca de la cámara
function sentidoRevolver() {
  const c = partes.micro_revolver.getWorldPosition(new THREE.Vector3()), e = new THREE.Vector3(0, 1, 0).applyQuaternion(partes.revolver0).applyQuaternion(partes.micro_revolver.parent.getWorldQuaternion(new THREE.Quaternion()));
  const p = ["4x", "10x", "40x", "100x"].map((n) => partes[`micro_objetivo_${n}`].getWorldPosition(new THREE.Vector3())).sort((a, b) => a.distanceTo(camara.position) - b.distanceTo(camara.position))[0];
  const q = p.clone().addScaledVector(e.cross(p.clone().sub(c)), -0.01); return q.project(camara).x >= p.project(camara).x ? 1 : -1;
}
const vibraControl = limitarVibracion(vibrar);         // catálogo de Maitl: tope 18 ms, muesca 6 ms, nunca más de 8 por segundo
const CT = crearControles(Object.values(TACTO.controles).filter((c) => VALOR_DE[c.id]), {
  alCambiar(c, v) {
    if (poniendoAlDia) return;                           // la página ya tiene ese valor: solo se lo está diciendo al control
    if (c === "macro" && OJ?.conPasos()) { E.macroCrudo = altoCerca(v); moverPlatina(E.macroCrudo); }      // el grande lo deja cerca: el chico termina
    else if (c === "macro") { E.macroCrudo = v; const z = AGARRE[objActual()]; moverPlatina(z && Math.abs(v + E.micro - corre()) < z ? corre() - E.micro : v); }
    else if (c === "micro") moverMicro(v);
    else if (c === "revolver") { E.rev = v; E.revVis = v; E.revVel = 0; }
    else if (c === "carroX" || c === "carroY") { E[c] = v; limitarCarro(); }
    else E[c] = v;
  },
  alTope(c, lado) { anotaAviso("tope", c, lado); vibraControl(VIBRA.tope); if (!poniendoAlDia) OJ?.tope(c); },   // un solo dueño del aviso de tope: una vibración por llegada
  alDejarTope(c, lado) { anotaAviso("dejar", c, lado); },
  alMuesca(c, p) { anotaAviso("muesca", c, p); if (c === "revolver" && E.arrastrandoRev) { S.suena("revolver.encaja"); vibraControl(VIBRA.muesca); } },   // un clic por objetivo al arrastrar
  alForzado(c, lado) { anotaAviso("forzado", c, lado); if (c === "macro") sesion.error("tope"); },   // forzar el tornillo en el tope (Resumen): un error por llegada
});
const AVISOS_CT = [];                                  // los últimos avisos de los controles, para las pruebas (__demo.maitl())
function anotaAviso(que, c, dato) { AVISOS_CT.push([que, c, dato]); if (AVISOS_CT.length > 400) AVISOS_CT.shift(); }
// el estado lo pudieron mover otros (reinicio, guía, el foco que agarra, el carro que no deja salir la muestra): antes de
// empujar, el control toma el valor y los topes de ahora, sin avisos
let poniendoAlDia = false;
function alDia(c) {
  poniendoAlDia = true;
  const t = TOPES_DE[c]?.(); if (t && t[0] < t[1]) CT.limites(c, t[0], t[1]);
  const v = VALOR_DE[c](); if (v !== CT.valor(c)) CT.poner(c, v, { motivo: "reinicio" });
  poniendoAlDia = false;
}
// En los ocho cuadros el tornillo grande hace alto justo donde sigue el chico, una vez por gesto y venga de arriba o de abajo:
// aunque el dedo siga de largo, la platina no llega al tope. Para pasarse hay que soltar y volver a girar.
// Ya detenido, para regresar hay que girar a propósito (SALE): el temblor del dedo al levantarse lo sacaba 0.2 mm y la práctica pedía
// «Baja un poco» otra vez (Gato, 31 dic). Y si se suelta a medio milímetro o menos, se asienta en su lugar.
let altoHacia = 0, altoSale = 0, tBoton = 0;           // hacia dónde iba cuando hizo alto (0: no ha hecho); lo que lleva de regreso; el último toque de − o +
const SALE = 0.0006, ASIENTA = 0.0005;
function altoCerca(v) {
  const y = FINO.alto, de = E.platina;      // no depende del chico: si ya lo giraron, le sigue alcanzando para enfocar (G, 28 dic)
  if (OBJ[objActual()].toca) return v;
  if (altoHacia) {      // de regreso sí se mueve, pasado el temblor
    altoSale = Math.max(0, altoSale - (v - de) * altoHacia); if (altoSale <= SALE) return y;
    const sale = y - altoHacia * (altoSale - SALE); altoHacia = 0; return sale;
  }
  if (Math.abs(de - y) > 1e-7 && (de - y) * (v - y) <= 0) { altoHacia = Math.sign(v - de); altoSale = 0; vibraControl(VIBRA.muesca); return y; }
  return v;
}
const tomarControl = (c) => { if (VALOR_DE[c]) { if (c === "macro") altoHacia = 0; alDia(c); CT.tomar(c); } };
const soltarControl = (c) => {
  if (!VALOR_DE[c]) return; CT.soltar(c);
  if (c === "macro" && OJ?.conPasos() && !OBJ[objActual()].toca && E.platina !== FINO.alto && Math.abs(E.platina - FINO.alto) <= ASIENTA) { E.macroCrudo = FINO.alto; moverPlatina(FINO.alto); }
};

function arrastrarControl(c, dx, dy) {   // dx, dy: px desde el último movimiento
  if (GUIA.activa) GUIA.usado[c] = true;
  if (VALOR_DE[c]) { alDia(c); CT.empujar(c, AVANCE_DE[c](dx, dy)); }
  else if (c === "pinza") { E.pinzaVuelve = false; E.pinza = limitar(E.pinza + avance("pinza", dx, dy), 0, 1); }
  else if (c === "laminilla") {
    if (E.pinza < 0.5) {               // con la pinza cerrada la laminilla no se mueve
      if (performance.now() - avisoPinza > 3000) { avisoPinza = performance.now(); aviso("Primero abre la pinza: arrástrala hasta su tope."); }
    } else {
      E.lam = limitar(E.lam + avance("laminilla", dx, dy), 0, 1);
      if (E.lam > 0.02 && E.laminilla) E.laminilla = false;          // ya no está sobre el orificio: el campo se queda sin muestra
    }
  }
  cambio();
}

// ---------------------------------------------------------------- escena
// calidad automática (kit/calidad.js, estándar §16): en un cel débil baja la resolución del lienzo y de los oculares, las
// texturas y el detalle lejano; los controles, la física, el Guíame y los sonidos son los mismos en las tres calidades
let nivelCampo = "";
const CAL = crearCalidad({ alCambiar: (p, Q) => {
  const otro = nivelCampo !== Q.nivel; nivelCampo = Q.nivel;      // si solo baja la nitidez del 3D, el campo del ocular no cambia: no se vuelve a pintar
  renderer.setPixelRatio(dprLienzo());
  if (escena.children.length) { contornosChicos(escena, p.contornoMin); ajustar(); if (otro) for (const oc of OCULARES) oc.clave = null; cambio(); }
  TLA?.alCambiarCalidad(Q.nivel, Q.historia.at(-1)?.razon || "calidad");     // Tlahcuilo cambia de malla y de material, sin recargar
} });
/** @type {any} Tlahcuilo: el dueño de cómo se ve el modelo (se crea abajo, con el esqueleto) */
let TLA = null;
nivelCampo = CAL.nivel; CAL.ahoraNo = () => E.modo === "viaje" || !!OJ?.O.viajando();
const renderer = new THREE.WebGLRenderer({ antialias: CAL.p.antialias, alpha: true });
renderer.setPixelRatio(CAL.dpr());
renderer.setClearColor(0x000000, 0);
// 11 dic (cel de Gato): el 3D chico bajo el ocular se dibuja a la resolución real de la pantalla (hasta 3 px por px de
// CSS), sea cual sea la calidad automática: en «ligera» se veía borroso. Es chico y solo se dibuja cuando algo cambia.
function dprLienzo() { return E.modo === "ocular" && !enPractica() ? Math.min(globalThis.devicePixelRatio || 1, 3) : CAL.dpr(); }
const escena = new THREE.Scene();
const camara = new THREE.PerspectiveCamera(30, 1, 0.005, 10);
const SOL = new THREE.Vector3(-0.5, 0.78, 0.55).normalize();   // como el laboratorio: arriba, adelante e izquierda
let controles;

const VISTAS = {     // acercamientos: hacia dónde mira, desde qué dirección y cuánto debe caber (m)
  completa: { t: [0, 0.13, 0], d: [1, 0.95, 1], tam: 0.2 },
  tornillos: { t: [0.03, 0.085, -0.05], d: [1, 0.3, 0.55], tam: 0.14 },
  revolver: { t: [0, 0.155, 0.005], d: [0.35, 0.3, 1], tam: 0.1 },
  platina: { t: [0.015, 0.115, 0], d: [0.5, 1.1, 1], tam: 0.12 },
  luz: { t: [0.045, 0.06, 0.0], d: [1, 0.45, 0.6], tam: 0.15 },
  mesa: { t: [0, 0.125, 0.06], d: [0.5, 0.8, 1.2], tam: 0.27 },      // con algo en la mano: del ocular a la caja, el frasco y el papel
};
// encuadre fijo de los controles mientras se mira por el ocular: lateral derecho y cercano
const LATERAL = { t: [0.043, 0.062, -0.008], d: [1, 0.25, 0.3], caja: [0.155, 0.165] };   // caja: ancho y alto que deben caber (m)
let viaje = null, vistaNormal = "completa", orbitado = false, tInicio = 0, CAM = null;

function distPara(tam) {
  const vfov = THREE.MathUtils.degToRad(camara.fov);
  const hfov = 2 * Math.atan(Math.tan(vfov / 2) * camara.aspect);
  return tam / Math.sin(Math.min(vfov, hfov) / 2) * (camara.aspect < 1 ? 0.72 : 1.04);
}
function distCaja(w, h) {
  const t = Math.tan(THREE.MathUtils.degToRad(camara.fov) / 2);
  return Math.max(h / 2 / t, w / 2 / (t * camara.aspect)) * 1.05;
}
function poseVista(nombre) {
  const v = VISTAS[nombre], t = new THREE.Vector3(...v.t);
  return { p: t.clone().addScaledVector(new THREE.Vector3(...v.d).normalize(), distPara(v.tam)), t };
}
// el microscopio de lado bajo el ocular: caben completos todos sus controles (del revólver al interruptor), mida lo que
// mida el celular (kit v3: ningún mensaje pide tocar algo que no se ve)
const PIEZAS_LATERAL = ["revolver", "macro", "micro", "diafragma", "intensidad", "interruptor", "pinza"];
function poseLateral() {
  const e = partes.micro_revolver && encuadrar(camara, PIEZAS_LATERAL.map((c) => partes[CONTROLES[c].nodo]), LATERAL.d, 0.92);
  if (e) return e;
  const t = new THREE.Vector3(...LATERAL.t);
  return { p: t.clone().addScaledVector(new THREE.Vector3(...LATERAL.d).normalize(), distCaja(...LATERAL.caja)), t };
}
// 11 dic (cel de Gato): bajo el ocular el 3D chico se maneja como el grande: un dedo en vacío gira la vista, dos dedos
// acercan o alejan, con límites alrededor del encuadre lateral para no perder el microscopio (como el estereoscópico).
// Con Guíame, cada paso lleva la cámara a la pieza que hay que mover, con lo de alrededor para ubicarla; «Ver todo» regresa.
const CERCA_PASO = {
  tornillos: { piezas: ["macro", "micro", "diafragma"], d: [1, 0.3, 0.35], margen: 0.72 },
  revolver: { piezas: ["revolver"], d: [1, 0.45, 0.55], margen: 0.6 },
  luz: { piezas: ["intensidad", "interruptor"], d: [1, 0.5, 0.6], margen: 0.6 },
  diafragma: { piezas: ["diafragma", "macro"], d: [1, 0.15, 0.25], margen: 0.66 },
  carro: { piezas: ["carroX", "carroY"], d: [1, 0.35, 0.3], margen: 0.55 },
  platina: { piezas: ["pinza", "laminilla"], d: [0.6, 1, 0.8], margen: 0.66 },
  aceite: { piezas: ["aceite", "revolver"], d: [1, 0.45, 0.8], margen: 0.7 },
};
const GRUPO_PASO = { macro: "tornillos", micro: "tornillos", revolver: "revolver", intensidad: "luz", interruptor: "luz",
  diafragma: "diafragma", carroX: "carro", carroY: "carro", pinza: "platina", laminilla: "platina", aceite: "aceite" };
// uso libre bajo el ocular (cel): más cerca todavía, solo el mando que pide la pista y su vecino del mismo eje
const CERCA_LIBRE = {
  tornillos: { piezas: ["macro", "micro"], d: [1, 0.3, 0.35], margen: 0.86 },
  carro: { piezas: ["carroX", "carroY"], d: [1, 0.35, 0.3], margen: 0.8 },
  diafragma: { piezas: ["diafragma", "macro"], d: [1, 0.15, 0.25], margen: 0.86 },
};
function poseCercaPaso(control) {
  const g = GRUPO_PASO[control], c = (!GUIA.activa && CERCA_LIBRE[g]) || CERCA_PASO[g], nodos = c && c.piezas.map((n) => partes[CONTROLES[n].nodo]).filter(Boolean);
  return (nodos?.length && encuadrar(camara, nodos, c.d, c.margen)) || null;
}
let NORMAL_LIM = null;
function ponerCerca(todo = false, dur = 0, control = GUIA.activa ? guiaActual?.control : null) {
  const base = poseLateral(), paso = !todo && control ? poseCercaPaso(control) : null, p = paso || base;
  const dist = (q) => q.p.distanceTo(q.t), azDe = (q) => Math.atan2(q.p.x - q.t.x, q.p.z - q.t.z);
  const polDe = (q) => Math.acos(THREE.MathUtils.clamp((q.p.y - q.t.y) / dist(q), -1, 1));
  NORMAL_LIM ||= { minDistance: controles.minDistance, maxDistance: controles.maxDistance, maxPolarAngle: controles.maxPolarAngle };
  const az = azDe(base), azp = azDe(p), pol = polDe(p);
  Object.assign(controles, { enabled: true, minDistance: Math.min(dist(base) * 0.4, dist(p) * 0.9), maxDistance: dist(base) * 1.2,
    minPolarAngle: Math.min(0.3, pol - 0.1), maxPolarAngle: Math.max(1.55, pol + 0.1),
    minAzimuthAngle: Math.min(az - 1.2, azp - 0.3), maxAzimuthAngle: Math.max(az + 1.2, azp + 0.3) });
  if (dur) { viajar(p, dur); return; }
  quitarInercia(controles);           // sin la inercia que traía el dedo (si no, después de «Ver todo» sigue girando)
  ponerCamara(p);
  sucio3d = true;
}
function quitarCerca() {             // de vuelta a la vista normal: los límites de siempre
  if (!NORMAL_LIM) return;
  Object.assign(controles, NORMAL_LIM, { minPolarAngle: 0, minAzimuthAngle: -Infinity, maxAzimuthAngle: Infinity });
  CAM?.limites();
}
function poseOjo() {                 // justo encima del ocular, mirando por el tubo
  const o = partes.micro_ocular.getWorldPosition(new THREE.Vector3());
  const eje = new THREE.Vector3(0, 0.7071, 0.7071);
  return { p: o.clone().addScaledVector(eje, 0.06), t: o.clone().addScaledVector(eje, -0.02) };
}
function ponerCamara(pose) {
  camara.position.copy(pose.p);
  if (controles) { controles.target.copy(pose.t); controles.update(); }
  camara.lookAt(pose.t);
}
function irA(nombre, inmediato = false) {
  ajustar();
  orbitado = false;
  vistaNormal = nombre;
  document.querySelectorAll("#vistas button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.vista === nombre)));
  if (nombre === "mesa") CAM?.limites();              // la mesa se ve de más lejos: el tope sube antes de ir y baja al volver
  viajar(poseVista(nombre), inmediato ? 0 : 850, () => { if (E.modo === "normal") CAM?.limites(); });
}
function viajar(pose, dur, alTerminar) {
  OJ?.O.detener();                      // si los ojos iban a otro lado, manda este viaje
  if (viaje?.alTerminar) { const f = viaje.alTerminar; viaje = null; f(); }   // un viaje nuevo no deja colgado al anterior
  if (!dur) { ponerCamara(pose); viaje = null; alTerminar?.(); return; }
  viaje = { t0: performance.now(), dur, p0: camara.position.clone(), p1: pose.p, q0: (controles?.target || pose.t).clone(), q1: pose.t, alTerminar };
}

// ---------------------------------------------------------------- modelo
const partes = {}, zonas = [], tocables = [], realces = {};
const GROSOR = { micro_base: 0.0011, micro_brazo: 0.0011, micro_platina: 0.001, micro_tubo: 0.0009, micro_tornillo_macro: 0.0009 };
// de frente, el resplandor se cortaba en línea recta contra la base: mirando desde los ojos va acostado sobre ella
/** @type {(sinFrasco: boolean) => void} */ let pisadas = () => {};
// Sobre la base blanca queda poco margen antes del blanco puro: con el de siempre se veía un disco de orilla dura. Este es blanco como el LED, tenue y se acaba poco a poco.
function haloSuave() { const c = document.createElement("canvas"); c.width = c.height = 128; const g = /** @type {CanvasRenderingContext2D} */ (c.getContext("2d")), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); for (let i = 0; i <= 12; i++) r.addColorStop(i / 12, `rgba(255,255,255,${(0.26 * Math.cos(Math.PI / 2 * i / 12) ** 3).toFixed(4)})`); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); }
const COMO_BRILLA = { map: CON_OJOS ? haloSuave() : halo(), color: 0xeef4ff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
const brillo = CON_OJOS ? new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial(COMO_BRILLA)) : new THREE.Sprite(new THREE.SpriteMaterial(COMO_BRILLA));
brillo.scale.set(0.07, 0.07, 1);

const ALIAS = { micro_pinon: "micro_cremallera",     // el piñón comparte ficha con la cremallera
  micro_aceite_gotero: "micro_aceite", micro_aceite_tapa: "micro_aceite" };   // y el gotero y su tapa, con el frasco (se mueven aparte)
function parteDe(o) {
  while (o) { const n = ALIAS[o.name] || o.name; if (FICHAS[n]) return n; o = o.parent; }
  return null;
}

// Frasco gotero de aceite de inmersión (13 dic): no viene en el GLB; se arma aquí con los mismos materiales cv_* del
// modelo (vidrio ámbar, etiqueta crema, tapa negra con su gotero de goma), junto a la base, del lado del interruptor.
// Modelo real: frasco gotero de vidrio ámbar de 30 mL, como los de aceite de inmersión de laboratorio escolar.
let gotaAceite = null;
let CUARTO = /** @type {ReturnType<typeof crearMesa> | null} */ (null);      // la mesa lila y el cuarto borroso (mesa.js). «?cuarto=0» lo apaga, para medir
let RAYO = /** @type {ReturnType<typeof crearRayo> | null} */ (null);      // el foco, el orificio y el rayo encendidos (rayo.js)
// El esqueleto (los nodos con nombre del manifiesto) existe desde el primer momento: de él cuelga todo lo que la página
// usa para trabajar (zonas de toque, la gota, el brillo de la luz). Lo que se ve lo cuelga Tlahcuilo, nivel por nivel.
function prepararEsqueleto() {
  for (const [n, o] of Object.entries(TLA.nodos)) if (FICHAS[n] || ALIAS[n]) partes[n] = o;
  for (const c of Object.keys(CONTROLES)) realces[c] = { material: materialRealce(), mallas: [] };
  // la gota sobre el cubreobjetos (no se toca; se ve al poner el aceite)
  gotaAceite = new THREE.Mesh(new THREE.SphereGeometry(0.0032, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xe9c46a, transparent: true, opacity: 0.78, depthWrite: false }));
  gotaAceite.scale.y = 0.35; gotaAceite.visible = false; gotaAceite.name = "gota_aceite";
  const invisible = new THREE.MeshBasicMaterial({ visible: false });
  for (const [control, c] of Object.entries(CONTROLES)) {
    for (const [x, y, z, r, h] of c.zonas) {
      const z_ = new THREE.Mesh(h ? new THREE.CylinderGeometry(r, r, h, 16) : new THREE.SphereGeometry(r, 12, 8), invisible);
      z_.position.set(x, y, z);
      z_.userData.control = control; z_.userData.radio = r;
      partes[c.nodo].add(z_);
      zonas.push(z_);
    }
  }
  partes.revolver0 = partes.micro_revolver.quaternion.clone();
  partes.micro_laminilla.add(gotaAceite); gotaAceite.position.set(0, 0.0014, 0);   // sobre el cubreobjetos (1.37 mm en el deluxe)
  for (const n of GUARDADOS) if (TLA.nodos[n]) TLA.nodos[n].visible = false;
  partes.micro_luz_led.add(brillo);
  if (CON_OJOS) RAYO = crearRayo({ led: partes.micro_luz_led, platina: partes.micro_platina, muestra: (escena.updateMatrixWorld(true), partes.micro_laminilla.getWorldPosition(new THREE.Vector3())), condensador: () => TLA.vestidos[TLA.nivel]?.mallas.filter((/** @type {any} */ o) => parteDe(o) === "micro_condensador") || [] });
  if (CON_OJOS && new URLSearchParams(location.search).get("cuarto") !== "0") CUARTO = crearMesa({ lienzo: $("lienzo"), camara, cambio: () => cambio(), nitido: () => (CAL.nivel === "ligera" ? 0.6 : TLA.nivel === "deluxe" ? Math.min(1.5, devicePixelRatio || 1) : 1) });
  brillo.position.set(0, 0.006, 0);
  if (CON_OJOS) { escena.updateMatrixWorld(true); const q = partes.micro_luz_led.getWorldPosition(new THREE.Vector3()); q.y = 0.0328; brillo.position.copy(partes.micro_luz_led.worldToLocal(q)); }
}
const nodoControl = Object.fromEntries(Object.entries(CONTROLES).map(([c, d]) => [d.nodo, c]));
const bajo = (o, nombre) => { for (; o; o = o.parent) if (o.name === nombre) return true; return false; };
// Lo que el modelo trae en la mesa y la página todavía no sabe usar (quitar la funda; en los modos de la unidad, también la
// caja y el papel): se queda guardado, sin dibujarse ni tocarse, hasta que tenga su interacción.
const DE_MESA = ["micro_funda", "micro_caja_laminillas", "micro_papel_seda"];
const CAJA_LAM = "micro_caja_laminillas";
const GUARDADOS = CON_OBJETOS ? ["micro_funda"] : DE_MESA;
const guardado = (o) => GUARDADOS.some((n) => bajo(o, n)), deMesa = (o) => DE_MESA.some((n) => bajo(o, n));
// En cel la caja y el papel no caben en las demás vistas: quedaban cortados detrás de los botones. Se ven en «Mesa», mientras
// la cámara va o viene de ella y siempre que algo esté fuera de su lugar; en pantallas anchas, siempre.
let mesaALaVista = true;
function listarTocables(V) {
  tocables.length = 0;
  tocables.push(...V.mallas.filter((o) => !guardado(o) && !V.datos.guardada.includes(o) && (mesaALaVista || !deMesa(o))), ...(mesaALaVista && OBJETOS ? OBJETOS.tocables() : []));
}
function cuidarMesa() {
  const r = renderer.domElement, ver = CON_OJOS || r.clientWidth >= r.clientHeight || vistaNormal === "mesa" || !!OBJETOS.M.sostiene() || !OBJETOS.enOrden() || (mesaALaVista && !!viaje);
  if (ver === mesaALaVista) return;
  mesaALaVista = ver;
  for (const n of DE_MESA) if (!GUARDADOS.includes(n) && TLA.nodos[n]) TLA.nodos[n].visible = ver;
  OBJETOS.mostrarPapel(ver);
  const V = TLA.vestidos[TLA.nivel]; if (V) listarTocables(V);
  sucio3d = true;
}
/** @type {ReturnType<typeof crearObjetos> | null} los objetos que se llevan con la mano */
let OBJETOS = null;
const CAJA = crearCaja(escena);      // la caja del contacto: en la portada no está (entrada.js)
const ponCaja = (/** @type {number} */ k) => { CAJA.pon(k); CUARTO?.tono("caja", k); cambio(); };      // con su sombra al pie
function crearPintor() {
  TLA = crearTlahcuilo({
    manifiesto: CON_OJOS ? { ...manifiesto, luz: null } : manifiesto,      // el rayo de la práctica (rayo.js) reemplaza al cono de deluxe: los dos encimados se veían con picos
    renderer, escena, camara, calidad: CAL, previo: { ligera: modeloPrevio }, sol: SOL, pedirCuadro: () => cambio(),
    leer: (datos) => new Promise((ok, mal) => new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parse(datos, "", (g) => { limitarTexturas(g.scene, CAL.p.texturas); ok(g.scene); }, mal)),
    ocupado: () => dedosAbajo > 0 || !!gesto || !!viaje,
    // el grosor de la tinta lo dice la parte; la laminilla va sin contorno
    // lo guardado de la mesa (funda, caja de laminillas, papel seda) no tiene ficha, pero sí contorno, como en Blender
    grosor: (o) => { const n = parteDe(o); if (n === "micro_laminilla") return 0;
      // del vidrio solo llevan contorno el frasco con su gotero y la funda (las lentes y el filtro van engastados)
      if (o.material.userData?.tipo === "vidrio" && n !== "micro_aceite" && !deMesa(o)) return 0;
      if (n) return GROSOR[n] || 0.0008;
      for (let q = o; q; q = q.parent) if (DE_MESA.includes(q.name)) return 0.0008; return 0; },
    calca: (o) => parteDe(o) === "micro_laminilla",                 // deluxe: la laminilla y sus muestras tampoco reciben tinta de pantalla
    // el cuerpo de una malla es su parte más cercana (todo lo que se mueve o tiene ficha está en «partes»)
    cuerpoDe: (o) => { for (; o; o = o.parent) if (partes[o.name] === o) return o; return null; },
    sinJuntar: (o) => !!o.userData.cvMuestra || deMesa(o),        // las muestras de la laminilla se prenden y apagan solas; lo guardado no se mezcla con lo que sí se ve
    juntar: new URLSearchParams(location.search).get("juntar") !== "0",   // «?juntar=0» lo apaga (para comparar)
    alVestir(V) {
      V.datos.muestras = []; V.datos.guardada = V.mallas.filter((o) => bajo(o, "caja_laminilla_guardada"));    // en esa ranura va la laminilla de la práctica
      for (const o of V.mallas) {
        if (/^muestra_/.test(o.material.name || "")) { o.userData.cvMuestra = (o.material.name.match(/^muestra_([a-z]+)/) || [])[1]; V.datos.muestras.push(o); }
        if (o.morphTargetInfluences?.length && bajo(o, "micro_iris")) V.datos.iris = o;      // laminillas del iris (morph «cerrado»)
        // la cremallera cromada asomaba detrás del rayo como un cuadrito blanco flotando: va del mismo negro mate que el carro de la platina
        if (/^cromo/.test(o.material.name || "") && bajo(o, "micro_cremallera") && !bajo(o, "micro_pinon")) { const g = V.mallas.find((q) => bajo(q, "micro_platina") && q.material.name === "negro_mate"); if (g) o.material = g.material; }
        const c = nodoControl[parteDe(o)], tipo = o.material.userData.tipo;      // realce coral (guía), oculto hasta que se pida
        if (c && o.material.isShaderMaterial && (tipo === "toon" || tipo === "metal" || tipo === "coral")) { const r = contorno(o, 0.0018, realces[c].material); r.visible = false; r.renderOrder = 2; realces[c].mallas.push(r); }
      }
    },
    alCambiar(nivel, V) {
      listarTocables(V);
      if (CON_OJOS && !V.datos.cable) { const l = /** @type {any[]} */ ([]); for (const p of V.perchas.values()) p.traverse((/** @type {any} */ o) => { if (o.isMesh && !deMesa(o) && !bajo(o, "micro_aceite")) l.push(o); }); V.datos.cable = separaCable(l); V.datos.caja = CAJA.viste([...l, ...V.datos.cable], { luces: RAYO?.luces || [], perfil: V.perfil }); V.datos.cable.push(...V.datos.caja.filter((/** @type {any} */ o) => o.userData.cable && !V.datos.cable.includes(o))); }
      escena.userData.trasTinta = RAYO?.luces || []; if (V.datos.caja) CAJA.vuelve(V.datos.caja); escena.userData.trasManos = V.datos.cable || [];      // en deluxe la mano va después de la tinta (kit/tinta.js)
      RAYO?.medir(V.mallas.filter((o) => bajo(o, "micro_luz_led")));
      OJ?.dentro?.reviste();
      pisadas = (sinFrasco) => {      // la sombra al pie: la huella de lo que está parado en la mesa (el cable no cuenta)
        if (!CUARTO) return; const pisa = (/** @type {(o: any) => boolean} */ es) => { const c = new THREE.Box3(), k = new THREE.Box3(); for (const o of V.mallas) if (es(o)) { k.setFromObject(o); if (k.min.z > -0.2) c.union(k); } return c.isEmpty() ? [] : [{ x: (c.min.x + c.max.x) / 2, z: (c.min.z + c.max.z) / 2, ancho: c.max.x - c.min.x, fondo: c.max.z - c.min.z, alto: Math.min(0.05, c.max.y) }]; };
        CUARTO.pies([...pisa((o) => parteDe(o) === "micro_base"), ...pisa((o) => bajo(o, "micro_caja_laminillas")), ...pisa((o) => bajo(o, "micro_papel_seda")), ...(sinFrasco ? [] : pisa((o) => parteDe(o) === "micro_aceite")), { x: -0.06, z: -0.305, ancho: 0.116, fondo: 0.04, alto: 0.05, id: "caja" }]);      // la última es la caja del contacto (C, quinta entrega)
      }; pisadas(!!OJ?.dentro?.de()?.abierto());
      window.__juntas = V.juntas;
      const sel = RES.actual()?.nombre; if (sel) { quitarSeleccion(); seleccionar(sel); }
      marcarNivel();
      cambio();
    },
  });
  prepararEsqueleto();
}
// los dedos se cuentan por su identificador: un «pointerup» que no llega (el sistema se lleva el gesto, se cambia de
// app con el dedo abajo) dejaba la cuenta arriba para siempre y los cambios de nivel esperando
const dedos = new Set();
let dedosAbajo = 0;
const contarDedos = () => { dedosAbajo = dedos.size; };
addEventListener("pointerdown", (e) => { dedos.add(e.pointerId); contarDedos(); }, true);
for (const e of ["pointerup", "pointercancel"]) addEventListener(e, (ev) => { dedos.delete(/** @type {PointerEvent} */ (ev).pointerId); contarDedos(); }, true);
for (const e of ["blur", "pagehide"]) addEventListener(e, () => { dedos.clear(); contarDedos(); });
document.addEventListener("visibilitychange", () => { if (document.hidden) { dedos.clear(); contarDedos(); } });
// el selector visible de la pieza (Gato no usa parámetros en la dirección): Auto · Ligera · Alta
function marcarNivel() {
  for (const b of document.querySelectorAll("#nivel-sel button")) {
    const el = /** @type {any} */ (b);
    el.setAttribute("aria-pressed", String(el.dataset.nivel === TLA.eleccion));
    el.classList.toggle("en-uso", el.dataset.nivel === TLA.nivel);
  }
  // el nombre del nivel en uso solo hace falta en Auto (en los demás ya lo dice el botón marcado); si un nivel pedido
  // tarda más de 1 s en llegar, se avisa «Cargando deluxe…»
  const s = $("nivel-estado"), NOMBRES = { ligera: "Ligera", alta: "Alta", deluxe: "Deluxe" }, espera = TLA.esperando;
  if (!espera) { clearTimeout(avisoCarga); avisoCarga = 0; cargando = ""; }
  else if (cargando !== espera && !avisoCarga) avisoCarga = setTimeout(() => { avisoCarga = 0; if (TLA.esperando) { cargando = TLA.esperando; marcarNivel(); } }, 1000);
  if (s) s.textContent = espera && cargando === espera ? `Cargando ${NOMBRES[espera].toLowerCase()}…` : TLA.nivel && TLA.eleccion === "auto" ? NOMBRES[TLA.nivel] || "" : "";
}
let avisoCarga = 0, cargando = "";

const EJE_Y = new THREE.Vector3(0, 1, 0), qTmp = new THREE.Quaternion();
// mientras el revólver gira, la platina que se ve no pasa del tope más bajo de los dos objetivos entre los que va
// (el que llega pasaría por la laminilla); al encajar, encajarRevolver() la baja de verdad si hace falta
function topeGiro() {
  const f = E.revVis - Math.floor(E.revVis);
  if (f < 1e-3 || f > 1 - 1e-3) return Infinity;
  const a = OBJ[((Math.floor(E.revVis) % 4) + 4) % 4].max, b = OBJ[((Math.ceil(E.revVis) % 4) + 4) % 4].max, m = Math.min(a, b);
  return f < 0.1 ? a + (m - a) * (f / 0.1) : f > 0.9 ? m + (b - m) * ((f - 0.9) / 0.1) : m;
}
function actualizarModelo() {
  if (!partes.micro_platina) return;
  // la laminilla andaba en la mano, en su caja o en la mesa y algo la necesita puesta (cajón, reinicio, controles alternativos)
  if (E.lamEn !== "platina" && (E.laminilla || E.lam !== 1)) { if (OBJETOS) OBJETOS.aLaPlatina(); else E.lamEn = "platina"; }
  if (E.aceite && !E.laminilla) E.aceite = false;      // la gota se va con la laminilla (se limpia al guardarla)
  if (gotaAceite) gotaAceite.visible = E.aceite;
  const D = TLA?.vestidos[TLA.nivel]?.datos;          // lo que solo trae el nivel que se ve: muestras e iris del modelo
  if (D) {
    const hay = D.muestras.some((o) => o.userData.cvMuestra === E.muestra);
    for (const o of D.muestras) o.visible = (hay ? o.userData.cvMuestra === E.muestra : o.userData.cvMuestra === "cebolla") && !(INCOGNITA && /_etiqueta$/.test(o.material.name || ""));   // incógnita: sin lo escrito a lápiz
    for (const o of D.guardada) o.visible = false;
    if (D.iris) D.iris.morphTargetInfluences[0] = 1 - E.diafragma;
  }
  partes.micro_platina.position.y = PLATINA_Y + Math.min(E.platina + E.micro, topeGiro());
  const cede = (c) => (CT.estado(c)?.cede || 0) * CEDE;                            // contra el tope duro el control se dobla un poco y regresa
  partes.micro_tornillo_macro.rotation.x = (E.platina / 0.01) * Math.PI * 2 + cede("macro");      // 10 mm por vuelta
  partes.micro_tornillo_micro.rotation.x = (E.micro / 0.0002) * Math.PI * 2 + cede("micro");      // 0.2 mm por vuelta
  if (partes.micro_pinon) partes.micro_pinon.rotation.x = ((E.platina + E.micro) / 0.01) * Math.PI * 2;   // piñón: 10 mm de cremallera por vuelta
  partes.micro_revolver.quaternion.copy(partes.revolver0).multiply(qTmp.setFromAxisAngle(EJE_Y, -E.revVis * Math.PI / 2));
  partes.micro_carro.position.set(E.carroX, 0, -E.carroY);
  const lm = partes.micro_laminilla, pz = partes.micro_pinza;
  lm.userData.p0 ||= lm.position.clone(); pz.userData.q0 ||= pz.quaternion.clone();
  if (E.lamEn === "platina") { lm.position.copy(lm.userData.p0); lm.position.z += E.lam * LAM_Z; lm.quaternion.identity(); }   // afuera: en la orilla del frente de la platina. En otro lugar la lleva objetos.js
  pz.quaternion.copy(pz.userData.q0).multiply(qTmp.setFromAxisAngle(EJE_Y, E.pinza * PINZA_ANG));
  partes.micro_carro_perilla_x.rotation.y = (E.carroX / 0.004) * Math.PI * 2 + cede("carroX");
  partes.micro_carro_perilla_y.rotation.y = (E.carroY / 0.004) * Math.PI * 2 + cede("carroY");
  partes.micro_diafragma_palanca.rotation.y = (E.diafragma - 0.5) * 1.1 + cede("diafragma");
  partes.micro_perilla_luz.rotation.x = -E.intensidad * Math.PI * 1.6 - cede("intensidad");
  partes.micro_interruptor.rotation.y = E.luz ? -0.28 : 0;
  if (materiales.led) materiales.led.color.copy(LED_OFF).lerp(materiales.led.userData.ledOn || LED_ON, E.luz ? 0.35 + 0.65 * E.intensidad : 0);
  brillo.visible = E.luz;
  if (RAYO?.poner(E.luz, E.intensidad, E.diafragma, !(CON_OJOS && (animandoRev() || E.arrastrandoRev)))) requestAnimationFrame(() => cambio());      // mientras gira el revólver no hay objetivo sobre el hueco: el rayo de arriba espera
  if (CON_OJOS) for (const n of ["micro_aceite", "micro_aceite_gotero", "micro_aceite_tapa"]) if (partes[n]) partes[n].visible = E.modo !== "ocular";      // mirando por el ocular, el frasco se veía a través del guante
  TLA?.luz(E.luz, E.intensidad, E.diafragma);
  brillo.material.opacity = 0.25 + 0.75 * E.intensidad;
  brillo.scale.setScalar((0.045 + 0.04 * E.intensidad) * (CON_OJOS ? 1.5 : 1));
}

// ---------------------------------------------------------------- reglas
// §12: un solo mensaje a la vez en cada vista. La guía manda: con la guía activa el aviso va dentro de su caja, debajo
// del paso; en el ocular, debajo de la indicación. Duran ~4 s y se van solos (× por si acaso); al cambiar de vista se limpian.
let temporizadorAviso;
const AVISO_MS = 4000;
function aviso(t, ms = AVISO_MS) {
  if (enPractica()) { OJ?.aviso(t); return; }         // ahí lo dice la frase del paso, corta y sola
  limpiarAvisos();
  if (E.modo === "ocular") { $("o-pista-nota").textContent = t; $("o-pista-nota").hidden = false; }
  else if (GUIA.activa) $("paso-nota").textContent = t;
  else { $("aviso-texto").textContent = t; $("aviso").hidden = false; }
  temporizadorAviso = setTimeout(limpiarAvisos, ms);
}
function limpiarAvisos() {
  clearTimeout(temporizadorAviso);
  $("aviso").hidden = true; $("o-aviso").hidden = true;
  $("paso-nota").textContent = "";
  $("o-pista-nota").hidden = true; $("o-pista-nota").textContent = "";
}
let ultimoCrujido = 0;
let conMacro = false;                 // el tornillo grande está empujando: solo entonces un «toca_laminilla» cuenta como choque
function moverPlatina(y) {
  const o = OBJ[objActual()], max = o.max - E.micro;
  if (o.toca && y > PLATINA_MIN) {     // 40× y 100×: hasta dónde sube lo decide Ollin (el objetivo toca la laminilla)
    conMacro = true;
    // el control del tornillo (Maitl) ya trae su valor recortado a este mismo tope: si llegó ahí, el dedo sigue
    // empujando, y eso es lo que tiene que saber Ollin para decir que el objetivo tocó
    if (y >= max - 1e-9) y = max + 1e-6;
    const v = aOllin(y);
    conMacro = false;
    const paro = v.platina_um < FOCO_UM + (y + E.micro) * 1e6 - 1e-6;      // Ollin la detuvo antes de donde iba el tornillo
    E.platina = Math.min(paro ? (v.platina_um - FOCO_UM) / 1e6 - E.micro : y, max);
  } else E.platina = limitar(y, PLATINA_MIN, max);                 // el tope del tornillo es del modelo (la vibración la da el kit: alTope)
  cambio();
}
// el objetivo tocó la laminilla (Ollin lo avisa una vez por llegada; al bajar la platina se puede repetir)
OL.cuando("toca_laminilla", "micro", (e) => {
  if (!conMacro) return;               // con el tornillo chico la página se detiene antes de tocar
  if (RETO.activo) RETO.roto = true;
  window.__sesion?.error("choque");
  aviso(`¡Alto! Con el ${e.dato}× usa solo el tornillo chico (micrométrico): el objetivo tocó la laminilla.`);
  if (performance.now() - ultimoCrujido > 1200) { ultimoCrujido = performance.now(); S.suena("objetivo.cruje"); }
});
OL.cuando("ollin_falla", "*", (e) => reportar(new Error(`Ollin dejó de simular «${e.id}»`), "óptica (Ollin)"));
function moverMicro(m) {
  const lo = -MICRO, hi = Math.min(MICRO, OBJ[objActual()].max - E.platina);
  E.micro = limitar(m, lo, hi);
  cambio();
}
function clicRevolver() { E.revClic = true; S.suena("revolver.encaja"); vibrar(10); }
function encajarRevolver() {        // al soltar: encaja en el objetivo más cercano (el resorte da un rebotito)
  const yaSono = CT.estado("revolver").muesca === Math.round(E.rev) && CT.valor("revolver") === E.rev;   // el dedo ya lo dejó en su muesca: el clic ya sonó
  E.rev = Math.round(E.rev);
  E.revClic = yaSono;                // si no, el clic suena cuando el objetivo llega a su lugar
  if (!yaSono && !animandoRev()) clicRevolver();
  const o = OBJ[objActual()];
  if (E.platina + E.micro > o.max) {
    E.platina = o.max - E.micro;
    aviso(`¡Cuidado! Con el ${o.aum}× la platina tuvo que bajar para no chocar.`);
  }
  if (o.aceite && !E.aceite) aviso("El 100× necesita una gota de aceite de inmersión sobre la laminilla: sin ella se ve borroso y oscuro.");
  if (o.aum === 40 && E.aceite && E.laminilla) {
    window.__sesion?.error("aceite40");
    aviso("¡Cuidado! El 40× es un objetivo «seco»: al pasar por el aceite se mancha y se ve borroso. Con aceite solo se usa el 100×.");
  }
  cambio();
}
// Aceite de inmersión (13 dic): se toca el frasco gotero y cae una gota sobre la laminilla. Con el 100× en su lugar no
// cabe el gotero (el objetivo queda a menos de 1 mm del vidrio); sin laminilla no hay dónde ponerla.
function ponerAceite() {
  if (!E.laminilla) { aviso("Primero pon una laminilla en la platina: la gota va sobre el cubreobjetos."); return; }
  if (E.aceite) { aviso("La laminilla ya tiene su gota de aceite: con una basta."); return; }
  if (OBJ[objActual()].aceite) { aviso("Con el 100× en su lugar no cabe el gotero: gira el revólver para apartarlo, pon la gota y regresa."); return; }
  E.aceite = true;
  S.suena("aceite.gotea"); vibrar(8);
  aviso(objActual() === 2 ? "Gota de aceite sobre la laminilla. Ahora toca el revólver: pasa al 100× y afina con el tornillo chico."
    : "Gota de aceite sobre la laminilla. Para llegar al 100× sin pasar por el 40×, gira el revólver hacia atrás (del 4× al 100×).");
  cambio();
}
function animandoRev() { return Math.abs(E.revVis - E.rev) > 1e-3 || Math.abs(E.revVel) > 1e-3; }
function terminarGiro() { if (E.revClic === false) clicRevolver(); E.revVis = E.rev; E.revVel = 0; E.revT = 0; E.revInicio = 0; cambio(); }
function siguienteObjetivo() {      // tocar el revólver o el botón: 4× → 10× → 40× → (pasa por el 100×) → 4×
  // no se enciman dos giros; el rebotito final (menos de 1/20 de paso) no cuenta: si el dibujo se pausaba ahí, el
  // siguiente toque se perdía
  if (Math.abs(E.revVis - E.rev) > 0.05 || E.arrastrandoRev) return;
  // sin aceite el 100× se salta (no sirve); con la gota puesta, del 40× se pasa al 100×
  E.rev += objActual() === 2 && !(E.aceite && E.laminilla) ? 2 : 1;
  encajarRevolver();
}
function luz(v = !E.luz) { if (v !== E.luz) S.suena("interruptor.cambia"); E.luz = v; luzLED(v); cambio(); }

// ---------------------------------------------------------------- UI
function ficha(nombre) {
  if (E.modo !== "normal") return;
  const f = FICHAS[nombre];
  if (!f) return;
  llenarFicha(f);
  $("pista").hidden = true;
  seleccionar(nombre);
}
// con algo en la mano no se cambia de modo: primero se deja en su lugar
function manoLlena() { const id = OBJETOS?.M.sostiene(); if (id) aviso("Primero deja en su lugar lo que traes en la mano."); return !!id; }
function modoConocer(v = !E.conocer) {
  if (v && manoLlena()) return;
  E.conocer = v;
  $("b-conocer").setAttribute("aria-pressed", String(v));
  $("conocer-banda").hidden = !v;
  $("pista").hidden = v || GUIA.activa;
  if (!v) { salirRecorrido(false); $("ficha").hidden = true; quitarSeleccion(); }
  if (gesto) cerrarGesto();
}

// ---------------------------------------------------------------- Conocer: resaltado + etiqueta, y recorrido de las 24 partes
// (docs/estandar-instrumentos.md §1 y §11). La parte tocada conserva su color con el contorno de realce de la guía (que
// respeta la profundidad: nada se traspasa); el resto se atenúa (menos saturación y contraste, sin transparencia).
// Una etiqueta con su nombre va al lado de la pieza, nunca encima, unida con una línea fina.
const ORDEN = Object.keys(FICHAS);        // las fichas ya van de arriba abajo: ocular → … → base (24)
const DIR_PARTE = {                        // desde dónde se mira cada parte en el recorrido (por defecto, 3/4 desde arriba)
  micro_revolver: [0.35, 0.3, 1], micro_objetivo_4x: [0.35, 0.2, 1], micro_objetivo_10x: [0.35, 0.2, 1], micro_objetivo_40x: [1, 0.2, 0],
  micro_objetivo_100x: [-0.3, 0.2, 1], micro_platina: [0.5, 1.1, 1], micro_pinza: [0.5, 1.1, 1], micro_laminilla: [0.5, 1.2, 1],
  micro_carro: [0.6, 0.9, 1], micro_carro_perilla_x: [1, 0.3, 0.6], micro_carro_perilla_y: [1, 0.3, 0.6],
  micro_condensador: [1, 0.1, 0.7], micro_diafragma_palanca: [1, 0.12, 0.7], micro_tornillo_macro: [1, 0.3, 0.55],
  micro_tornillo_micro: [1, 0.3, 0.55], micro_cremallera: [0.45, 0.2, 1], micro_guia_platina: [0.45, 0.2, 1], micro_luz_led: [1, 0.3, 0.8], micro_interruptor: [1, 0.45, 0.6], micro_perilla_luz: [1, 0.45, 0.6],
  micro_brazo: [1, 0.45, -0.25],
};
// zona libre de la pantalla para la pieza (debajo de la barra de acercamientos y arriba de la ficha), en px del lienzo
function zonaLibre() {
  const r = renderer.domElement.getBoundingClientRect();
  let arriba = 0;
  for (const el of [$("vistas"), document.querySelector(".barra"), $("mini"), $("b-ajustes")]) {
    const b = el.getBoundingClientRect();
    if (b.height && b.left < r.right - 1 && b.bottom < r.top + r.height * 0.6) arriba = Math.max(arriba, b.bottom - r.top + 8);
  }
  const zc = document.querySelector(".zona-conocer").getBoundingClientRect();
  const abajo = zc.left > r.left + r.width / 2 || zc.height === 0 ? r.height : Math.min(r.height, zc.top - r.top - 8);   // horizontal: la ficha va al lado
  return { r, arriba: arriba > r.height * 0.6 ? 0 : arriba, abajo: Math.max(abajo, arriba + 60) };
}
// resaltado + etiqueta del kit (../kit/resaltado.js)
const RES = crearResaltado({ partes, parteDe, parteEn, camara, lienzo: renderer.domElement, escena: $("escena"), zonaLibre,
  titulo: (n) => FICHAS[n][0], activo: () => E.modo === "normal", cambio: () => cambio() });
const matSel = RES.material;
const seleccionar = RES.seleccionar, quitarSeleccion = RES.quitar, colocarEtiqueta = RES.colocar, cajaSeleccion = RES.caja, rectPantalla = RES.rectPantalla;

const REC = { activo: false, i: 0 };
function poseParte(nombre) {
  const caja = cajaSeleccion(), c = caja.getCenter(new THREE.Vector3()), tam = caja.getSize(new THREE.Vector3()).length();
  const dir = new THREE.Vector3(...(DIR_PARTE[nombre] || [1, 0.95, 1])).normalize();
  const dist = Math.max(distPara(Math.max(tam * 0.55, 0.06)) * 1.4, 0.24);   // la pieza y su contexto alrededor
  // el marco libre (§12) ya deja la pieza en la franja sin interfaz encima: aquí va al centro
  const t = c.clone();
  return { p: t.clone().addScaledVector(dir, dist), t };
}
function irParte(i) {
  REC.i = limitar(i, 0, ORDEN.length - 1);
  const nombre = ORDEN[REC.i];
  ficha(nombre);
  $("rec-num").textContent = `${REC.i + 1} de ${ORDEN.length}`;
  $("rec-ant").disabled = REC.i === 0;
  $("rec-sig").disabled = REC.i === ORDEN.length - 1;
  orbitado = false;
  viajar(poseParte(nombre), 900);
}
function abrirRecorrido(i = 0) {
  if (E.modo !== "normal") return;
  if (!E.conocer) modoConocer(true);
  REC.activo = true;
  $("conocer-banda").hidden = true;
  $("recorrido").hidden = false;
  $("escena").classList.add("enfoque");              // cel: se esconden título, A/B, laminilla y vistas
  $("ficha-cerrar").setAttribute("aria-label", "Salir del recorrido");
  irParte(i);
}
function salirRecorrido(volver = true) {
  if (!REC.activo) return;
  REC.activo = false;
  $("recorrido").hidden = true;
  $("escena").classList.remove("enfoque");
  $("ficha-cerrar").setAttribute("aria-label", "Cerrar ficha");
  $("conocer-banda").hidden = !E.conocer;
  $("ficha").hidden = true;
  quitarSeleccion();
  if (volver) irA("completa");
}
// lo que ya dice lo mismo no se vuelve a escribir: aunque quede igual, el navegador rehace ese texto, y esto pasa en cada cuadro de un arrastre (1 ene)
const escribe = (/** @type {HTMLElement} */ e, /** @type {string} */ t) => { if (e.textContent !== t) e.textContent = t; }, atributo = (/** @type {HTMLElement} */ e, /** @type {string} */ n, /** @type {string} */ v) => { if (e.getAttribute(n) !== v) e.setAttribute(n, v); };
function sincronizarUI() {
  const o = OBJ[objActual()];
  escribe($("estado"), `Objetivo ${o.aum}× · ${E.luz ? "luz prendida" : "luz apagada"}`);
  for (const id of ["b-luz", "o-luz"]) {
    escribe($(id), E.luz ? "Apagar luz" : "Prender luz");
    atributo($(id), "aria-pressed", String(E.luz));
  }
  escribe($("ocular-info"), `Objetivo ${o.aum}× · aumento total ${o.aum * 10}×`);
  escribe($("o-revolver"), `Girar revólver (ahora ${o.aum}×)`);
  escribe($("b-laminilla"), E.laminilla ? `Laminilla: ${INCOGNITA ? "sin etiqueta" : MUESTRAS[E.muestra].corto}` : "Sin laminilla");
  escribe($("o-laminilla-txt"), E.laminilla ? (INCOGNITA ? "Sin etiqueta" : MUESTRAS[E.muestra].corto) : "Ninguna");
  escribe($("o-lam-mano"), E.laminilla ? "Quitar la laminilla" : "Poner la laminilla");
  for (const id of ["b-laminilla", "o-laminilla"]) atributo($(id), "aria-label", INCOGNITA ? "Laminilla sin etiqueta" : `Cambiar laminilla (ahora: ${MUESTRAS[E.muestra].nombre})`);
  sincronizarOjo();
  sincronizarPerillas();
  actualizarTexturas();
}
let sucio = true;
let sucio3d = true, tPulso = 0;
const RENDER3D_SIEMPRE = new URLSearchParams(location.search).get("render3d") === "siempre";   // solo para medir
function cambio() { sucio = true; }

// ---------------------------------------------------------------- óptica: lo que se ve y qué conviene mover
// cajón de laminillas: cambiar de muestra (vista normal y ocular); cada una con su ficha de qué se ve por aumento
const AGARRE = [0.0006, 0.0002, 0, 0];     // m: zona en la que el macro se queda en foco (4×, 10×; con 40× solo micro)

// el carro no deja salir la muestra: el punto del tejido bajo el centro del campo se queda dentro del trozo
// la foto que se ve ahora dice hasta dónde se mueve («tope», en µm, en celulas.js: datos de B): más allá se repetiría en espejo
const topeFoto = () => { const f = E.laminilla && esFoto() ? fotoCampo() : null; return f?.tope ? f : null; };
// al entrar a una foto con tope, el carro va a su entrada; al salir, regresa a donde estaba en el dibujo
const FOTO_EN = { clave: "", antes: [0, 0] };
function acomodarFoto() {
  if (animandoRev()) return;
  const F = topeFoto(), clave = F ? `${E.muestra}|${F.clave}` : "";
  if (clave === FOTO_EN.clave) return;
  if (F) { if (!FOTO_EN.clave) FOTO_EN.antes = [E.carroX, E.carroY]; const [x, y] = F.entrada || [0, 0]; E.carroX = x * 1e-6; E.carroY = y * 1e-6; }
  else if (FOTO_EN.clave.startsWith(E.muestra + "|")) [E.carroX, E.carroY] = FOTO_EN.antes;
  FOTO_EN.clave = clave;
}
function limitarCarro() {
  if (!Number.isFinite(E.carroX)) E.carroX = 0;                       // un número roto no se queda en el carro
  if (!Number.isFinite(E.carroY)) E.carroY = 0;
  const F = topeFoto(); if (F) { const [x, y] = F.tope.map((/** @type {number} */ v) => v * 1e-6); E.carroX = limitar(E.carroX, -x, x); E.carroY = limitar(E.carroY, -y, y); return; }
  const m = muestra(E.muestra), cg = Math.cos(m.giro), sg = Math.sin(m.giro);
  const wx = -E.carroX * 1e6, wy = -E.carroY * 1e6;                 // punto de la muestra (girada) bajo el centro
  let qx = wx * cg + wy * sg, qy = -wx * sg + wy * cg;               // en el marco de la muestra
  const L = m.limite || TEJIDO;   // muestras con foto: hasta la orilla de la foto
  const k = Math.hypot(qx / L.rx, qy / L.ry);
  if (k > 1) {
    qx /= k; qy /= k;
    E.carroX = -(qx * cg - qy * sg) * 1e-6;
    E.carroY = -(qx * sg + qy * cg) * 1e-6;
  }
}
/** dónde queda la muestra al asomarse, sin moverla todavía: la imagen se prepara para ese lugar */
function centroAlMirar() {
  const x = E.carroX, y = E.carroY; alCentro(); deLaBurbuja(); const r = { x: E.carroX, y: E.carroY }; E.carroX = x; E.carroY = y; return r;
}
function centrarMuestra() { alCentro(); cambio(); }
function alCentro() {                // al centro del tejido (en la mejilla: la célula más cercana al centro)
  const m = muestra(E.muestra);
  let x = 0, y = 0;
  if (m.id === "mejilla") {
    const c = m.celulas.reduce((a, b) => (Math.hypot(b.wx, b.wy) < Math.hypot(a.wx, a.wy) ? b : a));
    x = c.wx; y = c.wy;
  }
  E.carroX = x ? -x * 1e-6 : 0;            // sin «−0»
  E.carroY = y ? -y * 1e-6 : 0;
}

// la primera vista no empieza con una burbuja al centro: se confunde con una célula. Sigue ahí, a un lado (28 dic)
function correrDeLaBurbuja() { if (deLaBurbuja()) cambio(); }
function deLaBurbuja() {
  if (!(muestra(E.muestra).burbujas || []).some((b) => Math.hypot(b.wx + E.carroX * 1e6, b.wy + E.carroY * 1e6) < 500)) return false;
  E.carroX += 900e-6; E.carroY -= 300e-6; limitarCarro(); return true;
}

// datos de cada laminilla (planos de enfoque, señales y guía): un módulo por laminilla, laminillas/<id>.js. Se importa
// al ponerla, al elegirla en el cajón o al abrir su guía, y la puesta en un rato libre tras el arranque (no lo retrasa).
const LAMS = {}, LAM_DATOS = {};
let lamPedida = null;                    // la última pedida para la platina (el cambio animado no pasa por ponerMuestra)
function cargarLaminilla(id, puesta = true) {
  if (!MUESTRAS[id]) return Promise.resolve(null);
  if (puesta) lamPedida = id;
  return (LAMS[id] ||= Promise.all([import(`./laminillas/${id}.js`), cargarDibujo(id)]).then(([mod]) => {   // (fase 2: y su dibujo)
    LAM_DATOS[id] = mod.default;
    ponerPlanos(id, mod.default.planos || []);
    cambio();
    return mod.default;
  }).catch((err) => { delete LAMS[id]; reportar(err, "datos de la laminilla"); return null; }));
}
function ponerMuestra(id) {
  if (!MUESTRAS[id]) return;
  cargarLaminilla(id);
  if (E.arrastrandoRev) { E.arrastrandoRev = false; encajarRevolver(); }
  if (animandoRev()) terminarGiro();
  E.muestra = id;
  E.laminilla = true; E.lam = 0; E.pinza = 0; E.pinzaVuelve = false; E.pendiente = null;
  S.suena("laminilla.toca");                    // la laminilla se apoya en la platina
  muestra(id);
  centrarMuestra();
  document.querySelectorAll("#cajon [data-muestra]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.muestra === id)));
  ponerEstilo(ESTILO.v);                     // el botón dice «Foto» en las laminillas que solo tienen foto
  cambio();
}
function abrirCajon(v = true) {
  if (v && INCOGNITA) return;               // incógnita: el cajón dice el nombre de cada laminilla
  $("cajon").hidden = !v;
  if (v) { pedirCreditos().then(creditosFichas); cargarDibujo(); }   // créditos de las fotos reales para las fichas; el dibujo de la fase 2, por si eligen una
  if (v) $("cajon").querySelector("[aria-pressed=true]")?.focus();
}
function llenarCajon() {
  const lista = $("cajon-lista");
  lista.innerHTML = "";
  for (const [id, m] of Object.entries(MUESTRAS)) {
    const tarjeta = document.createElement("div"), b = document.createElement("button");
    tarjeta.className = "laminilla-tarjeta";
    b.type = "button";
    b.className = "laminilla";
    b.dataset.muestra = id;
    b.setAttribute("aria-pressed", String(id === E.muestra));
    b.innerHTML = `<span class="laminilla-nombre"></span><span class="laminilla-tincion"></span>
      <dl class="laminilla-ve"><div><dt>4×</dt><dd></dd></div><div><dt>10×</dt><dd></dd></div><div><dt>40×</dt><dd></dd></div></dl>`;
    b.querySelector(".laminilla-nombre").textContent = m.nombre;
    b.querySelector(".laminilla-tincion").textContent = m.tincion;
    b.querySelectorAll("dd").forEach((dd, k) => { const enFoto = fotoDe(m, OBJ[k].fov)?.ve; dd.textContent = m.ve[k] + (enFoto ? ` En Foto: ${enFoto}` : ""); });
    if (m.tejidos) {                          // ficha de tejidos (raíz)
      const ul = document.createElement("ul");
      ul.className = "laminilla-tejidos";
      ul.setAttribute("aria-label", m.tejidosEtiqueta || "Tejidos que se ven");
      for (const [t, d] of m.tejidos) { const li = document.createElement("li"), bb = document.createElement("b"); bb.textContent = t; li.append(bb, ` ${d}`); ul.appendChild(li); }
      b.appendChild(ul);
    }
    if (m.credito) {                          // foto real explorable: el crédito completo va en su ficha (bajo el campo, el corto)
      const cr = document.createElement("span");
      cr.className = "laminilla-credito";
      cr.textContent = `Foto: «${m.credito.titulo}», ${m.credito.autor} · ${m.credito.licencia}`;
      b.appendChild(cr);
    }
    if (m.fichaFotos || m.foto?.porFov) {     // fase 2 y fotos dentro del campo: crédito completo de sus fotos reales (llega con fotos/creditos.json)
      const cr = document.createElement("span");
      cr.className = "laminilla-credito";
      cr.dataset.creditos = id;
      b.appendChild(cr);
    }
    b.addEventListener("click", () => elegirMuestra(id));
    // guía de la laminilla: tarjetas cortas (qué es · qué buscar · truco · error común · mini reto), de su módulo de datos
    const guia = document.createElement("details");
    guia.className = "laminilla-guia";
    guia.dataset.guia = id;
    guia.innerHTML = `<summary>Guía de la laminilla</summary><div class="guia-tarjetas" aria-live="polite"></div>`;
    guia.addEventListener("toggle", () => { if (guia.open) cargarLaminilla(id, false).then((d) => llenarGuia(guia, d)); });
    tarjeta.append(b, guia);
    lista.appendChild(tarjeta);
  }
}
const GUIA_TARJETAS = [["que", "Qué es"], ["buscar", "Qué buscar"], ["truco", "Truco"], ["error", "Error común"]];
function llenarGuia(det, d) {
  const cont = det.querySelector(".guia-tarjetas");
  if (cont.dataset.lista) return;
  if (!d?.guia) { cont.textContent = "No se pudo cargar la guía."; return; }
  cont.dataset.lista = "1";
  cont.textContent = "";
  for (const [k, titulo] of GUIA_TARJETAS) {
    const t = document.createElement("section"), h = document.createElement("h3"), p = document.createElement("p");
    t.className = `guia-tarjeta g-${k}`; h.textContent = titulo; p.textContent = d.guia[k];
    t.append(h, p); cont.appendChild(t);
  }
  const r = d.guia.reto, t = document.createElement("section");
  t.className = "guia-tarjeta g-reto";
  t.innerHTML = `<h3>Mini reto</h3><p class="reto-pregunta"></p><div class="reto-opciones" role="group"></div><p class="reto-porque" hidden></p>`;
  t.querySelector(".reto-pregunta").textContent = r.pregunta;
  const ops = t.querySelector(".reto-opciones"), porque = t.querySelector(".reto-porque");
  r.opciones.forEach((txt, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "reto-op"; b.textContent = txt;
    b.addEventListener("click", () => {           // respuesta al tocar: la correcta en verde, la elegida si no era, y por qué
      ops.querySelectorAll("button").forEach((x, j) => { x.disabled = true; x.dataset.res = j === r.correcta ? "bien" : j === i ? "mal" : ""; });
      porque.textContent = (i === r.correcta ? "¡Bien! " : "Era otra: ") + r.porque;
      porque.hidden = false;
    });
    ops.appendChild(b);
  });
  cont.appendChild(t);
}
const OCULARES = [{ lienzo: $("mini-campo"), velo: $("mini-velo") }, { lienzo: $("campo"), velo: $("velo") }];

// en la práctica el desenfoque se dibuja más fuerte: se tiene que notar para que el tornillo chico sirva de algo
const tolera = (o) => (OJ?.conPasos() ? o.tol * (o.aum === 4 ? 0.15 : 0.4) : o.tol);
// en la práctica cada lente enfoca un poquito más arriba o más abajo que la anterior: al cambiarla, la imagen llega algo borrosa y se arregla con un giro corto del chico (Gato, 28 dic).
// Es un modelo: así pasa en los microscopios de verdad, pero estos micrómetros se escogieron para que se note y se alcance, no son una medida
const CORRE = [0, 0.0001, 0.000055, 0.00007], corre = (k = objActual()) => (OJ?.P.activa ? CORRE[k] : 0);
/** a cuántos metros del foco ya se ve nítida con esta lente */
function justo(k = objActual()) { return NITIDO * tolera(OBJ[k]) / (0.55 + 0.9 * E.diafragma); }
function estadoOptico() {
  const o = OBJ[objActual()];
  const desalineado = E.arrastrandoRev ? Math.min(1, Math.abs(E.revVis - Math.round(E.revVis)) * 7) : 0;
  const foco = E.platina + E.micro - corre();          // distancia con signo al plano de foco de esta lente
  const d = Math.abs(foco);
  const b = E.luz ? (0.25 + 1.3 * E.intensidad) * (0.35 + 0.9 * E.diafragma) : 0;
  const c = 0.6 + 0.9 * (1 - E.diafragma);
  const dof = 0.55 + 0.9 * E.diafragma;                // A2: cerrar el diafragma da más profundidad de foco (a la mitad: 1)
  // 100× sin aceite: borroso y oscuro, no enfoca. Con la gota enfoca como los demás. La gota bajo un objetivo «seco»
  // de 40× (que casi toca la laminilla) lo mancha: borroso mientras siga ahí.
  const seco = o.aceite && !E.aceite, manchado = E.aceite && E.laminilla && o.aum === 40;
  const blur = Math.min(d / tolera(o) * dof, 30) + (seco ? 5 : manchado ? 6 : 0);
  return { o, desalineado, foco, d, b: seco ? b * 0.6 : b, c, blur, dof, seco, manchado };
}

// guía: qué control conviene mover y hacia dónde (sentido: +1 arriba/derecha, −1 abajo/izquierda)
function guia(celulasVistas = 1) {
  const s = estadoOptico();
  if (CAMBIO.id) return { control: null, texto: INCOGNITA ? "Cambiando la laminilla…" : `Cambiando la laminilla: ${MUESTRAS[CAMBIO.id].nombre.toLowerCase()}…` };
  if (!E.laminilla && E.modo === "ocular") return { control: null, texto: "No hay laminilla en la platina." };   // con su botón «Poner laminilla»
  if (!E.laminilla && E.lamEn === "caja") return { control: "laminilla", sentido: 0, texto: "La laminilla está en su caja: tómala y llévala al frente de la platina." };
  if (!E.laminilla && E.lamEn !== "platina") return { control: "laminilla", sentido: 0, texto: E.lamEn === "mano" ? "Lleva la laminilla al frente de la platina o a su caja y bájala con la flecha." : "La laminilla está en la mesa: tómala por una orilla y llévala a la platina o a su caja." };
  if (!E.laminilla) return E.pinza < 0.5
    ? { control: "pinza", sentido: 1, texto: "No hay laminilla en la platina: abre con el dedo la pinza (el brazo curvo sobre la platina) hasta su tope." }
    : { control: "laminilla", sentido: -1, texto: "Ahora desliza la laminilla por una orilla hasta el centro de la platina." };
  if (E.pendiente && E.pendiente !== E.muestra) return E.pinza < 0.5     // se eligió otra en el cajón: primero sacar esta
    ? { control: "pinza", sentido: 1, texto: "Cambia la laminilla: abre con el dedo la pinza (el brazo curvo sobre la platina) hasta su tope." }
    : { control: "laminilla", sentido: 1, texto: "Ahora saca la laminilla tomándola por una orilla." };
  if (!E.luz) return { control: "interruptor", sentido: 0, texto: "Está oscuro: abajo, toca el interruptor rojo de la base para prender la luz." };
  if (s.desalineado > 0.3) return { control: null, texto: "El revólver no está en posición: gira con el dedo el disco de los objetivos hasta que encaje." };
  if (s.b < 0.3) return { control: "intensidad", sentido: 1, texto: "Muy oscuro: gira la perilla de la luz, en la base junto al interruptor, para subirla." };
  if (s.b > 1.55) return { control: "diafragma", sentido: -1, texto: "Demasiada luz, todo blanco: mueve la palanquita del diafragma, bajo la platina, para cerrarlo un poco." };
  if (s.seco) return { control: "aceite", sentido: 0, texto: OBJETOS && E.modo === "normal" ? "El 100× sin aceite se ve borroso y oscuro: regresa a 40×, enfoca, lleva el gotero del aceite sobre la laminilla y vuelve al 100×."
    : "El 100× sin aceite se ve borroso y oscuro: regresa a 40×, enfoca, toca el frasco de aceite de inmersión (junto a la base) y vuelve al 100×." };
  if (s.manchado) return { control: "revolver", sentido: 0, texto: "El 40× tocó el aceite y se ve borroso: con aceite en la laminilla solo se usa el 100×. Gira el revólver al 100×." };
  if (s.d > s.o.tol * 8 && objActual() < 2) {
    return { control: "macro", sentido: s.foco < 0 ? 1 : -1, texto: s.foco < 0 ? "Borroso: gira el tornillo grande, a un lado del brazo, para subir la platina." : "Borroso: gira el tornillo grande, a un lado del brazo, para bajar la platina." };
  }
  const noAlcanza = () => leeTope(COMODIDAD.controles.micro, { alcanza: false, lente: `${s.o.aum}×` });      // las frases son de E
  // el micro tiene poco recorrido: si ya está en su tope y la imagen sigue borrosa, la pista no lo sigue pidiendo
  const mHi = Math.min(MICRO, s.o.max - E.platina), va = corre() - E.platina, falta = Math.max(-MICRO - va, va - mHi, 0);   // lo que le faltaría al micro en su tope
  const enTope = E.micro <= -MICRO + 1e-9 || E.micro >= mHi - 1e-9;       // ya lo giró hasta donde da
  if (s.blur > 0.6 && enTope && falta / s.o.tol * s.dof > 0.55) {
    return objActual() < 2
      ? { control: "macro", sentido: s.foco < 0 ? 1 : -1, texto: noAlcanza() }
      : { control: "revolver", sentido: -1, texto: noAlcanza() };
  }
  if (s.blur > 0.6) return { control: "micro", sentido: s.foco < 0 ? 1 : -1, texto: "Casi: afina despacio con el tornillo chico, al centro del grande." };
  if (E.mancha) return { control: null, texto: "Hay una mancha borrosa: es grasa del dedo en la lente. Límpiala con papel para lentes." };
  if (celulasVistas === 0) return { control: null, texto: "Solo se ve vidrio: arrastra la imagen para mover la laminilla." };
  if (E.diafragma > 0.85) return { control: "diafragma", sentido: -1, texto: "Se ve lavado: mueve la palanquita del diafragma, bajo la platina, para cerrarlo un poco y ver los bordes." };
  const m = MUESTRAS[E.muestra];
  if (INCOGNITA) return { control: null, texto: "¡Enfocado! Observa con calma lo que hay en la laminilla." };
  return { control: null, texto: `¡Enfocado! ${m.nombre}: ${(esFoto() && fotoCampo()?.ve) || m.ve[objActual()] || m.ve[2]}` };
}

// «Guíame»: 6 pasos; cada uno se marca solo al cumplirse y la guía coral apunta a su control
const PASOS_TODOS = [
  { id: "luz", titulo: "Prende la luz", texto: "Toca el interruptor rojo, en la base, a la derecha: se prende la luz. Déjala baja.", control: "interruptor", sentido: () => 0, hecho: () => E.luz },
  { id: "obj4", titulo: "Objetivo 4×", texto: "Gira con el dedo el revólver (el disco que carga los objetivos) hasta que el más corto, el 4×, quede sobre la laminilla y encaje.", control: "revolver", sentido: () => 1,
    hecho: (s) => objActual() === 0 && s.desalineado < 0.05 },
  { id: "subir", titulo: "Sube la platina", texto: "Gira el tornillo grande, abajo a un lado del brazo: la platina sube. Mira de lado y detente cuando el objetivo quede cerca de la laminilla.",
    // 23 dic (B): antes se daba por hecho a 7 mm del foco y el paso siguiente pide solo el tornillo chico, que recorre
    // 0.3 mm: no se llegaba. Ahora se cumple cuando el chico ya puede terminar de enfocar (con 4× el grande «agarra»
    // el foco al pasar a menos de 0.6 mm, así que basta con acercarse)
    control: "macro", sentido: (s) => (s.foco < 0 ? 1 : -1), hecho: () => objActual() === 0 && Math.abs(E.platina) <= MICRO * 0.8 },
  // 10 dic: nunca pedir lo ya hecho: si ya mira por el ocular, no se le pide tocarlo
  { id: "enfocar", titulo: "Enfoca", texto: () => (E.modo === "ocular" ? "Gira despacio el tornillo chico (el micrométrico, al centro del grande) hasta que las células se vean nítidas."
    : "Toca el ocular (arriba del tubo) para mirar por él y gira despacio el tornillo chico (el micrométrico, al centro del grande) hasta que las células se vean nítidas."),
    control: "micro", sentido: (s) => (s.foco < 0 ? 1 : -1), hecho: (s) => GUIA.usado.micro && s.blur < 0.6 },
  { id: "diafragma", titulo: "Diafragma", texto: "Mueve la palanquita del diafragma, debajo de la platina, hasta que se vean bien los bordes de las células.", control: "diafragma",
    sentido: () => (E.diafragma > 0.5 ? -1 : 1), hecho: (s) => GUIA.usado.diafragma && s.b > 0.45 && s.b < 1.45 && E.diafragma > 0.2 && E.diafragma < 0.8 },
  // 10 dic (como el 4× del estereoscópico): cambiar de objetivo y enfocar son dos pasos; si ya está en 10×, el primero se salta
  { id: "obj10", titulo: "Objetivo 10×", texto: "Gira con el dedo el revólver al objetivo que sigue, el 10×. Son 100 aumentos: objetivo 10× por ocular 10×.", control: "revolver", sentido: () => 1,
    hecho: (s) => objActual() === 1 && s.desalineado < 0.05 },
  { id: "enfocar10", titulo: "Enfoca a 10×", corto: "Afina", texto: "Gira despacio solo el tornillo chico (el micrométrico) hasta que las células se vean nítidas. Con el grande, a 10× chocarías con la laminilla.",
    control: "micro", sentido: (s) => (s.foco < 0 ? 1 : -1), hecho: (s) => objActual() === 1 && s.desalineado < 0.05 && s.blur < 0.6 },
  // cuidar el microscopio al terminar (§4)
  { id: "bajar", titulo: "Baja la platina", corto: "Bajar", texto: "Terminaste de observar: gira el tornillo grande (el macrométrico) hasta que la platina quede hasta abajo.", control: "macro", sentido: () => -1,
    hecho: () => E.platina <= -0.008 },
  { id: "regresar4", titulo: "Regresa a 4×", corto: "4×", texto: "Gira el revólver hasta el objetivo más corto (4×): así el siguiente empieza bien y nada choca.", control: "revolver",
    sentido: () => 1, hecho: (s) => objActual() === 0 && s.desalineado < 0.05 },
  { id: "quitar", titulo: "Quita la laminilla", corto: "Quitar", texto: "Abre la pinza (el brazo curvo que detiene la laminilla) hasta su tope y saca la laminilla tomándola por una orilla.",
    control: () => (E.pinza < 0.5 && E.laminilla ? "pinza" : "laminilla"), sentido: () => 1, hecho: () => !E.laminilla },
  { id: "limpiar", titulo: "Limpia el ocular", corto: "Limpiar", texto: "Limpia la lente del ocular con papel para lentes (nunca con el dedo ni con la ropa).", control: null,
    acciones: [["Papel para lentes", () => limpiarOcular()], ["Con el dedo", () => tocarLente()]], hecho: () => !E.polvo && !E.mancha },
  { id: "bajar_luz", titulo: "Baja la luz", corto: "Luz baja", texto: "Gira la perilla de la luz, junto al interruptor, hasta el mínimo antes de apagar.", control: "intensidad", sentido: () => -1,
    hecho: () => E.intensidad <= 0.12 },
  { id: "apagar", titulo: "Apaga", corto: "Apagar", texto: "Apaga el microscopio: toca el interruptor rojo de la base.", control: "interruptor", sentido: () => 0, hecho: () => !E.luz },
];
// ?guia=enfocar: solo llegar a ver nítido a 10× (sin el diafragma ni el cuidado del final), para una clase corta
const PASOS_BASE = GUIA_CORTA ? PASOS_TODOS.filter((p) => ["luz", "obj4", "subir", "enfocar", "obj10", "enfocar10"].includes(p.id)) : PASOS_TODOS;
// Amatl: el cuaderno del alumno (kit/cuaderno.js). La página solo dice qué guardar; dónde y cómo es del kit.
const CUAD = crearCuaderno({ pieza: "microscopio-demo", nombre: "Microscopio", aviso: (t) => aviso(t), coleccion: datosTlamatini.coleccion });
// Tlamatini: las predicciones entran como pasos de Guíame y se comparan contra lo que calculó Ollin (los pasos cambian
// de número: en esta página nadie los busca por índice escrito a mano, sino por GUIA.paso o por id)
const loDeOllin = () => { const v = aOllin(); return { ...OL.estado(), micro_campo_mm: v.campo_mm }; };
const TLAM = crearTlamatini(CON_MISTERIO ? datosTlamatini : null, { derivar: loDeOllin, cambio: () => cambio(),
  alGuardar: (r) => CUAD.guardar({ tipo: "medicion", titulo: r.pregunta, datos: [["Predijiste", r.predijiste], ["Pasó", r.paso ?? "no se alcanzó a ver"]] }) });
const PASOS = CON_MISTERIO ? TLAM.conPasos(PASOS_BASE) : PASOS_BASE;
for (const t of [...TLAM.sinEntender, ...TLAM.faltan]) console.warn("tlamatini:", t);
// cuidar: quitar la laminilla, limpiar la lente (papel para lentes) o el error de tocarla con el dedo
function quitarLaminilla() {         // Controles alternativos: lo mismo que con la mano
  if (!E.laminilla && E.lam === 1) return;
  E.laminilla = false; E.lam = 1; E.pinza = 0; E.pinzaVuelve = false;
  laminillaAfuera(true);
  S.suena("laminilla.toca"); vibrar(10); cambio();
}
function ponerLaminilla() {
  if (E.laminilla) return;
  E.lam = 0; E.pinza = 0; E.pinzaVuelve = false;
  laminillaPuesta();
  cambio();
}
function laminillaAfuera(enCaja = !CON_OJOS) {          // la laminilla quedó afuera: si se eligió otra en el cajón, ahora se toma esa. Con la mano, la otra sale de la caja: primero se guarda esta
  if (!enCaja) return;
  if (E.pendiente && E.pendiente !== E.muestra) { E.muestra = E.pendiente; muestra(E.muestra); marcarCajon(); ponerEstilo(ESTILO.v); }
  E.pendiente = null;
}
function laminillaPuesta() {          // la laminilla llegó al centro de la platina
  E.laminilla = true; E.lam = 0;
  S.suena("laminilla.toca"); vibrar(10);
  centrarMuestra();
  if (VOLVER.ocular && !CAMBIO.id) {    // se salió del ocular solo para cambiarla: al terminar, regresa solo
    VOLVER.ocular = false;
    setTimeout(() => { if (E.modo === "normal" && E.laminilla) abrirOcular(); }, 450);
  }
}
// §12: desde el ocular, el cambio de laminilla es una animación corta en el 3D de abajo (la pinza se abre, sale una
// laminilla, entra la otra, la pinza cierra con clic) y el campo cambia; te quedas en el ocular, mismo aumento, muestra
// centrada. El cambio a mano queda para Guíame/Cuidar y para la vista normal.
const CAMBIO = { id: null, t0: 0, fase: 0, habia: true, siguiente: null, asienta: false };
const T_CAMBIO = [300, 700, 1150, 1450];   // ms: pinza abierta · laminilla afuera · la nueva puesta · pinza cerrada
const T_ASIENTA = [260, 300, 900, 1150];   // la que se acaba de soltar al frente: se abre la pinza, se desliza al centro y cierra
const T_BAJA = [180, 260, 470, 820];       // la que se suelta sobre el hueco: baja, y la pinza cierra
const VOLVER = { ocular: false };
function cambiarDesdeOcular(id) {
  if (CAMBIO.id) {                       // a media animación: si aún no entra la nueva, se cambia cuál entra; si no, sigue otra
    if (CAMBIO.fase < 2) CAMBIO.id = id; else CAMBIO.siguiente = id;
    return;
  }
  Object.assign(CAMBIO, { id, t0: performance.now(), fase: 0, habia: E.laminilla || E.lam < 1, siguiente: null, asienta: false });
  E.pinzaVuelve = false; E.pendiente = null;
  cambio();
}
function animarCambio(t) {
  const c = CAMBIO, k = t - c.t0, [a, b, d, e] = c.asienta ? (CON_OJOS ? T_BAJA : T_ASIENTA) : T_CAMBIO;
  const tramo = (x0, x1) => { const x = Math.min(1, Math.max(0, (k - x0) / (x1 - x0))); return x * x * (3 - 2 * x); };
  E.pinza = k < d ? Math.max(c.asienta ? E.pinza : 0, tramo(0, a)) : 1 - tramo(d, e);
  E.lam = c.asienta && CON_OJOS ? 0 : k < b ? (c.habia ? tramo(a, b) : 1) : 1 - tramo(b, d);      // con los ojos se suelta ya sobre el hueco: ahí se queda y solo cierra la pinza
  if (c.fase === 0 && k >= a) { c.fase = 1; if (c.habia) { E.laminilla = false; S.suena("laminilla.toca"); } cambio(); }   // sale: el campo queda en blanco
  if (c.fase === 1 && k >= b) { c.fase = 2; E.muestra = c.id; muestra(c.id); marcarCajon(); ponerEstilo(ESTILO.v); }
  if (c.fase === 2 && k >= d) { c.fase = 3; laminillaPuesta(); cambio(); }                  // entra la nueva, centrada
  if (k >= e) {
    E.pinza = 0; E.lam = 0; c.id = null; c.asienta = false; S.suena("pinza.cierra"); vibrar(12);
    const sig = c.siguiente; c.siguiente = null;
    if (sig && sig !== E.muestra) cambiarDesdeOcular(sig);
    cambio();
  }
  actualizarModelo();
}
let avisoTomar = false;               // una vez: afuera de la pinza la laminilla ya se puede levantar
function soltarLaminilla() {          // al soltar a medio camino: se va al lado más cercano
  if (E.lam >= 0.5) { E.lam = 1; E.laminilla = false; laminillaAfuera(); S.suena("laminilla.toca");
    if (OBJETOS && E.modo === "normal" && !avisoTomar) { avisoTomar = true; aviso("Ya está libre: tócala por una orilla para levantarla y guardarla en su caja."); } }
  else { laminillaPuesta(); }
  cambio();
}
function soltarPinza() {              // en su tope se queda abierta; antes del tope, el resorte la regresa (clic al llegar)
  if (E.pinza > 0.85) { E.pinza = 1; vibrar(8); }
  else if (E.pinza > 0) E.pinzaVuelve = true;
  cambio();
}
function elegirMuestra(id) {          // cajón: desde el ocular, animación; en la vista normal y en Guíame, con la mano
  if (INCOGNITA) return;
  abrirCajon(false);
  cargarLaminilla(id, false);
  if (CAMBIO.id) { cambiarDesdeOcular(id); return; }
  if (id === E.muestra && E.laminilla) return;
  if (E.modo === "ocular" && !GUIA.activa && !CON_OJOS) { cambiarDesdeOcular(id); return; }
  if (!E.laminilla && E.lam === 1) {  // no hay laminilla puesta: la nueva queda lista afuera, para ponerla
    E.pendiente = id; laminillaAfuera(!CON_OJOS || E.lamEn === "caja");
    if (E.pendiente) aviso("Primero guarda en su caja la que traes: ahí mismo tomas la otra."); else aviso(CON_OJOS ? `La de ${MUESTRAS[id].corto.toLowerCase()} está en la caja: tómala y llévala a la platina.` : `Pon la laminilla de ${MUESTRAS[id].corto.toLowerCase()}: abre la pinza y deslízala por una orilla hasta el centro.`);
  } else {
    E.pendiente = id;
    aviso(CON_OJOS ? `Para cambiarla: abre la pinza, saca la laminilla y guárdala en su caja; ahí tomas la de ${MUESTRAS[id].corto.toLowerCase()}.` : `Para cambiarla: abre la pinza y saca la laminilla por una orilla; luego pon la de ${MUESTRAS[id].corto.toLowerCase()}.`);
  }
  if (E.modo === "ocular") {             // Guíame enseña el cambio a mano: se sale, se dice por qué y luego regresa solo
    VOLVER.ocular = true;
    cerrarOcular().then(() => aviso(CON_OJOS ? "Cambia la laminilla: ábrele la pinza, guárdala en su caja y toma la nueva. Después regresas al ocular." : "Cambia la laminilla: abre la pinza y sácala por una orilla; luego pon la nueva. Después regresas al ocular."));
  } else irA("platina");
  cambio();
}
function marcarCajon() {
  document.querySelectorAll("#cajon [data-muestra]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.muestra === E.muestra)));
}
function limpiarOcular() {
  const habia = E.polvo || E.mancha;
  E.polvo = false; E.mancha = false;
  aviso(habia ? "Lente limpia: el papel para lentes quita el polvo y la grasa sin rayar." : "La lente ya estaba limpia.");
  cambio();
}
function tocarLente() {
  E.mancha = true;
  window.__sesion?.error("mancha");
  aviso("¡Ups! El dedo deja grasa en la lente: todo se ve con una mancha borrosa. Límpiala con papel para lentes.");
  cambio();
}
// motor de pasos del kit (../kit/guiame.js); aquí solo lo propio del microscopio (tarjeta en cel, revólver en el ocular)
const GUIAME = crearGuiame({
  pasos: PASOS,
  sesion: { pasos: (n) => window.__sesion?.pasos(n) },
  listo: GUIA_CORTA ? "Enfocaste la muestra a 4× y a 10×." : "Usaste el microscopio como en el laboratorio y lo dejaste limpio y apagado.",
  alListo: () => { if (!GUIA.tListo) { GUIA.tListo = setTimeout(cerrarGuiaLista, AVISO_MS); document.dispatchEvent(new CustomEvent("guia-terminada", { detail: { guia: GUIA_CORTA ? "enfocar" : "completa" } })); } },   // aviso de logro: ~4 s y se va solo
  alCambiarPaso: (k) => { if (TARJETA.paso !== k) { TARJETA.paso = k; TARJETA.choques = 0; ponerTarjeta("arriba", false); } },   // paso nuevo: la tarjeta vuelve arriba
});
const GUIA = GUIAME.G;
if (GUIA_CORTA || CON_MISTERIO) {                          // guía corta o con predicciones: la barra y la lista de pasos del HTML son las de la guía de 13
  $("pasos-barra").setAttribute("aria-label", `Ver los ${PASOS.length} pasos`);
  const CORTOS = { "Prende la luz": "Luz", "Objetivo 4×": "4×", "Sube la platina": "Platina", "Objetivo 10×": "10×" };
  $("pasos-lista").replaceChildren(...PASOS.map((p) => { const li = document.createElement("li"); li.textContent = p.corto || CORTOS[p.titulo] || p.titulo; return li; }));
}
const evaluarPasos = (s) => GUIAME.evaluar(s);
function guiaDelPaso(s) {           // la guía coral sigue al paso actual
  const p = PASOS[GUIA.paso];
  if (!p) return { control: null, texto: "¡Listo! Usaste el microscopio como en el laboratorio." };
  const enOcular = E.modo === "ocular";
  // en el ocular también se señala la pieza en 3D (el revólver se gira con el dedo; su botón vive en «Controles alternativos»)
  const control = typeof p.control === "function" ? p.control(s) : p.control;
  return { control, sentido: p.sentido?.(s) ?? 0, texto: enOcular ? `Paso ${GUIA.paso + 1} de ${PASOS.length} · ${textoDe(p, s)}` : textoDe(p, s) };
}
// §12 Guíame en cel (< 600 px): la tarjeta es compacta, se minimiza a una pastilla y nunca tapa el control guiado ni su
// flecha: si le cae encima, se va al borde de abajo (el encuadre del 3D la sigue: marcoMeta) y, si ahí también estorba,
// se minimiza sola. Se revisa junto con el encuadre (cada 150 ms) y solo si choca dos veces seguidas (la cámara se mueve).
const TARJETA = { paso: -1, choques: 0, lado: "arriba", min: false, auto: false };
const angosta = () => innerWidth < 600;
function ponerTarjeta(lado, auto) {
  const t = $("pasos");
  TARJETA.lado = lado; TARJETA.auto = auto;
  if (lado === "abajo") t.dataset.lado = "abajo"; else delete t.dataset.lado;
  t.classList.toggle("minimizada", TARJETA.min || auto);
}
function minimizarTarjeta(v) {
  TARJETA.min = v; TARJETA.auto = false; TARJETA.choques = 0;
  if (!v) ponerTarjeta("arriba", false); else $("pasos").classList.add("minimizada");
  (v ? $("pasos-pastilla") : $("pasos-min")).focus({ preventScroll: true });
  cambio();
}
function rectGuiado() {               // dónde está el control guiado en pantalla (la flecha, si se ve; si no, el control)
  const f = $("flecha-n");
  if (!f.hidden) return f.getBoundingClientRect();
  const c = guiaActual.control && window.__demo?.pantallaControl(guiaActual.control);
  return c ? { left: c.x - 30, right: c.x + 30, top: c.y - 30, bottom: c.y + 30 } : null;
}
function cuidarTarjeta() {
  const t = $("pasos");
  if (!GUIA.activa || t.hidden || E.modo !== "normal" || !angosta() || TARJETA.min || viaje) return;
  const g = rectGuiado();
  if (!g) return;
  const q = t.getBoundingClientRect(), m = 6;
  const choca = g.right > q.left - m && g.left < q.right + m && g.bottom > q.top - m && g.top < q.bottom + m;
  TARJETA.choques = choca ? TARJETA.choques + 1 : 0;
  if (TARJETA.choques < 2) return;
  TARJETA.choques = 0;
  if (TARJETA.auto) return;
  if (TARJETA.lado === "arriba") ponerTarjeta("abajo", false);     // al otro borde (y el 3D se reencuadra)
  else ponerTarjeta("arriba", true);                                // tampoco abajo: pastilla arriba
  cambio();
}
function cerrarGuiaLista() {          // «¡Listo!» ya se leyó: la caja se va y el microscopio queda libre
  GUIA.tListo = null;
  if (!GUIA.activa || GUIA.paso < PASOS.length) return;
  GUIA.activa = false;
  $("pasos").hidden = true;
  $("b-guia").setAttribute("aria-pressed", "false");
  $("pista").hidden = false;
  cambio();
}
function abrirGuia(v = true) {
  clearTimeout(GUIA.tListo); GUIA.tListo = null;
  limpiarAvisos();
  GUIAME.reiniciar(v);
  if (v && !E.laminilla) { E.laminilla = true; E.lam = 0; E.pinza = 0; E.pendiente = null; S.suena("laminilla.toca"); }     // empezar otra vez: la laminilla regresa a la platina
  $("pasos").hidden = !v;
  $("pasos").classList.remove("desplegada"); $("pasos-barra").setAttribute("aria-expanded", "false");
  TARJETA.paso = -1; TARJETA.min = false; ponerTarjeta("arriba", false);
  $("b-guia").setAttribute("aria-pressed", String(v));
  if (v) { $("ficha").hidden = true; $("pista").hidden = true; }
  cambio();
}

// ---------------------------------------------------------------- evidencia para el piloto (§10)
// Contador local: pasos completados, errores y retos. Sin nombre ni datos personales; solo en localStorage de este equipo.
const SESION_CLAVE = "microscopio-sesion-v1";
const sesion = crearSesion(SESION_CLAVE, ["choque", "mancha", "tope", "aceite40"]);     // ../kit/evidencia.js
window.__sesion = sesion;
const ERRORES_RESUMEN = [
  ["choque", "Choques del objetivo con la laminilla"],
  ["mancha", "Manchas en la lente (dedo)"],
  ["aceite40", "Objetivo de 40× manchado de aceite"],
  ["huella", "Huellas en la muestra (laminilla por el centro)"],
  ["tope", "Forzar el tornillo en el tope"],
];
function abrirResumen(v = true) {
  $("resumen").hidden = !v;
  if (!v) return;
  llenarResumen($("resumen-lista"), filasResumen(sesion.datos(), ERRORES_RESUMEN, PREGUNTAS.length));
  $("resumen-ok").focus();
}
$("resumen-ok").addEventListener("click", () => abrirResumen(false));
$("resumen-cerrar").addEventListener("click", () => abrirResumen(false));
$("resumen-nueva").addEventListener("click", () => { sesion.reiniciar(); abrirResumen(true); });

// ---------------------------------------------------------------- Ponte a prueba (§6): 5 preguntas + reto práctico (../kit/prueba.js)
// [pregunta, opciones, índice de la correcta, explicación] · la correcta va primero: el orden se revuelve cada vez (barajar)
const PREGUNTAS = [
  ["¿Con qué objetivo se empieza?", ["4×", "10×", "40×"], 0,
    "Con el 4× el campo es grande y es fácil encontrar la muestra; luego se sube de aumento."],
  ["Con 40×, ¿con qué tornillo enfocas?", ["El chico", "El grande", "Los dos"], 0,
    "Con 40× el objetivo queda a menos de 1 mm de la laminilla. El tornillo grande (macrométrico) puede romperla. Usa solo el chico (micrométrico), despacio."],
  ["¿Qué cambia el diafragma?", ["La luz", "El aumento", "La muestra"], 0,
    "Abierto da más luz (imagen lavada); cerrado da más contraste y más profundidad de foco, pero menos luz."],
  ["Mueves la laminilla a la derecha. ¿A dónde va la imagen?", ["Izquierda", "Derecha", "No se mueve"], 0,
    "El microscopio invierte la imagen: todo se mueve al revés."],
  ["¿Qué empuja la platina hacia arriba?", ["El piñón", "El revólver", "La pinza"], 0,
    "El piñón del eje de los tornillos empuja la cremallera de la platina, que sube por su guía."],
];
const PRUEBA_K = crearPrueba({
  preguntas: PREGUNTAS, barajar: true, sesion, abrirResumen, vibrar,
  perfecto: "¡Perfecto! Ahora demuéstralo con el microscopio.",
  repaso: "Repasa con «Conocer las partes» o sigue con el reto práctico.",
  reto: {
    titulo: "Reto: enfoca la mejilla a 40× sin romper la laminilla en menos de 2 minutos.",
    texto: "El microscopio empieza apagado, con el 4× y la platina abajo. Prende la luz, enfoca con 4×, sube a 10× y luego a 40×; con 40× usa solo el tornillo chico (micrométrico).",
    boton: "Empezar reto (2 min)", limite: 120000,
    fueraDeTiempo: "Se acabó el tiempo (2 min). Recuerda: 4× para encontrar, 10× y luego 40× solo con el tornillo chico (micrométrico).",
    bien: "Mejilla enfocada a 40× (400× en total) sin tocar la laminilla: núcleo azul y membrana delgada.",
    empezar() {
      if (GUIA.activa) abrirGuia(false);
      if (E.modo === "ocular") cerrarOcular(true);
      Object.assign(E, INICIAL);
      OBJETOS?.reiniciar();
      luzLED(false);
      ponerMuestra("mejilla");
      RETO.roto = false;
    },
    alEmpezar() { aviso("¡Reto! Enfoca la mejilla a 40× en menos de 2 minutos."); cambio(); },
  },
});
const RETO = PRUEBA_K.reto;
const abrirPrueba = PRUEBA_K.abrir, empezarReto = PRUEBA_K.empezarReto;
function revisarReto(s, vistas) {
  if (!RETO.activo) return;
  if (RETO.roto) { PRUEBA_K.terminarReto(false, "Se rompió la laminilla: con el 40× subiste la platina hasta tocar el objetivo. Usa solo el tornillo chico (micrométrico).", "rota"); return; }
  if (E.muestra === "mejilla" && E.laminilla !== false && E.luz && objActual() === 2 && s.desalineado < 0.05 && s.b > 0.3 && s.blur < 0.6 && vistas > 0)
    PRUEBA_K.terminarReto(true);
}
$("b-prueba").addEventListener("click", () => abrirPrueba(true));
$("prueba-cerrar").addEventListener("click", () => abrirPrueba(false));

// «Dibujo ↔ Realista»: el mismo campo explorable con dos acabados (celulas.js / campo.js). Funciona en todas las muestras y
// aumentos; el valor intermedio mezcla los dos. Las laminillas con foto real explorable (raíz) tienen una tercera vista (§12):
// el botón recorre Dibujo → Realista → Foto.
// Botón «Dibujo/Realista» de la fila: tocar cambia con un fundido corto; arrastrarlo de lado es el deslizador (mezcla).
const ESTILO = { v: 0, foto: false, boton: $("o-estilo"), anim: 0, arrastre: null, movio: false };
// foto real dentro del campo (13 dic: cebolla, sangre, hoja y maguey como la raíz): la de este objetivo
const fotoCampo = () => fotoDe(MUESTRAS[E.muestra], OBJ[objActual()].fov);
const conFoto = () => !!fotoCampo();
const esFoto = () => !!MUESTRAS[E.muestra]?.soloFoto || (conFoto() && ESTILO.foto);   // la laminilla se ve con su foto real
// sin laminilla en la platina: solo la luz que pasa (una «foto» vacía)
const VACIA = { id: "vacia", soloFoto: true, vacia: true, fondo: ["#ffffff", "#e6ebf1"], fondoR: "#ffffff", celulas: [], giro: 0, foto: { w: 1, h: 1, um: 1 } };
document.addEventListener("foto-lista", () => cambio());
function ponerEstilo(v, anim = false) {
  if (!anim && ESTILO.anim) { cancelAnimationFrame(ESTILO.anim); ESTILO.anim = 0; }
  ESTILO.v = Math.max(0, Math.min(1, Math.round(v * 100) / 100));
  const real = ESTILO.v >= 0.5, nombre = ESTILO.v === 0 ? "Dibujo" : ESTILO.v === 1 ? "Realista" : `${Math.round(ESTILO.v * 100)} % realista`;
  const soloFoto = !!MUESTRAS[E.muestra]?.soloFoto, foto = esFoto(), tres = conFoto() && !soloFoto;
  $("o-estilo-txt").textContent = foto ? "Foto" : real ? "Realista" : "Dibujo";
  ESTILO.boton.setAttribute("aria-pressed", String(real || foto));
  ESTILO.boton.setAttribute("aria-disabled", String(soloFoto));
  ESTILO.boton.setAttribute("aria-label", soloFoto ? "Imagen: foto real (esta laminilla solo tiene foto)"
    : tres ? `Imagen: ${foto ? "foto real" : nombre}. Toca para pasar de dibujo a realista y a la foto real`
    : `Imagen: ${nombre}. Toca para cambiar entre dibujo y realista; arrástralo de lado para mezclar`);
  ESTILO.boton.classList.toggle("es-foto", foto);
  ESTILO.boton.style.setProperty("--mezcla", ESTILO.v);
  if (ESTILO.v > 0 && MUESTRAS[E.muestra]) {            // a demanda: texturas y créditos de esta laminilla; en Realista, su foto
    pedirCreditos(); TEX.pedir(E.muestra);
    if (ESTILO.v >= 0.5) precargarFoto(E.muestra, OBJ[objActual()].fov);
  }
  actualizarTexturas();
  cambio();
}
// En los ocho cuadros: lo que dice «Foto» al llegar a otra lente o a otra laminilla (textos de E). Sin foto en ese aumento se ve Realista, y así lo dice también el botón
const DE_FOTO = /** @type {Record<string, string>} */ ({ "cebolla 1": "foto_10x", "cebolla 2": "foto_40x", "maguey 2": "foto_maguey_40x", "sangre 2": "foto_sangre", "sangre 3": "foto_sangre" }), deFotoDichas = new Set(); let campoDicho = "", porDecir = false, fraseVista = "", fraseDesde = 0;
function avisoDeFoto() {
  if (!ESTILO.foto || !E.laminilla || MUESTRAS[E.muestra]?.soloFoto) return ""; const A = /** @type {Record<string, any>} */ (COMODIDAD.avisos);
  if (!esFoto()) return A.sin_foto.dice.replace("{lente}", `${OBJ[objActual()].aum}×`);
  const k = DE_FOTO[`${E.muestra} ${objActual()}`]; if (!k || deFotoDichas.has(k)) return ""; deFotoDichas.add(k); return [A[k].dice, A[k].sigue].filter(Boolean).join(" ");
}
/** en cada cuadro: si cambió la lente, la laminilla o se llegó al ocular, el botón se pone al día y se avisa una vez */
function campoAlDia() {
  if (!enPractica() || animandoRev() || E.arrastrandoRev) return; const ve = E.modo === "ocular" && E.laminilla, k = `${E.muestra} ${objActual()} ${ve}`; if (k !== campoDicho) { campoDicho = k; ponerEstilo(ESTILO.v, true); porDecir = !!ve; fraseDesde = performance.now(); }
  if (!porDecir) return; const q = OJ?.U.nodo.querySelector(".om-frase"), f = `${q?.dataset.que} ${q?.querySelector(".om-dicho")?.textContent}`, ya = performance.now();      // al cambiar de lente suele cambiar también la frase del paso, y eso borra el aviso: se dice cuando ya quedó quieta
  if (f !== fraseVista) { fraseVista = f; fraseDesde = ya; } if (ya - fraseDesde < 500) { setTimeout(cambio, 120); return; }
  porDecir = false; const t = avisoDeFoto(); if (t) OJ?.espera(t);
}
// la foto del campo puede ser de otra planta o de otra tinción que el dibujo: se dice al entrar a «Foto» (una vez por foto)
const notasDichas = new Set();
function notaFoto() {
  const k = fotoCampo()?.clave;
  if (!k) return;
  pedirCreditos().then(() => { const f = FOTO.lista[k]; if (f?.nota_pantalla && esFoto() && fotoCampo()?.clave === k && !notasDichas.has(k)) { notasDichas.add(k); aviso(`Foto real: ${f.nota_pantalla}`, 7000); } });
}
function animarEstilo(destino) {
  const v0 = ESTILO.v, t0 = performance.now();
  cancelAnimationFrame(ESTILO.anim);
  const paso = (t) => { const k = Math.min(1, (t - t0) / 350); ponerEstilo(v0 + (destino - v0) * (1 - (1 - k) ** 2), true); ESTILO.anim = k < 1 ? requestAnimationFrame(paso) : 0; };
  ESTILO.anim = requestAnimationFrame(paso);
}
ESTILO.boton.addEventListener("pointerdown", (e) => { ESTILO.arrastre = { x: e.clientX, v: ESTILO.v, id: e.pointerId }; ESTILO.movio = false; });
ESTILO.boton.addEventListener("pointermove", (e) => {
  const a = ESTILO.arrastre;
  if (!a || e.pointerId !== a.id) return;
  if (!ESTILO.movio && Math.abs(e.clientX - a.x) > 6) { ESTILO.movio = true; try { ESTILO.boton.setPointerCapture(e.pointerId); } catch { /* prueba */ } }
  if (ESTILO.movio) { ESTILO.foto = false; ponerEstilo(a.v + (e.clientX - a.x) / 140); }
});
for (const t of ["pointerup", "pointercancel"]) ESTILO.boton.addEventListener(t, () => { ESTILO.arrastre = null; });
ESTILO.boton.addEventListener("click", () => {
  if (ESTILO.movio) { ESTILO.movio = false; return; }
  if (conFoto() && !MUESTRAS[E.muestra].soloFoto) {             // tres vistas: Dibujo → Realista → Foto → Dibujo
    if (ESTILO.foto) { ESTILO.foto = false; ponerEstilo(0); return; }
    if (ESTILO.v >= 0.5) { ESTILO.foto = true; ponerEstilo(1); notaFoto(); return; }
  }
  animarEstilo(ESTILO.v >= 0.5 ? 0 : 1);
});
ESTILO.boton.addEventListener("keydown", (e) => {
  const d = { ArrowRight: 0.1, ArrowUp: 0.1, ArrowLeft: -0.1, ArrowDown: -0.1 }[e.key];
  if (d) { e.preventDefault(); ESTILO.foto = false; ponerEstilo(ESTILO.v + d); }
});

// «Ojo en el ocular»: doble toque en el campo (o Esc / «Salir» para volver). El campo ocupa casi toda la pantalla y abajo
// queda una franja delgada: macro, micro y luz se mueven arrastrando de lado; tocar «Luz» la prende o apaga.
function ponerOjo(v) {
  if (v && (E.modo !== "ocular" || enPractica())) return;
  if (!!E.ojo === v) return;
  E.ojo = v;
  $("ocular").classList.toggle("ojo", v);
  if (v) { $("alternativos").open = false; $("ojo-salir").focus({ preventScroll: true }); }
  for (const oc of OCULARES) oc.clave = null;
  sucio3d = true;
  cambio();
}
function sincronizarOjo() {
  const mm = (E.platina + E.micro) * 1000;
  for (const [id, c] of [["ojo-macro", "macro"], ["ojo-micro", "micro"]]) {
    const el = $(id);
    el.setAttribute("aria-valuenow", String(Math.round(Math.max(-100, Math.min(100, mm * 10)))));
    el.setAttribute("aria-valuetext", `Platina a ${mm.toFixed(c === "macro" ? 1 : 2)} mm del foco`);
    el.style.backgroundPositionX = `${((c === "macro" ? E.platina / 0.01 : E.micro / 0.0002) * 240).toFixed(1)}px`;   // el moleteado avanza al girar
  }
  const l = $("ojo-luz");
  l.setAttribute("aria-valuenow", String(E.luz ? Math.round(E.intensidad * 100) : 0));
  l.setAttribute("aria-valuetext", E.luz ? `Luz prendida al ${Math.round(E.intensidad * 100)} %` : "Luz apagada");
  l.dataset.prendida = String(E.luz);
  l.style.setProperty("--luz", E.luz ? E.intensidad : 0);
}
function conectarFranjaOjo() {
  for (const el of document.querySelectorAll(".ojo-tira")) {
    const c = el.dataset.control;
    let g = null;
    el.addEventListener("pointerdown", (ev) => {
      if (g) return;
      ev.preventDefault();
      g = { id: ev.pointerId, x0: ev.clientX, x: ev.clientX, t: performance.now(), movio: false };
      if (c === "macro") E.macroCrudo = E.platina;
      tomarControl(c);
      try { el.setPointerCapture(ev.pointerId); } catch { /* prueba */ }
    });
    el.addEventListener("pointermove", (ev) => {
      if (!g || ev.pointerId !== g.id) return;
      if (!g.movio && Math.abs(ev.clientX - g.x0) > 5) g.movio = true;
      if (g.movio) moverPerilla(c, (ev.clientX - g.x) * (c === "micro" ? 0.7 : 1));   // a la derecha: sube
      g.x = ev.clientX;
    });
    const fin = (ev) => {
      if (!g || ev.pointerId !== g.id) return;
      const q = g; g = null;
      soltarControl(c);
      if (!q.movio && c === "intensidad" && performance.now() - q.t < 700) luz();
    };
    el.addEventListener("pointerup", fin);
    el.addEventListener("pointercancel", fin);
    el.addEventListener("keydown", (e) => {
      const paso = { ArrowUp: 6, ArrowRight: 6, ArrowDown: -6, ArrowLeft: -6 }[e.key];
      if (paso) { e.preventDefault(); if (c === "macro") E.macroCrudo = E.platina; moverPerilla(c, paso); }
      else if (c === "intensidad" && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); luz(); }
    });
  }
  $("ojo-salir").addEventListener("click", () => ponerOjo(false));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && E.ojo && $("cajon").hidden && !FOTO.abierta) ponerOjo(false); });
}

// Foto real (estándar §5): ya no va dentro del campo. «Ver foto real» abre la tarjeta «Así se ve en la vida real» con la
// foto, su crédito y la nota de la tinción; el botón sale solo donde hay foto (lo que falta: fotos/creditos.json).
const FOTO = { lista: {}, abierta: false };
// arranque ligero: los créditos (y con ellos el botón «Ver foto real») se piden al entrar al ocular o en un rato libre
function pedirCreditos() { return TEX.pedirCreditos().then((j) => { if (FOTO.creditos !== j) { FOTO.lista = j.fotos || {}; FOTO.creditos = j; actualizarBotonFoto(); delete $("o-texturas").dataset.muestra; actualizarTexturas(); creditosFichas(); } return j; }); }
function creditosFichas() {                  // fichas del cajón (fase 2): «Fotos reales: «título», autor · licencia; …»
  document.querySelectorAll("[data-creditos]").forEach((el) => {
    const fs = Object.entries(FOTO.lista).filter(([k, f]) => k.startsWith(el.dataset.creditos + "-") && !f.sin_uso).map(([, f]) => `«${f.titulo}», ${f.autor} · ${f.licencia}`);
    el.textContent = fs.length ? `${fs.length > 1 ? "Fotos reales" : "Foto real"}: ${fs.join("; ")}` : "";
  });
}
document.addEventListener("texturas-listas", () => cambio());
// fotos de la laminilla en este aumento: «<id>-<aumento>» y otras del mismo aumento «<id>-<aumento>-<algo>» (charco: paramecio y alga)
// 11 dic (Gato): «Foto real» no desaparece. Si a este aumento todavía no hay foto, se presta la del aumento más cercano
// (primero el que sigue hacia arriba) y se dice de cuál es: «foto a 40×» en el botón, en la tarjeta y en el crédito.
function fotosDe(k) { const b = `${E.muestra}-${OBJ[k].clave}`; return Object.keys(FOTO.lista).filter((c) => c === b || c.startsWith(b + "-")).map((c) => FOTO.lista[c]); }
function fotosActuales() {
  const k = objActual(); let l = fotosDe(k); FOTO.prestada = "";
  if (!l.length) for (const d of [1, -1, 2, -2, 3, -3]) { if (!OBJ[k + d]) continue; l = fotosDe(k + d); if (l.length) { FOTO.prestada = `${OBJ[k + d].aum}×`; break; } }
  return l;
}
function fotoActual() { const l = fotosActuales(); return l[(FOTO.i || 0) % (l.length || 1)]; }
function enlace(texto, url) {
  const a = document.createElement("a");
  a.href = url; a.target = "_blank"; a.rel = "noopener"; a.textContent = texto;
  return a;
}
function actualizarBotonFoto() {
  const f = INCOGNITA || conFoto() ? null : fotoActual(), b = $("o-verfoto"), texto = FOTO.prestada ? `Foto a ${FOTO.prestada}` : "Foto real";   // con foto en el campo no hay tarjeta aparte
  if (b.hidden !== !f) b.hidden = !f;
  if (b.lastElementChild.textContent !== texto) { b.lastElementChild.textContent = texto; b.setAttribute("aria-label", FOTO.prestada ? `Ver foto real (es la foto a ${FOTO.prestada}: a este aumento todavía no hay)` : "Ver foto real"); }
  if (MUESTRAS[E.muestra]?.fichaFotos) actualizarTexturas();       // su crédito corto cambia con el aumento
  if (f && FOTO.abierta && (FOTO.actual !== f || FOTO.notaDe !== FOTO.prestada)) llenarFoto(f);   // cambió el aumento con la tarjeta abierta
  if (!f && FOTO.abierta) abrirFoto(false);
}
// la foto va en mosaico multirresolución (estándar §5, «Zoom de verdad»): se ve completa y se acerca hasta el detalle del
// original bajando solo los cuadros que se ven (kit/visor-mosaico.js, se importa al abrir la primera foto)
let pVisor = null;
function visor() {
  return (pVisor ||= import("../kit/visor-mosaico.js").then(({ visorMosaico }) =>
    visorMosaico($("foto-lienzo"), { menos: $("foto-menos"), mas: $("foto-mas"), nivel: $("foto-nivel") })));
}
function llenarFoto(f) {
  const m = MUESTRAS[E.muestra], img = $("foto-img"), lienzo = $("foto-lienzo"), alt = `Foto por microscopio de ${m.nombre.toLowerCase()} (${f.tincion})`;
  FOTO.actual = f; FOTO.notaDe = FOTO.prestada;
  img.hidden = !!f.mosaico; lienzo.hidden = $("foto-zoom").hidden = !f.mosaico;
  if (f.mosaico) {
    img.removeAttribute("src");
    lienzo.setAttribute("aria-label", `${alt}. Arrastra para recorrerla; con dos dedos, doble toque o el botón + se acerca.`);
    visor().then((v) => { if (FOTO.actual === f) v.abrir("fotos/" + f.mosaico); });
  } else img.src = "fotos/" + f.archivo;                           // se descarga solo al abrir la tarjeta
  img.alt = alt;
  $("foto-pie").textContent = `${m.nombre} · ${f.aumento_pantalla || f.aumento_original} · ${f.tincion}`;
  const prestada = FOTO.prestada ? `Foto a ${FOTO.prestada}: a ${OBJ[objActual()].aum}× todavía no hay foto real de esta laminilla.` : "";
  $("foto-nota").hidden = !f.nota_pantalla && !prestada;
  $("foto-nota").textContent = [prestada, f.nota_pantalla].filter(Boolean).join(" ");
  $("foto-credito").replaceChildren(`Foto: «${f.titulo}», ${f.autor} · `, enlace(f.licencia, f.licencia_url), " · ", enlace("Wikimedia Commons", f.enlace), f.cambios ? `. Cambios: ${f.cambios}.` : "");
  const n = fotosActuales().length;                                 // más de una foto en este aumento: «Otra foto (1/2)»
  $("foto-otra").hidden = n < 2;
  $("foto-otra").textContent = `Otra foto (${((FOTO.i || 0) % (n || 1)) + 1}/${n})`;
  llenarCreditosTexturas($("foto-texturas"), true);
}
// texturas del modo Realista (recortes de fotos; cada una con la licencia de su foto): en la tarjeta, con qué se tomó de
// cada foto y los cambios; en el ocular, una línea corta «Texturas: autor (licencia)» mientras se ve algo de Realista
function llenarCreditosTexturas(el, largo) {
  const fc = !largo && esFoto() ? FOTO.lista[fotoCampo()?.clave] : null;
  if (fc) {                                  // la foto real de este objetivo, dentro del campo: su crédito a la vista
    el.hidden = false;
    el.replaceChildren("Foto: ", enlace(fc.autor_corto || fc.autor, fc.enlace), " (", enlace(fc.licencia, fc.licencia_url), ")", fc.cambios_corto ? ` · ${fc.cambios_corto}` : "");
    return;
  }
  const c = MUESTRAS[E.muestra].credito;
  if (c) {                                   // laminilla de foto real: su crédito, siempre a la vista
    el.hidden = false;
    el.replaceChildren(largo ? "Foto real explorable: «" : "Foto: ", ...(largo ? [enlace(c.titulo, c.enlace), `», ${c.autor}, `] : [enlace(c.autorCorto || c.autor, c.enlace), " ("]),
      enlace(c.licencia, c.licencia_url), largo ? `. Cambios: ${c.cambios}.` : ")");
    return;
  }
  if (!largo && MUESTRAS[E.muestra].fichaFotos) {   // fase 2: bajo el campo, el crédito corto de la foto real de este aumento
    const fs = fotosActuales(), partes = fs.length ? [FOTO.prestada ? `Foto real (foto a ${FOTO.prestada}): ` : "Foto real: "] : [];
    fs.forEach((f, i) => { if (i) partes.push(" · "); partes.push(enlace(f.autor_corto || f.autor, f.enlace), " (", enlace(f.licencia, f.licencia_url), ")"); });
    el.replaceChildren(...partes);
    return;
  }
  const lista = TEX.creditosDe(FOTO.creditos || {}, E.muestra);
  el.hidden = largo && !lista.length;        // bajo el campo el renglón queda siempre reservado (si no, al llegar los créditos brinca el 3D)
  if (!lista.length) { el.replaceChildren(); return; }
  const partes = [largo ? "Texturas del modo Realista, recortadas de fotos reales y repetidas dentro de las células dibujadas: " : "Texturas: "];
  lista.forEach((t, i) => {
    if (i) partes.push(largo ? "; " : " · ");
    if (largo) partes.push(`${t.partes.join(", ")}, de «`, enlace(t.titulo, t.enlace), `», ${t.autor}, `, enlace(t.licencia, t.licencia_url));
    else partes.push(enlace(t.autor_corto || t.autor, t.enlace), " (", enlace(t.licencia, t.licencia_url), ")");
  });
  if (largo) partes.push(". Cambios: recorte, solo el detalle en gris, orillas fundidas; se giran, escalan y mezclan con el color de cada célula.");
  el.replaceChildren(...partes);
}
function actualizarTexturas() {
  const el = $("o-texturas"), ficha = MUESTRAS[E.muestra]?.fichaFotos, enCampo = esFoto() && fotoCampo()?.clave;
  const clave = enCampo ? `foto|${enCampo}|${!!FOTO.lista[enCampo]}` : ficha ? `${E.muestra}|${OBJ[objActual()].clave}` : E.muestra;
  if (el.dataset.muestra !== clave) { llenarCreditosTexturas(el, false); el.dataset.muestra = clave; }
  el.classList.toggle("visible", (ESTILO.v > 0 || esFoto() || !!MUESTRAS[E.muestra]?.credito || (!!ficha && el.childNodes.length > 0)) && !el.hidden);   // la raíz: el dibujo sale de su foto
}
function abrirFoto(v = true) {
  const f = fotoActual();
  if (v && !f) return;
  if (v && !FOTO.abierta) FOTO.i = 0;
  FOTO.abierta = v;
  if (v) llenarFoto(f);
  $("foto-tarjeta").hidden = !v;
  if (v) $("foto-cerrar").focus(); else if (!$("o-verfoto").hidden) $("o-verfoto").focus();
}
$("o-verfoto").addEventListener("click", () => abrirFoto(true));
$("foto-cerrar").addEventListener("click", () => abrirFoto(false));
$("foto-otra").addEventListener("click", () => { FOTO.i = (FOTO.i || 0) + 1; llenarFoto(fotoActual()); });
$("foto-tarjeta").addEventListener("click", (e) => { if (e.target === $("foto-tarjeta")) abrirFoto(false); });   // tocar fuera cierra
addEventListener("keydown", (e) => { if (e.key === "Escape" && FOTO.abierta) abrirFoto(false); });

// «Señalar» (ocular): etiquetas sobre las estructuras (senalar.js, se importa al primer toque)
const SEN = { on: false, mod: null, clave: null };
$("o-senalar").addEventListener("click", async () => {
  SEN.on = !SEN.on;
  $("o-senalar").setAttribute("aria-pressed", String(SEN.on));
  if (SEN.on && !SEN.mod) SEN.mod = await import("./senalar.js");
  cargarLaminilla(E.muestra);
  SEN.clave = null;
  cambio();
});
function obstaculosSenales(cont) {        // en px del contenedor: controles encima del campo y lo que queda fuera de la pantalla
  const c = cont.getBoundingClientRect(), out = [];
  for (const sel of [".ojo-franja", "#ojo-salir", "#o-aviso", "#pasos"]) {
    const el = document.querySelector(sel);
    if (!el || el.hidden || !el.offsetParent) continue;
    const r = el.getBoundingClientRect();
    if (r.width && r.right > c.left && r.left < c.right && r.bottom > c.top && r.top < c.bottom) out.push({ x: r.left - c.left, y: r.top - c.top, w: r.width, h: r.height });
  }
  const W = innerWidth, H = innerHeight, D = c.width;
  if (c.left < 0) out.push({ x: -1, y: -1, w: -c.left + 1, h: D + 2 });
  if (c.right > W) out.push({ x: W - c.left, y: -1, w: c.right - W + 1, h: D + 2 });
  if (c.top < 0) out.push({ x: -1, y: -1, w: D + 2, h: -c.top + 1 });
  if (c.bottom > H) out.push({ x: -1, y: H - c.top, w: D + 2, h: c.bottom - H + 1 });
  return out;
}
function actualizarSenales(s) {
  const cont = $("senales"), ver = SEN.on && !!SEN.mod && E.modo === "ocular";
  if (cont.hidden === ver) cont.hidden = !ver;
  if (!ver) { SEN.clave = null; return; }
  const D = cont.clientWidth, datos = LAM_DATOS[E.muestra], dx = E.carroX * 1e6, dy = E.carroY * 1e6;
  const estilo = esFoto() ? "foto" : ESTILO.v >= 0.5 ? "realista" : "dibujo";
  let aviso = !E.laminilla ? "No hay laminilla" : !E.luz ? "Prende la luz para ver las señales" : !datos ? "Cargando…" : null;
  let r = { plano: null, items: [] };
  if (CAMBIO.id || animandoRev() || s.desalineado > 0) aviso = "";
  else if (aviso === null) {
    r = SEN.mod.senalesVisibles({ m: muestra(E.muestra), datos, aum: s.o.aum, fov: s.o.fov, dx, dy, D, estilo,
      focoT: s.seco ? undefined : s.foco / s.o.tol, dof: s.dof, capas: s.o.fov <= 1800 && estilo !== "foto" });
    if (!r.plano) aviso = s.o.aum >= 40 ? "Enfoca con el tornillo chico para ver las señales" : "Enfoca para ver las señales";
    else if (!r.items.length) aviso = `En foco: ${r.plano.nombre.toLowerCase()} · aquí no hay nada que señalar en ${s.o.aum}×`;
  }
  const obst = obstaculosSenales(cont);
  const clave = JSON.stringify([D, aviso, r.plano?.id, r.items.map((it) => [it.nombre, Math.round(it.x), Math.round(it.y)]), obst.map((o) => [Math.round(o.x), Math.round(o.y), Math.round(o.w)])]);
  if (clave === SEN.clave) return;
  SEN.clave = clave;
  SEN.n = SEN.mod.dibujarSenales(cont, { items: aviso ? [] : r.items, plano: r.plano, aviso, obstaculos: obst });
  cont.setAttribute("aria-label", "Señales: " + (aviso || [...cont.querySelectorAll(".senal")].map((e) => e.textContent).join(", ")));
}

// «célula encontrada» (encontrada.js, de C): evento «celula-encontrada» en document para abrir el sub-simulador
const ENC = { mod: null, p: null };
function actualizarEncontrada(s) {
  const toca = E.modo === "ocular" && E.laminilla && E.luz && s.desalineado === 0 && !CAMBIO.id && !animandoRev();
  if (toca) ENC.p ||= import("./encontrada.js").then((mod) => { ENC.mod = mod; cambio(); }).catch((err) => reportar(err, "célula encontrada"));
  const estilo = esFoto() ? "foto" : ESTILO.v >= 0.5 ? "realista" : "dibujo";
  ENC.mod?.avisarEncontrada(toca ? { m: muestra(E.muestra), datos: LAM_DATOS[E.muestra], aum: s.o.aum, fov: s.o.fov, dx: E.carroX * 1e6, dy: E.carroY * 1e6,
    estilo, focoT: s.seco ? undefined : s.foco / s.o.tol, dof: s.dof, capas: s.o.fov <= 1800 && estilo !== "foto", b: s.b, manchado: s.manchado } : null);
  avisarEnfocada(toca && s.blur < 0.6 && s.b >= 0.3 && s.b <= 1.55 && !s.seco && !s.manchado ? { muestra: E.muestra, aumento: s.o.aum } : null);
}
// «muestra-enfocada» en document: la imagen lleva ENFOCADA_MS nítida y con luz suficiente por el ocular (cualquier laminilla,
// haya o no células al centro); detail = null cuando deja de estarlo. Los límites son los de guia().
const ENFOCADA_MS = 600, ENF = { clave: "", reloj: 0, avisada: false };
function avisarEnfocada(d) {
  const clave = d ? d.muestra + "|" + d.aumento : "";
  if (clave === ENF.clave) return;
  ENF.clave = clave; clearTimeout(ENF.reloj);
  const avisar = (detail) => document.dispatchEvent(new CustomEvent("muestra-enfocada", { detail }));
  if (ENF.avisada) { ENF.avisada = false; avisar(null); }
  if (d) ENF.reloj = setTimeout(() => { ENF.avisada = true; avisar(d); }, ENFOCADA_MS);
}
// Amatl · descubrimientos: salen de «muestra-enfocada» (lo que ya decide la página); el cuaderno guarda cada uno una sola vez
if (CON_MISTERIO) document.addEventListener("muestra-enfocada", (ev) => {
  const d = /** @type {CustomEvent} */ (ev).detail;
  if (!d) return;
  const foto = E.modo !== "normal" ? { imagen: $("campo"), alt: `Lo que se ve por el ocular con el objetivo de ${d.aumento}×` } : {};
  CUAD.hallazgo(d.aumento === 100 ? "inmersion" : d.aumento === 40 ? "cuatrocientos" : "primera_nitida", foto);
});
// Amatl · «Al cuaderno»: la foto de lo que se ve por el ocular, con los números que da Ollin. El campo es un lienzo 2D:
// conserva lo último que se pintó (con uno WebGL habría que fotografiar en el mismo cuadro en que se pinta)
function fotoAlCuaderno() {
  if (!E.luz || animandoRev() || estadoOptico().desalineado > 0.05) { aviso("Prende la luz y deja el objetivo en su lugar: así se guarda lo que ves."); return null; }
  const v = aOllin(), que = !E.laminilla ? "Sin laminilla" : INCOGNITA ? "Muestra" : MUESTRAS[E.muestra].nombre;
  return CUAD.guardar({ tipo: "foto", titulo: `${que} a ${v.aumento_total}×`, imagen: $("campo"), alt: `Lo que se ve por el ocular con el objetivo de ${v.aumento_objetivo}×`,
    datos: [["Objetivo", `${v.aumento_objetivo}×`], ["Aumento total", `${v.aumento_total}×`], ["Campo que se ve", `${+v.campo_mm.toFixed(2)} mm`]] });
}
$("o-cuaderno").addEventListener("click", () => fotoAlCuaderno());
$("b-cuaderno").addEventListener("click", () => CUAD.abrir());
let guiaActual = { control: null };
// Lo que se ve en un ocular con este estado: la clave (si no cambia, no se repinta) y los datos para pintarlo
function loDelCampo(/** @type {any} */ oc, /** @type {any} */ s, carroX = E.carroX, carroY = E.carroY, puesta = E.laminilla) {
  const nitidez = Math.max(0.1, Math.exp(-s.d / (s.o.tol * 14)));   // muy lejos del foco: luz pareja (se «lava»)
  const m = muestra(E.muestra), dx = carroX * 1e6, dy = carroY * 1e6;
  const clave = [oc.campo.D, E.muestra, objActual(), dx.toFixed(1), dy.toFixed(1), nitidez.toFixed(3), s.blur.toFixed(2),
    s.b.toFixed(3), s.c.toFixed(3), ESTILO.v, TEX.version, versionFotos, versionPlanos, esFoto(), E.polvo, s.foco.toExponential(3), s.dof.toFixed(3), puesta, E.mancha, E.aceite].join("|");
  return { m, dx, dy, clave, pide: { m: puesta ? m : VACIA, fov: s.o.fov, dx, dy, sigma: s.blur, lavado: 1 - nitidez, b: s.b, c: s.c, real: ESTILO.v,
    foto: esFoto() || !puesta, mancha: E.mancha, polvo: E.polvo, foco: s.seco ? undefined : s.foco / s.o.tol, dof: s.dof } };
}
// 1 ene (Gato: la entrada al ocular se trababa en un celular sencillo): la imagen de la muestra se hace aquí, en la mesa, con la laminilla
// ya puesta. De una en una, en ratos libres y solo si nada se mueve ni hay un dedo en la pantalla. Al asomarse ya está pintada.
let adelanta = false, tDedo = 0;
for (const t of ["pointerdown", "pointermove", "pointerup", "pointercancel"]) addEventListener(t, () => { tDedo = performance.now(); }, { capture: true, passive: true });
const mesaQuieta = () => E.modo === "normal" && performance.now() - tDedo > 350 && !gesto && !viaje && !CAMBIO.id && !animandoRev() && !OJ?.O.viajando() && !OBJETOS?.M.gesto() && !OBJETOS?.regresa();
CampoRapido.ocupada = () => E.modo === "viaje" || (E.modo === "normal" && enPractica() && !mesaQuieta());
// Con todo quieto nadie ve un cuadro largo; lo que cuenta es contestar pronto al dedo: por eso van pedazos chicos, casi sin esperar entre uno y otro.
const ADELANTA_MS = 25, ocioso = (/** @type {() => void} */ f) => { setTimeout(f, 12); };
function adelantarCampo() {
  if (adelanta || !enPractica() || E.modo !== "normal") return;
  adelanta = true;
  ocioso(() => {
    adelanta = false; if (E.modo !== "normal") return;
    if (!mesaQuieta() || performance.now() - tInicio < 2500) { adelanta = true; setTimeout(() => { adelanta = false; adelantarCampo(); }, 150); return; }
    const t = performance.now(); while (unPaso()) if (performance.now() - t > ADELANTA_MS) { adelantarCampo(); return; }
  });
}
/** hace una sola cosa de las que trababan la entrada y dice si falta otra: una imagen de la muestra, el campo completo, su revisión o algo de las manos */
function unPaso() {
  const oc = OCULARES[1], ancho = /** @type {HTMLElement | null} */ (document.querySelector(".om-campo"))?.offsetWidth; if (!ancho) return false;
  oc.campo ||= new CampoRapido(oc.lienzo); oc.campo.tamano(ladoDelCampo(ancho));
  const s = estadoOptico(), c = centroAlMirar(), q = loDelCampo(oc, s, c.x, c.y, true);      // con la laminilla todavía en su caja, las imágenes de la que sigue
  if (oc.clave !== q.clave && oc.campo.adelantar(q.pide)) return true;
  if (oc.clave !== q.clave && E.laminilla && E.luz && s.desalineado < 1) { oc.vistas = oc.campo.pintar(q.pide); oc.clave = q.clave; oc.porRevisar = true; return true; }
  if (oc.porRevisar) { oc.porRevisar = false; vigiaDe(oc, 1).ahora(); return true; }
  return !!OJ?.D.preparar(renderer, () => TLA.dibujar(escena, camara), adelantarCampo);      // y las manos que salen al asomarse
}
// vigía: con luz suficiente el campo no puede quedar negro; si pasa, avisa (una vez) y cambia a modo seguro
function vigiaDe(/** @type {any} */ oc, /** @type {number} */ i) {
  return (oc.vigia ||= vigilarNegro({
    nombre: i === 0 ? "el ocular chico del microscopio" : "el campo del microscopio",
    lienzo: () => oc.lienzo,
    debeVerse: () => { const q = estadoOptico(), enMesa = i === 1 && E.modo === "normal"; return E.luz && q.desalineado < 0.05 && !animandoRev() && q.b >= 0.5 && oc.clave !== null && (enMesa ? enPractica() && E.laminilla : oc.lienzo.getBoundingClientRect().width > 0); },
    detalle: () => `${E.laminilla ? E.muestra : "sin laminilla"} ${objActual()}, ${esFoto() ? "foto" : `estilo ${ESTILO.v}`}, lado ${oc.campo.D}${seguro.activo ? ", seguro" : ""}`,
    alFallar: () => { prenderSeguro(); for (const o of OCULARES) { o.campo?.asegurar(); o.clave = null; } setTimeout(cambio, 60); },
  }));
}
// mientras se mira no cambia de tamaño aunque baje la calidad: volver a hacer todas sus imágenes lo congelaba. Entra al salir, en la mesa y por partes
let dprMira = 0;
const ladoDelCampo = (/** @type {number} */ css, k = 1) => { if (!dprMira || E.modo === "normal" || !enPractica()) dprMira = CAL.dprCampo(); return Math.max(48, Math.min(900, Math.round(css * dprMira * k))); };      // en cel, máximo 2 px por px de CSS (1 en calidad ligera)
function pintarOculares() {
  acomodarFoto();
  aOllin();                                                // el mundo al día con lo que hizo la mano, antes de dibujar y de evaluar los pasos
  const s = estadoOptico();
  let vistas = 0;
  const prendido = E.luz && s.desalineado < 1;             // a oscuras (velo negro encima) no hace falta pintar
  for (const [i, oc] of OCULARES.entries()) {
    oc.velo.style.opacity = String(E.luz ? s.desalineado : 1);
    if (i === 1 && E.modo === "normal") { adelantarCampo(); continue; }
    const css = enPractica() ? oc.lienzo.offsetWidth : oc.lienzo.getBoundingClientRect().width;      // el círculo crece con «transform»: su tamaño de verdad no cambia
    if (!css) continue;
    oc.campo ||= new CampoRapido(oc.lienzo);
    // mini ocular: a la mitad. Con «ojo en el ocular» se queda la resolución de antes y el CSS lo amplía: entrar y salir
    // no vuelve a hornear baldosas y cada cuadro cuesta lo mismo
    if (!(i === 1 && E.ojo && oc.campo.D)) oc.campo.tamano(ladoDelCampo(css, i === 0 ? 0.5 : 1));
    const { m, dx, dy, clave, pide } = loDelCampo(oc, s);
    if (animandoRev()) {                         // girando: se pinta al encajar (no se hornean los objetivos de paso)
      oc.clave = null; oc.campo.tMov = performance.now();   // y la precarga espera (hornear a media vuelta da tirones)
      vistas = oc.vistas ?? vistas; continue;
    }
    if (prendido && oc.clave !== clave) {
      oc.vistas = oc.campo.pintar(pide);
      oc.clave = clave;
      oc.porRevisar = false; vigiaDe(oc, i)();
    } else if (i === 1 && oc.porRevisar && E.modo === "ocular") { oc.porRevisar = false; vigiaDe(oc, i)();      // se pintó en la mesa y no dio tiempo de revisarlo ahí
    } else if (!prendido) { oc.vistas = E.laminilla ? contarVisibles(m, s.o.fov, dx, dy) : 0; oc.clave = null; }
    vistas = oc.vistas;
  }
  if (lamPedida && lamPedida !== E.muestra) cargarLaminilla(E.muestra);   // también tras el cambio animado (no en el arranque)
  actualizarSenales(s);
  actualizarEncontrada(s);
  actualizarBotonFoto();
  revisarReto(s, vistas);
  evaluarPasos(s);
  guiaActual = GUIA.activa && !VOLVER.ocular ? guiaDelPaso(s) : guia(vistas);   // salió del ocular a cambiar la laminilla: la guía va a la pinza
  encuadrarPaso();
  escribe($("o-pista-guia"), guiaActual.texto);
  const sinLam = E.modo === "ocular" && !E.laminilla && !CAMBIO.id;      // §12: en el ocular sin laminilla, un botón la pone
  if ($("o-poner-lam").hidden === sinLam) { $("o-poner-lam").hidden = !sinLam; $("ocular-pista").classList.toggle("con-boton", sinLam); }
  PISTA.base ??= $("pista").textContent;
  escribe($("pista"), (!E.laminilla || E.pendiente) && !GUIA.activa ? guiaActual.texto : PISTA.base);   // sin laminilla: la pista dice qué hacer
  atributo($("mini"), "aria-label", "Ocular en vivo: " + guiaActual.texto + " Toca para verlo grande.");
  for (const [c, r] of Object.entries(realces)) {
    const ver = !enPractica() && (E.modo === "ocular" || (E.modo === "normal" && (GUIA.activa || !E.laminilla || !!E.pendiente))) && c === guiaActual.control;   // «!!»: con null, three sí dibuja la malla (anillos rojos en reposo)
    for (const m of r.mallas) m.visible = ver;
  }
  const pg = E.modo === "ocular" ? PERILLA_DE[guiaActual.control] : null;   // también en «Controles alternativos»
  for (const [c, el] of Object.entries(perillas)) el.classList.toggle("guiado", c === pg);
}

// paso nuevo de Guíame: si la pieza es chica en la vista completa, la cámara se acerca (como en el estereoscópico).
// 11 dic, aulas: en una tableta horizontal la pinza abre en ~15 px de pantalla y con el dedo no se llegaba al tope.
// Solo al cambiar de paso: después, el alumno mueve la cámara como quiera.
const VISTA_PASO = { pinza: "platina", laminilla: "platina" };
// 13 dic (Gato, cel de 360 px): también sin Guíame. Bajo el ocular el 3D mide ≈ 150 px de alto y las perillas quedaban
// de 10 a 25 px; ahora se acerca solo al mando que pide la pista (tornillos, carro, luz, revólver…), que así mide lo
// que un dedo. «Ver todo» regresa a la vista completa y deja de seguir a la pista; «Acercar» vuelve a seguirla.
const SEGUIR = { on: true };
const lienzoChico = () => renderer.domElement.clientHeight < 260;
function seguirPista(v) {
  SEGUIR.on = v;
  const b = $("o-vertodo"); b.textContent = v ? "Ver todo" : "Acercar"; b.setAttribute("aria-label", v ? "Ver todo el microscopio" : "Acercar al mando que pide la pista");
  encuadreDe = "";
  if (!v && E.modo === "ocular") ponerCerca(true, 500);
  cambio();
}
let encuadreDe = "";
function encuadrarPaso() {
  if (enPractica()) return;
  const libre = !GUIA.activa && E.modo === "ocular" && SEGUIR.on && lienzoChico();
  if (libre && !guiaActual.control) return;   // sin mando que pedir (ya enfocó): la vista se queda donde está
  const c = GUIA.activa || libre ? guiaActual.control || "" : "", clave = c ? `${E.modo}:${libre ? "libre" : GUIA.paso}:${GRUPO_PASO[c] || c}` : "";
  if (clave === encuadreDe) return;
  if (gesto && E.modo === "ocular") return;   // con el dedo en un tornillo la cámara no se mueve: encuadra al soltarlo
  encuadreDe = clave;
  if (c && E.modo === "normal" && VISTA_PASO[c] && VISTA_PASO[c] !== vistaNormal) irA(VISTA_PASO[c]);
  else if (c && E.modo === "ocular" && GRUPO_PASO[c]) ponerCerca(false, 700, c);   // bajo el ocular: a la pieza del paso
}
// flecha curva sobre el control resaltado, con el sentido de giro (solo en la vista del ocular)
const PISTA = { base: null };
const VERTICAL = new Set(["macro", "micro", "intensidad"]);
function colocarFlecha() {
  const g = guiaActual;
  if (enPractica()) { $("flecha").hidden = $("flecha-n").hidden = true; return; }
  const flecha = E.modo === "ocular" ? $("flecha") : $("flecha-n");
  const otra = E.modo === "ocular" ? $("flecha-n") : $("flecha");
  otra.hidden = true;
  const ver = E.modo === "ocular" || (E.modo === "normal" && (GUIA.activa || !E.laminilla || E.pendiente));
  if (!ver || !g.control || !zonas.length || $("alternativos")?.open) { flecha.hidden = true; return; }
  const z = zonas.find((x) => x.userData.control === g.control && x.getWorldPosition(new THREE.Vector3()).x >= 0) || zonas.find((x) => x.userData.control === g.control);
  const v = z.getWorldPosition(new THREE.Vector3()).project(camara);
  const r = renderer.domElement.getBoundingClientRect(), base = flecha.parentElement.getBoundingClientRect();
  const x = r.left - base.left + (v.x + 1) / 2 * r.width, y = r.top - base.top + (1 - v.y) / 2 * r.height;
  if (v.z > 1 || x < 0 || y < 0 || x > base.width || y > base.height) { flecha.hidden = true; return; }
  flecha.hidden = false;
  flecha.style.left = `${x}px`;
  flecha.style.top = `${y}px`;
  flecha.dataset.tipo = g.sentido === 0 ? "toque" : VERTICAL.has(g.control) ? (g.sentido > 0 ? "arriba" : "abajo") : (g.sentido > 0 ? "derecha" : "izquierda");
}

// ---------------------------------------------------------------- toques en el 3D (vista normal y encuadre del ocular)
const ray = new THREE.Raycaster(), puntero = new THREE.Vector2();
let gesto = null, DEDOS = null;
const orbitaLibre = () => E.modo === "normal" || (E.modo === "ocular" && !enPractica());   // un dedo en vacío gira la vista (también bajo el ocular)
// lo que un gesto en un control puede mover: si un segundo dedo llega antes de 0.4 s, se regresa (era un pellizco)
const MOVIBLES = ["platina", "macroCrudo", "micro", "rev", "revVis", "revVel", "carroX", "carroY", "diafragma", "intensidad", "pinza", "pinzaVuelve", "lam", "laminilla"];
function soltarPorDosDedos(el) {
  const g = gesto;
  gesto = null; soltarControl(g.control);
  if (g.antes && performance.now() - g.t < 400) Object.assign(E, g.antes);
  if (E.arrastrandoRev) { E.arrastrandoRev = false; encajarRevolver(); }
  try { el.releasePointerCapture(g.id); } catch { /* ya no la tenía */ }
  controles.enabled = orbitaLibre();
  window.__registro?.push({ control: g.control, dosDedos: true });
  cambio();
  DEDOS.pasarAOrbita({ id: g.id, x: g.ux, y: g.uy }, g.tipo);
}

let rayoAlDia = false; const queToca = crearQueToca();
function rayo(ev) {
  const r = renderer.domElement.getBoundingClientRect();
  puntero.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
  // un toque busca hasta 48 puntos alrededor del dedo (kit/camara.js, «cerca»): la escena se pone al día una vez, no en cada punto (1 ene: 200 ms en un celular sencillo)
  if (!rayoAlDia) { rayoAlDia = true; queueMicrotask(() => { rayoAlDia = false; }); escena.updateMatrixWorld(); }
  camara.updateMatrixWorld();
  ray.setFromCamera(puntero, camara);
}
// qué control toca el dedo: primero la pieza VISIBLE bajo el dedo (si es un control, ese gana: así una zona grande de
// otro control no le roba el gesto); si no, la zona de toque invisible más cercana (controles chicos o tapados)
const DEDO = crearDedo(leerDedo(COMODIDAD.dedo, TACTO, COMODIDAD.pasos));          // de quién es el dedo: lo decide Maitl (kit/maitl-dedo.js) con lo que declara comodidad.json
const CONTROL_DE_NODO = Object.fromEntries(Object.entries(CONTROLES).map(([c, d]) => [d.nodo, c]));
const controlEn = (ev) => toqueEn(ev)?.id ?? null;
/** lo escondido no se toca (28 dic): con el ojo en el ocular, el frasco del aceite no se ve y le quitaba el dedo al tornillo chico */
const seVe = (/** @type {any} */ o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
/** @returns {{ id: string, directo: boolean, distPx?: number } | null} */
function toqueEn(ev) {
  rayo(ev);
  const m = queToca(ray, tocables).find((h) => seVe(h.object));
  const p = m && parteDe(m.object);
  if (m?.object.userData.cvObjeto) return { id: m.object.userData.cvObjeto, directo: true };       // la hoja de papel
  if (p === "micro_laminilla" && E.lamEn === "caja") return { id: "laminilla", directo: true };    // de canto en su ranura solo asoma la orilla
  if (p === "micro_laminilla" && (laminillaMovible() || enPractica())) {      // en la práctica, sujeta también cuenta como tocada: dice por qué se queda ahí
    const x = partes.micro_laminilla.worldToLocal(m.point.clone()).x;
    return { id: Math.abs(x) < LAM_CENTRO ? "huella" : "laminilla", directo: true };
  }
  // 12 dic (kit/toques.js): donde hay varias gana la que se toca de verdad, la más chica (la del paso, solo si empatan) y la más
  // cercana; y todo control chico tiene al menos 40 px de zona en pantalla (sin quitarle el dedo a una vecina tocada)
  const el = renderer.domElement, cands = [], vz = new THREE.Vector3();
  const directo = p && p !== "micro_laminilla" && CONTROL_DE_NODO[p] ? CONTROL_DE_NODO[p] : p && p.startsWith("micro_objetivo") ? "revolver" : null;
  if (directo) cands.push({ id: directo, directo: true, tamPx: 0, dist: m.distance });
  const tocadas = new Set(ray.intersectObjects(zonas, false).map((x) => x.object));
  for (const z of zonas) {
    const c = z.userData.control;
    if (c === directo || !seVe(partes[CONTROLES[c].nodo]) || (c === "laminilla" && !laminillaMovible())) continue;
    const q = aPantalla(camara, el, z.getWorldPosition(vz)); if (!q) continue;
    const distPx = Math.hypot(ev.clientX - q.x, ev.clientY - q.y);
    if (tocadas.has(z) || (!directo && z.userData.radio * pxPorMetro(camara, el, vz) < MIN_PX / 2 && distPx <= MIN_PX / 2)) cands.push({ id: c, directo: false, distPx });
  }
  return ordenarToques(cands, GUIA.activa ? guiaActual.control : null);
}
/** ¿el dedo está en la caja de laminillas? (Gato, 1 ene) Cuenta lo que se ve de ella y, donde no haya otra cosa, 12 px más a cada lado: con 8, a 360 y con la lente sucia quedaba en 40; nunca menos de 44 */
function cajaEn(ev) {
  rayo(ev); const h = queToca(ray, tocables).find((x) => seVe(x.object)); if (h) return bajo(h.object, CAJA_LAM);
  const c = new THREE.Box3(), p = new THREE.Vector3(), el = renderer.domElement, X = [], Y = []; for (const o of tocables) if (bajo(o, CAJA_LAM)) c.expandByObject(o); if (c.isEmpty()) return false;
  for (let i = 0; i < 8; i++) { const q = aPantalla(camara, el, p.set(i & 1 ? c.max.x : c.min.x, i & 2 ? c.max.y : c.min.y, i & 4 ? c.max.z : c.min.z)); if (!q) return false; X.push(q.x); Y.push(q.y); }
  const r = el.getBoundingClientRect(), cerca = (/** @type {number[]} */ l, /** @type {number} */ v, /** @type {number} */ de, /** @type {number} */ a) => { const m = Math.max(de, Math.min(...l)), M = Math.min(a, Math.max(...l)); return M > m && Math.abs(v - (m + M) / 2) <= Math.max(22, (M - m) / 2 + 12); };      // la caja puede quedar cortada por la orilla: cuenta lo que se ve
  return cerca(X, ev.clientX, r.left, r.right) && cerca(Y, ev.clientY, r.top, r.bottom);
}
// qué objeto de la mesa toca el dedo (Maitl). La laminilla puesta en la platina no: ahí se desliza, y un toque la levanta
function objetoEn(ev) {
  if (!OBJETOS) return null;
  const c = controlEn(ev);
  if (c === "papel") return "papel";
  if (c === "laminilla") return E.lamEn !== "platina" ? "laminilla" : null;
  if (c !== "aceite") return null;
  if (OBJETOS.lugar("gotero") === "frasco") return "gotero";
  const h = queToca(ray, tocables)[0];     // el gotero anda fuera: solo cuenta tocarlo a él, no al frasco
  return h && OBJETOS.esGotero(h.object) ? "gotero" : null;
}
function parteEn(ev) {
  rayo(ev);
  const h = queToca(ray, tocables).find((x) => seVe(x.object));
  return h ? parteDe(h.object) : null;
}

for (const s of ["pointerdown", "pointermove", "pointerup", "pointercancel"]) addEventListener(s, (ev) => { OJ?.oye(/** @type {PointerEvent} */ (ev)); oyeCaja(/** @type {PointerEvent} */ (ev)); }, true);      // qué cosa de la mesa se tocó, para decir qué es: antes de que la cámara y Maitl se repartan el dedo
// un toque que empezó en la caja abre la lista (2 ene): la cámara acerca el dedo a lo que se agarra a 20 px, y al tocar el frente de la caja se tomaba la laminilla. Arrastrar desde ahí la sigue tomando
let dedoCaja = /** @type {{ id: number, x: number, y: number } | null} */ (null), abreYa = false;
function oyeCaja(/** @type {PointerEvent} */ ev) {
  if (!ev.isTrusted) return; const d = dedoCaja;
  if (ev.type === "pointerdown") { dedoCaja = ev.isPrimary && ev.target === renderer.domElement && enPractica() && E.modo === "normal" && !E.conocer && !OBJETOS?.M.sostiene() && !toqueEn(ev) && cajaEn(ev) ? { id: ev.pointerId, x: ev.clientX, y: ev.clientY } : null; return; }
  if (!d || d.id !== ev.pointerId) return; if (ev.type === "pointermove") { if (Math.hypot(ev.clientX - d.x, ev.clientY - d.y) > 8) dedoCaja = null; return; }
  dedoCaja = null; if (ev.type !== "pointerup") return;
  abreYa = true; setTimeout(() => { abreYa = false; OJ?.abreCaja(ev); }, 0);      // cuando todos acabaron con ese dedo
}
const TOCAR = { interruptor: 1, revolver: 1, pinza: 1 };
function conectarToques() {
  const el = renderer.domElement;
  DEDOS = crearDedos(el);
  // en captura: corre antes que OrbitControls; con el dedo en un control, la cámara no gira
  el.addEventListener("pointerdown", (ev) => {
    if (DEDOS.reenviando()) return;        // el dedo que se le pasa a OrbitControls (abajo)
    if (E.modo === "viaje") return;
    if (performance.now() - tInicio < 500) return;   // el toque de «Empezar» no se cuela al revólver
    // 11 dic (cel de Gato): un segundo dedo es de la cámara. Si el primero tenía un tornillo, lo suelta (y si apenas
    // empezaba, lo regresa) y los dos dedos acercan o alejan; si el primero giraba la vista, este no agarra nada.
    const mitades = !!OJ?.mitades();
    if (mitades && gesto) return;                    // dos pulgares, uno en cada tornillo: manda el que llegó primero
    if (gesto?.control) { soltarPorDosDedos(el); return; }
    if (gesto || DEDOS.otros(ev)) return;
    // 28 dic: primero la parte tocada; la mitad de la pantalla, solo en lo vacío. Y nada se queda quieto sin decir por qué
    const toque = E.conocer && E.modo === "normal" ? null : toqueEn(ev);      // «Conocer»: arrastrar solo gira la cámara
    const paso = OJ?.conPasos() ? (OJ.paso() === "dentro" ? "platina" : OJ.paso()) : null, mitad = mitades ? OJ?.enMitad(ev.clientX) ?? [] : [], q = DEDO.quien({ toque: toque?.id === "huella" && (paso || (enPractica() && !laminillaMovible())) ? { ...toque, id: "laminilla" } : toque, vacio: mitad[0] ?? null, paso });
    const control = q.control, parece = paso && !q.dice && toque?.id !== control ? DEDO.parece(parteEn(ev), paso) : null; if (q.dice) OJ?.espera(q.dice); else if (parece && parece.control !== control) OJ?.espera(parece.dice);
    gesto = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, ux: ev.clientX, uy: ev.clientY, t: performance.now(), ts: ev.timeStamp, tu: performance.now(), vx: 0, vy: 0, control, movio: false,
      antes: control ? foto(E, MOVIBLES) : null, tipo: ev.pointerType, caja: !!OJ && !toque && E.modo === "normal" && cajaEn(ev), parece: parece?.control === control ? parece.dice : "", par: control && control === mitad[0] && toque?.id !== control ? mitad[1] : E.modo === "ocular" && control?.startsWith("carro") ? (control === "carroX" ? "carroY" : "carroX") : null, mano: null };      // par: esa mitad mueve dos (el carro, a los lados y arriba y abajo)
    if (control === "macro") E.macroCrudo = E.platina;
    if (control === "huella") {          // por el centro: el dedo deja huellas en la muestra
      aviso("Tómala por las orillas para no dejar huellas en la muestra.");
      window.__sesion?.error("huella");
    }
    if (control) { controles.enabled = false; tomarControl(control); }  // en vacío (también bajo el ocular): OrbitControls gira la vista
    if (control) {
      viaje = null;
      try { el.setPointerCapture(ev.pointerId); } catch { /* eventos sintéticos de prueba */ }
      if (control === "revolver") E.arrastrandoRev = true;
    }
  }, { capture: true });
  el.addEventListener("pointermove", (ev) => {
    if (!gesto || ev.pointerId !== gesto.id) return;
    const ahora = performance.now(), dt = Math.max(1, ahora - gesto.tu);
    const dx = ev.clientX - gesto.ux, dy = ev.clientY - gesto.uy;
    if (Math.hypot(ev.clientX - gesto.x, ev.clientY - gesto.y) > 8 && !gesto.movio) { gesto.movio = true; if (gesto.control && gesto.control !== "pinza") OJ?.toco(gesto.control); }
    if (gesto.control && gesto.movio) {
      if (gesto.par) { gesto.mano ||= Math.abs(ev.clientX - gesto.x) >= Math.abs(ev.clientY - gesto.y) ? "carroX" : "carroY"; correMuestra(dx, dy); }
      else arrastrarControl(gesto.control, dx, dy);
      gesto.vx = gesto.vx * 0.6 + (dx / dt) * 0.4;            // velocidad suavizada (px/ms), para el registro
      gesto.vy = gesto.vy * 0.6 + (dy / dt) * 0.4;
    }
    gesto.ux = ev.clientX; gesto.uy = ev.clientY; gesto.tu = ahora;
  });
  const soltar = (ev) => {
    if (!gesto || ev.pointerId !== gesto.id) return;
    const g = gesto;
    gesto = null;
    controles.enabled = orbitaLibre();
    // 23 dic (B): si el paso de Guíame cambió con el dedo puesto (enfocó con el tornillo chico), el encuadre de la pieza
    // que sigue esperaba a que se soltara; sin este aviso nadie lo volvía a pedir y la cámara se quedaba en los tornillos
    cambio();
    soltarControl(g.control);                          // si sigue girando o se detiene lo dice su fricción (tacto.json)
    if (g.control === "revolver") { E.arrastrandoRev = false; if (g.movio) encajarRevolver(); }
    if (g.control === "pinza") {      // si no abrió nada, dice qué es y hacia dónde se abre; y si sí, cuenta como explorar
      if (E.pinza < 0.05) { const { vx, vy } = vectorMano("pinza"); OJ?.pinza(Math.abs(vx) >= Math.abs(vy) ? (vx > 0 ? "a la derecha" : "a la izquierda") : vy > 0 ? "hacia abajo" : "hacia arriba"); }
      else { OJ?.toco("pinza"); if (g.movio) soltarPinza(); else { E.pinzaVuelve = true; cambio(); } }   // tocarla abierta: se suelta
    }
    if (g.control === "laminilla" && g.movio && E.pinza >= 0.5) soltarLaminilla();
    window.__registro?.push({ control: g.control, ms: Math.round(performance.now() - g.t), desde_ultimo: Math.round(performance.now() - g.tu), v: +Math.hypot(g.vx, g.vy).toFixed(3), movio: g.movio });
    if (!g.movio && g.parece) OJ?.espera(g.parece);     // tocó la platina sin arrastrar: con qué se sube
    if (g.movio) return;                               // «Usar»: mover nunca abre fichas
    // lo que duró el dedo, por la hora de los eventos: si la página se atora un momento (carga de fotos), un toque
    // corto no se toma por toque largo ni se pierde
    if (ev.timeStamp - g.ts > 700 && !(enPractica() && g.control === "interruptor")) return;      // en la práctica el interruptor responde aunque se oprima largo
    if (E.conocer && E.modo === "normal") {            // «Conocer»: tocar una parte muestra su ficha
      const parte = parteEn(ev);
      if (enPractica()) { OJ?.tocaParte(parte); return; }
      if (REC.activo) { if (parte) irParte(ORDEN.indexOf(parte)); }
      else if (parte) ficha(parte);
      else { $("ficha").hidden = true; quitarSeleccion(); }
      return;
    }
    if (abreYa) return;
    if (g.caja && enPractica()) { OJ?.abreCaja(ev); return; }      // tocar la caja: la misma lista de Muestras; arrastrar desde ella gira la vista, como siempre
    if (g.control && g.control in TOCAR && g.control !== "pinza") OJ?.toco(g.control);      // lo que responde a un toque sin arrastrar
    if (g.control === "interruptor") luz();
    else if (g.control === "aceite") { if (OBJETOS && E.modo === "normal") aviso("El gotero está fuera del frasco: tómalo de la mesa."); else if (CON_OJOS) aviso("La gota se pone con la mano: vuelve al microscopio y lleva el gotero sobre la laminilla."); else ponerAceite(); }
    else if (g.control === "laminilla" && OBJETOS && E.modo === "normal" && E.lamEn === "platina" && E.lam === 1 && !E.laminilla) OBJETOS.M.tomar("laminilla");
    else if (g.control === "laminilla" && enPractica() && E.lamEn === "platina" && E.pinza < 0.5) aviso("Primero abre la pinza: arrástrala hasta su tope.");      // sujeta no se mueve, y se dice por qué
    else if (g.control === "revolver") siguienteObjetivo();
    else if (!g.control && E.modo === "normal" && parteEn(ev) === "micro_ocular") { if (enPractica()) OJ?.mirar(); else abrirOcular(); }   // tocar el ocular: mirar por él
  };
  el.addEventListener("pointerup", soltar);
  el.addEventListener("lostpointercapture", (ev) => { if (gesto && ev.pointerId === gesto.id) setTimeout(() => { if (gesto && gesto.id === ev.pointerId) cerrarGesto(); }, 0); });
  el.addEventListener("pointercancel", (ev) => { if (!gesto || ev.pointerId !== gesto.id) return; soltarControl(gesto.control); gesto = null; cambio(); controles.enabled = orbitaLibre(); if (E.arrastrandoRev) { E.arrastrandoRev = false; encajarRevolver(); } });
}

// ---------------------------------------------------------------- consola de perillas (vista por el ocular)
// 4 perillas grandes: se giran arrastrando en círculo (empezando en el borde) o de arriba abajo; con inercia suave.
// Cada una mueve el mismo estado que su pieza, así que el 3D de atrás gira a la par. Tocar «Luz» prende o apaga.
const PERILLAS = [
  { id: "macro", nombre: "Macro", aria: "Tornillo macrométrico (enfoque grueso)", continua: true },
  { id: "micro", nombre: "Micro", aria: "Tornillo micrométrico (enfoque fino)", continua: true },
  { id: "intensidad", nombre: "Luz", aria: "Luz: toca para prender o apagar; gira para cambiar la intensidad", continua: false },
  { id: "diafragma", nombre: "Diafragma", aria: "Diafragma: gira a la derecha para abrir", continua: false },
];
const PERILLA_DE = { macro: "macro", micro: "micro", intensidad: "intensidad", interruptor: "intensidad", diafragma: "diafragma" };
const perillas = {};
const vectorPerilla = (c, u) => (c === "diafragma" ? { vx: u, vy: 0 } : { vx: 0, vy: -u });   // u > 0: subir / abrir
function moverPerilla(c, u) { const v = vectorPerilla(c, u); arrastrarControl(c, v.vx, v.vy); }

function crearConsola() {                 // perillas del kit (../kit/perillas.js)
  for (const p of PERILLAS) perillas[p.id] = crearPerilla($("consola"), p, {
    activo: () => E.modo === "ocular",
    mover: moverPerilla,
    empezar(c) { if (c === "macro") E.macroCrudo = E.platina; tomarControl(c); },
    tocar(c) { if (c === "intensidad") luz(); },
    soltar(c) { soltarControl(c); },                  // la perilla de pantalla mueve el mismo control: misma fricción
  });
}
function sincronizarPerillas() {
  const giro = { macro: E.platina / 0.01 * 360, micro: E.micro / 0.0002 * 360, intensidad: -135 + 270 * E.intensidad, diafragma: -135 + 270 * E.diafragma };
  const valor = { macro: "grueso", micro: "fino", intensidad: E.luz ? `${Math.round(E.intensidad * 100)} %` : "apagada", diafragma: `${Math.round(E.diafragma * 100)} % abierto` };
  const texto = { macro: `Platina a ${((E.platina + E.micro) * 1000).toFixed(1)} mm del foco`, micro: `Platina a ${((E.platina + E.micro) * 1000).toFixed(2)} mm del foco`,
    intensidad: E.luz ? `Luz prendida al ${Math.round(E.intensidad * 100)} %` : "Luz apagada", diafragma: `Diafragma ${Math.round(E.diafragma * 100)} % abierto` };
  for (const [c, el] of Object.entries(perillas)) girarPerilla(el, giro[c], valor[c], texto[c]);
  perillas.intensidad.dataset.prendida = String(E.luz);
}

// la muestra sigue al dedo, a la escala de lo que se ve (la laminilla va al revés): arrastrando la imagen o en la mitad del carro
function correMuestra(dx, dy, mueve = ["carroX", "carroY"]) {
  const ancho = $("campo").getBoundingClientRect().width; if (!(ancho > 0)) return false;
  const m = OBJ[objActual()].fov / ancho * 1e-6;
  const x = mueve.includes("carroX") ? E.carroX - dx * m : E.carroX, y = mueve.includes("carroY") ? E.carroY - dy * m : E.carroY;
  E.carroX = limitar(x, -CARRO_X, CARRO_X); E.carroY = limitar(y, -CARRO_Y, CARRO_Y); limitarCarro(); cambio();
  if (Math.hypot(x - E.carroX, y - E.carroY) > 1e-7) OJ?.tope(Math.abs(x - E.carroX) >= Math.abs(y - E.carroY) ? "carroX" : "carroY");      // se acabó la muestra
  return true;
}
// arrastrar la imagen grande mueve la laminilla
function conectarCampoGrande() {
  const el = $("campo");
  let ant = null, dedo = null;              // un arrastre que empieza en el campo solo mueve la laminilla
  // pellizcar no corre la muestra (G, 28 dic): si llega otro dedo a la imagen, regresa a donde estaba y dice cómo se acerca
  const UNO = crearUnDedo({ alDos: () => { if (toque) { E.carroX = toque.cx; E.carroY = toque.cy; cambio(); } ant = null; dedo = null; toque = previo = null; if (enPractica()) OJ?.espera(COMODIDAD.avisos.pellizco.dice); } });
  for (const t of ["pointerup", "pointercancel"]) addEventListener(t, (ev) => UNO.sube(/** @type {PointerEvent} */ (ev).pointerId), true);
  let toque = null, previo = null;          // doble toque: «ojo en el ocular» (el carro vuelve a donde estaba antes del primer toque)
  el.addEventListener("pointerdown", (ev) => {
    if (!UNO.baja(ev.pointerId)) return;
    ant = [ev.clientX, ev.clientY]; dedo = ev.pointerId;
    toque = { x: ev.clientX, y: ev.clientY, t: ev.timeStamp, cx: E.carroX, cy: E.carroY };   // hora del toque (aunque la página esté ocupada)
    try { el.setPointerCapture(ev.pointerId); } catch { /* prueba */ }
  });
  el.addEventListener("pointermove", (ev) => {
    if (!ant || ev.pointerId !== dedo) return;
    // 17 dic (mono, semilla 1 a 360 px): el ocular se cerró con el dedo todavía abajo; el campo mide 0 px y fov / 0 = ∞,
    // 0 × ∞ = NaN en el carro y de ahí a la cámara. Sin campo a la vista, el arrastre ya no es de la laminilla
    if (!correMuestra(ev.clientX - ant[0], ev.clientY - ant[1], DEDO.imagen)) { ant = null; dedo = null; return; }
    ant = [ev.clientX, ev.clientY];
  });
  const fin = (ev) => { if (ev.pointerId === dedo) { ant = null; dedo = null; } };
  el.addEventListener("pointerup", (ev) => {
    if (ev.pointerId !== dedo) return;
    const ahora = ev.timeStamp;
    if (toque && ahora - toque.t < 300 && Math.hypot(ev.clientX - toque.x, ev.clientY - toque.y) < 10) {
      if (previo && ahora - previo.t < 380 && Math.hypot(ev.clientX - previo.x, ev.clientY - previo.y) < 40) {
        E.carroX = previo.cx; E.carroY = previo.cy;
        previo = null;
        ponerOjo(!E.ojo);
      } else previo = { ...toque, t: ahora };
    } else previo = null;
    fin(ev);
  });
  el.addEventListener("pointercancel", fin);
}

// ---------------------------------------------------------------- entrar y salir del ocular
const cortina = $("cortina");
function animar(dur, paso) {
  return new Promise((listo) => {
    const t0 = performance.now();
    const f = (t) => { const k = Math.min(1, (t - t0) / dur); paso(suave(k)); if (k < 1) requestAnimationFrame(f); else listo(); };
    requestAnimationFrame(f);
  });
}
function radioCortina(k) {          // k = 0: abierta; 1: cerrada (todo negro salvo nada)
  cortina.style.setProperty("--r", `${(1 - k) * 150}%`);
  cortina.hidden = k <= 0;
}
function moverLienzo(destino) {
  if (renderer.domElement.parentElement !== destino) destino.appendChild(renderer.domElement);
  renderer.setPixelRatio(dprLienzo());                // bajo el ocular, a la resolución real de la pantalla
  ajustar();
}

function cerrarGesto() {          // gesto a medias (cambio de vista, captura perdida): suelta y encaja
  if (gesto) soltarControl(gesto.control);
  gesto = null;
  if (E.arrastrandoRev) { E.arrastrandoRev = false; encajarRevolver(); }
  if (controles) controles.enabled = orbitaLibre();
}
async function abrirOcular(inmediato = false) {
  limpiarAvisos();                                   // §12: los mensajes de la vista anterior no se quedan
  if (manoLlena()) return;
  if (E.modo !== "normal" || !partes.micro_ocular) return;     // (antes de que cargue el modelo no hay ocular)
  pedirCreditos();                                   // el botón «Ver foto real» y los créditos
  VOLVER.ocular = false;
  cerrarGesto();
  salirRecorrido(false);
  quitarSeleccion();
  controles.enabled = false;
  $("ficha").hidden = true;
  if (enPractica()) {                                // desde los ojos: la cabeza baja y el círculo de luz crece desde la lente
    E.modo = "viaje"; centrarMuestra(); correrDeLaBurbuja();
    $("ocular").hidden = false; cambio();
    await OJ?.asomarse(true);
    E.modo = "ocular"; cambio();
    return;
  }
  if (!inmediato) {
    E.modo = "viaje";
    controles.enabled = false;
    const ida = new Promise((r) => viajar(poseOjo(), 1000, r));
    await animar(1000, (k) => radioCortina(Math.max(0, (k - 0.45) / 0.55)));   // la viñeta se cierra al final del viaje
    await ida;
  }
  E.modo = "ocular";
  controles.enabled = false;
  centrarMuestra();
  $("escena").hidden = true;
  $("ocular").hidden = false;
  moverLienzo($("lienzo-o"));
  encuadreDe = "";                                    // al entrar: vista completa y, enseguida, al mando que pide la pista
  ponerCerca();                                       // encuadre lateral (o la pieza del paso), con sus límites
  cambio();
  const campo = document.querySelector(".campo");
  if (inmediato) { radioCortina(0); campo.style.clipPath = ""; return; }
  campo.style.clipPath = "circle(0% at 50% 50%)";
  radioCortina(0);
  await animar(550, (k) => (campo.style.clipPath = `circle(${(k * 50).toFixed(2)}% at 50% 50%)`));   // se abre el círculo de luz
  campo.style.clipPath = "";
}

async function cerrarOcular() {
  limpiarAvisos();                                   // §12: los mensajes de la vista anterior no se quedan
  if (E.modo !== "ocular") return;
  ponerOjo(false);
  cerrarGesto();
  E.modo = "viaje";
  if (enPractica()) {
    await OJ?.asomarse(false);
    $("ocular").hidden = true; E.modo = "normal"; controles.enabled = true; cambio();
    return;
  }
  const campo = document.querySelector(".campo");
  await animar(400, (k) => (campo.style.clipPath = `circle(${((1 - k) * 50).toFixed(2)}% at 50% 50%)`));
  radioCortina(1);
  $("ocular").hidden = true;
  $("escena").hidden = false;
  campo.style.clipPath = "";
  moverLienzo($("lienzo"));
  quitarCerca();
  ponerCamara(poseOjo());
  cambio();
  const vuelta = new Promise((r) => viajar(poseVista(vistaNormal), 1000, r));
  await animar(600, (k) => radioCortina(1 - k));
  await vuelta;
  E.modo = "normal";
  controles.enabled = true;
}

// ---------------------------------------------------------------- arranque y ciclo
let iniciado = false;
function ajustar() {
  const cont = renderer.domElement.parentElement || $("lienzo");
  const w = cont.clientWidth, h = cont.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h);
  sucio3d = true;                                   // cambiar el tamaño borra el lienzo WebGL
  const m = enPractica() ? null : marcoMeta();
  MARCO.a = MARCO.ta = m ? m.a : 0; MARCO.b = MARCO.tb = m ? m.b : h; MARCO.t = performance.now();
  proyectar();
}
// §12: la pieza se encuadra en la franja libre del lienzo (sin barras, guía, ficha ni botones encima). La cámara mira
// como si el lienzo midiera solo esa franja (setViewOffset): lo que queda fuera es fondo, nunca el microscopio.
const MARCO = { a: 0, b: 0, ta: 0, tb: 0, t: 0 }, FRANJA_PX = 180;
function marcoMeta() {
  const r = renderer.domElement.getBoundingClientRect();
  if (!r.height || !r.width || E.ojo) return null;
  const sobre = (el) => {
    if (!el || el.hidden || el.closest("[hidden]")) return null;
    const q = el.getBoundingClientRect();
    const x0 = r.left + r.width * 0.3, x1 = r.right - r.width * 0.3;           // solo estorba lo que cae sobre la franja central (la pieza)
    return q.width && q.height && q.right > x0 && q.left < x1 && q.bottom > r.top && q.top < r.bottom ? q : null;
  };
  const arriba = E.modo === "ocular" ? [] : [$("vistas"), document.querySelector(".barra"), $("mini"), $("b-ajustes"), $("pasos")];
  const abajo = E.modo === "ocular" ? [document.querySelector(".o-barra")]
    : [document.querySelector(".acciones"), $("pista"), document.querySelector(".zona-conocer"), $("reto-reloj"), $("pasos")];   // la guía, arriba o abajo
  /** la franja libre sin contar esos letreros @param {any[]} fuera */
  const franja = (fuera) => {
    let a = 0, b = r.height;
    for (const el of arriba) { const q = fuera.includes(el) ? null : sobre(el); if (q && q.top - r.top < r.height * 0.5) a = Math.max(a, q.bottom - r.top + 6); }
    for (const el of abajo) { const q = fuera.includes(el) ? null : sobre(el); if (q && q.bottom - r.top > r.height * 0.5) b = Math.min(b, q.top - r.top - 6); }
    return { a, b, alto: b - a };
  };
  // 27 dic: a 360 px, con la guía abierta quedaban 202 px libres y hacían falta 222: se apagaba el encuadre y el microscopio salía enorme, cortado y
  // detrás de la tarjeta. Ahora, si hay lugar para verlo entero (FRANJA_PX), va ahí; si no, se encuadra sin contar la tarjeta y luego sin la pista,
  // como en kit/camara.js: las barras y los botones cuentan siempre.
  const cabe = Math.min(FRANJA_PX, r.height * 0.3); let f = franja([]);
  if (f.alto < cabe) f = franja([$("pasos")]);
  if (f.alto < cabe) f = franja([$("pasos"), $("pista")]);
  return f.alto < cabe ? { a: 0, b: r.height } : { a: f.a, b: f.b };
}
function proyectar() {
  if (enPractica()) { OJ?.O.proyectar(OJ.columna()); return; }      // antes de preguntar el tamaño: a medio viaje, preguntarlo acomoda toda la página
  const W = renderer.domElement.clientWidth, H = renderer.domElement.clientHeight;
  if (!W || !H) return;
  if (MARCO.a <= 0.5 && Math.abs(MARCO.b - H) <= 0.5) { camara.clearViewOffset(); camara.aspect = W / H; }
  else { const hf = Math.max(1, MARCO.b - MARCO.a); camara.aspect = W / hf; camara.setViewOffset(W, hf, 0, -MARCO.a, W, H); }
  camara.updateProjectionMatrix();
}
// 23 dic (falla que encontró B en la unidad): mirando por el ocular en cel, al llegar a «Objetivo 10×» el revólver
// quedaba unos píxeles ARRIBA de la orilla del lienzo chico (fuera de él, bajo la tarjeta del paso) y el dedo no lo
// alcanzaba. La causa: el paso cambiaba con el dedo todavía en el tornillo chico y, al soltarlo, la cámara no viajaba al
// revólver (arreglado en «soltar»). Esto es la red: cuando la cámara ya llegó y el marco está quieto, la pieza que pide
// la guía tiene que quedar dentro del lienzo con margen para el dedo; si no (la tarjeta creció, el lienzo es más bajo
// dentro de una unidad), la cámara se recorre lo justo, sin girar ni acercar.
// Una vez por encuadre y pieza: si después el alumno mueve la vista, no se le pelea.
let aseguradoDe = "";
const vAseg = new THREE.Vector3();
function asegurarGuiado() {
  if (E.modo !== "ocular" || viaje || gesto || dedosAbajo > 0 || !guiaActual.control) return;
  const claveAseg = `${encuadreDe}|${guiaActual.control}`;
  if (aseguradoDe === claveAseg) return;
  if (Math.abs(MARCO.a - MARCO.ta) > 0.5 || Math.abs(MARCO.b - MARCO.tb) > 0.5) return;       // el marco aún se acomoda
  const z = zonas.find((x) => x.userData.control === guiaActual.control && x.getWorldPosition(vAseg).x >= 0) || zonas.find((x) => x.userData.control === guiaActual.control);
  const W = renderer.domElement.clientWidth, H = renderer.domElement.clientHeight;
  if (!z || W < 120 || H < 120) return;
  aseguradoDe = claveAseg;
  camara.updateMatrixWorld();
  const w = z.getWorldPosition(new THREE.Vector3()), v = w.clone().project(camara);
  const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H, my = Math.min(MIN_PX + 16, H * 0.3), mx = Math.min(MIN_PX + 16, W * 0.3);
  const dx = x < mx ? mx - x : x > W - mx ? W - mx - x : 0, dy = y < my ? my - y : y > H - my ? H - my - y : 0;   // px que la pieza debe recorrerse en pantalla
  if (v.z > 1 || (!dx && !dy)) return;
  const porPx = 2 * camara.position.distanceTo(w) * Math.tan(THREE.MathUtils.degToRad(camara.fov) / 2) / (MARCO.b - MARCO.a > 1 ? MARCO.b - MARCO.a : H);   // metros por px a la distancia de la pieza
  const d = new THREE.Vector3(0, 1, 0).applyQuaternion(camara.quaternion).multiplyScalar(dy * porPx).addScaledVector(new THREE.Vector3(1, 0, 0).applyQuaternion(camara.quaternion), -dx * porPx);
  viajar({ p: camara.position.clone().add(d), t: controles.target.clone().add(d) }, 250);
}
function seguirMarco(t, dt) {
  if (enPractica()) return;        // se mide cada 150 ms (sin forzar el diseño en cada cuadro) y se acerca suave
  if (t - MARCO.t > 150) { MARCO.t = t; cuidarTarjeta(); const m = marcoMeta(); if (m) { MARCO.ta = m.a; MARCO.tb = m.b; } asegurarGuiado(); }
  const k = Math.min(1, dt / 140), cerca = (x, y) => Math.abs(x - y) < 0.5;
  const a = cerca(MARCO.a, MARCO.ta) ? MARCO.ta : MARCO.a + (MARCO.ta - MARCO.a) * k;
  const b = cerca(MARCO.b, MARCO.tb) ? MARCO.tb : MARCO.b + (MARCO.tb - MARCO.b) * k;
  if (a !== MARCO.a || b !== MARCO.b) { MARCO.a = a; MARCO.b = b; proyectar(); sucio3d = true; }
}

// estado inicial, siempre igual: 4×, luz apagada, platina abajo, vista completa en 3/4
// 13 dic (regla de Gato): los mandos que giran o deslizan suenan de corrido, no como clics repetidos: cada uno con SU
// roce (Caquiztli: S.mueve), más fuerte y agudo mientras más rápido va el dedo, y callado en cuanto se detiene.
// «rápido» de cada mando: platina 20 mm/s, micro 0.4 mm/s, carro 12 mm/s, luz y diafragma: su recorrido en 0.7 s,
// revólver: un objetivo en 0.4 s.
const RAPIDO = { macro: 0.02, micro: 0.0004, carro: 0.012, luz: 1.4, diafragma: 1.4, "revolver-giro": 2.5 };
const EVENTO_MANDO = { macro: "macro.gira", micro: "micro.gira", carro: "carro.desliza", luz: "luz.gira", diafragma: "diafragma.desliza", "revolver-giro": "revolver.gira" };
let mandosAnt = null;
function trinquete() {
  const a = { macro: E.platina, micro: E.micro, carro: E.carroX + E.carroY, luz: E.intensidad, diafragma: E.diafragma, "revolver-giro": E.revVis };
  if (mandosAnt) for (const k of Object.keys(a)) if (a[k] !== mandosAnt[k]) S.mueve(EVENTO_MANDO[k], a[k] - mandosAnt[k], RAPIDO[k]);
  mandosAnt = a;
}
function estadoInicial() {
  Object.assign(E, INICIAL, LLEGA);
  luzLED(false);
  mandosAnt = null;
  gesto = null;
  OBJETOS?.reiniciar(CON_OJOS ? "caja" : "platina");
  for (const c of CT.ids) { CT.soltar(c); alDia(c); }
  if (E.modo === "normal") irA("completa", true);
  cambio();
}

// lo que se lleva con la mano: aquí solo se dice dónde está cada cosa y qué pasa al usarla (objetos.js hace lo demás)
let verMesa = "";                                      // con algo en la mano, la vista se abre una vez para que se vea a dónde va
const PUNTAS = /** @type {number[]} */ ([]);          // hasta dónde se puede subir la laminilla con cada objetivo en su lugar
/** la punta más baja de las que quedan encima de la laminilla al meterla (media laminilla son 38 × 13 mm): con el de 4× puesto, las de junto cuelgan más que la suya y la laminilla las cruzaba (1 ene) */
const puntaMasBaja = () => Math.min(...["4x", "10x", "40x", "100x"].map((n) => new THREE.Box3().setFromObject(partes[`micro_objetivo_${n}`])).filter((b) => b.min.x < 0.04 && b.max.x > -0.04 && b.max.z > -0.015 && b.min.z < 0.05).map((b) => b.min.y));
function conectarObjetos() {
  // `mete`: a qué distancia del hueco se deja. Con los ojos, en el hueco: la muestra ya queda en el rayo antes de soltar (28 dic)
  const afuera = Object.assign(() => [E.carroX, partes.micro_laminilla.userData.p0.z - E.carroY], { largo: LAM_Z, mete: CON_OJOS ? 0 : LAM_Z });
  actualizarModelo();
  OBJETOS = crearObjetos({ escena, camara, lienzo: renderer.domElement, controles, camaraKit: CAM, contenedor: $("escena"), boton: $("b-soltar"), tacto: TACTO, nodos: TLA.nodos, E, S, afuera,
    altoPlatina: () => partes.micro_platina.position.y + 0.0002, aviso, cambio,
    activo: () => E.modo === "normal" && !E.conocer && !OJ?.enDentro() && !viaje && !CAMBIO.id && performance.now() - tInicio >= 500, queToca: objetoEn,
    conOjos: CON_OJOS, alza: CON_OJOS ? 72 : 0, listoGota: () => !OJ || !OJ.O.viajando(),      // si la vista se está acercando, cae cuando llega: así se ve
    alTocar: (/** @type {any} */ ev) => { if (!enPractica() || !cajaEn(ev)) return false; OJ?.abreCaja(ev); return true; },      // con una en la mano, tocar la caja también abre la lista; arrastrar la sigue llevando
    puedeTomar: () => (abreYa ? "caja" : true), gotear: ponerAceite, limpiar: limpiarOcular,
    alTomar: (id) => { verMesa = id; window.__registro?.push({ toma: id }); },
    alGuardar: (id, donde) => { verMesa = ""; window.__registro?.push({ deja: id, donde });
      if (CON_OJOS && id === "laminilla" && donde === "caja") laminillaAfuera(true);
      if (enPractica() && id === "laminilla" && donde === "platina") { cambiarDesdeOcular(E.muestra); CAMBIO.asienta = true; if (CON_OJOS) CAMBIO.habia = false; } },
    puntaObjetivo: () => { const k = objActual(); if (PUNTAS[k] !== undefined) return PUNTAS[k]; const y = puntaMasBaja(); if (!animandoRev() && !E.arrastrandoRev) PUNTAS[k] = y; return y; } });
}

// los ocho cuadros: aquí solo se presta lo de la página (ojos.js decide qué se ve, qué mano y cuándo sigue)
function conectarOjos() {
  const enPadre = (n, p) => { const o = partes[n]; return o.parent.localToWorld(new THREE.Vector3(...p).add(o.position)); };    // junto a la pieza, sin girar con ella
  const giros = { macro: () => partes.micro_tornillo_macro.rotation.x, micro: () => partes.micro_tornillo_micro.rotation.x, intensidad: () => partes.micro_perilla_luz.rotation.x, revolver: () => E.revVis * Math.PI / 2,
    carroX: () => partes.micro_carro_perilla_x.rotation.y, carroY: () => partes.micro_carro_perilla_y.rotation.y };
  camara.fov = 46;
  OJ = crearPractica({ E, camara, controles, lienzo: renderer.domElement, escena, partes, $, cambio, mueve: () => { sucio3d = true; }, animar, proyectar, ajustar, aviso, calidad: () => CAL.nivel, cargador: new GLTFLoader().setMeshoptDecoder(MeshoptDecoder),
    OBJETOS: () => OBJETOS, lleva: () => OBJETOS?.M.sostiene() ?? null, llevado: () => OBJETOS?.llevado() ?? null, dedoAbajo: () => dedosAbajo > 0 || !!viaje, dedoEnObjeto: () => !!gesto?.control || !!OBJETOS?.M.gesto(),
    controlEnGesto: () => gesto?.mano || gesto?.control || null, correMuestra, asentando: () => !!CAMBIO.id && CAMBIO.asienta, objetivo: objActual, lente: () => `${OBJ[objActual()].aum}×`, girando: () => animandoRev() || E.arrastrandoRev, siguienteObjetivo, luz, nitidez: () => estadoOptico().blur,
    // un toque de − o +. Sostenido repite cada 80 ms: es el mismo gesto, así que también hace alto en su lugar
    arrastrar: (c, dx, dy) => { const t = performance.now(), sigue = c === "macro" && t - tBoton < 450 ? altoHacia : 0; if (c === "macro") { E.macroCrudo = E.platina; tBoton = t; } tomarControl(c); if (sigue) altoHacia = sigue; arrastrarControl(c, dx, dy); soltarControl(c); },
    soltar: (casa = false) => OBJETOS?.soltar(!casa && enLaPlatina()), enSuLugar: enElRayo, centra: () => OBJETOS?.M.llevar(OJ_FRENTE().x, OJ_FRENTE().z), regresa: () => OBJETOS?.regresa() ?? null, llevarSola: () => { OBJETOS?.M.tomar("laminilla"); OBJETOS?.M.llevar(OJ_FRENTE().x, OJ_FRENTE().z); },
    guardaLaminilla: () => { CAMBIO.id = null; CAMBIO.asienta = false; E.laminilla = false; E.aceite = false; E.lam = 1; E.pinza = 1; E.pinzaVuelve = true; OBJETOS?.regresar("laminilla"); cambio(); },
    platinaMin: PLATINA_MIN, dedo: DEDO, enEspera: () => OBJETOS?.espera() ?? null, frentePlatina: () => OJ_FRENTE(), punto: enPadre, giro: (c) => giros[c]?.() ?? 0, puntaPinza: () => puntoMano("pinza", E.pinza),
    claridad: () => estadoOptico().b, justo, corre,
    // el botón de sol pone el valor directo; la perilla y la palanca de la mesa giran con él
    regula: (/** @type {"intensidad" | "diafragma"} */ c, /** @type {number} */ v) => { E[c] = limitar(v, 0, 1); alDia(c); ajustar(); cambio(); },
    // hacia qué lado de la pantalla se arrastra el disco para llegar a esa lente, por el camino corto
    haciaObjetivo: (/** @type {number} */ k) => { const d = ((k - objActual()) % 4 + 4) % 4; return (d === 3 ? -1 : 1) * sentidoRevolver() > 0 ? "derecha" : "izquierda"; },
    diafragma: (/** @type {number} */ d) => { E.diafragma = Math.max(0, Math.min(1, E.diafragma + d)); ajustar(); cambio(); },
    /** qué cosa de la mesa toca el dedo: el papel, el frasco con su gotero o la caja */
    queObjeto: (/** @type {any} */ ev) => { const o = objetoEn(ev); return o === "papel" ? "papel" : o === "gotero" ? "frasco" : !o && !toqueEn(ev) && cajaEn(ev) ? "caja" : null; },
    porDentro: () => crearPorDentro({ sombras: (/** @type {boolean} */ sin) => { pisadas(sin); TLA.sombra(); }, brillos: () => { const l = /** @type {any[]} */ ([]); escena.traverse((/** @type {any} */ o) => { if ((o.isMesh || o.isSprite) && o.material.blending === THREE.AdditiveBlending) l.push(o); }); return l; }, escena, lienzo: renderer.domElement, camara, renderer, partes, E, rayo: RAYO, cambio, dibuja: () => TLA.dibujar(escena, camara), girando: () => animandoRev() || E.arrastrandoRev, objetivo: () => partes[`micro_objetivo_${["4x", "10x", "40x", "100x"][objActual()]}`],
      mallas: () => { const V = TLA.vestidos[TLA.nivel], l = /** @type {any[]} */ ([]); for (const p of V?.perchas.values() || []) p.traverseVisible((/** @type {any} */ o) => { if (o.isMesh) l.push(o); }); return l; },
      // qué se vuelve vidrio: el instrumento. La laminilla, el foco y lo que está en la mesa siguen igual
      queEs: (/** @type {any} */ o) => (bajo(o, "micro_aceite") ? "fuera" : deMesa(o) || ["micro_aceite", "micro_laminilla", "micro_luz_led"].some((n) => bajo(o, n)) ? "igual" : o.userData.cvContorno || o.userData.cvContornoJunto ? "contorno" : o.material.isMeshBasicMaterial || o.isLine || o.material.userData?.tipo === "vidrio" || o.userData.cvVidrio ? "igual" : bajo(o, "micro_pinon") || bajo(o, "micro_cremallera") ? "engrane" : "vidrio") }),
    lupa: (manos) => crearLupa({ renderer, TLA, objetivo: partes.micro_objetivo_4x, vidrio: partes.micro_laminilla, manos, sol: SOL, uSol: uSolVista }), poseMesa: () => poseVista("mesa"), abrirOcular, cerrarOcular, guardar: () => fotoAlCuaderno(), reinicia: estadoInicial,
    // lo que abren el menú y Ajustes (interfaz.js)
    FICHAS: Object.entries(FICHAS), DIR_PARTE, PREGUNTAS, MUESTRAS, sesion, renderer, parteDe: (/** @type {any} */ o) => parteDe(o) ?? (bajo(o, CAJA_LAM) ? CAJA_LAM : null), tocables: () => tocables, creditos: pedirCreditos, cuaderno: () => CUAD.abrir(),
    calidadDeVer: { elegir: (n) => TLA.elegir(n).then(marcarNivel), get eleccion() { return TLA.eleccion; } },
    /** lo que se recorre ahora: el ancho del campo, hasta dónde llega la muestra y sus burbujas, en µm */
    campoDe: () => { const m = muestra(E.muestra), L = m.limite || TEJIDO; return { aumento: OBJ[objActual()].aum, fov: OBJ[objActual()].fov, limite: 2 * Math.min(L.rx, L.ry), foto: !!ESTILO.foto, burbujas: m.burbujas || [] }; },
    muestraElegida: () => E.pendiente || E.muestra, ponMuestra: muestraDesdeElMenu, modoDeVer: () => (ESTILO.foto ? "foto" : ESTILO.v >= 0.5 ? "realista" : "dibujo"),
    ponModoDeVer(m) { ESTILO.foto = m === "foto"; ponerEstilo(m === "dibujo" ? 0 : 1); cambio(); return m === "foto" ? avisoDeFoto() : esFoto() ? "Esta laminilla solo se ve en foto." : ""; },
    conNombres: () => SEN.on, ponNombres: (si) => { if (SEN.on !== si) $("o-senalar").click(); },
    salir: () => { if (history.length > 1 && document.referrer.startsWith(location.origin + "/")) history.back(); else location.href = "../../pagina/index.html"; } });
}
const enLaPlatina = () => OBJETOS?.M.sostiene() === "laminilla" && (OBJETOS.sobrePlatina() || OJ?.O.enCerca() === "platina");
// otra laminilla desde Muestras: la que está afuera regresa a su caja y, ya guardada, de ahí sale la nueva
function muestraDesdeElMenu(id) {
  if (id === (E.pendiente || E.muestra)) return;
  cargarLaminilla(id, false);
  const enCaja = E.lamEn === "caja" && !OBJETOS.regresa();
  if (OBJETOS.M.sostiene()) OBJETOS.soltar(false);
  if (E.lamEn !== "caja") { CAMBIO.id = null; CAMBIO.asienta = false; E.laminilla = false; E.lam = 1; E.pinza = 1; E.pinzaVuelve = true; OBJETOS.regresar("laminilla"); }
  E.pendiente = id;
  if (enCaja) laminillaAfuera(true); else setTimeout(() => { if (E.lamEn === "caja") { laminillaAfuera(true); cambio(); } }, 700);
  cambio();
}
const OJ_FRENTE = () => new THREE.Vector3(E.carroX, partes.micro_platina.position.y + 0.0002, partes.micro_laminilla.userData.p0.z - E.carroY);
/** ¿la muestra está dentro del rayo? El hueco mide 9 mm de radio: a menos de 6 del centro, lo que se va a ver ya tiene luz */
const enElRayo = () => { const o = OBJETOS?.llevado(), m = OJ_FRENTE(); return o?.id === "laminilla" && enLaPlatina() && Math.hypot(o.x - m.x, o.z - m.z) < 0.006; };

function iniciar() {
  if (iniciado) return;
  iniciado = true;
  crearPintor();
  // «?calidad=deluxe» (pruebas y capturas) o «deluxe» guardado en Ajustes por el selector (23 dic): la calidad no lo
  // conoce; Tlahcuilo sí. El enlace manda sobre lo guardado.
  const enlaceCal = new URLSearchParams(location.search).get("calidad");
  TLA.eleccion = (enlaceCal || leerAjuste("calidad")) === "deluxe" && manifiesto.niveles.deluxe ? "deluxe" : CAL.forzada ? (CAL.nivel === "ligera" ? "ligera" : "alta") : "auto";
  $("nivel-sel")?.addEventListener("click", (e) => {
    const b = /** @type {any} */ (e.target).closest?.("button[data-nivel]");
    if (b) { TLA.elegir(b.dataset.nivel).then(marcarNivel, marcarNivel); marcarNivel(); }
  });
  tInicio = performance.now();
  $("b-ajustes").hidden = false;
  // la portada del ocular se queda puesta mientras carga, con su rueda en el botón; la quita entrada.js
  if (document.documentElement.classList.contains("portada-espera")) $("empezar").setAttribute("aria-busy", "true"); else $("portada").hidden = true;
  $("escena").hidden = false;
  $("lienzo").appendChild(renderer.domElement);
  ajustar();
  // al cambiar de tamaño (girar el cel, o una página que arranca sin medida, como dentro de una app) se reencuadra;
  // en la vista normal solo si nadie ha girado la cámara a mano desde el último acercamiento
  const ro = new ResizeObserver(() => {
    ajustar();
    if (enPractica()) { cambio(); return; }
    if (E.modo === "ocular") ponerCerca();
    else if (E.modo === "normal" && !orbitado && !viaje) ponerCamara(poseVista(vistaNormal));
    cambio();
  });
  ro.observe($("lienzo"));
  ro.observe($("lienzo-o"));
  controles = new OrbitControls(camara, renderer.domElement);
  Object.assign(controles, { enableDamping: true, enablePan: false, minDistance: 0.12, maxDistance: 1.6, maxPolarAngle: 1.5, rotateSpeed: 0.8 });
  controles.addEventListener("start", () => { orbitado = true; });
  // kit v3: la cámara no se pierde (límites, doble toque → vista completa, rescate si queda dentro o pegada a una pieza)
  CAM = crearCamara({ camara, controles, lienzo: renderer.domElement, mallas: () => tocables, volver: () => irA("completa"),
    lejos: () => Math.max(...Object.keys(VISTAS).filter((n) => n !== "completaMesa" && (n !== "mesa" || vistaNormal === "mesa")).map((n) => { const p = poseVista(n); return p.p.distanceTo(p.t); })),
    activo: () => E.modo === "normal" && !viaje && !gesto && !E.ojo && !enPractica(), libre: (ev) => !controlEn(ev) && !(E.conocer && parteEn(ev)) });
  irA("completa", true);
  conectarToques();
  if (CON_OBJETOS) { conectarObjetos(); $("v-mesa").hidden = false; }
  if (CON_OJOS) { conectarOjos(); document.documentElement.classList.add("con-ojos", "ojos-espera"); }
  conectarCampoGrande();
  conectarFranjaOjo();

  const sinModelo = (err) => { document.documentElement.classList.remove("portada-espera"); document.documentElement.classList.add("sin-modelo"); $("portada").hidden = true; $("cargando").textContent = "No se pudo cargar el microscopio."; reportar(err || "no cargó el modelo", "modelo 3D"); };
  // con los ojos se espera al modelo fino (5 s a lo más): antes llegaba el ligero, con orillas en picos, y cambiaba de golpe ya en pantalla
  const elFino = async () => { if (/** @type {any} */ (navigator).connection?.saveData) return; const t = performance.now(); while (performance.now() - t < 5000 && (TLA.nivel !== TLA.meta() || TLA.cambiando)) await new Promise((r) => setTimeout(r, 60)); };
  TLA.empezar().then(() => (CON_OJOS ? elFino() : null)).then(() => {
    estadoInicial(); const suya = MUESTRAS[ENLACE.get("muestra") || ""] ? ENLACE.get("muestra") : "";
    if (suya && OJ) muestraDesdeElMenu(suya);      // espera en la caja, como si se eligiera en el menú: puesta de antemano no estaba en la foto y aparecía de la nada
    if (!OJ) document.documentElement.classList.remove("ojos-espera"); else { OJ.entrar(); llega({ ojos: OJ, mesa: CUARTO, cambio, caja: ponCaja }).catch(registrarError); Object.assign(controles, { minDistance: 0.1, maxDistance: 1.1, maxPolarAngle: 1.56 }); }
    $("cargando").hidden = true;
    cambio();
    document.dispatchEvent(new Event("microscopio-listo"));
    if (suya && !OJ) ponerMuestra(suya);
    // el misterio no sale junto con la bienvenida: primero una y, al cerrarla, el otro (docs/amatl-tlamatini.md §4)
    // con los ocho cuadros, el primero ya da la bienvenida: la tarjeta y el misterio no le salen encima
    if (!CON_OJOS) bienvenida({ clave: "microscopio-bienvenida-v1", pieza: "un tornillo, el revólver o la laminilla",
      alCerrar: () => { if (CON_MISTERIO) TLAM.misterio({ alInvestigar: () => abrirGuia(true) }); } });
    if (GUIA_CORTA) abrirGuia(true);
    // ya se puede usar: lo demás, en ratos libres (créditos, texturas de la laminilla puesta, baldosas del otro estilo)
    setTimeout(() => (window.requestIdleCallback || setTimeout)(() => { TEX.permitirOcio(); pedirCreditos(); TEX.pedir(E.muestra); cargarLaminilla(E.muestra); }), 1500);
  }).catch(sinModelo);

  let tAnt = performance.now();
  // si el celular pierde el contexto WebGL (falta de memoria), three espera a que vuelva; si no vuelve solo, se pide
  const lienzo3d = renderer.domElement;
  lienzo3d.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    contextoPerdido = true;
    TLA.contextoPerdido();
    registrarError(new Error("contexto WebGL perdido"));
    setTimeout(() => { if (contextoPerdido) try { renderer.forceContextRestore(); } catch (err) { registrarError(err); } }, 1200);
  });
  // al volver el contexto, Tlahcuilo arma la escena en ligera con el estado intacto (docs/tlahcuilo.md §5)
  lienzo3d.addEventListener("webglcontextrestored", () => { contextoPerdido = false; TLA.contextoDevuelto(); for (const oc of OCULARES) oc.clave = null; cambio(); });
  renderer.setAnimationLoop((t) => {
    if (contextoPerdido) return;
    try { cuadro(t); } catch (err) { registrarError(err); sucio = true; }   // un error en un cuadro no tumba el render
  });
  function cuadro(t) {
    const dt = Math.min(50, t - tAnt);
    tAnt = t;
    const atras = E.modo === "ocular" && enPractica(), D3 = dibujo3d; if (!atras) D3.lentos = 0;
    if (D3.hace) { const ms = Math.min(120, t - D3.t); D3.ms += (ms - D3.ms) * 0.2; D3.hace = false; if (atras && D3.lentos < LENTOS) D3.lentos = D3.ms > LENTO_3D_MS ? D3.lentos + 1 : 0; }
    // mirando, la mesa queda atrás y se mueve décimas de milímetro. Si el aparato no alcanza, primero va la imagen: la mesa y las manos se dibujan de 20 a 10 veces por segundo, según lo que cuesten (y siempre al terminar).
    // Un cuadro acomoda las manos y el siguiente dibuja: las dos cosas juntas no cabían en uno
    const despacio = atras && !RENDER3D_SIEMPRE && D3.lentos >= LENTOS, toca3d = !despacio || t - D3.t >= Math.min(90, Math.max(40, D3.ms * 2)), posa = !despacio || (toca3d && !D3.posadas), salta = despacio && (!toca3d || posa); if (despacio && posa) D3.posadas = true;
    if (viaje) {                                     // la cámara viaja suave (zonas y ocular)
      const k = Math.min(1, (t - viaje.t0) / viaje.dur), e = suave(k);
      camara.position.lerpVectors(viaje.p0, viaje.p1, e);
      const meta = new THREE.Vector3().lerpVectors(viaje.q0, viaje.q1, e);
      controles.target.copy(meta);
      camara.lookAt(meta);
      if (k >= 1) { const f = viaje.alTerminar; viaje = null; if (controles) quitarInercia(controles); f?.(); }
    } else if (OJ?.O.paso(t)) sucio3d = true;
    else if (enPractica()) { if (E.modo === "normal" && !OJ?.O.viajando()) controles.update(); }
    else if (E.modo === "normal") { controles.update(); CAM?.revisar(t); }
    else if (E.modo === "ocular" && controles.update()) sucio3d = true;   // girar o acercar bajo el ocular (con su inercia)
    // Maitl: lo que sigue girando al soltarlo, la muesca que jala y el control que regresa de ceder contra su tope
    CT.paso(dt / 1000);
    for (const c of CT.ids) { const e = CT.estado(c); if (e.cede !== 0 || e.rapidez !== 0) { sucio = true; break; } }
    if (!E.arrastrandoRev && animandoRev()) {        // encaje con rebotito, por tiempo (igual en un cel lento)
      E.revT = (E.revT || 0) + dt;
      for (let n = 0; n < 8 && E.revT >= 16.7; n++, E.revT -= 16.7) {
        E.revVel = (E.revVel + (E.rev - E.revVis) * 0.11) * 0.74;
        E.revVis += E.revVel;
      }
      if (E.revClic === false && Math.abs(E.revVis - E.rev) < 0.04) clicRevolver();   // clic al llegar a su lugar
      E.revInicio ||= t;                             // tope en tiempo real: encaja en ≤ 1.4 s aunque los cuadros sean lentos
      if ((Math.abs(E.revVis - E.rev) < 1e-4 && Math.abs(E.revVel) < 1e-4) || t - E.revInicio > 1400) terminarGiro();
      sucio = true;
    } else E.revInicio = 0;
    const girando = animandoRev() || E.arrastrandoRev;
    if ($("o-revolver").disabled !== girando) $("o-revolver").disabled = girando;
    if (sucio) {
      sucio = false;
      sucio3d = true;
      trinquete();
      actualizarModelo();
      sincronizarUI();
      pintarOculares();
    }
    if (CAMBIO.id) { animarCambio(t); sucio3d = true; }
    if (E.pinzaVuelve) {                 // el resorte regresa la pinza; al llegar, clic contra la laminilla (o la mordaza)
      E.pinza = Math.max(0, E.pinza - dt / 160);
      if (E.pinza === 0) { E.pinzaVuelve = false; S.suena("pinza.cierra"); vibrar(12); }
      actualizarModelo(); sucio3d = true;
    }
    if (OBJETOS) {
      if (OBJETOS.cuadro(dt / 1000, t)) sucio3d = true;
      if (CON_OJOS && !CAMBIO.id) {      // la pinza se abre al acercar la laminilla; si se la llevan, cierra
        if (OBJETOS.sobrePlatina()) { E.pinzaVuelve = false; if (E.pinza < 1) { E.pinza = Math.min(1, E.pinza + dt / 260); actualizarModelo(); sucio3d = true; } } else if (OBJETOS.M.sostiene() === "laminilla" && E.pinza > 0 && !E.pinzaVuelve) E.pinzaVuelve = true;
      }
      cuidarMesa();
      // en cuanto se levanta el dedo: con el dedo puesto, mover la cámara movería lo que se lleva
      if (verMesa && !OBJETOS.M.gesto() && !viaje) { verMesa = ""; if (!enPractica() && OBJETOS.M.sostiene() && vistaNormal !== "mesa") irA("mesa"); }
    }
    campoAlDia();
    if (OJ?.cuadro(t, dt, !posa)) sucio3d = true;
    if (viaje) sucio3d = true;
    if (TLA.cuadro(t)) { sucio3d = true; actualizarModelo(); if (!TLA.cambiando) marcarNivel(); }      // (a media transición Tlahcuilo vuelve a prender las calcas del nivel que entra: se apagan las etiquetas de las laminillas que no tocan)
    //      // cambio de nivel: entra en un cuadro sin dedo
    if (E.modo === "ocular" && guiaActual.control && realces[guiaActual.control] && t - tPulso > 66) {   // el realce coral pulsa (≈ 15 cuadros/s)
      tPulso = t;
      realces[guiaActual.control].material.uniforms.uGrosor.value = 0.0016 + 0.0012 * (0.5 + 0.5 * Math.sin(t / 220));
      sucio3d = true;
    }
    if (RES.actual()) matSel.uniforms.uGrosor.value = 0.0012 + 0.0008 * (0.5 + 0.5 * Math.sin(t / 260));   // el contorno pulsa suave
    const atenuar = RES.actual() && E.modo === "normal" ? 1 : 0;                                           // el resto se atenúa (suave)
    if (uAtenuar.value !== atenuar) { sucio3d = true; uAtenuar.value += Math.sign(atenuar - uAtenuar.value) * Math.min(Math.abs(atenuar - uAtenuar.value), dt / 250); }
    if (!E.ojo) seguirMarco(t, dt);
    colocarEtiqueta();
    colocarFlecha();
    // en el ocular el 3D (los controles) solo se dibuja cuando algo cambió; en la vista normal, siempre (cámara orbital)
    if (salta) { if (sucio3d) CAL.cuadro(t); return; }
    if ((E.modo !== "ocular" || sucio3d || RENDER3D_SIEMPRE) && !E.ojo) {   // con «ojo en el ocular» el 3D no se ve
      sucio3d = false; dibujo3d.hace = true; dibujo3d.posadas = false; dibujo3d.t = t; dibujo3d.n++; const media = atras && medioCubierto(); if (media !== dibujo3d.media) { dibujo3d.media = media; renderer.setScissorTest(media); }
      if (media) { const q = renderer.getSize(tam3d); renderer.setScissor(0, 0, q.x, Math.ceil(q.y * (1 - CUBRE))); }
      uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse);
      if (CAL.p.lejos !== Infinity) detalleLejano(escena, camara, CAL.p.lejos);
      if (CUARTO?.cuadro()) sucio3d = true; OJ?.antesDeDibujar(t, dt); TLA.dibujar(escena, camara); OJ?.O.dibujado();                 // Tlahcuilo dibuja: en deluxe, con su pasada de tinta
      CAL.cuadro(t);
      vista3d(t);
    }
  }
}
// en vertical, la noche del ocular (kit/ojos-y-manos.css, .om-noche) es opaca de arriba al 45 % de la pantalla: lo que queda detrás no se dibuja
const CUBRE = 0.44, LENTO_3D_MS = 21, LENTOS = 8, dibujo3d = { t: 0, ms: 16, lentos: 0, posadas: false, hace: false, media: false, n: 0 }, tam3d = new THREE.Vector2();
const medioCubierto = () => !E.ojo && OJ?.columna() === 0 && !OJ.U.nodo.dataset.hoja;
let contextoPerdido = false;
const vista3d = vigilarVista3d({ nombre: "la vista 3D del microscopio", lienzo: () => renderer.domElement, debeVerse: () => $("cargando").hidden && !contextoPerdido });
function registrarError(err) {       // a la consola una vez por mensaje, y a window.__errores (pruebas)
  if (String(err && err.message || err) === "contexto WebGL perdido") { (window.__errores ||= []).push("contexto WebGL perdido"); return; }   // se recupera solo; si no, avisa el kit
  reportar(err, "microscopio");                        // aviso en pantalla, una vez por error (kit/aviso-error.js)
}

$("empezar").addEventListener("click", iniciar);
// si el navegador o la app devuelve la página congelada (atrás/adelante), se recarga para empezar limpia
addEventListener("pageshow", (e) => { if (e.persisted) location.reload(); });
crearConsola();
$("b-conocer").addEventListener("click", () => modoConocer());
$("b-usar").addEventListener("click", () => modoConocer(false));
$("ficha-cerrar").addEventListener("click", () => { if (REC.activo) salirRecorrido(); else { $("ficha").hidden = true; quitarSeleccion(); } });
$("b-recorrido").addEventListener("click", () => abrirRecorrido(0));
$("rec-ant").addEventListener("click", () => irParte(REC.i - 1));
$("rec-sig").addEventListener("click", () => irParte(REC.i + 1));
addEventListener("keydown", (e) => {                  // teclado en el recorrido: ← → y Esc
  if (!REC.activo || E.modo !== "normal" || !$("cajon").hidden) return;
  if (e.key === "ArrowRight") { e.preventDefault(); irParte(REC.i + 1); }
  else if (e.key === "ArrowLeft") { e.preventDefault(); irParte(REC.i - 1); }
  else if (e.key === "Escape") { e.preventDefault(); salirRecorrido(); }
});
for (const id of ["b-luz", "o-luz"]) $(id).addEventListener("click", () => luz());
$("o-revolver").addEventListener("click", siguienteObjetivo);
$("o-aceite").addEventListener("click", ponerAceite);
$("o-papel").addEventListener("click", limpiarOcular);
$("o-lam-mano").addEventListener("click", () => (E.laminilla ? quitarLaminilla() : ponerLaminilla()));
// en el ocular sin laminilla: «Poner laminilla» hace la animación corta (la elegida en el cajón o la última) y te quedas en
// el ocular. Con Guíame (enseña a ponerla con la mano) te saca, dice por qué y, al ponerla, regresas solo.
$("o-poner-lam").addEventListener("click", () => {
  if (E.modo !== "ocular" || E.laminilla || CAMBIO.id) return;
  if (GUIA.activa) {
    VOLVER.ocular = true;
    cerrarOcular().then(() => aviso("Pon la laminilla: abre la pinza y deslízala por una orilla hasta el centro. Después regresas al ocular."));
    return;
  }
  cambiarDesdeOcular(E.pendiente || E.muestra);
});
$("b-ocular").addEventListener("click", () => abrirOcular());
$("b-guia").addEventListener("click", () => abrirGuia(!GUIA.activa));
$("pasos-barra").addEventListener("click", () => {        // cel: la barra «3/12» despliega (o pliega) la cuadrícula de pasos
  const v = !$("pasos").classList.contains("desplegada");
  $("pasos").classList.toggle("desplegada", v);
  $("pasos-barra").setAttribute("aria-expanded", String(v));
  cambio();
});
$("pasos-min").addEventListener("click", () => minimizarTarjeta(true));
$("pasos-pastilla").addEventListener("click", () => minimizarTarjeta(false));
llenarCajon();
for (const id of ["o-centrar", "cajon-centrar"]) $(id).addEventListener("click", () => { centrarMuestra(); if (id === "cajon-centrar") abrirCajon(false); });
for (const id of ["b-laminilla", "o-laminilla"]) $(id).addEventListener("click", () => abrirCajon(true));
$("cajon-cerrar").addEventListener("click", () => abrirCajon(false));
addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("cajon").hidden) abrirCajon(false); });
$("pasos-cerrar").addEventListener("click", () => abrirGuia(false));
$("aviso-cerrar").addEventListener("click", limpiarAvisos);
$("mini").addEventListener("click", () => abrirOcular());
$("o-volver").addEventListener("click", () => cerrarOcular());
$("o-vertodo").addEventListener("click", () => {
  if (E.modo !== "ocular") return;
  if (GUIA.activa || !lienzoChico()) { ponerCerca(true); return; }   // con Guíame o en pantalla grande: solo «Ver todo»
  seguirPista(!SEGUIR.on);
});
document.querySelectorAll("#vistas button").forEach((b) => b.addEventListener("click", () => irA(b.dataset.vista)));

// Solo para capturas y pruebas automáticas: ?captura=… (arranca sin la portada)
const captura = new URLSearchParams(location.search).get("captura");
if (captura) {
  window.__registro = [];
  window.__demo = {
    // blindaje (pruebas): sonda de la vista 3D recién dibujada y si el campo debe verse en este momento
    sonda3d: () => { renderer.render(escena, camara); return vista3d(performance.now(), true).ultima; },
    campoDebe: (i = 1) => !!OCULARES[i].vigia?.debe(),
    cuarto: () => CUARTO, muestras: () => MUESTRAS, preguntas: () => PREGUNTAS, volumen: volumenActual,
    E, cambio, ojos: () => OJ, caja: (/** @type {number | undefined} */ k) => { if (k !== undefined) ponCaja(k); return CAJA.k; },
    ollin: () => ({ ...aOllin() }), obj: () => OBJ.map((o) => ({ ...o })), pasos: () => PASOS.map((p) => p.id || p.titulo), cuaderno: CUAD, fotoAlCuaderno, moverPlatina, moverMicro,
    ponerEstilo, estilo: () => ESTILO.v, vistaEstilo: () => (esFoto() ? "foto" : ESTILO.v >= 0.5 ? "realista" : "dibujo"), abrirFoto, ponerOjo, ojo: () => !!E.ojo,
    baldosas: () => OCULARES.map((oc) => (oc.campo?.dibujadas ?? 0) - (oc.campo?.precargadas ?? 0)),   // dibujadas al momento, sin la precarga (mini, grande)
    precargadas: () => OCULARES.map((oc) => oc.campo?.precargadas ?? 0),
    adelantando: () => adelanta,
    dibujos3d: () => dibujo3d.n,
    planosHechos: () => OCULARES[1].campo?.dibujadasP ?? 0,
    pendientes: () => OCULARES.reduce((n, oc) => n + (oc.campo?.pendientes() ?? 0), 0),
    pantallaControl(control, i = 0) {          // centro en pantalla de la zona de toque de un control
      const z = zonas.filter((x) => x.userData.control === control)[i];
      if (!z) return null;
      escena.updateMatrixWorld();
      camara.updateMatrixWorld();
      const v = z.getWorldPosition(new THREE.Vector3()).project(camara);
      const r = renderer.domElement.getBoundingClientRect();
      return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height };
    },
    controlEn: (x, y) => controlEn({ clientX: x, clientY: y }),
    enCajaLam: (x, y) => { const e = { clientX: x, clientY: y }; return !toqueEn(e) && cajaEn(e); },
    // Maitl, controles: el estado de cada uno, sus avisos recientes y lo que declara tacto.json (mono con intención)
    maitl: () => ({ estados: Object.fromEntries(CT.ids.map((c) => [c, CT.estado(c)])), avisos: AVISOS_CT.slice(), declarados: TACTO.controles, revisar: CT.revisar() }),
    borrarAvisosMaitl() { AVISOS_CT.length = 0; },
    objetos: () => OBJETOS, objetoEn: (x, y) => objetoEn({ clientX: x, clientY: y }),
    pantallaDe(p) { camara.updateMatrixWorld(); const v = new THREE.Vector3(...p).project(camara), r = renderer.domElement.getBoundingClientRect(); return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height }; },
    camara: () => camara.position.toArray().map((v) => +v.toFixed(4)),
    tres: () => ({ THREE, renderer, escena, camara, partes, SOL, uSolVista }),      // la hoja comparativa de Tlahcuilo (hoja-tlahcuilo.mjs) dibuja con sus cámaras
    cam: () => camara.position.toArray().map((v) => +v.toFixed(5)), camaraKit: () => CAM, ponerCam(p, t) { camara.position.set(...p); if (t) controles.target.set(...t); controles.update(); orbitado = true; cambio(); },
    objetivo: () => controles.target.toArray(), viajando: () => !!viaje || !!OJ?.O.viajando(), vista: () => vistaNormal,
    guia: () => guiaActual.control,
    paso: () => GUIA.paso,
    abrirGuia,
    modo: () => E.modo,
    irA, abrirOcular, cerrarOcular, ponerMuestra, abrirCajon, modoConocer, abrirPrueba, empezarReto, reto: () => ({ ...RETO }), abrirResumen, aviso, vectorMano,
    cambiando: () => !!CAMBIO.id, metaLaminilla: () => OJ_FRENTE().toArray(),
    cargarLaminilla, laminilla: (id = E.muestra) => LAM_DATOS[id] || null,
    senales: () => ({ on: SEN.on, n: SEN.n ?? 0, textos: [...$("senales").querySelectorAll(".senal")].map((e) => e.textContent),
      plano: $("senales").querySelector(".senales-plano")?.textContent || null }),
    blur: () => estadoOptico().blur, justo, fino: () => FINO.revisa(OBJ.map((o, k) => ({ de: o.clave, justo: justo(k), primera: !k, corre: corre(k) }))), corre: () => corre(),
    estadoFoco: () => { const s = estadoOptico(); return { focoT: s.foco / s.o.tol, tol: s.o.tol, dof: s.dof }; },
    irPaso(k) { GUIA.paso = k; GUIA.marcados = k; cambio(); },        // pruebas: ir a un paso de Guíame
    tarjeta: () => ({ ...TARJETA, mini: $("pasos").classList.contains("minimizada") }),
    cambioRapido: () => { quitarLaminilla(); ponerLaminilla(); },   // lo mismo que los dos toques de Controles alternativos
    quitarLaminilla, ponerLaminilla,
    sesion: () => JSON.parse(JSON.stringify(sesion.datos())),
    perilla(c) { const r = perillas[c].querySelector("svg").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2 }; },
    orbitado: () => orbitado,
    DIR_PARTE,
    recorrido: () => ({ activo: REC.activo, i: REC.i, parte: ORDEN[REC.i], total: ORDEN.length }),
    seleccion: () => RES.actual()?.nombre || null,
    rectSeleccion() { if (!RES.actual()) return null; camara.updateMatrixWorld(); const r = renderer.domElement.getBoundingClientRect(), q = rectPantalla(cajaSeleccion(), r); return { x0: q.x0 + r.left, x1: q.x1 + r.left, y0: q.y0 + r.top, y1: q.y1 + r.top }; },
    centroSeleccion() { if (!RES.actual()) return null; camara.updateMatrixWorld(); const v = cajaSeleccion().getCenter(new THREE.Vector3()).project(camara), r = renderer.domElement.getBoundingClientRect(); return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height }; },
    parteEn: (x, y) => parteEn({ clientX: x, clientY: y }),
    poseCompleta: () => poseVista("completa").p.toArray().map((v) => +v.toFixed(4)),
  };
  const q = new URLSearchParams(location.search);
  document.addEventListener("microscopio-listo", async () => {
    if (q.get("m")) ponerMuestra(q.get("m"));
    if (q.get("planos") !== "no") await cargarLaminilla(E.muestra);   // con sus planos de enfoque (planos=no: como antes)
    await pedirCreditos(); await TEX.pedir(E.muestra);   // con las texturas ya cargadas (si no, las baldosas realistas se hornean dos veces)
    if (q.get("estilo") === "realista") ponerEstilo(1);
    if (q.get("cajon")) abrirCajon(true);
    if (captura === "ficha") { luz(true); modoConocer(true); ficha("micro_revolver"); }
    if (captura.startsWith("ocular")) {
      luz(true);
      E.intensidad = 0.5;
      if (q.get("k") !== null) { E.rev = +q.get("k"); encajarRevolver(); } else siguienteObjetivo();   // k: objetivo (0 = 4×, 1 = 10×, 2 = 40×)
      E.revVis = E.rev;
      E.platina = captura === "ocular" ? 0 : captura === "ocular-borroso" ? -0.0006 : -0.01;
      if (captura === "ocular-apagado") E.luz = false;
      abrirOcular(true);
    }
    if (captura === "enfocado") { luz(true); E.intensidad = 0.5; E.platina = 0; cambio(); }
    if (VISTAS[captura]) { luz(true); E.intensidad = 0.5; E.platina = 0; irA(captura, true); cambio(); }
  });
  if (captura !== "frio") iniciar();            // «frio»: con la portada, como un arranque real (la prueba toca «Empezar»)
} else if (ENLACE.get("directo") === "1" && CON_OJOS) iniciar();      // se entra sin portada, con la foto de pie mientras carga
