// Balanza granataria de triple brazo, hecha con el kit (../kit/), como el estereoscópico. Modelo: balanza.glb
// (../../modelos/balanza/fuentes/balanza.py; OHAUS Triple Beam 750-S0, sin marca), nodos «balanza_*» con el pivote en su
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
import { sonar, alternarSonido, sonidoActivo, vibrar, declararSonidos, sonarObjeto, roceMovido } from "../kit/sonido.js";
// cada objeto, su sonido: sin archivo suena el respaldo de siempre, hasta que Gato elija en la sala de sonidos
declararSonidos("balanza", {
  "pesa-muesca": { respaldo: "revolver" }, "pesa-desliza": { continuo: true, gan: 0.3, tono: 1800 },
  "tornillo-cero": { continuo: true, gan: 0.3, tono: 2400 }, muestra: { respaldo: "interruptor" },
  recipiente: { respaldo: "vidrio" }, "fiel-tope": { respaldo: "pinza" }, base: { respaldo: "interruptor" },
});
import { cargarDatos } from "../kit/datos.js";
import { compilar } from "../kit/condicion.js";
import { crearResaltado, llenarFicha } from "../kit/resaltado.js";
import { crearGuiame } from "../kit/guiame.js";
import { crearPrueba } from "../kit/prueba.js";
import { crearSesion, filasResumen, llenarResumen } from "../kit/evidencia.js";
import { crearPerilla, girarPerilla } from "../kit/perillas.js";
import { FORMAS, texturaMancha } from "./muestras.js";
import { instalarAvisos, reportar } from "../kit/aviso-error.js";
import { vigilarNegro, vigilarVista3d } from "../kit/lienzo-seguro.js";
import { crearCalidad, limitarTexturas, contornosChicos } from "../kit/calidad.js";
import { crearGiro, crearFino } from "../kit/gestos.js";   // el gesto copia el movimiento real de la mano (13 dic)
import { elegirToque } from "../kit/toques.js";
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
const modeloPrevio = fetch("balanza.glb").then((r) => { if (!r.ok) throw new Error("modelo"); return r.arrayBuffer(); });
const datosPrevios = cargarDatos("balanza.json");

// ---------------------------------------------------------------- medidas del modelo (balanza.json → movimientos)
const X0 = 0.035, LARGO = 0.18;          // m: donde empieza cada escala (local del brazo) y cuánto mide
const GRADOS_POR_G = 0.65, TOPE = 1.3;   // el fiel: grados por gramo de desequilibrio y tope (± 1.3°)
const BRAZO_PLATILLO = 0.075;            // m: del filo central al soporte del platillo
const G_POR_VUELTA = 0.3;                // la perilla de cero: 1 vuelta = 1 mm = 0.3 g
const LUGAR = -0.36;                     // m: su lugar de guardado, al fondo de la mesa
const PESAS = {
  mover_500: { nodo: "balanza_jinete_500g", v: "jinete_500", max: 500, paso: 100, muesca: true },
  mover_100: { nodo: "balanza_jinete_100g", v: "jinete_100", max: 100, paso: 10, muesca: true },
  mover_10: { nodo: "balanza_jinete_10g", v: "jinete_10", max: 10, paso: 0.05, muesca: false },
};

const E = {
  jinete_500: 0, jinete_100: 0, jinete_10: 0, cero: 0, cargada: "en_mesa", muestra: "ninguna", recipiente: false,
  platillo_limpio: true, cero_al_cargar: 0, respondio: false, respuesta: 0, errores_de_cuidado: 0, agarrado: "nada",
  fiel_quieto: true, ang: 0, vel: 0, encaje: true, lugar: 0, mancha_fuerte: false,
  modo: "normal", conocer: false, suma: false,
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
    recipiente: E.recipiente, requiere_recipiente: !!m?.requiere_recipiente, caliente: !!m?.caliente,
    platillo_limpio: E.platillo_limpio, cero_al_cargar: E.cero_al_cargar, fiel_quieto: E.fiel_quieto, agarrado: E.agarrado,
    respondio: E.respondio, respuesta: E.respuesta, errores_de_cuidado: E.errores_de_cuidado, de_cerca: E.modo === "ocular",
  };
  return L ? L.derivar(s) : s;
}

