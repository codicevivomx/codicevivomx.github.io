// Demo del microscopio estereoscópico: el primer instrumento hecho con el kit (../kit/). Modelo: estereoscopio.glb
// (../../modelos/estereoscopio/fuentes/modelar.py), nodos «estereo_*» con el pivote en su eje (glTF: Y arriba, el frente
// hacia +Z). Datos (partes, controles, Guíame, cuidado, errores, preguntas, reto): estereoscopio.json, con la forma de
// plantilla/datos-instrumentos/ (carril C), leído por ../kit/datos.js.
//
// Se maneja como el de verdad (Velab VE-S1, escolar): perillas de enfoque (cremallera), selector 2×/4×, tubos que se
// abren para tus ojos, anillo de dioptrías en el ocular izquierdo, luz de arriba y de abajo con su interruptor y placa
// blanca, negra o de cristal. Por los oculares: imagen derecha (no al revés), campo de 10 mm a 20× y 5 mm a 40×, dos
// círculos si los tubos no están a la medida de tus ojos y un ojo borroso si el anillo de dioptrías está movido.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { contorno, materialRealce, uSolVista, uAtenuar } from "../kit/npr.js";
import { sonidoActivo, vibrar, luzLED } from "../kit/sonido.js";
import { crearSonido } from "../kit/caquiztli.js";
import { leer as ajuste, reflejarEnPagina } from "../kit/ajustes.js";
// 17 dic · Caquiztli (docs/sonido.md §0): la pieza dice qué pasó y el motor elige el sonido por material y acción
// (eventos y etiquetas en kit/sonidos/eventos.js). Volumen, vetos y ajustes de vista salen de kit/ajustes.js.
const S = crearSonido({ pieza: "estereoscopio" });
reflejarEnPagina();
import { cargarDatos } from "../kit/datos.js";
import { crearTlahcuilo } from "../kit/tlahcuilo.js";
import { conTintaLimpia } from "../separacion/tinta-deluxe.js";
import { ponerLogotipo } from "./logotipo.js";
import NIVELES from "./niveles.json" with { type: "json" };
import { crearResaltado, llenarFicha } from "../kit/resaltado.js";
import { crearGuiame, crearTlamatini } from "../kit/guiame.js";
import { crearCuaderno } from "../kit/cuaderno.js";
import { leerTacto } from "../kit/tacto.js";
import { crearControles, limitarVibracion, VIBRA } from "../kit/maitl-controles.js";
import { crearMundo } from "../kit/ollin/nucleo.js";
import { optica } from "../kit/ollin/optica.js";
import TACTO from "./tacto.json" with { type: "json" };
import OPTICA from "./optica.json" with { type: "json" };
import { crearPrueba } from "../kit/prueba.js";
import { crearSesion, filasResumen, llenarResumen } from "../kit/evidencia.js";
import { crearPerilla, girarPerilla } from "../kit/perillas.js";
import { crearCamara, encuadrar, quitarInercia } from "../kit/camara.js";
import { crearDedos, foto } from "../kit/dedos.js";
import { ordenarToques, pxPorMetro, aPantalla, MIN_PX } from "../kit/toques.js";
import { crearCalidad, limitarTexturas, detalleLejano, contornosChicos } from "../kit/calidad.js";
import { crearSenal } from "../kit/senal.js";
import { MUESTRAS, pintarCapa } from "./muestras.js";
import { FOTOS, cargarFoto, fotoLista, limiteFoto, lupaMaxima, pintarFoto, miniatura } from "./foto-campo.js";
import { instalarAvisos, reportar } from "../kit/aviso-error.js";
import { contexto2d, lienzoBlando, prenderSeguro, seguro, soltar, vigilarNegro, vigilarVista3d } from "../kit/lienzo-seguro.js";
instalarAvisos("estereoscopio");
// la bienvenida (primera visita) no hace falta para arrancar: se pide cuando el instrumento ya está (estándar §16)
const bienvenida = (o) => import("../kit/bienvenida.js").then((m) => m.bienvenida(o)).catch((err) => reportar(err, "bienvenida"));

const $ = (id) => document.getElementById(id);
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
const suave = (k) => k * k * (3 - 2 * k);
const CAPTURA = new URLSearchParams(location.search).get("captura");
const modeloPrevio = fetch(NIVELES.niveles.ligera.archivo).then((r) => { if (!r.ok) throw new Error("modelo"); return r.arrayBuffer(); });
const datosPrevios = cargarDatos("estereoscopio.json");

// ---------------------------------------------------------------- Ollin: la óptica (optica.json, «verificar» en sus fuentes)
// La mano mueve la altura y la torreta; Ollin dice cuánto aumenta, qué tanto campo se ve, a qué altura enfoca y si está en foco.
const FICHA = OPTICA.optica, OL = crearMundo({ modulos: [optica], calibracion: {}, semilla: 1 });
OL.optico("estereo", FICHA);
const LENTES = Object.fromEntries(FICHA.objetivos.map((o, i) => { OL.optico("estereo", { objetivo: i }); OL.darPasos(1); const v = OL.ver("estereo"); return [o.aumento, { i, campo: v.campo_mm, prof: v.profundidad_campo_um / 1000, total: v.aumento_total }]; }));
const WD = FICHA.objetivos[0].distancia_trabajo_mm;      // mm: altura de los objetivos sobre lo que se enfoca (distancia de trabajo del modelo)
const MM_VUELTA = 18;            // mm de subida por vuelta de las perillas
const PROF = { 2: LENTES[2].prof, 4: LENTES[4].prof };   // profundidad de foco (mm) a 20× y 40×
const GIRO_4X = Math.PI / 2;     // los dos pares de lentes de la torreta están a 90°: 2× a 0°, 4× a +90°
// focos LED (ficha VE-S1); el blanco neutro es suposición: la ficha no da el tono
const LED_ON = new THREE.Color("#fbfdff"), LED_OFF = new THREE.Color("#c3c8cd"), LUZ_ABAJO = "#f6f9ff";
const CAMPO = (aum) => LENTES[aum]?.campo ?? FICHA.ocular.campo_mm / aum;   // mm

const E = {
  aumento: 2, altura: 72, ipd: 70, dioptria: 2.5, luz_arriba: false, luz_abajo: false, placa: "blanca", muestra: "hormiga", lupa: 1,
  ojo: "ninguno", ojo_alumno: 60, sx: 0, sy: 0, mancha: false, limpio: false, funda: false,
  modo: "normal", conocer: false, selVis: 0, placaGiro: 0,
};
const INICIAL = { ...E };
let L = null;                    // datos del instrumento (kit/datos.js)

// estado para las condiciones del archivo de datos (variables + lo que calcula la página)
let mesaOL = "", VE = /** @type {any} */ ({});
function aOllin(top) {                                    // la mano → el mundo: subir los objetivos es alejar de ellos la muestra
  const k = `${E.aumento}|${E.altura}|${top}|${E.luz_arriba}`;
  if (k !== mesaOL) { mesaOL = k; OL.optico("estereo", { objetivo: LENTES[E.aumento].i, platina_um: (top + WD - E.altura) * 1000, lampara: E.luz_arriba ? 1 : 0 }); OL.darPasos(1); VE = { ...OL.ver("estereo") }; }
  return VE;
}
function estado() {
  const m = MUESTRAS[E.muestra], top = m.capas[m.capas.length - 1], v = aOllin(top);
  const s = { ...E, enfocado_der: v.en_foco, enfocado: v.en_foco && Math.abs(E.dioptria) <= 0.5, foco_mm: top - v.desenfoque_um / 1000 };
  return L ? Object.assign(L.derivar(s), { aumento_total: v.aumento_total, campo_mm: v.campo_mm }) : s;
}

// ---------------------------------------------------------------- escena
// calidad automática (kit/calidad.js, estándar §16): en un cel débil baja la resolución del lienzo y del campo, el grano,
// las texturas y el detalle lejano; los controles, la física, el Guíame y los sonidos son los mismos en las tres calidades
/** @type {any} Tlahcuilo: el dueño de cómo se ve el instrumento en cada nivel */
let TLA = null;
const CAL = crearCalidad({ alCambiar: (p, Q) => {
  TLA?.alCambiarCalidad(Q.nivel, Q.historia.at(-1)?.razon || "calidad");     // cambia de pintura, sin recargar
  renderer.setPixelRatio(dprLienzo());
  if (escena.children.length) { contornosChicos(escena, p.contornoMin); ajustar(); ladoOjo = 0; cambio(); }
} });
const renderer = new THREE.WebGLRenderer({ antialias: CAL.p.antialias, alpha: true, preserveDrawingBuffer: CAPTURA === "portada" });
renderer.setPixelRatio(dprLienzo());
renderer.setClearColor(0x000000, 0);
// 11 dic (cel de Gato): el 3D chico de los oculares se dibuja a la resolución real de la pantalla (hasta 3 px por px de
// CSS), sea cual sea la calidad automática: en «ligera» se veía borroso. Es chico: cuesta poco.
function dprLienzo() { return E.modo === "ocular" ? Math.min(globalThis.devicePixelRatio || 1, 3) : Math.max(CAL.dpr(), Math.min(globalThis.devicePixelRatio || 1, 1.5)); }      // en ligera, 1.5: a 1 las letras del cuerpo («20X · 40X») no se leían. Solo se dibuja cuando algo cambia
const escena = new THREE.Scene();
const camara = new THREE.PerspectiveCamera(30, 1, 0.005, 10);
const SOL = new THREE.Vector3(-0.5, 0.78, 0.55).normalize();
let controles, CAM = null, SENAL = null, viaje = null, vistaNormal = "completa", orbitado = false, sucio = true;
const cambio = () => { sucio = true; };

const VISTAS = {
  completa: { t: [0, 0.125, 0.005], d: [0.85, 0.55, 1], tam: 0.155 },   // §14: el instrumento llena la franja libre (antes 0.18: se veía chico junto al microscopio)
  enfoque: { t: [0.03, 0.16, -0.035], d: [1, 0.35, 0.45], tam: 0.08 },
  oculares: { t: [0, 0.2, 0.07], d: [0.35, 0.55, 1], tam: 0.08 },
  platina: { t: [0, 0.05, 0.02], d: [0.25, 1.1, 1], tam: 0.08 },
  luces: { t: [0, 0.035, 0.08], d: [0.25, 0.45, 1], tam: 0.11 },
};
// por los oculares: abajo de la imagen, el estereoscópico de cerca. El encuadre se calcula con las piezas que se usan
// (perillas de enfoque, selector de aumentos, tubos y oculares, anillo de dioptrías e interruptores de luz de la base):
// todas caben completas en el lienzo, mida lo que mida el celular. Se gira con el dedo; dos toques o «Ver todo» regresan.
const CERCA = { d: [0.62, 0.5, 1], margen: 0.9 };   // d: desde dónde se mira (frente, a la derecha y arriba) · margen: fracción del lienzo
const PIEZAS_CERCA = ["estereo_perilla_der", "estereo_perilla_izq", "estereo_selector", "estereo_tubo_der", "estereo_tubo_izq",
  "estereo_ocular_der", "estereo_ocular_izq", "estereo_anillo_dioptrias", "estereo_interruptor_arriba", "estereo_interruptor_abajo"];
function poseCerca() {
  return encuadrar(camara, PIEZAS_CERCA.map((n) => partes[n]), CERCA.d, CERCA.margen) || { p: new THREE.Vector3(0.35, 0.4, 0.6), t: new THREE.Vector3(0, 0.13, 0), d: 0.75 };
}
// Guíame (10 dic, Gato no encontró las perillas en el paso de 4×): en cada paso la cámara encuadra la pieza que hay que
// tocar, con algo alrededor para ubicarla. De cerca (oculares): piezas y desde dónde se mira; en la vista normal: la vista.
const CERCA_PASO = {
  enfoque: { piezas: ["estereo_perilla_der", "estereo_selector"], d: [1, 0.35, 0.55], margen: 0.62 },
  selector: { piezas: ["estereo_selector", "estereo_perilla_der", "estereo_tubo_der", "estereo_tubo_izq"], d: [0.45, 0.4, 1], margen: 0.7 },
  tubos: { piezas: ["estereo_tubo_der", "estereo_tubo_izq", "estereo_ocular_der", "estereo_ocular_izq"], d: [0.35, 0.6, 1], margen: 0.7 },
  dioptrias: { piezas: ["estereo_anillo_dioptrias", "estereo_ocular_izq", "estereo_ocular_der"], d: [-0.25, 0.55, 1], margen: 0.62 },
  interruptor_arriba: { piezas: ["estereo_interruptor_arriba", "estereo_interruptor_abajo", "estereo_platina"], d: [0.3, 0.5, 1], margen: 0.72 },
  interruptor_abajo: { piezas: ["estereo_interruptor_arriba", "estereo_interruptor_abajo", "estereo_platina"], d: [0.3, 0.5, 1], margen: 0.72 },
};
const VISTA_PASO = { placa: "platina", interruptor_arriba: "luces", interruptor_abajo: "luces", selector: "oculares", tubos: "oculares",
  enfoque: "enfoque", dioptrias: "oculares" };
