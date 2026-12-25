// Separación de mezclas (Química 3.°, qui-3), hecha con el kit como la balanza, la probeta y el mechero. Una mesa con todo el
// material de la práctica plantilla/datos-instrumentos/practicas/separar-mezcla.json: se pesan 10 g de sal y 10 g de arena en
// la balanza de tres brazos, se miden 50 mL de agua en la probeta, se disuelve con el agitador, se filtra con papel (doblarlo,
// asentarlo, mojarlo, bajar el anillo, verter contra el agitador), se evapora en la cápsula con el mechero (quemador.js de la
// página del mechero: cerillo, llave, collarín y flamas) y se pesa la sal recuperada. Contenidos de los recipientes con
// kit/mezcla.js (disolver, asentar, filtrar, hervir, cristalizar); líquidos que se ven con kit/liquido.js.
// Un paso de Guíame = una acción (estándar §3); la cámara va a la pieza del paso y la flecha cae sobre ella.
// Datos (partes, Guíame, errores, preguntas y retos): separacion.json, copia en plantilla/datos-instrumentos/.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { crearCamara, quitarInercia } from "../kit/camara.js";
import { crearSenal } from "../kit/senal.js";
import { bienvenida } from "../kit/bienvenida.js";
import { materialNPR, contorno, juntar, materialRealce, uSolVista, uAtenuar } from "../kit/npr.js";
import { alternarSonido, sonidoActivo, vibrar } from "../kit/sonido.js";
import { crearSonido } from "../kit/caquiztli.js";
import { leer as leerAjuste, reflejarEnPagina } from "../kit/ajustes.js";
// 17 dic · Caquiztli: la pieza dice qué pasó y el motor elige el sonido (kit/sonidos/eventos.js); el mechero y el cerillo
// suenan con sus eventos «mechero/…» (quemador.js y cerillo.js). Los continuos (vertido, polvo, hervor) se piden cada cuadro.
const SON = crearSonido({ pieza: "separacion" });
reflejarEnPagina();
import { cargarDatos } from "../kit/datos.js";
import { crearResaltado, llenarFicha } from "../kit/resaltado.js";
import { crearGuiame, crearTlamatini } from "../kit/guiame.js";
import { crearCuaderno } from "../kit/cuaderno.js";
import { crearPorQue } from "../kit/por-que.js";
import { crearHallazgos } from "../mechero/hallazgos.js";
import { crearPrueba, retoDeDatos } from "../kit/prueba.js";
import { crearSesion, filasResumen, llenarResumen, vigilarErrores } from "../kit/evidencia.js";
import { crearLiquido, crearChorro, crearGota, solidoVisible, sedimentoAlFrente } from "../kit/liquido.js";
import { conOrilla, orillaDe } from "./orilla.js";
import { conTintaLimpia } from "./tinta-deluxe.js";
import { indiceSustancias } from "../kit/mezcla.js";
import { crearMesa, CAPSULA_G } from "./mesa.js";   // Ollin: una sola cuenta del agua, la sal, la arena y el calor (24 dic)
import { instalarAvisos, reportar } from "../kit/aviso-error.js";
import { vigilarVista3d } from "../kit/lienzo-seguro.js";
import { crearCalidad, limitarTexturas, contornosChicos } from "../kit/calidad.js";
import { crearTlahcuilo } from "../kit/tlahcuilo.js";
import nivelesMesa from "./niveles.json" with { type: "json" };
import nivelesFuego from "./fuego/niveles.json" with { type: "json" };
import { INICIAL as MECHERO0, LLAVE_0, CALOR, TIBIO, conGas } from "../mechero/valores.js";   // el quemador completo (con Ollin) llega con el fuego: aquí no estorba al arranque
import { crearCerillo } from "../mechero/cerillo.js";   // el cerillo del mechero: sacarlo, rasparlo en la lija, las dos manos (16 dic)
import { crearInclinar, crearPellizco, crearFino } from "../kit/gestos.js";
import { elegirToque, aPantalla as enPantalla, pxPorMetro, MIN_PX } from "../kit/toques.js";
import { leerTacto } from "../kit/tacto.js";
import { crearControles, limitarVibracion, VIBRA } from "../kit/maitl-controles.js";   // Maitl: topes y muescas de las pesas y del anillo (24 dic)
import tacto from "./tacto.json" with { type: "json" };
import { crearManos } from "../manos/manos.js";   // el gesto copia el movimiento real de la mano (12 dic)
instalarAvisos("separacion");

const $ = (id) => document.getElementById(id);
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
const suave = (k) => k * k * (3 - 2 * k);
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const CAPTURA = new URLSearchParams(location.search).get("captura");
// 18:25 (pedido de A: arranque 6.5 s, tope 5; modelos 377 KB, tope 300): la mesa se arma en dos etapas. Lo del principio
// (balanza, probeta, vasos, embudo, soporte) antes del «listo»; el fuego (mechero, tripié, cápsula, pinzas: 225 KB) justo
// después, en cuanto termina lo primero. No se usan hasta evaporar (pasos 10+).
// 23 dic: cada etapa es un paquete por nivel (niveles.json y fuego/niveles.json; los arma armar-paquetes.mjs).
const mesaPrevia = fetch(nivelesMesa.niveles.ligera.archivo).then((r) => { if (!r.ok) throw new Error("modelo de la mesa"); return r.arrayBuffer(); });
const datosPrevios = cargarDatos("separacion.json");
const sustanciasPrevias = fetch("sustancias.json").then((r) => r.json());
const AVISO_MS = 5200, PULSO_MS = 1500, SOLO_S = 60;

// ---------------------------------------------------------------- medidas (metros; x a la derecha, z hacia el alumno)
// la balanza (balanza.json → movimientos): escalas de los brazos, fiel y platillo
const X0 = 0.035, LARGO = 0.18, BRAZO_PLATILLO = 0.075;      // cuánto se inclina y sus topes: calibración de Ollin
const PESAS = {
  pesa_500: { nodo: "balanza_jinete_500g", v: "jinete_500", max: 500, paso: 100, muesca: true },
  pesa_100: { nodo: "balanza_jinete_100g", v: "jinete_100", max: 100, paso: 10, muesca: true },
  pesa_10: { nodo: "balanza_jinete_10g", v: "jinete_10", max: 10, paso: 0.05, muesca: false },
};
const LUGAR = {
  balanza: V3(-0.36, 0, -0.10), frasco_sal: V3(-0.50, 0, 0.035), frasco_arena: V3(-0.42, 0, 0.035), probeta: V3(-0.33, 0, 0.10),
  piseta: V3(-0.26, 0, 0.185), azulejo: V3(-0.17, 0, 0.19), papel_filtro: V3(-0.045, 0, 0.205), vasoA: V3(0.09, 0, 0.17),
  soporte: V3(-0.05, 0, 0), tripie: V3(0.22, 0, -0.03), tela: V3(0.33, 0, -0.17), pinzas: V3(0.40, 0, 0.20), bote: V3(0.10, 0, -0.215), tarja: V3(-0.24, 0, -0.215),
};
const SOPORTE_BASE = 0.021, EMBUDO_ANILLO = 0.1122, TELA_Y = 0.2125, ANILLO0 = 0.30;
const TALLO = [0.156, 0.212];                        // altura del anillo con la que el tallo queda dentro del vaso, junto a la pared
const PAPEL_MAX = 45, CAPSULA_MAX = 80, DOS_TERCIOS = 80 * 2 / 3;   // mL (embudo.json · capsula.json)
const RETIENE_ML = 4;                                // mL de agua que se queda en la arena mojada (verificar)
const RAPIDO = 30;                                   // el tiempo corre 30 veces más rápido al hervir y al enfriar (se dice en el paso)
const RAPIDO_FINAL = 8, CASI_SECA = 15;              // con menos de 15 mL, solo 8 veces: el alumno alcanza a bajar la flama
const RAPIDO_AGITA = 15, RAPIDO_ASIENTA = 3, AMBIENTE = 23;              // al agitar, 15 veces (se dice en el paso); al dejar de agitar, 3: la arena baja en unos 2 s, a la vista · °C: hasta aquí la cápsula ya está fría (el laboratorio de Ollin, a 22)
// lo que gotea el papel (embudo.json → caudal): 0.6 × raíz(altura sobre el ápice, cm) mL/s, valor ilustrativo (verificar);
// mientras se vierte corre a tiempo real (si se vacía todo de golpe, rebasa); esperando, 4 veces más rápido (se dice en el paso)
const TABLA_PAPEL = [[0, 0.07477], [5, 0.09906], [10, 0.10537], [20, 0.11332], [30, 0.1189], [40, 0.12334], [45, 0.1265]], ESPERA_RAPIDA = 4;
function caudalPapel(mL) {
  let y = TABLA_PAPEL.at(-1)[1];
  for (let i = 1; i < TABLA_PAPEL.length; i++) { const [v0, y0] = TABLA_PAPEL[i - 1], [v1, y1] = TABLA_PAPEL[i]; if (mL <= v1) { y = y0 + (y1 - y0) * (mL - v0) / (v1 - v0); break; } }
  return 0.6 * Math.sqrt(Math.max(0, (y - TABLA_PAPEL[0][1]) * 100));
}
const TABLA_VASO = [[0, 0.0026], [25, 0.01084], [50, 0.01852], [75, 0.02619], [100, 0.03387], [125, 0.04154], [150, 0.04922], [175, 0.05689], [200, 0.06457], [225, 0.07224], [250, 0.07992]];
const TABLA_PROBETA = [[0, 0.0122], [50, 0.0122 + 50 * 0.001913], [100, 0.0122 + 100 * 0.001913]];
const OPACIDAD_VASO = 0.14;
const CUCHARADA_G = 4;                               // g que carga la cuchara copeteada (verificar con la de la escuela)
const GIRO_MAX = 1.75, GIRO_PROBETA = [1.3, 2.0];    // rad: tope de los vasos; la probeta empieza a salir a 1.3 y se vacía a 2

// ---------------------------------------------------------------- estado
const INICIAL = {
  jinete_500: 0, jinete_100: 0, jinete_10: 0, ang: 0, fiel_quieto: true, raya: true, agarrado: "nada",
  en_platillo: "nada", papel_g: 0, echando: false, sal_inicial_g: 0, arena_inicial_g: 0, agua_probeta: 0, agua_mL: 0, sal_suelta_g: 0,
  mezcla_ok: false, dobleces: 0, papel_en_embudo: false, papel_mojado: false, altura_anillo: ANILLO0, agitador: "vaso",
  vertiendo: false, filtrado_turbio: false, filtrado_ok: false, rebaso: false, papel_roto: false, salpico: false,
  tela: "mesa", capsula: "azulejo", pinzas: "mesa", agarre_flojo: false, masa_vacia: 0, masa_final: 0, recuperacion_resp: 0, explico: false,
  papel_filtro: "mesa", sal_perdida_g: 0, tarja_tapada: false, mezcla_lista: false, conocer: false,
  cuchara: "en_frasco", cuchara_g: 0, piseta: "en_mesa", probeta: "en_mesa",
  e_no_disolvio: false, e_rebaso: false, e_roto: false, e_salpico: false, e_turbio_evaporado: false, e_brinco: false, e_sin_tela: false,
  e_mano: false, e_flojo: false, e_llena: false, e_caliente: false, e_solo: false, e_tarja: false, e_cuchara_golpe: false,
};
const E = { ...MECHERO0, ...INICIAL };
let S = {}, MESA = null, cA = null, cP = null, cB = null, cC = null;      // MESA: el mundo de Ollin; contenidos: vaso de la mezcla, papel, vaso del filtrado, cápsula
function nuevosContenidos() {
  if (MESA) return MESA.vaciar();                    // los líquidos (kit/liquido.js) guardan su contenido: es la misma mesa, vacía
  MESA = crearMesa(S); ({ A: cA, P: cP, B: cB, C: cC } = MESA.c);
}
const gasF = () => Math.max(0, E.llave - LLAVE_0) / (90 - LLAVE_0);   // como quemador.js: sin gas los primeros LLAVE_0 grados
// el agua que se queda en la arena mojada del papel (no gotea)
// lo que ocupa el papel: el líquido y la arena (10 g de arena mojada ocupan unos 6 mL; densidad aparente 1.6 g/mL, verificar)
const ARENA_G_ML = 1.6;
const nivelPapel = () => (cP?.volumen || 0) + (cP?.solidos.arena || 0) / ARENA_G_ML;
const retenido = () => (cP?.solidos.arena ? Math.min(RETIENE_ML, cP.solidos.arena * 0.4) : 0);
function carga() {
  if (E.en_platillo === "papel_sal" || E.en_platillo === "papel_arena") return E.papel_g;      // el papel ya está tarado
  if (E.en_platillo === "la_capsula") return MESA ? MESA.masaCapsula() : CAPSULA_G;
  return 0;
}
let CERILLO = null;
const RATON = !matchMedia("(any-pointer: coarse)").matches;      // PC sin pantalla táctil: no hay dos dedos; el texto manda a «Controles alternativos»
const ABRE_CONO = RATON ? "Ábrelo en cono con «Doblar el papel», en «Controles alternativos»." : "Ábrelo en cono: pon dos dedos sobre el papel y sepáralos.";
function estado() {
  const lectura = E.jinete_500 + E.jinete_100 + E.jinete_10, c = carga(), des = c - lectura;
  const vacia = E.masa_vacia, final = E.masa_final, rec = E.sal_inicial_g > 0 ? ((final - vacia) / E.sal_inicial_g) * 100 : 0;
  return { ...E, raton: RATON, cerillo_afuera: CERILLO?.CER.fase === "afuera", gas: gasF(), lectura, carga: c, desequilibrio: des, en_cero: E.raya && E.fiel_quieto,
    tallo_toca: E.altura_anillo >= TALLO[0] && E.altura_anillo <= TALLO[1],
    mezcla_mL: cA?.volumen || 0, papel_mL: cP?.volumen || 0, papel_nivel_mL: nivelPapel(), goteo_mL: Math.max(0, (cP?.volumen || 0) - retenido()), filtrado_mL: cB?.volumen || 0, capsula_mL: cC?.volumen || 0,
    capsula_c: cC?.temperatura ?? 20, costra_g: cC?.costra() || 0, sal_recuperada: final - vacia, recuperacion: rec };
}
const pulsos = {};
function pulso(v) { E[v] = true; clearTimeout(pulsos[v]); pulsos[v] = setTimeout(() => { E[v] = false; cambio(); }, PULSO_MS); cambio(); }

// ---------------------------------------------------------------- escena
// calidad automática (kit/calidad.js, estándar §16): en un cel débil baja la resolución, el suavizado, las texturas y el
// contorno de las piezas chicas; controles, física, sonidos, Guíame y errores son iguales en las tres
/** @type {any} Tlahcuilo, el dueño de cómo se ve: TLA pinta la mesa y toda la escena; FUEGO, la segunda etapa, y sigue a TLA */
let TLA = null, FUEGO = /** @type {any} */ (null);
const CAL = crearCalidad({ alCambiar: (p, Q) => {
  TLA?.alCambiarCalidad(Q.nivel, Q.historia.at(-1)?.razon || "calidad");     // cambia de malla y de material, sin recargar
  renderer.setPixelRatio(Q.dpr());
  if (p.contornoMin > 0 && escena.children.length) contornosChicos(escena, p.contornoMin);
  ajustar(); cambio();
} });
const renderer = new THREE.WebGLRenderer({ antialias: CAL.p.antialias, alpha: true, preserveDrawingBuffer: CAPTURA === "portada" });
renderer.setPixelRatio(CAL.dpr());
renderer.setClearColor(0x000000, 0);
const escena = new THREE.Scene();
const camara = new THREE.PerspectiveCamera(30, 1, 0.005, 10);
const SOL = new THREE.Vector3(-0.5, 0.78, 0.55).normalize();
let controles, CAM = null, SENAL = null, viaje = null, vistaNormal = "completa", orbitado = false, sucio = true;
const cambio = () => { sucio = true; };
function distPara(tam) {
  const vfov = THREE.MathUtils.degToRad(camara.fov), hfov = 2 * Math.atan(Math.tan(vfov / 2) * camara.aspect);
  return tam / Math.sin(Math.min(vfov, hfov) / 2) * (camara.aspect < 1 ? 0.72 : 1.04);
}
// vistas: [blanco, dirección desde el blanco, tamaño (m), tamaño en vertical]
const VISTAS = {
  completa: [[-0.02, 0.12, -0.01], [0.2, 0.62, 1], 0.5, 0.56],
  balanza: [[-0.36, 0.11, -0.04], [0.12, 0.5, 1], 0.17],
  brazos: [[-0.235, 0.125, -0.085], [0.05, 1.5, 1], 0.12, 0.15],      // desde arriba: la probeta y la piseta no tapan los brazos
  frascos: [[-0.46, 0.09, -0.02], [0.18, 0.55, 1], 0.13, 0.14],
  probeta: [[-0.31, 0.105, 0.13], [0.15, 0.12, 1], 0.07, 0.075],
  agua_vaso: [[-0.12, 0.09, 0.14], [0.1, 0.4, 1], 0.26, 0.29],      // de la probeta al vaso de la mezcla: las dos cosas a la vista
  vaso: [[0.09, 0.05, 0.17], [0.1, 0.55, 1], 0.07],
  papel: [[-0.045, 0.01, 0.2], [0.05, 1, 0.7], 0.085],
  embudo: [[-0.05, 0.21, 0.01], [0.15, 0.45, 1], 0.09],
  filtro: [[-0.14, 0.16, 0.08], [0.1, 0.45, 1], 0.16, 0.17],
  platillo_tela: [[-0.06, 0.12, -0.06], [0.45, 0.62, 1], 0.42, 0.5],   // del platillo a la tela del tripié: los dos dentro (360 px)
  asentar: [[-0.05, 0.15, 0.1], [0.1, 0.45, 1], 0.14, 0.2],          // el cono en la mesa y la boca del embudo, lejos de los bordes (360 px)
  soporte: [[-0.04, 0.17, 0.0], [0.25, 0.3, 1], 0.16, 0.18],
  verter: [[0.0, 0.22, 0.03], [0.2, 0.35, 1], 0.15, 0.16],
  evaporar: [[0.1, 0.17, -0.01], [0.15, 0.45, 1], 0.2, 0.22],
  tela: [[0.27, 0.11, -0.1], [0.15, 0.55, 1], 0.17, 0.18],
  tripie: [[0.22, 0.15, -0.03], [0.2, 0.35, 1], 0.14],
  capsula: [[0.22, 0.215, -0.03], [0.15, 0.7, 1], 0.075],
  mechero: [[0.31, 0.08, -0.1], [0.3, 0.45, 1], 0.19, 0.2],
  collarin: [[0.22, 0.06, -0.03], [0.2, 0.2, 1], 0.075],
  llave: [[0.40, 0.08, -0.21], [0.05, 1, 0.75], 0.075, 0.08],         // desde arriba: el mango gira en el plano de la mesa
  pinzas: [[0.34, 0.12, 0.07], [0.15, 0.5, 1], 0.2, 0.21],
  azulejo: [[-0.13, 0.12, 0.08], [0.1, 0.5, 1], 0.2, 0.22],
  llevar: [[0.03, 0.1, 0.08], [0.05, 0.75, 1], 0.24, 0.3],          // del tripié al azulejo: las dos cosas a la vista
  residuos: [[0.0, 0.11, -0.09], [0.08, 0.75, 1], 0.17, 0.2],
};
// «Ver todo» del kit (CAM.verTodo, 11 dic, Gato: la balanza salía cortada en su cel): toda la mesa cabe en la franja
// libre del lienzo, sin la tarjeta ni el chip «Controles alternativos»
const evitar = () => (innerWidth < innerHeight ? ["#alternativos > summary"] : []);   // en PC va en el panel de la derecha, fuera del lienzo
// shortcut: con marco, CAM.verTodo mide la mesa para la franja sin los chips de `evitar` pero la centra en el marco del kit,
// que no los cuenta (solo ve lo del centro): lo de abajo quedaba bajo el chip «Prepárate» a 360 px (13 dic). Aquí se corre la
// mira la mitad de la diferencia; quitar cuando el kit lo haga (pedido a A en docs/carriles/C.md).
function verTodo() {
  const o = { dir: VISTAS.completa[1], evitar: evitar() }, p = CAM?.verTodo(o);
  const M = CAM?.marco?.(); if (!p || !M || !(M.b > M.a)) return p;
  const r = renderer.domElement.getBoundingClientRect(); let a = M.a, b = M.b;
  for (const sel of evitar()) for (const el of document.querySelectorAll(sel)) {
    if (el.closest("[hidden]")) continue;
    const q = el.getBoundingClientRect(); if (!q.height || q.bottom <= r.top || q.top >= r.bottom) continue;
    if ((q.top + q.bottom) / 2 < r.top + r.height / 2) a = Math.max(a, q.bottom - r.top + 6); else b = Math.min(b, q.top - r.top - 6);
  }
  const dpx = (M.a + M.b - a - b) / 2; if (Math.abs(dpx) < 1) return p;
  const c = camara.clone(); c.position.copy(p.p); c.lookAt(p.t); c.updateMatrixWorld();
  const arriba = new THREE.Vector3().setFromMatrixColumn(c.matrixWorld, 1);
  const ppm = (p.t.clone().addScaledVector(arriba, 0.01).project(c).y - p.t.clone().project(c).y) / 2 * r.height / 0.01;
  const m = ppm > 0 ? -dpx / ppm : 0;
  return { p: p.p.clone().addScaledVector(arriba, m), t: p.t.clone().addScaledVector(arriba, m), d: p.d };
}
const otraPose = (p) => !!p && (Math.abs(p.p.distanceTo(p.t) / camara.position.distanceTo(controles.target) - 1) > 0.04 || p.t.distanceTo(controles.target) > 0.02);
let tAjusteTodo = 0;
// en PC, si la tarjeta de Guíame ocupa casi todo el alto, el marco del kit ya no la cuenta y la pieza quedaba detrás (la masa de
// la cápsula, 25 dic): la vista se centra en el hueco de la derecha y se aleja un poco para caber ahí
function alLado(p) {
  const t = $("pasos"); if (innerWidth < innerHeight || !t || t.hidden) return p;
  const q = t.getBoundingClientRect(), r = renderer.domElement.getBoundingClientRect(), M = CAM?.medirMarco();
  if (!M || !q.height || r.top + M.a >= q.bottom) return p;
  const dir = p.p.clone().sub(p.t).multiplyScalar(1.3), lado = V3(0, 1, 0).cross(dir).normalize();
  const mPorPx = 2 * dir.length() * Math.tan(THREE.MathUtils.degToRad(camara.fov / 2)) / (M.b - M.a);
  const c = p.t.clone().addScaledVector(lado, -mPorPx * (q.right - r.left) / 2);
  return { p: c.clone().add(dir), t: c };
}
function poseVista(n) {
  if (n === "completa") { const p = verTodo(); if (p) return p; }
  const [t, d, tam, cel] = VISTAS[n] || VISTAS.completa, tt = V3(...t);
  if (n === "embudo" || n === "verter") tt.y = E.altura_anillo - 0.09 + (n === "verter" ? 0.02 : 0);
  return alLado({ p: tt.clone().addScaledVector(V3(...d).normalize(), distPara(camara.aspect < 1 && cel || tam)), t: tt });
}
function ponerCamara(pose) { camara.position.copy(pose.p); if (controles) { controles.target.copy(pose.t); controles.update(); } camara.lookAt(pose.t); camara.updateMatrixWorld(); }   // al día antes del siguiente dibujo: aPantalla() y el dedo la leen
// un solo mando sobre la cámara (12 dic, Gato: en el mechero hacía zoom y lo deshacía sin parar): el tope de alejar del kit
// (CAM.limites) se calculaba antes de abrir Guíame; «Ver todo» se alejaba para caber en la franja más chica, OrbitControls
// la regresaba al tope y el reajuste la volvía a alejar. Ahora cada viaje pone el tope antes de salir: nada la jala.
function viajar(pose, dur) { CAM?.limites(); if (controles) controles.maxDistance = Math.max(controles.maxDistance, pose.p.distanceTo(pose.t) * 1.05);
  if (dur && controles && camara.position.distanceTo(pose.p) < 1e-4 && controles.target.distanceTo(pose.t) < 1e-4) { viaje = null; return; }   // ya está ahí
  if (!dur) { ponerCamara(pose); viaje = null; return; } viaje = { t0: performance.now(), dur, p0: camara.position.clone(), p1: pose.p, q0: controles.target.clone(), q1: pose.t }; }
