// Demo del microscopio (piloto escolar). Modelo: microscopio.glb (laboratorio, aprobado 3 dic), nodos «micro_*» con
// el pivote en su eje (glTF: Y arriba, el frente del aparato hacia +Z, sin giros salvo el revólver).
// Se maneja como el de verdad: cada control tiene una zona de toque invisible (más grande que la pieza); arrastrar
// sobre ella lo gira o lo mueve, y mientras el dedo está en un control la cámara no gira. Un ocular en vivo (esquina)
// muestra lo que se vería en todo momento; tocarlo lo abre grande.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { crearCelulas, dibujarCampo } from "./celulas.js";
import { materialNPR, contorno, uSolVista, LED_ON, LED_OFF, materiales, halo } from "./npr.js";

const $ = (id) => document.getElementById(id);
const limitar = (v, a, b) => Math.min(Math.max(v, a), b);

// ---------------------------------------------------------------- fichas (docs/microscopio-tutorial.md)
const FICHAS = {
  micro_ocular: ["Ocular (10×)", "Amplía la imagen que forma el objetivo. Por aquí se mira."],
  micro_tubo: ["Tubo", "Lleva la imagen del objetivo hasta el ocular."],
  micro_revolver: ["Revólver", "Cambia de objetivo: arrástralo de lado hasta que encaje (o tócalo)."],
  micro_objetivo_4x: ["Objetivo 4×", "Primera ampliación. Aumento total = ocular × objetivo = 10 × 4 = 40×."],
  micro_objetivo_10x: ["Objetivo 10×", "Primera ampliación. Aumento total = 10 × 10 = 100×."],
  micro_objetivo_40x: ["Objetivo 40×", "Aumento total = 10 × 40 = 400×. Enfoca solo con el micrométrico."],
  micro_objetivo_100x: ["Objetivo 100×", "Aumento total 1000×. Se usa con aceite de inmersión (nivel prepa)."],
  micro_platina: ["Platina", "Sostiene la laminilla. Sube y baja con los tornillos de enfoque."],
  micro_pinza: ["Pinza", "Sujeta la laminilla en el carro para que no se mueva."],
  micro_laminilla: ["Laminilla", "Vidrio delgado con la muestra; va sobre el orificio de la platina."],
  micro_carro: ["Carro", "Mueve la laminilla con sus perillas. La imagen se mueve al revés."],
  micro_carro_perilla_x: ["Perilla del carro (X)", "Arrástrala de lado: mueve la laminilla a la izquierda y a la derecha."],
  micro_carro_perilla_y: ["Perilla del carro (Y)", "Arrástrala de lado: mueve la laminilla hacia adelante y hacia atrás."],
  micro_condensador: ["Condensador", "Concentra la luz en la muestra."],
  micro_diafragma_palanca: ["Diafragma", "Arrastra la palanca: regula cuánta luz pasa y el contraste."],
  micro_tornillo_macro: ["Tornillo macrométrico", "Enfoque grueso: arrástralo hacia arriba o abajo y la platina sube o baja."],
  micro_tornillo_micro: ["Tornillo micrométrico", "Enfoque fino: arrástralo despacio para afinar la imagen."],
  micro_luz_led: ["Fuente de luz LED", "Ilumina la muestra desde abajo."],
  micro_interruptor: ["Interruptor", "Prende y apaga la luz. Tócalo."],
  micro_perilla_luz: ["Perilla de intensidad", "Arrástrala hacia arriba o abajo: qué tan fuerte es la luz. Empieza bajita."],
  micro_brazo: ["Brazo", "Une la base con la cabeza. Por aquí se carga, con la otra mano bajo la base."],
  micro_base: ["Base", "Sostiene todo el microscopio y guarda la fuente de luz."],
};

// objetivos en el orden del revólver (k × 90° alrededor de su eje). max: lo más que puede subir la platina sin chocar.
const OBJ = [
  { clave: "4x", aum: 4, fov: 4500, max: 0.015, tol: 0.0005 },
  { clave: "10x", aum: 10, fov: 1800, max: 0.006, tol: 0.00018 },
  { clave: "40x", aum: 40, fov: 450, max: 0.0006, tol: 0.00004 },
  { clave: "100x", aum: 100, fov: 180, max: 0.0002, tol: 0.00002, aceite: true },
];
const PLATINA_Y = 0.12, PLATINA_MIN = -0.02, MICRO = 0.0003, CARRO_X = 0.025, CARRO_Y = 0.015;