function poseCercaPaso(control) {
  const c = CERCA_PASO[control];
  // solo las mallas propias de cada pieza (las de su contorno): el nodo del selector carga todo el cuerpo óptico y,
  // encuadrado con sus hijos, la cámara se alejaba hasta mostrar el instrumento entero
  const propias = c && c.piezas.flatMap((n) => Object.values(realces).flatMap((r) => r.mallas.filter((m) => m.userData.nodo === n)));
  return (propias?.length && encuadrar(camara, propias, c.d, c.margen)) || null;
}
if (CAPTURA === "portada") Object.assign(VISTAS.completa, { tam: 0.205, t: [0, 0.125, 0.01] });   // la imagen de la portada, con todo el instrumento
function distPara(tam) {
  const vfov = THREE.MathUtils.degToRad(camara.fov), hfov = 2 * Math.atan(Math.tan(vfov / 2) * camara.aspect);
  return tam / Math.sin(Math.min(vfov, hfov) / 2) * (camara.aspect < 1 ? 0.72 : 1.04);
}
/** la base y el letrero del cuerpo, como cajas (m, medidas en el .glb); el letrero sube y baja con el enfoque */
function cajasLuces() {
  const caja = (/** @type {number[]} */ m, /** @type {number[]} */ c) => { const o = new THREE.Mesh(new THREE.BoxGeometry(...m)); o.position.fromArray(c); return o; };
  const base = caja([0.16, 0.0433, 0.2047], [0, 0.02165, -0.002]), letrero = caja([0.053, 0.0147, 0.0083], [0, 0.0357, 0.0192]);
  partes.estereo_cabeza.updateWorldMatrix(true, false); partes.estereo_cabeza.localToWorld(letrero.position);
  return [base, letrero];
}
/** «Oculares» en celular: la misma mirada, solo más lejos, hasta que los dos tubos caben a lo ancho con aire. Si ya caben (a 360), no cambia */
function alejarATubos(/** @type {{ p: THREE.Vector3, t: THREE.Vector3 }} */ pose) {
  const tubos = [partes.estereo_tubo_der, partes.estereo_tubo_izq], v = new THREE.Vector3(), u = pose.p.clone().sub(pose.t), d0 = u.length();
  u.normalize(); const der = new THREE.Vector3(0, 1, 0).cross(u).normalize(), k = Math.tan(THREE.MathUtils.degToRad(camara.fov) / 2) * camara.aspect;
  const hace = (/** @type {number} */ margen) => {              // la distancia a la que el vértice más salido queda en `margen` de la media franja
    let d = 0;
    for (const o of tocables) {
      let q = o; while (q && !tubos.includes(q)) q = q.parent;
      if (!q) continue;
      o.updateWorldMatrix(true, false); const P = o.geometry.attributes.position;
      for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld).sub(pose.t); d = Math.max(d, Math.abs(v.dot(der)) / (margen * k) + v.dot(u)); }
    }
    return d;
  };
  return hace(1) <= d0 ? pose : { p: pose.t.clone().addScaledVector(u, hace(0.92)), t: pose.t };      // 0.92: siguen cabiendo con los tubos abiertos al tope (75 mm)
}
// Guíame en un cel bajito (360 × 640 y 360 × 740): bajo la tarjeta queda tan poco hueco que el kit encuadra sin contarla y la pieza quedaba
// detrás del texto. Aquí se acomoda en ese hueco, desde la misma mirada. La flecha va arriba si cabe; si no, entra de lado.
// El número es cuánto del hueco llena la pieza: las chicas dejan ver algo alrededor, para ubicarlas
const EN_HUECO = { tubos: 1, placa: 0.8, enfoque: 0.62, dioptrias: 0.55 };
let ladoGuia = "arriba";
function poseGuia() {
  ladoGuia = "arriba"; const c = guiaActual?.control;
  const L = renderer.domElement.getBoundingClientRect(), T = $("pasos"), q = T.getBoundingClientRect(), g = CAM?.medirMarco();
  if (E.modo !== "normal" || !EN_HUECO[c] || !realces[c] || !g || !q.height || L.width >= L.height || T.classList.contains("minimizada")) return null;
  const a = q.bottom - L.top, b = document.querySelector(".acciones").getBoundingClientRect().top - L.top, hueco = b - a;
  if (g.a >= a || hueco < 60) return null;                    // el kit ya contó la tarjeta: la vista de siempre sirve
  const AIRE = 10, conArriba = Math.min(hueco - AIRE, 2 * (hueco - 86));      // 86: la flecha mide 48 px, brinca 9 y va hasta 24 px arriba del centro de la pieza (kit/senal.js)
  if (conArriba < (hueco - AIRE) * 0.85) ladoGuia = "izquierda";
  const alto = ladoGuia === "arriba" ? conArriba : hueco - AIRE, ancho = L.width - (ladoGuia === "arriba" ? 90 : 185), cx = L.width / 2, cy = b - AIRE / 2 - alto / 2;
  const u = new THREE.Vector3(...VISTAS[VISTA_PASO[c]].d).normalize(), der = new THREE.Vector3(0, 1, 0).cross(u).normalize(), arr = u.clone().cross(der);
  const F = (g.b - g.a) / 2 / Math.tan(THREE.MathUtils.degToRad(camara.fov) / 2), medio = (g.a + g.b) / 2, v = new THREE.Vector3(), puntos = [];
  for (const m of mallasFlecha(c, u)) {
    m.updateWorldMatrix(true, false); const P = m.geometry.attributes.position;      // la silueta de verdad: sus cajas miden casi el doble y los tubos salían chicos
    for (let i = 0; i < P.count; i++) puntos.push(new THREE.Vector3().fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld));
  }
  const t = new THREE.Box3().setFromPoints(puntos).getCenter(new THREE.Vector3()); let d = 0.4;
  for (let k = 0; k < 24; k++) {                              // se mide dónde cae cada punto y se corrige: tamaño y lugar
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const e of puntos) { v.copy(e).sub(t); const z = Math.max(0.02, d - v.dot(u)), x = cx + v.dot(der) / z * F, y = medio - v.dot(arr) / z * F; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    t.addScaledVector(der, ((x0 + x1) / 2 - cx) / F * d).addScaledVector(arr, (cy - (y0 + y1) / 2) / F * d);
    d *= Math.min(1.6, Math.max(0.7, Math.max((x1 - x0) / ancho, (y1 - y0) / alto) / EN_HUECO[c]));
  }
  return { p: t.clone().addScaledVector(u, d), t };
}
function poseVista(n) {
  if (guiaActual && VISTA_PASO[guiaActual.control] === n) { const p = poseGuia(); if (p) return p; }
  // «Ver todo»: el instrumento entero, con aire, en la franja que dejan libre los botones y el letrero de abajo (kit/camara.js)
  if (n === "completa" && CAM && tocables.length) { const p = CAM.verTodo({ objetos: tocables, dir: VISTAS.completa.d, margen: 0.93 }); if (p) return p; }
  // «Luces» en celular: de la mesa al letrero «20X · 40X» del cuerpo, que quedaba detrás del título. En PC no hace falta
  if (n === "luces" && CAM && partes.estereo_cabeza && renderer.domElement.clientWidth < renderer.domElement.clientHeight) { const p = CAM.verTodo({ objetos: cajasLuces(), dir: VISTAS.luces.d, margen: 0.96 }); if (p) return p; }
  const v = VISTAS[n], t = new THREE.Vector3(...v.t);
  const pose = { p: t.clone().addScaledVector(new THREE.Vector3(...v.d).normalize(), distPara(v.tam)), t };
  return n === "oculares" && partes.estereo_tubo_der && tocables.length && renderer.domElement.clientWidth < renderer.domElement.clientHeight ? alejarATubos(pose) : pose;
}
function ponerCamara(pose) { camara.position.copy(pose.p); if (controles) { controles.target.copy(pose.t); controles.update(); } camara.lookAt(pose.t); }
function viajar(pose, dur) { if (!dur) { ponerCamara(pose); viaje = null; return; } viaje = { t0: performance.now(), dur, p0: camara.position.clone(), p1: pose.p, q0: controles.target.clone(), q1: pose.t }; }
function irA(n, inmediato = false) {
  ajustar(); orbitado = false; vistaNormal = n;
  document.querySelectorAll("#vistas button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.vista === n)));
  viajar(poseVista(n), inmediato ? 0 : 850);
}
const medida = { w: 0, h: 0 };
/** pone el lienzo al tamaño de su caja; true si cambió */
function ajustar() {
  const el = renderer.domElement.parentElement || $("lienzo"), w = el.clientWidth || innerWidth, h = el.clientHeight || innerHeight;
  cambio(); if (medida.w === w && medida.h === h) return false; medida.w = w; medida.h = h;
  renderer.setSize(w, h, false); renderer.domElement.style.width = `${w}px`; renderer.domElement.style.height = `${h}px`;
  camara.aspect = w / h; camara.updateProjectionMatrix(); return true;
}

// ---------------------------------------------------------------- modelo
const partes = {}, tocables = [], zonas = [], realces = {}, mats = {}, botones = {};
const CONTROL_DE_NODO = {
  estereo_perilla_der: "enfoque", estereo_perilla_izq: "enfoque", estereo_selector: "selector",
  estereo_tubo_der: "tubos", estereo_tubo_izq: "tubos", estereo_ocular_der: "tubos", estereo_ocular_izq: "tubos",
  estereo_anillo_dioptrias: "dioptrias", estereo_interruptor_arriba: "interruptor_arriba", estereo_interruptor_abajo: "interruptor_abajo",
  estereo_platina: "placa", estereo_pinza_der: "pinza", estereo_pinza_izq: "pinza",
};
// zonas de toque invisibles (más grandes que la pieza) para lo chico: [nodo, radio (m)]
const ZONAS = [["estereo_perilla_der", 0.024], ["estereo_perilla_izq", 0.024], ["estereo_interruptor_arriba", 0.014],
  ["estereo_interruptor_abajo", 0.014], ["estereo_selector", 0.036]];
const BASE = {};                 // posiciones y giros de armado

function parteDe(o) {
  while (o) { const n = L.alias[o.name] || o.name; if (L.fichas[n]) return n; o = o.parent; }
  return null;
}
function nodoDe(o) { while (o) { if (CONTROL_DE_NODO[o.name]) return o.name; o = o.parent; } return null; }

let muestra3d = null;
const GROSOR = { estereo_base: 0.0011, estereo_columna: 0.0011, estereo_soporte: 0.0011, estereo_cabezal: 0.001, estereo_cabeza: 0.0011, estereo_tubo_izq: 0.0009, estereo_tubo_der: 0.0009 };
const tieneFicha = (o) => { const n = L.alias[o.name] || o.name; return !!L.fichas[n]; };
/** Tlahcuilo cuelga las mallas de cada nivel de los mismos nodos. Aquí va solo lo que depende de esas mallas: lo que se toca, lo que se realza y lo que cambia de color en vivo. */
function crearPintor() {
  const cargador = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  for (const c of new Set(Object.values(CONTROL_DE_NODO))) realces[c] = { material: materialRealce(), mallas: [] };
  // los letreros grabados en gris azulado; el cuerpo, los cantos y la placa ya los pone kit/pintura.js
  const GRABADOS = /** @type {Record<string, string>} */ ({ grabado_blanco: "F2F4F8", grabado_crema: "C3CAD6" });
  const P = crearTlahcuilo({
    manifiesto: NIVELES, renderer: conTintaLimpia(renderer), escena, camara, calidad: CAL, pedirCuadro: cambio, sol: SOL,      // sol: la sombra sobre la mesa, la misma del microscopio (kit/sombra.js)
    previo: { ligera: modeloPrevio, alta: modeloPrevio, deluxe: modeloPrevio },      // es el mismo archivo: no se vuelve a bajar
    leer: (datos) => new Promise((ok, mal) => cargador.parse(datos, "", (g) => { limitarTexturas(g.scene, CAL.p.texturas); g.scene.traverse((/** @type {any} */ o) => { const h = GRABADOS[o.material?.name]; if (h) o.material.userData.cv_hex = h; }); ponerLogotipo(g.scene); ok(g.scene); }, mal)),
    ocupado: () => !!gesto || !!viaje,
    grosor: (o, n) => (parteDe(o) ? GROSOR[n] || 0.0008 : 0),       // estándar §14: el mismo grosor que el microscopio (cuerpo 1.1 mm, piezas 0.8 mm)
    // cuerpo: el nodo más cercano que se mueve o que tiene ficha propia en «Conocer»; la placa y los focos cambian de color en vivo y van sueltos
    cuerpoDe: (o) => { for (; o; o = o.parent) if (o.name && (NODOS_MOVIBLES.includes(o.name) || tieneFicha(o))) return o; return null; },
    sinJuntar: (o) => !!o.userData.enVivo || !delNivel(o),
    alVestir(V) {
      Object.assign(V.datos, { tocables: [], realces: {}, mats: {}, botones: {} });
      for (const o of V.mallas) {
        const nodo = nodoDe(o), tipo = o.material.userData.tipo;
        if (tipo === "led") {
          const m = o.material.clone(); m.color.copy(LED_OFF); m.userData = { ...o.material.userData }; o.material = m; o.userData.enVivo = true;
          for (let q = o; q; q = q.parent) if (q.name.startsWith("estereo_luz_")) { V.datos.mats[q.name] = m; break; }
        }
        if (o.material.name === "placa_blanca") {                       // copia propia: comparte sol, atenuado y transición con los demás
          const m0 = o.material, m = m0.clone(); m.uniforms = { ...m0.uniforms, uColor: { value: m0.uniforms.uColor.value.clone() } }; m.userData = { ...m0.userData };
          o.material = m; o.userData.enVivo = true; V.datos.mats.placa = m;
        }
        V.datos.tocables.push(o);
        if (tipo === "coral" && nodo?.startsWith("estereo_interruptor_")) {      // solo se hunde el botón: su letrero va en el mismo nodo y, al prender, quedaba dentro de la base
          o.traverse((h) => { h.userData.enVivo = true; });
          V.datos.botones[nodo] = { o, z: o.position.z, escala: o.parent.getWorldScale(new THREE.Vector3()).z };
        }
        const c = nodo && parteDe(o) && ["toon", "metal", "coral"].includes(tipo) && CONTROL_DE_NODO[nodo];
        if (c) { const r = contorno(o, 0.0016, realces[c].material); r.visible = false; r.renderOrder = 2; r.userData.nodo = nodo; (V.datos.realces[c] ||= []).push(r); }
      }
    },
    alCambiar: rearmar,
  });
  P.eleccion = new URLSearchParams(location.search).get("calidad") === "deluxe" || ajuste("calidad") === "deluxe" ? "deluxe" : CAL.forzada ? (CAL.nivel === "ligera" ? "ligera" : "alta") : "auto";
  renderer.domElement.addEventListener("webglcontextlost", () => P.contextoPerdido());
  renderer.domElement.addEventListener("webglcontextrestored", () => { P.contextoDevuelto(); cambio(); });
  return P;
}
const delNivel = (o) => { for (; o; o = o.parent) if (o.userData.cvNivel) return o.userData.cvNivel; return null; };
/** lo que se toca, se realza y cambia de color, con las mallas del nivel que se ve */
function rearmar() {
  if (!TLA?.nivel) return;
  const d = TLA.vestidos[TLA.nivel].datos;
  tocables.length = 0; tocables.push(...d.tocables);
  for (const n of Object.keys(mats)) delete mats[n];
  Object.assign(mats, d.mats); Object.assign(botones, d.botones);
  for (const [c, r] of Object.entries(realces)) { for (const m of r.mallas) m.visible = false; r.mallas = d.realces[c] || []; }
  const sel = RES?.actual()?.nombre; if (sel) { RES.quitar(); RES.seleccionar(sel); }
  cambio();
}
const dibujar = () => { if (TLA?.nivel) TLA.dibujar(escena, camara); else renderer.render(escena, camara); };
const NODOS_MOVIBLES = ["estereo_cabezal", "estereo_perilla_der", "estereo_perilla_izq", "estereo_selector", "estereo_tubo_der", "estereo_tubo_izq",
  "estereo_anillo_dioptrias", "estereo_platina", "estereo_pinza_der", "estereo_pinza_izq", "estereo_interruptor_arriba", "estereo_interruptor_abajo"];
function prepararModelo() {
  Object.assign(partes, TLA.nodos);
  const invisible = new THREE.MeshBasicMaterial({ visible: false });
  for (const [n, r] of ZONAS) { const z = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), invisible); z.userData.nodo = n; z.userData.radio = r; partes[n].add(z); zonas.push(z); }
  for (const n of NODOS_MOVIBLES) BASE[n] = { p: partes[n].position.clone(), q: partes[n].quaternion.clone() };
  // la muestra sobre la placa: un dibujo chico (la misma muestra del ocular, con la luz de arriba)
  muestra3d = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false }));
  muestra3d.rotation.x = -Math.PI / 2;
  muestra3d.renderOrder = 1;
  partes.estereo_platina.add(muestra3d);
  muestra3d.position.set(0, 0.0028, 0);
  ponerMuestra3d();
}
const TAM3D = { hormiga: 10, hoja: 26, chia: 18, nopal: 20 };   // mm del dibujo sobre la placa
function ponerMuestra3d() {
  if (!muestra3d) return;
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const mini = MUESTRAS[E.muestra].deFoto ? miniatura(E.muestra) : null;
  const g = c.getContext("2d"), t = TAM3D[E.muestra] || (mini ? Math.max(mini.ancho, mini.alto) : MUESTRAS[E.muestra].limite * 2);
  g.setTransform(256 / t, 0, 0, 256 / t, 128, 128);
  if (E.muestra === "hoja") { g.beginPath(); g.arc(0, 0, t / 2, 0, Math.PI * 2); g.clip(); }
  if (mini) g.drawImage(mini.img, -mini.ancho / 2, -mini.alto / 2, mini.ancho, mini.alto);   // muestras nuevas: su propia foto, a escala
  else for (let k = 0; k < MUESTRAS[E.muestra].capas.length; k++) pintarCapa(g, E.muestra, "refleja", k);
  if (MUESTRAS[E.muestra].deFoto && !mini) cargarFoto(E.muestra, () => { if (miniatura(E.muestra)) ponerMuestra3d(); });
  muestra3d.material.map?.dispose();
  muestra3d.material.map = new THREE.CanvasTexture(c);
  muestra3d.material.map.colorSpace = THREE.SRGBColorSpace;
  muestra3d.material.needsUpdate = true;
  muestra3d.scale.set(t / 1000, t / 1000, 1);
  cambio();
}