function irA(n, inmediato = false) {
  ajustar(); orbitado = false; vistaNormal = n;
  document.querySelectorAll("#vistas button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.vista === n)));
  viajar(poseVista(n), inmediato ? 0 : 850);
}
function ajustar() {
  const el = $("lienzo"), w = el.clientWidth || innerWidth, h = el.clientHeight || innerHeight;
  renderer.setSize(w, h, false); renderer.domElement.style.width = `${w}px`; renderer.domElement.style.height = `${h}px`;
  camara.aspect = w / h; camara.updateProjectionMatrix(); cambio();
}

// ---------------------------------------------------------------- la mesa: modelos y piezas hechas aquí
const partes = {}, tocables = [], propios = [], realces = {}, BASE = {}, raices = {};   // propios: lo que se toca y no es de los paquetes
let FICHAS = [], fichaActual = null, MQ = null;
let LA = null, LP = null, LB = null, LC = null, LPR = null, chorro = null, chorro2 = null, gota = null, mesaMalla = null;
const pz = {};                                       // piezas de la página (frascos, papel, piseta…)
function controlDeNombre(n) {
  if (!n) return null;
  for (const [c, p] of Object.entries(PESAS)) if (n === p.nodo) return c;
  if (n.startsWith("balanza")) return "balanza";
  for (const k of ["frasco_sal", "frasco_arena", "papel_pesar", "piseta", "azulejo", "bote", "tarja"]) if (n.startsWith(k)) return k;
  if (n.startsWith("probeta")) return "probeta";
  if (n.startsWith("agitador")) return "agitador";
  if (n.startsWith("papel_filtro") || n === "embudo_papel" || n === "embudo_residuo") return "papel_filtro";
  if (n.startsWith("embudo")) return "embudo";
  if (n === "soporte_anillo" || n === "soporte_mariposa") return "anillo";
  if (n.startsWith("soporte")) return "soporte";
  if (n.startsWith("vasoA")) return "vaso_mezcla";
  if (n.startsWith("vasoB")) return "vaso_filtrado";
  if (n.startsWith("capsula")) return "capsula";
  if (n === "tripie_tela") return "tela";
  if (n.startsWith("tripie")) return "tripie";
  if (n.startsWith("pinzas")) return "pinzas";
  if (n.startsWith("mechero_caja_cerillos") || n.startsWith("mechero_cerillo")) return "cerillo";
  if (n.startsWith("mechero_llave")) return "gas";
  if (n.startsWith("mechero_collarin")) return "aire";
  if (n.startsWith("mechero_flama")) return null;
  if (n.startsWith("mechero")) return "mechero";
  return null;
}
// contorno de la guía y flecha: las piezas de cada control
const REALCE = {
  pesa_10: ["balanza_jinete_10g"], pesa_100: ["balanza_jinete_100g"], pesa_500: ["balanza_jinete_500g"],
  frasco_sal: ["frasco_sal"], frasco_arena: ["frasco_arena"], papel_pesar: ["papel_pesar"], piseta: ["piseta"], probeta: ["probeta_cuerpo"],
  agitador: ["agitador_varilla"], papel_filtro: ["papel_filtro", "embudo_papel"], embudo: ["embudo_cuerpo"], anillo: ["soporte_anillo"],
  vaso_mezcla: ["vasoA_cuerpo"], vaso_filtrado: ["vasoB_cuerpo"], capsula: ["capsula_cuerpo"], tela: ["tripie_tela"], pinzas: ["pinzas_brazo_a", "pinzas_brazo_b"],
  cerillo: ["mechero_caja_cerillos", "mechero_cerillo"], gas: ["mechero_llave_palanca"], aire: ["mechero_collarin"],
};
function nombreDe(o) { while (o) { if (o.name && partes[o.name]) return o.name; o = o.parent; } return null; }
function parteDe(o) { while (o) { if (FICHAS.some((f) => f.nodo === o.name)) return o.name; if (o.name === "papel_filtro") return "embudo_papel"; o = o.parent; } return null; }
const tipoDe = (o) => o.material?.userData?.tipo;
const mat = (name, hex, tipo = "toon") => materialNPR({ name, userData: { cv_tipo: tipo, cv_hex: hex } });
const malla = (geo, m, nombre) => { const x = new THREE.Mesh(geo, m); if (nombre) x.name = nombre; return x; };

function rotuloTextura(texto) {                      // la etiqueta escrita del frasco (como las del pH)
  const c = document.createElement("canvas"); c.width = 256; c.height = 128;
  const x = c.getContext("2d");
  x.fillStyle = "#fff4d6"; x.fillRect(0, 0, 256, 128);
  x.strokeStyle = "#1d2433"; x.lineWidth = 5; x.strokeRect(10, 10, 236, 108);
  x.fillStyle = "#1d2433"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "800 64px system-ui, sans-serif";      // la primera vez que se usa esa letra tarda: por eso ROTULOS se escribe mientras baja el modelo
  x.fillText(texto, 128, 68, 216);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
const ROTULOS = {};
function hacerPiezas() {
  // frascos de vidrio con tapa y etiqueta, con la sal y la arena adentro; la cuchara
  const vidrio = mat("frasco_vidrio", "DCEFF8", "vidrio");
  const tapa = mat("frasco_tapa", "2B2D33"), etiqueta = mat("frasco_etiqueta", "FFF4D6");
  const cont = { sal: mat("sal_m", "F4F2EC"), arena: mat("arena_m", "C79A5B") };
  for (const id of ["sal", "arena"]) {
    const g = new THREE.Group(); g.name = `frasco_${id}`;
    const cuerpo = malla(new THREE.CylinderGeometry(0.026, 0.026, 0.07, 28, 1, true), vidrio, `frasco_${id}_vidrio`); cuerpo.position.y = 0.035;
    const fondo = malla(new THREE.CylinderGeometry(0.026, 0.026, 0.003, 28), vidrio); fondo.position.y = 0.0015;
    const dentro = malla(new THREE.CylinderGeometry(0.0235, 0.0235, 0.04, 24), cont[id], `frasco_${id}_contenido`); dentro.position.y = 0.022;
    const cuello = malla(new THREE.CylinderGeometry(0.02, 0.026, 0.008, 24, 1, true), vidrio); cuello.position.y = 0.074;
    const t = malla(new THREE.CylinderGeometry(0.0215, 0.0215, 0.012, 24), tapa, `frasco_${id}_tapa`); t.position.set(0.006, 0.006, 0.054);   // destapado: la tapa al frente del frasco, sin tocarlo ni tocar al de junto
    const e = malla(new THREE.CylinderGeometry(0.0263, 0.0263, 0.024, 28, 1, true, -0.9, 1.8), etiqueta); e.position.y = 0.038;
    const r = new THREE.Mesh(new THREE.CylinderGeometry(0.0265, 0.0265, 0.024, 28, 1, true, -0.9, 1.8), new THREE.MeshBasicMaterial({ map: ROTULOS[id] })); r.position.y = 0.038; g.add(r);   // la etiqueta, escrita
    g.add(cuerpo, fondo, dentro, cuello, t, e);
    g.position.copy(LUGAR[`frasco_${id}`]); escena.add(g); pz[`frasco_${id}`] = g;
  }
  const acero = mat("cuchara_acero", "C9CBD1");      // mate: con el material de metal, tan delgada, se veía negra
  pz.cuchara = new THREE.Group(); pz.cuchara.name = "cuchara";
  const mango = malla(new THREE.BoxGeometry(0.085, 0.002, 0.007), acero); mango.position.x = 0.052;
  const pala = malla(new THREE.SphereGeometry(0.011, 14, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), acero); pala.material.side = THREE.DoubleSide;
  pz.cucharada = malla(new THREE.SphereGeometry(0.009, 10, 6), cont.sal); pz.cucharada.position.y = -0.002; pz.cucharada.scale.y = 0.5;
  pz.cuchara.add(mango, pala, pz.cucharada); pz.cuchara.visible = false; pz.cuchara.rotation.order = "YXZ"; escena.add(pz.cuchara);
  pz.cuchara.traverse((o) => { o.raycast = () => {}; });
  pz.granos = [];                                      // lo que cae de la cuchara al papel
  for (let i = 0; i < 6; i++) { const b = malla(new THREE.SphereGeometry(0.0012, 6, 4), cont.sal); b.visible = false; b.raycast = () => {}; escena.add(b); pz.granos.push(b); }
  // papel para pesar sobre el platillo y su montoncito
  pz.papel_pesar = new THREE.Group(); pz.papel_pesar.name = "papel_pesar";
  const hoja = malla(new THREE.BoxGeometry(0.075, 0.0006, 0.075), mat("papel_pesar_m", "F7F5EE"), "papel_pesar_hoja");
  pz.monton = malla(new THREE.ConeGeometry(0.018, 0.012, 20), cont.sal, "papel_pesar_monton"); pz.monton.position.y = 0.006;
  pz.papel_pesar.add(hoja, pz.monton); pz.papel_pesar.visible = false; escena.add(pz.papel_pesar);
  pz.matSal = cont.sal; pz.matArena = cont.arena;
  // piseta: botella de plástico con su tapa y la boquilla doblada
  pz.piseta = new THREE.Group(); pz.piseta.name = "piseta";
  const plast = mat("piseta_plastico", "EAF1F5"), rojo = mat("piseta_tapa", "D9694F", "coral");
  const bot = malla(new THREE.CylinderGeometry(0.029, 0.031, 0.1, 24), plast, "piseta_cuerpo"); bot.position.y = 0.05;
  const hombro = malla(new THREE.CylinderGeometry(0.014, 0.029, 0.018, 24), plast); hombro.position.y = 0.109;
  const tapaP = malla(new THREE.CylinderGeometry(0.015, 0.015, 0.014, 20), rojo, "piseta_tapa"); tapaP.position.y = 0.125;
  const curva = new THREE.CatmullRomCurve3([V3(0, 0.13, 0), V3(0, 0.155, 0), V3(-0.012, 0.168, 0), V3(-0.045, 0.165, 0)]);
  const boq = malla(new THREE.TubeGeometry(curva, 16, 0.0028, 8), plast, "piseta_boquilla");
  const et = malla(new THREE.CylinderGeometry(0.0313, 0.0313, 0.03, 24, 1, true, -0.8, 1.6), mat("piseta_etiqueta", "8CC4EC")); et.position.y = 0.05;
  pz.piseta.add(bot, hombro, tapaP, boq, et); pz.piseta.position.copy(LUGAR.piseta); escena.add(pz.piseta);
  pz.pisetaCuerpo = bot;
  pz.boquilla = V3(-0.045, 0.165, 0);
  // papel filtro: plano, a la mitad, en cuatro y abierto en cono
  const matPapel = mat("papel_filtro_m", "F4F1EA");
  pz.papel_filtro = new THREE.Group(); pz.papel_filtro.name = "papel_filtro";
  const r = 0.0625;
  const formas = [new THREE.CircleGeometry(r, 40), new THREE.CircleGeometry(r, 24, 0, Math.PI), new THREE.CircleGeometry(r, 16, 0, Math.PI / 2)];
  pz.formasPapel = formas.map((g, i) => { const m = malla(g, matPapel, `papel_filtro_${i}`); m.rotation.x = -Math.PI / 2; m.position.y = 0.0006 + i * 0.0004; m.material.side = THREE.DoubleSide; pz.papel_filtro.add(m); return m; });
  const cono = malla(new THREE.ConeGeometry(0.031, 0.054, 28, 1, true), matPapel, "papel_filtro_cono"); cono.rotation.x = Math.PI; cono.position.y = 0.028;
  pz.formasPapel.push(cono); pz.papel_filtro.add(cono);
  pz.arenaPapel = malla(new THREE.SphereGeometry(0.012, 12, 8), cont.arena, "papel_filtro_arena"); pz.arenaPapel.position.y = 0.012; pz.arenaPapel.scale.y = 0.6; pz.arenaPapel.visible = false;
  pz.papel_filtro.add(pz.arenaPapel);
  pz.papel_filtro.position.copy(LUGAR.papel_filtro); escena.add(pz.papel_filtro);
  // azulejo blanco (para dejar enfriar la cápsula)
  pz.azulejo = new THREE.Group(); pz.azulejo.name = "azulejo";
  pz.azulejo.add(malla(new THREE.BoxGeometry(0.11, 0.006, 0.11), mat("azulejo_m", "F2F2EE"), "azulejo_cara"));
  pz.azulejo.children[0].position.y = 0.003; pz.azulejo.position.copy(LUGAR.azulejo); escena.add(pz.azulejo);
  // bote de basura y tarja (con su llave)
  pz.bote = new THREE.Group(); pz.bote.name = "bote";
  const gris = mat("bote_m", "6B7480");
  const cb = malla(new THREE.CylinderGeometry(0.055, 0.047, 0.11, 28, 1, true), gris, "bote_cuerpo"); cb.position.y = 0.055; cb.material.side = THREE.DoubleSide;
  const fb = malla(new THREE.CylinderGeometry(0.047, 0.047, 0.003, 24), mat("bote_fondo", "3B4048")); fb.position.y = 0.0015;
  pz.bote.add(cb, fb); pz.bote.position.copy(LUGAR.bote); escena.add(pz.bote);
  pz.tarja = new THREE.Group(); pz.tarja.name = "tarja";
  const inox = mat("tarja_inox", "C3C6CC", "metal"), hondo = mat("tarja_fondo", "8E949C");
  for (const [w, d, x, z] of [[0.17, 0.012, 0, -0.061], [0.17, 0.012, 0, 0.061], [0.012, 0.11, -0.079, 0], [0.012, 0.11, 0.079, 0]]) {
    const b = malla(new THREE.BoxGeometry(w, 0.006, d), inox, "tarja_borde"); b.position.set(x, 0.003, z); pz.tarja.add(b);
  }
  const fondoT = malla(new THREE.BoxGeometry(0.146, 0.002, 0.11), hondo, "tarja_fondo"); fondoT.position.y = 0.001; pz.tarja.add(fondoT);
  const coladera = malla(new THREE.CylinderGeometry(0.009, 0.009, 0.0025, 16), mat("tarja_coladera", "4A4D55")); coladera.position.y = 0.0022; pz.tarja.add(coladera);
  pz.aguaTarja = malla(new THREE.BoxGeometry(0.144, 0.001, 0.108), new THREE.MeshBasicMaterial({ color: "#8CC4EC", transparent: true, opacity: 0.6 }), "tarja_agua");
  pz.aguaTarja.position.y = 0.004; pz.aguaTarja.visible = false; pz.tarja.add(pz.aguaTarja);
  const llaveC = new THREE.CatmullRomCurve3([V3(0, 0, -0.075), V3(0, 0.07, -0.075), V3(0, 0.085, -0.06), V3(0, 0.075, -0.035)]);
  pz.tarja.add(malla(new THREE.TubeGeometry(llaveC, 14, 0.005, 10), inox, "tarja_llave"));
  pz.tarja.position.copy(LUGAR.tarja); escena.add(pz.tarja);
  // charco (cuando salpica) y pedazos de la cápsula rota
  pz.charco = malla(new THREE.CircleGeometry(0.035, 28), new THREE.MeshBasicMaterial({ color: "#9DB7C6", transparent: true, opacity: 0.5, depthWrite: false }));
  pz.charco.rotation.x = -Math.PI / 2; pz.charco.position.set(0.02, 0.0012, 0.06); pz.charco.visible = false; pz.charco.raycast = () => {}; escena.add(pz.charco);
  pz.rota = new THREE.Group();
  const porc = mat("capsula_rota", "F7F4EC");
  for (let i = 0; i < 4; i++) { const t = malla(new THREE.CylinderGeometry(0.02, 0.024, 0.012, 5, 1, false, i * 1.4, 1.1), porc); t.position.set(Math.cos(i * 1.7) * 0.03, 0.006, Math.sin(i * 1.7) * 0.03); t.rotation.set(0.3 * i, i, 0.4); pz.rota.add(t); }
  pz.rota.visible = false; escena.add(pz.rota);
  // la sal que brinca al final (chispitas blancas)
  pz.brincos = [];
  for (let i = 0; i < 10; i++) { const b = malla(new THREE.SphereGeometry(0.0011, 6, 4), new THREE.MeshBasicMaterial({ color: "#ffffff" })); b.visible = false; b.raycast = () => {}; escena.add(b); pz.brincos.push(b); }
  // la mesa
  mesaMalla = malla(new THREE.BoxGeometry(1.32, 0.002, 0.64), mat("mesa_m", "C9CFD8"));
  mesaMalla.position.set(0.02, -0.0011, -0.025); escena.add(mesaMalla);
  for (const g of Object.values(pz)) if (g?.isObject3D && g.name && !Array.isArray(g)) partes[g.name] = g;
}

// Tlahcuilo (23 dic, receta de docs/plan-mechero-motores.md): los nodos existen desde el principio y la página trabaja con ellos;
// las mallas y los materiales los cuelga él, nivel por nivel. Aquí solo va lo que depende de las mallas de cada nivel.
const delNivel = (o) => { for (; o; o = o.parent) if (o.userData.cvNivel) return o.userData.cvNivel; return null; };
const AGUA = /_(liquido|menisco|gota)$/, SUELTO = /_(liquido|menisco|gota|arena|sal|residuo)$/;   // no se tocan · llevan su propio material
const grosorDe = (nombre) => (/^(soporte_base|soporte_varilla|mechero_base|balanza_base|tripie)/.test(nombre) ? 0.0011 : 0.0007);
for (const c of Object.keys(REALCE)) realces[c] = { material: materialRealce(), mallas: [], propias: [] };
// una copia del material para esta malla; lo que comparte con las demás (sol, atenuar, vela) se sigue compartiendo
function copiaMaterial(o, uniforms) { const m0 = o.material, m = m0.clone(); m.uniforms = { ...m0.uniforms, ...uniforms }; m.userData = { ...m0.userData }; o.material = m; return m; }
const PASADA = conTintaLimpia(renderer);
function crearPintor(manifiesto, cargador, mas) {
  const T = crearTlahcuilo({
    manifiesto, renderer: PASADA, escena, camara, ...mas,
    leer: (datos) => new Promise((ok, mal) => cargador.parse(datos, "", (g) => { limitarTexturas(g.scene, CAL.p.texturas); ok(g.scene); }, mal)),
    ocupado: () => !!gesto || !!arrastre || !!viaje,
    grosor: (o, n) => (AGUA.test(n) ? 0 : grosorDe(n)),
    cuerpoDe: (o) => { for (; o; o = o.parent) if (partes[o.name] === o) return o; return null; },
    calca: (o) => /_(tela_alambre|arena_grano|sal_grano)$/.test(o.material.name),      // en deluxe, sin tinta: el tejido y los granos quedaban en una mancha
    sinJuntar: (o) => !delNivel(o) || SUELTO.test(nombreDe(o) || ""),
    alVestir(V) {
      Object.assign(V.datos, { tocables: [], realces: {}, costra: [] });
      for (const o of V.mallas) {
        const n = nombreDe(o) || "", tipo = tipoDe(o);
        if (tipo === "flama" || AGUA.test(n)) {
          o.raycast = () => {};
          if (n.endsWith("_liquido") && V.nivel !== "ligera") o.removeFromParent();     // el agua es una sola: la de ligera (aguaDe)
          continue;
        }
        // el vidrio del kit tiñe lo dibujado atrás, pero no el lienzo vacío: el borde de la mesa pintaba un nivel de agua falso en la
        // probeta vacía. Así tiñe también donde no hay nada (propuesto a D para kit/npr.js)
        if (tipo === "vidrio" && o.material.blendDst === THREE.SrcColorFactor) Object.assign(o.material, { blendSrc: THREE.OneMinusDstAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.ZeroFactor });
        // vasos más claros (el vidrio del kit, encimado, se veía lechoso; como en el termómetro y la probeta)
        if (/^vaso[AB]_cuerpo$/.test(n) && tipo === "vidrio" && o.material.uniforms?.uOpacidad) copiaMaterial(o, { uOpacidad: { value: OPACIDAD_VASO } });
        if (/^vaso[AB]_arena$/.test(n)) {
          copiaMaterial(o); sedimentoAlFrente(o);
          if (V.nivel === "deluxe" && /_grano$/.test(o.material.name)) { o.material.depthWrite = false; o.renderOrder = -0.4; }     // granos sin tinta, encima de su base
        }
        if (n === "capsula_sal" && o.material.uniforms?.uColor) { const u = { value: o.material.uniforms.uColor.value.clone() }; copiaMaterial(o, { uColor: u }); V.datos.costra.push({ u, limpia: u.value.clone() }); }
        V.datos.tocables.push(o); ponerRealces(o, n, V.datos.realces);
      }
      for (const o of V.mallas) if (!AGUA.test(nombreDe(o) || "")) { o.updateMatrix(); o.matrixAutoUpdate = false; }     // no se mueven dentro de su nodo: que no se recalculen en cada cuadro. El agua no: su nivel se mide a medio cuadro y, fija, leía el vaso de antes
    },
    alCambiar() { rearmar(); if (T === TLA) seguirMesa(); },
  });
  Object.assign(partes, T.nodos);
  return T;
}
// ligera sin la trama del cambio de nivel: la revisaba en cada pixel de cada cuadro. Al cambiar, ligera se queda entera y es el otro
// nivel el que aparece o desaparece encima. (Pedido a A: que el material del kit la lleve solo mientras hay un cambio.)
function soloLigera(T) {
  const vistos = new Set();
  for (const p of T.vestidos.ligera.perchas.values()) p.traverse((o) => { const m = o.material; if (!m?.defines?.TLA || vistos.has(m)) return; vistos.add(m); m.fragmentShader = m.fragmentShader.replace(/if \(uVela[^;]*discard;/, ""); m.needsUpdate = true; });
}
// el fuego va siempre en el nivel de la mesa; si su paquete no llega, se queda en el que tiene y funciona completo
function seguirMesa() { if (FUEGO?.nivel && FUEGO.nivel !== TLA.nivel) FUEGO.poner(TLA.nivel, "sigue a la mesa").catch(() => {}); }
const vestidas = () => [TLA, FUEGO].filter((T) => T?.nivel).map((T) => T.vestidos[T.nivel].datos);
// lo que se toca y lo que se realza, con las mallas del nivel que se ve
function rearmar() {
  const Vs = vestidas();
  tocables.length = 0; tocables.push(...Vs.flatMap((d) => d.tocables), ...propios);
  for (const [c, r] of Object.entries(realces)) r.mallas = [...Vs.flatMap((d) => d.realces[c] || []), ...r.propias];
  const sel = RES?.actual()?.nombre; if (sel) { RES.quitar(); RES.seleccionar(sel); }
  tintaPropia(); marcarNivel(); cambio();
}
// en deluxe la tinta se dibuja en pantalla para toda la escena: lo que no es de los paquetes (frascos, piseta, papel) guarda su contorno
const JUNTAS = [];     // los contornos juntos de las piezas de la página que no cambian por dentro
function tintaPropia() {
  if (TLA?.nivel !== "deluxe") { for (const j of JUNTAS) j.visible = true; contornosChicos(escena, CAL.p.contornoMin); return; }
  escena.traverse((o) => { if ((o.userData.cvContorno || o.userData.cvContornoJunto) && !delNivel(o)) o.visible = false; });
}
// el selector de «Controles alternativos»: Auto · Ligera · Alta · Deluxe
const cambiandoNivel = () => !!TLA && (TLA.cambiando || (!!FUEGO?.nivel && (FUEGO.cambiando || FUEGO.nivel !== TLA.nivel)));
function marcarNivel() {
  for (const b of document.querySelectorAll("#nivel-sel button")) { b.setAttribute("aria-pressed", String(b.dataset.nivel === TLA?.eleccion)); b.classList.toggle("en-uso", b.dataset.nivel === TLA?.nivel); }
  $("nivel-estado").textContent = !TLA?.nivel ? "" : TLA.cambiando ? "Preparando…" : { ligera: "Ligera", alta: "Alta", deluxe: "Deluxe" }[TLA.nivel];
}
// el agua de cada recipiente sale de la malla de ligera y se queda en su nodo: el nivel y el volumen no dependen de la calidad
function aguaDe(n) { let m = null; partes[n].traverse((o) => { if (!m && o.isMesh) m = o; }); partes[n].add(m); return partes[n]; }
function prepararModelos() {
  for (const id of ["balanza", "probeta", "vasoA", "vasoB", "embudo", "soporte", "agitador"]) raices[id] = partes[id];   // dos vasos: el de la mezcla (vasoA) y el del filtrado (vasoB)
  hacerPiezas();
  // lugares
  raices.balanza.position.copy(LUGAR.balanza);
  raices.probeta.position.copy(LUGAR.probeta);
  raices.soporte.position.copy(LUGAR.soporte);
  raices.vasoA.position.copy(LUGAR.vasoA);
  raices.vasoB.position.set(LUGAR.soporte.x + 0.033, SOPORTE_BASE, 0); raices.vasoB.rotation.y = Math.PI;   // pico hacia la cápsula
  for (const n of ["soporte_tela", "soporte_pinza", "soporte_pinza_mariposa"]) if (partes[n]) partes[n].visible = false;
  for (const n of ["vasoB_arena", "vasoB_sal"]) if (partes[n]) partes[n].visible = false;
  partes.embudo_papel.visible = false;
  materialesYRealces();
  for (const n of Object.keys(partes)) BASE[n] = { p: partes[n].position.clone(), q: partes[n].quaternion.clone() };
  // zonas de toque invisibles para lo chico (las pesas, el anillo, el agitador, el papel)
  for (const p of Object.values(PESAS)) zonaToque(partes[p.nodo], new THREE.SphereGeometry(0.011, 10, 8), p.nodo);
  zonaToque(partes.soporte_anillo, new THREE.TorusGeometry(0.035, 0.009, 6, 20), "soporte_anillo", [0, 0, 0.11]).rotation.x = Math.PI / 2;
  zonaToque(partes.agitador_varilla, new THREE.CylinderGeometry(0.008, 0.008, 0.2, 8), "agitador_varilla", [0, 0.1, 0]);
  zonaToque(pz.papel_filtro, new THREE.CylinderGeometry(0.06, 0.06, 0.01, 16), "papel_filtro", [0, 0.005, 0]);
  zonaToque(pz.papel_pesar, new THREE.BoxGeometry(0.075, 0.02, 0.075), "papel_pesar", [0, 0.01, 0]);
  // los líquidos (kit/liquido.js) y lo sólido que se ve
  partes.probeta_liquido.scale.y = 1.12;          // el interior del .glb mide 100 mL (como en la página de la probeta)
  LPR = conOrilla(crearLiquido(aguaDe("probeta_liquido"), { tabla: TABLA_PROBETA })); LPR.pintar(S.agua);
  if (partes.probeta_menisco) partes.probeta_menisco.visible = false;
  LA = conOrilla(crearLiquido(aguaDe("vasoA_liquido"), { contenido: cA, tabla: TABLA_VASO }));
  LB = conOrilla(crearLiquido(aguaDe("vasoB_liquido"), { contenido: cB, tabla: TABLA_VASO }));
  LP = conOrilla(crearLiquido(aguaDe("embudo_liquido"), { contenido: cP }));
  PROB = { alto: LPR.bocaY, r: Math.max(0.008, LPR.radio) };     // la boca de la probeta (para llevar la piseta y para inclinarla)
  chorro = crearChorro(escena); chorro2 = crearChorro(escena);
  gota = crearGota(partes.embudo_gota, { hasta: -0.05, ritmo: () => (cP && cP.volumen > RETIENE_ML * (cP.solidos.arena ? 1 : 0) + 0.25 ? limitar(0.9 - cP.volumen * 0.02, 0.12, 0.9) : null), alLlegar: () => SON.suena("filtro.gota", { fuerza: 0.7 }) });
  colocarTodo();
  prepararGestos();
}
// segunda etapa: el fuego (mechero, tripié, cápsula, pinzas), en cuanto la mesa ya se puede usar
function prepararFuego(crearQuemador, crearMandos) {
  for (const id of ["mechero", "capsula", "tripie", "pinzas"]) raices[id] = partes[id];
  raices.tripie.position.copy(LUGAR.tripie);
  raices.mechero.position.copy(LUGAR.tripie);
  raices.pinzas.position.copy(LUGAR.pinzas); raices.pinzas.rotation.y = Math.PI;
  raices.capsula.position.set(LUGAR.azulejo.x, 0.006, LUGAR.azulejo.z);
  for (const n of Object.keys(partes)) BASE[n] ??= { p: partes[n].position.clone(), q: partes[n].quaternion.clone() };
  zonaToque(partes.mechero_llave_palanca, new THREE.SphereGeometry(0.028, 10, 8), "mechero_llave_palanca");
  zonaToque(partes.mechero_collarin, new THREE.CylinderGeometry(0.016, 0.016, 0.03, 12), "mechero_collarin", [0, 0.01, 0]);
  zonaToque(partes.mechero_cerillo, new THREE.SphereGeometry(0.016, 10, 8), "mechero_cerillo", [0.018, 0, 0]);
  zonaToque(partes.pinzas_brazo_a, new THREE.BoxGeometry(0.2, 0.02, 0.05), "pinzas_brazo_a", [-0.04, 0.005, 0]);
  LC = conOrilla(crearLiquido(aguaDe("capsula_liquido"), { contenido: cC }));
  // lo que la flama tiene encima: la tela sobre el tripié (su caja, antes de los contornos) o, sin tela, la cápsula ladeada
  const cajaT = new THREE.Box3().setFromObject(partes.tripie_tela), y0 = partes.tripie_tela.getWorldPosition(V3()).y, cajaC = new THREE.Box3();
  const obstaculo = () => {
    if (E.tela === "tripie") { const dy = partes.tripie_tela.getWorldPosition(V3()).y - y0; return { y: cajaT.min.y + dy, tela: cajaT.max.y + dy }; }
    return E.capsula === "ladeada" ? { y: cajaC.setFromObject(partes.capsula_cuerpo).min.y, abre: 0.03 } : null;
  };
  MQ = crearQuemador({ partes, escena, camara, lienzo: renderer.domElement, contenedor: $("escena"), aviso, cambio, activo: () => !E.conocer && !REC.activo, obstaculo, mundo: MESA.OL });
  // la llave del gas: el dedo da vuelta alrededor de su eje, medido en el plano de la mesa (vale desde cualquier vista)
  const angLlave = (ev) => {
    const piv = partes.mechero_llave_palanca.getWorldPosition(V3()), c = aPantalla(piv);
    if (Math.hypot(ev.clientX - c.x, ev.clientY - c.y) < 12) return null;
    const p = puntoEnPlano(ev, piv.y); return p ? Math.atan2(p.z - piv.z, p.x - piv.x) * 180 / Math.PI : null;
  };
  GIROS = crearMandos({ MQ: () => MQ, anguloLlave: angLlave, centroCollarin: () => aPantalla(partes.mechero_collarin.getWorldPosition(V3())) });
  for (const n of ["mechero_flama_azul", "mechero_flama_cono", "mechero_flama_amarilla"]) partes[n].visible = false;
  MQ.reiniciar(E); sincronizarMechero();
  CERILLO.iniciar();
  { const c = partes.mechero_caja_cerillos.getWorldPosition(V3()); VISTAS.raspar = [[c.x + 0.035, c.y + 0.05, c.z + 0.015], [0.25, 0.35, 1], 0.1, 0.11]; }   // la caja en alto, de cerca (como en el mechero)
  colocarTodo();
}
const invisible = new THREE.MeshBasicMaterial({ visible: false });
function zonaToque(padre, geo, nombre, pos = [0, 0, 0]) { const z = new THREE.Mesh(geo, invisible); z.position.set(...pos); z.userData.nombre = nombre; padre.add(z); propios.push(z); tocables.push(z); return z; }
function ponerRealces(o, nombre, en) {
  for (const [c, ns] of Object.entries(REALCE)) {
    if (!ns.some((n) => { let p = o; while (p) { if (p.name === n) return true; p = p.parent; } return false; })) continue;
    const r = contorno(o, 0.0017, realces[c].material); r.visible = false; r.renderOrder = 2; r.userData.nodo = nombre; (en[c] ||= []).push(r);
    for (let p = o; p; p = p.parent) if (p.name === "embudo_papel") r.userData.enEmbudo = true;   // el papel (y su residuo) ya en el embudo
  }
}
// materiales del kit y contornos de las piezas hechas aquí (las de los paquetes, en crearPintor)
function materialesYRealces() {
  const mallas = [];
  escena.traverse((o) => { if (o.isMesh && o !== mesaMalla && !delNivel(o) && o.material?.visible !== false && !(o.material?.isMeshBasicMaterial)) mallas.push(o); });
  for (const o of mallas) {
    const m0 = o.material, nombre = nombreDe(o);
    if (!m0.isShaderMaterial) o.material = materialNPR(m0);
    const tipo = tipoDe(o);
    propios.push(o);
    if (nombre && (tipo === "toon" || tipo === "metal" || tipo === "coral")) contorno(o, grosorDe(nombre));
    const R = {}; ponerRealces(o, nombre, R); for (const c in R) realces[c].propias.push(...R[c]);
  }
  // menos llamadas de dibujo: lo que no cambia por dentro va en una sola malla (los papeles se doblan y el cuerpo de la piseta se aplasta: esos no)
  for (const g of [pz.frasco_sal, pz.frasco_arena, pz.bote, pz.tarja, pz.piseta]) { juntar(g, { sinJuntar: (o) => o === pz.pisetaCuerpo }); g.traverse((o) => { if (o.userData.cvContornoJunto) JUNTAS.push(o); }); }
}

// ---------------------------------------------------------------- dónde va cada cosa (cada cuadro)
const pPlat = V3();
function centroPlatillo() { return partes.balanza_platillo.getWorldPosition(pPlat); }
// la mano holograma (manos/manos.js, 15 dic): aprieta la piseta y se cierra más mientras más fuerte se aprieta; brilla
// cuando sale agua y destella al llegar a 50 mL o al pegar el papel. En el Guíame la aprieta sola una vez antes que el alumno.
const MANO = crearManos({ escena, renderer, cargador: new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), url: CAL.nivel === "ligera" ? "../manos/mano.glb" : "../manos/mano2.glb", particulas: CAL.nivel === "ligera" ? 50 : 120 });
// la izquierda (la misma malla en espejo) sostiene la caja de cerillos mientras la derecha saca y raspa
const MANO_IZQ = crearManos({ escena, renderer, cargador: new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), url: CAL.nivel === "ligera" ? "../manos/mano.glb" : "../manos/mano2.glb", particulas: CAL.nivel === "ligera" ? 50 : 120, lado: "izq" });
let demoVisto = "", logroAntes = false;
const DEMOS_HECHOS = [];     // (pruebas) los pasos en los que la mano ya hizo su demostración
// una postura por objeto (16 dic, como en el mechero y la balanza): los vasos y la probeta se toman a mano llena; la cuchara,
// los papeles, el agitador, las pesas y la tela se pellizcan; la llave y el collarín se giran; las pinzas, con los dedos en
// los aros; el cerillo, por la cola (cerillo.js). Lo que quema pone la mano roja.
const mundoDe = (o, x = 0, y = 0, z = 0) => o.localToWorld(V3(x, y, z));
function qPinzas() {
  const o = raices.pinzas; o.updateMatrixWorld(true);
  const x = V3(1, 0, 0).transformDirection(o.matrixWorld), y = V3(0, 1, 0).transformDirection(o.matrixWorld), z = V3(0, 0, 1).transformDirection(o.matrixWorld);
  return MANO.orientarEje(camara, z, x.negate().addScaledVector(y, 0.3), y);   // como tijeras: la palma abajo y los dedos hacia las puntas
}
function posturaDe(g) {
  const c = g.control;
  if (g.inclina === "A" || g.inclina === "B" || g.contraluz) return ["apretar", mundoDe(g.inclina === "A" ? raices.vasoA : raices.vasoB, 0, 0.05, 0)];
  if (g.inclina === "probeta") return ["apretar", mundoDe(raices.probeta, 0, 0.1, 0)];
  if (g.inclina === "cuchara") return ["pellizcar", mundoDe(pz.cuchara)];
  if (g.inclina === "papel") return ["pellizcar", mundoDe(pz.papel_pesar, 0.022, 0.002, 0.022)];
  if (g.giro) return ["girar", partes[g.giro === "gas" ? "mechero_llave_palanca" : "mechero_collarin"].getWorldPosition(V3()), THREE.MathUtils.degToRad(g.giro === "gas" ? E.llave : E.collarin)];
  if (PESAS[c]) return ["pellizcar", partes[PESAS[c].nodo].getWorldPosition(V3()).add(V3(0, 0.012, 0))];
  if (g.pell || g.lleva || c === "pinzas") return ["aros", mundoDe(raices.pinzas, PINZAS_AROS, 0.005, 0), 0, qPinzas];
  if (c === "agitador") return ["pellizcar", mundoDe(raices.agitador, 0, 0.15, 0)];
  if (c === "anillo") return ["apretar", mundoDe(partes.soporte_anillo, 0.03, 0, 0.11)];
  if (c === "papel_filtro") return ["pellizcar", pz.papel_filtro.getWorldPosition(V3()).add(V3(0, 0.01, 0))];
  if (g.tela) return ["pellizcar", arrastre?.punto?.clone() || centroTela()];
  if (g.mano) return ["apretar", centroCapsula()];
  return null;
}
let tRoja = 0;
function manoRoja(punto) {           // tocó algo que quema: la mano aparece roja ahí y suelta
  if (!MANO.encendida) return;
  MANO.mostrar("pellizcar"); MANO.colocar(punto, MANO.orientar(camara)); MANO.peligro(1200); tRoja = performance.now() + 1400;
}
function manoGesto() {
  const g = gesto, c = MQ && !MQ.cayendo() ? CERILLO.mano() : null;
  if (c) { MANO.mostrar("cerillo"); MANO.intensidad(c.int); MANO.colocar(c.punto.clone(), CERILLO.qCerillo()); return; }
  const p = g && !g.conocer && !g.cer && (g.movio || g.pell) ? posturaDe(g) : null;
  if (!p) { if (MANO.visible && performance.now() > tRoja) MANO.soltar(); return; }
  if (p[0] === "aros") MANO.abrir(-PINZAS_AROS * partes.pinzas_brazo_b.rotation.y);     // los dedos se separan lo mismo que los aros
  MANO.mostrar(p[0]); MANO.intensidad(0.7); MANO.colocar(p[1], p[3] ? p[3]() : MANO.orientar(camara, p[2] || 0));
}
function manoPiseta(tp, Ip) {
  MANO.abrir(0);
  const logro = (E.agua_probeta >= 49.5 && E.agua_probeta <= 50.5) || E.papel_mojado;
  if (logro && !logroAntes) MANO.destello();
  logroAntes = logro;
  if (MANO.enDemo()) return;
  if (!tp) { manoGesto(); return; }
  // quieto sobre la boca sin apretar: la mano aprieta y afloja (así se descubre el gesto)
  MANO.mostrar("apretar", posePiseta.espera > 0.7 ? 0.55 + 0.45 * Math.abs(Math.sin(performance.now() / 260)) : 0.55 + 0.45 * posePiseta.u);
  MANO.intensidad(Ip.flujo > 0 ? 0.55 + 0.45 * Math.min(1, Ip.flujo * 3) : 0.25);
  MANO.colocar(pz.pisetaCuerpo.getWorldPosition(V3()), MANO.orientar(camara));
}
function demoPiseta() {
  const de = pz.pisetaCuerpo.getWorldPosition(V3()), b = guiaActual.id === "mojar" ? tipEmbudo() : V3(LUGAR.probeta.x, 0, LUGAR.probeta.z);
  const a = V3(b.x + 0.035, de.y + 0.11, b.z);
  return { pose: "apretar", ms: 2000, cuadro: (k) => {
    MANO.pose("apretar", 0.55 + 0.45 * Math.max(0, Math.sin(Math.max(0, k - 0.55) / 0.45 * Math.PI)));
    MANO.colocar(de.clone().lerp(a, suave(Math.min(1, k / 0.55))), MANO.orientar(camara));
  } };
}
// la mano aprieta la piseta que quedó sobre la boca: dos apretones (no saca agua: solo enseña)
function demoApretar() {
  return { pose: "apretar", ms: 1600, cuadro: (k) => { MANO.pose("apretar", 0.55 + 0.45 * Math.abs(Math.sin(k * Math.PI * 2))); MANO.colocar(pz.pisetaCuerpo.getWorldPosition(V3()), MANO.orientar(camara)); } };
}
function demoDelPaso() {
  const clave = guiaActual ? guiaActual.id + ":" + guiaActual.control : "";
  if (clave === demoVisto) return;
  demoVisto = clave;
  if (gesto || REC.activo || !guiaActual) { if (guiaActual) demoVisto = ""; return; }   // con el dedo puesto, la enseña al soltar
  const d = guiaActual.control === "piseta" ? demoPiseta() : CERILLO.demos[{ sacar: "sacar", cerillo: "raspar" }[guiaActual.id] || (guiaActual.control === "cerillo" && E.cerillo === "guardado" && "sacar")]?.() || demoPieza();   // un paso de flama que pide otro cerillo también lo enseña
  if (d && MANO.encendida) { MANO.demo(d); DEMOS_HECHOS.push(guiaActual.id); }
}
// la mano va a la pieza del paso con su postura y hace el ademán una vez (no cambia nada): tomarla y moverla un poco
function demoPieza() {
  const p = posturaDe({ control: guiaActual.control, movio: true, ...DEMO_GESTO[guiaActual.control] });
  if (!p) return null;
  const de = p[1].clone(), sube = p[0] === "girar" ? 0 : 0.03;
  return { pose: p[0], ms: 1700, cuadro: (k) => MANO.colocar(de.clone().add(V3(0, sube * Math.sin(k * Math.PI), 0)), p[3] ? p[3]() : MANO.orientar(camara, (p[2] || 0) + (p[0] === "girar" ? suave(k) * Math.PI / 2 : 0))) };
}
const DEMO_GESTO = { vaso_mezcla: { inclina: "A" }, vaso_filtrado: { inclina: "B" }, probeta: { inclina: "probeta" }, frasco_sal: { inclina: "cuchara" }, frasco_arena: { inclina: "cuchara" },
  papel_pesar: { inclina: "papel" }, gas: { giro: "gas" }, aire: { giro: "aire" }, tela: { tela: true }, capsula: { pell: true } };
function tipEmbudo() { return V3(LUGAR.soporte.x, E.altura_anillo - EMBUDO_ANILLO, 0); }
// agitador de guía: de la orilla del papel (punta) hacia arriba, a la derecha; el pico del vaso se apoya en él
const DIR_GUIA = V3(0.45, 1, 0).normalize();
function puntaGuia() { const t = tipEmbudo(); return V3(t.x + 0.011, t.y + 0.095, 0.004); }
// lo que la mano lleva e inclina: k = avance de su lugar al sitio (0…1), giro = inclinación (rad), u = cuánto se inclina o aprieta (0…1)
let poseA = { k: 0, giro: 0 }, poseB = { k: 0, giro: 0 }, poseProbeta = { k: 0, giro: 0 }, poseCuchara = { k: 0, u: 0, g: 0, cual: null }, posePiseta = { k: 0, u: 0 }, posePapel = { k: 0, u: 0 }, contraluz = 0;
let arrastre = null, papelVuela = null, AUTO = null, PROB = { alto: 0.22, r: 0.013 };
const casaB = () => V3(LUGAR.soporte.x + 0.033, SOPORTE_BASE, 0);
const PICO_A = V3(-0.0449, 0.0895, 0), PICO_B = V3(0.0449, 0.0895, 0);
function sitioA(giro = 0) { const pg = puntaGuia().addScaledVector(DIR_GUIA, 0.1).add(V3(0.004, 0, 0)); return pg.sub(PICO_A.clone().applyAxisAngle(V3(0, 0, 1), giro)); }
function sitioB(giro = 0) { const cp = partes.capsula_cuerpo.getWorldPosition(V3()); return V3(cp.x - 0.012, cp.y + 0.05, cp.z).sub(PICO_B.clone().applyAxisAngle(V3(0, 0, 1), -giro)); }
// la probeta sube junto al vaso de la mezcla y, al inclinarse, su boca queda sobre él
function sitioProbeta(giro = 0) {
  const c = poseProbeta.destino === "tarja" ? LUGAR.tarja : LUGAR.vasoA, base0 = V3(c.x + 0.075, 0.1, c.z), labio = V3(-PROB.r, PROB.alto, 0);
  const de = base0.clone().add(labio), a = V3(c.x + 0.012, 0.108, c.z);
  const meta = de.lerp(a, suave(limitar(giro / GIRO_PROBETA[0], 0, 1)));
  return meta.sub(labio.applyAxisAngle(V3(0, 0, 1), giro));
}
const bocaProbeta = () => V3(LUGAR.probeta.x, PROB.alto, LUGAR.probeta.z);
function sitioPiseta() { const b = E.papel_en_embudo ? tipEmbudo().add(V3(-0.01, 0.14, 0)) : bocaProbeta(); return V3(b.x - pz.boquilla.x, b.y + 0.012 - pz.boquilla.y, b.z); }
function sitioCuchara() { const c = centroPlatillo(); return V3(c.x, c.y + 0.026, c.z + 0.004); }
const POSES = () => ({ A: poseA, B: poseB, probeta: poseProbeta, cuchara: poseCuchara, piseta: posePiseta, papel: posePapel });
// el papel de pesar: del platillo a la boca del vaso de la mezcla (ahí se ladea)
const sitioPapel = () => V3(LUGAR.vasoA.x + 0.02, 0.11, LUGAR.vasoA.z);
function colocarTodo(dt = 0) {
  // balanza: brazo, platillo y pesas
  const a = THREE.MathUtils.degToRad(E.ang);
  partes.balanza_brazo.rotation.z = a;
  partes.balanza_soporte_platillo.position.y = BASE.balanza_soporte_platillo.p.y - BRAZO_PLATILLO * Math.sin(a);
  for (const p of Object.values(PESAS)) {
    const n = partes[p.nodo], g = E[p.v];
    n.position.x = X0 + LARGO * (g / p.max);
    const fr = (g / p.paso) % 1, fuera = p.muesca && Math.min(fr, 1 - fr) > 1e-6;
    n.position.y = BASE[p.nodo].p.y + (fuera ? 0.0013 : 0);
  }
  raices.balanza.updateMatrixWorld(true);
  const c = centroPlatillo();
  pz.papel_pesar.visible = E.en_platillo === "papel_sal" || E.en_platillo === "papel_arena";
  pz.papel_pesar.position.set(c.x, c.y + 0.0004, c.z); pz.papel_pesar.rotation.z = 0;
  if (posePapel.k > 0) { const kk = suave(posePapel.k); pz.papel_pesar.position.lerp(sitioPapel(), kk).y += Math.sin(kk * Math.PI) * 0.03; pz.papel_pesar.rotation.z = posePapel.u * 1.3; }
  const k = Math.cbrt(Math.max(0, E.papel_g) / 10);
  pz.monton.visible = E.papel_g > 0.01; pz.monton.scale.setScalar(Math.max(0.05, k));
  pz.monton.material = E.en_platillo === "papel_arena" ? pz.matArena : pz.matSal;
  // soporte: anillo, embudo y papel
  partes.soporte_anillo.position.y = E.altura_anillo;
  const t = tipEmbudo();
  raices.embudo.position.copy(t);
  partes.embudo_papel.visible = E.papel_en_embudo && E.papel_filtro === "embudo" && !papelVuela && arrastre?.control !== "papel_filtro";
  // papel filtro en la mesa (plano, doblado, cono), volando o en el bote / la tarja
  pz.formasPapel.forEach((m, i) => { m.visible = i === Math.min(3, E.dobleces); });
  pz.papel_filtro.visible = !E.papel_en_embudo || E.papel_filtro !== "embudo" || !!papelVuela || arrastre?.control === "papel_filtro";
  if (E.papel_filtro === "mesa" && !E.papel_en_embudo && arrastre?.control !== "papel_filtro") pz.papel_filtro.position.copy(LUGAR.papel_filtro);
  if (E.papel_filtro === "bote") pz.papel_filtro.position.set(LUGAR.bote.x, 0.012, LUGAR.bote.z);
  if (E.papel_filtro === "tarja") pz.papel_filtro.position.set(LUGAR.tarja.x, 0.004, LUGAR.tarja.z);
  pz.arenaPapel.visible = (cP?.solidos.arena || 0) > 0.05 && E.papel_filtro !== "mesa";
  pz.aguaTarja.visible = E.tarja_tapada;
  // residuo en el papel del embudo
  const ar = cP?.solidos.arena || 0;
  solidoVisible(partes.embudo_residuo, E.papel_en_embudo && E.papel_filtro === "embudo" ? Math.cbrt(ar / 10) : 0, "uniforme");
  // vaso de la mezcla: en su lugar o vertiendo (gira alrededor de su pico, apoyado en el agitador de guía)
  const casaA = LUGAR.vasoA;
  if (poseA.k > 0) {
    const q = new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), poseA.giro), kk = suave(poseA.k);
    raices.vasoA.position.lerpVectors(casaA, sitioA(poseA.giro), kk); raices.vasoA.position.y += Math.sin(kk * Math.PI) * 0.02;
    raices.vasoA.quaternion.slerpQuaternions(new THREE.Quaternion(), q, kk);
  } else { raices.vasoA.position.copy(casaA); raices.vasoA.quaternion.identity(); }
  // vaso del filtrado: bajo el embudo o vertiendo en la cápsula
  const qB0 = new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), Math.PI);
  if (poseB.k > 0) {
    const q = new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), -poseB.giro);
    const kk = suave(poseB.k), arco = Math.sin(kk * Math.PI) * 0.09;
    raices.vasoB.position.lerpVectors(casaB(), sitioB(poseB.giro), kk); raices.vasoB.position.y += arco;
    raices.vasoB.quaternion.slerpQuaternions(qB0, q, kk);
  } else { raices.vasoB.position.copy(casaB()).add(V3(0.05 * contraluz, 0.16 * contraluz, 0.06 * contraluz)); raices.vasoB.quaternion.copy(qB0); }
  // probeta: en su lugar, o junto al vaso de la mezcla e inclinada sobre él
  if (poseProbeta.k > 0) {
    const kk = suave(poseProbeta.k);
    raices.probeta.position.lerpVectors(LUGAR.probeta, sitioProbeta(poseProbeta.giro), kk); raices.probeta.position.y += Math.sin(kk * Math.PI) * 0.03;
    raices.probeta.quaternion.setFromAxisAngle(V3(0, 0, 1), poseProbeta.giro);
  } else { raices.probeta.position.copy(LUGAR.probeta); raices.probeta.quaternion.identity(); }
  // la cuchara: del frasco al papel del platillo; girarla sobre su mango la vacía
  const cu = pz.cuchara;
  cu.visible = poseCuchara.k > 0 && !!poseCuchara.cual;
  if (cu.visible) {
    const de = pz[`frasco_${poseCuchara.cual}`].position, a = sitioCuchara(), kk = suave(poseCuchara.k);
    cu.position.set(de.x + (a.x - de.x) * kk, 0.095 + (a.y - 0.095) * kk + Math.sin(kk * Math.PI) * 0.03, de.z + (a.z - de.z) * kk);
    cu.rotation.set(poseCuchara.u * 1.5, -0.55, 0);
    const fr = Math.cbrt(Math.max(0, poseCuchara.g) / CUCHARADA_G);
    pz.cucharada.visible = poseCuchara.g > 0.02; pz.cucharada.scale.set(fr, 0.5 * fr, fr);
    pz.cucharada.material = poseCuchara.cual === "arena" ? pz.matArena : pz.matSal;
  }
  const cae = cu.visible && (E.echando === "sal" || E.echando === "arena"), tg = performance.now() / 260;
  pz.granos.forEach((b, i) => {
    b.visible = cae; if (!cae) return;
    const k2 = (tg + i / pz.granos.length) % 1;
    b.material = pz.cucharada.material;
    b.position.set(cu.position.x + Math.sin(i * 2.4) * 0.003, cu.position.y - 0.004 - k2 * (cu.position.y - c.y - 0.004), cu.position.z + 0.006 + Math.cos(i * 1.9) * 0.003);
  });
  // la piseta: en su lugar o con la punta sobre la boca de la probeta; apretada se aplasta
  if (posePiseta.k > 0) {
    const kk = suave(posePiseta.k);
    pz.piseta.position.lerpVectors(LUGAR.piseta, sitioPiseta(), kk); pz.piseta.position.y += Math.sin(kk * Math.PI) * 0.02;
  } else pz.piseta.position.copy(LUGAR.piseta);
  pz.pisetaCuerpo.scale.set(1, 1, 1 - 0.28 * posePiseta.u);
  // agitador: dentro del vaso (inclinado) o de guía
  const ag = raices.agitador;
  if (arrastre?.control === "agitador") { ag.position.copy(arrastre.punto); ag.quaternion.setFromUnitVectors(V3(0, 1, 0), DIR_GUIA); }
  else if (E.agitador === "guia" && E.papel_en_embudo) {
    const p = puntaGuia(); ag.position.copy(p); ag.quaternion.setFromUnitVectors(V3(0, 1, 0), DIR_GUIA);
  } else {
    raices.vasoA.updateMatrixWorld(true);
    const giroA = performance.now() / 160, r = E.revolviendo ? 0.012 : 0.008;
    const base = V3(Math.cos(E.revolviendo ? giroA : 0.6) * r - 0.004, 0.004, Math.sin(E.revolviendo ? giroA : 0.6) * r).applyMatrix4(raices.vasoA.matrixWorld);
    ag.position.copy(base); ag.quaternion.setFromUnitVectors(V3(0, 1, 0), V3(0.3, 1, -0.12).normalize()).premultiply(raices.vasoA.quaternion);
  }
  // cápsula: azulejo, platillo, tripié, en las pinzas o rota (llegan en la segunda etapa: prepararFuego)
  const cap = raices.capsula;
  if (!cap) { LPR.volumen = E.agua_probeta; for (const L of [LA, LB, LP, LPR]) L?.actualizar(); return; }
  cap.visible = E.capsula !== "rota"; pz.rota.visible = E.capsula === "rota";
  if (E.capsula === "azulejo") cap.position.set(LUGAR.azulejo.x, 0.006, LUGAR.azulejo.z);
  else if (E.capsula === "platillo") cap.position.set(c.x, c.y + 0.0005, c.z);
  else if (E.capsula === "tripie") cap.position.set(LUGAR.tripie.x, TELA_Y, LUGAR.tripie.z);
  else if (E.capsula === "ladeada") { cap.position.set(LUGAR.tripie.x + 0.01, 0.2, LUGAR.tripie.z); }
  cap.rotation.z = E.capsula === "ladeada" ? 0.45 : 0;
  if ((E.capsula === "pinzas" || arrastre?.control === "capsula") && arrastre?.punto) cap.position.copy(arrastre.punto);
  // la tela: en la mesa o sobre el tripié
  const tela = partes.tripie_tela;
  if (E.tela === "tripie") { tela.position.copy(BASE.tripie_tela.p); if (E.capsula === "tripie") tela.position.y -= 0.0015; }   // con la cápsula, la malla se hunde un poco
  else if (arrastre?.control === "tela") tela.position.copy(arrastre.punto).sub(LUGAR.tripie);
  else tela.position.set(LUGAR.tela.x - LUGAR.tripie.x, 0.0011, LUGAR.tela.z - LUGAR.tripie.z);
  // pinzas: en la mesa, siguiendo al dedo o tomando la cápsula del borde
  const pin = raices.pinzas;
  if (E.pinzas === "en_capsula" || E.pinzas === "junto") {
    // junto: abiertas, con las puntas en el borde; en_capsula: cerradas sobre él (flojas, a medio cerrar)
    abrirPinzas(E.pinzas === "junto" ? 0.14 : TOMA.abre + (E.agarre_flojo ? 0.05 : 0));
    pin.quaternion.copy(TOMA.q); pin.position.copy(sitioPinzas());
  } else if (arrastre?.control === "pinzas" && arrastre.punto) {
    // al acercarse a la cápsula se van parando y abriendo: así llegan a su lugar sin brincar
    const p = arrastre.punto, k = suave(limitar(1 - (Math.hypot(p.x - cap.position.x, p.z - cap.position.z) - 0.06) / 0.1, 0, 1));
    pin.rotation.set(0, Math.PI, 0); pin.quaternion.slerp(TOMA.q, k);
    pin.position.copy(p).sub(arrastre.toma).lerp(sitioPinzas(), k); abrirPinzas(0.14 * k);
  }
  else { pin.position.copy(LUGAR.pinzas); pin.rotation.set(0, Math.PI, 0); abrirPinzas(0); }
  // contenidos
  const suelta = E.sal_suelta_g;
  solidoVisible(partes.vasoA_sal, suelta > 0.02 ? Math.cbrt(suelta / 10) : 0, "uniforme");
  solidoVisible(partes.vasoA_arena, cA ? cA.sedimento() / 10 : 0, "y");
  const turbioB = cB ? (cB.solidos.arena || 0) : 0;
  solidoVisible(partes.vasoB_arena, turbioB > 0.02 && contraluz > 0.6 ? Math.min(1, turbioB / 3) : 0, "y");
  const costra = cC ? cC.costra() : 0;
  solidoVisible(partes.capsula_sal, costra > 0.05 && (cC.volumen < 8) ? Math.cbrt(costra / 10) : 0, "uniforme");
  for (const d of vestidas()) for (const s of d.costra) { if ((cC?.solidos.arena || 0) > 0.05) s.u.value.set("#B9915A"); else s.u.value.copy(s.limpia); }
  LPR.volumen = E.agua_probeta;
  for (const L of [LA, LB, LP, LC, LPR]) L?.actualizar();
}

