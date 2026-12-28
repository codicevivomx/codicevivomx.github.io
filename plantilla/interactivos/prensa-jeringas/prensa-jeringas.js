// Prensa hidráulica de jeringas (fis-6), hecha con el kit (../kit/), como la separación y el dinamómetro. En la mesa: la base
// de madera con la jeringa chica (5 mL) y la grande (20 mL) en sus abrazaderas, la manguera (la dibuja esta página como tubo
// flexible), un vaso con agua azul para llenar, el trapo, la pesa de 100 g, la regla y las jeringas de 10 y 50 mL de repuesto,
// acostadas. Atrás a la derecha, para Arquímedes: el soporte con el dinamómetro colgado de su pinza, otro vaso con 200 mL de
// agua y el cilindro de aluminio. Todos los modelos llegan juntos en mesa-{nivel}.glb (Tlahcuilo).
// Datos (partes, controles, Guíame, errores, preguntas y retos): prensa-jeringas.json, copia de
// plantilla/datos-instrumentos/prensa-jeringas.json, leído por ../kit/datos.js.
//
// Todo se hace con la mano, como en el laboratorio (estándar §15): la punta suelta de la manguera se arrastra al vaso o a la
// boquilla de la grande (y hacia arriba, hasta el tope); el émbolo chico se jala para aspirar y se empuja para pasar el agua;
// el aire que trae la manguera se saca vaciando la jeringa con la punta en el agua y volviéndola a llenar (ficha DEMO 113 de
// la Universitat de València); la pesa, el platillo, la regla, el trapo y las jeringas se arrastran; la pinza del soporte se
// desliza por la varilla. Los botones equivalentes viven solo en «Controles alternativos».
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { crearCamara } from "../kit/camara.js";
import { llevarRotulo } from "../kit/rotulos-auto.js";
import { crearSenal } from "../kit/senal.js";
import { materialNPR, contorno, materialRealce, uSolVista, uAtenuar } from "../kit/npr.js";
import { crearSonido } from "../kit/caquiztli.js";
import { alternarSonido, sonidoActivo, vibrar } from "../kit/sonido.js";
import { leer as leerAjuste } from "../kit/ajustes.js";
import { cargarDatos } from "../kit/datos.js";
import { crearResaltado, llenarFicha } from "../kit/resaltado.js";
import { crearGuiame, crearTlamatini } from "../kit/guiame.js";
import { crearCuaderno } from "../kit/cuaderno.js";
import { crearHallazgos } from "../mechero/hallazgos.js";
import { crearPrueba, retoDeDatos } from "../kit/prueba.js";
import { crearSesion, filasResumen, llenarResumen, vigilarErrores } from "../kit/evidencia.js";
import { campoRespuesta } from "../kit/respuesta.js";
import { leerTacto } from "../kit/tacto.js";
import { crearControles, limitarVibracion, VIBRA } from "../kit/maitl-controles.js";
import { crearTlahcuilo } from "../kit/tlahcuilo.js";
import { conTintaLimpia } from "../separacion/tinta-deluxe.js";
import { crearFuerzas } from "./fuerzas.js";
import niveles from "./niveles.json" with { type: "json" };
import tactoDatos from "./tacto.json" with { type: "json" };
import { instalarAvisos, reportar } from "../kit/aviso-error.js";
import { vigilarVista3d } from "../kit/lienzo-seguro.js";
import { crearCalidad, contornosChicos } from "../kit/calidad.js";
import { crearEncuadre } from "../encuadre-piezas/encuadre.js";
instalarAvisos("prensa-jeringas");
// Caquiztli: la página dice qué pasó y el motor elige el sonido (kit/sonidos/eventos.js)
const SON = crearSonido({ pieza: "prensa", paso: () => (GUIAME?.G.activa ? L.guiame[GUIAME.G.paso]?.titulo ?? null : null) });

const $ = (id) => document.getElementById(id);
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
const suave = (k) => k * k * (3 - 2 * k);
const CAPTURA = new URLSearchParams(location.search).get("captura");
const mesaPrevia = fetch(niveles.niveles.ligera.archivo).then((r) => { if (!r.ok) throw new Error("modelo de la mesa"); return r.arrayBuffer(); });
const datosPrevios = cargarDatos("prensa-jeringas.json");
const bienvenida = (o) => import("../kit/bienvenida.js").then((m) => m.bienvenida(o)).catch((err) => reportar(err, "bienvenida"));

// ---------------------------------------------------------------- medidas (metros; x a la derecha, y arriba, z hacia el alumno)
// Las jeringas: mm de escala por mL (π d² ÷ 4 con los Ø leídos), radio exterior, punta (local al barril: su pivote es la raya
// de 0), largo del sello al apoyo, cilindro y hasta dónde está graduada (prensa-jeringas/datos.json).
const JER = {
  5: { d: 12.45, mm: 8.214, ro: 0.00685, punta: -0.0142, apoyo: 0.0848, cil: 0.0738, grad: 6, b: "barril_chico", e: "embolo_chico", a: "agua_chica", area: 1.217 },
  10: { d: 15.9, mm: 5.036, ro: 0.00865, punta: -0.0142, apoyo: 0.0963, cil: 0.0853, grad: 12, b: "barril_diez", e: "embolo_diez", a: "agua_diez", area: 1.986 },
  20: { d: 20.05, mm: 3.167, ro: 0.010775, punta: -0.0137, apoyo: 0.1134, cil: 0.1024, grad: 24, b: "barril_grande", e: "embolo_grande", a: "agua_grande", area: 3.157 },
  50: { d: 29, mm: 1.514, ro: 0.01545, punta: -0.0138, apoyo: 0.116, cil: 0.105, grad: 60, b: "barril_cincuenta", e: "embolo_cincuenta", a: "agua_cincuenta", area: 6.605 },
};
const PRE = "prensa_jeringas_";
const Z0 = 0.06, X_CHICA = -0.022, X_GRANDE = 0.052, Z_RESP = -0.02, Y_ABRAZ = 0.1465;
const CON_TOPE = 0.007, CON_FLOJA = 0.0035;          // cuánto entra la manguera en el cono de la boquilla
const VOL_MANGUERA = 3.0;                            // mL: ≈ 24 cm de manguera de 4 mm (prensa-jeringas.json, verificar)
const RAPIDEZ_MAX = 60;                              // mm/s: más rápido es «de golpe» (verificar)
const DESCENTRADA = 0.008;                           // m del centro del platillo
const PATM = 101.3, FRICCION_N = 5.5;                // kPa · N (fricción del émbolo de salida: verificar)
const cabe = (k) => (JER[k].cil - 0.007) * 1000 / JER[k].mm;   // mL: hasta dónde llega el émbolo sin salirse de su barril
const MASA_CARGA = 0.11;                             // kg: pesa de 100 g + platillo de 10 g (verificar el platillo)
const VASO = { x: -0.115, z: 0.118 };                 // vaso con agua azul (para llenar)
const TRAPO_BASE = V3(0, 0, 0.096);                  // trapo extendido al frente de la base
const CARGA_MESA = V3(0.078, 0, 0.082), PLATO_MESA = V3(0.15, 0.003, 0.018);
const REGLA_X = { chica: -0.072, entre: 0.013 };
const SOPORTE = { x: 0.205, z: -0.125 };             // eje del dinamómetro (y del vaso de Arquímedes)
const M_POR_N = 0.02, GANCHO0 = 0.1 - 0.262, GANCHO_L = 0.016;
const MASA_AL_G = 66.3, EMPUJE_AL_N = 0.2405, VOL_CIL = 24.54e-6, AREA_VASO = 3.26e-3;   // dinamometro.json · vaso.json
const TABLA_VASO = [[0, 0.0026], [25, 0.01084], [50, 0.01852], [75, 0.02619], [100, 0.03387], [125, 0.04154], [150, 0.04922], [175, 0.05689], [200, 0.06457], [225, 0.07224], [250, 0.07992]];
function nivelVaso(mL) {
  for (let i = 1; i < TABLA_VASO.length; i++) if (mL <= TABLA_VASO[i][0]) { const [a, ya] = TABLA_VASO[i - 1], [b, yb] = TABLA_VASO[i]; return ya + (yb - ya) * (mL - a) / (b - a); }
  return TABLA_VASO.at(-1)[1];
}

// ---------------------------------------------------------------- estado
const INICIAL = {
  trapo_en: "mesa", punta: "mesa", manguera: "suelta", embolo_chico_mL: 0, agua_chica_mL: 0, aire_mL: 0, agua_salida_mL: 5, aire_salida_mL: 0,
  jeringa_salida: 20, salida_en: "abrazadera", plato_en: 20, carga_en: "mesa", carga_centrada: true, regla_en: "chica",
  lect_chica_antes: 0, lect_grande_antes: 0, lect_grande_despues: 0, lect_chica_despues: 0, medido_chico_mm: 0, medido_grande_mm: 0,
  agarrado: false, rapidez_mm_s: 0, rapidez_max_mm_s: 0,
  h_lleno1: false, h_purgado: false, h_lleno2: false, h_empuje1: false, h_regreso: false, h_empuje2: false, comparar_ok: false, cambio_ok: false,
  colgado: false, altura_pinza_m: 0.46, fraccion_sumergida: 0, toca_fondo: false, lect_aire_N: 0, lect_agua_N: 0, empuje_resp_N: 0, empuje_leido: false,
  aparatos_bien: 0, jeringas_secas: false, embolo_chico_fuera: false, embolo_salida_fuera: false, charco: false, partes_vistas: false,
  e_aire: false, e_zafada: false, e_golpe: false, e_descentrada: false, e_un_solo: false, e_jalar_grande: false,
  respuesta_comparar: null, respuesta_cambio: null, prediccion_mm: 0, fuerza_resp_N: 0,
};
const E = { ...INICIAL, conocer: false };
// lo que lleva la página y no es variable del archivo
const P = {
  manguera_agua: 0,                                  // mL de agua en la manguera (0 … VOL_MANGUERA)
  comprimido: 0,                                     // mL del aire de la chica que ya se aplastó en este empuje
  conexion: "bien",                                  // al doblarla: cómo estaba
  vaso_mL: 200,                                      // agua azul en el vaso
  repuesto: { 10: "mesa", 20: "abrazadera", 50: "mesa" },
  lugarMesa: {},                                     // pose acostada de cada repuesto en la mesa (la del .glb)
  h_conectar: null,                                  // alturas de los sellos al conectar (para «cuánto bajó / subió»)
  subidas: {},                                       // lo que subió el sello de salida con cada jeringa (mm)
  aparatos: {},
  carga_off: V3(),                                   // dónde quedó la pesa en el platillo (local)
};
let L = null;
const pulsos = {};
function pulso(v, ms = 1600) { E[v] = true; clearTimeout(pulsos[v]); pulsos[v] = setTimeout(() => { E[v] = false; cambio(); }, ms); cambio(); }
const S = () => E.jeringa_salida;
const conectada = () => E.punta === "grande" && (E.manguera === "bien" || E.manguera === "floja") && E.salida_en === "abrazadera";
const conPesa = () => E.carga_en === "platillo" && E.plato_en === S() && E.salida_en === "abrazadera";
// Ollin (fuerzas.js): lo que pasa con el agua de las jeringas y con el resorte del dinamómetro
const F = crearFuerzas({
  jeringas: Object.fromEntries(Object.entries(JER).map(([k, j]) => [k, { d_mm: j.d, cabe_mL: cabe(k) }])),
  cilindro: { masa_g: MASA_AL_G, alto_cm: 5, volumen_mL: VOL_CIL * 1e6 }, vaso: { radio_cm: Math.sqrt(AREA_VASO / Math.PI) * 100, agua_mL: 200 }, patm_kPa: PATM, friccion_N: FRICCION_N,
  alMojar: (v) => SON.suena("cilindro.agua", { fuerza: limitar(0.35 + v / 30, 0, 0.9) }),
  alFondo: (v) => { SON.suena("cilindro.fondo", { fuerza: limitar(0.35 + v / 30, 0, 0.9) }); vibraControl(VIBRA.tope); },
  alTope(lado, rapidez) { if (lado > 0) { SON.suena("resorte.tope", { fuerza: limitar(0.35 + rapidez / 600, 0, 1) }); vibrar(25); } },
  alFallar: (err) => reportar(err, "ollin"),
});
/** a Ollin: qué hay en las dos jeringas y en el platillo (si nada cambió, no hace nada) */
function alAgua() { F.prensa({ jeringa: S(), chica_mL: E.agua_chica_mL + E.aire_mL, salida_mL: E.agua_salida_mL + E.aire_salida_mL, carga_g: E.carga_en === "platillo" ? MASA_CARGA * 1000 : 0 }); return F.ver(); }
/** a Ollin: si cuelga el cilindro y cuánto podría bajar hasta tocar el fondo */
const alResorte = () => ({ colgado: E.colgado, baja_m: DIN.tubo ? pinzaY() + DIN.TUBO_DY + DIN.IND0 + GANCHO0 - (DIN.alto - DIN.SOLAPE) - (DIN.vasoY + 0.0026) : 1 });
const lecturaN = () => F.dina().lectura_N;
function estado() {
  const s = {};
  for (const k of Object.keys(INICIAL)) s[k] = E[k];
  return L ? L.derivar(s) : s;
}
const FORMULAS = {
  mm_por_mL_salida: (s) => JER[s.jeringa_salida]?.mm || 3.167,
  h_salida_mm: (s) => (s.agua_salida_mL + s.aire_salida_mL) * (JER[s.jeringa_salida]?.mm || 3.167),
  // de Ollin
  area_salida_cm2: () => (alAgua(), F.area()),
  fuerza_salida_N: () => alAgua().fuerza_carga_N,
  presion_kPa: () => alAgua().presion_kPa,
  multiplica: () => alAgua().ventaja,
  fuerza_entrada_ideal_N: () => alAgua().fuerza_dedo_N,
  bajo_chico_mm: () => (P.h_conectar ? (P.h_conectar.chico - E.embolo_chico_mL * JER[5].mm) : 0),
  subio_grande_mm: () => (P.h_conectar ? ((E.agua_salida_mL + E.aire_salida_mL) * JER[S()].mm - P.h_conectar.salida) : 0),
  lectura_N: () => lecturaN(),
  empuje_N: () => (E.colgado ? F.vaso().empuje_N : 0),
};

// ---------------------------------------------------------------- escena
// calidad automática (kit/calidad.js, estándar §16): en un cel débil baja la resolución, el suavizado, las texturas y el contorno
// de las piezas chicas; controles, física, sonidos, Guíame y errores son iguales en las tres
let TLA = null;                                      // Tlahcuilo: el dibujo de la mesa en sus tres niveles (crearPintor)
const CAL = crearCalidad({ alCambiar: (p, Q) => {
  renderer.setPixelRatio(Q.dpr());
  TLA?.alCambiarCalidad(Q.nivel, Q.historia.at(-1)?.razon || "calidad");     // cambia de malla y de material, sin recargar
  if (escena.children.length) tintaPropia();
  ajustar(); cambio();
} });
const renderer = new THREE.WebGLRenderer({ antialias: CAL.p.antialias, alpha: true, preserveDrawingBuffer: CAPTURA === "portada" });
renderer.setPixelRatio(CAL.dpr());
// el lienzo lleva el color de la página: el vidrio de Tlahcuilo tiñe lo que ya está pintado detrás, y sobre un lienzo transparente salía blanco
function ponerFondo() {
  if (CAPTURA === "portada") { renderer.setClearColor(0x000000, 0); return; }
  const c = [$("escena"), document.body].map((o) => getComputedStyle(o).backgroundColor).find((x) => x && x !== "transparent" && !/, 0\)$/.test(x));
  renderer.setClearColor(new THREE.Color(c || "#fafafa"), 1); cambio();
}
new MutationObserver(ponerFondo).observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] });
const escena = new THREE.Scene();
const camara = new THREE.PerspectiveCamera(30, 1, 0.005, 10);
const SOL = V3(-0.5, 0.78, 0.55).normalize();
let tAjusteTodo = 0;
let controles, CAM = null, SENAL = null, viaje = null, vistaNormal = "completa", orbitado = false, sucio = true;
const cambio = () => { sucio = true; };
function distPara(tam) {
  const vfov = THREE.MathUtils.degToRad(camara.fov), hfov = 2 * Math.atan(Math.tan(vfov / 2) * camara.aspect);
  return tam / Math.sin(Math.min(vfov, hfov) / 2) * (camara.aspect < 1 ? 0.72 : 1.04);
}
// vistas: [blanco, dirección desde el blanco, tamaño (m), tamaño en vertical]
const VISTAS = {
  completa: [[0.0, 0.08, 0.0], [0.12, 0.6, 1], 0.3, 0.33],
  trapo: [[-0.1, 0.03, 0.04], [0.05, 0.95, 1], 0.17, 0.2],
  punta: [[-0.08, 0.05, 0.035], [0.1, 0.6, 1], 0.15, 0.17],
  chico: [[-0.022, 0.11, 0.0], [0.08, 0.25, 1], 0.085, 0.1],
  boquilla: [[0.035, 0.05, 0.02], [0.1, 0.35, 1], 0.075, 0.085],
  platillo: [[0.065, 0.11, 0.04], [0.15, 0.55, 1], 0.12, 0.14],
  regla_chica: [[-0.045, 0.085, 0.0], [0.0, 0.04, 1], 0.045, 0.05],
  regla_grande: [[0.025, 0.085, 0.0], [0.0, 0.04, 1], 0.055, 0.06],
  regla: [[-0.02, 0.09, 0.0], [0.05, 0.3, 1], 0.1, 0.12],
  repuestos: [[0.11, 0.06, 0.06], [0.08, 0.7, 1], 0.15, 0.18],
  vaso_salida: [[-0.115, 0.15, 0.118], [0.1, 0.3, 1], 0.13, 0.16],   // el vaso con agua azul (VASO) y la jeringa encima
  arquimedes: [[0.22, 0.17, -0.08], [-0.15, 0.3, 1], 0.17, 0.22],
  dinamometro: [[0.205, 0.3, -0.125], [0, 0.05, 1], 0.05, 0.02],      // en celular, tres veces más cerca: a 360 los números eran puntitos y el paso pide leerlos (25 dic)
  pinza: [[0.2, 0.25, -0.13], [0.05, 0.25, 1], 0.16, 0.2],
  vaso_arq: [[0.205, 0.08, -0.125], [0, 0.25, 1], 0.07, 0.08],
};
// «Ver todo» de verdad: la distancia más corta desde la que TODO lo de la mesa cabe en la franja libre del lienzo (sin la
// barra, las vistas, la tarjeta de Guíame ni los botones). 11 dic (Gato): quedaba lejos en unos celulares y cortado en otros
// (el cálculo vive en ../encuadre-piezas/encuadre.js: lo comparten la separación y el mechero)
const CAJA_ARQ = [[0.1, 0, -0.265], [0.3, 0.6, -0.02]], DIR_ARQ = [-0.15, 0.3, 1];   // la mesa de Arquímedes: soporte, dinamómetro, vaso y cilindro
const ENC = crearEncuadre({ camara, mallas: () => tocables, zonaLibre: () => zonaLibre() });
const poseCompleta = (parte = null) => ENC.pose({ dir: parte ? DIR_ARQ : camara.aspect < 1 ? [-0.32, 0.62, 1] : [0.12, 0.6, 1], parte });
function poseVista(n) {
  if (n === "completa") { const p = poseCompleta(); if (p) return p; }
  if (n === "regla_grande" && E.regla_en !== "entre") n = "regla";          // junto a la chica, de tan cerca la regla quedaba fuera del cuadro
  if (n === "arquimedes") { const p = poseCompleta(CAJA_ARQ); if (p) return p; }   // el soporte entero: la pinza de arriba no se corta
  const [t, d, tam, cel] = VISTAS[n] || VISTAS.completa, tt = V3(...t);
  // las vistas que siguen a una pieza que se mueve
  if (n === "regla_chica" && B.chico) tt.y = selloY(5) - 0.004;
  if (n === "regla_grande" && B.chico) { tt.y = (selloY(5) + selloY(S())) / 2; tt.x = 0.016; }
  if (n === "chico" && B.chico) tt.y = Z0 + E.embolo_chico_mL * JER[5].mm / 1000 + 0.04;
  if (n === "dinamometro" && DIN.tubo) tt.y = yDisco() - 0.004;
  return { p: tt.clone().addScaledVector(V3(...d).normalize(), distPara(camara.aspect < 1 && cel || tam)), t: tt };
}
function ponerCamara(pose) { camara.position.copy(pose.p); if (controles) { controles.target.copy(pose.t); controles.update(); } camara.lookAt(pose.t); }
function viajar(pose, dur) { if (!dur) { ponerCamara(pose); viaje = null; return; } viaje = { t0: performance.now(), dur, p0: camara.position.clone(), p1: pose.p, q0: controles.target.clone(), q1: pose.t }; }
function irA(n, inmediato = false) {
  ajustar(); orbitado = false; vistaNormal = n;
  $("escena").classList.toggle("de-cerca", n !== "completa");
  document.querySelectorAll("#vistas button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.vista === n)));
  viajar(poseVista(n), inmediato ? 0 : 850);
  cambio();
}
function ajustar() {
  const el = $("lienzo"), w = el.clientWidth || innerWidth, h = el.clientHeight || innerHeight;
  const antes = renderer.getSize(new THREE.Vector2());
  if (antes.x !== w || antes.y !== h) renderer.setSize(w, h, false);      // cambiar el tamaño vacía el lienzo: solo si de verdad cambió
  renderer.domElement.style.width = `${w}px`; renderer.domElement.style.height = `${h}px`;
  camara.aspect = w / h; camara.updateProjectionMatrix(); cambio();
}
/** Pinta la escena tal como está, sin mover la física. */
function pintarEscena() {
  camara.updateMatrixWorld();
  uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse);
  if (TLA?.nivel) TLA.dibujar(); else renderer.render(escena, camara);
}