// ojo a ojo: el portaprismas gira sobre su eje; el ocular queda a 11 + 16.5 cos θ + 67 sen θ mm del centro (modelar.py)
function anguloTubo(ipd) {
  let th = 0;
  for (let i = 0; i < 20; i++) { const f = 11 + 16.5 * Math.cos(th) + 67 * Math.sin(th) - ipd / 2, d = -16.5 * Math.sin(th) + 67 * Math.cos(th); th -= f / d; }
  return th;
}
const EJE_OCULAR = new THREE.Vector3(0, Math.SQRT1_2, Math.SQRT1_2);
function actualizarModelo() {
  if (!BASE.estereo_cabezal) return;
  partes.estereo_cabezal.position.y = BASE.estereo_cabezal.p.y + (E.altura - WD) / 1000;
  const cede = (id) => CT.estado(id).cede;            // Maitl: en su tope, cada pieza cede un poco contra el dedo y regresa
  const giro = -(E.altura / MM_VUELTA) * Math.PI * 2 - cede("enfoque") * 0.07;
  partes.estereo_perilla_der.rotation.x = giro; partes.estereo_perilla_izq.rotation.x = giro;
  partes.estereo_selector.rotation.y = E.selVis + cede("selector") * 0.07;
  const th = anguloTubo(E.ipd) + cede("tubos") * 0.012;
  partes.estereo_tubo_der.rotation.y = th; partes.estereo_tubo_izq.rotation.y = -th;
  partes.estereo_anillo_dioptrias.quaternion.copy(BASE.estereo_anillo_dioptrias.q).multiply(new THREE.Quaternion().setFromAxisAngle(EJE_OCULAR, E.dioptria / 5 * 2.6 + cede("dioptrias") * 0.08));
  partes.estereo_platina.rotation.x = E.placaGiro;
  for (const [n, on] of [["estereo_luz_arriba", E.luz_arriba], ["estereo_luz_abajo", E.luz_abajo]]) mats[n]?.color.copy(on ? LED_ON : LED_OFF);
  if (mats.placa) mats.placa.uniforms.uColor.value.set({ blanca: "#f2f4f8", negra: "#26272c", cristal: E.luz_abajo ? LUZ_ABAJO : "#c9d3d6" }[E.placa]);
  for (const [n, on] of [["estereo_interruptor_arriba", E.luz_arriba], ["estereo_interruptor_abajo", E.luz_abajo]])
    { const b = botones[n]; if (b) b.o.position.z = b.z - (on ? 0.0012 : 0) / b.escala; }
  for (const n of ["estereo_pinza_der", "estereo_pinza_izq"]) partes[n].rotation.z = E.pinzas ? (n.endsWith("der") ? -0.18 : 0.18) : 0;
  muestra3d && muestra3d.position.set(E.sx / 1000, 0.0028, E.sy / 1000);
}

// ---------------------------------------------------------------- reglas (lo que la mano cambia)
const AVISO_MS = 4000;
let tAviso = 0;
function aviso(t, ms = AVISO_MS) {
  const el = E.modo === "ocular" ? $("o-aviso") : $("aviso");
  if (E.modo === "ocular") el.textContent = t; else $("aviso-texto").textContent = t;
  el.hidden = false;
  clearTimeout(tAviso); tAviso = setTimeout(limpiarAvisos, ms);
}
function limpiarAvisos() { $("aviso").hidden = true; $("o-aviso").hidden = true; }

// Maitl: las cuatro piezas que se giran o se deslizan (tacto.json). Topes, muescas de la torreta y cuánto ceden los decide el motor;
// el dedo, las perillas en pantalla y el reinicio mueven el mismo valor. alCambiar es el único lugar donde cambian en E.
const vibra = limitarVibracion(vibrar), DE_CONTROL = { enfoque: "altura", tubos: "ipd", dioptrias: "dioptria" };
const ROCE = { enfoque: ["enfoque.gira", 25], tubos: ["tubos.desliza", 30], dioptrias: ["dioptrias.gira", 8] };   // suenan de corrido, según la velocidad del dedo
let ultimoDiente = 0, selAnim = null, callado = false;
const CT = crearControles(leerTacto(TACTO).controles, {
  alCambiar(id, v) {
    if (id === "selector") {
      E.selVis = v * GIRO_4X;
      if (!selAnim && !callado) { const a = v > 0.5 ? 4 : 2; if (a !== E.aumento) { E.aumento = a; E.lupa = 1; } }
    } else {
      const k = DE_CONTROL[id], d = v - E[k]; E[k] = v;
      if (!callado) S.mueve(ROCE[id][0], d, ROCE[id][1]);
      if (id === "enfoque" && !callado) {
        const n = Math.floor(v / MM_VUELTA * 24);          // un diente del trinquete cada 1/24 de vuelta
        if (n !== ultimoDiente) { ultimoDiente = n; vibra(4); }
        GUIAME?.G.activa && (GUIAME.G.usado.enfoque = true);
      }
    }
    cambio();
  },
  alTope(id) { if (id !== "selector") vibra(VIBRA.tope); },     // la torreta ya avisa con el clic de su muesca
  alMuesca() { S.suena("selector.encaja"); vibra(VIBRA.muesca); },
});
/** los controles, donde dice el estado (al abrir, en el reto y al soltar por un pellizco): sin sonido ni vibración */
function sincronizarControles(de = E) {
  const q = { enfoque: de.altura, tubos: de.ipd, dioptrias: de.dioptria, selector: de.aumento === 4 ? 1 : 0 };
  callado = true; selAnim = null; E.aumento = de.aumento;
  for (const id of CT.ids) { CT.soltar(id); CT.poner(id, q[id], { motivo: "reinicio" }); }
  callado = false; E.selVis = q.selector * GIRO_4X; cambio();
}
sincronizarControles();
const moverControl = (id, d) => { if (CT.estado(id).tomado) CT.empujar(id, d); else CT.poner(id, CT.valor(id) + d); };
const moverAltura = (d) => moverControl("enfoque", d), moverIpd = (d) => moverControl("tubos", d), moverDioptria = (d) => moverControl("dioptrias", d);
// con un toque o con su botón, la torreta gira sola hasta la otra muesca
function cambiarAumento(a = E.aumento === 2 ? 4 : 2) {
  if (a === E.aumento) return;
  E.aumento = a; E.lupa = 1;
  selAnim = { t0: performance.now(), de: CT.valor("selector"), a: a === 4 ? 1 : 0 };
  cambio();
}
function luz(cual, v = !E["luz_" + cual]) {
  if (E["luz_" + cual] === v) return;
  E["luz_" + cual] = v; S.suena("interruptor.cambia"); luzLED(E.luz_arriba || E.luz_abajo); revisarLuz(); cambio();
}
const PLACAS = ["blanca", "negra", "cristal"];
let placaAnim = null;
function cambiarPlaca(p = PLACAS[(PLACAS.indexOf(E.placa) + 1) % 3]) {
  if (placaAnim || p === E.placa) return;
  placaAnim = { t0: performance.now(), sig: p };
  cambio();
}
function ponerMuestra(id) {
  if (!MUESTRAS[id]) return;
  E.muestra = id; E.lupa = 1; E.sx = FOTOS[id]?.inicio?.sx || 0; E.sy = FOTOS[id]?.inicio?.sy || 0; ponerMuestra3d(); revisarLuz(); sincronizarUI(); cambio();
}
// errores de luz (estándar §2: con consecuencia que se ve; se cuentan una vez por situación)
let ultimaSituacion = "";
function revisarLuz() {
  const m = MUESTRAS[E.muestra];
  let sit = "";
  if (E.luz_abajo && !E.luz_arriba && E.placa !== "cristal") sit = "placa_opaca";
  else if (E.luz_abajo && !E.luz_arriba && m.opaca) sit = "silueta";
  if (sit && sit !== ultimaSituacion && !pideLuzAbajo()) {
    sesion.error(sit);
    aviso(sit === "silueta" ? `Con la luz de abajo, ${m.corto.toLowerCase() === "chía" ? "la chía" : "la muestra"} no deja pasar luz: solo ves su sombra negra. Prende la luz de arriba.`
      : "La placa blanca o negra no deja pasar la luz de abajo: el campo queda oscuro. Usa la placa de cristal o la luz de arriba.");
  }
  ultimaSituacion = sit;
}
// en ese paso de la guía la luz de abajo se prende a propósito, para comparar: no es un error
const pideLuzAbajo = () => !!GUIAME?.G.activa && ["luz_abajo", "compara_luz", "luz_regresa"].includes(GUIAME.pasos[GUIAME.G.paso]?.id);
function limpiarOcular() { E.mancha = false; E.limpio = true; aviso("Listo: oculares limpios con papel para lentes."); cambio(); }
function tocarLente() { E.mancha = true; E.limpio = false; sesion.error("mancha"); aviso("¡Ups! El dedo deja grasa en la lente: todo se ve con una mancha borrosa. Límpiala con papel para lentes."); cambio(); }
function ponerFunda() {
  if (!E.limpio) { aviso("Primero limpia los oculares con papel para lentes."); return; }
  E.funda = true; luz("arriba", false); luz("abajo", false); aviso("Guardado con su funda: así no le cae polvo."); cambio();
}