// ---------------------------------------------------------------- avisos y errores
let tAviso = 0;
function aviso(t, ms = AVISO_MS) { $("aviso-texto").textContent = t; $("aviso").hidden = false; clearTimeout(tAviso); tAviso = setTimeout(limpiarAvisos, ms); cambio(); }
function limpiarAvisos() { $("aviso").hidden = true; cambio(); }
const YA_AVISA = new Set(["gas_antes", "fuga", "tocar_caliente"]);   // quemador.js ya los avisa
function alEntrarError(e) {
  if (!YA_AVISA.has(e.id)) aviso(e.consecuencia, 7500);
  if (e.id === "con_la_mano" || e.id === "agarre_flojo") { $("escena").classList.add("rota"); setTimeout(() => $("escena").classList.remove("rota"), 1300); }
  SON.suena("error.avisa", { fuerza: 0.4 }); vibrar(30);
  if (PORQUE_ERROR.has(e.id)) PQ.ocurrio("error", e.id);
}
// «¿Por qué?» (kit/por-que.js), solo cuando lo que cuenta ya pasó. Fuera quedan los textos de E que aquí todavía no son ciertos
// (docs/carriles/C.md, pedido 14): «no_disolvio», y al terminar «guia», «verter», «hervir» y «bajar»
const PORQUE_ERROR = new Set(["salpicar", "rebasar_el_papel", "flama_alta_al_final"]), PORQUE_PASO = new Set(["agitar", "clasificar", "mojar", "calcular", "explicar"]);
/** @type {any} */ let PQ = null, C = null, T = null, hallar = null, pasoAntes = 0;
const PASOS_MIRAR = new Set(["clasificar", "revisar"]);      // hay que ver el contenido del vaso: el resalte rojo lo teñía; se queda la flecha
function porquePaso(s) {
  const n = GUIAME.G.activa ? GUIAME.G.paso : 0;
  // al empezar otra etapa se quita la pregunta de la anterior: «¿Por qué mojar el papel?» seguía ahí al evaporar y al pesar
  if (n > pasoAntes && L.datos.etapas.some((/** @type {any} */ e) => L.guiame.slice(pasoAntes + 1, n + 1).some((p) => p.id === e.desde)) && !PQ.estado().abierto) PQ.limpiar();
  for (const p of L.guiame.slice(pasoAntes, n)) if (PORQUE_PASO.has(p.id) && !(p.id === "calcular" && s.recuperacion >= 100)) PQ.ocurrio("paso", p.id);
  pasoAntes = n;
}
// ---------------------------------------------------------------- Tlamatini (misterio y predicciones) y Amatl (cuaderno)
function prepararMotores() {
  PQ = crearPorQue({ pieza: "separacion", estado });      // con el estado sale el texto de lo que de verdad pasó (cuánta sal recuperó)
  C = crearCuaderno({ datos: L.datos, boton: $("resumen-cuaderno"), aviso: (t) => { if ($("aviso").hidden && $("pasos").hidden) aviso(t, 3000); } });   // no tapa un aviso de la práctica ni el paso del Guíame
  hallar = crearHallazgos({ C, lienzo: renderer.domElement, alt: "La mesa de separación en ese momento", reglas: REGLAS_HALLAZGO });
  T = crearTlamatini(L.datos.tlamatini, { derivar: L.derivar, recordar: "separacion", cambio: () => { tocoAlgo(); },
    alGuardar: (r) => C.guardar({ tipo: "medicion", titulo: r.pregunta, datos: [["Predijiste", r.predijiste], ["Pasó", r.paso ?? "no se alcanzó a ver"]] }) });
  L.guiame = T.conPasos(L.guiame);
}
const REGLAS_HALLAZGO = {                        // id de la colección (separacion.json) → cuándo se encontró y qué se anota
  heterogenea: [(s) => s.agua_mL > 0 && s.sal_inicial_g > 0 && s.arena_inicial_g > 0 && s.sal_suelta_g <= 0.05], filtrado: [(s) => s.filtrado_ok && !s.filtrado_turbio],
  sal: [(s) => s.masa_final > 0 && s.recuperacion <= 100, (s) => [["Sal recuperada", `${s.sal_recuperada.toFixed(1)} g`]]] };