// ---------------------------------------------------------------- la mesa: modelos y piezas hechas aquí
const N = {};                                        // nodos de los .glb por nombre
const B = {}, EM = {}, AG = {};                      // barril, émbolo y agua de cada jeringa (5, 10, 20, 50)
const partes = {}, tocables = [], zonas = [], realces = {}, apuntes = {};
let FICHAS = [], fichaActual = null;
const pz = {};                                       // piezas hechas por la página
const mat = (name, hex, tipo = "toon", gris = 0, op) => materialNPR({ name, userData: { cv_tipo: tipo, cv_hex: hex, cv_gris: gris, ...(op ? { cv_opacidad: op } : {}) } });
const zonaToque = (geo, nombre, padre, pos) => { const z = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ visible: false })); if (pos) z.position.copy(pos); z.userData.nombre = nombre; padre.add(z); zonas.push(z); return z; };
const visibleDe = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
const selloY = (k) => { const b = B[k]; if (!b) return 0; b.updateMatrixWorld(true); return EM[k].getWorldPosition(V3()).y; };

// la manguera: tubo flexible que la página redibuja cuando se mueve su punta suelta
const MANG = { tubo: null, agua: null, curva: null, clave: "", punto: V3(), arrastre: null };
function hacerManguera() {
  const g = new THREE.Group(); g.name = "manguera_viva";
  MANG.tubo = new THREE.Mesh(new THREE.BufferGeometry(), mat("manguera_viva", "DCE8F0", "vidrio"));
  MANG.tubo.name = "manguera_tubo"; MANG.tubo.renderOrder = 2;
  MANG.agua = new THREE.Mesh(new THREE.BufferGeometry(), mat("agua_manguera_viva", "2F7FD0", "liquido", 0, 0.8));
  MANG.agua.name = "manguera_agua"; MANG.agua.renderOrder = 1;
  g.add(MANG.agua, MANG.tubo);
  escena.add(g);
  partes[PRE + "manguera"] = MANG.tubo; partes[PRE + "agua_manguera"] = MANG.agua;
  tocables.push(MANG.tubo);
  MANG.zonaPunta = zonaToque(new THREE.SphereGeometry(0.011, 10, 8), "punta", escena);
  MANG.marca = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.02, 0.014), new THREE.MeshBasicMaterial({ visible: false })); MANG.marca.raycast = () => {};
  escena.add(MANG.marca);
  apuntes.punta = [MANG.marca];
}
function puntaInicio() { return B.chico ? B[5].localToWorld(V3(0, JER[5].punta + CON_TOPE, 0)) : V3(X_CHICA, 0.0528, 0); }
function puntaBoquilla(conexion = E.manguera) { const k = S(); B[k].updateMatrixWorld(true); return B[k].localToWorld(V3(0, JER[k].punta + (conexion === "floja" ? CON_FLOJA : CON_TOPE), 0)); }
function rutaManguera() {
  const A = puntaInicio(), A2 = A.clone().add(V3(0, -0.012, 0));
  const nivel = 0.0185;                                // sobre la base (12 mm + radio)
  if (MANG.arrastre) {
    const p = MANG.arrastre.clone(), m = A.clone().lerp(p, 0.5);
    m.y = Math.min(m.y, Math.max(0.004, Math.min(A.y, p.y) - 0.03)); m.z += 0.02;
    return [A, A2, V3(A.x - 0.006, 0.026, 0.02), m, p.clone().add(V3(0, -0.008, 0)), p];
  }
  if (E.punta === "grande") {
    const Bq = puntaBoquilla(), B2 = Bq.clone().add(V3(0, -0.012, 0)), mx = (A.x + Bq.x) / 2, mz = Math.max(A.z, Bq.z) + 0.034;
    if (E.manguera === "doblada") return [A, A2, V3(A.x + 0.004, 0.024, 0.024), V3(mx - 0.007, nivel, mz), V3(mx, nivel + 0.001, mz + 0.03), V3(mx + 0.007, nivel, mz), V3(Bq.x - 0.004, 0.024, Bq.z + 0.024), B2, Bq];
    return [A, A2, V3(A.x + 0.004, 0.024, 0.022), V3(mx, nivel, mz), V3(Bq.x - 0.004, 0.024, Bq.z + 0.022), B2, Bq];
  }
  if (E.punta === "vaso") {
    const top = VASO_ALTO + 0.008;
    return [A, A2, V3(-0.035, 0.021, 0.02), V3(-0.055, nivel, 0.04), V3(VASO.x + 0.03, 0.05, VASO.z - 0.026), V3(VASO.x + 0.016, top, VASO.z - 0.008), V3(VASO.x + 0.004, top - 0.02, VASO.z), V3(VASO.x, 0.01, VASO.z)];
  }
  return [A, A2, V3(-0.032, 0.021, 0.02), V3(-0.03, nivel, 0.043), V3(-0.016, 0.0045, 0.064), puntaEnMesa()];
}
let VASO_ALTO = 0.096;
const puntaEnMesa = () => V3(0.012, E.trapo_en === "base" ? 0.0125 : 0.0034, 0.074);   // encima del trapo si está al frente
function rehacerManguera() {
  const pts = rutaManguera();
  const clave = pts.map((p) => p.toArray().map((v) => v.toFixed(4)).join(",")).join(";") + `|${P.manguera_agua.toFixed(2)}`;
  if (clave === MANG.clave) return;
  MANG.clave = clave;
  const curva = new THREE.CatmullRomCurve3(pts, false, "centripetal");
  MANG.curva = curva;
  MANG.tubo.geometry.dispose(); MANG.tubo.geometry = new THREE.TubeGeometry(curva, 64, 0.003, 10, false);
  // el agua llena la manguera desde la punta suelta (por ahí entra al aspirar del vaso)
  const f = limitar(P.manguera_agua / VOL_MANGUERA, 0, 1);
  MANG.agua.visible = f > 0.01;
  if (MANG.agua.visible) {
    const n = 40, q = [];
    for (let i = 0; i <= n; i++) q.push(curva.getPointAt(1 - f + f * i / n));
    MANG.agua.geometry.dispose(); MANG.agua.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(q), 48, 0.0019, 8, false);
  }
  MANG.punto.copy(pts.at(-1));
  // dentro del vaso, la manguera se agarra donde pasa por el borde (el vidrio tapa la punta)
  MANG.agarre = E.punta === "vaso" && !MANG.arrastre ? pts.at(-3).clone() : MANG.punto.clone();
  MANG.zonaPunta.position.copy(MANG.agarre);
  MANG.marca.position.copy(MANG.agarre);
  cambio();
}

function hacerPiezas() {
  // charco de agua azul en la base (error: manguera zafada)
  pz.charco = new THREE.Mesh(new THREE.CircleGeometry(0.03, 28), mat("charco_azul", "2F7FD0", "liquido", 0, 0.7));
  pz.charco.rotation.x = -Math.PI / 2; pz.charco.scale.set(1.5, 0.8, 1); pz.charco.position.set(0.02, 0.0124, 0.022); pz.charco.visible = false;
  escena.add(pz.charco);
  // burbujas de aire que suben en el vaso al vaciar la jeringa con la punta en el agua
  pz.burbujas = [];
  const mB = mat("burbuja_aire", "FFFFFF", "vidrio");
  for (let i = 0; i < 10; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.0017, 8, 6), mB); b.visible = false; escena.add(b); pz.burbujas.push({ m: b, v: 0 }); }
  // mesa
  const mesa = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.002, 0.5), mat("mesa_prensa", "C9CFD8")); mesa.renderOrder = -10; mesa.material.depthWrite = false;      // es el piso: se pinta primero y deluxe no le dibuja contorno
  mesa.position.set(0.03, -0.0011, -0.02); escena.add(mesa);
}
function gancho() {                                   // gancho de alambre: de la pinza a la argolla del dinamómetro
  const g = new THREE.Group(), m = mat("gancho_alambre", "C3C4C8", "metal", 0.55);
  const varilla = new THREE.Mesh(new THREE.CylinderGeometry(0.0011, 0.0011, GANCHO_L * 0.7, 10), m); varilla.position.y = -GANCHO_L * 0.35; g.add(varilla);
  const curva = new THREE.Mesh(new THREE.TorusGeometry(0.0035, 0.0011, 8, 20, Math.PI * 1.3), m);
  curva.position.set(0, -GANCHO_L * 0.7 - 0.0028, 0); curva.rotation.set(0, Math.PI / 2, Math.PI * 0.85); g.add(curva);
  return g;
}
// Arquímedes: soporte con su pinza, dinamómetro colgado, vaso con 200 mL y el cilindro de aluminio
const DIN = { tubo: null, indicador: null, resorte: null, cil: null, gancho: null, IND0: 0, TUBO_DY: 0, SOLAPE: 0, alto: 0.05, casa: V3(), vasoY: 0, anim: null };
F.arquimedes(alResorte());
const yDisco = () => (DIN.tubo ? DIN.tubo.getWorldPosition(V3()).y + DIN.IND0 - M_POR_N * lecturaN() : 0.3);
function prepararArquimedes(gD, gS, vasoA) {
  gS.position.set(SOPORTE.x, 0, SOPORTE.z);
  DIN.gancho = gancho(); escena.add(DIN.gancho);
  DIN.tubo = N.dinamometro_tubo; DIN.indicador = N.dinamometro_indicador; DIN.resorte = N.dinamometro_resorte;
  gD.position.set(SOPORTE.x, 0, SOPORTE.z);
  gD.updateMatrixWorld(true);
  const bArg = new THREE.Box3().setFromObject(N.dinamometro_argolla);
  DIN.TUBO_DY = -GANCHO_L - (bArg.max.y - DIN.tubo.position.y) + 0.002;   // del punto de la pinza al origen del tubo
  DIN.IND0 = DIN.indicador.position.y;
  DIN.cil = N.dinamometro_cilindro;
  escena.attach(DIN.cil); DIN.cil.rotation.set(0, 0, 0); DIN.cil.position.set(0, 0, 0); DIN.cil.updateMatrixWorld(true);
  const bC = new THREE.Box3().setFromObject(DIN.cil);
  DIN.alto = bC.max.y; DIN.SOLAPE = bC.max.y - 0.0556;
  // el vaso, sobre la placa del soporte, bajo el gancho
  gS.updateMatrixWorld(true);
  // solo la placa (la varilla cuelga de ella)
  const bBase = new THREE.Box3();
  N.soporte_base.traverse((o) => { let x = o; while (x && x !== N.soporte_base) { if (x === N.soporte_varilla) return; x = x.parent; } if (o.isMesh) bBase.expandByObject(o, true); });
  DIN.vasoY = bBase.max.y;
  vasoA.position.set(SOPORTE.x, DIN.vasoY, SOPORTE.z);
  DIN.casa.set(Math.max(bBase.max.x + 0.03, SOPORTE.x + 0.085), 0, SOPORTE.z + 0.07);
  DIN.cil.position.copy(DIN.casa);
  partes.soporte_pinza = N.soporte_pinza;
}
function pinzaY() { return E.altura_pinza_m + cede("pinza") * 0.0004; }
function puntoGancho() {                              // punto más bajo del gancho del dinamómetro
  return V3(SOPORTE.x, pinzaY() + DIN.TUBO_DY + DIN.IND0 + GANCHO0 - M_POR_N * lecturaN(), SOPORTE.z);
}
function nivelArq() { return DIN.vasoY + nivelVaso(200) + (E.colgado ? F.vaso().desplazado_mL * 1e-6 / AREA_VASO : 0); }

// Tlahcuilo: los nodos existen desde el principio y la página trabaja con ellos (los mueve, los cambia de lugar, les pone zonas de toque y
// marcas); las mallas y los materiales los cuelga él, nivel por nivel. Aquí va solo lo que depende de las mallas de cada nivel.
const nodoDe = (o) => { for (; o; o = o.parent) if (TLA.nodos[o.name] === o) return o; return null; };
// grosores del §14: base 1.1 mm, piezas 0.8–1.0, vidrio y lo chico 0.6–0.7
const GROSOR = { [PRE + "base"]: 0.0011, [PRE + "abrazadera_grande"]: 0.0008, [PRE + "plato"]: 0.0008, [PRE + "carga"]: 0.0007, [PRE + "regla"]: 0.0006, [PRE + "trapo"]: 0.0008 };
// realces de la guía: qué nodos (y, en el émbolo chico, solo su apoyo coral)
const REALCE = { trapo: [PRE + "trapo"], embolo_chico: [PRE + "embolo_chico"], embolo_salida_10: [PRE + "embolo_diez"], embolo_salida_20: [PRE + "embolo_grande"], embolo_salida_50: [PRE + "embolo_cincuenta"],
  carga: [PRE + "carga"], plato: [PRE + "plato"], regla: [PRE + "regla"], cilindro: ["dinamometro_cilindro"], pinza: ["soporte_pinza", "soporte_pinza_mariposa"] };
const AGUAS = [5, 10, 20, 50].map((k) => PRE + JER[k].a), LIQUIDO = { vaso_llenado_liquido: "2F7FD0", vaso_arquimedes_liquido: "BFE0F2" };
const PROPIAS = [];                                  // lo que dibuja la página: el gancho de alambre
function crearPintor(cargador) {
  for (const c of Object.keys(REALCE)) realces[c] = { material: materialRealce(), mallas: [] };
  TLA = crearTlahcuilo({
    manifiesto: niveles, renderer: conTintaLimpia(renderer), escena, camara, calidad: CAL, previo: { ligera: mesaPrevia }, pedirCuadro: cambio,
    leer: (datos) => new Promise((ok, mal) => cargador.parse(datos, "", (g) => ok(g.scene), mal)),
    ocupado: () => !!gesto || !!viaje,               // no cambia de nivel con un dedo abajo
    grosor: (o) => GROSOR[nodoDe(o)?.name] || 0.0007,
    rayasFinas: true,                                // en ligera se perdían rayas de las escalas, justo donde hay que leer (24 dic)
    cuerpoDe: nodoDe,                                // cada nodo se mueve aparte
    alArmar(V) {                                     // el agua de cada vaso, de su color
      for (const [n, hex] of Object.entries(LIQUIDO)) V.percha(n).traverse((o) => {
        if (!o.isMesh || o.material.userData.cv_tipo !== "liquido") return;
        o.material = o.material.clone(); o.material.name = n; Object.assign(o.material.userData, { cv_hex: hex, cv_opacidad: 0.62 });
      });
    },
    alVestir(V) {
      // a la resolución de ligera, una raya de 0.6 mm mide menos de un pixel y sale cortada: ahí lleva el doble
      if (V.nivel === "ligera") for (const o of V.mallas) for (const h of o.children) if (h.userData.cvContorno) h.material.uniforms.uGrosor.value *= 2;
      V.datos.realces = {};
      for (const o of V.mallas) {
        const n = nodoDe(o)?.name, tipo = o.material.userData?.tipo;
        if (AGUAS.includes(n)) o.renderOrder = -1;   // el agua se dibuja antes que su barril de vidrio
        if (tipo !== "toon" && tipo !== "metal" && tipo !== "coral") continue;
        for (const [c, ns] of Object.entries(REALCE)) if (ns.includes(n) && !(c === "embolo_chico" && tipo !== "coral")) {
          const m = contorno(o, 0.0016, realces[c].material); m.visible = false; m.renderOrder = 2; (V.datos.realces[c] ||= []).push(m);
        }
      }
    },
    alCambiar: rearmar,
  });
  // el enlace manda; si no trae calidad, la guardada en Ajustes (la calidad no conoce «deluxe»: su base es alta)
  TLA.eleccion = (new URLSearchParams(location.search).get("calidad") || leerAjuste("calidad")) === "deluxe" ? "deluxe" : CAL.forzada ? (CAL.nivel === "ligera" ? "ligera" : "alta") : "auto";
  renderer.domElement.addEventListener("webglcontextlost", () => TLA.contextoPerdido());
  renderer.domElement.addEventListener("webglcontextrestored", () => { TLA.contextoDevuelto(); cambio(); });
}
// lo que se toca y lo que se realza, con las mallas del nivel que se ve
function rearmar() {
  const V = TLA.vestidos[TLA.nivel]; if (!V) return;
  tocables.length = 0; tocables.push(...V.mallas, ...PROPIAS, ...(MANG.tubo ? [MANG.tubo] : []));
  for (const [c, x] of Object.entries(realces)) x.mallas = V.datos.realces[c] || [];
  const sel = RES?.actual()?.nombre; if (sel) { RES.quitar(); RES.seleccionar(sel); }
  tintaPropia(); cambio();
}
// en deluxe la tinta se dibuja en pantalla para toda la escena: lo que dibuja la página guarda su contorno
function tintaPropia() {
  contornosChicos(escena, CAL.p.contornoMin);
  if (TLA?.nivel === "deluxe") for (const o of PROPIAS) for (const h of o.children) if (h.userData.cvContorno) h.visible = false;
}

