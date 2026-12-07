// Demo del microscopio (piloto escolar). Modelo: microscopio.glb (laboratorio, aprobado 3 dic), nodos «micro_*» con
// el pivote en su eje (glTF: Y arriba, el frente del aparato hacia +Z, sin giros salvo el revólver).
// Se maneja como el de verdad: cada control tiene una zona de toque invisible (más grande que la pieza); arrastrar
// sobre ella lo gira o lo mueve (con inercia al soltar), y mientras el dedo está en un control la cámara no gira.
// «Mirar por el ocular»: la cámara viaja al ocular, la viñeta se cierra y se abre el campo; abajo (o a la derecha)
// queda un encuadre 3D fijo de los controles para enfocar sin dejar de mirar, con una guía que resalta qué mover.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { MUESTRAS, TEJIDO, muestra, contarVisibles, versionFotos, precargarFoto, ponerPlanos, versionPlanos, cargarDibujo } from "./celulas.js";
import { CampoRapido } from "./campo.js";
import * as TEX from "./texturas.js";
import { materialNPR, contorno, materialRealce, uSolVista, uAtenuar, LED_ON, LED_OFF, materiales, halo } from "./npr.js";

// Qué modelo carga la página (para volver atrás en una línea):
//   "microscopio-detalle.glb" — con detalle (5 dic): copa de hule, tornillos, patas, iris, aro del condensador, logo, cable
//   "microscopio.glb"         — el aprobado del 3 dic
const MODELO = "microscopio-detalle.glb";
// arranque ligero: el modelo empieza a bajar en cuanto carga la página (mientras se lee la portada), no al tocar «Empezar»
const modeloPrevio = fetch(MODELO).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(r.status))));
modeloPrevio.catch(() => {});
import { alternarSonido, sonidoActivo, sonar, luzLED, vibrar } from "./sonido.js";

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
  micro_objetivo_10x: ["Objetivo 10×", "Aumento medio: 10 × 10 = 100× en total.", "Cámbiate a él cuando ya enfocaste con el 4×; afina solo con el micrométrico.", "Volver a usar el macrométrico: pierdes el enfoque que ya tenías."],
  micro_objetivo_40x: ["Objetivo 40×", "Aumento alto: 10 × 40 = 400× en total; se ven los núcleos.", "Enfoca solo con el micrométrico: queda a menos de 1 mm de la laminilla.", "Usar el macrométrico: el objetivo choca y rompe la laminilla."],
  micro_objetivo_100x: ["Objetivo 100×", "Aumento máximo: 10 × 100 = 1000× en total.", "Lleva una gota de aceite de inmersión sobre la laminilla (nivel prepa).", "Usarlo sin aceite: la imagen se ve borrosa y oscura."],
  micro_platina: ["Platina", "Sostiene la laminilla sobre el orificio por donde pasa la luz.", "Súbela o bájala con los tornillos de enfoque.", "Subirla mirando por el ocular: el objetivo puede chocar con la laminilla."],
  micro_pinza: ["Pinza", "Sujeta la laminilla para que no se mueva.", "Ábrela, apoya la laminilla contra la mordaza y suéltala con cuidado.", "Soltarla de golpe: la laminilla se puede romper."],
  micro_laminilla: ["Laminilla", "Vidrio delgado donde va la muestra.", "Ponla con la muestra centrada sobre el orificio de la platina.", "Confundir una burbuja con una célula: la burbuja es redonda, de borde negro grueso y centro claro."],
  micro_carro: ["Carro", "Mueve la laminilla con precisión para recorrer la muestra.", "Usa sus dos perillas: una para cada dirección.", "Olvidar que la imagen se mueve al revés y buscar hacia el otro lado."],
  micro_carro_perilla_x: ["Perilla del carro (X)", "Mueve la laminilla a la izquierda y a la derecha.", "Arrástrala de lado; la imagen se mueve al lado contrario.", "Girarla rápido con aumento alto: la muestra se sale del campo."],
  micro_carro_perilla_y: ["Perilla del carro (Y)", "Mueve la laminilla hacia adelante y hacia atrás.", "Arrástrala de lado; la imagen se mueve al revés.", "Moverla sin mirar: pierdes la zona que estabas viendo."],
  micro_condensador: ["Condensador", "Concentra la luz sobre la muestra.", "Déjalo arriba, casi pegado a la platina.", "Bajarlo mucho: la imagen se ve oscura y sin detalle."],
  micro_diafragma_palanca: ["Diafragma", "Regula cuánta luz pasa y el contraste.", "Mueve la palanca hasta que se vean bien los bordes de las células.", "Dejarlo muy abierto (imagen lavada) o muy cerrado (imagen oscura)."],
  micro_tornillo_macro: ["Tornillo macrométrico", "Enfoque grueso: sube y baja la platina varios milímetros.", "Úsalo con 4× y 10×; sube la platina mirando de lado.", "Usarlo con 40× (el objetivo choca con la laminilla) o forzarlo al llegar al tope."],
  micro_tornillo_micro: ["Tornillo micrométrico", "Enfoque fino: mueve la platina muy poco.", "Gíralo despacio mientras miras por el ocular.", "Buscar el enfoque con él desde muy lejos: tardas muchísimo."],
  micro_cremallera: ["Cremallera y piñón", "Convierten el giro de los tornillos en la subida y bajada de la platina: el piñón (rueda dentada del eje) empuja la cremallera (barra dentada).", "Gira el macro o el micro: el piñón gira y la cremallera sube o baja con la platina.", "Forzar el tornillo al llegar al tope: se barren los dientes y la platina ya no sube pareja."],
  micro_guia_platina: ["Guía de la platina", "Riel en cola de milano del brazo: la platina se desliza por él sin ladearse.", "No se toca: la platina sube y baja por ella al girar los tornillos.", "Forzar la platina con la mano o apretar el tornillo en el tope: la guía se atora o se desajusta."],
  micro_luz_led: ["Fuente de luz LED", "Ilumina la muestra desde abajo.", "Se prende con el interruptor y se regula con la perilla de intensidad.", "Mirar directo a la luz al máximo: deslumbra."],
  micro_interruptor: ["Interruptor", "Prende y apaga la luz.", "Tócalo; empieza siempre con la intensidad baja.", "Prender con la intensidad al máximo: al mirar todo se ve blanco."],
  micro_perilla_luz: ["Perilla de intensidad", "Regula qué tan fuerte es la luz.", "Arrástrala hacia arriba para subirla, poco a poco.", "Dejarla al máximo: la imagen se lava y cansa la vista."],
  micro_brazo: ["Brazo", "Une la base con la cabeza; por aquí se carga.", "Carga con una mano en el brazo y la otra bajo la base.", "Cargarlo de un solo lado: se ladea y se puede caer."],
  micro_base: ["Base", "Sostiene todo el microscopio y guarda la fuente de luz.", "Ponlo sobre una mesa firme, lejos de la orilla.", "Dejarlo en la orilla de la mesa: se puede caer."],
};

// objetivos en el orden del revólver (k × 90° alrededor de su eje). max: lo más que puede subir la platina sin chocar.
const OBJ = [
  { clave: "4x", aum: 4, fov: 4500, max: 0.004, tol: 0.0009 },           // tope de la platina: los objetivos que no se usan
  { clave: "10x", aum: 10, fov: 1800, max: 0.003, tol: 0.00018 },         // libran la laminilla y el carro (§11, nada se traspasa)
  { clave: "40x", aum: 40, fov: 450, max: 0.0006, tol: 0.00004 },
  { clave: "100x", aum: 100, fov: 180, max: 0.0002, tol: 0.00002, aceite: true },
];
const PLATINA_Y = 0.12, PLATINA_MIN = -0.02, MICRO = 0.0003, CARRO_X = 0.025, CARRO_Y = 0.015;

const E = {
  luz: false, intensidad: 0.3, diafragma: 0.5, rev: 0, revVis: 0, revVel: 0, platina: -0.01, micro: 0, carroX: 0, carroY: 0,
  modo: "normal", arrastrandoRev: false, muestra: "cebolla", macroCrudo: -0.01,
  conocer: false,             // «Usar» (tocar mueve las piezas) o «Conocer» (tocar muestra la ficha)
  polvo: true,                // A3: motas de polvo en el ocular (modo Realista) hasta limpiarlo con papel para lentes
  laminilla: true,            // la laminilla está sobre la platina (Guíame la quita al final)
  mancha: false,              // huella del dedo en la lente: imagen con una mancha borrosa hasta limpiarla
};
const INICIAL = { luz: false, intensidad: 0.3, diafragma: 0.5, rev: 0, revVis: 0, revVel: 0, revT: 0, revInicio: 0, platina: -0.01, micro: 0,
  carroX: 0, carroY: 0, arrastrandoRev: false, macroCrudo: -0.01, revClic: true, laminilla: true, mancha: false,
  pinza: 0, pinzaVuelve: false, lam: 0, pendiente: null };   // pinza: 0 cerrada … 1 abierta (en su tope); lam: 0 en la platina … 1 afuera
const objActual = () => ((Math.round(E.rev) % 4) + 4) % 4;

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
const CON_INERCIA = new Set(["macro", "micro", "carroX", "carroY", "diafragma", "intensidad"]);

function arrastrarControl(c, dx, dy, mano = true) {   // dx, dy: px desde el último movimiento; mano = false: inercia
  if (GUIA.activa) GUIA.usado[c] = true;
  if (c === "macro") {                     // 100 px ≈ 4 mm; con 4× y 10× «agarra» el foco al pasar cerca
    const lo = PLATINA_MIN, hi = OBJ[objActual()].max - E.micro, crudo = E.macroCrudo - dy * 0.00004;
    if (mano) empujarTope(crudo > hi ? crudo - hi : crudo < lo ? lo - crudo : 0);
    E.macroCrudo = limitar(crudo, lo, hi);
    const z = AGARRE[objActual()];
    moverPlatina(z && Math.abs(E.macroCrudo + E.micro) < z ? 0 - E.micro : E.macroCrudo);
  }
  else if (c === "micro") moverMicro(E.micro - dy * 0.000002);        // fino: 100 px ≈ 0.2 mm (una vuelta)
  else if (c === "revolver") { E.rev += dx / 110; E.revVis = E.rev; E.revVel = 0; }
  else if (c === "carroX") { E.carroX = limitar(E.carroX + dx * 0.0001, -CARRO_X, CARRO_X); limitarCarro(); }
  else if (c === "carroY") { E.carroY = limitar(E.carroY + dx * 0.0001, -CARRO_Y, CARRO_Y); limitarCarro(); }
  else if (c === "diafragma") E.diafragma = limitar(E.diafragma + dx / 160, 0, 1);
  else if (c === "intensidad") E.intensidad = limitar(E.intensidad - dy / 160, 0, 1);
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
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setClearColor(0x000000, 0);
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
};
// encuadre fijo de los controles mientras se mira por el ocular: lateral derecho y cercano
const LATERAL = { t: [0.043, 0.062, -0.008], d: [1, 0.25, 0.3], caja: [0.155, 0.165] };   // caja: ancho y alto que deben caber (m)
let viaje = null, vistaNormal = "completa", orbitado = false, tInicio = 0;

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
function poseLateral() {
  const t = new THREE.Vector3(...LATERAL.t);
  return { p: t.clone().addScaledVector(new THREE.Vector3(...LATERAL.d).normalize(), distCaja(...LATERAL.caja)), t };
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
  viajar(poseVista(nombre), inmediato ? 0 : 850);
}
function viajar(pose, dur, alTerminar) {
  if (viaje?.alTerminar) { const f = viaje.alTerminar; viaje = null; f(); }   // un viaje nuevo no deja colgado al anterior
  if (!dur) { ponerCamara(pose); viaje = null; alTerminar?.(); return; }
  viaje = { t0: performance.now(), dur, p0: camara.position.clone(), p1: pose.p, q0: (controles?.target || pose.t).clone(), q1: pose.t, alTerminar };
}

// ---------------------------------------------------------------- modelo
const partes = {}, zonas = [], tocables = [], realces = {};
const GROSOR = { micro_base: 0.0011, micro_brazo: 0.0011, micro_platina: 0.001, micro_tubo: 0.0009, micro_tornillo_macro: 0.0009 };
const brillo = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo(), color: 0xfff1c0, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
brillo.scale.set(0.07, 0.07, 1);

const ALIAS = { micro_pinon: "micro_cremallera" };   // el piñón comparte ficha con la cremallera
function parteDe(o) {
  while (o) { const n = ALIAS[o.name] || o.name; if (FICHAS[n]) return n; o = o.parent; }
  return null;
}