// ---------------------------------------------------------------- la vista por los oculares (canvas 2D)
// Todo el campo se pinta en lienzos «blandos» (en el procesador; kit/lienzo-seguro.js): las mezclas («lighten»,
// «multiply», «screen»…) salen igual en todos los cel. El 8 dic, pintado con la tarjeta de video, el campo con un ojo
// tapado salió negro en un Android.
const CAMPO_EL = $("campo"), cg = contexto2d(CAMPO_EL, true);
const ojoIzq = lienzoBlando(8), ojoDer = lienzoBlando(8);
const capa = lienzoBlando(8);
let ladoOjo = 0, pintadas = 0;                                     // pintadas: campos completos (las pruebas esperan uno nuevo)
const FONDO = { blanca: "#efece3", negra: "#141418", cristal: "#5d6366" };
function pintarCampo() {
  const r = CAMPO_EL.getBoundingClientRect(), dpr = CAL.dprCampo();   // máximo 2 px por px de CSS (1 en calidad ligera)
  const W = Math.round((r.width || 640) * dpr), H = Math.round((r.height || 440) * dpr);
  if (CAMPO_EL.width !== W || CAMPO_EL.height !== H) { CAMPO_EL.width = W; CAMPO_EL.height = H; }
  const D = Math.round(Math.min(H * 0.92, W * 0.62));             // diámetro de cada círculo en px
  if (ladoOjo !== D) { ladoOjo = D; for (const c of [ojoIzq, ojoDer, capa]) { c.width = c.height = D; } }
  const s = estado(), m = MUESTRAS[E.muestra], prof = PROF[E.aumento];
  E.lupa = limitar(E.lupa, 1, lupaMaxima(E.muestra, D / CAMPO(E.aumento)));
  const esc = D / CAMPO(E.aumento) * E.lupa;                       // lupa: la foto real se acerca más allá del objetivo
  actualizarLupa();
  const lf = limites(); E.sx = limitar(E.sx, -lf.x, lf.x); E.sy = limitar(E.sy, -lf.y, lf.y);
  const borroso = (z, extra) => Math.max(0, (Math.abs(s.foco_mm - z) - prof / 2) / prof) * D * 0.012 + extra;
  const extraIzq = Math.abs(E.dioptria) * D * 0.006, igual = extraIzq < 0.6;
  // se pinta siempre el lienzo de cada ojo que se ve; con la dioptría a su medida los dos ojos ven el mismo (ojoDer)
  const veDer = E.ojo !== "der", veIzq = E.ojo !== "izq";
  const pintar = (c, extra) => { try { pintarOjo(c, m, esc, (z) => borroso(z, extra), s); } catch (err) { reportar(err, "pintar el campo"); } };
  if (veDer || (veIzq && igual)) pintar(ojoDer, 0);
  if (veIzq && !igual) pintar(ojoIzq, extraIzq);
  const izq = igual ? ojoDer : ojoIzq;
  // los dos círculos: encimados si los tubos están a tu medida; si no, se separan (cada ojo ve su círculo)
  cg.setTransform(1, 0, 0, 1, 0, 0);
  cg.fillStyle = "#050506"; cg.fillRect(0, 0, W, H);
  const dif = E.ipd - E.ojo_alumno, sep = s.un_circulo ? 0 : limitar(dif * D * 0.045, -D * 0.6, D * 0.6);
  const cx = W / 2, cy = H / 2;
  const ojos = E.ojo === "izq" ? [[ojoDer, 0]] : E.ojo === "der" ? [[izq, 0]] : [[izq, -sep / 2], [ojoDer, sep / 2]];
  // dos círculos: cada uno con su brillo y, donde se enciman, el más claro («lighten», en lienzo blando). Con un ojo
  // tapado basta «source-over»
  cg.globalCompositeOperation = ojos.length > 1 ? "lighten" : "source-over";
  try {
    for (const [img, dx] of ojos) {
      cg.save();
      cg.beginPath(); cg.arc(cx + dx, cy, D / 2, 0, Math.PI * 2); cg.clip();
      cg.drawImage(img, cx + dx - D / 2, cy - D / 2);
      cg.restore();
    }
  } catch (err) { reportar(err, "armar el campo"); }
  cg.globalCompositeOperation = "source-over";
  for (const [, dx] of ojos) {                                      // viñeta del borde del campo
    const g = cg.createRadialGradient(cx + dx, cy, D * 0.42, cx + dx, cy, D * 0.5);
    g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.55)");
    cg.fillStyle = g; cg.beginPath(); cg.arc(cx + dx, cy, D / 2, 0, Math.PI * 2); cg.fill();
  }
  pintadas++;
  if (E.mancha) { cg.fillStyle = "rgba(225,215,190,.22)"; cg.beginPath(); cg.ellipse(cx - D * 0.12, cy + D * 0.08, D * 0.22, D * 0.16, 0.5, 0, Math.PI * 2); cg.fill(); }
  vigia();
  $("ocular-info").textContent = `${LENTES[E.aumento].total} aumentos${E.lupa > 1.05 ? ` · foto acercada ${E.lupa.toFixed(1)} veces` : ""} · campo de ${CAMPO(E.aumento)} mm · ${E.ojo === "ninguno" ? "los dos ojos" : `ojo ${E.ojo === "izq" ? "izquierdo" : "derecho"} tapado`}`;
}
// vigía (kit/lienzo-seguro.js): si hay luz sobre algo que debe verse y el campo quedó negro, avisa en pantalla (una vez)
// y vuelve a pintar. Solo revisa cuando el fondo es claro: placa blanca o de cristal con la luz de arriba, o una muestra
// delgada a trasluz (la silueta de una opaca y la placa negra sí pueden llenar de negro el centro).
const vista3d = vigilarVista3d({ nombre: "la vista 3D del estereoscópico", lienzo: () => renderer.domElement, debeVerse: () => $("cargando").hidden });
const vigia = vigilarNegro({
  nombre: "el campo del estereoscópico",
  lienzo: () => CAMPO_EL,
  debeVerse: () => E.modo === "ocular" && !CAMPO_EL.hidden && CAMPO_EL.getBoundingClientRect().width > 0 &&
    (E.luz_arriba ? E.placa !== "negra" : E.luz_abajo && E.placa === "cristal" && !MUESTRAS[E.muestra].opaca),
  detalle: () => `${E.muestra} ${E.aumento * 10}×, ojo ${E.ojo}, luz ${E.luz_arriba ? "arriba" : ""}${E.luz_abajo ? "abajo" : ""}, placa ${E.placa}, foto ${fotoLista(E.muestra) ? "sí" : "no"}${seguro.activo ? ", seguro" : ""}`,
  alFallar: () => { prenderSeguro(); CACHE.clear(); ladoOjo = 0; setTimeout(cambio, 60); },
});
// lo que ve un ojo: luz de arriba (lo que refleja la superficie) + luz de abajo (lo que atraviesa la placa y la muestra)
function pintarOjo(c, m, esc, borroso, s) {
  const g = c.getContext("2d"), D = c.width;
  if (fotoLista(E.muestra)) {                                       // la foto real, con el desenfoque y la luz del momento
    const top = m.capas[m.capas.length - 1], abajo = E.luz_abajo && E.placa === "cristal";
    const base = { D, esc, sx: E.sx, sy: E.sy, blur: (dz) => borroso(top + dz), foco: s.foco_mm, borrosoZ: borroso };
    if (E.luz_arriba) pintarFoto(g, E.muestra, { ...base, luz: "arriba", fondo: FONDO[E.placa] });
    else if (abajo) pintarFoto(g, E.muestra, { ...base, luz: m.opaca ? "silueta" : "trasluz", fondo: LUZ_ABAJO });
    else pintarFoto(g, E.muestra, { ...base, luz: "arriba", fondo: FONDO[E.placa], brillo: 0.1 });
    return;
  }
  cargarFoto(E.muestra, cambio);                                    // mientras llega la foto: el dibujo
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalCompositeOperation = "source-over";
  const ambiente = 0.06;                                            // un poco de luz del salón
  g.fillStyle = E.luz_arriba ? FONDO[E.placa] : "#000"; g.fillRect(0, 0, D, D);
  if (!E.luz_arriba) { g.fillStyle = `rgba(255,255,255,${ambiente})`; g.fillRect(0, 0, D, D); }
  m.capas.forEach((z, k) => capaBorrosa(g, m, k, "refleja", esc, borroso(z), E.luz_arriba ? 1 : ambiente * 2));
  if (E.luz_abajo && E.placa === "cristal") {                        // la luz de abajo pasa por el cristal y por lo delgado
    const t = capa.getContext("2d");
    t.setTransform(1, 0, 0, 1, 0, 0); t.globalCompositeOperation = "source-over";
    t.fillStyle = LUZ_ABAJO; t.fillRect(0, 0, D, D);
    t.globalCompositeOperation = "multiply";
    m.capas.forEach((z, k) => capaBorrosa(t, m, k, "trasluz", esc, borroso(z), 1));
    g.globalCompositeOperation = "lighter";
    g.globalAlpha = E.luz_arriba ? 0.55 : 1;
    g.drawImage(capa, 0, 0);
    g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
  }
}
// una capa de la muestra con su desenfoque. Cada capa se dibuja UNA vez (toda la muestra, a la escala y al desenfoque del
// momento, en chico) y se guarda; en cada cuadro solo se recorta lo que cae en el campo y se agranda (funciona en todos
// los navegadores y sostiene 60 cps en cel). El desenfoque va en escalones de ~26 %, que a la vista son continuos.
function limites() { return limiteFoto(E.muestra, CAMPO(E.aumento)) || { x: MUESTRAS[E.muestra].limite, y: MUESTRAS[E.muestra].limite }; }
const CACHE = new Map();
function capaGuardada(id, modo, k, esc, f) {
  const clave = `${id}|${modo}|${k}|${Math.round(esc * 10)}|${f.toFixed(3)}`;
  let c = CACHE.get(clave);
  if (c) { CACHE.delete(clave); CACHE.set(clave, c); return c; }
  const m = MUESTRAS[id], ext = 2 * m.limite + CAMPO(1) * 1.1;          // mm que puede llegar a verse
  let e = esc * f;
  if (ext * e > 2048) e = 2048 / ext;
  c = lienzoBlando(Math.max(8, Math.ceil(ext * e)));
  c.e = e;
  const h = c.getContext("2d");
  h.setTransform(e, 0, 0, e, c.width / 2, c.height / 2);
  pintarCapa(h, id, modo, k);
  CACHE.set(clave, c);
  // tope de memoria: 28 capas y 24 millones de px en total (≈ 96 MB; iOS deja poca memoria para lienzos y, pasada,
  // los nuevos salen en blanco); lo que sale de la caché devuelve su memoria en el momento
  const px = () => { let n = 0; for (const v of CACHE.values()) n += v.width * v.height; return n; };
  while (CACHE.size > 1 && (CACHE.size > 28 || px() > 24e6)) { const k = CACHE.keys().next().value; soltar(CACHE.get(k)); CACHE.delete(k); }
  return c;
}
function capaBorrosa(g, m, k, modo, esc, blur, brillo) {
  const D = g.canvas.width;
  const f = blur > 0.6 ? Math.pow(2, -Math.round(Math.log2(1 + blur / 2.2) * 3) / 3) : 1;
  const c = capaGuardada(E.muestra, modo, k, esc, f), e = c.e, lado = D / esc * e;   // lado del campo en px de la caché
  const x0 = c.width / 2 - E.sx * e - lado / 2, y0 = c.height / 2 - E.sy * e - lado / 2;
  g.save();
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "low";
  g.globalAlpha = modo === "refleja" ? Math.min(1, brillo) : 1;
  g.drawImage(c, x0, y0, lado, lado, 0, 0, D, D);
  g.restore();
}

