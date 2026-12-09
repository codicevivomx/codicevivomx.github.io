// Termómetro de laboratorio, hecho con el kit (../kit/), como la balanza. Arma el montaje con cuatro modelos del carril C
// (../../modelos/<id>/): soporte.glb (base, varilla, anillo con tela y pinza), vaso.glb sobre la tela, mechero.glb debajo
// y termometro.glb (Brannan LAB010, sin marca) en la pinza. El eje del anillo es el origen común (x = z = 0).
// Datos (partes, controles, Guíame, cuidado, errores, preguntas y retos): termometro.json, copia de
// plantilla/datos-instrumentos/termometro.json, leído por ../kit/datos.js.
//
// Se usa como el de verdad: se baja con la pinza hasta que el bulbo quede dentro del agua sin tocar el vaso, la columna
// tarda en llegar, se lee con los ojos a la altura de la punta (paralaje), el mechero calienta el agua hasta que hierve
// y se anota la curva. Las condiciones de pasos, errores y retos están en el archivo de datos y las evalúa el kit; aquí
// va la física, el montaje, los gestos, el dibujo de la lectura y los sonidos.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { crearCamara, quitarInercia } from "../kit/camara.js";
import { crearSenal } from "../kit/senal.js";
import { bienvenida } from "../kit/bienvenida.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { materialNPR, contorno, materialRealce, uSolVista, uAtenuar } from "../kit/npr.js";
import { bucle, sonar, alternarSonido, sonidoActivo, vibrar } from "../kit/sonido.js";
import { cargarDatos } from "../kit/datos.js";
import { compilar } from "../kit/condicion.js";
import { crearResaltado, llenarFicha } from "../kit/resaltado.js";
import { crearGuiame } from "../kit/guiame.js";
import { crearPrueba } from "../kit/prueba.js";
import { crearSesion, filasResumen, llenarResumen } from "../kit/evidencia.js";
import { dibujarLectura } from "./lectura.js";
import { instalarAvisos, reportar } from "../kit/aviso-error.js";
import { vigilarNegro, vigilarVista3d } from "../kit/lienzo-seguro.js";
instalarAvisos("termómetro");

const $ = (id) => document.getElementById(id);
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
const suave = (k) => k * k * (3 - 2 * k);
const CAPTURA = new URLSearchParams(location.search).get("captura");
const MODELOS = ["termometro", "soporte", "vaso", "mechero"];
const modelosPrevios = MODELOS.map((n) => fetch(`${n}.glb`).then((r) => { if (!r.ok) throw new Error(`modelo ${n}`); return r.arrayBuffer(); }));
const datosPrevios = cargarDatos("termometro.json");

// ---------------------------------------------------------------- medidas (termometro.json → movimientos y fisica)
const MM = 0.001;
const ALTO_MAX = 105;             // mm: la punta del bulbo sobre el fondo del vaso, con la pinza hasta arriba (fuera del agua)
const AGARRE = 0.282;             // m desde la punta: la pinza lo toma arriba de la escala (que llega a 0.275)
const ANILLO_Y = 0.211;           // m: el anillo se baja para que la flama azul toque la tela
const SEG_POR_MIN = 8;            // tiempo acelerado: un minuto de la práctica = 8 s
const MEDIA_VIDA = 3;             // s: la columna recorre la mitad de lo que le falta cada 3 s (ilustrativo)
const DEDO_C = 34, CORTADA_C = 4;
const AGUA_LLAVE = 20;
const ESTUCHE = new THREE.Vector3(0.13, 0, 0.13), ORILLA_Z = 0.24;

const E = {
  alto: ALTO_MAX, sujeto: "pinza", volumen_del_vaso: 200, temperatura_del_agua: 23, hielo: 0, llave: 0, tipo_de_flama: "apagada",
  real: 23, temperatura_del_bulbo: 23, ojos: 80, columna_cortada: false, revisado: false, avisado: false, dedo_en_bulbo: false,
  respondio: false, anotando: false, respuesta: "nada", respuestas_dadas: 0, lecturas_bien: 0, lecturas_anotadas: 0,
  lecturas_en_ebullicion: 0, toco_el_vaso: false, en_la_orilla: false, enfriado_al_aire: true, guardado: false,
  errores_de_paralaje: 0, errores_de_cuidado: 0, minuto: 0, estable: true, estrellado: false, anotaciones: [], minAnotado: -1,
  ambiente: 23, ebullicion: 93, ojosMeta: null,
  modo: "normal", conocer: false,
};
const PAGINA0 = { ...E };
let L = null, TEMPS = { llave: AGUA_LLAVE, tibia: 40, hielo: 0 };

// el estado para las condiciones del archivo de datos: sus variables + las derivadas (bulbo_dentro, hirviendo…)
function estado() {
  const inm = inmersion(), s = {};
  for (const k of Object.keys(L?.inicial || {})) if (k in E) s[k] = E[k];
  Object.assign(s, {
    lectura: lectura(), temperatura_del_bulbo: E.temperatura_del_bulbo, inmersion_mm: inm, toca: tocaFondo() ? "fondo" : "nada",
    estable: E.estable, respondio: E.respondio, anotando: E.anotando, respuesta: E.respuesta, sujeto: E.sujeto, ojos: E.ojos,
  });
  return L ? L.derivar(s) : s;
}
const lectura = () => +(E.real + (E.columna_cortada ? CORTADA_C : 0)).toFixed(2);
// mm de agua sobre el fondo interior del vaso (tabla nivel_por_volumen de vaso.json)
const NIVEL = [[0, 0.0026], [25, 0.01084], [50, 0.01852], [75, 0.02619], [100, 0.03387], [125, 0.04154], [150, 0.04922], [175, 0.05689], [200, 0.06457], [225, 0.07224], [250, 0.07992], [275, 0.08747]];
function nivelY(mL) {
  for (let i = 1; i < NIVEL.length; i++) if (mL <= NIVEL[i][0]) { const [a, ya] = NIVEL[i - 1], [b, yb] = NIVEL[i]; return ya + (yb - ya) * (mL - a) / (b - a); }
  return NIVEL[NIVEL.length - 1][1];
}
const aguaMm = () => (E.volumen_del_vaso > 0 ? (nivelY(E.volumen_del_vaso) - NIVEL[0][1]) / MM : 0);
const inmersion = () => (E.sujeto === "pinza" ? +Math.max(0, aguaMm() - E.alto).toFixed(1) : 0);
const tocaFondo = () => E.sujeto === "pinza" && E.alto <= 0.5;
const calentando = () => E.tipo_de_flama === "azul" && E.volumen_del_vaso > 0;
const hirviendo = () => calentando() && E.temperatura_del_agua >= E.ebullicion - 0.05;

// ---------------------------------------------------------------- escena
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: CAPTURA === "portada" });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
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
const vPunta = new THREE.Vector3();
function puntaColumna() {                         // la punta de la columna, en el mundo
  const t = partes.termometro;
  t.updateMatrixWorld(true);
  return vPunta.set(0, 0.085 + (limitar(lectura(), -10, 110) + 10) * 0.0015833, 0.0013).applyMatrix4(t.matrixWorld);
}
function poseVista(n) {
  const fija = (t, d, tam, cel) => { const tt = new THREE.Vector3(...t); return { p: tt.clone().addScaledVector(new THREE.Vector3(...d).normalize(), distPara(camara.aspect < 1 && cel || tam)), t: tt }; };
  if (n === "completa") return fija([0.03, 0.31, 0.03], [0.42, 0.32, 1], 0.33, 0.37);
  if (n === "mechero") return fija([0.03, 0.17, 0.02], [0.55, 0.15, 1], 0.12);
  if (n === "estuche") return fija([ESTUCHE.x, 0.03, ESTUCHE.z], [0.1, 1.2, 1], 0.17);
  if (!partes.termometro) return fija([0.03, 0.3, 0.02], [0.42, 0.32, 1], 0.33);
  if (n === "bulbo") { const t = partes.termometro.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.03, 0)); return { p: t.clone().addScaledVector(new THREE.Vector3(0.35, 0.25, 1).normalize(), distPara(0.06)), t }; }
  // columna: de frente a la escala, con los ojos a la altura que diga el control «mirar»
  const t = puntaColumna().clone();
  return { p: t.clone().add(new THREE.Vector3(0, E.ojos * MM, distPara(0.045))), t };
}
function ponerCamara(pose) { camara.position.copy(pose.p); if (controles) { controles.target.copy(pose.t); controles.update(); } camara.lookAt(pose.t); }
function viajar(pose, dur) { if (!dur) { ponerCamara(pose); viaje = null; return; } viaje = { t0: performance.now(), dur, p0: camara.position.clone(), p1: pose.p, q0: controles.target.clone(), q1: pose.t }; }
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