function prepararModelos() {
  Object.assign(N, TLA.nodos);
  const gP = N.prensa_jeringas;
  for (const [k, j] of Object.entries(JER)) { B[k] = N[PRE + j.b]; EM[k] = N[PRE + j.e]; AG[k] = N[PRE + j.a]; }
  // los repuestos: la pose acostada del .glb es su lugar en la mesa
  gP.updateMatrixWorld(true);
  for (const k of [10, 50]) { P.lugarMesa[k] = { p: B[k].position.clone(), q: B[k].quaternion.clone() }; }
  P.lugarMesa[20] = { p: P.lugarMesa[10].p.clone().setY(JER[20].ro + 0.0018), q: P.lugarMesa[10].q.clone() };
  // vasos: el de agua azul (llenar) y el de Arquímedes, con su propio líquido
  const vasoLl = N.vaso_llenado, vasoA = N.vaso_arquimedes;
  vasoLl.position.set(VASO.x, 0, VASO.z);
  pz.vasoLl = vasoLl; pz.vasoA = vasoA;
  pz.liqLl = N.vaso_llenado_liquido; pz.liqA = N.vaso_arquimedes_liquido;
  vasoLl.updateMatrixWorld(true);
  VASO_ALTO = new THREE.Box3().setFromObject(N.vaso_llenado_cuerpo).max.y;
  pz.liqAlto = new THREE.Box3().setFromObject(pz.liqLl).max.y - 0.0026;
  partes.vaso_llenado = vasoLl; partes.vaso_arquimedes = vasoA;
  prepararArquimedes(N.dinamometro, N.soporte, vasoA);
  hacerManguera();
  // zonas de toque generosas (lo chico): el apoyo de cada émbolo, la pesa, el platillo, la pinza del soporte
  for (const k of [5, 10, 20, 50]) zonaToque(new THREE.CylinderGeometry(JER[k].ro + 0.006, JER[k].ro + 0.006, 0.02, 12), k === 5 ? "embolo_chico" : `embolo_${k}`, EM[k], V3(0, JER[k].apoyo - 0.006, 0));
  zonaToque(new THREE.CylinderGeometry(0.019, 0.019, 0.03, 12), "carga", N[PRE + "carga"], V3(0, 0.016, 0));
  zonaToque(new THREE.CylinderGeometry(0.028, 0.028, 0.012, 16), "plato", N[PRE + "plato"], V3(0, 0.001, 0));
  zonaToque(new THREE.BoxGeometry(0.03, 0.03, 0.05), "pinza", N.soporte_pinza, V3(0, 0, 0.08));
  zonaToque(new THREE.CylinderGeometry(0.02, 0.02, 0.16, 10), "tubo_din", DIN.tubo, V3(0, -0.06, 0));
  zonaToque(new THREE.CylinderGeometry(0.018, 0.018, DIN.alto, 10), "cilindro", DIN.cil, V3(0, DIN.alto / 2, 0));
  DIN.gancho.traverse((o) => { if (o.isMesh) PROPIAS.push(o); });
  for (const o of PROPIAS) contorno(o, 0.0007);
  rearmar();
  hacerPiezas();
  prepararRealces();
}

// marcas para la flecha de la guía (los realces los viste cada nivel: crearPintor)
function prepararRealces() {
  const marca = (padre, pos, tam = [0.02, 0.03, 0.02]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(...tam), new THREE.MeshBasicMaterial({ visible: false }));
    m.position.copy(pos); m.raycast = () => {}; padre.add(m); return m;
  };
  apuntes.trapo = [marca(N[PRE + "trapo"], V3(0, 0.006, 0), [0.05, 0.01, 0.04])];
  apuntes.embolo_chico = [marca(EM[5], V3(0, JER[5].apoyo, 0), [0.016, 0.01, 0.016])];
  for (const k of [10, 20, 50]) { apuntes[`embolo_salida_${k}`] = [marca(EM[k], V3(0, JER[k].apoyo, 0), [0.02, 0.01, 0.02])]; }
  apuntes.carga = [marca(N[PRE + "carga"], V3(0, 0.02, 0), [0.022, 0.03, 0.022])];
  apuntes.plato = [marca(N[PRE + "plato"], V3(0, 0.002, 0), [0.04, 0.006, 0.04])];
  apuntes.regla = [marca(N[PRE + "regla"], V3(0, 0.08, 0), [0.025, 0.12, 0.004])];
  for (const k of [10, 50]) apuntes[`jeringa_${k}`] = [marca(B[k], V3(0, 0.03, 0), [0.02, 0.05, 0.02])];
  for (const k of [10, 20, 50]) apuntes[`salida_${k}`] = [marca(B[k], V3(0, 0.04, 0), [0.02, 0.06, 0.02])];
  apuntes.cilindro = [marca(DIN.cil, V3(0, 0.028, 0), [0.026, 0.05, 0.026])];
  apuntes.pinza = [marca(N.soporte_pinza, V3(0, 0, 0.06), [0.02, 0.02, 0.06])];
  // al leer, la flecha llega al sello, que cuelga de su émbolo y se mueve con él: con una marca fija en el barril señalaba la madera de atrás (pasos 9 y 15)
  const sello = (k) => marca(EM[k], V3(0, 0, 0), [0.008, 0.002, 0.008]);
  apuntes.ver_chica = [sello(5)];
  apuntes.ver_grande_marca = {};
  for (const k of [10, 20, 50]) apuntes.ver_grande_marca[k] = sello(k);
  apuntes.ver_dinamometro = [marca(DIN.indicador, V3(0, 0.002, 0), [0.02, 0.004, 0.02])];   // la flecha llega al disco por arriba: antes tapaba la escala que hay que leer
}

// ---------------------------------------------------------------- cada jeringa en su lugar (cada cuadro)
const OBJ_ANIM = new Map();                          // objeto → { de, a, t0, dur, arco }
function animar(o, a, dur = 360, arco = 0.02) { OBJ_ANIM.set(o, { de: o.position.clone(), a: a.clone(), t0: performance.now(), dur, arco }); cambio(); }
function colocarJeringas() {
  const k = S(), kk = (JER[k].ro + 0.0004) / (JER[20].ro + 0.0004);
  const ab = N[PRE + "abrazadera_grande"];
  if (ab) { ab.scale.set(kk, 1, kk); }
  const zEje = Z_RESP + 0.02 * kk;
  for (const j of [10, 20, 50]) {
    const b = B[j];
    if (j === k) {
      if (E.salida_en === "abrazadera") { if (!OBJ_ANIM.has(b)) b.position.set(X_GRANDE, Z0, zEje); b.quaternion.identity(); }
      else if (E.salida_en === "vaso") { if (!OBJ_ANIM.has(b)) b.position.set(VASO.x, VASO_ALTO - 0.004 - JER[j].punta, VASO.z); b.quaternion.identity(); }
    } else if (!OBJ_ANIM.has(b)) {
      const l = P.lugarMesa[P.repuesto[j] === "mesa" ? j : j] || P.lugarMesa[10];
      b.position.copy(l.p); b.quaternion.copy(l.q);
    }
  }
  // émbolos y agua de cada jeringa
  const pon = (j, vol, agua) => {
    const e = EM[j];
    if (e.parent !== B[j]) return;                    // ya está fuera de su barril
    e.position.y = vol * JER[j].mm / 1000 + (j === 5 ? cede("embolo_chico") : j === k ? cede("embolo_salida") : 0) * 0.0004;
    AG[j].scale.y = Math.max(0.0001, agua / 5);
    AG[j].visible = agua > 0.01;
  };
  pon(5, E.embolo_chico_mL, E.agua_chica_mL);
  for (const j of [10, 20, 50]) {
    if (j === k) pon(j, E.agua_salida_mL + E.aire_salida_mL, E.agua_salida_mL);
    else pon(j, P.repuestoMl?.[j] ?? 5, P.repuestoMl?.[j] ?? 5);
  }
}

// platillo y pesa: dónde van
function colocarPlatoYCarga() {
  const plato = N[PRE + "plato"], carga = N[PRE + "carga"];
  if (E.plato_en === "mesa" || !EM[E.plato_en]) {
    if (plato.parent !== escena) { escena.attach(plato); }
    if (!OBJ_ANIM.has(plato)) { plato.position.copy(PLATO_MESA); plato.quaternion.identity(); }
  } else {
    const e = EM[E.plato_en];
    if (plato.parent !== e) { e.attach(plato); animar(plato, V3(0, JER[E.plato_en].apoyo + 0.0002 + (E.plato_en === 50 ? 0.003 : 0), 0), 320, 0.012); }
    if (!OBJ_ANIM.has(plato)) { plato.position.set(0, JER[E.plato_en].apoyo + 0.0002 + (E.plato_en === 50 ? 0.003 : 0), 0); }
    plato.quaternion.identity();
    plato.rotation.z = E.e_descentrada ? 0.09 * Math.sign(P.carga_off.x || 1) : 0;
  }
  if (E.carga_en === "platillo") {
    if (carga.parent !== plato) { plato.attach(carga); animar(carga, V3(P.carga_off.x, 0.0027, P.carga_off.z), 300, 0.015); }
    if (!OBJ_ANIM.has(carga)) carga.position.set(P.carga_off.x, 0.0027, P.carga_off.z);
    carga.quaternion.identity();
  } else {
    if (carga.parent !== escena) escena.attach(carga);
    if (!OBJ_ANIM.has(carga) && !(gesto?.control === "carga" && gesto.movio)) { carga.position.copy(CARGA_MESA); carga.quaternion.identity(); }
  }
}

// ---------------------------------------------------------------- el agua: cuánto se mueve al empujar o jalar
// Maitl: los dos émbolos y la pinza del soporte (tacto.json). Un solo lugar mueve cada uno: el dedo, los «Controles alternativos»
// y el reinicio pasan por CT; lo que de verdad avanzó lo dicen el agua y Ollin, y CT se queda con eso
const TACTO = leerTacto(tactoDatos), vibraControl = limitarVibracion(vibrar);
let armando = false, empuje = {};                    // empuje: { dt, dedo } del movimiento en curso
const CT = crearControles(Object.values(TACTO.controles), {
  alCambiar(id, v) {
    if (armando) return;
    if (id === "embolo_chico") recorrerChico(v - E.embolo_chico_mL);
    else if (id === "embolo_salida") recorrerSalida(v - E.agua_salida_mL - E.aire_salida_mL);
    else { SON.mueve("pinza.desliza", v - E.altura_pinza_m, 0.25); E.altura_pinza_m = v; cambio(); }
  },
  alTope(id, lado, { rapidez } = {}) {
    vibraControl(VIBRA.tope);
    if (id !== "pinza") SON.suena("embolo.tope", { fuerza: limitar(0.25 + (rapidez || 0) * (id === "embolo_chico" ? JER[5].mm : JER[S()].mm) / 250, 0.25, 0.8) });
  },
});
const cede = (id) => CT.estado(id).cede;             // cuánto se dobla el control contra su tope (−1…1)
const doblada = () => E.punta === "grande" && E.manguera === "doblada";
function alDia(id, v) { armando = true; CT.poner(id, v, { motivo: "reinicio" }); armando = false; }
/** Lleva el control a donde lo pide el dedo, dentro de los topes de este momento. */
function llevar(id, pide, valor, min, max) {
  if (CT.valor(id) !== valor()) { armando = true; CT.limites(id, min, Math.max(max, valor())); armando = false; alDia(id, valor()); }
  if (id !== "pinza" && doblada()) { min = valor() - 1e-6; max = valor() + 1e-6; }      // no pasa el agua: el émbolo no se mueve
  CT.limites(id, min, Math.max(max, valor()));
  CT.empujar(id, pide - CT.valor(id));
  if (Math.abs(CT.valor(id) - valor()) > 1e-7) alDia(id, limitar(valor(), min, Math.max(max, valor())));
}
// el roce del émbolo: suena mientras se mueve y vibra cada medio mL (más fuerte si levanta la pesa)
function rozar(mm, de, a) {
  SON.mueve("embolo.desliza", mm, 60);
  if (Math.floor(de * 2) !== Math.floor(a * 2)) vibraControl(conPesa() && conectada() ? 18 : 6);
}
// Δ < 0: empujar (sale lo de abajo: primero agua, luego aire) · Δ > 0: jalar (entra lo que haya en la punta)
function moverChico(objetivo, { dt = 0, dedo = true, puedeSalir = true } = {}) {
  if (E.embolo_chico_fuera) return;
  // 11 dic (Gato, en su cel): el émbolo se zafaba sin querer. Ahora se detiene en el tope y solo sale si se sigue jalando
  // con ganas (2 mL más allá); y el que salió se vuelve a meter arrastrándolo a su jeringa (meterEmbolo)
  const max = conectada() ? 6.1 : cabe(5), suelto = !conectada() && !doblada();
  if (suelto && objetivo > max + 2 && puedeSalir) { sacarEmbolo(5); return; }
  if (suelto && objetivo > max + 0.6) avisoUna("tope_chico", "Tope. Para sacar el émbolo, suéltalo y vuelve a jalar.", 2600);
  if (doblada() && Math.abs(objetivo - E.embolo_chico_mL) > 0.3) avisoUna("doblada", "La manguera está doblada: el agua no pasa y el émbolo no baja. Arrástrala de lado para enderezarla.", 4500);
  empuje = { dt, dedo };
  llevar("embolo_chico", objetivo, () => E.embolo_chico_mL, 0, max);
}
function recorrerChico(d) {
  const antes = E.embolo_chico_mL, { dt, dedo } = empuje;
  if (Math.abs(d) < 1e-9) return;
  if (conectada()) d = moverConectado(d);
  else if (E.punta === "vaso") d = moverAlVaso(d);
  else d = moverAlAire(d);
  E.embolo_chico_mL = limitar(antes + d, 0, 9);
  // rapidez del sello (mm/s), con el dedo
  if (dedo && dt > 0) {
    const v = Math.abs(d) * JER[5].mm / (dt / 1000);
    E.rapidez_mm_s = E.rapidez_mm_s * 0.5 + v * 0.5;
    if (d < 0) E.rapidez_max_mm_s = Math.max(E.rapidez_max_mm_s, E.rapidez_mm_s);
  }
  redondear();
  rozar(d * JER[5].mm, antes, E.embolo_chico_mL);
  cambio();
}
// los volúmenes, redondeados a 0.0001 mL: las condiciones del archivo comparan con == 0
function redondear() { for (const k of ["agua_chica_mL", "aire_mL", "agua_salida_mL", "aire_salida_mL", "embolo_chico_mL"]) E[k] = Math.abs(E[k]) < 1e-4 ? 0 : Math.round(E[k] * 1e4) / 1e4; P.manguera_agua = Math.round(P.manguera_agua * 1e4) / 1e4; }
function moverAlVaso(d) {
  if (d < 0) {                                       // empujar: sale agua al vaso, después el aire en burbujas
    let q = -d;
    const agua = Math.min(q, E.agua_chica_mL); E.agua_chica_mL -= agua; q -= agua; P.vaso_mL += agua;
    if (P.manguera_agua < VOL_MANGUERA && agua > 0) P.manguera_agua = Math.min(VOL_MANGUERA, P.manguera_agua + agua);
    const aire = Math.min(q, E.aire_mL); E.aire_mL -= aire; q -= aire;
    if (aire > 0) soltarBurbujas(aire);
    return d + q;                                    // lo que no se pudo (ya estaba vacía)
  }
  // jalar: primero entra el aire que trae la manguera; cuando ya está llena, entra agua del vaso
  let q = d;
  const hueco = VOL_MANGUERA - P.manguera_agua;
  if (hueco > 0) { const x = Math.min(q, hueco); P.manguera_agua += x; E.aire_mL += x; q -= x; }
  if (q > 0) { E.agua_chica_mL += q; P.vaso_mL -= q; }
  return d;
}
function moverAlAire(d) {
  if (d < 0) {                                       // empujar con la punta fuera: el agua sale por la punta (se tira)
    let q = -d;
    const aire = Math.min(q, E.aire_mL); E.aire_mL -= aire; q -= aire;   // con la punta abierta y la jeringa de cabeza, sale…
    const agua = Math.min(q, E.agua_chica_mL); E.agua_chica_mL -= agua; q -= agua;
    if (agua > 0.05 && E.punta === "mesa") { E.charco = true; }
    return d + q;
  }
  // jalar con la punta en el aire: entra el agua que quedó en la manguera y luego aire
  let q = d;
  const x = Math.min(q, P.manguera_agua); P.manguera_agua -= x; E.agua_chica_mL += x; q -= x;
  E.aire_mL += q;
  return d;
}
function moverConectado(d) {
  alAgua();
  if (d < 0) {
    const pos0 = E.embolo_chico_mL;
    let q = -d, hecho = 0;
    // con aire en la chica y algo que levantar, el aire se aplasta antes de que el agua se mueva (ley de Boyle)
    if (E.aire_mL > 0) {
      const falta = Math.max(0, E.aire_mL * F.aplasta() - P.comprimido), x = Math.min(q, falta);
      P.comprimido += x; q -= x; hecho += x;
      if (conPesa()) pulso("e_aire");
      if (q <= 0) return d;
    }
    // la manguera floja con la pesa: se sale de la boquilla y tira el agua
    if (E.manguera === "floja" && conPesa() && q > 0.15) { zafar(); return E.embolo_chico_mL - pos0; }
    // de golpe: la pesa brinca y se cae
    if (conPesa() && E.rapidez_mm_s > RAPIDEZ_MAX) { golpe(); }
    // la pesa en la orilla: el émbolo de salida se atora a la mitad de su camino
    if (conPesa() && !E.carga_centrada && P.h_conectar && FORMULAS.subio_grande_mm() > 6) { if (!E.e_descentrada) SON.suena("embolo.tope", { fuerza: 0.4 }); pulso("e_descentrada", 2500); return -hecho; }
    // pasa primero el agua y luego el aire que no está aplastado; Ollin dice cuánto cabe del otro lado
    alAgua();
    q = -F.empujar(-Math.min(q, E.agua_chica_mL + Math.max(0, E.aire_mL - P.comprimido)));
    const agua = Math.min(q, E.agua_chica_mL), aire = q - agua;
    E.agua_chica_mL -= agua; E.agua_salida_mL += agua; E.aire_mL -= aire; E.aire_salida_mL += aire;
    if (E.agua_chica_mL <= 0.001 && E.aire_mL <= P.comprimido + 1e-6) { E.aire_salida_mL += E.aire_mL - P.comprimido; E.aire_mL = 0; P.comprimido = 0; }
    return -(hecho + q);
  }
  // jalar: primero se estira el aire aplastado; luego el agua regresa de la jeringa de salida (su émbolo baja) mientras haya
  const suelta = Math.min(d, P.comprimido); P.comprimido -= suelta;
  const x = F.empujar(d - suelta), aire = Math.min(x, E.aire_salida_mL);
  E.aire_salida_mL -= aire; E.aire_mL += aire;
  E.agua_salida_mL -= x - aire; E.agua_chica_mL += x - aire;
  if (x < d - suelta - 1e-6) avisoUna("vacio", "Ya no hay agua que regresar de la jeringa de salida: el émbolo no sube más.", 3000);
  return suelta + x;
}
function moverSalida(objetivo, { puedeSalir = true } = {}) {                     // el émbolo de la jeringa de salida, con el dedo
  const k = S(), extra = 16 / JER[k].mm;            // sale si se jala 16 mm más allá del tope (como el chico)
  if (E.embolo_salida_fuera) return;
  if (objetivo > cabe(k) + extra && puedeSalir && E.salida_en !== "abrazadera" && E.agua_salida_mL <= 0.05) { sacarEmbolo(k); return; }
  llevar("embolo_salida", objetivo, () => E.agua_salida_mL + E.aire_salida_mL, 0, cabe(k));
}
function recorrerSalida(d) {
  const antes = E.agua_salida_mL + E.aire_salida_mL;
  if (Math.abs(d) < 1e-9) return;
  if (E.salida_en === "vaso" || !conectada()) {
    if (d < 0) {                                     // empujar: sale el agua (al vaso si está encima)
      const q = Math.min(-d, antes), agua = Math.min(q, E.agua_salida_mL);
      E.agua_salida_mL -= agua; E.aire_salida_mL = Math.max(0, E.aire_salida_mL - (q - agua));
      if (E.salida_en === "vaso") P.vaso_mL += agua; else if (agua > 0.05) E.charco = true;
    } else E.aire_salida_mL += d;                    // entra aire por la boquilla abierta
  } else if (d > 0 && E.manguera === "floja") { pulso("e_jalar_grande"); E.aire_salida_mL += d; }     // la manguera floja deja entrar aire
  else {
    // con la manguera puesta, lo que gana una jeringa lo pierde la otra (Ollin): jalar el grande jala el agua de la chica y al revés
    alAgua();
    const x = -F.empujar(-Math.max(d, -E.agua_salida_mL));             // lo que entró a la de salida (negativo: lo que salió)
    const agua = x > 0 ? Math.min(x, E.agua_chica_mL) : x;
    E.agua_chica_mL -= agua; E.aire_mL -= x - agua; E.agua_salida_mL += agua; E.aire_salida_mL += x - agua;
    E.embolo_chico_mL -= x;
  }
  redondear();
  const a = E.agua_salida_mL + E.aire_salida_mL;
  rozar((a - antes) * JER[S()].mm, antes, a);
  cambio();
}
function sacarEmbolo(k) {
  const e = EM[k];
  if (k === 5) { if (E.embolo_chico_fuera) return; E.embolo_chico_fuera = true; E.embolo_chico_mL = 0; if (E.agua_chica_mL > 0.05 && E.trapo_en === "mesa") E.charco = true; E.agua_chica_mL = 0; E.aire_mL = 0; /* las gotas caen en el trapo */ P.manguera_agua = E.punta === "vaso" ? 0 : P.manguera_agua; }
  else { if (E.embolo_salida_fuera) return; E.embolo_salida_fuera = true; }
  escena.attach(e);
  // acostado sobre el frente de la base (donde va el trapo: ahí caen las gotas), sin encimarse con el vaso ni con el otro émbolo
  const destino = k === 5 ? V3(0.04, 0.017, 0.066) : V3(0.058, 0.019, 0.09);
  e.quaternion.setFromEuler(new THREE.Euler(0, 0, Math.PI / 2));
  animar(e, destino, 520, 0.03);
  SON.suena("embolo.sale", { fuerza: 0.5 }); vibrar(15);
  cambio();
}
// el émbolo que salió vuelve a su barril (arrastrándolo a la boca de su jeringa)
function meterEmbolo(k) {
  const e = EM[k];
  if (e.parent === B[k]) return;
  OBJ_ANIM.delete(e); B[k].add(e); e.position.set(0, 0, 0); e.quaternion.identity();
  if (k === 5) { E.embolo_chico_fuera = false; E.embolo_chico_mL = 0; } else E.embolo_salida_fuera = false;
  SON.suena("embolo.entra"); vibrar(10);
  cambio();
}
function soltarBurbujas(mL) {
  const n = Math.min(pz.burbujas.length, Math.max(1, Math.round(mL * 4)));
  let i = 0;
  for (const b of pz.burbujas) { if (i >= n) break; if (b.v) continue; b.v = 1; b.m.visible = true; b.m.position.set(VASO.x + (Math.random() - 0.5) * 0.006, 0.012 + i * 0.004, VASO.z + (Math.random() - 0.5) * 0.006); i++; }
  SON.suena("aire.burbuja", { fuerza: 0.7 });
}
function zafar() {
  E.punta = "mesa"; E.manguera = "suelta"; E.charco = true;
  E.agua_chica_mL = Math.max(0, E.agua_chica_mL - 1.2); E.embolo_chico_mL = E.agua_chica_mL + E.aire_mL;
  P.h_conectar = null; P.manguera_agua = Math.max(0, P.manguera_agua - 1);
  pulso("e_zafada", 2500);
  SON.suena("manguera.zafa"); vibrar(40);
  if (E.carga_en === "platillo") caerPesa();
  terminarGesto();
}
function golpe() {
  pulso("e_golpe", 2500);
  caerPesa();
  if (E.manguera === "floja") zafar();
}
function caerPesa() {
  if (E.carga_en !== "platillo") return;
  E.carga_en = "mesa"; P.carga_off.set(0, 0, 0);
  const c = N[PRE + "carga"]; escena.attach(c);
  animar(c, CARGA_MESA.clone().add(V3(-0.02, 0, -0.01)), 520, 0.04);
  setTimeout(() => SON.suena("pesa.cae"), 450); vibrar(35);
}
let gesto = null;
function terminarGesto() { if (gesto) { CT.soltar(gesto.control); gesto = null; controles.enabled = true; E.agarrado = false; } }