// ---------------------------------------------------------------- escena
// calidad automática (kit/calidad.js, estándar §16): en un cel débil baja la resolución del lienzo 3D y de la lectura de cerca,
// el suavizado, las texturas y el contorno de las piezas chicas; controles, física, sonidos, Guíame y errores son iguales en las tres
const CAL = crearCalidad({ alCambiar: (p, Q) => {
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

const VISTAS = {
  completa: { t: [0.01, 0.07, 0.05], d: [0.3, 0.62, 1], tam: 0.275, cel: 0.27 },   // cel: en vertical se aleja para que quepan las muestras
  brazos: { t: [0.06, 0.115, 0.012], d: [0.06, 0.42, 1], tam: 0.118 },
  fiel: { t: [0.203, 0.108, 0.02], d: [0.25, 0.2, 1], tam: 0.05 },
  platillo: { t: [-0.14, 0.15, 0.01], d: [-0.2, 0.85, 1], tam: 0.105 },
  cero: { t: [-0.176, 0.108, 0.0], d: [-0.35, 0.4, 1], tam: 0.05 },
  guardada: { t: [0.01, 0.06, -0.14], d: [0.3, 0.7, 1], tam: 0.4 },
};
if (CAPTURA === "portada") Object.assign(VISTAS.completa, { tam: 0.26, t: [0.01, 0.075, 0.03] });
function distPara(tam) {
  const vfov = THREE.MathUtils.degToRad(camara.fov), hfov = 2 * Math.atan(Math.tan(vfov / 2) * camara.aspect);
  return tam / Math.sin(Math.min(vfov, hfov) / 2) * (camara.aspect < 1 ? 0.72 : 1.04);
}
let espacioPlatillo = null;
function poseVista(n) {
  // «Ver todo» del kit: la balanza y las muestras de la mesa caben en la franja libre (la portada conserva su toma fija)
  if (n === "completa" && CAM && CAPTURA !== "portada" && tocables.length && renderer.domElement.clientWidth && renderer.domElement.clientHeight) {   // con la lectura de cerca el lienzo está oculto (mide 0)
    // también cabe lo que se pone en el platillo: el espacio de la muestra más alta (la botella de 1 L, 254 mm)
    if (!espacioPlatillo) { espacioPlatillo = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.26, 0.17), new THREE.MeshBasicMaterial({ visible: false })); espacioPlatillo.position.y = 0.13; espacioPlatillo.raycast = () => {}; partes.balanza_platillo.add(espacioPlatillo); }
    const p = CAM.verTodo({ objetos: [...tocables, ...Object.values(objetos), espacioPlatillo], dir: VISTAS.completa.d, evitar: ["#b-laminilla", "#aviso"] }); if (p) return p; }
  const v = VISTAS[n], t = new THREE.Vector3(...v.t);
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
let raiz = null, mancha = null, pano = null;
const objetos = {};                  // muestras y vidrio de reloj: id → Group

function parteDe(o) {
  while (o) { const n = L.alias[o.name] || o.name; if (L.fichas[n]) return n; o = o.parent; }
  return null;
}
function nodoDe(o) { while (o) { if (CONTROL_DE_NODO[o.name]) return o.name; o = o.parent; } return null; }

function prepararModelo(escenaGltf) {
  escenaGltf.traverse((o) => { if (o.name.startsWith("balanza")) partes[o.name] = o; });
  raiz = partes.balanza;
  for (const c of new Set(Object.values(CONTROL_DE_NODO))) realces[c] = { material: materialRealce(), mallas: [] };
  const mallas = [];
  escenaGltf.traverse((o) => { if (o.isMesh) mallas.push(o); });
  for (const o of mallas) {
    const nombre = parteDe(o), nodo = nodoDe(o);
    o.material = materialNPR(o.material);
    tocables.push(o);
    const tipo = o.material.userData.tipo;
    if (nombre && (tipo === "toon" || tipo === "metal" || tipo === "coral")) {
      contorno(o, grosorDe(o, { balanza_base: 0.0011, balanza_platillo: 0.001 }));
      const c = nodo && CONTROL_DE_NODO[nodo];
      if (c) { const r = contorno(o, 0.0017, realces[c].material); r.visible = false; r.renderOrder = 2; realces[c].mallas.push(r); }
    }
  }
  const invisible = new THREE.MeshBasicMaterial({ visible: false });
  for (const [n, r] of ZONAS) { const z = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), invisible); z.userData.nodo = n; partes[n].add(z); zonas.push(z); }
  for (const n of Object.keys(partes)) BASE[n] = { p: partes[n].position.clone(), q: partes[n].quaternion.clone() };
  // su lugar de guardado: un tapete al fondo de la mesa
  const tapete = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.002, 0.2), materialNPR({ name: "tapete", userData: { cv_tipo: "toon", cv_hex: "C9CFD8" } }));
  tapete.position.set(0.01, -0.0011, LUGAR);
  escena.add(tapete);
  // el polvo del platillo y el paño
  mancha = new THREE.Mesh(new THREE.CircleGeometry(0.07, 40), new THREE.MeshBasicMaterial({ map: texturaMancha(false), transparent: true, depthWrite: false }));
  mancha.rotation.x = -Math.PI / 2; mancha.renderOrder = 1; mancha.visible = false; mancha.userData.fuerte = false;
  escena.add(mancha);
  pano = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.004, 0.05), materialNPR({ name: "pano", userData: { cv_tipo: "toon", cv_hex: "E8C9A0" } }));
  contorno(pano, 0.0006); pano.visible = false;
  escena.add(pano);
  // las muestras sobre la mesa, al frente
  for (const [id, f] of Object.entries(FORMAS)) {
    if (id !== "vidrio_reloj" && !MUESTRAS[id]) continue;
    const g = f.hacer();
    g.userData.muestra = id;
    g.userData.bajo = new THREE.Box3().setFromObject(g).min.y;   // se apoya por su punto más bajo (la piedra es irregular)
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
  partes.balanza_tornillo_cero.rotation.x = (E.cero / G_POR_VUELTA) * Math.PI * 2;
  // lo que hay en el platillo
  raiz.updateMatrixWorld(true);
  const c = centroPlatillo(), piso = c.y;          // el pivote del platillo es el centro de su cara de arriba
  mancha.visible = !E.platillo_limpio;
  if (mancha.visible) {
    if (mancha.userData.fuerte !== E.mancha_fuerte) { mancha.material.map.dispose(); mancha.material.map = texturaMancha(E.mancha_fuerte); mancha.userData.fuerte = E.mancha_fuerte; }
    mancha.position.set(c.x, piso + 0.0002, c.z);
  }
  for (const [id, g] of Object.entries(objetos)) {
    if (arrastre?.id === id) continue;
    const enPlatillo = id === "vidrio_reloj" ? E.recipiente : E.muestra === id;
    const regada = id === "sal" && enPlatillo && !E.recipiente;
    const enVidrio = enPlatillo && id !== "vidrio_reloj" && E.recipiente;
    if (g.userData.formas) { g.userData.formas.enVidrio.visible = enVidrio; g.userData.formas.plano.visible = !enVidrio; }
    if (enPlatillo) g.position.set(c.x, piso - g.userData.bajo + (enVidrio ? objetos.vidrio_reloj.userData.fondo : 0), c.z);
    else { const casa = camara.aspect < 1 && FORMAS[id].casaCel || FORMAS[id].casa; g.position.set(casa[0], -g.userData.bajo, casa[1]); }
    g.scale.set(regada ? 1.9 : 1, regada ? 0.35 : 1, regada ? 1.9 : 1);
  }
  if (panoAnim) {
    const q = Math.min(1, (t - panoAnim) / 650);
    pano.visible = q < 1;
    pano.position.set(c.x + 0.05 * Math.cos(q * Math.PI * 3), piso + 0.003, c.z + 0.03 * Math.sin(q * Math.PI * 2));
    pano.rotation.y = q * 2;
    if (q >= 1) panoAnim = 0;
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
};
function revisarErrores(s) {
  for (const e of ERRORES) {
    const pasa = !!e.f(s);
    if (pasa && !e.activo) {
      if (e.cuenta) { sesion.error(e.id); E.errores_de_cuidado++; }
      if (e.id === "se_paso") { if (E.agarrado !== "nada") sonarObjeto("balanza/fiel-tope"); }
      else { aviso(TEXTO_ERROR[e.id]?.(s) || e.consecuencia); vibrar(30); }
      if (e.id === "directo_al_platillo") { E.platillo_limpio = false; E.mancha_fuerte = true; }
      if (e.id === "entre_muescas" || e.id === "sobrecarga") sonarObjeto("balanza/fiel-tope");
      cambio();
    }
    e.activo = pasa;
  }
}

// ---------------------------------------------------------------- reglas (lo que la mano cambia)
const enMesa = () => E.cargada === "en_mesa";
function tocoAlgo() { E.respondio = false; E.fiel_quieto = false; tQuieto = performance.now(); cambio(); }   // lo que se mueve en la balanza saca al fiel de su reposo
function moverPesa(c, g, soltar = false) {
  const p = PESAS[c];
  if (!enMesa()) return;
  let v = limitar(g, 0, p.max);
  if (!p.muesca) v = redondo(v, p.paso);
  else if (soltar) {                              // al soltar cae a la muesca; sin encaje (retos) solo si quedó cerca
    const cerca = redondo(v, p.paso);
    if (E.encaje || Math.abs(v - cerca) <= p.paso * 0.3) { v = cerca; sonarObjeto("balanza/pesa-muesca"); vibrar(10); }
  }
  v = +v.toFixed(4);
  if (v === E[p.v]) return;
  if (p.muesca && !soltar && Math.round(v / p.paso) !== Math.round(E[p.v] / p.paso)) { sonarObjeto("balanza/pesa-muesca", 0.4); vibrar(6); }   // brinca de diente en diente
  if (!soltar) roceMovido("balanza/pesa-desliza", v - E[p.v], p.max / 2);
  E[p.v] = v; tocoAlgo();
}
function pasoPesa(c, d) { const p = PESAS[c]; moverPesa(c, redondo(E[p.v], p.paso) + d * (p.muesca ? p.paso : 0.1), true); }
function moverCero(d) {
  if (!enMesa()) return;
  const v = +limitar(redondo(E.cero + d, 0.01), -1.5, 1.5).toFixed(2);
  if (v === E.cero) return;
  roceMovido("balanza/tornillo-cero", v - E.cero, 0.6);
  if (Math.floor(v * 10) !== Math.floor(E.cero * 10)) vibrar(3);
  E.cero = v; tocoAlgo();
}
function ponerMuestra(id) {
  if (!MUESTRAS[id]) return;
  if (!enMesa()) { aviso("Primero lleva la balanza a la mesa, tomada de la base."); return; }
  if (E.muestra === id) return;
  E.muestra = id; E.cero_al_cargar = E.cero; E.vel += 2.5;
  if (!E.recipiente && !MUESTRAS[id].requiere_recipiente) { /* un sólido limpio no ensucia al ponerlo */ }
  sonarObjeto("balanza/muestra"); vibrar(12); tocoAlgo();
}
function quitarMuestra() {
  if (E.muestra === "ninguna") return;
  E.muestra = "ninguna"; E.cero_al_cargar = 0;
  if (!E.recipiente) E.platillo_limpio = false;   // lo que estuvo en el platillo deja polvo: se limpia al terminar
  sonarObjeto("balanza/muestra", 0.6); tocoAlgo();
}
function ponerRecipiente(v = !E.recipiente) {
  if (v === E.recipiente) return;
  if (!enMesa()) { aviso("Primero lleva la balanza a la mesa, tomada de la base."); return; }
  E.recipiente = v; sonarObjeto("balanza/recipiente"); tocoAlgo();
}
let panoAnim = 0;
function limpiarPlatillo() {
  if (!enMesa()) return;
  if (E.muestra !== "ninguna" || E.recipiente) { aviso("Vacía el platillo antes de pasar el paño."); return; }
  E.platillo_limpio = true; E.mancha_fuerte = false; panoAnim = performance.now();
  aviso("Platillo limpio y seco.", 2200); cambio();
}
// cargarla: de la base va y viene de su lugar; del platillo o del brazo (guardada) se ladea y se desajusta
let carga3d = null, llevaBase = null, bajada = 0;   // bajada: px/ms del dedo al soltarla en la mesa (pruebas)
// 14 dic (lista de realismo): a la mesa se lleva tomada de la base (arrastrar) y se baja despacio; de golpe, el fiel brinca
function empezarLlevarBase(g) {
  const en = (l) => aPantalla(new THREE.Vector3(0, 0.02, LUGAR * l));
  llevaBase = { de: en(1), a: en(0), muestras: [] }; g.base = true;
}
function moverLlevarBase(ev) {
  const { de, a, muestras } = llevaBase, dx = a.x - de.x, dy = a.y - de.y, l = Math.hypot(dx, dy) || 1, l2 = l * Math.max(l, 60);
  const k = limitar(((ev.clientX - gesto.x0) * dx + (ev.clientY - gesto.y0) * dy) / l2, 0, 1);
  E.lugar = 1 - k; E.cargada = "bien"; muestras.push([ev.timeStamp || performance.now(), ev.clientX, ev.clientY]);
  while (muestras.length > 2 && muestras.at(-1)[0] - muestras[0][0] > 90) muestras.shift();
  cambio();
}
function soltarLlevarBase(g) {
  const { muestras } = llevaBase; llevaBase = null;
  if (!g.movio) { aviso("Llévala tomada de la base: arrástrala hasta la mesa.", 3000); return; }
  if (E.lugar > 0.12) { carga3d = { t0: performance.now(), dur: 500, de: E.lugar, a: 1 }; E.cargada = "bien"; aviso("Llévala hasta la mesa, al frente, y bájala ahí.", 2600); return; }
  const [t0, x0, y0] = muestras[0], [t1, x1, y1] = muestras.at(-1), v = Math.hypot(x1 - x0, y1 - y0) / Math.max(16, t1 - t0);
  E.lugar = 0; E.cargada = "en_mesa"; irA("completa"); bajada = +v.toFixed(2);
  if (v > 0.8) { E.vel += 6; sonarObjeto("balanza/base", 1); vibrar(30); aviso("Bájala despacio: el golpe hace brincar el fiel y puede desajustarla.", 3200); }
  else { sonarObjeto("balanza/base", 0.4); vibrar(12); }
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
    sonar.crujido?.();
  }
  vibrar(15); cambio();
}
function terminarCarga() {
  const c = carga3d; carga3d = null;
  E.lugar = c.a; E.cargada = c.a === 0 ? "en_mesa" : "guardada";
  sonarObjeto("balanza/base");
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
  revisarErrores(s);
  if (!s.fiel_quieto) { E.respondio = false; nota("El fiel todavía se mueve: espera a que se detenga y vuelve a leer."); cambio(); return false; }
  (sesion.datos().respuestas ||= []).push({ dif: +(v - s.masa_muestra).toFixed(2), reto: PRUEBA?.reto.activo ? RETO.id : null });
  sesion.pasos(0);                                 // guarda la sesión (el kit no tiene un «guardar» suelto)
  abrirRespuesta(false);
  if (PRUEBA?.reto.activo) { revisarReto(s, true); cambio(); return true; }
  if (Math.abs(v - s.lectura) > 0.1 + 1e-9) { aviso("No coincide con los tres brazos: vuelve a sumar 500 g + 100 g + 10 g."); E.respondio = false; }
  else if (!s.en_cero) aviso(`Sumaste bien (${v.toFixed(1)} g), pero el fiel no está en cero: todavía no es la masa.`);
  else aviso(`¡Bien! La masa es ${v.toFixed(1)} g.`);
  cambio();
  return true;
}

