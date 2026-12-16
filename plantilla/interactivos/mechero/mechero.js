// Mechero de Bunsen (Química, qui-10), hecho con el kit como la balanza, el termómetro y la probeta. Reutiliza el mechero
// del termómetro (quemador.js: llave, collarín, cerillo, flamas, sonidos y errores) y le pone lo propio de la práctica:
// prepararse (tarjeta), revisar la manguera tocándola, el alambre de nicromo con pinzas que se arrastra sobre la flama
// para encontrar el punto más caliente, el hollín de la flama amarilla, el «nunca se deja solo» y el enfriado.
// Datos (partes, Guíame, errores, preguntas y retos): mechero.json, copia de plantilla/datos-instrumentos/mechero.json.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { crearCamara, quitarInercia } from "../kit/camara.js";
import { crearSenal } from "../kit/senal.js";
import { bienvenida } from "../kit/bienvenida.js";
import { materialNPR, contorno, materialRealce, uSolVista, uAtenuar } from "../kit/npr.js";
import { sonar, alternarSonido, sonidoActivo, vibrar, declararSonidos, sonarObjeto, roceMovido, roce } from "../kit/sonido.js";
declararSonidos("mechero", { sonda: { respaldo: "interruptor" }, manguera: { respaldo: "vidrio" } });   // sin archivo: el respaldo suena hasta que la sala elija
import { cargarDatos, leerDatos } from "../kit/datos.js";
import { crearResaltado, llenarFicha } from "../kit/resaltado.js";
import { crearGuiame } from "../kit/guiame.js";
import { crearPrueba, retoDeDatos } from "../kit/prueba.js";
import { crearSesion, filasResumen, llenarResumen, vigilarErrores } from "../kit/evidencia.js";
import { instalarAvisos, reportar } from "../kit/aviso-error.js";
import { vigilarVista3d } from "../kit/lienzo-seguro.js";
import { crearCalidad, limitarTexturas, contornosChicos } from "../kit/calidad.js";
import { crearQuemador, INICIAL as MECHERO0, texturaSuave, LLAVE_0 } from "./quemador.js";
import { crearGiro } from "../kit/gestos.js";
import { candidatosDe, ordenarToques } from "../kit/toques.js";
import { crearManos } from "../manos/manos.js";
import { crearPracticas, estado0 as estadoPracticas } from "./practicas.js";
import { brilloCalor, crearTemblor, crearHumo } from "./fisica.js";
// prácticas 2 y 3 (16 dic): objetos nuevos; sin archivo elegido suena el respaldo hasta que Gato oiga los candidatos de la sala
declararSonidos("mechero", { capsula: { respaldo: "vidrio" }, "pinzas-crisol": { respaldo: "pinza" }, papel: { respaldo: "interruptor", continuo: true, tono: 1800 },
  "tubo-ensayo": { respaldo: "vidrio" }, "pinza-madera": { respaldo: "pinza" }, borboteo: { respaldo: "tope", continuo: true, tono: 380 } });
instalarAvisos("mechero");

const $ = (id) => document.getElementById(id);
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
const suave = (k) => k * k * (3 - 2 * k);
const CAPTURA = new URLSearchParams(location.search).get("captura");
const modeloPrevio = fetch("mechero.glb").then((r) => { if (!r.ok) throw new Error("modelo mechero"); return r.arrayBuffer(); });
const datosPrevios = cargarDatos("mechero.json");
const AVISO_MS = 5200, PULSO_MS = 1500, SOLO_S = 60, SONDA_MAX = 180, ENFRIAR_RAPIDO = 12;   // SOLO_S: sin tocar nada con el mechero encendido (o al salir de la página)
const LISTA = ["listo_cabello", "listo_bata", "listo_lentes", "listo_mesa"];
// estándar §14: contorno por pieza (cuerpo 1.1 mm, piezas 0.8 mm, las de menos de 2 cm 0.6 mm)
const _caja = new THREE.Box3(), _tam = new THREE.Vector3();
function grosorDe(o) {
  for (let p = o; p; p = p.parent) if (p.name === "mechero_base") return 0.0011;
  _caja.setFromObject(o); _caja.getSize(_tam);
  return Math.max(_tam.x, _tam.y, _tam.z) < 0.02 ? 0.0006 : 0.0008;
}

// ---------------------------------------------------------------- estado
const PAGINA0 = { listo_cabello: false, listo_bata: false, listo_lentes: false, listo_mesa: false, manguera_revisada: false, manguera_agrietada: false,
  sonda_mm: 170, sonda_c: 23, en_punto_caliente: false, alambre_rojo: false, en_el_cono: false, hollin: false, sin_proteccion: false, solo: false, toco_caliente: false, mano_en_flama: false };
const E = { ...MECHERO0, ...PAGINA0, ...estadoPracticas(), conocer: false };
const gasF = () => Math.max(0, E.llave - LLAVE_0) / (90 - LLAVE_0), aireF = () => E.collarin / 90, alturaFlama = () => 0.12 + 0.88 * gasF();   // quemador.js
const puntaCono = () => 27 * alturaFlama();                         // mm sobre la boca (dato con fuente en datos.json)
function estado() {
  return { ...E, gas: gasF(), aire: aireF(), altura_flama: alturaFlama(), punta_del_cono: puntaCono(),
    persona_lista: E.listo_cabello && E.listo_bata && E.listo_lentes, mesa_lista: E.listo_mesa, cerillo_afuera: CER.fase === "afuera" };
}
const pulsos = {};
function pulso(v) { E[v] = true; clearTimeout(pulsos[v]); pulsos[v] = setTimeout(() => { E[v] = false; cambio(); }, PULSO_MS); cambio(); }

// ---------------------------------------------------------------- escena
// calidad automática (kit/calidad.js, estándar §16): en un cel débil baja la resolución del lienzo 3D y de la lectura de cerca,
// el suavizado, las texturas y el contorno de las piezas chicas; controles, física, sonidos, Guíame y errores son iguales en las tres
const CAL = crearCalidad({ alCambiar: (p, Q) => {
  renderer.setPixelRatio(Q.dpr());
  ajustarFisica();
  if (p.contornoMin > 0 && escena.children.length) contornosChicos(escena, p.contornoMin);
  ajustar(); cambio();
} });
const renderer = new THREE.WebGLRenderer({ antialias: CAL.p.antialias, alpha: true, preserveDrawingBuffer: CAPTURA === "portada" });
renderer.setPixelRatio(CAL.dpr());
renderer.setClearColor(0x000000, 0);
const escena = new THREE.Scene();
// ---------------------------------------------------------------- física visible (17 dic; fisica.js, docs/carriles/C.md)
// el aire que tiembla (solo en media y alta: en ligera no se pinta) y el humo y el vapor (en ligera, la mitad de partículas)
const TEMBLOR = crearTemblor(renderer);
const HUMO = crearHumo({ escena, renderer, n: 50, color: "#9a948c", opacidad: 0.45, crece: 4 });          // del cerillo
const HUMO_OSCURO = crearHumo({ escena, renderer, n: 50, color: "#2b2824", opacidad: 0.4, crece: 5 });   // de la flama amarilla
const VAPOR = crearHumo({ escena, renderer, n: 60, color: "#f4f7fa", opacidad: 0.55, crece: 5 });       // del agua que hierve
function ajustarFisica() {
  const ligera = CAL.nivel === "ligera";
  TEMBLOR.activo = !ligera;
  for (const h of [HUMO, HUMO_OSCURO, VAPOR]) h.max = ligera ? Math.floor(h.puntos.geometry.attributes.aEdad.count / 2) : h.puntos.geometry.attributes.aEdad.count;
}
ajustarFisica();
const camara = new THREE.PerspectiveCamera(30, 1, 0.005, 10);
const SOL = new THREE.Vector3(-0.5, 0.78, 0.55).normalize();
let controles, CAM = null, SENAL = null, viaje = null, vistaNormal = "completa", orbitado = false, sucio = true;
const cambio = () => { sucio = true; };
function distPara(tam) {
  const vfov = THREE.MathUtils.degToRad(camara.fov), hfov = 2 * Math.atan(Math.tan(vfov / 2) * camara.aspect);
  return tam / Math.sin(Math.min(vfov, hfov) / 2) * (camara.aspect < 1 ? 0.72 : 1.04);
}
// «Ver todo» del kit (CAM.verTodo): todo cabe en la franja libre, sin la tarjeta ni los chips «Prepárate» y
// «Controles alternativos» (12 dic, Gato: la caja de cerillos quedaba medio tapada)
const DIR_TODO = [0.42, 0.42, 1], EVITAR = ["#preparar > summary", "#alternativos > summary"];
// shortcut: con marco, CAM.verTodo mide la mesa para la franja sin los chips de `evitar` pero la centra en el marco del kit,
// que no los cuenta (solo ve lo del centro): lo de abajo quedaba bajo el chip «Prepárate» a 360 px (13 dic). Aquí se corre la
// mira la mitad de la diferencia; quitar cuando el kit lo haga (pedido a A en docs/carriles/C.md).
function verTodo() {
  const o = { dir: DIR_TODO, evitar: EVITAR, margen: 0.85 }; if (PR?.id) o.objetos = [...todosTocables().filter((m) => !PR.tocables.includes(m)), ...PR.marco()];
  // prácticas: lo que se mueve (pinzas, cápsula, tubo) no decide el encuadre —al moverlo (o en la demo) la cámara viajaba bajo el
  // dedo, 17 dic—; deciden las marcas fijas: dónde reposa cada cosa y dónde quedan aros y mango al usarlos
  const p = alcanzable(CAM?.verTodo(o));   // 0.85: ≥ 30 px de orilla, donde la flecha del kit ya no se recorre
  const M = CAM?.marco?.(); if (!p || !M || !(M.b > M.a)) return p;
  const r = renderer.domElement.getBoundingClientRect(); let a = M.a, b = M.b;
  for (const sel of EVITAR) for (const el of document.querySelectorAll(sel)) {
    if (el.closest("[hidden]")) continue;
    const q = el.getBoundingClientRect(); if (!q.height || q.bottom <= r.top || q.top >= r.bottom) continue;
    if ((q.top + q.bottom) / 2 < r.top + r.height / 2) a = Math.max(a, q.bottom - r.top + 6); else b = Math.min(b, q.top - r.top - 6);
  }
  const dpx = (M.a + M.b - a - b) / 2; if (Math.abs(dpx) < 1) return p;
  const c = camara.clone(); c.position.copy(p.p); c.lookAt(p.t); c.updateMatrixWorld();
  const arriba = new THREE.Vector3().setFromMatrixColumn(c.matrixWorld, 1);
  const ppm = (p.t.clone().addScaledVector(arriba, 0.01).project(c).y - p.t.clone().project(c).y) / 2 * r.height / 0.01;
  const m = ppm > 0 ? -dpx / ppm : 0;
  return alcanzable({ p: p.p.clone().addScaledVector(arriba, m), t: p.t.clone().addScaledVector(arriba, m), d: p.d });
}
// 18 dic (PC, 1552 × 762, Guíame de las prácticas): kit/camara.js no deja que la mira salga de la caja de la pieza; con la
// tarjeta arriba a la izquierda «Ver todo» pedía una mira debajo de la mesa, el kit la regresaba y el reajuste la volvía a
// pedir cada 0.6 s: la cámara no paraba y el clic caía en el viaje (no agarraba las pinzas). Aquí la pose se recorre entera
// (cámara y mira, sin cambiar la dirección) para que la mira quede dentro de esa caja. Pedido a A en docs/carriles/C.md.
const cajaMira = new THREE.Box3(), vMira = new THREE.Vector3();
function alcanzable(p) {
  if (!p) return p;
  cajaMira.makeEmpty(); for (const m of todosTocables()) cajaMira.expandByObject(m); if (cajaMira.isEmpty()) return p;
  cajaMira.expandByScalar(cajaMira.getSize(vMira).length() * 0.08);       // el kit: 10 %; aquí un poco menos, para no rozar su tope
  const d = cajaMira.clampPoint(p.t, vMira).sub(p.t); if (d.lengthSq() < 1e-10) return p;
  return { ...p, p: p.p.clone().add(d), t: p.t.clone().add(d) };
}
const otraPose = (p) => !!p && (Math.abs(p.p.distanceTo(p.t) / camara.position.distanceTo(controles.target) - 1) > 0.04 || p.t.distanceTo(controles.target) > 0.02);
let tAjusteTodo = 0;
function poseVista(n) {
  if (n === "completa") { const p = verTodo(); if (p) return p; }
  const fija = (t, d, tam, cel) => { const tt = new THREE.Vector3(...t); return { p: tt.clone().addScaledVector(new THREE.Vector3(...d).normalize(), distPara(camara.aspect < 1 && cel || tam)), t: tt }; };
  // 18:25 (Gato, paso 9): la flama y el alambre, de la boca hasta donde está el alambre, en la franja que no tapa la tarjeta
  if (n === "flama") { const b = MQ ? MQ.puntoBoca().clone() : new THREE.Vector3(0, 0.16, 0), alto = Math.max(E.sonda_mm / 1000, 0.07) + 0.012;
    return enFranja(b.add(new THREE.Vector3(-0.02, alto / 2 - 0.004, 0)), [0.5, 0.18, 1], 0.058, alto / 2 + 0.004); }
  if (n === "collarin") return fija([0, 0.06, 0], [0.55, 0.3, 1], 0.06);
  if (n === "llave") return fija([0.17, 0.03, -0.19], [0.3, 0.7, 1], 0.08);
  if (n === "manguera") return fija([0.1, 0.03, -0.11], [0.2, 1, 0.8], 0.15);
  // ronda 2: la caja en la mano izquierda, de cerca. 12:40: la mira va 3.5 cm a la izquierda para que la caja quede en la
  // mitad derecha: a la izquierda del centro kit/paneles.js baja el aviso (y su ×) y tapaba la lija
  if (n === "raspar") return fija([0.07, 0.085, 0.085], [0.25, 0.35, 1], 0.1, 0.11);   // 18:25: más lejos, la mano ocupa ≤ 1/3 de la pantalla
  if (n === "cerillo") return fija([0.03, 0.075, 0.05], [0.3, 0.4, 1], 0.1, 0.105);   // la caja y la boca del tubo, de cerca
  return fija([0.035, 0.15, -0.06], [0.42, 0.42, 1], 0.17, 0.165);   // 11 dic (Gato): «Ver todo» quedaba muy lejos en el cel
}
function ponerCamara(pose) { camara.position.copy(pose.p); if (controles) { controles.target.copy(pose.t); controles.update(); } camara.lookAt(pose.t); }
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

// ---------------------------------------------------------------- el mechero, la mesa y el alambre
const partes = {}, tocables = [], realces = {};
const CAJA_MOVER = [-0.065, 0.03], SOPORTE_X = 0.118, SOPORTE_ALTO = 0.345;   // m: la caja al frente; el soporte del alambre
let soporteSonda = null;
let FICHAS = [], fichaActual = null, MQ = null, sonda = null, alambre = null, brilloAlambre = null, grieta = null, matAlambre = null, matHollin = null;
function controlDeNombre(n) {
  if (!n) return null;
  if (n === "sonda") return "sonda";
  if (n.startsWith("pr_")) return n.slice(3);                       // objetos de las prácticas 2 y 3 (practicas.js)
  if (n.startsWith("mechero_caja_cerillos") || n.startsWith("mechero_cerillo")) return "cerillo";
  if (n.startsWith("mechero_llave")) return "gas";
  if (n.startsWith("mechero_collarin")) return "aire";
  if (n.startsWith("mechero_manguera") || n.startsWith("mechero_entrada_gas")) return "manguera";
  if (n.startsWith("mechero_flama")) return null;
  if (n.startsWith("mechero")) return "mechero";
  return null;
}
const REALCE = { manguera: ["mechero_manguera"], aire: ["mechero_collarin"], cerillo: ["mechero_caja_cerillos", "mechero_cerillo"], gas: ["mechero_llave_palanca"], sonda: ["sonda"] };
function nombreDe(o) { while (o) { if (o.name && (partes[o.name] || o.name === "sonda")) return o.name; o = o.parent; } return null; }
function parteDe(o) { while (o) { if (FICHAS.some((f) => f.nodo === o.name)) return o.name; o = o.parent; } return null; }
const tipoDe = (o) => o.material?.userData?.tipo;