// ---------------------------------------------------------------- acciones (con el dedo o con «Controles alternativos»)
function ponerPunta(donde, conexion = "floja") {
  const antes = E.punta;
  if (donde === "grande") {
    if (E.salida_en !== "abrazadera") return "La jeringa de salida no está en su abrazadera.";
    E.punta = "grande"; E.manguera = conexion; P.comprimido = 0;
    P.h_conectar = { chico: E.embolo_chico_mL * JER[5].mm, salida: (E.agua_salida_mL + E.aire_salida_mL) * JER[S()].mm };
    SON.suena("manguera.conecta"); vibrar(20);
  } else {
    if (antes === "grande" && E.manguera === "doblada") E.manguera = "bien";
    E.punta = donde; E.manguera = "suelta"; P.h_conectar = null;
    SON.suena(donde === "vaso" ? "punta.agua" : "manguera.saca", { fuerza: 0.6 });
  }
  MANG.arrastre = null;
  cambio();
  return true;
}
function alTope() {
  if (E.punta !== "grande") return "Primero pon la punta de la manguera en la boquilla de la jeringa de salida.";
  if (E.manguera === "doblada") return "Primero endereza la manguera.";
  if (E.manguera === "bien") return true;
  E.manguera = "bien"; SON.suena("manguera.tope"); vibrar(25); cambio();
  return true;
}
function doblar(si = E.manguera !== "doblada") {
  if (E.punta !== "grande") return "La manguera se dobla cuando está conectada a las dos jeringas.";
  if (si) { P.conexion = E.manguera; E.manguera = "doblada"; }
  else { E.manguera = P.conexion === "floja" ? "floja" : "bien"; }
  SON.suena("manguera.dobla", { fuerza: 0.7 });
  vibrar(15); cambio();
  return true;
}
function ponerTrapo(donde) {
  const tr = N[PRE + "trapo"];
  if (donde === "jeringas") {                        // secar: pasa por las jeringas y regresa al frente de la base
    const ok = E.agua_chica_mL <= 0.05 && E.agua_salida_mL <= 0.05 && E.punta !== "grande";
    animar(tr, V3(0.0, 0.07, 0.03), 300, 0.04);
    setTimeout(() => { animar(tr, TRAPO_BASE, 380, 0.03); }, 380);
    SON.mueve("trapo.frota", 1, 1);
    if (E.charco) E.charco = false;
    if (!ok) { cambio(); return E.trapo_en === "mesa" ? (E.trapo_en = "base", true) : "Así se secan las gotas de afuera. Para guardarlas, primero vacía las jeringas."; }
    E.jeringas_secas = true; E.trapo_en = "base"; cambio();
    return true;
  }
  if (donde === "charco") { E.charco = false; animar(tr, V3(0.02, 0.0125, 0.03), 300, 0.03); setTimeout(() => animar(tr, TRAPO_BASE, 380, 0.03), 380); E.trapo_en = "base"; SON.mueve("trapo.frota", 1, 1); cambio(); return true; }
  E.trapo_en = donde; animar(tr, donde === "base" ? TRAPO_BASE : P.trapoMesa, 380, 0.03); SON.mueve("trapo.frota", 0.5, 1); cambio();
  return true;
}
function ponerCarga(donde, off = V3()) {
  if (donde === "platillo") {
    if (E.plato_en !== S() || E.salida_en !== "abrazadera") return "Primero pon el platillo en el émbolo de la jeringa de salida.";
    E.carga_en = "platillo"; P.carga_off.copy(off).setY(0);
    E.carga_centrada = Math.hypot(off.x, off.z) <= DESCENTRADA;
    SON.suena("pesa.asienta"); vibrar(20);
  } else {
    E.carga_en = "mesa"; P.carga_off.set(0, 0, 0); E.carga_centrada = true;
    const c = N[PRE + "carga"]; if (c.parent !== escena) escena.attach(c);
    animar(c, CARGA_MESA, 420, 0.03);
    SON.suena("pesa.asienta", { fuerza: 0.7 });
  }
  cambio();
  return true;
}
function ponerPlato(donde) {
  if (donde !== "mesa" && (E.salida_en !== "abrazadera" || donde !== S())) return "El platillo va en el émbolo de la jeringa que está en la abrazadera.";
  if (E.carga_en === "platillo") return "Primero quita la pesa del platillo.";
  E.plato_en = donde; SON.suena("platillo.asienta"); vibrar(12); cambio();
  return true;
}
function ponerRegla(donde) { E.regla_en = donde; animar(N[PRE + "regla"], V3(REGLA_X[donde], 0.0122, -0.0182), 360, 0.01); SON.suena("regla.asienta", { fuerza: 0.6 }); cambio(); return true; }
// cambiar la jeringa de salida: la nueva a la abrazadera; la de antes, acostada en el lugar de la nueva; el platillo, a la mesa
function cambiarJeringa(k) {
  if (k === S()) return true;
  if (E.punta === "grande") return "Primero saca la punta de la manguera de la jeringa que está en la abrazadera.";
  if (E.carga_en === "platillo") return "Primero quita la pesa del platillo.";
  if (E.salida_en !== "abrazadera" || E.embolo_salida_fuera) return "La jeringa de salida ya no está en la abrazadera.";
  const vieja = S();
  P.repuestoMl ||= { 10: 5, 20: 5, 50: 5 };
  P.repuestoMl[vieja] = E.agua_salida_mL;
  const lugar = P.lugarMesa[k];
  P.lugarMesa[vieja] = { p: lugar.p.clone().setY(JER[vieja].ro + 0.0018), q: lugar.q.clone() };
  if (E.plato_en === vieja) E.plato_en = "mesa";
  E.jeringa_salida = k; E.agua_salida_mL = P.repuestoMl[k] ?? 5; E.aire_salida_mL = 0;
  P.repuesto[k] = "abrazadera"; P.repuesto[vieja] = "mesa";
  // las dos viajan
  const kk = (JER[k].ro + 0.0004) / (JER[20].ro + 0.0004);
  B[k].quaternion.identity(); animar(B[k], V3(X_GRANDE, Z0, Z_RESP + 0.02 * kk), 520, 0.06);
  B[vieja].quaternion.copy(P.lugarMesa[vieja].q); animar(B[vieja], P.lugarMesa[vieja].p, 520, 0.05);
  SON.suena("jeringa.encaja"); vibrar(20);
  cambio();
  return true;
}
function salidaAlVaso() {
  if (E.punta === "grande") return "Primero saca la punta de la manguera de la jeringa de salida.";
  if (E.carga_en === "platillo") return "Primero quita la pesa del platillo.";
  if (E.salida_en === "vaso") return true;
  E.salida_en = "vaso";
  animar(B[S()], V3(VASO.x, VASO_ALTO - 0.004 - JER[S()].punta, VASO.z), 560, 0.05);
  SON.suena("jeringa.vaso"); cambio();
  return true;
}
function colgar(si) {
  if (si === E.colgado) return true;
  E.colgado = si;
  if (!si) { E.fraccion_sumergida = 0; E.toca_fondo = false; }
  F.colgar(alResorte());
  DIN.anim = { de: DIN.cil.position.clone(), t0: performance.now(), dur: si ? 320 : 420 };
  if (si) { SON.suena("cilindro.cuelga", { fuerza: 0.7 }); vibrar(20); } else SON.suena("cilindro.mesa");
  cambio();
  return true;
}
const moverPinza = (y) => llevar("pinza", y, () => E.altura_pinza_m, 0.24, 0.46);
function responderAparato(id) {
  const ap = L.datos.resultado.aparatos.find((a) => a.id === id);
  const sig = { undefined: "Pascal", Pascal: "Arquímedes", "Arquímedes": "Pascal" };
  P.aparatos[id] = sig[P.aparatos[id]];
  E.aparatos_bien = L.datos.resultado.aparatos.filter((a) => P.aparatos[a.id] === a.principio).length;
  SON.suena("respuesta.bien", { fuerza: 0.6 });
  if (E.aparatos_bien === 6) { aviso("¡Bien! Pascal: un líquido encerrado empuja igual por todos lados. Arquímedes: el agua (o el aire) empuja hacia arriba lo que se mete en ella.", 5000); }
  else if (Object.keys(P.aparatos).length === 6 && ap) avisoUna("aparatos", "Revisa los que tienen el color que no va: ¿empuja un líquido encerrado (Pascal) o el agua o el aire de alrededor (Arquímedes)?", 4000);
  pintarAparatos();
  cambio();
}

// ---------------------------------------------------------------- respuestas (Guíame, retos y tabla)
function lecturaRegla(k) {                            // lo que marca la regla a la altura del sello (mm)
  const r = N[PRE + "regla"]; r.updateMatrixWorld(true);
  return (selloY(k) - (r.getWorldPosition(V3()).y + 0.005)) * 1000;
}
function reglaJunto(k) { return k === 5 ? true : E.regla_en === "entre"; }
const tolRegla = 1.5;
function responder(variable, v) {
  const reto = !!PRUEBA?.reto.activo;
  if (variable.startsWith("lect_") && variable.endsWith("_N")) {
    if (!E.colgado) return "Primero cuelga el cilindro del gancho.";
    if (!F.dina().quieto) return "El disco todavía sube y baja: espera a que se quede quieto para leer.";
    const real = lecturaN();
    if (variable === "lect_agua_N" && E.fraccion_sumergida < 1) return "El cilindro no está todo dentro del agua: baja un poco más la pinza.";
    if (Math.abs(v - real) > 0.05 + 1e-9) { sesion.anotar("respuestas", { que: variable, v, real: +real.toFixed(3) }); return "No coincide: cuenta las rayitas desde el 0 de la escala de newtons; cada una vale 0.1 N."; }
    E[variable] = v; sesion.anotar("respuestas", { que: variable, v, real: +real.toFixed(3) }); SON.suena("respuesta.bien");
    aviso(`¡Bien! Marca ${v} N.`, 2500); cambio(); return true;
  }
  if (variable === "empuje_resp_N") {
    const esp = E.lect_aire_N && E.lect_agua_N ? E.lect_aire_N - E.lect_agua_N : EMPUJE_AL_N;
    if (Math.abs(v - esp) > 0.03 + 1e-9) return `Revisa la resta: ${E.lect_aire_N || "lo del aire"} − ${E.lect_agua_N || "lo del agua"}.`;
    E.empuje_resp_N = v; E.empuje_leido = true; SON.suena("respuesta.bien"); alCuaderno();
    aviso(`¡Eso! El agua empuja el cilindro hacia arriba con unos ${v} N: lo mismo que pesa el agua que el cilindro hace a un lado.`, 5000);
    cambio(); return true;
  }
  if (variable.startsWith("lect_")) {
    const k = variable.includes("chica") ? 5 : S();
    if (!reglaJunto(k)) return "La regla está lejos de la jeringa grande: arrástrala en medio de las dos.";
    const real = lecturaRegla(k);
    sesion.anotar("respuestas", { que: variable, v, real: +real.toFixed(1), dif: +(v - real).toFixed(1) });
    if (v > 0 && v < 20) return "Escribe la lectura en milímetros: si la regla dice 8.4 cm, son 84 mm.";
    if (Math.abs(v - real) > tolRegla) { cambio(); return "No coincide: busca la rayita que queda justo a la altura del sello (la orilla de arriba del agua). Cada rayita es 1 mm; los números grandes son centímetros."; }
    E[variable] = Math.round(v);
    if (E.lect_chica_antes && E.lect_chica_despues) E.medido_chico_mm = E.lect_chica_antes - E.lect_chica_despues;
    if (E.lect_grande_antes && E.lect_grande_despues) E.medido_grande_mm = E.lect_grande_despues - E.lect_grande_antes;
    SON.suena("respuesta.bien"); vibrar(10); alCuaderno();
    if (!$("tabla").hidden) abrirTabla(true);
    cambio(); return true;
  }
  if (variable === "respuesta_comparar") {
    if (!(E.medido_chico_mm > 0 && E.medido_grande_mm > 0)) { pulso("e_un_solo", 2000); return "A tu tabla le falta un recorrido: lee los dos sellos antes y después de empujar."; }
    const bien = String(v).startsWith("Chico: recorre");
    E.respuesta_comparar = v;
    if (!bien) { vibrar(30); return `Mira tu tabla: el chico bajó ${E.medido_chico_mm} mm y el grande subió ${E.medido_grande_mm} mm. ¿Y cuál levantó la pesa?`; }
    E.comparar_ok = true;
    aviso(`¡Eso! El grande subió ${E.medido_grande_mm} mm por ${E.medido_chico_mm} mm del chico: ${(E.medido_chico_mm / Math.max(1, E.medido_grande_mm)).toFixed(1)} veces menos. Su émbolo tiene ${(JER[20].area / JER[5].area).toFixed(1)} veces más área, y empuja ${(JER[20].area / JER[5].area).toFixed(1)} veces más fuerte.`, 6500);
    cambio(); return true;
  }
  if (variable === "respuesta_cambio") {
    const k = S(), esperada = k === 50 ? "Menos" : k === 10 ? "Más" : "Lo mismo";
    E.respuesta_cambio = v;
    if (!String(v).startsWith(esperada)) { vibrar(30); return k === 50 ? "Mírala otra vez: la de 50 mL es mucho más ancha; los mismos 5 mL ocupan menos altura." : "Mírala otra vez: la de 10 mL es más angosta que la de 20; los mismos 5 mL ocupan más altura."; }
    E.cambio_ok = true;
    aviso(k === 50 ? "¡Sí! Subió menos, pero empuja con más fuerza: su émbolo tiene 5.4 veces el área del chico." : "¡Sí! Subió más, pero empuja con menos fuerza: su émbolo tiene 1.6 veces el área del chico.", 5500);
    cambio(); return true;
  }
  if (reto && variable === "prediccion_mm") { E.prediccion_mm = v; aviso(`Anotaste ${v} mm. Ahora empuja despacio hasta el fondo.`, 3500); mostrarCampoReto(); cambio(); return true; }
  if (reto && variable === "fuerza_resp_N") { E.fuerza_resp_N = v; PRUEBA.revisar(estado(), { final: true }); mostrarCampoReto(); cambio(); return true; }
  return "No entendí esa respuesta.";
}