// ---------------------------------------------------------------- el montaje
const partes = {}, tocables = [], zonas = [], realces = {}, BASE = {};
// lo que hace cada pieza al tocarla o arrastrarla
function controlDeNombre(n) {
  if (!n) return null;
  if (n.startsWith("termometro") || n.startsWith("soporte_pinza") || n === "estuche") return "termo";
  if (n.startsWith("vaso")) return "servir";
  if (n.startsWith("mechero")) return "encender";
  return null;
}
// contorno de la guía por control (lo que se resalta en el 3D)
const REALCE = { conocer: ["termometro"], mirar: ["termometro"], leer: ["termometro"], anotar: ["termometro"], sujetar: ["termometro"], bajar: ["termometro", "soporte_pinza"], guardar: ["termometro", "estuche"], servir: ["vaso_cuerpo"], encender: ["mechero_llave_gas", "mechero_base"] };
let FICHAS = [], fichaActual = null;
let raizT = null, liquido = null, liquidoTope = 0.09, pisoVaso = 0, telaY = 0, baseY = 0;
const flamas = [], burbujas = [], hielos = [];
let mano = null, dedo = null, estuche = null;

function parteDe(o) {
  while (o) { if (FICHAS.some((f) => f.nodo === o.name)) return o.name; o = o.parent; }
  return null;
}
function nombreDe(o) { while (o) { if (o.name && (partes[o.name] || o.name === "estuche")) return o.name; o = o.parent; } return null; }
function cajaPropia(nodo) {                       // la caja de las mallas del nodo, sin las de sus nodos hijos con nombre
  const c = new THREE.Box3();
  nodo.updateMatrixWorld(true);
  nodo.traverse((o) => { if (o.isMesh && nombreDe(o.parent) === nodo.name) c.expandByObject(o); });
  return c;
}
const tipoDe = (o) => o.material?.userData?.tipo;

function prepararModelos(gs) {
  const [gT, gS, gV, gM] = gs;
  for (const g of gs) { escena.add(g); g.traverse((o) => { if (/^(termometro|soporte|vaso|mechero)/.test(o.name)) partes[o.name] = o; }); }
  for (const c of Object.keys(REALCE)) realces[c] = { material: materialRealce(), mallas: [] };
  const mallas = [];
  for (const g of gs) g.traverse((o) => { if (o.isMesh) mallas.push(o); });
  for (const o of mallas) {
    const m0 = o.material, nombre = nombreDe(o);
    o.material = materialNPR(m0);
    const tipo = tipoDe(o);
    if (tipo === "flama") {                       // el kit aún no tiene flama: emisiva, aditiva, sin sombra
      o.material = new THREE.MeshBasicMaterial({ color: "#" + m0.userData.cv_hex, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false });
      o.material.userData.tipo = "flama";
      o.raycast = () => {};
      continue;
    }
    if (tipo === "liquido") {                     // ni líquido: el agua translúcida la pone la página
      o.material.transparent = true; o.material.depthWrite = false; o.material.uniforms.uOpacidad.value = 0.5;
      o.renderOrder = 1; o.raycast = () => {};
      continue;
    }
    tocables.push(o);
    if (nombre && (tipo === "toon" || tipo === "metal" || tipo === "coral")) contorno(o, 0.0007);
    for (const [c, ns] of Object.entries(REALCE)) {
      if (tipo === "vidrio" || !ns.some((n) => { let p = o; while (p) { if (p.name === n) return true; p = p.parent; } return false; })) continue;
      const r = contorno(o, 0.0017, realces[c].material); r.visible = false; r.renderOrder = 2; realces[c].mallas.push(r);
    }
  }
  for (const n of Object.keys(partes)) BASE[n] = { p: partes[n].position.clone(), q: partes[n].quaternion.clone() };
  // el soporte sobre la mesa; el anillo bajado a su altura
  gS.updateMatrixWorld(true);
  const cajaS = new THREE.Box3().setFromObject(gS);
  gS.position.y = -cajaS.min.y;
  partes.soporte_anillo.position.y = ANILLO_Y;
  gS.updateMatrixWorld(true);
  telaY = cajaPropia(partes.soporte_tela).max.y;
  baseY = cajaPropia(partes.soporte_base).max.y;
  // el vaso en la tela, el mechero en la base (su llave de gas, en la mesa)
  gV.position.set(0, telaY, 0);
  pisoVaso = telaY + NIVEL[0][1];
  gM.position.set(0, baseY, 0);
  partes.mechero_llave_gas.position.y = BASE.mechero_llave_gas.p.y - baseY;
  liquido = partes.vaso_liquido;
  gV.updateMatrixWorld(true);
  liquidoTope = new THREE.Box3().setFromObject(liquido).max.y - telaY;
  for (const n of ["vaso_arena", "vaso_sal"]) partes[n].visible = false;
  partes.mechero_flama_amarilla.visible = false;
  for (const n of ["mechero_flama_azul", "mechero_flama_cono"]) flamas.push(partes[n]);
  raizT = partes.termometro;
  // la mesa y el estuche del termómetro
  const mesa = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.002, 0.52), materialNPR({ name: "mesa_t", userData: { cv_tipo: "toon", cv_hex: "C9CFD8" } }));
  mesa.position.set(0.03, -0.0011, -0.02);
  escena.add(mesa);
  estuche = new THREE.Group(); estuche.name = "estuche";
  const matE = materialNPR({ name: "estuche_t", userData: { cv_tipo: "toon", cv_hex: "2F4A6B" } }), matF = materialNPR({ name: "estuche_fondo", userData: { cv_tipo: "toon", cv_hex: "D9D2C3" } });
  for (const [w, h, d, x, y, z, m] of [[0.33, 0.004, 0.034, 0, 0.002, 0, matE], [0.322, 0.001, 0.026, 0, 0.0045, 0, matF], [0.33, 0.014, 0.004, 0, 0.007, 0.015, matE], [0.33, 0.014, 0.004, 0, 0.007, -0.015, matE], [0.004, 0.014, 0.034, 0.163, 0.007, 0, matE], [0.004, 0.014, 0.034, -0.163, 0.007, 0, matE]]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); if (m === matE) contorno(b, 0.0006); estuche.add(b); tocables.push(b);
  }
  estuche.position.copy(ESTUCHE);
  escena.add(estuche);
  // la mano (cuando lo sacan para verlo) y el dedo en el bulbo
  const piel = materialNPR({ name: "piel_t", userData: { cv_tipo: "toon", cv_hex: "D9A07A" } });
  mano = new THREE.Group();
  for (const [x, z, r] of [[-0.008, 0.006, 0.4], [0.008, 0.006, -0.4], [0, -0.008, 0]]) {
    const d = new THREE.Mesh(new THREE.CapsuleGeometry(0.0055, 0.024, 4, 10), piel); d.position.set(x, 0.29, z); d.rotation.z = r; contorno(d, 0.0006); mano.add(d);
  }
  mano.visible = false; raizT.add(mano);
  dedo = new THREE.Mesh(new THREE.CapsuleGeometry(0.0062, 0.03, 4, 10), piel);
  dedo.position.set(0, 0.008, 0.012); dedo.rotation.x = Math.PI / 2; contorno(dedo, 0.0006); dedo.visible = false; raizT.add(dedo);
  // zonas de toque invisibles: el termómetro mide 6.5 mm de grueso
  const invisible = new THREE.MeshBasicMaterial({ visible: false });
  const zt = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.31, 10), invisible); zt.position.y = 0.152; zt.userData.nombre = "termometro_cuerpo"; raizT.add(zt); zonas.push(zt);
  const zl = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), invisible); zl.userData.nombre = "mechero_llave_palanca"; partes.mechero_llave_palanca.add(zl); zonas.push(zl);
  // burbujas al hervir y cubos de hielo
  const matB = new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.6, depthWrite: false });
  for (let i = 0; i < 16; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.0009 + (i % 3) * 0.0005, 8, 6), matB); b.userData = { x: Math.cos(i * 2.4) * 0.024 * ((i % 4) / 4 + 0.3), z: Math.sin(i * 2.4) * 0.024 * ((i % 4) / 4 + 0.3), f: (i * 0.37) % 1 }; b.visible = false; b.renderOrder = 2; escena.add(b); burbujas.push(b); }
  const matH = materialNPR({ name: "hielo_t", userData: { cv_tipo: "vidrio", cv_hex: "EEF7FF" } });
  for (let i = 0; i < 4; i++) { const h = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.014, 0.016), matH); h.rotation.set(0.3 * i, 0.7 * i, 0.2); h.userData = { x: [-0.016, 0.014, -0.004, 0.019][i], z: [0.012, 0.01, -0.017, -0.01][i] }; h.visible = false; escena.add(h); hielos.push(h); }
}