const E = {
  luz: false, intensidad: 0.3, diafragma: 0.5, rev: 0, revVis: 0, platina: -0.01, micro: 0, carroX: 0, carroY: 0,
  ocular: false, arrastrandoRev: false,
};
const objActual = () => ((Math.round(E.rev) % 4) + 4) % 4;

// ---------------------------------------------------------------- controles directos y sus zonas de toque
// zonas: [x, y, z, radio] (esfera) o [x, y, z, radio, alto] (disco de eje Y), en el marco local del nodo (sobre su eje)
const CONTROLES = {
  macro: { nodo: "micro_tornillo_macro", zonas: [[0.026, 0, 0, 0.024], [-0.026, 0, 0, 0.024]] },
  micro: { nodo: "micro_tornillo_micro", zonas: [[0.041, 0, 0, 0.016], [-0.041, 0, 0, 0.016]] },
  revolver: { nodo: "micro_revolver", zonas: [[0, 0.012, 0, 0.04]] },
  carroY: { nodo: "micro_carro_perilla_y", zonas: [[0, 0, 0, 0.017, 0.0095]] },      // discos apilados: no se enciman
  carroX: { nodo: "micro_carro_perilla_x", zonas: [[0, -0.0005, 0, 0.023, 0.0095]] },   // más ancho: asoma debajo de la de arriba
  diafragma: { nodo: "micro_diafragma_palanca", zonas: [[0.017, 0, 0.027, 0.013]] },
  intensidad: { nodo: "micro_perilla_luz", zonas: [[0.006, 0, 0, 0.017]] },
  interruptor: { nodo: "micro_interruptor", zonas: [[0.003, 0, 0, 0.016]] },
};

function arrastrarControl(c, dx, dy) {          // dx, dy: px desde el último movimiento
  if (c === "macro") moverPlatina(E.platina - dy * 0.00008);          // rápido: 100 px ≈ 8 mm
  else if (c === "micro") moverMicro(E.micro - dy * 0.000002);        // fino: 100 px ≈ 0.2 mm (una vuelta)
  else if (c === "revolver") { E.rev += dx / 110; E.revVis = E.rev; }
  else if (c === "carroX") E.carroX = limitar(E.carroX + dx * 0.0001, -CARRO_X, CARRO_X);
  else if (c === "carroY") E.carroY = limitar(E.carroY + dx * 0.0001, -CARRO_Y, CARRO_Y);
  else if (c === "diafragma") E.diafragma = limitar(E.diafragma + dx / 160, 0, 1);
  else if (c === "intensidad") E.intensidad = limitar(E.intensidad - dy / 160, 0, 1);
  cambio();
}

// ---------------------------------------------------------------- escena
const contenedor = $("lienzo");
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setClearColor(0xf6eedc, 1);
const escena = new THREE.Scene();
const camara = new THREE.PerspectiveCamera(30, 1, 0.01, 10);
const SOL = new THREE.Vector3(-0.5, 0.78, 0.55).normalize();   // como el laboratorio: arriba, adelante e izquierda
let controles;

const VISTAS = {     // acercamientos: hacia dónde mira, desde qué dirección y cuánto debe caber (m)
  completa: { t: [0, 0.13, 0], d: [1, 0.95, 1], tam: 0.2 },
  tornillos: { t: [0.03, 0.085, -0.05], d: [1, 0.3, 0.55], tam: 0.14 },
  revolver: { t: [0, 0.155, 0.005], d: [0.35, 0.3, 1], tam: 0.1 },
  platina: { t: [0.015, 0.115, 0], d: [0.5, 1.1, 1], tam: 0.12 },
  luz: { t: [0.045, 0.06, 0.0], d: [1, 0.45, 0.6], tam: 0.15 },
};
let viaje = null;