// ---------------------------------------------------------------- avisos y errores
const AVISO_MS = 5000;
let tAviso = 0;
const yaAvisado = {};
function aviso(t, ms = AVISO_MS) { $("aviso-texto").textContent = t; $("aviso").hidden = false; clearTimeout(tAviso); tAviso = setTimeout(limpiarAvisos, ms); cambio(); }
function avisoUna(clave, t, ms) { const ahora = performance.now(); if (ahora - (yaAvisado[clave] || 0) < 4000) return; yaAvisado[clave] = ahora; aviso(t, ms); }
function limpiarAvisos() { $("aviso").hidden = true; cambio(); }
function alEntrarError(e) { aviso(e.consecuencia, 6500); SON.suena("error.avisa", { fuerza: 0.3 }); vibrar(30); cambio(); }

// ---------------------------------------------------------------- hitos de Guíame (lo que se hizo, aunque luego cambie)
function revisarHitos() {
  const v = E.embolo_chico_mL, quieto = !E.agarrado;
  if (!E.h_lleno1 && E.punta === "vaso" && quieto && v >= 4.8 && v <= 5.3) E.h_lleno1 = true;
  if (E.h_lleno1 && !E.h_purgado && E.punta === "vaso" && v <= 0.05 && E.aire_mL <= 1e-6) E.h_purgado = true;
  if (E.h_purgado && !E.h_lleno2 && E.punta === "vaso" && quieto && E.aire_mL <= 1e-6 && E.agua_chica_mL >= 4.8 && E.agua_chica_mL <= 5.3) E.h_lleno2 = true;
  const empujado = conectada() && E.manguera === "bien" && v <= 0.05 && quieto && conPesa() && E.carga_centrada && E.rapidez_max_mm_s <= RAPIDEZ_MAX;
  if (empujado && S() === 20 && !E.h_empuje1) { E.h_empuje1 = true; P.subidas[20] = Math.round(FORMULAS.subio_grande_mm()); }
  if (empujado && S() !== 20 && !E.h_empuje2) { E.h_empuje2 = true; P.subidas[S()] = Math.round(FORMULAS.subio_grande_mm()); }
  if (E.h_empuje1 && !E.h_regreso && conectada() && quieto && v >= 4.5) E.h_regreso = true;
  if (v > 4.9 && quieto) E.rapidez_max_mm_s = 0;     // el émbolo regresó arriba: empieza otro empuje
  if (!E.agarrado) E.rapidez_mm_s *= 0.8;
}

// ---------------------------------------------------------------- Guíame, Conocer, prueba y evidencia (kit)
let GUIAME = null, RES = null, PRUEBA = null, sesion = null, ERRORES = null, guiaActual = null, tListo = 0, GUIAS_LISTAS = 0;
/** los controles, donde los deja el arranque, sin avisos ni sonidos */
function alPrincipio() {
  armando = true;
  for (const [id, v, min, max] of [["embolo_chico", E.embolo_chico_mL, 0, cabe(5)], ["embolo_salida", E.agua_salida_mL + E.aire_salida_mL, 0, cabe(S())], ["pinza", E.altura_pinza_m, 0.24, 0.46]]) {
    CT.soltar(id); CT.limites(id, min, max); CT.poner(id, v, { motivo: "reinicio" });
  }
  armando = false;
}
function empezarDe(arr) {
  const { nota, ...a } = arr || {};
  for (const k of Object.keys(pulsos)) clearTimeout(pulsos[k]);
  terminarGesto();
  OBJ_ANIM.clear();
  Object.assign(E, { ...INICIAL, conocer: E.conocer }, a);
  alPrincipio();
  Object.assign(P, { manguera_agua: 0, comprimido: 0, conexion: "bien", vaso_mL: 200, repuesto: { 10: "mesa", 20: "abrazadera", 50: "mesa" }, h_conectar: null, subidas: {}, aparatos: {}, repuestoMl: { 10: 5, 20: 5, 50: 5 } });
  P.carga_off.set(0, 0, 0);
  P.lugarMesa = { ...P.lugarMesa0 };
  // los émbolos que se sacaron regresan a su barril
  for (const k of [5, 10, 20, 50]) if (EM[k].parent !== B[k]) { B[k].add(EM[k]); EM[k].position.set(0, 0, 0); EM[k].quaternion.identity(); }
  const pl = N[PRE + "plato"]; if (pl.parent !== EM[20]) { EM[20].add(pl); pl.position.set(0, JER[20].apoyo + 0.0002, 0); pl.quaternion.identity(); }
  N[PRE + "trapo"].position.copy(E.trapo_en === "mesa" ? P.trapoMesa : TRAPO_BASE);
  N[PRE + "regla"].position.set(REGLA_X[E.regla_en], 0.0122, -0.0182);
  // arranques de los retos
  if (E.jeringa_salida !== 20) { P.repuesto[20] = "mesa"; P.repuesto[E.jeringa_salida] = "abrazadera"; P.lugarMesa[20] = { p: P.lugarMesa0[E.jeringa_salida].p.clone().setY(JER[20].ro + 0.0018), q: P.lugarMesa0[E.jeringa_salida].q.clone() }; }
  if (E.agua_chica_mL > 0 || E.aire_mL > 0) P.manguera_agua = VOL_MANGUERA;
  if (E.punta === "grande") P.h_conectar = { chico: E.embolo_chico_mL * JER[5].mm, salida: (E.agua_salida_mL + E.aire_salida_mL) * JER[S()].mm };
  DIN.cil.position.copy(DIN.casa); DIN.anim = null; F.arquimedes(alResorte());
  pz.charco.visible = false;
  for (const b of pz.burbujas) { b.v = 0; b.m.visible = false; }
  MANG.arrastre = null; MANG.clave = "";
  ERRORES?.reiniciar();
  mostrarCampoReto();
  cambio();
}
// Tlamatini (misterio y predicciones) y Amatl (cuaderno): docs/amatl-tlamatini.md
let T = null, C = null, hallar = (_s) => {};
function prepararMotores() {
  C = crearCuaderno({ datos: L.datos, boton: $("resumen-cuaderno"), aviso: (t) => { if ($("aviso").hidden) aviso(t, 3000); } });   // no tapa un aviso de la práctica
  hallar = crearHallazgos({ C, lienzo: renderer.domElement, alt: "La mesa con la prensa de jeringas y, atrás, el dinamómetro", reglas: {
    fuerza_por_camino: [(s) => s.comparar_ok, (s) => [["El chico bajó", `${s.medido_chico_mm} mm`], ["El grande subió", `${s.medido_grande_mm} mm`]]],
    aire_se_aplasta: [(s) => s.e_aire, () => [["Qué pasó", "El émbolo chico bajó y el grande casi no subió"]]],
    agua_empuja: [(s) => s.empuje_leido, (s) => [["En el aire", `${s.lect_aire_N} N`], ["En el agua", `${s.lect_agua_N} N`]]],
  } });
  T = crearTlamatini(L.datos.tlamatini, { derivar: L.derivar, recordar: "prensa-jeringas", cambio,
    alGuardar: (r) => C.guardar({ tipo: "medicion", titulo: r.pregunta, datos: [["Predijiste", r.predijiste], ["Pasó", r.paso ?? "no se alcanzó a ver"]] }) });
}
const misterio = () => T.misterio({ alInvestigar: () => abrirGuia(true) });
// lo que midió bien va solo a su cuaderno; la misma medición no se repite
const guardadas = {};
function alCuaderno() {
  const guarda = (id, titulo, datos) => { const k = JSON.stringify(datos); if (guardadas[id] === k) return; guardadas[id] = k; C.guardar({ tipo: "medicion", titulo, datos }); };
  if (E.medido_chico_mm > 0 && E.medido_grande_mm > 0) guarda("recorridos", "Prensa: cuánto recorre cada émbolo", [["El chico (5 mL) bajó", `${E.medido_chico_mm} mm`], ["El grande (20 mL) subió", `${E.medido_grande_mm} mm`], ["Bajó ÷ subió", (E.medido_chico_mm / E.medido_grande_mm).toFixed(1)]]);
  if (E.empuje_leido) guarda("empuje", "Cuánto empuja el agua al cilindro", [["En el aire", `${E.lect_aire_N} N`], ["En el agua", `${E.lect_agua_N} N`], ["Empuje", `${E.empuje_resp_N} N`]]);
}
function prepararKit() {
  prepararMotores();
  L.guiame = T.conPasos(L.guiame);
  const contados = L.errores.filter((e) => e.f && e.cuenta).map((e) => e.id);
  sesion = crearSesion("prensa-sesion-v1", contados);
  ERRORES = vigilarErrores(L.errores, { sesion, alEntrar: alEntrarError });
  const pasos = L.guiame.map((p) => ({ ...p, control: (s) => controlDinamico(p, s) }));
  for (const p of pasos) if (p.id === "comparar") p.texto = (s) => (s.medido_chico_mm > 0 && s.medido_grande_mm > 0
    ? `Bajó ${s.medido_chico_mm} mm, subió ${s.medido_grande_mm} mm: ¿cuál recorre más y cuál empuja más?`
    : L.guiame.find((x) => x.id === "comparar").texto);
  for (const p of pasos) if (p.id === "cambiar" || p.id === "conectar2" || p.id === "cuanto") {
    const original = p.texto, t0 = typeof original === "function" ? original : () => original;
    p.texto = (s) => t0(s).replace("la jeringa nueva", s.jeringa_salida !== 20 ? `la de ${s.jeringa_salida} mL` : "la jeringa nueva");
  }
  for (const p of pasos) if (p.id === "platillo") p.texto = (s) => (s.plato_en === "mesa" ? `Pon el platillo negro, que quedó en la mesa, en el émbolo de la jeringa de ${s.jeringa_salida} mL: arrástralo.` : L.guiame.find((x) => x.id === "platillo").texto);
  let pasoAntes = -1;
  GUIAME = crearGuiame({
    pasos, sesion, responder: (variable, v) => responder(variable, v),
    listo: "Armaste una prensa hidráulica como en el laboratorio: el agua no se aplasta, así que la presión del émbolo chico llega igual al grande; el grande empuja más, pero recorre menos. Y el agua empuja hacia arriba lo que se mete en ella: eso es Arquímedes.",
    alListo: () => { if (!tListo) { GUIAS_LISTAS++; tListo = setTimeout(() => { tListo = 0; if (GUIAME.G.paso >= L.guiame.length) abrirGuia(false); }, AVISO_MS); } },
    alCambiarPaso: (k) => { if (k !== pasoAntes) { pasoAntes = k; $("ficha").hidden = true; RES?.quitar(); } if (L.guiame[k]?.id === "aparatos") pintarAparatos(); },
  });
  GUIAME.llenarLista();
  RES = crearResaltado({ partes, parteDe, parteEn, camara, lienzo: renderer.domElement, escena: $("escena"), zonaLibre,
    titulo: () => fichaActual?.f[0] || "", activo: () => true, cambio, grosor: 0.0009 });
  const BIEN = {
    menor_fuerza: () => "¡Logrado! Sin aire, al tope y con la de 50 mL: la que más multiplica la fuerza.",
    predecir_recorrido: () => `¡Bien predicho! Subió ${Math.round(FORMULAS.subio_grande_mm())} mm: 5 mL × 3.17 mm por mL.`,
    calcular_fuerza: () => "¡Eso! 1.08 N × 1.2 ÷ 3.2 ≈ 0.42 N: menos de la mitad de lo que pesa.",
  };
  const retos = L.retos.filter((r) => r.condiciones.length && r.condiciones.every((c) => c.f)).map((r) => retoDeDatos(r, {
    empezar: () => { if (GUIAME.G.activa) abrirGuia(false); irA("completa"); },
    alEmpezar: (x) => { if (!x.datos.pide) aviso(`¡Reto! ${x.datos.texto}`); mostrarCampoReto(); cambio(); },
    bien: BIEN[r.id] || "¡Reto logrado!",
    fueraDeTiempo: "Se acabó el tiempo. Recuerda: sin aire, la manguera al tope y empujar despacio.",
  }));
  PRUEBA = crearPrueba({
    preguntas: L.preguntas, retos, sesion, abrirResumen, vibrar, barajar: true, aplicar: (a) => empezarDe(a),
    perfecto: "¡Perfecto! Ahora demuéstralo en la mesa.", repaso: "Repasa con «Conocer las piezas» o sigue con el reto.",
  });
}
// el control que señala cada paso (cambia con lo que ya se hizo)
function controlDinamico(p, s) {
  const c = p.control;
  if (c === "jeringa") return p.id === "cambiar" ? "jeringa_50" : `salida_${s.jeringa_salida}`;
  if (c === "embolo_salida") return `embolo_salida_${s.jeringa_salida}`;
  if (c === "ver_grande") return "ver_grande";
  if (c === "trapo" && p.id === "secar") return "trapo";
  return c;
}
let retoCampoDe = null;
function mostrarCampoReto() {
  const r = PRUEBA?.reto.activo ? PRUEBA.actual() : null, pide = r?.datos?.pide;
  $("reto-campo").hidden = !pide;
  $("pista").hidden = !!PRUEBA?.reto.activo || E.conocer || !!GUIAME?.G.activa;
  if (!pide) { retoCampoDe = null; document.documentElement.style.setProperty("--reto-alto", "0px"); return; }
  requestAnimationFrame(() => document.documentElement.style.setProperty("--reto-alto", `${$("reto-campo").offsetHeight + 10}px`));
  if (retoCampoDe === r.id) return;
  retoCampoDe = r.id;
  $("reto-texto").textContent = r.datos.texto;
  $("reto-respuesta").replaceChildren(campoRespuesta({ etiqueta: pide.etiqueta, unidad: pide.unidad, boton: "Listo" }, (v) => responder(pide.variable, v)));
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
  const d = sesion.datos(), rs = d.respuestas || [];
  const filas = filasResumen(d, L.resumenErrores, L.preguntas.length);
  const regla = rs.filter((x) => /^lect_(chica|grande)/.test(x.que));
  filas.push(["Lecturas de la regla / a ±1.5 mm", regla.length ? `${regla.length} / ${regla.filter((x) => Math.abs(x.dif) <= tolRegla).length}` : "—"]);
  llenarResumen($("resumen-lista"), filas);
  $("resumen-ok").focus();
}
// los seis aparatos del paso «aparatos»: tarjetas que se tocan para cambiar de principio
function pintarAparatos() {
  const caja = $("paso-acciones");
  if (!GUIAME?.G.activa || L.guiame[GUIAME.G.paso]?.id !== "aparatos") return;
  let g = caja.querySelector(".aparatos");
  if (!g) {
    g = document.createElement("div"); g.className = "aparatos"; g.setAttribute("role", "group"); g.setAttribute("aria-label", "Aparatos");
    for (const a of L.datos.resultado.aparatos) {
      const b = document.createElement("button"); b.type = "button"; b.className = "boton"; b.dataset.aparato = a.id;
      b.addEventListener("click", () => responderAparato(a.id));
      g.append(b);
    }
    caja.replaceChildren(g); caja.hidden = false;
  }
  for (const b of g.children) {
    const a = L.datos.resultado.aparatos.find((x) => x.id === b.dataset.aparato), p = P.aparatos[a.id];
    b.dataset.principio = p || "";
    b.innerHTML = "";
    const t = document.createElement("span"); t.textContent = a.nombre;
    const s = document.createElement("small"); s.textContent = p || "toca";
    b.append(t, s);
    b.setAttribute("aria-label", `${a.nombre}: ${p || "sin elegir"}`);
  }
}

// ---------------------------------------------------------------- la cámara va a la pieza del paso (estándar §3)
const VISTA_PASO = {
  trapo: "trapo", punta_vaso: "punta", llenar: "chico", purgar: "chico", llenar2: "chico", conectar: "punta", tope: "boquilla", pesa: "platillo",
  leer_chica: "regla_chica", regla: "regla", leer_grande: "regla_grande", empujar: "chico", leer_grande2: "regla_grande", leer_chica2: "regla_grande",
  comparar: "regla_grande", regresar: "chico", quitar: "platillo", desconectar: "punta", cambiar: "repuestos", platillo: "repuestos", conectar2: "punta",
  tope2: "boquilla", pesa2: "platillo", empujar2: "chico", cuanto: "platillo", colgar: "arquimedes", peso_aire: "dinamometro", sumergir: "pinza",
  peso_agua: "dinamometro", empuje: "dinamometro", aparatos: "completa", subir: "pinza", descolgar: "arquimedes", quitar2: "platillo", soltar: "punta",
  sacar_salida: "vaso_salida", vaciar_salida: "vaso_salida", secar: "trapo", sacar_chico: "chico", sacar_salida_embolo: "vaso_salida",
};
let encuadreDe = "";
function encuadrarPaso() {
  const id = guiaActual?.id || "", clave = guiaActual ? `${GUIAME.G.paso}:${id}` : "";
  if (clave === encuadreDe) return;
  encuadreDe = clave;
  if (!id || REC.activo || !VISTA_PASO[id]) return;
  const v = VISTA_PASO[id];
  setTimeout(() => {
    if (`${GUIAME.G.paso}:${guiaActual?.id || ""}` !== clave) return;
    if (gesto && !gesto.conocer) { encuadreDe = ""; return; }   // con el dedo puesto: se encuadra al soltar
    irA(v);
  }, 450);
}
function mallasFlecha(c) {
  if (c === "ver_grande") return [apuntes.ver_grande_marca[S()]];
  return apuntes[c] || realces[c]?.mallas || null;
}