// dónde va el termómetro: en la pinza, en la mano, en su estuche o rodando por la orilla (con traslado suave)
let traslado = null, rodar = null;
function poseTermo(s = E.sujeto) {
  if (s === "pinza") return { p: new THREE.Vector3(0, pisoVaso + E.alto * MM, 0), r: new THREE.Euler(0, 0, 0) };
  if (s === "mano") return { p: new THREE.Vector3(0.05, pisoVaso + 0.12, 0.13), r: new THREE.Euler(0.12, 0, -0.18) };
  return { p: new THREE.Vector3(ESTUCHE.x - 0.152, 0.0095, ESTUCHE.z), r: new THREE.Euler(0, 0, -Math.PI / 2) };
}
function trasladar(a, dur = 650) {
  const de = { p: raizT.position.clone(), q: raizT.quaternion.clone() };
  E.sujeto = a; traslado = { t0: performance.now(), dur, de };
  cambio();
}
const qTmp = new THREE.Quaternion();
function actualizarModelo(t) {
  if (!raizT) return;
  const s = estado();
  // el termómetro
  let pose = poseTermo();
  if (rodar) {                                     // en la orilla: rueda hacia el borde y cae
    const k = Math.min(1, (t - rodar.t0) / 1600);
    const z = ESTUCHE.z + (ORILLA_Z - ESTUCHE.z) * Math.min(1, k * 1.6), caida = Math.max(0, k * 1.6 - 1) / 0.6;
    pose = { p: new THREE.Vector3(0.03, 0.0035 - 0.25 * caida * caida, z + 0.04 * caida), r: new THREE.Euler(k * 9, 0, -Math.PI / 2) };
    if (k >= 1) terminarRodar();
  }
  qTmp.setFromEuler(pose.r);
  if (traslado) {
    const k = Math.min(1, (t - traslado.t0) / traslado.dur), e = suave(k);
    raizT.position.lerpVectors(traslado.de.p, pose.p, e);
    raizT.position.y += Math.sin(k * Math.PI) * 0.04;
    raizT.quaternion.slerpQuaternions(traslado.de.q, qTmp, e);
    if (k >= 1) { traslado = null; sonar.pinza(); }
  } else { raizT.position.copy(pose.p); raizT.quaternion.copy(qTmp); }
  mano.visible = E.sujeto === "mano" && !traslado;
  dedo.visible = E.dedo_en_bulbo;
  // la pinza sigue al termómetro (si está en ella); si no, se queda donde quedó
  if (E.sujeto === "pinza" && !traslado) partes.soporte_pinza.position.y = raizT.position.y + AGARRE - partes.soporte.position.y;
  // la columna: escala con la lectura
  partes.termometro_columna.scale.y = (0.085 + (limitar(s.lectura, -10, 110) + 10) * 0.0015833 - 0.015) / (0.275 - 0.015);
  // el agua: el interior del vaso escalado hasta el nivel
  liquido.visible = E.volumen_del_vaso > 0;
  liquido.scale.y = Math.max(0.001, (nivelY(E.volumen_del_vaso) - NIVEL[0][1]) / (liquidoTope - NIVEL[0][1]));
  const sup = pisoVaso + aguaMm() * MM;
  // la flama
  const prendida = E.tipo_de_flama === "azul";
  for (const f of flamas) { f.visible = prendida; f.scale.set(1 + 0.03 * Math.sin(t / 70), 1 + 0.05 * Math.sin(t / 53), 1 + 0.03 * Math.cos(t / 61)); }
  partes.mechero_llave_palanca.rotation.y = prendida ? -Math.PI / 2 : 0;
  // burbujas: pocas desde los 80 °C, muchas al hervir
  const nb = E.volumen_del_vaso > 0 && calentando() ? Math.round(16 * limitar((E.temperatura_del_agua - 80) / (E.ebullicion - 80), 0, 1)) : 0;
  burbujas.forEach((b, i) => {
    b.visible = i < nb;
    if (!b.visible) return;
    const f = (b.userData.f + t / 1400) % 1;
    b.position.set(b.userData.x, pisoVaso + 0.003 + (sup - pisoVaso - 0.004) * f, b.userData.z);
  });
  hielos.forEach((h, i) => { h.visible = E.hielo > 0 && E.volumen_del_vaso > 0 && i < Math.ceil(E.hielo / 0.75); h.position.set(h.userData.x, sup - 0.003, h.userData.z); });
}