// ---------------------------------------------------------------- Guíame, Conocer, prueba y evidencia (kit)
let GUIAME = null, RES = null, PRUEBA = null, sesion = null;
// Tlamatini (el misterio y las dos predicciones, dentro de Guíame) y Amatl (el cuaderno y lo que se descubre)
let T = null, C = null;
const misterio = () => T.misterio({ alInvestigar: () => abrirGuia(true) });
const anotados = new Set();
function anotar(s) {                                     // lo que se descubre mirando: una vez, con lo que se ve por los oculares
  if (E.modo !== "ocular" || !s.enfocado_der || !fotoLista(E.muestra) || E.mancha) return;
  const m = MUESTRAS[E.muestra], hoy = E.luz_arriba && s.un_circulo && s.enfocado ? (E.aumento === 4 ? "cuarenta" : "color") : !E.luz_arriba && E.luz_abajo && E.placa === "cristal" && m.opaca ? "sombra" : "";
  if (!hoy || anotados.has(hoy)) return;
  anotados.add(hoy);
  C.hallazgo(hoy, { imagen: CAMPO_EL, alt: `${m.nombre} por los oculares`, datos: [["Muestra", m.nombre], ["Aumento", `${s.aumento_total}×`], ["Campo", `${s.campo_mm} mm`], ["Luz", E.luz_arriba ? "de arriba" : "de abajo"]] });
}
// en los oculares la flecha va sobre la pieza 3D; además se marca el botón equivalente de la fila (los que se ven)
// (el aumento no: se cambia solo girando el selector en 3D; su botón vive en «Controles alternativos»)
// (las luces tampoco: se prenden con los interruptores del aparato; sus botones también viven en «Controles alternativos»)
const GUIA_OCULAR = { placa: "o-placa" };
let guiaActual = null, tListo = 0;
function prepararKit() {
  sesion = crearSesion("estereoscopio-sesion-v1", L.resumenErrores.map(([id]) => id));
  window.__sesion = sesion;
  C = crearCuaderno({ datos: L.datos, boton: $("resumen-cuaderno"), aviso: (t) => { if ($("aviso").hidden && $("o-aviso").hidden) aviso(t, 3000); } });   // no tapa un aviso de la práctica
  T = crearTlamatini(L.datos.tlamatini, { derivar: L.derivar, recordar: "estereoscopio", cambio,
    alGuardar: (r) => C.guardar({ tipo: "foto", titulo: r.pregunta, ...(E.modo === "ocular" ? { imagen: CAMPO_EL, alt: "Lo que se veía por los oculares" } : {}), datos: [["Predijiste", r.predijiste], ["Pasó", r.paso ?? "no se alcanzó a ver"]] }) });
  const pasos = T.conPasos(L.pasos.map((p) => ({
    ...p,
    acciones: p.id === "limpia" ? [["Papel para lentes", limpiarOcular], ["Con el dedo", tocarLente], ["Ponerle la funda", ponerFunda]] : null,
    // apagar: la flecha va a la luz que sigue prendida
    control: p.id === "apaga" ? () => (E.luz_arriba || !E.luz_abajo ? "interruptor_arriba" : "interruptor_abajo")
      : p.id === "luz_abajo" ? () => (E.placa !== "cristal" ? "placa" : !E.luz_abajo ? "interruptor_abajo" : "interruptor_arriba")
      : p.id === "luz_regresa" ? () => (E.luz_arriba ? "interruptor_abajo" : "interruptor_arriba") : p.control,
  })));
  GUIAME = crearGuiame({
    pasos, sesion,
    listo: "Usaste el estereoscópico como en el laboratorio y lo dejaste limpio, apagado y tapado.",
    alListo: () => { if (!tListo) tListo = setTimeout(() => { tListo = 0; if (GUIAME.G.paso >= pasos.length) abrirGuia(false); }, AVISO_MS); },
  });
  GUIAME.llenarLista();
  RES = crearResaltado({ partes, parteDe, parteEn, camara, lienzo: renderer.domElement, escena: $("escena"), zonaLibre,
    titulo: (n) => L.fichas[n][0], activo: () => E.modo === "normal", cambio, grosor: 0.0011 });
  const reto = L.retos[0];
  PRUEBA = crearPrueba({
    preguntas: L.preguntas, sesion, abrirResumen, vibrar,
    perfecto: "¡Perfecto! Ahora demuéstralo con el estereoscópico.", repaso: "Repasa con «Conocer las partes» o sigue con el reto práctico.",
    reto: {
      titulo: reto.titulo, texto: reto.texto, boton: `Empezar reto (${reto.tiempo_s} s)`, limite: reto.tiempo_s * 1000,
      fueraDeTiempo: "Se acabó el tiempo. Recuerda: luz de arriba para la chía, tubos a tu medida, enfoca a 20× y luego sube a 40×.",
      bien: "Chía a 40× con la luz de arriba, un solo círculo y enfocada con los dos ojos: se ve el jaspeado y el hilo.",
      empezar() {
        if (GUIAME.G.activa) abrirGuia(false);
        Object.assign(E, { ...INICIAL, ...reto.arranque, modo: E.modo, conocer: false });
        sincronizarControles();
        luzLED(false); ponerMuestra(reto.arranque.muestra);
      },
      alEmpezar() { aviso("¡Reto! Enfoca la chía a 40× en menos de 90 segundos."); cambio(); },
    },
  });
}
function abrirResumen(v = true) {
  $("resumen").hidden = !v;
  if (!v) return;
  llenarResumen($("resumen-lista"), filasResumen(sesion.datos(), L.resumenErrores, L.preguntas.length));
  $("resumen-ok").focus();
}
function abrirGuia(v = true) {
  clearTimeout(tListo); tListo = 0;
  limpiarAvisos();
  if (v && E.muestra !== "hormiga") ponerMuestra("hormiga");      // la guía y sus predicciones hablan de la hormiga
  GUIAME.reiniciar(v);
  $("pasos").hidden = !v;
  $("b-guia").setAttribute("aria-pressed", String(v));
  if (v) { $("ficha").hidden = true; $("pista").hidden = true; RES.quitar(); } else $("pista").hidden = false;
  cambio();
}
function guiaDelPaso(s) {
  const a = GUIAME.actual(s);
  if (!a) return null;
  return { control: a.control, texto: `Paso ${a.n} de ${a.de} · ${a.texto}` };
}
function ficha(n) {
  if (E.modo !== "normal" || !L.fichas[n]) return;
  llenarFicha(L.fichas[n]);
  $("pista").hidden = true;
  RES.seleccionar(n);
}
function modoConocer(v = !E.conocer) {
  E.conocer = v;
  $("b-conocer").setAttribute("aria-pressed", String(v));
  $("conocer-banda").hidden = !v;
  $("pista").hidden = v || GUIAME.G.activa;
  if (!v) { salirRecorrido(false); $("ficha").hidden = true; RES.quitar(); }
}
const REC = { activo: false, i: 0 };
function irParte(i) {
  REC.i = limitar(i, 0, L.orden.length - 1);
  const n = L.orden[REC.i];
  ficha(n);
  $("rec-num").textContent = `${REC.i + 1} de ${L.orden.length}`;
  $("rec-ant").disabled = REC.i === 0; $("rec-sig").disabled = REC.i === L.orden.length - 1;
  const caja = RES.caja(), c = caja.getCenter(new THREE.Vector3()), tam = caja.getSize(new THREE.Vector3()).length();
  orbitado = false;
  viajar({ p: c.clone().addScaledVector(new THREE.Vector3(1, 0.8, 1.1).normalize(), Math.max(distPara(Math.max(tam * 0.55, 0.05)) * 1.4, 0.2)), t: c }, 900);
}
function abrirRecorrido() {
  if (E.modo !== "normal") return;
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
  for (const el of [$("vistas"), document.querySelector(".barra"), $("b-ajustes")]) {
    const b = el.getBoundingClientRect();
    if (b.height && b.bottom < r.top + r.height * 0.6) arriba = Math.max(arriba, b.bottom - r.top + 8);
  }
  const zc = document.querySelector(".zona-conocer").getBoundingClientRect();
  const abajo = zc.left > r.left + r.width / 2 || zc.height === 0 ? r.height : Math.min(r.height, zc.top - r.top - 8);
  return { r, arriba: arriba > r.height * 0.6 ? 0 : arriba, abajo: Math.max(abajo, arriba + 60) };
}