// ---------------------------------------------------------------- el fiel: oscila y se frena (amortiguador magnético)
let tQuieto = 0;
function fisica(dt, t, s) {
  if (!enMesa()) { E.ang = 0; E.vel = 0; E.fiel_quieto = false; tQuieto = t; return true; }
  let meta = limitar(s.desequilibrio * GRADOS_POR_G, -TOPE, TOPE);
  if (s.carga > 0 && s.caliente) meta = limitar(meta + 0.22 * Math.sin(t / 90) + 0.14 * Math.sin(t / 37), -TOPE, TOPE);   // aire caliente: tiembla
  const h = Math.min(dt, 120) / 1000, n = Math.max(2, Math.ceil(h / 0.008));   // en pasos cortos: dura lo mismo en un celular lento
  for (let i = 0; i < n; i++) {                   // resorte amortiguado: 2 o 3 oscilaciones cortas, ≈ 2 s
    E.vel += (-70 * (E.ang - meta) - 6 * E.vel) * (h / n);
    E.ang += E.vel * (h / n);
  }
  if (Math.abs(E.ang) >= TOPE) {
    if (Math.abs(E.vel) > 1.2) { sonarObjeto("balanza/fiel-tope", Math.min(1, Math.abs(E.vel) / 4)); vibrar(8); }
    E.ang = Math.sign(E.ang) * TOPE; E.vel = 0;
  }
  const quieto = Math.abs(E.vel) < 0.06 && Math.abs(E.ang - meta) < 0.012 && !(s.carga > 0 && s.caliente);
  if (!quieto) tQuieto = t;
  else if (Math.abs(E.vel) < 0.01) { E.ang = meta; E.vel = 0; }
  const antes = E.fiel_quieto;
  E.fiel_quieto = quieto && t - tQuieto >= 1000;
  return !E.fiel_quieto || antes !== E.fiel_quieto;
}