function prepararModelo(raiz) {
  raiz.traverse((o) => { if (FICHAS[o.name] || ALIAS[o.name]) partes[o.name] = o; });
  const mallas = [];
  raiz.traverse((o) => { if (o.isMesh) mallas.push(o); });
  const nodoControl = Object.fromEntries(Object.entries(CONTROLES).map(([c, d]) => [d.nodo, c]));
  for (const c of Object.keys(CONTROLES)) realces[c] = { material: materialRealce(), mallas: [] };
  for (const o of mallas) {
    const nombre = parteDe(o);
    o.material = materialNPR(o.material);
    tocables.push(o);
    const tipo = o.material.userData.tipo;
    if (nombre && nombre !== "micro_laminilla" && (tipo === "toon" || tipo === "metal" || tipo === "coral")) {
      contorno(o, GROSOR[nombre] || 0.0008);
      const c = nodoControl[nombre];                 // realce coral (guía), oculto hasta que se pida
      if (c) { const r = contorno(o, 0.0018, realces[c].material); r.visible = false; r.renderOrder = 2; realces[c].mallas.push(r); }
    }
  }
  const invisible = new THREE.MeshBasicMaterial({ visible: false });
  for (const [control, c] of Object.entries(CONTROLES)) {
    for (const [x, y, z, r, h] of c.zonas) {
      const z_ = new THREE.Mesh(h ? new THREE.CylinderGeometry(r, r, h, 16) : new THREE.SphereGeometry(r, 12, 8), invisible);
      z_.position.set(x, y, z);
      z_.userData.control = control;
      partes[c.nodo].add(z_);
      zonas.push(z_);
    }
  }
  partes.revolver0 = partes.micro_revolver.quaternion.clone();
  partes.micro_luz_led.add(brillo);
  brillo.position.set(0, 0.006, 0);
  actualizarModelo();
}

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
  partes.micro_platina.position.y = PLATINA_Y + Math.min(E.platina + E.micro, topeGiro());
  partes.micro_tornillo_macro.rotation.x = (E.platina / 0.01) * Math.PI * 2;      // 10 mm por vuelta
  partes.micro_tornillo_micro.rotation.x = (E.micro / 0.0002) * Math.PI * 2;      // 0.2 mm por vuelta
  if (partes.micro_pinon) partes.micro_pinon.rotation.x = ((E.platina + E.micro) / 0.01) * Math.PI * 2;   // piñón: 10 mm de cremallera por vuelta
  partes.micro_revolver.quaternion.copy(partes.revolver0).multiply(qTmp.setFromAxisAngle(EJE_Y, -E.revVis * Math.PI / 2));
  partes.micro_carro.position.set(E.carroX, 0, -E.carroY);
  const lm = partes.micro_laminilla, pz = partes.micro_pinza;
  lm.userData.p0 ||= lm.position.clone(); pz.userData.q0 ||= pz.quaternion.clone();
  lm.position.z = lm.userData.p0.z + E.lam * LAM_Z;                               // afuera: en la orilla del frente de la platina
  pz.quaternion.copy(pz.userData.q0).multiply(qTmp.setFromAxisAngle(EJE_Y, E.pinza * PINZA_ANG));
  partes.micro_carro_perilla_x.rotation.y = (E.carroX / 0.004) * Math.PI * 2;
  partes.micro_carro_perilla_y.rotation.y = (E.carroY / 0.004) * Math.PI * 2;
  partes.micro_diafragma_palanca.rotation.y = (E.diafragma - 0.5) * 1.1;
  partes.micro_perilla_luz.rotation.x = -E.intensidad * Math.PI * 1.6;
  partes.micro_interruptor.rotation.y = E.luz ? -0.28 : 0;
  if (materiales.led) materiales.led.color.copy(LED_OFF).lerp(LED_ON, E.luz ? 0.35 + 0.65 * E.intensidad : 0);
  brillo.visible = E.luz;
  brillo.material.opacity = 0.25 + 0.75 * E.intensidad;
  brillo.scale.setScalar(0.045 + 0.04 * E.intensidad);
}