// ---------------------------------------------------------------- toques en el 3D
const rc = new THREE.Raycaster(), pt = new THREE.Vector2();
function rayo(ev) {
  const r = renderer.domElement.getBoundingClientRect();
  pt.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
  rc.setFromCamera(pt, camara);
}
function parteEn(ev) { rayo(ev); const h = rc.intersectObjects(tocables, false)[0]; return h ? parteDe(h.object) : null; }
const cajaAnillo = new THREE.Box3();
function nodoEn(ev) {
  rayo(ev);
  const h = rc.intersectObjects(tocables, false)[0], n = h && nodoDe(h.object);
  // el anillo de dioptrías es delgado: el dedo que cae en el ocular izquierdo junto a él, lo agarra
  if (n && CONTROL_DE_NODO[n] === "tubos" && partes.estereo_anillo_dioptrias && cajaAnillo.setFromObject(partes.estereo_anillo_dioptrias).expandByScalar(0.006).containsPoint(h.point)) return "estereo_anillo_dioptrias";
  // 12 dic (kit/toques.js): donde hay varias gana la que se toca de verdad y la zona de centro más (la del paso, solo si empatan)
  // cercano; toda pieza chica tiene al menos 40 px de zona en pantalla (sin quitarle el dedo a una vecina tocada)
  const el = renderer.domElement, cands = [], vz = new THREE.Vector3(), x = ev.clientX, y = ev.clientY;
  const esControl = n && CONTROL_DE_NODO[n];
  if (esControl) cands.push({ id: n, directo: true, tamPx: 0, dist: h.distance });
  const tocadas = new Set(rc.intersectObjects(zonas, false).map((q) => q.object));
  for (const z of zonas) {
    if (z.userData.nodo === n) continue;
    const q = aPantalla(camara, el, z.getWorldPosition(vz)); if (!q) continue;
    const distPx = Math.hypot(x - q.x, y - q.y);
    if (tocadas.has(z) || (!esControl && z.userData.radio * pxPorMetro(camara, el, vz) < MIN_PX / 2 && distPx <= MIN_PX / 2)) cands.push({ id: z.userData.nodo, directo: false, distPx });
  }
  const paso = guiaActual?.control && GUIAME?.G.activa ? Object.keys(CONTROL_DE_NODO).filter((k) => CONTROL_DE_NODO[k] === guiaActual.control) : null;
  return ordenarToques(cands, paso)?.id ?? n ?? null;
}
// cuánto avanza cada control por px de dedo: hacia arriba baja la cabeza; de lado, los tubos, el anillo y la torreta
const POR_PX = { enfoque: (dx, dy) => -dy * 0.05, tubos: (dx, dy, lado) => dx * 0.05 * lado, dioptrias: (dx) => dx * 0.02, selector: (dx) => dx / 60 };
let gesto = null, DEDOS = null;
// lo que mueve un gesto en una pieza: si un segundo dedo llega antes de 0.4 s, se regresa (era un pellizco, no la perilla)
const MOVIBLES = ["altura", "ipd", "dioptria", "aumento"];
function soltarPorDosDedos(el) {
  const g = gesto;
  gesto = null; CT.soltar(g.control);
  if (performance.now() - g.t < 400) sincronizarControles({ ...E, ...g.antes });
  try { el.releasePointerCapture(g.id); } catch { /* ya no la tenía */ }
  controles.enabled = E.modo === "normal" || E.modo === "ocular";
  cambio();
  DEDOS.pasarAOrbita({ id: g.id, x: g.x, y: g.y }, g.tipo);
}
function conectarToques() {
  const el = renderer.domElement;
  DEDOS = crearDedos(el);
  // en captura: corre antes que OrbitControls (si el dedo agarra una pieza, la cámara ni lo ve)
  el.addEventListener("pointerdown", (ev) => {
    if (DEDOS.reenviando() || CAM?.pasando()) return;   // el dedo que se le pasa a OrbitControls; con dos dedos sobre una pieza, los dos son de la cámara (kit/camara.js)
    if (E.modo !== "normal" && E.modo !== "ocular") return;
    // 11 dic (cel de Gato): un segundo dedo es de la cámara. Si el primero tenía una pieza, la suelta (y si apenas
    // empezaba, la regresa) y los dos dedos acercan o alejan; si el primero giraba la vista, este no agarra nada.
    if (gesto && !gesto.conocer) { soltarPorDosDedos(el); return; }
    if (gesto || DEDOS.otros(ev)) return;
    const n = nodoEn(ev);
    if (E.modo === "ocular" && !n) return;                       // de cerca, fuera de una pieza: gira la cámara (OrbitControls)
    if (E.conocer || !n) { gesto = { conocer: true, x0: ev.clientX, y0: ev.clientY, id: ev.pointerId }; return; }
    gesto = { nodo: n, control: CONTROL_DE_NODO[n], x0: ev.clientX, y0: ev.clientY, x: ev.clientX, y: ev.clientY, id: ev.pointerId, movio: false,
      t: performance.now(), antes: foto(E, MOVIBLES), tipo: ev.pointerType };
    controles.enabled = false;
    if (POR_PX[gesto.control]) { selAnim = null; CT.tomar(gesto.control); }
    try { el.setPointerCapture(ev.pointerId); } catch { /* eventos sintéticos */ }
  }, { capture: true });
  el.addEventListener("pointermove", (ev) => {
    if (!gesto || gesto.conocer || ev.pointerId !== gesto.id) return;
    const dx = ev.clientX - gesto.x, dy = ev.clientY - gesto.y;
    gesto.x = ev.clientX; gesto.y = ev.clientY;
    if (Math.hypot(ev.clientX - gesto.x0, ev.clientY - gesto.y0) > 6) gesto.movio = true;
    if (!gesto.movio) return;
    const lado = gesto.nodo.endsWith("izq") ? -1 : 1;
    const paso = POR_PX[gesto.control]?.(dx, dy, lado);
    if (paso) CT.empujar(gesto.control, paso);
  });
  const soltar = (ev) => {
    if (!gesto || ev.pointerId !== gesto.id) return;
    const g = gesto; gesto = null; controles.enabled = E.modo === "normal" || E.modo === "ocular";
    if (g.control) CT.soltar(g.control);
    if (Math.hypot(ev.clientX - g.x0, ev.clientY - g.y0) > 6) return;
    if (g.conocer) { const p = parteEn(ev); if (p && E.conocer) ficha(p); return; }
    tocarControl(g.control);
  };
  el.addEventListener("pointerup", soltar);
  el.addEventListener("pointercancel", (ev) => { if (gesto && ev.pointerId === gesto.id) { if (gesto.control) CT.soltar(gesto.control); gesto = null; controles.enabled = E.modo === "normal" || E.modo === "ocular"; } });
}
function tocarControl(c) {
  if (c === "selector") cambiarAumento();
  else if (c === "interruptor_arriba") luz("arriba");
  else if (c === "interruptor_abajo") luz("abajo");
  else if (c === "placa") cambiarPlaca();
  else if (c === "pinza") { E.pinzas = !E.pinzas; S.suena("pinzas.cierra"); cambio(); }
  else if (c === "tubos" && E.modo === "normal") abrirOcular();   // tocar los oculares = acercar los ojos
}

// ---------------------------------------------------------------- perillas (vista por los oculares) y campo arrastrable
const PERILLAS = [
  { id: "enfoque", nombre: "Enfoque", aria: "Perillas de enfoque: gira para subir o bajar la cabeza", continua: true },
  { id: "tubos", nombre: "Entre ojos", aria: "Distancia entre los oculares: gira para abrir o cerrar los tubos", continua: false },
  { id: "dioptrias", nombre: "Dioptrías", aria: "Anillo de dioptrías del ocular izquierdo", continua: false },
];
const perillas = {};
function crearConsola() {
  for (const p of PERILLAS) perillas[p.id] = crearPerilla($("consola"), p, {
    activo: () => E.modo === "ocular",
    mover: (c, u) => (c === "enfoque" ? moverAltura(u * 0.03) : c === "tubos" ? moverIpd(u * 0.04) : moverDioptria(u * 0.02)),
  });
}
function sincronizarPerillas() {
  girarPerilla(perillas.enfoque, -(E.altura / MM_VUELTA) * 360, `${(E.altura - WD).toFixed(1)} mm`, `Enfoca a ${(E.altura - WD).toFixed(1)} mm sobre la placa`);
  girarPerilla(perillas.tubos, -135 + 270 * (E.ipd - 55) / 20, `${E.ipd.toFixed(1)} mm`, `Oculares a ${E.ipd.toFixed(1)} mm entre sí`);
  girarPerilla(perillas.dioptrias, E.dioptria / 5 * 135, `${E.dioptria > 0 ? "+" : ""}${E.dioptria.toFixed(2)}`, `Anillo de dioptrías en ${E.dioptria.toFixed(2)}`);
}
// lupa de la foto real (estándar §5, «Zoom de verdad»): con dos dedos, la rueda o los botones − / + la foto se acerca
// más allá del objetivo, hasta el detalle de la foto original (el mosaico baja solo los cuadros que se ven)
function lupaMax() { const D = Math.min(CAMPO_EL.height * 0.92, CAMPO_EL.width * 0.62); return lupaMaxima(E.muestra, D / CAMPO(E.aumento)); }
function ponerLupa(v) { const n = limitar(v, 1, lupaMax()); if (Math.abs(n - E.lupa) > 1e-3) { E.lupa = n; cambio(); } }
function actualizarLupa() {
  const el = $("o-lupa"); if (!el) return;
  const max = lupaMax(), hay = max > 1.05;
  if (el.hidden !== !hay) el.hidden = !hay;
  if (!hay) return;
  $("o-lupa-txt").textContent = E.lupa > 1.05 ? `Foto ×${E.lupa.toFixed(1)}` : "Foto";
  $("o-lupa-menos").disabled = E.lupa <= 1.001; $("o-lupa-mas").disabled = E.lupa >= max - 1e-3;
}
function conectarCampo() {                      // arrastrar la imagen mueve la muestra en la misma dirección (imagen derecha)
  const dedos = new Map();
  let pellizco = null;
  CAMPO_EL.addEventListener("pointerdown", (ev) => {
    dedos.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    try { CAMPO_EL.setPointerCapture(ev.pointerId); } catch { /* prueba */ }
    if (dedos.size === 2) { const [a, b] = [...dedos.values()]; pellizco = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, lupa: E.lupa }; }
  });
  CAMPO_EL.addEventListener("pointermove", (ev) => {
    const g = dedos.get(ev.pointerId);
    if (!g) return;
    if (pellizco && dedos.size >= 2) {                               // dos dedos: acercar o alejar la foto
      g.x = ev.clientX; g.y = ev.clientY;
      const [a, b] = [...dedos.values()];
      ponerLupa(pellizco.lupa * Math.hypot(a.x - b.x, a.y - b.y) / pellizco.d);
      return;
    }
    const r = CAMPO_EL.getBoundingClientRect(), D = Math.min(r.height * 0.92, r.width * 0.62), esc = D / CAMPO(E.aumento) * E.lupa, lim = limites();
    E.sx = limitar(E.sx + (ev.clientX - g.x) / esc, -lim.x, lim.x); E.sy = limitar(E.sy + (ev.clientY - g.y) / esc, -lim.y, lim.y);
    g.x = ev.clientX; g.y = ev.clientY; cambio();
  });
  const fin = (ev) => { dedos.delete(ev.pointerId); if (dedos.size < 2) pellizco = null; };
  CAMPO_EL.addEventListener("pointerup", fin); CAMPO_EL.addEventListener("pointercancel", fin);
  CAMPO_EL.addEventListener("wheel", (ev) => { ev.preventDefault(); ponerLupa(E.lupa * Math.exp(-ev.deltaY * 0.0015)); }, { passive: false });
  $("o-lupa-mas")?.addEventListener("click", () => ponerLupa(E.lupa * 1.6));
  $("o-lupa-menos")?.addEventListener("click", () => ponerLupa(E.lupa / 1.6 < 1.15 ? 1 : E.lupa / 1.6));
}

// ---------------------------------------------------------------- vistas: normal ↔ oculares
let NORMAL_LIM = null;
// encuadre de cerca y sus límites: girar alrededor, sin perderse. Con Guíame, encuadra la pieza del paso (todo = «Ver todo»)
function ponerCerca(todo = false, dur = 0) {
  const base = poseCerca(), paso = !todo && guiaActual?.control ? poseCercaPaso(guiaActual.control) : null, p = paso || base;
  NORMAL_LIM ||= { minDistance: controles.minDistance, maxDistance: controles.maxDistance, maxPolarAngle: controles.maxPolarAngle };
  const azDe = (q) => Math.atan2(q.p.x - q.t.x, q.p.z - q.t.z), az = azDe(base), azp = azDe(p);
  Object.assign(controles, { enabled: true, minDistance: Math.min(base.d * 0.55, p.d * 0.9), maxDistance: base.d * 1.15, minPolarAngle: 0.35, maxPolarAngle: 1.45,
    minAzimuthAngle: Math.min(az - 1.2, azp - 0.3), maxAzimuthAngle: Math.max(az + 1.2, azp + 0.3) });
  if (dur) { viajar(p, dur); return; }
  // sin la inercia que traía el dedo (si no, después de «Ver todo» sigue girando): se aplica sin amortiguar y se repone
  const am = controles.enableDamping; controles.enableDamping = false;
  ponerCamara(p); ponerCamara(p);
  controles.enableDamping = am;
}
function abrirOcular() {
  if (E.modo === "ocular") return;
  E.modo = "ocular"; limpiarAvisos();
  if (E.conocer) modoConocer(false);
  RES?.quitar();
  $("escena").hidden = true; $("ocular").hidden = false;
  viaje = null; CAM.sinMarco();
  $("lienzo-o").appendChild(renderer.domElement); $("lienzo-o").parentElement.appendChild(SENAL.el);
  renderer.setPixelRatio(dprLienzo());              // a la resolución real de la pantalla
  ajustar(); ponerCerca();
  cambio();
}
function cerrarOcular() {
  if (E.modo !== "ocular") return;
  E.modo = "normal"; limpiarAvisos();
  $("ocular").hidden = true; $("escena").hidden = false;
  $("alternativos").open = false;
  $("lienzo").appendChild(renderer.domElement); $("escena").appendChild(SENAL.el);
  renderer.setPixelRatio(dprLienzo());              // de vuelta a la calidad automática
  controles.enabled = true; controles.minPolarAngle = 0; controles.maxAzimuthAngle = Infinity; controles.minAzimuthAngle = -Infinity;
  Object.assign(controles, NORMAL_LIM); CAM.limites();
  irA(vistaNormal, true); cambio();
}