// ---------------------------------------------------------------- Conocer y recorrido
const ALIAS = {
  [PRE + "agua_chica"]: PRE + "barril_chico", [PRE + "agua_grande"]: PRE + "barril_grande", [PRE + "agua_diez"]: PRE + "barril_diez", [PRE + "agua_cincuenta"]: PRE + "barril_cincuenta",
  [PRE + "embolo_diez"]: PRE + "barril_diez", [PRE + "embolo_cincuenta"]: PRE + "barril_cincuenta", [PRE + "abrazadera_grande"]: PRE + "base",
  manguera_agua: PRE + "agua_manguera", manguera_tubo: PRE + "manguera", soporte_pinza_mariposa: "soporte_pinza", soporte_varilla: "soporte_pinza", soporte_base: "soporte_pinza",
  dinamometro_argolla: "dinamometro_tubo", dinamometro_indicador: "dinamometro_tubo", dinamometro_resorte: "dinamometro_tubo", dinamometro_cero: "dinamometro_tubo",
};
const esFicha = (n) => FICHAS.some((f) => f.nodo === n);
function parteDe(o) { while (o) { const n = ALIAS[o.name] || o.name; if (esFicha(n)) return n; o = o.parent; } return null; }
function parteEn(ev) { rayo(ev); const h = rc.intersectObjects(tocables, false).find((x) => visibleDe(x.object)); return h ? parteDe(h.object) : null; }
// Conocer con el dedo: la pesa mide 15 px en la mesa completa y, por fallarle poco, se abría «Base con abrazaderas» (25 dic).
// Si el dedo cae justo en una pieza, esa es; si cae en la base de atrás o en la mesa, gana lo que tenga más cerca de la yema
function parteTocada(ev) {
  const justo = parteEn(ev);
  if (justo && justo !== PRE + "base") return justo;
  for (const r of justo ? [6] : [6, 11, 16]) {          // en cada anillo gana la pieza que más toca. Sobre la base, solo 6 px: con más, en un cel ya no se podía tocar la base
    const votos = {};
    for (let a = 0; a < 8; a++) { const q = parteEn({ clientX: ev.clientX + r * Math.cos(a * Math.PI / 4), clientY: ev.clientY + r * Math.sin(a * Math.PI / 4) }); if (q && q !== PRE + "base") votos[q] = (votos[q] || 0) + 1; }
    const gana = Object.keys(votos).sort((x, y) => votos[y] - votos[x])[0]; if (gana) return gana;
  }
  if (justo) return justo;
  const c = (cercanoEnPantalla(ev, CHICOS) || cercaManguera(ev))?.control;
  if (!c) return null;
  if (c === "punta" || c === "manguera") return PRE + "manguera";
  return parteDe(c === "embolo_chico" ? EM[5] : c === "embolo_salida" ? EM[S()] : objetoDe(c));
}
function ficha(n, f = FICHAS.find((x) => x.nodo === n)) {
  if (!f) return;
  partes[f.nodo] ||= N[f.nodo] || escena.getObjectByName(f.nodo);
  fichaActual = f; llenarFicha(f.f); $("pista").hidden = true; RES.quitar(); RES.seleccionar(f.nodo); $("etiqueta").textContent = f.f[0];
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
  if (REC.i === FICHAS.length - 1) E.partes_vistas = true;
  $("rec-num").textContent = `${REC.i + 1} de ${FICHAS.length}`;
  $("rec-ant").disabled = REC.i === 0; $("rec-sig").disabled = REC.i === FICHAS.length - 1;
  const caja = RES.caja(), c = caja.getCenter(V3()), tam = Math.min(0.25, Math.max(0.03, caja.getSize(V3()).length()));
  orbitado = false;
  viajar({ p: c.clone().addScaledVector(V3(0.3, 0.5, 1.1).normalize(), Math.max(distPara(tam * 0.55) * 1.35, 0.12)), t: c }, 900);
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
  let abajo = zc.left > r.left + r.width / 2 || zc.height === 0 ? r.height : Math.min(r.height, zc.top - r.top - 8);
  // «Controles alternativos» se roba el toque de lo que quede pegado arriba de él (el navegador ajusta el dedo al botón)
  const alt = $("alternativos").querySelector("summary").getBoundingClientRect();
  if (alt.height && alt.top > r.top + r.height * 0.5) abajo = Math.min(abajo, alt.top - r.top - 12);
  return { r, arriba: arriba > r.height * 0.6 ? 0 : arriba, abajo: Math.max(abajo, arriba + 60) };
}

// ---------------------------------------------------------------- toques en el 3D
const rc = new THREE.Raycaster(), pt = new THREE.Vector2();
function rayo(ev) { const r = renderer.domElement.getBoundingClientRect(); pt.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1); rc.setFromCamera(pt, camara); }
// el control de lo que está bajo el dedo
function controlDe(o) {
  for (let x = o; x; x = x.parent) {
    const n = x.userData?.nombre || x.name || "";
    if (n === "punta") return "punta";
    if (n === "embolo_chico" || x === EM[5]) return E.embolo_chico_fuera ? "embolo_suelto_5" : "embolo_chico";
    for (const k of [10, 20, 50]) {
      if ((n === `embolo_${k}` || x === EM[k]) && EM[k].parent !== B[k]) return `embolo_suelto_${k}`;
      if (n === `embolo_${k}` || x === EM[k]) return k === S() && E.salida_en !== "mesa" ? "embolo_salida" : `jeringa_${k}`;
      if (x === B[k]) return k === S() ? "salida" : `jeringa_${k}`;
    }
    if (n === "carga" || x === N[PRE + "carga"]) return "carga";
    if (n === "plato" || x === N[PRE + "plato"]) return "plato";
    if (x === N[PRE + "regla"]) return "regla";
    if (x === N[PRE + "trapo"]) return "trapo";
    if (n === "manguera_tubo" || n === "manguera_agua") return "manguera";
    if (x === B[5]) return "barril_chico";
    if (n === "pinza" || x === N.soporte_pinza || n === "tubo_din" || x === DIN.tubo) return "pinza";
    if (n === "cilindro" || x === DIN.cil) return "cilindro";
    if (x === pz.vasoLl) return "vaso";
  }
  return null;
}
// la manguera mide unos 4 px de lejos: conectada, se agarra aunque el dedo caiga a 18 px de ella
function cercaManguera(ev) {
  if (E.punta !== "grande" || !MANG.curva) return null;
  let dm = 18, punto = null;
  for (let k = 4; k <= 36; k++) { const m = MANG.curva.getPoint(k / 40), p = aPantalla(m), d = Math.hypot(p.x - ev.clientX, p.y - ev.clientY); if (d < dm) { dm = d; punto = m; } }
  return punto && { control: "manguera", punto, objeto: null };
}
function bajoElDedo(ev) {
  rayo(ev);
  const hs = rc.intersectObjects([...tocables, ...zonas], false).filter((h) => visibleDe(h.object) || zonas.includes(h.object) && visibleDe(h.object.parent));
  if (!hs.length) return cercaManguera(ev);
  // la punta de la manguera y los apoyos de los émbolos ganan si están a menos de 2 cm del primer impacto (son chicos)
  const primero = hs[0].distance;
  const pref = ["punta", "embolo_chico", "embolo_salida", "carga", "plato", "cilindro"];
  const alFrente = controlDe(hs[0].object);   // si el dedo cae justo en la manguera, su punta (detrás) no le gana: así se puede doblar
  for (const c of pref) { if (c === "punta" && alFrente === "manguera") continue; const h = hs.find((x) => controlDe(x.object) === c && x.distance - primero < 0.02); if (h) return { control: c, punto: h.point, objeto: h.object }; }
  for (const h of hs) { const c = controlDe(h.object); if (c && c.startsWith("embolo_suelto_")) return { control: c, punto: h.point, objeto: h.object }; }
  // lo chico gana aunque el dedo caiga a un lado (yema de 28 px de radio); si el dedo cae justo en la manguera, solo si lo
  // chico está pegado (12 px): la manguera también se agarra para doblarla
  const directo = hs.map((h) => controlDe(h.object)).find(Boolean);
  const chico = cercanoEnPantalla(ev, CHICOS, directo === "manguera" ? 12 : 28);
  if (chico) return chico;
  const mg = directo ? null : cercaManguera(ev); if (mg) return mg;
  for (const h of hs) { const c = controlDe(h.object); if (c) return { control: c, punto: h.point, objeto: h.object }; }
  return cercanoEnPantalla(ev, GRANDES);
}
// 11 dic (Gato, en su cel): desde lejos las piezas chicas miden unos cuantos píxeles y no se podían agarrar. Si el dedo
// no cae justo en una, se agarra la más cercana en pantalla (hasta 28 px: un blanco de 56 px, el mínimo cómodo es 40)
const CHICOS = ["punta", "embolo_chico", "embolo_salida", "carga", "plato", "cilindro", "embolo_suelto_5", "embolo_suelto_10", "embolo_suelto_20", "embolo_suelto_50"];
const GRANDES = ["trapo", "regla", "jeringa_10", "jeringa_20", "jeringa_50", "pinza"];
function agarrable(c) {
  if (c === "embolo_chico") return !E.embolo_chico_fuera;
  if (c === "embolo_salida") return !E.embolo_salida_fuera && E.salida_en !== "mesa";
  if (c.startsWith("embolo_suelto_")) { const k = +c.slice(14); return EM[k].parent !== B[k]; }
  if (c.startsWith("jeringa_")) return +c.slice(8) !== S();
  if (c === "plato") return E.carga_en !== "platillo";
  return true;
}
function cercanoEnPantalla(ev, lista, radio = 28) {
  let mejor = null, dm = radio;
  for (const c of lista) {
    if (!agarrable(c)) continue;
    const m = GANCHO.centro(c); if (!m) continue;
    const p = aPantalla(m), d = Math.hypot(p.x - ev.clientX, p.y - ev.clientY);
    if (d < dm) { dm = d; mejor = { control: c, punto: m, objeto: null }; }
  }
  return mejor;
}
function aPantalla(v) { const r = renderer.domElement.getBoundingClientRect(), q = v.clone().project(camara); return { x: r.left + (q.x + 1) / 2 * r.width, y: r.top + (1 - q.y) / 2 * r.height }; }
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function mPorPx(p) { const a = aPantalla(p), b = aPantalla(p.clone().add(V3(0, 0.05, 0))); return 0.05 / Math.max(1, dist(a, b)); }
const plano = new THREE.Plane(), pArr = V3();
function puntoEnPlanoY(ev, y) { rayo(ev); plano.set(V3(0, 1, 0), -y); return rc.ray.intersectPlane(plano, pArr) ? pArr.clone() : null; }
function puntoEnPlanoFrente(ev, p) { rayo(ev); const n = camara.position.clone().sub(p).setY(0).normalize(); plano.setFromNormalAndCoplanarPoint(n, p); return rc.ray.intersectPlane(plano, pArr) ? pArr.clone() : null; }
// destinos al soltar (en pantalla)
function cerca(ev, mundo, px) { return dist({ x: ev.clientX, y: ev.clientY }, aPantalla(mundo)) <= px; }
function radioPx(mundo, m) { return Math.max(40, m / mPorPx(mundo)); }
function conectarToques() {
  const el = renderer.domElement;
  el.addEventListener("pointerdown", (ev) => {
    if (CAM?.pasando()) return;   // kit/camara.js: dos dedos sobre una pieza son un pellizco de la cámara (24 dic)
    if (gesto && ev.pointerId !== gesto.id && performance.now() - (gesto.tUlt || gesto.t0) > 1500) terminarGesto();
    if (gesto) return;
    const h = E.conocer || REC.activo ? null : bajoElDedo(ev);
    if (!h) { gesto = { conocer: true, x0: ev.clientX, y0: ev.clientY, id: ev.pointerId, t0: performance.now() }; return; }
    gesto = { ...h, x0: ev.clientX, y0: ev.clientY, id: ev.pointerId, movio: false, t0: performance.now(), tUlt: performance.now() };
    const c = h.control;
    if (c === "embolo_chico") { gesto.v0 = E.embolo_chico_mL; gesto.mpp = mPorPx(EM[5].getWorldPosition(V3())); }
    if (c === "embolo_salida") { gesto.v0 = E.agua_salida_mL + E.aire_salida_mL; gesto.mpp = mPorPx(EM[S()].getWorldPosition(V3())); }
    if (c === "pinza") { gesto.v0 = E.altura_pinza_m; gesto.mpp = mPorPx(N.soporte_pinza.getWorldPosition(V3())); }
    if (CT.ids.includes(c)) CT.tomar(c);
    E.agarrado = true;
    controles.enabled = false;
    try { el.setPointerCapture(ev.pointerId); } catch { /* eventos sintéticos */ }
    cambio();
  });
  el.addEventListener("pointermove", (ev) => {
    if (!gesto || gesto.conocer || ev.pointerId !== gesto.id) return;
    const ahora = performance.now(), dt = ahora - gesto.tUlt;
    gesto.tUlt = ahora;
    const dx = ev.clientX - gesto.x0, dy = ev.clientY - gesto.y0;
    if (!gesto.movio && Math.hypot(dx, dy) > 7) gesto.movio = true;
    if (!gesto.movio) return;
    const c = gesto.control;
    // el émbolo solo sale del barril en un jalón que empezó ya en el tope (nunca de paso, al llenar)
    if (c === "embolo_chico") moverChico(gesto.v0 + (-dy * gesto.mpp * 1000) / JER[5].mm, { dt, puedeSalir: gesto.v0 >= (JER[5].cil - 0.007) * 1000 / JER[5].mm - 0.15 });
    else if (c === "embolo_salida") moverSalida(gesto.v0 + (-dy * gesto.mpp * 1000) / JER[S()].mm, { puedeSalir: gesto.v0 >= (JER[S()].cil - 0.007) * 1000 / JER[S()].mm - 0.3 });
    else if (c === "pinza") moverPinza(gesto.v0 - dy * gesto.mpp);
    else if (c === "punta") {
      const p = puntoEnPlanoFrente(ev, MANG.punto.clone());
      if (p) { p.y = Math.max(0.004, p.y); MANG.arrastre = p; if (E.punta === "grande" && E.manguera !== "doblada") { const bq = puntaBoquilla("floja"); if (dist(aPantalla(p), aPantalla(bq)) < 26 && p.y > bq.y - 0.004) { MANG.arrastre = null; alTope(); terminarGesto(); } } cambio(); }
    } else if (c === "manguera") {
      if (Math.abs(dx) > 26 && !gesto.hecho) { gesto.hecho = true; const r = doblar(); if (typeof r === "string") aviso(r, 3000); }
    } else if (["carga", "plato", "trapo", "cilindro", "jeringa_10", "jeringa_20", "jeringa_50", "salida", "regla"].includes(c) || c.startsWith("embolo_suelto_")) {
      const o = objetoDe(c);
      if (!gesto.desfase) { if (o.parent !== escena) escena.attach(o); OBJ_ANIM.delete(o); gesto.y = o.position.y; const ow = o.getWorldPosition(V3()); gesto.alto = Math.max(0, gesto.punto.y - ow.y); gesto.dH = V3(ow.x - gesto.punto.x, 0, ow.z - gesto.punto.z); gesto.desfase = o.position.clone().sub(puntoEnPlanoY(ev, gesto.y + 0.0001) || o.position); if (c === "cilindro" && E.colgado) { E.colgado = false; } if (c === "carga" && E.carga_en === "platillo") { E.carga_en = "mesa"; } if (c === "plato" && E.plato_en !== "mesa") { E.plato_en = "mesa"; } }
      const p = c === "regla" ? puntoEnPlanoFrente(ev, o.position.clone()) : puntoEnPlanoY(ev, gesto.y);
      if (p) {
        if (c === "regla") { o.position.x = limitar(p.x, REGLA_X.chica, REGLA_X.entre); }
        else { o.position.copy(p.add(gesto.desfase)); o.position.y = gesto.y + 0.015; }
        if (c === "carga" && E.plato_en !== "mesa") {     // sobre el platillo: se ve encima de él, no en la mesa de atrás
          const pl = N[PRE + "plato"].getWorldPosition(V3()), q = puntoEnPlanoY(ev, pl.y + 0.003 + gesto.alto);
          if (q) q.add(gesto.dH);
          if (q && Math.hypot(q.x - pl.x, q.z - pl.z) < 0.035) o.position.set(q.x, pl.y + 0.008, q.z);
        }
        cambio();
      }
    }
  });
  const soltar = (ev) => {
    if (!gesto || ev.pointerId !== gesto.id) return;
    const g = gesto; gesto = null; controles.enabled = true; E.agarrado = false;
    CT.soltar(g.control);
    if (g.conocer) { if (Math.hypot(ev.clientX - g.x0, ev.clientY - g.y0) < 8 && E.conocer) { const p = parteTocada(ev); if (p) ficha(p); } cambio(); return; }
    if (!g.movio) { tocar(g, ev); cambio(); return; }
    if (g.control === "punta") soltarPunta(ev);
    else if (["carga", "plato", "trapo", "cilindro", "jeringa_10", "jeringa_20", "jeringa_50", "salida", "regla"].includes(g.control) || g.control.startsWith("embolo_suelto_")) soltarObjeto(g.control, ev, g);
    cambio();
  };
  el.addEventListener("pointerup", soltar);
  el.addEventListener("pointercancel", (ev) => {      // un gesto cancelado (pellizco) no es un toque: suelta la pieza sin tocarla
    if (!gesto || ev.pointerId !== gesto.id) return;
    if (gesto.movio) soltar(ev); else { terminarGesto(); cambio(); }
  });
}
function objetoDe(c) {
  if (c.startsWith("embolo_suelto_")) return EM[+c.slice(14)];
  return { carga: N[PRE + "carga"], plato: N[PRE + "plato"], trapo: N[PRE + "trapo"], cilindro: DIN.cil, regla: N[PRE + "regla"], salida: B[S()],
    jeringa_10: B[10], jeringa_20: B[20], jeringa_50: B[50] }[c];
}
function soltarPunta(ev) {
  MANG.arrastre = null;
  const vaso = V3(VASO.x, VASO_ALTO * 0.6, VASO.z);
  const bq = E.salida_en === "abrazadera" ? puntaBoquilla("floja") : null;
  let r = null;
  if (bq && cerca(ev, bq, radioPx(bq, 0.02))) r = E.punta === "grande" ? alTope() : ponerPunta("grande", "floja");
  else if (cerca(ev, vaso, radioPx(vaso, 0.045))) r = ponerPunta("vaso");
  else r = ponerPunta("mesa");
  if (typeof r === "string") aviso(r, 3500);
}
function soltarObjeto(c, ev, g = {}) {
  const o = objetoDe(c);
  let r = true;
  const platoC = () => { const p = N[PRE + "plato"]; p.updateMatrixWorld(true); return p.getWorldPosition(V3()); };
  if (c === "carga") {
    const pc = platoC();
    if (E.plato_en !== "mesa" && E.salida_en === "abrazadera" && cerca(ev, pc.clone().add(V3(0, 0.01, 0)), radioPx(pc, 0.035))) {
      const p = (puntoEnPlanoY(ev, pc.y + 0.003 + (g.alto || 0)) || pc.clone()).add(g.dH || V3()), off = V3(p.x - pc.x, 0, p.z - pc.z);
      if (off.length() > 0.02) off.setLength(0.02);
      r = ponerCarga("platillo", off);
    } else r = ponerCarga("mesa");
  } else if (c === "plato") {
    const k = S(), apoyo = EM[k].localToWorld(V3(0, JER[k].apoyo, 0));
    if (E.salida_en === "abrazadera" && cerca(ev, apoyo, radioPx(apoyo, 0.035))) r = ponerPlato(k);
    else { r = ponerPlato("mesa"); animar(o, PLATO_MESA, 380, 0.02); }
  } else if (c === "trapo") {
    const centro = V3(0.015, 0.09, 0.0), frente = V3(0, 0.01, 0.075), charco = V3(0.02, 0.012, 0.022);
    if (E.charco && cerca(ev, charco, radioPx(charco, 0.03))) r = ponerTrapo("charco");
    else if (cerca(ev, centro, radioPx(centro, 0.06)) && (E.agua_chica_mL <= 0.05 || E.agua_salida_mL <= 0.05 || E.charco)) r = ponerTrapo("jeringas");
    else if (cerca(ev, frente, radioPx(frente, 0.07))) r = ponerTrapo("base");
    else r = ponerTrapo(E.trapo_en === "mesa" ? "mesa" : "base");
  } else if (c === "cilindro") {
    const g = puntoGancho();
    if (cerca(ev, g, radioPx(g, 0.03)) || cerca(ev, V3(SOPORTE.x, g.y - 0.03, SOPORTE.z), radioPx(g, 0.035))) r = colgar(true);
    else { colgar(false); DIN.anim = { de: o.position.clone(), t0: performance.now(), dur: 380 }; }
  } else if (c.startsWith("embolo_suelto_")) {
    const k = +c.slice(14), boca = B[k].localToWorld(V3(0, JER[k].cil, 0)), medio = B[k].localToWorld(V3(0, JER[k].cil / 2, 0));
    if (cerca(ev, boca, radioPx(boca, 0.045)) || cerca(ev, medio, radioPx(medio, 0.045))) meterEmbolo(k);
    else { const q = o.position.clone(); q.y = k === 5 ? 0.012 : 0.014; animar(o, q, 200, 0); r = "Para volver a meterlo, arrástralo hasta la boca de su jeringa."; }
  } else if (c === "regla") {
    r = ponerRegla(o.position.x > (REGLA_X.chica + REGLA_X.entre) / 2 ? "entre" : "chica");
  } else if (c.startsWith("jeringa_")) {
    const k = +c.slice(8), clamp = V3(X_GRANDE, 0.11, Z_RESP + 0.02);
    if (cerca(ev, clamp, radioPx(clamp, 0.05))) r = cambiarJeringa(k);
    else r = "Arrastra la jeringa hasta la abrazadera de la derecha, donde está la de salida.";
    if (r !== true) { const l = P.lugarMesa[k]; o.quaternion.copy(l.q); animar(o, l.p, 380, 0.02); }
  } else if (c === "salida") {
    const vaso = V3(VASO.x, VASO_ALTO, VASO.z);
    if (cerca(ev, vaso, radioPx(vaso, 0.05))) r = salidaAlVaso();
    else r = E.salida_en === "abrazadera" ? "Para vaciarla, arrástrala hasta arriba del vaso con agua azul. Para cambiarla, arrastra a la abrazadera la de 10 o la de 50 mL." : true;
    if (r !== true) { o.quaternion.identity(); const kk = (JER[S()].ro + 0.0004) / (JER[20].ro + 0.0004); animar(o, E.salida_en === "vaso" ? V3(VASO.x, VASO_ALTO - 0.004 - JER[S()].punta, VASO.z) : V3(X_GRANDE, Z0, Z_RESP + 0.02 * kk), 380, 0.02); }
  }
  if (typeof r === "string") aviso(r, 4000);
}
function tocar(g) {                                   // un toque (sin arrastrar)
  const c = g.control;
  if (c === "punta") { if (E.punta === "grande" && E.manguera === "floja") alTope(); else aviso(E.punta === "grande" ? "Ya está hasta el tope. Para soltarla, arrástrala fuera de la boquilla." : "Arrastra la punta de la manguera: al vaso para llenar, o a la boquilla de la jeringa de salida.", 3500); }
  else if (c.startsWith("embolo_suelto_")) aviso("Para volver a meterlo, arrástralo hasta la boca de su jeringa.", 3000);
  else if (c === "cilindro") { if (E.colgado) colgar(false); else aviso("Arrastra el cilindro hasta el gancho del dinamómetro.", 3000); }
  else if (c === "carga") aviso(E.carga_en === "platillo" ? "Para quitarla, arrástrala a la mesa." : "Arrastra la pesa al centro del platillo.", 3000);
  else if (c === "regla") irA("regla_grande");
  else if (c === "barril_chico") irA("chico");
  else if (c === "pinza") irA("dinamometro");
  else if (c === "manguera") aviso(E.manguera === "doblada" ? "Arrástrala de lado para enderezarla." : "Si arrastras la manguera de lado, se dobla. Para moverla, arrastra su punta suelta.", 3500);
  else if (c === "embolo_chico" || c === "embolo_salida") aviso("Arrastra el apoyo del émbolo hacia arriba (jalar) o hacia abajo (empujar).", 3000);
  else if (c === "trapo") aviso("Arrastra el trapo al frente de la base; para secar, arrástralo sobre las jeringas.", 3000);
  else if (c?.startsWith("jeringa_")) aviso("Arrástrala hasta la abrazadera de la derecha para cambiar la jeringa de salida.", 3500);
}

