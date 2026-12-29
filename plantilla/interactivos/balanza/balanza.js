// Balanza granataria de triple brazo, hecha con el kit (../kit/), como el estereoscópico. Modelo: balanza-{nivel}.glb
// (niveles.json; ../../modelos/balanza/fuentes/balanza.py; OHAUS Triple Beam 750-S0, sin marca), nodos «balanza_*» con el pivote en su
// eje (glTF: Y arriba, el frente hacia +Z). Datos (partes, controles, Guíame, cuidado, errores, muestras, preguntas y
// retos): balanza.json, copia de plantilla/datos-instrumentos/balanza.json, leído por ../kit/datos.js.
//
// Se maneja como la de verdad: las pesas de 500 g y 100 g caen en muescas, la de 10 g se desliza libre, la perilla ajusta
// el cero y el fiel oscila y se frena solo (amortiguador magnético). Las condiciones de pasos, errores y retos están en el
// archivo de datos y las evalúa el kit; aquí va la física, los gestos, el dibujo de los brazos y los sonidos.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { crearCamara, quitarInercia } from "../kit/camara.js";
import { crearSenal } from "../kit/senal.js";
import { bienvenida } from "../kit/bienvenida.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { materialNPR, contorno, materialRealce, uSolVista, uAtenuar } from "../kit/npr.js";
import { alternarSonido, sonidoActivo, vibrar } from "../kit/sonido.js";
import { crearSonido } from "../kit/caquiztli.js";
import { leer as ajuste, reflejarEnPagina } from "../kit/ajustes.js";
// 17 dic · Caquiztli: la pieza dice qué pasó y el motor elige el sonido (kit/sonidos/eventos.js)
const S = crearSonido({ pieza: "balanza" });
reflejarEnPagina();
import { cargarDatos, leerDatos } from "../kit/datos.js";
import { compilar } from "../kit/condicion.js";
import { crearResaltado, llenarFicha } from "../kit/resaltado.js";
import { crearGuiame, crearTlamatini } from "../kit/guiame.js";
import { crearCuaderno } from "../kit/cuaderno.js";
import { crearPorQue } from "../kit/por-que.js";
import { crearHallazgos } from "../mechero/hallazgos.js";
import { crearPrueba } from "../kit/prueba.js";
import { crearSesion, filasResumen, llenarResumen } from "../kit/evidencia.js";
import { crearPerilla, girarPerilla } from "../kit/perillas.js";
import { FORMAS, texturaMancha, salQueQueda } from "./muestras.js";
import { instalarAvisos, reportar } from "../kit/aviso-error.js";
import { vigilarNegro, vigilarVista3d } from "../kit/lienzo-seguro.js";
import { crearCalidad, limitarTexturas, contornosChicos } from "../kit/calidad.js";
import { crearGiro, crearFino, crearFrotar } from "../kit/gestos.js";   // el gesto copia el movimiento real de la mano (13 dic)
import { elegirToque } from "../kit/toques.js";
// 24 dic: llevar las muestras, y los topes y muescas de pesas y perilla, son de Maitl; lo declarado está en tacto.json
import { crearMano } from "../kit/maitl.js";
import { leerTacto } from "../kit/tacto.js";
import { crearControles, limitarVibracion, VIBRA } from "../kit/maitl-controles.js";
import tacto from "./tacto.json" with { type: "json" };
// 25 dic: cómo se ve la balanza en cada nivel es de Tlahcuilo; qué baja cada uno está en niveles.json
import { crearTlahcuilo } from "../kit/tlahcuilo.js";
import { conTintaLimpia } from "../separacion/tinta-deluxe.js";
import NIVELES from "./niveles.json" with { type: "json" };
// al nivel del mechero (16 dic): manos holograma, el mismo límite de calor y el aire que tiembla sobre lo caliente
import { crearManos } from "../manos/manos.js";
import { CALOR, TIBIO } from "../mechero/quemador.js";
import { crearTemblor } from "../mechero/fisica.js";
// 24 dic: el fiel y el crisol que se enfría son de Ollin (mesa.js); aquí solo se dice qué hay en el platillo y dónde están las pesas
import { crearMesa } from "./mesa.js";
// estándar §14: contorno por pieza (cuerpo 1.1 mm, piezas 0.8 mm, las de menos de 2 cm 0.6 mm)
const _caja = new THREE.Box3(), _tam = new THREE.Vector3();
function grosorDe(o, propios) {
  for (let p = o; p; p = p.parent) if (p.name && propios[p.name]) return propios[p.name];
  _caja.setFromObject(o); _caja.getSize(_tam);
  return Math.max(_tam.x, _tam.y, _tam.z) < 0.02 ? 0.0006 : 0.0008;
}
instalarAvisos("balanza");

const $ = (id) => document.getElementById(id);
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
const suave = (k) => k * k * (3 - 2 * k);
const redondo = (v, p) => Math.round(v / p) * p;
const CAPTURA = new URLSearchParams(location.search).get("captura");
const modeloPrevio = fetch(NIVELES.niveles.ligera.archivo).then((r) => { if (!r.ok) throw new Error("modelo"); return r.arrayBuffer(); });
const datosPrevios = cargarDatos("balanza.json");

// ---------------------------------------------------------------- medidas del modelo (balanza.json → movimientos)
const X0 = 0.035, LARGO = 0.18;          // m: donde empieza cada escala (local del brazo) y cuánto mide
const TOPE = 1.3;                        // el fiel llega hasta ± 1.3°, igual que en Ollin (calibracion-mecanica.json): para dibujarlo
const CERCA_G = 0.05 + 1e-6;   // 3.95 − 3.9 da un poquito más de 0.05: en $1 decía «falta» con el fiel ya en la raya
                                         // las pesas ya están donde van, aunque el fiel siga llegando a la raya
const BRAZO_PLATILLO = 0.075;            // m: del filo central al soporte del platillo
const G_POR_VUELTA = 0.3;                // la perilla de cero: 1 vuelta = 1 mm = 0.3 g
const CEDE = 2 * Math.PI / 180;          // lo que se dobla la perilla contra su tope, como en el mechero
const LUGAR = -0.36;                     // m: su lugar de guardado, al fondo de la mesa
const PESAS = {
  mover_500: { nodo: "balanza_jinete_500g", v: "jinete_500", max: 500, paso: 100, muesca: true },
  mover_100: { nodo: "balanza_jinete_100g", v: "jinete_100", max: 100, paso: 10, muesca: true },
  mover_10: { nodo: "balanza_jinete_10g", v: "jinete_10", max: 10, paso: 0.05, muesca: false },
};

const E = {
  jinete_500: 0, jinete_100: 0, jinete_10: 0, cero: 0, cargada: "en_mesa", muestra: "ninguna", recipiente: false,
  platillo_limpio: true, cero_al_cargar: 0, respondio: false, respuesta: 0, errores_de_cuidado: 0, agarrado: "nada",
  fiel_quieto: true, raya: true, ang: 0, golpe: 0, encaje: true, lugar: 0, mancha_fuerte: false,
  modo: "normal", conocer: false, suma: false,
  // técnica real (16 dic): el crisol se enfría solo (°C; 600 de ejemplo, verificar) desde que alguien lo toca, lo pone o empieza
  // su práctica; pulsos y banderas de los errores nuevos (los evalúa el kit con balanza.json)
  crisol_c: 600, crisol_enfria: false, toco_caliente: false, orden_mal: false, recargado: false,
};
const INICIAL = { ...E };
let L = null, MUESTRAS = {}, RECIPIENTE = null;

// estado para las condiciones del archivo de datos: sus variables + las derivadas (lectura, desequilibrio, en_cero…)
function estado() {
  const m = MUESTRAS[E.muestra];
  const masa_muestra = m ? m.masa_g : 0;
  const s = {
    jinete_500: E.jinete_500, jinete_100: E.jinete_100, jinete_10: E.jinete_10, cero: E.cero,
    carga: masa_muestra + (E.recipiente ? RECIPIENTE.masa_g : 0), cargada: E.cargada, muestra: E.muestra, masa_muestra,
    recipiente: E.recipiente, requiere_recipiente: !!m?.requiere_recipiente, caliente: !!m?.caliente && E.crisol_c >= CALOR.aviso,
    crisol_c: E.crisol_c, crisol_frio: E.crisol_c < CALOR.aviso, toco_caliente: E.toco_caliente, a_la_altura: aLaAltura(), orden_mal: E.orden_mal, recargado: E.recargado,
    platillo_limpio: E.platillo_limpio, cero_al_cargar: E.cero_al_cargar, fiel_quieto: E.fiel_quieto, en_cero: E.raya && E.fiel_quieto, agarrado: E.agarrado,
    respondio: E.respondio, respuesta: E.respuesta, errores_de_cuidado: E.errores_de_cuidado, de_cerca: E.modo === "ocular",
  };
  return L ? L.derivar(s) : s;
}

// «con los ojos a su altura»: la cámara a menos de 15° de la altura del fiel y de frente (o la lectura de cerca, que ya es de frente)
const P_FIEL = new THREE.Vector3(0.203, 0.108, 0.02), ALTURA_MAX = 15;
function aLaAltura() {
  if (E.modo === "ocular") return true;
  const dx = camara.position.x - P_FIEL.x, dy = camara.position.y - P_FIEL.y, dz = camara.position.z - P_FIEL.z;
  return dz > 0 && Math.abs(Math.atan2(dy, Math.hypot(dx, dz))) * 180 / Math.PI <= ALTURA_MAX;
}
const piso = (v, p) => Math.floor(v / p + 1e-9) * p;
// de la pesa grande a la chica: cuál toca mover (la misma cuenta que los pasos p500 y p100 del Guíame)
function pesaQueSigue(s = estado()) {
  if (E.jinete_500 !== piso(s.carga, 100)) return "mover_500";
  if (E.jinete_100 !== piso(s.carga - E.jinete_500, 10)) return "mover_100";
  return "mover_10";
}
// al soltar una pesa chica (arriba de cero) sin que las grandes estén en su muesca: va al revés
function revisarOrden(c) {
  const s = estado(), sig = pesaQueSigue(s);
  E.orden_mal = c !== "mover_500" && s.carga > 0 && s.carga <= 610 && E[PESAS[c].v] > 0 && (sig === "mover_500" || (c === "mover_10" && sig === "mover_100"));
  cambio();
}

// ---------------------------------------------------------------- escena
// calidad automática (kit/calidad.js, estándar §16): en un cel débil baja la resolución del lienzo 3D y de la lectura de cerca,
// el suavizado, las texturas y el contorno de las piezas chicas; controles, física, sonidos, Guíame y errores son iguales en las tres
/** @type {any} */
let TLA = null;
const CAL = crearCalidad({ alCambiar: (p, Q) => {
  renderer.setPixelRatio(Q.dpr()); TEMBLOR.activo = Q.nivel !== "ligera";
  TLA?.alCambiarCalidad(Q.nivel, Q.historia.at(-1)?.razon || "calidad");     // cambia de malla y de material, sin recargar
  if (p.contornoMin > 0 && escena.children.length) contornosChicos(escena, p.contornoMin);
  ajustar(); cambio();
} });
const renderer = new THREE.WebGLRenderer({ antialias: CAL.p.antialias, alpha: true, preserveDrawingBuffer: CAPTURA === "portada" });
renderer.setPixelRatio(CAL.dpr());
renderer.setClearColor(0x000000, 0);
const escena = new THREE.Scene();
const TEMBLOR = crearTemblor(renderer, (e, c) => (TLA?.nivel ? TLA.dibujar(e, c) : renderer.render(e, c))); TEMBLOR.activo = CAL.nivel !== "ligera";   // el aire sobre el crisol caliente (en ligera, sin temblor). En deluxe se queda: el Guíame pide esperar a que deje de temblar
const manoDe = (lado) => crearManos({ escena, renderer, cargador: new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), url: CAL.nivel === "ligera" ? "../manos/mano.glb" : "../manos/mano2.glb", particulas: CAL.nivel === "ligera" ? 50 : 120, lado });
const MANO = manoDe("der"), MANO_IZQ = manoDe("izq");
const camara = new THREE.PerspectiveCamera(30, 1, 0.005, 10);
const SOL = new THREE.Vector3(-0.5, 0.78, 0.55).normalize();
let controles, CAM = null, SENAL = null, viaje = null, vistaNormal = "completa", orbitado = false, orbitadoAntes = false, sucio = true;
const cambio = () => { sucio = true; };