// ---------------------------------------------------------------- muestras y foto real
function abrirCajon(v = true) {
  $("cajon").hidden = !v;
  if (!v) return;
  $("cajon-lista").replaceChildren(...Object.entries(MUESTRAS).map(([id, m]) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "laminilla"; b.dataset.muestra = id; b.setAttribute("aria-pressed", String(id === E.muestra));
    const t = document.createElement("strong"); t.textContent = m.nombre;
    const d = document.createElement("span"); d.className = "laminilla-ve";
    d.textContent = `20×: ${m.ve[0]} 40×: ${m.ve[1]} Luz: ${m.luz === "arriba" ? "la de arriba" : "la de abajo, con la placa de cristal"}.`;
    b.append(t, d);
    b.addEventListener("click", () => { ponerMuestra(id); abrirCajon(false); });
    return b;
  }));
  $("cajon-cerrar").focus();
}
const FOTO = { lista: null, i: 0 };
async function abrirFoto(v = true) {
  $("foto-tarjeta").hidden = !v;
  if (!v) return;
  FOTO.lista ||= await fetch("fotos/creditos.json").then((r) => r.json()).then((j) => j.fotos).catch((err) => { reportar(err, "créditos de las fotos"); return {}; });
  const claves = Object.keys(FOTO.lista).filter((k) => k.startsWith(E.muestra + "-")).sort((a, b) => b.endsWith("-campo") - a.endsWith("-campo"));
  if (!claves.length) { $("foto-pie").textContent = "Todavía no hay foto real de esta muestra."; $("foto-img").removeAttribute("src"); return; }
  const k = claves[FOTO.i % claves.length], f = FOTO.lista[k];
  $("foto-img").src = f.mosaico ? `fotos/${f.mosaico}/vista.webp` : `fotos/${k}.webp`; $("foto-img").alt = f.titulo;   // la del campo: la vista de su mosaico
  $("foto-pie").textContent = `${f.titulo} · ${f.aumento_pantalla}`;
  $("foto-nota").hidden = !f.nota_pantalla; $("foto-nota").textContent = f.nota_pantalla || "";
  $("foto-otra").hidden = claves.length < 2; $("foto-otra").textContent = `Otra foto (${(FOTO.i % claves.length) + 1}/${claves.length})`;
  const c = $("foto-credito"); c.replaceChildren();
  const a = document.createElement("a"); a.href = f.fuente; a.target = "_blank"; a.rel = "noopener"; a.textContent = f.autor;
  const l = document.createElement("a"); l.href = f.url_licencia; l.target = "_blank"; l.rel = "noopener"; l.textContent = f.licencia;
  c.append("Foto: ", a, " · ", l, ` · ${f.cambios}.`);
}
function creditoCorto() {                       // bajo el campo: «Foto real: autor (licencia)» de la muestra puesta
  if (!FOTO.lista) return;
  const fs = Object.entries(FOTO.lista).filter(([k]) => k.startsWith(E.muestra + "-"));
  const pr = FOTO.lista[E.muestra + "-campo"];
  $("o-texturas").textContent = pr ? `Foto real: ${pr.autor_corto} (${pr.licencia.replace(/ \([^)]*\)$/, "")}) · ver crédito` : fs.length ? "Ver foto real" : "";
}

// ---------------------------------------------------------------- UI y ciclo
function sincronizarUI() {
  const m = MUESTRAS[E.muestra];
  const luces = E.luz_arriba && E.luz_abajo ? "las dos luces" : E.luz_arriba ? "luz de arriba" : E.luz_abajo ? "luz de abajo" : "luces apagadas";
  $("estado").textContent = `${E.aumento}× (${E.aumento * 10} aumentos) · ${luces}`;
  $("b-luz").setAttribute("aria-pressed", String(E.luz_arriba));
  $("b-luz").textContent = E.luz_arriba ? "Apagar luz de arriba" : "Luz de arriba";
  $("b-laminilla").textContent = `Muestra: ${m.corto}`;
  $("o-laminilla-txt").textContent = m.corto;
  $("o-revolver-2").textContent = E.aumento === 2 ? "Cambiar a 4×" : "Cambiar a 2×";
  $("o-luz-arriba").setAttribute("aria-pressed", String(E.luz_arriba));
  $("o-luz-abajo").setAttribute("aria-pressed", String(E.luz_abajo));
  $("o-placa-txt").textContent = { blanca: "Blanca", negra: "Negra", cristal: "Cristal" }[E.placa];
  $("o-ojo-txt").textContent = { ninguno: "Dos ojos", izq: "Tapado izq.", der: "Tapado der." }[E.ojo];
  creditoCorto();
  if (perillas.enfoque) sincronizarPerillas();
}
let tAnt = 0, cedio = 0;
function cuadro(t) {
  const dt = Math.min(50, t - (tAnt || t)); tAnt = t;
  if (CAM && (E.modo === "normal" || E.modo === "ocular")) CAM.revisar(t);
  if (viaje) {
    const k = Math.min(1, (t - viaje.t0) / viaje.dur), e = suave(k);
    camara.position.lerpVectors(viaje.p0, viaje.p1, e);
    const meta = new THREE.Vector3().lerpVectors(viaje.q0, viaje.q1, e);
    controles.target.copy(meta); camara.lookAt(meta);
    if (k >= 1) { viaje = null; quitarInercia(controles); }
    sucio = true;
  } else if ((E.modo === "normal" || E.modo === "ocular") && controles?.update()) sucio = true;
  if (selAnim) {
    const s = selAnim, k = limitar((t - s.t0) / 420, 0, 1);
    CT.poner("selector", s.de + (s.a - s.de) * suave(k));
    if (k >= 1) selAnim = null;
    sucio = true;
  } else CT.paso(dt / 1000);
  const cedeAhora = CT.ids.reduce((n, id) => n + Math.abs(CT.estado(id).cede), 0);
  if (cedeAhora !== cedio) { cedio = cedeAhora; sucio = true; }
  if (placaAnim) {                               // la placa se levanta, se voltea (o se cambia) y se vuelve a asentar
    const k = Math.min(1, (t - placaAnim.t0) / 600);
    E.placaGiro = Math.sin(k * Math.PI) * 0.6;
    if (k >= 0.5 && E.placa !== placaAnim.sig) { E.placa = placaAnim.sig; revisarLuz(); }
    if (k >= 1) { placaAnim = null; E.placaGiro = 0; S.suena("placa.asienta"); }
    sucio = true;
  }
  if (TLA?.cuadro(t)) sucio = true;             // cambio de nivel: entra en un cuadro sin dedo
  if (!sucio) return;
  sucio = false;
  const s = estado();
  revisarLuz();
  if (GUIAME) {
    GUIAME.evaluar(s);
    guiaActual = GUIAME.G.activa ? guiaDelPaso(s) : null;
    ponerTarjeta();
    encuadrarPaso();
    revisarReto(s);
  }
  sincronizarUI();
  actualizarModelo();
  for (const [c, r] of Object.entries(realces)) { const ver = guiaActual?.control === c; for (const m of r.mallas) m.visible = ver; }
  const cs = guiaActual?.control || (E.modo === "ocular" ? controlDePista(s) : null);   // sin Guíame, la flecha va a lo que pide la pista
  SENAL?.apuntar(cs && realces[cs] && !REC.activo ? mallasFlecha(cs) : null, { lado: E.modo === "normal" && EN_HUECO[cs] ? ladoGuia : "arriba" });
  const pg = E.modo === "ocular" && guiaActual ? GUIA_OCULAR[guiaActual.control] : null;
  document.querySelectorAll("#ocular .guiada").forEach((el) => el.classList.remove("guiada"));
  if (pg) (pg.startsWith("perilla:") ? perillas[pg.slice(8)] : $(pg))?.classList.add("guiada");
  { const tarjeta = $("pasos").classList.contains("en-ocular") && !$("pasos").hidden, txt = tarjeta ? "" : guiaActual ? guiaActual.texto : pistaOcular(s);   // la tarjeta ya lo dice: no se repite arriba
    $("o-pista-guia").textContent = txt; $("ocular-pista").hidden = !txt && $("o-pista-nota").hidden; }
  if (RES?.actual()) RES.material.uniforms.uGrosor.value = 0.0011 + 0.0006 * (0.5 + 0.5 * Math.sin(t / 260));
  uAtenuar.value = RES?.actual() && E.modo === "normal" ? 1 : 0;
  if (E.modo === "ocular") { pintarCampo(); if (C) anotar(s); }
  camara.updateMatrixWorld();
  uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse);
  if (CAL.p.lejos !== Infinity) detalleLejano(escena, camara, CAL.p.lejos);
  dibujar();
  CAL.cuadro(t);
  vista3d(t);
  SENAL?.colocar();
  if (E.modo === "normal") {
    RES?.colocar();
    if (RES?.actual()) sucio = true;             // el contorno pulsa
  }
}
// por los oculares, un paso que se contesta (predecir, comparar, limpiar) trae su tarjeta: las respuestas van en ella, bajo el campo
function ponerTarjeta() {
  const p = GUIAME.G.activa ? GUIAME.pasos[GUIAME.G.paso] : null, t = $("pasos"), aqui = E.modo === "ocular" && !!(p?.acciones || p?.pide);
  const casa = aqui ? $("ocular-pista").parentElement : $("escena");
  if (t.parentElement === casa) return;
  t.classList.toggle("en-ocular", aqui); t.classList.remove("minimizada", "desplegada");
  if (aqui) casa.appendChild(t); else casa.insertBefore(t, casa.querySelector(".acciones"));
}
// paso nuevo de Guíame (o cambio de vista): la cámara va a la pieza que hay que tocar. Solo al cambiar: después, el
// alumno gira la cámara como quiera.
let encuadreDe = "";
function encuadrarPaso() {
  const c = guiaActual?.control || "", clave = guiaActual ? `${E.modo}:${GUIAME.G.paso}:${c}` : "";
  if (clave === encuadreDe) return;
  encuadreDe = clave;
  if (!c || REC.activo) return;
  if (E.modo === "ocular") { if (CERCA_PASO[c]) ponerCerca(false, 700); }
  else if (E.modo === "normal" && VISTA_PASO[c] && (VISTA_PASO[c] !== vistaNormal || poseGuia())) irA(VISTA_PASO[c]);      // «tubos» comparte vista con el paso de antes, pero no el encuadre
}
// la flecha va a UNA pieza: de las dos perillas de enfoque (una a cada lado de la columna, hacen lo mismo), la que queda
// de frente a la cámara; con las dos, la flecha caía entre ellas, sobre la cremallera (10 dic)
const UNA_DE_DOS = new Set(["enfoque"]);
function nodosFlecha(c, /** @type {THREE.Vector3 | null} */ mira = null) {      // mira: desde dónde se va a ver, si la cámara todavía no llega
  const nodos = Object.entries(CONTROL_DE_NODO).filter(([n, v]) => v === c && partes[n]).map(([n]) => n);
  if (!UNA_DE_DOS.has(c) || nodos.length < 2) return nodos;
  const p = new THREE.Vector3(), dist = (n) => { partes[n].getWorldPosition(p); return mira ? -p.dot(mira) : p.distanceTo(camara.position); };
  return [nodos.reduce((a, b) => (dist(b) < dist(a) ? b : a))];
}
function mallasFlecha(c, /** @type {THREE.Vector3 | null} */ mira = null) {
  const nodos = new Set(nodosFlecha(c, mira)), ms = realces[c].mallas.filter((m) => nodos.has(m.userData.nodo));
  return ms.length ? ms : realces[c].mallas;
}
// la pieza de la que habla la pista de los oculares (para la flecha): nunca se pide algo que no se señale
function controlDePista(s) {
  if (!E.luz_arriba && !E.luz_abajo) return "interruptor_arriba";
  if (!s.un_circulo && E.ojo === "ninguno") return "tubos";
  if (!s.enfocado_der) return "enfoque";
  if (!s.dioptria_bien && E.ojo !== "izq") return "dioptrias";
  return null;
}
function pistaOcular(s) {
  if (!E.luz_arriba && !E.luz_abajo) return "Todo oscuro: abajo, en el estereoscópico, toca el botón naranja «LUZ ARRIBA» al frente de la base (la luz de arriba es para lo que no deja pasar luz).";
  if (!s.un_circulo && E.ojo === "ninguno") return "Ves dos círculos: abajo, junta o separa los tubos de los oculares con el dedo hasta que se vuelvan uno.";
  if (!s.enfocado_der) return "Se ve borroso: abajo, gira con el dedo la perilla negra a un lado de la columna hasta que se vea nítido.";
  if (!s.dioptria_bien && E.ojo !== "izq") return "Un ojo se ve borroso: tápate el ojo derecho (con el botón del ojo, en la fila de arriba) y, abajo, gira con el dedo el anillo del ocular izquierdo.";
  return `Enfocado a ${E.aumento * 10}×. Arrastra la imagen para recorrer la muestra.`;
}
function revisarReto(s) {
  if (!PRUEBA?.reto.activo) return;
  if (E.muestra === "chia" && E.aumento === 4 && E.luz_arriba && s.un_circulo && s.enfocado) PRUEBA.terminarReto(true);
}