function distPara(tam) {
  const vfov = THREE.MathUtils.degToRad(camara.fov);
  const hfov = 2 * Math.atan(Math.tan(vfov / 2) * camara.aspect);
  return tam / Math.sin(Math.min(vfov, hfov) / 2) * (camara.aspect < 1 ? 0.72 : 1.04);
}

function irA(nombre, inmediato = false) {
  ajustar();
  const v = VISTAS[nombre];
  const t = new THREE.Vector3(...v.t);
  const p = t.clone().addScaledVector(new THREE.Vector3(...v.d).normalize(), distPara(v.tam));
  document.querySelectorAll("#vistas button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.vista === nombre)));
  if (inmediato) { camara.position.copy(p); if (controles) { controles.target.copy(t); controles.update(); } return; }
  viaje = { t0: performance.now(), dur: 850, p0: camara.position.clone(), p1: p, q0: controles.target.clone(), q1: t };
}

// ---------------------------------------------------------------- modelo
const partes = {}, zonas = [], tocables = [];
const GROSOR = { micro_base: 0.0011, micro_brazo: 0.0011, micro_platina: 0.001, micro_tubo: 0.0009, micro_tornillo_macro: 0.0009 };
const brillo = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo(), color: 0xfff1c0, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
brillo.scale.set(0.07, 0.07, 1);

function parteDe(o) {
  while (o) { if (FICHAS[o.name]) return o.name; o = o.parent; }
  return null;
}

function prepararModelo(raiz) {
  raiz.traverse((o) => { if (FICHAS[o.name]) partes[o.name] = o; });
  const mallas = [];
  raiz.traverse((o) => { if (o.isMesh) mallas.push(o); });
  for (const o of mallas) {
    const nombre = parteDe(o);
    o.material = materialNPR(o.material);
    tocables.push(o);
    const tipo = o.material.userData.tipo;
    if (nombre && nombre !== "micro_laminilla" && (tipo === "toon" || tipo === "metal" || tipo === "coral")) contorno(o, GROSOR[nombre] || 0.0008);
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
function actualizarModelo() {
  if (!partes.micro_platina) return;
  partes.micro_platina.position.y = PLATINA_Y + E.platina + E.micro;
  partes.micro_tornillo_macro.rotation.x = (E.platina / 0.01) * Math.PI * 2;      // 10 mm por vuelta
  partes.micro_tornillo_micro.rotation.x = (E.micro / 0.0002) * Math.PI * 2;      // 0.2 mm por vuelta
  partes.micro_revolver.quaternion.copy(partes.revolver0).multiply(qTmp.setFromAxisAngle(EJE_Y, -E.revVis * Math.PI / 2));
  partes.micro_carro.position.set(E.carroX, 0, -E.carroY);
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
let temporizadorAviso;
function aviso(t) {
  for (const id of ["aviso", "o-aviso"]) {
    const a = $(id);
    a.textContent = t;
    a.hidden = false;
  }
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => { $("aviso").hidden = true; $("o-aviso").hidden = true; }, 3200);
}

function moverPlatina(y) {
  const max = OBJ[objActual()].max - E.micro;
  if (y > max + 1e-9 && objActual() >= 2) aviso(`¡Alto! Con el ${OBJ[objActual()].aum}× usa solo el micrométrico: el objetivo casi toca la laminilla.`);
  E.platina = limitar(y, PLATINA_MIN, max);
  cambio();
}
function moverMicro(m) {
  E.micro = limitar(m, -MICRO, Math.min(MICRO, OBJ[objActual()].max - E.platina));
  cambio();
}
function encajarRevolver() {        // al soltar: encaja en el objetivo más cercano (clic)
  E.rev = Math.round(E.rev);
  const o = OBJ[objActual()];
  if (E.platina + E.micro > o.max) {
    E.platina = o.max - E.micro;
    aviso(`¡Cuidado! Con el ${o.aum}× la platina tuvo que bajar para no chocar.`);
  }
  if (o.aceite) aviso("El 100× necesita aceite de inmersión (nivel prepa).");
  cambio();
}
function siguienteObjetivo() {      // tocar el revólver o el botón: 4× → 10× → 40× → (pasa por el 100×) → 4×
  const k = objActual();
  E.rev += k === 2 ? 2 : 1;
  encajarRevolver();
}
function luz(v = !E.luz) { E.luz = v; cambio(); }

// ---------------------------------------------------------------- UI
function ficha(nombre) {
  const f = FICHAS[nombre];
  if (!f) return;
  $("ficha-titulo").textContent = f[0];
  $("ficha-texto").textContent = f[1];
  $("ficha").hidden = false;
  $("pista").hidden = true;
}

function sincronizarUI() {
  const o = OBJ[objActual()];
  $("estado").textContent = `Objetivo ${o.aum}× · ${E.luz ? "luz prendida" : "luz apagada"}`;
  for (const id of ["b-luz", "o-luz"]) {
    $(id).textContent = E.luz ? "Apagar luz" : "Prender luz";
    $(id).setAttribute("aria-pressed", String(E.luz));
  }
  $("ocular-info").textContent = `Objetivo ${o.aum}× · aumento total ${o.aum * 10}×`;
  const r = { "r-macro": E.platina, "r-micro": E.micro, "r-int": E.intensidad, "r-diaf": E.diafragma };
  for (const [id, v] of Object.entries(r)) if (document.activeElement !== $(id)) $(id).value = String(v);
  $("r-macro").max = String(o.max);
}

let sucio = true;
function cambio() { sucio = true; }

// ---------------------------------------------------------------- vista por el ocular (en vivo y grande)
const celulas = crearCelulas(7);
const OCULARES = [
  { lienzo: $("mini-campo"), velo: $("mini-velo") },
  { lienzo: $("campo"), velo: $("velo") },
];

function estadoOptico() {
  const o = OBJ[objActual()];
  const desalineado = Math.min(1, Math.abs(E.revVis - Math.round(E.revVis)) * 7);
  const d = Math.abs(E.platina + E.micro);                       // distancia al plano de foco (parfocales: 0)
  const b = E.luz ? (0.25 + 1.3 * E.intensidad) * (0.35 + 0.9 * E.diafragma) : 0;
  const c = 0.6 + 0.9 * (1 - E.diafragma);
  return { o, desalineado, d, b, c };
}

function pintarOculares() {
  const { o, desalineado, d, b, c } = estadoOptico();
  let celulasVistas = 0;
  for (const [i, oc] of OCULARES.entries()) {
    if (i === 1 && !E.ocular) continue;
    const D = oc.lienzo.width, ctx = oc.lienzo.getContext("2d");
    celulasVistas = dibujarCampo(ctx, D, celulas, o.fov, E.carroX * 1e6, E.carroY * 1e6);
    const px = oc.lienzo.getBoundingClientRect().width || 120;
    const blur = (Math.min(d / o.tol, 30) + (o.aceite ? 5 : 0)) * px / 300;
    oc.lienzo.style.filter = `blur(${blur.toFixed(2)}px) brightness(${b.toFixed(3)}) contrast(${c.toFixed(3)})`;
    const nitidez = Math.max(0.1, Math.exp(-d / (o.tol * 14)));     // muy lejos del foco: luz pareja (la muestra se «lava»)
    ctx.fillStyle = `rgba(246, 236, 207, ${(1 - nitidez).toFixed(3)})`;
    ctx.fillRect(0, 0, D, D);
    oc.velo.style.opacity = String(E.luz ? desalineado : 1);
    oc.blur = blur * 300 / px;
  }
  const blur = OCULARES[0].blur;
  $("ocular-pista").textContent = !E.luz ? "Está oscuro: prende la luz."
    : desalineado > 0.3 ? "El revólver no está en posición: gíralo hasta que encaje."
    : b > 1.55 ? "Demasiada luz: todo se ve blanco. Baja la intensidad o cierra el diafragma."
    : b < 0.3 ? "Muy oscuro: sube la intensidad o abre el diafragma."
    : o.aceite ? "El 100× necesita aceite de inmersión: sin aceite se ve borroso."
    : celulasVistas === 0 && blur < 3 ? "Solo se ve vidrio: mueve el carro para buscar la muestra."
    : blur < 0.6 ? "¡Enfocado! Células de cebolla con lugol: pared celular y núcleo."
    : d > o.tol * 8 ? "Borroso: mueve la platina con el macrométrico." : "Casi: afina con el micrométrico.";
  $("mini").setAttribute("aria-label", "Ocular en vivo: " + $("ocular-pista").textContent + " Toca para verlo grande.");
}

function abrirOcular(v) {
  E.ocular = v;
  $("ocular").hidden = !v;
  $("escena").hidden = v;
  cambio();
}

// arrastrar la imagen grande mueve la laminilla (la imagen sigue al dedo; la laminilla va al revés)
function conectarCampoGrande() {
  const el = $("campo");
  let ant = null;
  el.addEventListener("pointerdown", (ev) => { ant = [ev.clientX, ev.clientY]; el.setPointerCapture(ev.pointerId); });
  el.addEventListener("pointermove", (ev) => {
    if (!ant) return;
    const um = OBJ[objActual()].fov / el.getBoundingClientRect().width;
    E.carroX = limitar(E.carroX - (ev.clientX - ant[0]) * um * 1e-6, -CARRO_X, CARRO_X);
    E.carroY = limitar(E.carroY - (ev.clientY - ant[1]) * um * 1e-6, -CARRO_Y, CARRO_Y);
    ant = [ev.clientX, ev.clientY];
    cambio();
  });
  const fin = () => (ant = null);
  el.addEventListener("pointerup", fin);
  el.addEventListener("pointercancel", fin);
}

// ---------------------------------------------------------------- toques en el 3D
const ray = new THREE.Raycaster(), puntero = new THREE.Vector2();
let gesto = null;

function rayo(ev) {
  const r = renderer.domElement.getBoundingClientRect();
  puntero.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
  escena.updateMatrixWorld();
  camara.updateMatrixWorld();
  ray.setFromCamera(puntero, camara);
}
function controlEn(ev) {               // las zonas de toque ganan aunque la pieza quede detrás de otra
  rayo(ev);
  const h = ray.intersectObjects(zonas, false)[0];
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
    const control = controlEn(ev);
    gesto = { x: ev.clientX, y: ev.clientY, ux: ev.clientX, uy: ev.clientY, t: performance.now(), control, movio: false };
    if (control) {
      controles.enabled = false;
      viaje = null;
      el.setPointerCapture(ev.pointerId);
      if (control === "revolver") E.arrastrandoRev = true;
    }
  }, { capture: true });
  el.addEventListener("pointermove", (ev) => {
    if (!gesto) return;
    if (Math.hypot(ev.clientX - gesto.x, ev.clientY - gesto.y) > 8) gesto.movio = true;
    if (gesto.control && gesto.movio) arrastrarControl(gesto.control, ev.clientX - gesto.ux, ev.clientY - gesto.uy);
    gesto.ux = ev.clientX;
    gesto.uy = ev.clientY;
  });
  const soltar = (ev) => {
    if (!gesto) return;
    const g = gesto;
    gesto = null;
    controles.enabled = true;
    if (g.control === "revolver") { E.arrastrandoRev = false; if (g.movio) encajarRevolver(); }
    const parte = parteEn(ev);
    if (g.movio) {                     // se manipuló un control: muestra qué es
      if (g.control) ficha(CONTROLES[g.control].nodo);
      return;
    }
    window.__registro?.push({ control: g.control, ms: Math.round(performance.now() - g.t) });
    if (performance.now() - g.t > 700) return;
    if (g.control === "interruptor") { luz(); ficha("micro_interruptor"); return; }
    if (g.control === "revolver") {
      siguienteObjetivo();
      ficha(parte && parte.startsWith("micro_objetivo") ? "micro_objetivo_" + OBJ[objActual()].clave : "micro_revolver");
      return;
    }
    const nombre = g.control ? CONTROLES[g.control].nodo : parte;
    if (nombre) ficha(nombre); else $("ficha").hidden = true;
  };
  el.addEventListener("pointerup", soltar);
  el.addEventListener("pointercancel", () => { gesto = null; controles.enabled = true; E.arrastrandoRev = false; encajarRevolver(); });
}

// ---------------------------------------------------------------- arranque
let iniciado = false;
function ajustar() {
  const w = contenedor.clientWidth, h = contenedor.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h);
  camara.aspect = w / h;
  camara.updateProjectionMatrix();
}