const VISTAS = {
  completa: { t: [0.01, 0.07, 0.05], d: [0.3, 0.62, 1], tam: 0.275, cel: 0.27 },   // cel: en vertical se aleja para que quepan las muestras
  brazos: { t: [0.06, 0.115, 0.012], d: [0.06, 0.42, 1], tam: 0.118 },
  fiel: { t: [0.203, 0.108, 0.02], d: [0.25, 0.2, 1], tam: 0.05 },
  platillo: { t: [-0.14, 0.15, 0.01], d: [-0.2, 0.85, 1], tam: 0.105 },
  cero: { t: [-0.176, 0.108, 0.0], d: [-0.35, 0.4, 1], tam: 0.05 },
  ajuste: { t: [0.013, 0.108, 0.01], d: [0.05, 0.35, 1], tam: 0.21 },                 // la perilla de cero (izquierda) y el fiel (derecha) juntos
  guardada: { t: [0.01, 0.06, -0.14], d: [0.3, 0.7, 1], tam: 0.4 },
};
if (CAPTURA === "portada") Object.assign(VISTAS.completa, { tam: 0.26, t: [0.01, 0.075, 0.03] });
function distPara(tam) {
  const vfov = THREE.MathUtils.degToRad(camara.fov), hfov = 2 * Math.atan(Math.tan(vfov / 2) * camara.aspect);
  return tam / Math.sin(Math.min(vfov, hfov) / 2) * (camara.aspect < 1 ? 0.72 : 1.04);
}
// el botón «¿Por qué…?» cerrado: a 360 px, en Guíame, queda en la orilla y el marco del kit no lo cuenta; tapaba la piedra (25 dic)
const PORQUE = ".cv-porque:not(.abierto)";
let espacioPlatillo = null, reacomodar = false;
const ESPACIO_BRAZOS = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.04, 0.03)); ESPACIO_BRAZOS.position.set(0.085, 0.112, 0.012);      // no se dibuja: solo mide de la orilla de las escalas al fiel
const enVertical = () => innerWidth < innerHeight;      // la pantalla, no camara.aspect: con la tarjeta de Guíame la franja libre queda más ancha que alta y el cel se tomaba por PC (26 dic: escalas a 0.73 del ancho)
// con una tarjeta de Guíame alta (360 px, o cuando sale la pista) al kit le queda menos del 30 % del alto y encuadra sin contarla: la pesa quedaba
// detrás (26 dic). Los brazos son bajitos y sí caben en lo que queda: la mira se corre para que caigan al centro de ese hueco
function libreDeLaTarjeta(p) {
  const r = renderer.domElement.getBoundingClientRect(), m = CAM.medirMarco(), q = $("pasos").getBoundingClientRect(); if (!m || !q.height) return p;
  const arriba = (q.top + q.bottom) / 2 < r.top + r.height / 2, abajo = document.querySelector(".acciones").getBoundingClientRect().top - r.top - 6;
  const a = arriba ? Math.max(m.a, q.bottom - r.top + 6) : m.a, b = Math.min(m.b, arriba ? abajo : q.top - r.top - 6), corre = (a + b - m.a - m.b) / 2;
  if (b - a < 100 || Math.abs(corre) < 1) return p;
  const u = p.p.clone().sub(p.t), d = u.length(), der = new THREE.Vector3(0, 1, 0).cross(u).normalize(), sube = u.clone().cross(der).normalize().multiplyScalar(corre / (m.b - m.a) * 2 * Math.tan(THREE.MathUtils.degToRad(camara.fov) / 2) * d);
  return { ...p, p: p.p.clone().add(sube), t: p.t.clone().add(sube) };
}
function poseVista(n) {
  // «Ver todo» del kit: la balanza y las muestras de la mesa caben en la franja libre (la portada conserva su toma fija)
  if (n === "completa" && CAM && CAPTURA !== "portada" && tocables.length && renderer.domElement.clientWidth && renderer.domElement.clientHeight) {   // con la lectura de cerca el lienzo está oculto (mide 0)
    // también cabe lo que se pone en el platillo: el espacio de la muestra más alta (la botella de 1 L, 254 mm)
    if (!espacioPlatillo) { espacioPlatillo = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.26, 0.17), new THREE.MeshBasicMaterial({ visible: false })); espacioPlatillo.position.y = 0.13; espacioPlatillo.raycast = () => {}; partes.balanza_platillo.add(espacioPlatillo); }
    const p = CAM.verTodo({ objetos: [...tocables, ...Object.values(objetos), espacioPlatillo], dir: VISTAS.completa.d, evitar: ["#b-laminilla", "#aviso", PORQUE] }); if (p) return p; }
  if (n === "ajuste" && CAM && renderer.domElement.clientWidth && renderer.domElement.clientHeight) {   // lo más cerca en que caben los dos, en la franja libre
    const p = CAM.verTodo({ objetos: [partes.balanza_tornillo_cero, partes.balanza_fiel], dir: VISTAS.ajuste.d, margen: 0.84, evitar: ["#aviso"] }); if (p) return p; }
  if (n === "brazos" && enVertical() && CAM && renderer.domElement.clientWidth && renderer.domElement.clientHeight) {   // en el cel, los tres brazos y el fiel de orilla a orilla, también con la tarjeta de Guíame
    const p = CAM.verTodo({ objetos: [ESPACIO_BRAZOS], dir: VISTAS.brazos.d, margen: 0.94, evitar: $("pasos").hidden ? ["#aviso"] : [] }); if (p) return libreDeLaTarjeta(p); }
  const v = VISTAS[n], t = new THREE.Vector3(...v.t);
  if (n === "brazos" && !enVertical()) t.y += 0.025;      // en PC y proyector la tarjeta de Guíame tapaba la piedra del platillo (27 dic)
  return { p: t.clone().addScaledVector(new THREE.Vector3(...v.d).normalize(), distPara(camara.aspect < 1 && v.cel || v.tam)), t };
}
function ponerCamara(pose) { camara.position.copy(pose.p); if (controles) { controles.target.copy(pose.t); controles.update(); } camara.lookAt(pose.t); }
function viajar(pose, dur) { if (!dur) { ponerCamara(pose); viaje = null; return; } viaje = { t0: performance.now(), dur, p0: camara.position.clone(), p1: pose.p, q0: controles.target.clone(), q1: pose.t }; }
function irA(n, inmediato = false) {
  ajustar(); orbitado = false; vistaNormal = n; CAM?.limites();   // el tope de alejar sigue a la balanza (en la mesa o guardada)
  document.querySelectorAll("#vistas button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.vista === n)));
  viajar(poseVista(n), inmediato ? 0 : 850);
}
function ajustar() {
  const el = $("lienzo"), w = el.clientWidth || innerWidth, h = el.clientHeight || innerHeight;
  renderer.setSize(w, h, false); renderer.domElement.style.width = `${w}px`; renderer.domElement.style.height = `${h}px`;
  camara.aspect = w / h; camara.updateProjectionMatrix(); cambio();
}

// ---------------------------------------------------------------- modelo
const partes = {}, tocables = [], zonas = [], realces = {}, BASE = {};
const CONTROL_DE_NODO = {
  balanza_jinete_500g: "mover_500", balanza_jinete_100g: "mover_100", balanza_jinete_10g: "mover_10",
  balanza_tornillo_cero: "girar_cero", balanza_platillo: "poner_muestra", balanza_soporte_platillo: "poner_muestra",
  balanza_base: "cargar", balanza_brazo: "balanza_brazo",
};
// zonas de toque invisibles (más grandes que la pieza) para lo chico: [nodo, radio (m)]
const ZONAS = [["balanza_jinete_500g", 0.011], ["balanza_jinete_100g", 0.011], ["balanza_jinete_10g", 0.011], ["balanza_tornillo_cero", 0.017]];
let raiz = null, mancha = null, resto = null, salT = 0,      // resto: la sal que se queda en el platillo
  pano = null;
const objetos = {};                  // muestras y vidrio de reloj: id → Group

function parteDe(o) {
  while (o) { const n = L.alias[o.name] || o.name; if (L.fichas[n]) return n; o = o.parent; }
  return null;
}
function nodoDe(o) { while (o) { if (CONTROL_DE_NODO[o.name]) return o.name; o = o.parent; } return null; }

// Tlahcuilo: los nodos existen desde el principio y la página trabaja con ellos; las mallas y los materiales los cuelga él, nivel por nivel.
// Aquí solo va lo que depende de las mallas de cada nivel. Las muestras, el tapete y el paño los hace la página y son los mismos en los tres.
const delNivel = (o) => { for (; o; o = o.parent) if (o.userData.cvNivel) return o.userData.cvNivel; return null; };
function crearPintor(cargador) {
  for (const c of new Set(Object.values(CONTROL_DE_NODO))) realces[c] = { material: materialRealce(), mallas: [] };
  const T = crearTlahcuilo({
    manifiesto: NIVELES, renderer: conTintaLimpia(renderer), escena, camara, calidad: CAL, previo: { ligera: modeloPrevio }, pedirCuadro: cambio, sol: SOL,      // sol: la sombra sobre la mesa (kit/sombra.js)
    leer: (datos) => new Promise((ok, mal) => cargador.parse(datos, "", (g) => ok(g.scene), mal)),
    ocupado: () => !!gesto || !!viaje || !!carga3d || !!M?.sostiene(),
    grosor: (o) => (parteDe(o) ? grosorDe(o, { balanza_base: 0.0011, balanza_platillo: 0.001 }) : 0),
    cuerpoDe: (o) => { for (; o; o = o.parent) if (partes[o.name] === o) return o; return null; },
    sinJuntar: (o) => !delNivel(o),
    alVestir(V) {
      Object.assign(V.datos, { tocables: [...V.mallas], realces: {} });
      for (const o of V.mallas) {
        const c = parteDe(o) && CONTROL_DE_NODO[nodoDe(o)];
        if (c && ["toon", "metal", "coral"].includes(o.material.userData.tipo)) { const r = contorno(o, 0.0017, realces[c].material); r.visible = false; r.renderOrder = 2; (V.datos.realces[c] ||= []).push(r); }
      }
    },
    alCambiar: rearmar,
  });
  Object.assign(partes, T.nodos);
  return T;
}
/** lo que se toca y lo que se realza, con las mallas del nivel que se ve */
function rearmar() {
  if (!TLA?.nivel) return;
  const d = TLA.vestidos[TLA.nivel].datos, deRealce = new Set(Object.values(realces).map((r) => r.material)), conCasco = TLA.nivel !== "deluxe";
  tocables.length = 0; tocables.push(...d.tocables);
  for (const [c, r] of Object.entries(realces)) { for (const m of r.mallas) m.visible = false; r.mallas = d.realces[c] || []; }
  const sel = RES?.actual()?.nombre; if (sel) { RES.quitar(); RES.seleccionar(sel); }
  // en deluxe la tinta se dibuja en pantalla para toda la escena: lo que hace la página guarda su contorno
  escena.traverse((o) => { if (o.userData.cvContorno && !delNivel(o) && !deRealce.has(o.material)) o.visible = conCasco; });
  if (conCasco) contornosChicos(escena, CAL.p.contornoMin);
  if (resto && resto.userData.de !== TLA.nivel) { resto.userData.de = TLA.nivel; resto.userData.nivel(TLA.nivel); objetos.sal.userData.sal.nivel(TLA.nivel); }
  cambio();
}

function prepararModelo() {
  raiz = partes.balanza;
  const invisible = new THREE.MeshBasicMaterial({ visible: false });
  for (const [n, r] of ZONAS) { const z = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), invisible); z.userData.nodo = n; partes[n].add(z); zonas.push(z); }
  for (const n of Object.keys(partes)) BASE[n] = { p: partes[n].position.clone(), q: partes[n].quaternion.clone() };
  // su lugar de guardado: un tapete al fondo de la mesa
  const tapete = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.002, 0.2), materialNPR({ name: "tapete", userData: { cv_tipo: "toon", cv_hex: "C9CFD8" } }));
  tapete.position.set(0.01, -0.0011, LUGAR);
  escena.add(tapete);
  // el polvo del platillo y el paño
  mancha = new THREE.Mesh(new THREE.CircleGeometry(0.07, 40), new THREE.MeshBasicMaterial({ map: texturaMancha(), transparent: true, depthWrite: false }));
  mancha.rotation.x = -Math.PI / 2; mancha.renderOrder = 1; mancha.visible = false;
  escena.add(mancha);
  if (MUESTRAS.sal) escena.add(resto = salQueQueda(CAL.nivel, MUESTRAS.sal.masa_g));
  pano = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.004, 0.05), materialNPR({ name: "pano", userData: { cv_tipo: "toon", cv_hex: "E8C9A0" } }));
  contorno(pano, 0.0006); pano.visible = false;
  escena.add(pano);
  // las muestras sobre la mesa, al frente
  for (const [id, f] of Object.entries(FORMAS)) {
    if (id !== "vidrio_reloj" && !MUESTRAS[id]) continue;
    const g = new THREE.Group(), base = f.hacer(CAL.nivel, MUESTRAS[id]?.masa_g);
    g.add(base); Object.assign(g.userData, base.userData, { muestra: id, base });
    g.userData.bajo = new THREE.Box3().setFromObject(g).min.y;   // se apoya por su punto más bajo (la piedra es irregular)
    g.position.set(casaDe(id).x, -g.userData.bajo, casaDe(id).z);
    const z = new THREE.Mesh(new THREE.SphereGeometry(id === "botella_1l" ? 0.05 : 0.02, 10, 8), invisible);
    z.position.y = id === "botella_1l" ? 0.12 : 0.008;
    g.add(z);
    escena.add(g);
    objetos[id] = g;
  }
}
const pPlat = new THREE.Vector3();
function centroPlatillo() { return partes.balanza_platillo.getWorldPosition(pPlat); }
function actualizarModelo(t) {
  if (!raiz) return;
  // dónde está: en la mesa (lugar 0) o guardada (1), con el traslado en arco; si la cargan mal, se ladea
  const k = carga3d ? Math.min(1, (t - carga3d.t0) / carga3d.dur) : 1;
  const arco = carga3d ? Math.sin(k * Math.PI) : llevaBase ? 0.6 * Math.sin(E.lugar * Math.PI) : 0;
  raiz.position.set(0, 0.06 * arco, LUGAR * E.lugar);
  raiz.rotation.z = carga3d?.mal ? 0.21 * arco : 0;
  const a = THREE.MathUtils.degToRad(E.ang);
  partes.balanza_brazo.rotation.z = a;
  partes.balanza_soporte_platillo.position.y = BASE.balanza_soporte_platillo.p.y - BRAZO_PLATILLO * Math.sin(a);
  for (const p of Object.values(PESAS)) {
    const n = partes[p.nodo], g = E[p.v], fr = (g / p.paso) % 1;
    n.position.x = X0 + LARGO * (g / p.max);
    const fuera = p.muesca && Math.min(fr, 1 - fr) > 1e-6;
    n.position.y = BASE[p.nodo].p.y + (fuera ? 0.0013 * Math.sin(fr * Math.PI) ** 0.5 : 0);
    n.rotation.z = fuera && E.agarrado === "nada" ? 0.1 : 0;         // suelta entre dos muescas: queda chueca
  }
  partes.balanza_tornillo_cero.position.x = BASE.balanza_tornillo_cero.p.x - (E.cero / G_POR_VUELTA) * 0.001;
  partes.balanza_tornillo_cero.rotation.x = (E.cero / G_POR_VUELTA) * Math.PI * 2 + controlesDe().estado("girar_cero").cede * CEDE;
  // lo que hay en el platillo
  raiz.updateMatrixWorld(true);
  const c = centroPlatillo(), piso = c.y;          // (tapa a piso() solo aquí) el pivote del platillo es el centro de su cara de arriba
  mancha.visible = !E.platillo_limpio && !E.mancha_fuerte;
  mancha.material.opacity = gesto?.frota ? Math.max(0.2, 1 - FROTA.pasadas / PASADAS) : 1;   // se va con cada pasada del paño
  if (mancha.visible) mancha.position.set(c.x, piso + 0.0002, c.z);
  if (resto) {                                     // la sal: montón, dentro del vidrio o regada; lo que deja se va con el paño
    const ms = Math.min(50, t - salT), g = objetos.sal, sola = E.muestra === "sal" && !E.recipiente; salT = t;
    const mueve = g.userData.sal.paso(ms, sola, E.muestra === "sal" && E.recipiente), va = resto.userData.paso(ms, E.mancha_fuerte ? (gesto?.frota ? 1 - FROTA.pasadas / PASADAS : 1) : 0);
    resto.visible = !sola; if (sola) resto.position.set(g.position.x, 0, g.position.z); resto.position.y = piso;
    if (mueve || va) cambio();
  }
  for (const [id, g] of Object.entries(objetos)) {
    const n = M?.nucleo.objeto(id); if (!n || n.estado !== "quieto") continue;   // en la mano o cayendo: la mueve Maitl
    const enPlatillo = id === "vidrio_reloj" ? E.recipiente : E.muestra === id;
    const enVidrio = enPlatillo && id !== "vidrio_reloj" && E.recipiente;
    if (enPlatillo) g.position.set(n.x, piso - g.userData.bajo + (enVidrio ? objetos.vidrio_reloj.userData.fondo : 0), n.z);   // el platillo sube y baja con el brazo (≤ 1.7 mm): lo que tiene encima, con él
  }
  if (panoAnim) {
    const q = Math.min(1, (t - panoAnim) / 650);
    pano.visible = q < 1;
    pano.position.set(c.x + 0.05 * Math.cos(q * Math.PI * 3), piso + 0.003, c.z + 0.03 * Math.sin(q * Math.PI * 2));
    pano.rotation.y = q * 2;
    if (q >= 1) panoAnim = 0;
  } else {                                         // frotando: el paño va bajo el dedo
    pano.visible = !!(gesto?.frota && gesto.pf);
    if (pano.visible) { pano.position.set(gesto.pf.x, piso + 0.003, gesto.pf.z); pano.rotation.y = 0.4; }
  }
  // el crisol: el fondo deja de verse rojo abajo de 525 °C (punto de Draper) y el aire tiembla encima hasta que se enfría
  const cr = objetos.crisol_caliente;
  if (cr) {
    cr.userData.base.children[1].visible = E.crisol_c > 525;
    TEMBLOR.fuente("crisol").poner({ base: cr.position.clone().setY(cr.position.y + 0.025), alto: 0.09, ancho: 0.06, fuerza: limitar((E.crisol_c - CALOR.aviso) / 300, 0, 1) * 0.8 });
  }
}

// ---------------------------------------------------------------- avisos y errores (estándar §2 y §4: con consecuencia)
const AVISO_MS = 4500;
let tAviso = 0;
function aviso(t, ms = AVISO_MS) {
  const el = E.modo === "ocular" ? $("o-aviso") : $("aviso");
  if (E.modo === "ocular") el.textContent = t; else $("aviso-texto").textContent = t;
  el.hidden = false;
  clearTimeout(tAviso); tAviso = setTimeout(limpiarAvisos, ms);
}
function limpiarAvisos() { $("aviso").hidden = true; $("o-aviso").hidden = true; }

// los errores del archivo de datos: `cuando` compilado por el kit; cada uno se cuenta una vez por situación
let ERRORES = [];
const TEXTO_ERROR = {
  sin_cero: (s) => `Pusiste el objeto sin ajustar el cero: la medida saldrá corrida ${Math.abs(s.cero_al_cargar).toFixed(1)} g. Vacía el platillo, pesas en cero y gira la perilla.`,
  entre_muescas: () => "La pesa quedó entre dos muescas: está chueca y la lectura no vale. Asiéntala en una muesca.",
  sobrecarga: () => "Pesa más de 610 g: el platillo baja hasta el tope y el fiel se queda arriba. Quítalo.",
  directo_al_platillo: () => "La sal se regó en el platillo. Quítala, limpia con el paño y pésala en el vidrio de reloj.",
  caliente: () => "El crisol está caliente: el aire mueve el brazo y el fiel no se detiene. Déjalo enfriar.",
  leer_moviendose: () => "El fiel todavía se mueve: espera a que se detenga para leer.",
  mal_cargada: () => "¡Así no! Del platillo o del brazo se ladea, las pesas se corren y el cero se desajusta. Cárgala de la base.",
  orden_pesas: () => "Vas al revés: primero queda la pesa grande en su muesca y hasta el final la chica. Regresa esta a cero y empieza por la de 500 g.",
  recargarse: () => "No te recargues en la mesa: la balanza siente el empujón y el fiel no se detiene. Quita la mano.",
  paralaje: () => "Desde arriba el fiel se ve corrido de la raya. Baja la vista a su altura y vuelve a leer.",
  tocar_caliente: () => "¡Quema! El crisol sigue muy caliente aunque ya no se vea rojo. No lo toques: espera a que el aire deje de temblar encima.",
};
// los de contestar («respondio y …») solo se miran al contestar: con la respuesta ya aceptada, subir la vista o recargarse no es un error
function revisarErrores(s, contesta = false) {
  for (const e of ERRORES) {
    const pasa = (contesta || !/^respondio\b/.test(e.cuando)) && !!e.f(s);
    if (pasa && !e.activo) {
      if (e.cuenta) { sesion.error(e.id); E.errores_de_cuidado++; }
      PQ.ocurrio("error", e.id);
      if (e.id === "se_paso") { if (E.agarrado !== "nada") S.suena("fiel.tope"); }
      else { aviso(TEXTO_ERROR[e.id]?.(s) || e.consecuencia); vibrar(30); }
      if (e.id === "directo_al_platillo") { E.platillo_limpio = false; E.mancha_fuerte = true; }
      if (e.id === "entre_muescas" || e.id === "sobrecarga") S.suena("fiel.tope");
      cambio();
    }
    e.activo = pasa;
  }
}

