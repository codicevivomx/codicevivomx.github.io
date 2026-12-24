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
import { contorno, materialRealce as realceDelKit, uAtenuar } from "../kit/npr.js";
import { alternarSonido, sonidoActivo, volumenActual, vibrar } from "../kit/sonido.js";
import { crearSonido } from "../kit/caquiztli.js";
import { leer as leerAjuste, reflejarEnPagina } from "../kit/ajustes.js";
// 17 dic · Caquiztli: la pieza dice qué pasó y el motor elige el sonido (kit/sonidos/eventos.js); ajustes del aparato en <html>
const S = crearSonido({ pieza: "mechero" });
// 18 dic: el alambre al rojo se dilata y truena: un chasquido cada 2 s mientras está al rojo (efecto con S.seguir)
S.seguir("alambre.chasquea", () => (E.alambre_rojo ? 1 : 0), { curva: [0, 0, 1, 0.5] });
reflejarEnPagina();
import { cargarDatos, leerDatos } from "../kit/datos.js";
import { crearResaltado, llenarFicha } from "../kit/resaltado.js";
import { crearGuiame, crearTlamatini } from "../kit/guiame.js";
import { crearCuaderno } from "../kit/cuaderno.js";
import { crearPorQue } from "../kit/por-que.js";
import { crearHallazgos } from "./hallazgos.js";
import { crearPrueba, retoDeDatos } from "../kit/prueba.js";
import { crearSesion, filasResumen, llenarResumen, vigilarErrores } from "../kit/evidencia.js";
import { instalarAvisos, reportar } from "../kit/aviso-error.js";
import { vigilarVista3d } from "../kit/lienzo-seguro.js";
import { crearCalidad, limitarTexturas } from "../kit/calidad.js";
import { crearTlahcuilo } from "../kit/tlahcuilo.js";
import manifiesto from "./niveles.json" with { type: "json" };
import { crearQuemador, INICIAL as MECHERO0, texturaSuave, LLAVE_0, CALOR } from "./quemador.js";
import { conGas } from "./valores.js";
import { crearCerillo } from "./cerillo.js";
import { crearLuz } from "./luz.js";
import { crearEntrada, COMO_LA_DEJO } from "./entrada.js";
import { crearMandos, TACTO } from "./mandos.js";
import { candidatosDe, ordenarToques } from "../kit/toques.js";
import { crearManos } from "../manos/manos.js";
import { crearPracticas, estado0 as estadoPracticas } from "./practicas.js";
import { crearTubo } from "./tubo.js";
import { crearReloj } from "../kit/reloj.js";
import { brilloCalor, crearTemblor, crearHumo } from "./fisica.js";
// prácticas 2 y 3 (16 dic): objetos nuevos; sin archivo elegido suena el respaldo hasta que Gato oiga los candidatos de la sala
instalarAvisos("mechero");

const $ = (id) => document.getElementById(id);
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
const suave = (k) => k * k * (3 - 2 * k);
const CAPTURA = new URLSearchParams(location.search).get("captura");
// qué modelo baja cada nivel lo dice niveles.json (Tlahcuilo): aquí no hay nombres de archivo
const modeloPrevio = fetch(manifiesto.niveles.ligera.archivo).then((r) => { if (!r.ok) throw new Error("modelo mechero"); return r.arrayBuffer(); });
const datosPrevios = cargarDatos("mechero.json");
const AVISO_MS = 5200, PULSO_MS = 1500, SOLO_S = 60, SONDA_MAX = TACTO.controles.alambre.max, ESPERA_S = 30, ADELANTO_MAX_S = 900;   // SOLO_S: sin tocar nada con el mechero encendido (o al salir de la página)
// ESPERA_S: con más espera que esto sale «Adelantar el tiempo»; ADELANTO_MAX_S: lo más que avanza de un toque
const LISTA = ["listo_cabello", "listo_bata", "listo_lentes", "listo_mesa"];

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
/** @type {any} Tlahcuilo: el dueño de cómo se ve el mechero (22 dic) */
let TLA = null;
const CAL = crearCalidad({ alCambiar: (p, Q) => {
  TLA?.alCambiarCalidad(Q.nivel, Q.historia.at(-1)?.razon || "calidad");     // cambia de malla y de material, sin recargar
  renderer.setPixelRatio(Q.dpr()); LUZ.ahorrar(Q.nivel !== "alta");
  ajustarFisica();
  ajustar(); cambio();
} });
const renderer = new THREE.WebGLRenderer({ antialias: CAL.p.antialias, alpha: true, preserveDrawingBuffer: CAPTURA === "portada" });
renderer.setPixelRatio(CAL.dpr());
renderer.setClearColor(0x000000, 0);
const escena = new THREE.Scene();
// 24 dic (pieza modelo): el laboratorio en penumbra; la flama ilumina la mesa, el metal y la manguera (luz.js). Sin contornos de tinta
const LUZ = crearLuz({ escena, renderer }); LUZ.alCargar = () => cambio(); LUZ.ahorrar(CAL.nivel !== "alta");
const materialNPR = LUZ.materialNPR, materialRealce = () => realceDelKit("#6fd0ff");       // el realce de Guíame, claro sobre lo oscuro
const alumbrar = () => LUZ.vestir(escena);           // lo que se acaba de poner en la mesa también recibe esta luz
// ---------------------------------------------------------------- física visible (17 dic; fisica.js, docs/carriles/C.md)
// el aire que tiembla (en ligera y alta; en deluxe apagado, pendiente de A: es otra pasada sobre la de la tinta) y el humo y el vapor (en ligera, la mitad de partículas)
const TEMBLOR = crearTemblor(renderer, (e, c) => (TLA ? TLA.dibujar(e, c) : renderer.render(e, c)));
// en la penumbra el humo apenas se ve: solo lo que alcanza a iluminar la flama
const HUMO = crearHumo({ escena, renderer, n: 50, color: "#8d8f96", opacidad: 0.22, crece: 4 });          // del cerillo
const HUMO_OSCURO = crearHumo({ escena, renderer, n: 50, color: "#3a3230", opacidad: 0.13, crece: 4 });   // de la flama amarilla
const VAPOR = crearHumo({ escena, renderer, n: 60, color: "#c9d6e6", opacidad: 0.4, crece: 5 });       // del agua que hierve
function ajustarFisica() {
  const ligera = CAL.nivel === "ligera";
  TEMBLOR.activo = !ligera && TLA?.nivel !== "deluxe" && TLA?.nivel !== "ligera";   // 24 dic (coordinador): en ligera no hay temblor del aire
  for (const h of [HUMO, HUMO_OSCURO, VAPOR]) h.max = ligera ? Math.floor(h.puntos.geometry.attributes.aEdad.count / 2) : h.puntos.geometry.attributes.aEdad.count;
}
ajustarFisica();
const camara = new THREE.PerspectiveCamera(30, 1, 0.005, 10);
let controles, CAM = null, SENAL = null, viaje = null, vistaNormal = "completa", orbitado = false, sucio = true;
const cambio = () => { sucio = true; };
function distPara(tam) {
  const vfov = THREE.MathUtils.degToRad(camara.fov), hfov = 2 * Math.atan(Math.tan(vfov / 2) * camara.aspect);
  return tam / Math.sin(Math.min(vfov, hfov) / 2) * (camara.aspect < 1 ? 0.72 : 1.04);
}
// «Ver todo» del kit (CAM.verTodo): todo cabe en la franja libre, sin la tarjeta ni «Prepárate» (12 dic, Gato: la caja de
// cerillos quedaba medio tapada). «Más» abierto, en el celular, también cuenta; en PC cae a un lado
const DIR_TODO = [0.42, 0.42, 1];
const evitar = () => ["#preparar > summary", ...(innerWidth < innerHeight ? ["#mas"] : [])];
// shortcut: con marco, CAM.verTodo mide la mesa para la franja sin los chips de `evitar` pero la centra en el marco del kit,
// que no los cuenta (solo ve lo del centro): lo de abajo quedaba bajo el chip «Prepárate» a 360 px (13 dic). Aquí se corre la
// mira la mitad de la diferencia; quitar cuando el kit lo haga (pedido a A en docs/carriles/C.md).
function verTodo(objetos) { return junto(verTodoAlto(objetos)); }
// 24 dic (Gato, en la PC): la tarjeta de Guíame tapaba lo alto del soporte. Si algo de la mesa cae bajo ella, la escena se
// recorre a la derecha lo justo, sin salirse del lienzo. Se mide en la pose que se va a usar, no en la de ahora
const cajaPieza = new THREE.Box3(), vEsquina = new THREE.Vector3();
function junto(p) {
  const t = $("pasos"); if (!p || innerWidth < innerHeight || !t || t.hidden) return p;
  const q = t.getBoundingClientRect(), r = renderer.domElement.getBoundingClientRect(), c = camara.clone();
  c.position.copy(p.p); c.lookAt(p.t); c.updateMatrixWorld();
  let falta = 0, derecha = -Infinity;
  for (const m of todosTocables()) {
    cajaPieza.setFromObject(m); if (cajaPieza.isEmpty()) continue;
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity;
    for (let i = 0; i < 8; i++) {
      vEsquina.set(i & 1 ? cajaPieza.max.x : cajaPieza.min.x, i & 2 ? cajaPieza.max.y : cajaPieza.min.y, i & 4 ? cajaPieza.max.z : cajaPieza.min.z).project(c);
      const x = r.left + (vEsquina.x + 1) / 2 * r.width; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, r.top + (1 - vEsquina.y) / 2 * r.height);
    }
    derecha = Math.max(derecha, x1);
    if (y0 < q.bottom + 8 && x0 < q.right + 12) falta = Math.max(falta, q.right + 12 - x0);
  }
  const dx = Math.min(falta, r.right - 30 - derecha); if (dx < 1) return p;
  const lado = new THREE.Vector3().setFromMatrixColumn(c.matrixWorld, 0);
  const ppm = (p.t.clone().addScaledVector(lado, 0.01).project(c).x - p.t.clone().project(c).x) / 2 * r.width / 0.01;
  return alcanzable({ ...p, p: p.p.clone().addScaledVector(lado, -dx / ppm), t: p.t.clone().addScaledVector(lado, -dx / ppm) });
}
function verTodoAlto(objetos) {
  const o = { dir: DIR_TODO, evitar: evitar(), margen: 0.85 }; if (objetos) o.objetos = objetos; else if (PR?.id) o.objetos = [...todosTocables().filter((m) => !PR.tocables.includes(m)), ...PR.marco()];
  // prácticas: lo que se mueve (pinzas, cápsula, tubo) no decide el encuadre —al moverlo (o en la demo) la cámara viajaba bajo el
  // dedo, 17 dic—; deciden las marcas fijas: dónde reposa cada cosa y dónde quedan aros y mango al usarlos
  const p = alcanzable(CAM?.verTodo(o));   // 0.85: ≥ 30 px de orilla, donde la flecha del kit ya no se recorre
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
  if (n === "entrada") return poseEntrada();
  // 24 dic: abrir y cerrar el gas, con la boca y su flama a la vista. En «Ver todo», a 360 px, la palanca medía unos 15 px: casi todo
  // su giro caía en los 12 px junto al eje, donde el ángulo no se puede medir, y no pasaba de 30°
  if (n === "gas") { const p = verTodo(["mechero_llave_gas", "mechero_llave_palanca", "mechero_canon", "mechero_flama_amarilla"].map((k) => partes[k])); if (p) return p; }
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
// la entrada (24 dic): el mechero y su flama enteros, con el soporte del alambre atrás. Es la misma toma que la portada (se hace en
// Blender con estos números: fuentes/portada.mjs), así al empezar la imagen cobra vida en su lugar. Se mide en alturas de pantalla
// para que coincida en cualquier ancho: cuántos metros se ven de alto, a qué altura cae la mesa y cuánto va a la derecha del centro
const TOMA = { vertical: { alto: 0.52, mesa: 0.7, lado: 0 }, ancha: { alto: 0.44, mesa: 0.83, lado: 0.105 }, azimut: 55, elevacion: 11 };
function poseEntrada() {
  const T = innerWidth < innerHeight ? TOMA.vertical : TOMA.ancha, H = renderer.domElement.clientHeight || innerHeight, { a, b } = CAM?.medirMarco() || { a: 0, b: H };
  const az = THREE.MathUtils.degToRad(TOMA.azimut), el = THREE.MathUtils.degToRad(TOMA.elevacion);
  const dir = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)), derecha = new THREE.Vector3(Math.cos(az), 0, -Math.sin(az));
  const t = new THREE.Vector3().crossVectors(dir, derecha).multiplyScalar((T.mesa - (a + b) / 2 / H) * T.alto).addScaledVector(derecha, -T.lado);
  return { p: t.clone().addScaledVector(dir, T.alto * (b - a) / H / 2 / Math.tan(THREE.MathUtils.degToRad(camara.fov) / 2)), t };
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
let medido = "", remedir = false;
function ajustar() {
  const el = $("lienzo"), w = el.clientWidth || innerWidth, h = el.clientHeight || innerHeight;
  if (medido === `${w}x${h}`) { cambio(); return; } medido = `${w}x${h}`;      // setSize borra el lienzo aunque mida lo mismo
  renderer.setSize(w, h, false); renderer.domElement.style.width = `${w}px`; renderer.domElement.style.height = `${h}px`;
  camara.aspect = w / h; camara.updateProjectionMatrix(); cambio();
}