// ---------------------------------------------------------------- los tres brazos dibujados (lectura de cerca)
const CAMPO_EL = $("campo"), cg = CAMPO_EL.getContext("2d");
const FILAS = [["mover_100", "100 g"], ["mover_500", "500 g"], ["mover_10", "10 g"]];   // de atrás hacia el frente
const tinta = "#1c2333", metal = "#d9d7d0", metalOsc = "#b9b7b0", coral = "#d9694f";
// g: contexto · W, H en px · v: { jinete_500, jinete_100, jinete_10, ang } · devuelve la geometría (para los toques)
function dibujarBrazos(g, W, H, v, { suma = false, lupa = true } = {}) {
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = "#f4f1e8"; g.fillRect(0, 0, W, H);
  const x0 = W * 0.09, x1 = W * 0.8, alto = H * (lupa ? 0.115 : 0.15), u = W / 640;
  const geo = { x0, x1, filas: [] };
  g.textAlign = "center"; g.textBaseline = "middle";
  FILAS.forEach(([c, nombre], i) => {
    const p = PESAS[c], y = H * (lupa ? 0.12 : 0.16) + i * H * (lupa ? 0.215 : 0.27), val = v[p.v];
    geo.filas.push({ c, y0: y - alto * 0.9, y1: y + alto * 1.1 });
    g.fillStyle = metal; g.strokeStyle = tinta; g.lineWidth = 1.2 * u;
    g.beginPath(); g.roundRect(x0 - 14 * u, y - alto / 2, x1 - x0 + 28 * u, alto, 5 * u); g.fill(); g.stroke();
    const n = p.muesca ? p.max / p.paso : 100;    // divisiones
    g.strokeStyle = tinta; g.fillStyle = tinta; g.font = `600 ${Math.round(11 * u)}px system-ui, sans-serif`;
    for (let k = 0; k <= n; k++) {
      const x = x0 + (x1 - x0) * k / n, largo = p.muesca ? 0.5 : k % 10 === 0 ? 0.5 : k % 5 === 0 ? 0.36 : 0.22;
      g.lineWidth = (p.muesca || k % 10 === 0 ? 1.4 : 0.8) * u;
      g.beginPath(); g.moveTo(x, y + alto / 2); g.lineTo(x, y + alto / 2 - alto * largo); g.stroke();
      if (p.muesca || k % 10 === 0) g.fillText(String(p.muesca ? k * p.paso : k / 10), x, y - alto * 0.2);
      if (p.muesca) { g.fillStyle = metalOsc; g.beginPath(); g.moveTo(x - 4 * u, y - alto / 2); g.lineTo(x, y - alto / 2 + 5 * u); g.lineTo(x + 4 * u, y - alto / 2); g.fill(); g.fillStyle = tinta; }
    }
    g.textAlign = "left"; g.fillText(nombre.replace(" g", "") === "10" ? "g" : "g", x1 + 20 * u, y - alto * 0.2); g.textAlign = "center";
    // la pesa: abraza el brazo y su flecha señala la escala
    const x = x0 + (x1 - x0) * val / p.max, ancho = 15 * u;
    g.fillStyle = c === "mover_10" ? coral : "#8e9096"; g.strokeStyle = tinta; g.lineWidth = 1.2 * u;
    g.beginPath(); g.roundRect(x - ancho / 2, y - alto * 0.78, ancho, alto * 1.36, 3 * u); g.fill(); g.stroke();
    g.fillStyle = "#f1f0ea"; g.beginPath(); g.moveTo(x - 4.5 * u, y + alto * 0.02); g.lineTo(x + 4.5 * u, y + alto * 0.02); g.lineTo(x, y + alto * 0.42); g.closePath(); g.fill(); g.stroke();
    if (suma) { g.fillStyle = tinta; g.font = `700 ${Math.round(13 * u)}px system-ui, sans-serif`; g.textAlign = "left"; g.fillText(p.muesca ? String(val) : val.toFixed(1), x1 + 34 * u, y + alto * 0.12); g.textAlign = "center"; }
  });
  // el fiel y la marca de cero, a la derecha
  const fx = W * 0.93, fy = H * (lupa ? 0.335 : 0.43), fh = H * 0.2;
  g.fillStyle = "#fff4d6"; g.strokeStyle = tinta; g.lineWidth = 1.2 * u;
  g.beginPath(); g.roundRect(fx - 4 * u, fy - fh, 22 * u, fh * 2, 4 * u); g.fill(); g.stroke();
  for (let k = -2; k <= 2; k++) { g.lineWidth = (k ? 0.8 : 2) * u; g.beginPath(); g.moveTo(fx + 4 * u, fy + k * fh * 0.36); g.lineTo(fx + (k ? 11 : 16) * u, fy + k * fh * 0.36); g.stroke(); }
  g.font = `700 ${Math.round(11 * u)}px system-ui, sans-serif`; g.fillStyle = tinta; g.fillText("0", fx + 10 * u, fy - fh - 9 * u);
  const py = fy - (v.ang / TOPE) * fh * 0.72;
  g.fillStyle = tinta; g.beginPath(); g.moveTo(fx - 30 * u, py - 5 * u); g.lineTo(fx + 3 * u, py); g.lineTo(fx - 30 * u, py + 5 * u); g.closePath(); g.fill();
  if (suma) {
    g.font = `700 ${Math.round(15 * u)}px system-ui, sans-serif`; g.fillStyle = tinta;
    const total = v.jinete_500 + v.jinete_100 + v.jinete_10;
    g.fillText(`${v.jinete_500} + ${v.jinete_100} + ${v.jinete_10.toFixed(1)} = ${total.toFixed(1)} g`, W * 0.45, H * (lupa ? 0.71 : 0.92));
  }
  if (lupa) {                                     // lupa del brazo de 10 g: ± 0.6 g alrededor de la pesa
    const ly = H * 0.87, lh = H * 0.17, lx0 = W * 0.09, lx1 = W * 0.91, c0 = limitar(v.jinete_10, 0.6, 9.4), ppg = (lx1 - lx0) / 1.2;
    geo.lupa = { y0: ly - lh / 2, y1: ly + lh / 2, ppg };
    g.save();
    g.beginPath(); g.roundRect(lx0, ly - lh / 2, lx1 - lx0, lh, 10 * u); g.fillStyle = metal; g.fill(); g.strokeStyle = tinta; g.lineWidth = 1.6 * u; g.stroke(); g.clip();
    g.fillStyle = tinta; g.font = `700 ${Math.round(14 * u)}px system-ui, sans-serif`;
    for (let k = Math.ceil((c0 - 0.6) * 10); k <= Math.floor((c0 + 0.6) * 10 + 1e-9); k++) {
      const x = lx0 + (k / 10 - (c0 - 0.6)) * ppg, grande = k % 10 === 0, medio = k % 5 === 0;
      g.lineWidth = (grande ? 2.2 : 1.2) * u;
      g.beginPath(); g.moveTo(x, ly + lh / 2); g.lineTo(x, ly + lh / 2 - lh * (grande ? 0.5 : medio ? 0.38 : 0.26)); g.stroke();
      if (grande || medio) g.fillText(grande ? String(k / 10) : (k / 10).toFixed(1), x, ly - lh * 0.22);
    }
    const x = lx0 + (v.jinete_10 - (c0 - 0.6)) * ppg;
    g.fillStyle = coral; g.beginPath(); g.moveTo(x - 7 * u, ly - lh / 2); g.lineTo(x + 7 * u, ly - lh / 2); g.lineTo(x, ly - lh / 2 + 13 * u); g.closePath(); g.fill(); g.stroke();
    g.restore();
    g.font = `600 ${Math.round(11 * u)}px system-ui, sans-serif`; g.fillStyle = "#525a6b"; g.textAlign = "left";
    g.fillText("Brazo de 10 g, de cerca: cada raya es 0.1 g", lx0, ly - lh / 2 - 9 * u); g.textAlign = "center";
  }
  return geo;
}
let geoCampo = null;
// vigías (kit/lienzo-seguro.js): la lectura de cerca es un dibujo sobre fondo claro y la vista 3D siempre tiene el
// instrumento; si alguna queda en negro o vacía, se avisa en pantalla (una vez)
const vigia = vigilarNegro({ nombre: "la lectura de cerca de la balanza", lienzo: () => CAMPO_EL,
  debeVerse: () => E.modo === "ocular" && CAMPO_EL.getBoundingClientRect().width > 0, detalle: () => `lado ${CAMPO_EL.width}×${CAMPO_EL.height}` });