// ---------------------------------------------------------------- reglas (lo que la mano cambia)
const enMesa = () => E.cargada === "en_mesa";
function tocoAlgo() { E.respondio = false; E.fiel_quieto = false; cambio(); }   // lo que se mueve en la balanza saca al fiel de su reposo
function moverPesa(c, g, soltar = false) {
  const p = PESAS[c];
  if (!enMesa()) return;
  let v = limitar(g, 0, p.max);
  if (!p.muesca) v = redondo(v, p.paso);
  else if (soltar) {                              // al soltar cae a la muesca; sin encaje (retos) solo si quedó cerca
    const cerca = redondo(v, p.paso);
    if (E.encaje || Math.abs(v - cerca) <= p.paso * 0.3) { v = cerca; S.suena("pesa.encaja"); vibrar(10); }
  }
  v = +v.toFixed(4);
  if (v === E[p.v]) return;
  if (p.muesca && !soltar && Math.round(v / p.paso) !== Math.round(E[p.v] / p.paso)) { S.suena("pesa.diente", { fuerza: 0.4 }); vibrar(6); }   // brinca de diente en diente
  if (!soltar) S.mueve("pesa.desliza", v - E[p.v], p.max / 2);
  E[p.v] = v; tocoAlgo();
  if (c === "mover_10" && guiaActual && PASO_PESAR.test(guiaActual.id)) yaCasi();
}
// paso de la pesa de 10 g (Gato, 16 dic): «ya casi» cuando el fiel se acerca a la raya; una vez por acercamiento
let casiDicho = false;
function yaCasi() {
  const d = Math.abs(estado().desequilibrio);
  if (d > 1) casiDicho = false;
  else if (d <= 0.5 && d > 0.05 && !casiDicho) { casiDicho = true; aviso("Muy cerca: el fiel está llegando a la raya. Más despacito."); }
}
function pasoPesa(c, d) { const p = PESAS[c]; moverPesa(c, redondo(E[p.v], p.paso) + d * (p.muesca ? p.paso : 0.1), true); revisarOrden(c); }
function moverCero(d) {
  if (!enMesa()) return;
  const v = +limitar(redondo(E.cero + d, 0.01), -1.5, 1.5).toFixed(2);
  if (v === E.cero) return;
  S.mueve("perilla.gira", v - E.cero, 0.6);
  if (Math.floor(v * 10) !== Math.floor(E.cero * 10)) vibrar(3);
  E.cero = v; tocoAlgo();
}
function ponerMuestra(id) {
  if (!MUESTRAS[id]) return;
  if (!enMesa()) { aviso("Primero lleva la balanza a la mesa, tomada de la base."); return; }
  if (E.muestra === id) return;
  E.muestra = id; E.cero_al_cargar = E.cero; E.golpe += 2.5; E.orden_mal = false;
  if (id === "crisol_caliente") E.crisol_enfria = true;
  if (!E.recipiente && !MUESTRAS[id].requiere_recipiente) { /* un sólido limpio no ensucia al ponerlo */ }
  S.suena("muestra.pone"); vibrar(12); tocoAlgo(); acomodarMuestras();
}
function quitarMuestra() {
  if (E.muestra === "ninguna") return;
  E.muestra = "ninguna"; E.cero_al_cargar = 0; E.orden_mal = false;
  if (!E.recipiente) E.platillo_limpio = false;   // lo que estuvo en el platillo deja polvo: se limpia al terminar
  S.suena("muestra.quita", { fuerza: 0.6 }); tocoAlgo(); acomodarMuestras();
}
function ponerRecipiente(v = !E.recipiente) {
  if (v === E.recipiente) return;
  if (!enMesa()) { aviso("Primero lleva la balanza a la mesa, tomada de la base."); return; }
  E.recipiente = v; S.suena("recipiente.pone"); tocoAlgo(); acomodarMuestras();
}
// el crisol recién calentado: desde CALOR.quema no se toma con la mano (mano roja, se cuenta); desde CALOR.aviso solo avisa
let tQuema = 0;
function tomarConLaMano(id) {
  if (id !== "crisol_caliente") return true;
  E.crisol_enfria = true;
  if (E.crisol_c >= CALOR.quema) {
    E.toco_caliente = true; clearTimeout(tQuema); tQuema = setTimeout(() => { E.toco_caliente = false; cambio(); }, 1500); vibrar(40);
    if (MANO.encendida) {
      MANO.mostrar("pellizcar"); MANO.colocar(objetos[id].position.clone().add(new THREE.Vector3(0, 0.035, 0)), MANO.orientarDesde(camara, DE_ARRIBA)); MANO.peligro(1200);
      setTimeout(() => { if (!gesto) MANO.soltar(); }, 1400);
    }
    cambio(); return false;
  }
  if (E.crisol_c >= CALOR.aviso) aviso(TIBIO, 3200);
  return true;
}
// limpiar es frotar (16 dic): tres pasadas del paño, de ida y vuelta, sobre el platillo vacío
const PASADAS = 3;
const FROTA = crearFrotar({ minimo: 14, alPasar: (n) => { cambio(); if (n === PASADAS && gesto?.frota) limpiarPlatillo(false); } });
let panoAnim = 0;
function limpiarPlatillo(animar = true) {
  if (!enMesa()) return;
  if (E.muestra !== "ninguna" || E.recipiente) { aviso("Vacía el platillo antes de pasar el paño."); return; }
  E.platillo_limpio = true; E.mancha_fuerte = false; if (animar) panoAnim = performance.now();
  aviso("Platillo limpio y seco.", 2200); cambio();
}
// cargarla: de la base va y viene de su lugar; del platillo o del brazo (guardada) se ladea y se desajusta
let carga3d = null, llevaBase = null, bajada = 0;   // bajada: px/ms del dedo al soltarla en la mesa (pruebas)
// 14 dic (lista de realismo): a la mesa se lleva tomada de la base (arrastrar) y se baja despacio; de golpe, el fiel brinca
// 17 dic (Gato, M10): guardarla también es arrastrarla tomada de la base, ahora de la mesa a su lugar; un toque ya no la guarda
// solo cuando de verdad se puede guardar: a medio pesar, un dedo que cayó en la base la sacaba y confundía (26 dic)
function pistaGuardar() {
  const s = estado();
  if (s.carga > 0 || s.lectura > 0 || (guiaActual && guiaActual.id !== "guardarla")) return;
  aviso("Para guardarla, arrástrala tomada de la base hasta su lugar, al fondo de la mesa.", 3000);
}
function empezarLlevarBase(g) {
  const en = (l) => aPantalla(new THREE.Vector3(0, 0.02, LUGAR * l)), desde = enMesa() ? 0 : 1;
  if (!desde && guiaActual && guiaActual.id !== "guardarla") return;      // en Guíame la base solo se mueve en su paso
  if (!desde) { const s = estado(); if (s.carga > 0 || s.lectura > 0) { aviso("Antes de guardarla quita lo del platillo y regresa las tres pesas a cero."); return; } }
  llevaBase = { de: en(desde), a: en(1 - desde), desde, muestras: [] }; g.base = true;
}
function moverLlevarBase(ev) {
  const { de, a, muestras } = llevaBase, dx = a.x - de.x, dy = a.y - de.y, l = Math.hypot(dx, dy) || 1;
  // se toma de cualquier parte de la base: con el dedo ya sobre el lugar, llegó (tomada de arriba, faltaba recorrido y se regresaba)
  const l2 = l * Math.max(60, Math.min(l, ((a.x - gesto.x0) * dx + (a.y - gesto.y0) * dy) / l));
  const k = limitar(((ev.clientX - gesto.x0) * dx + (ev.clientY - gesto.y0) * dy) / l2, 0, 1);
  E.lugar = llevaBase.desde ? 1 - k : k; E.cargada = "bien"; muestras.push([ev.timeStamp || performance.now(), ev.clientX, ev.clientY]);
  while (muestras.length > 2 && muestras.at(-1)[0] - muestras[0][0] > 90) muestras.shift();
  cambio();
}
function soltarLlevarBase(g) {
  const { muestras, desde } = llevaBase; llevaBase = null;
  if (!desde) {                                    // guardarla: hasta su lugar, al fondo; a medio camino regresa a la mesa
    if (!g.movio) { pistaGuardar(); return; }
    if (E.lugar < 0.88) { carga3d = { t0: performance.now(), dur: 500, de: E.lugar, a: 0 }; aviso("Llévala hasta su lugar, al fondo de la mesa, y déjala ahí.", 2600); return; }
    E.lugar = 1; E.cargada = "guardada"; despejar(); irA("guardada"); S.suena("base.asienta", { fuerza: 0.4 }); vibrar(12); cambio(); return;
  }
  if (!g.movio) { aviso("Llévala tomada de la base: arrástrala hasta la mesa.", 3000); return; }
  if (E.lugar > 0.12) { carga3d = { t0: performance.now(), dur: 500, de: E.lugar, a: 1 }; E.cargada = "bien"; aviso("Llévala hasta la mesa, al frente, y bájala ahí.", 2600); return; }
  const [t0, x0, y0] = muestras[0], [t1, x1, y1] = muestras.at(-1), v = Math.hypot(x1 - x0, y1 - y0) / Math.max(16, t1 - t0);
  E.lugar = 0; E.cargada = "en_mesa"; despejar(); irA("completa"); bajada = +v.toFixed(2);
  if (v > 0.8) { E.golpe += 6; S.suena("base.golpe"); vibrar(30); aviso("Bájala despacio: el golpe hace brincar el fiel y puede desajustarla.", 3200); }
  else { S.suena("base.asienta", { fuerza: 0.4 }); vibrar(12); }
  cambio();
}
function cargar(bien = true) {
  if (carga3d) return;
  const s = estado();
  if (enMesa()) {
    if (!bien) return;
    if (s.carga > 0 || s.lectura > 0) { aviso("Antes de guardarla quita lo del platillo y regresa las tres pesas a cero."); return; }
    carga3d = { t0: performance.now(), dur: 1500, de: 0, a: 1 }; E.cargada = "bien";
    irA("guardada");
  } else if (bien) {
    carga3d = { t0: performance.now(), dur: 1500, de: 1, a: 0 }; E.cargada = "bien";
  } else {
    carga3d = { t0: performance.now(), dur: 1300, de: 1, a: 1, mal: true }; E.cargada = "mal";
    E.jinete_10 = +limitar(E.jinete_10 + 2.5, 0, 10).toFixed(2); E.jinete_100 = limitar(E.jinete_100 + 10, 0, 100);
    E.cero = E.cero > 0 ? -0.8 : 0.8;              // «al azar» en la vida real; aquí siempre igual para poder repetirlo
    S.suena("base.cruje");
  }
  vibrar(15); cambio();
}
function terminarCarga() {
  const c = carga3d; carga3d = null;
  E.lugar = c.a; E.cargada = c.a === 0 ? "en_mesa" : "guardada";
  S.suena("base.asienta"); despejar();
  if (c.a === 0) irA("completa");
  cambio();
}

// la respuesta escrita (Guíame «suma los tres brazos» y retos)
function abrirRespuesta(v = true) {
  $("respuesta").hidden = !v;
  if (!v) return;
  $("respuesta-nota").hidden = true; $("respuesta-valor").value = "";
  if (!CAPTURA) $("respuesta-valor").focus();
}
function responder(texto) {
  const v = parseFloat(String(texto).replace(",", ".").replace(/[^\d.\-]/g, ""));
  const nota = (t) => { $("respuesta-nota").textContent = t; $("respuesta-nota").hidden = false; };
  if (!Number.isFinite(v)) { nota("Escribe la masa con números, por ejemplo 12.4"); return false; }
  E.respuesta = v; E.respondio = true;
  const s = estado();
  revisarErrores(s, true);
  if (!s.fiel_quieto) { E.respondio = false; nota("El fiel todavía se mueve: espera a que se detenga y vuelve a leer."); cambio(); return false; }
  if (!s.a_la_altura) { E.respondio = false; nota("Desde arriba el fiel se ve corrido: cierra, baja la vista a su altura y vuelve a leer."); cambio(); return false; }
  (sesion.datos().respuestas ||= []).push({ dif: +(v - s.masa_muestra).toFixed(2), reto: PRUEBA?.reto.activo ? RETO.id : null });
  sesion.pasos(0);                                 // guarda la sesión (el kit no tiene un «guardar» suelto)
  abrirRespuesta(false);
  if (PRUEBA?.reto.activo) { revisarReto(s, true); cambio(); return true; }
  if (guiaActual?.id === "restar") {               // pesar por diferencia: lo que marcan los brazos menos el vidrio vacío
    if (Math.abs(v - (s.lectura - RECIPIENTE.masa_g)) > 0.1 + 1e-9) { aviso("No coincide: a lo que marcan los brazos réstale la masa del vidrio vacío."); E.respondio = false; }
    else aviso(`¡Bien! Hay ${v.toFixed(1)} g de sal.`);
  }
  else if (Math.abs(v - s.lectura) > 0.1 + 1e-9) { aviso("No coincide con los tres brazos: vuelve a sumar 500 g + 100 g + 10 g."); E.respondio = false; }
  else if (!s.en_cero) aviso(`Sumaste bien (${v.toFixed(1)} g), pero el fiel no está en cero: todavía no es la masa.`);
  else aviso(`¡Bien! La masa es ${v.toFixed(1)} g.`);
  cambio();
  return true;
}

// ---------------------------------------------------------------- el fiel: lo mueve Ollin (mesa.js); aquí se dice qué lo empuja
let BRAZO = null;
function fiel(ms, t, s) {
  if (!enMesa()) { E.ang = E.golpe = 0; E.fiel_quieto = false; return true; }
  const aire = s.carga > 0 && s.caliente;
  let temblor = 0;                                 // g: lo que empujan el aire que sube de lo caliente y una mano recargada en la mesa
  if (aire) temblor += 0.34 * Math.sin(t / 90) + 0.21 * Math.sin(t / 37);
  if (E.recargado) temblor += 0.77 * Math.sin(t / 70) + 0.46 * Math.sin(t / 31);
  const b = BRAZO.fiel(ms, { carga: s.carga, pesas: s.lectura, cero: E.cero, temblor, golpe: E.golpe }), antes = E.fiel_quieto;
  if (b.choque > 1.2) { S.suena("fiel.tope", { fuerza: Math.min(1, b.choque / 4) }); vibrar(8); }
  E.golpe = 0; E.ang = b.ang; E.raya = b.en_cero;
  E.fiel_quieto = b.quieto && !aire && !E.recargado;
  return !E.fiel_quieto || !antes;
}

// ---------------------------------------------------------------- los tres brazos dibujados (lectura de cerca)
const CAMPO_EL = $("campo"), cg = CAMPO_EL.getContext("2d");
const FILAS = ["mover_100", "mover_500", "mover_10"];   // de atrás hacia el frente
const tinta = "#0d1015", metal = "#dde3ec", metalOsc = "#b3bdca", coral = "#d9694f";   // grises fríos de la interfaz 1.0; el coral es la pesa de 10 g
// px: px del lienzo por px de CSS; ningún texto baja de 12 px en pantalla (regla 3)
// g: contexto · W, H en px · v: { jinete_500, jinete_100, jinete_10, ang } · devuelve la geometría (para los toques)
// senala: { c, fina }: la pesa que toca en Guíame (fina: su flecha va en la lupa)
function dibujarBrazos(g, W, H, v, { suma = false, lupa = true, px = 1, senala = null } = {}) {
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = "#fff"; g.fillRect(0, 0, W, H);
  const x0 = W * 0.09, x1 = W * 0.775, alto = H * (lupa ? 0.1 : 0.15), u = W / 640;
  const letra = (/** @type {number} */ peso, /** @type {number} */ t, min = 12) => { g.font = `${peso} ${Math.round(Math.max(t * u, min * px))}px system-ui, sans-serif`; };
  const orilla = Math.max(14 * u, 12 * px);      // el brazo sobresale lo que mide media cifra: «100» cabe entero
  const geo = { x0, x1, filas: [], flecha: null };
  const flecha = (x, y, h, sube) => {              // la punta en (x, y); por fuera de la pesa: no tapa números
    const s = sube ? 1 : -1, a = h * 0.5;
    g.fillStyle = coral; g.strokeStyle = tinta; g.lineWidth = Math.max(1.2 * u, px); g.lineJoin = "round";
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + a, y + s * a); g.lineTo(x + a * 0.4, y + s * a); g.lineTo(x + a * 0.4, y + s * h); g.lineTo(x - a * 0.4, y + s * h); g.lineTo(x - a * 0.4, y + s * a); g.lineTo(x - a, y + s * a); g.closePath(); g.fill(); g.stroke();
    geo.flecha = { c: senala.c, x, y };
  };
  g.textAlign = "center"; g.textBaseline = "middle";
  FILAS.forEach((c, i) => {
    const p = PESAS[c], y = H * (lupa ? 0.1 : 0.16) + i * H * (lupa ? 0.18 : 0.27), val = v[p.v];
    geo.filas.push({ c, y0: y - alto * 0.85, y1: y + alto * 0.95 });
    g.fillStyle = metal; g.strokeStyle = tinta; g.lineWidth = 1.2 * u;
    g.beginPath(); g.roundRect(x0 - orilla, y - alto / 2, x1 - x0 + 2 * orilla, alto, 5 * u); g.fill(); g.stroke();
    // la pesa abraza el brazo; la escala se escribe encima, así no tapa su propio número
    const x = x0 + (x1 - x0) * val / p.max, ancho = Math.max(15 * u, 14 * px);
    g.fillStyle = c === "mover_10" ? coral : "#8593a6";
    g.beginPath(); g.roundRect(x - ancho / 2, y - alto * 0.78, ancho, alto * 1.36, 3 * u); g.fill(); g.stroke();
    const n = p.muesca ? p.max / p.paso : 100;    // divisiones
    g.strokeStyle = tinta; g.fillStyle = tinta; letra(600, 11);
    for (let k = 0; k <= n; k++) {
      const x = x0 + (x1 - x0) * k / n, largo = p.muesca ? 0.5 : k % 10 === 0 ? 0.5 : k % 5 === 0 ? 0.36 : 0.22;
      g.lineWidth = (p.muesca || k % 10 === 0 ? 1.4 : 0.8) * u;
      g.beginPath(); g.moveTo(x, y + alto / 2); g.lineTo(x, y + alto / 2 - alto * largo); g.stroke();
      if (p.muesca || k % 10 === 0) g.fillText(String(p.muesca ? k * p.paso : k / 10), x, y - alto * 0.18);
      if (p.muesca) { g.fillStyle = metalOsc; g.beginPath(); g.moveTo(x - 4 * u, y - alto / 2); g.lineTo(x, y - alto / 2 + 5 * u); g.lineTo(x + 4 * u, y - alto / 2); g.fill(); g.fillStyle = tinta; }
    }
    if (!suma) { g.textAlign = "left"; g.fillText("g", x1 + orilla + 4 * px, y - alto * 0.18); g.textAlign = "center"; }
    // la flecha de la pesa señala la escala
    g.strokeStyle = tinta; g.lineWidth = 1.2 * u;
    g.fillStyle = "#fff"; g.beginPath(); g.moveTo(x - 4.5 * u, y + alto * 0.02); g.lineTo(x + 4.5 * u, y + alto * 0.02); g.lineTo(x, y + alto * 0.42); g.closePath(); g.fill(); g.stroke();
    if (senala?.c === c && !senala.fina) flecha(x, y + alto * 0.62, lupa && c === "mover_10" ? H * 0.1 : alto * 0.36, true);
    if (suma) { g.fillStyle = tinta; letra(700, 13); g.textAlign = "left"; g.fillText(p.muesca ? String(val) : val.toFixed(1), x1 + orilla + 3 * px, y); g.textAlign = "center"; }
  });
  // el fiel y la marca de cero, a la derecha
  const fx = W - Math.max(28 * u, 18 * u + 14 * px), aguja = Math.min(30 * u, fx - x1 - orilla - 27 * px), fy = H * (lupa ? 0.28 : 0.43), fh = H * 0.2;
  g.fillStyle = "#edf0f5"; g.strokeStyle = tinta; g.lineWidth = 1.2 * u;
  g.beginPath(); g.roundRect(fx - 4 * u, fy - fh, 22 * u, fh * 2, 4 * u); g.fill(); g.stroke();
  for (let k = -2; k <= 2; k++) { g.lineWidth = (k ? 0.8 : 2) * u; g.beginPath(); g.moveTo(fx + 4 * u, fy + k * fh * 0.36); g.lineTo(fx + (k ? 11 : 16) * u, fy + k * fh * 0.36); g.stroke(); }
  letra(700, 11); g.fillStyle = tinta; g.textAlign = "left"; g.fillText("0", fx + 18 * u + 3 * px, fy); g.textAlign = "center";      // junto a su raya: arriba parecía que el cero era la orilla
  if (lupa) { g.textAlign = "right"; g.fillText("fiel", W - 3 * px, fy + fh + Math.max(10 * u, 9 * px)); g.textAlign = "center"; }
  const py = fy - (v.ang / TOPE) * fh * 0.72;
  g.fillStyle = tinta; g.beginPath(); g.moveTo(fx - aguja, py - 5 * u); g.lineTo(fx + 3 * u, py); g.lineTo(fx - aguja, py + 5 * u); g.closePath(); g.fill();
  if (suma) {
    letra(700, 15, 14); g.fillStyle = tinta;
    const total = v.jinete_500 + v.jinete_100 + v.jinete_10;
    g.fillText(`${v.jinete_500} + ${v.jinete_100} + ${v.jinete_10.toFixed(1)} = ${total.toFixed(1)} g`, W * 0.45, H * (lupa ? 0.95 : 0.92));
  }
  if (lupa) {                                     // lupa del brazo de 10 g: ± 0.6 g alrededor de la pesa
    const ly = H * 0.83, lh = H * 0.13, lx0 = W * 0.09, lx1 = W * 0.91, c0 = limitar(v.jinete_10, 0.6, 9.4), ppg = (lx1 - lx0) / 1.36;      // 1.36: en 0 y en 10 g la pesa y su número caben enteros
    const enX = (/** @type {number} */ q) => (lx0 + lx1) / 2 + (q - c0) * ppg, arriba = ly - lh / 2, pesaY = arriba - H * 0.065;
    geo.lupa = { y0: pesaY, y1: ly + lh / 2, ppg };
    g.save();
    g.beginPath(); g.roundRect(lx0, ly - lh / 2, lx1 - lx0, lh, 10 * u); g.fillStyle = metal; g.fill(); g.strokeStyle = tinta; g.lineWidth = 1.6 * u; g.stroke(); g.clip();
    g.fillStyle = tinta; letra(700, 14, 14);
    for (let k = Math.max(0, Math.ceil((c0 - 0.68) * 10)); k <= Math.min(100, Math.floor((c0 + 0.68) * 10 + 1e-9)); k++) {
      const x = enX(k / 10), grande = k % 10 === 0, medio = k % 5 === 0;
      g.lineWidth = (grande ? 2.2 : 1.2) * u;
      g.beginPath(); g.moveTo(x, arriba); g.lineTo(x, arriba + lh * (grande ? 0.42 : medio ? 0.34 : 0.24)); g.stroke();
      if ((grande || medio) && x > lx0 + 12 * px && x < lx1 - 12 * px) g.fillText(grande ? String(k / 10) : (k / 10).toFixed(1), x, arriba + lh * 0.72);
    }
    g.restore();
    // la pesa roja va encima de la escala, con la punta en su raya: no tapa ni la raya ni el número
    const x = enX(v.jinete_10), m = Math.max(17 * u, 16 * px), pie = arriba - H * 0.02;
    g.fillStyle = coral; g.strokeStyle = tinta; g.lineWidth = 1.6 * u; g.lineJoin = "round";
    g.beginPath(); g.moveTo(x - m, pesaY); g.lineTo(x + m, pesaY); g.lineTo(x + m, pie); g.lineTo(x + m * 0.45, pie); g.lineTo(x, arriba); g.lineTo(x - m * 0.45, pie); g.lineTo(x - m, pie); g.closePath(); g.fill(); g.stroke();
    if (senala?.c === "mover_10" && senala.fina) flecha(x, pesaY - 4 * px, H * 0.12, false);
    if (!suma) { letra(600, 11); g.fillStyle = "#465160"; g.textAlign = "left"; g.fillText("Brazo de 10 g, de cerca: cada raya es 0.1 g", lx0, H * 0.95); g.textAlign = "center"; }
  }
  return geo;
}
let geoCampo = null;
// vigías (kit/lienzo-seguro.js): la lectura de cerca es un dibujo sobre fondo claro y la vista 3D siempre tiene el
// instrumento; si alguna queda en negro o vacía, se avisa en pantalla (una vez)
const vigia = vigilarNegro({ nombre: "la lectura de cerca de la balanza", lienzo: () => CAMPO_EL,
  debeVerse: () => E.modo === "ocular" && CAMPO_EL.getBoundingClientRect().width > 0, detalle: () => `lado ${CAMPO_EL.width}×${CAMPO_EL.height}` });