// tocar la cápsula con la mano: desde CALOR.quema quema (true); desde CALOR.aviso solo avisa
function capsulaQuema() { const c = cC?.temperatura ?? 20; if (c >= CALOR.aviso && c < CALOR.quema) aviso(TIBIO, 3200); return c >= CALOR.quema; }
function romperCapsula(por) {
  pulso(por);
  if (por === "e_mano") manoRoja(centroCapsula());   // la tocó caliente: la mano roja la suelta
  E.capsula = "rota"; E.pinzas = "mesa"; arrastre = null;
  pz.rota.position.set(raices.capsula.position.x, 0, raices.capsula.position.z);
  MESA?.tirar("C");
  SON.suena("capsula.rompe"); cambio();
}

// ---------------------------------------------------------------- acciones (con el dedo o con «Controles alternativos»)
// M5: en los pasos de esperar no hay nada que tocar; la flecha sobre la cápsula caliente invitaba a quemarse
const PASOS_ESPERA = new Set(["esperar", "hervir", "secar", "enfriar"]);
function sinNada() { return !E.conocer && !REC.activo && E.capsula !== "rota"; }
// cuánto avanza el control con el dedo es de Maitl (tacto.json): se detiene en su tope, se pega en cada muesca y avisa una vez
const vibraControl = limitarVibracion(vibrar), valorDe = (c) => (c === "anillo" ? E.altura_anillo : E[PESAS[c].v]);
const CT = crearControles(leerTacto(tacto).controles, {
  alCambiar(c, v) { if (c === "anillo") E.altura_anillo = v; else { E[PESAS[c].v] = +v.toFixed(2); E.fiel_quieto = false; } tocoAlgo(); },
  alMuesca() { SON.suena("pesa.encaja"); vibraControl(VIBRA.muesca); },
  alTope() { vibraControl(VIBRA.tope); },
});
const alDia = (c) => CT.poner(c, valorDe(c), { motivo: "reinicio" });      // los botones, la guía y el reinicio también mueven el valor
function moverPesa(c, v, soltar = false) {
  const p = PESAS[c];
  let x = limitar(v, 0, p.max);
  if (soltar) x = p.muesca ? Math.round(x / p.paso) * p.paso : Math.round(x / p.paso) * p.paso;
  x = +x.toFixed(2);
  if (x !== E[p.v]) { if (soltar && p.muesca) SON.suena("pesa.encaja"); E[p.v] = x; E.fiel_quieto = false; tocoAlgo(); }
}
function empezarEchar(cual) {
  const papel = `papel_${cual}`;
  if (E.en_platillo === "la_capsula") { aviso("Primero quita la cápsula del platillo."); return false; }
  if (E.en_platillo !== "nada" && E.en_platillo !== papel) { aviso("Primero vacía en el vaso lo que ya pesaste."); return false; }
  if (cual === "sal" && E.sal_inicial_g > 0 || cual === "arena" && E.arena_inicial_g > 0) { aviso(`La ${cual} ya está en el vaso.`); return false; }
  if (E.en_platillo === "nada") { E.en_platillo = papel; E.papel_g = 0; }
  tocoAlgo(); return true;
}
// 18:25: lo que sobra en el papel se regresa al frasco con la cuchara (vacía, recoge un poco y vuelve al frasco); un
// toque solo dice cómo
function tocarPapelPesar() {
  if (E.en_platillo !== "papel_sal" && E.en_platillo !== "papel_arena") return;
  const cual = E.en_platillo === "papel_sal" ? "sal" : "arena";
  if (E.papel_g > 10.1) { aviso(`Te pasaste: arrastra la cuchara del frasco de la ${cual} al papel, ládeala para recoger un poco y suéltala: regresa al frasco.`, 3600); return; }
  if (E.papel_g < 9.9) { aviso(`Todavía no llega a 10 g: el fiel sigue abajo. Trae otra cucharada de ${cual}.`, 3200); return; }
  vaciarPapel();
}
function vaciarPapel() {             // al vaso de la mezcla (con el dedo: ladeado sobre la boca; con el botón: vuela y se vacía)
  const cual = E.en_platillo === "papel_sal" ? "sal" : "arena", g = +E.papel_g.toFixed(2);
  papelVuela = { t0: performance.now(), cual, g };
  E[`${cual}_inicial_g`] = g; MESA.echar({ [cual]: g });
  sesion?.anotar("pesadas", { que: cual, g });
  E.en_platillo = "nada"; E.papel_g = 0; E.fiel_quieto = false; SON.suena("papel.vacia", { fuerza: 0.8 }); tocoAlgo();
}
// 18:25 (Gato: «te pasaste: toca…» no es un gesto): el agua de más se tira como en el laboratorio, llevando la probeta a la
// tarja e inclinándola poco a poco. Un toque solo dice cómo.
const SOBRA_AGUA = () => E.agua_mL === 0 && E.agua_probeta > 50.5;
function tocarProbeta() {
  if (poseProbeta.k > 0) return;
  if (E.agua_mL > 0 && E.agua_probeta < 0.5) { aviso("El agua ya está en el vaso."); return; }
  if (SOBRA_AGUA()) { aviso("Te pasaste de 50 mL: arrastra la probeta a la tarja y ládeala poco a poco para tirar lo de más.", 3600); return; }
  if (puedeProbeta()) aviso("Arrastra la probeta hasta el vaso de la mezcla y, ahí, desliza el dedo de lado para inclinarla.", 3600);
}
function puedeProbeta() {
  if (E.agua_probeta < 0.5) { aviso(E.agua_mL > 0 ? "El agua ya está en el vaso." : "La probeta está vacía: llénala con la piseta."); return false; }
  if (E.agua_mL === 0 && E.agua_probeta < 49.5) { aviso("Todavía no llega a 50 mL: llénala con la piseta."); return false; }
  poseProbeta.destino = SOBRA_AGUA() ? "tarja" : "vaso";   // con agua de más, a la tarja
  return true;
}
function tocarAgitador() {
  if (E.agitador === "guia") { E.agitador = "vaso"; tocoAlgo(); return; }
  if (!E.papel_en_embudo) { aviso("Primero arma el filtro: papel doblado, en el embudo y mojado."); return; }
  if (cA.volumen < 1) { aviso("El vaso ya está vacío."); return; }
  E.agitador = "guia"; SON.suena("agitador.guia", { fuerza: 0.5 }); tocoAlgo();
}
function tocarPapelFiltro() {
  if (E.papel_en_embudo) return;
  if (E.dobleces < 3) { E.dobleces++; SON.suena("papel.dobla", { fuerza: 0.6 + E.dobleces * 0.1 }); vibrar(8); tocoAlgo(); return; }
  aviso("Ya está en cono: toca el embudo para asentarlo.", 2600);
}
function tocarEmbudo() {
  if (E.papel_en_embudo) return;
  if (E.dobleces < 3) { aviso("Primero dobla el papel filtro en cuatro y ábrelo en cono."); return; }
  E.papel_en_embudo = true; E.papel_filtro = "embudo"; SON.suena("papel.embudo", { fuerza: 0.6 }); tocoAlgo();
}
function tocarPiseta() {
  if (!E.papel_en_embudo) { aviso("Arrastra la piseta hasta la probeta y, ahí, desliza el dedo hacia abajo para apretarla.", 3600); return; }
  if (!E.papel_mojado) { E.papel_mojado = true; cP.agregar("agua", 2); SON.suena("papel.moja", { fuerza: 0.6 }); tocoAlgo(); return; }
  cP.agregar("agua", 5); SON.suena("papel.moja", { fuerza: 0.5 }); aviso("Enjuagaste el papel con 5 mL de agua: también baja al vaso de abajo.", 2600); tocoAlgo();
}
function empezarPiseta() {
  if (E.papel_en_embudo) { tocoAlgo(); return true; }      // a mojar el papel (o a enjuagarlo)
  if (E.agua_mL > 0) { aviso("El agua ya está en el vaso de la mezcla."); return false; }
  tocoAlgo(); return true;
}
function empezarVerterA() {
  if (cA.volumen < 0.5) { aviso("El vaso de la mezcla ya está vacío."); return false; }
  if (!E.papel_en_embudo) { aviso("Primero arma el filtro: el papel en cono, en el embudo."); return false; }
  tocoAlgo(); return true;
}
function empezarVerterB() {
  if (cB.volumen < 0.5) { aviso("Todavía no hay filtrado en el vaso de abajo."); return false; }
  if (E.capsula !== "tripie") { aviso("Primero pon la cápsula sobre la tela del tripié."); return false; }
  tocoAlgo(); return true;
}
function tocarTela() {
  if (E.tela === "tripie") return;
  if (E.capsula === "tripie" || E.capsula === "ladeada") { aviso("Quita primero la cápsula."); return; }
  E.tela = "tripie"; SON.suena("tela.pone"); tocoAlgo();
}
function tocarCapsula() {
  if (E.capsula === "rota" || E.pinzas === "en_capsula") return;
  if (E.pinzas === "junto") { aviso(RATON ? "Las pinzas ya están en el borde: apriétalas con «Tomar con las pinzas», en «Controles alternativos»." : "Las pinzas ya están en el borde: pon dos dedos sobre la cápsula y ciérralos para apretarlas.", 3600); return; }
  if (capsulaQuema()) { romperCapsula("e_mano"); return; }
  if (E.capsula === "azulejo" || E.capsula === "mesa") {
    if (E.en_platillo !== "nada") { aviso("El platillo está ocupado: vacía primero el papel."); return; }
    E.capsula = "platillo"; E.en_platillo = "la_capsula"; E.fiel_quieto = false; SON.suena("capsula.asienta"); tocoAlgo(); return;
  }
  if (E.capsula === "platillo") {
    E.en_platillo = "nada"; E.fiel_quieto = false;
    if (E.tela !== "tripie") { ladearCapsula(); tocoAlgo(); return; }
    E.capsula = "tripie"; SON.suena("capsula.asienta"); tocoAlgo(); return;
  }
  if (E.capsula === "tripie" && (cC?.temperatura ?? 20) < CALOR.aviso) aviso("Para moverla de la tela, tómala con las pinzas.", 2600);
}
function ladearCapsula() {
  pulso("e_sin_tela"); E.capsula = "ladeada";
  setTimeout(() => { if (E.capsula === "ladeada") { E.capsula = "azulejo"; MESA.tirar("C"); cambio(); } }, 1600);
}
// ---- 14 dic (lista de realismo): lo que en la vida real se toma y se lleva, aquí se arrastra hasta su sitio; un toque solo
// avisa cómo. Los «Controles alternativos» siguen llamando a las acciones de arriba (tocarPapelFiltro, tocarEmbudo, …).
const planoF = new THREE.Plane();
function puntoFrente(ev, p) { rayo(ev); planoF.setFromNormalAndCoplanarPoint(camara.getWorldDirection(V3()).negate(), p); return rc.ray.intersectPlane(planoF, pArr) ? pArr.clone() : null; }
const bocaEmbudo = () => tipEmbudo().add(V3(0, 0.11, 0));
const centroTela = () => V3(LUGAR.tripie.x, TELA_Y, LUGAR.tripie.z);
// doblar: un deslizamiento de orilla a orilla es un doblez (mitad, cuarto); el cono se abre con dos dedos que se separan
function abrirCono(g) {
  const d = Math.hypot(g.dedo2.x - g.px, g.dedo2.y - g.py);
  if (E.dobleces === 2 && !g.abierto && d - g.d0 > 35) { g.abierto = true; tocarPapelFiltro(); }
}
function soltarDoblar(g, ev) {
  if (g.abierto || E.dobleces >= 3) return;
  if (E.dobleces === 2) { aviso(ABRE_CONO, 3200); return; }
  if (Math.hypot(ev.clientX - g.x0, ev.clientY - g.y0) >= 45) tocarPapelFiltro(); else aviso("Desliza el dedo de una orilla del papel a la otra para doblarlo.", 3200);
}
// la cápsula con la mano (fría): del azulejo al platillo, del platillo a la tela o al azulejo
function soltarCapsulaMano(ev) {
  arrastre = null;
  const de = E.capsula, dejaPlatillo = () => { if (de === "platillo") { E.en_platillo = "nada"; E.fiel_quieto = false; } };
  if (de !== "platillo" && cercaDe(ev, centroPlatillo(), 70)) {
    if (E.en_platillo !== "nada") { aviso("El platillo está ocupado: vacía primero el papel."); return; }
    E.capsula = "platillo"; E.en_platillo = "la_capsula"; E.fiel_quieto = false; SON.suena("capsula.asienta"); return;
  }
  if (cercaDe(ev, centroTela(), 60)) { dejaPlatillo(); if (E.tela !== "tripie") { ladearCapsula(); return; } E.capsula = "tripie"; SON.suena("capsula.asienta"); return; }
  if (de !== "azulejo" && cercaDe(ev, V3(LUGAR.azulejo.x, 0.01, LUGAR.azulejo.z), 70)) { dejaPlatillo(); E.capsula = "azulejo"; SON.suena("capsula.asienta"); return; }
  aviso(de === "platillo" ? "Llévala hasta el centro de la tela, sobre el tripié." : "Llévala hasta el centro del platillo.", 2600);
}
// revisar a contraluz: levantar el vaso del filtrado (arrastrarlo hacia arriba); la nube solo se ve ahí
function verContraluz(g, ev) {
  contraluz = limitar((g.y0 - ev.clientY) / 120, 0, 1);
  if (contraluz > 0.6 && !g.visto) {
    g.visto = true; vibrar(8);
    aviso(E.filtrado_turbio || (cB.solidos.arena || 0) > 0.02 ? "A contraluz se ve una nube: el filtrado está turbio." : "A contraluz se ve limpio, sin nube: está transparente.", 3200);
  }
}
function refiltrar() {
  if (!E.filtrado_turbio) { aviso("Está transparente: no hace falta volver a filtrar.", 2400); return; }
  // papel nuevo: la arena que pasó se queda en él; un poco de sal se va con el papel mojado
  MESA.perderSal("B", 0.3); MESA.colar("B", "P", "arena", cB.solidos.arena || 0);
  E.filtrado_turbio = false; E.rebaso = false; E.papel_roto = false;
  aviso("Volviste a filtrar con papel nuevo: el filtrado ya está transparente (se perdió un poco de sal en el papel mojado).", 4200); tocoAlgo();
}

// ---------------------------------------------------------------- respuestas de Guíame
function responder(variable, v) {
  const s = estado();
  if (variable === "mezcla") { if (v === "Heterogénea") { E.mezcla_ok = true; tocoAlgo(); return true; } return "Fíjate en la arena del fondo: ¿se distinguen las partes a simple vista?"; }
  if (variable === "filtrado") {
    const bien = s.filtrado_turbio ? "Turbio" : "Transparente";
    if (v !== bien) return "Míralo otra vez contra la luz.";
    E.filtrado_ok = true; tocoAlgo(); return true;
  }
  if (variable === "masa_vacia" || variable === "masa_final") {
    const n = +v;
    if (!(n > 0)) return "Escribe un número.";
    if (!s.en_cero) return "El fiel no está en la raya: todavía no es la masa.";
    if (Math.abs(n - s.lectura) > 0.1) return "Revisa la suma: lo que marca cada pesa, en la tarjeta de los brazos.";
    E[variable] = n; sesion?.anotar("masas", { cual: variable, g: n }); tocoAlgo(); return true;
  }
  if (variable === "recuperacion_resp") {
    const n = +v, bien = s.recuperacion;
    if (!(n > 0)) return "Escribe un número.";
    if (Math.abs(n - bien) > 1.5) return `Revisa: (${s.masa_final.toFixed(1)} − ${s.masa_vacia.toFixed(1)}) ÷ ${s.sal_inicial_g.toFixed(1)} × 100.`;
    E.recuperacion_resp = n; sesion?.anotar("recuperacion", { porciento: +bien.toFixed(1), turbio: E.filtrado_turbio }); tocoAlgo();
    if (bien > 100) aviso("Pasa de 100 %: la «sal» trae arena (el filtrado estaba turbio). Ese resultado no vale.", 6000);
    return true;
  }
  if (variable === "explicacion") { if (String(v).startsWith("La sal está disuelta")) { E.explico = true; tocoAlgo(); return true; } return "Piensa en el tamaño: ¿qué cabe por los poros del papel?"; }
  return false;
}