// ---------------------------------------------------------------- el mechero, la mesa y el alambre
const partes = {}, tocables = [], propios = [], realces = {};   // propios: lo que se toca y no es del modelo (alambre, zonas)
const CAJA_MOVER = [-0.065, 0.03], SOPORTE_X = 0.118, SOPORTE_ALTO = 0.345;   // m: la caja al frente; el soporte del alambre
let soporteSonda = null;
let FICHAS = [], fichaActual = null, MQ = null, sonda = null, alambre = null, brilloAlambre = null, grieta = null, TUBO = null, matAlambre = null, matHollin = null;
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

// Tlahcuilo (22 dic): los nodos del mechero (con sus pivotes) existen desde el principio y la página trabaja con ellos; las
// mallas y los materiales los cuelga él, nivel por nivel. Aquí solo va lo que depende de las mallas de cada nivel.
const bajoNodo = (o, n) => { for (; o; o = o.parent) if (o.name === n) return true; return false; };
const delNivel = (o) => { for (; o; o = o.parent) if (o.userData.cvNivel) return o.userData.cvNivel; return null; };
function crearPintor(cargador) {
  TLA = crearTlahcuilo({
    // un nivel nuevo se compila antes de entrar: que sea ya con los materiales de la penumbra
    manifiesto, renderer: Object.assign(Object.create(renderer), { compileAsync: (e, c) => { LUZ.vestir(e); return renderer.compileAsync(e, c); } }), escena, camara, calidad: CAL, previo: { ligera: modeloPrevio },
    leer: (datos) => new Promise((ok, mal) => cargador.parse(datos, "", (g) => { limitarTexturas(g.scene, CAL.p.texturas); ok(g.scene); }, mal)),
    ocupado: () => !!gesto || !!viaje,
    grosor: () => 0,
    cuerpoDe: (o) => { for (; o; o = o.parent) if (partes[o.name] === o) return o; return null; },
    sinJuntar: (o) => !delNivel(o),                       // lo que la página cuelga de un nodo (la madera quemada, las zonas) no se funde
    alVestir(V) {
      V.datos.tocables = []; V.datos.realces = {};
      for (const o of V.mallas) {
        if (tipoDe(o) === "flama" || bajoNodo(o, "mechero_manguera_grieta")) { o.raycast = () => {}; continue; }
        V.datos.tocables.push(o); ponerRealces(o, V.datos.realces);
      }
    },
    alCambiar(nivel, V) {
      alumbrar(); enderezarManguera();
      tocables.length = 0; tocables.push(...V.datos.tocables, ...propios);
      for (const c of Object.keys(realces)) realces[c].mallas = [...(V.datos.realces[c] || []), ...realces[c].propias];
      TEMBLOR.firme(partes.mechero_cerillo);              // el aire caliente no deforma lo que se sostiene (18 dic)
      const sel = RES?.actual()?.nombre; if (sel) { RES.quitar(); RES.seleccionar(sel); }
      ajustarFisica(); marcarNivel(); cambio();
    },
  });
  TLA.eleccion = (new URLSearchParams(location.search).get("calidad") || leerAjuste("calidad")) === "deluxe" ? "deluxe" : CAL.forzada ? (CAL.nivel === "ligera" ? "ligera" : "alta") : "auto";
  Object.assign(partes, TLA.nodos);
  for (const c of Object.keys(REALCE)) realces[c] = { material: materialRealce(), mallas: [], propias: [] };
}
function ponerRealces(o, en) {
  for (const [c, ns] of Object.entries(REALCE)) {
    const nodo = ns.find((n) => bajoNodo(o, n)); if (!nodo) continue;
    const r = contorno(o, 0.0017, realces[c].material); r.visible = false; r.renderOrder = 2; r.userData.malla = o; r.userData.nodo = nodo; (en[c] ||= []).push(r);
  }
}
// el selector de «Controles alternativos»: Auto · Ligera · Alta · Deluxe
function marcarNivel() {
  for (const b of document.querySelectorAll("#nivel-sel button")) { b.setAttribute("aria-pressed", String(b.dataset.nivel === TLA.eleccion)); b.classList.toggle("en-uso", b.dataset.nivel === TLA.nivel); }
  $("nivel-estado").textContent = !TLA.nivel ? "" : TLA.cambiando ? "Preparando…" : { ligera: "Ligera", alta: "Alta", deluxe: "Deluxe" }[TLA.nivel];
}
function prepararModelo() {
  // 11 dic (Gato, en su cel): la caja de cerillos quedaba encima de la manguera y no se podía agarrar. Va al frente del
  // mechero, en la mesa libre (la caja y su cerillo se mueven juntos, antes de que quemador.js anote el reposo)
  for (const n of ["mechero_caja_cerillos", "mechero_cerillo"]) { partes[n].position.x += CAJA_MOVER[0]; partes[n].position.z += CAJA_MOVER[1]; }
  // el alambre de nicromo con sus pinzas de madera: horizontal, cruza la flama sobre la boca del tubo
  sonda = new THREE.Group(); sonda.name = "sonda";
  matAlambre = materialNPR({ name: "nicromo", userData: { cv_tipo: "metal", cv_hex: "8E9196", delgado: 0.0007 } });
  alambre = new THREE.Mesh(new THREE.CylinderGeometry(0.0007, 0.0007, 0.07, 8), matAlambre); alambre.rotation.z = Math.PI / 2; alambre.position.x = 0.012;
  const madera = materialNPR({ name: "pinza_madera", userData: { cv_tipo: "toon", cv_hex: "C89B62" } });
  const mango = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.006, 0.011), madera); mango.position.x = 0.088;
  const resorte = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.012, 10), materialNPR({ name: "resorte", userData: { cv_tipo: "metal", cv_hex: "B9BCC2" } }));
  resorte.position.x = 0.07; resorte.rotation.x = Math.PI / 2;
  brilloAlambre = new THREE.Mesh(new THREE.CylinderGeometry(0.0016, 0.0016, 0.03, 8, 1, true), new THREE.MeshBasicMaterial({ color: "#ff5a1f", transparent: true, opacity: 0, depthWrite: false }));
  brilloAlambre.renderOrder = 6;                             // después de la flama y sin sumarse: si se suma al metal y al azul, sale blanco y no al rojo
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
  const mallas = [];
  for (const r of [sonda, soporteSonda]) r.traverse((o) => { if (o.isMesh && o.material.visible !== false) mallas.push(o); });
  for (const o of mallas) {
    if (o === brilloAlambre) continue;
    propios.push(o);
    const R = {}; ponerRealces(o, R); for (const c in R) { realces[c].propias.push(...R[c]); realces[c].mallas.push(...R[c]); }
  }
  propios.push(zona);
  // zonas de toque grandes (invisibles) para la caja y para el cerillo en la mano: el dedo no atina a algo de 4 cm
  const zCaja = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.05, 0.075), new THREE.MeshBasicMaterial({ visible: false })); zCaja.position.set(0, 0.02, 0); zCaja.userData.nombre = "mechero_caja_cerillos";
  const zCerillo = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 8), new THREE.MeshBasicMaterial({ visible: false })); zCerillo.userData.nombre = "mechero_cerillo";
  partes.mechero_caja_cerillos.add(zCaja); partes.mechero_cerillo.add(zCerillo); propios.push(zCaja, zCerillo); tocables.push(...propios);
  for (const n of ["mechero_flama_azul", "mechero_flama_cono", "mechero_flama_amarilla"]) partes[n].visible = false;
  // la grieta de la manguera (reto «algo anda mal»): nodo del modelo (15 dic: hendidura con los labios abiertos, no una
  // raya), oculta mientras la manguera está bien
  grieta = partes.mechero_manguera_grieta; grieta.visible = false;
  mangueraCasa = partes.mechero_manguera.position.clone();
  // 18:25 (Gato, paso 9): una marca tenue (un anillo azul claro) a la altura de la punta del cono azul de adentro
  MARCA_CONO = new THREE.Mesh(new THREE.TorusGeometry(0.0095, 0.00035, 6, 40), new THREE.MeshBasicMaterial({ color: "#bfe6ff", transparent: true, opacity: 0.5, depthWrite: false }));
  MARCA_CONO.rotation.x = Math.PI / 2; MARCA_CONO.visible = false; MARCA_CONO.raycast = () => {}; MARCA_CONO.renderOrder = 3; escena.add(MARCA_CONO);
  MQ = crearQuemador({ viva: true, partes, escena, camara, lienzo: renderer.domElement, contenedor: $("escena"), aviso, cambio, activo: () => !E.conocer && !REC.activo,
    obstaculo: () => PR?.sobreLaFlama() || null, mesa: (OL) => (TUBO = crearTubo(OL)),
    rodear: (p) => { const d = rodear(p); if (d && performance.now() - tAvisoMano > 2500) { tAvisoMano = performance.now(); peligro(TEXTO_MANO); } return d; } });
  CERILLO.iniciar();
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
  E.sonda_mm = v; if (sonido) S.suena("sonda.mueve"); tocoAlgo();
}
function dibujarSonda() {
  const b = MQ.puntoBoca();
  sonda.position.set(b.x, b.y + E.sonda_mm / 1000, b.z);
  soporteSonda.position.set(b.x - SOPORTE_X, 0, b.z - 0.0155);
  // al rojo según su temperatura (escala Chapman/Stirling: fisica.js); al sacarlo se enfría y el brillo baja solo
  const k = brilloCalor(E.sonda_c, brilloAlambre.material.color);
  brilloAlambre.material.opacity = 0.95 * k; brilloAlambre.visible = k > 0.005;
  brilloAlambre.scale.set(1, 0.6 + 0.6 * k, 1);
  alambre.material = E.hollin ? (matHollin ||= materialNPR({ name: "hollin", userData: { cv_tipo: "toon", cv_hex: "2A2A2A", delgado: 0.0007 } })) : matAlambre;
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
    HUMO_OSCURO.soltar(b.clone().add(new THREE.Vector3(0, Math.min(0.150 * alturaFlama() * 0.95, MQ.techo() - b.y), 0)), frio ? 12 : 2.5, dt, { v: [0, 0.09, 0], tam: 0.012, vidaS: 2, dispersa: 0.02 });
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
  const els = [innerWidth < innerHeight && $("mas"), document.querySelector(".barra"), !pasos?.hidden && !min && pasos, document.querySelector(".zona-conocer"),
    $("pista"), document.querySelector(".acciones"),
    ...document.querySelectorAll("#preparar > summary")].filter(Boolean);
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
  mano: CALOR.quema,           // la piel se quema (quemador.js · docs/referencias/calor.md)
  pinza_madera: 250,           // la madera se chamusca: en la flama solo va el fondo del tubo
  papel: 230,                  // el papel se enciende (≈ 233 °C)
};                             // las pinzas de crisol, el alambre y el cerillo aguantan la flama: no están en la tabla
const AVISO_MANO = CALOR.aviso; // °C: desde aquí avisa (todavía sin rojo); misma referencia
let tAvisoCalor = 0;
let manoOcupada = false, tFoco = 0, calorMano = 20, tAvisoPunta = 0, cuadrosRojos = 0;
const foco = (ms = 1500) => { tFoco = Math.max(tFoco, performance.now() + ms); };
function calorCercaDe(p) {     // °C de lo más caliente junto a p (mundo)
  let c = aireEn(p);
  if (performance.now() < tFoco) c = Math.max(c, MQ.mundo.ver("ambiente").ebullicion_agua_C);   // lo que alcanza a la mano de golpe: agua hirviendo que brinca, vidrio o metal que tocó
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
    S.suena("manguera.revisa", { fuerza: 0.6 }); vibrar(8); cambio(); return;
  }
  if (E.manguera_agrietada) {
    if (E.llave > 0) { aviso("Primero cierra la llave del gas: no se cambia una manguera con gas."); return; }
    E.manguera_agrietada = false; grieta.visible = false; cambioManguera = null; partes.mechero_manguera.position.copy(mangueraCasa); S.suena("manguera.conecta"); vibrar(12);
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
  (function ir(o) { if (o === grieta || otroNivel(o)) return; const a = o.geometry?.attributes?.position; if (a) for (let i = 0; i < a.count; i += 3) pts.push(v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld).clone()); o.children.forEach(ir); })(m);
  const bb = new THREE.Box3().setFromPoints(pts), t = bb.getSize(new THREE.Vector3()), ej = t.x >= t.z ? "x" : "z", n = 9;
  const bins = Array.from({ length: n }, () => [new THREE.Vector3(), 0]);
  for (const q of pts) { const b = bins[Math.min(n - 1, Math.floor((q[ej] - bb.min[ej]) / (t[ej] || 1) * n))]; b[0].add(q); b[1]++; }
  return bins.filter((b) => b[1]).map((b) => b[0].divideScalar(b[1]));
}
// 15 dic: el hule se dobla un poco bajo el dedo al recorrerla (hasta 2.5 mm, campana de ~2 cm); nada se mueve en las
// boquillas (la fuerza baja a cero cerca de las puntas) y la grieta baja con el hule
const DOBLA = { mallas: null, punto: new THREE.Vector3(), fuerza: 0, meta: 0, k: 0.5 };
const otroNivel = (o) => !!o.userData.cvNivel && o.userData.cvNivel !== TLA.nivel;   // las mallas de los niveles que no se ven
function enderezarManguera() {                 // al cambiar de nivel: la de antes queda derecha y la nueva se mide otra vez
  if (!DOBLA.mallas) return;
  for (const { a, orig } of DOBLA.mallas) { a.array.set(orig); a.needsUpdate = true; }
  grieta.position.copy(DOBLA.grieta0); DOBLA.mallas = null; DOBLA.fuerza = 0;
}
function doblarManguera(dt) {
  if (!DOBLA.mallas) {
    if (!DOBLA.meta) return false;
    DOBLA.mallas = []; const vistas = new Set();
    (function ir(o) {
      if (o === grieta || otroNivel(o)) return;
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
  S.mueve("manguera.desliza", Math.hypot(ev.clientX - g.lx, ev.clientY - g.ly), 300); g.lx = ev.clientX; g.ly = ev.clientY;
  if (E.manguera_agrietada && !grieta.visible && g.kg >= g.k0 - 0.06 && g.kg <= g.k1 + 0.06) {
    grieta.visible = true; g.encontro = true; vibrar(20); MANO.parpadeo(); MANO.destello();
    aviso(E.llave > 0 ? "¡Aquí está agrietada y sisea: se escapa el gas!" : "¡Aquí está agrietada! Por ahí se saldría el gas.", 3000);
    if (E.llave > 0) S.suena("fuga.sisea", { fuerza: 0.6 });
  }
}
function soltarManguera(g, ev) {
  if (!g.movio) { aviso(g.jala ? (cambioManguera ? "Arrastra la manguera nueva hasta las boquillas." : "Jala la manguera agrietada para sacarla de las boquillas.") : "Recorre la manguera con el dedo, de la llave al mechero: así se buscan las grietas.", 3200); return; }
  if (g.jala) {
    const m = partes.mechero_manguera;
    if (!cambioManguera) {
      if (Math.hypot(ev.clientX - g.x0, ev.clientY - g.y0) < 50) { m.position.copy(g.p0); aviso("Jálala más: tiene que salir de las dos boquillas.", 2600); return; }
      cambioManguera = "fuera"; grieta.visible = false; m.position.copy(g.p0).add(FUERA); S.suena("manguera.saca", { fuerza: 0.5 }); vibrar(10);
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
  S.suena("error.avisa", { fuerza: 0.35 }); vibrar(25);
  if (!SIN_PORQUE.has(e.id) && !(e.id === "tocar_caliente" && E.encendido)) PQ.ocurrio("error", e.id);   // su texto habla del tubo ya apagado
}
// «¿Por qué?» (kit/por-que.js) sale solo cuando lo que cuenta ya pasó. El del gas se abre solo, completo (24 dic, su texto ya dice
// «Avisa a tu maestro y sal»). Falta uno de E (docs/carriles/C.md, pedido 14): el del cono cuenta también lo que se ve arriba de la punta, que aquí todavía no se ha visto.
const SIN_PORQUE = new Set(["dentro_del_cono"]);
/** @type {any} */ let PQ = null, C = null, hallar = null;
// ---------------------------------------------------------------- Tlamatini (misterio y predicción de cada práctica) y Amatl (cuaderno)
const TLAMATINI = {}, LISTAS = {};         // por práctica
function prepararMotores() {
  PQ = crearPorQue({ pieza: "mechero" });
  C = crearCuaderno({ datos: L.datos, boton: $("resumen-cuaderno"), aviso: (t) => { if ($("aviso").hidden) aviso(t, 3000); } });   // no tapa un aviso de la práctica
  hallar = crearHallazgos({ C, lienzo: renderer.domElement, alt: "La mesa con el mechero en ese momento", reglas: REGLAS_HALLAZGO });
  for (const [id, d] of [["encender", L.datos.tlamatini], ...Object.entries(L.datos.practicas).map(([k, p]) => [k, p.tlamatini])].filter(([, d]) => d))   // «nota» no es una práctica
    TLAMATINI[id] = crearTlamatini(d, { derivar: L.derivar, recordar: "mechero", cambio: () => { tocoAlgo(); cambio(); },
      alGuardar: (r) => C.guardar({ tipo: "medicion", titulo: r.pregunta, datos: [["Predijiste", r.predijiste], ["Pasó", r.paso ?? "no se alcanzó a ver"]] }) });
  L.guiame = TLAMATINI.encender.conPasos(L.guiame);
}
const misterio = () => TLAMATINI[practica].misterio({ alInvestigar: () => abrirGuia(true),
  alExplorar: () => { if (vistaNormal === "entrada") irA("completa"); } });
// los primeros 20 segundos (entrada.js): la flama amarilla que dejó encendida el maestro, y el collarín
const ENTRADA = crearEntrada({ E, aviso, poner: () => { empezarDe(COMO_LA_DEJO); cambio(); }, cerrarGas: () => MQ.ponerLlave(0),
  lugar: () => { const c = centroAnillo(), q = aPantalla(c), r = renderer.domElement.getBoundingClientRect(); return { x: q.x - r.left, y: q.y - r.top, k: limitar(r.height / 820, 1, 1.7) }; }, alLograr: () => misterio() });
const REGLAS_HALLAZGO = {                  // id de la colección (mechero.json) → cuándo se encontró y qué se anota
  flama_azul: [(s) => s.tipo_de_flama === "azul"], punto_caliente: [(s) => s.en_punto_caliente && s.alambre_rojo], hollin: [(s) => s.capsula_hollin >= 0.6],
  hervor: [(s) => s.tubo_hierve && s.tubo_hirvio_c > 0, (s) => [["Hirvió a", `${Math.round(s.tubo_hirvio_c)} °C`]]] };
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
  ENTRADA.salir(); abrirMas(false);
  practica = id; $("practica").value = id;
  const abierta = GUIAME?.G.activa;
  const p = id === "encender" ? null : L.datos.practicas?.[id];
  const D = p ? (LISTAS[id] ||= leerDatos({ ...L.datos, guia: p.guia, orden_guiame: undefined, cuidado: { antes: [], despues: [] }, arranque_guia: p.arranque })) : null;
  if (D && !D.conTlamatini) { D.guiame = TLAMATINI[id].conPasos(D.guiame); D.conTlamatini = true; }
  L.guiame = D ? D.guiame : L.guiame0; L.arranqueGuia = D ? D.arranqueGuia : L.arranque0; L.listoGuia = p?.listo || L.listo0;
  crearGuia();
  sonda.visible = soporteSonda.visible = !p;
  $("cargando").hidden = false; $("cargando").textContent = "Cargando la práctica…";
  try { await PR.elegir(p ? id : null); } catch (e) { reportar(e, "mechero"); }
  alumbrar();
  $("cargando").hidden = true;
  empezarDe(p ? L.arranqueGuia : null);
  if (abierta) abrirGuia(true); else { irA("completa"); misterio(); }
  $("pista").textContent = p?.pista || L.pista0;
  cambio();
}
// Guíame (estándar §3, 10 dic): al cambiar de paso la cámara va a la vista de la pieza que hay que tocar (solo al cambiar:
// después el alumno gira como quiera) y la flecha cae sobre esa pieza (la caja o el cerillo, no los dos)
const VISTA_PASO = { manguera: "manguera", aire: "collarin", sacar: "raspar", cerillo: "raspar", boca: "completa", gas: "gas", azul: "completa",
  caliente: "flama", apagar: "gas", enfriar: "completa", cerrar: "collarin",
  // prácticas 2 y 3: cerrar la llave, de cerca (en la vista de la práctica la palanca queda en la orilla y la flecha no cabe)
  c_amarilla: "collarin", c_apagar: "llave", t_apagar: "llave" };
let encuadreDe = "";
function encuadrarPaso() {
  // con gas suelto, a la llave; si un paso de flama pide otro cerillo (conGas), a la caja
  const otra = guiaActual && E.huele_a_gas ? "llave" : guiaActual?.control === "cerillo" && guiaActual.id !== "boca" && E.cerillo === "guardado" ? "raspar" : "";
  const clave = guiaActual ? `${GUIAME.G.paso}:${otra}` : "";
  if (clave === encuadreDe) return;
  if (gesto) return;      // 16 dic: con algo en la mano la cámara no se mueve (el tubo se salía de la flama); encuadra al soltar
  encuadreDe = clave;
  const v = guiaActual && (otra || VISTA_PASO[guiaActual.id] || (PR?.id ? "completa" : null));
  if (v && !REC.activo && (v !== vistaNormal || orbitado)) irA(v);
}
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
  tCono = tAmarilla = tQuieto = tAdelanto = 0; adelanto = null;
  if (grieta) { grieta.visible = false; cambioManguera = null; partes.mechero_manguera.position.copy(mangueraCasa); }
  CERILLO.reiniciar();
  MQ?.reiniciar(E); sincronizarMechero();
  if (PR?.id) { PR.reiniciar(Object.fromEntries(Object.entries(a).filter(([k]) => k in PR.Q))); Object.assign(E, PR.Q); }
  ERRORES?.reiniciar(); PQ?.limpiar();
  pintarPreparar();
}
function sincronizarMechero() { if (MQ) for (const k of Object.keys(MECHERO0)) E[k] = MQ.Q[k]; }
function prepararKit() {
  const contados = L.errores.filter((e) => e.f && e.cuenta && e.en_esta_pagina !== false).map((e) => e.id);
  sesion = crearSesion("mechero-sesion-v1", contados);
  ERRORES = vigilarErrores(L.errores.filter((e) => e.en_esta_pagina !== false), { sesion, alEntrar: alEntrarError });
  prepararMotores();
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
    pasos: conGas(L.guiame), sesion, arranque: L.arranqueGuia, aplicar: () => {}, responder,
    listo: L.listoGuia,
    alListo: () => { if (!tListo) { GUIAS_LISTAS++; tListo = setTimeout(() => { tListo = 0; if (GUIAME.G.paso >= L.guiame.length) abrirGuia(false); }, AVISO_MS); } },
  });
  GUIAME.llenarLista();
  demoVisto = ""; encuadreDe = "";
}
function abrirGuia(v = true) {
  clearTimeout(tListo); tListo = 0;
  ENTRADA.salir(); abrirMas(false); limpiarAvisos();
  const ardia = v && practica === "encender" && E.encendido;
  GUIAME.reiniciar(v);
  $("pasos").hidden = !v;
  $("b-guia").setAttribute("aria-pressed", String(v));
  if (v) { empezarDe(L.arranqueGuia); $("ficha").hidden = true; $("pista").hidden = true; RES.quitar(); if (E.conocer) modoConocer(false); irA("completa");
    if (ardia) aviso("Tu maestro apagó la flama y cerró el gas. Ahora te toca encenderla a ti.", 4500); }
  else $("pista").hidden = false;
  cambio();
}
// «Más» (24 dic): todo lo que no es el paso de ahora. Abre con el foco adentro; Esc y volver a tocar lo cierran
function abrirMas(v = true) {
  const m = $("mas"); if (m.hidden === !v) return;
  const adentro = m.contains(document.activeElement);
  m.hidden = !v; $("b-mas").setAttribute("aria-expanded", String(v));
  if (v) { $("preparar").open = false; /** @type {HTMLElement} */ (m.querySelector("select, button")).focus({ preventScroll: true }); } else if (adentro) $("b-mas").focus({ preventScroll: true });
  cambio();
}
function abrirResumen(v = true) {
  if (v) abrirMas(false);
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
  if (v) { ENTRADA.salir(); abrirMas(false); }
  E.conocer = v;
  $("b-conocer").setAttribute("aria-pressed", String(v));
  $("conocer-banda").hidden = !v;
  $("pista").hidden = v || GUIAME?.G.activa;
  if (v) { $("preparar").open = false; $("alternativos").open = false; }   // un panel a la vez (mono, 17 dic)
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
  for (const el of [document.querySelector(".barra"), $("b-sonido")]) {
    const b = el.getBoundingClientRect();
    if (b.height && b.bottom < r.top + r.height * 0.6) arriba = Math.max(arriba, b.bottom - r.top + 8);
  }
  const zc = document.querySelector(".zona-conocer").getBoundingClientRect();
  let abajo = zc.left > r.left + r.width / 2 || zc.height === 0 ? r.height : Math.min(r.height, zc.top - r.top - 8);
  // «Prepárate» flota sobre la mesa: «Ver todo» queda arriba de él (12 dic, Gato: la caja de cerillos quedaba medio tapada).
  // Se mide su renglón (summary), no la lista abierta.
  for (const q of [...document.querySelectorAll("#preparar > summary, .acciones")].map((e) => e.getBoundingClientRect()))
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
// el cerillo (sacarlo, rasparlo, las dos manos): mechero/cerillo.js, el mismo de la separación
const CERILLO = crearCerillo({ partes, escena, camara, E, MQ: () => MQ, MANO: () => MANO, aPantalla, rayo, rc, aviso, tocoAlgo,
  puede: () => { const s = estado(); if (!(s.persona_lista && s.mesa_lista)) { pulso("sin_proteccion"); return false; } return true; },
  alPrender: () => { if (!REC.activo) irA("cerillo"); },   // la cámara se acerca: la caja y la boca del tubo
  quiereCaja: () => (guiaActual?.id === "sacar" || guiaActual?.id === "cerillo") && !REC.activo,
  alQuedarAfuera: () => { if (vistaNormal !== "raspar" && !REC.activo) irA("raspar"); } });
const { CER, RASPA, rasparCerillo, qCerillo } = CERILLO;
let gesto = null;
// la llave y el collarín se giran (mandos.js, como en la separación): el dedo da vuelta alrededor de su eje; los topes se
// sienten (Maitl). La llave se mide en el plano de la mesa (vale desde cualquier vista); el collarín, alrededor del tubo en pantalla.
const plano = new THREE.Plane(), golpe = new THREE.Vector3();
const angLlave = (ev) => {
  const piv = partes.mechero_llave_palanca.getWorldPosition(new THREE.Vector3()), c = aPantalla(piv);
  if (Math.hypot(ev.clientX - c.x, ev.clientY - c.y) < 12) return null;
  rayo(ev); plano.set(new THREE.Vector3(0, 1, 0), -piv.y);
  return rc.ray.intersectPlane(plano, golpe) ? Math.atan2(golpe.z - piv.z, golpe.x - piv.x) * 180 / Math.PI : null;
};
// la palanca cae en su tope al SOLTAR (asentarLlave): redondear en cada movimiento la trababa al girar despacio (pasos de menos de 3°)
const MANDOS = crearMandos({ MQ: () => MQ, anguloLlave: angLlave, centroCollarin: () => aPantalla(centroAnillo()),
  alambre: { valor: () => E.sonda_mm, poner: (mm) => moverSonda(mm), pxPorMm }, deLado: true });
const PISTA_GIRO = { gas: "Gira la palanca con el dedo, dando la vuelta alrededor de su eje.", aire: "Gira el collarín: arrástralo de lado con el dedo, o dale la vuelta alrededor del tubo." };
function conectarToques() {
  const el = renderer.domElement;
  el.addEventListener("pointerdown", (ev) => {
    if (CAM?.pasando()) return;                           // kit/camara.js: dos dedos sobre una pieza son un pellizco de la cámara (24 dic)
    if (gesto) return;
    if (innerWidth < innerHeight) abrirMas(false);        // en el celular el panel tapa: tocar la mesa lo cierra
    tocoAlgo(); MANO.cortarDemo(); MANO_IZQ.cortarDemo(); MANO.dedo(ev.clientX, ev.clientY);
    // con el cerillo afuera, el dedo sobre la caja o la lija (sin tomar el cerillo) no raspa: solo gira la vista
    let h = E.conocer ? null : CERILLO.toma(ev) ? { control: "cerillo" } : bajoElDedo(ev);
    if (h?.control === "cerillo" && CER.fase === "afuera" && E.cerillo === "guardado" && !CERILLO.toma(ev)) h = null;   // lo demás (gas, collarín, manguera) sigue respondiendo
    if (!h) { gesto = { conocer: true, x0: ev.clientX, y0: ev.clientY, id: ev.pointerId }; return; }
    if (ENTRADA.activa && h.control !== "aire") { ENTRADA.niega(h.control); gesto = { conocer: true, x0: ev.clientX, y0: ev.clientY, id: ev.pointerId, aviso: true }; return; }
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
    gesto = { ...h, x0: ev.clientX, y0: ev.clientY, ux: ev.clientX, uy: ev.clientY, id: ev.pointerId, movio: false };
    if (h.control === "gas" || h.control === "aire") gesto.giro = h.control;
    if (gesto.giro || h.control === "sonda") { gesto.mando = MANDOS[h.control]; gesto.mando.tomar(ev); }
    if (h.control === "cerillo" && E.cerillo !== "guardado") gesto.mech = MQ.empezar(h.control, ev);
    if (h.control === "cerillo" && E.cerillo === "guardado" && !E.encendido && !MQ.cayendo()) CERILLO.empezar(gesto, ev);
    if (h.control === "manguera" && !empezarManguera(gesto, ev)) { gesto = null; return; }
    controles.enabled = false;
    try { el.setPointerCapture(ev.pointerId); } catch { /* eventos sintéticos */ }
    cambio();
  });
  el.addEventListener("pointermove", (ev) => {
    if (!gesto || gesto.conocer || ev.pointerId !== gesto.id) return;
    MANO.dedo(ev.clientX, ev.clientY); gesto.ux = ev.clientX; gesto.uy = ev.clientY;
    if (gesto.cer) { CERILLO.mover(gesto, ev); return; }
    if (gesto.pr) { PR.mover(ev); tocoAlgo(); return; }
    if (!gesto.movio && Math.hypot(ev.clientX - gesto.x0, ev.clientY - gesto.y0) > 6) gesto.movio = true;
    if (!gesto.movio) return;
    if (gesto.mando) { gesto.mando.mover(ev); tocoAlgo(); return; }
    if (gesto.control === "manguera") { moverManguera(gesto, ev); tocoAlgo(); }
    if (gesto.mech) { MQ.mover(ev); tocoAlgo(); }
  });
  const soltar = (ev) => {
    if (!gesto || ev.pointerId !== gesto.id) return;
    const g = gesto; gesto = null; controles.enabled = true; cambio(); MANO.dedo(null);
    if (g.pr) { PR.soltar(ev); tocoAlgo(); return; }
    if (g.aviso) return;                                  // ya se dijo cómo (o el peligro)
    if (g.mech) MQ.soltar();
    if (g.mando) { g.mando.soltar(); if (g.giro === "gas") MQ.asentarLlave(); }
    if (g.cer) { CERILLO.soltar(g, ev); tocoAlgo(); return; }
    if (g.control === "manguera") { DOBLA.meta = 0; soltarManguera(g, ev); tocoAlgo(); return; }
    if (g.movio || Math.hypot(ev.clientX - g.x0, ev.clientY - g.y0) > 6) return;
    if (g.conocer) { const p = parteEn(ev); if (p && E.conocer) ficha(p); return; }
    if (PISTA_GIRO[g.control]) aviso(PISTA_GIRO[g.control], 3200);   // un toque no gira: se dice cómo
    else if (g.control !== "sonda") MQ.tocarPieza(g.control);
    tocoAlgo();
  };
  el.addEventListener("pointerup", soltar);
  el.addEventListener("pointercancel", (ev) => { DOBLA.meta = 0; MANO.dedo(null); if (gesto && ev.pointerId === gesto.id) { if (gesto.pr) PR.cancelar(); if (gesto.jala) partes.mechero_manguera.position.copy(gesto.p0); if (gesto.mech) MQ.soltar(); gesto.mando?.soltar(); if (gesto.cer) CERILLO.cancelar(); gesto = null; controles.enabled = true; cambio(); } });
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
const centroAnillo = () => partes.mechero_collarin.localToWorld(new THREE.Vector3(0, 0.01, 0));      // su origen está en la orilla de abajo; en PC son 20 px
// las pinzas de crisol (dedos en los aros) y la pinza de madera (el puño en el mango): practicas.js dice cómo está la pieza
const qPostura = (m) => { const o = PR.postura(m.post); return MANO.orientarEje(camara, o.eje, o.desde, o.dorso); };
const DEMOS_PASO = { sacar: CERILLO.demos.sacar, cerillo: CERILLO.demos.raspar };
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
  else if ((m = CERILLO.mano())) { pose = "cerillo"; punto = m.punto.clone(); int = m.int; m = null; }   // por la cola (cerillo.js)
  else if (g?.control === "manguera" && !g.jala && g.kAhora != null) {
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
  CERILLO.izquierda(MANO_IZQ);
}

// ---------------------------------------------------------------- UI y ciclo
const NOMBRE_FLAMA = { apagada: "Apagado", luminosa: "Flama amarilla", azul: "Flama azul", calada: "¡Flama calada!", sopla: "Flama que sopla" };
function sincronizarUI() {
  const llave = E.llave === 0 ? "llave cerrada" : E.llave >= 85 ? "llave abierta" : `llave ${Math.round(E.llave / 0.9)} %`;
  // en partes: en el celular no caben todas en una fila (mechero.css decide cuáles)
  for (const [id, t] of [["e-flama", NOMBRE_FLAMA[E.tipo_de_flama]], ["e-llave", ` · ${llave}`], ["e-aire", ` · aire ${Math.round(E.collarin / 0.9)} %`], ["e-alambre", E.sonda_c > 60 ? ` · alambre ≈ ${Math.round(E.sonda_c / 10) * 10} °C` : ""]])
    if ($(id).textContent !== t) $(id).textContent = t;
  $("a-gas").textContent = E.llave > 45 ? "Gas: cerrar" : "Gas: abrir";
  $("a-aire").textContent = E.collarin > 30 ? "Aire: cerrar" : "Aire: abrir";
  $("a-acercar").disabled = E.cerillo !== "encendido_lejos";
  $("a-cerillo").disabled = E.cerillo !== "guardado" || E.encendido;
  for (const id of ["a-gas", "a-manguera", "a-subir", "a-bajar"]) $(id).disabled = ENTRADA.activa;      // en la entrada, solo el aire
  // «Prepárate» sale cuando toca: en su paso, o por tu cuenta antes de encender
  const listos = LISTA.every((k) => E[k]), toca = guiaActual?.control === "preparar" || (!GUIAME?.G.activa && !E.conocer && !ENTRADA.activa && !E.encendido && !listos);
  if ($("preparar").hidden === toca && (toca || !$("preparar").open)) $("preparar").hidden = !toca;
  $("a-manguera").textContent = E.manguera_revisada && E.manguera_agrietada ? "Cambiar la manguera" : "Revisar la manguera";
  $("a-altura-txt").textContent = `${E.sonda_mm} mm`;
}
// evidencia: cada encendido con el orden (cerillo primero o gas primero) y el gas sin quemar
let encendidoAntes = false, gasMax = 0;
function anotarEncendido() {
  gasMax = Math.max(gasMax, E.gas_suelto_s);
  if (E.encendido && !encendidoAntes) { sesion.anotar("encendidos", { cerillo_primero: !E.huele_a_gas, gas_s: +gasMax.toFixed(1) }); gasMax = 0; }
  if (!E.encendido && E.llave === 0) gasMax = 0;
  encendidoAntes = E.encendido;
}
// «Adelantar el tiempo» (23 dic, Gato): la mesa corre en tiempo real. Si solo queda esperar y falta más de ESPERA_S, sale el botón; al
// tocarlo, todo el mundo avanza rápido y el reloj dice cuánto. Se detiene al terminar la espera, con otro toque o si pasa algo.
const RELOJ = crearReloj();                     // solo da el formato m:ss
let adelanto = null, tAdelanto = 0, corria = false;             // adelanto: en qué segundo de la mesa empezó el último; tAdelanto: s que se sigue viendo su reloj
function tiempo(dt) {
  const falta = Math.max(MQ.faltaEnfriar(), PR.espera());
  if (MQ.adelantando() && !falta) MQ.parar();
  const corre = MQ.adelantando();
  // con Guíame, solo en los pasos de esperar (no piden tocar nada) o si el agua tarda en hervir
  const solo = !GUIAME?.G.activa || !guiaActual || (guiaActual.control === null && !/^(predice|compara)_/.test(guiaActual.id)) || PR.calentando();
  const boton = corre || (falta > ESPERA_S && solo && !E.conocer);
  if (corre) tAdelanto = 6; else if (tAdelanto > 0) tAdelanto -= dt;
  const reloj = adelanto !== null && tAdelanto > 0;
  $("tiempo").hidden = !boton && !reloj; $("b-adelantar").hidden = !boton;
  $("b-adelantar").textContent = corre ? "Parar" : "Adelantar el tiempo";
  $("tiempo-reloj").hidden = !reloj;
  if (reloj && (corre || corria)) $("tiempo-reloj").textContent = `Avanzó ${RELOJ.texto((MQ.mundo.t_s - adelanto) / 60)} min`;   // también el cuadro en que se detuvo
  corria = corre;
}
function alAdelantar() { if (MQ.adelantando()) MQ.parar(); else { adelanto = MQ.mundo.t_s; MQ.adelantar(ADELANTO_MAX_S); } tocoAlgo(); cambio(); }
const vista3d = vigilarVista3d({ nombre: "la vista 3D del mechero", lienzo: () => renderer.domElement, debeVerse: () => $("cargando").hidden });
let tAnt = 0;
function cuadro(t) {
  const dt = Math.min(100, t - (tAnt || t)) / 1000; tAnt = t;
  if (CAM) CAM.revisar(t);
  if (MQ) {
    if (MQ.paso(dt)) sucio = true;
    sincronizarMechero();
    if (pasoSonda(dt)) sucio = true;
    if (MANDOS.paso(dt)) sucio = true;
    if (E.encendido && !ENTRADA.activa) { tQuieto += dt; if (tQuieto > SOLO_S) { tQuieto = 0; pulso("solo"); } } else tQuieto = 0;
    if (E.quemadura && !E.toco_caliente) E.toco_caliente = true;
    if (sesion) anotarEncendido();
  }
  if (MQ && ENTRADA.paso(dt, !!gesto?.giro)) sucio = true;
  if (MQ && CERILLO.paso(dt)) sucio = true;
  if (MQ && fisicaVisible(dt)) sucio = true;
  if (PR?.id) {   // prácticas 2 y 3: la cápsula y el tubo, con el mismo tiempo que la mesa
    if (PR.paso(dt, MQ.dtMundo())) sucio = true;
    Object.assign(E, PR.Q);
  }
  if (PR) tiempo(dt);
  if (MQ) { const q = E.quemadura; if (q && !quemAntes) peligro(null, MQ.puntoBoca().clone().add(new THREE.Vector3(0.012, -0.04, 0.012))); quemAntes = q; }   // tocó el tubo caliente: la mano roja
  if (CERILLO.pasoChispa(dt)) sucio = true;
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
  // la cámara nunca baja de la mesa (mono de A, 17 dic: con dos y tres dedos llegó a quedar abajo de la mesa)
  if (camara.position.y < 0.01) { ponerCamara({ p: camara.position.clone().setY(0.01), t: controles.target }); sucio = true; }
  // «Ver todo» se vuelve a ajustar si cambió la franja libre (se abrió Guíame, giró el cel, salió la pista)
  if (!viaje && !gesto && vistaNormal === "completa" && !orbitado && !REC.activo && t - tAjusteTodo > 600) {   // cambió la franja libre
    tAjusteTodo = t;
    const p = verTodo();
    if (otraPose(p)) viajar(p, 380);
  }
  if (TLA?.cuadro(t)) { sucio = true; if (!TLA.cambiando) marcarNivel(); }      // cambio de nivel: entra en un cuadro sin dedo
  if (!sucio) return;
  sucio = false;
  const s = estado();
  if (GUIAME) {
    if (!ENTRADA.activa) ERRORES.revisar(s);
    GUIAME.evaluar(s);
    const a = GUIAME.G.activa ? GUIAME.actual(s) : null;
    guiaActual = a ? { control: a.control, id: a.paso.id } : null;
    encuadrarPaso();
    demoDelPaso();
    if (PRUEBA?.reto.activo) PRUEBA.revisar(s);
  }
  sincronizarUI();
  if (MQ) { MQ.dibujar(t); MANDOS.pintar(partes); } if (sonda) dibujarSonda();
  if (MARCA_CONO) {   // la marca: en el paso del alambre o mientras se mueve, con la flama azul
    MARCA_CONO.visible = E.tipo_de_flama === "azul" && (guiaActual?.id === "caliente" || gesto?.control === "sonda");
    if (MARCA_CONO.visible) { MARCA_CONO.position.copy(MQ.puntoBoca()); MARCA_CONO.position.y += puntaCono() / 1000; MARCA_CONO.material.opacity = 0.35 + 0.1 * Math.sin(t / 400); sucio = true; }
  }
  if (vistaNormal === "cerillo" && E.cerillo !== "encendido_lejos" && !viaje) irA("completa");   // ya está en la boca (falta abrir la llave), prendió o se apagó
  // (el cerillo ya prendió el gas o se apagó)
  for (const [c, r] of [...Object.entries(realces), ...Object.entries(PR?.realces || {})]) { const ver = guiaActual?.control === c; for (const m of r.mallas) m.visible = ver; }
  SENAL?.apuntar(guiaActual && realceDe(guiaActual.control) && !REC.activo ? mallasFlecha(guiaActual) : null);
  $("preparar").classList.toggle("guiada", guiaActual?.control === "preparar");
  if (guiaActual?.control === "preparar" && !$("preparar").open && $("mas").hidden) $("preparar").open = true;
  if (RES?.actual()) RES.material.uniforms.uGrosor.value = 0.0009 + 0.0005 * (0.5 + 0.5 * Math.sin(t / 260));
  uAtenuar.value = RES?.actual() ? 1 : 0;
  if (remedir) { remedir = false; ajustar(); CAM?.limites(); if (!orbitado && !viaje) ponerCamara(poseVista(vistaNormal)); }
  CAL.cuadro(t);      // antes de pintar: si baja la calidad, el lienzo cambia de tamaño y se borra; después de pintar, ese cuadro salía vacío (el salto que vio Gato al girar)
  camara.updateMatrixWorld();
  if (LUZ.cuadro({ boca: MQ ? MQ.puntoBoca() : vF.set(0, 0.137, 0), brillo: MQ ? MQ.brillo() : { amarilla: 0, azul: 0, alto: 0.02 }, cerillo: MQ?.cerilloEstado(), camara, alto: renderer.domElement.clientHeight || 1, dt, t: t / 1000 })) sucio = true;
  const temblando = TEMBLOR.pintar(escena, camara);
  if (temblando) sucio = true;      // el aire sobre lo caliente se sigue moviendo
  hallar?.(s);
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
  if (!CAPTURA && quiereSonido() && !sonidoActivo()) sonido();      // «Empezar» fue un toque: aquí el navegador ya deja sonar
  $("lienzo").appendChild(renderer.domElement);
  ajustar();
  new ResizeObserver(() => { remedir = true; cambio(); }).observe($("lienzo"));      // avisa ya pintado el cuadro: se ajusta en el siguiente, antes de pintar
  controles = new OrbitControls(camara, renderer.domElement);
  Object.assign(controles, { enableDamping: true, enablePan: false, minDistance: 0.08, maxDistance: 2.4, maxPolarAngle: 1.52, rotateSpeed: 0.8 });
  controles.addEventListener("start", () => { orbitado = true; tocoAlgo(); });
  SENAL = crearSenal({ contenedor: $("escena"), camara, lienzo: renderer.domElement });
  CAM = crearCamara({ camara, controles, lienzo: renderer.domElement, mallas: () => todosTocables(), volver: () => irA("completa"),
    lejos: () => { const p = poseVista("completa"); return p.p.distanceTo(p.t); },
    marco: true, cambio, activo: () => !viaje && !gesto, libre: (ev) => !bajoElDedo(ev) && !(E.conocer && parteEn(ev)) });
  irA(CAPTURA && CAPTURA !== "entrada" ? "completa" : "entrada", true);
  conectarToques();
  const cargador = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  crearPintor(cargador);
  $("nivel-sel").addEventListener("click", (e) => { const b = e.target.closest("button[data-nivel]"); if (b) { TLA.elegir(b.dataset.nivel).then(marcarNivel, marcarNivel); marcarNivel(); cambio(); } });
  renderer.domElement.addEventListener("webglcontextlost", () => TLA.contextoPerdido());
  renderer.domElement.addEventListener("webglcontextrestored", () => { TLA.contextoDevuelto(); cambio(); });
  Promise.all([TLA.empezar(), datosPrevios]).then(([, datos]) => {
    L = datos; window.__mechero.L = L;
    FICHAS = L.datos.partes.map((p) => ({ nodo: p.nodo, f: [p.nombre, p.para_que, p.como, p.error] }));
    prepararModelo();
    TEMBLOR.firme(sonda);
    {
      PR = crearPracticas({ escena, camara, cargador, MQ, TUBO, aviso, cambio, peligro, foco, rodear, aPantalla, rayo, rc, materialNPR, contorno: () => null, vibrar, MANO, MANO_IZQ, calorEn, TEMBLOR, VAPOR, HUMO_OSCURO, brilloCalor,
        contornoRealce: (o) => contorno(o, 0.0017, matRealcePr ||= materialRealce()) });
      prepararKit();
      alumbrar();
      const conEntrada = !CAPTURA || CAPTURA === "entrada";
      if (conEntrada) ENTRADA.empezar(); else empezarDe(null);
      $("cargando").hidden = true;
      irA(conEntrada ? "entrada" : "completa", true);
      cambio();
      limitarTexturas(escena, CAL.p.texturas);
      document.dispatchEvent(new Event("mechero-listo"));
      if (MANO.encendida) setTimeout(() => { MANO.cargar(); MANO_IZQ.cargar(); }, 800);   // después del arranque: no pesa en él
    }
  }).catch((e) => { $("cargando").textContent = "No se pudo cargar el mechero."; reportar(e, "mechero"); });
  renderer.setAnimationLoop((t) => { try { cuadro(t); } catch (err) { reportar(err, "mechero"); sucio = true; } });
}

// salir de la página con el mechero encendido es dejarlo solo
document.addEventListener("visibilitychange", () => { if (document.hidden && E.encendido && GUIAME && !ENTRADA.activa) pulso("solo"); });
// botones
$("empezar").addEventListener("click", iniciar);
$("practica").addEventListener("change", (ev) => elegirPractica(ev.target.value));
document.querySelectorAll("#vistas button").forEach((b) => b.addEventListener("click", () => { irA(b.dataset.vista); if (innerWidth < innerHeight) abrirMas(false); }));
$("b-mas").addEventListener("click", () => abrirMas($("mas").hidden));
$("mas-cerrar").addEventListener("click", () => abrirMas(false));
document.addEventListener("keydown", (ev) => { if (ev.key === "Escape" && !$("mas").hidden) abrirMas(false); });
document.querySelectorAll("#preparar [data-listo]").forEach((b) => b.addEventListener("click", () => {
  const k = b.dataset.listo; E[k] = !E[k]; S.suena("preparar.marca"); vibrar(8); pintarPreparar(); tocoAlgo();
  if (LISTA.every((x) => E[x])) setTimeout(() => { $("preparar").open = false; cambio(); }, 600);
}));
// un panel a la vez: «Prepárate», «Controles alternativos» y Conocer (mono, 17 dic: uno encima del otro tapaban el lienzo y los botones)
for (const [a, b] of [["preparar", "alternativos"], ["alternativos", "preparar"]]) $(a).addEventListener("toggle", () => { if (!$(a).open) return; if (a === "preparar") abrirMas(false); if ($(b).open) $(b).open = false; if (E.conocer) modoConocer(false); });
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
$("b-adelantar").addEventListener("click", alAdelantar);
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
$("b-prueba").addEventListener("click", () => { ENTRADA.salir(); abrirMas(false); PRUEBA?.abrir(true); });
$("prueba-cerrar").addEventListener("click", () => PRUEBA?.abrir(false));
$("b-resumen").addEventListener("click", () => abrirResumen(true));
$("resumen-ok").addEventListener("click", () => abrirResumen(false));
$("resumen-cerrar").addEventListener("click", () => abrirResumen(false));
$("resumen-nueva").addEventListener("click", () => { sesion.reiniciar(); for (const T of Object.values(TLAMATINI)) T.olvidar(); abrirResumen(true); });
$("aviso-cerrar").addEventListener("click", limpiarAvisos);
// el sonido empieza con «Empezar», salvo que la última vez lo haya silenciado o tenga el volumen en cero
const CLAVE_SONIDO = "mechero-sonido-v1";
function quiereSonido() { try { return localStorage.getItem(CLAVE_SONIDO) !== "no" && volumenActual() > 0; } catch { return volumenActual() > 0; } }
function sonido() { const on = alternarSonido(); $("b-sonido").dataset.activo = String(on); $("b-sonido").setAttribute("aria-label", on ? "Silenciar" : "Activar sonido"); return on; }
$("b-sonido").addEventListener("click", () => { const on = sonido(); try { localStorage.setItem(CLAVE_SONIDO, on ? "si" : "no"); } catch { /* sin almacenamiento: no se recuerda */ } });

// solo para capturas y pruebas automáticas
window.__mechero = {
  sonda3d: () => { renderer.render(escena, camara); return vista3d(performance.now(), true).ultima; },
  campoDebe: () => false,
  E, partes, estado, empezarDe, abrirGuia, abrirResumen, modoConocer, ficha, abrirRecorrido, irA, irParte, aviso, moverSonda, tocarManguera, rasparCerillo,
  tlamatini: () => TLAMATINI, cuaderno: () => C, porque: () => PQ,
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
    { const pc = CERILLO.pantalla(que); if (pc) return pc; }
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
    if (que === "collarin_eje") return aPantalla(centroAnillo());   // el centro del giro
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
      alambre: rect(alambre), soporte: rect(soporteSonda), flama: flama ? rect(flama) : null, marca: !!MARCA_CONO?.visible && rect(MARCA_CONO), caja: rect(partes.mechero_caja_cerillos), cerillo: rect(partes.mechero_cerillo),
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
    colorAlambre: "#" + brilloAlambre.material.color.getHexString(), humo: HUMO.vivas, humoOscuro: HUMO_OSCURO.vivas, vapor: VAPOR.vivas, carbon: carbon?.visible ? +carbon.scale.x.toFixed(4) : 0, chispasPrende: CERILLO.cuenta().chispasPrende,
    cerillo: MQ.cerilloEstado().quemado, pr: PR?.fisica?.() || null }),
  // Maitl, controles (probar-maitl-intencion.mjs): su estado, sus avisos y dónde los toma el dedo
  maitl: () => MANDOS.maitl(), borrarAvisosMaitl: () => MANDOS.borrarAvisos(),
  controlEn: (x, y) => ({ gas: "llave", aire: "collarin", sonda: "alambre" })[bajoElDedo({ clientX: x, clientY: y })?.control] ?? null,
  pantallaControl(id) { return id === "alambre" ? aPantalla(nuezMundo()) : this.pantalla({ llave: "palanca", collarin: "collarin" }[id]); },
  ejeControl: (id) => aPantalla(partes[id === "llave" ? "mechero_llave_palanca" : "mechero_collarin"].getWorldPosition(new THREE.Vector3())),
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
  practica: (id) => elegirPractica(id), pr: () => PR, nuez: () => aPantalla(nuezMundo()), sondaPantalla: () => aPantalla(brilloAlambre.getWorldPosition(new THREE.Vector3())), alambreSobreFlama: (x, y) => alambreSobreFlama({ clientX: x, clientY: y }),
  // a cuántos metros queda la piel de la mano del punto p (pruebas de las posturas por objeto)
  manoA: (p) => { const q = new THREE.Vector3(...p); return +Math.min(...MANO.puntos(2).map((v) => v.distanceTo(q))).toFixed(4); },
  manoHuesos: () => MANO.huesos(), postura: (q) => { const o = PR.postura(q); return { eje: o.eje.toArray(), desde: o.desde.toArray(), dorso: o.dorso.toArray() }; },
  cerillo3d: () => ({ cola: partes.mechero_cerillo.localToWorld(new THREE.Vector3(-0.0225, 0, 0)).toArray(), cabeza: MQ.cabezaMundo().toArray(), agarre: partes.mechero_cerillo.localToWorld(new THREE.Vector3(-0.015, 0, 0)).toArray() }),
  enCalor: (p) => enCalor(new THREE.Vector3(...p)), calorMano: () => Math.round(calorMano), cuadrosRojos: () => cuadrosRojos, aireEn: (p) => Math.round(aireEn(new THREE.Vector3(...p))), agarreMundo: () => MANO.puntoAgarre()?.toArray(), boca: () => MQ.puntoBoca().toArray(),
  pxPorMm, bajo: (x, y) => bajoElDedo({ clientX: x, clientY: y }), vista: () => vistaNormal,
  entrada: () => ENTRADA.activa, misterio, luz: () => LUZ, abrirMas,
  listo: () => !!GUIAME, cambio, sonido: sonidoActivo, mq: () => MQ, tla: () => TLA, temblorActivo: () => TEMBLOR.activo,
  cam: () => camara.position.toArray().map((v) => +v.toFixed(5)), viajando: () => !!viaje, camaraKit: () => CAM, gesto: () => gesto && { ...gesto, mech: !!gesto.mech }, mano: () => MANO.estado(), manoIzq: () => MANO_IZQ.estado(), chispas: () => CERILLO.cuenta().chispas, cerilloFuera: () => +MQ.cabezaMundo().distanceTo(partes.mechero_caja_cerillos.getWorldPosition(new THREE.Vector3())).toFixed(4), cajaYBase: () => { const c = new THREE.Box3().setFromObject(partes.mechero_caja_cerillos), b = new THREE.Box3().setFromObject(partes.mechero_base), cc = c.getCenter(new THREE.Vector3()), bc = b.getCenter(new THREE.Vector3()); return { sep: +(Math.hypot(cc.x - bc.x, cc.z - bc.z) - (b.max.x - b.min.x) / 2 - Math.hypot(c.max.x - c.min.x, c.max.z - c.min.z) / 2).toFixed(4), y: +c.min.y.toFixed(4), toca: c.intersectsBox(b) }; }, cer: () => ({ fase: CER.fase, s: +CER.s.toFixed(4), k: +CER.k.toFixed(3), sobre: Math.round(CER.sobre) }),
  agarrePantalla: (izq) => { const p = (izq ? MANO_IZQ : MANO).puntoAgarre(); return p && aPantalla(p); }, estiloManos: (e) => { MANO.ponerEstilo(e); MANO_IZQ.ponerEstilo(e); cambio(); return MANO.estilo; },
  mechero: () => ({ alto: MQ.puntoBoca().y - new THREE.Box3().setFromObject(partes.mechero_base).min.y }),   /* de la mesa a la boca del tubo */
  demoMano: (c) => MANO.demo(DEMOS[c]()), doblez: () => ({ fuerza: DOBLA.fuerza, grietaY: grieta.getWorldPosition(new THREE.Vector3()).y }), raspa: () => ({ hecho: RASPA.hecho, vMax: RASPA.vMax, vLija: RASPA.vLija, dLija: RASPA.dLija, activo: RASPA.activo }), cortadas: () => CAM.cortadas({ evitar: evitar() }),
};
if (CAPTURA && CAPTURA !== "frio") iniciar();