const vista3d = vigilarVista3d({ nombre: "la vista 3D de la balanza", lienzo: () => renderer.domElement, debeVerse: () => $("cargando").hidden });
const nitidez = () => Math.min(devicePixelRatio || 1, 3);      // es un dibujo plano y solo se repinta si algo cambia: a la nitidez de la pantalla en los tres niveles
function pintarCampo() {
  const r = CAMPO_EL.getBoundingClientRect(), dpr = nitidez();
  const W = Math.round((r.width || 640) * dpr), H = Math.round((r.height || 440) * dpr);
  if (CAMPO_EL.width !== W || CAMPO_EL.height !== H) { CAMPO_EL.width = W; CAMPO_EL.height = H; }
  const px = W / (r.width || 640);
  const s = estado(), c = guiaActual && PESAS[guiaActual.control] ? guiaActual.control : null;
  geoCampo = dibujarBrazos(cg, W, H, E, { suma: E.suma, px, senala: c && { c, fina: c === "mover_10" && Math.abs(metaDe(c, s) - E.jinete_10) <= 0.7 } });
  geoCampo.dpr = px;
  $("ocular-info").textContent = `Pesa de 500 g en ${E.jinete_500}; pesa de 100 g en ${E.jinete_100}; pesa de 10 g en ${E.jinete_10.toFixed(1)}. ${textoFiel(s)}.`;
}
const cerca = (s) => Math.abs(s.desequilibrio) <= CERCA_G;
function textoFiel(s) {
  if (!enMesa()) return "balanza guardada";
  if (cerca(s)) return s.en_cero ? "fiel en cero" : "fiel llegando al cero";
  return s.desequilibrio > 0 ? "fiel arriba: falta masa en las pesas" : "fiel abajo: te pasaste";
}
function conectarCampo() {                      // arrastrar una pesa en el dibujo (o en la lupa, más fino)
  let g = null;
  CAMPO_EL.addEventListener("pointerdown", (ev) => {
    if (!geoCampo || !enMesa()) return;
    const r = CAMPO_EL.getBoundingClientRect(), y = (ev.clientY - r.top) * geoCampo.dpr;
    const enLupa = geoCampo.lupa && y >= geoCampo.lupa.y0 - 10;
    const f = enLupa ? { c: "mover_10" } : geoCampo.filas.find((q) => y >= q.y0 && y <= q.y1);
    if (!f) return;
    const p = PESAS[f.c];
    tomarControl(f.c);
    g = { id: ev.pointerId, c: f.c, x: ev.clientX, gpp: enLupa ? geoCampo.dpr / geoCampo.lupa.ppg : p.max * geoCampo.dpr / (geoCampo.x1 - geoCampo.x0) };
    E.agarrado = f.c; E.orden_mal = false; cambio();
    try { CAMPO_EL.setPointerCapture(ev.pointerId); } catch { /* prueba */ }
  });
  CAMPO_EL.addEventListener("pointermove", (ev) => {
    if (!g || ev.pointerId !== g.id) return;
    controlesDe().empujar(g.c, (ev.clientX - g.x) * g.gpp); g.x = ev.clientX;
  });
  const fin = (ev) => { if (!g || ev.pointerId !== g.id) return; soltarPesa(g.c); revisarOrden(g.c); g = null; E.agarrado = "nada"; cambio(); };
  CAMPO_EL.addEventListener("pointerup", fin); CAMPO_EL.addEventListener("pointercancel", fin);
}

// ---------------------------------------------------------------- Guíame, Conocer, prueba y evidencia (kit)
let GUIAME = null, RES = null, PRUEBA = null, sesion = null, RETOS = [], RETO = null, retoObj = null;
// 9 dic: con la mano se arrastra en el dibujo (las perillas y − / + van en «Controles alternativos»); el cero se gira en la balanza
const GUIA_LECTURA = { mover_500: ".b-campo", mover_100: ".b-campo", mover_10: ".b-campo",
  girar_cero: "#o-volver", poner_muestra: "#o-laminilla", balanza_brazo: "#o-responder" };
let guiaActual = null, tListo = 0, pasosGuia = [], practica = "solido", arranqueGuia = {}, demoVisto = "";
const LISTO0 = "Pesaste como en el laboratorio: cero ajustado, de la pesa grande a la chica, el fiel leído a su altura, y la balanza limpia y guardada.";
// los pasos de cada moneda: ponerla, la pesa grande y la roja. Si la moneda se quita a medias, el paso la vuelve a pedir
const MONEDA_PASO = { moneda_10: "moneda_10", grande_10: "moneda_10", chica_10: "moneda_10", moneda_1: "moneda_1", grande_1: "moneda_1", chica_1: "moneda_1" };
const PASO_PESAR = /^(p500|p100|p10|pv|ps|pc|grande_\d+|chica_\d+)$/;      // pesar; en «ceros» y «guardar» las pesas solo regresan
// el Guíame de la práctica elegida (balanza.json → practicas; «solido» es la guía de siempre con sus pasos de cuidado)
function armarGuia() {
  const p = L.datos.practicas?.[practica];
  const D = p ? leerDatos({ ...L.datos, guia: p.guia, orden_guiame: undefined, cuidado: { antes: [], despues: [], seguridad: [] }, arranque_guia: p.arranque }) : L;
  const crudos = p ? p.guia : [...L.datos.guia, ...L.datos.cuidado.antes, ...L.datos.cuidado.despues];
  arranqueGuia = D.arranqueGuia || {};
  pasosGuia = D.guiame.map((x) => ({
    ...x, // una pesa grande cuenta al soltarla: si no, el paso cambiaba al pasar por su muesca y la pesa acababa en otra
    hecho: (s) => x.hecho(s) && !(x.id === "quitar" && M?.sostiene()) && !(/^(p500|p100|grande_\d+)$/.test(x.id) && s.agarrado !== "nada") && !(x.id === "altura" && cercaSola),
    // un paso, una acción (estándar §3): la flecha va a la pesa que falta (a cero) o a la que sigue (de la grande a la chica)
    control: x.id === "ceros" || x.id === "guardar" ? () => pesaQueFalta() : MONEDA_PASO[x.id] ? (s) => (s.muestra === MONEDA_PASO[x.id] ? pesaQueSigue(s) : "poner_muestra")
      : PASO_PESAR.test(x.id) ? (s) => pesaQueSigue(s) : x.control,
    acciones: x.pide ? [["Escribir la masa", () => abrirRespuesta()]] : null,
    cadaCuadro: /durante/.test(crudos.find((q) => q.id === x.id).se_cumple),
  }));
  if (practica === "monedas") pasosGuia = T.conPasos(pasosGuia);      // la predicción es sobre las dos monedas
  GUIAME = crearGuiame({
    pasos: pasosGuia, sesion, listo: p?.listo || LISTO0,
    alListo: () => { if (!tListo) tListo = setTimeout(() => { tListo = 0; if (GUIAME.G.paso >= pasosGuia.length) abrirGuia(false); }, AVISO_MS); },
  });
  GUIAME.llenarLista(); encuadreDe = ""; demoVisto = "";
}
function empezarDe(arr) {
  carga3d = null; BRAZO?.vaciar(); cercaPaso = -1;
  Object.assign(E, { ...INICIAL, ...arr, modo: E.modo, lugar: arr.cargada === "guardada" ? 1 : 0, suma: false, crisol_enfria: practica === "caliente" });
  casiDicho = false;                               // el «ya casi» se vuelve a decir en cada práctica
  for (const e of ERRORES) e.activo = false;
  acomodarMuestras(true);
}
function elegirPractica(id) {
  if (!GUIAME || !(id === "solido" || L.datos.practicas?.[id])) return;
  const abierta = GUIAME.G.activa;
  practica = id; $("practica").value = id;
  clearTimeout(tListo); tListo = 0; armarGuia();
  $("pista").textContent = L.datos.practicas?.[id]?.pista || PISTA0;
  if (abierta) abrirGuia(true); else { GUIAME.reiniciar(false); limpiarAvisos(); empezarDe(id === "solido" ? {} : arranqueGuia); if (E.modo === "normal") irA("completa"); }
  cambio();
}
// ---------------------------------------------------------------- Tlamatini (misterio, predicción y «¿Por qué?») y Amatl (cuaderno)
let PQ = null, C = null, T = null, hallar = null;
const bienLeida = (s, resta = 0) => s.respondio && s.en_cero && s.carga > 0 && !PRUEBA?.reto.activo && Math.abs(s.respuesta - (s.lectura - resta)) <= 0.1 + 1e-9;
const REGLAS_HALLAZGO = {                        // id de la colección (balanza.json) → cuándo se encontró y qué se anota
  primera_masa: [(s) => bienLeida(s) && !s.recipiente, (s) => [["Qué pesé", MUESTRAS[s.muestra].nombre], ["Masa", `${s.lectura.toFixed(1)} g`]]],
  por_diferencia: [(s) => s.recipiente && s.muestra === "sal" && bienLeida(s, RECIPIENTE.masa_g), (s) => [["Vidrio con sal", `${s.lectura.toFixed(1)} g`], ["Vidrio vacío", `${RECIPIENTE.masa_g.toFixed(1)} g`], ["Sal", `${s.respuesta.toFixed(1)} g`]]],
  crisol_frio: [(s) => s.muestra === "crisol_caliente" && s.crisol_frio && s.en_cero, (s) => [["Masa", `${s.lectura.toFixed(1)} g`]]] };