const vista3d = vigilarVista3d({ nombre: "la vista 3D de la balanza", lienzo: () => renderer.domElement, debeVerse: () => $("cargando").hidden });
function pintarCampo() {
  const r = CAMPO_EL.getBoundingClientRect(), dpr = CAL.dprCampo();
  const W = Math.round((r.width || 640) * dpr), H = Math.round((r.height || 440) * dpr);
  if (CAMPO_EL.width !== W || CAMPO_EL.height !== H) { CAMPO_EL.width = W; CAMPO_EL.height = H; }
  geoCampo = dibujarBrazos(cg, W, H, E, { suma: E.suma });
  geoCampo.dpr = W / (r.width || 640);
  const s = estado();
  $("ocular-info").textContent = `Pesa de 500 g en ${E.jinete_500}; pesa de 100 g en ${E.jinete_100}; pesa de 10 g en ${E.jinete_10.toFixed(1)}. ${textoFiel(s)}.`;
}
function textoFiel(s) {
  if (!enMesa()) return "balanza guardada";
  if (s.en_cero) return E.fiel_quieto ? "fiel en cero" : "fiel llegando al cero";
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
    g = { id: ev.pointerId, c: f.c, x: ev.clientX, val: E[p.v], gpp: enLupa ? geoCampo.dpr / geoCampo.lupa.ppg : p.max * geoCampo.dpr / (geoCampo.x1 - geoCampo.x0) };
    E.agarrado = f.c; cambio();
    try { CAMPO_EL.setPointerCapture(ev.pointerId); } catch { /* prueba */ }
  });
  CAMPO_EL.addEventListener("pointermove", (ev) => {
    if (!g || ev.pointerId !== g.id) return;
    g.val = limitar(g.val + (ev.clientX - g.x) * g.gpp, 0, PESAS[g.c].max); g.x = ev.clientX;
    moverPesa(g.c, g.val);
  });
  const fin = (ev) => { if (!g || ev.pointerId !== g.id) return; moverPesa(g.c, g.val, true); g = null; E.agarrado = "nada"; cambio(); };
  CAMPO_EL.addEventListener("pointerup", fin); CAMPO_EL.addEventListener("pointercancel", fin);
}

// ---------------------------------------------------------------- Guíame, Conocer, prueba y evidencia (kit)
let GUIAME = null, RES = null, PRUEBA = null, sesion = null, RETOS = [], RETO = null, retoObj = null;
// 9 dic: con la mano se arrastra en el dibujo (las perillas y − / + van en «Controles alternativos»); el cero se gira en la balanza
const GUIA_LECTURA = { mover_500: ".b-campo", mover_100: ".b-campo", mover_10: ".b-campo",
  girar_cero: "#o-volver", poner_muestra: "#o-laminilla", balanza_brazo: "#o-responder" };