// ---------------------------------------------------------------- arranque
let iniciado = false;
function iniciar() {
  if (iniciado) return;
  iniciado = true;
  $("b-ajustes").hidden = false; $("portada").hidden = true; $("escena").hidden = false;
  $("lienzo").appendChild(renderer.domElement);
  ajustar();
  // el aviso llega después de pintar: si el tamaño cambió se vuelve a pintar ahí mismo, o ese cuadro saldría vacío
  const alMedir = () => { const otra = ajustar(); if (E.modo === "ocular") ponerCerca(); else { CAM?.limites(); if (!orbitado && !viaje) ponerCamara(poseVista(vistaNormal)); } if (otra) { camara.updateMatrixWorld(); dibujar(); } };
  new ResizeObserver(alMedir).observe($("lienzo")); new ResizeObserver(alMedir).observe($("lienzo-o"));
  new ResizeObserver(cambio).observe(CAMPO_EL);
  controles = new OrbitControls(camara, renderer.domElement);
  Object.assign(controles, { enableDamping: true, enablePan: false, minDistance: 0.1, maxDistance: 1.4, maxPolarAngle: 1.5, rotateSpeed: 0.8 });
  controles.addEventListener("start", () => { orbitado = true; });
  SENAL = crearSenal({ contenedor: $("escena"), camara, lienzo: renderer.domElement });
  CAM = crearCamara({ camara, controles, lienzo: renderer.domElement, mallas: () => tocables, volver: () => (E.modo === "ocular" ? ponerCerca(true) : irA("completa")),
    lejos: () => Math.max(...Object.keys(VISTAS).map((n) => { const p = poseVista(n); return p.p.distanceTo(p.t); })),
    marco: true, cambio, activo: () => (E.modo === "normal" || E.modo === "ocular") && !viaje && !gesto, libre: (ev) => !nodoEn(ev) && !(E.conocer && parteEn(ev)) });
  irA("completa", true);
  conectarToques(); conectarCampo(); crearConsola();
  const sinModelo = (e) => { $("cargando").textContent = "No se pudo cargar el estereoscópico."; registrarError(e); };
  Promise.all([modeloPrevio, datosPrevios]).then(([, datos]) => {
    L = datos;
    window.__estereo.L = L;
    TLA = crearPintor();
    TLA.empezar().then(() => {
      prepararModelo();
      rearmar();
      prepararKit();
      if (!orbitado) ponerCamara(poseVista(vistaNormal));      // ya con el instrumento: se mide de verdad
      $("cargando").hidden = true;
      cambio();
      document.dispatchEvent(new Event("estereo-listo"));
      bienvenida({ clave: "estereoscopio-bienvenida-v1", pieza: "una perilla, el selector o los tubos de los oculares", alCerrar: misterio });
      setTimeout(() => fetch("fotos/creditos.json").then((r) => r.json()).then((j) => { FOTO.lista = j.fotos; cambio(); }).catch((err) => reportar(err, "créditos de las fotos")), 1200);
    }).catch(sinModelo);
  }).catch(sinModelo);
  renderer.setAnimationLoop((t) => { try { cuadro(t); } catch (err) { registrarError(err); sucio = true; } });
}
function registrarError(err) { reportar(err, "estereoscopio"); }      // aviso en pantalla, una vez por error (kit/aviso-error.js)

// botones
$("empezar").addEventListener("click", iniciar);
document.querySelectorAll("#vistas button").forEach((b) => b.addEventListener("click", () => irA(b.dataset.vista)));
$("b-ocular").addEventListener("click", abrirOcular);
$("o-vertodo").addEventListener("click", () => { ponerCerca(true); cambio(); });
$("o-volver").addEventListener("click", cerrarOcular);
$("b-luz").addEventListener("click", () => luz("arriba"));
$("o-luz-arriba").addEventListener("click", () => luz("arriba"));
$("o-luz-abajo").addEventListener("click", () => luz("abajo"));
$("o-placa").addEventListener("click", () => cambiarPlaca());
$("o-revolver-2").addEventListener("click", () => cambiarAumento());
$("o-ojo").addEventListener("click", () => { E.ojo = { ninguno: "izq", izq: "der", der: "ninguno" }[E.ojo]; cambio(); });
$("o-laminilla").addEventListener("click", () => abrirCajon());
$("b-laminilla").addEventListener("click", () => abrirCajon());
$("cajon-cerrar").addEventListener("click", () => abrirCajon(false));
$("o-verfoto").addEventListener("click", () => { FOTO.i = 0; abrirFoto(); });
$("foto-otra").addEventListener("click", () => { FOTO.i++; abrirFoto(); });
$("foto-cerrar").addEventListener("click", () => abrirFoto(false));
$("b-guia").addEventListener("click", () => abrirGuia(!GUIAME.G.activa));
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
$("resumen-ok").addEventListener("click", () => abrirResumen(false));
$("resumen-cerrar").addEventListener("click", () => abrirResumen(false));
$("resumen-nueva").addEventListener("click", () => { sesion.reiniciar(); T.olvidar(); abrirResumen(true); });
$("aviso-cerrar").addEventListener("click", limpiarAvisos);
addEventListener("keydown", (e) => { if (e.key === "Escape") { if (!$("cajon").hidden) abrirCajon(false); else if (E.modo === "ocular") cerrarOcular(); } });

// solo para capturas y pruebas automáticas
window.__estereo = {
  // blindaje (pruebas): sonda de la vista 3D recién dibujada y si el campo debe verse en este momento
  tla: () => TLA, sonda3d: () => { dibujar(); return vista3d(performance.now(), true).ultima; },
  silueta: () => {                              // [x0, y0, x1, y1] del instrumento en pantalla, con todos sus vértices (pruebas)
    const r = renderer.domElement.getBoundingClientRect(), v = new THREE.Vector3(), c = [Infinity, Infinity, -Infinity, -Infinity]; camara.updateMatrixWorld();
    for (const o of tocables) { const P = o.geometry.attributes.position; for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld).project(camara); const x = r.left + (v.x + 1) / 2 * r.width, y = r.top + (1 - v.y) / 2 * r.height; c[0] = Math.min(c[0], x); c[1] = Math.min(c[1], y); c[2] = Math.max(c[2], x); c[3] = Math.max(c[3], y); } }
    return c;
  },
  letreroLuces: () => { const [base, letrero] = cajasLuces().map((o) => CAM.pantallaDe(o)); return { base, letrero }; },      // dónde caen en la pantalla (pruebas)
  tubosEnPantalla: () => {                      // [izquierda, derecha] de los dos tubos en la pantalla, con sus vértices (pruebas)
    const r = renderer.domElement.getBoundingClientRect(), v = new THREE.Vector3(), c = [Infinity, -Infinity], tubos = [partes.estereo_tubo_der, partes.estereo_tubo_izq]; camara.updateMatrixWorld();
    for (const o of tocables) { let q = o; while (q && !tubos.includes(q)) q = q.parent; if (!q) continue; const P = o.geometry.attributes.position; for (let i = 0; i < P.count; i++) { const x = r.left + (v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld).project(camara).x + 1) / 2 * r.width; c[0] = Math.min(c[0], x); c[1] = Math.max(c[1], x); } }
    return { x: c, orilla: [r.left, r.right], distancia: camara.position.distanceTo(controles.target) };
  },
  campoDebe: () => vigia.debe(),
  pintadas: () => pintadas,
  partes: () => partes,
  CT, OL, tlamatini: () => T, cuaderno: () => C, sincronizarControles,
  E, estado, abrirOcular, cerrarOcular, ponerMuestra, cambiarAumento, luz, cambiarPlaca, moverAltura, moverIpd, moverDioptria,
  abrirGuia, abrirCajon, abrirFoto, modoConocer, ficha, abrirRecorrido, irA, irParte, abrirResumen, aviso,
  guia: () => ({ activa: GUIAME?.G.activa, paso: GUIAME?.G.paso, control: guiaActual?.control || null }),
  paso: () => { const p = GUIAME?.G.activa && GUIAME.pasos[GUIAME.G.paso]; return p ? { id: p.id, control: guiaActual?.control || null, tlamatini: p.tlamatini || null } : null; },
  pasoDe: (/** @type {string} */ id) => GUIAME.pasos.findIndex((p) => p.id === id),
  irPaso(k) { GUIAME.G.paso = k; GUIAME.G.marcados = k; cambio(); },
  prueba: () => PRUEBA, sesion: () => JSON.parse(JSON.stringify(sesion.datos())), seleccion: () => RES?.actual()?.nombre || null,
  pantallaControl(c) {                          // centro en pantalla de un control (pruebas con toques reales)
    const n = nodosFlecha(c)[0];   // la misma pieza que señala la flecha
    if (!n || !partes[n]) return null;
    const c0 = c;
    camara.updateMatrixWorld();
    const caja = new THREE.Box3().setFromObject(partes[n]), r = renderer.domElement.getBoundingClientRect(), v = new THREE.Vector3();
    const pant = (x, y, z) => { v.set(x, y, z).project(camara); return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height }; };
    const ctr = caja.getCenter(new THREE.Vector3()), centro = pant(ctr.x, ctr.y, ctr.z);
    const es = (p) => CONTROL_DE_NODO[nodoEn({ clientX: p.x, clientY: p.y })] === c0;
    if (es(centro)) return centro;
    for (const fx of [0.5, 0.2, 0.8, 0, 1]) for (const fy of [0.5, 0.2, 0.8, 0, 1]) for (const fz of [0.5, 0, 1]) {   // si otra pieza tapa el centro: un punto donde sí se agarra
      const p = pant(caja.min.x + (caja.max.x - caja.min.x) * fx, caja.min.y + (caja.max.y - caja.min.y) * fy, caja.min.z + (caja.max.z - caja.min.z) * fz);
      if (es(p)) return p;
    }
    return centro;
  },
  // ¿se ve lo que el paso pide tocar? (pruebas): la pieza dentro del lienzo, sin otra pieza ni botón encima, y la flecha
  // sobre ella (distancia de la punta al punto de la pieza, en px de CSS)
  aLaVista(c = guiaActual?.control) {
    const p = c && this.pantallaControl(c);
    if (!p) return null;
    const r = renderer.domElement.getBoundingClientRect();
    const dentro = p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom;
    const tocable = CONTROL_DE_NODO[nodoEn({ clientX: p.x, clientY: p.y })] === c;
    const libre = document.elementFromPoint(p.x, p.y) === renderer.domElement;
    // la silueta de la pieza en pantalla (cajas propias de sus mallas) y si la punta de la flecha cae sobre ella
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    const q = new THREE.Vector3();
    for (const n of nodosFlecha(c)) partes[n].traverse((m) => {
      const bb = m.geometry?.boundingBox || (m.geometry?.computeBoundingBox(), m.geometry?.boundingBox); if (!bb || bb.isEmpty()) return;
      for (let i = 0; i < 8; i++) {
        q.set(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z).applyMatrix4(m.matrixWorld).project(camara);
        const sx = r.left + (q.x + 1) / 2 * r.width, sy = r.top + (1 - q.y) / 2 * r.height;
        x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy);
      }
    });
    const f = SENAL?.el && !SENAL.el.hidden ? SENAL.el.getBoundingClientRect() : null;
    const deLado = SENAL?.el.style.getPropertyValue("--giro") === "-90deg";      // entra por la izquierda: la punta es su orilla derecha
    const punta = f && (deLado ? { x: f.right, y: (f.top + f.bottom) / 2 } : { x: f.left + f.width / 2, y: f.bottom });
    // la punta, a lo ancho de la pieza y de su orilla de arriba hacia abajo (con 40 px de holgura arriba)
    const flecha = punta ? deLado ? punta.x >= x0 - 40 && punta.x <= x1 && punta.y >= y0 && punta.y <= y1 : punta.x >= x0 - 12 && punta.x <= x1 + 12 && punta.y >= y0 - 40 && punta.y <= y1 : null;
    return { c, dentro, tocable, libre, flecha, punta: punta && [Math.round(punta.x), Math.round(punta.y)], pieza: [x0, y0, x1, y1].map(Math.round), x: Math.round(p.x), y: Math.round(p.y), modo: E.modo };
  },
  listo: () => !!GUIAME, cambio, sonido: sonidoActivo,
  fotoLista: () => fotoLista(E.muestra),
  cam: () => camara.position.toArray().map((v) => +v.toFixed(5)),
  camaraKit: () => CAM, ponerCam(p, t) { camara.position.set(...p); if (t) controles.target.set(...t); controles.update(); orbitado = true; cambio(); },
  objetivo: () => controles.target.toArray(), viajando: () => !!viaje, vista: () => vistaNormal,
  nodoEn: (x, y) => nodoEn({ clientX: x, clientY: y }),
  controlDeNodo: (x, y) => CONTROL_DE_NODO[nodoEn({ clientX: x, clientY: y })] || null,   // qué control toma el dedo ahí (revision-uso.mjs)
  pintarCampo,
};
if (CAPTURA && CAPTURA !== "frio") iniciar();            // «frio»: con la portada, como un arranque real (medir-arranque.mjs)