function prepararMotores() {
  PQ = crearPorQue({ pieza: "balanza", estado });
  const boton = document.querySelector(PORQUE); if (boton) new ResizeObserver(() => { reacomodar = true; cambio(); }).observe(boton);   // sale, se va o cambia de tamaño después de mover la cámara
  for (const el of document.querySelectorAll("#pasos, .barra")) new ResizeObserver(() => { if (vistaNormal === "brazos") { reacomodar = true; cambio(); } }).observe(el);   // la tarjeta o el estado cambian de alto: las escalas vuelven a llenar el ancho
  C = crearCuaderno({ datos: L.datos, boton: $("resumen-cuaderno"), aviso: (t) => { if ($("aviso").hidden && $("pasos").hidden) aviso(t, 3000); } });   // no tapa un aviso de la práctica ni el paso del Guíame
  hallar = crearHallazgos({ C, lienzo: renderer.domElement, alt: "La balanza en ese momento", reglas: REGLAS_HALLAZGO });
  T = crearTlamatini(L.datos.tlamatini, { derivar: L.derivar, recordar: "balanza", cambio,
    alGuardar: (r) => C.guardar({ tipo: "medicion", titulo: r.pregunta, datos: [["Predijiste", r.predijiste], ["Pasó", r.paso ?? "no se alcanzó a ver"]] }) });
}
let PISTA0 = "";
function prepararKit() {
  sesion = crearSesion("balanza-sesion-v2", L.resumenErrores.map(([id]) => id));   // v2: cuatro errores nuevos (16 dic)
  window.__sesion = sesion;
  ERRORES = L.errores.map((e) => ({ ...e, f: compilar(e.cuando) || (() => false), activo: false }));
  PISTA0 = $("pista").textContent;
  prepararMotores(); armarGuia();
  RES = crearResaltado({ partes, parteDe, parteEn, camara, lienzo: renderer.domElement, escena: $("escena"), zonaLibre,
    titulo: (n) => L.fichas[n][0], activo: () => E.modo === "normal", cambio, grosor: 0.0011 });
  // retos del nivel: el kit lleva uno a la vez; al lograrlo se pasa al siguiente
  RETOS = L.retos.filter((r) => !r.usa).map((r) => ({ ...r, cond: r.condiciones.map((c) => ({ texto: c.texto, f: compilar(c.se_cumple) || (() => false) })) }));
  retoObj = {
    empezar() {
      if (GUIAME.G.activa) abrirGuia(false);
      carga3d = null; BRAZO?.vaciar();
      Object.assign(E, { ...INICIAL, ...RETO.arranque, modo: E.modo, conocer: false, encaje: false, suma: false, crisol_enfria: RETO.id === "crisol" });
      for (const e of ERRORES) e.activo = false;
      acomodarMuestras(true);
      if (E.modo === "normal") irA("completa");
    },
    alEmpezar() { aviso(`¡Reto! ${RETO.texto} Aquí las pesas no caen solas a la muesca: asiéntalas.`); cambio(); },
  };
  ponerReto(0);
  PRUEBA = crearPrueba({
    preguntas: L.preguntas, sesion, abrirResumen, vibrar, reto: retoObj,
    perfecto: "¡Perfecto! Ahora demuéstralo con la balanza.", repaso: "Repasa con «Conocer las partes» o sigue con el reto práctico.",
  });
  // al terminar un reto (también por tiempo) las pesas vuelven a caer solas a la muesca: se quedaban sin encaje en uso libre
  new MutationObserver(() => { if ($("reto-reloj").hidden && !E.encaje) { E.encaje = true; cambio(); } }).observe($("reto-reloj"), { attributes: true, attributeFilter: ["hidden"] });
}
function ponerReto(i) {
  RETO = RETOS[i % RETOS.length]; RETO.i = i % RETOS.length;
  const m = MUESTRAS[{ moneda: "moneda_10", sal: "sal", crisol: "crisol_caliente" }[RETO.id] || "piedra"];
  Object.assign(retoObj, {
    titulo: RETO.titulo, texto: `${RETO.texto} Debes cumplir: ${RETO.condiciones.map((c) => c.texto.toLowerCase()).join("; ")}.`,
    boton: `Empezar reto (${RETO.tiempo_s} s)`, limite: RETO.tiempo_s * 1000,
    fueraDeTiempo: "Se acabó el tiempo. Recuerda: cero ajustado, primero la pesa de 500 g, luego la de 100 g y al final la de 10 g.",
    bien: RETO.id === "sal" ? `${m.nombre}: ${m.masa_g.toFixed(1)} g, pesada en el vidrio de reloj y restando su masa. Así se pesa un polvo.` : `${m.nombre}: ${m.masa_g.toFixed(1)} g, con el fiel en cero. Así se pesa.`,
  });
}
function revisarReto(s, respondio = false) {
  if (!PRUEBA?.reto.activo || !respondio) return;
  E.encaje = true;
  const falta = RETO.cond.find((c) => !c.f(s));
  if (!falta) { PRUEBA.terminarReto(true); ponerReto(RETO.i + 1); }
  else PRUEBA.terminarReto(false, `Faltó: ${falta.texto.toLowerCase()}.`, "condicion");
}
function abrirResumen(v = true) {
  $("resumen").hidden = !v;
  if (!v) return;
  const d = sesion.datos(), rs = d.respuestas || [];
  const filas = filasResumen(d, L.resumenErrores, L.preguntas.length);
  filas.push(["Respuestas escritas / diferencia media con la masa real", rs.length ? `${rs.length} / ${(rs.reduce((a, r) => a + Math.abs(r.dif), 0) / rs.length).toFixed(1)} g` : "—"]);
  llenarResumen($("resumen-lista"), filas);
  $("resumen-ok").focus();
}
function abrirGuia(v = true) {
  if (v && E.conocer) modoConocer(false);              // un panel a la vez (como el dinamómetro): en cel, empezarDe apagaba E.conocer sin la interfaz y el kit lo volvía a prender
  clearTimeout(tListo); tListo = 0;
  if (cercaSola) cerrarOcular();
  limpiarAvisos();
  GUIAME.reiniciar(v);
  $("pasos").hidden = !v;
  $("b-guia").setAttribute("aria-pressed", String(v));
  if (v) {                                         // Guíame arranca siempre igual: guardada, como la dejó el grupo anterior
    empezarDe(arranqueGuia);
    $("ficha").hidden = true; $("pista").hidden = true; RES.quitar();
    if (E.modo === "normal") irA(E.lugar ? "guardada" : "completa");
  } else $("pista").hidden = false;
  cambio();
}
function guiaDelPaso(s) {
  const a = GUIAME.actual(s);
  if (!a) return null;
  return { id: a.paso.id, control: a.control, texto: `Paso ${a.n} de ${a.de} · ${a.texto}`, cadaCuadro: a.paso.cadaCuadro, pide: a.paso.pide };
}
function pesaQueFalta() { return ["mover_500", "mover_100", "mover_10"].find((c) => E[PESAS[c].v] > 0) || "mover_10"; }
// Guíame (estándar §3, 10 dic): al cambiar de paso la cámara va a la vista de la pieza que hay que tocar (solo al cambiar:
// después el alumno gira como quiera) y la flecha cae sobre esa pieza; tocar una muestra señala la muestra, no el platillo
const VISTA_PASO = { mesa: "completa", limpio: "platillo", ceros: "brazos", ajustar: "ajuste", poner: "completa", p500: "brazos",
  p100: "brazos", p10: "brazos", cerca: "brazos", leer: "brazos", quitar: "completa", guardar: "brazos", pesas: "brazos", limpiar: "platillo", guardarla: "completa",
  // «altura» se queda en «completa»: agacharse lo hace el alumno (revisar es buscar), la cámara no lo hace por él
  altura: "completa", vidrio: "completa", pv: "brazos", leer_v: "brazos", sal: "completa", ps: "brazos", restar: "brazos", esperar: "completa", crisol: "completa", pc: "brazos" };