// ---------------------------------------------------------------- «Controles alternativos» (el mismo gesto, con botones)
function armarMandos() {
  const caja = $("mandos");
  const boton = (texto, f) => { const b = document.createElement("button"); b.type = "button"; b.className = "boton"; b.textContent = texto; b.addEventListener("click", () => { const r = f(); if (typeof r === "string") aviso(r, 3500); cambio(); }); return b; };
  const desliza = (texto, min, max, paso, leer, poner) => {
    const l = document.createElement("label"); l.className = "m-desliza"; l.textContent = texto;
    const i = document.createElement("input"); i.type = "range"; i.min = min; i.max = max; i.step = paso; i.value = leer();
    i.addEventListener("input", () => { poner(+i.value); cambio(); });
    i.addEventListener("focus", () => { i.value = leer(); });
    l.append(i); return l;
  };
  caja.replaceChildren(
    boton("Trapo al frente de la base", () => ponerTrapo("base")),
    boton("Punta de la manguera al vaso", () => ponerPunta("vaso")),
    boton("Punta a la boquilla de la salida", () => ponerPunta("grande", "floja")),
    boton("Meter la manguera hasta el tope", alTope),
    boton("Doblar / enderezar la manguera", () => doblar()),
    desliza("Émbolo chico (mL)", 0, 6, 0.1, () => E.embolo_chico_mL, (v) => { const pasos = 8, ini = E.embolo_chico_mL; for (let i = 1; i <= pasos; i++) moverChico(ini + (v - ini) * i / pasos, { dt: 120 }); }),
    boton("Sacar el émbolo chico", () => (E.agua_chica_mL > 0.05 || E.punta === "grande" ? "Primero vacíala y suelta la manguera de la salida." : (sacarEmbolo(5), true))),
    desliza("Émbolo de salida (mL)", 0, 24, 0.1, () => E.agua_salida_mL + E.aire_salida_mL, (v) => moverSalida(v)),
    boton("Pesa al centro del platillo", () => ponerCarga("platillo", V3())),
    boton("Pesa a la mesa", () => ponerCarga("mesa")),
    boton("Platillo a la jeringa de salida", () => ponerPlato(S())),
    boton("Regla entre las jeringas", () => ponerRegla("entre")),
    boton("Salida: jeringa de 10 mL", () => cambiarJeringa(10)),
    boton("Salida: jeringa de 20 mL", () => cambiarJeringa(20)),
    boton("Salida: jeringa de 50 mL", () => cambiarJeringa(50)),
    boton("Jeringa de salida al vaso", salidaAlVaso),
    boton("Sacar el émbolo de salida", () => (E.agua_salida_mL > 0.05 || E.salida_en === "abrazadera" ? "Primero sácala al vaso y vacíala." : (sacarEmbolo(S()), true))),
    boton("Secar con el trapo", () => ponerTrapo("jeringas")),
    boton("Colgar el cilindro", () => colgar(true)),
    boton("Cilindro a la mesa", () => colgar(false)),
    boton("Bajar la pinza 1 cm", () => (moverPinza(E.altura_pinza_m - 0.01), true)),
    boton("Subir la pinza 1 cm", () => (moverPinza(E.altura_pinza_m + 0.01), true)),
  );
}

// ---------------------------------------------------------------- tabla
function abrirTabla(v = true) {
  $("tabla").hidden = !v;
  if (!v) return;
  const td = (t) => { const x = document.createElement("td"); x.textContent = t; return x; };
  const mm = (x) => (x ? `${x} mm` : "—");
  const fila = (nombre, a, d, rec) => { const tr = document.createElement("tr"); tr.append(td(nombre), td(mm(a)), td(mm(d)), td(rec ? `${rec} mm` : "—")); return tr; };
  $("tabla-filas").replaceChildren(
    fila("Sello chico (5 mL)", E.lect_chica_antes, E.lect_chica_despues, E.medido_chico_mm ? `bajó ${E.medido_chico_mm}` : ""),
    fila("Sello grande (20 mL)", E.lect_grande_antes, E.lect_grande_despues, E.medido_grande_mm ? `subió ${E.medido_grande_mm}` : ""),
  );
  const listo = E.medido_chico_mm > 0 && E.medido_grande_mm > 0;
  $("tabla-nota").textContent = listo ? `Por cada ${(E.medido_chico_mm / E.medido_grande_mm).toFixed(1)} mm que baja el chico, el grande sube 1 mm.` : "Lee en la regla dónde están los dos sellos antes y después de empujar: aquí se anota.";
  const filas = [];
  if (listo) filas.push(["Áreas de los émbolos", `${JER[5].area} y ${JER[20].area} cm² (calculadas con los Ø de la ficha)`]);
  for (const k of [10, 50]) if (P.subidas[k] != null) filas.push([`Con la de ${k} mL subió`, `${P.subidas[k]} mm (lo marcó la página)`]);
  llenarResumen($("tabla-calculo"), filas);
}

// ---------------------------------------------------------------- rótulos
const ROTULOS = [];
function prepararRotulos() {
  const r = (texto, f, der = false) => { const el = document.createElement("span"); el.className = "rotulo"; el.textContent = texto; $("rotulos").append(el); ROTULOS.push({ el, f, der }); };
  r("Agua azul", () => V3(VASO.x, 0, VASO.z + 0.042));
  r("Trapo", () => (E.trapo_en === "mesa" ? N[PRE + "trapo"].position.clone().add(V3(0, 0, 0.046)) : null));
  r("Pesa 100 g", () => (E.carga_en === "mesa" ? N[PRE + "carga"].position.clone().add(V3(0, 0, 0.018)) : null));
  for (const k of [10, 20, 50]) r(`${k} mL`, () => (k !== S() && !OBJ_ANIM.has(B[k]) ? B[k].localToWorld(V3(0, EM[k].parent === B[k] ? EM[k].position.y + JER[k].apoyo : JER[k].cil, 0)) : null), true);   // junto a su émbolo: al frente, «10 mL» caía sobre la de 50
  r("Aluminio", () => (!E.colgado && !DIN.anim ? DIN.cil.position.clone().add(V3(0, 0, 0.02)) : null));
}
function colocarRotulos() {
  const r = renderer.domElement.getBoundingClientRect(), b = $("escena").getBoundingClientRect();
  const ver = !REC.activo && (vistaNormal === "completa" || vistaNormal === "repuestos" || vistaNormal === "trapo" || vistaNormal === "arquimedes") && !orbitado;
  // de cerca los nombres no salen, menos el de lo que el paso pide usar: el que está en lo que señala la flecha (Gato, 25 dic; «Pesa 100 g» faltaba)
  const paso = !ver && !REC.activo && SENAL && !SENAL.el.hidden && !SENAL.en2D() ? SENAL.el.__caja : null;
  for (const x of ROTULOS) {
    const p = ver || paso ? x.f() : null, q = p?.project(camara);
    let dentro = q && q.z < 1 && Math.abs(q.x) < 1.02 && Math.abs(q.y) < 1.02;
    if (dentro) { x.x = r.left - b.left + (q.x + 1) / 2 * r.width; x.y = r.top - b.top + (1 - q.y) / 2 * r.height; if (innerWidth < innerHeight && x.y > b.height - 92) dentro = false; }   // no sobre los botones de abajo; en PC van a un lado y con esto faltaban cuatro nombres (25 dic)
    if (dentro && paso) { const X = x.x + b.left, Y = x.y + b.top; dentro = X > paso.left - 16 && X < paso.right + 16 && Y > paso.top - 16 && Y < paso.bottom + 16; }
    x.el.hidden = !dentro;
  }
  // 11 dic (Gato): los rótulos se encimaban («Pesa 100 g» bajo «10 mL») y se cortaban en la orilla. Se acomodan de arriba
  // abajo: cada uno se queda dentro del lienzo y baja lo necesario para no tapar a los ya puestos
  const puestos = [];
  for (const x of ROTULOS.filter((k) => !k.el.hidden).sort((p, q) => p.y - q.y)) {
    const w = x.el.offsetWidth || 60, h = x.el.offsetHeight || 18;
    let cx = limitar(x.der ? x.x + w / 2 + 6 : x.x, w / 2 + 4, b.width - w / 2 - 4), y = x.der ? x.y - h / 2 - 2 : x.y;
    for (let k = 0; k < 6; k++) { const choca = puestos.find((p) => Math.abs(p.cx - cx) < (p.w + w) / 2 + 3 && y < p.y + p.h + 2 && y + h > p.y - 2); if (!choca) break; y = choca.y + choca.h + 3; }
    puestos.push({ cx, y, w, h });
    llevarRotulo(x.el, cx, y);
    // si cae sobre un botón, la tarjeta del reto, el aviso o «Controles alternativos», kit/rotulos-auto.js lo mueve; se esconde solo si no hay lugar (Gato, 25 dic)
  }
}

// ---------------------------------------------------------------- cada cuadro
function textoEstado() {
  const chica = E.embolo_chico_fuera ? "jeringa chica desarmada" : E.agua_chica_mL > 0.05 ? `chica con ${E.agua_chica_mL.toFixed(1)} mL${E.aire_mL > 0.05 ? " y aire" : ""}` : E.aire_mL > 0.05 ? "chica con aire" : "jeringa chica vacía";
  const m = { suelta: E.punta === "vaso" ? "punta en el vaso" : "manguera suelta", floja: "manguera floja", bien: "manguera al tope", doblada: "manguera doblada" }[E.manguera];
  return `${chica} · ${m} · salida de ${S()} mL`.replace(/ mL/g, "\u00a0mL");   // el número no se separa de su unidad
}
let estabaQuieto = true;
function fisica(t, dt) {
  CT.paso(Math.min(0.05, dt / 1000));
  // objetos que viajan
  for (const [o, a] of OBJ_ANIM) {
    const k = Math.min(1, (t - a.t0) / a.dur), e = suave(k);
    o.position.lerpVectors(a.de, a.a, e); o.position.y += Math.sin(k * Math.PI) * a.arco;
    if (k >= 1) OBJ_ANIM.delete(o);
  }
  colocarJeringas();
  colocarPlatoYCarga();
  rehacerManguera();
  // vaso con agua azul: su nivel
  if (pz.liqLl) { const h = nivelVaso(limitar(P.vaso_mL, 0, 250)) - 0.0026; pz.liqLl.scale.y = Math.max(0.01, h / pz.liqAlto); }
  if (pz.liqA) { const h = nivelArq() - DIN.vasoY - 0.0026; pz.liqA.scale.y = Math.max(0.01, h / pz.liqAlto); }
  // burbujas
  for (const b of pz.burbujas) if (b.v) { b.m.position.y += dt * 0.00009; b.m.position.x += Math.sin(t / 90 + b.m.id) * 0.00004; if (b.m.position.y > nivelVaso(P.vaso_mL) - 0.001) { b.v = 0; b.m.visible = false; } }
  pz.charco.visible = E.charco;
  // dinamómetro: la pinza, el disco que oscila, el cilindro colgado y cuánto está dentro del agua
  N.soporte_pinza.position.y = pinzaY();
  DIN.gancho.position.set(SOPORTE.x, pinzaY(), SOPORTE.z);
  DIN.tubo.position.y = pinzaY() + DIN.TUBO_DY;
  // el agua y el resorte, según Ollin: cuánto está adentro, cuánto carga el fondo
  const fondo = DIN.vasoY + 0.0026, base = () => Math.max(fondo, puntoGancho().y - (DIN.alto - DIN.SOLAPE));
  E.toca_fondo = F.colgar(alResorte()) > 0.01;
  E.fraccion_sumergida = E.colgado ? Math.round(F.vaso().sumergido * 1000) / 1000 : 0;
  F.cuadro(dt);
  DIN.indicador.position.y = DIN.IND0 - M_POR_N * lecturaN();
  DIN.resorte.scale.y = Math.max(0.3, (0.0456 + M_POR_N * lecturaN()) / 0.0456);
  const quieto = F.dina().quieto; if (quieto !== estabaQuieto) { estabaQuieto = quieto; cambio(); }
  const meta = E.colgado ? V3(SOPORTE.x, base(), SOPORTE.z) : DIN.casa;
  if (gesto?.control === "cilindro" && gesto.movio) { /* lo lleva el dedo */ }
  else if (DIN.anim) { const k = Math.min(1, (t - DIN.anim.t0) / DIN.anim.dur); DIN.cil.position.lerpVectors(DIN.anim.de, meta, suave(k)); DIN.cil.position.y += Math.sin(k * Math.PI) * 0.02; if (k >= 1) DIN.anim = null; }
  else DIN.cil.position.copy(meta);
  revisarHitos();
}
function moviendose() {
  return OBJ_ANIM.size > 0 || !!viaje || !!DIN.anim || !F.dina().quieto || pz.burbujas.some((b) => b.v) || !!gesto || CT.ids.some((id) => cede(id) !== 0);
}
let tAnt = 0;
function cuadro(t) {
  const dt = Math.min(100, t - (tAnt || t)); tAnt = t;
  if (CAM && !REC.activo) CAM.revisar(t);
  if (viaje) {
    const k = Math.min(1, (t - viaje.t0) / viaje.dur), e = suave(k);
    camara.position.lerpVectors(viaje.p0, viaje.p1, e);
    const meta = V3().lerpVectors(viaje.q0, viaje.q1, e);
    controles.target.copy(meta); camara.lookAt(meta);
    if (k >= 1) viaje = null;
    sucio = true;
  } else if (controles?.update()) sucio = true;
  // «Ver todo» se vuelve a ajustar si cambió la franja libre (se abrió Guíame, giró el cel, salió la pista)
  if (!viaje && !gesto && vistaNormal === "completa" && !orbitado && !REC.activo && t - tAjusteTodo > 600) {
    tAjusteTodo = t;
    const p = poseCompleta(), d = camara.position.distanceTo(controles.target);
    if (p && (Math.abs(p.p.distanceTo(p.t) - d) / d > 0.04 || p.t.distanceTo(controles.target) > 0.02)) viajar(p, 380);
  }
  if (L && moviendose()) sucio = true;
  if (TLA?.cuadro(t)) sucio = true;                  // cambio de nivel: entra en un cuadro sin dedo
  if (!sucio) return;
  sucio = false;
  if (!B[5]) { renderer.render(escena, camara); return; }
  fisica(t, dt);
  if (GUIAME) {
    const s = estado();
    ERRORES.revisar(s);
    GUIAME.evaluar(s);
    if (PRUEBA.reto.activo) PRUEBA.revisar(s);
    const a = GUIAME.G.activa ? GUIAME.actual(s) : null;
    guiaActual = a ? { control: a.control, id: a.paso.id } : null;
    if (GUIAME.G.activa) encuadrarPaso();
    if (L.guiame[GUIAME.G.paso]?.id === "aparatos" && GUIAME.G.activa) pintarAparatos();
  }
  $("estado").textContent = textoEstado();
  const control = guiaActual?.control && !E.conocer ? guiaActual.control : null;
  for (const [c, r] of Object.entries(realces)) { const ver = control === c; for (const m of r.mallas) m.visible = ver; }
  SENAL?.apuntar(control && !REC.activo ? mallasFlecha(control) : null, { lado: control === "ver_dinamometro" ? "izquierda" : "arriba" });      // al leer entra de lado, como en «Peso y masa»: de arriba tapaba rayitas
  if (RES?.actual()) RES.material.uniforms.uGrosor.value = 0.0009 + 0.0005 * (0.5 + 0.5 * Math.sin(t / 260));
  uAtenuar.value = RES?.actual() ? 1 : 0;
  pintarEscena();
  if (!E.conocer && !REC.activo) hallar(estado());
  CAL.cuadro(t);
  vista3d(t);
  SENAL?.colocar();
  RES?.colocar();
  colocarRotulos();
  if (RES?.actual()) sucio = true;
}
const vista3d = vigilarVista3d({ nombre: "la vista 3D de la prensa", lienzo: () => renderer.domElement, debeVerse: () => $("cargando").hidden });