function prepararModelo(g) {
  escena.add(g);
  g.traverse((o) => { if (/^mechero/.test(o.name)) partes[o.name] = o; });
  // 11 dic (Gato, en su cel): la caja de cerillos quedaba encima de la manguera y no se podía agarrar. Va al frente del
  // mechero, en la mesa libre (la caja y su cerillo se mueven juntos, antes de que quemador.js anote el reposo)
  for (const n of ["mechero_caja_cerillos", "mechero_cerillo"]) { partes[n].position.x += CAJA_MOVER[0]; partes[n].position.z += CAJA_MOVER[1]; }
  for (const c of Object.keys(REALCE)) realces[c] = { material: materialRealce(), mallas: [] };
  // el alambre de nicromo con sus pinzas de madera: horizontal, cruza la flama sobre la boca del tubo
  sonda = new THREE.Group(); sonda.name = "sonda";
  matAlambre = materialNPR({ name: "nicromo", userData: { cv_tipo: "metal", cv_hex: "8E9196" } });
  alambre = new THREE.Mesh(new THREE.CylinderGeometry(0.0007, 0.0007, 0.07, 8), matAlambre); alambre.rotation.z = Math.PI / 2; alambre.position.x = 0.012;
  const madera = materialNPR({ name: "pinza_madera", userData: { cv_tipo: "toon", cv_hex: "C89B62" } });
  const mango = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.006, 0.011), madera); mango.position.x = 0.088;
  const resorte = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.012, 10), materialNPR({ name: "resorte", userData: { cv_tipo: "metal", cv_hex: "B9BCC2" } }));
  resorte.position.x = 0.07; resorte.rotation.x = Math.PI / 2;
  brilloAlambre = new THREE.Mesh(new THREE.CylinderGeometry(0.0016, 0.0016, 0.03, 8, 1, true), new THREE.MeshBasicMaterial({ color: "#ff5a1f", transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  brilloAlambre.rotation.z = Math.PI / 2; brilloAlambre.raycast = () => {};
  // zona para agarrar (el alambre es muy delgado para el dedo)
  const zona = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.016, 0.022), new THREE.MeshBasicMaterial({ visible: false })); zona.position.x = 0.05; zona.userData.nombre = "sonda";
  // 11 dic (Gato): el alambre flotaba en el aire. Ahora lo sostiene un soporte apoyado en la mesa: base, varilla y una nuez
  // que sube y baja con el alambre (tocar el soporte también lo mueve)
  const acero = materialNPR({ name: "soporte_alambre", userData: { cv_tipo: "toon", cv_hex: "8D949E" } });
  const nuez = new THREE.Mesh(new THREE.BoxGeometry(0.013, 0.015, 0.022), acero); nuez.position.set(SOPORTE_X, 0, 0.006);
  sonda.rotation.y = Math.PI;                            // el mango y su soporte quedan a la izquierda: a la derecha pasa la manguera
  sonda.add(alambre, mango, resorte, brilloAlambre, zona, nuez);
  escena.add(sonda);
  soporteSonda = new THREE.Group(); soporteSonda.name = "sonda_soporte";
  const pie = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.007, 0.055), acero); pie.position.set(0, 0.0035, 0.008);
  const varilla = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, SOPORTE_ALTO, 12), acero); varilla.position.y = SOPORTE_ALTO / 2;
  for (const m of [pie, varilla]) m.userData.nombre = "sonda";
  soporteSonda.add(pie, varilla); escena.add(soporteSonda);
  // la mesa
  const mesa = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.002, 0.6), materialNPR({ name: "mesa_m", userData: { cv_tipo: "toon", cv_hex: "C9CFD8" } }));
  mesa.position.set(0.06, -0.0011, -0.06); escena.add(mesa);
  const mallas = [];
  escena.traverse((o) => { if (o.isMesh && o !== mesa && o.material.visible !== false) mallas.push(o); });
  for (const o of mallas) {
    if (o === brilloAlambre) continue;
    const m0 = o.material, nombre = nombreDe(o);
    if (!m0.isShaderMaterial) o.material = materialNPR(m0);
    const tipo = tipoDe(o);
    if (tipo === "flama") { o.raycast = () => {}; continue; }
    tocables.push(o);
    if (nombre && (tipo === "toon" || tipo === "metal" || tipo === "coral")) contorno(o, o.parent === sonda ? 0.0006 : grosorDe(o));
    for (const [c, ns] of Object.entries(REALCE)) {
      if (!ns.some((n) => { let p = o; while (p) { if (p.name === n) return true; p = p.parent; } return false; })) continue;
      const r = contorno(o, 0.0017, realces[c].material); r.visible = false; r.renderOrder = 2; r.userData.malla = o; r.userData.nodo = ns.find((n) => { let p = o; while (p) { if (p.name === n) return true; p = p.parent; } return false; }); realces[c].mallas.push(r);
    }
  }
  tocables.push(zona);
  // zonas de toque grandes (invisibles) para la caja y para el cerillo en la mano: el dedo no atina a algo de 4 cm
  const zCaja = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.05, 0.075), new THREE.MeshBasicMaterial({ visible: false })); zCaja.position.set(0, 0.02, 0); zCaja.userData.nombre = "mechero_caja_cerillos";
  const zCerillo = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 8), new THREE.MeshBasicMaterial({ visible: false })); zCerillo.userData.nombre = "mechero_cerillo";
  partes.mechero_caja_cerillos.add(zCaja); partes.mechero_cerillo.add(zCerillo); tocables.push(zCaja, zCerillo);
  for (const n of ["mechero_flama_azul", "mechero_flama_cono", "mechero_flama_amarilla"]) partes[n].visible = false;
  // la grieta de la manguera (reto «algo anda mal»): nodo del modelo (15 dic: hendidura con los labios abiertos, no una
  // raya), oculta mientras la manguera está bien
  grieta = partes.mechero_manguera_grieta; grieta.visible = false; grieta.traverse((o) => { o.raycast = () => {}; });
  mangueraCasa = partes.mechero_manguera.position.clone();
  // 18:25 (Gato, paso 9): una marca tenue (un anillo azul claro) a la altura de la punta del cono azul de adentro
  MARCA_CONO = new THREE.Mesh(new THREE.TorusGeometry(0.0095, 0.00035, 6, 40), new THREE.MeshBasicMaterial({ color: "#bfe6ff", transparent: true, opacity: 0.5, depthWrite: false }));
  MARCA_CONO.rotation.x = Math.PI / 2; MARCA_CONO.visible = false; MARCA_CONO.raycast = () => {}; MARCA_CONO.renderOrder = 3; escena.add(MARCA_CONO);
  MQ = crearQuemador({ partes, escena, camara, lienzo: renderer.domElement, contenedor: $("escena"), aviso, cambio, activo: () => !E.conocer && !REC.activo,
    rodear: (p) => { const d = rodear(p); if (d && performance.now() - tAvisoMano > 2500) { tAvisoMano = performance.now(); peligro(TEXTO_MANO); } return d; } });
  const caja = partes.mechero_caja_cerillos; caja.updateMatrixWorld(true);
  CER.casa = caja.position.clone(); CER.cab0 = caja.worldToLocal(MQ.cabezaMundo());
  CER.q0 = caja.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(partes.mechero_cerillo.getWorldQuaternion(new THREE.Quaternion()));
}

// ---------------------------------------------------------------- el alambre en la flama (zonas: datos.json; la curva es ilustrativa)
let tCono = 0, tAmarilla = 0, tQuieto = 0;
function temperaturaZona(mm) {
  const t = E.tipo_de_flama, p = puntaCono(), arriba = 62 * alturaFlama(), aire = 23;
  if (mm < 0) return aire;
  if (t === "azul" || t === "sopla") {
    const k = t === "sopla" ? 0.55 : 1;
    if (mm < p - 2) return aire + k * (300 + 60 * (mm / Math.max(1, p)) - aire);            // dentro del cono: gas sin quemar
    if (mm <= p + 10) return aire + k * (1300 - aire);                                     // justo arriba de su punta: lo más caliente
    if (mm <= arriba + 25) return aire + k * (1300 - aire) * (1 - (mm - p - 10) / (arriba + 25 - p - 10)) ** 1.4;
    return aire;
  }
  if (t === "luminosa") return mm < 150 * alturaFlama() ? 520 : aire;                      // amarilla: alta pero fría y tizna
  return aire;
}
function pasoSonda(dt) {
  const meta = temperaturaZona(E.sonda_mm) * (E.hollin ? 0.75 : 1);
  const antes = E.sonda_c;
  E.sonda_c += (meta - E.sonda_c) * (1 - Math.exp(-dt / (meta > E.sonda_c ? 1.1 : 2.2)));
  const azul = E.tipo_de_flama === "azul", p = puntaCono();
  E.en_punto_caliente = azul && E.sonda_mm >= p - 2 && E.sonda_mm <= p + 10;
  const rojo = E.sonda_c > 900;
  if (rojo !== E.alambre_rojo) { E.alambre_rojo = rojo; cambio(); }
  // errores: dentro del cono (2 s) y en la flama amarilla (2 s: se tizna)
  tCono = azul && E.sonda_mm < p - 2 ? tCono + dt : 0;
  if (tCono > 2) { tCono = -1e9; pulso("en_el_cono"); }
  if (!azul || E.sonda_mm >= p - 2) tCono = Math.max(tCono, 0);
  tAmarilla = E.tipo_de_flama === "luminosa" && temperaturaZona(E.sonda_mm) > 100 ? tAmarilla + dt : 0;
  if (tAmarilla > 2 && !E.hollin) { E.hollin = true; cambio(); }
  return Math.abs(E.sonda_c - antes) > 0.5;
}
function moverSonda(mm, sonido = false) {
  const v = limitar(Math.round(mm), 0, SONDA_MAX);
  if (v === E.sonda_mm) return;
  E.sonda_mm = v; if (sonido) sonarObjeto("mechero/sonda"); tocoAlgo();
}
function dibujarSonda() {
  const b = MQ.puntoBoca();
  sonda.position.set(b.x, b.y + E.sonda_mm / 1000, b.z);
  soporteSonda.position.set(b.x - SOPORTE_X, 0, b.z - 0.0155);
  // al rojo según su temperatura (escala Chapman/Stirling: fisica.js); al sacarlo se enfría y el brillo baja solo
  const k = brilloCalor(E.sonda_c, brilloAlambre.material.color);
  brilloAlambre.material.opacity = 0.95 * k; brilloAlambre.visible = k > 0.005;
  brilloAlambre.scale.set(1, 0.6 + 0.6 * k, 1);
  alambre.material = E.hollin ? (matHollin ||= materialNPR({ name: "hollin", userData: { cv_tipo: "toon", cv_hex: "2A2A2A" } })) : matAlambre;
}

// ---------------------------------------------------------------- física visible: todo sale del estado (temperaturas, el cerillo)
let cerilloAntes = null, tHumoApagado = 0, carbon = null;
const pApagado = new THREE.Vector3();
const vF = new THREE.Vector3();
function fisicaVisible(dt) {
  const b = MQ.puntoBoca(), t = E.tipo_de_flama, prendida = E.encendido && (t === "azul" || t === "luminosa" || t === "sopla");
  // el aire tiembla sobre la flama: más alto y fuerte en la azul (más caliente); en la amarilla, menos
  const altoF = (t === "luminosa" ? 0.150 : 0.062) * alturaFlama();
  TEMBLOR.fuente("flama").poner({ base: vF.copy(b).add(new THREE.Vector3(0, altoF * 0.55, 0)), alto: altoF * (t === "luminosa" ? 2 : 3.2), ancho: 0.045, fuerza: prendida ? (t === "luminosa" ? 0.65 : 1) : 0 });
  // y sobre el alambre caliente, también fuera de la flama, mientras se enfría
  const pA = sonda ? sonda.localToWorld(new THREE.Vector3(0.012, 0, 0)) : b;
  TEMBLOR.fuente("alambre").poner({ base: pA, alto: 0.05, ancho: 0.05, fuerza: sonda ? limitar((E.sonda_c - 120) / 700, 0, 1) * 0.8 : 0 });
  // el cerillo: humea mientras arde, se ennegrece desde la cabeza y, al apagarse, suelta un hilo de humo
  const c = MQ.cerilloEstado();
  if (c.prendido) HUMO.soltar(c.cabeza.clone().add(new THREE.Vector3(0, 0.012 + 0.024 * (1 - c.quemado * 0.6), 0)), 7, dt, { v: [0, 0.06, 0], tam: 0.004, vidaS: 1.8, dispersa: 0.012 });
  // el hilo sale de donde se apagó (aunque el cerillo ya volvió a su caja) durante 1.4 s
  if (cerilloAntes?.prendido && !c.prendido) { tHumoApagado = 1.4; pApagado.copy(cerilloAntes.cabeza); }
  cerilloAntes = c;
  if (tHumoApagado > 0) { tHumoApagado -= dt; HUMO.soltar(pApagado, 9, dt, { v: [0, 0.05, 0], tam: 0.003, vidaS: 2.2, dispersa: 0.006 }); }
  ponerCarbon(c.prendido ? c.quemado : 0);
  // la flama amarilla echa humo oscuro por la punta: poco sola, más con algo frío adentro (el hollín no alcanza a quemarse)
  if (prendida && t === "luminosa") {
    const frio = (PR?.Q.capsula_en_flama) || (sonda && calorEn(pA, 0.02) > 100);
    HUMO_OSCURO.soltar(b.clone().add(new THREE.Vector3(0, 0.150 * alturaFlama() * 0.95, 0)), frio ? 12 : 2.5, dt, { v: [0, 0.09, 0], tam: frio ? 0.008 : 0.005, vidaS: 2, dispersa: 0.02 });
  }
  let vivo = false;
  for (const h of [HUMO, HUMO_OSCURO, VAPOR]) if (h.paso(dt)) vivo = true;
  return vivo || TEMBLOR.hay();
}
// la madera quemada: una funda negra sobre el palito, de la cabeza hacia la mano, tan larga como lo que ya ardió (≤ 3 cm)
function ponerCarbon(q) {
  const cer = partes.mechero_cerillo; if (!cer) return;
  if (!carbon) {
    const caja = new THREE.Box3(), m = new THREE.Matrix4().copy(cer.matrixWorld).invert(); cer.updateMatrixWorld(true);
    // solo la madera que se ve: sin la esfera invisible de toque (2.4 cm) ni la flama
    cer.traverse((o) => { if (o.isMesh && o.material.visible !== false && !o.material.transparent) { o.geometry.computeBoundingBox(); caja.union(o.geometry.boundingBox.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(m, o.matrixWorld))); } });
    const gy = Math.max(0.0012, (caja.max.y - caja.min.y) * 0.62), gz = Math.max(0.0012, (caja.max.z - caja.min.z) * 0.62);
    carbon = new THREE.Mesh(new THREE.BoxGeometry(1, gy, gz).translate(-0.5, 0, 0), materialNPR({ name: "madera_quemada", userData: { cv_tipo: "toon", cv_hex: "231B15" } }));
    carbon.raycast = () => {}; carbon.name = "cerillo_carbon"; carbon.position.set(0.0225 - 0.003, (caja.max.y + caja.min.y) / 2, (caja.max.z + caja.min.z) / 2); cer.add(carbon);
  }
  const L = 0.03 * q; carbon.visible = L > 0.0005; carbon.scale.x = Math.max(1e-4, L);
}