const MUESTRA_PASO = { poner: "piedra", vidrio: "vidrio_reloj", sal: "sal", crisol: "crisol_caliente", esperar: "crisol_caliente" };   // el paso se hace con esta muestra
let encuadreDe = "";
function encuadrarPaso() {
  const moneda = guiaActual && MONEDA_PASO[guiaActual.id], puesta = !!moneda && E.muestra === moneda;      // la moneda ya está en el platillo: siguen las pesas
  const clave = guiaActual ? `${E.modo}:${GUIAME.G.paso}:${puesta}` : "";
  if (clave === encuadreDe || M?.ocupada()) return;     // con algo en la mano la cámara solo la mueve el alumno
  encuadreDe = clave;
  if (guiaActual?.pide && aLaAltura()) return;     // ya está a la altura del fiel para leer: la cámara no lo saca de ahí
  const v = moneda ? (puesta ? "brazos" : "completa") : guiaActual && VISTA_PASO[guiaActual.id];
  if (v && E.modo === "normal" && enMesa() && !REC.activo && !carga3d && (v !== vistaNormal || orbitado)) irA(v);
}
// 26 dic (Gato se atoró aquí): la pesa roja se mueve de cerca, donde se ve grande, con sus números y sin mano. Se abre sola una vez por
// paso (si la persona vuelve a la balanza, ahí se queda) y se cierra sola cuando el fiel ya quedó en la raya
let cercaSola = false, cercaPaso = -1, tVolver = 0;
function acercarPesa(s) {
  const p = GUIAME.G.paso, pesar = !!guiaActual && PASO_PESAR.test(guiaActual.id) && !!PESAS[guiaActual.control];
  if (E.modo === "normal") {
    if (pesar && guiaActual.control === "mover_10" && cercaPaso !== p && enMesa() && !gesto && !M?.ocupada() && !REC.activo && !carga3d) { cercaPaso = p; abrirOcular(); cercaSola = true; }
  } else if (!cercaSola || pesar || guiaActual?.pide || E.agarrado !== "nada") { clearTimeout(tVolver); tVolver = 0;      // tiene una pesa en el dedo o ahora toca leer: no se le cierra
  } else if (!tVolver) {
    if (cerca(s)) aviso(practica === "monedas" && s.carga > 0 ? `¡Equilibrio! La moneda tiene ${s.lectura.toFixed(1)} g de masa.` : "¡Equilibrio! El fiel quedó en la raya.", 2400);
    tVolver = setTimeout(cerrarOcular, 2200);
  }
}
// a dónde tiene que llegar una pesa en este paso
function metaDe(c, s) {
  if (!guiaActual || !PASO_PESAR.test(guiaActual.id)) return 0;
  return c === "mover_500" ? piso(s.carga, 100) : c === "mover_100" ? piso(s.carga - E.jinete_500, 10) : E.jinete_10 + s.desequilibrio;
}
// 10 s con la misma pesa sin terminar: qué pesa y hacia dónde. Se queda a la vista y cambia de lado si se pasa
const NOMBRE_PESA = { mover_500: "la pesa de 500 g", mover_100: "la pesa de 100 g", mover_10: "la pesa roja" };
const ATORO = { clave: "", t0: 0, toca: false };
function vigilarAtoro(t) {
  const c = guiaActual && PESAS[guiaActual.control] && !REC.activo ? guiaActual.control : "", clave = c && `${GUIAME.G.paso}:${c}`;
  if (clave !== ATORO.clave) { Object.assign(ATORO, { clave, t0: t, toca: false }); sucio = true; }
  else if (clave && !ATORO.toca && t - ATORO.t0 > 10000) { ATORO.toca = true; sucio = true; }
}
function textoAtoro(s) {
  if (!ATORO.toca || !guiaActual || !PESAS[guiaActual.control]) return "";
  const c = guiaActual.control, falta = metaDe(c, s) - E[PESAS[c].v];
  if (Math.abs(falta) <= CERCA_G) return E.agarrado === "nada" ? "Pista: ya no la muevas; espera a que el fiel se detenga." : "Pista: ahí es. Suéltala.";
  return `Pista: mueve ${c === "mover_10" && E.modo === "normal" ? "la pesa más chica" : NOMBRE_PESA[c]} ${c === "mover_10" && Math.abs(falta) < 0.7 ? "un poquito " : ""}hacia la ${falta > 0 ? "derecha →" : "izquierda ←"}`;
}
function mallasFlecha(g) {
  const moneda = MONEDA_PASO[g.id]; if (moneda && E.muestra !== moneda) return [objetos[E.muestra] || objetos[moneda]];      // la moneda que se quita o la que se pone
  if (MUESTRA_PASO[g.id]) return objetos[MUESTRA_PASO[g.id]] ? [objetos[MUESTRA_PASO[g.id]]] : null;   // la muestra que se toca
  if (g.id === "quitar") { const o = objetos[E.muestra] || (E.recipiente && objetos.vidrio_reloj); return o ? [o] : null; }
  if (g.id === "altura") return [partes.balanza_fiel];
  return realces[g.control]?.mallas || null;
}
function ficha(n) {
  if (E.modo !== "normal" || !L.fichas[n]) return;
  llenarFicha(L.fichas[n]);
  $("pista").hidden = true;
  RES.seleccionar(n);
}
function modoConocer(v = !E.conocer) {
  if (v) M?.soltar();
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
  viajar({ p: c.clone().addScaledVector(new THREE.Vector3(0.45, 0.75, 1.1).normalize(), Math.max(distPara(Math.max(tam * 0.55, 0.04)) * 1.35, 0.16)), t: c }, 900);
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
  if (volver) irA(E.lugar ? "guardada" : "completa");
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
function rayo(ev) {
  const r = renderer.domElement.getBoundingClientRect();
  pt.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
  rc.setFromCamera(pt, camara);
}
function parteEn(ev) { rayo(ev); const h = rc.intersectObjects(tocables, false)[0]; return h ? parteDe(h.object) : null; }
function muestraDe(o) { while (o) { if (o.userData.muestra) return o.userData.muestra; o = o.parent; } return null; }
// lo que hay bajo el dedo: { muestra } o { nodo }. Entre las piezas decide el kit (kit/toques.js: la tocada de
// verdad, la más chica y, si empatan, la del paso; zona mínima de 40 px). El brazo y la base solo tapan: las pesas y la perilla se agarran aunque el
// dedo caiga en el brazo; si no hay otra pieza, cuentan ellos (abrir la lectura de cerca, cargarla).
const FONDO = new Set(["balanza_brazo", "balanza_base"]);
function bajoElDedo(ev) {
  const paso = guiaActual ? Object.keys(CONTROL_DE_NODO).filter((n) => CONTROL_DE_NODO[n] === guiaActual.control) : null;
  if (guiaActual?.control === "poner_muestra") paso.push(...Object.keys(objetos).map((k) => "m:" + k));   // poner y quitar se hacen con la muestra
  const por = {}, tapan = [];
  for (const o of tocables) {   // el brazo y la base tapan, salvo en el paso que los pide (guardarla: arrastrar la base)
    const n = nodoDe(o); if (!n) continue;
    if (FONDO.has(n) && !paso?.includes(n)) tapan.push(o); else (por[n] ||= { id: n, nodos: [], zonas: [] }).nodos.push(o);
  }
  for (const z of zonas) (por[z.userData.nodo] ||= { id: z.userData.nodo, nodos: [], zonas: [] }).zonas.push(z);
  const piezas = [...Object.values(por), ...Object.entries(objetos).map(([id, g]) => ({ id: "m:" + id, nodos: [g] }))];
  const id = elegirToque({ camara, lienzo: renderer.domElement, x: ev.clientX, y: ev.clientY, piezas, tapan, paso })?.id;
  if (id) return id.startsWith("m:") ? { muestra: id.slice(2) } : { nodo: id };
  rayo(ev);
  const hb = rc.intersectObjects(tapan, false)[0];
  return hb ? { nodo: nodoDe(hb.object) } : null;
}
// lo que toma la mano: lo mismo que elige bajoElDedo; el vidrio con algo encima no se saca de abajo, primero sale lo de arriba
function queToca(ev) {
  const id = bajoElDedo(ev)?.muestra ?? null;
  return id === "vidrio_reloj" && E.recipiente && E.muestra !== "ninguna" ? E.muestra : id;
}
function aPantalla(v) {
  const r = renderer.domElement.getBoundingClientRect(), q = v.clone().project(camara);
  return { x: r.left + (q.x + 1) / 2 * r.width, y: r.top + (1 - q.y) / 2 * r.height };
}
// la escala de una pesa en pantalla (de 0 al máximo): el arrastre se mide a lo largo de esa línea, desde cualquier ángulo
function ejeDePesa(c) {
  const n = partes[PESAS[c].nodo], b = partes.balanza_brazo;
  b.updateMatrixWorld(true);
  const a = aPantalla(new THREE.Vector3(X0, n.position.y, n.position.z).applyMatrix4(b.matrixWorld));
  const z = aPantalla(new THREE.Vector3(X0 + LARGO, n.position.y, n.position.z).applyMatrix4(b.matrixWorld));
  const dx = z.x - a.x, dy = z.y - a.y, l2 = dx * dx + dy * dy || 1;
  return { ux: dx / l2, uy: dy / l2 };
}
let gesto = null;
const planoPano = new THREE.Plane();
// ---------------------------------------------------------------- pesas y perilla de cero (Maitl, controles): topes, muescas y fricción de tacto.json
// Reglas de siempre en moverPesa() y moverCero(); aquí solo cuánto avanza el control con el dedo. `sueltos` son las mismas
// pesas sin muesca que las jale: en los retos hay que asentarlas a mano (E.encaje)
const TACTO = leerTacto(tacto), avisosMaitl = [], vibraTope = limitarVibracion(vibrar);
const anotar = (que, id, dato) => { avisosMaitl.push([que, id, dato]); if (avisosMaitl.length > 200) avisosMaitl.shift(); };
let alDia = false;
const juego = (sinMuescas) => crearControles(Object.values(TACTO.controles).map((c) => (sinMuescas ? { ...c, muescas: null } : c)), {
  alCambiar(id, v) { if (alDia) return; if (id === "girar_cero") moverCero(v - E.cero); else moverPesa(id, v); },
  alMuesca(id, p) { anotar("muesca", id, p); },
  alTope(id, lado) { anotar("tope", id, lado); vibraTope(VIBRA.tope); if (id === "girar_cero") S.suena("perilla.tope", { fuerza: 0.4 }); },
  alDejarTope(id, lado) { anotar("dejar", id, lado); },
});
const conMuescas = juego(false), sueltos = juego(true), controlesDe = () => (E.encaje ? conMuescas : sueltos);
const valorDe = (c) => (c === "girar_cero" ? E.cero : E[PESAS[c].v]);
const ponerAlDia = (c) => { alDia = true; for (const C of [conMuescas, sueltos]) C.poner(c, valorDe(c), { motivo: "reinicio" }); alDia = false; };
function tomarControl(c) { ponerAlDia(c); controlesDe().tomar(c); }
function soltarPesa(c) { controlesDe().soltar(c); moverPesa(c, E[PESAS[c].v], true); ponerAlDia(c); }

// ---------------------------------------------------------------- llevar las muestras (Maitl)
// Lo que se suelta se queda donde cae. Regresa a su casa lo que se sale de la mesa y lo que no se puede pesar así: encima
// del brazo o de la base, o en un platillo ya ocupado (24 dic, decisión de Gato)
let M = null, dedoEv = null;
const MESA = { x: [-0.42, 0.42], z: [-0.46, 0.32] }, ORILLA = 0.06, RADIO_PLATILLO = 0.07, Y_PLATILLO = 0.1578;   // Y_PLATILLO: su cara con el fiel en cero (balanza.glb)
const casaDe = (id) => { const c = camara.aspect < 1 && FORMAS[id].casaCel || FORMAS[id].casa; return new THREE.Vector3(c[0], 0, c[1]); };
const enPlatillo = (o) => enMesa() && o.y > Y_PLATILLO - 0.01 && Math.hypot(o.x - partes.balanza_soporte_platillo.position.x, o.z) <= RADIO_PLATILLO;
let cajaBase = null;                                // la base, de pie en su lugar: estorba y no se atraviesa
function crearMuestras() {
  const b = new THREE.Box3().setFromObject(partes.balanza_base), z0 = raiz.position.z;
  cajaBase = { x: (b.min.x + b.max.x) / 2, z: (b.min.z + b.max.z) / 2 - z0, forma: { tipo: "caja", ancho: b.max.x - b.min.x, alto: b.max.y, fondo: b.max.z - b.min.z } };
  // antes que los de Maitl: qué hay bajo el dedo lo dice bajoElDedo(), igual que para lo demás de la balanza
  for (const t of ["pointerdown", "pointermove"]) addEventListener(t, (ev) => { if (t === "pointerdown") dedoEv = ev; if (M?.sostiene() && ev.target === renderer.domElement) MANO.dedo(ev.clientX, ev.clientY); }, true);
  M = crearMano({ camara, lienzo: renderer.domElement, controles, escena, contenedor: $("escena"), camaraKit: CAM, cambio, tacto: TACTO,
    masa: (id) => (id === "vidrio_reloj" ? RECIPIENTE : MUESTRAS[id]).masa_g,
    objetos: Object.entries(objetos).map(([id, nodo]) => ({ id, nodo, base: nodo.userData.base })),
    limites: { x: [MESA.x[0] - ORILLA, MESA.x[1] + ORILLA], z: [MESA.z[0] - ORILLA, MESA.z[1] + ORILLA], yMax: 0.3 }, margenPx: 22, queToca,
    plano: () => Y_PLATILLO + 0.02,
    superficies: () => {
      if (E.lugar !== 0) return [];
      const p = { id: "platillo", x: partes.balanza_soporte_platillo.position.x, y: Y_PLATILLO, z: 0, radio: RADIO_PLATILLO };
      return E.recipiente ? [p, { ...p, id: "vidrio_reloj", y: Y_PLATILLO + objetos.vidrio_reloj.userData.fondo, radio: 0.0375, acepta: (o) => o.id !== "vidrio_reloj" }] : [p];
    },
    zonas: () => (E.lugar === 0 ? [{ id: "platillo", x: partes.balanza_soporte_platillo.position.x, y: Y_PLATILLO, z: 0, radio: RADIO_PLATILLO, tol: 0.025 }] : []),   // tol: la mano la lleva 2 cm arriba (plano) y ahí ya se puede soltar
    obstaculos: () => (E.lugar === 0 || E.lugar === 1 ? [{ id: "balanza", x: cajaBase.x, y: 0, z: cajaBase.z + LUGAR * E.lugar, forma: cajaBase.forma }] : []),
    activo: () => E.modo === "normal" && !E.conocer && !viaje && !carga3d && !gesto && (!!M?.sostiene() || (!!dedoEv && !!bajoElDedo(dedoEv)?.muestra)),
    puede: (o) => (!enMesa() ? "guardada" : tomarConLaMano(o.id) || "caliente"),
    alTomar(o) {
      const estaba = o.id === "vidrio_reloj" ? E.recipiente : E.muestra === o.id;
      MANO.cortarDemo(); MANO_IZQ.cortarDemo(); E.agarrado = "poner_muestra";
      if (estaba) { if (o.id === "vidrio_reloj") ponerRecipiente(false); else quitarMuestra(); }
      if ($("aviso").hidden) aviso(estaba ? "Arrástrala del platillo de regreso a la mesa." : "Llévala con el dedo hasta el centro del platillo y suéltala.", 3000);
      cambio();
    },
    alPoner: (o) => quedo(o), alCaer: (o) => quedo(o),
    alSoltar() { E.agarrado = "nada"; MANO.dedo(null); },
    alNegar(o, motivo) {
      if (motivo === "guardada") aviso("Primero lleva la balanza a la mesa, tomada de la base.");
      else if (motivo === "ocupado") aviso("Arrastra lo que está en el platillo de regreso a la mesa.", 3000);
    } });
  acomodarMuestras(true);                              // Maitl sabe desde el principio que cada muestra está sobre la mesa
}
// dónde quedó lo que se soltó
function quedo(o) {
  E.agarrado = "nada"; MANO.dedo(null); cambio();
  if (enPlatillo(o)) {
    const otra = o.id === "vidrio_reloj" ? E.muestra !== "ninguna" && !E.recipiente : E.muestra !== "ninguna" && E.muestra !== o.id;
    if (otra) { aviso("Arrastra lo que está en el platillo de regreso a la mesa.", 3000); regresar(o.id, "rescate"); return; }
    if (o.id === "vidrio_reloj") ponerRecipiente(true); else ponerMuestra(o.id);
  } else if (o.sobre === "balanza" || o.x < MESA.x[0] || o.x > MESA.x[1] || o.z < MESA.z[0] || o.z > MESA.z[1]) regresar(o.id, "rescate");
}
function ponerEn(id, x, y, z, motivo) {
  const g = objetos[id]; g.scale.set(1, 1, 1); g.position.set(x, y - g.userData.bajo, z);
  M.sincronizar(id, { motivo });
}
function regresar(id, motivo) {
  const c = casaDe(id); ponerEn(id, c.x, 0, c.z, motivo);
  // su casa puede estar ocupada por otra muestra que el alumno dejó ahí: baja desde arriba y queda encima, no metida en ella
  if (M.nucleo.revisar().some((q) => q.startsWith(`${id}: encimado`))) M.nucleo.colocar(id, { y: 0.05, sobre: "mesa" }, { motivo });
}
// la lista de muestras, un reinicio o un reto cambian qué hay en el platillo sin la mano: aquí se acomodan. todas: también lo que
// el alumno dejó en la mesa regresa a su casa
function acomodarMuestras(todas = false) {
  if (!M) return;
  const enMano = M.sostiene(); if (todas && enMano) { const c = casaDe(enMano); M.cancelar({ x: c.x, y: 0, z: c.z, sobre: "mesa" }, { motivo: "reinicio" }); E.agarrado = "nada"; }
  const p = partes.balanza_soporte_platillo.position.x;
  for (const id of ["vidrio_reloj", ...Object.keys(objetos).filter((k) => k !== "vidrio_reloj")]) {   // el vidrio primero: lo demás se apoya en él
    const n = M.nucleo.objeto(id); if (!n || (n.estado !== "quieto" && !todas)) continue;
    const va = id === "vidrio_reloj" ? E.recipiente : E.muestra === id, sobre = va ? (E.recipiente && id !== "vidrio_reloj" ? "vidrio_reloj" : "platillo") : null;
    if (va ? n.sobre !== sobre : todas || enPlatillo(n)) { if (va) ponerEn(id, p, Y_PLATILLO + (sobre === "platillo" ? 0 : objetos.vidrio_reloj.userData.fondo), 0, "reinicio"); else regresar(id, "reinicio"); }
  }
}
// la balanza llegó a su lugar: lo que estaba ahí se hace a un lado (a su casa)
function despejar() {
  const { ancho, fondo } = cajaBase.forma, z = cajaBase.z + LUGAR * E.lugar;
  for (const o of M?.nucleo.objetos() || []) if (Math.abs(o.x - cajaBase.x) < ancho / 2 + o.radio && Math.abs(o.z - z) < fondo / 2 + o.radio && !enPlatillo(o)) regresar(o.id, "rescate");
}
// la perilla de cero se gira (kit/gestos.js): el dedo da vuelta alrededor de ella; una vuelta del dedo es una vuelta de la perilla
const GIRO_CERO = crearGiro({ centro: () => aPantalla(partes.balanza_tornillo_cero.getWorldPosition(new THREE.Vector3())), min: -Infinity, max: Infinity,
  ganancia: G_POR_VUELTA / 360, valor: () => 0, poner: (d) => controlesDe().empujar("girar_cero", d), muesca: 0 });   // solo mide cuánto giró el dedo; los topes son de Maitl
// las pesas se deslizan; cerca de cada marca (muesca o raya de 1 g) el dedo avanza lento y sale una lupa sobre la escala
const FINOS = {};
for (const [c, marca, menor] of [["mover_500", 100, 100], ["mover_100", 10, 10], ["mover_10", 1, 0.1]]) {
  const p = PESAS[c];
  FINOS[c] = crearFino({ contenedor: $("escena"), marcas: Array.from({ length: p.max / marca + 1 }, (_, k) => k * marca), radio: marca * 0.15, factor: 0.35,
    menor, mayor: marca, unidad: "g", vertical: false, ventana: marca * 1.2, valor: () => E[p.v], etiqueta: `Lupa del brazo de ${p.max} g` });
}
function conectarToques() {
  const el = renderer.domElement;
  el.addEventListener("pointerdown", (ev) => {
    if (CAM?.pasando()) { orbitado = true; return; }      // kit/camara.js: dos dedos sobre una pieza son un pellizco de la cámara
    if (gesto?.tRec && ev.pointerId !== gesto.id) { clearTimeout(gesto.tRec); gesto.tRec = 0; }   // un segundo dedo (pellizco, giro): el primero no se está recargando
    if (E.modo !== "normal" || gesto) return;
    MANO.cortarDemo(); MANO_IZQ.cortarDemo(); MANO.dedo(ev.clientX, ev.clientY);
    const h = E.conocer ? null : bajoElDedo(ev);
    if (!h) { gesto = { conocer: true, x0: ev.clientX, y0: ev.clientY, x: ev.clientX, y: ev.clientY, id: ev.pointerId }; if (!E.conocer && enMesa()) vigilarRecargarse(ev); return; }
    gesto = { ...h, control: h.nodo ? CONTROL_DE_NODO[h.nodo] : "muestra", x0: ev.clientX, y0: ev.clientY, x: ev.clientX, y: ev.clientY, id: ev.pointerId, movio: false };
    if (PESAS[gesto.control] && enMesa()) { gesto.eje = ejeDePesa(gesto.control); tomarControl(gesto.control); E.agarrado = gesto.control; E.orden_mal = false; }
    else if (gesto.control === "poner_muestra" && enMesa() && E.muestra === "ninguna" && !E.recipiente) { gesto.frota = true; FROTA.tomar(ev); }   // el platillo vacío se frota con el paño
    else if (gesto.control === "girar_cero" && enMesa()) { E.agarrado = "girar_cero"; tomarControl("girar_cero"); GIRO_CERO.tomar(ev); }
    else if (gesto.control === "cargar" && (E.cargada === "guardada" || enMesa()) && !carga3d) empezarLlevarBase(gesto);
    controles.enabled = false; orbitado = orbitadoAntes;      // el dedo cayó en una pieza: no giró la cámara, y el encuadre se sigue acomodando
    try { el.setPointerCapture(ev.pointerId); } catch { /* eventos sintéticos */ }
    cambio();
  });
  el.addEventListener("pointermove", (ev) => {
    if (gesto && ev.pointerId === gesto.id) MANO.dedo(ev.clientX, ev.clientY);
    if (gesto?.conocer && ev.pointerId === gesto.id) { gesto.x = ev.clientX; gesto.y = ev.clientY; }
    if (!gesto || gesto.conocer || ev.pointerId !== gesto.id) return;
    const dx = ev.clientX - gesto.x, dy = ev.clientY - gesto.y;
    gesto.x = ev.clientX; gesto.y = ev.clientY;
    if (!gesto.movio && Math.hypot(ev.clientX - gesto.x0, ev.clientY - gesto.y0) > 6) {
      gesto.movio = true;
    }
    if (!gesto.movio) return;
    if (gesto.eje) { const p = PESAS[gesto.control], d = (dx * gesto.eje.ux + dy * gesto.eje.uy) * p.max; controlesDe().empujar(gesto.control, p.muesca && E.encaje ? d : FINOS[gesto.control].arrastre(d)); }   // en las de muesca, la muesca de Maitl ya la detiene
    else if (gesto.control === "girar_cero") { GIRO_CERO.mover(ev);
      if (controlesDe().estado("girar_cero").tope && GIRO_CERO.girado > 45 && !gesto.topeDicho) { gesto.topeDicho = true; aviso("La perilla llegó a su tope: hacia ese lado ya no da más. Gírala hacia el otro lado."); } }
    else if (gesto.base) moverLlevarBase(ev);
    else if (gesto.frota) { FROTA.mover(ev); S.mueve("pano.frota", Math.hypot(ev.clientX - (gesto.fx ?? ev.clientX), ev.clientY - (gesto.fy ?? ev.clientY)), 600); gesto.fx = ev.clientX; gesto.fy = ev.clientY; rayo(ev); planoPano.setFromNormalAndCoplanarPoint(ARRIBA, centroPlatillo()); gesto.pf = rc.ray.intersectPlane(planoPano, new THREE.Vector3()); cambio(); }
  });
  const soltar = (ev) => {
    if (!gesto || ev.pointerId !== gesto.id) return;
    const g = gesto; gesto = null; controles.enabled = true; E.agarrado = "nada"; cambio(); MANO.dedo(null);
    clearTimeout(g.tRec); if (E.recargado) { E.recargado = false; tocoAlgo(); }
    GIRO_CERO.soltar(); if (g.control === "girar_cero") controlesDe().soltar("girar_cero");
    if (g.frota) { FROTA.soltar(); if (g.movio) { if (!E.platillo_limpio) aviso("Sigue frotando de ida y vuelta hasta que no quede polvo.", 2600); return; } }
    if (g.eje) { soltarPesa(g.control); if (g.movio) { revisarOrden(g.control); return; } }
    if (g.base) { soltarLlevarBase(g); return; }
    if (Math.hypot(ev.clientX - g.x0, ev.clientY - g.y0) > 6) return;
    if (g.conocer) { const p = parteEn(ev); if (p && E.conocer) ficha(p); return; }
    tocarControl(g);
  };
  el.addEventListener("pointerup", soltar);
  el.addEventListener("pointercancel", (ev) => { MANO.dedo(null); if (gesto && ev.pointerId === gesto.id) { clearTimeout(gesto.tRec); E.recargado = false; FROTA.soltar(); GIRO_CERO.soltar(); if (gesto.eje) soltarPesa(gesto.control); else if (gesto.control === "girar_cero") controlesDe().soltar("girar_cero"); if (gesto.base) { E.lugar = llevaBase.desde; E.cargada = E.lugar ? "guardada" : "en_mesa"; llevaBase = null; } gesto = null; controles.enabled = true; E.agarrado = "nada"; cambio(); } });
}
// recargarse en la mesa: un dedo quieto sobre ella más de 0.7 s (cerca de la balanza) hace brincar el fiel y no lo deja parar
const ARRIBA = new THREE.Vector3(0, 1, 0), PLANO_MESA = new THREE.Plane(ARRIBA, 0), DE_ARRIBA = new THREE.Vector3(0.5, 0.8, 0.1), DE_LADO = new THREE.Vector3(0.9, 0.35, 0.2);
// de dónde llega la muñeca (25 dic, elegido entre seis ángulos vistos): hacia la cámara, la mano se veía como un muñón. La base: la derecha
// desde arriba, sin cruzar la botella; la izquierda y la perilla, por la izquierda. En la perilla la muñeca va y viene: no da vueltas completas
const BASE_DER = new THREE.Vector3(0.3, 0.9, 0.1), BASE_IZQ = new THREE.Vector3(-0.9, 0.2, 0.3), A_LA_PERILLA = new THREE.Vector3(-0.9, 0.3, 0.2);
const paraTomar = (id) => MANO.orientarDesde(camara, id === "botella_1l" ? DE_LADO : DE_ARRIBA);
const manoPerilla = (vueltas) => MANO.orientarDesde(camara, A_LA_PERILLA, 0.5 * Math.sin(vueltas * Math.PI * 2));
function vigilarRecargarse(ev) {
  rayo(ev);
  const p = rc.ray.intersectPlane(PLANO_MESA, new THREE.Vector3()), g = gesto;
  if (!p || Math.abs(p.x) > 0.42 || p.z < -0.1 || p.z > 0.32) return;
  g.tRec = setTimeout(() => {
    if (gesto !== g || Math.hypot(g.x - g.x0, g.y - g.y0) > 6) return;
    g.mesa = p; E.recargado = true; E.golpe += 4; S.suena("base.recarga", { fuerza: 0.5 }); vibrar(25); tocoAlgo();
  }, 700);
}
// ---------------------------------------------------------------- manos holograma (16 dic): acompañan el gesto y lo enseñan en el Guíame
// Una postura por objeto con las poses de la mano: pesas, monedas, vidrio de reloj y crisol se pellizcan desde arriba; la
// perilla se gira; la piedra y la botella se toman a mano llena; el paño y la mesa, con la palma; la base, con las dos manos.
const mundo = (n) => partes[n].getWorldPosition(new THREE.Vector3());
const POSE_MUESTRA = { piedra: "apretar", botella_1l: "apretar" };
const altoDe = (id) => (id === "botella_1l" ? 0.13 : id === "crisol_caliente" ? 0.03 : id === "piedra" ? 0.02 : 0.006);
const ladoBase = (l) => { const c = new THREE.Box3().setFromObject(partes.balanza_base); return new THREE.Vector3(l < 0 ? c.min.x + 0.02 : c.max.x - 0.02, c.min.y + 0.03, c.max.z - 0.01); };
function seguirMano() {
  if (MANO.enDemo()) return;
  const g = gesto;
  let pose = null, punto = null, q = null, int = 0.7;
  if (E.modo !== "normal") { /* en la lectura de cerca no hay mano */ }
  else if (g?.eje && g.movio && g.control !== "mover_10") { pose = "pellizcar"; punto = mundo(PESAS[g.control].nodo).add(new THREE.Vector3(0, 0.012, 0)); q = MANO.orientarDesde(camara, DE_ARRIBA); int = cerca(estado()) ? 1 : 0.6; }
  else if (g?.control === "girar_cero" && E.agarrado === "girar_cero") { pose = "girar"; punto = mundo("balanza_tornillo_cero"); q = manoPerilla(E.cero / G_POR_VUELTA); int = cerca(estado()) ? 1 : 0.6; }
  else if (M?.sostiene()) { const id = M.sostiene(); pose = POSE_MUESTRA[id] || "pellizcar"; punto = objetos[id].position.clone().add(new THREE.Vector3(id === "vidrio_reloj" ? 0.03 : 0, altoDe(id), 0)); q = paraTomar(id); }
  else if (g?.frota && g.pf) { pose = "recorrer"; punto = pano.position.clone().setY(pano.position.y + 0.004); q = MANO.orientar(camara); int = 0.5 + 0.5 * Math.min(1, FROTA.pasadas / PASADAS); }
  else if (g?.base && g.movio) { pose = "apretar"; punto = ladoBase(1); q = MANO.orientarDesde(camara, BASE_DER); }
  else if (E.recargado && g?.mesa) { pose = "recorrer"; punto = g.mesa; q = MANO.orientar(camara); }
  const dos = pose === "apretar" && g?.base;
  if (dos) { MANO_IZQ.mostrar("apretar"); MANO_IZQ.colocar(ladoBase(-1), MANO_IZQ.orientarDesde(camara, BASE_IZQ)); } else if (MANO_IZQ.visible) MANO_IZQ.soltar();
  if (!pose) { if (MANO.visible && !MANO.estado().peligro) MANO.soltar(); return; }
  MANO.mostrar(pose); MANO.intensidad(int); MANO.colocar(punto, q);
}
// la mano hace sola el gesto del paso, una vez (no cambia el estado de la balanza)
function demoLlevar(id, regreso = false) {
  if (!objetos[id]) return null;
  const casa = (regreso ? casaDe(id) : objetos[id].position.clone()).setY(altoDe(id)), plato = centroPlatillo().clone().add(new THREE.Vector3(0, altoDe(id) + 0.01, 0)), de = regreso ? plato : casa, a = regreso ? casa : plato;
  return { pose: POSE_MUESTRA[id] || "pellizcar", ms: 1800, cuadro: (k) => MANO.colocar(de.clone().lerp(a, suave(k)).add(new THREE.Vector3(0, 0.05 * Math.sin(k * Math.PI), 0)), paraTomar(id)) };
}
function demoPesa(c, aCero = false) {
  if (c === "mover_10") return null;               // la mano tapaba la pesa roja y sus números
  const p = PESAS[c], de = mundo(p.nodo).add(new THREE.Vector3(0, 0.012, 0)), eje = new THREE.Vector3(1, 0, 0).transformDirection(partes.balanza_brazo.matrixWorld);
  const d = aCero ? -LARGO * E[p.v] / p.max : LARGO * (p.muesca ? p.paso / p.max : 0.3);
  return { pose: "pellizcar", ms: 1600, cuadro: (k) => MANO.colocar(de.clone().addScaledVector(eje, d * suave(k)), MANO.orientarDesde(camara, DE_ARRIBA)) };
}
const demoPano = () => { const c = centroPlatillo().clone(); return { pose: "recorrer", ms: 1900, cuadro: (k) => MANO.colocar(new THREE.Vector3(c.x + 0.04 * Math.sin(k * Math.PI * PASADAS), c.y + 0.008, c.z), MANO.orientar(camara)) }; };
const demoCero = () => ({ pose: "girar", ms: 1600, cuadro: (k) => MANO.colocar(mundo("balanza_tornillo_cero"), manoPerilla(suave(k))) });
const demoBase = () => ({ pose: "apretar", ms: 1900, cuadro: (k) => MANO.colocar(ladoBase(1).add(new THREE.Vector3(0, 0, -LUGAR * E.lugar * suave(k))), MANO.orientarDesde(camara, BASE_DER)) });
const demoGuardar = () => ({ pose: "apretar", ms: 1900, cuadro: (k) => MANO.colocar(ladoBase(1).add(new THREE.Vector3(0, 0, LUGAR * (1 - E.lugar) * suave(k))), MANO.orientarDesde(camara, BASE_DER)) });
const DEMOS_PASO = {
  guardarla: demoGuardar, cargar: demoBase, mesa: demoBase, limpio: demoPano, limpiar: demoPano, ajustar: demoCero, cero: demoCero,
  ceros: () => demoPesa(pesaQueFalta(), true), guardar: () => demoPesa(pesaQueFalta(), true), pesas: () => demoPesa(pesaQueFalta(), true),
  p500: () => demoPesa("mover_500"), p100: () => demoPesa("mover_100"), p10: () => demoPesa("mover_10"),
  pv: () => demoPesa(pesaQueSigue()), ps: () => demoPesa(pesaQueSigue()), pc: () => demoPesa(pesaQueSigue()),
  poner: () => demoLlevar("piedra"), vidrio: () => demoLlevar("vidrio_reloj"), sal: () => demoLlevar("sal"), crisol: () => demoLlevar("crisol_caliente"),
  quitar: () => demoLlevar(E.muestra !== "ninguna" ? E.muestra : "vidrio_reloj", true),
};
const DEMOS_HECHOS = [];
function demoDelPaso() {
  const clave = guiaActual && E.modo === "normal" ? guiaActual.id : "";
  if (clave === demoVisto || gesto || M?.ocupada() || REC.activo || carga3d) return;   // si el paso cambió con el dedo puesto, la mano lo enseña al soltar
  demoVisto = clave;
  const x = MANO.encendida && enMesa() !== (clave === "cargar" || clave === "mesa") && DEMOS_PASO[clave]?.();
  if (x) { MANO.demo(x); DEMOS_HECHOS.push(clave); }
}
function tocarControl(g) {
  if (g.muestra) { M.tomar(g.muestra); return; }   // el dedo cayó junto a una muestra chica, fuera de lo que Maitl cuenta como suyo
  if (!enMesa()) { if (!carga3d) cargar(g.control === "cargar"); return; }
  if (g.control === "cargar") pistaGuardar();   // M10: un toque ya no la guarda
  else if (g.control === "poner_muestra") { if (E.muestra !== "ninguna" || E.recipiente) aviso("Arrastra lo que está en el platillo de regreso a la mesa.", 3000); else aviso("Frota el platillo con el paño: desliza el dedo de ida y vuelta sobre él.", 3200); }
  else if (g.control === "balanza_brazo") abrirOcular();   // tocar los brazos: se leen de cerca
}

// ---------------------------------------------------------------- controles alternativos (lectura de cerca)
const PERILLAS = [
  { id: "mover_10", nombre: "Pesa de 10 g", aria: "Pesa de 10 gramos: gira para deslizarla", continua: true },
  { id: "girar_cero", nombre: "Cero", aria: "Perilla de ajuste a cero", continua: false },
];
const perillas = {};
function crearConsola() {
  for (const p of PERILLAS) perillas[p.id] = crearPerilla($("consola"), p, {
    activo: () => E.modo === "ocular" && enMesa(),
    empezar: (c) => { E.agarrado = c; clearTimeout(crearConsola.t); crearConsola.t = setTimeout(() => { E.agarrado = "nada"; cambio(); }, 600); },
    mover: (c, u) => (c === "mover_10" ? moverPesa("mover_10", E.jinete_10 + (Math.abs(u) < 1.5 ? Math.sign(u) : u) * 0.05) : moverCero(u * 0.01)),
  });
  document.querySelectorAll(".b-paso button").forEach((b) => b.addEventListener("click", () => pasoPesa(b.parentElement.dataset.control, +b.dataset.d)));
}
function sincronizarPerillas() {
  girarPerilla(perillas.mover_10, E.jinete_10 * 72, `${E.jinete_10.toFixed(1)} g`, `Pesa de 10 gramos en ${E.jinete_10.toFixed(1)}`);
  girarPerilla(perillas.girar_cero, E.cero / 1.5 * 135, E.cero === 0 ? "centrada" : `${E.cero > 0 ? "+" : "−"}${(Math.abs(E.cero) / G_POR_VUELTA).toFixed(1)} vueltas`, `Perilla de cero a ${(E.cero / G_POR_VUELTA).toFixed(1)} vueltas del centro`);
  $("v-500").textContent = String(E.jinete_500); $("v-100").textContent = String(E.jinete_100);
}

// ---------------------------------------------------------------- vistas: normal ↔ lectura de cerca
function abrirOcular() {
  if (E.modo === "ocular") return;
  M?.soltar(); E.modo = "ocular"; limpiarAvisos();
  if (E.conocer) modoConocer(false);
  RES?.quitar();
  $("escena").hidden = true; $("ocular").hidden = false;
  cambio();
}
function cerrarOcular() {
  if (E.modo !== "ocular") return;
  E.modo = "normal"; limpiarAvisos(); cercaSola = false; clearTimeout(tVolver); tVolver = 0;
  $("ocular").hidden = true; $("escena").hidden = false;
  ajustar(); cambio();
}

// ---------------------------------------------------------------- muestras (lista) y lectura real
function abrirCajon(v = true) {
  $("cajon").hidden = !v;
  if (!v) return;
  M?.soltar();
  const boton = (id, nombre, nota, activa, f) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "laminilla"; b.dataset.muestra = id; b.setAttribute("aria-pressed", String(activa));
    const t = document.createElement("strong"); t.textContent = nombre;
    const d = document.createElement("span"); d.className = "laminilla-ve"; d.textContent = nota;
    b.append(t, d);
    b.addEventListener("click", () => { f(); abrirCajon(false); });
    return b;
  };
  const nota = (m) => (m.requiere_recipiente ? "Es polvo: se pesa dentro del vidrio de reloj." : m.caliente ? "Recién calentado: ¿se puede pesar así?" : m.masa_g > 610 ? "Muy pesada: ¿la aguanta esta balanza?" : "Sólido limpio y frío: va directo al platillo.");
  $("cajon-lista").replaceChildren(
    boton("ninguna", "Platillo vacío", "Quita lo que haya en el platillo.", E.muestra === "ninguna" && !E.recipiente, () => { quitarMuestra(); ponerRecipiente(false); }),
    boton("vidrio_reloj", `${RECIPIENTE.nombre}${E.recipiente ? " (puesto)" : ""}`, "Recipiente para polvos: pésalo vacío y luego resta su masa.", E.recipiente, () => ponerRecipiente()),
    ...Object.values(MUESTRAS).map((m) => boton(m.id, m.nombre, nota(m), m.id === E.muestra, () => ponerMuestra(m.id))),
  );
  $("cajon-cerrar").focus();
}
const REAL = { i: 0 };
function abrirFoto(v = true) {
  $("foto-tarjeta").hidden = !v;
  if (!v) return;
  const ls = L.resultado.lecturas_reales, l = ls[REAL.i % ls.length], c = $("foto-lectura");
  const px = nitidez(), ancho = c.getBoundingClientRect().width || 640; c.width = Math.round(ancho * px); c.height = Math.round(c.width * 9 / 16);
  dibujarBrazos(c.getContext("2d"), c.width, c.height, { jinete_500: l.pesas[0], jinete_100: l.pesas[1], jinete_10: l.pesas[2], ang: 0 }, { suma: true, lupa: false, px });
  $("foto-pie").textContent = `${l.pesas[0]} g + ${l.pesas[1]} g + ${l.pesas[2]} g = ${l.lectura_g} g`;
  $("foto-nota").textContent = l.nota ? l.nota.charAt(0).toUpperCase() + l.nota.slice(1) + "." : L.resultado.lectura.como_se_lee;
  $("foto-otra").textContent = `Otra lectura (${(REAL.i % ls.length) + 1}/${ls.length})`;
}