let guiaActual = null, tListo = 0, pasosGuia = [];
function prepararKit() {
  sesion = crearSesion("balanza-sesion-v1", L.resumenErrores.map(([id]) => id));
  window.__sesion = sesion;
  ERRORES = L.errores.map((e) => ({ ...e, f: compilar(e.cuando) || (() => false), activo: false }));
  // Guíame: cuidado de antes + la guía + cuidado de después, en el orden del archivo de datos (orden_guiame)
  const todos = Object.fromEntries([...L.cuidado.antes, ...L.pasos, ...L.cuidado.despues].map((p) => [p.id, p]));
  pasosGuia = (L.datos.orden_guiame || L.pasos.map((p) => p.id)).map((id) => ({
    ...todos[id],
    // pesas a cero: la flecha va a la pesa que falta (un paso, una acción: estándar §3)
    control: id === "ceros" || id === "guardar" ? () => pesaQueFalta() : todos[id].control,
    acciones: id === "leer" ? [["Escribir la masa", () => abrirRespuesta()]] : null,
    cadaCuadro: /durante/.test([...L.datos.guia, ...L.datos.cuidado.antes, ...L.datos.cuidado.despues].find((q) => q.id === id).se_cumple),
  }));
  GUIAME = crearGuiame({
    pasos: pasosGuia, sesion,
    listo: "Pesaste como en el laboratorio: cero ajustado, de la pesa grande a la chica, y la balanza limpia y guardada.",
    alListo: () => { if (!tListo) tListo = setTimeout(() => { tListo = 0; if (GUIAME.G.paso >= pasosGuia.length) abrirGuia(false); }, AVISO_MS); },
  });
  GUIAME.llenarLista();
  RES = crearResaltado({ partes, parteDe, parteEn, camara, lienzo: renderer.domElement, escena: $("escena"), zonaLibre,
    titulo: (n) => L.fichas[n][0], activo: () => E.modo === "normal", cambio, grosor: 0.0011 });
  // retos del nivel: el kit lleva uno a la vez; al lograrlo se pasa al siguiente
  RETOS = L.retos.filter((r) => !r.usa && r.id !== "sal").map((r) => ({ ...r, cond: r.condiciones.map((c) => ({ texto: c.texto, f: compilar(c.se_cumple) || (() => false) })) }));
  retoObj = {
    empezar() {
      if (GUIAME.G.activa) abrirGuia(false);
      carga3d = null;
      Object.assign(E, { ...INICIAL, ...RETO.arranque, modo: E.modo, conocer: false, encaje: false, suma: false });
      for (const e of ERRORES) e.activo = false;
      if (E.modo === "normal") irA("completa");
    },
    alEmpezar() { aviso(`¡Reto! ${RETO.texto} Aquí las pesas no caen solas a la muesca: asiéntalas.`); cambio(); },
  };
  ponerReto(0);
  PRUEBA = crearPrueba({
    preguntas: L.preguntas, sesion, abrirResumen, vibrar, reto: retoObj,
    perfecto: "¡Perfecto! Ahora demuéstralo con la balanza.", repaso: "Repasa con «Conocer las partes» o sigue con el reto práctico.",
  });
}
function ponerReto(i) {
  RETO = RETOS[i % RETOS.length]; RETO.i = i % RETOS.length;
  const m = MUESTRAS[RETO.cond.length && RETO.id === "moneda" ? "moneda_10" : "piedra"];
  Object.assign(retoObj, {
    titulo: RETO.titulo, texto: `${RETO.texto} Debes cumplir: ${RETO.condiciones.map((c) => c.texto.toLowerCase()).join("; ")}.`,
    boton: `Empezar reto (${RETO.tiempo_s} s)`, limite: RETO.tiempo_s * 1000,
    fueraDeTiempo: "Se acabó el tiempo. Recuerda: cero ajustado, primero la pesa de 500 g, luego la de 100 g y al final la de 10 g.",
    bien: `${m.nombre}: ${m.masa_g.toFixed(1)} g, con el fiel en cero. Así se pesa.`,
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
  clearTimeout(tListo); tListo = 0;
  limpiarAvisos();
  GUIAME.reiniciar(v);
  $("pasos").hidden = !v;
  $("b-guia").setAttribute("aria-pressed", String(v));
  if (v) {                                         // Guíame arranca siempre igual: guardada, como la dejó el grupo anterior
    const { nota, ...arr } = L.datos.arranque_guia || {};
    carga3d = null;
    Object.assign(E, { ...INICIAL, ...arr, modo: E.modo, lugar: arr.cargada === "guardada" ? 1 : 0, suma: false });
    for (const e of ERRORES) e.activo = false;
    $("ficha").hidden = true; $("pista").hidden = true; RES.quitar();
    if (E.modo === "normal") irA(E.lugar ? "guardada" : "completa");
  } else $("pista").hidden = false;
  cambio();
}
function guiaDelPaso(s) {
  const a = GUIAME.actual(s);
  if (!a) return null;
  return { id: a.paso.id, control: a.control, texto: `Paso ${a.n} de ${a.de} · ${a.texto}`, cadaCuadro: a.paso.cadaCuadro };
}
function pesaQueFalta() { return ["mover_500", "mover_100", "mover_10"].find((c) => E[PESAS[c].v] > 0) || "mover_10"; }
// Guíame (estándar §3, 10 dic): al cambiar de paso la cámara va a la vista de la pieza que hay que tocar (solo al cambiar:
// después el alumno gira como quiera) y la flecha cae sobre esa pieza; tocar una muestra señala la muestra, no el platillo
const VISTA_PASO = { mesa: "completa", limpio: "platillo", ceros: "brazos", ajustar: "completa", poner: "completa", p500: "brazos",
  p100: "brazos", p10: "brazos", cerca: "brazos", leer: "brazos", quitar: "completa", guardar: "brazos", pesas: "brazos", limpiar: "platillo", guardarla: "completa" };
let encuadreDe = "";
function encuadrarPaso() {
  const clave = guiaActual ? `${E.modo}:${GUIAME.G.paso}` : "";
  if (clave === encuadreDe) return;
  encuadreDe = clave;
  const v = guiaActual && VISTA_PASO[guiaActual.id];
  if (v && E.modo === "normal" && enMesa() && !REC.activo && !carga3d && (v !== vistaNormal || orbitado)) irA(v);
}
function mallasFlecha(g) {
  if (g.id === "poner") return objetos.piedra ? [objetos.piedra] : null;          // la muestra que se toca (la piedra, al frente)
  if (g.id === "quitar") return objetos[E.muestra] ? [objetos[E.muestra]] : null;
  return realces[g.control]?.mallas || null;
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
// lo que hay bajo el dedo: { muestra } o { nodo }. Entre las piezas decide el kit (kit/toques.js: la del paso, la tocada de
// verdad, la más chica; zona mínima de 40 px). El brazo y la base solo tapan: las pesas y la perilla se agarran aunque el
// dedo caiga en el brazo; si no hay otra pieza, cuentan ellos (abrir la lectura de cerca, cargarla).
const FONDO = new Set(["balanza_brazo", "balanza_base"]);
function bajoElDedo(ev) {
  const paso = guiaActual ? Object.keys(CONTROL_DE_NODO).filter((n) => CONTROL_DE_NODO[n] === guiaActual.control) : null;
  if (guiaActual?.control === "poner_muestra") paso.push(...Object.keys(objetos).map((k) => "m:" + k));   // poner y quitar se hacen con la muestra
  const por = {}, tapan = [];
  for (const o of tocables) {   // el brazo y la base tapan, salvo en el paso que los pide (guardarla: tocar la base)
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
let gesto = null, arrastre = null;
const planoArrastre = new THREE.Plane(), pArr = new THREE.Vector3();
// la perilla de cero se gira (kit/gestos.js): el dedo da vuelta alrededor de ella; una vuelta del dedo es una vuelta de la perilla
const GIRO_CERO = crearGiro({ centro: () => aPantalla(partes.balanza_tornillo_cero.getWorldPosition(new THREE.Vector3())), min: -1.5, max: 1.5,
  ganancia: G_POR_VUELTA / 360, valor: () => ceroGiro, poner: (v) => { ceroGiro = v; moverCero(v - E.cero); }, muesca: 0 });
let ceroGiro = 0;                                   // sin redondear: E.cero va a 0.01 g y redondear cada paso del dedo se acumularía
// las pesas se deslizan; cerca de cada marca (muesca o raya de 1 g) el dedo avanza lento y sale una lupa sobre la escala
const FINOS = {};
for (const [c, marca, menor] of [["mover_500", 100, 100], ["mover_100", 10, 10], ["mover_10", 1, 0.1]]) {
  const p = PESAS[c];
  FINOS[c] = crearFino({ contenedor: $("escena"), marcas: Array.from({ length: p.max / marca + 1 }, (_, k) => k * marca), radio: marca * 0.15, factor: 0.35,
    menor, mayor: marca, unidad: "g", vertical: false, ventana: marca * 1.2, valor: () => (gesto?.control === c ? gesto.val : E[p.v]), etiqueta: `Lupa del brazo de ${p.max} g` });
}
function conectarToques() {
  const el = renderer.domElement;
  el.addEventListener("pointerdown", (ev) => {
    if (E.modo !== "normal" || gesto) return;
    const h = E.conocer ? null : bajoElDedo(ev);
    if (!h) { gesto = { conocer: true, x0: ev.clientX, y0: ev.clientY, id: ev.pointerId }; return; }
    gesto = { ...h, control: h.nodo ? CONTROL_DE_NODO[h.nodo] : "muestra", x0: ev.clientX, y0: ev.clientY, x: ev.clientX, y: ev.clientY, id: ev.pointerId, movio: false };
    if (PESAS[gesto.control] && enMesa()) { gesto.eje = ejeDePesa(gesto.control); gesto.val = E[PESAS[gesto.control].v]; E.agarrado = gesto.control; }
    else if (gesto.control === "girar_cero" && enMesa()) { E.agarrado = "girar_cero"; ceroGiro = E.cero; GIRO_CERO.tomar(ev); }
    else if (gesto.control === "cargar" && E.cargada === "guardada" && !carga3d) empezarLlevarBase(gesto);
    controles.enabled = false;
    try { el.setPointerCapture(ev.pointerId); } catch { /* eventos sintéticos */ }
    cambio();
  });
  el.addEventListener("pointermove", (ev) => {
    if (!gesto || gesto.conocer || ev.pointerId !== gesto.id) return;
    const dx = ev.clientX - gesto.x, dy = ev.clientY - gesto.y;
    gesto.x = ev.clientX; gesto.y = ev.clientY;
    if (!gesto.movio && Math.hypot(ev.clientX - gesto.x0, ev.clientY - gesto.y0) > 6) {
      gesto.movio = true;
      if (gesto.muestra && enMesa()) {             // la muestra sigue al dedo, en un plano de frente a la cámara
        const g = objetos[gesto.muestra];
        planoArrastre.setFromNormalAndCoplanarPoint(camara.getWorldDirection(new THREE.Vector3()).negate(), g.position.clone().setY(g.position.y + 0.02));
        arrastre = { id: gesto.muestra }; E.agarrado = "poner_muestra";
      }
    }
    if (!gesto.movio) return;
    if (gesto.eje) { gesto.val = limitar(gesto.val + FINOS[gesto.control].arrastre((dx * gesto.eje.ux + dy * gesto.eje.uy) * PESAS[gesto.control].max), 0, PESAS[gesto.control].max); moverPesa(gesto.control, gesto.val); }
    else if (gesto.control === "girar_cero") GIRO_CERO.mover(ev);
    else if (gesto.base) moverLlevarBase(ev);
    else if (arrastre) { rayo(ev); if (rc.ray.intersectPlane(planoArrastre, pArr)) { objetos[arrastre.id].position.copy(pArr).setY(Math.max(0.004, pArr.y)); cambio(); } }
  });
  const soltar = (ev) => {
    if (!gesto || ev.pointerId !== gesto.id) return;
    const g = gesto; gesto = null; controles.enabled = true; E.agarrado = "nada"; cambio();
    GIRO_CERO.soltar();
    if (g.eje) { moverPesa(g.control, g.val, true); if (g.movio) return; }
    if (g.base) { soltarLlevarBase(g); return; }
    if (arrastre) {                                // se suelta sobre el platillo (o fuera)
      const id = arrastre.id; arrastre = null;
      const c = aPantalla(centroPlatillo()), o = aPantalla(centroPlatillo().clone().add(new THREE.Vector3(0.085, 0, 0)));
      const dentro = Math.hypot(ev.clientX - c.x, (ev.clientY - c.y) * 1.6) < Math.hypot(o.x - c.x, o.y - c.y) * 1.25;
      if (id === "vidrio_reloj") ponerRecipiente(dentro); else if (dentro) ponerMuestra(id); else if (E.muestra === id) quitarMuestra();
      return;
    }
    if (Math.hypot(ev.clientX - g.x0, ev.clientY - g.y0) > 6) return;
    if (g.conocer) { const p = parteEn(ev); if (p && E.conocer) ficha(p); return; }
    tocarControl(g);
  };
  el.addEventListener("pointerup", soltar);
  el.addEventListener("pointercancel", (ev) => { if (gesto && ev.pointerId === gesto.id) { GIRO_CERO.soltar(); if (gesto.base) { llevaBase = null; E.lugar = 1; E.cargada = "guardada"; } gesto = null; arrastre = null; controles.enabled = true; E.agarrado = "nada"; cambio(); } });
}
function tocarControl(g) {
  if (g.muestra) {                                 // un toque no la mueve (14 dic): se lleva con el dedo
    const en = g.muestra === "vidrio_reloj" ? E.recipiente : E.muestra === g.muestra;
    aviso(en ? "Arrástrala del platillo de regreso a la mesa." : "Llévala con el dedo hasta el centro del platillo y suéltala.", 3000);
    return;
  }
  if (!enMesa()) { if (!carga3d) cargar(g.control === "cargar"); return; }
  if (g.control === "cargar") cargar(true);
  else if (g.control === "poner_muestra") { if (E.muestra !== "ninguna" || E.recipiente) aviso("Arrastra lo que está en el platillo de regreso a la mesa.", 3000); else limpiarPlatillo(); }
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
  girarPerilla(perillas.mover_10, E.jinete_10 * 72, `${E.jinete_10.toFixed(2)} g`, `Pesa de 10 gramos en ${E.jinete_10.toFixed(2)}`);
  girarPerilla(perillas.girar_cero, E.cero / 1.5 * 135, E.cero === 0 ? "centrada" : `${E.cero > 0 ? "+" : "−"}${(Math.abs(E.cero) / G_POR_VUELTA).toFixed(1)} vueltas`, `Perilla de cero a ${(E.cero / G_POR_VUELTA).toFixed(1)} vueltas del centro`);
  $("v-500").textContent = String(E.jinete_500); $("v-100").textContent = String(E.jinete_100);
}

// ---------------------------------------------------------------- vistas: normal ↔ lectura de cerca
function abrirOcular() {
  if (E.modo === "ocular") return;
  E.modo = "ocular"; limpiarAvisos();
  if (E.conocer) modoConocer(false);
  RES?.quitar();
  $("escena").hidden = true; $("ocular").hidden = false;
  cambio();
}
function cerrarOcular() {
  if (E.modo !== "ocular") return;
  E.modo = "normal"; limpiarAvisos();
  $("ocular").hidden = true; $("escena").hidden = false;
  ajustar(); cambio();
}

// ---------------------------------------------------------------- muestras (lista) y lectura real
function abrirCajon(v = true) {
  $("cajon").hidden = !v;
  if (!v) return;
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
  dibujarBrazos(c.getContext("2d"), c.width, c.height, { jinete_500: l.pesas[0], jinete_100: l.pesas[1], jinete_10: l.pesas[2], ang: 0 }, { suma: true, lupa: false });
  $("foto-pie").textContent = `${l.pesas[0]} g + ${l.pesas[1]} g + ${l.pesas[2]} g = ${l.lectura_g} g`;
  $("foto-nota").textContent = l.nota ? l.nota.charAt(0).toUpperCase() + l.nota.slice(1) + "." : L.resultado.lectura.como_se_lee;
  $("foto-otra").textContent = `Otra lectura (${(REAL.i % ls.length) + 1}/${ls.length})`;
}

// ---------------------------------------------------------------- UI y ciclo
function sincronizarUI(s) {
  const m = MUESTRAS[E.muestra];
  const que = m ? FORMAS[m.id].corto + (E.recipiente ? " en vidrio de reloj" : "") : E.recipiente ? "Vidrio de reloj" : "Platillo vacío";
  $("estado").textContent = `${que} · ${textoFiel(s)}`;
  $("b-laminilla").textContent = `Muestra: ${m ? FORMAS[m.id].corto : "ninguna"}`;
  $("o-laminilla-txt").textContent = m ? FORMAS[m.id].corto : "Muestra";
  $("o-suma").setAttribute("aria-pressed", String(E.suma));
  if (perillas.mover_10) sincronizarPerillas();
}
let tAnt = 0;
function cuadro(t) {
  const dt = Math.min(50, t - (tAnt || t)); tAnt = t;
  if (CAM && E.modo === "normal") CAM.revisar(t);
  if (viaje) {
    const k = Math.min(1, (t - viaje.t0) / viaje.dur), e = suave(k);
    camara.position.lerpVectors(viaje.p0, viaje.p1, e);
    const meta = new THREE.Vector3().lerpVectors(viaje.q0, viaje.q1, e);
    controles.target.copy(meta); camara.lookAt(meta);
    if (k >= 1) { viaje = null; quitarInercia(controles); }
    sucio = true;
  } else if (E.modo === "normal" && controles?.update()) sucio = true;
  if (carga3d) {
    const k = Math.min(1, (t - carga3d.t0) / carga3d.dur);
    E.lugar = carga3d.de + (carga3d.a - carga3d.de) * suave(k);
    if (k >= 1) terminarCarga();
    sucio = true;
  }
  if (panoAnim) sucio = true;
  if (L && fisica(dt, t, estado())) sucio = true;
  if (guiaActual?.cadaCuadro) sucio = true;       // «… durante N s»: el kit la evalúa en cada cuadro
  if (!sucio) return;
  sucio = false;
  const s = estado();
  if (GUIAME) {
    revisarErrores(s);
    GUIAME.evaluar(s);
    guiaActual = GUIAME.G.activa ? guiaDelPaso(s) : null;
    encuadrarPaso();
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
    renderer.render(escena, camara);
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
  if (s.carga === 0) return s.lectura === 0 && s.en_cero ? "Lista: platillo vacío, pesas en cero y fiel en la raya. Pon una muestra." : s.lectura > 0 ? "Sin nada en el platillo, regresa las pesas a cero." : "El fiel no marca cero: gira la perilla del cero hasta dejarlo en la raya.";
  if (s.en_cero) return "Equilibrio: suma los tres brazos y escribe la masa.";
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
  new ResizeObserver(() => { ajustar(); CAM?.limites(); if (E.modo === "normal" && !orbitado && !viaje) ponerCamara(poseVista(vistaNormal)); }).observe($("lienzo"));
  new ResizeObserver(cambio).observe(CAMPO_EL);
  controles = new OrbitControls(camara, renderer.domElement);
  Object.assign(controles, { enableDamping: true, enablePan: false, minDistance: 0.12, maxDistance: 2.2, maxPolarAngle: 1.5, rotateSpeed: 0.8 });
  controles.addEventListener("start", () => { orbitado = true; });
  SENAL = crearSenal({ contenedor: $("escena"), camara, lienzo: renderer.domElement });
  CAM = crearCamara({ camara, controles, lienzo: renderer.domElement, mallas: () => tocables, volver: () => irA(E.lugar ? "guardada" : "completa"),
    lejos: () => { const p = poseVista(E.lugar || vistaNormal === "guardada" ? "guardada" : "completa"); return p.p.distanceTo(p.t); },   // el tope: la vista a la que regresa «Ver todo» (no la más lejana de todas)
    marco: true, cambio, activo: () => E.modo === "normal" && !viaje && !gesto, libre: (ev) => !bajoElDedo(ev) && !(E.conocer && parteEn(ev)) });
  irA("completa", true);
  conectarToques(); conectarCampo(); crearConsola();
  const sinModelo = (e) => { $("cargando").textContent = "No se pudo cargar la balanza."; registrarError(e); };
  Promise.all([modeloPrevio, datosPrevios]).then(([buf, datos]) => {
    L = datos;
    MUESTRAS = Object.fromEntries(L.resultado.muestras.filter((m) => m.masa_g != null && FORMAS[m.id]).map((m) => [m.id, m]));
    RECIPIENTE = L.resultado.recipiente;
    window.__balanza.L = L;
    new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parse(buf, "", (g) => {
      escena.add(g.scene);
      prepararModelo(g.scene);
      prepararKit();
      $("cargando").hidden = true;
      cambio();
      limitarTexturas(escena, CAL.p.texturas);
      if (CAL.p.contornoMin > 0) contornosChicos(escena, CAL.p.contornoMin);   // calidad ligera: piezas chicas sin contorno
      document.dispatchEvent(new Event("balanza-listo"));
      bienvenida({ clave: "balanza-bienvenida-v1", pieza: "una pesa, la perilla del cero o una muestra" });
    }, sinModelo);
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
$("resumen-nueva").addEventListener("click", () => { sesion.reiniciar(); abrirResumen(true); });
$("aviso-cerrar").addEventListener("click", limpiarAvisos);
$("b-sonido").addEventListener("click", () => { const on = alternarSonido(); $("b-sonido").dataset.activo = String(on); $("b-sonido").setAttribute("aria-label", on ? "Silenciar" : "Activar sonido"); });
addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!$("respuesta").hidden) abrirRespuesta(false); else if (!$("cajon").hidden) abrirCajon(false); else if (!$("foto-tarjeta").hidden) abrirFoto(false); else if (E.modo === "ocular") cerrarOcular();
});

// solo para capturas y pruebas automáticas
window.__balanza = {
  // blindaje (pruebas): sonda de la vista 3D recién dibujada y si el campo debe verse en este momento
  sonda3d: () => { renderer.render(escena, camara); return vista3d(performance.now(), true).ultima; },
  campoDebe: () => vigia.debe(),
  E, estado, abrirOcular, cerrarOcular, ponerMuestra, quitarMuestra, ponerRecipiente, moverPesa, moverCero, cargar, limpiarPlatillo, responder,
  abrirGuia, abrirCajon, abrirFoto, abrirRespuesta, modoConocer, ficha, abrirRecorrido, irA, irParte, abrirResumen, aviso,
  guia: () => ({ activa: GUIAME?.G.activa, paso: GUIAME?.G.paso, de: pasosGuia.length, id: pasosGuia[GUIAME?.G.paso]?.id || null, control: guiaActual?.control || null }),
  irPaso(k) { GUIAME.G.paso = k; GUIAME.G.marcados = k; cambio(); },
  prueba: () => PRUEBA, reto: () => RETO?.id, sesion: () => JSON.parse(JSON.stringify(sesion.datos())), seleccion: () => RES?.actual()?.nombre || null,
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
  aLaVista() {
    const g = guiaActual;
    if (!g || E.modo !== "normal") return null;
    const ms = mallasFlecha(g); if (!ms) return null;
    const muestra = g.id === "poner" ? "piedra" : g.id === "quitar" ? E.muestra : null;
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
  pantallaMesa() { camara.updateMatrixWorld(); return aPantalla(new THREE.Vector3(0, 0.02, 0)); },   // adonde se lleva la balanza guardada
  // ¿se ve la muestra en el platillo? apoyo (mm sobre la cara del platillo o del vidrio), radio, tamaño y escala; y en
  // pantalla, con rayos por una rejilla de 2 px sobre su caja: `silueta` (px² que ocuparía sola) y `vista` (px² donde
  // es lo primero que encuentra el rayo y no hay botones encima). El vidrio de otro objeto no tapa.
  muestras: () => Object.keys(objetos),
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
    const lienzo = renderer.domElement.getBoundingClientRect(), P = 2;
    let silueta = 0, vista = 0, botones = 0, tapa = "";
    for (let y = Math.max(lienzo.top, y0); y <= Math.min(lienzo.bottom - 1, y1); y += P) for (let x = Math.max(lienzo.left, x0); x <= Math.min(lienzo.right - 1, x1); x += P) {
      rayo({ clientX: x, clientY: y });
      if (!rc.intersectObjects(mallas, false).length) continue;
      silueta++;
      const encima = document.elementFromPoint(x, y);
      if (encima !== renderer.domElement) { botones++; tapa ||= encima?.id || String(encima?.className || encima?.tagName); continue; }
      const h = rc.intersectObject(escena, true).find((h) => solida(h.object) && (muestraDe(h.object) === id || h.object.material.userData.tipo !== "vidrio"));
      if (h && muestraDe(h.object) === id) vista++;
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
  listo: () => !!GUIAME, cambio, sonido: sonidoActivo,
  cam: () => camara.position.toArray().map((v) => +v.toFixed(5)),
  finos: () => Object.fromEntries(Object.entries(FINOS).map(([c, F]) => [c, { visible: F.visible(), cerca: F.cerca }])),
  cortadas: () => CAM.cortadas({ objetos: [...tocables, ...Object.values(objetos)] }),
  camaraKit: () => CAM, ponerCam(p, t) { camara.position.set(...p); if (t) controles.target.set(...t); controles.update(); orbitado = true; cambio(); },
  objetivo: () => controles.target.toArray(), vista: () => vistaNormal,
  nodoEn: (x, y) => { const h = bajoElDedo({ clientX: x, clientY: y }); return h ? h.nodo || h.muestra : null; },
  pintarCampo, quieto: () => E.fiel_quieto && !carga3d && !viaje,
};
if (CAPTURA && CAPTURA !== "frio") iniciar();            // «frio»: con la portada, como un arranque real