function rectPuntos(l, r) {          // rectángulo en pantalla de unos puntos del mundo
  if (!l.length) return null; let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; const q = new THREE.Vector3();
  for (const p of l) { q.copy(p).project(camara); const x = r.left + (q.x + 1) / 2 * r.width, y = r.top + (1 - q.y) / 2 * r.height; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  return [x0, y0, x1, y1].map(Math.round);
}
// la franja de la escena que no tapa nada (px desde arriba del lienzo): abajo de las vistas y de la tarjeta del Guíame si
// está arriba, arriba de los botones y chips de abajo. 18:25 (Gato): en el paso 9 la tarjeta tapaba el alambre.
function franjaLibre() {
  const r = renderer.domElement.getBoundingClientRect(); let a = 0, b = r.height;
  const pasos = $("pasos"), min = pasos?.classList.contains("minimizada");
  // 18 dic (Gato, en su cel): el texto de ayuda quedaba encima del mechero y los botones de abajo tapaban la caja de
  // cerillos: la pista y la fila de botones también cuentan (en PC los botones van en el panel de la derecha: no tapan)
  const els = [$("vistas"), document.querySelector(".barra"), !pasos?.hidden && !min && pasos, document.querySelector(".zona-conocer"),
    $("pista"), document.querySelector(".acciones"),
    ...document.querySelectorAll("#preparar > summary, #alternativos > summary")].filter(Boolean);
  for (const el of els) {
    if (el.closest("[hidden]")) continue;
    const q = el.getBoundingClientRect(); if (!q.height || !q.width || q.bottom <= r.top || q.top >= r.bottom || q.left >= r.right || q.right <= r.left) continue;
    if ((q.top + q.bottom) / 2 < r.top + r.height / 2) a = Math.max(a, q.bottom - r.top + 6); else b = Math.min(b, q.top - r.top - 6);
  }
  return { a, b: Math.max(b, a + 80), r };
}
// pone `c` (centro, m) con media altura `hh` y medio ancho `hw` en la franja libre, mirando desde la dirección `d`
function enFranja(c, d, hw, hh) {
  const { a, b, r } = franjaLibre(), H = r.height || innerHeight, Hb = b - a;
  const tv = Math.tan(THREE.MathUtils.degToRad(camara.fov) / 2), th = tv * camara.aspect;
  const D = Math.max(hh * H / (0.86 * Hb * tv), hw / (0.9 * th), 0.08);
  const dir = new THREE.Vector3(...d).normalize(), arriba = new THREE.Vector3(0, 1, 0).addScaledVector(dir, -dir.y).normalize();
  const t = c.clone().addScaledVector(arriba, -(H / 2 - (a + b) / 2) * 2 * D * tv / H);   // la franja no está al centro: se corre la mira
  return { p: t.clone().addScaledVector(dir, D), t };
}
// las flamas que se ven ahora (para medir dónde quedan en pantalla); la marca de la punta del cono (paso «caliente»)
const P_FLAMA = () => MQ?.flama() || null;
let MARCA_CONO = null;

// ---------------------------------------------------------------- técnica segura (16 dic, Parte 1: docs/carriles/C.md)
// Arriba de la flama sube una columna de aire caliente: la mano (y lo que lleva) nunca entra; si el dedo del alumno pasa por
// ahí, la mano rodea la columna por su orilla, como una persona, se pone roja y el aviso dice por qué. Radio y alto: verificar.
const CALOR_R = 0.035, CALOR_H = 0.2;
function enCalor(p, r = CALOR_R) { if (!MQ || !E.encendido) return false; const b = MQ.puntoBoca(); return Math.hypot(p.x - b.x, p.z - b.z) < r && p.y > b.y + 0.01 && p.y < b.y + CALOR_H; }   // arriba de la boca: al lado de ella se enciende el cerillo (16 dic)
// lo que hay que mover «p» para que quede en la orilla de la columna caliente (null si ya está fuera)
function rodear(p) {
  if (!enCalor(p)) return null;
  const b = MQ.puntoBoca(); let dx = p.x - b.x, dz = p.z - b.z, d = Math.hypot(dx, dz);
  if (d < 1e-4) { dx = MANGO_H.x; dz = MANGO_H.z; d = 1; }
  return new THREE.Vector3(b.x + dx / d * (CALOR_R + 0.002) - p.x, 0, b.z + dz / d * (CALOR_R + 0.002) - p.z);
}
const MANGO_H = new THREE.Vector3(0.55, 0, 0.83).normalize();       // de dónde llega la mano: el lado del alumno, a su derecha
// la muñeca: hacia afuera de la flama (radial) y hacia el alumno, un poco abajo; nunca por encima de la flama
function desdeAfuera(p) {
  const b = MQ.puntoBoca(), v = new THREE.Vector3(p.x - b.x, 0, p.z - b.z);
  if (v.lengthSq() < 1e-6) v.copy(MANGO_H);
  v.normalize().add(new THREE.Vector3(0, 0, 0.5)).normalize(); v.y = -0.35;
  return v.normalize();
}
// la temperatura de la flama en un punto (°C, 0 afuera): la curva del alambre a esa altura, dentro del radio de la flama
function calorEn(p, r = 0.014) {
  if (!MQ || !E.encendido) return 0;
  const b = MQ.puntoBoca(), d = Math.hypot(p.x - b.x, p.z - b.z), ancho = r + (E.tipo_de_flama === "luminosa" ? 0.004 : 0);
  if (d > ancho || p.y < b.y - 0.002) return 0;
  const t = temperaturaZona((p.y - b.y) * 1000);
  return t <= 30 ? 0 : t * (1 - 0.4 * d / ancho);
}
// el aire junto a p (°C): la columna que sube de la boca y una orilla angosta donde baja a la temperatura del cuarto. A un
// lado de la boca no quema (ahí se acerca el cerillo); arriba de la flama sigue a cientos de grados (verificar cuántos)
function aireEn(p) {
  if (!MQ || !E.encendido) return 20;
  const b = MQ.puntoBoca(), h = p.y - b.y; if (h < 0.01 || h > CALOR_H) return 20;
  const d = Math.hypot(p.x - b.x, p.z - b.z), eje = Math.max(temperaturaZona(h * 1000), 150);
  return 20 + (eje - 20) * (d <= CALOR_R ? 1 : Math.exp(-(d - CALOR_R) / 0.004));
}
// ---------------------------------------------------------------- peligro (18 dic): UN solo lugar decide el rojo
// Gato: «la mano a veces no se pone roja cerca de la flama, pero sí con salpicaduras». Cada caso llamaba a MANO.peligro()
// por su cuenta y con su reloj (junto a la flama, una vez cada 2.5 s y 1.5 s de rojo: a ratos se apagaba). Ahora, cada
// cuadro, decidirPeligro() pregunta a cuánto está lo que la mano tiene cerca (o la punta de lo que lleva) y esta tabla
// dice desde cuántos grados eso es peligroso. Nadie más pinta la mano de rojo.
const PELIGROSO = {            // °C (papel y madera: verificar)
  mano: 49,                    // la piel se quema (Gato, 16 dic: docs/referencias/calor.md, que sube A; con Ollin saldrá de ahí)
  pinza_madera: 250,           // la madera se chamusca: en la flama solo va el fondo del tubo
  papel: 230,                  // el papel se enciende (≈ 233 °C)
};                             // las pinzas de crisol, el alambre y el cerillo aguantan la flama: no están en la tabla
const AVISO_MANO = 44;          // °C: desde aquí avisa (todavía sin rojo); misma referencia
let tAvisoCalor = 0;
const SALPICA_C = 100;         // lo que alcanza a la mano de golpe (agua que brinca, vidrio o metal caliente que tocó)
let manoOcupada = false, tFoco = 0, calorMano = 20, tAvisoPunta = 0, cuadrosRojos = 0;
const foco = (ms = 1500) => { tFoco = Math.max(tFoco, performance.now() + ms); };
function calorCercaDe(p) {     // °C de lo más caliente junto a p (mundo)
  let c = aireEn(p);
  if (performance.now() < tFoco) c = Math.max(c, SALPICA_C);
  if (PR?.id) c = Math.max(c, PR.calorCerca(p));
  return c;
}
function decidirPeligro() {
  calorMano = 20;
  if (!MANO.visible || MANO.enDemo()) return;
  if (!gesto && !manoOcupada) return;                          // ya soltó: la mano se va (roja se quedaría sobre la flama para siempre)
  const p = MANO.puntoAgarre(); if (!p) return;
  calorMano = calorCercaDe(p);
  let rojo = calorMano >= PELIGROSO.mano;
  if (!rojo && calorMano >= AVISO_MANO && performance.now() - tAvisoCalor > 5000) { tAvisoCalor = performance.now(); aviso("Aquí ya se siente caliente: no acerques más la mano.", 3500); }
  const h = PR?.id ? PR.herramienta() : null;                // la punta de lo que la mano lleva
  if (h && calorEn(h.p) >= PELIGROSO[h.que]) { rojo = true; if (performance.now() - tAvisoPunta > 5000) { tAvisoPunta = performance.now(); aviso(h.texto, 5000); } }
  if (rojo) { MANO.peligro(600); cuadrosRojos++; }   // 0.6 s: aguanta cuadros lentos sin parpadear
}
let tPeligro = 0;
const TEXTO_MANO = "¡Por encima de la flama no! Ahí sube aire a cientos de grados y quema aunque no toques el fuego: la mano se queda a un lado.";
const TEXTO_ALAMBRE = "¡Cuidado! Esa parte del alambre está encima de la flama y quema. El alambre se baja desde la pinza del soporte, a un lado de la flama.";
// algo peligroso: la mano se pone roja (aparece donde pasó, si no estaba) y el aviso dice por qué
function peligro(texto, punto) {
  if (!MANO.visible && punto && MANO.encendida) { MANO.mostrar("pellizcar"); MANO.colocar(punto, MANO.orientarDesde(camara, desdeAfuera(punto))); clearTimeout(tPeligro); tPeligro = setTimeout(() => { if (!gesto) MANO.soltar(); }, 1400); }
  foco(); decidirPeligro(); vibrar([20, 30, 20]);
  if (texto) aviso(texto, 6500);
  if (texto === TEXTO_MANO || texto === TEXTO_ALAMBRE) pulso("mano_en_flama");
  cambio();
}

// ---------------------------------------------------------------- la manguera
function tocarManguera(conDedo = false) {          // conDedo: ya la recorrió el dedo (la cámara no hace el recorrido)
  if (!E.manguera_revisada) {
    E.manguera_revisada = true; sesion?.anotar("manguera", { agrietada: E.manguera_agrietada });
    if (!conDedo) { tAjusteTodo = performance.now() + 1500; viajar(poseVista("manguera"), 700); setTimeout(() => { if (vistaNormal === "completa") irA("completa"); }, 1700); }
    grieta.visible = E.manguera_agrietada;
    aviso(E.manguera_agrietada ? "¡Está agrietada! Por ahí se saldría el gas. Jálala para sacarla y mete una buena." : "Revisada de punta a punta: sin grietas, sin dobleces y bien metida en las dos puntas.", 4500);
    sonarObjeto("mechero/manguera", 0.6); vibrar(8); cambio(); return;
  }
  if (E.manguera_agrietada) {
    if (E.llave > 0) { aviso("Primero cierra la llave del gas: no se cambia una manguera con gas."); return; }
    E.manguera_agrietada = false; grieta.visible = false; cambioManguera = null; partes.mechero_manguera.position.copy(mangueraCasa); sonarObjeto("mechero/manguera"); vibrar(12);
    aviso("Manguera nueva, metida hasta el tope en las dos puntas.", 3500); cambio(); return;
  }
  aviso("La manguera está bien: sin grietas y bien metida.", 2500);
}
// 14 dic (lista de realismo): revisar es recorrerla con el dedo de punta a punta (un toque ya no la revisa) y la grieta sale
// cuando el dedo pasa sobre ella; cambiarla es jalar la agrietada fuera de las boquillas y llevar la nueva hasta el tope.
function ejeManguera() { return ejeManguera3d().map(aPantalla); }   // la manguera en pantalla: 9 puntos de una punta a la otra (es curva)
const enEje = (e, k) => { const n = e.length - 1, i = Math.min(n - 1, Math.floor(k * n)), u = k * n - i; return e[i].clone().lerp(e[i + 1], u); };
function ejeManguera3d() {
  const m = partes.mechero_manguera, v = new THREE.Vector3(), pts = [];
  m.updateWorldMatrix(true, true);
  (function ir(o) { if (o === grieta) return; const a = o.geometry?.attributes?.position; if (a) for (let i = 0; i < a.count; i += 3) pts.push(v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld).clone()); o.children.forEach(ir); })(m);
  const bb = new THREE.Box3().setFromPoints(pts), t = bb.getSize(new THREE.Vector3()), ej = t.x >= t.z ? "x" : "z", n = 9;
  const bins = Array.from({ length: n }, () => [new THREE.Vector3(), 0]);
  for (const q of pts) { const b = bins[Math.min(n - 1, Math.floor((q[ej] - bb.min[ej]) / (t[ej] || 1) * n))]; b[0].add(q); b[1]++; }
  return bins.filter((b) => b[1]).map((b) => b[0].divideScalar(b[1]));
}
// 15 dic: el hule se dobla un poco bajo el dedo al recorrerla (hasta 2.5 mm, campana de ~2 cm); nada se mueve en las
// boquillas (la fuerza baja a cero cerca de las puntas) y la grieta baja con el hule
const DOBLA = { mallas: null, punto: new THREE.Vector3(), fuerza: 0, meta: 0, k: 0.5 };
function doblarManguera(dt) {
  if (!DOBLA.mallas) {
    if (!DOBLA.meta) return false;
    DOBLA.mallas = []; const vistas = new Set();
    (function ir(o) {
      if (o === grieta) return;
      let a = o.geometry?.attributes?.position;
      if (o.isMesh && a && !vistas.has(o.geometry)) {
        vistas.add(o.geometry);
        // la malla viene cuantizada (enteros de 16 bits): escribir el doblez ahí desbordaba el entero y el vértice saltaba
        // ~1 m (el contorno rojo, que comparte esta geometría, se estiraba hasta arriba de la pantalla). Se pasa a flotantes.
        if (!(a.array instanceof Float32Array) || a.isInterleavedBufferAttribute) {
          const f = new Float32Array(a.count * 3); for (let i = 0; i < a.count; i++) f.set([a.getX(i), a.getY(i), a.getZ(i)], i * 3);
          o.geometry.setAttribute("position", a = new THREE.BufferAttribute(f, 3));
        }
        const orig = new Float32Array(a.count * 3); for (let i = 0; i < a.count; i++) orig.set([a.getX(i), a.getY(i), a.getZ(i)], i * 3); DOBLA.mallas.push({ m: o, a, orig }); }
      o.children.forEach(ir);
    })(partes.mechero_manguera);
    DOBLA.grieta0 = grieta.position.clone();
  }
  const antes = DOBLA.fuerza;
  DOBLA.fuerza += (DOBLA.meta - DOBLA.fuerza) * Math.min(1, dt * (DOBLA.meta ? 14 : 9));
  if (!DOBLA.meta && DOBLA.fuerza < 0.01) DOBLA.fuerza = 0;
  if (antes === 0 && DOBLA.fuerza === 0) return false;
  const hondo = 0.0025 * DOBLA.fuerza * Math.min(1, DOBLA.k / 0.15, (1 - DOBLA.k) / 0.15), s2 = 0.018 * 0.018, q = new THREE.Vector3(), abajo = new THREE.Vector3();
  const empuja = (obj, x, y, z, P, D, esc) => { const d2 = ((x - P.x) ** 2 + (y - P.y) ** 2 + (z - P.z) ** 2) / (esc * esc); const w = Math.exp(-d2 / s2) * hondo; return [x + D.x * w, y + D.y * w, z + D.z * w]; };
  for (const { m, a, orig } of DOBLA.mallas) {
    m.updateWorldMatrix(true, false);
    const P = m.worldToLocal(q.copy(DOBLA.punto)), D = m.worldToLocal(abajo.set(DOBLA.punto.x, DOBLA.punto.y - 1, DOBLA.punto.z)).sub(P), esc = D.length();   // local por metro
    for (let i = 0; i < a.count; i++) { const [x, y, z] = empuja(m, orig[i * 3], orig[i * 3 + 1], orig[i * 3 + 2], P, D, esc); a.setXYZ(i, x, y, z); }
    a.needsUpdate = true;
  }
  const pa = grieta.parent; pa.updateWorldMatrix(true, false);
  const P = pa.worldToLocal(q.copy(DOBLA.punto)), D = pa.worldToLocal(abajo.set(DOBLA.punto.x, DOBLA.punto.y - 1, DOBLA.punto.z)).sub(P);
  grieta.position.fromArray(empuja(pa, DOBLA.grieta0.x, DOBLA.grieta0.y, DOBLA.grieta0.z, P, D, D.length()));
  return true;
}
function sobreManguera(eje, x, y) {  // { k: 0…1 a lo largo, d: px del dedo a la manguera }
  let mejor = { k: 0, d: Infinity }; const n = eje.length - 1;
  for (let i = 0; i < n; i++) {
    const a = eje[i], b = eje[i + 1], dx = b.x - a.x, dy = b.y - a.y, u = Math.min(1, Math.max(0, ((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy || 1)));
    const d = Math.hypot(a.x + dx * u - x, a.y + dy * u - y); if (d < mejor.d) mejor = { k: (i + u) / n, d };
  }
  return mejor;
}
let cambioManguera = null, mangueraCasa = null;   // "fuera": la agrietada ya salió y la nueva espera a un lado
const FUERA = new THREE.Vector3(0, 0, 0.06);
function empezarManguera(g, ev) {
  if (E.manguera_revisada && E.manguera_agrietada) {
    if (E.llave > 0) { aviso("Primero cierra la llave del gas: no se cambia una manguera con gas."); return false; }
    g.jala = true; g.p0 = mangueraCasa.clone().add(cambioManguera ? FUERA : new THREE.Vector3()); return true;
  }
  g.eje3 = ejeManguera3d(); g.eje = g.eje3.map(aPantalla);
  const s = sobreManguera(g.eje, ev.clientX, ev.clientY), q = aPantalla(grieta.getWorldPosition(new THREE.Vector3()));
  Object.assign(g, { k0: s.k, k1: s.k, kg: sobreManguera(g.eje, q.x, q.y).k, lx: ev.clientX, ly: ev.clientY });
  return true;
}
function moverManguera(g, ev) {
  if (g.jala) {                      // la manguera sigue al dedo sobre el plano de la mesa
    const m = partes.mechero_manguera; rayo(ev); plano.set(new THREE.Vector3(0, 1, 0), -m.getWorldPosition(new THREE.Vector3()).y);
    if (!rc.ray.intersectPlane(plano, golpe)) return;
    const p = m.parent.worldToLocal(golpe.clone());
    if (!g.ancla) g.ancla = p; else m.position.copy(g.p0).add(p.sub(g.ancla));
    return;
  }
  const s = sobreManguera(g.eje, ev.clientX, ev.clientY);
  if (s.d > 45) return;              // el dedo se salió de la manguera: lo ya recorrido sigue contando
  g.k0 = Math.min(g.k0, s.k); g.k1 = Math.max(g.k1, s.k); g.kAhora = s.k;
  DOBLA.punto.copy(enEje(g.eje3, s.k)); DOBLA.k = s.k; DOBLA.meta = 1;
  roceMovido("mechero/manguera", Math.hypot(ev.clientX - g.lx, ev.clientY - g.ly), 300); g.lx = ev.clientX; g.ly = ev.clientY;
  if (E.manguera_agrietada && !grieta.visible && g.kg >= g.k0 - 0.06 && g.kg <= g.k1 + 0.06) {
    grieta.visible = true; g.encontro = true; vibrar(20); MANO.parpadeo(); MANO.destello();
    aviso(E.llave > 0 ? "¡Aquí está agrietada y sisea: se escapa el gas!" : "¡Aquí está agrietada! Por ahí se saldría el gas.", 3000);
    if (E.llave > 0) sonarObjeto("mechero/gas", 0.6);
  }
}
function soltarManguera(g, ev) {
  if (!g.movio) { aviso(g.jala ? (cambioManguera ? "Arrastra la manguera nueva hasta las boquillas." : "Jala la manguera agrietada para sacarla de las boquillas.") : "Recorre la manguera con el dedo, de la llave al mechero: así se buscan las grietas.", 3200); return; }
  if (g.jala) {
    const m = partes.mechero_manguera;
    if (!cambioManguera) {
      if (Math.hypot(ev.clientX - g.x0, ev.clientY - g.y0) < 50) { m.position.copy(g.p0); aviso("Jálala más: tiene que salir de las dos boquillas.", 2600); return; }
      cambioManguera = "fuera"; grieta.visible = false; m.position.copy(g.p0).add(FUERA); sonarObjeto("mechero/manguera", 0.5); vibrar(10);
      aviso("Afuera. Ahora mete la nueva: arrástrala hasta las boquillas, hasta el tope.", 3500); return;
    }
    const c = aPantalla(m.parent.localToWorld(mangueraCasa.clone())), meta = aPantalla(m.parent.localToWorld(m.position.clone()));
    m.position.copy(g.p0);
    if (Math.hypot(meta.x - c.x, meta.y - c.y) > 30) { aviso("Llévala hasta las boquillas y métela hasta el tope.", 2600); return; }
    tocarManguera(true); return;
  }
  if (g.k1 - g.k0 >= 0.8)   /* en la punta de la llave el dedo agarraría la palanca */ { tocarManguera(true); MANO.destello(); return; }
  if (!g.encontro) aviso(g.k1 - g.k0 > 0.05 ? "Recórrela completa, de la llave hasta el mechero: una grieta puede estar en cualquier parte." : "Recorre la manguera con el dedo, de una punta a la otra.", 3000);
}

// ---------------------------------------------------------------- avisos, errores y Guíame
let tAviso = 0;
function aviso(t, ms = AVISO_MS) { $("aviso-texto").textContent = t; $("aviso").hidden = false; clearTimeout(tAviso); tAviso = setTimeout(limpiarAvisos, ms); cambio(); }
function limpiarAvisos() { $("aviso").hidden = true; cambio(); }
const TEXTO_PROPIO = {
  sin_proteccion: "¡Cuidado! Sin prepararte, un mechón suelto o un papel de la mesa se chamusca con la flama. El cerillo se apagó: completa «Prepárate» antes de encender.",
  solo: "Un mechero encendido nunca se deja solo: si no lo estás usando, apágalo (cierra la llave).",
  dentro_del_cono: "El alambre casi no se calienta: está dentro del cono azul, donde hay gas sin quemar. Súbelo justo arriba de la punta del cono.",
  calentar_con_amarilla: "Con la flama amarilla el alambre se tizna de hollín y calienta poco. Abre el collarín hasta la flama azul.",
};
// quemador.js ya avisa la llamarada, la fuga, el cerillo, la flama calada o que sopla y la quemadura: solo se cuentan
const YA_AVISA = new Set(["gas_antes", "fuga", "cerillo_consumido", "calada", "sopla", "tocar_caliente",
  // 16 dic: estos ya dicen su porqué con peligro() o el aviso de la práctica (la consecuencia del archivo es para el resumen)
  "mano_sobre_flama", "soltar_en_flama", "limpiar_caliente", "capsula_caliente_mano", "tubo_quieto", "boca_hacia_alguien"]);
function alEntrarError(e) {
  if (!YA_AVISA.has(e.id)) aviso(TEXTO_PROPIO[e.id] || e.consecuencia, 7000);
  if (e.id === "sin_proteccion") { $("escena").classList.add("chamusca"); setTimeout(() => $("escena").classList.remove("chamusca"), 900); }
  if (e.id === "solo") { orbitado = false; tAjusteTodo = performance.now() + 6000; viajar({ p: camara.position.clone().multiplyScalar(1.5), t: controles.target.clone() }, 1200); }
  sonar.tope(0.35); vibrar(25);
}
let L = null, GUIAME = null, RES = null, PRUEBA = null, sesion = null, ERRORES = null, guiaActual = null, tListo = 0, GUIAS_LISTAS = 0, PR = null;
const PRACTICA_CONTROLES = new Set(["capsula", "pinzas", "papel", "tubo", "pinza", "gradilla"]);
const realceDe = (c) => realces[c] || PR?.realces[c];
// ---------------------------------------------------------------- prácticas (16 dic): encender (la de siempre), combustión y tubo de ensayo
// Cada una con su Guíame (mechero.json → practicas). Las 2 y 3 empiezan con el mechero ya encendido y preparado: encender ya
// es la práctica 1. Sus modelos (cápsula, pinzas, tubo) se piden al elegirla: no pesan en el arranque.
let practica = "encender";
const RESPUESTAS = { respuesta_hollin: { bien: 1, codigo: "falta_oxigeno", no: "Fíjate en el collarín: cerrado entra menos aire. ¿Qué le faltó al gas para quemarse completo?" } };
function responder(variable, valor, paso) {
  const r = RESPUESTAS[variable]; if (!r) return false;
  if (paso.pide.opciones.indexOf(valor) !== r.bien) return r.no;
  PR.Q[variable] = r.codigo; E[variable] = r.codigo; MANO.destello(); cambio(); return true;
}
async function elegirPractica(id) {
  if (!L) return;
  practica = id; $("practica").value = id;
  const abierta = GUIAME?.G.activa;
  const p = id === "encender" ? null : L.datos.practicas?.[id];
  const D = p ? leerDatos({ ...L.datos, guia: p.guia, orden_guiame: undefined, cuidado: { antes: [], despues: [] }, arranque_guia: p.arranque }) : null;
  L.guiame = D ? D.guiame : L.guiame0; L.arranqueGuia = D ? D.arranqueGuia : L.arranque0; L.listoGuia = p?.listo || L.listo0;
  crearGuia();
  sonda.visible = soporteSonda.visible = !p;
  $("cargando").hidden = false; $("cargando").textContent = "Cargando la práctica…";
  try { await PR.elegir(p ? id : null); } catch (e) { reportar(e, "mechero"); }
  $("cargando").hidden = true;
  empezarDe(p ? L.arranqueGuia : null);
  if (abierta) abrirGuia(true); else irA("completa");
  $("pista").textContent = p?.pista || L.pista0;
  cambio();
}
// Guíame (estándar §3, 10 dic): al cambiar de paso la cámara va a la vista de la pieza que hay que tocar (solo al cambiar:
// después el alumno gira como quiera) y la flecha cae sobre esa pieza (la caja o el cerillo, no los dos)
const VISTA_PASO = { manguera: "manguera", aire: "collarin", sacar: "raspar", cerillo: "raspar", boca: "completa", gas: "completa", azul: "completa",
  caliente: "flama", apagar: "completa", enfriar: "completa", cerrar: "collarin",
  // prácticas 2 y 3: cerrar la llave, de cerca (en la vista de la práctica la palanca queda en la orilla y la flecha no cabe)
  c_amarilla: "collarin", c_apagar: "llave", t_apagar: "llave" };
let encuadreDe = "";
function encuadrarPaso() {
  const clave = guiaActual ? String(GUIAME.G.paso) : "";
  if (clave === encuadreDe) return;
  if (gesto) return;      // 16 dic: con algo en la mano la cámara no se mueve (el tubo se salía de la flama); encuadra al soltar
  encuadreDe = clave;
  const v = guiaActual && (VISTA_PASO[guiaActual.id] || (PR?.id ? "completa" : null));
  if (v && !REC.activo && (v !== vistaNormal || orbitado)) irA(v);
}
// abrir el gas: si el cerillo se apagó o no está en la boca, la flecha va al cerillo (lo que dice el texto del paso)
const gasOCerillo = () => (!E.encendido && E.cerillo !== "encendido_en_la_boca" ? "cerillo" : "gas");
function mallasFlecha(g) {
  const pr = PR?.id && PR.flecha(g.id); if (pr) return pr;    // prácticas: a lo que la mano agarra (aros, mango, fondo del tubo)
  const ms = realceDe(g.control)?.mallas;
  // 18:25: la flecha va al alambre (antes al centro de pinza, resorte, nuez y alambre juntos: caía lejos, sobre la tarjeta)
  if (ms && g.control === "sonda") { const a = ms.filter((m) => m.userData.malla === alambre); return a.length ? a : ms; }
  if (!ms || g.control !== "cerillo") return ms || null;
  const nodo = g.id === "sacar" || g.id === "cerillo" || E.cerillo !== "guardado" ? "mechero_cerillo" : "mechero_caja_cerillos";
  const unas = ms.filter((m) => m.userData.nodo === nodo);
  return unas.length ? unas : ms;
}
let quemAntes = false, matRealcePr = null;
function base() { return { ...MECHERO0, ...PAGINA0, ...estadoPracticas(), conocer: E.conocer }; }
function empezarDe(arr) {
  const { nota, ...a } = arr || {};
  Object.assign(E, base(), a);
  clearTimeout(tAviso); $("aviso").hidden = true;   // empezar de nuevo: el aviso de antes ya no aplica (y su × se quedaba con el siguiente toque)
  tCono = tAmarilla = tQuieto = 0;
  if (grieta) { grieta.visible = false; cambioManguera = null; partes.mechero_manguera.position.copy(mangueraCasa); }
  CER.fase = null; CER.s = 0; CER.k = 0; CER.puesto = false; if (CER.casa) partes.mechero_caja_cerillos.position.copy(CER.casa);
  MQ?.reiniciar(E); sincronizarMechero();
  if (PR?.id) { PR.reiniciar(Object.fromEntries(Object.entries(a).filter(([k]) => k in PR.Q))); Object.assign(E, PR.Q); }
  ERRORES?.reiniciar();
  pintarPreparar();
}
function sincronizarMechero() { if (MQ) for (const k of Object.keys(MECHERO0)) E[k] = MQ.Q[k]; }
function prepararKit() {
  const contados = L.errores.filter((e) => e.f && e.cuenta && e.en_esta_pagina !== false).map((e) => e.id);
  sesion = crearSesion("mechero-sesion-v1", contados);
  ERRORES = vigilarErrores(L.errores.filter((e) => e.en_esta_pagina !== false), { sesion, alEntrar: alEntrarError });
  L.guiame0 = L.guiame; L.arranque0 = L.arranqueGuia; L.pista0 = $("pista").textContent;
  L.listo0 = L.listoGuia = "Encendiste como en el laboratorio: preparado, manguera revisada, cerillo primero y luego el gas, flama azul, el punto más caliente, apagado con la llave y el tubo frío.";
  crearGuia();
  RES = crearResaltado({ partes, parteDe, parteEn, camara, lienzo: renderer.domElement, escena: $("escena"), zonaLibre,
    titulo: () => fichaActual?.f[0] || "", activo: () => true, cambio, grosor: 0.0009 });
  const retos = L.retos.map((r) => retoDeDatos(r, {
    empezar: () => { if (GUIAME.G.activa) abrirGuia(false); },
    alEmpezar: (x) => { aviso(`¡Reto! ${x.datos.texto}`); irA("completa"); cambio(); },
    bien: () => "¡Logrado! Así se usa un mechero.",
    fueraDeTiempo: "Se acabó el tiempo. Recuerda: prepárate, revisa la manguera, cerillo primero y luego el gas; flama azul con el collarín.",
  }));
  PRUEBA = crearPrueba({
    preguntas: L.preguntas, retos, sesion, abrirResumen, vibrar, barajar: true, aplicar: (a) => empezarDe(a),
    perfecto: "¡Perfecto! Ahora demuéstralo con el mechero.", repaso: "Repasa con «Conocer las partes» o sigue con el reto.",
  });
}
// el Guíame de la práctica elegida (se vuelve a crear al cambiar de práctica)
function crearGuia() {
  GUIAME = crearGuiame({
    pasos: L.guiame, sesion, arranque: L.arranqueGuia, aplicar: () => {}, responder,
    listo: L.listoGuia,
    alListo: () => { if (!tListo) { GUIAS_LISTAS++; tListo = setTimeout(() => { tListo = 0; if (GUIAME.G.paso >= L.guiame.length) abrirGuia(false); }, AVISO_MS); } },
  });
  GUIAME.llenarLista();
  demoVisto = ""; encuadreDe = "";
}
function abrirGuia(v = true) {
  clearTimeout(tListo); tListo = 0;
  limpiarAvisos();
  GUIAME.reiniciar(v);
  $("pasos").hidden = !v;
  $("b-guia").setAttribute("aria-pressed", String(v));
  if (v) { empezarDe(L.arranqueGuia); $("ficha").hidden = true; $("pista").hidden = true; RES.quitar(); if (E.conocer) modoConocer(false); irA("completa"); }
  else $("pista").hidden = false;
  cambio();
}
function abrirResumen(v = true) {
  $("resumen").hidden = !v;
  if (!v) return;
  const d = sesion.datos();
  const filas = filasResumen(d, L.resumenErrores.filter(([id]) => L.errores.some((e) => e.id === id && e.f && e.en_esta_pagina !== false)), L.preguntas.length);
  const en = d.encendidos || [];
  filas.push(["Encendidos: cerillo primero / total", en.length ? `${en.filter((x) => x.cerillo_primero).length} / ${en.length}` : "—"]);
  filas.push(["Segundos de gas sin quemar (total)", en.length ? `${Math.round(en.reduce((a, x) => a + x.gas_s, 0))} s` : "—"]);
  llenarResumen($("resumen-lista"), filas);
  $("resumen-ok").focus();
}
function pintarPreparar() {
  let n = 0;
  document.querySelectorAll("#preparar [data-listo]").forEach((b) => { const v = !!E[b.dataset.listo]; b.setAttribute("aria-pressed", String(v)); n += v; });
  $("preparar-n").textContent = `${n} de 4`;
  $("preparar").classList.toggle("completo", n === 4);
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
  // las flamas solo se ven encendido: en el recorrido se muestran un momento
  ficha(f.nodo, f);
  $("rec-num").textContent = `${REC.i + 1} de ${FICHAS.length}`;
  $("rec-ant").disabled = REC.i === 0; $("rec-sig").disabled = REC.i === FICHAS.length - 1;
  const caja = RES.caja(), c = caja.getCenter(new THREE.Vector3()), tam = Math.min(0.16, Math.max(0.02, caja.getSize(new THREE.Vector3()).length()));
  orbitado = false;
  viajar({ p: c.clone().addScaledVector(new THREE.Vector3(0.45, 0.4, 1.1).normalize(), Math.max(distPara(tam * 0.55) * 1.35, 0.12)), t: c }, 900);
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
  // los chips «Prepárate» y «Controles alternativos» flotan sobre la mesa: «Ver todo» queda arriba de ellos (12 dic, Gato:
  // la caja de cerillos quedaba medio tapada). Se mide su renglón (summary), no la lista abierta.
  for (const q of [...document.querySelectorAll("#preparar > summary, #alternativos > summary")].map((e) => e.getBoundingClientRect()))
    if (q.height && q.top > r.top + r.height * 0.5) abajo = Math.min(abajo, q.top - r.top - 8);
  return { r, arriba: arriba > r.height * 0.6 ? 0 : arriba, abajo: Math.max(abajo, arriba + 60) };
}

// ---------------------------------------------------------------- toques en el 3D
const rc = new THREE.Raycaster(), pt = new THREE.Vector2();
function rayo(ev) { const r = renderer.domElement.getBoundingClientRect(); pt.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1); rc.setFromCamera(pt, camara); }
function parteEn(ev) { rayo(ev); const h = rc.intersectObjects(tocables, false)[0]; return h ? parteDe(h.object) : null; }
// qué pieza agarra el dedo (kit/toques.js): la del paso, luego la tocada de verdad y la más chica; zona mínima de 40 px.
// El cuerpo del mechero tapa: lo que queda detrás de él cuenta como zona.
// lo que se puede tocar ahora: en las prácticas 2 y 3 el alambre y su soporte se guardan y entran sus objetos
const esDeSonda = (o) => { while (o) { if (o === sonda || o === soporteSonda) return true; o = o.parent; } return false; };
const todosTocables = () => (PR?.id ? [...tocables.filter((o) => !esDeSonda(o)), ...PR.tocables] : tocables);
// ¿el dedo toma el alambre encima de la flama? (a menos de 4 cm del eje, a lo largo del alambre en pantalla)
function alambreSobreFlama(ev) {
  const a = aPantalla(sonda.localToWorld(new THREE.Vector3(0, 0, 0))), n = aPantalla(sonda.localToWorld(new THREE.Vector3(SOPORTE_X, 0, 0)));
  const dx = n.x - a.x, dy = n.y - a.y, L = Math.hypot(dx, dy) || 1, t = ((ev.clientX - a.x) * dx + (ev.clientY - a.y) * dy) / (L * L);
  return t * SOPORTE_X < 0.04;
}
function piezasToque() {
  const por = {};
  for (const o of todosTocables()) { const c = controlDeNombre(o.userData.nombre || nombreDe(o)); if (c) (por[c] ||= []).push(o); }
  return { piezas: Object.entries(por).map(([id, nodos]) => ({ id, nodos })), tapan: por.mechero || [] };
}
// 18:25 (Gato: «mientras arrastraba el alambre el aire bajó solo de 61 % a 21 %»): la zona mínima del kit (kit/toques.js,
// 20 px alrededor de una pieza chica) le daba el dedo al collarín junto al alambre o su soporte; el dedo bajaba (como
// para bajar el alambre) y el giro alrededor del collarín le quitaba aire. En el paso del alambre, el collarín y la llave
// solo se agarran tocándolos de verdad. Pedido a A en docs/carriles/C.md (que el kit no dé un giro por zona).
const SOLO_DIRECTO = new Set(["aire", "gas"]);
function bajoElDedo(ev) {
  const o = { camara, lienzo: renderer.domElement, x: ev.clientX, y: ev.clientY, ...piezasToque() };
  let c = candidatosDe(o);
  if (guiaActual?.id === "caliente" || gesto?.control === "sonda") c = c.filter((k) => k.directo || !SOLO_DIRECTO.has(k.id));
  const id = ordenarToques(c, guiaActual?.control ?? null)?.id;
  return id ? { control: id } : null;
}
function aPantalla(v) { const r = renderer.domElement.getBoundingClientRect(), q = v.clone().project(camara); return { x: r.left + (q.x + 1) / 2 * r.width, y: r.top + (1 - q.y) / 2 * r.height }; }
function pxPorMm() { const b = MQ.puntoBoca(), a = aPantalla(b), c = aPantalla(b.clone().add(new THREE.Vector3(0, 0.1, 0))); return Math.max(0.2, Math.hypot(c.x - a.x, c.y - a.y) / 100); }
function tocoAlgo() { tQuieto = 0; cambio(); }
// raspar el cerillo: si falta prepararse, la consecuencia (y no se enciende)
function rasparCerillo(enMano = false) {
  const s = estado();
  if (!(s.persona_lista && s.mesa_lista)) { pulso("sin_proteccion"); return false; }
  const ok = MQ.encenderCerillo({ enMano });
  if (ok) setTimeout(() => chispa(true), enMano ? 0 : 300);   // cuando la cabeza pasa por la lija
  if (ok && !REC.activo) irA("cerillo");   // la cámara se acerca: la caja y la boca del tubo
  return ok;
}
let gesto = null;
// el cerillo se raspa (18:25, Gato: «prende sin raspar»). Antes contaba todo lo frotado en el gesto y prendía con cualquier
// tramo rápido, aunque fuera lejos de la lija; y tocar a 60 px de la lija ya empezaba el raspado. Ahora, como la mano: se
// toma el cerillo (el dedo sobre él), la cabeza sigue a la mano y solo cuenta lo que la cabeza recorre SOBRE la lija y
// rápido: LIJA_PX (o el 30 % del largo de la lija en pantalla) en los últimos VENTANA ms, a VMIN o más. Frotar
// despacio no se guarda para un jalón después; tocar la lija sin tomar el cerillo no hace nada.
const LIJA_PX = 30, VENTANA = 150;   // 30 px ≈ 2 cm de lija a 360 px (un raspón real: 2–4 cm)
const largoLija = (L) => Math.max(LIJA_PX, 0.3 * Math.hypot(L.b.x - L.a.x, L.b.y - L.a.y));
const RASPA = { hecho: false, vMax: 0, vLija: 0, dLija: 0, dLento: 0, activo: false, tr: [], off: { x: 0, y: 0 } };
const horaEv = (ev) => (ev?.timeStamp > 0 ? ev.timeStamp : performance.now());
function tomarRaspar(ev) {
  const h = aPantalla(MQ.cabezaMundo());
  Object.assign(RASPA, { hecho: false, vMax: 0, vLija: 0, dLija: 0, dLento: 0, activo: true, tr: [], off: { x: h.x - ev.clientX, y: h.y - ev.clientY }, u: [ev.clientX, ev.clientY, horaEv(ev)], primero: true });
}
function pasoRaspar(ev) {            // un movimiento del dedo: ¿la cabeza pasó rápido sobre la lija?
  if (!RASPA.activo || RASPA.hecho) return;
  const t = horaEv(ev), [x0, y0, t0] = RASPA.u, x = ev.clientX, y = ev.clientY, d = Math.hypot(x - x0, y - y0);
  // si el dedo venía quieto desde que bajó, el primer movimiento cupo en el último cuadro (a lo más 50 ms)
  const dt = Math.max(1, RASPA.primero ? Math.min(t - t0, 50) : t - t0); RASPA.primero = false; RASPA.u = [x, y, t];
  if (d < 0.5) return;
  const L = lijaPantalla(), q = sobreLija(L, (x0 + x) / 2 + RASPA.off.x, (y0 + y) / 2 + RASPA.off.y), en = q.dentro && q.d <= L.media;
  RASPA.tr.push([t - dt, t, d, en]); while (RASPA.tr.length && t - RASPA.tr[0][1] > VENTANA) RASPA.tr.shift();
  if (en) { CER.sobre += d; RASPA.dLento += d; }   // todo lo frotado sobre la lija, a cualquier velocidad (solo para el aviso)
  // el trazo en curso: los últimos tramos seguidos sin pausa (lo que se acercó despacio antes del jalón no cuenta)
  let i = RASPA.tr.length; while (i > 0 && RASPA.tr[i - 1][2] / Math.max(1, RASPA.tr[i - 1][1] - RASPA.tr[i - 1][0]) >= VMIN * 0.5) i--;
  const run = RASPA.tr.slice(i); if (!run.length) return;
  const dRun = run.reduce((a, s) => a + s[2], 0), v = dRun / Math.max(1, t - run[0][0]), dL = run.reduce((a, s) => a + (s[3] ? s[2] : 0), 0);
  if (dRun >= 8) RASPA.vMax = Math.max(RASPA.vMax, v);
  if (dL >= 8) { RASPA.vLija = Math.max(RASPA.vLija, v); RASPA.dLija = Math.max(RASPA.dLija, dL); }
  if (dL >= largoLija(L) && v >= VMIN) {
    RASPA.hecho = true; vibrar(22);
    if (rasparCerillo(true)) { MANO.destello(); CER.fase = null; } else { CER.fase = null; CER.s = 0; }
    tocoAlgo();
  }
}
function soltarRaspar() {
  if (!RASPA.activo) return;
  RASPA.activo = false;
  if (RASPA.hecho || E.cerillo !== "guardado" || E.encendido) return;
  // casi: la cabeza rozó la lija con algo de velocidad: una chispa sin prender y la mano enseña el trazo
  if (RASPA.dLija >= largoLija(lijaPantalla()) * 0.5 && RASPA.vLija >= VMIN * CASI) { chispa(); MANO.demo(DEMOS_PASO.cerillo()); aviso("¡Casi! Salió una chispa: hazlo un poco más rápido.", 3200); return; }
  if (RASPA.dLija >= 8) { vibrar([4, 40, 4]); aviso("Muy despacio: así no prende. Raspa el cerillo de un jalón rápido sobre la lija.", 3200); return; }
  // un trazo lento de punta a punta nunca entra al «trazo en curso»: lo frotado despacio también dice «Muy despacio»
  if (RASPA.vMax < VMIN && RASPA.dLento >= 8) { vibrar([4, 40, 4]); aviso("Muy despacio: así no prende. Raspa el cerillo de un jalón rápido sobre la lija.", 3200); return; }
  aviso(RASPA.vMax >= VMIN ? "Fuera de la lija no prende: pasa la cabeza del cerillo rápido sobre el costado oscuro de la caja." : "Raspa el cerillo: pasa su cabeza rápido sobre la lija, el costado oscuro de la caja.", 3200);
}
// ---------------------------------------------------------------- el cerillo con las dos manos (ronda 2; docs/carriles/C.md)
// La izquierda levanta la caja y la sostiene; la derecha jala un cerillo apagado fuera del cajón (a lo largo de la caja) y
// lo raspa sobre la lija del costado que se ve: prende solo si el jalón es rápido Y la cabeza pasó por la lija. Prendido,
// la izquierda baja la caja a la mesa y la suelta. Todo en el sistema de la caja: no importa que suba o baje.
const CER = { fase: null /* null | "sacando" | "afuera" */, s: 0, k: 0, sobre: 0, cab: null, lado: 1, puesto: false, casa: null, cab0: null, q0: null };
const SACAR = 0.035, SUBE = 0.05;   // m: lo que se jala para que salga del cajón · lo que la izquierda levanta la caja
const APARTA = new THREE.Vector3(0.035, SUBE, 0.015);   // 12:40 (Gato): en alto quedaba delante de la base del mechero
// raspar (12:40, Gato: con un trazo natural no prendía). La lija es una franja en pantalla de al menos 40 px (aunque se vea
// más delgada) y cuenta cualquier trazo rápido que la cruce, en cualquier dirección. VMIN: verificar con trazos reales de
// dedo en el cel (?trazos=1 los muestra y guarda en el teléfono); 0.45 px/ms provisional.
const BANDA = 20, VMIN = 0.45, CASI = 0.6;
const LIJA = { x: 0.026, y0: 0.001, y1: 0.014, z: 0.0185 };   // la lija en la caja (52 × 36 × 15 mm; mechero.py)
const qRaspar = new THREE.Quaternion();
function ladoLija() { const c = partes.mechero_caja_cerillos; c.updateMatrixWorld(true); return Math.sign(c.worldToLocal(camara.position.clone()).z) || 1; }
function cabezaEnLija(ev) {          // el dedo sobre el plano del costado con lija → la cabeza del cerillo, en la caja
  const c = partes.mechero_caja_cerillos; c.updateMatrixWorld(true);
  const n = new THREE.Vector3(0, 0, CER.lado).transformDirection(c.matrixWorld), p0 = c.localToWorld(new THREE.Vector3(0, 0.0075, CER.lado * LIJA.z));
  rayo(ev); plano.setFromNormalAndCoplanarPoint(n, p0);
  return rc.ray.intersectPlane(plano, golpe) ? c.worldToLocal(golpe.clone()) : null;
}
const enLija = (v) => Math.abs(v.x) <= LIJA.x && v.y >= LIJA.y0 && v.y <= LIJA.y1;
function empezarCerillo(g, ev) {
  g.cer = true;
  if (CER.fase === "afuera") { entrarRaspar(ev); return; }
  CER.fase = "sacando"; CER.s = 0;
  const c = partes.mechero_caja_cerillos, a = aPantalla(c.localToWorld(CER.cab0.clone())), b = aPantalla(c.localToWorld(CER.cab0.clone().add(new THREE.Vector3(0.04, 0, 0))));
  const L = Math.hypot(b.x - a.x, b.y - a.y) || 1; g.dir = { x: (b.x - a.x) / L, y: (b.y - a.y) / L, ppm: L / 0.04 };
}
function entrarRaspar(ev) { CER.fase = "afuera"; CER.lado = ladoLija(); CER.sobre = 0; tomarRaspar(ev); }
function moverCerillo(g, ev) {
  if (CER.fase === "sacando") {
    CER.s = Math.min(0.04, Math.max(0, ((ev.clientX - g.x0) * g.dir.x + (ev.clientY - g.y0) * g.dir.y) / g.dir.ppm));
    // afuera: el jalón que lo sacó no lo raspa (18:25); la mano lo vuelve a tomar y lo pasa por la lija en otro trazo
    if (CER.s >= SACAR) { vibrar(10); sonarObjeto("mechero/cerillo", 0.25); CER.fase = "afuera"; CER.lado = ladoLija(); CER.cab = null; g.sacado = true; }
    tocoAlgo(); return;
  }
  if (CER.fase === "afuera" && !g.sacado) { for (const e of ev.getCoalescedEvents?.()?.length > 1 ? ev.getCoalescedEvents() : [ev]) { moverRaspar(e); pasoRaspar(e); if (RASPA.hecho) break; } tocoAlgo(); }
}
// la lija en pantalla: de punta a punta y su media altura (al menos BANDA px a cada lado de la línea)
function lijaPantalla() {
  const l = CER.lado, z = l * (LIJA.z + 0.001), a = aPantalla(enCaja(LIJA.x, 0.0075, z)), b = aPantalla(enCaja(-LIJA.x, 0.0075, z)), c = aPantalla(enCaja(0, LIJA.y1, z)), d = aPantalla(enCaja(0, 0.0075, z));
  return { a, b, media: Math.max(BANDA, Math.hypot(c.x - d.x, c.y - d.y)) };
}
function sobreLija(L, x, y) {        // { t 0…1 a lo largo, d px a la línea }; se vale 10 px más allá de cada punta
  const dx = L.b.x - L.a.x, dy = L.b.y - L.a.y, n = Math.hypot(dx, dy) || 1, u = ((x - L.a.x) * dx + (y - L.a.y) * dy) / n;
  const t = Math.max(-10, Math.min(n + 10, u)) / n;
  return { t: Math.max(0, Math.min(1, t)), d: Math.hypot(x - L.a.x - dx * t, y - L.a.y - dy * t), dentro: u >= -10 && u <= n + 10 };
}
function moverRaspar(ev) {           // la cabeza va donde la lleva la mano (el dedo más lo que había del dedo a la cabeza)
  const x = ev.clientX + RASPA.off.x, y = ev.clientY + RASPA.off.y, L = lijaPantalla(), q = sobreLija(L, x, y);
  if (q.dentro && q.d <= L.media) CER.cab = new THREE.Vector3(LIJA.x * (1 - 2 * q.t), 0.0075, CER.lado * (LIJA.z + 0.001));   // la cabeza roza la lija
  else { const v = cabezaEnLija({ clientX: x, clientY: y }); if (v) { v.z = CER.lado * (LIJA.z + 0.004); CER.cab = v; } }
}
// chispa sin prender: unos puntos naranjas que saltan de la cabeza y se apagan (0.3 s)
const CHISPA = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(new Float32Array(30), 3)),
  new THREE.PointsMaterial({ color: "#ffb347", size: 4, sizeAttenuation: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
CHISPA.visible = false; CHISPA.frustumCulled = false; let tChispa = 0, chispas = 0;
// prende = true (17 dic, física visible): al prender también saltan chispas (el fósforo de la lija con el clorato de la
// cabeza: U. de Bristol); esas no cuentan como «casi»
let chispasPrende = 0;
function chispa(prende = false) {
  const p = MQ.cabezaMundo(), a = CHISPA.geometry.attributes.position;
  for (let i = 0; i < 10; i++) a.setXYZ(i, p.x + (Math.random() - 0.5) * 0.012, p.y + Math.random() * 0.01, p.z + (Math.random() - 0.5) * 0.012);
  a.needsUpdate = true; if (!CHISPA.parent) escena.add(CHISPA); CHISPA.visible = true; tChispa = 0.3; vibrar(6);
  if (prende) chispasPrende++; else { chispas++; sonarObjeto("mechero/cerillo", 0.12); }
}
// trazos reales para calibrar VMIN (?trazos=1): se guardan en el teléfono y se ven en una tira
const TRAZOS = /[?&]trazos=1\b/.test(location.search);
function anotarTrazo(prendio) {
  if (!TRAZOS) return;
  let l = []; try { l = JSON.parse(localStorage.getItem("cv-trazos") || "[]"); } catch { /* vacío */ }
  l.unshift({ v: +RASPA.vLija.toFixed(2), lija: Math.round(CER.sobre), prendio }); l = l.slice(0, 20);
  try { localStorage.setItem("cv-trazos", JSON.stringify(l)); } catch { /* sin almacenamiento */ }
  let el = document.getElementById("trazos"); if (!el) { el = document.createElement("pre"); el.id = "trazos"; Object.assign(el.style, { position: "fixed", left: "8px", top: "8px", zIndex: 50, margin: 0, padding: "6px 8px", font: "11px/1.3 monospace", background: "rgba(255,255,255,.9)", borderRadius: "8px", pointerEvents: "none" }); document.body.appendChild(el); }
  el.textContent = "px/ms en la lija  px  prendió\n" + l.map((t) => `${t.v.toFixed(2).padStart(5)}  ${String(t.lija).padStart(4)}  ${t.prendio ? "sí" : "no"}`).join("\n");
}
// con el cerillo afuera, raspar empieza tomándolo: el dedo sobre el cerillo (cabeza a cola, 36 px de holgura para el dedo).
// 18:25: antes bastaba tocar cerca de la lija, y un toque ahí ya contaba como raspar.
function tomaElCerillo(ev) {
  if (CER.fase !== "afuera" || E.cerillo !== "guardado") return false;
  const c = partes.mechero_cerillo, a = aPantalla(MQ.cabezaMundo()), b = aPantalla(c.localToWorld(new THREE.Vector3(-0.0225, 0, 0)));
  const dx = b.x - a.x, dy = b.y - a.y, t = Math.max(0, Math.min(1, ((ev.clientX - a.x) * dx + (ev.clientY - a.y) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(ev.clientX - a.x - dx * t, ev.clientY - a.y - dy * t) < 36;
}
function soltarCerillo(g, ev) {
  if (CER.fase === "sacando") {
    if (Math.hypot(ev.clientX - g.x0, ev.clientY - g.y0) < 6) aviso("Saca un cerillo: jálalo con el dedo hacia afuera de la caja.", 3000);
    CER.fase = null; CER.s = 0;               // a medio camino regresa al cajón
  } else if (CER.fase === "afuera") {
    if (!g.sacado) { soltarRaspar(); anotarTrazo(E.cerillo !== "guardado"); }   // se queda en la mano, listo para otro jalón
    if (vistaNormal !== "raspar" && !REC.activo && E.cerillo === "guardado") irA("raspar");   // ya afuera: de cerca, para ver la lija
  }
}
// cada cuadro: la caja sube/baja con la izquierda y el cerillo apagado va donde lo tiene la derecha
function pasoCerillo(dt) {
  if (!CER.casa) return false;
  const caja = partes.mechero_caja_cerillos, guardado = E.cerillo === "guardado" && !MQ.cayendo();
  const quiere = guardado && !E.encendido && (CER.fase || ((guiaActual?.id === "sacar" || guiaActual?.id === "cerillo") && !REC.activo)) ? 1 : 0;
  document.body.classList.toggle("raspando", CER.fase === "afuera");   // raspando, el aviso entero deja pasar el trazo (su × caía sobre la lija)
  const k0 = CER.k; CER.k += (quiere - CER.k) * Math.min(1, dt * 7); if (Math.abs(CER.k - quiere) < 0.004) CER.k = quiere;
  if (CER.k !== k0) caja.position.copy(CER.casa).addScaledVector(APARTA, suave(CER.k));   // sube y se aparta del mechero (nunca delante de la base)
  if (!guardado) { CER.puesto = false; return CER.k !== k0; }
  if (CER.k > 0 || CER.fase) {
    caja.updateMatrixWorld(true); const qc = caja.getWorldQuaternion(new THREE.Quaternion());
    if (CER.fase === "afuera") {
      const cab = CER.cab || new THREE.Vector3(LIJA.x * 0.7, 0.0075, CER.lado * (LIJA.z + 0.001));
      qRaspar.setFromUnitVectors(new THREE.Vector3(1, 0, 0), new THREE.Vector3(-0.4, -0.3, -CER.lado).normalize());   // la cabeza contra la lija; la cola hacia el dedo
      MQ.ponerCerillo(caja.localToWorld(cab.clone()), qc.multiply(qRaspar));
    } else MQ.ponerCerillo(caja.localToWorld(CER.cab0.clone().add(vM.set(CER.s, CER.s * 0.25, 0))), qc.multiply(CER.q0));
    const nuevo = CER.k !== k0 || !CER.puesto || !!gesto?.cer; CER.puesto = true; return nuevo;
  }
  if (CER.puesto) { MQ.guardarCerillo(); CER.puesto = false; return true; }   // la caja ya está en la mesa: el cerillo, en su lugar
  return CER.k !== k0;
}
// la llave y el collarín se giran (kit/gestos.js, como en la separación): el dedo da vuelta alrededor de su eje; los topes se
// sienten. La llave se mide en el plano de la mesa (vale desde cualquier vista); el collarín, alrededor del tubo en pantalla.
const plano = new THREE.Plane(), golpe = new THREE.Vector3();
const angLlave = (ev) => {
  const piv = partes.mechero_llave_palanca.getWorldPosition(new THREE.Vector3()), c = aPantalla(piv);
  if (Math.hypot(ev.clientX - c.x, ev.clientY - c.y) < 12) return null;
  rayo(ev); plano.set(new THREE.Vector3(0, 1, 0), -piv.y);
  return rc.ray.intersectPlane(plano, golpe) ? Math.atan2(golpe.z - piv.z, golpe.x - piv.x) * 180 / Math.PI : null;
};
const GIROS = {
  // la palanca de cuarto de vuelta cae en su tope a menos de 3°: el dedo dejaba la llave en 1° (flama viva) y los giros cortos ya no la movían
  gas: crearGiro({ angulo: angLlave, min: 0, max: 90, valor: () => MQ.Q.llave, poner: (v) => MQ.ponerLlave(v < 3 ? 0 : v > 87 ? 90 : v), muesca: 15 }),
  aire: crearGiro({ centro: () => aPantalla(partes.mechero_collarin.getWorldPosition(new THREE.Vector3())), min: 0, max: 90, ganancia: 0.5, sentido: -1,
    valor: () => MQ.Q.collarin, poner: (v) => MQ.ponerAire(v), muesca: 15 }),
};
const PISTA_GIRO = { gas: "Gira la palanca con el dedo, dando la vuelta alrededor de su eje.", aire: "Gira el collarín: da la vuelta con el dedo alrededor del tubo." };
function conectarToques() {
  const el = renderer.domElement;
  el.addEventListener("pointerdown", (ev) => {
    if (gesto) return;
    tocoAlgo(); MANO.cortarDemo(); MANO_IZQ.cortarDemo(); MANO.dedo(ev.clientX, ev.clientY);
    // con el cerillo afuera, el dedo sobre la caja o la lija (sin tomar el cerillo) no raspa: solo gira la vista
    const h = E.conocer ? null : tomaElCerillo(ev) ? { control: "cerillo" } : CER.fase === "afuera" && E.cerillo === "guardado" ? null : bajoElDedo(ev);
    if (!h) { gesto = { conocer: true, x0: ev.clientX, y0: ev.clientY, id: ev.pointerId }; return; }
    // 16 dic (técnica segura): el alambre no se toma encima de la flama; se baja desde la nuez de su pinza, a un lado
    if (h.control === "sonda" && alambreSobreFlama(ev)) {
      if (E.encendido || E.sonda_c >= PELIGROSO.mano) peligro(TEXTO_ALAMBRE, sonda.localToWorld(new THREE.Vector3(0.02, 0.004, 0)));
      else aviso("El alambre se baja desde la pinza del soporte, a un lado de la flama: toma la nuez de la varilla y bájala.", 3500);
      gesto = { conocer: true, x0: ev.clientX, y0: ev.clientY, id: ev.pointerId, aviso: true }; return;
    }
    // prácticas 2 y 3: la cápsula, las pinzas, el papel, el tubo y la pinza de madera (practicas.js)
    if (PR?.id && PRACTICA_CONTROLES.has(h.control)) {
      if (!PR.empezar(h.control, ev)) { gesto = { conocer: true, x0: ev.clientX, y0: ev.clientY, id: ev.pointerId, aviso: true }; tocoAlgo(); return; }
      gesto = { control: h.control, pr: true, x0: ev.clientX, y0: ev.clientY, ux: ev.clientX, uy: ev.clientY, id: ev.pointerId, movio: false };
      controles.enabled = false; try { el.setPointerCapture(ev.pointerId); } catch { /* eventos sintéticos */ }
      cambio(); return;
    }
    gesto = { ...h, x0: ev.clientX, y0: ev.clientY, ux: ev.clientX, uy: ev.clientY, id: ev.pointerId, movio: false, mm0: E.sonda_mm, ppm: h.control === "sonda" ? pxPorMm() : 1 };
    if (GIROS[h.control]) { gesto.giro = h.control; GIROS[h.control].tomar(ev); }
    if (h.control === "cerillo" && E.cerillo !== "guardado") gesto.mech = MQ.empezar(h.control, ev);
    if (h.control === "cerillo" && E.cerillo === "guardado" && !E.encendido && !MQ.cayendo()) empezarCerillo(gesto, ev);
    if (h.control === "manguera" && !empezarManguera(gesto, ev)) { gesto = null; return; }
    controles.enabled = false;
    try { el.setPointerCapture(ev.pointerId); } catch { /* eventos sintéticos */ }
    cambio();
  });
  el.addEventListener("pointermove", (ev) => {
    if (!gesto || gesto.conocer || ev.pointerId !== gesto.id) return;
    MANO.dedo(ev.clientX, ev.clientY); gesto.ux = ev.clientX; gesto.uy = ev.clientY;
    if (gesto.cer) { moverCerillo(gesto, ev); return; }
    if (gesto.pr) { PR.mover(ev); tocoAlgo(); return; }
    if (!gesto.movio && Math.hypot(ev.clientX - gesto.x0, ev.clientY - gesto.y0) > 6) gesto.movio = true;
    if (!gesto.movio) return;
    if (gesto.giro) { GIROS[gesto.giro].mover(ev); tocoAlgo(); return; }
    if (gesto.control === "sonda") moverSonda(gesto.mm0 - (ev.clientY - gesto.y0) / gesto.ppm);
    if (gesto.control === "manguera") { moverManguera(gesto, ev); tocoAlgo(); }
    if (gesto.mech) { MQ.mover(ev); tocoAlgo(); }
  });
  const soltar = (ev) => {
    if (!gesto || ev.pointerId !== gesto.id) return;
    const g = gesto; gesto = null; controles.enabled = true; cambio(); MANO.dedo(null);
    if (g.pr) { PR.soltar(ev); tocoAlgo(); return; }
    if (g.aviso) return;                                  // ya se dijo cómo (o el peligro)
    if (g.mech) MQ.soltar();
    if (g.giro) { GIROS[g.giro].soltar(); if (g.giro === "gas") MQ.asentarLlave(); }
    if (g.cer) { soltarCerillo(g, ev); tocoAlgo(); return; }
    if (g.control === "manguera") { DOBLA.meta = 0; soltarManguera(g, ev); tocoAlgo(); return; }
    if (g.movio || Math.hypot(ev.clientX - g.x0, ev.clientY - g.y0) > 6) return;
    if (g.conocer) { const p = parteEn(ev); if (p && E.conocer) ficha(p); return; }
    if (PISTA_GIRO[g.control]) aviso(PISTA_GIRO[g.control], 3200);   // un toque no gira: se dice cómo
    else if (g.control !== "sonda") MQ.tocarPieza(g.control);
    tocoAlgo();
  };
  el.addEventListener("pointerup", soltar);
  el.addEventListener("pointercancel", (ev) => { DOBLA.meta = 0; MANO.dedo(null); if (gesto && ev.pointerId === gesto.id) { if (gesto.pr) PR.cancelar(); if (gesto.jala) partes.mechero_manguera.position.copy(gesto.p0); if (gesto.mech) MQ.soltar(); if (gesto.giro) GIROS[gesto.giro].soltar(); if (gesto.cer) { RASPA.activo = false; if (CER.fase === "sacando") { CER.fase = null; CER.s = 0; } } gesto = null; controles.enabled = true; cambio(); } });
}

// ---------------------------------------------------------------- la mano holograma (manos/manos.js)
// Acompaña al gesto del alumno: pellizca el cerillo (al rasparlo y mientras arde en la mano), recorre la manguera bajo el
// dedo, gira la palanca y el collarín. Brilla más cuando va bien (raspado rápido, cerillo cerca de la boca, flama azul,
// dedo sobre la grieta) y destella al lograrlo. En el Guíame hace sola la acción una vez antes de que la haga el alumno.
const MANO = crearManos({ escena, renderer, cargador: new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), url: CAL.nivel === "ligera" ? "../manos/mano.glb" : "../manos/mano2.glb", particulas: CAL.nivel === "ligera" ? 50 : 120 });
// ronda 2: la izquierda (la misma malla en espejo) sostiene la caja de cerillos mientras la derecha saca y raspa
const MANO_IZQ = crearManos({ escena, renderer, cargador: new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), url: CAL.nivel === "ligera" ? "../manos/mano.glb" : "../manos/mano2.glb", particulas: CAL.nivel === "ligera" ? 50 : 120, lado: "izq" });
const vM = new THREE.Vector3(), vArriba = new THREE.Vector3(0, 0.007, 0);
// el dedo, en el plano de frente a la cámara que pasa por `por` (la mano toma la pieza donde la toca el dedo)
function dedoEn(x, y, por) { rayo({ clientX: x, clientY: y }); plano.setFromNormalAndCoplanarPoint(camara.getWorldDirection(new THREE.Vector3()), por); return rc.ray.intersectPlane(plano, new THREE.Vector3()) || por; }
let demoVisto = "", flamaAntes = "apagada";
const DEMOS_HECHOS = [];     // (pruebas) los pasos en los que la mano ya hizo su demostración
const centro = (n) => partes[n].getWorldPosition(new THREE.Vector3());
const enCaja = (x, y, z) => partes.mechero_caja_cerillos.localToWorld(new THREE.Vector3(x, y, z));
// 18 dic, una postura por objeto (Gato: «la mano toma cada cosa como en la vida real»). El cerillo va atravesado entre
// las yemas del pulgar, el índice y el medio, tomado por la cola; la muñeca queda del lado de afuera de la flama
const MUNECA = new THREE.Vector3(0.3, -0.12, 0.95).normalize(), ARRIBA = new THREE.Vector3(0, 1, 0);
function qCerillo() {
  // la muñeca llega siempre del lado del alumno y de abajo (MUNECA, fija): con la dirección radial a la boca, al pasar junto
  // al tubo la mano brincaba de un lado al otro, y con el cerillo apuntando a la boca salía por la izquierda (18 dic)
  const m = MQ.cabezaMundo().sub(partes.mechero_cerillo.localToWorld(new THREE.Vector3(-0.0225, 0, 0))).normalize();
  const e = m.clone().cross(MUNECA); if (e.lengthSq() < 0.01) e.copy(m).cross(ARRIBA);   // las yemas aprietan de lado: ni a lo largo del palito ni de la muñeca
  return MANO.orientarEje(camara, e.normalize(), MUNECA, ARRIBA, m);
}
// las pinzas de crisol (dedos en los aros) y la pinza de madera (el puño en el mango): practicas.js dice cómo está la pieza
const qPostura = (m) => { const o = PR.postura(m.post); return MANO.orientarEje(camara, o.eje, o.desde, o.dorso); };
const DEMOS_PASO = {
  sacar: () => ({ pose: "cerillo", ms: 1600, cuadro: (k) => { const p = enCaja(CER.cab0.x - 0.0325 + 0.04 * suave(k), CER.cab0.y + 0.01 * suave(k), CER.cab0.z); MANO.colocar(p, qCerillo(p)); } }),
  cerillo: () => { const l = ladoLija(); return { pose: "cerillo", ms: 1400, cuadro: (k) => { const p = enCaja(0.035 - 0.04 * suave(Math.min(1, k * 1.6)), 0.019, l * 0.057); MANO.colocar(p, qCerillo(p)); } }; },   // la cola, con la cabeza sobre la lija
};
const DEMOS = {
  // el cerillo llega a la boca desde un costado (la mano queda afuera de la columna de la flama, la muñeca abajo y afuera)
  cerillo: () => { const a = partes.mechero_caja_cerillos.localToWorld(new THREE.Vector3(0, 0.02, 0)), b = MQ.puntoBoca().clone(), lado = desdeAfuera(a).setY(0).normalize();
    const fin = b.clone().addScaledVector(lado, 0.032).add(new THREE.Vector3(0, -0.012, 0));
    return { pose: "cerillo", ms: 1800, cuadro: (k) => { const p = a.clone().lerp(fin, suave(k)); MANO.colocar(p, qCerillo(p)); } }; },
  manguera: () => { const e = ejeManguera3d(); return { pose: "recorrer", ms: 2000, cuadro: (k) => MANO.colocar(enEje(e, 0.15 + 0.8 * suave(k)).add(vArriba), MANO.orientar(camara)) }; },
  gas: () => ({ pose: "girar", ms: 1500, cuadro: (k) => MANO.colocar(centro("mechero_llave_palanca"), MANO.orientar(camara, suave(k) * Math.PI / 2)) }),
  // el alambre: la mano toma la pinza y lo baja hasta justo arriba de la punta del cono (la pieza no se mueve: solo enseña)
  // 16 dic (técnica segura): la mano toma la nuez de la pinza en el soporte, de lado y a 12 cm de la flama, y la baja por la varilla
  sonda: () => { const de = nuezMundo(), baja = Math.max(0, E.sonda_mm - puntaCono() - 4) / 1000;
    return { pose: "pellizcar", ms: 1800, cuadro: (k) => MANO.colocar(de.clone().add(vM.set(0, -baja * suave(k), 0)), MANO.orientarDesde(camara, desdeAfuera(de))) }; },
  aire: () => ({ pose: "girar", ms: 1500, cuadro: (k) => MANO.colocar(centro("mechero_collarin"), MANO.orientar(camara, suave(k) * Math.PI / 2)) }),
};
function demoDelPaso() {
  const clave = guiaActual ? guiaActual.id + ":" + guiaActual.control : "";
  if (clave === demoVisto) return;
  if (gesto || REC.activo) return;      // 16 dic: si el paso cambió con el dedo puesto, la mano lo enseña al soltar (antes se perdía)
  demoVisto = clave;
  const d = DEMOS_PASO[guiaActual?.id] || DEMOS[guiaActual?.control] || demoPractica(guiaActual?.id);
  if (d && !gesto && !REC.activo) { const x = d(); if (x) { MANO.demo(x); DEMOS_HECHOS.push(guiaActual.id); } }
}
// la demostración de la mano en los pasos de las prácticas 2 y 3 (de dónde a dónde, por los mangos; vaivén al frotar o mover)
function demoPractica(id) {
  if (!PR?.id || !id) return null;
  return () => { const x = PR.demo(id); if (!x) return null;
    // tramo: la mano se queda en «de» hasta tramo[0] (agarra), viaja hasta tramo[1] y ahí se queda (cierra); mover(k): lo
    // que lleva viaja con ella (las pinzas); fin(): todo a su lugar (la demo no cambia el estado)
    return { pose: x.pose, ms: x.ms, cuadro: (k) => {
      const [k0, k1] = x.tramo || [0, 1], kk = Math.min(1, Math.max(0, (k - k0) / (k1 - k0)));
      const u = x.vaiven ? 0.5 - 0.5 * Math.cos(k * Math.PI * 2 * x.vaiven) : suave(kk);
      x.mover?.(k); MANO.colocar(x.pos ? x.pos(k) : x.de.clone().lerp(x.a, u), x.post ? qPostura(x) : MANO.orientarDesde(camara, x.desde));
      if (k >= 1) x.fin?.(); sucio = true; } }; };
}
// la nuez de la pinza del alambre, en la varilla del soporte: su cara del lado del alumno (de ahí se toma)
const nuezMundo = () => sonda.localToWorld(new THREE.Vector3(SOPORTE_X, 0, 0.006 - 0.013));
let tAvisoMano = 0;
function seguirMano() {
  const t = E.tipo_de_flama;
  if (t !== flamaAntes && (t === "azul" || flamaAntes === "apagada")) MANO.destello();   // prendió o llegó a azul
  flamaAntes = t;
  if (MANO.enDemo()) return;
  const g = gesto;
  let pose = null, punto = null, giro = 0, int = 0.5, desde = null, m = null;
  if (MQ.cayendo()) pose = null;                                    // se le cayó: la mano ya lo soltó
  else if (g?.cer || CER.fase || E.cerillo !== "guardado") {
    pose = "cerillo"; punto = partes.mechero_cerillo.localToWorld(vM.set(-0.015, 0, 0)); desde = desdeAfuera(punto);   // por la cola
    int = E.cerillo !== "guardado" ? 1 - Math.min(1, MQ.cabezaMundo().distanceTo(MQ.puntoBoca()) / 0.15)
      : CER.fase === "afuera" ? Math.min(1, RASPA.vMax / 0.55) * (CER.sobre > 0 ? 1 : 0.5) : 0.3 + 0.7 * CER.s / SACAR;
  } else if (g?.control === "manguera" && !g.jala && g.kAhora != null) {
    pose = "recorrer"; punto = enEje(g.eje3, g.kAhora).add(vArriba);
    int = E.manguera_agrietada && !grieta.visible ? 1 - Math.min(1, Math.abs(g.kAhora - g.kg) * 4) : 0.5;
  } else if (g?.control === "sonda") {
    pose = "pellizcar"; punto = nuezMundo(); desde = desdeAfuera(punto);                         // toma la nuez, de lado (16 dic)
    int = E.en_punto_caliente ? 1 : E.tipo_de_flama === "azul" ? 0.4 + 0.6 * Math.max(0, 1 - Math.abs(E.sonda_mm - puntaCono() - 4) / 60) : 0.3;
  } else if (g?.giro) {
    pose = "girar"; punto = dedoEn(g.ux, g.uy, centro(g.giro === "gas" ? "mechero_llave_palanca" : "mechero_collarin"));   // donde el dedo la toma
    giro = THREE.MathUtils.degToRad(g.giro === "gas" ? E.llave : E.collarin);
    int = E.encendido ? MQ.calor() : 0.3;
  } else if (PR?.id && (m = PR.mano())) { pose = m.pose; punto = m.punto; desde = m.desde; int = m.int; }
  manoOcupada = !!pose;
  // gesto.aviso: el dedo sigue donde quema (el alambre sobre la flama): la mano se queda —y roja— hasta que lo quite; con
  // solo el reloj del rojo, un cuadro lento lo vencía y la mano se deshacía con el dedo todavía ahí (18 dic)
  if (!pose) { if (MANO.visible && !tPeligroVivo() && !gesto?.aviso) MANO.soltar(); return; }
  // última guarda: el agarre nunca queda en la columna caliente (lo que se lleva ya la rodea; esto cubre lo demás)
  const d = rodear(punto);
  if (d) { punto = punto.clone().add(d); if (gesto && !gesto.conocer && performance.now() - tAvisoMano > 2500) { tAvisoMano = performance.now(); peligro(TEXTO_MANO); } }   // solo si el dedo la lleva ahí (16 dic: al prender, la flama aparecía junto a la mano quieta del cerillo y contaba error)
  MANO.mostrar(pose); MANO.intensidad(int); MANO.colocar(punto, pose === "cerillo" ? qCerillo(punto) : m?.post ? qPostura(m) : desde ? MANO.orientarDesde(camara, desde, giro) : MANO.orientar(camara, giro));
}
const tPeligroVivo = () => MANO.estado().peligro;
function seguirIzquierda() {
  const iz = PR?.id && !MANO.enDemo() ? PR.manoIzq() : null;
  if (iz) { MANO_IZQ.mostrar(iz.pose); MANO_IZQ.intensidad(0.4); MANO_IZQ.colocar(iz.punto, MANO_IZQ.orientarDesde(camara, iz.desde)); return; }
  if (CER.k > 0.05 && !MANO.enDemo()) {
    MANO_IZQ.mostrar("apretar"); MANO_IZQ.intensidad(0.4);
    MANO_IZQ.colocar(enCaja(-0.021, 0.0075, 0), MANO_IZQ.orientar(camara, -1.2));   // la toma por el extremo izquierdo
  } else if (MANO_IZQ.visible && CER.k <= 0.05) MANO_IZQ.soltar();                   // la caja ya está en la mesa: la suelta
}

// ---------------------------------------------------------------- UI y ciclo
const NOMBRE_FLAMA = { apagada: "Apagado", luminosa: "Flama amarilla", azul: "Flama azul", calada: "¡Flama calada!", sopla: "Flama que sopla" };
function sincronizarUI() {
  const llave = E.llave === 0 ? "llave cerrada" : E.llave >= 85 ? "llave abierta" : `llave ${Math.round(E.llave / 0.9)} %`;
  $("estado").textContent = `${NOMBRE_FLAMA[E.tipo_de_flama]} · ${llave} · aire ${Math.round(E.collarin / 0.9)} %${E.sonda_c > 60 ? ` · alambre ≈ ${Math.round(E.sonda_c / 10) * 10} °C` : ""}`;
  $("a-gas").textContent = E.llave > 45 ? "Gas: cerrar" : "Gas: abrir";
  $("a-aire").textContent = E.collarin > 30 ? "Aire: cerrar" : "Aire: abrir";
  $("a-acercar").disabled = E.cerillo !== "encendido_lejos";
  $("a-cerillo").disabled = E.cerillo !== "guardado" || E.encendido;
  $("a-manguera").textContent = E.manguera_revisada && E.manguera_agrietada ? "Cambiar la manguera" : "Revisar la manguera";
  $("a-altura-txt").textContent = `${E.sonda_mm} mm`;
}
// evidencia: cada encendido con el orden (cerillo primero o gas primero) y el gas sin quemar
let encendidoAntes = false, gasMax = 0;
function anotarEncendido() {
  gasMax = Math.max(gasMax, E.gas_suelto_s);
  if (E.encendido && !encendidoAntes) { sesion.anotar("encendidos", { cerillo_primero: gasMax <= 3, gas_s: +gasMax.toFixed(1) }); gasMax = 0; }
  if (!E.encendido && E.llave === 0) gasMax = 0;
  encendidoAntes = E.encendido;
}
const vista3d = vigilarVista3d({ nombre: "la vista 3D del mechero", lienzo: () => renderer.domElement, debeVerse: () => $("cargando").hidden });
let tAnt = 0;
function cuadro(t) {
  const dt = Math.min(100, t - (tAnt || t)) / 1000; tAnt = t;
  if (CAM) CAM.revisar(t);
  if (MQ) {
    // el último paso de Guíame (esperar a que enfríe) corre rápido; también en «apagar bien» si ya se cerró
    const rapido = !E.encendido && E.tubo_caliente && ((GUIAME?.G.activa && L.guiame[GUIAME.G.paso]?.id === "enfriar") || false);
    if (MQ.paso(dt * (rapido ? ENFRIAR_RAPIDO : 1))) sucio = true;
    sincronizarMechero();
    if (pasoSonda(dt)) sucio = true;
    if (E.encendido) { tQuieto += dt; if (tQuieto > SOLO_S) { tQuieto = 0; pulso("solo"); } } else tQuieto = 0;
    if (E.quemadura && !E.toco_caliente) E.toco_caliente = true;
    if (sesion) anotarEncendido();
  }
  if (MQ && pasoCerillo(dt)) sucio = true;
  if (MQ && fisicaVisible(dt)) sucio = true;
  if (PR?.id) {   // prácticas 2 y 3: la cápsula y el tubo (enfriar corre 12× en su paso, como el mechero)
    const rapido = guiaActual?.id === "c_enfriar" ? ENFRIAR_RAPIDO : 1;
    if (PR.paso(dt, rapido)) sucio = true;
    Object.assign(E, PR.Q);
  }
  if (MQ) { const q = E.quemadura; if (q && !quemAntes) peligro(null, MQ.puntoBoca().clone().add(new THREE.Vector3(0.012, -0.04, 0.012))); quemAntes = q; }   // tocó el tubo caliente: la mano roja
  if (tChispa > 0) { tChispa -= dt; CHISPA.material.opacity = Math.max(0, tChispa / 0.3); CHISPA.position.y += dt * 0.02; if (tChispa <= 0) { CHISPA.visible = false; CHISPA.position.y = 0; } sucio = true; }
  if (MQ) { seguirMano(); seguirIzquierda(); decidirPeligro(); }
  if (MANO.paso(dt)) sucio = true;
  if (MANO_IZQ.paso(dt)) sucio = true;
  if (grieta && doblarManguera(dt)) sucio = true;
  if (viaje) {
    const k = Math.min(1, (t - viaje.t0) / viaje.dur), e = suave(k);
    camara.position.lerpVectors(viaje.p0, viaje.p1, e);
    const meta = new THREE.Vector3().lerpVectors(viaje.q0, viaje.q1, e);
    controles.target.copy(meta); camara.lookAt(meta);
    if (k >= 1) { viaje = null; quitarInercia(controles); }
    sucio = true;
  } else if (controles?.update()) sucio = true;
  // «Ver todo» se vuelve a ajustar si cambió la franja libre (se abrió Guíame, giró el cel, salió la pista)
  if (!viaje && !gesto && vistaNormal === "completa" && !orbitado && !REC.activo && t - tAjusteTodo > 600) {   // cambió la franja libre
    tAjusteTodo = t;
    const p = verTodo();
    if (otraPose(p)) viajar(p, 380);
  }
  if (!sucio) return;
  sucio = false;
  const s = estado();
  if (GUIAME) {
    ERRORES.revisar(s);
    GUIAME.evaluar(s);
    const a = GUIAME.G.activa ? GUIAME.actual(s) : null;
    guiaActual = a ? { control: a.paso.id === "gas" ? gasOCerillo() : a.control, id: a.paso.id } : null;
    encuadrarPaso();
    demoDelPaso();
    if (PRUEBA?.reto.activo) PRUEBA.revisar(s);
  }
  sincronizarUI();
  MQ?.dibujar(t); if (sonda) dibujarSonda();
  if (MARCA_CONO) {   // la marca: en el paso del alambre o mientras se mueve, con la flama azul
    MARCA_CONO.visible = E.tipo_de_flama === "azul" && (guiaActual?.id === "caliente" || gesto?.control === "sonda");
    if (MARCA_CONO.visible) { MARCA_CONO.position.copy(MQ.puntoBoca()); MARCA_CONO.position.y += puntaCono() / 1000; MARCA_CONO.material.opacity = 0.35 + 0.1 * Math.sin(t / 400); sucio = true; }
  }
  if (vistaNormal === "cerillo" && E.cerillo !== "encendido_lejos" && !viaje) irA("completa");   // ya está en la boca (falta abrir la llave), prendió o se apagó
  // (el cerillo ya prendió el gas o se apagó)
  for (const [c, r] of [...Object.entries(realces), ...Object.entries(PR?.realces || {})]) { const ver = guiaActual?.control === c; for (const m of r.mallas) m.visible = ver; }
  SENAL?.apuntar(guiaActual && realceDe(guiaActual.control) && !REC.activo ? mallasFlecha(guiaActual) : null);
  $("preparar").classList.toggle("guiada", guiaActual?.control === "preparar");
  if (guiaActual?.control === "preparar" && !$("preparar").open) $("preparar").open = true;
  if (RES?.actual()) RES.material.uniforms.uGrosor.value = 0.0009 + 0.0005 * (0.5 + 0.5 * Math.sin(t / 260));
  uAtenuar.value = RES?.actual() ? 1 : 0;
  camara.updateMatrixWorld();
  uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse);
  const temblando = TEMBLOR.pintar(escena, camara);
  if (temblando) sucio = true;      // el aire sobre lo caliente se sigue moviendo
  CAL.cuadro(t);
  vista3d(t);
  SENAL?.colocar(); RES?.colocar();
  if (RES?.actual() || E.encendido || E.sonda_c > 60 || TEMBLOR.hay() || HUMO.vivas || HUMO_OSCURO.vivas || VAPOR.vivas) sucio = true;
}

// ---------------------------------------------------------------- arranque
let iniciado = false;
function iniciar() {
  if (iniciado) return;
  iniciado = true;
  $("b-sonido").hidden = false; $("portada").hidden = true; $("escena").hidden = false;
  $("lienzo").appendChild(renderer.domElement);
  ajustar();
  new ResizeObserver(() => { ajustar(); CAM?.limites(); if (!orbitado && !viaje) ponerCamara(poseVista(vistaNormal)); }).observe($("lienzo"));
  controles = new OrbitControls(camara, renderer.domElement);
  Object.assign(controles, { enableDamping: true, enablePan: false, minDistance: 0.08, maxDistance: 2.4, maxPolarAngle: 1.52, rotateSpeed: 0.8 });
  controles.addEventListener("start", () => { orbitado = true; tocoAlgo(); });
  SENAL = crearSenal({ contenedor: $("escena"), camara, lienzo: renderer.domElement });
  CAM = crearCamara({ camara, controles, lienzo: renderer.domElement, mallas: () => todosTocables(), volver: () => irA("completa"),
    lejos: () => { const p = poseVista("completa"); return p.p.distanceTo(p.t); },
    marco: true, cambio, activo: () => !viaje && !gesto, libre: (ev) => !bajoElDedo(ev) && !(E.conocer && parteEn(ev)) });
  irA("completa", true);
  conectarToques();
  Promise.all([modeloPrevio, datosPrevios]).then(([buf, datos]) => {
    L = datos; window.__mechero.L = L;
    FICHAS = L.datos.partes.map((p) => ({ nodo: p.nodo, f: [p.nombre, p.para_que, p.como, p.error] }));
    const cargador = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    return new Promise((ok, mal) => cargador.parse(buf, "", (g) => ok(g.scene), mal)).then((g) => {
      prepararModelo(g);
      TEMBLOR.firme(sonda); TEMBLOR.firme(partes.mechero_cerillo);   // el aire caliente no deforma lo que se sostiene (18 dic)
      PR = crearPracticas({ escena, camara, cargador, MQ, aviso, cambio, peligro, foco, rodear, aPantalla, rayo, rc, materialNPR, contorno, sonarObjeto, roce, vibrar, MANO, MANO_IZQ, calorEn, TEMBLOR, VAPOR, HUMO_OSCURO, brilloCalor,
        contornoRealce: (o) => contorno(o, 0.0017, matRealcePr ||= materialRealce()) });
      prepararKit();
      empezarDe(null);
      $("cargando").hidden = true;
      irA("completa", true);
      cambio();
      limitarTexturas(escena, CAL.p.texturas);
      if (CAL.p.contornoMin > 0) contornosChicos(escena, CAL.p.contornoMin);   // calidad ligera: piezas chicas sin contorno
      document.dispatchEvent(new Event("mechero-listo"));
      bienvenida({ clave: "mechero-bienvenida-v1", pieza: "el mechero" });
      if (MANO.encendida) setTimeout(() => { MANO.cargar(); MANO_IZQ.cargar(); }, 800);   // después del arranque: no pesa en él
    });
  }).catch((e) => { $("cargando").textContent = "No se pudo cargar el mechero."; reportar(e, "mechero"); });
  renderer.setAnimationLoop((t) => { try { cuadro(t); } catch (err) { reportar(err, "mechero"); sucio = true; } });
}

// salir de la página con el mechero encendido es dejarlo solo
document.addEventListener("visibilitychange", () => { if (document.hidden && E.encendido && GUIAME) pulso("solo"); });
// botones
$("empezar").addEventListener("click", iniciar);
$("practica").addEventListener("change", (ev) => elegirPractica(ev.target.value));
document.querySelectorAll("#vistas button").forEach((b) => b.addEventListener("click", () => irA(b.dataset.vista)));
document.querySelectorAll("#preparar [data-listo]").forEach((b) => b.addEventListener("click", () => {
  const k = b.dataset.listo; E[k] = !E[k]; sonar.interruptor(); vibrar(8); pintarPreparar(); tocoAlgo();
  if (LISTA.every((x) => E[x])) setTimeout(() => { $("preparar").open = false; cambio(); }, 600);
}));
// controles alternativos (cerrados): lo mismo que con la mano en el 3D
$("a-manos").checked = MANO.encendida;
$("a-manos").addEventListener("change", (ev) => { for (const m of [MANO, MANO_IZQ]) { m.encender(ev.target.checked); if (ev.target.checked) m.cargar(); } cambio(); });
$("a-manos-estilo").value = MANO.estilo;
$("a-manos-estilo").addEventListener("change", (ev) => { MANO.ponerEstilo(ev.target.value); MANO_IZQ.ponerEstilo(ev.target.value); cambio(); });
$("a-manguera").addEventListener("click", () => { tocarManguera(); tocoAlgo(); });
$("a-cerillo").addEventListener("click", () => { rasparCerillo(); tocoAlgo(); });
$("a-acercar").addEventListener("click", () => { MQ?.acercarCerillo(); tocoAlgo(); });
$("a-gas").addEventListener("click", () => { MQ?.gas(); tocoAlgo(); });
$("a-aire").addEventListener("click", () => { MQ?.aire(); tocoAlgo(); });
$("a-subir").addEventListener("click", () => moverSonda(E.sonda_mm + 5, true));
$("a-bajar").addEventListener("click", () => moverSonda(E.sonda_mm - 5, true));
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
$("resumen-nueva").addEventListener("click", () => { sesion.reiniciar(); abrirResumen(true); });
$("aviso-cerrar").addEventListener("click", limpiarAvisos);
$("b-sonido").addEventListener("click", () => { const on = alternarSonido(); $("b-sonido").dataset.activo = String(on); $("b-sonido").setAttribute("aria-label", on ? "Silenciar" : "Activar sonido"); });

// solo para capturas y pruebas automáticas
window.__mechero = {
  sonda3d: () => { renderer.render(escena, camara); return vista3d(performance.now(), true).ultima; },
  campoDebe: () => false,
  E, partes, estado, empezarDe, abrirGuia, abrirResumen, modoConocer, ficha, abrirRecorrido, irA, irParte, aviso, moverSonda, tocarManguera, rasparCerillo,
  guia: () => ({ activa: GUIAME?.G.activa, paso: GUIAME?.G.paso, de: L?.guiame.length, id: L?.guiame[GUIAME?.G.paso]?.id || null, control: guiaActual?.control || null }),
  prueba: () => PRUEBA, reto: () => PRUEBA?.actual()?.id, sesion: () => JSON.parse(JSON.stringify(sesion.datos())), guiasListas: () => GUIAS_LISTAS,
  fichas: () => FICHAS.length, seleccion: () => RES?.actual()?.nombre || null,
  puntoQue(p, sirve) {
    for (let r = 0; r <= 70; r += 4) for (let a = 0; a < (r ? 12 : 1); a++) {
      const x = Math.round(p.x + r * Math.cos(a * Math.PI / 6)), y = Math.round(p.y + r * Math.sin(a * Math.PI / 6));
      if (document.elementFromPoint(x, y) !== renderer.domElement) continue;
      const h = bajoElDedo({ clientX: x, clientY: y });
      if (h && sirve(h)) return { x, y };
    }
    return p;
  },
  // ¿se ve lo que pide el paso? (pruebas, estándar §3): el punto de la pieza dentro del lienzo, que el dedo la agarre ahí,
  // sin botón encima, y la punta de la flecha sobre su silueta (con 40 px de holgura arriba)
  aLaVista() {
    const g = guiaActual, ms = g && realceDe(g.control) ? mallasFlecha(g) : null;
    if (!ms) return null;
    const que = g.control === "cerillo" ? (ms[0]?.userData.nodo === "mechero_cerillo" ? "cerillo" : "caja") : { gas: "palanca", aire: "collarin" }[g.control] || g.control;
    const p = this.pantalla(que); if (!p) return null;
    const r = renderer.domElement.getBoundingClientRect(), h = bajoElDedo({ clientX: p.x, clientY: p.y });
    const dentro = p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom;
    const tocable = h?.control === g.control, libre = document.elementFromPoint(p.x, p.y) === renderer.domElement;
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    const q = new THREE.Vector3();
    camara.updateMatrixWorld();
    for (const m of ms) {
      const gg = m.geometry; if (!gg?.attributes?.position) continue;
      if (!gg.boundingBox) gg.computeBoundingBox();
      const bb = gg.boundingBox; if (bb.isEmpty()) continue;
      m.updateWorldMatrix(true, false);
      for (let i = 0; i < 8; i++) {
        q.set(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z).applyMatrix4(m.matrixWorld).project(camara);
        const sx = r.left + (q.x + 1) / 2 * r.width, sy = r.top + (1 - q.y) / 2 * r.height;
        x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy);
      }
    }
    const f = SENAL?.el && !SENAL.el.hidden ? SENAL.el.getBoundingClientRect() : null;
    const punta = f && { x: f.left + f.width / 2, y: f.bottom };
    const flecha = punta ? punta.x >= x0 - 12 && punta.x <= x1 + 12 && punta.y >= y0 - 40 && punta.y <= y1 : null;
    return { id: g.id, c: g.control, dentro, tocable, libre, flecha, punta: punta && [Math.round(punta.x), Math.round(punta.y)], pieza: [x0, y0, x1, y1].map(Math.round), x: Math.round(p.x), y: Math.round(p.y) };
  },
  pantalla(que) {
    camara.updateMatrixWorld();
    const en = (n, v = [0, 0, 0]) => partes[n].localToWorld(new THREE.Vector3(...v));
    // ronda 2: la cabeza del cerillo y hacia dónde sale del cajón; la lija que se ve, de punta a punta
    if (que === "sacar") { const c = partes.mechero_caja_cerillos, a = aPantalla(c.localToWorld(CER.cab0.clone())), b = aPantalla(c.localToWorld(CER.cab0.clone().add(new THREE.Vector3(SACAR + 0.004, 0, 0)))); return { x: a.x, y: a.y, dx: b.x - a.x, dy: b.y - a.y }; }
    if (que === "lija") { const l = ladoLija(), z = l * (LIJA.z + 0.001); return { de: aPantalla(enCaja(LIJA.x * 0.85, 0.0075, z)), a: aPantalla(enCaja(-LIJA.x * 0.85, 0.0075, z)), fuera: aPantalla(enCaja(LIJA.x * 0.85, 0.035, z)), fueraA: aPantalla(enCaja(-LIJA.x * 0.85, 0.035, z)) }; }
    if (que === "cabeza") return aPantalla(MQ.cabezaMundo());
    if (que === "caja") return this.puntoQue(aPantalla(en("mechero_caja_cerillos", [0, 0.008, 0])), (h) => h.control === "cerillo");
    if (que === "cerillo") return this.puntoQue(aPantalla(MQ.cabezaMundo()), (h) => h.control === "cerillo");
    if (que === "palanca") return this.puntoQue(aPantalla(en("mechero_llave_palanca", [0.02, 0.004, 0])), (h) => h.control === "gas");
    if (que === "collarin") return this.puntoQue(aPantalla(en("mechero_collarin", [0, 0.01, 0])), (h) => h.control === "aire");
    if (que === "manguera") return this.puntoQue(aPantalla(en("mechero_manguera", [0.05, 0, 0])), (h) => h.control === "manguera");
    if (que === "manguera_eje") return ejeManguera();
    if (que === "grieta") { const q = aPantalla(grieta.getWorldPosition(new THREE.Vector3())); return { ...q, k: sobreManguera(ejeManguera(), q.x, q.y).k }; }      // de punta a punta (recorrerla)
    if (que === "manguera_casa") { const m = partes.mechero_manguera; return aPantalla(en("mechero_manguera", [0.05, 0, 0]).add(m.parent.localToWorld(mangueraCasa.clone()).sub(m.getWorldPosition(new THREE.Vector3())))); }
    if (que.startsWith("sonda:")) return aPantalla(sonda.localToWorld(new THREE.Vector3(+que.split(":")[1], 0, 0)));   // un punto del alambre o la pinza
    if (que === "sonda") return this.puntoQue(aPantalla(sonda.localToWorld(new THREE.Vector3(0.055, 0, 0))), (h) => h.control === "sonda");
    if (que === "boca") return aPantalla(MQ.puntoBoca().clone());
    if (que === "canon") return this.puntoQue(aPantalla(MQ.puntoBoca().clone().add(new THREE.Vector3(0, -0.04, 0))), (h) => h.control === "mechero");
    if (que === "collarin_eje") return aPantalla(partes.mechero_collarin.getWorldPosition(new THREE.Vector3()));   // el centro del giro
    // la punta de la palanca en el plano de la mesa (sin «:», donde está ahora y sus grados; con «:g», a g grados), como en la separación
    if (que.startsWith("llave_punta")) {
      const pal = partes.mechero_llave_palanca, piv = pal.getWorldPosition(new THREE.Vector3()), d = pal.localToWorld(new THREE.Vector3(1, 0, 0)).sub(piv);
      const g = que.includes(":") ? +que.split(":")[1] * Math.PI / 180 : Math.atan2(d.z, d.x);
      const q = aPantalla(piv.clone().add(new THREE.Vector3(Math.cos(g) * 0.038, 0.004, Math.sin(g) * 0.038)));
      return que.includes(":") ? q : { grados: g * 180 / Math.PI, ...q };
    }
    if (!PR?.id) return null;
    const p = PR.pantalla(que);      // lo que se toma: el punto más cercano donde el dedo sí lo agarra
    return p && ["pinzas", "capsula", "papel", "pinza", "tubo"].includes(que) ? this.puntoQue(p, (h) => h.control === que) : p;
  },
  // regresión (bug del contorno rojo estirado): cuánto se aleja cada vértice del realce de la manguera de donde estaba
  // antes de recorrerla (m), leído de lo que va a la tarjeta (la geometría tal cual: si un entero se desborda, aquí sale)
  contornoManguera(base = false) {
    let max = 0, i0 = 0; const v = new THREE.Vector3();
    for (const r of realces.manguera.mallas) {
      r.updateWorldMatrix(true, false); const a = r.geometry.attributes.position;
      for (let i = 0; i < a.count; i++, i0++) {
        v.fromBufferAttribute(a, i).applyMatrix4(r.matrixWorld);
        if (base) { (this._c ||= [])[i0] = v.clone(); continue; }
        max = Math.max(max, v.distanceTo(this._c[i0]));
      }
    }
    return base ? i0 : max;
  },
  // 18:25 (zonas de la pantalla): rectángulos [x0, y0, x1, y1] en px de la ventana de lo que importa en cada paso
  zonas() {
    camara.updateMatrixWorld();
    const r = renderer.domElement.getBoundingClientRect(), caja = new THREE.Box3(), q = new THREE.Vector3();
    const rect = (o) => { if (!o) return null; caja.setFromObject(o); if (caja.isEmpty()) return null; let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (let i = 0; i < 8; i++) { q.set(i & 1 ? caja.max.x : caja.min.x, i & 2 ? caja.max.y : caja.min.y, i & 4 ? caja.max.z : caja.min.z).project(camara); const x = r.left + (q.x + 1) / 2 * r.width, y = r.top + (1 - q.y) / 2 * r.height; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      return [x0, y0, x1, y1].map(Math.round); };
    const dom = (el) => { if (!el || el.hidden || el.closest("[hidden]")) return null; const b = el.getBoundingClientRect(); return b.width ? [b.left, b.top, b.right, b.bottom].map(Math.round) : null; };
    const f = SENAL?.el && !SENAL.el.hidden ? SENAL.el.getBoundingClientRect() : null;
    const flama = [P_FLAMA()].filter(Boolean)[0];
    return { lienzo: [r.left, r.top, r.right, r.bottom].map(Math.round), flecha: f && [Math.round(f.left + f.width / 2), Math.round(f.bottom)],
      alambre: rect(alambre), flama: flama ? rect(flama) : null, marca: !!MARCA_CONO?.visible && rect(MARCA_CONO), caja: rect(partes.mechero_caja_cerillos), cerillo: rect(partes.mechero_cerillo),
      mano: MANO.visible ? rectPuntos(MANO.puntos(), r) : null, tarjeta: dom($("pasos")), aviso: dom($("aviso")), vistas: dom($("vistas")), libre: (({ a, b }) => [r.left, r.top + a, r.right, r.top + b].map(Math.round))(franjaLibre()) };
  },
  // qué agarraría el dedo en cada punto de una rejilla (cada `paso` px): { "x,y": "aire*" } (* = por zona, sin tocarla)
  rejilla(paso = 6) {
    const r = renderer.domElement.getBoundingClientRect(), out = {}, pz = piezasToque();
    for (let y = r.top + 3; y < r.bottom; y += paso) for (let x = r.left + 3; x < r.right; x += paso) {
      const c = candidatosDe({ camara, lienzo: renderer.domElement, x, y, ...pz }); if (!c.length) continue;
      const g = bajoElDedo({ clientX: x, clientY: y }); if (g) out[`${Math.round(x)},${Math.round(y)}`] = g.control + (c.find((k) => k.id === g.control)?.directo ? "" : "*");
    }
    return out;
  },
  pasoGuia(id) { GUIAME.G.paso = L.guiame.findIndex((p) => p.id === id); demoVisto = ""; encuadreDe = ""; cambio(); return GUIAME.G.paso; },
  // ¿la mano tapa este punto de la pantalla? (pruebas: lo protagonista no se tapa)
  demosHechos: () => DEMOS_HECHOS,
  // (pruebas) física visible: lo que se ve sale del estado
  // el camino con temblor (escena en una textura y a la pantalla) da los mismos píxeles que renderer.render (81 puntos)
  igualConTemblor: () => { const gl = renderer.getContext(), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, leer = () => { const o = []; for (let i = 1; i < 10; i++) for (let j = 1; j < 10; j++) { const px = new Uint8Array(4); gl.readPixels(W * i / 10 | 0, H * j / 10 | 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); o.push(...px); } return o; };
    renderer.render(escena, camara); const a = leer(); const T0 = TEMBLOR.activo; TEMBLOR.activo = false; TEMBLOR.pintar(escena, camara, true); TEMBLOR.activo = T0; const b = leer(); let mx = 0, suma = 0; a.forEach((v, i) => { const d = Math.abs(v - b[i]); mx = Math.max(mx, d); suma += d; }); return { mx, medio: +(suma / a.length).toFixed(2) }; },
  firmeIgual: (pts) => {
    const gl = renderer.getContext(), px = new Uint8Array(4), k = renderer.domElement.width / renderer.domElement.getBoundingClientRect().width, H = renderer.domElement.height;
    const leer = () => pts.map(([x, y]) => { gl.readPixels(Math.round(x * k), H - 1 - Math.round(y * k), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return [px[0], px[1], px[2]]; });
    renderer.render(escena, camara); const a = leer(); TEMBLOR.pintar(escena, camara); const b = leer();
    let mx = 0; a.forEach((v, i) => v.forEach((c, j) => { mx = Math.max(mx, Math.abs(c - b[i][j])); })); cambio(); return { mx, n: pts.length, temblando: TEMBLOR.hay() };
  },
  fisica: () => ({ temblor: TEMBLOR.activo, flama: TEMBLOR.fuente("flama").fuerza, alambre: TEMBLOR.fuente("alambre").fuerza, brilloAlambre: brilloAlambre.visible ? +brilloAlambre.material.opacity.toFixed(3) : 0,
    colorAlambre: "#" + brilloAlambre.material.color.getHexString(), humo: HUMO.vivas, humoOscuro: HUMO_OSCURO.vivas, vapor: VAPOR.vivas, carbon: carbon?.visible ? +carbon.scale.x.toFixed(4) : 0, chispasPrende,
    cerillo: MQ.cerilloEstado().quemado, pr: PR?.fisica?.() || null }),
  sondaA: (mm) => { moverSonda(mm); cambio(); },
  humoMax: () => [HUMO.max, VAPOR.max],
  // (pruebas) prácticas: qué tan lejos queda la punta de la flecha del ancla del paso (lo que la mano agarra), en px
  flechaEnAncla() {
    const g = guiaActual, a = g && PR?.id && PR.flecha(g.id); if (!a || !SENAL?.el || SENAL.el.hidden) return null;
    const p = aPantalla(a[0].getWorldPosition(new THREE.Vector3())), r = SENAL.el.getBoundingClientRect();
    return { id: g.id, d: Math.round(Math.hypot(r.left + r.width / 2 - p.x, r.bottom - p.y)), p, f: { x: r.left + r.width / 2, y: r.bottom } };
  },
  mirar: (p, t) => { orbitado = true; ponerCamara({ p: new THREE.Vector3(...p), t: new THREE.Vector3(...t) }); cambio(); },     // (pruebas) la cámara en p mirando a t
  tapaMano: (x, y, r = 12) => MANO.visible && MANO.puntos(6).some((p) => { const q = aPantalla(p); return Math.hypot(q.x - x, q.y - y) < r; }),
  practica: (id) => elegirPractica(id), pr: () => PR, nuez: () => aPantalla(nuezMundo()), alambreSobreFlama: (x, y) => alambreSobreFlama({ clientX: x, clientY: y }),
  // a cuántos metros queda la piel de la mano del punto p (pruebas de las posturas por objeto)
  manoA: (p) => { const q = new THREE.Vector3(...p); return +Math.min(...MANO.puntos(2).map((v) => v.distanceTo(q))).toFixed(4); },
  manoHuesos: () => MANO.huesos(), postura: (q) => { const o = PR.postura(q); return { eje: o.eje.toArray(), desde: o.desde.toArray(), dorso: o.dorso.toArray() }; },
  cerillo3d: () => ({ cola: partes.mechero_cerillo.localToWorld(new THREE.Vector3(-0.0225, 0, 0)).toArray(), cabeza: MQ.cabezaMundo().toArray(), agarre: partes.mechero_cerillo.localToWorld(new THREE.Vector3(-0.015, 0, 0)).toArray() }),
  enCalor: (p) => enCalor(new THREE.Vector3(...p)), calorMano: () => Math.round(calorMano), cuadrosRojos: () => cuadrosRojos, aireEn: (p) => Math.round(aireEn(new THREE.Vector3(...p))), agarreMundo: () => MANO.puntoAgarre()?.toArray(), boca: () => MQ.puntoBoca().toArray(),
  pxPorMm, bajo: (x, y) => bajoElDedo({ clientX: x, clientY: y }), vista: () => vistaNormal,
  listo: () => !!GUIAME, cambio, sonido: sonidoActivo, mq: () => MQ,
  cam: () => camara.position.toArray().map((v) => +v.toFixed(5)), viajando: () => !!viaje, camaraKit: () => CAM, gesto: () => gesto && { ...gesto, mech: !!gesto.mech }, mano: () => MANO.estado(), manoIzq: () => MANO_IZQ.estado(), chispas: () => chispas, cerilloFuera: () => +MQ.cabezaMundo().distanceTo(partes.mechero_caja_cerillos.getWorldPosition(new THREE.Vector3())).toFixed(4), cajaYBase: () => { const c = new THREE.Box3().setFromObject(partes.mechero_caja_cerillos), b = new THREE.Box3().setFromObject(partes.mechero_base), cc = c.getCenter(new THREE.Vector3()), bc = b.getCenter(new THREE.Vector3()); return { sep: +(Math.hypot(cc.x - bc.x, cc.z - bc.z) - (b.max.x - b.min.x) / 2 - Math.hypot(c.max.x - c.min.x, c.max.z - c.min.z) / 2).toFixed(4), y: +c.min.y.toFixed(4), toca: c.intersectsBox(b) }; }, cer: () => ({ fase: CER.fase, s: +CER.s.toFixed(4), k: +CER.k.toFixed(3), sobre: Math.round(CER.sobre) }),
  agarrePantalla: (izq) => { const p = (izq ? MANO_IZQ : MANO).puntoAgarre(); return p && aPantalla(p); }, estiloManos: (e) => { MANO.ponerEstilo(e); MANO_IZQ.ponerEstilo(e); cambio(); return MANO.estilo; },
  mechero: () => ({ alto: MQ.puntoBoca().y - new THREE.Box3().setFromObject(partes.mechero_base).min.y }),   /* de la mesa a la boca del tubo */
  demoMano: (c) => MANO.demo(DEMOS[c]()), doblez: () => ({ fuerza: DOBLA.fuerza, grietaY: grieta.getWorldPosition(new THREE.Vector3()).y }), raspa: () => ({ hecho: RASPA.hecho, vMax: RASPA.vMax, vLija: RASPA.vLija, dLija: RASPA.dLija, activo: RASPA.activo }), cortadas: () => CAM.cortadas({ evitar: EVITAR }),
};
if (CAPTURA && CAPTURA !== "frio") iniciar();