// ---------------------------------------------------------------- UI y ciclo
function sincronizarUI(s) {
  const m = MUESTRAS[E.muestra];
  const que = m ? FORMAS[m.id].corto + (E.recipiente ? " en vidrio de reloj" : "") : E.recipiente ? "Vidrio de reloj" : "Platillo vacío";
  $("estado").textContent = `${que} · ${textoFiel(s)}`;
  $("b-laminilla").textContent = m ? FORMAS[m.id].corto : "Muestra"; $("b-laminilla").setAttribute("aria-label", `Muestra: ${m ? FORMAS[m.id].corto : "ninguna"}`);      // con «Muestra: Pi…» no se leía
  $("o-laminilla-txt").textContent = m ? FORMAS[m.id].corto : "Muestra";
  $("o-suma").setAttribute("aria-pressed", String(E.suma));
  if (perillas.mover_10) sincronizarPerillas();
}
let tAnt = 0, remedir = false, vertical = false;
let tiembla = false, tieneAire = 0;               // el aire del crisol se mueve 6 s después del último cambio y descansa: sin tocarlo, seguía a 600 °C y la balanza no dejaba de dibujar
function cuadro(t) {
  const ms = t - (tAnt || t), dt = Math.min(50, ms); tAnt = t;
  if (remedir) {                                  // medir borra el lienzo: se hace aquí, justo antes de pintar
    remedir = false; sucio = true; ajustar(); CAM?.limites();
    if (vertical !== camara.aspect < 1) { vertical = !vertical; acomodarMuestras(true); }   // al girar el cel cambian las casas
    if (E.modo === "normal" && !orbitado && !viaje) ponerCamara(poseVista(vistaNormal));
  }
  if (reacomodar && E.modo === "normal" && !viaje && !gesto && !M?.sostiene()) { reacomodar = false; if (!orbitado && (vistaNormal === "completa" || vistaNormal === "brazos" && enVertical())) viajar(poseVista(vistaNormal), 350); }
  if (CAM && E.modo === "normal") CAM.revisar(t);
  if (viaje) {
    const k = Math.min(1, (t - viaje.t0) / viaje.dur), e = suave(k);
    camara.position.lerpVectors(viaje.p0, viaje.p1, e);
    const meta = new THREE.Vector3().lerpVectors(viaje.q0, viaje.q1, e);
    controles.target.copy(meta); camara.lookAt(meta);
    if (k >= 1) { viaje = null; quitarInercia(controles); }
    sucio = true;
  } else if (E.modo === "normal" && controles?.update()) sucio = true;
  // la cámara nunca baja de la mesa (mono, 17 dic: en Conocer, con la mira baja y el ángulo máximo, quedó en y = −0.004)
  if (camara.position.y < 0.01) { ponerCamara({ p: camara.position.clone().setY(0.01), t: controles.target }); sucio = true; }
  if (carga3d) {
    const k = Math.min(1, (t - carga3d.t0) / carga3d.dur);
    E.lugar = carga3d.de + (carga3d.a - carga3d.de) * suave(k);
    if (k >= 1) terminarCarga();
    sucio = true;
  }
  if (panoAnim) sucio = true;
  if (L) {
    BRAZO ||= crearMesa(MUESTRAS.crisol_caliente);
    if (E.crisol_enfria && E.crisol_c > 23) { E.crisol_c = BRAZO.enfriar(ms, E.crisol_c); sucio = true; }   // se enfría solo (≈ 29 s hasta poder tocarlo)
    if (fiel(ms, t, estado())) sucio = true;
  }
  if (M?.cuadro(dt / 1000)) sucio = true;
  for (const C of [conMuescas, sueltos]) { C.paso(dt / 1000); if (C.ids.some((id) => C.estado(id).cede !== 0)) sucio = true; }
  if (GUIAME) { seguirMano(); demoDelPaso(); }
  if (MANO.paso(dt / 1000)) sucio = true;
  if (MANO_IZQ.paso(dt / 1000)) sucio = true;
  if (guiaActual?.cadaCuadro) sucio = true;       // «… durante N s»: el kit la evalúa en cada cuadro
  if (GUIAME) vigilarAtoro(t);
  if (TLA?.cuadro(t)) sucio = true;               // cambio de nivel: entra en un cuadro sin dedo
  if (sucio) tieneAire = t + 6000;
  if (!sucio && !(tiembla && t < tieneAire)) return;
  sucio = false;
  const s = estado();
  if (GUIAME) {
    revisarErrores(s);
    GUIAME.evaluar(s);
    guiaActual = GUIAME.G.activa ? guiaDelPaso(s) : null;
    if (guiaActual) PQ.guia(pasosGuia, GUIAME.G.paso);
    acercarPesa(s);
    encuadrarPaso();
    const nota = textoAtoro(s);
    $("paso-nota").textContent = nota; $("o-pista-nota").textContent = nota; $("o-pista-nota").hidden = !nota;
  }
  sincronizarUI(s);
  actualizarModelo(t);
  for (const [c, r] of Object.entries(realces)) { const ver = E.modo === "normal" && guiaActual?.control === c; for (const m of r.mallas) m.visible = ver; }
  SENAL?.apuntar(E.modo === "normal" && guiaActual && !REC.activo ? mallasFlecha(guiaActual) : null);
  const pg = E.modo === "ocular" && guiaActual ? GUIA_LECTURA[guiaActual.control] : null;
  document.querySelectorAll("#ocular .guiada").forEach((el) => el.classList.remove("guiada"));
  if (pg) (pg.startsWith("perilla:") ? perillas[pg.slice(8)] : document.querySelector(pg))?.classList.add("guiada");
  $("o-pista-guia").textContent = guiaActual ? guiaActual.texto : pistaLectura(s);
  if (RES?.actual()) RES.material.uniforms.uGrosor.value = 0.0011 + 0.0006 * (0.5 + 0.5 * Math.sin(t / 260));
  uAtenuar.value = RES?.actual() && E.modo === "normal" ? 1 : 0;
  if (E.modo === "ocular") { try { pintarCampo(); } catch (err) { reportar(err, "pintar la lectura"); } vigia(); }
  else {
    camara.updateMatrixWorld();
    uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse);
    tiembla = TEMBLOR.pintar(escena, camara);     // el aire sobre el crisol se sigue moviendo
    hallar?.(s);
    CAL.cuadro(t);
    vista3d(t);
    SENAL?.colocar();
    RES?.colocar();
    if (RES?.actual()) sucio = true;             // el contorno pulsa
  }
  for (const [c, F] of Object.entries(FINOS)) {   // la lupa sale arriba de la pesa que se arrastra, cerca de una marca
    const si = E.modo === "normal" && !!gesto?.eje && gesto.movio && gesto.control === c;
    const q = si ? aPantalla(partes[PESAS[c].nodo].getWorldPosition(new THREE.Vector3())) : null;
    F.ver(si, q && { x: q.x, y: q.y - 80 });
  }
}
function pistaLectura(s) {
  if (!enMesa()) return "La balanza está guardada: vuelve y tócala de la base para ponerla en la mesa.";
  if (s.carga === 0) return s.lectura === 0 && cerca(s) ? "Lista: platillo vacío, pesas en cero y fiel en la raya. Pon una muestra." : s.lectura > 0 ? "Sin nada en el platillo, regresa las pesas a cero." : "El fiel no marca cero: gira la perilla del cero hasta dejarlo en la raya.";
  if (cerca(s)) return s.en_cero ? "Equilibrio: suma los tres brazos y escribe la masa." : "Ya casi: espera a que el fiel se detenga en la raya.";
  return s.desequilibrio > 0 ? "El fiel está arriba: falta masa. Empieza por la pesa de 500 g." : "El fiel cayó: te pasaste. Regresa la última pesa que moviste.";
}