// ---------------------------------------------------------------- Guíame, prueba y evidencia (kit)
let L = null, GUIAME = null, RES = null, PRUEBA = null, sesion = null, ERRORES = null, guiaActual = null, tListo = 0, GUIAS_LISTAS = 0;
function empezarDe(arr) {
  const { nota, mezcla_lista, ...a } = arr || {};
  Object.assign(E, { ...MECHERO0, ...INICIAL, conocer: E.conocer }, a);
  for (const k of Object.keys(pulsos)) clearTimeout(pulsos[k]);
  nuevosContenidos();
  poseA = { k: 0, giro: 0 }; poseB = { k: 0, giro: 0 }; poseProbeta = { k: 0, giro: 0 }; poseCuchara = { k: 0, u: 0, g: 0, cual: null }; posePiseta = { k: 0, u: 0 }; posePapel = { k: 0, u: 0 }; contraluz = 0;
  arrastre = null; papelVuela = null; tQuieto = 0; AUTO = null; soltarGestos();
  tBrinco = 0; tAgita = 0; tPesarCaliente = false; hirvio = false; E.brinco = false;   // M2: lo caliente de la corrida anterior no sigue vivo
  if (a.sal_suelta_g) MESA.echar({ sal: a.sal_suelta_g });
  if (mezcla_lista) {                                // reto: la mezcla ya está hecha y disuelta
    Object.assign(E, { sal_inicial_g: 10, arena_inicial_g: 10, agua_mL: 50, mezcla_ok: true });
    cA.agregar("agua_con_sal", 50, { gramos: { sal: 10 } }); MESA.echar({ arena: 10 });
  }
  pz.charco.visible = false;
  CERILLO?.reiniciar(); MQ?.reiniciar(E); sincronizarMechero();
  ERRORES?.reiniciar(); PQ?.limpiar();
}
function sincronizarMechero() { if (MQ) for (const k of Object.keys(MECHERO0)) E[k] = MQ.Q[k]; }
function prepararKit() {
  const contados = L.errores.filter((e) => e.f && e.cuenta).map((e) => e.id);
  sesion = crearSesion("separacion-sesion-v1", contados);
  ERRORES = vigilarErrores(L.errores, { sesion, alEntrar: alEntrarError });
  prepararMotores();
  let verEtapa = null;
  const pasos = conGas(L.guiame.map((p) => ({ ...p, acciones: p.id === "revisar" ? [["Filtrar otra vez", refiltrar]] : p.acciones,
    // con agua de más el texto pide la probeta: la flecha también (seguía en la piseta, 24 dic)
    control: p.id === "agua" ? () => ((SOBRA_AGUA() || E.probeta === "en_tarja") && !E.echando ? "probeta" : "piseta") : p.control })));
  GUIAME = crearGuiame({
    pasos, sesion, responder: (variable, v) => responder(variable, v),
    listo: "Separaste la mezcla como en el laboratorio: la arena se quedó en el papel (no se disuelve) y la sal, en la cápsula (no se evapora).",
    alListo: () => { if (!tListo) { GUIAS_LISTAS++; tListo = setTimeout(() => { tListo = 0; if (GUIAME.G.paso >= L.guiame.length) abrirGuia(false); }, AVISO_MS); } },
    alCambiarPaso: (paso) => verEtapa(paso),
  });
  GUIAME.llenarLista();
  verEtapa = prepararEtapas(pasos);
  RES = crearResaltado({ partes, parteDe, parteEn, camara, lienzo: renderer.domElement, escena: $("escena"), zonaLibre,
    titulo: () => fichaActual?.f[0] || "", activo: () => true, cambio, grosor: 0.0009 });
  const retos = L.retos.map((r) => retoDeDatos(r, {
    empezar: () => { if (GUIAME.G.activa) abrirGuia(false); },
    alEmpezar: (x) => { aviso(`¡Reto! ${x.datos.texto}`); irA("filtro"); cambio(); },
    bien: () => "¡Logrado! Así se filtra.",
    fueraDeTiempo: "Se acabó el tiempo. Recuerda: papel en cono y mojado, tallo tocando la pared, agitador de guía y sin pasar del borde.",
  }));
  PRUEBA = crearPrueba({
    preguntas: L.preguntas, retos, sesion, abrirResumen, vibrar, barajar: true, aplicar: (a) => empezarDe(a),
    perfecto: "¡Perfecto! Ahora demuéstralo en la mesa.", repaso: "Repasa con «Conocer las partes» o sigue con el reto.",
  });
}
// 24 dic (Gato): 49 números juntos no se leían. Se ven las etapas y solo los pasos de una: la del paso de ahora, o la que el
// alumno toca para mirarla; al avanzar regresa a la suya. Los pasos y su número no cambian
function prepararEtapas(pasos) {
  const E4 = L.datos.etapas, lista = $("pasos-lista"), lis = /** @type {HTMLElement[]} */ ([...lista.children]);
  const desde = E4.map((e) => pasos.findIndex((p) => p.id === e.desde)), de = (k) => desde.filter((d) => k >= d).length - 1;
  let ultimo = -1;
  const ver = (n) => {
    lis.forEach((li, k) => { li.hidden = de(k) !== n; });
    botones.forEach((b, i) => b.setAttribute("aria-pressed", String(i === n)));
  };
  const botones = E4.map((e, i) => { const b = document.createElement("button"); b.type = "button"; b.textContent = e.nombre; b.addEventListener("click", () => ver(i)); return b; });
  $("pasos-etapas").replaceChildren(...botones);
  lis.forEach((li, k) => { li.dataset.n = String(k + 1); });
  return (paso) => {
    if (paso === ultimo) return;
    ultimo = paso;
    const k = Math.min(paso, lis.length - 1), n = de(k);
    $("paso-num").dataset.etapa = E4[n].nombre;
    botones.forEach((b, i) => b.classList.toggle("en-uso", i === n));
    ver(n);
    lista.scrollTop = lis[k].offsetTop - lista.offsetTop - 48;      // cel bajito: la lista se desliza; el paso de ahora queda a la vista
  };
}
function abrirGuia(v = true) {
  clearTimeout(tListo); tListo = 0;
  limpiarAvisos();
  GUIAME.reiniciar(v);
  $("pasos").hidden = !v;
  $("b-guia").setAttribute("aria-pressed", String(v));
  if (v) { empezarDe(L.arranqueGuia); $("ficha").hidden = true; $("pista").hidden = true; RES.quitar(); if (E.conocer) modoConocer(false); encuadreDe = ""; }
  else $("pista").hidden = false;
  cambio();
}
function abrirResumen(v = true) {
  $("resumen").hidden = !v;
  if (!v) return;
  const d = sesion.datos();
  const filas = filasResumen(d, L.resumenErrores, L.preguntas.length);
  const r = (d.recuperacion || []).at(-1);
  filas.push(["Sal recuperada (último intento)", r ? `${r.porciento} %${r.turbio ? " (turbio: no vale)" : ""}` : "—"]);
  llenarResumen($("resumen-lista"), filas);
  $("resumen-ok").focus();
}

// ---------------------------------------------------------------- la cámara va a la pieza del paso (estándar §3)
const VISTA_PASO = {
  pesa10: "brazos", sal: "frascos", vaciar_sal: "agua_vaso", arena: "frascos", vaciar_arena: "agua_vaso", agua: "probeta", vaciar_agua: "agua_vaso",
  agitar: "vaso", clasificar: "vaso", doblar: "papel", asentar: "asentar", mojar: "filtro", anillo: "soporte", guia: "verter", verter: "verter",
  esperar: "soporte", revisar: "soporte", pesa_cero: "brazos", capsula_platillo: "azulejo", pesa100: "brazos", pesa10b: "brazos", masa1: "brazos",
  tela: "tela", capsula_tripie: "platillo_tela", pasar: "evaporar", sacar: "raspar", cerillo: "raspar", boca: "mechero", gas: "llave", azul: "collarin", hervir: "capsula",
  bajar: "llave", apagar: "llave", secar: "capsula", pinzas: "pinzas", apretar: "capsula", azulejo: "llevar", enfriar: "azulejo", capsula_platillo2: "azulejo",
  pesa100c: "brazos", pesa10c: "brazos", masa2: "brazos", tirar: "residuos",
};
// con las pinzas la cápsula sale de donde estaba (si era el platillo, deja de pesar) y, si se suelta en un lugar no
// válido, regresa a ese mismo lugar (antes iba siempre al tripié y el platillo seguía marcándola)
let capsulaDe = "tripie";
function tomarConPinzas() {
  if (E.capsula === "pinzas") return;
  capsulaDe = E.capsula;
  if (E.capsula === "platillo") { E.en_platillo = "nada"; E.fiel_quieto = false; }
  E.capsula = "pinzas";
}
function regresarCapsula() {
  if (E.capsula !== "pinzas") return;
  E.capsula = capsulaDe;
  if (capsulaDe === "platillo") { E.en_platillo = "la_capsula"; E.fiel_quieto = false; }
}
let encuadreDe = "";
function encuadrarPaso() {
  // con gas suelto, a la llave; si el paso pide otro cerillo (conGas), a la caja o a la boca
  const id = guiaActual?.id || "", vista = id && E.huele_a_gas ? "llave" : guiaActual?.control === "cerillo" && id !== "sacar" && id !== "cerillo" ? (E.cerillo === "guardado" ? "raspar" : "mechero") : VISTA_PASO[id];
  const clave = guiaActual ? `${GUIAME.G.paso}:${vista}` : "";
  if (clave === encuadreDe) return;
  if (gesto) return;      // con el dedo puesto la cámara no viaja (como en el mechero): encuadra al soltar
  encuadreDe = clave;
  if (REC.activo || !vista) return;
  irA(vista);
}
function mallasFlecha(c) {
  const ms = realces[c]?.mallas || [];
  if (c === "papel_filtro") return ms.filter((m) => (E.papel_en_embudo && E.papel_filtro === "embudo" ? !!m.userData.enEmbudo : !m.userData.enEmbudo));
  return ms;
}

// a 360 px «¿Por qué?» va en la orilla, donde la cámara no lo cuenta: si cae sobre la pieza del paso, el dedo lo abre en vez de
// tomar la pieza (la piseta al mojar el papel, 24 dic). Entonces se pasa a la otra orilla, si ahí no la tapa también.
function cajaDePieza(c) {        // [x0, y0, x1, y1] en px de la ventana
  const r = renderer.domElement.getBoundingClientRect(), q = V3(), k = [Infinity, Infinity, -Infinity, -Infinity];
  for (const m of mallasFlecha(c)) {
    const bb = m.geometry?.boundingBox || (m.geometry?.computeBoundingBox(), m.geometry?.boundingBox); if (!bb || bb.isEmpty()) continue;
    m.updateWorldMatrix(true, false);
    for (let i = 0; i < 8; i++) {
      q.set(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z).applyMatrix4(m.matrixWorld).project(camara);
      const x = r.left + (q.x + 1) / 2 * r.width, y = r.top + (1 - q.y) / 2 * r.height;
      k[0] = Math.min(k[0], x); k[1] = Math.min(k[1], y); k[2] = Math.max(k[2], x); k[3] = Math.max(k[3], y);
    }
  }
  return k;
}
function botonPorque() {         // el botón cerrado, si se ve
  const q = document.querySelector(".cv-porque:not(.abierto, .urge) .porque-boton")?.getBoundingClientRect();
  return q?.width ? [q.left, q.top, q.right, q.bottom] : null;
}
// la caja de la pieza sin el 15 % de cada orilla: en las esquinas casi nunca hay pieza (el papel filtro es redondo)
const encima = ([x0, y0, x1, y1], b) => { const mx = (x1 - x0) * 0.15, my = (y1 - y0) * 0.15; return x0 + mx < b[2] && x1 - mx > b[0] && y0 + my < b[3] && y1 - my > b[1]; };
const ANGOSTO = matchMedia("(max-width: 380px) and (max-aspect-ratio: 1/1)");
let tPorque = 0;
function apartarPorque(t) {
  if (t - tPorque < 300 || !ANGOSTO.matches || viaje || gesto || !realces[guiaActual?.control]) return;
  tPorque = t;
  const b = botonPorque(); if (!b) return;
  const caja = cajaDePieza(guiaActual.control), r = renderer.domElement.getBoundingClientRect(), suma = r.left + r.right;
  if (encima(caja, b) && !encima(caja, [suma - b[2], b[1], suma - b[0], b[3]])) $("escena").classList.toggle("porque-der");
}

// ---------------------------------------------------------------- Conocer y recorrido
function ficha(n, f = FICHAS.find((x) => x.nodo === n)) {
  if (!f) return;
  fichaActual = f; llenarFicha(f.f); $("pista").hidden = true; RES.seleccionar(f.nodo); $("etiqueta").textContent = f.f[0];
}
function modoConocer(v = !E.conocer) {
  E.conocer = v;
  $("b-conocer").setAttribute("aria-pressed", String(v));
  $("conocer-banda").hidden = !v;
  $("pista").hidden = v || GUIAME?.G.activa;
  if (!v) { salirRecorrido(false); $("ficha").hidden = true; RES?.quitar(); fichaActual = null; }
  cambio();
}
const REC = { activo: false, i: 0 };
function irParte(i) {
  REC.i = limitar(i, 0, FICHAS.length - 1);
  const f = FICHAS[REC.i];
  ficha(f.nodo, f);
  $("rec-num").textContent = `${REC.i + 1} de ${FICHAS.length}`;
  $("rec-ant").disabled = REC.i === 0; $("rec-sig").disabled = REC.i === FICHAS.length - 1;
  const caja = RES.caja(), c = caja.getCenter(V3()), tam = Math.min(0.2, Math.max(0.03, caja.getSize(V3()).length()));
  orbitado = false;
  viajar({ p: c.clone().addScaledVector(V3(0.3, 0.5, 1.1).normalize(), Math.max(distPara(tam * 0.55) * 1.35, 0.14)), t: c }, 900);
}
function abrirRecorrido() {
  if (!E.conocer) modoConocer(true);
  REC.activo = true; $("conocer-banda").hidden = true; $("recorrido").hidden = false; $("escena").classList.add("enfoque");
  irParte(0);
}
function salirRecorrido(volver = true) {
  if (!REC.activo) return;
  REC.activo = false; $("recorrido").hidden = true; $("escena").classList.remove("enfoque");
  $("conocer-banda").hidden = !E.conocer; $("ficha").hidden = true; RES.quitar();
  if (volver) irA("completa");
}
function zonaLibre() {
  const r = renderer.domElement.getBoundingClientRect();
  let arriba = 0;
  for (const el of [$("vistas"), document.querySelector(".barra"), $("b-sonido")]) {
    const b = el.getBoundingClientRect();
    if (b.height && b.bottom < r.top + r.height * 0.6) arriba = Math.max(arriba, b.bottom - r.top + 8);
  }
  const zc = document.querySelector(".zona-conocer").getBoundingClientRect();
  const abajo = zc.left > r.left + r.width / 2 || zc.height === 0 ? r.height : Math.min(r.height, zc.top - r.top - 8);
  return { r, arriba: arriba > r.height * 0.6 ? 0 : arriba, abajo: Math.max(abajo, arriba + 60) };
}

// ---------------------------------------------------------------- toques en el 3D
const rc = new THREE.Raycaster(), pt = new THREE.Vector2();
function rayo(ev) { const r = renderer.domElement.getBoundingClientRect(); pt.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1); rc.setFromCamera(pt, camara); }
CERILLO = crearCerillo({ partes, escena, camara, E, MQ: () => MQ, MANO: () => MANO, aPantalla, rayo, rc, aviso, tocoAlgo,
  quiereCaja: () => guiaActual?.control === "cerillo" && !REC.activo,
  alQuedarAfuera: () => { if (vistaNormal !== "raspar" && !REC.activo) irA("raspar"); } });