// ---------------------------------------------------------------- reglas
// §12: un solo mensaje a la vez en cada vista. La guía manda: con la guía activa el aviso va dentro de su caja, debajo
// del paso; en el ocular, debajo de la indicación. Duran ~4 s y se van solos (× por si acaso); al cambiar de vista se limpian.
let temporizadorAviso;
const AVISO_MS = 4000;
function aviso(t, ms = AVISO_MS) {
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
// forzar el tornillo en el tope (Resumen): lo que la mano sigue girando más allá del tope se acumula (macroCrudo ya llega
// recortado, así que se mide antes de recortarlo); pasado ~0.8 mm de giro de más cuenta un error, uno cada 2.5 s como mucho.
// La inercia no cuenta (al soltar, el tornillo no se fuerza solo).
let ultimoForzar = 0, empuje = 0;
function empujarTope(exceso) {
  if (exceso <= 0) { empuje = 0; return; }
  empuje += exceso;
  if (empuje > 0.0008 && performance.now() - ultimoForzar > 2500) { ultimoForzar = performance.now(); empuje = 0; sesion.error("tope"); }
}
function moverPlatina(y) {
  const max = OBJ[objActual()].max - E.micro, antes = E.platina;
  E.platina = limitar(y, PLATINA_MIN, max);
  const tope = y >= max - 1e-9 ? max : y <= PLATINA_MIN + 1e-9 ? PLATINA_MIN : null;
  if (tope !== null && Math.abs(antes - tope) > 1e-9) {           // llega al tope del tornillo
    vibrar(10);
    if (tope === max && objActual() >= 2) {                        // con 40× el objetivo toca la laminilla
      if (RETO.activo) RETO.roto = true;
      window.__sesion?.error("choque");
      aviso(`¡Alto! Con el ${OBJ[objActual()].aum}× usa solo el micrométrico: el objetivo tocó la laminilla.`);
      if (performance.now() - ultimoCrujido > 1200) { ultimoCrujido = performance.now(); sonar.crujido(); }
    }
  }
  cambio();
}
function moverMicro(m) {
  const lo = -MICRO, hi = Math.min(MICRO, OBJ[objActual()].max - E.platina), antes = E.micro;
  E.micro = limitar(m, lo, hi);
  const tope = m >= hi - 1e-12 ? hi : m <= lo + 1e-12 ? lo : null;
  if (tope !== null && Math.abs(antes - tope) > 1e-12) vibrar(10);
  cambio();
}
function clicRevolver() { E.revClic = true; sonar.revolver(); vibrar(10); }
function encajarRevolver() {        // al soltar: encaja en el objetivo más cercano (el resorte da un rebotito)
  E.rev = Math.round(E.rev);
  E.revClic = false;                 // el clic suena cuando el objetivo llega a su lugar
  if (!animandoRev()) clicRevolver();
  const o = OBJ[objActual()];
  if (E.platina + E.micro > o.max) {
    E.platina = o.max - E.micro;
    aviso(`¡Cuidado! Con el ${o.aum}× la platina tuvo que bajar para no chocar.`);
  }
  if (o.aceite) aviso("El 100× necesita aceite de inmersión (nivel prepa).");
  cambio();
}
function animandoRev() { return Math.abs(E.revVis - E.rev) > 1e-3 || Math.abs(E.revVel) > 1e-3; }
function terminarGiro() { if (E.revClic === false) clicRevolver(); E.revVis = E.rev; E.revVel = 0; E.revT = 0; E.revInicio = 0; cambio(); }
function siguienteObjetivo() {      // tocar el revólver o el botón: 4× → 10× → 40× → (pasa por el 100×) → 4×
  if (animandoRev() || E.arrastrandoRev) return;     // no se enciman dos giros
  E.rev += objActual() === 2 ? 2 : 1;
  encajarRevolver();
}
function luz(v = !E.luz) { if (v !== E.luz) sonar.interruptor(); E.luz = v; luzLED(v); cambio(); }

// ---------------------------------------------------------------- UI
function ficha(nombre) {
  if (E.modo !== "normal") return;
  const f = FICHAS[nombre];
  if (!f) return;
  $("ficha-titulo").textContent = f[0];
  $("ficha-sirve").textContent = f[1];
  $("ficha-uso").textContent = f[2];
  $("ficha-error").textContent = f[3];
  $("ficha").hidden = false;
  $("pista").hidden = true;
  seleccionar(nombre);
}
function modoConocer(v = !E.conocer) {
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
const matSel = materialRealce();
const matSelVidrio = new THREE.LineBasicMaterial({ color: matSel.uniforms.uColor.value });
let seleccion = null;
function seleccionar(nombre) {
  if (seleccion?.nombre === nombre) return;
  quitarSeleccion();
  const raiz = partes[nombre];
  if (!raiz) return;
  const base = [];
  raiz.traverse((o) => { if (o.isMesh && o.material.userData?.tipo && parteDe(o) === nombre) base.push(o); });   // sin las piezas hijas
  const extras = [], propios = new Map();
  for (const o of base) {
    if (o.material.userData.tipo === "vidrio") {      // vidrio: el casco se vería como fantasma a través; solo sus aristas
      const l = new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 30), matSelVidrio);
      l.renderOrder = 3; o.add(l); extras.push(l);
    } else { const c = contorno(o, 0.0015, matSel); c.renderOrder = 3; extras.push(c); }
    if (o.material.isShaderMaterial) {               // copia del material sin atenuar (los materiales se comparten entre piezas)
      if (!propios.has(o.material)) {
        const m = o.material.clone();
        m.uniforms.uSol = uSolVista;
        m.uniforms.uAtenuar = { value: 0 };
        propios.set(o.material, m);
      }
      o.userData.materialOriginal = o.material;
      o.material = propios.get(o.material);
    }
  }
  seleccion = { nombre, base, extras };
  $("etiqueta").textContent = FICHAS[nombre][0];
  cambio();
}
function quitarSeleccion() {
  if (!seleccion) return;
  for (const o of seleccion.extras) { o.parent?.remove(o); if (o.isLineSegments) o.geometry.dispose(); }
  for (const o of seleccion.base) if (o.userData.materialOriginal) { o.material.dispose(); o.material = o.userData.materialOriginal; delete o.userData.materialOriginal; }
  seleccion = null;
  $("etiqueta").hidden = true;
  $("etiqueta-linea").toggleAttribute("hidden", true);   // es <svg>: .hidden no existe en SVGElement
}
function rectPantalla(caja, r) {          // proyección de las 8 esquinas de la caja (px del lienzo)
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i < 8; i++) {
    const v = new THREE.Vector3(i & 1 ? caja.max.x : caja.min.x, i & 2 ? caja.max.y : caja.min.y, i & 4 ? caja.max.z : caja.min.z).project(camara);
    const x = (v.x + 1) / 2 * r.width, y = (1 - v.y) / 2 * r.height;
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  return { x0, y0, x1, y1 };
}
function cajaSeleccion() {
  const caja = new THREE.Box3();
  for (const o of seleccion.base) caja.expandByObject(o);
  return caja;
}
// zona libre de la pantalla para la pieza (debajo de la barra de acercamientos y arriba de la ficha), en px del lienzo
function zonaLibre() {
  const r = renderer.domElement.getBoundingClientRect();
  let arriba = 0;
  for (const el of [$("vistas"), document.querySelector(".barra"), $("mini"), $("b-sonido")]) {
    const b = el.getBoundingClientRect();
    if (b.height && b.left < r.right - 1 && b.bottom < r.top + r.height * 0.6) arriba = Math.max(arriba, b.bottom - r.top + 8);
  }
  const zc = document.querySelector(".zona-conocer").getBoundingClientRect();
  const abajo = zc.left > r.left + r.width / 2 || zc.height === 0 ? r.height : Math.min(r.height, zc.top - r.top - 8);   // horizontal: la ficha va al lado
  return { r, arriba: arriba > r.height * 0.6 ? 0 : arriba, abajo: Math.max(abajo, arriba + 60) };
}
const LADO = { nombre: null, t: 0, i: 0, f: 0.4 };
function colocarEtiqueta() {
  const et = $("etiqueta"), ln = $("etiqueta-linea");
  if (!seleccion || E.modo !== "normal") { et.hidden = true; ln.toggleAttribute("hidden", true); return; }
  const caja = cajaSeleccion(), c = caja.getCenter(new THREE.Vector3()).project(camara);
  const { r, arriba, abajo } = zonaLibre(), e = $("escena").getBoundingClientRect();
  const px = (c.x + 1) / 2 * r.width, py = (1 - c.y) / 2 * r.height;
  if (c.z > 1 || px < 0 || px > r.width || py < 0 || py > r.height) { et.hidden = true; ln.toggleAttribute("hidden", true); return; }
  et.hidden = false; ln.toggleAttribute("hidden", false);
  const w = et.offsetWidth, h = et.offsetHeight, m = 8, sep = 26;
  const pr = rectPantalla(caja, r);                                         // rectángulo de la pieza en pantalla
  // lugares candidatos fuera de la pieza. Gana el que cabe y no cae encima de otra pieza (rayo desde la cámara):
  // primero derecha o izquierda; si no, arriba o abajo, donde haya más aire. Se decide cada 250 ms (sin brincos).
  // El punto de la línea va dentro de la pieza, corrido hacia la etiqueta (en piezas grandes el centro puede quedar tapado).
  const hacia = (a, b) => a + LADO.f * (b - a);
  const opciones = [
    { lx: pr.x1 + sep + w / 2, ly: py, aire: r.width - m - (pr.x1 + sep + w), dx: hacia(px, pr.x1), dy: py },
    { lx: pr.x0 - sep - w / 2, ly: py, aire: pr.x0 - sep - w - m, dx: hacia(px, pr.x0), dy: py },
    { lx: px, ly: pr.y0 - sep - h / 2, aire: pr.y0 - sep - h - arriba, dx: px, dy: hacia(py, pr.y0) },
    { lx: px, ly: pr.y1 + sep + h / 2, aire: abajo - (pr.y1 + sep + h), dx: px, dy: hacia(py, pr.y1) },
  ];
  const pos = (q) => [limitar(q.lx, w / 2 + m, r.width - w / 2 - m), limitar(q.ly, arriba + h / 2, Math.max(arriba + h / 2, abajo - h / 2))];
  const ahora = performance.now();
  if (LADO.nombre !== seleccion.nombre || ahora - LADO.t > 250) {
    const libre = (q) => { const [x, y] = pos(q); return [-0.4, 0, 0.4].every((k) => !parteEn({ clientX: r.left + x + k * w, clientY: r.top + y })); };
    const mas = (a, b) => (b.aire > a.aire ? b : a);
    const cabe = opciones.map((q, i) => ({ q, i })).filter((c) => c.q.aire >= 0);
    const buenos = cabe.filter((c) => libre(c.q));
    const elegir = (lista) => lista.find((c) => c.i < 2) || (lista.length ? lista.reduce((a, b) => (mas(a.q, b.q) === b.q ? b : a)) : null);
    const g = elegir(buenos) || elegir(cabe);
    LADO.i = g ? g.i : opciones.indexOf(mas(mas(opciones[0], opciones[1]), mas(opciones[2], opciones[3])));
    // el punto de la línea: el primero (del centro hacia la orilla del lado de la etiqueta) que cae sobre la pieza misma
    const ob = opciones[LADO.i], bx = LADO.i === 0 ? pr.x1 : LADO.i === 1 ? pr.x0 : px, by = LADO.i < 2 ? py : LADO.i === 2 ? pr.y0 : pr.y1;
    LADO.f = [0.4, 0.6, 0.2, 0, 0.8].find((f) => parteEn({ clientX: r.left + px + f * (bx - px), clientY: r.top + py + f * (by - py) }) === seleccion.nombre) ?? 0.4;
    LADO.nombre = seleccion.nombre; LADO.t = ahora;
    opciones[LADO.i] = { ...ob, dx: px + LADO.f * (bx - px), dy: py + LADO.f * (by - py) };
  }
  const o = opciones[LADO.i];
  const [lx, ly] = pos(o);
  et.dataset.lado = String(opciones.indexOf(o));
  const ox = r.left - e.left, oy = r.top - e.top;
  et.style.left = `${ox + lx}px`; et.style.top = `${oy + ly}px`;
  const l = ln.querySelector("line"), p = ln.querySelector("circle");
  l.setAttribute("x1", lx); l.setAttribute("y1", ly); l.setAttribute("x2", o.dx); l.setAttribute("y2", o.dy);
  p.setAttribute("cx", o.dx); p.setAttribute("cy", o.dy);
}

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
function sincronizarUI() {
  const o = OBJ[objActual()];
  $("estado").textContent = `Objetivo ${o.aum}× · ${E.luz ? "luz prendida" : "luz apagada"}`;
  for (const id of ["b-luz", "o-luz"]) {
    $(id).textContent = E.luz ? "Apagar luz" : "Prender luz";
    $(id).setAttribute("aria-pressed", String(E.luz));
  }
  $("ocular-info").textContent = `Objetivo ${o.aum}× · aumento total ${o.aum * 10}×`;
  $("o-aumento-txt").textContent = `${o.aum}×`;
  $("o-aumento").setAttribute("aria-label", `Objetivo ${o.aum}× (aumento total ${o.aum * 10}×): toca para girar el revólver`);
  $("b-laminilla").textContent = E.laminilla ? `Laminilla: ${MUESTRAS[E.muestra].corto}` : "Sin laminilla";
  $("o-laminilla-txt").textContent = E.laminilla ? MUESTRAS[E.muestra].corto : "Ninguna";
  $("o-lam-mano").textContent = E.laminilla ? "Quitar la laminilla" : "Poner la laminilla";
  for (const id of ["b-laminilla", "o-laminilla"]) $(id).setAttribute("aria-label", `Cambiar laminilla (ahora: ${MUESTRAS[E.muestra].nombre})`);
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
function limitarCarro() {
  const m = muestra(E.muestra), cg = Math.cos(m.giro), sg = Math.sin(m.giro);
  const wx = -E.carroX * 1e6, wy = -E.carroY * 1e6;                 // punto de la muestra (girada) bajo el centro
  let qx = wx * cg + wy * sg, qy = -wx * sg + wy * cg;               // en el marco de la muestra
  const L = m.limite || { rx: TEJIDO.rx * 0.7, ry: TEJIDO.ry * 0.7 };   // muestras con foto: hasta la orilla de la foto
  const k = Math.hypot(qx / L.rx, qy / L.ry);
  if (k > 1) {
    qx /= k; qy /= k;
    E.carroX = -(qx * cg - qy * sg) * 1e-6;
    E.carroY = -(qx * sg + qy * cg) * 1e-6;
  }
}
function centrarMuestra() {                // al centro del tejido (en la mejilla: la célula más cercana al centro)
  const m = muestra(E.muestra);
  let x = 0, y = 0;
  if (m.id === "mejilla") {
    const c = m.celulas.reduce((a, b) => (Math.hypot(b.wx, b.wy) < Math.hypot(a.wx, a.wy) ? b : a));
    x = c.wx; y = c.wy;
  }
  E.carroX = x ? -x * 1e-6 : 0;            // sin «−0»
  E.carroY = y ? -y * 1e-6 : 0;
  inercia = null;
  cambio();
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
  }).catch(() => { delete LAMS[id]; return null; }));
}
function ponerMuestra(id) {
  if (!MUESTRAS[id]) return;
  cargarLaminilla(id);
  if (E.arrastrandoRev) { E.arrastrandoRev = false; encajarRevolver(); }
  if (animandoRev()) terminarGiro();
  E.muestra = id;
  E.laminilla = true; E.lam = 0; E.pinza = 0; E.pinzaVuelve = false; E.pendiente = null;
  sonar.vidrio();                    // la laminilla se apoya en la platina
  muestra(id);
  centrarMuestra();
  document.querySelectorAll("#cajon [data-muestra]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.muestra === id)));
  ponerEstilo(ESTILO.v);                     // el botón dice «Foto» en las laminillas que solo tienen foto
  cambio();
}
function abrirCajon(v = true) {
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
    b.querySelectorAll("dd").forEach((dd, k) => (dd.textContent = m.ve[k]));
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
    if (m.fichaFotos) {                       // fase 2: crédito completo de sus fotos reales (llega con fotos/creditos.json)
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

function estadoOptico() {
  const o = OBJ[objActual()];
  const desalineado = E.arrastrandoRev ? Math.min(1, Math.abs(E.revVis - Math.round(E.revVis)) * 7) : 0;
  const foco = E.platina + E.micro;                    // distancia con signo al plano de foco (parfocales: 0)
  const d = Math.abs(foco);
  const b = E.luz ? (0.25 + 1.3 * E.intensidad) * (0.35 + 0.9 * E.diafragma) : 0;
  const c = 0.6 + 0.9 * (1 - E.diafragma);
  const dof = 0.55 + 0.9 * E.diafragma;                // A2: cerrar el diafragma da más profundidad de foco (a la mitad: 1)
  const blur = Math.min(d / o.tol * dof, 30) + (o.aceite ? 5 : 0);
  return { o, desalineado, foco, d, b, c, blur, dof };
}

// guía: qué control conviene mover y hacia dónde (sentido: +1 arriba/derecha, −1 abajo/izquierda)
function guia(celulasVistas = 1) {
  const s = estadoOptico();
  if (CAMBIO.id) return { control: null, texto: `Cambiando la laminilla: ${MUESTRAS[CAMBIO.id].nombre.toLowerCase()}…` };
  if (!E.laminilla && E.modo === "ocular") return { control: null, texto: "No hay laminilla en la platina." };   // con su botón «Poner laminilla»
  if (!E.laminilla) return E.pinza < 0.5
    ? { control: "pinza", sentido: 1, texto: "No hay laminilla en la platina: abre la pinza del carro arrastrándola hasta su tope." }
    : { control: "laminilla", sentido: -1, texto: "Ahora desliza la laminilla por una orilla hasta el centro de la platina." };
  if (E.pendiente && E.pendiente !== E.muestra) return E.pinza < 0.5     // se eligió otra en el cajón: primero sacar esta
    ? { control: "pinza", sentido: 1, texto: "Cambia la laminilla: abre la pinza arrastrándola hasta su tope." }
    : { control: "laminilla", sentido: 1, texto: "Ahora saca la laminilla tomándola por una orilla." };
  if (!E.luz) return { control: "interruptor", sentido: 0, texto: "Está oscuro: toca el interruptor para prender la luz." };
  if (s.desalineado > 0.3) return { control: null, texto: "El revólver no está en posición: gíralo hasta que encaje." };
  if (s.b < 0.3) return { control: "intensidad", sentido: 1, texto: "Muy oscuro: sube la intensidad de la luz." };
  if (s.b > 1.55) return { control: "diafragma", sentido: -1, texto: "Demasiada luz, todo blanco: cierra un poco el diafragma." };
  if (s.o.aceite) return { control: null, texto: "El 100× necesita aceite de inmersión (nivel prepa)." };
  if (s.d > s.o.tol * 8 && objActual() < 2) {
    return { control: "macro", sentido: s.foco < 0 ? 1 : -1, texto: s.foco < 0 ? "Borroso: gira el macrométrico para subir la platina." : "Borroso: gira el macrométrico para bajar la platina." };
  }
  if (s.blur > 0.6) return { control: "micro", sentido: s.foco < 0 ? 1 : -1, texto: "Casi: afina despacio con el micrométrico." };
  if (E.mancha) return { control: null, texto: "Hay una mancha borrosa: es grasa del dedo en la lente. Límpiala con papel para lentes." };
  if (celulasVistas === 0) return { control: null, texto: "Solo se ve vidrio: arrastra la imagen para mover la laminilla." };
  if (E.diafragma > 0.85) return { control: "diafragma", sentido: -1, texto: "Se ve lavado: cierra un poco el diafragma para ver los bordes." };
  const m = MUESTRAS[E.muestra];
  return { control: null, texto: `¡Enfocado! ${m.nombre}: ${m.ve[Math.min(objActual(), 2)]}` };
}

// «Guíame»: 6 pasos; cada uno se marca solo al cumplirse y la guía coral apunta a su control
const PASOS = [
  { titulo: "Prende la luz", texto: "Prende la luz con el interruptor (con la intensidad baja).", control: "interruptor", sentido: () => 0, hecho: () => E.luz },
  { titulo: "Objetivo 4×", texto: "Gira el revólver hasta que encaje el objetivo 4× (el más corto).", control: "revolver", sentido: () => 1,
    hecho: (s) => objActual() === 0 && s.desalineado < 0.05 },
  { titulo: "Sube la platina", texto: "Sube la platina con el tornillo grande mirando de lado, hasta que el objetivo quede cerca de la laminilla; luego mira por el ocular.",
    control: "macro", sentido: (s) => (s.foco < 0 ? 1 : -1), hecho: (s) => objActual() === 0 && s.d < OBJ[0].tol * 8 },
  { titulo: "Enfoca", texto: "Mirando por el ocular, gira despacio el tornillo chico (micrométrico) hasta que las células se vean nítidas.",
    control: "micro", sentido: (s) => (s.foco < 0 ? 1 : -1), hecho: (s) => GUIA.usado.micro && s.blur < 0.6 },
  { titulo: "Diafragma", texto: "Mueve la palanca del diafragma hasta que se vean bien los bordes de las células.", control: "diafragma",
    sentido: () => (E.diafragma > 0.5 ? -1 : 1), hecho: (s) => GUIA.usado.diafragma && s.b > 0.45 && s.b < 1.45 && E.diafragma > 0.2 && E.diafragma < 0.8 },
  { titulo: "Objetivo 10×", texto: "Cambia al objetivo 10× con el revólver; afina solo con el micrométrico.", control: "revolver", sentido: () => 1,
    hecho: (s) => objActual() === 1 && s.desalineado < 0.05 },
  // cuidar el microscopio al terminar (§4)
  { titulo: "Baja la platina", corto: "Bajar", texto: "Terminaste de observar: baja la platina con el macrométrico, hasta abajo.", control: "macro", sentido: () => -1,
    hecho: () => E.platina <= -0.008 },
  { titulo: "Regresa a 4×", corto: "4×", texto: "Gira el revólver hasta el 4× (el más corto): así el siguiente empieza bien y nada choca.", control: "revolver",
    sentido: () => 1, hecho: (s) => objActual() === 0 && s.desalineado < 0.05 },
  { titulo: "Quita la laminilla", corto: "Quitar", texto: "Abre la pinza hasta su tope y saca la laminilla tomándola por una orilla.",
    control: () => (E.pinza < 0.5 && E.laminilla ? "pinza" : "laminilla"), sentido: () => 1, hecho: () => !E.laminilla },
  { titulo: "Limpia el ocular", corto: "Limpiar", texto: "Limpia la lente del ocular con papel para lentes (nunca con el dedo ni con la ropa).", control: null,
    acciones: [["Papel para lentes", () => limpiarOcular()], ["Con el dedo", () => tocarLente()]], hecho: () => !E.polvo && !E.mancha },
  { titulo: "Baja la luz", corto: "Luz baja", texto: "Baja la intensidad de la luz hasta el mínimo antes de apagar.", control: "intensidad", sentido: () => -1,
    hecho: () => E.intensidad <= 0.12 },
  { titulo: "Apaga", corto: "Apagar", texto: "Apaga el microscopio con el interruptor.", control: "interruptor", sentido: () => 0, hecho: () => !E.luz },
];
// cuidar: quitar la laminilla, limpiar la lente (papel para lentes) o el error de tocarla con el dedo
function quitarLaminilla() {         // Controles alternativos: lo mismo que con la mano
  if (!E.laminilla && E.lam === 1) return;
  E.laminilla = false; E.lam = 1; E.pinza = 0; E.pinzaVuelve = false;
  laminillaAfuera();
  sonar.vidrio(); vibrar(10); cambio();
}
function ponerLaminilla() {
  if (E.laminilla) return;
  E.lam = 0; E.pinza = 0; E.pinzaVuelve = false;
  laminillaPuesta();
  cambio();
}
function laminillaAfuera() {          // la laminilla quedó afuera: si se eligió otra en el cajón, ahora se toma esa
  if (E.pendiente && E.pendiente !== E.muestra) { E.muestra = E.pendiente; muestra(E.muestra); marcarCajon(); ponerEstilo(ESTILO.v); }
  E.pendiente = null;
}
function laminillaPuesta() {          // la laminilla llegó al centro de la platina
  E.laminilla = true; E.lam = 0;
  sonar.vidrio(); vibrar(10);
  centrarMuestra();
  if (VOLVER.ocular && !CAMBIO.id) {    // se salió del ocular solo para cambiarla: al terminar, regresa solo
    VOLVER.ocular = false;
    setTimeout(() => { if (E.modo === "normal" && E.laminilla) abrirOcular(); }, 450);
  }
}
// §12: desde el ocular, el cambio de laminilla es una animación corta en el 3D de abajo (la pinza se abre, sale una
// laminilla, entra la otra, la pinza cierra con clic) y el campo cambia; te quedas en el ocular, mismo aumento, muestra
// centrada. El cambio a mano queda para Guíame/Cuidar y para la vista normal.
const CAMBIO = { id: null, t0: 0, fase: 0, habia: true, siguiente: null };
const T_CAMBIO = [300, 700, 1150, 1450];   // ms: pinza abierta · laminilla afuera · la nueva puesta · pinza cerrada
const VOLVER = { ocular: false };
function cambiarDesdeOcular(id) {
  if (CAMBIO.id) {                       // a media animación: si aún no entra la nueva, se cambia cuál entra; si no, sigue otra
    if (CAMBIO.fase < 2) CAMBIO.id = id; else CAMBIO.siguiente = id;
    return;
  }
  Object.assign(CAMBIO, { id, t0: performance.now(), fase: 0, habia: E.laminilla || E.lam < 1, siguiente: null });
  E.pinzaVuelve = false; E.pendiente = null;
  cambio();
}
function animarCambio(t) {
  const c = CAMBIO, k = t - c.t0, [a, b, d, e] = T_CAMBIO;
  const tramo = (x0, x1) => { const x = Math.min(1, Math.max(0, (k - x0) / (x1 - x0))); return x * x * (3 - 2 * x); };
  E.pinza = k < d ? tramo(0, a) : 1 - tramo(d, e);
  E.lam = k < b ? (c.habia ? tramo(a, b) : 1) : 1 - tramo(b, d);
  if (c.fase === 0 && k >= a) { c.fase = 1; if (c.habia) { E.laminilla = false; sonar.vidrio(); } cambio(); }   // sale: el campo queda en blanco
  if (c.fase === 1 && k >= b) { c.fase = 2; E.muestra = c.id; muestra(c.id); marcarCajon(); ponerEstilo(ESTILO.v); }
  if (c.fase === 2 && k >= d) { c.fase = 3; laminillaPuesta(); cambio(); }                  // entra la nueva, centrada
  if (k >= e) {
    E.pinza = 0; E.lam = 0; c.id = null; sonar.pinza(); vibrar(12);
    const sig = c.siguiente; c.siguiente = null;
    if (sig && sig !== E.muestra) cambiarDesdeOcular(sig);
    cambio();
  }
  actualizarModelo();
}
function soltarLaminilla() {          // al soltar a medio camino: se va al lado más cercano
  if (E.lam >= 0.5) { E.lam = 1; E.laminilla = false; laminillaAfuera(); sonar.vidrio(); }
  else { laminillaPuesta(); }
  cambio();
}
function soltarPinza() {              // en su tope se queda abierta; antes del tope, el resorte la regresa (clic al llegar)
  if (E.pinza > 0.85) { E.pinza = 1; vibrar(8); }
  else if (E.pinza > 0) E.pinzaVuelve = true;
  cambio();
}
function elegirMuestra(id) {          // cajón: desde el ocular, animación; en la vista normal y en Guíame, con la mano
  abrirCajon(false);
  cargarLaminilla(id, false);
  if (CAMBIO.id) { cambiarDesdeOcular(id); return; }
  if (id === E.muestra && E.laminilla) return;
  if (E.modo === "ocular" && !GUIA.activa) { cambiarDesdeOcular(id); return; }
  if (!E.laminilla && E.lam === 1) {  // no hay laminilla puesta: la nueva queda lista afuera, para ponerla
    E.pendiente = id; laminillaAfuera();
    aviso(`Pon la laminilla de ${MUESTRAS[id].corto.toLowerCase()}: abre la pinza y deslízala por una orilla hasta el centro.`);
  } else {
    E.pendiente = id;
    aviso(`Para cambiarla: abre la pinza y saca la laminilla por una orilla; luego pon la de ${MUESTRAS[id].corto.toLowerCase()}.`);
  }
  if (E.modo === "ocular") {             // Guíame enseña el cambio a mano: se sale, se dice por qué y luego regresa solo
    VOLVER.ocular = true;
    cerrarOcular().then(() => aviso("Cambia la laminilla: abre la pinza y sácala por una orilla; luego pon la nueva. Después regresas al ocular."));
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
const GUIA = { activa: false, paso: 0, usado: {} };
function evaluarPasos(s) {
  if (!GUIA.activa) return;
  while (GUIA.paso < PASOS.length && PASOS[GUIA.paso].hecho(s)) GUIA.paso++;     // se marcan solos, en orden
  const n = Math.min(GUIA.paso + 1, PASOS.length), listo = GUIA.paso >= PASOS.length;
  $("paso-num").textContent = listo ? "¡Listo!" : `Paso ${n} de ${PASOS.length}`;
  if (listo && !GUIA.tListo) GUIA.tListo = setTimeout(cerrarGuiaLista, AVISO_MS);   // aviso de logro: ~4 s y se va solo
  $("paso-texto").textContent = listo ? "Usaste el microscopio como en el laboratorio y lo dejaste limpio y apagado." : PASOS[GUIA.paso].texto;
  const acc = listo ? null : PASOS[GUIA.paso].acciones, caja = $("paso-acciones");
  if (caja.dataset.paso !== String(listo ? -1 : GUIA.paso)) {          // botones del paso (quitar, limpiar): solo al cambiar de paso
    caja.dataset.paso = String(listo ? -1 : GUIA.paso);
    caja.replaceChildren(...(acc || []).map(([t, f]) => { const b = document.createElement("button"); b.type = "button"; b.className = "boton"; b.textContent = t; b.addEventListener("click", f); return b; }));
    caja.hidden = !acc;
  }
  if (GUIA.paso > (GUIA.marcados ?? 0)) { window.__sesion?.pasos(GUIA.paso - (GUIA.marcados ?? 0)); GUIA.marcados = GUIA.paso; }
  $("pasos-barra-txt").textContent = `${n}/${PASOS.length}`;                    // cel: barra de progreso y pastilla
  $("pasos-relleno").style.width = `${(Math.min(GUIA.paso, PASOS.length) / PASOS.length) * 100}%`;
  $("pasos-pastilla").textContent = listo ? "¡Listo!" : `Paso ${n} · ${PASOS[GUIA.paso].titulo}`;
  if (TARJETA.paso !== GUIA.paso) { TARJETA.paso = GUIA.paso; TARJETA.choques = 0; ponerTarjeta("arriba", false); }   // paso nuevo: la tarjeta vuelve arriba
  document.querySelectorAll("#pasos-lista li").forEach((li, k) => {
    li.dataset.estado = k < GUIA.paso ? "hecho" : k === GUIA.paso ? "actual" : "";
    li.setAttribute("aria-label", `${k + 1}. ${PASOS[k].titulo}${k < GUIA.paso ? " (hecho)" : ""}`);
  });
}
function guiaDelPaso(s) {           // la guía coral sigue al paso actual
  const p = PASOS[GUIA.paso];
  if (!p) return { control: null, texto: "¡Listo! Usaste el microscopio como en el laboratorio." };
  const enOcular = E.modo === "ocular";
  if (enOcular && p.control === "revolver") return { control: null, boton: "o-revolver-2", texto: `Paso ${GUIA.paso + 1} de ${PASOS.length} · Toca «Girar revólver».` };
  const control = typeof p.control === "function" ? p.control(s) : p.control;
  return { control, sentido: p.sentido?.(s) ?? 0, texto: enOcular ? `Paso ${GUIA.paso + 1} de ${PASOS.length} · ${p.texto}` : p.texto };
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
  GUIA.activa = v;
  GUIA.paso = 0;
  GUIA.marcados = 0;
  GUIA.usado = {};
  if (v && !E.laminilla) { E.laminilla = true; E.lam = 0; E.pinza = 0; E.pendiente = null; sonar.vidrio(); }     // empezar otra vez: la laminilla regresa a la platina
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
const sesion = (() => {
  const nueva = () => ({ inicio: Date.now(), pasos: 0, errores: { choque: 0, mancha: 0, tope: 0 }, preguntas: { bien: 0, total: 0 },
    examenes: [], retos: [] });
  let d = null;
  try { d = JSON.parse(localStorage.getItem(SESION_CLAVE)); } catch { /* sin almacenamiento: solo en memoria */ }
  if (!d || typeof d !== "object" || !d.errores) d = nueva();
  const guardar = () => { try { localStorage.setItem(SESION_CLAVE, JSON.stringify(d)); } catch { /* lleno o bloqueado */ } };
  return {
    datos: () => d,
    pasos(n) { d.pasos += n; guardar(); },
    error(tipo) { d.errores[tipo] = (d.errores[tipo] || 0) + 1; guardar(); },
    pregunta(bien) { d.preguntas.total++; if (bien) d.preguntas.bien++; guardar(); },
    examen(bien, de) { d.examenes.push({ bien, de }); guardar(); },
    reto(r) { d.retos.push(r); guardar(); },
    reiniciar() { d = nueva(); guardar(); },
  };
})();
window.__sesion = sesion;
function abrirResumen(v = true) {
  $("resumen").hidden = !v;
  if (!v) return;
  const d = sesion.datos(), min = Math.max(0, Math.round((Date.now() - d.inicio) / 60000));
  const logrados = d.retos.filter((r) => r.ok), mejor = logrados.length ? Math.min(...logrados.map((r) => r.ms)) : null;
  const ult = d.examenes[d.examenes.length - 1];
  const filas = [
    ["Tiempo de la sesión", min < 1 ? "menos de 1 min" : `${min} min`],
    ["Pasos de Guíame completados", String(d.pasos)],
    ["Choques del objetivo con la laminilla", String(d.errores.choque || 0)],
    ["Manchas en la lente (dedo)", String(d.errores.mancha || 0)],
    ["Huellas en la muestra (laminilla por el centro)", String(d.errores.huella || 0)],
    ["Forzar el tornillo en el tope", String(d.errores.tope || 0)],
    ["Preguntas contestadas bien", `${d.preguntas.bien} de ${d.preguntas.total}`],
    ["Último examen (5 preguntas)", ult ? `${ult.bien} de ${ult.de}` : "—"],
    ["Retos: intentos / logrados", `${d.retos.length} / ${logrados.length}`],
    ["Mejor tiempo del reto", mejor === null ? "—" : mmss(mejor)],
  ];
  $("resumen-lista").replaceChildren(...filas.map(([t, v]) => {
    const div = document.createElement("div"), dt = document.createElement("dt"), dd = document.createElement("dd");
    dt.textContent = t; dd.textContent = v; div.append(dt, dd); return div;
  }));
  $("resumen-ok").focus();
}
$("resumen-ok").addEventListener("click", () => abrirResumen(false));
$("resumen-cerrar").addEventListener("click", () => abrirResumen(false));
$("resumen-nueva").addEventListener("click", () => { sesion.reiniciar(); abrirResumen(true); });

// ---------------------------------------------------------------- Ponte a prueba (§6): 5 preguntas + reto práctico
// [pregunta, opciones, índice de la correcta, explicación]
const PREGUNTAS = [
  ["¿Con qué objetivo se empieza siempre a observar?", ["40×", "4×", "100×", "10×"], 1,
    "Con el 4× el campo es grande y es fácil encontrar la muestra; luego se sube de aumento."],
  ["Con el objetivo de 40×, ¿qué tornillo usas para enfocar?", ["El macrométrico, rápido", "Los dos al mismo tiempo", "Solo el micrométrico", "Ninguno: ya queda enfocado"], 2,
    "Con 40× el objetivo queda a menos de 1 mm de la laminilla: el macro la rompería. Solo el micro, despacio."],
  ["¿Para qué sirve el diafragma?", ["Para subir la platina", "Para regular la luz y el contraste", "Para cambiar el aumento", "Para mover la laminilla"], 1,
    "Abierto da más luz (imagen lavada); cerrado da más contraste y más profundidad de foco, pero menos luz."],
  ["Si mueves la laminilla hacia la derecha, ¿hacia dónde se mueve la imagen en el ocular?", ["Hacia la izquierda", "Hacia la derecha", "Hacia arriba", "No se mueve"], 0,
    "El microscopio invierte la imagen: todo se mueve al revés."],
  ["¿Qué convierte el giro de los tornillos de enfoque en la subida de la platina?", ["El revólver", "El condensador", "La pinza", "La cremallera y el piñón"], 3,
    "El piñón del eje de los tornillos empuja la cremallera de la platina, que sube por su guía."],
];
const PRUEBA = { i: 0, aciertos: 0 };
const RETO = { activo: false, t0: 0, limite: 120000, roto: false, reloj: 0 };
const mmss = (ms) => { const s = Math.ceil(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
function botonP(texto, f, principal = false) {
  const b = document.createElement("button"); b.type = "button"; b.className = "boton" + (principal ? " principal" : ""); b.textContent = texto;
  b.addEventListener("click", f); return b;
}
function abrirPrueba(v = true, vista = "preguntas") {
  $("prueba").hidden = !v;
  if (!v) return;
  if (vista === "preguntas") { PRUEBA.i = 0; PRUEBA.aciertos = 0; mostrarPregunta(); }
  $("prueba-cerrar").focus();
}
function mostrarPregunta() {
  const [q, ops, ok, exp] = PREGUNTAS[PRUEBA.i], c = $("prueba-cuerpo");
  const num = document.createElement("p"); num.className = "prueba-num"; num.textContent = `Pregunta ${PRUEBA.i + 1} de ${PREGUNTAS.length}`;
  const pq = document.createElement("p"); pq.className = "prueba-pregunta"; pq.textContent = q; pq.id = "prueba-q";
  const lista = document.createElement("div"); lista.className = "prueba-ops"; lista.setAttribute("role", "group"); lista.setAttribute("aria-labelledby", "prueba-q");
  const explica = document.createElement("p"); explica.className = "prueba-explica"; explica.hidden = true;
  const botones = document.createElement("div"); botones.className = "prueba-botones";
  ops.forEach((t, k) => {
    const b = document.createElement("button"); b.type = "button"; b.className = "prueba-op"; b.textContent = t; b.dataset.k = String(k);
    b.addEventListener("click", () => {
      const bien = k === ok;
      if (bien) PRUEBA.aciertos++;
      window.__sesion?.pregunta(bien);
      lista.querySelectorAll("button").forEach((x, j) => { x.disabled = true; if (j === ok) x.dataset.estado = "bien"; });
      if (!bien) b.dataset.estado = "mal";
      explica.textContent = (bien ? "¡Correcto! " : `No: es «${ops[ok]}». `) + exp;
      explica.hidden = false;
      const ultima = PRUEBA.i === PREGUNTAS.length - 1;
      botones.replaceChildren(botonP(ultima ? "Ver resultado" : "Siguiente", () => { if (ultima) mostrarFinPreguntas(); else { PRUEBA.i++; mostrarPregunta(); } }, true));
      botones.querySelector("button").focus();
    });
    lista.appendChild(b);
  });
  botones.append(botonP("Saltar al reto", mostrarReto));
  if (PRUEBA.i === 0) botones.append(botonP("Resumen de la sesión", () => { abrirPrueba(false); abrirResumen(true); }));
  c.replaceChildren(num, pq, lista, explica, botones);
}
function mostrarFinPreguntas() {
  window.__sesion?.examen(PRUEBA.aciertos, PREGUNTAS.length);
  const r = document.createElement("p"); r.className = "prueba-resultado"; r.textContent = `${PRUEBA.aciertos} de ${PREGUNTAS.length} bien`;
  const t = document.createElement("p"); t.className = "prueba-explica";
  t.textContent = PRUEBA.aciertos === PREGUNTAS.length ? "¡Perfecto! Ahora demuéstralo con el microscopio." : "Repasa con «Conocer las partes» o sigue con el reto práctico.";
  const b = document.createElement("div"); b.className = "prueba-botones";
  b.append(botonP("Reto práctico", mostrarReto, true), botonP("Repetir preguntas", () => abrirPrueba(true)));
  $("prueba-cuerpo").replaceChildren(r, t, b);
}
function mostrarReto() {
  const p = document.createElement("p"); p.className = "prueba-pregunta"; p.textContent = "Reto: enfoca la mejilla a 40× sin romper la laminilla en menos de 2 minutos.";
  const t = document.createElement("p"); t.className = "prueba-explica";
  t.textContent = "El microscopio empieza apagado, con el 4× y la platina abajo. Prende la luz, enfoca con 4×, sube a 10× y luego a 40×; con 40× usa solo el micrométrico.";
  const b = document.createElement("div"); b.className = "prueba-botones";
  b.append(botonP("Empezar reto (2 min)", empezarReto, true));
  $("prueba-cuerpo").replaceChildren(p, t, b);
}
function empezarReto() {
  abrirPrueba(false);
  if (GUIA.activa) abrirGuia(false);
  if (E.modo === "ocular") cerrarOcular(true);
  Object.assign(E, INICIAL);
  luzLED(false);
  ponerMuestra("mejilla");
  Object.assign(RETO, { activo: true, t0: performance.now(), roto: false });
  $("reto-reloj").hidden = false;
  clearInterval(RETO.reloj);
  RETO.reloj = setInterval(() => {                      // el reloj corre aunque no se mueva nada
    const quedan = RETO.limite - (performance.now() - RETO.t0);
    $("reto-reloj").textContent = `Reto · ${mmss(Math.max(0, quedan))}`;
    $("reto-reloj").classList.toggle("poco", quedan < 20000);
    if (quedan <= 0) terminarReto(false, "Se acabó el tiempo (2 min). Recuerda: 4× para encontrar, 10× y luego 40× solo con el micrométrico.");
  }, 250);
  aviso("¡Reto! Enfoca la mejilla a 40× en menos de 2 minutos.");
  cambio();
}
function revisarReto(s, vistas) {
  if (!RETO.activo) return;
  if (RETO.roto) { terminarReto(false, "Se rompió la laminilla: con el 40× subiste la platina hasta tocar el objetivo. Usa solo el micrométrico."); return; }
  if (E.muestra === "mejilla" && E.laminilla !== false && E.luz && objActual() === 2 && s.desalineado < 0.05 && s.b > 0.3 && s.blur < 0.6 && vistas > 0)
    terminarReto(true);
}
function terminarReto(ok, motivo = "") {
  if (!RETO.activo) return;
  const ms = performance.now() - RETO.t0;
  RETO.activo = false;
  clearInterval(RETO.reloj);
  $("reto-reloj").hidden = true;
  window.__sesion?.reto({ ok, ms: Math.round(ms), motivo: ok ? "logrado" : RETO.roto ? "rota" : "tiempo" });
  const r = document.createElement("p"); r.className = "prueba-resultado"; r.textContent = ok ? `¡Lo lograste en ${mmss(ms)}!` : "Esta vez no";
  const t = document.createElement("p"); t.className = "prueba-explica";
  t.textContent = ok ? "Mejilla enfocada a 40× (400× en total) sin tocar la laminilla: núcleo azul y membrana delgada." : motivo;
  const b = document.createElement("div"); b.className = "prueba-botones";
  b.append(botonP("Repetir reto", empezarReto, true), botonP("Cerrar", () => abrirPrueba(false)));
  if (window.__sesion) b.append(botonP("Resumen de la sesión", () => { abrirPrueba(false); if (typeof abrirResumen === "function") abrirResumen(true); }));
  $("prueba-cuerpo").replaceChildren(r, t, b);
  $("prueba").hidden = false;
  b.querySelector("button").focus();
  if (ok) vibrar(30);
}
$("b-prueba").addEventListener("click", () => abrirPrueba(true));
$("prueba-cerrar").addEventListener("click", () => abrirPrueba(false));

// «Dibujo ↔ Realista»: el mismo campo explorable con dos acabados (celulas.js / campo.js). Funciona en todas las muestras y
// aumentos; el valor intermedio mezcla los dos. Las laminillas con foto real explorable (raíz) tienen una tercera vista (§12):
// el botón recorre Dibujo → Realista → Foto.
// Botón «Dibujo/Realista» de la fila: tocar cambia con un fundido corto; arrastrarlo de lado es el deslizador (mezcla).
const ESTILO = { v: 0, foto: false, boton: $("o-estilo"), anim: 0, arrastre: null, movio: false };
const conFoto = () => !!MUESTRAS[E.muestra]?.foto;
const esFoto = () => !!MUESTRAS[E.muestra]?.soloFoto || (conFoto() && ESTILO.foto);   // la laminilla se ve con su foto real
// sin laminilla en la platina: solo la luz que pasa (una «foto» vacía)
const VACIA = { id: "vacia", soloFoto: true, vacia: true, fondo: ["#fbf6e8", "#efe6cf"], fondoR: "#fcf6e8", celulas: [], giro: 0, foto: { w: 1, h: 1, um: 1 } };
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
    if (ESTILO.v >= 0.5) precargarFoto(E.muestra);
  }
  actualizarTexturas();
  cambio();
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
    if (ESTILO.v >= 0.5) { ESTILO.foto = true; ponerEstilo(1); return; }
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
  if (v && E.modo !== "ocular") return;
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
      inercia = null;
      if (c === "macro") E.macroCrudo = E.platina;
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
    const fs = Object.entries(FOTO.lista).filter(([k]) => k.startsWith(el.dataset.creditos + "-")).map(([, f]) => `«${f.titulo}», ${f.autor} · ${f.licencia}`);
    el.textContent = fs.length ? `${fs.length > 1 ? "Fotos reales" : "Foto real"}: ${fs.join("; ")}` : "";
  });
}
document.addEventListener("texturas-listas", () => cambio());
// fotos de la laminilla en este aumento: «<id>-<aumento>» y otras del mismo aumento «<id>-<aumento>-<algo>» (charco: paramecio y alga)
function fotosActuales() { const b = `${E.muestra}-${OBJ[objActual()].clave}`; return Object.keys(FOTO.lista).filter((k) => k === b || k.startsWith(b + "-")).map((k) => FOTO.lista[k]); }
function fotoActual() { const l = fotosActuales(); return l[(FOTO.i || 0) % (l.length || 1)]; }
function enlace(texto, url) {
  const a = document.createElement("a");
  a.href = url; a.target = "_blank"; a.rel = "noopener"; a.textContent = texto;
  return a;
}
function actualizarBotonFoto() {
  const f = fotoActual(), b = $("o-verfoto");
  if (b.hidden !== !f) b.hidden = !f;
  if (MUESTRAS[E.muestra]?.fichaFotos) actualizarTexturas();       // su crédito corto cambia con el aumento
  if (f && FOTO.abierta && !$("foto-img").src.endsWith(f.archivo)) llenarFoto(f);   // cambió el aumento con la tarjeta abierta
  if (!f && FOTO.abierta) abrirFoto(false);
}
function llenarFoto(f) {
  const m = MUESTRAS[E.muestra], img = $("foto-img");
  img.src = "fotos/" + f.archivo;                                  // se descarga solo al abrir la tarjeta
  img.alt = `Foto por microscopio de ${m.nombre.toLowerCase()} (${f.tincion})`;
  $("foto-pie").textContent = `${m.nombre} · ${f.aumento_pantalla || f.aumento_original} · ${f.tincion}`;
  $("foto-nota").hidden = !f.nota_pantalla;
  $("foto-nota").textContent = f.nota_pantalla || "";
  $("foto-credito").replaceChildren(`Foto: «${f.titulo}», ${f.autor} · `, enlace(f.licencia, f.licencia_url), " · ", enlace("Wikimedia Commons", f.enlace), f.cambios ? `. Cambios: ${f.cambios}.` : "");
  const n = fotosActuales().length;                                 // más de una foto en este aumento: «Otra foto (1/2)»
  $("foto-otra").hidden = n < 2;
  $("foto-otra").textContent = `Otra foto (${((FOTO.i || 0) % (n || 1)) + 1}/${n})`;
  llenarCreditosTexturas($("foto-texturas"), true);
}
// texturas del modo Realista (recortes de fotos; cada una con la licencia de su foto): en la tarjeta, con qué se tomó de
// cada foto y los cambios; en el ocular, una línea corta «Texturas: autor (licencia)» mientras se ve algo de Realista
function llenarCreditosTexturas(el, largo) {
  const c = MUESTRAS[E.muestra].credito;
  if (c) {                                   // laminilla de foto real: su crédito, siempre a la vista
    el.hidden = false;
    el.replaceChildren(largo ? "Foto real explorable: «" : "Foto: ", ...(largo ? [enlace(c.titulo, c.enlace), `», ${c.autor}, `] : [enlace(c.autorCorto || c.autor, c.enlace), " ("]),
      enlace(c.licencia, c.licencia_url), largo ? `. Cambios: ${c.cambios}.` : ")");
    return;
  }
  if (!largo && MUESTRAS[E.muestra].fichaFotos) {   // fase 2: bajo el campo, el crédito corto de la foto real de este aumento
    const fs = fotosActuales(), partes = fs.length ? ["Foto real: "] : [];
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
  const el = $("o-texturas"), ficha = MUESTRAS[E.muestra]?.fichaFotos, clave = ficha ? `${E.muestra}|${OBJ[objActual()].clave}` : E.muestra;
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
      focoT: s.o.aceite ? undefined : s.foco / s.o.tol, dof: s.dof, capas: s.o.fov <= 1800 && estilo !== "foto" });
    if (!r.plano) aviso = s.o.aum >= 40 ? "Enfoca con el micrométrico para ver las señales" : "Enfoca para ver las señales";
    else if (!r.items.length) aviso = `En foco: ${r.plano.nombre.toLowerCase()} · aquí no hay nada que señalar en ${s.o.aum}×`;
  }
  const obst = obstaculosSenales(cont);
  const clave = JSON.stringify([D, aviso, r.plano?.id, r.items.map((it) => [it.nombre, Math.round(it.x), Math.round(it.y)]), obst.map((o) => [Math.round(o.x), Math.round(o.y), Math.round(o.w)])]);
  if (clave === SEN.clave) return;
  SEN.clave = clave;
  SEN.n = SEN.mod.dibujarSenales(cont, { items: aviso ? [] : r.items, plano: r.plano, aviso, obstaculos: obst });
  cont.setAttribute("aria-label", "Señales: " + (aviso || [...cont.querySelectorAll(".senal")].map((e) => e.textContent).join(", ")));
}

let guiaActual = { control: null };
function pintarOculares() {
  const s = estadoOptico();
  let vistas = 0;
  const dpr = Math.min(devicePixelRatio || 1, 2);          // en cel, máximo 2 px por px de CSS
  const prendido = E.luz && s.desalineado < 1;             // a oscuras (velo negro encima) no hace falta pintar
  for (const [i, oc] of OCULARES.entries()) {
    oc.velo.style.opacity = String(E.luz ? s.desalineado : 1);
    if (i === 1 && E.modo === "normal") continue;
    const css = oc.lienzo.getBoundingClientRect().width;
    if (!css) continue;
    oc.campo ||= new CampoRapido(oc.lienzo);
    // mini ocular: a la mitad. Con «ojo en el ocular» se queda la resolución de antes y el CSS lo amplía: entrar y salir
    // no vuelve a hornear baldosas y cada cuadro cuesta lo mismo
    if (!(i === 1 && E.ojo && oc.campo.D)) oc.campo.tamano(Math.max(48, Math.min(900, Math.round(css * dpr * (i === 0 ? 0.5 : 1)))));
    const nitidez = Math.max(0.1, Math.exp(-s.d / (s.o.tol * 14)));   // muy lejos del foco: luz pareja (se «lava»)
    const m = muestra(E.muestra), dx = E.carroX * 1e6, dy = E.carroY * 1e6;
    const clave = [oc.campo.D, E.muestra, objActual(), dx.toFixed(1), dy.toFixed(1), nitidez.toFixed(3), s.blur.toFixed(2),
      s.b.toFixed(3), s.c.toFixed(3), ESTILO.v, TEX.version, versionFotos, versionPlanos, esFoto(), E.polvo, s.foco.toExponential(3), s.dof.toFixed(3), E.laminilla, E.mancha].join("|");
    if (animandoRev()) {                         // girando: se pinta al encajar (no se hornean los objetivos de paso)
      oc.clave = null; oc.campo.tMov = performance.now();   // y la precarga espera (hornear a media vuelta da tirones)
      vistas = oc.vistas ?? vistas; continue;
    }
    if (prendido && oc.clave !== clave) {
      oc.vistas = oc.campo.pintar({ m: E.laminilla ? m : VACIA, fov: s.o.fov, dx, dy, sigma: s.blur, lavado: 1 - nitidez, b: s.b, c: s.c, real: ESTILO.v,
        foto: esFoto() || !E.laminilla, mancha: E.mancha, polvo: E.polvo, foco: s.o.aceite ? undefined : s.foco / s.o.tol, dof: s.dof });
      oc.clave = clave;
    } else if (!prendido) { oc.vistas = E.laminilla ? contarVisibles(m, s.o.fov, dx, dy) : 0; oc.clave = null; }
    vistas = oc.vistas;
  }
  if (lamPedida && lamPedida !== E.muestra) cargarLaminilla(E.muestra);   // también tras el cambio animado (no en el arranque)
  actualizarSenales(s);
  actualizarBotonFoto();
  revisarReto(s, vistas);
  evaluarPasos(s);
  guiaActual = GUIA.activa && !VOLVER.ocular ? guiaDelPaso(s) : guia(vistas);   // salió del ocular a cambiar la laminilla: la guía va a la pinza
  $("o-revolver-2").classList.toggle("guiado", guiaActual.boton === "o-revolver-2");
  $("o-pista-guia").textContent = guiaActual.texto;
  const sinLam = E.modo === "ocular" && !E.laminilla && !CAMBIO.id;      // §12: en el ocular sin laminilla, un botón la pone
  if ($("o-poner-lam").hidden === sinLam) { $("o-poner-lam").hidden = !sinLam; $("ocular-pista").classList.toggle("con-boton", sinLam); }
  PISTA.base ??= $("pista").textContent;
  $("pista").textContent = (!E.laminilla || E.pendiente) && !GUIA.activa ? guiaActual.texto : PISTA.base;   // sin laminilla: la pista dice qué hacer
  $("mini").setAttribute("aria-label", "Ocular en vivo: " + guiaActual.texto + " Toca para verlo grande.");
  for (const [c, r] of Object.entries(realces)) {
    const ver = (E.modo === "ocular" || (E.modo === "normal" && (GUIA.activa || !E.laminilla || E.pendiente))) && c === guiaActual.control;
    for (const m of r.mallas) m.visible = ver;
  }
  const pg = E.modo === "ocular" ? PERILLA_DE[guiaActual.control] : null;   // también en «Controles alternativos»
  for (const [c, el] of Object.entries(perillas)) el.classList.toggle("guiado", c === pg);
}

// flecha curva sobre el control resaltado, con el sentido de giro (solo en la vista del ocular)
const PISTA = { base: null };
const VERTICAL = new Set(["macro", "micro", "intensidad"]);
function colocarFlecha() {
  const g = guiaActual;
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
let gesto = null, inercia = null;

function rayo(ev) {
  const r = renderer.domElement.getBoundingClientRect();
  puntero.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
  escena.updateMatrixWorld();
  camara.updateMatrixWorld();
  ray.setFromCamera(puntero, camara);
}
// qué control toca el dedo: primero la pieza VISIBLE bajo el dedo (si es un control, ese gana: así una zona grande de
// otro control no le roba el gesto); si no, la zona de toque invisible más cercana (controles chicos o tapados)
const CONTROL_DE_NODO = Object.fromEntries(Object.entries(CONTROLES).map(([c, d]) => [d.nodo, c]));
function controlEn(ev) {
  rayo(ev);
  const m = ray.intersectObjects(tocables, false)[0];
  const p = m && parteDe(m.object);
  if (p === "micro_laminilla" && laminillaMovible()) {
    const x = partes.micro_laminilla.worldToLocal(m.point.clone()).x;
    return Math.abs(x) < LAM_CENTRO ? "huella" : "laminilla";
  }
  if (p && p !== "micro_laminilla" && CONTROL_DE_NODO[p]) return CONTROL_DE_NODO[p];
  if (p && p.startsWith("micro_objetivo")) return "revolver";
  const h = ray.intersectObjects(zonas, false).find((x) => x.object.userData.control !== "laminilla" || laminillaMovible());
  return h ? h.object.userData.control : null;
}
function parteEn(ev) {
  rayo(ev);
  const h = ray.intersectObjects(tocables, false)[0];
  return h ? parteDe(h.object) : null;
}

function conectarToques() {
  const el = renderer.domElement;
  // en captura: corre antes que OrbitControls; con el dedo en un control, la cámara no gira
  el.addEventListener("pointerdown", (ev) => {
    if (E.modo === "viaje") return;
    if (performance.now() - tInicio < 500) return;   // el toque de «Empezar» no se cuela al revólver
    const control = E.conocer && E.modo === "normal" ? null : controlEn(ev);  // «Conocer»: arrastrar solo gira la cámara
    if (gesto) return;                     // otro dedo mientras ya hay un gesto: se ignora
    gesto = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, ux: ev.clientX, uy: ev.clientY, t: performance.now(), tu: performance.now(), vx: 0, vy: 0, control, movio: false };
    if (control === "macro") E.macroCrudo = E.platina;
    if (control === "huella") {          // por el centro: el dedo deja huellas en la muestra
      aviso("Tómala por las orillas para no dejar huellas en la muestra.");
      window.__sesion?.error("huella");
    }
    inercia = null;
    if (control || E.modo === "ocular") controles.enabled = false;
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
    if (Math.hypot(ev.clientX - gesto.x, ev.clientY - gesto.y) > 8) gesto.movio = true;
    if (gesto.control && gesto.movio) {
      arrastrarControl(gesto.control, dx, dy);
      gesto.vx = gesto.vx * 0.6 + (dx / dt) * 0.4;            // velocidad suavizada (px/ms) para la inercia
      gesto.vy = gesto.vy * 0.6 + (dy / dt) * 0.4;
    }
    gesto.ux = ev.clientX; gesto.uy = ev.clientY; gesto.tu = ahora;
  });
  const soltar = (ev) => {
    if (!gesto || ev.pointerId !== gesto.id) return;
    const g = gesto;
    gesto = null;
    controles.enabled = E.modo === "normal";
    if (g.control === "revolver") { E.arrastrandoRev = false; if (g.movio) encajarRevolver(); }
    if (g.control === "pinza") { if (g.movio) soltarPinza(); else if (E.pinza > 0) { E.pinzaVuelve = true; cambio(); } }   // tocarla abierta: se suelta
    if (g.control === "laminilla" && g.movio && E.pinza >= 0.5) soltarLaminilla();
    window.__registro?.push({ control: g.control, ms: Math.round(performance.now() - g.t), desde_ultimo: Math.round(performance.now() - g.tu), v: +Math.hypot(g.vx, g.vy).toFixed(3), movio: g.movio });
    if (g.movio) {
      if (g.control && CON_INERCIA.has(g.control) && performance.now() - g.tu < 80 && Math.hypot(g.vx, g.vy) > 0.05) {
        inercia = { control: g.control, vx: g.vx * 0.6, vy: g.vy * 0.6 };   // sigue girando y frena suave
      }
      return;                                          // «Usar»: mover nunca abre fichas
    }
    if (performance.now() - g.t > 700) return;
    if (E.conocer && E.modo === "normal") {            // «Conocer»: tocar una parte muestra su ficha
      const parte = parteEn(ev);
      if (REC.activo) { if (parte) irParte(ORDEN.indexOf(parte)); }
      else if (parte) ficha(parte);
      else { $("ficha").hidden = true; quitarSeleccion(); }
      return;
    }
    if (g.control === "interruptor") luz();
    else if (g.control === "revolver") siguienteObjetivo();
  };
  el.addEventListener("pointerup", soltar);
  el.addEventListener("lostpointercapture", (ev) => { if (gesto && ev.pointerId === gesto.id) setTimeout(() => { if (gesto && gesto.id === ev.pointerId) cerrarGesto(); }, 0); });
  el.addEventListener("pointercancel", (ev) => { if (!gesto || ev.pointerId !== gesto.id) return; gesto = null; controles.enabled = E.modo === "normal"; if (E.arrastrandoRev) { E.arrastrandoRev = false; encajarRevolver(); } });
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

function crearConsola() {
  const linea = (grados, r0, r1) => {
    const a = grados * Math.PI / 180, x = (r) => (50 + r * Math.sin(a)).toFixed(2), y = (r) => (50 - r * Math.cos(a)).toFixed(2);
    return `<line x1="${x(r0)}" y1="${y(r0)}" x2="${x(r1)}" y2="${y(r1)}"/>`;
  };
  for (const p of PERILLAS) {
    let marcas = "", moleteado = "";
    if (p.continua) for (let k = 0; k < 24; k++) marcas += linea(k * 15, 42.5, k % 6 ? 45.5 : 48);
    else for (let k = 0; k <= 10; k++) marcas += linea(-135 + 27 * k, 42.5, k % 5 ? 45.5 : 48.5);
    for (let k = 0; k < 20; k++) moleteado += linea(k * 18, 31, 35.5);
    const el = document.createElement("div");
    el.className = "perilla";
    el.dataset.control = p.id;
    el.tabIndex = 0;
    el.setAttribute("role", "slider");
    el.setAttribute("aria-label", p.aria);
    el.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="aro" cx="50" cy="50" r="48"/><g class="marca">${marcas}</g>
      <g class="giro"><circle class="cuerpo" cx="50" cy="50" r="38"/><g class="moleteado">${moleteado}</g><line class="indice" x1="50" y1="16" x2="50" y2="28"/></g>
      <circle class="centro" cx="50" cy="50" r="7"/></svg><span class="perilla-nombre">${p.nombre}</span><span class="perilla-valor"></span>`;
    $("consola").appendChild(el);
    perillas[p.id] = el;
    conectarPerilla(el, p.id);
  }
}
function conectarPerilla(el, c) {
  let g = null;
  const soltar = () => { g = null; el.classList.remove("activa"); };
  el.addEventListener("pointerdown", (ev) => {
    if (g || E.modo !== "ocular") return;
    ev.preventDefault();
    const r = el.querySelector("svg").getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, t = performance.now();
    g = { id: ev.pointerId, cx, cy, x0: ev.clientX, y0: ev.clientY, uy: ev.clientY, a: Math.atan2(ev.clientY - cy, ev.clientX - cx), t, tu: t, v: 0, circulo: false, movio: false };
    inercia = null;
    if (c === "macro") E.macroCrudo = E.platina;
    el.classList.add("activa");
    try { el.setPointerCapture(ev.pointerId); } catch { /* eventos sintéticos de prueba */ }
  });
  el.addEventListener("pointermove", (ev) => {
    if (!g || ev.pointerId !== g.id || E.modo !== "ocular") return;
    const ahora = performance.now(), dt = Math.max(1, ahora - g.tu);
    const a = Math.atan2(ev.clientY - g.cy, ev.clientX - g.cx);
    if (!g.movio && Math.hypot(ev.clientX - g.x0, ev.clientY - g.y0) > 6) {
      g.movio = true;                 // en círculo si empezó en el borde y se mueve de lado (tangente al borde); si no, vertical
      const rx = g.x0 - g.cx, ry = g.y0 - g.cy, rr = Math.hypot(rx, ry), mx = ev.clientX - g.x0, my = ev.clientY - g.y0;
      g.circulo = rr > 20 && Math.abs(-ry * mx + rx * my) > 1.2 * Math.abs(rx * mx + ry * my);
    }
    if (g.movio) {
      let u;
      if (g.circulo) { let d = a - g.a; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; u = d * 45; }   // a la derecha: sube
      else u = g.uy - ev.clientY;                                                                                                // hacia arriba: sube
      moverPerilla(c, u);
      g.v = g.v * 0.6 + (u / dt) * 0.4;
    }
    g.a = a; g.uy = ev.clientY; g.tu = ahora;
  });
  el.addEventListener("pointerup", (ev) => {
    if (!g || ev.pointerId !== g.id) return;
    const q = g;
    soltar();
    if (!q.movio) { if (c === "intensidad" && performance.now() - q.t < 700) luz(); return; }
    if (performance.now() - q.tu < 80 && Math.abs(q.v) > 0.05) inercia = { control: c, ...vectorPerilla(c, q.v * 0.6) };
  });
  el.addEventListener("pointercancel", (ev) => { if (g && ev.pointerId === g.id) soltar(); });
  el.addEventListener("lostpointercapture", (ev) => { if (g && ev.pointerId === g.id) setTimeout(() => { if (g && g.id === ev.pointerId) soltar(); }, 0); });
  el.addEventListener("wheel", (e) => {                       // rueda del mouse: hacia arriba sube / abre
    if (E.modo !== "ocular") return;
    e.preventDefault();
    if (c === "macro") E.macroCrudo = E.platina;
    moverPerilla(c, limitar(-e.deltaY * (e.deltaMode === 1 ? 8 : 0.25), -40, 40));
  }, { passive: false });
  el.addEventListener("keydown", (e) => {                     // teclado: flechas giran; Enter o espacio prende la luz
    const paso = { ArrowUp: 6, ArrowRight: 6, ArrowDown: -6, ArrowLeft: -6 }[e.key];
    if (paso) { e.preventDefault(); if (c === "macro") E.macroCrudo = E.platina; moverPerilla(c, paso); }
    else if (c === "intensidad" && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); luz(); }
  });
}
function sincronizarPerillas() {
  const giro = { macro: E.platina / 0.01 * 360, micro: E.micro / 0.0002 * 360, intensidad: -135 + 270 * E.intensidad, diafragma: -135 + 270 * E.diafragma };
  const valor = { macro: "grueso", micro: "fino", intensidad: E.luz ? `${Math.round(E.intensidad * 100)} %` : "apagada", diafragma: `${Math.round(E.diafragma * 100)} % abierto` };
  const texto = { macro: `Platina a ${((E.platina + E.micro) * 1000).toFixed(1)} mm del foco`, micro: `Platina a ${((E.platina + E.micro) * 1000).toFixed(2)} mm del foco`,
    intensidad: E.luz ? `Luz prendida al ${Math.round(E.intensidad * 100)} %` : "Luz apagada", diafragma: `Diafragma ${Math.round(E.diafragma * 100)} % abierto` };
  for (const [c, el] of Object.entries(perillas)) {
    el.querySelector(".giro").setAttribute("transform", `rotate(${giro[c].toFixed(1)} 50 50)`);
    el.querySelector(".perilla-valor").textContent = valor[c];
    el.setAttribute("aria-valuetext", texto[c]);
  }
  perillas.intensidad.dataset.prendida = String(E.luz);
}

// arrastrar la imagen grande mueve la laminilla (la imagen sigue al dedo; la laminilla va al revés)
function conectarCampoGrande() {
  const el = $("campo");
  let ant = null, dedo = null;              // un arrastre que empieza en el campo solo mueve la laminilla
  let toque = null, previo = null;          // doble toque: «ojo en el ocular» (el carro vuelve a donde estaba antes del primer toque)
  el.addEventListener("pointerdown", (ev) => {
    if (ant) return;
    ant = [ev.clientX, ev.clientY]; dedo = ev.pointerId;
    toque = { x: ev.clientX, y: ev.clientY, t: ev.timeStamp, cx: E.carroX, cy: E.carroY };   // hora del toque (aunque la página esté ocupada)
    try { el.setPointerCapture(ev.pointerId); } catch { /* prueba */ }
  });
  el.addEventListener("pointermove", (ev) => {
    if (!ant || ev.pointerId !== dedo) return;
    const um = OBJ[objActual()].fov / el.getBoundingClientRect().width;
    E.carroX = limitar(E.carroX - (ev.clientX - ant[0]) * um * 1e-6, -CARRO_X, CARRO_X);
    E.carroY = limitar(E.carroY - (ev.clientY - ant[1]) * um * 1e-6, -CARRO_Y, CARRO_Y);
    limitarCarro();
    ant = [ev.clientX, ev.clientY];
    cambio();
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
  ajustar();
}

function cerrarGesto() {          // gesto a medias (cambio de vista, captura perdida): suelta y encaja
  gesto = null;
  inercia = null;
  if (E.arrastrandoRev) { E.arrastrandoRev = false; encajarRevolver(); }
  if (controles) controles.enabled = E.modo === "normal";
}
async function abrirOcular(inmediato = false) {
  limpiarAvisos();                                   // §12: los mensajes de la vista anterior no se quedan
  if (E.modo !== "normal" || !partes.micro_ocular) return;     // (antes de que cargue el modelo no hay ocular)
  pedirCreditos();                                   // el botón «Ver foto real» y los créditos
  VOLVER.ocular = false;
  cerrarGesto();
  salirRecorrido(false);
  quitarSeleccion();
  controles.enabled = false;
  $("ficha").hidden = true;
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
  ponerCamara(poseLateral());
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
  const campo = document.querySelector(".campo");
  await animar(400, (k) => (campo.style.clipPath = `circle(${((1 - k) * 50).toFixed(2)}% at 50% 50%)`));
  radioCortina(1);
  $("ocular").hidden = true;
  $("escena").hidden = false;
  campo.style.clipPath = "";
  moverLienzo($("lienzo"));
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
  const m = marcoMeta();
  MARCO.a = MARCO.ta = m ? m.a : 0; MARCO.b = MARCO.tb = m ? m.b : h; MARCO.t = performance.now();
  proyectar();
}
// §12: la pieza se encuadra en la franja libre del lienzo (sin barras, guía, ficha ni botones encima). La cámara mira
// como si el lienzo midiera solo esa franja (setViewOffset): lo que queda fuera es fondo, nunca el microscopio.
const MARCO = { a: 0, b: 0, ta: 0, tb: 0, t: 0 };
function marcoMeta() {
  const r = renderer.domElement.getBoundingClientRect();
  if (!r.height || !r.width || E.ojo) return null;
  const sobre = (el) => {
    if (!el || el.hidden || el.closest("[hidden]")) return null;
    const q = el.getBoundingClientRect();
    const x0 = r.left + r.width * 0.3, x1 = r.right - r.width * 0.3;           // solo estorba lo que cae sobre la franja central (la pieza)
    return q.width && q.height && q.right > x0 && q.left < x1 && q.bottom > r.top && q.top < r.bottom ? q : null;
  };
  let a = 0, b = r.height;
  const arriba = E.modo === "ocular" ? [] : [$("vistas"), document.querySelector(".barra"), $("mini"), $("b-sonido"), $("pasos")];
  const abajo = E.modo === "ocular" ? [document.querySelector(".o-barra")]
    : [document.querySelector(".acciones"), $("pista"), document.querySelector(".zona-conocer"), $("reto-reloj"), $("pasos")];   // la guía, arriba o abajo
  for (const el of arriba) { const q = sobre(el); if (q && q.top - r.top < r.height * 0.5) a = Math.max(a, q.bottom - r.top + 6); }
  for (const el of abajo) { const q = sobre(el); if (q && q.bottom - r.top > r.height * 0.5) b = Math.min(b, q.top - r.top - 6); }
  return b - a < r.height * 0.3 ? { a: 0, b: r.height } : { a, b };
}
function proyectar() {
  const W = renderer.domElement.clientWidth, H = renderer.domElement.clientHeight;
  if (!W || !H) return;
  if (MARCO.a <= 0.5 && Math.abs(MARCO.b - H) <= 0.5) { camara.clearViewOffset(); camara.aspect = W / H; }
  else { const hf = Math.max(1, MARCO.b - MARCO.a); camara.aspect = W / hf; camara.setViewOffset(W, hf, 0, -MARCO.a, W, H); }
  camara.updateProjectionMatrix();
}
function seguirMarco(t, dt) {      // se mide cada 150 ms (sin forzar el diseño en cada cuadro) y se acerca suave
  if (t - MARCO.t > 150) { MARCO.t = t; cuidarTarjeta(); const m = marcoMeta(); if (m) { MARCO.ta = m.a; MARCO.tb = m.b; } }
  const k = Math.min(1, dt / 140), cerca = (x, y) => Math.abs(x - y) < 0.5;
  const a = cerca(MARCO.a, MARCO.ta) ? MARCO.ta : MARCO.a + (MARCO.ta - MARCO.a) * k;
  const b = cerca(MARCO.b, MARCO.tb) ? MARCO.tb : MARCO.b + (MARCO.tb - MARCO.b) * k;
  if (a !== MARCO.a || b !== MARCO.b) { MARCO.a = a; MARCO.b = b; proyectar(); sucio3d = true; }
}

// estado inicial, siempre igual: 4×, luz apagada, platina abajo, vista completa en 3/4
// trinquete: un diente cada 1/24 de vuelta de cualquiera de los dos tornillos; más seguido y fuerte si se gira rápido
let dientesAnt = null;
function trinquete() {
  const d = [Math.floor(E.platina / 0.01 * 24), Math.floor(E.micro / 0.0002 * 24)];
  if (dientesAnt) { const n = Math.abs(d[0] - dientesAnt[0]) + Math.abs(d[1] - dientesAnt[1]); if (n) sonar.trinquete(Math.min(1, n / 3)); }
  dientesAnt = d;
}
function estadoInicial() {
  Object.assign(E, INICIAL);
  luzLED(false);
  dientesAnt = null;
  inercia = null;
  gesto = null;
  if (E.modo === "normal") irA("completa", true);
  cambio();
}

function iniciar() {
  if (iniciado) return;
  iniciado = true;
  tInicio = performance.now();
  $("b-sonido").hidden = false;
  $("portada").hidden = true;
  $("escena").hidden = false;
  $("lienzo").appendChild(renderer.domElement);
  ajustar();
  // al cambiar de tamaño (girar el cel, o una página que arranca sin medida, como dentro de una app) se reencuadra;
  // en la vista normal solo si nadie ha girado la cámara a mano desde el último acercamiento
  const ro = new ResizeObserver(() => {
    ajustar();
    if (E.modo === "ocular") ponerCamara(poseLateral());
    else if (E.modo === "normal" && !orbitado && !viaje) ponerCamara(poseVista(vistaNormal));
    cambio();
  });
  ro.observe($("lienzo"));
  ro.observe($("lienzo-o"));
  controles = new OrbitControls(camara, renderer.domElement);
  Object.assign(controles, { enableDamping: true, enablePan: false, minDistance: 0.12, maxDistance: 1.6, maxPolarAngle: 1.5, rotateSpeed: 0.8 });
  controles.addEventListener("start", () => { orbitado = true; });
  irA("completa", true);
  conectarToques();
  conectarCampoGrande();
  conectarFranjaOjo();

  const sinModelo = () => ($("cargando").textContent = "No se pudo cargar el microscopio.");
  modeloPrevio.then((datos) => new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parse(datos, "", (g) => {
    escena.add(g.scene);
    prepararModelo(g.scene);
    estadoInicial();
    $("cargando").hidden = true;
    cambio();
    document.dispatchEvent(new Event("microscopio-listo"));
    // ya se puede usar: lo demás, en ratos libres (créditos, texturas de la laminilla puesta, baldosas del otro estilo)
    setTimeout(() => (window.requestIdleCallback || setTimeout)(() => { TEX.permitirOcio(); pedirCreditos(); TEX.pedir(E.muestra); cargarLaminilla(E.muestra); }), 1500);
  }, sinModelo)).catch(sinModelo);

  let tAnt = performance.now();
  // si el celular pierde el contexto WebGL (falta de memoria), three espera a que vuelva; si no vuelve solo, se pide
  const lienzo3d = renderer.domElement;
  lienzo3d.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    contextoPerdido = true;
    registrarError(new Error("contexto WebGL perdido"));
    setTimeout(() => { if (contextoPerdido) try { renderer.forceContextRestore(); } catch (err) { registrarError(err); } }, 1200);
  });
  lienzo3d.addEventListener("webglcontextrestored", () => { contextoPerdido = false; for (const oc of OCULARES) oc.clave = null; cambio(); });
  renderer.setAnimationLoop((t) => {
    if (contextoPerdido) return;
    try { cuadro(t); } catch (err) { registrarError(err); sucio = true; }   // un error en un cuadro no tumba el render
  });
  function cuadro(t) {
    const dt = Math.min(50, t - tAnt);
    tAnt = t;
    if (viaje) {                                     // la cámara viaja suave (zonas y ocular)
      const k = Math.min(1, (t - viaje.t0) / viaje.dur), e = suave(k);
      camara.position.lerpVectors(viaje.p0, viaje.p1, e);
      const meta = new THREE.Vector3().lerpVectors(viaje.q0, viaje.q1, e);
      controles.target.copy(meta);
      camara.lookAt(meta);
      if (k >= 1) { const f = viaje.alTerminar; viaje = null; f?.(); }
    } else if (E.modo === "normal") controles.update();
    if (inercia) {                                   // perillas: siguen girando al soltar y frenan suave
      arrastrarControl(inercia.control, inercia.vx * dt, inercia.vy * dt, false);
      const f = Math.exp(-dt / 90);
      inercia.vx *= f; inercia.vy *= f;
      if (Math.hypot(inercia.vx, inercia.vy) < 0.01) inercia = null;
    }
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
    for (const id of ["o-revolver-2", "o-revolver", "o-aumento"]) if ($(id).disabled !== girando) $(id).disabled = girando;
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
      if (E.pinza === 0) { E.pinzaVuelve = false; sonar.pinza(); vibrar(12); }
      actualizarModelo(); sucio3d = true;
    }
    if (viaje) sucio3d = true;
    if (E.modo === "ocular" && guiaActual.control && realces[guiaActual.control] && t - tPulso > 66) {   // el realce coral pulsa (≈ 15 cuadros/s)
      tPulso = t;
      realces[guiaActual.control].material.uniforms.uGrosor.value = 0.0016 + 0.0012 * (0.5 + 0.5 * Math.sin(t / 220));
      sucio3d = true;
    }
    if (seleccion) matSel.uniforms.uGrosor.value = 0.0012 + 0.0008 * (0.5 + 0.5 * Math.sin(t / 260));   // el contorno pulsa suave
    const atenuar = seleccion && E.modo === "normal" ? 1 : 0;                                           // el resto se atenúa (suave)
    if (uAtenuar.value !== atenuar) { sucio3d = true; uAtenuar.value += Math.sign(atenuar - uAtenuar.value) * Math.min(Math.abs(atenuar - uAtenuar.value), dt / 250); }
    if (!E.ojo) seguirMarco(t, dt);
    colocarEtiqueta();
    colocarFlecha();
    // en el ocular el 3D (los controles) solo se dibuja cuando algo cambió; en la vista normal, siempre (cámara orbital)
    if ((E.modo !== "ocular" || sucio3d || RENDER3D_SIEMPRE) && !E.ojo) {   // con «ojo en el ocular» el 3D no se ve
      sucio3d = false;
      uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse);
      renderer.render(escena, camara);
    }
  }
}
let contextoPerdido = false;
const vistosErrores = new Set();
function registrarError(err) {       // a la consola una vez por mensaje, y a window.__errores (pruebas)
  (window.__errores ||= []).push(String(err && err.message || err));
  if (!vistosErrores.has(String(err))) { vistosErrores.add(String(err)); console.error("[microscopio]", err); }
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
$("o-revolver-2")?.addEventListener("click", siguienteObjetivo);
$("o-aumento").addEventListener("click", siguienteObjetivo);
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
document.querySelectorAll("#vistas button").forEach((b) => b.addEventListener("click", () => irA(b.dataset.vista)));
// sonido: el AudioContext se crea al tocar este botón (arranca silenciado)
$("b-sonido").addEventListener("click", () => {
  const v = alternarSonido();
  $("b-sonido").dataset.activo = String(v);
  $("b-sonido").setAttribute("aria-label", v ? "Silenciar" : "Activar sonido");
  luzLED(E.luz);
});

// Solo para capturas y pruebas automáticas: ?captura=… (arranca sin la portada)
const captura = new URLSearchParams(location.search).get("captura");
if (captura) {
  window.__registro = [];
  window.__demo = {
    E, cambio,
    ponerEstilo, estilo: () => ESTILO.v, vistaEstilo: () => (esFoto() ? "foto" : ESTILO.v >= 0.5 ? "realista" : "dibujo"), abrirFoto, ponerOjo, ojo: () => !!E.ojo,
    baldosas: () => OCULARES.map((oc) => (oc.campo?.dibujadas ?? 0) - (oc.campo?.precargadas ?? 0)),   // dibujadas al momento, sin la precarga (mini, grande)
    precargadas: () => OCULARES.map((oc) => oc.campo?.precargadas ?? 0),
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
    camara: () => camara.position.toArray().map((v) => +v.toFixed(4)),
    guia: () => guiaActual.control,
    paso: () => GUIA.paso,
    abrirGuia,
    modo: () => E.modo,
    irA, abrirOcular, cerrarOcular, ponerMuestra, abrirCajon, modoConocer, abrirPrueba, empezarReto, reto: () => ({ ...RETO }), abrirResumen, aviso, vectorMano,
    cambiando: () => !!CAMBIO.id,
    cargarLaminilla, laminilla: (id = E.muestra) => LAM_DATOS[id] || null,
    senales: () => ({ on: SEN.on, n: SEN.n ?? 0, textos: [...$("senales").querySelectorAll(".senal")].map((e) => e.textContent),
      plano: $("senales").querySelector(".senales-plano")?.textContent || null }),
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
    seleccion: () => seleccion?.nombre || null,
    viajando: () => !!viaje,
    rectSeleccion() { if (!seleccion) return null; camara.updateMatrixWorld(); const r = renderer.domElement.getBoundingClientRect(), q = rectPantalla(cajaSeleccion(), r); return { x0: q.x0 + r.left, x1: q.x1 + r.left, y0: q.y0 + r.top, y1: q.y1 + r.top }; },
    centroSeleccion() { if (!seleccion) return null; camara.updateMatrixWorld(); const v = cajaSeleccion().getCenter(new THREE.Vector3()).project(camara), r = renderer.domElement.getBoundingClientRect(); return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height }; },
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
}