// ---------------------------------------------------------------- arranque
let iniciado = false;
function iniciar() {
  if (iniciado) return;
  iniciado = true;
  $("b-sonido").hidden = false; $("portada").hidden = true; $("escena").hidden = false;
  $("lienzo").appendChild(renderer.domElement);
  ajustar();
  vertical = innerWidth < innerHeight;
  new ResizeObserver(() => { remedir = true; }).observe($("lienzo"));
  new ResizeObserver(cambio).observe(CAMPO_EL);
  controles = new OrbitControls(camara, renderer.domElement);
  Object.assign(controles, { enableDamping: true, enablePan: false, minDistance: 0.12, maxDistance: 2.2, maxPolarAngle: 1.5, rotateSpeed: 0.8 });
  controles.addEventListener("start", () => { orbitadoAntes = orbitado; orbitado = true; });      // avisa antes de saber si el dedo cayó en una pieza
  SENAL = crearSenal({ contenedor: $("escena"), camara, lienzo: renderer.domElement });
  CAM = crearCamara({ camara, controles, lienzo: renderer.domElement, mallas: () => tocables, volver: () => irA(E.lugar ? "guardada" : "completa"),
    lejos: () => { const p = poseVista(E.lugar || vistaNormal === "guardada" ? "guardada" : "completa"); return p.p.distanceTo(p.t); },   // el tope: la vista a la que regresa «Ver todo» (no la más lejana de todas)
    marco: true, cambio, activo: () => E.modo === "normal" && !viaje && !gesto && !M?.ocupada(), libre: (ev) => !bajoElDedo(ev) && !(E.conocer && parteEn(ev)) });
  irA("completa", true);
  conectarToques(); conectarCampo(); crearConsola();
  const sinModelo = (e) => { $("cargando").textContent = "No se pudo cargar la balanza."; registrarError(e); };
  datosPrevios.then((datos) => {
    L = datos;
    MUESTRAS = Object.fromEntries(L.resultado.muestras.filter((m) => m.masa_g != null && FORMAS[m.id]).map((m) => [m.id, m]));
    RECIPIENTE = L.resultado.recipiente;
    window.__balanza.L = L;
    TLA = crearPintor(new GLTFLoader().setMeshoptDecoder(MeshoptDecoder));
    TLA.eleccion = new URLSearchParams(location.search).get("calidad") === "deluxe" || ajuste("calidad") === "deluxe" ? "deluxe" : CAL.forzada ? (CAL.nivel === "ligera" ? "ligera" : "alta") : "auto";
    renderer.domElement.addEventListener("webglcontextlost", () => TLA.contextoPerdido());
    renderer.domElement.addEventListener("webglcontextrestored", () => { TLA.contextoDevuelto(); cambio(); });
    return TLA.empezar().then(() => {
      prepararModelo();
      crearMuestras();
      prepararKit();
      rearmar();
      $("cargando").hidden = true;
      cambio();
      limitarTexturas(escena, CAL.p.texturas);
      if (MANO.encendida) setTimeout(() => { MANO.cargar(); MANO_IZQ.cargar(); }, 800);   // después del arranque: no pesa en él
      document.dispatchEvent(new Event("balanza-listo"));
      bienvenida({ clave: "balanza-bienvenida-v1", pieza: "una pesa, la perilla del cero o una muestra",
        alCerrar: () => T.misterio({ alInvestigar: () => { elegirPractica("monedas"); abrirGuia(true); } }) });
    });
  }).catch(sinModelo);
  renderer.setAnimationLoop((t) => { try { cuadro(t); } catch (err) { registrarError(err); sucio = true; } });
}
function registrarError(err) { reportar(err, "balanza"); }      // aviso en pantalla, una vez por error (kit/aviso-error.js)

// botones
$("empezar").addEventListener("click", iniciar);
document.querySelectorAll("#vistas button").forEach((b) => b.addEventListener("click", () => irA(b.dataset.vista)));
$("b-ocular").addEventListener("click", abrirOcular);
$("o-volver").addEventListener("click", cerrarOcular);
$("o-limpiar").addEventListener("click", () => { for (const c of Object.keys(PESAS)) moverPesa(c, 0, true); });
$("o-pano").addEventListener("click", () => limpiarPlatillo());
$("practica").addEventListener("change", (ev) => elegirPractica(ev.target.value));
$("a-manos").checked = MANO.encendida;
$("a-manos").addEventListener("change", (ev) => { for (const m of [MANO, MANO_IZQ]) { m.encender(ev.target.checked); if (ev.target.checked) m.cargar(); } cambio(); });
$("a-manos-estilo").value = MANO.estilo;
$("a-manos-estilo").addEventListener("change", (ev) => { MANO.ponerEstilo(ev.target.value); MANO_IZQ.ponerEstilo(ev.target.value); cambio(); });
$("o-suma").addEventListener("click", () => { E.suma = !E.suma; cambio(); });
$("o-laminilla").addEventListener("click", () => abrirCajon());
$("b-laminilla").addEventListener("click", () => abrirCajon());
$("cajon-cerrar").addEventListener("click", () => abrirCajon(false));
$("o-verfoto").addEventListener("click", () => { REAL.i = 0; abrirFoto(); });
$("foto-otra").addEventListener("click", () => { REAL.i++; abrirFoto(); });
$("foto-cerrar").addEventListener("click", () => abrirFoto(false));
$("b-responder").addEventListener("click", () => abrirRespuesta());
$("o-responder").addEventListener("click", () => abrirRespuesta());
$("respuesta-cerrar").addEventListener("click", () => abrirRespuesta(false));
$("respuesta-forma").addEventListener("submit", (e) => { e.preventDefault(); responder($("respuesta-valor").value); });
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
$("b-sonido").addEventListener("click", () => { const on = alternarSonido(); $("b-sonido").dataset.activo = String(on); $("b-sonido").setAttribute("aria-label", on ? "Silenciar" : "Activar sonido"); });
addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!$("respuesta").hidden) abrirRespuesta(false); else if (!$("cajon").hidden) abrirCajon(false); else if (!$("foto-tarjeta").hidden) abrirFoto(false); else if (E.modo === "ocular") cerrarOcular();
});

// solo para capturas y pruebas automáticas
window.__balanza = {
  // blindaje (pruebas): sonda de la vista 3D recién dibujada y si el campo debe verse en este momento
  tla: () => TLA, sonda3d: () => { TLA.dibujar(escena, camara); return vista3d(performance.now(), true).ultima; },
  campoDebe: () => vigia.debe(),
  E, estado, abrirOcular, cerrarOcular, ponerMuestra, quitarMuestra, ponerRecipiente, moverPesa, moverCero, cargar, limpiarPlatillo, responder,
  abrirGuia, abrirCajon, abrirFoto, abrirRespuesta, modoConocer, ficha, abrirRecorrido, irA, irParte, abrirResumen, aviso,
  guia: () => ({ activa: GUIAME?.G.activa, paso: GUIAME?.G.paso, de: pasosGuia.length, id: pasosGuia[GUIAME?.G.paso]?.id || null, control: guiaActual?.control || null }),
  irPaso(k) { GUIAME.G.paso = k; GUIAME.G.marcados = k; cambio(); },
  prueba: () => PRUEBA, reto: () => RETO?.id, ponerReto: (id) => ponerReto(RETOS.findIndex((r) => r.id === id)), sesion: () => JSON.parse(JSON.stringify(sesion.datos())), seleccion: () => RES?.actual()?.nombre || null,
  // un punto de la pantalla, cerca de p, donde el dedo sí agarra lo que se busca (las piezas huecas o tapadas fallan en su centro)
  puntoQue(p, sirve) {
    for (let r = 0; r <= 70; r += 5) for (let a = 0; a < (r ? 12 : 1); a++) {
      const x = Math.round(p.x + r * Math.cos(a * Math.PI / 6)), y = Math.round(p.y + r * Math.sin(a * Math.PI / 6));
      if (document.elementFromPoint(x, y) !== renderer.domElement) continue;
      const h = bajoElDedo({ clientX: x, clientY: y });
      if (h && sirve(h)) return { x, y };
    }
    return p;
  },
  pantallaControl(c) {                            // centro en pantalla de un control (pruebas con toques reales)
    const n = Object.entries(CONTROL_DE_NODO).find(([, v]) => v === c)?.[0];
    if (!n || !partes[n]) return null;
    camara.updateMatrixWorld();
    if (PESAS[c] || c === "girar_cero") return aPantalla(partes[n].getWorldPosition(new THREE.Vector3()));
    const caja = new THREE.Box3().setFromObject(partes[n]), p = caja.getCenter(new THREE.Vector3());
    if (c === "cargar") p.set(p.x + 0.12, caja.min.y + 0.012, caja.max.z - 0.002);   // el frente de la base, lejos del platillo
    if (c === "poner_muestra") p.copy(centroPlatillo()).add(new THREE.Vector3(0.05, 0, 0.03));
    return this.puntoQue(aPantalla(p), (h) => h.nodo && CONTROL_DE_NODO[h.nodo] === c);
  },
  // ¿se ve lo que pide el paso? (pruebas, estándar §3): el punto de la pieza dentro del lienzo, que el dedo la agarre ahí,
  // sin botón encima, y la punta de la flecha sobre su silueta (con 40 px de holgura arriba)
  flecha() { const f = geoCampo?.flecha, r = CAMPO_EL.getBoundingClientRect(); return E.modo === "ocular" && f ? { c: f.c, x: r.left + f.x / geoCampo.dpr, y: r.top + f.y / geoCampo.dpr } : null; },
  aLaVista() {
    const g = guiaActual;
    if (!g || E.modo !== "normal") return null;
    const ms = mallasFlecha(g); if (!ms) return null;
    const muestra = MUESTRA_PASO[g.id] || (g.id === "quitar" ? (E.muestra !== "ninguna" ? E.muestra : "vidrio_reloj") : null);
    const p = muestra ? this.pantallaMuestra(muestra) : this.pantallaControl(g.control);
    if (!p) return null;
    const r = renderer.domElement.getBoundingClientRect(), h = bajoElDedo({ clientX: p.x, clientY: p.y });
    const dentro = p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom;
    const tocable = !!h && (muestra ? h.muestra === muestra : CONTROL_DE_NODO[h.nodo] === g.control);
    const libre = document.elementFromPoint(p.x, p.y) === renderer.domElement;
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    const q = new THREE.Vector3();
    camara.updateMatrixWorld();
    for (const o of ms) o.traverse((m) => {
      const gg = m.geometry; if (!gg?.attributes?.position) return;
      if (!gg.boundingBox) gg.computeBoundingBox();
      const bb = gg.boundingBox; if (bb.isEmpty()) return;
      m.updateWorldMatrix(true, false);
      for (let i = 0; i < 8; i++) {
        q.set(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z).applyMatrix4(m.matrixWorld).project(camara);
        const sx = r.left + (q.x + 1) / 2 * r.width, sy = r.top + (1 - q.y) / 2 * r.height;
        x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy);
      }
    });
    const f = SENAL?.el && !SENAL.el.hidden ? SENAL.el.getBoundingClientRect() : null;
    const punta = f && { x: f.left + f.width / 2, y: f.bottom };
    const flecha = punta ? punta.x >= x0 - 12 && punta.x <= x1 + 12 && punta.y >= y0 - 40 && punta.y <= y1 : null;
    return { id: g.id, c: g.control, dentro, tocable, libre, flecha, punta: punta && [Math.round(punta.x), Math.round(punta.y)], pieza: [x0, y0, x1, y1].map(Math.round), x: Math.round(p.x), y: Math.round(p.y) };
  },
  viajando: () => !!viaje || !!carga3d,
  pantallaMuestra(id) { camara.updateMatrixWorld(); return objetos[id] ? this.puntoQue(aPantalla(objetos[id].position.clone().setY(objetos[id].position.y + (id === "botella_1l" ? 0.1 : 0.004))), (h) => h.muestra === id) : null; },
  pantallaPlatillo() { camara.updateMatrixWorld(); return aPantalla(centroPlatillo()); },
  bajada: () => bajada,
  pantallaLugar() { camara.updateMatrixWorld(); return aPantalla(new THREE.Vector3(0, 0.02, LUGAR)); },   // adonde se guarda
  pantallaMesa() { camara.updateMatrixWorld(); return aPantalla(new THREE.Vector3(0, 0.02, 0)); },   // adonde se lleva la balanza guardada
  // ¿se ve la muestra en el platillo? apoyo (mm sobre la cara del platillo o del vidrio), radio, tamaño y escala; y en
  // pantalla, con rayos por una rejilla de 2 px sobre su caja: `silueta` (px² que ocuparía sola) y `vista` (px² donde
  // es lo primero que encuentra el rayo y no hay botones encima). El vidrio de otro objeto no tapa.
  muestras: () => Object.keys(objetos),
  sal() {                                         // cómo va la sal: hasta dónde llega el grano más lejano (mm), cuántos hay y cuántos quedaron en el platillo
    const de = (g) => g.children.at(-1).children[0], q = de(objetos.sal.userData.base).geometry, d = q.attributes.grano.array; let r = 0;
    for (let i = 0; i < q.instanceCount * 4; i += 4) r = Math.max(r, Math.hypot(d[i], d[i + 2]));
    return { radio: +(r * 1000).toFixed(1), granos: q.instanceCount, resto: resto.visible ? de(resto).geometry.instanceCount : 0 };
  },
  revisarMuestra(id) {
    const g = objetos[id]; if (!g) return null;
    camara.updateMatrixWorld(); escena.updateMatrixWorld(true);
    const ve = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
    const solida = (o) => o.isMesh && !(o.parent?.isMesh && o.geometry === o.parent.geometry) && o.material.visible !== false && ve(o);   // sin contornos ni zonas
    const mallas = []; g.traverse((o) => { if (solida(o)) mallas.push(o); });
    const caja = new THREE.Box3(); for (const m of mallas) caja.expandByObject(m);
    const c = centroPlatillo(), enVidrio = id !== "vidrio_reloj" && E.recipiente;
    const cara = enVidrio ? objetos.vidrio_reloj.position.y : c.y;
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (let k = 0; k < 8; k++) {
      const p = aPantalla(new THREE.Vector3(k & 1 ? caja.max.x : caja.min.x, k & 2 ? caja.max.y : caja.min.y, k & 4 ? caja.max.z : caja.min.z));
      x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y);
    }
    const suya = (o) => { const m = muestraDe(o); return m === id || id === "vidrio_reloj" && E.recipiente && m === E.muestra; };      // lo que se pesa dentro del vidrio no lo «tapa»: para eso es
    const lienzo = renderer.domElement.getBoundingClientRect(), P = 2;
    let silueta = 0, vista = 0, botones = 0, tapa = "";
    for (let y = Math.max(lienzo.top, y0); y <= Math.min(lienzo.bottom - 1, y1); y += P) for (let x = Math.max(lienzo.left, x0); x <= Math.min(lienzo.right - 1, x1); x += P) {
      rayo({ clientX: x, clientY: y });
      if (!rc.intersectObjects(mallas, false).length) continue;
      silueta++;
      const encima = document.elementFromPoint(x, y);
      if (encima !== renderer.domElement) { botones++; tapa ||= encima?.id || String(encima?.className || encima?.tagName); continue; }
      const h = rc.intersectObject(escena, true).find((h) => solida(h.object) && (suya(h.object) || h.object.material.userData.tipo !== "vidrio"));
      if (h && suya(h.object)) vista++;
    }
    const s = g.getWorldScale(new THREE.Vector3());
    return {
      apoyo_mm: +((caja.min.y - cara) * 1000).toFixed(2), centro_y: +c.y.toFixed(5), y: +g.position.y.toFixed(5),
      radio_mm: +(Math.max(c.x - caja.min.x, caja.max.x - c.x, c.z - caja.min.z, caja.max.z - c.z) * 1000).toFixed(1),
      tam_mm: [caja.max.x - caja.min.x, caja.max.y - caja.min.y, caja.max.z - caja.min.z].map((t) => +(t * 1000).toFixed(1)),
      escala: s.toArray().map((t) => +t.toFixed(3)),
      silueta_px2: silueta * P * P, vista_px2: vista * P * P, bajo_botones_px2: botones * P * P, tapa, vistos: +(vista / Math.max(1, silueta)).toFixed(2),
    };
  },
  bajo: (x, y) => bajoElDedo({ clientX: x, clientY: y }),
  // Maitl: los controles como los pide probar-maitl-intencion.mjs, y lo que lleva la mano
  maitl: () => ({ estados: Object.fromEntries(conMuescas.ids.map((id) => [id, controlesDe().estado(id)])), avisos: avisosMaitl.slice(), declarados: TACTO.controles, revisar: [...conMuescas.revisar(), ...sueltos.revisar(), ...M.nucleo.revisar()] }),
  borrarAvisosMaitl: () => { avisosMaitl.length = 0; }, controlEn: (x, y) => CONTROL_DE_NODO[bajoElDedo({ clientX: x, clientY: y })?.nodo] ?? null,
  ejeControl: () => aPantalla(partes.balanza_tornillo_cero.getWorldPosition(new THREE.Vector3())),
  agarre: () => ({ ...M.estado(), en: M.sostiene() && M.pantalla(M.sostiene()) }), soltar: () => M.soltar(),
  listo: () => !!GUIAME, cambio, sonido: sonidoActivo, tlamatini: () => T, cuaderno: () => C,
  cam: () => camara.position.toArray().map((v) => +v.toFixed(5)),
  finos: () => Object.fromEntries(Object.entries(FINOS).map(([c, F]) => [c, { visible: F.visible(), cerca: F.cerca }])),
  cortadas: () => CAM.cortadas({ objetos: [...tocables, ...Object.values(objetos)] }),
  camaraKit: () => CAM, ponerCam(p, t) { camara.position.set(...p); if (t) controles.target.set(...t); controles.update(); orbitado = true; cambio(); },
  objetivo: () => controles.target.toArray(), vista: () => vistaNormal,
  nodoEn: (x, y) => { const h = bajoElDedo({ clientX: x, clientY: y }); return h ? h.nodo || h.muestra : null; },
  pintarCampo, quieto: () => E.fiel_quieto && !carga3d && !viaje,
  // técnica real (16 dic)
  elegirPractica, practica: () => practica, mano: () => MANO.estado(), manoIzq: () => MANO_IZQ.estado(), demos: () => [...DEMOS_HECHOS], pasadas: () => FROTA.pasadas,
  pantallaFiel() { camara.updateMatrixWorld(); return aPantalla(P_FIEL); }, temblor: () => TEMBLOR.hay(), pano: () => pano.visible, brasa: () => !!objetos.crisol_caliente?.userData.base.children[1].visible,
  manoA: (p) => { const q = new THREE.Vector3(...p); const ps = MANO.puntos(2); return ps.length ? +Math.min(...ps.map((v) => v.distanceTo(q))).toFixed(4) : null; },
  pantallaDe: (p) => { camara.updateMatrixWorld(); return aPantalla(new THREE.Vector3(...p)); },
  mundoDe: (n) => (objetos[n] ? objetos[n].position : partes[n].getWorldPosition(new THREE.Vector3())).toArray(),
};
if (CAPTURA && CAPTURA !== "frio") iniciar();            // «frio»: con la portada, como un arranque real