function parteEn(ev) { rayo(ev); const h = rc.intersectObjects(tocables, false).find((x) => x.object.visible !== false && visibleArriba(x.object)); return h ? parteDe(h.object) : null; }
const visibleArriba = (o) => { for (let p = o; p; p = p.parent) if (p.visible === false) return false; return true; };
// el vidrio deja pasar el dedo hacia lo que está justo detrás (el agitador dentro del vaso, el tallo del embudo)
const ATRAVIESA = new Set(["agitador", "embudo", "papel_filtro"]);
function bajoElDedo(ev) {
  rayo(ev);
  const hs = rc.intersectObjects(tocables, false).filter((h) => visibleArriba(h.object));
  if (!hs.length) return cercaDelDedo(ev);
  let h = hs[0];
  // solo hacia lo que va dentro del vidrio (el agitador, el tallo del embudo, el papel): no a la pieza de atrás
  if (tipoDe(h.object) === "vidrio") { const otro = hs.find((x) => tipoDe(x.object) !== "vidrio" && x.distance - h.distance < 0.05 && ATRAVIESA.has(controlDeNombre(x.object.userData.nombre || nombreDe(x.object)))); if (otro) h = otro; }
  // la zona del anillo es más gruesa que el anillo: si el papel del embudo está justo ahí, gana el papel
  const ctl = (x) => controlDeNombre(x.object.userData.nombre || nombreDe(x.object));
  // empate de planos: la tela en la mesa queda casi en el mismo plano que otra malla sin control; gana la que tiene control
  if (!ctl(h)) { const t = hs.find((x) => ctl(x) && x.distance - h.distance < 0.004); if (t) h = t; }
  if (ctl(h) === "anillo") { const p = hs.find((x) => ctl(x) === "papel_filtro" && x.distance - h.distance < 0.03); if (p) h = p; }
  const nombre = h.object.userData.nombre || nombreDe(h.object), control = controlDeNombre(nombre);
  return control ? { control, nombre, punto: h.point } : cercaDelDedo(ev);
}
// donde el dedo no cayó en ninguna pieza, el kit (kit/toques.js) le da a cada pieza chica su zona de 40 px y prefiere la del
// paso; lo que sí se toca sigue las reglas de arriba (el vidrio deja pasar el dedo, el papel gana al anillo)
// las piezas que en pantalla miden menos que la yema (su zona es de 40 px), una vez por cuadro: el kit pregunta por 48 puntos en cada toque
let CHICAS = [], cuadroChicas = -1;
function piezasChicas() {
  if (cuadroChicas === CUADROS) return CHICAS;
  cuadroChicas = CUADROS; CHICAS = [];
  const por = {};
  for (const o of tocables) { const c = controlDeNombre(o.userData.nombre || nombreDe(o)); if (c) (por[c] ||= []).push(o); }
  const caja = new THREE.Box3(), esfera = new THREE.Sphere(), lienzo = renderer.domElement;
  for (const [id, nodos] of Object.entries(por)) {
    caja.makeEmpty(); for (const n of nodos) if (visibleArriba(n)) caja.expandByObject(n);
    if (caja.isEmpty()) continue;
    caja.getBoundingSphere(esfera);
    const p = enPantalla(camara, lienzo, esfera.center);
    if (p && esfera.radius * pxPorMetro(camara, lienzo, esfera.center) < MIN_PX / 2) CHICAS.push({ id, nodos, x: p.x, y: p.y });
  }
  return CHICAS;
}
// solo se llama cuando el dedo no cayó sobre ninguna malla: ahí las grandes no cuentan
function cercaDelDedo(ev) {
  const piezas = piezasChicas().filter((p) => Math.hypot(ev.clientX - p.x, ev.clientY - p.y) <= MIN_PX / 2 + 1);
  if (!piezas.length) return null;
  const c = elegirToque({ camara, lienzo: renderer.domElement, x: ev.clientX, y: ev.clientY, paso: guiaActual?.control, piezas });
  return c ? { control: c.id, nombre: c.id, punto: c.punto } : null;
}
function aPantalla(v) { const r = renderer.domElement.getBoundingClientRect(), q = v.clone().project(camara); return { x: r.left + (q.x + 1) / 2 * r.width, y: r.top + (1 - q.y) / 2 * r.height }; }
let tQuieto = 0;
function tocoAlgo() { tQuieto = 0; cambio(); }
// la escala de una pesa en pantalla: el arrastre se mide a lo largo de esa línea, desde cualquier ángulo
function ejeDePesa(c) {
  const n = partes[PESAS[c].nodo], b = partes.balanza_brazo;
  b.updateMatrixWorld(true);
  const a = aPantalla(V3(X0, n.position.y, n.position.z).applyMatrix4(b.matrixWorld)), z = aPantalla(V3(X0 + LARGO, n.position.y, n.position.z).applyMatrix4(b.matrixWorld));
  const dx = z.x - a.x, dy = z.y - a.y, l2 = dx * dx + dy * dy || 1;
  return { ux: dx / l2, uy: dy / l2 };
}
const planoArr = new THREE.Plane(), pArr = V3();
function puntoEnPlano(ev, y) { rayo(ev); planoArr.set(V3(0, 1, 0), -y); return rc.ray.intersectPlane(planoArr, pArr) ? pArr.clone() : null; }
function mPorPxVertical(p) { const a = aPantalla(p), b = aPantalla(p.clone().add(V3(0, 0.05, 0))); return 0.05 / Math.max(1, Math.hypot(b.x - a.x, b.y - a.y)); }
function cercaDe(ev, mundo, px) { const p = aPantalla(mundo); return Math.hypot(ev.clientX - p.x, ev.clientY - p.y) <= px; }
const DIR_PINZAS = V3(0.4, 0, 0.917);
// medido en pinzas.glb (25 dic): la punta está a 85 mm del remache y los aros a 140 mm
const PINZAS_PUNTA = 0.085, PINZAS_AROS = -0.1405;
// como las toma de verdad (y como en modelos/pinzas/fuentes/pinzas.py): una punta por dentro de la cápsula y la otra por fuera, 4 mm
// abajo del borde, con los aros hacia arriba y hacia el alumno. Acostadas, las dos puntas quedaban por fuera y no apretaban nada
const TOMA = (() => {
  const s = Math.sin(0.7), c = Math.cos(0.7), t = 0.00125, h = 0.002, d = DIR_PINZAS;    // 40° de ladeo; medios: pared de 2.5 mm y agarre de 4 mm
  const x = V3(-s * d.x, -c, -s * d.z), z = V3(c * d.x, -s, c * d.z), y = z.clone().cross(x);
  const punta = c * h + s * t, dentro = c * t + s * h, fuera = (t + s * punta) / c;       // lo que ocupa la pared a cada lado del eje de las pinzas
  return { q: new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)), abre: (dentro + fuera - 0.0002) / PINZAS_PUNTA,   // cerradas ya dejan 0.6 mm; 0.4 de holgura
    remache: V3().addScaledVector(d, 0.04 - t).add(V3(0, 0.03 - h, 0)).addScaledVector(z, (fuera - dentro) / 2).addScaledVector(x, punta - PINZAS_PUNTA).addScaledVector(y, -0.0014) };
})();
const sitioPinzas = () => TOMA.remache.clone().add(raices.capsula.position);
function abrirPinzas(t) { if (partes.pinzas_brazo_a) { partes.pinzas_brazo_a.rotation.y = -t / 2; partes.pinzas_brazo_b.rotation.y = t / 2; } }   // como en el mechero
function puntaRadio(l) {              // (pruebas) mm del eje de la cápsula a cada lado de la punta
  const v = V3(), o0 = raices.capsula.position, r = [Infinity, -Infinity];
  partes["pinzas_brazo_" + l].traverse((/** @type {any} */ o) => { if (!o.isMesh || o.material?.visible === false) return; const a = o.geometry.attributes.position; for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld).sub(o0); if (v.y < 0.03) { const d = Math.hypot(v.x, v.z) * 1000; r[0] = Math.min(r[0], d); r[1] = Math.max(r[1], d); } } });
  return r.map((n) => +n.toFixed(1));
}
function bordeCapsula() {           // el punto del borde de la cápsula más cercano a las pinzas (de frente a la derecha)
  return raices.capsula.position.clone().addScaledVector(DIR_PINZAS, 0.039).add(V3(0, 0.03, 0));
}
let gesto = null, ULTIMO = null;          // ULTIMO: el último gesto soltado (para las pruebas)
// ---- gestos reales (kit/gestos.js): cada acción con el movimiento de la mano
//  inclinar: la cuchara (del frasco al papel), la piseta (a la probeta; se aprieta hacia abajo), la probeta y los dos vasos
//  giro: la llave del gas (en el plano de la mesa) y el collarín (mechero/mandos.js, en Maitl) · raspar: el cerillo · pellizcar: las pinzas · fino: la probeta
let GI = null, GIROS = null, PELL = null, FINO = null, CAMINOS = {}, SENTIDOS = {}, agarre0 = null, llevaPell = false;
const QUIERE = { papel_pesar: "papel", frasco_sal: "cuchara", frasco_arena: "cuchara", piseta: "piseta", probeta: "probeta", vaso_mezcla: "A", vaso_filtrado: "B" };
const centroCapsula = () => raices.capsula.position.clone().setY(raices.capsula.position.y + 0.02);
function prepararGestos() {
  const arriba = (v, y) => aPantalla(v.clone().add(V3(0, y, 0)));
  CAMINOS = {
    cuchara: () => ({ de: arriba(pz[`frasco_${poseCuchara.cual || "sal"}`].position, 0.095), a: aPantalla(sitioCuchara()) }),
    piseta: () => ({ de: arriba(LUGAR.piseta, 0.06), a: arriba(sitioPiseta(), 0.06) }),
    probeta: () => ({ de: arriba(LUGAR.probeta, 0.1), a: arriba(sitioProbeta(), 0.1) }),
    A: () => ({ de: arriba(LUGAR.vasoA, 0.045), a: arriba(sitioA(), 0.045) }),
    B: () => ({ de: arriba(casaB(), 0.045), a: arriba(sitioB(), 0.045) }),
    papel: () => ({ de: aPantalla(centroPlatillo()), a: aPantalla(sitioPapel()) }),
  };
  // 18:25 (Gato): inclinar y verter funcionan igual desde cualquier ángulo de cámara: el dedo inclina hacia cualquier lado
  // (antes, visto de lado, el sentido salía de una proyección casi nula y el dedo no inclinaba)
  SENTIDOS = { probeta: 0, A: 0, B: 0 };
  GI = {
    papel: crearInclinar({ camino: CAMINOS.papel, recorrido: 90, sentido: 0, umbral: 0.3, golpe: 5,
      alLlegar: () => SON.suena("papel.llega", { fuerza: 0.5 }), alGolpe: () => { posePapel.golpe = true; } }),
    cuchara: crearInclinar({ camino: CAMINOS.cuchara, recorrido: 90, sentido: 0, umbral: 0.25, golpe: 5,
      alLlegar: () => SON.suena("cuchara.toma", { fuerza: 0.3 }), alGolpe: () => { poseCuchara.golpe = true; } }),
    piseta: crearInclinar({ camino: CAMINOS.piseta, recorrido: 90, eje: "y", sentido: 1, umbral: 0.15, golpe: 6,
      alLlegar: () => SON.suena("piseta.asienta"), alGolpe: () => { posePiseta.golpe = true; } }),
    probeta: crearInclinar({ camino: CAMINOS.probeta, recorrido: 120, sentido: SENTIDOS.probeta, umbral: 0.3, golpe: 4.5,
      alLlegar: () => SON.suena("probeta.asienta"), alGolpe: () => { poseProbeta.golpe = true; } }),
    A: crearInclinar({ camino: CAMINOS.A, recorrido: 120, sentido: SENTIDOS.A, umbral: 0.3, golpe: 4.5,
      alLlegar: () => { poseA.a0 = anguloDeVertido("A"); SON.suena("vaso.asienta"); }, alGolpe: () => { poseA.golpe = 0.5; } }),
    B: crearInclinar({ camino: CAMINOS.B, recorrido: 120, sentido: SENTIDOS.B, umbral: 0.3, golpe: 4.5,
      alLlegar: () => { poseB.a0 = anguloDeVertido("B"); SON.suena("vaso.asienta"); }, alGolpe: () => { poseB.golpe = 0.5; } }),
  };
  PELL = crearPellizco({ flojo: 0.25, firme: 0.7, resbala: 70,
    alAgarrar: (nivel) => {
      E.pinzas = "en_capsula"; E.agarre_flojo = nivel === "flojo"; agarre0 = { ...PELL.centro }; llevaPell = false; SON.suena("pinzas.cierra");
      if (nivel === "flojo") aviso("Agarre flojo: cierra más los dedos antes de moverla.", 2600);
      tocoAlgo();
    },
    alCambiar: (nivel) => { E.agarre_flojo = nivel === "flojo"; if (nivel === "firme") { SON.suena("pinzas.cierra"); limpiarAvisos(); } tocoAlgo(); },
    alMover: (c) => {
      if (!llevaPell && Math.hypot(c.x - agarre0.x, c.y - agarre0.y) < 12) return;      // apretar no la mueve: hay que llevarla
      llevaPell = true;
      const p = puntoEnPlano({ clientX: c.x, clientY: c.y }, 0.08);
      if (p) { arrastre = { control: "capsula", punto: p }; tomarConPinzas(); }
      tocoAlgo();
    },
    alResbalar: () => romperCapsula("e_flojo"),
    alSoltar: (nivel, c) => dejarCapsula({ clientX: c.x, clientY: c.y }, true),
  });
  FINO = crearFino({ contenedor: $("escena"), marcas: [50], radio: 6, factor: 0.12, menor: 1, mayor: 10, unidad: "mL", vertical: true,
    valor: () => E.agua_probeta, etiqueta: "Lupa de la probeta" });
}
function soltarGestos() {
  for (const I of Object.values(GI || {})) I.soltar();
  GIROS?.gas.soltar(); GIROS?.aire.soltar(); for (const c of CT.ids) CT.soltar(c);
  CERILLO.cancelar();
  PELL?.cancelar();
}
// ¿se puede tomar para llevar e inclinar? (avisa por qué no)
function puedeMano(m, c) {
  if (m === "papel") {
    if (E.en_platillo !== "papel_sal" && E.en_platillo !== "papel_arena") return false;
    if (E.papel_g > 10.1) { aviso("Te pasaste: con la cuchara recoge un poco del papel y regrésalo al frasco.", 2600); return false; }
    if (E.papel_g < 9.9) { aviso("Todavía no llega a 10 g: el fiel sigue abajo.", 2600); return false; }
    tocoAlgo(); return true;
  }
  if (m === "cuchara") return empezarEchar(c.slice(7));
  if (m === "piseta") return empezarPiseta();
  if (m === "probeta") return puedeProbeta();
  return m === "A" ? empezarVerterA() : empezarVerterB();
}
function tomarMano(m, ev, c) {
  const pose = POSES()[m], I = GI[m], enSitio = pose.k >= 0.999;
  // con la sal (o arena) de más en el papel, la cuchara sale vacía: va a recoger lo que sobra
  if (m === "cuchara") { const cual = c.slice(7), recoger = E.en_platillo === `papel_${cual}` && E.papel_g > 10.1; if (!(pose.k > 0 && pose.cual === cual)) Object.assign(pose, { cual, g: recoger ? 0 : CUCHARADA_G, k: 0, u: 0, recoger, recogio: 0 }); pose.golpe = false; }
  I.poner(enSitio ? 1 : pose.k, 0);
  I.tomar(ev, { enSitio });
  gesto.inclina = m;
  if (enSitio && (m === "A" || m === "B")) pose.a0 = anguloDeVertido(m);
}
// desde qué inclinación empieza a salir (depende de cuánto le queda): ahí cae el umbral del gesto
function anguloDeVertido(cual) {
  const pose = cual === "A" ? poseA : poseB, Lq = cual === "A" ? LA : LB, g0 = pose.giro, k0 = pose.k;
  let lo = 0, hi = GIRO_MAX;
  pose.k = 1;
  for (let i = 0; i < 9; i++) { pose.giro = (lo + hi) / 2; colocarTodo(); if (Lq.exceso() > 0.01) hi = pose.giro; else lo = pose.giro; }
  pose.giro = g0; pose.k = k0; colocarTodo();
  return Math.max(0.2, lo - 0.03);
}
const anguloDe = (pose, u) => { const a0 = pose.a0 ?? 1.2; return u <= 0.3 ? a0 * u / 0.3 : a0 + (GIRO_MAX - a0) * (u - 0.3) / 0.7; };
// dónde queda la cápsula al abrir las pinzas (o al soltarla con el botón alternativo)
function dejarCapsula(ev, pellizco = false) {
  const p = arrastre?.punto; arrastre = null;
  if (E.capsula === "rota") return;
  if (!p) { regresarCapsula(); if (pellizco) E.pinzas = "junto"; tocoAlgo(); return; }
  if (cercaDe(ev, V3(LUGAR.azulejo.x, 0.01, LUGAR.azulejo.z), 70)) { E.capsula = "azulejo"; E.pinzas = "mesa"; SON.suena("capsula.asienta"); }
  else if (cercaDe(ev, centroPlatillo(), 70) && E.en_platillo === "nada") { E.capsula = "platillo"; E.en_platillo = "la_capsula"; E.pinzas = "mesa"; E.fiel_quieto = false; SON.suena("capsula.asienta"); }
  else if (cercaDe(ev, V3(LUGAR.tripie.x, TELA_Y, LUGAR.tripie.z), 60) && E.tela === "tripie") { E.capsula = "tripie"; E.pinzas = "mesa"; }
  else { regresarCapsula(); if (pellizco) E.pinzas = "junto"; aviso("Suéltala sobre el azulejo blanco: ahí se enfría.", 2600); }
  E.agarre_flojo = false;
  tocoAlgo();
}
function conectarToques() {
  const el = renderer.domElement;
  // dedo sostenido (echar sal, la piseta, verter): que el celular no abra su menú ni seleccione texto a medio gesto
  el.addEventListener("contextmenu", (ev) => ev.preventDefault());
  el.addEventListener("pointerdown", (ev) => {
    if (CAM?.pasando()) return;                           // kit/camara.js: dos dedos sobre una pieza son un pellizco de la cámara
    MANO.cortarDemo(); MANO.dedo(ev.clientX, ev.clientY);
    // un gesto que se quedó sin su «pointerup» (el navegador lo perdió) no debe bloquear los toques: se olvida tras 1.5 s quieto
    // el segundo dedo del pellizco: las pinzas ya están en el borde y el primer dedo cayó en la cápsula
    if (gesto?.dobla === "doblar" && E.dobleces === 2 && !gesto.dedo2 && ev.pointerId !== gesto.id) {   // el segundo dedo abre el cono
      gesto.dedo2 = { id: ev.pointerId, x: ev.clientX, y: ev.clientY }; gesto.d0 = Math.hypot(ev.clientX - gesto.px, ev.clientY - gesto.py); gesto.tUlt = performance.now();
      try { el.setPointerCapture(ev.pointerId); } catch { /* eventos sintéticos */ }
      return;
    }
    if (gesto?.pell && !gesto.dos && ev.pointerId !== gesto.id && cercaDe(ev, centroCapsula(), 170)) {
      if (PELL.dedo(ev)) { gesto.dos = true; gesto.tUlt = performance.now(); try { el.setPointerCapture(ev.pointerId); } catch { /* eventos sintéticos */ } tocoAlgo(); }
      return;
    }
    if (gesto && ev.pointerId !== gesto.id && performance.now() - (gesto.tUlt || gesto.t0 || 0) > 1500) { if (gesto.mech) MQ.soltar(); soltarGestos(); gesto = null; arrastre = null; controles.enabled = true; }
    if (gesto) return;
    tocoAlgo();
    let h = E.conocer || !sinNada() ? null : CERILLO.toma(ev) ? { control: "cerillo" } : bajoElDedo(ev);
    if (!h && E.capsula === "rota" && !E.conocer && !REC.activo) { const g2 = bajoElDedo(ev); if (g2 && ["gas", "aire"].includes(g2.control)) h = g2; }   // M5: con la cápsula rota aún se puede cerrar el gas
    // con el cerillo afuera, el dedo sobre la caja o la lija (sin tomar el cerillo) no raspa: solo gira la vista (como en el mechero)
    if (h?.control === "cerillo" && CERILLO.CER.fase === "afuera" && E.cerillo === "guardado" && !CERILLO.toma(ev)) h = null;
    // con las pinzas en el borde, toda la zona de la cápsula es para pellizcar (ahí caen los dos dedos)
    if (!E.conocer && sinNada() && E.pinzas === "junto" && !(h && ["gas", "aire", "cerillo"].includes(h.control)) && cercaDe(ev, centroCapsula(), 80)) h = { control: "capsula", nombre: "capsula_cuerpo", punto: centroCapsula() };
    if (!h) { gesto = { conocer: true, x0: ev.clientX, y0: ev.clientY, id: ev.pointerId, t0: performance.now() }; return; }
    gesto = { ...h, x0: ev.clientX, y0: ev.clientY, id: ev.pointerId, movio: false, t0: performance.now(), largo: 0, lx: ev.clientX, ly: ev.clientY };
    const c = h.control;
    if (PESAS[c]) { gesto.eje = ejeDePesa(c); alDia(c); CT.tomar(c); E.agarrado = c; }
    if (QUIERE[c]) gesto.quiere = QUIERE[c];            // se toma al empezar a arrastrar (un toque solo no lo levanta)
    if (c === "capsula" && E.pinzas === "junto") { gesto.pell = true; PELL.cancelar(); PELL.dedo(ev); }
    if (c === "cerillo" && E.cerillo === "guardado" && !E.encendido && !MQ.cayendo()) CERILLO.empezar(gesto, ev);
    if (c === "gas" || c === "aire") { gesto.giro = c; GIROS[c].tomar(ev); }
    if (c === "papel_filtro" && !E.papel_en_embudo) Object.assign(gesto, { dobla: E.dobleces < 3 ? "doblar" : "llevar", px: ev.clientX, py: ev.clientY });
    if (c === "vaso_filtrado" && E.capsula !== "tripie" && cB.volumen >= 0.5) { gesto.contraluz = true; delete gesto.quiere; }
    if (c === "tela" && E.tela !== "tripie") gesto.tela = true;
    if (c === "capsula" && !["junto", "en_capsula"].includes(E.pinzas) && ["azulejo", "mesa", "platillo"].includes(E.capsula)) gesto.mano = true;
    if (c === "anillo") { alDia(c); CT.tomar(c); gesto.mpp = mPorPxVertical(partes.soporte_anillo.getWorldPosition(V3())); }
    if (c === "capsula" && E.pinzas === "en_capsula") { gesto.lleva = true; if (E.agarre_flojo) { romperCapsula("e_flojo"); gesto = null; return; } }
    if (c === "cerillo" && E.cerillo !== "guardado") gesto.mech = MQ.empezar(c, ev);
    controles.enabled = false;
    try { el.setPointerCapture(ev.pointerId); } catch { /* eventos sintéticos */ }
    cambio();
  });
  el.addEventListener("pointermove", (ev) => {
    if (gesto) MANO.dedo(ev.clientX, ev.clientY);
    if (gesto?.pell && PELL.ids().includes(ev.pointerId)) {
      PELL.mover(ev);
      if (gesto?.dos) { gesto.tUlt = performance.now(); tocoAlgo(); return; }
    }
    if (gesto?.dedo2 && ev.pointerId === gesto.dedo2.id) { Object.assign(gesto.dedo2, { x: ev.clientX, y: ev.clientY }); gesto.tUlt = performance.now(); abrirCono(gesto); return; }
    if (!gesto || ev.pointerId !== gesto.id) return;
    gesto.tUlt = performance.now();
    if (gesto.dobla === "doblar") { gesto.px = ev.clientX; gesto.py = ev.clientY; if (gesto.dedo2) { abrirCono(gesto); return; } }
    if (gesto.conocer) return;
    if (gesto.cer) { CERILLO.mover(gesto, ev); return; }
    if (!gesto.movio && Math.hypot(ev.clientX - gesto.x0, ev.clientY - gesto.y0) > 6) {
      gesto.movio = true;
      if (gesto.quiere && puedeMano(gesto.quiere, gesto.control)) tomarMano(gesto.quiere, ev, gesto.control);
    }
    if (!gesto.movio) return;
    if (gesto.inclina) { GI[gesto.inclina].mover(ev); tocoAlgo(); return; }
    if (gesto.giro) { GIROS[gesto.giro].mover(ev); tocoAlgo(); return; }
    const c = gesto.control, dx = ev.clientX - gesto.lx, dy = ev.clientY - gesto.ly;
    gesto.lx = ev.clientX; gesto.ly = ev.clientY; gesto.largo += Math.hypot(dx, dy);
    if (PESAS[c]) CT.empujar(c, (dx * gesto.eje.ux + dy * gesto.eje.uy) * PESAS[c].max);
    else if (c === "agitador" && E.agitador === "vaso" && E.papel_en_embudo && !cercaDe(ev, V3(LUGAR.vasoA.x, 0.06, LUGAR.vasoA.z), 70)) {
      const p = puntoFrente(ev, puntaGuia()); if (p) arrastre = { control: c, punto: p }; tocoAlgo();      // lo saca del vaso
    } else if (c === "agitador") {
      if (arrastre?.control === "agitador") arrastre = null;
      if (E.agitador === "vaso") agitar(Math.hypot(dx, dy));
      else if (E.agitador === "guia" && ev.clientY - gesto.y0 > 28 && !E.papel_roto) { E.papel_roto = true; pulso("e_roto"); E.filtrado_turbio = E.filtrado_turbio || cB.volumen > 0; }
    } else if (c === "anillo") {
      CT.empujar(c, -dy * gesto.mpp);
    } else if (c === "papel_filtro" && E.papel_en_embudo && cA.volumen < 1 && cP.volumen <= retenido() + 0.5) {
      const p = puntoEnPlano(ev, 0.03); if (p) { arrastre = { control: c, punto: p }; pz.papel_filtro.position.copy(p); E.dobleces = 3; }
      tocoAlgo();
    } else if (c === "pinzas" && E.pinzas !== "en_capsula") {
      // el dedo las lleva de donde las tomó y suben de la mesa en los primeros 80 px: antes la punta brincaba hasta el dedo
      const y0 = LUGAR.pinzas.y, y1 = E.capsula === "tripie" ? TELA_Y + 0.03 : 0.035;
      gesto.toma ||= puntoEnPlano({ clientX: gesto.x0, clientY: gesto.y0 }, y0)?.sub(LUGAR.pinzas);
      const p = puntoEnPlano(ev, y0 + (y1 - y0) * limitar(Math.hypot(ev.clientX - gesto.x0, ev.clientY - gesto.y0) / 80, 0, 1));
      if (p && gesto.toma) arrastre = { control: c, punto: p, toma: gesto.toma }; tocoAlgo();
    } else if (gesto.dobla === "llevar") {
      const p = puntoFrente(ev, bocaEmbudo()); if (p) { arrastre = { control: c, punto: p }; pz.papel_filtro.position.copy(p); } tocoAlgo();
    } else if (gesto.mano) {
      if (capsulaQuema()) { gesto.mano = false; romperCapsula("e_mano"); return; }
      const p = puntoEnPlano(ev, 0.08); if (p) arrastre = { control: "capsula", punto: p }; tocoAlgo();
    } else if (gesto.tela) {
      const p = puntoEnPlano(ev, TELA_Y); if (p) arrastre = { control: "tela", punto: p }; tocoAlgo();
    } else if (gesto.contraluz) { verContraluz(gesto, ev); tocoAlgo();
    } else if (gesto.lleva) {
      const p = puntoEnPlano(ev, 0.08); if (p) { arrastre = { control: "capsula", punto: p }; tomarConPinzas(); }
      tocoAlgo();
    }
    if (gesto.mech) { MQ.mover(ev); tocoAlgo(); }
  });
  const soltar = (ev) => {
    MANO.dedo(null);
    if (gesto?.pell && PELL.ids().includes(ev.pointerId)) {
      PELL.levantar(ev);                               // con el agarre hecho, levantar un dedo abre las pinzas (alSoltar)
      if (gesto.dos) {                                 // el pellizco termina cuando ya no queda ningún dedo
        if (!PELL.ids().length) { ULTIMO = { control: "capsula", conocer: false, movio: true, pellizco: true }; gesto = null; controles.enabled = true; }
        tocoAlgo(); return;
      }
    }
    if (gesto?.dedo2 && ev.pointerId === gesto.dedo2.id) { gesto.dedo2 = null; return; }
    if (!gesto || ev.pointerId !== gesto.id) return;
    const g = gesto; gesto = null; controles.enabled = true; cambio();
    ULTIMO = { control: g.control || null, conocer: !!g.conocer, movio: !!g.movio, dx: Math.round(ev.clientX - g.x0), dy: Math.round(ev.clientY - g.y0) };
    if (g.inclina) { GI[g.inclina].soltar(); tocoAlgo(); }
    if (g.giro) { GIROS[g.giro].soltar(); if (g.giro === "gas") MQ.asentarLlave(); }
    if (g.cer) { if (g.mech) MQ.soltar(); CERILLO.soltar(g, ev); tocoAlgo(); return; }
    if (g.mech) MQ.soltar();
    if (g.control === "anillo") CT.soltar("anillo");
    if (PESAS[g.control]) { CT.soltar(g.control); moverPesa(g.control, valorDe(g.control), true); alDia(g.control); E.agarrado = "nada"; }
    E.revolviendo = false;
    if (g.contraluz) contraluz = 0;
    if (g.dobla === "doblar" && (g.movio || g.abierto)) { soltarDoblar(g, ev); tocoAlgo(); return; }
    if (g.dobla === "llevar" && g.movio) { arrastre = null; if (cercaDe(ev, bocaEmbudo(), 60)) tocarEmbudo(); else aviso("Llévalo hasta la boca del embudo y suéltalo adentro.", 2600); tocoAlgo(); return; }
    if (g.control === "agitador" && arrastre?.control === "agitador") { arrastre = null; if (cercaDe(ev, puntaGuia(), 70)) tocarAgitador(); else aviso("Apóyalo en el pico del vaso, con la punta sobre el papel.", 2600); tocoAlgo(); return; }
    if (g.mano && g.movio && arrastre) { soltarCapsulaMano(ev); tocoAlgo(); return; }
    if (g.tela && g.movio) { arrastre = null; if (cercaDe(ev, centroTela(), 60)) tocarTela(); else aviso("Déjala centrada sobre el tripié.", 2600); tocoAlgo(); return; }
    if (g.control === "papel_filtro" && arrastre) {
      arrastre = null;
      if (cercaDe(ev, V3(LUGAR.bote.x, 0.08, LUGAR.bote.z), 70)) { E.papel_filtro = "bote"; E.papel_en_embudo = true; SON.suena("papel.tira", { fuerza: 0.8 }); }
      else if (cercaDe(ev, V3(LUGAR.tarja.x, 0.01, LUGAR.tarja.z), 75)) { E.papel_filtro = "tarja"; E.tarja_tapada = (cP.solidos.arena || 0) > 0.1; pulso("e_tarja"); }
      tocoAlgo(); return;
    }
    if (g.control === "pinzas" && arrastre) {
      arrastre = null;
      if (E.capsula !== "rota" && E.capsula !== "pinzas") {
        // cerca de la cápsula quedan abiertas, con las puntas en el borde: falta apretarlas (pellizco)
        const cp = raices.capsula.position, p = puntoEnPlano(ev, cp.y + 0.03), d = p ? Math.hypot(p.x - cp.x, p.z - cp.z) : Infinity;
        if (d <= 0.058) { E.pinzas = "junto"; E.agarre_flojo = false; SON.suena("pinzas.borde", { fuerza: 0.2 }); vibrar(8); }
        else E.pinzas = "mesa";
      }
      tocoAlgo(); return;
    }
    if (g.lleva) { dejarCapsula(ev); return; }
    if (g.movio || Math.hypot(ev.clientX - g.x0, ev.clientY - g.y0) > 6) return;
    // un toque que al bajar no cayó en pieza (la cámara aún se acomodaba) vale si al soltar sí hay una bajo el dedo
    const h2 = g.conocer && !E.conocer && sinNada() ? bajoElDedo(ev) : null;
    if (g.conocer && !h2) { const p = parteEn(ev); if (p && E.conocer) ficha(p); return; }
    const c = h2 ? h2.control : g.control;
    if (h2) ULTIMO.control = c;
    if (c === "papel_pesar") { if (E.papel_g > 10.1) tocarPapelPesar(); else if (puedeMano("papel")) aviso("Lleva el papel hasta el vaso de la mezcla y ládealo despacio para vaciarlo.", 3200); }
    else if (c === "probeta") tocarProbeta();
    else if (c === "agitador") { if (E.agitador === "vaso" && E.papel_en_embudo && cA.volumen >= 1) aviso("Saca el agitador de la mezcla y llévalo al pico del vaso, con la punta sobre el papel.", 3200); else tocarAgitador(); }
    else if (c === "papel_filtro") { if (!E.papel_en_embudo) aviso(E.dobleces < 2 ? "Desliza el dedo de una orilla del papel a la otra para doblarlo." : E.dobleces === 2 ? ABRE_CONO : "Lleva el cono de papel hasta el embudo y suéltalo adentro.", 3200); }
    else if (c === "embudo") { if (!E.papel_en_embudo) aviso(E.dobleces < 3 ? "Primero dobla el papel filtro en cuatro y ábrelo en cono." : "Lleva el cono de papel hasta el embudo y suéltalo adentro.", 3200); }
    else if (c === "piseta") { if (E.papel_en_embudo) aviso("Lleva la piseta sobre el papel y apriétala poco: unas gotas lo pegan al embudo.", 3200); else tocarPiseta(); }
    else if (c === "tela") { if (E.tela !== "tripie") aviso("Lleva la tela de alambre y déjala centrada sobre el tripié.", 3000); }
    else if (c === "capsula") { if ((E.pinzas === "junto" || E.capsula === "tripie" || E.capsula === "rota" || (cC?.temperatura ?? 20) >= CALOR.quema)) tocarCapsula(); else aviso(E.capsula === "platillo" ? "Lleva la cápsula del platillo al centro de la tela." : "Lleva la cápsula hasta el centro del platillo.", 3000); }
    else if (c === "vaso_filtrado" && E.capsula !== "tripie" && cB.volumen >= 0.5) aviso("Levanta el vaso frente a la luz: arrástralo hacia arriba.", 3000);
    else if (c === "frasco_sal" || c === "frasco_arena") aviso(`Arrastra la cuchara desde el frasco de la ${c.slice(7)} hasta el papel del platillo.`, 3200);
    else if (c === "vaso_mezcla" || c === "vaso_filtrado") { if (c === "vaso_mezcla" ? empezarVerterA() : empezarVerterB()) aviso(c === "vaso_mezcla" ? "Arrastra el vaso hasta el embudo y, ahí, desliza el dedo de lado para inclinarlo." : "Arrastra el vaso hasta la cápsula y, ahí, desliza el dedo de lado para inclinarlo.", 3600); }
    else if (c === "gas") aviso("Gira la palanca con el dedo, dando la vuelta alrededor de su eje.", 3200);
    else if (c === "aire") aviso("Gira el collarín: da la vuelta con el dedo alrededor del tubo.", 3200);
    else if (c === "mechero") MQ.tocarPieza(c);
    tocoAlgo();
  };
  el.addEventListener("pointerup", soltar);
  el.addEventListener("pointercancel", (ev) => {
    if (!gesto || (ev.pointerId !== gesto.id && !(gesto.pell && PELL.ids().includes(ev.pointerId)))) return;
    if (gesto.mech) MQ.soltar();
    regresarCapsula();
    if (E.pinzas === "en_capsula" && gesto.pell) E.pinzas = "junto";
    contraluz = 0; soltarGestos(); gesto = null; arrastre = null; controles.enabled = true; cambio();
  });
}
let tAgita = 0;                      // hasta cuándo da vueltas el agitador (ms): si la mano se detiene, deja de revolver
function agitar(px, ms = 250) {
  if (cA.volumen < 1) { if (!E.agitoSeco) { E.agitoSeco = true; aviso("Primero el agua: sin agua la sal no se disuelve.", 2600); } return; }
  E.revolviendo = true;
  tAgita = performance.now() + ms;     // disolver y levantar la arena son de Ollin
  SON.mueve("agitador.mueve", px, 400);
  tocoAlgo();
}