function iniciar() {
  if (iniciado) return;
  iniciado = true;
  $("portada").hidden = true;
  $("escena").hidden = false;
  contenedor.appendChild(renderer.domElement);
  ajustar();
  new ResizeObserver(() => { ajustar(); cambio(); }).observe(contenedor);   // también al girar el cel
  controles = new OrbitControls(camara, renderer.domElement);
  Object.assign(controles, { enableDamping: true, enablePan: false, minDistance: 0.12, maxDistance: 1.6, maxPolarAngle: 1.5, rotateSpeed: 0.8 });
  irA("completa", true);
  conectarToques();
  conectarCampoGrande();

  new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).load("microscopio.glb", (g) => {
    escena.add(g.scene);
    prepararModelo(g.scene);
    $("cargando").hidden = true;
    cambio();
    document.dispatchEvent(new Event("microscopio-listo"));
  }, undefined, () => ($("cargando").textContent = "No se pudo cargar el microscopio."));

  renderer.setAnimationLoop((t) => {
    if (viaje) {                                     // la cámara viaja suave a la zona
      const k = Math.min(1, (t - viaje.t0) / viaje.dur), e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      camara.position.lerpVectors(viaje.p0, viaje.p1, e);
      controles.target.lerpVectors(viaje.q0, viaje.q1, e);
      if (k >= 1) viaje = null;
    }
    if (!E.arrastrandoRev && Math.abs(E.revVis - E.rev) > 1e-4) {   // el revólver termina de girar y encaja
      E.revVis += (E.rev - E.revVis) * 0.2;
      if (Math.abs(E.revVis - E.rev) < 1e-3) E.revVis = E.rev;
      sucio = true;
    }
    controles.update();
    if (sucio) {
      sucio = false;
      actualizarModelo();
      sincronizarUI();
      pintarOculares();
    }
    uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse);
    renderer.render(escena, camara);
  });
}