// ---------------------------------------------------------------- arranque
let iniciado = false;
function iniciar() {
  if (iniciado) return;
  iniciado = true;
  $("b-sonido").hidden = false; $("portada").hidden = true; $("escena").hidden = false; ponerFondo();
  $("lienzo").appendChild(renderer.domElement);
  ajustar();
  new ResizeObserver(() => { ajustar(); CAM?.limites(); if (!orbitado && !viaje) ponerCamara(poseVista(vistaNormal)); pintarEscena(); }).observe($("lienzo"));      // aquí mismo: el cuadro de esta vuelta ya se había dibujado
  controles = new OrbitControls(camara, renderer.domElement);
  Object.assign(controles, { enableDamping: true, enablePan: false, minDistance: 0.06, maxDistance: 2.5, maxPolarAngle: 1.45, rotateSpeed: 0.8 });
  controles.addEventListener("start", () => { orbitado = true; });
  SENAL = crearSenal({ contenedor: $("escena"), camara, lienzo: renderer.domElement });
  CAM = crearCamara({ camara, controles, lienzo: renderer.domElement, mallas: () => tocables, volver: () => irA("completa"),
    lejos: () => { const p = poseVista("completa"); return p.p.distanceTo(p.t) * 1.6; },
    marco: true, cambio, activo: () => !viaje && !gesto, libre: (ev) => !bajoElDedo(ev) && !(E.conocer && parteEn(ev)) });
  irA("completa", true);
  conectarToques();
  armarMandos();
  crearPintor(new GLTFLoader().setMeshoptDecoder(MeshoptDecoder));
  Promise.all([TLA.empezar(), datosPrevios]).then(([, datos]) => {
    // la página da las fórmulas que el archivo deja en texto libre (la_calcula: "pagina")
    L = datos;
    const derivarArchivo = L.derivar;
    L.derivar = (s) => { const t = derivarArchivo(s); for (const [k, f] of Object.entries(FORMULAS)) t[k] = f(t); return t; };
    window.__prensa.L = L;
    FICHAS = L.datos.partes.map((p) => ({ nodo: p.nodo, f: [p.nombre, p.para_que, p.como, p.error] }));
    prepararModelos();
    P.lugarMesa0 = { ...P.lugarMesa };
    P.trapoMesa = N[PRE + "trapo"].position.clone();
    for (const f of FICHAS) partes[f.nodo] ||= N[f.nodo] || escena.getObjectByName(f.nodo);
    prepararRotulos();
    prepararKit();
    empezarDe(null);
    $("cargando").hidden = true;
    irA("completa", true);
    cambio();
    document.dispatchEvent(new Event("prensa-jeringas-listo"));
    bienvenida({ clave: "prensa-bienvenida-v1", tarjetas: [
      { dibujo: "girar", titulo: "Gírala y acércate", texto: "Arrastra con un dedo para darle la vuelta a la mesa. Con dos dedos la acercas o la alejas. Si te pierdes, toca dos veces o «Ver todo»." },
      { dibujo: "mover", titulo: "Se usa con tu mano", texto: "Arrastra la punta de la manguera, el apoyo coral del émbolo, la pesa o la regla, como en el laboratorio." },
      { dibujo: "guia", titulo: "¿Primera vez? Toca «Guíame»", texto: "Te dice qué pieza tocar, paso a paso, y una flecha te la señala." },
    ], alCerrar: misterio });
  }).catch((e) => { $("cargando").textContent = "No se pudo cargar la mesa."; reportar(e, "prensa-jeringas"); });
  renderer.setAnimationLoop((t) => { try { cuadro(t); } catch (err) { reportar(err, "prensa-jeringas"); sucio = true; } });
}

// botones
$("empezar").addEventListener("click", iniciar);
document.querySelectorAll("#vistas button").forEach((b) => b.addEventListener("click", () => irA(b.dataset.vista)));
$("b-tabla").addEventListener("click", () => abrirTabla(true));
$("tabla-cerrar").addEventListener("click", () => abrirTabla(false));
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
$("prueba-cerrar").addEventListener("click", () => { PRUEBA?.abrir(false); mostrarCampoReto(); });
$("resumen-ok").addEventListener("click", () => abrirResumen(false));
$("resumen-cerrar").addEventListener("click", () => abrirResumen(false));
$("resumen-nueva").addEventListener("click", () => { sesion.reiniciar(); T.olvidar(); abrirResumen(true); });
$("aviso-cerrar").addEventListener("click", limpiarAvisos);
$("b-sonido").addEventListener("click", () => { const on = alternarSonido(); $("b-sonido").dataset.activo = String(on); $("b-sonido").setAttribute("aria-label", on ? "Silenciar" : "Activar sonido"); });
addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("tabla").hidden) abrirTabla(false); });
new MutationObserver(() => mostrarCampoReto()).observe($("reto-reloj"), { attributes: true, attributeFilter: ["hidden"] });

// ---------------------------------------------------------------- solo para capturas y pruebas automáticas
const GANCHO = window.__prensa = {
  sonda3d: () => { renderer.render(escena, camara); return vista3d(performance.now(), true).ultima; },
  E, P, estado, empezarDe, responder, abrirGuia, abrirTabla, modoConocer, ficha, abrirRecorrido, irA, irParte, abrirResumen, aviso,
  moverChico, moverSalida, ponerPunta, alTope, doblar, ponerTrapo, ponerCarga, ponerPlato, ponerRegla, cambiarJeringa, salidaAlVaso, colgar, moverPinza, responderAparato,
  lecturaRegla, lecturaN, discoQuieto: () => F.dina().quieto,
  tlamatini: () => T, cuaderno: () => C, ollin: () => F.mundos(), tla: () => TLA, maitl: () => ({ estados: Object.fromEntries(CT.ids.map((id) => [id, CT.estado(id)])), revisar: CT.revisar() }),
  guia: () => ({ activa: GUIAME?.G.activa, paso: GUIAME?.G.paso, de: L?.guiame.length, id: L?.guiame[GUIAME?.G.paso]?.id || null, control: guiaActual?.control || null }),
  prueba: () => PRUEBA, reto: () => PRUEBA?.actual()?.id, sesion: () => JSON.parse(JSON.stringify(sesion.datos())), seleccion: () => RES?.actual()?.nombre || null,
  fichas: () => FICHAS.length, vista: () => vistaNormal, guiasListas: () => GUIAS_LISTAS, viajando: () => !!viaje,
  quieto: () => !viaje && OBJ_ANIM.size === 0 && !DIN.anim && !gesto && F.dina().quieto,
  info: () => ({ tri: renderer.info.render.triangles, llamadas: renderer.info.render.calls }),
  // dónde tocar (pantalla) cada control: punta, embolo_chico, embolo_salida, carga, plato, regla, trapo, cilindro, pinza, jeringa_<k>, salida, manguera
  puntoQue(p, sirve) {
    for (let r = 0; r <= 60; r += 3) for (let a = 0; a < (r ? 12 : 1); a++) {
      const x = Math.round(p.x + r * Math.cos(a * Math.PI / 6)), y = Math.round(p.y + r * Math.sin(a * Math.PI / 6));
      if (document.elementFromPoint(x, y) !== renderer.domElement) continue;
      const h = bajoElDedo({ clientX: x, clientY: y });
      if (h && sirve(h)) return { x, y };
    }
    return null;
  },
  centro(que) {                                   // el punto del mundo de cada control
    camara.updateMatrixWorld(); escena.updateMatrixWorld(true);
    if (que === "punta") return (MANG.agarre || MANG.punto).clone();
    if (que.startsWith("embolo_suelto_")) return EM[+que.slice(14)].localToWorld(V3(0, JER[+que.slice(14)].apoyo / 2, 0));
    if (que === "embolo_chico") return EM[5].localToWorld(V3(0, JER[5].apoyo - 0.002, 0));
    if (que === "embolo_salida") return EM[S()].localToWorld(V3(0, JER[S()].apoyo - 0.002, 0));
    if (que === "sello_chico" || que === "sello_grande") return EM[que === "sello_chico" ? 5 : S()].localToWorld(V3(0, 0, 0));
    if (que === "carga") return N[PRE + "carga"].localToWorld(V3(0, 0.014, 0));
    if (que === "plato") return N[PRE + "plato"].localToWorld(V3(0.018, 0.002, 0.008));
    if (que === "regla") return N[PRE + "regla"].localToWorld(V3(0, 0.12, 0));
    if (que === "trapo") return N[PRE + "trapo"].localToWorld(V3(0, 0.006, 0));
    if (que === "cilindro") return DIN.cil.localToWorld(V3(0, DIN.alto * 0.45, 0));
    if (que === "pinza") return N.soporte_pinza.localToWorld(V3(0, 0, 0.07));
    if (que === "manguera") return MANG.curva ? MANG.curva.getPointAt(0.5) : null;
    if (que === "salida") return B[S()].localToWorld(V3(0, 0.03, 0));
    if (que.startsWith("jeringa_")) { const k = +que.slice(8); return B[k].localToWorld(V3(0, 0.03, 0)); }
    if (que === "boquilla") return puntaBoquilla("floja");
    if (que === "vaso") return V3(VASO.x, VASO_ALTO * 0.6, VASO.z);
    if (que === "gancho") return puntoGancho();
    if (que === "apoyo") return EM[S()].localToWorld(V3(0, JER[S()].apoyo, 0));
    if (que === "centro_platillo") { const p = N[PRE + "plato"]; return p.localToWorld(V3(0, 0.0027 + 0.014, 0)); }
    if (que === "frente_base") return V3(0, 0.01, 0.075);
    if (que === "mesa_carga") return CARGA_MESA.clone().add(V3(0, 0.01, 0));
    if (que === "mesa_punta") return puntaEnMesa();
    if (que === "mesa_cilindro") return DIN.casa.clone().add(V3(0, 0.02, 0));
    if (que === "jeringas") return V3(0.015, 0.09, 0.0);
    if (que === "abrazadera") return V3(X_GRANDE, 0.11, 0);
    if (que === "entre") return V3(REGLA_X.entre, 0.13, -0.0182);
    return null;
  },
  pantalla(que) {
    const c = this.centro(que);
    if (!c) return null;
    const p = aPantalla(c);
    const quiere = { salida: "salida", embolo_salida: "embolo_salida" }[que] || que;
    if (["punta", "embolo_chico", "embolo_salida", "carga", "plato", "regla", "trapo", "cilindro", "pinza", "manguera", "salida"].includes(que) || que.startsWith("jeringa_")) return this.puntoQue(p, (h) => h.control === quiere);
    return p;
  },
  bajo: (x, y) => bajoElDedo({ clientX: x, clientY: y }),
  parteBajo: (x, y, justa) => (justa ? parteEn : parteTocada)({ clientX: x, clientY: y }),
  encuadre: () => { const p = poseCompleta(), z = zonaLibre(); return { caja: ENC.caja().map((v) => v.map((n) => +n.toFixed(3))), pose: p && p.p.distanceTo(p.t), zona: [z.arriba, z.abajo, z.r.width, z.r.height], n: tocables.length, cam: camara.position.toArray().map((n) => +n.toFixed(3)), t: controles.target.toArray().map((n) => +n.toFixed(3)), pp: p && p.p.toArray().map((n) => +n.toFixed(3)), vista: vistaNormal, off: camara.view };  },
  pantallaDe: (que) => (que === "boca_chica" ? aPantalla(B[5].localToWorld(V3(0, JER[5].cil, 0))) : que === "boca_salida" ? aPantalla(B[S()].localToWorld(V3(0, JER[S()].cil, 0))) : null),
  // dónde soltar la pesa agarrada en (x, y) para que quede centrada en el platillo (con el desfase con que se agarró)
  destinoCarga(x, y) { const h = bajoElDedo({ clientX: x, clientY: y }); if (!h) return null; const c = N[PRE + "carga"].getWorldPosition(V3()), pl = N[PRE + "plato"].getWorldPosition(V3());
    return aPantalla(V3(pl.x + h.punto.x - c.x, pl.y + 0.003 + (h.punto.y - c.y), pl.z + h.punto.z - c.z)); },
  // cuántos píxeles arrastrar (con la misma cuenta que el gesto) para llevar un émbolo a v mL o la pinza a v m
  arrastreA(que, v) {
    const k = que === "embolo_chico" ? 5 : S();
    if (que === "pinza") { const mpp = mPorPx(N.soporte_pinza.getWorldPosition(V3())); return { ...this.pantalla("pinza"), dy: -(v - E.altura_pinza_m) / mpp }; }
    const mpp = mPorPx(EM[k].getWorldPosition(V3())), actual = k === 5 ? E.embolo_chico_mL : E.agua_salida_mL + E.aire_salida_mL;
    return { ...this.pantalla(que), dy: -(v - actual) * JER[k].mm / 1000 / mpp };
  },
  // la altura de la pinza que deja el cilindro todo dentro del agua, 6 mm arriba del fondo
  pinzaSumergida() { const meta = DIN.vasoY + 0.0026 + 0.006; return meta + (DIN.alto - DIN.SOLAPE) - (DIN.TUBO_DY + DIN.IND0 + GANCHO0) + M_POR_N * (MASA_AL_G / 1000 * 9.80665 - EMPUJE_AL_N); },
  // ¿se ve lo que pide el paso? (estándar §3): la pieza dentro del lienzo, tocable ahí, sin nada encima y la flecha sobre ella
  aLaVista() {
    const c = guiaActual?.control;
    if (!c) return null;
    const que = c.startsWith("embolo_salida") ? "embolo_salida" : c === "jeringa_50" ? "jeringa_50" : c.startsWith("salida_") ? "salida" : c;
    const ver = c.startsWith("ver_");
    const r = renderer.domElement.getBoundingClientRect();
    const marcas = mallasFlecha(c) || [];
    const caja = new THREE.Box3(); for (const m of marcas) caja.expandByObject(m);
    if (caja.isEmpty()) return { id: guiaActual.id, c, dentro: false, tocable: false, libre: false, flecha: null };
    const centro = caja.getCenter(V3()), p0 = aPantalla(centro);
    const p = ver ? p0 : this.pantalla(que) || p0;
    const h = ver ? null : bajoElDedo({ clientX: p.x, clientY: p.y });
    const dentro = p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom;
    const tocable = ver ? true : !!h && h.control === ({ jeringa_50: "jeringa_50" }[que] || que);
    const libre = document.elementFromPoint(Math.round(p.x), Math.round(p.y)) === renderer.domElement;
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    camara.updateMatrixWorld();
    const q = V3();
    for (let i = 0; i < 8; i++) {
      q.set(i & 1 ? caja.max.x : caja.min.x, i & 2 ? caja.max.y : caja.min.y, i & 4 ? caja.max.z : caja.min.z).project(camara);
      const sx = r.left + (q.x + 1) / 2 * r.width, sy = r.top + (1 - q.y) / 2 * r.height;
      x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy);
    }
    const f = SENAL?.el && !SENAL.el.hidden ? SENAL.el.getBoundingClientRect() : null;
    const deLado = f && Math.abs(parseFloat(SENAL.el.style.getPropertyValue("--giro")) + 90) < 1;      // de lado, la punta es su orilla derecha, menos los 10 px que sobran en su dibujo
    const punta = f && (deLado ? { x: f.right - 10, y: f.top + f.height / 2 } : { x: f.left + f.width / 2, y: f.bottom });
    const flecha = !punta ? null : deLado ? punta.x >= x0 - 44 && punta.x <= x0 && punta.y >= y0 - 14 && punta.y <= y1 + 14 : punta.x >= x0 - 14 && punta.x <= x1 + 14 && punta.y >= y0 - 44 && punta.y <= y1 + 6;
    return { id: guiaActual.id, c, dentro, tocable, libre, flecha, punta: punta && [Math.round(punta.x), Math.round(punta.y)], pieza: [x0, y0, x1, y1].map(Math.round), x: Math.round(p.x), y: Math.round(p.y) };
  },
  donde(n) { const o = escena.getObjectByName(n); if (!o) return null; const b = new THREE.Box3().setFromObject(o); return { visible: visibleDe(o), min: b.min.toArray().map((v) => +v.toFixed(4)), max: b.max.toArray().map((v) => +v.toFixed(4)) }; },
  irPaso(k) { GUIAME.G.paso = k; GUIAME.G.marcados = k; cambio(); },
  pxPorN: () => { const p = DIN.tubo.getWorldPosition(V3()), y = yDisco(); return aPantalla(V3(p.x, y - M_POR_N, p.z)).y - aPantalla(V3(p.x, y, p.z)).y; },      // cuántos pixeles de la página mide 1 N de la escala
  bordeTubo: () => Math.round(aPantalla(DIN.tubo.getWorldPosition(V3()).setY(yDisco()).addScaledVector(V3().setFromMatrixColumn(camara.matrixWorld, 0), 0.0133)).x),      // la orilla derecha del tubo del dinamómetro (0.0133 m: el radio de sus tapas)
  listo: () => !!GUIAME, cambio, sonido: sonidoActivo,
  cam: () => camara.position.toArray().map((v) => +v.toFixed(5)),
  camaraKit: () => CAM, ponerCam(p, t) { camara.position.set(...p); if (t) controles.target.set(...t); controles.update(); orbitado = true; cambio(); },
  objetivo: () => controles.target.toArray(),
};
if (CAPTURA && CAPTURA !== "frio") iniciar();            // «frio»: con la portada, como un arranque real