// ---------------------------------------------------------------- física de cada cuadro
let tBrinco = 0, tPesarCaliente = false, hirvio = false;
function fisica(dt, t) {
  let mueve = false; CT.paso(dt);
  const s = estado();
  // el fiel es de Ollin (mecánica): tarda más mientras más carga y tiembla con la cápsula caliente
  const caliente = E.en_platillo === "la_capsula" && s.capsula_c > 40;
  const fiel = MESA.pesar(s.carga, s.lectura, caliente ? 0.34 * Math.sin(t / 90) + 0.22 * Math.sin(t / 37) : 0), quieto = fiel.quieto && !caliente;
  if (!quieto || quieto !== E.fiel_quieto) mueve = true;
  E.ang = fiel.angulo_grados; E.fiel_quieto = quieto; E.raya = fiel.en_cero;
  if (caliente && !tPesarCaliente) { tPesarCaliente = true; pulso("e_caliente"); }
  if (!caliente) tPesarCaliente = false;
  // echar con la cuchara, llenar la probeta con la piseta
  mueve = manos(dt) || mueve;
  // los vasos: se inclinan con el dedo; lo que rebasa su boca cae (kit/liquido.js: capacidad con la inclinación)
  mueve = verterDesde("A", poseA, cA, LA, dt) || mueve;
  mueve = verterDesde("B", poseB, cB, LB, dt) || mueve;
  if (!E.vertiendo || !poseA.k && !poseB.k) { if (!poseA.flujo && !poseB.flujo) chorro.ocultar(); }
  // el papel filtra: gotea lo que está arriba de lo que retiene la arena mojada
  if (cP.volumen > 0.01) {
    if (nivelPapel() > PAPEL_MAX) {
      const sobra = Math.min(cP.volumen, nivelPapel() - PAPEL_MAX);
      cB.agregar(cP.sacar(sobra, { solidos: "ninguno" }));
      if (!E.rebaso) {
        E.rebaso = true; pulso("e_rebaso");
        // por fuera del papel baja lo fino que iba flotando: el filtrado sale turbio (se ve en el fondo del vaso de abajo)
        const fino = Math.min(0.4, (cA.solidos.arena || 0) + (cP.solidos.arena || 0));
        const deA = Math.min(fino, cA.solidos.arena || 0); MESA.colar("A", "B", "arena", deA); MESA.colar("P", "B", "arena", fino - deA);
        E.filtrado_turbio = true;
      }
    }
    const ret = retenido();
    const libre = Math.max(0, cP.volumen - ret), q = Math.min(libre, (caudalPapel(nivelPapel()) * (E.vertiendo ? 1 : ESPERA_RAPIDA) + 0.05) * dt);
    if (q > 0 && E.papel_roto) MESA.colar("P", "B", "arena", (cP.solidos.arena || 0) * q / cP.volumen);      // por el agujero pasa todo, revuelto con el agua
    if (q > 0) cB.agregar(cP.sacar(q, { solidos: "ninguno" }));
    if (cP.volumen < ret + 0.01 && ret > 0) { /* lo retenido se queda en la arena */ }
    gota.paso(dt); mueve = true;
  }
  if (cP.volumen <= RETIENE_ML + 0.01 && cA.volumen < 1 && cP.solidos.arena) { /* listo para tirar */ }
  E.filtrado_turbio = E.filtrado_turbio || (cB.solidos.arena || 0) > 0.02;
  // el tiempo corre rápido al agitar, al hervir (al final, más despacio: da tiempo de bajar la flama) y al enfriar; con el dedo en algo,
  // con un cerillo prendido o con gas saliendo sin flama, corre normal
  const enTripie = E.capsula === "tripie" && E.tela === "tripie", encendido = !!MQ?.Q.encendido, arde = enTripie && encendido, revuelve = E.revolviendo && performance.now() < tAgita;
  const normal = gesto || E.cerillo !== "guardado" || (gasF() > 0 && !encendido);
  MESA.revolver(revuelve);
  MESA.paso(dt, { tripie: enTripie, flama: arde, veces: revuelve ? RAPIDO_AGITA : normal ? 1 : arde && cC.volumen < CASI_SECA ? RAPIDO_FINAL : arde || cC.temperatura > AMBIENTE ? RAPIDO : cA.suspendido > 0.02 ? RAPIDO_ASIENTA : 1 });
  if (!MQ) MESA.OL.cuadro(dt * 1000);                  // mientras no llega el mechero, que es quien lo mueve
  E.sal_suelta_g = cA.cristales.sal || 0; E.sal_perdida_g = MESA.perdida();
  if (cA.volumen > 0 && (E.sal_suelta_g > 0.01 || cA.suspendido > 0.001) || cC.temperatura > AMBIENTE) mueve = true;
  if (arde) {
    mueve = true;
    if (cC.hierve() && !hirvio) {
      hirvio = true;
      if ((cC.solidos.arena || 0) > 0.02) pulso("e_turbio_evaporado");
      if (cC.volumen > DOS_TERCIOS) { pulso("e_llena"); MESA.c.F.agregar(cC.sacar(6)); }
    }
    if (cC.volumen > 0 && cC.volumen < 5 && cC.hierve()) {
      tBrinco += dt; if (tBrinco > 0.18) { tBrinco = 0; SON.suena("sal.chisporrotea"); }
      if (E.llave > 45) { if (!E.brinco) { E.brinco = true; pulso("e_brinco"); } MESA.perderSal("C", 0.12 * dt); }
      brincos(dt, true);
    } else brincos(dt, false);
    if (cC.hierve()) SON.suena("capsula.hierve", { fuerza: 0.6 });
  } else {
    brincos(dt, enTripie && cC.volumen > 0.05 && cC.volumen < 5 && cC.temperatura > 90);      // el calor que guardó la tela la termina de secar
    if (!enTripie) hirvio = false;
  }
  return mueve;
}
// lo que sale según la mano (kit/gestos.js): la cuchara sobre el papel, la piseta en la probeta, la probeta en el vaso
function manos(dt) {
  if (!GI) return false;
  let mueve = false, echando = false, hayChorro = false;
  // la cuchara: sale según cuánto se gira; de golpe se vacía toda
  const cu = poseCuchara, tc = gesto?.inclina === "cuchara", Ic = GI.cuchara;
  if (tc) { cu.k = Ic.fase === "llevar" ? Ic.k : 1; cu.u = Ic.u; mueve = true; }
  else if (cu.k > 0) { cu.u = Math.max(0, cu.u - dt * 6); if (cu.u <= 0) cu.k = Math.max(0, cu.k - dt / 0.3);
    if (cu.k <= 0) { if (cu.recogio > 0) aviso(`Regresaste ${cu.recogio.toFixed(1)} g de ${cu.cual} al frasco.`, 2400); cu.cual = null; cu.g = 0; cu.recogio = 0; } mueve = true; }
  // recoger lo que sobra: la cuchara vacía sobre el papel, se ladea y se levanta con un poco (≤ 0.4 g, lo que sobra)
  if (tc && cu.k >= 1 && cu.recoger && !cu.recogio && Ic.flujo > 0 && E.papel_g > 10.0) {
    const q = Math.min(0.4, Math.max(0.05, E.papel_g - 10.0)); E.papel_g -= q; cu.g = q; cu.recogio = q; E.fiel_quieto = false;
    SON.suena("polvo.recoge", { fuerza: 0.4 }); vibrar(8); aviso("Ya la recogiste: suelta la cuchara y regresa sola al frasco.", 2400);
  } else if (tc && cu.k >= 1 && cu.g > 0 && !cu.recoger) {
    // 18:25: vaciarla de golpe sí se puede, pero cuenta como error: la cucharada cae de golpe y parte salta fuera del papel
    const q = cu.golpe ? cu.g : Ic.flujo > 0 ? Math.min(cu.g, (0.15 + 3 * Ic.flujo * Ic.flujo) * dt) : 0;
    if (cu.golpe && q > 0) { const fuera = q * 0.15; E.papel_g -= fuera; pulso("e_cuchara_golpe"); }
    if (q > 0) {
      cu.g -= q; E.papel_g += q; E.fiel_quieto = false; echando = cu.cual;
      SON.suena("polvo.cae", { fuerza: Math.min(1, 0.4 + 3 * Ic.flujo) });
      if (cu.g < 0.005) { cu.g = 0; vibrar(8); if (E.papel_g < 9.9) aviso("La cuchara se vació: suéltala y trae otra cucharada del frasco.", 2800); }
    }
  }
  cu.golpe = false;
  E.cuchara = !cu.cual || cu.k <= 0 ? "en_frasco" : cu.k >= 1 ? "sobre_papel" : "en_mano"; E.cuchara_g = +cu.g.toFixed(2);
  // el papel de pesar: ladeado sobre el vaso, se vacía; de golpe se tira fuera (no se vacía hasta enderezarlo y ladearlo despacio)
  const pa = posePapel, tpa = gesto?.inclina === "papel", Ipa = GI.papel;
  if (tpa) { pa.k = Ipa.fase === "llevar" ? Ipa.k : 1; pa.u = Ipa.u; mueve = true; }
  else if (pa.k > 0) { pa.u = Math.max(0, pa.u - dt * 6); if (pa.u <= 0) pa.k = Math.max(0, pa.k - dt / 0.3); mueve = true; }
  if (pa.golpe) { pa.tirado = true; aviso("De golpe se tira fuera del vaso: endereza el papel y ládealo despacio.", 3000); }
  if (Ipa.u < 0.1) pa.tirado = false;
  if (tpa && pa.k >= 1 && Ipa.flujo > 0 && !pa.tirado && (E.en_platillo === "papel_sal" || E.en_platillo === "papel_arena")) vaciarPapel();
  pa.golpe = false;
  // la piseta: sale según cuánto se aprieta; cerca de 50 mL, modo fino (gota a gota y con lupa)
  const pi = posePiseta, tp = gesto?.inclina === "piseta", Ip = GI.piseta;
  // 18:25 (Gato se atoró en el paso 6): ya sobre la boca, si el dedo se queda quieto la mano aprieta y lo dice; si suelta, la
  // piseta se queda ahí 6 s (antes 1.6) y la mano enseña el apretón: tocarla y deslizar hacia abajo la aprieta
  if (tp) { pi.k = Ip.fase === "llevar" ? Ip.k : 1; pi.u = Ip.u; pi.quieto = 0; pi.espera = Ip.fase === "inclinar" && Ip.u < 0.05 ? (pi.espera || 0) + dt : 0; mueve = true;
    if (pi.espera > 0.7 && !pi.pista) { pi.pista = true; aviso("Ahora apriétala: desliza el dedo hacia abajo, poco a poco.", 3000); } }
  else if (pi.k > 0) { pi.u = Math.max(0, pi.u - dt * 6); pi.quieto = (pi.quieto || 0) + dt; pi.espera = 0;
    const listo = E.papel_en_embudo ? E.papel_mojado : Math.abs(E.agua_probeta - 50) <= 0.5;      // ya cumplió: no hace falta esperar ni enseñar
    if (!listo && pi.k >= 1 && !pi.demo && pi.quieto > 0.3 && !REC.activo) { pi.demo = true; MANO.demo(demoApretar()); }
    if (pi.k < 1 || pi.quieto > (listo ? 1.2 : 6)) pi.k = Math.max(0, pi.k - dt / 0.5); if (pi.k <= 0) { pi.demo = false; pi.pista = false; } mueve = true; }
  if (tp && pi.k >= 1 && E.papel_en_embudo) {          // sobre el papel del embudo: unas gotas lo pegan; de golpe, el chorro lo rompe
    if (pi.golpe && !E.papel_roto) { E.papel_roto = true; pulso("e_roto"); aviso("La apretaste de golpe: el chorro rompió el papel.", 3000); }
    else if (Ip.flujo > 0) {
      if (!E.papel_mojado) { E.papel_mojado = true; vibrar(8); }
      cP.agregar("agua", (0.5 + 4 * Ip.flujo) * dt); hayChorro = true; SON.suena("piseta.chorrea", { fuerza: 0.4 });
      const punta = pz.piseta.localToWorld(pz.boquilla.clone()), t = tipEmbudo();
      chorro2.mostrar([punta, V3(t.x - 0.006, punta.y - 0.012, t.z), V3(t.x - 0.008, t.y + 0.1, t.z)], 0.0004 + 0.0004 * Ip.flujo);
    }
  } else if (tp && pi.k >= 1 && E.agua_probeta < 100) {
    const sale = pi.golpe ? 6 : Ip.flujo > 0 ? (0.8 + 11 * Ip.flujo) * FINO.factor() * dt : 0;
    if (sale > 0) {
      E.agua_probeta = Math.min(100, E.agua_probeta + sale); echando = "agua"; hayChorro = true;
      if (pi.golpe) aviso("La apretaste de golpe: salió un chorro de más.", 2600);
      SON.suena("piseta.chorrea", { fuerza: 0.45 });
      const punta = pz.piseta.localToWorld(pz.boquilla.clone()), b = LUGAR.probeta;
      chorro2.mostrar([punta, V3(b.x + 0.002, punta.y - 0.012, b.z), V3(b.x, TABLA_PROBETA[0][1] + E.agua_probeta * 0.001913, b.z)], 0.0005 + 0.0005 * Ip.flujo);
    }
  }
  pi.golpe = false;
  manoPiseta(tp, Ip);
  E.piseta = pi.k >= 1 ? "en_probeta" : pi.k > 0 ? "en_mano" : "en_mesa";
  // la probeta: junto al vaso, se inclina con el dedo (o sola, con el botón alternativo) y el agua pasa al vaso
  const pr = poseProbeta, tr = gesto?.inclina === "probeta", ar = AUTO?.m === "probeta", Ir = GI.probeta, [g0, g1] = GIRO_PROBETA;
  if (tr) {
    pr.k = Ir.fase === "llevar" ? Ir.k : 1; pr.quieto = 0;
    const meta = Ir.fase === "inclinar" ? (Ir.u <= 0.3 ? g0 * Ir.u / 0.3 : g0 + (g1 - g0) * (Ir.u - 0.3) / 0.7) : 0;
    pr.giro += (meta - pr.giro) * Math.min(1, dt / 0.05);
  } else if (ar) {
    pr.quieto = 0;
    if (pr.k < 1) pr.k = Math.min(1, pr.k + dt / 0.6);
    else if (E.agua_probeta > 0) pr.giro = Math.min(g1, pr.giro + dt * 1.5);
    else AUTO = null;
  } else if (pr.k > 0) {
    pr.giro = Math.max(0, pr.giro - dt * 3); pr.quieto = (pr.quieto || 0) + dt;
    if (pr.giro <= 0 && (pr.k < 1 || pr.quieto > 1.2)) pr.k = Math.max(0, pr.k - dt / 0.6);
    if (pr.k <= 0) { pr.destino = null; pr.avisoTarja = false; }
  }
  if (pr.k > 0) mueve = true;
  E.probeta = pr.k >= 1 ? (pr.destino === "tarja" ? "en_tarja" : "en_vaso") : pr.k > 0 ? "en_mano" : "en_mesa";
  if (pr.k >= 1 && pr.destino === "tarja" && pr.giro > g0 && E.agua_probeta > 0) {
    // sobre la tarja: sale despacio (para atinarle a 50) y se va al desagüe; de golpe se tira de más
    const fl = (pr.giro - g0) / (g1 - g0), q = pr.golpe ? Math.min(E.agua_probeta, 8) : Math.min(E.agua_probeta, (0.5 + 7 * fl * fl) * dt);
    if (pr.golpe) { aviso("La inclinaste de golpe: se fue de más. Rellénala con la piseta.", 3000); pr.golpe = false; }
    E.agua_probeta -= q; SON.suena("agua.vierte", { fuerza: 0.35 }); hayChorro = true;
    const pico = LPR.pico.clone(), c = LUGAR.tarja;
    chorro2.mostrar([pico, V3((pico.x + c.x) / 2, pico.y - 0.012, c.z), V3(c.x, 0.006, c.z)], 0.0007 + 0.0005 * fl);
    if (E.agua_probeta <= 50.5 && E.agua_probeta >= 49.5 && !pr.avisoTarja) { pr.avisoTarja = true; aviso("Ya está en 50 mL: endereza la probeta.", 2200); }
  } else if (pr.k >= 1 && pr.giro > g0 && E.agua_probeta > 0) {
    const fl = (pr.giro - g0) / (g1 - g0);
    const q = pr.golpe ? E.agua_probeta : Math.min(E.agua_probeta, (3 + 25 * fl * fl) * dt);
    let entra = q;
    if (pr.golpe) { entra = Math.max(0, q - 4); aviso("La inclinaste de golpe: salpicó agua fuera del vaso.", 3200); pr.golpe = false; }
    E.agua_probeta -= q; if (E.agua_probeta < 0.05) { entra += E.agua_probeta; E.agua_probeta = 0; }
    if (entra > 0) { cA.agregar("agua", entra); E.agua_mL += entra; }
    SON.suena("agua.vierte", { fuerza: 0.5 });
    hayChorro = true;
    const pico = LPR.pico.clone(), c = LUGAR.vasoA;
    chorro2.mostrar([pico, V3((pico.x + c.x) / 2, pico.y - 0.012, c.z), V3(c.x, 0.012, c.z)], 0.0009 + 0.0006 * fl);
  }
  if (!tr || Ir.u < 0.15) pr.golpe = false;         // el golpe espera a que la probeta alcance el ángulo (va un cuadro atrás del dedo)
  if (!hayChorro) chorro2.ocultar();
  if (E.echando !== echando) { E.echando = echando; mueve = true; }
  return mueve || !!echando;
}
function brincos(dt, si) {
  if (!raices.capsula) return;
  const cp = raices.capsula.position;
  for (const [i, b] of pz.brincos.entries()) {
    if (!si) { b.visible = false; continue; }
    b.userData.t = ((b.userData.t ?? i / 10) + dt * 1.8) % 1;
    const k = b.userData.t, a = i * 2.4;
    b.visible = true; b.position.set(cp.x + Math.cos(a) * 0.015 * (1 + k), cp.y + 0.012 + Math.sin(k * Math.PI) * 0.025, cp.z + Math.sin(a) * 0.015 * (1 + k));
  }
}
// verter: mientras se sostiene, el recipiente sube a su pose y se inclina; lo que rebasa la boca sale
function verterDesde(cual, pose, c, Lq, dt) {
  const I = GI?.[cual], tomado = !!I && gesto?.inclina === cual, auto = AUTO?.m === cual;
  const antes = pose.k + pose.giro;
  if (tomado) {                                        // el vaso sigue a la mano casi al instante: de golpe es de golpe
    pose.k = I.fase === "llevar" ? I.k : 1; pose.quieto = 0;
    pose.giro += ((I.fase === "inclinar" ? anguloDe(pose, I.u) : 0) - pose.giro) * Math.min(1, dt / 0.05);
  } else if (auto) {                                   // «Controles alternativos»: va, se inclina despacio hasta verter lo pedido y regresa
    pose.quieto = 0;
    if (pose.k < 1) { pose.k = Math.min(1, pose.k + dt / 0.6); if (pose.k >= 1) pose.a0 = anguloDeVertido(cual); }
    else if (c.volumen > AUTO.hasta && c.volumen > 0.5) pose.giro = Math.min(GIRO_MAX, pose.giro + dt * (pose.giro < (pose.a0 ?? 1.2) ? 1.6 : 0.25));
    else AUTO = null;
  } else {
    pose.giro = Math.max(0, pose.giro - dt * 2.4);
    if (pose.giro <= 0) { pose.quieto = (pose.quieto || 0) + dt; if (pose.k < 1 || pose.quieto > 2.2) pose.k = Math.max(0, pose.k - dt / 0.6); }
  }
  if (pose.golpe > 0) pose.golpe -= dt;
  if (pose.k >= 1 && (tomado || auto || pose.giro > 0.02)) E.vertiendo = cual; else if (E.vertiendo === cual) E.vertiendo = false;
  pose.flujo = false;
  if (!(pose.k > 0)) return antes !== pose.k + pose.giro;
  colocarTodo();
  const ex = Lq.exceso();
  if (ex > 0.01 && pose.giro > 0.05) {
    // sale más mientras más pasa del borde (más inclinado), hasta 14 mL/s: se alcanza a enderezar; de golpe, sale todo lo que sobra
    const q = Math.min(ex, (pose.golpe > 0 ? 90 : Math.min(14, 4 + 3 * ex)) * dt);
    const habia = c.volumen, parte = c.sacar(q);
    pose.flujo = true;
    if (cual === "A") {
      MESA.resbala(habia, q);
      // sin el agitador de guía: el chorro cae de golpe y salpica; la sal sin disolver se queda en el papel con la arena
      if (E.sal_suelta_g > 0.3) { pulso("e_no_disolvio"); MESA.colar("A", "P", "sal", E.sal_suelta_g); E.sal_suelta_g = 0; }
      if (E.agitador !== "guia") {
        if (!E.salpico) { E.salpico = true; pulso("e_salpico"); }
        MESA.c.F.agregar(parte.sacar(parte.volumen * 0.3)); pz.charco.visible = true;
      }
      cP.agregar(parte);
      const pico = Lq.pico.clone(), pg = puntaGuia();
      chorro.mostrar(E.agitador === "guia" ? [pico, pg.clone().addScaledVector(DIR_GUIA, 0.04), pg] : [pico, V3(pico.x - 0.01, pico.y - 0.03, pico.z), V3(tipEmbudo().x, tipEmbudo().y + 0.11, 0)], 0.0011, c.apariencia());
      SON.suena("agua.vierte", { fuerza: 0.5 });
    } else {
      if (cC.volumen + parte.volumen > CAPSULA_MAX) { cC.agregar(parte.sacar(Math.max(0, CAPSULA_MAX - cC.volumen))); MESA.c.F.agregar(parte); }
      else cC.agregar(parte);
      const pico = Lq.pico.clone(), cp = raices.capsula.position;
      chorro.mostrar([pico, V3((pico.x + cp.x) / 2, pico.y - 0.015, cp.z), V3(cp.x, cp.y + 0.01, cp.z)], 0.001, c.apariencia());
      SON.suena("agua.vierte", { fuerza: 0.45 });
    }
  }
  return true;
}

// ---------------------------------------------------------------- UI y ciclo
// solo si cambió: escribir lo mismo en cada cuadro obligaba al navegador a rehacer el acomodo de la página
const ponerTexto = (id, v) => { const o = $(id); if (o.textContent !== v) o.textContent = v; };
function sincronizarUI(s) {
  let txt = "Mezcla por preparar";
  if (E.capsula === "rota") txt = "La cápsula se rompió: empieza otra vez con Guíame";
  else if (s.capsula_mL > 0 || s.costra_g > 0.05) txt = `Cápsula: ${s.capsula_mL > 0.5 ? `${Math.round(s.capsula_mL)} mL` : "seca"} · ${Math.round(s.capsula_c)} °C${MQ?.Q.encendido ? " · flama " + (E.tipo_de_flama === "azul" ? "azul" : E.tipo_de_flama === "luminosa" ? "amarilla" : E.tipo_de_flama) : ""}`;
  else if (s.filtrado_mL > 0.5 || s.papel_mL > 0.5) txt = `Filtrando: ${Math.round(s.papel_mL)} mL en el papel · ${Math.round(s.filtrado_mL)} mL abajo${E.filtrado_turbio ? " · turbio" : ""}`;
  else if (E.agua_mL > 0) txt = E.sal_suelta_g > 0.05 ? "Mezcla: la sal todavía se ve" : "Mezcla lista: la sal se disolvió";
  else if (E.en_platillo.startsWith("papel")) txt = `Pesando ${E.en_platillo === "papel_sal" ? "sal" : "arena"}`;
  else if (E.agua_probeta > 0) txt = `Probeta con agua`;
  ponerTexto("estado", txt);
  // los tres brazos: con la balanza en pantalla
  const verBrazos = ["brazos", "balanza", "frascos"].includes(vistaNormal) || (guiaActual && /^pesa_/.test(guiaActual.control || ""));
  $("brazos").hidden = !verBrazos || E.conocer;
  if (verBrazos) {
    ponerTexto("brazo-500", String(E.jinete_500)); ponerTexto("brazo-100", String(E.jinete_100)); ponerTexto("brazo-10", E.jinete_10.toFixed(2));
    const fiel = !s.fiel_quieto && Math.abs(s.desequilibrio) < 0.3 ? "el fiel se mueve…" : s.en_cero ? "fiel en la raya" : s.desequilibrio > 0 ? "fiel arriba: falta en las pesas" : "fiel abajo: sobra en las pesas";
    ponerTexto("fiel-txt", E.en_platillo === "la_capsula" && s.capsula_c > 40 ? "el fiel tiembla: la cápsula está caliente" : fiel);
    $("brazos").classList.toggle("tiembla", E.en_platillo === "la_capsula" && s.capsula_c > 40);
  }
  ponerTexto("a-gas", E.llave > 45 ? "Gas: cerrar" : "Gas: abrir");
  ponerTexto("a-aire", E.collarin > 30 ? "Aire: cerrar" : "Aire: abrir");
}
const vista3d = vigilarVista3d({ nombre: "la vista 3D de la mesa", lienzo: () => renderer.domElement, debeVerse: () => $("cargando").hidden });
let tAnt = 0;
let CUADROS = 0;
let LISTA = false;      // hasta que la mesa está acomodada no se dibuja: ese cuadro no servía y dejaba ocupada a la tarjeta gráfica
let remedir = false;    // el lienzo cambió de tamaño: medirlo lo borra, así que se mide aquí, justo antes de pintar
function cuadro(t) {
  if (remedir) { remedir = false; ajustar(); CAM?.limites(); if (!orbitado && !viaje) ponerCamara(poseVista(vistaNormal)); }
  if (!LISTA) return;
  CUADROS++;
  const dt = Math.min(100, t - (tAnt || t)) / 1000; tAnt = t;
  if (CAM) CAM.revisar(t);
  if (TLA?.cuadro(t)) { sucio = true; if (!TLA.cambiando) marcarNivel(); }      // cambio de nivel: entra en un cuadro sin dedo
  if (FUEGO?.cuadro(t)) sucio = true;
  if (MQ) { if (MQ.paso(dt)) sucio = true; if (GIROS.paso(dt)) sucio = true; sincronizarMechero(); }
  if (L && fisica(dt, t)) sucio = true;      // la balanza, la piseta y el filtro no esperan a que cargue el mechero (antes iba dentro de «if (MQ)»)
  if (MQ) {
    if (E.encendido) { tQuieto += dt; if (tQuieto > SOLO_S) { tQuieto = 0; pulso("e_solo"); } } else tQuieto = 0;
  }
  if (MQ && CERILLO.paso(dt)) sucio = true;
  if (CERILLO.pasoChispa(dt)) sucio = true;
  if (MQ) CERILLO.izquierda(MANO_IZQ);
  if (MANO.paso(dt)) sucio = true;
  if (MANO_IZQ.paso(dt)) sucio = true;
  if (papelVuela) { if (t - papelVuela.t0 > 700) papelVuela = null; sucio = true; }
  if (viaje) {
    const k = Math.min(1, (t - viaje.t0) / viaje.dur), e = suave(k);
    camara.position.lerpVectors(viaje.p0, viaje.p1, e);
    const meta = V3().lerpVectors(viaje.q0, viaje.q1, e);
    controles.target.copy(meta); camara.lookAt(meta);
    if (k >= 1) { viaje = null; quitarInercia(controles); }
    sucio = true;
  } else if (controles?.update()) sucio = true;
  // la cámara nunca baja de la mesa (mono de A, 17 dic: con dos y tres dedos llegó a quedar abajo de la mesa)
  if (camara.position.y < 0.01) { ponerCamara({ p: camara.position.clone().setY(0.01), t: controles.target }); sucio = true; }
  // «Ver todo» se vuelve a ajustar si cambió la franja libre (se abrió Guíame, giró el cel, salió la pista)
  if (!viaje && !gesto && vistaNormal === "completa" && !orbitado && !REC.activo && t - tAjusteTodo > 600) {
    tAjusteTodo = t;
    const p = verTodo();
    if (otraPose(p)) viajar(p, 380);
  }
  apartarPorque(t);
  if (!sucio) return;
  sucio = false;
  if (raices.balanza) colocarTodo(dt);
  const s = estado();
  if (GUIAME) {
    ERRORES.revisar(s);
    GUIAME.evaluar(s); porquePaso(s);
    const a = GUIAME.G.activa ? GUIAME.actual(s) : null;
    guiaActual = a ? { control: a.control, id: a.paso.id } : null;
    encuadrarPaso();
    demoDelPaso();
    if (PRUEBA?.reto.activo) PRUEBA.revisar(s);
  }
  sincronizarUI(s);
  if (MQ) { MQ.dibujar(t); GIROS.pintar(partes); }
  for (const [c, r] of Object.entries(realces)) { const ms = guiaActual?.control === c && !PASOS_MIRAR.has(guiaActual.id) ? new Set(mallasFlecha(c)) : null; for (const m of r.mallas) m.visible = !!ms?.has(m); }
  SENAL?.apuntar(guiaActual && realces[guiaActual.control] && !REC.activo && !PASOS_ESPERA.has(guiaActual.id) ? mallasFlecha(guiaActual.control) : null);
  if (RES?.actual()) RES.material.uniforms.uGrosor.value = 0.0009 + 0.0005 * (0.5 + 0.5 * Math.sin(t / 260));
  uAtenuar.value = RES?.actual() ? 1 : 0;
  camara.updateMatrixWorld();
  uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse);
  if (TLA) TLA.dibujar(escena, camara); else renderer.render(escena, camara);
  hallar?.(s);
  CAL.cuadro(t);
  if (!DEDOS.size) vista3d(t);      // lee la pantalla y detiene un giro: espera a que se levante el dedo
  SENAL?.colocar(); RES?.colocar();
  if (FINO) {                                          // la lupa del modo fino: con la piseta en la probeta y el agua cerca de 50 mL
    const ver = posePiseta.k >= 1 && !E.conocer && !E.papel_en_embudo, m = ver ? aPantalla(V3(LUGAR.probeta.x, TABLA_PROBETA[0][1] + 50 * 0.001913, LUGAR.probeta.z)) : null;
    FINO.ver(ver, m && { x: m.x - 78, y: m.y - 24 });
  }
  if (RES?.actual() || E.encendido || E.echando || E.vertiendo || poseA.k || poseB.k || poseProbeta.k || poseCuchara.k || posePiseta.k || AUTO || gesto?.pell || !E.fiel_quieto || (cP && cP.volumen > 0.01) || (cC && cC.temperatura > AMBIENTE)) sucio = true;
}