// ---------------------------------------------------------------- física: el agua se calienta y la columna la sigue
let tBulbo = 23, historia = [];
function pasoAgua(dtMin) {
  if (E.volumen_del_vaso <= 0) return;
  let T = E.temperatura_del_agua;
  if (E.hielo > 0) {                               // mientras haya hielo, el agua se queda en 0 °C
    E.hielo = Math.max(0, E.hielo - dtMin * (calentando() ? 1 : 0.06));
    T = 0;
  } else if (calentando()) T = Math.min(E.ebullicion, 110 - (110 - T) * Math.exp(-dtMin / 5));
  else T = E.ambiente + (T - E.ambiente) * Math.exp(-dtMin / 25);
  E.temperatura_del_agua = T;
}
function objetivoBulbo() {
  const aire = E.ambiente;
  if (E.dedo_en_bulbo) return DEDO_C;
  if (E.sujeto !== "pinza" || E.volumen_del_vaso <= 0) return aire;
  const inm = inmersion(), frac = limitar(inm / 14, 0, 1), T = E.temperatura_del_agua;
  let agua = T - (inm < 76 ? 2 * ((76 - inm) / 76) * (T - aire) / (100 - aire) : 0);
  if (tocaFondo() && calentando()) agua = T + 6;   // mide el vidrio caliente
  return aire + (agua - aire) * frac;
}
function fisica(dt, t) {
  const pausa = !$("respuesta").hidden;
  if (pausa) return false;
  const h = dt / 1000, antes = E.real, aguaAntes = E.temperatura_del_agua;
  if (calentando() || E.minuto > 0) E.minuto += calentando() ? h / SEG_POR_MIN : 0;
  pasoAgua(calentando() ? h / SEG_POR_MIN : h / 60);   // el tiempo solo se acelera con la flama
  const obj = objetivoBulbo();
  tBulbo = obj; E.temperatura_del_bulbo = obj;
  E.real += (obj - E.real) * (1 - Math.pow(0.5, h / MEDIA_VIDA));
  if (Math.abs(obj - E.real) < 0.004) E.real = obj;
  historia.push([t, E.real]);                     // estable: la columna cambió menos de 0.2 °C en los últimos 3 s
  while (historia.length > 2 && historia[1][0] <= t - 3000) historia.shift();
  E.estable = t - historia[0][0] >= 2900 ? Math.abs(E.real - historia[0][1]) < 0.2 : historia.every(([, r]) => Math.abs(r - E.real) < 0.05) && Math.abs(obj - E.real) < 0.05;
  if (E.real > 35) E.enfriado_al_aire = false;
  else if (inmersion() === 0 && Math.abs(E.real - E.ambiente) < 2) E.enfriado_al_aire = true;
  if (tocaFondo() && calentando()) E.toco_el_vaso = true;
  if (E.ojosMeta !== null) {                       // la vista baja sola a nivel (consecuencia de la paralaje)
    const d = E.ojosMeta - E.ojos, paso = 160 * h;
    E.ojos = Math.abs(d) <= paso ? E.ojosMeta : E.ojos + Math.sign(d) * paso;
    if (E.ojos === E.ojosMeta) E.ojosMeta = null;
    return true;
  }
  return Math.abs(E.real - antes) > 1e-4 || Math.abs(E.temperatura_del_agua - aguaAntes) > 1e-5 || calentando() || E.dedo_en_bulbo;
}
function esperarMinuto() {
  if (E.volumen_del_vaso <= 0) { aviso("El vaso está vacío: sirve agua primero."); return; }
  if (!calentando() && E.minuto === 0) { aviso("Enciende el mechero: la tabla cuenta desde que se enciende."); return; }
  const m0 = Math.floor(E.minuto);
  pasoAgua(m0 + 1 - E.minuto); E.minuto = m0 + 1;
  tocoAlgo(); sonar.interruptor();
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

let ERRORES = [];
const TEXTO_ERROR = {
  toca_el_fondo: () => "¡El bulbo toca el fondo! Mide el vidrio caliente, no el agua: la columna brinca. Súbelo un poco.",
  medio_sumergido: () => "Con el bulbo casi fuera del agua marca el aire, no el agua. Bájalo: el bulbo entero dentro.",
  paralaje: (s) => `Leíste con los ojos ${s.ojos > 0 ? "arriba" : "abajo"} de la columna: la raya parece otra. Mira cómo cambia al bajar a nivel.`,
  leer_antes: () => "La columna todavía se mueve: espera a que se detenga para leer.",
  sacarlo_para_leer: () => "Fuera del agua la columna ya está bajando: esa lectura no es la del agua. Regrésalo y léelo dentro.",
  tocar_el_bulbo: () => "¡Tu dedo calienta el bulbo! La columna sube hacia 34 °C. Tómalo por arriba, nunca por el bulbo.",
  choque_termico: () => "¡Crac! Lo metiste caliente al agua fría: el vidrio del bulbo se estrelló. Déjalo enfriar al aire antes.",
  orilla: () => "Acostado en la orilla rueda… y cae. Se rompió: no recojas el vidrio con la mano, avisa. Déjalo en su estuche.",
  columna_cortada: () => "La columna está cortada (tiene un hueco): marca varios grados de más. No midas con él: avisa.",
};
const BLOQUEAN = ["sacarlo_para_leer", "medio_sumergido", "paralaje", "leer_antes", "columna_cortada"];
function revisarErrores(s, alResponder = false) {
  for (const e of ERRORES) {
    const pasa = (alResponder || !BLOQUEAN.includes(e.id)) && !!e.f(s);   // los de lectura, solo al responder
    if (pasa && !e.activo) {
      if (e.cuenta) { sesion.error(e.id); E.errores_de_cuidado++; }
      if (!BLOQUEAN.includes(e.id)) { aviso(TEXTO_ERROR[e.id]?.(s) || e.consecuencia); vibrar(30); }
      if (e.id === "toca_el_fondo") sonar.vidrio();
      if (e.id === "choque_termico") { E.estrellado = true; sonar.crujido(); }
      if (e.id === "paralaje") { E.errores_de_paralaje++; E.ojosMeta = 0; sonar.pinza(); }
      cambio();
    }
    e.activo = pasa;
  }
}

// ---------------------------------------------------------------- reglas (lo que la mano cambia)
function tocoAlgo() { E.respondio = false; E.anotando = false; cambio(); }
function moverAlto(mm, soltar = false) {
  if (E.sujeto !== "pinza") return;
  const v = +limitar(mm, 0, ALTO_MAX).toFixed(1);
  if (v === E.alto) return;
  if (Math.floor(v / 5) !== Math.floor(E.alto / 5)) sonar.trinquete(0.3);
  if (v === 0 && E.alto > 0) { sonar.vidrio(); vibrar(15); }
  E.alto = v; tocoAlgo();
  if (soltar) cambio();
}
function sujetar() {                               // tocar el termómetro: estuche → pinza → mano → pinza; fuera del agua → estuche
  if (traslado || rodar) return;
  if (E.sujeto === "mesa") { E.guardado = false; E.en_la_orilla = false; E.alto = ALTO_MAX; trasladar("pinza"); }
  else if (E.sujeto === "mano") trasladar("pinza");
  else if (inmersion() > 0) { trasladar("mano"); aviso("Lo sacaste del agua: la columna ya empezó a bajar. Se lee dentro del líquido.", 3500); }
  else guardarEnEstuche();
  tocoAlgo();
}
function guardarEnEstuche() {
  if (traslado || rodar) return;
  if (E.sujeto === "pinza" && inmersion() > 0) { aviso("Primero súbelo fuera del agua."); return; }
  if (!E.enfriado_al_aire) { aviso("Todavía está caliente: déjalo enfriar al aire antes de guardarlo."); return; }
  E.en_la_orilla = false; E.guardado = true; E.estrellado = false;
  if (E.sujeto !== "mesa") trasladar("mesa"); else cambio();
}
function dejarEnOrilla() {
  if (traslado || rodar) return;
  E.guardado = false; E.sujeto = "mesa"; E.en_la_orilla = true;
  rodar = { t0: performance.now() };
  cambio();
}
function terminarRodar() { rodar = null; sonar.crujido(); vibrar(40); cambio(); }
function servir(mL = 50, temp = AGUA_LLAVE) {
  if (E.volumen_del_vaso >= 250) { aviso("Ya tiene 250 mL: con más se derrama al hervir."); return; }
  const v = Math.min(250, E.volumen_del_vaso + mL), dentro = v - E.volumen_del_vaso;
  E.temperatura_del_agua = E.volumen_del_vaso > 0 ? (E.temperatura_del_agua * E.volumen_del_vaso + temp * dentro) / v : temp;
  E.volumen_del_vaso = v; sonar.servir(); vibrar(8); tocoAlgo();
}
function llenar(tipo) {                            // la lista «Vaso»: vaciar, o 200 mL de la llave, tibia o con hielo
  if (calentando()) { aviso("Apaga el mechero antes de cambiar el agua."); return; }
  E.anotaciones = []; E.minAnotado = -1; E.minuto = 0; E.lecturas_anotadas = 0; E.lecturas_en_ebullicion = 0;
  if (tipo === "vaciar") { E.volumen_del_vaso = 0; E.hielo = 0; E.temperatura_del_agua = E.ambiente; }
  else { E.volumen_del_vaso = 200; E.temperatura_del_agua = TEMPS[tipo]; E.hielo = tipo === "hielo" ? 3 : 0; }
  sonar.vidrio(); tocoAlgo();
}
function mechero(v = E.tipo_de_flama !== "azul") {
  if (v && E.volumen_del_vaso <= 0) { aviso("Primero pon agua en el vaso: el vidrio vacío se estrella con la flama."); return; }
  E.tipo_de_flama = v ? "azul" : "apagada"; E.llave = v ? 90 : 0;
  sonar.interruptor(); vibrar(12); tocoAlgo();
}
function moverOjos(d) { E.ojosMeta = null; E.ojos = limitar(Math.round((E.ojos + d) * 10) / 10, -120, 120); tocoAlgo(); }

// la respuesta escrita: «leer» (Guíame, retos) o «anotar» (la tabla por minuto)
const RESP = { modo: "leer" };
function abrirRespuesta(v = true, modo = "leer") {
  $("respuesta").hidden = !v;
  if (!v) { cambio(); return; }
  RESP.modo = modo;
  $("respuesta-titulo").textContent = modo === "anotar" ? `Minuto ${Math.floor(E.minuto)}: ¿qué marca?` : "¿Qué temperatura marca?";
  $("respuesta-sub").textContent = modo === "anotar" ? "Anótala en tu tabla, con una décima. El reloj se detiene mientras escribes." : "Escríbela en grados Celsius, con una décima. El reloj se detiene mientras escribes.";
  $("respuesta-nota").hidden = true; $("respuesta-valor").value = "";
  if (!CAPTURA) $("respuesta-valor").focus();
}
function responder(texto) {
  const v = parseFloat(String(texto).replace(",", ".").replace(/[^\d.\-]/g, ""));
  const nota = (t) => { $("respuesta-nota").textContent = t; $("respuesta-nota").hidden = false; };
  if (!Number.isFinite(v)) { nota("Escribe la temperatura con números, por ejemplo 23.5"); return false; }
  E.respuesta = v; E.respondio = true; E.anotando = RESP.modo === "anotar"; E.respuestas_dadas++;
  const s = estado();
  revisarErrores(s, true);
  const bloqueo = BLOQUEAN.map((id) => ERRORES.find((e) => e.id === id && e.activo)).find(Boolean);   // el más claro primero
  if (PRUEBA?.reto.activo) revisarReto(s, { bloqueo: bloqueo?.id || null, v });
  if (bloqueo) { E.respondio = false; E.anotando = false; nota(TEXTO_ERROR[bloqueo.id](s)); vibrar(30); cambio(); return false; }
  (sesion.datos().respuestas ||= []).push({ dif: +(v - s.lectura).toFixed(2), dif_agua: +(v - E.temperatura_del_agua).toFixed(2), reto: PRUEBA?.reto.activo ? RETO.id : null });
  sesion.pasos(0);                                 // guarda la sesión (el kit no tiene un «guardar» suelto)
  abrirRespuesta(false);
  if (PRUEBA?.reto.activo && !E.anotando) { cambio(); return true; }
  const cerca = Math.abs(v - s.lectura);
  if (E.anotando) {
    const m = Math.floor(E.minuto);
    if (m === E.minAnotado) aviso(`Ya anotaste el minuto ${m}: espera al siguiente.`);
    else {
      E.anotaciones.push({ m, t: v }); E.minAnotado = m;
      if (cerca <= 1) { E.lecturas_anotadas++; if (s.hirviendo) E.lecturas_en_ebullicion++; aviso(`Anotado: minuto ${m}, ${v.toFixed(1)} °C.`, 2200); }
      else aviso("Anotado, pero no coincide con la columna (± 1 °C): esa no cuenta. Revisa la raya de la punta.");
    }
  } else if (cerca > 0.5) { aviso("No coincide con la columna: lee el número de abajo y cuenta las rayas hasta la punta."); E.respondio = false; }
  else aviso(`¡Bien! Marca ${v.toFixed(1)} °C.`);
  cambio();
  return true;
}
function avisar() {                                // «Está dañado»
  E.avisado = true; tocoAlgo();
  if (PRUEBA?.reto.activo) { revisarReto(estado(), { avisar: true }); return; }
  aviso(E.columna_cortada ? "Bien visto: la columna está cortada. Se reúne con golpecitos suaves, en vertical (lo hace el maestro)." : E.estrellado ? "Sí: el bulbo está estrellado. Pide otro termómetro." : "Revisa bien: este termómetro está entero.");
}

// ---------------------------------------------------------------- Guíame, Conocer, prueba y evidencia (kit)
let GUIAME = null, RES = null, PRUEBA = null, sesion = null, RETOS = [], RETO = null, retoObj = null;
let guiaActual = null, tListo = 0, pasosGuia = [];
const GUIA_HTML = {
  normal: { conocer: "#b-conocer", mirar: "#b-ocular", leer: "#b-responder", anotar: "#b-ocular", esperar: "#b-ocular", bajar: ".t-altura" },
  ocular: { mirar: ".b-paso[data-control=mirar]", leer: "#o-responder", anotar: "#o-anotar", esperar: "#o-esperar", encender: "#o-mechero", bajar: ".b-paso[data-control=bajar]" },
};
function base() {                                  // estado de partida: variables del archivo + lo de la página
  const { nota, ...usar } = L.datos.arranque_usar || {};
  return { ...PAGINA0, ...L.inicial, ...usar, anotaciones: [], modo: E.modo, conocer: E.conocer };
}
function empezarDe(arr) {
  traslado = null; rodar = null;
  const { nota, inmersion_mm, temperaturas, ...a } = arr || {};
  Object.assign(E, base(), a);
  if (inmersion_mm !== undefined) E.alto = inmersion_mm > 0 ? +(aguaMm() - inmersion_mm).toFixed(1) : ALTO_MAX;
  E.real = E.temperatura_del_bulbo = tBulbo = objetivoBulbo(); historia = [];
  for (const e of ERRORES) e.activo = false;
}
function prepararKit() {
  ERRORES = L.errores.filter((e) => e.en_esta_pagina !== false).map((e) => ({ ...e, f: compilar(e.cuando) || (() => false), activo: false }));
  const ids = ERRORES.filter((e) => e.cuenta).map((e) => e.id);
  sesion = crearSesion("termometro-sesion-v1", ids);
  window.__sesion = sesion;
  // Guíame: la guía y el cuidado de después, en el orden del archivo de datos (orden_guiame)
  const todos = Object.fromEntries([...L.cuidado.antes, ...L.pasos, ...L.cuidado.despues].map((p) => [p.id, p]));
  const crudo = Object.fromEntries([...L.datos.guia, ...L.datos.cuidado.antes, ...L.datos.cuidado.despues].map((q) => [q.id, q]));
  const ACCIONES = {
    leer: [["Escribir la temperatura", () => abrirRespuesta(true, "leer")]],
    anotar: [["Anotar", () => abrirRespuesta(true, "anotar")], ["Esperar 1 min", esperarMinuto]],
    hervir: [["Anotar", () => abrirRespuesta(true, "anotar")], ["Esperar 1 min", esperarMinuto],
      ...(crudo.hervir.opciones || []).map((o, k) => [crudo.hervir.textos_opciones?.[k] || o, () => elegir(o)])],
    guardado: [["En su estuche", guardarEnEstuche], ["Acostado en la orilla", dejarEnOrilla]],
  };
  pasosGuia = (L.datos.orden_guiame || L.pasos.map((p) => p.id)).map((id) => ({ ...todos[id], acciones: ACCIONES[id] || null }));
  GUIAME = crearGuiame({
    pasos: pasosGuia, sesion,
    listo: "Mediste como en el laboratorio: bulbo dentro sin tocar el vaso, ojos a nivel, la curva hasta hervir y el termómetro frío en su estuche.",
    alListo: () => { if (!tListo) tListo = setTimeout(() => { tListo = 0; if (GUIAME.G.paso >= pasosGuia.length) abrirGuia(false); }, AVISO_MS); },
  });
  GUIAME.llenarLista();
  RES = crearResaltado({ partes, parteDe, parteEn, camara, lienzo: renderer.domElement, escena: $("escena"), zonaLibre,
    titulo: () => fichaActual?.f[0] || "", activo: () => E.modo === "normal", cambio, grosor: 0.0009 });
  // retos del nivel: el kit lleva uno a la vez; al lograrlo se pasa al siguiente
  RETOS = L.retos.map((r) => ({ ...r, cond: r.condiciones.map((c) => ({ texto: c.texto, f: compilar(c.se_cumple) || (() => false) })) }));
  retoObj = {
    empezar() {
      if (GUIAME.G.activa) abrirGuia(false);
      empezarDe(RETO.arranque);
      if (RETO.temperaturas) { E.temperatura_del_agua = RETO.temperaturas[0]; E.real = E.temperatura_del_bulbo = tBulbo = objetivoBulbo(); historia = []; }
      if (E.modo === "normal") irA("completa");
      cambio();
    },
    alEmpezar() { aviso(`¡Reto! ${RETO.texto}`); cambio(); },
  };
  ponerReto(0);
  PRUEBA = crearPrueba({
    preguntas: L.preguntas, sesion, abrirResumen, vibrar, reto: retoObj,
    perfecto: "¡Perfecto! Ahora demuéstralo con el termómetro.", repaso: "Repasa con «Conocer las partes» o sigue con el reto práctico.",
  });
}
function elegir(o) {
  E.respuesta = o;
  aviso(o === "se_queda_igual" ? "Así es: mientras hierve, el calor se usa en volver vapor el agua y la temperatura no sube." : "Mira tu tabla: los últimos puntos, ¿siguen subiendo?");
  cambio();
}
function ponerReto(i) {
  RETO = RETOS[i % RETOS.length]; RETO.i = i % RETOS.length;
  Object.assign(retoObj, {
    titulo: RETO.titulo, texto: `${RETO.texto} Debes cumplir: ${RETO.condiciones.map((c) => c.texto.toLowerCase()).join("; ")}.`,
    boton: `Empezar reto (${RETO.tiempo_s} s)`, limite: RETO.tiempo_s * 1000,
    fueraDeTiempo: "Se acabó el tiempo. Recuerda: bulbo dentro sin tocar el vaso, ojos a la altura de la punta y esperar a que la columna se detenga.",
    bien: { leer_tres: "Tres lecturas bien y con los ojos a nivel. Así se lee un termómetro.", hervir: `El agua hirvió a ${E.ebullicion} °C y la temperatura se quedó quieta aunque la flama seguía.`, columna: "Bien: con la columna cortada marca de más. Se revisa antes de medir." }[RETO.id] || "¡Logrado!",
  });
}
// en un reto, cada respuesta (o el aviso) lo revisa: se logra al cumplir todo; se pierde si ya no se puede cumplir
function revisarReto(s, { bloqueo = null, v = null, avisar: av = false } = {}) {
  if (!PRUEBA?.reto.activo) return;
  const falta = () => RETO.cond.find((c) => !c.f(estado()));
  const fin = (ok, c) => { if (ok) { PRUEBA.terminarReto(true); ponerReto(RETO.i + 1); } else PRUEBA.terminarReto(false, `Faltó: ${c.texto.toLowerCase()}.`, "condicion"); };
  if (RETO.id === "leer_tres") {
    if (E.errores_de_paralaje > 0) { fin(false, RETO.cond[1]); return; }
    if (bloqueo || v === null || E.anotando) return;
    if (Math.abs(v - s.lectura) > 0.5) { aviso("No coincide: vuelve a leer la raya de la punta."); return; }
    E.lecturas_bien++;
    if (E.lecturas_bien >= RETO.temperaturas.length) { const c = falta(); fin(!c, c); return; }
    E.respondio = false;                           // la lectura ya se tomó: mover los ojos ya no es leer de lado
    E.temperatura_del_agua = RETO.temperaturas[E.lecturas_bien]; E.real = E.temperatura_del_bulbo = tBulbo = objetivoBulbo(); historia = []; E.ojos = 80;
    aviso(`Bien. Siguiente vaso (${E.lecturas_bien + 1} de 3): los ojos vuelven arriba.`);
    return;
  }
  if (RETO.id === "columna") {
    if (v !== null) { fin(false, RETO.cond[1]); return; }
    if (av) { const c = falta(); fin(!c, c); }
    return;
  }
  if (bloqueo || v === null || E.anotando) return;   // hervir: se revisa al escribir la temperatura a la que hirvió
  const c = falta(); fin(!c, c);
}
function abrirResumen(v = true) {
  $("resumen").hidden = !v;
  if (!v) return;
  const d = sesion.datos(), rs = (d.respuestas || []);
  const filas = filasResumen(d, L.resumenErrores.filter(([id]) => ERRORES.some((e) => e.id === id)), L.preguntas.length);
  filas.push(["Lecturas escritas / diferencia media con la columna", rs.length ? `${rs.length} / ${(rs.reduce((a, r) => a + Math.abs(r.dif), 0) / rs.length).toFixed(1)} °C` : "—"]);
  llenarResumen($("resumen-lista"), filas);
  $("resumen-ok").focus();
}
function abrirGuia(v = true) {
  clearTimeout(tListo); tListo = 0;
  limpiarAvisos();
  GUIAME.reiniciar(v);
  $("pasos").hidden = !v;
  $("b-guia").setAttribute("aria-pressed", String(v));
  if (v) {                                         // Guíame arranca siempre igual: en su estuche, vaso vacío, mechero apagado
    empezarDe(L.datos.arranque_guia);
    $("ficha").hidden = true; $("pista").hidden = true; RES.quitar();
    if (E.modo === "normal") irA("completa");
  } else $("pista").hidden = false;
  cambio();
}
function guiaDelPaso(s) {
  const a = GUIAME.actual(s);
  if (!a) return null;
  return { control: a.control, texto: `Paso ${a.n} de ${a.de} · ${a.paso.texto}` };
}
function ficha(n, f = FICHAS.find((x) => x.nodo === n)) {
  if (E.modo !== "normal" || !f) return;
  fichaActual = f;
  llenarFicha(f.f);
  $("pista").hidden = true;
  RES.seleccionar(f.nodo);
  $("etiqueta").textContent = f.f[0];
  if (f.nodo === "termometro_cuerpo" || f.nodo === "termometro_columna") { E.revisado = true; cambio(); }
}
function modoConocer(v = !E.conocer) {
  E.conocer = v;
  $("b-conocer").setAttribute("aria-pressed", String(v));
  $("conocer-banda").hidden = !v;
  $("pista").hidden = v || GUIAME.G.activa;
  if (!v) { salirRecorrido(false); $("ficha").hidden = true; RES.quitar(); fichaActual = null; }
}
const REC = { activo: false, i: 0 };
function irParte(i) {
  REC.i = limitar(i, 0, FICHAS.length - 1);
  const f = FICHAS[REC.i];
  ficha(f.nodo, f);
  $("rec-num").textContent = `${REC.i + 1} de ${FICHAS.length}`;
  $("rec-ant").disabled = REC.i === 0; $("rec-sig").disabled = REC.i === FICHAS.length - 1;
  let c, tam;
  if (f.punto) { raizT.updateMatrixWorld(true); c = new THREE.Vector3(...f.punto).applyMatrix4(raizT.matrixWorld); tam = 0.05; }
  else { const caja = RES.caja(); c = caja.getCenter(new THREE.Vector3()); tam = Math.min(0.16, caja.getSize(new THREE.Vector3()).length()); }
  orbitado = false;
  viajar({ p: c.clone().addScaledVector(new THREE.Vector3(0.45, 0.4, 1.1).normalize(), Math.max(distPara(Math.max(tam * 0.55, 0.03)) * 1.35, 0.12)), t: c }, 900);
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
function parteEn(ev) { rayo(ev); const h = rc.intersectObjects([...tocables, ...zonas], false)[0]; return h ? (FICHAS.some((f) => f.nodo === h.object.userData.nombre) ? h.object.userData.nombre : parteDe(h.object)) : null; }
// lo que hay bajo el dedo: { control, nombre, bulbo } · el termómetro gana al vaso (está dentro de él)
const vLocal = new THREE.Vector3();
function bajoElDedo(ev) {
  rayo(ev);
  const hs = rc.intersectObjects([...tocables, ...zonas], false);
  let r = null;
  for (const h of hs) {
    const nombre = h.object.userData.nombre || nombreDe(h.object), control = controlDeNombre(nombre);
    if (!control) { if (!r) return null; break; }
    const q = { control, nombre, bulbo: false };
    if (control === "termo" && nombre?.startsWith("termometro")) { raizT.worldToLocal(vLocal.copy(h.point)); q.bulbo = vLocal.y < 0.022 && Math.abs(vLocal.x) < 0.02; }
    if (!r) r = q;
    else if (r.control === "servir" && control === "termo") { r = q; break; }
    if (r.control !== "servir") break;
  }
  return r;
}
function aPantalla(v) {
  const r = renderer.domElement.getBoundingClientRect(), q = v.clone().project(camara);
  return { x: r.left + (q.x + 1) / 2 * r.width, y: r.top + (1 - q.y) / 2 * r.height };
}
function pxPorMm() {                              // cuántos px de pantalla sube el termómetro por mm
  raizT.updateMatrixWorld(true);
  const a = aPantalla(raizT.getWorldPosition(new THREE.Vector3())), b = aPantalla(raizT.localToWorld(new THREE.Vector3(0, 0.1, 0)));
  return Math.max(0.2, Math.hypot(b.x - a.x, b.y - a.y) / 100);
}
let gesto = null;
function conectarToques() {
  const el = renderer.domElement;
  el.addEventListener("pointerdown", (ev) => {
    if (E.modo !== "normal" || gesto) return;
    const h = E.conocer ? null : bajoElDedo(ev);
    if (!h) { gesto = { conocer: true, x0: ev.clientX, y0: ev.clientY, id: ev.pointerId }; return; }
    gesto = { ...h, x0: ev.clientX, y0: ev.clientY, id: ev.pointerId, movio: false, alto0: E.alto, ppm: h.control === "termo" ? pxPorMm() : 1, t0: performance.now() };
    if (h.bulbo && inmersion() < 14 && !traslado) { E.dedo_en_bulbo = true; }
    controles.enabled = false;
    try { el.setPointerCapture(ev.pointerId); } catch { /* eventos sintéticos */ }
    cambio();
  });
  el.addEventListener("pointermove", (ev) => {
    if (!gesto || gesto.conocer || ev.pointerId !== gesto.id) return;
    if (!gesto.movio && Math.hypot(ev.clientX - gesto.x0, ev.clientY - gesto.y0) > 6) { gesto.movio = true; if (E.sujeto === "pinza") E.dedo_en_bulbo = false; }
    if (!gesto.movio) return;
    if (gesto.control === "termo" && E.sujeto === "pinza") moverAlto(gesto.alto0 - (ev.clientY - gesto.y0) / gesto.ppm);
  });
  const soltar = (ev) => {
    if (!gesto || ev.pointerId !== gesto.id) return;
    const g = gesto; gesto = null; controles.enabled = true;
    const tenia = E.dedo_en_bulbo; E.dedo_en_bulbo = false; cambio();
    if (g.movio || Math.hypot(ev.clientX - g.x0, ev.clientY - g.y0) > 6) return;
    if (g.conocer) { const p = parteEn(ev); if (p && E.conocer) ficha(p); return; }
    if (tenia && performance.now() - g.t0 > 450) return;   // dedo sostenido en el bulbo: no era un toque
    const cg = GUIAME?.G.activa ? guiaActual?.control : null;       // en Guíame, tocar el termómetro hace lo que pide el paso
    if (g.control === "termo" && cg === "conocer" && !E.revisado) ficha("termometro_cuerpo");
    else if (g.control === "termo" && (cg === "mirar" || cg === "leer" || cg === "anotar") && E.sujeto === "pinza") abrirOcular();
    else if (g.control === "termo") sujetar();
    else if (g.control === "servir") servir();
    else if (g.control === "encender") mechero();
  };
  el.addEventListener("pointerup", soltar);
  el.addEventListener("pointercancel", (ev) => { if (gesto && ev.pointerId === gesto.id) { gesto = null; E.dedo_en_bulbo = false; controles.enabled = true; cambio(); } });
}

// ---------------------------------------------------------------- lectura de cerca (2D)
const CAMPO_EL = $("campo"), cg = CAMPO_EL.getContext("2d");
let geoCampo = null;
function datosLectura(s) {
  return { lectura: s.lectura, ojos: E.ojos, cortada: E.columna_cortada, estrellado: E.estrellado, anotaciones: E.anotaciones, minuto: E.minuto, calentando: s.calentando };
}
// vigías (kit/lienzo-seguro.js): la lectura de cerca es un dibujo sobre fondo claro y la vista 3D siempre tiene el
// instrumento; si alguna queda en negro o vacía, se avisa en pantalla (una vez)
const vigia = vigilarNegro({ nombre: "la lectura de cerca del termómetro", lienzo: () => CAMPO_EL,
  debeVerse: () => E.modo === "ocular" && CAMPO_EL.getBoundingClientRect().width > 0, detalle: () => `lado ${CAMPO_EL.width}×${CAMPO_EL.height}` });
const vista3d = vigilarVista3d({ nombre: "la vista 3D del termómetro", lienzo: () => renderer.domElement, debeVerse: () => $("cargando").hidden });
function pintarCampo() {
  const r = CAMPO_EL.getBoundingClientRect(), dpr = Math.min(devicePixelRatio, 2);
  const W = Math.round((r.width || 640) * dpr), H = Math.round((r.height || 440) * dpr);
  if (CAMPO_EL.width !== W || CAMPO_EL.height !== H) { CAMPO_EL.width = W; CAMPO_EL.height = H; }
  const s = estado();
  geoCampo = dibujarLectura(cg, W, H, datosLectura(s));
  geoCampo.dpr = W / (r.width || 640);
  $("ocular-info").textContent = `La columna marca ${s.lectura.toFixed(1)} grados. Tus ojos están ${textoOjos()}. ${E.anotaciones.length} lecturas en tu tabla; minuto ${Math.floor(E.minuto)}.`;
}
const textoOjos = () => (Math.abs(E.ojos) <= 5 ? "a la altura de la punta" : `${Math.abs(Math.round(E.ojos))} mm ${E.ojos > 0 ? "arriba" : "abajo"} de la punta`);
function conectarCampo() {                      // arrastrar arriba o abajo en el dibujo: mueve los ojos
  let g = null;
  CAMPO_EL.addEventListener("pointerdown", (ev) => {
    if (!geoCampo) return;
    g = { id: ev.pointerId, y: ev.clientY };
    try { CAMPO_EL.setPointerCapture(ev.pointerId); } catch { /* prueba */ }
  });
  CAMPO_EL.addEventListener("pointermove", (ev) => {
    if (!g || ev.pointerId !== g.id) return;
    const d = -(ev.clientY - g.y) * geoCampo.dpr / geoCampo.ojosPx; g.y = ev.clientY;
    moverOjos(d);
  });
  const fin = (ev) => { if (!g || ev.pointerId !== g.id) return; g = null; E.ojos = Math.round(E.ojos); cambio(); };
  CAMPO_EL.addEventListener("pointerup", fin); CAMPO_EL.addEventListener("pointercancel", fin);
}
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

// ---------------------------------------------------------------- la lista del vaso y la lectura real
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
  const M = Object.fromEntries(L.resultado.muestras.map((m) => [m.id, m]));
  $("cajon-lista").replaceChildren(
    boton("vaciar", "Vaciar el vaso", "Tira el agua y empieza otra tabla.", E.volumen_del_vaso === 0, () => llenar("vaciar")),
    boton("llave", `${M.ambiente.nombre} (200 mL)`, "La de todos los días: ¿a cuánto estará?", false, () => llenar("llave")),
    boton("tibia", `${M.tibia.nombre} (200 mL)`, "Para practicar la lectura.", false, () => llenar("tibia")),
    boton("hielo", `${M.hielo.nombre} (200 mL)`, "Con flama: ¿sube la temperatura mientras se funde?", false, () => llenar("hielo")),
  );
  $("cajon-cerrar").focus();
}
const REAL = { i: 0 };
function abrirFoto(v = true) {
  $("foto-tarjeta").hidden = !v;
  if (!v) return;
  const ms = L.resultado.muestras.filter((m) => m.temperatura_C != null), m = ms[REAL.i % ms.length], c = $("foto-lectura");
  dibujarLectura(c.getContext("2d"), c.width, c.height, { lectura: m.temperatura_C, ojos: 0 }, { tabla: false });
  $("foto-pie").textContent = `${m.nombre}: ${m.temperatura_C} °C`;
  $("foto-nota").textContent = (m.nota ? m.nota.charAt(0).toUpperCase() + m.nota.slice(1) + ". " : "") + L.resultado.lectura.como_se_lee;
  $("foto-otra").textContent = `Otra lectura (${(REAL.i % ms.length) + 1}/${ms.length})`;
}

// ---------------------------------------------------------------- UI y ciclo
function textoDonde(s) {
  if (rodar || E.en_la_orilla) return "En la orilla de la mesa";
  if (E.sujeto === "mesa") return E.guardado ? "En su estuche" : "En la mesa";
  if (E.sujeto === "mano") return "En la mano, fuera del agua";
  if (s.toca === "fondo") return "Tocando el fondo";
  return s.inmersion_mm > 0 ? `${Math.round(s.inmersion_mm)} mm dentro del agua` : "En la pinza, fuera del agua";
}
function sincronizarUI(s) {
  $("estado").textContent = `${textoDonde(s)} · marca ${s.lectura.toFixed(1)} °C${s.calentando ? ` · min ${Math.floor(E.minuto)}` : ""}`;
  $("b-laminilla").textContent = `Vaso: ${E.volumen_del_vaso} mL${E.hielo > 0 ? " con hielo" : ""}`;
  $("t-altura-txt").textContent = s.toca === "fondo" ? "Toca el fondo" : s.inmersion_mm > 0 ? `${Math.round(s.inmersion_mm)} mm dentro` : "Fuera del agua";
  document.querySelector(".t-altura").hidden = E.sujeto !== "pinza" || E.modo !== "normal";
  $("v-ojos").textContent = Math.abs(E.ojos) <= 5 ? "a nivel" : `${Math.abs(Math.round(E.ojos))} mm ${E.ojos > 0 ? "arriba" : "abajo"}`;
  $("v-inmersion").textContent = s.toca === "fondo" ? "toca el fondo" : `${Math.round(s.inmersion_mm)} mm`;
  $("o-mechero").setAttribute("aria-pressed", String(E.tipo_de_flama === "azul"));
  $("o-mechero-txt").textContent = E.tipo_de_flama === "azul" ? "Apagar" : "Encender";
  $("o-anotar-txt").textContent = `Anotar (min ${Math.floor(E.minuto)})`;
}
function pistaLectura(s) {
  if (E.sujeto === "mesa") return "El termómetro está en la mesa: vuelve al montaje y tócalo para ponerlo en la pinza.";
  if (E.sujeto === "mano") return "Lo tienes en la mano: fuera del agua la columna baja. Regrésalo a la pinza para leer.";
  if (s.inmersion_mm < 14) return "El bulbo no está dentro del agua: vuelve al montaje y arrastra el termómetro hacia abajo.";
  if (!s.ojos_a_nivel) return "Pon los ojos a la altura de la punta de la columna: arrastra arriba o abajo en el dibujo.";
  if (!s.estable) return "La columna todavía se mueve: espera.";
  return "Ojos a nivel y columna quieta: lee el número de abajo y cuenta las rayas hasta la punta.";
}
let tAnt = 0;
function cuadro(t) {
  const dt = Math.min(100, t - (tAnt || t)); tAnt = t;   // tope de 100 ms: en un celular lento (menos de 20 cuadros/s) el experimento no corre más despacio
  if (CAM && E.modo === "normal") CAM.revisar(t);
  bucle("flama", E.tipo_de_flama === "azul", 2.4); bucle("hervor", hirviendo(), 0.45);   // sonidos reales (kit/sonidos)
  if (viaje) {
    const k = Math.min(1, (t - viaje.t0) / viaje.dur), e = suave(k);
    camara.position.lerpVectors(viaje.p0, viaje.p1, e);
    const meta = new THREE.Vector3().lerpVectors(viaje.q0, viaje.q1, e);
    controles.target.copy(meta); camara.lookAt(meta);
    if (k >= 1) { viaje = null; quitarInercia(controles); }
    sucio = true;
  } else if (E.modo === "normal" && controles?.update()) sucio = true;
  if (traslado || rodar) sucio = true;
  if (L && fisica(dt, t)) sucio = true;
  if (!sucio) return;
  sucio = false;
  const s = estado();
  if (GUIAME) {
    revisarErrores(s);
    GUIAME.evaluar(s);
    guiaActual = GUIAME.G.activa ? guiaDelPaso(s) : null;
  }
  sincronizarUI(s);
  actualizarModelo(t);
  if (E.modo === "normal" && vistaNormal === "columna" && !orbitado && !viaje) ponerCamara(poseVista("columna"));
  for (const [c, r] of Object.entries(realces)) { const ver = E.modo === "normal" && guiaActual?.control === c; for (const m of r.mallas) m.visible = ver; }
  SENAL?.apuntar(E.modo === "normal" && guiaActual && realces[guiaActual.control] && !REC.activo ? realces[guiaActual.control].mallas : null);
  document.querySelectorAll(".guiada").forEach((el) => el.classList.remove("guiada"));
  const sel = guiaActual && GUIA_HTML[E.modo === "ocular" ? "ocular" : "normal"][guiaActual.control];
  if (sel) document.querySelector(sel)?.classList.add("guiada");
  $("o-pista-guia").textContent = guiaActual ? guiaActual.texto : pistaLectura(s);
  if (RES?.actual()) RES.material.uniforms.uGrosor.value = 0.0009 + 0.0005 * (0.5 + 0.5 * Math.sin(t / 260));
  uAtenuar.value = RES?.actual() && E.modo === "normal" ? 1 : 0;
  if (E.modo === "ocular") { try { pintarCampo(); } catch (err) { reportar(err, "pintar la lectura"); } vigia(); }
  else {
    camara.updateMatrixWorld();
    uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse);
    renderer.render(escena, camara);
    vista3d(t);
    SENAL?.colocar();
    RES?.colocar();
    if (RES?.actual()) sucio = true;             // el contorno pulsa
  }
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
  Object.assign(controles, { enableDamping: true, enablePan: false, minDistance: 0.08, maxDistance: 2.4, maxPolarAngle: 1.52, rotateSpeed: 0.8 });
  controles.addEventListener("start", () => { orbitado = true; });
  SENAL = crearSenal({ contenedor: $("escena"), camara, lienzo: renderer.domElement });
  CAM = crearCamara({ camara, controles, lienzo: renderer.domElement, mallas: () => tocables, volver: () => irA("completa"),
    lejos: () => Math.max(...["completa", "mechero", "estuche"].map((n) => { const p = poseVista(n); return p.p.distanceTo(p.t); })),
    marco: true, cambio, activo: () => E.modo === "normal" && !viaje && !gesto, libre: (ev) => !bajoElDedo(ev) && !(E.conocer && parteEn(ev)) });
  irA("completa", true);
  conectarToques(); conectarCampo();
  const sinModelo = (e) => { $("cargando").textContent = "No se pudo cargar el montaje."; registrarError(e); };
  Promise.all([Promise.all(modelosPrevios), datosPrevios]).then(([bufs, datos]) => {
    L = datos;
    window.__termometro.L = L;
    FICHAS = L.datos.partes.map((p) => ({ key: p.id_ficha || p.nodo, nodo: p.nodo, f: [p.nombre, p.para_que, p.como, p.error], punto: p.punto }));
    TEMPS = { llave: L.resultado.muestras.find((m) => m.id === "ambiente").temperatura_C, tibia: L.resultado.muestras.find((m) => m.id === "tibia").temperatura_C, hielo: 0 };
    const cargador = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    return Promise.all(bufs.map((b) => new Promise((ok, mal) => cargador.parse(b, "", (g) => ok(g.scene), mal)))).then((gs) => {
      prepararModelos(gs);
      prepararKit();
      empezarDe(null);
      $("cargando").hidden = true;
      irA("completa", true);
      cambio();
      document.dispatchEvent(new Event("termometro-listo"));
      bienvenida({ clave: "termometro-bienvenida-v1", pieza: "el termómetro" });
    });
  }).catch(sinModelo);
  renderer.setAnimationLoop((t) => { try { cuadro(t); } catch (err) { registrarError(err); sucio = true; } });
}
function registrarError(err) { reportar(err, "termómetro"); }      // aviso en pantalla, una vez por error (kit/aviso-error.js)