$("empezar").addEventListener("click", iniciar);
$("ficha-cerrar").addEventListener("click", () => ($("ficha").hidden = true));
for (const id of ["b-luz", "o-luz"]) $(id).addEventListener("click", () => luz());
$("o-revolver").addEventListener("click", siguienteObjetivo);
$("b-ocular").addEventListener("click", () => abrirOcular(true));
$("mini").addEventListener("click", () => abrirOcular(true));
$("o-volver").addEventListener("click", () => abrirOcular(false));
document.querySelectorAll("#vistas button").forEach((b) => b.addEventListener("click", () => irA(b.dataset.vista)));
$("r-macro").addEventListener("input", (e) => moverPlatina(parseFloat(e.target.value)));
$("r-micro").addEventListener("input", (e) => moverMicro(parseFloat(e.target.value)));
$("r-int").addEventListener("input", (e) => { E.intensidad = parseFloat(e.target.value); cambio(); });
$("r-diaf").addEventListener("input", (e) => { E.diafragma = parseFloat(e.target.value); cambio(); });

// Solo para capturas y pruebas automáticas: ?captura=inicio|ficha|ocular|ocular-borroso (arranca sin la portada)
const captura = new URLSearchParams(location.search).get("captura");
if (captura) {
  window.__registro = [];
  window.__demo = {
    E,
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
    diag: () => JSON.stringify({ aspecto: +camara.aspect.toFixed(3), w: contenedor.clientWidth, h: contenedor.clientHeight, pos: camara.position.toArray().map((v) => +v.toFixed(3)), meta: controles.target.toArray().map((v) => +v.toFixed(3)), viaje: !!viaje }),
    irA,
  };
  document.addEventListener("microscopio-listo", () => {
    if (captura === "ficha") { luz(true); ficha("micro_revolver"); }
    if (captura.startsWith("ocular")) {
      luz(true);
      E.intensidad = 0.5;
      siguienteObjetivo();
      E.revVis = E.rev;
      E.platina = captura === "ocular" ? 0 : -0.0006;
      abrirOcular(true);
    }
    if (captura === "enfocado") { luz(true); E.intensidad = 0.5; E.platina = 0; cambio(); }
    if (VISTAS[captura]) { luz(true); E.intensidad = 0.5; E.platina = 0; irA(captura, true); cambio(); }
  });
  iniciar();
}