// ---------------------------------------------------------------- arranque
let iniciado = false;
// leer el paquete del mechero y crear sus materiales detenía el giro si llegaba a la mitad: se arma con el dedo levantado (tope, 5 s)
const DEDOS = new Set();
addEventListener("pointerdown", (e) => DEDOS.add(e.pointerId), true);
for (const n of ["pointerup", "pointercancel"]) addEventListener(n, (/** @type {any} */ e) => DEDOS.delete(e.pointerId), true);
const sinDedo = () => new Promise((listo) => { const t0 = performance.now(), ver = () => { if (!DEDOS.size || performance.now() - t0 > 5000) listo(0); else setTimeout(ver, 80); }; ver(); });
function iniciar() {
  if (iniciado) return;
  iniciado = true;
  $("b-sonido").hidden = false; $("portada").hidden = true; $("escena").hidden = false;
  $("lienzo").appendChild(renderer.domElement);
  ajustar();
  new ResizeObserver(() => { remedir = true; }).observe($("lienzo"));
  controles = new OrbitControls(camara, renderer.domElement);
  Object.assign(controles, { enableDamping: true, enablePan: false, minDistance: 0.08, maxDistance: 2.6, maxPolarAngle: 1.52, rotateSpeed: 0.8 });
  controles.addEventListener("start", () => { orbitado = true; tocoAlgo(); });
  SENAL = crearSenal({ contenedor: $("escena"), camara, lienzo: renderer.domElement });
  CAM = crearCamara({ camara, controles, lienzo: renderer.domElement, mallas: () => tocables, volver: () => irA("completa"),
    lejos: () => { const p = poseVista("completa"); return p.p.distanceTo(p.t); },
    marco: true, cambio, activo: () => !viaje && !gesto, libre: (ev) => !bajoElDedo(ev) && !(E.conocer && parteEn(ev)),
    // el pellizco es de la pieza solo en la cápsula con las pinzas en el borde y en el cono de papel que se abre con dos dedos
    dosDedosDePieza: () => !!gesto && (!!gesto.pell || (gesto.dobla === "doblar" && E.dobleces === 2)) });
  ROTULOS.sal = rotuloTextura("Sal"); ROTULOS.arena = rotuloTextura("Arena");
  irA("completa", true);
  conectarToques();
  const cargador = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  TLA = crearPintor(nivelesMesa, cargador, { calidad: CAL, previo: { ligera: mesaPrevia } });
  TLA.eleccion = (new URLSearchParams(location.search).get("calidad") || leerAjuste("calidad")) === "deluxe" ? "deluxe" : CAL.forzada ? (CAL.nivel === "ligera" ? "ligera" : "alta") : "auto";
  $("nivel-sel").addEventListener("click", (e) => { const b = e.target.closest("button[data-nivel]"); if (b) { TLA.elegir(b.dataset.nivel).then(marcarNivel, marcarNivel); marcarNivel(); cambio(); } });
  renderer.domElement.addEventListener("webglcontextlost", () => { TLA.contextoPerdido(); FUEGO?.contextoPerdido(); });
  renderer.domElement.addEventListener("webglcontextrestored", () => { TLA.contextoDevuelto(); FUEGO?.contextoDevuelto(); cambio(); });
  Promise.all([TLA.empezar(), datosPrevios, sustanciasPrevias]).then(([, datos, sus]) => {
    L = datos; window.__separacion.L = L;
    S = indiceSustancias(sus); nuevosContenidos();
    FICHAS = L.datos.partes.map((p) => ({ nodo: p.nodo, f: [p.nombre, p.para_que, p.como, p.error] }));
    prepararModelos();
    prepararKit();
    empezarDe(null);
    $("cargando").hidden = true;
    irA("completa", true);
    cambio();
    limitarTexturas(escena, CAL.p.texturas);
    soloLigera(TLA); rearmar();
    LISTA = true;
    document.dispatchEvent(new Event("separacion-listo"));
    // segunda etapa: se pide hasta aquí para no quitarle red al arranque
    // su nivel no lo decide él: arranca en ligera y sigue a la mesa (seguirMesa)
    const baja = fetch("fuego/" + nivelesFuego.niveles.ligera.archivo).then((r) => { if (!r.ok) throw new Error("modelo del mechero"); return r.arrayBuffer(); }), codigo = Promise.all([import("../mechero/quemador.js"), import("../mechero/mandos.js")]);
    FUEGO = crearPintor(nivelesFuego, cargador, { base: "fuego/", previo: { ligera: baja }, calidad: { nivel: "ligera", forzada: true, deteccion: null, get p() { return CAL.p; } } });
    Promise.all([codigo, baja]).then(sinDedo).then(() => Promise.all([codigo, FUEGO.empezar()])).then(([[q, m]]) => { prepararFuego(q.crearQuemador, m.crearMandos); soloLigera(FUEGO); rearmar(); seguirMesa(); }).catch((e) => { aviso("No se pudo cargar el mechero: recarga la página."); reportar(e, "separacion"); });
    bienvenida({ clave: "separacion-bienvenida-v1", pieza: "un frasco, la piseta o el papel filtro", alCerrar: () => T.misterio({ alInvestigar: () => abrirGuia(true) }) });
    if (MANO.encendida) setTimeout(() => { MANO.cargar(); MANO_IZQ.cargar(); }, 800);   // después del arranque: no pesa en él
  }).catch((e) => { $("cargando").textContent = "No se pudo cargar la mesa."; reportar(e, "separacion"); });
  renderer.setAnimationLoop((t) => { try { cuadro(t); } catch (err) { reportar(err, "separacion"); sucio = true; } });
}

// salir de la página con el mechero encendido es dejarlo solo
document.addEventListener("visibilitychange", () => { if (document.hidden && E.encendido && GUIAME) pulso("e_solo"); });
// botones
$("empezar").addEventListener("click", iniciar);
document.querySelectorAll("#vistas button").forEach((b) => b.addEventListener("click", () => irA(b.dataset.vista)));
$("a-manos").checked = MANO.encendida;
$("a-manos").addEventListener("change", (ev) => { for (const m of [MANO, MANO_IZQ]) { m.encender(ev.target.checked); if (ev.target.checked) m.cargar(); } cambio(); });
$("a-manos-estilo").value = MANO.estilo;   // ronda 2: Suave · Cristal · Holograma (se guarda en el teléfono)
$("a-manos-estilo").addEventListener("change", (ev) => { MANO.ponerEstilo(ev.target.value); MANO_IZQ.ponerEstilo(ev.target.value); cambio(); });
// controles alternativos (cerrados): lo mismo que con la mano en el 3D
$("a-p10-menos").addEventListener("click", () => moverPesa("pesa_10", E.jinete_10 - 0.1, true));
$("a-p10-mas").addEventListener("click", () => moverPesa("pesa_10", E.jinete_10 + 0.1, true));
$("a-p100-menos").addEventListener("click", () => moverPesa("pesa_100", E.jinete_100 - 10, true));
$("a-p100-mas").addEventListener("click", () => moverPesa("pesa_100", E.jinete_100 + 10, true));
$("a-echar").addEventListener("click", () => {
  const cual = E.sal_inicial_g > 0 ? "arena" : "sal";
  if (empezarEchar(cual)) { E.papel_g += E.papel_g < 8 ? 2 : 0.1; tocoAlgo(); }
});
// «Controles alternativos»: el mismo resultado que la cuchara (regresa una pizca al frasco)
$("a-papel").addEventListener("click", () => {
  if ((E.en_platillo === "papel_sal" || E.en_platillo === "papel_arena") && E.papel_g > 10.1) { E.papel_g = Math.max(0, E.papel_g - (E.papel_g > 10.6 ? 0.5 : 0.15)); E.fiel_quieto = false; SON.suena("polvo.recoge", { fuerza: 0.4 }); aviso("Regresaste una pizca al frasco.", 2200); tocoAlgo(); }
  else tocarPapelPesar();
});
$("a-piseta").addEventListener("click", () => { if (E.papel_en_embudo) tocarPiseta(); else if (empezarPiseta()) { E.agua_probeta = Math.min(100, E.agua_probeta + (E.agua_probeta < 44 ? 10 : 1)); tocoAlgo(); } });
$("a-probeta").addEventListener("click", () => { if (SOBRA_AGUA()) { E.agua_probeta = 50; SON.suena("probeta.tira", { fuerza: 0.4 }); aviso("Tiraste a la tarja el agua de más.", 2200); tocoAlgo(); } else if (poseProbeta.k === 0 && puedeProbeta()) { AUTO = { m: "probeta" }; SON.suena("agua.vierte", { fuerza: 0.35 }); tocoAlgo(); } });
$("a-agitar").addEventListener("click", () => { agitar(400, 1600); setTimeout(() => { E.revolviendo = false; cambio(); }, 1600); });
$("a-doblar").addEventListener("click", () => (E.dobleces < 3 ? tocarPapelFiltro() : tocarEmbudo()));
$("a-anillo").addEventListener("click", () => { E.altura_anillo = 0.19; tocoAlgo(); });
$("a-verter").addEventListener("click", () => {
  const de = cA.volumen > 0.5 ? "A" : "B";
  if (AUTO || (de === "A" ? !empezarVerterA() : !empezarVerterB())) return;
  AUTO = { m: de, hasta: Math.max(0, (de === "A" ? cA : cB).volumen - 10) };
});
$("a-capsula").addEventListener("click", () => { if (E.pinzas === "en_capsula") { E.capsula = "azulejo"; E.pinzas = "mesa"; tocoAlgo(); } else if (E.pinzas === "junto") { E.pinzas = "en_capsula"; E.agarre_flojo = false; tocoAlgo(); } else tocarCapsula(); });
$("a-cerillo").addEventListener("click", () => { if (E.cerillo === "guardado") CERILLO.rasparCerillo(); else MQ?.acercarCerillo(); tocoAlgo(); });
$("a-gas").addEventListener("click", () => { MQ?.gas(); tocoAlgo(); });
$("a-aire").addEventListener("click", () => { MQ?.aire(); tocoAlgo(); });
$("a-pinzas").addEventListener("click", () => { if (E.capsula !== "rota") { E.pinzas = "en_capsula"; E.agarre_flojo = false; tocoAlgo(); } });
$("a-bote").addEventListener("click", () => { if (E.papel_en_embudo && cA.volumen < 1 && cP.volumen <= retenido() + 0.5) { E.papel_filtro = "bote"; tocoAlgo(); } });
$("b-guia").addEventListener("click", () => abrirGuia(!GUIAME?.G.activa));
$("pasos-cerrar").addEventListener("click", () => abrirGuia(false));
$("pasos-barra").addEventListener("click", () => { const v = !$("pasos").classList.contains("desplegada"); $("pasos").classList.toggle("desplegada", v); $("pasos-barra").setAttribute("aria-expanded", String(v)); });
$("pasos-min").addEventListener("click", () => $("pasos").classList.add("minimizada"));
$("pasos-pastilla").addEventListener("click", () => $("pasos").classList.remove("minimizada"));
$("b-conocer").addEventListener("click", () => modoConocer());
$("b-usar").addEventListener("click", () => modoConocer(false));
$("b-recorrido").addEventListener("click", abrirRecorrido);
$("rec-ant").addEventListener("click", () => irParte(REC.i - 1));
$("rec-sig").addEventListener("click", () => irParte(REC.i + 1));
$("ficha-cerrar").addEventListener("click", () => { if (REC.activo) salirRecorrido(); else { $("ficha").hidden = true; RES.quitar(); } });
$("b-prueba").addEventListener("click", () => PRUEBA?.abrir(true));
$("prueba-cerrar").addEventListener("click", () => PRUEBA?.abrir(false));
$("b-resumen").addEventListener("click", () => abrirResumen(true));
$("resumen-ok").addEventListener("click", () => abrirResumen(false));
$("resumen-cerrar").addEventListener("click", () => abrirResumen(false));
$("resumen-nueva").addEventListener("click", () => { sesion.reiniciar(); T.olvidar(); abrirResumen(true); });
$("aviso-cerrar").addEventListener("click", limpiarAvisos);
$("b-sonido").addEventListener("click", () => { const on = alternarSonido(); $("b-sonido").dataset.activo = String(on); $("b-sonido").setAttribute("aria-label", on ? "Silenciar" : "Activar sonido"); });

// solo para capturas y pruebas automáticas
const PUNTO = {     // dónde se toca cada control (mundo): sobre la pieza, de frente
  pesa_10: () => partes.balanza_jinete_10g.getWorldPosition(V3()), pesa_100: () => partes.balanza_jinete_100g.getWorldPosition(V3()), pesa_500: () => partes.balanza_jinete_500g.getWorldPosition(V3()),
  frasco_sal: () => pz.frasco_sal.localToWorld(V3(0, 0.03, 0.02)), frasco_arena: () => pz.frasco_arena.localToWorld(V3(0, 0.03, 0.02)),
  papel_pesar: () => pz.papel_pesar.localToWorld(V3(0.022, 0.002, 0.022)), piseta: () => pz.piseta.localToWorld(V3(0, 0.06, 0.02)),
  probeta: () => raices.probeta.localToWorld(V3(0, 0.15, 0.01)), agitador: () => raices.agitador.localToWorld(V3(0, E.agitador === "guia" ? 0.15 : 0.15, 0)),
  papel_filtro: () => (E.papel_en_embudo && E.papel_filtro === "embudo" ? raices.embudo.localToWorld(V3(0, 0.12, 0.02)) : pz.papel_filtro.localToWorld(V3(0, E.dobleces >= 3 ? 0.03 : 0.002, E.dobleces >= 2 ? 0.015 : 0))),
  embudo: () => raices.embudo.localToWorld(V3(0, 0.115, 0.025)), anillo: () => partes.soporte_anillo.localToWorld(V3(0.03, 0, 0.11 + 0.02)),
  vaso_mezcla: () => raices.vasoA.localToWorld(V3(0.02, 0.06, 0.03)), vaso_filtrado: () => raices.vasoB.localToWorld(V3(-0.02, 0.07, -0.03)),
  capsula: () => raices.capsula.localToWorld(V3(0, 0.02, 0.035)), tela: () => partes.tripie_tela.localToWorld(V3(0.03, 0, 0.03)),
  pinzas: () => raices.pinzas.localToWorld(V3(-0.06, 0.005, 0)), cerillo: () => (E.cerillo === "guardado" ? partes.mechero_caja_cerillos.localToWorld(V3(0, 0.008, 0)) : MQ.cabezaMundo()),
  gas: () => partes.mechero_llave_palanca.localToWorld(V3(0.02, 0.004, 0)), aire: () => partes.mechero_collarin.localToWorld(V3(0, 0.01, 0)),
};
window.__separacion = {
  tla: () => TLA, fuego: () => FUEGO, cambiandoNivel,
  sonda3d: () => { TLA.dibujar(escena, camara); return vista3d(performance.now(), true).ultima; },
  campoDebe: () => false,
  E, estado, empezarDe, abrirGuia, abrirResumen, modoConocer, ficha, abrirRecorrido, irA, irParte, aviso, refiltrar, responder,
  contenidos: () => ({ A: cA, P: cP, B: cB, C: cC }), mesa: () => MESA,
  tlamatini: () => T, cuaderno: () => C, porque: () => PQ,
  guia: () => ({ activa: GUIAME?.G.activa, paso: GUIAME?.G.paso, de: L?.guiame.length, id: L?.guiame[GUIAME?.G.paso]?.id || null, control: guiaActual?.control || null }),
  irPaso(k) { GUIAME.G.paso = k; GUIAME.G.marcados = k; cambio(); },
  prueba: () => PRUEBA, reto: () => PRUEBA?.actual()?.id, sesion: () => JSON.parse(JSON.stringify(sesion.datos())), guiasListas: () => GUIAS_LISTAS,
  fichas: () => FICHAS.length, seleccion: () => RES?.actual()?.nombre || null,
  puntoQue(p, sirve) {
    for (let r = 0; r <= 70; r += 4) for (let a = 0; a < (r ? 12 : 1); a++) {
      const x = Math.round(p.x + r * Math.cos(a * Math.PI / 6)), y = Math.round(p.y + r * Math.sin(a * Math.PI / 6));
      if (document.elementFromPoint(x, y) !== renderer.domElement) continue;
      const h = bajoElDedo({ clientX: x, clientY: y });
      if (h && sirve(h)) return { x, y };
    }
    return null;
  },
  pantallaControl(c) { camara.updateMatrixWorld(); const f = PUNTO[c]; if (!f) return null; return this.puntoQue(aPantalla(f()), (h) => h.control === c); },
  pantalla(que) {
    camara.updateMatrixWorld();
    { const pc = CERILLO.pantalla(que); if (pc) return pc; }
    if (que === "boca") return aPantalla(MQ.puntoBoca().clone());
    if (que === "llave_eje") return aPantalla(partes.mechero_llave_palanca.getWorldPosition(V3()));
    // la punta del mango de la llave a cierto ángulo (grados en el plano de la mesa, como quemador.js); sin ángulo: donde está
    if (que.startsWith("llave_punta")) {
      const pal = partes.mechero_llave_palanca, piv = pal.getWorldPosition(V3()), d = pal.localToWorld(V3(1, 0, 0)).sub(piv);
      const g = que.includes(":") ? +que.split(":")[1] * Math.PI / 180 : Math.atan2(d.z, d.x);
      if (!que.includes(":")) return { grados: g * 180 / Math.PI, ...aPantalla(piv.clone().add(V3(Math.cos(g) * 0.038, 0.004, Math.sin(g) * 0.038))) };
      return aPantalla(piv.clone().add(V3(Math.cos(g) * 0.038, 0.004, Math.sin(g) * 0.038)));
    }
    if (que === "bote") return aPantalla(V3(LUGAR.bote.x, 0.08, LUGAR.bote.z));
    if (que === "tarja") return aPantalla(V3(LUGAR.tarja.x, 0.01, LUGAR.tarja.z));
    if (que === "azulejo") return aPantalla(V3(LUGAR.azulejo.x, 0.01, LUGAR.azulejo.z));
    if (que === "platillo") return aPantalla(centroPlatillo().clone());
    if (que === "boca_embudo") return aPantalla(bocaEmbudo());
    if (que === "punta_guia") return aPantalla(puntaGuia());
    if (que === "tela_tripie") return aPantalla(centroTela());
    if (que === "borde") return aPantalla(bordeCapsula());
    if (que === "centro_capsula") return aPantalla(centroCapsula());
    if (que === "collarin") return aPantalla(partes.mechero_collarin.getWorldPosition(V3()));
    if (que === "marca50") return aPantalla(V3(LUGAR.probeta.x, TABLA_PROBETA[0][1] + 50 * 0.001913, LUGAR.probeta.z));
    return null;
  },
  // ¿se ve lo que el paso pide tocar? la pieza dentro del lienzo, tocable, sin botón encima, y la flecha sobre ella
  aLaVista(c = guiaActual?.control) {
    if (!c || !realces[c]) return null;
    const p = this.pantallaControl(c), r = renderer.domElement.getBoundingClientRect();
    const [x0, y0, x1, y1] = cajaDePieza(c), b = botonPorque();
    const f = SENAL?.el && !SENAL.el.hidden ? SENAL.el.getBoundingClientRect() : null;
    const punta = f && { x: f.left + f.width / 2, y: f.bottom };
    const flecha = punta ? punta.x >= x0 - 12 && punta.x <= x1 + 12 && punta.y >= y0 - 40 && punta.y <= y1 : null;
    const dentro = !!p && p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom;
    return { c, dentro, tocable: !!p, tapada: !!b && encima([x0, y0, x1, y1], b), libre: !!p && document.elementFromPoint(p.x, p.y) === renderer.domElement, flecha,
      punta: punta && [Math.round(punta.x), Math.round(punta.y)], pieza: [x0, y0, x1, y1].map(Math.round), x: p ? Math.round(p.x) : null, y: p ? Math.round(p.y) : null };
  },
  // la escala de una pesa en pantalla: cuántos px (dx, dy) recorren de 0 al máximo
  ejePesa(c) { camara.updateMatrixWorld(); const e = ejeDePesa(c), l2 = e.ux * e.ux + e.uy * e.uy || 1; return { dx: e.ux / l2, dy: e.uy / l2, max: PESAS[c].max, v: E[PESAS[c].v] }; },
  bajo: (x, y) => bajoElDedo({ clientX: x, clientY: y }),
  // gestos (kit/gestos.js): poses de lo que la mano lleva, el camino en pantalla de cada cosa y el estado de cada gesto
  vista: () => vistaNormal, mano: () => MANO.estado(), manoIzq: () => MANO_IZQ.estado(), chispas: () => CERILLO.cuenta().chispas, demos: () => [...DEMOS_HECHOS],
  manos: () => ({ A: { ...poseA }, B: { ...poseB }, probeta: { ...poseProbeta }, cuchara: { ...poseCuchara }, piseta: { ...posePiseta }, papel: { ...posePapel }, contraluz, auto: AUTO && { ...AUTO } }),
  camino(m) { camara.updateMatrixWorld(); const I = GI[m]; return { ...CAMINOS[m](), sentido: SENTIDOS[m] ?? 0, fase: I.fase, k: I.k, u: I.u, flujo: I.flujo, golpe: I.golpe }; },
  pellizco: () => ({ activo: PELL.activo, apriete: +PELL.apriete.toFixed(2), agarre: PELL.agarre, dedos: PELL.ids().length }),
  fino: () => ({ visible: FINO.visible(), cerca: FINO.cerca, factor: +FINO.factor().toFixed(2), caja: FINO.visible() ? (({ x, y, width, height }) => ({ x, y, width, height }))(FINO.el.getBoundingClientRect()) : null }),
  raspar: () => ({ hecho: CERILLO.RASPA.hecho, vMax: +CERILLO.RASPA.vMax.toFixed(2), vLija: +CERILLO.RASPA.vLija.toFixed(2), fase: CERILLO.CER.fase }), giros: () => ({ gas: { tope: GIROS.gas.tope, girado: Math.round(GIROS.gas.girado) }, aire: { tope: GIROS.aire.tope, girado: Math.round(GIROS.aire.girado) } }),
  vibraciones: () => (window.__vibraciones || []).length,
  ultimoGesto: () => ULTIMO,
  // de la punta de las pinzas al borde de la cápsula (mm), cuánto están abiertas (rad) y entre qué radios queda cada punta abajo del borde (la pared va de 37.5 a 40)
  pinzasMide: () => { const v = V3(), p = raices.pinzas; p.updateMatrixWorld(true); let x = -Infinity; for (const n of ["pinzas_brazo_a", "pinzas_brazo_b"]) partes[n].traverse((/** @type {any} */ o) => { if (!o.isMesh || o.material?.visible === false) return; const a = o.geometry.attributes.position; for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld); const l = p.worldToLocal(v.clone()).x; if (l > x) x = l; } });
    return { mm: +(p.localToWorld(V3(x, 0.0014, 0)).distanceTo(bordeCapsula()) * 1000).toFixed(1), abre: +(partes.pinzas_brazo_b.rotation.y * 2).toFixed(3), a: puntaRadio("a"), b: puntaRadio("b") }; },
  gesto: () => gesto && { control: gesto.control || null, conocer: !!gesto.conocer, id: gesto.id },
  orbita: () => ({ enabled: controles.enabled, punteros: controles._pointers?.length ?? null, estado: controles.state ?? controles._state ?? null }),
  liquidos: () => Object.fromEntries(Object.entries({ A: LA, B: LB, P: LP, C: LC }).map(([k, q]) => [k, { v: +q.volumen.toFixed(2), cap: +q.cap.toFixed(2), total: +q.total.toFixed(1), inc: +q.inclinacion.toFixed(2) }])),
  rayos: (x, y) => { rayo({ clientX: x, clientY: y }); return rc.intersectObjects(tocables, false).slice(0, 6).map((h) => [h.object.name || h.object.userData.nombre, nombreDe(h.object), tipoDe(h.object), +h.distance.toFixed(3), visibleArriba(h.object)]); },
  listo: () => !!GUIAME && !!MQ, cambio, sonido: sonidoActivo, mq: () => MQ,
  cam: () => camara.position.toArray().map((v) => +v.toFixed(5)), viajando: () => !!viaje, camaraKit: () => CAM, cortadas: () => CAM.cortadas({ evitar: evitar() }), calidad: () => CAL.nivel,
  orilla: () => orillaDe([LPR, LA, LB, LP, LC]),
  info: () => renderer.info.render, cuadros: () => CUADROS,
};
if (CAPTURA && CAPTURA !== "frio") iniciar();