// botones
$("empezar").addEventListener("click", iniciar);
document.querySelectorAll("#vistas button").forEach((b) => b.addEventListener("click", () => irA(b.dataset.vista)));
$("b-ocular").addEventListener("click", abrirOcular);
$("o-volver").addEventListener("click", cerrarOcular);
$("o-nivel").addEventListener("click", () => { E.ojosMeta = null; E.ojos = 0; tocoAlgo(); });
$("o-anotar").addEventListener("click", () => abrirRespuesta(true, "anotar"));
$("o-esperar").addEventListener("click", esperarMinuto);
$("o-mechero").addEventListener("click", () => mechero());
$("o-avisar").addEventListener("click", avisar);
$("o-verfoto").addEventListener("click", () => { REAL.i = 0; abrirFoto(); });
$("foto-otra").addEventListener("click", () => { REAL.i++; abrirFoto(); });
$("foto-cerrar").addEventListener("click", () => abrirFoto(false));
$("b-laminilla").addEventListener("click", () => abrirCajon());
$("cajon-cerrar").addEventListener("click", () => abrirCajon(false));
$("t-subir").addEventListener("click", () => moverAlto(E.alto + 5, true));
$("t-bajar").addEventListener("click", () => moverAlto(E.alto - 5, true));
document.querySelectorAll(".b-paso button").forEach((b) => b.addEventListener("click", () => {
  if (b.dataset.ojos) moverOjos(+b.dataset.ojos * 5); else moverAlto(E.alto + +b.dataset.alto * 5, true);
}));
document.querySelector(".b-paso[data-control=mirar]").addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); moverOjos(e.key === "ArrowUp" ? 5 : -5); }
});
$("b-responder").addEventListener("click", () => abrirRespuesta(true, "leer"));
$("o-responder").addEventListener("click", () => abrirRespuesta(true, "leer"));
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
window.__termometro = {
  // blindaje (pruebas): sonda de la vista 3D recién dibujada y si el campo debe verse en este momento
  sonda3d: () => { renderer.render(escena, camara); return vista3d(performance.now(), true).ultima; },
  campoDebe: () => vigia.debe(),
  E, estado, abrirOcular, cerrarOcular, sujetar, guardarEnEstuche, dejarEnOrilla, servir, llenar, mechero, moverAlto, moverOjos, esperarMinuto,
  responder, avisar, elegir, abrirGuia, abrirCajon, abrirFoto, abrirRespuesta, modoConocer, ficha, abrirRecorrido, irA, irParte, abrirResumen, aviso,
  guia: () => ({ activa: GUIAME?.G.activa, paso: GUIAME?.G.paso, de: pasosGuia.length, id: pasosGuia[GUIAME?.G.paso]?.id || null, control: guiaActual?.control || null }),
  prueba: () => PRUEBA, reto: () => RETO?.id, sesion: () => JSON.parse(JSON.stringify(sesion.datos())), seleccion: () => RES?.actual()?.nombre || null,
  fichas: () => FICHAS.length,
  // un punto de la pantalla, cerca de p, donde el dedo sí agarra lo que se busca
  puntoQue(p, sirve) {
    for (let r = 0; r <= 70; r += 4) for (let a = 0; a < (r ? 12 : 1); a++) {
      const x = Math.round(p.x + r * Math.cos(a * Math.PI / 6)), y = Math.round(p.y + r * Math.sin(a * Math.PI / 6));
      if (document.elementFromPoint(x, y) !== renderer.domElement) continue;
      const h = bajoElDedo({ clientX: x, clientY: y });
      if (h && sirve(h)) return { x, y };
    }
    return p;
  },
  // centro en pantalla de lo que se toca: termo (a media altura o el bulbo), vaso, mechero
  pantalla(que) {
    camara.updateMatrixWorld(); raizT.updateMatrixWorld(true);
    if (que === "termo") return this.puntoQue(aPantalla(raizT.localToWorld(new THREE.Vector3(0, 0.2, 0))), (h) => h.control === "termo" && !h.bulbo);
    if (que === "bulbo") return this.puntoQue(aPantalla(raizT.localToWorld(new THREE.Vector3(0, 0.008, 0))), (h) => h.bulbo);
    if (que === "vaso") return this.puntoQue(aPantalla(new THREE.Vector3(0.03, telaY + 0.03, 0.035)), (h) => h.control === "servir");
    if (que === "mechero") return this.puntoQue(aPantalla(partes.mechero_canon.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.02, 0))), (h) => h.control === "encender");
    return null;
  },
  bajo: (x, y) => bajoElDedo({ clientX: x, clientY: y }),
  listo: () => !!GUIAME, cambio, sonido: sonidoActivo,
  cam: () => camara.position.toArray().map((v) => +v.toFixed(5)),
  irPaso(k) { GUIAME.G.paso = k; GUIAME.G.marcados = k; cambio(); },
  camaraKit: () => CAM, ponerCam(p, t) { camara.position.set(...p); if (t) controles.target.set(...t); controles.update(); orbitado = true; cambio(); },
  objetivo: () => controles.target.toArray(), viajando: () => !!viaje, vista: () => vistaNormal,
  asentar() { E.real = E.temperatura_del_bulbo = tBulbo = objetivoBulbo(); historia = []; E.estable = true; cambio(); },
  pintarCampo, quieto: () => E.estable && !traslado && !rodar && !viaje && E.ojosMeta === null,
  medidas: () => ({ telaY, baseY, pisoVaso, liquidoTope, agua: aguaMm(), pinza: partes.soporte_pinza.getWorldPosition(new THREE.Vector3()).toArray() }),
};
if (CAPTURA && CAPTURA !== "frio") iniciar();            // «frio»: con la portada, como un arranque real
