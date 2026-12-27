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
import { alternarSonido, sonidoActivo, vibrar } from "../kit/sonido.js";
import { crearSonido } from "../kit/caquiztli.js";
import { leer as ajuste, reflejarEnPagina } from "../kit/ajustes.js";
import { ambienteDeLugar } from "../kit/ollin/lugares.js";
import { ambienteDeAltitud } from "../kit/ollin/ambiente.js";
// 17 dic · Caquiztli: la pieza dice qué pasó y el motor elige el sonido (kit/sonidos/eventos.js); el mechero suena con «mechero/…»
const S = crearSonido({ pieza: "termometro" });
reflejarEnPagina();
import { cargarDatos } from "../kit/datos.js";
import { compilar } from "../kit/condicion.js";
import { crearResaltado, llenarFicha } from "../kit/resaltado.js";
import { crearGuiame, crearTlamatini } from "../kit/guiame.js";
import { crearCuaderno } from "../kit/cuaderno.js";
import { crearPrueba } from "../kit/prueba.js";
import { crearSesion, filasResumen, llenarResumen } from "../kit/evidencia.js";
import { dibujarLectura } from "./lectura.js";
import { instalarAvisos, reportar } from "../kit/aviso-error.js";
import { contexto2d, vigilarNegro, vigilarVista3d } from "../kit/lienzo-seguro.js";
import { crearCalidad, limitarTexturas, contornosChicos } from "../kit/calidad.js";
import { crearTlahcuilo } from "../kit/tlahcuilo.js";
import { conTintaLimpia } from "../separacion/tinta-deluxe.js";
import NIVELES from "./niveles.json" with { type: "json" };
import { crearQuemador, INICIAL as MECHERO0, texturaSuave } from "../mechero/quemador.js";
import { conGas } from "../mechero/valores.js";
import { crearMandos } from "../mechero/mandos.js";
import { leerTacto } from "../kit/tacto.js";
import { crearControles, limitarVibracion, VIBRA } from "../kit/maitl-controles.js";
import datosTacto from "./tacto.json" with { type: "json" };
import { hojaCurva, hojaLectura } from "./hoja.js";
import { crearAgua } from "./agua.js";
// estándar §14: contorno por pieza (cuerpo 1.1 mm, piezas 0.8 mm, las de menos de 2 cm 0.6 mm)
const _caja = new THREE.Box3(), _tam = new THREE.Vector3();
function grosorDe(o, propios) {
  for (let p = o; p; p = p.parent) if (p.name && propios[p.name]) return propios[p.name];
  _caja.setFromObject(o); _caja.getSize(_tam);
  return Math.max(_tam.x, _tam.y, _tam.z) < 0.02 ? 0.0006 : 0.0008;
}
instalarAvisos("termómetro");

const $ = (id) => document.getElementById(id);
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
const suave = (k) => k * k * (3 - 2 * k);
const CAPTURA = new URLSearchParams(location.search).get("captura");
const mesaPrevia = fetch(NIVELES.niveles.ligera.archivo).then((r) => { if (!r.ok) throw new Error("los modelos de la mesa"); return r.arrayBuffer(); });
const datosPrevios = cargarDatos("termometro.json");

// ---------------------------------------------------------------- medidas (termometro.json → movimientos y fisica)
const MM = 0.001;
const ALTO_MAX = 105;             // mm: la punta del bulbo sobre el fondo del vaso, con la pinza hasta arriba (fuera del agua)
const AGARRE = 0.282;             // m desde la punta: la pinza lo toma arriba de la escala (que llega a 0.275)
const ANILLO_Y = 0.211;           // m: el anillo se baja para que la flama azul toque la tela
const leyendo = () => !!GUIAME?.G.activa && !!pasosGuia[GUIAME.G.paso]?.tlamatini;   // la predicción o su comparación: con el tiempo acelerado, el vaso se secaba mientras el alumno lee
const MEDIA_VIDA = 3;             // s: la columna recorre la mitad de lo que le falta cada 3 s (ilustrativo)
const DEDO_C = 34, CORTADA_C = 4;
const AGUA_LLAVE = 20;
const ESTUCHE = new THREE.Vector3(0.13, 0, 0.13), ORILLA_Z = 0.24;

// a cuántos grados hierve lo da Ollin con el lugar de Ajustes (la altitud escrita a mano manda; sin elegir, el de por omisión): igual que el mechero
function aqui() {
  const mano = ajuste("altitud"); let l;
  try { l = ambienteDeLugar(ajuste("ciudad") || undefined); } catch { l = ambienteDeLugar(); }      // un id que ya no está en la tabla
  return { altitud_m: mano ?? l.altitud_m, hierve: +(mano === null ? l : ambienteDeAltitud(mano)).ebullicion_C.toFixed(1), nombre: mano !== null ? "Tu lugar" : l.estado === "Ciudad de México" ? "" : l.nombre };
}
const E = {
  alto: ALTO_MAX, sujeto: "pinza", volumen_del_vaso: 200, temperatura_del_agua: 23, hielo: 0, ...MECHERO0, hollin: false, vaso_estrellado: false,
  real: 23, temperatura_del_bulbo: 23, ojos: 80, columna_cortada: false, revisado: false, avisado: false, dedo_en_bulbo: false,
  respondio: false, anotando: false, respuesta: "nada", respuestas_dadas: 0, lecturas_bien: 0, lecturas_anotadas: 0,
  lecturas_en_ebullicion: 0, toco_el_vaso: false, en_la_orilla: false, enfriado_al_aire: true, guardado: false,
  errores_de_paralaje: 0, errores_de_cuidado: 0, minuto: 0, estable: true, estrellado: false, anotaciones: [], minAnotado: -1,
  ambiente: 23, ebullicion: aqui().hierve, ojosMeta: null,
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
    estable: E.estable, respondio: E.respondio, anotando: E.anotando, respuesta: E.respuesta, sujeto: E.sujeto, ojos: E.ojos, de_cerca: E.modo === "ocular",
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
// calienta con flama azul (1), que sopla (0.5) o amarilla (0.35, y deja hollín); nada con el vaso estrellado (ilustrativo)
const hayFlama = () => ["azul", "sopla", "luminosa"].includes(E.tipo_de_flama);
const calentando = () => hayFlama() && E.volumen_del_vaso > 0 && !E.vaso_estrellado;
const hirviendo = () => calentando() && E.temperatura_del_agua >= E.ebullicion - 0.05;

// ---------------------------------------------------------------- escena
// calidad automática (kit/calidad.js, estándar §16): en un cel débil baja la resolución del lienzo 3D y de la lectura de cerca,
// el suavizado, las texturas y el contorno de las piezas chicas; controles, física, sonidos, Guíame y errores son iguales en las tres
/** @type {any} Tlahcuilo: el dueño de cómo se ve la mesa y toda la escena */
let TLA = null;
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
const vPunta = new THREE.Vector3();
function puntaColumna() {                         // la punta de la columna, en el mundo
  const t = partes.termometro;
  t.updateMatrixWorld(true);
  return vPunta.set(0, 0.085 + (limitar(lectura(), -10, 110) + 10) * 0.0015833, 0.0013).applyMatrix4(t.matrixWorld);
}
function poseVista(n) {
  const fija = (t, d, tam, cel) => { const tt = new THREE.Vector3(...t); return { p: tt.clone().addScaledVector(new THREE.Vector3(...d).normalize(), distPara(camara.aspect < 1 && cel || tam)), t: tt }; };
  if (n === "completa") return fija([0.03, 0.31, 0.03], [0.42, 0.32, 1], 0.33, 0.37);
  if (n === "mechero") return fija([0.12, 0.12, -0.08], [0.5, 0.42, 1], 0.19);   // el mechero, la manguera y la llave del gas (10 dic: la llave quedaba fuera)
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
  if (n.startsWith("mechero_caja_cerillos") || n.startsWith("mechero_cerillo")) return "cerillo";
  if (n.startsWith("mechero_llave")) return "gas";
  if (n.startsWith("mechero_collarin")) return "aire";
  if (n.startsWith("mechero_flama")) return null;
  if (n.startsWith("mechero")) return "mechero";
  return null;
}
// contorno de la guía por control (lo que se resalta en el 3D)
const REALCE = { conocer: ["termometro"], mirar: ["termometro"], leer: ["termometro"], anotar: ["termometro"], sujetar: ["termometro"], bajar: ["termometro", "soporte_pinza"], guardar: ["termometro", "estuche"], servir: ["vaso_cuerpo"], cerillo: ["mechero_caja_cerillos", "mechero_cerillo"], gas: ["mechero_llave_palanca"], aire: ["mechero_collarin"] };
let FICHAS = [], fichaActual = null;
let raizT = null, liquido = null, liquidoTope = 0.09, pisoVaso = 0, telaY = 0, baseY = 0;
const burbujas = [], vapor = [], hielos = [];
let MQ = null, menisco = null, superficie = null, hollinMalla = null, grietas = null, radioAgua = 0.03, tHollin = 0, tVacio = 0;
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

// Tlahcuilo: los nodos existen desde el principio y la página trabaja con ellos; las mallas y los materiales los cuelga él, nivel por nivel.
// Aquí solo va lo que depende de las mallas de cada nivel
const SUELTO = /_(liquido|arena|sal)$/, propios = /** @type {any[]} */ ([]);
const delNivel = (o) => { for (; o; o = o.parent) if (o.userData.cvNivel) return o.userData.cvNivel; return null; };
for (const c of Object.keys(REALCE)) realces[c] = { material: materialRealce(), mallas: [] };
function copiaMaterial(o, uniforms) { const m0 = o.material, m = m0.clone(); m.uniforms = { ...m0.uniforms, ...uniforms }; m.userData = { ...m0.userData }; o.material = m; }      // lo que comparte con los demás (sol, atenuar) se sigue compartiendo
// el vaso de precipitados, transparente hasta el borde (docs/fidelidad.md: arriba del agua se veía blanco lechoso). El kit da 0.32 a todo vidrio
// y el material es uno por nombre: con las dos paredes encimadas daba ~0.5 de blanco. El vaso lleva el suyo, más claro
const OPACIDAD_VASO = 0.14, GRUESOS = { soporte_base: 0.0011, soporte_varilla: 0.0011, mechero_base: 0.0011 };
function crearPintor(cargador) {
  const T = crearTlahcuilo({
    manifiesto: NIVELES, renderer: conTintaLimpia(renderer), escena, camara, calidad: CAL, previo: { ligera: mesaPrevia }, pedirCuadro: cambio,
    leer: (datos) => new Promise((ok, mal) => cargador.parse(datos, "", (g) => { limitarTexturas(g.scene, CAL.p.texturas); ok(g.scene); }, mal)),
    ocupado: () => !!gesto || !!viaje,
    grosor: (o, n) => (SUELTO.test(n) ? 0 : grosorDe(o, GRUESOS)),
    cuerpoDe: (o) => { for (; o; o = o.parent) if (partes[o.name] === o) return o; return null; },
    calca: (o) => /_tela_alambre$/.test(o.material.name),                          // en deluxe, sin tinta: el tejido quedaba en una mancha
    sinJuntar: (o) => !delNivel(o) || SUELTO.test(nombreDe(o) || ""),
    alVestir(V) {
      Object.assign(V.datos, { tocables: [], realces: {} });
      for (const o of V.mallas) {
        const n = nombreDe(o) || "", tipo = tipoDe(o);
        if (tipo === "flama" || SUELTO.test(n)) {
          o.raycast = () => {};
          if (n === "vaso_liquido" && o.material.uniforms?.uOpacidad) { copiaMaterial(o, { uOpacidad: { value: 0.5 } }); o.material.transparent = true; o.material.depthWrite = false; o.renderOrder = 1; }      // el agua translúcida la pone la página
          continue;
        }
        if (n === "vaso_cuerpo" && tipo === "vidrio" && o.material.uniforms?.uOpacidad) copiaMaterial(o, { uOpacidad: { value: OPACIDAD_VASO } });
        if (n === "termometro_cuerpo" && tipo === "vidrio") {                      // el tubo se pinta encima, no tiñe lo de atrás: sobre la página no se veía y la columna parecía colgar sola
          o.children.find((h) => h.material === o.material.userData.brillo)?.removeFromParent();
          o.material = materialNPR({ name: "termometro_tubo", userData: { cv_tipo: "vidrio", cv_hex: "8FB3C2" } });
        }
        if (V.nivel === "ligera" && tipo === "vidrio") for (const h of [...o.children]) if (h.userData.cvContorno) h.removeFromParent();      // a menos puntos, la silueta del vidrio salía en rayitas
        V.datos.tocables.push(o);
        for (const [c, ns] of Object.entries(REALCE)) {
          const de = tipo === "vidrio" ? null : ns.find((x) => { let p = o; while (p) { if (p.name === x) return true; p = p.parent; } return false; });
          if (!de) continue;
          const r = contorno(o, 0.0017, realces[c].material); r.visible = false; r.renderOrder = 2; r.userData.nodo = de; (V.datos.realces[c] ||= []).push(r);
        }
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
  const d = TLA.vestidos[TLA.nivel].datos, deRealce = new Set(Object.values(realces).map((r) => r.material)); tocables.length = 0; tocables.push(...d.tocables, ...propios);
  for (const [c, r] of Object.entries(realces)) { for (const m of r.mallas) m.visible = false; r.mallas = d.realces[c] || []; }
  const sel = RES?.actual()?.nombre; if (sel) { RES.quitar(); RES.seleccionar(sel); }
  // en deluxe la tinta se dibuja en pantalla para toda la escena: lo que hace la página (estuche, mano, hielo) guarda su contorno
  const conCasco = TLA.nivel !== "deluxe"; escena.traverse((o) => { if (o.userData.cvContorno && !delNivel(o) && !deRealce.has(o.material)) o.visible = conCasco; });
  if (conCasco) contornosChicos(escena, CAL.p.contornoMin);
  cambio();
}

function prepararModelos() {
  const gS = partes.soporte, gV = partes.vaso, gM = partes.mechero;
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
  // la caja de cerillos y su cerillo, en la mesa, al frente a la derecha de la base del soporte (entre la base y el estuche)
  for (const n of ["mechero_caja_cerillos", "mechero_cerillo"]) if (partes[n]) { partes[n].position.y = BASE[n].p.y - baseY; partes[n].position.x += 0.02; }
  liquido = partes.vaso_liquido;
  gV.updateMatrixWorld(true);
  liquidoTope = new THREE.Box3().setFromObject(liquido).max.y - telaY;
  for (const n of ["vaso_arena", "vaso_sal"]) partes[n].visible = false;
  for (const n of ["mechero_flama_azul", "mechero_flama_cono", "mechero_flama_amarilla"]) partes[n].visible = false;
  raizT = partes.termometro;
  // la mesa y el estuche del termómetro
  const mesa = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.002, 0.52), materialNPR({ name: "mesa_t", userData: { cv_tipo: "toon", cv_hex: "C9CFD8" } }));
  mesa.position.set(0.03, -0.0011, -0.02);
  escena.add(mesa);
  estuche = new THREE.Group(); estuche.name = "estuche";
  const matE = materialNPR({ name: "estuche_t", userData: { cv_tipo: "toon", cv_hex: "2F4A6B" } }), matF = materialNPR({ name: "estuche_fondo", userData: { cv_tipo: "toon", cv_hex: "D9D2C3" } });
  for (const [w, h, d, x, y, z, m] of [[0.33, 0.004, 0.034, 0, 0.002, 0, matE], [0.322, 0.001, 0.026, 0, 0.0045, 0, matF], [0.33, 0.014, 0.004, 0, 0.007, 0.015, matE], [0.33, 0.014, 0.004, 0, 0.007, -0.015, matE], [0.004, 0.014, 0.034, 0.163, 0.007, 0, matE], [0.004, 0.014, 0.034, -0.163, 0.007, 0, matE]]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); if (m === matE) contorno(b, 0.0006); estuche.add(b); propios.push(b);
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
  // el collarín mide 2 cm: zona generosa alrededor; el cerillo, una bolita en su cabeza (se mueve con él)
  const zc = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.03, 12), invisible); zc.position.y = 0.01; zc.userData.nombre = "mechero_collarin"; partes.mechero_collarin.add(zc); zonas.push(zc);
  const zf = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 8), invisible); zf.position.x = 0.018; zf.userData.nombre = "mechero_cerillo"; partes.mechero_cerillo.add(zf); zonas.push(zf);
  prepararAgua();
  const matH = materialNPR({ name: "hielo_t", userData: { cv_tipo: "toon", cv_hex: "F4FBFF" } });      // blanco y no de vidrio: dentro del agua no se veía
  for (let i = 0; i < 26; i++) { const h = new THREE.Mesh(new THREE.BoxGeometry(0.0115, 0.0105, 0.0115), matH), a = i * 2.39996, r = 0.0235 * Math.sqrt((i % 13 + 0.5) / 13); h.rotation.set(0.5 * i, 0.7 * i, 0.3 * i); h.userData = { x: Math.cos(a) * r, z: Math.sin(a) * r, y: i < 13 ? -0.003 : -0.0125 }; h.visible = false; contorno(h, 0.0003); escena.add(h); hielos.push(h); }
  // el mechero como el de verdad (../mechero/quemador.js): llave, collarín, cerillo, flamas y sus errores
  const cajaT = cajaPropia(partes.soporte_tela), obstaculo = { y: cajaT.min.y, tela: cajaT.max.y };   // la flama topa con la tela del anillo
  MQ = crearQuemador({ partes, escena, camara, lienzo: renderer.domElement, contenedor: $("escena"), aviso, cambio, activo: () => E.modo === "normal", obstaculo: () => obstaculo,
    mesa: (OL) => (AGUA = crearAgua(OL, { get altitud_m() { return aqui().altitud_m; }, aire_C: E.ambiente, boca: () => MQ?.puntoBoca().toArray() })) });
  AGUA.poner([0, telaY, 0]);
  prepararMandos();
}

// el agua: burbujas en tres etapas, vapor, menisco y superficie; el hollín y las grietas del vaso
function prepararAgua() {
  const tamL = new THREE.Box3().setFromObject(liquido).getSize(new THREE.Vector3());
  radioAgua = Math.min(tamL.x, tamL.z) / 2;
  const cajaV = cajaPropia(partes.vaso_cuerpo), tamV = cajaV.getSize(new THREE.Vector3()), rV = Math.max(tamV.x, tamV.z) / 2;
  // burbujas: una esfera para todas, cada una a su escala. Las 14 primeras se pegan a la pared (aire disuelto)
  const geoB = new THREE.SphereGeometry(1, 8, 6), matB = new THREE.MeshBasicMaterial({ color: "#f4fbff", transparent: true, opacity: 0.7, depthWrite: false });
  for (let i = 0; i < 40; i++) {
    const pared = i < 14, a = pared ? i * 0.45 : i * 2.39996, r = pared ? radioAgua * 0.96 : radioAgua * 0.8 * Math.sqrt((i * 0.618) % 1);
    const b = new THREE.Mesh(geoB, matB);
    b.userData = { x: Math.cos(a) * r, z: Math.sin(a) * r, f: (i * 0.37) % 1, k: 0.6 + ((i * 0.29) % 1) * 0.8, h: (i * 0.53) % 1, pared };
    b.raycast = () => {}; b.visible = false; b.renderOrder = 2; escena.add(b); burbujas.push(b);
  }
  const tex = texturaSuave("255,255,255");
  for (let i = 0; i < 12; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0, depthWrite: false }));
    s.userData = { f: i / 12, x: Math.cos(i * 2.4) * radioAgua * 0.5, z: Math.sin(i * 2.4) * radioAgua * 0.5 };
    s.visible = false; s.raycast = () => {}; escena.add(s); vapor.push(s);
  }
  // menisco: el agua sube un poco por el vidrio (orilla curva y más clara); la superficie, apenas visible
  const R = radioAgua;
  menisco = new THREE.Mesh(new THREE.LatheGeometry([new THREE.Vector2(R - 0.0032, 0), new THREE.Vector2(R - 0.0016, 0.0003), new THREE.Vector2(R - 0.0006, 0.0011), new THREE.Vector2(R - 0.0001, 0.0024)], 48),
    new THREE.MeshBasicMaterial({ color: "#cfe6f7", transparent: true, opacity: 0.75, side: THREE.DoubleSide, depthWrite: false }));
  superficie = new THREE.Mesh(new THREE.CircleGeometry(R - 0.003, 40), new THREE.MeshBasicMaterial({ color: "#d9ecf8", transparent: true, opacity: 0.28, depthWrite: false }));
  superficie.rotation.x = -Math.PI / 2;
  for (const m of [menisco, superficie]) { m.raycast = () => {}; m.renderOrder = 2; m.visible = false; escena.add(m); }
  // hollín: banda negra en el fondo del vaso, por fuera · grietas: líneas oscuras en el vidrio, al frente
  hollinMalla = new THREE.Mesh(new THREE.CylinderGeometry(rV + 0.0004, rV + 0.0004, 0.014, 40, 1, true), new THREE.MeshBasicMaterial({ color: "#1d1b1a", transparent: true, opacity: 0, depthWrite: false }));
  hollinMalla.position.set(0, cajaV.min.y + 0.007, 0); hollinMalla.raycast = () => {}; hollinMalla.visible = false; escena.add(hollinMalla);
  const pts = [], rg = rV + 0.0006;
  for (let k = 0; k < 5; k++) {
    let a = -0.9 + k * 0.32, y = cajaV.min.y + 0.004;
    for (let j = 0; j < 6; j++) {
      const a2 = a + Math.sin(k * 7 + j * 3) * 0.08, y2 = y + 0.006 + ((k + j) % 3) * 0.003;
      pts.push(new THREE.Vector3(Math.sin(a) * rg, y, Math.cos(a) * rg), new THREE.Vector3(Math.sin(a2) * rg, y2, Math.cos(a2) * rg));
      a = a2; y = y2;
    }
  }
  grietas = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: "#3a3f46" }));
  grietas.visible = false; grietas.raycast = () => {}; escena.add(grietas);
}
function actualizarAgua(t, sup) {
  const hay = E.volumen_del_vaso > 0 && !E.vaso_estrellado, T = E.temperatura_del_agua, eb = E.ebullicion;
  const alto = Math.max(0.004, sup - pisoVaso), hierve = hay && hirviendo();
  const kAire = hay ? limitar((T - 40) / 30, 0, 1) : 0;                              // aire disuelto: burbujitas en la pared (40–70 °C)
  const kColapso = hay && calentando() ? limitar((T - 72) / (eb - 72), 0, 1) : 0;    // vapor que se deshace al subir (72 °C → hervir)
  burbujas.forEach((b, i) => {
    const u = b.userData;
    if (u.pared) {
      b.visible = i < Math.round(14 * kAire * (hierve ? 0.3 : 1));
      if (b.visible) { b.scale.setScalar(0.0006 * u.k); b.position.set(u.x, pisoVaso + 0.002 + u.h * (alto - 0.004), u.z); }
      return;
    }
    let s = 0, f = 0;
    if (hierve) { f = (u.f + t / (700 * u.k)) % 1; s = (0.0012 + 0.0016 * u.k) * (0.6 + 0.6 * f); }      // al hervir: grandes, hasta arriba
    else if (kColapso > 0 && i - 14 < Math.round(26 * kColapso)) {                                      // antes: chicas y se deshacen
      f = (u.f + t / (1100 * u.k)) % 1; const vida = 0.25 + 0.5 * kColapso;
      s = f < vida ? (0.0009 + 0.0007 * u.k) * (1 - f / vida) : 0;
    }
    b.visible = s > 0.0001;
    if (b.visible) { b.scale.setScalar(s); b.position.set(u.x + Math.sin(t / 180 + i) * 0.0006, pisoVaso + 0.002 + (alto - 0.003) * f, u.z); }
  });
  // vapor: tenue desde 85 °C, mucho al hervir
  const kVapor = hay ? (hierve ? 1 : limitar((T - 85) / (eb - 85), 0, 1) * 0.35) : 0;
  vapor.forEach((s) => {
    s.visible = kVapor > 0.01;
    if (!s.visible) return;
    const f = (s.userData.f + t / 3200) % 1, tam = 0.012 + 0.05 * f;
    s.position.set(s.userData.x + Math.sin(t / 900 + s.userData.f * 9) * 0.006 * f, sup + 0.004 + 0.09 * f, s.userData.z);
    s.scale.set(tam, tam * 1.3, 1);
    s.material.opacity = 0.42 * kVapor * Math.sin(Math.PI * f) * (1 - 0.3 * f);
  });
  // menisco y superficie (tiembla al hervir)
  for (const m of [menisco, superficie]) { m.visible = hay; m.position.set(0, sup + (m === superficie ? 0.0001 : -0.0002), 0); }
  if (hierve) { superficie.scale.set(1 + 0.02 * Math.sin(t / 60), 1 + 0.02 * Math.cos(t / 47), 1); superficie.position.y += 0.0006 * Math.sin(t / 37); }
  else superficie.scale.set(1, 1, 1);
  hollinMalla.visible = tHollin > 0.02; hollinMalla.material.opacity = Math.min(0.85, tHollin);
  grietas.visible = E.vaso_estrellado;
}
// lo que la flama le hace al vaso: hollín con la amarilla; el vaso vacío se estrella (4 s de flama)
function pasoVaso(h) {
  if (E.tipo_de_flama === "luminosa" && E.volumen_del_vaso > 0 && !E.vaso_estrellado) { tHollin = Math.min(1, tHollin + h / 8); if (tHollin > 0.25) E.hollin = true; }
  if (hayFlama() && E.volumen_del_vaso <= 0 && !E.vaso_estrellado) {
    tVacio += h;
    if (tVacio > 4) { E.vaso_estrellado = true; tVacio = 0; S.suena("vaso.estrella"); vibrar(40); aviso("¡Crac! El vaso vacío se estrelló con la flama. Apaga el mechero y pon otro vaso en «Vaso»: el agua va antes de encender."); }
  } else tVacio = 0;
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
    if (k >= 1) { traslado = null; S.suena("termometro.asienta"); }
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
  // el mechero (palanca, collarín, flamas, cerillo, gas) y el agua (burbujas, vapor, menisco)
  MQ.dibujar(t); GIROS.pintar(partes);
  actualizarAgua(t, sup);
  hielos.forEach((h, i) => { h.visible = E.hielo > 0.2; h.scale.setScalar(Math.cbrt(Math.min(1, E.hielo / HIELO_G))); h.position.set(h.userData.x, sup + h.userData.y * h.scale.y + 0.0006 * Math.sin(t / 700 + i), h.userData.z); });      // todos se hacen chicos a la vez, según lo que queda
}

// ---------------------------------------------------------------- física: el agua se calienta y la columna la sigue
// el agua es de Ollin (agua.js): aquí solo se lee. Lo que marca la columna y cuánto tarda, todavía de la página
let tBulbo = 23, historia = [], AGUA = null, tMovio = -1e9;
const HIELO_G = 100;
function leerAgua() {
  const v = AGUA.ver(), antes = E.volumen_del_vaso;
  E.volumen_del_vaso = v.nivel_mL < 0.5 ? 0 : v.nivel_mL; E.hielo = v.hielo_g;
  E.temperatura_del_agua = E.volumen_del_vaso <= 0 ? E.ambiente : v.hierve ? E.ebullicion : Math.min(v.temperatura_liquido_C, E.ebullicion);      // hirviendo es el mismo número, redondeado a décimas
  if (calentando() && antes > 60 && E.volumen_del_vaso <= 60) aviso("Queda poca agua: se está yendo en vapor. Apaga el mechero o sirve más antes de que el vaso se quede seco.");
}
/** un vaso limpio con esto dentro */
function ponerAgua(mL, C, hielo_g = 0) { AGUA.llenar({ agua_g: Math.max(0, mL - hielo_g), hielo_g, temperatura_C: C }); E.volumen_del_vaso = 0; leerAgua(); }
function objetivoBulbo() {
  const aire = E.ambiente;
  if (E.dedo_en_bulbo) return DEDO_C;
  if (E.sujeto !== "pinza" || E.volumen_del_vaso <= 0) return aire;
  const inm = inmersion(), frac = limitar(inm / 14, 0, 1), T = E.temperatura_del_agua;
  let agua = T - (inm < 76 ? 2 * ((76 - inm) / 76) * (T - aire) / (100 - aire) : 0);
  if (tocaFondo() && calentando()) agua = T + 6;   // mide el vidrio caliente
  return aire + (agua - aire) * frac;
}
// lo último que se dibujó. El agua quieta cambia milésimas de grado para siempre (se evapora) y Ollin avanza 20 veces por segundo: sin esto
// la mesa se redibujaba 20 veces por segundo sin que nada se viera distinto (lo midió D, 25 dic). En la mesa se dibuja al cambiar la décima, que es lo que dice el letrero; de cerca,
// cada 0.01 °C, que no llega a un píxel de la columna (con 0.01 en la mesa, el agua quieta pedía un cuadro cada 14 s: lo midió A)
const visto = { real: NaN, agua: NaN, estable: false }, fino = (/** @type {number} */ v) => Math.round(v * (E.modo === "ocular" ? 100 : 10));
function fisica(dt, t) {
  const pausa = !$("respuesta").hidden;
  if (pausa) return false;
  const h = dt / 1000;
  pasoVaso(h);
  AGUA.aprisa(calentando() && !leyendo());          // el tiempo solo se acelera con la flama
  AGUA.revolver(inmersion() > 0 && t - tMovio < 700 ? 1 : 0);
  if (calentando()) E.minuto += MQ.dtMundo() / 60;
  leerAgua();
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
  const real = fino(E.real), agua = fino(E.temperatura_del_agua), cambia = real !== visto.real || agua !== visto.agua || E.estable !== visto.estable;
  if (cambia) Object.assign(visto, { real, agua, estable: E.estable });
  return cambia || calentando() || E.dedo_en_bulbo
    || (E.volumen_del_vaso > 0 && E.temperatura_del_agua > 85) || hayFlama();   // el vapor y la flama se mueven
}
function esperarMinuto() {
  if (E.volumen_del_vaso <= 0) { aviso("El vaso está vacío: sirve agua primero."); return; }
  if (!calentando() && E.minuto === 0) { aviso("Enciende el mechero: la tabla cuenta desde que se enciende."); return; }
  const m0 = Math.floor(E.minuto);
  AGUA.saltar((m0 + 1 - E.minuto) * 60); leerAgua(); E.minuto = m0 + 1;
  tocoAlgo(); S.suena("minuto.marca");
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
const YA_AVISADOS = ["gas_antes", "fuga", "cerillo_consumido", "calada", "sopla", "tocar_caliente", "vaso_vacio"];   // su aviso lo da el mechero (quemador.js) o pasoVaso
TEXTO_ERROR.calentar_con_amarilla = () => "La flama amarilla deja hollín negro en el vaso y casi no calienta: gira el collarín hasta que la flama sea azul.";
function revisarErrores(s, alResponder = false) {
  for (const e of ERRORES) {
    const pasa = (alResponder || !BLOQUEAN.includes(e.id)) && !!e.f(s);   // los de lectura, solo al responder
    if (pasa && !e.activo) {
      if (e.cuenta) { sesion.error(e.id); E.errores_de_cuidado++; }
      if (!BLOQUEAN.includes(e.id) && !YA_AVISADOS.includes(e.id)) { aviso(TEXTO_ERROR[e.id]?.(s) || e.consecuencia); vibrar(30); }
      if (e.id === "toca_el_fondo") S.suena("termometro.fondo");
      if (e.id === "choque_termico") { E.estrellado = true; S.suena("termometro.estrella"); }
      if (e.id === "paralaje") { E.errores_de_paralaje++; E.ojosMeta = 0; S.suena("lectura.paralaje"); }
      cambio();
    }
    e.activo = pasa;
  }
}

// ---------------------------------------------------------------- reglas (lo que la mano cambia)
function tocoAlgo() { E.respondio = false; E.anotando = false; cambio(); }
// Maitl (kit/maitl-controles.js, tacto.json): la altura en la pinza y los ojos. El dedo, los botones y el teclado mueven el mismo control; los
// topes y su vibración los pone Maitl. Lo demás (un reto, el Guíame, los ojos que bajan solos) cambia E: antes de mover, el control lo toma de ahí.
const vibraMano = limitarVibracion(vibrar);
let alDia = false;
const CT = crearControles(leerTacto(datosTacto).controles, {
  alCambiar(id, v) { if (!alDia) (id === "alto" ? ponerAlto : ponerOjos)(v); },
  alTope(id, lado) { if (id === "alto" && lado < 0) S.suena("pinza.abajo", { fuerza: 0.8 }); if (id === "alto") vibraMano(VIBRA.tope); },
});
function control(id) { if (Math.abs(E[id] - CT.valor(id)) > 0.06) { alDia = true; CT.poner(id, E[id], { motivo: "reinicio" }); alDia = false; } return CT; }      // E va redondeado a décimas
function ponerAlto(mm) {
  const v = +mm.toFixed(1), i0 = inmersion();
  if (v === E.alto) return;
  if (Math.floor(v / 5) !== Math.floor(E.alto / 5)) S.suena("pinza.diente", { fuerza: 0.3 });
  E.alto = v; tMovio = performance.now(); tocoAlgo();
  if (i0 <= 0 && inmersion() > 0) S.suena("termometro.sumerge", { fuerza: 0.4 });   // el bulbo entra al agua
}
function ponerOjos(mm) { E.ojosMeta = null; E.ojos = Math.round(mm * 10) / 10; tocoAlgo(); }
function moverAlto(mm) { if (E.sujeto === "pinza") control("alto").poner("alto", mm); }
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
function terminarRodar() { rodar = null; S.suena("termometro.estrella"); vibrar(40); cambio(); }
function servir(mL = 50, temp = AGUA_LLAVE) {
  if (E.vaso_estrellado) { aviso("Está estrellado: no lo uses. Pon otro vaso en «Vaso»."); return; }
  if (E.volumen_del_vaso >= 250) { aviso("Ya tiene 250 mL: con más se derrama al hervir."); return; }
  const v = Math.min(250, E.volumen_del_vaso + mL), dentro = v - E.volumen_del_vaso;
  AGUA.servir(dentro, temp); leerAgua(); S.suena("agua.sirve"); vibrar(8); tocoAlgo();
}
function llenar(tipo) {                            // la lista «Vaso»: vaciar, o 200 mL de la llave, tibia o con hielo
  if (hayFlama()) { aviso("Apaga el mechero antes de cambiar el agua."); return; }
  if (E.llave > 0) { aviso("Cierra la llave del gas antes de cambiar el vaso."); return; }
  E.vaso_estrellado = false; E.hollin = false; tHollin = 0;   // cambiar el agua es poner un vaso limpio
  curvaGuardada = false; E.anotaciones = []; E.minAnotado = -1; E.minuto = 0; E.lecturas_anotadas = 0; E.lecturas_en_ebullicion = 0;
  if (tipo === "vaciar") ponerAgua(0, E.ambiente); else ponerAgua(200, TEMPS[tipo], tipo === "hielo" ? HIELO_G : 0);
  S.suena("vaso.cambia"); tocoAlgo();
}
// «Controles alternativos» (y pruebas): encender completo (cerillo, gas y aire → azul) o apagar; con la mano se hace en el 3D
function mechero(v = !E.encendido) { MQ.mechero(v); sincronizarMechero(); tocoAlgo(); }
function moverOjos(d) { E.ojosMeta = null; control("ojos").poner("ojos", E.ojos + d); }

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
  else { aviso(`¡Bien! Marca ${v.toFixed(1)} °C.`); leyoBien(s, v); }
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
let guiaActual = null, tListo = 0, tCerrar = 0, pasosGuia = [];
const GUIA_HTML = {
  normal: { conocer: "#b-conocer", mirar: "#b-ocular", leer: "#b-responder", anotar: "#b-ocular", esperar: "#b-ocular" },
  ocular: { mirar: ".t-campo", leer: "#o-responder", anotar: "#o-anotar", esperar: "#o-esperar", bajar: "#o-volver" },   // 9 dic: con la mano (− / + en «Controles alternativos»)
};
function base() {                                  // estado de partida: variables del archivo + lo de la página
  const { nota, ...usar } = L.datos.arranque_usar || {};
  return { ...PAGINA0, ...L.inicial, ...usar, ebullicion: aqui().hierve, anotaciones: [], modo: E.modo, conocer: E.conocer };
}
function empezarDe(arr) {
  traslado = null; rodar = null;
  const { nota, inmersion_mm, temperaturas, ...a } = arr || {};
  Object.assign(E, base(), a);
  const mL = E.volumen_del_vaso, C = E.temperatura_del_agua;
  MQ?.reiniciar(E); sincronizarMechero(); if (AGUA) ponerAgua(mL, C, E.hielo);
  if (inmersion_mm !== undefined) E.alto = inmersion_mm > 0 ? +(aguaMm() - inmersion_mm).toFixed(1) : ALTO_MAX;
  E.real = E.temperatura_del_bulbo = tBulbo = objetivoBulbo(); historia = [];
  tHollin = E.hollin ? 0.5 : 0; tVacio = 0;
  for (const e of ERRORES) e.activo = false;
}
function sincronizarMechero() { if (MQ) for (const k of Object.keys(MECHERO0)) E[k] = MQ.Q[k]; }
// Tlamatini (misterio y predicciones) y Amatl (cuaderno): docs/amatl-tlamatini.md
let T = null, C = null, vioHervor = false, curvaGuardada = false;
// en las capturas de la prueba no se guarda solo: su aviso taparía los que ella revisa. «&cuaderno=1» lo prende
const GUARDA = !CAPTURA || new URLSearchParams(location.search).has("cuaderno");
const grados = (v) => `${v.toFixed(1)} °C`;
/** el alumno leyó bien: la primera vez queda como descubrimiento */
function leyoBien(s, v) { if (GUARDA && s.ojos_a_nivel) C.hallazgo("ojos_a_nivel", { imagen: hojaLectura(s.lectura), alt: `La columna marca ${grados(s.lectura)}, vista a la altura de su punta`, datos: [["Leíste", grados(v)], ["Marcaba", grados(s.lectura)]] }); }
/** hierve y la columna ya se detuvo: la foto del vaso. Va justo después de pintar, en el mismo cuadro */
function verHervor(s) {
  if (!GUARDA || vioHervor || !C || !(s.hirviendo && s.bulbo_dentro && s.estable)) return; vioHervor = true;
  const l = renderer.domElement, r = l.getBoundingClientRect(), k = l.width / r.width, p = aPantalla(new THREE.Vector3(0, telaY + 0.03, 0)), lado = Math.min(l.width, l.height, pxPorMm() * 230 * k), c = document.createElement("canvas"); c.width = c.height = 640;
  const x = limitar((p.x - r.left) * k - lado / 2, 0, l.width - lado), y = limitar((p.y - r.top) * k - lado * 0.6, 0, l.height - lado); contexto2d(c).drawImage(l, x, y, lado, lado, 0, 0, 640, 640);
  C.hallazgo("hervor", { imagen: c, alt: "El vaso hirviendo con el termómetro dentro", datos: [["Marcó", grados(s.lectura)], ["Minuto", String(Math.floor(E.minuto))]] });
}
/** al concluir: su curva, con lo que él anotó, y qué pasó al hervir */
function guardarCurva() {
  const p = E.anotaciones; if (!GUARDA || curvaGuardada || p.length < 5) return; curvaGuardada = true;
  const h = p.at(-1).t; C.hallazgo("no_sube_mas", { imagen: hojaCurva(p, h), alt: `Curva de ${p.length} lecturas: empieza en ${grados(p[0].t)} y se queda en ${grados(h)} al hervir`,
    datos: [["Empezó en", grados(p[0].t)], ["Al hervir", grados(h)], ["Lecturas", String(p.length)]] });
}
function prepararMotores() {
  C = crearCuaderno({ datos: L.datos, boton: $("resumen-cuaderno"), aviso: (t) => { if ($("aviso").hidden) aviso(t, 3000); } });   // no tapa un aviso de la práctica
  T = crearTlamatini(L.datos.tlamatini, { derivar: L.derivar, recordar: "termometro", cambio,
    alGuardar: (r) => C.guardar({ tipo: "medicion", titulo: r.pregunta, datos: [["Predijiste", r.predijiste], ["Pasó", r.paso ?? "no se alcanzó a ver"]] }) });
}
const misterio = () => T.misterio({ alInvestigar: () => abrirGuia(true) });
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
    hervir: [["Anotar", () => abrirRespuesta(true, "anotar")], ["Esperar 1 min", esperarMinuto]],
    concluir: (crudo.concluir.opciones || []).map((o, k) => [crudo.concluir.textos_opciones?.[k] || o, () => elegir(o)]),
    guardado: [["En su estuche", guardarEnEstuche], ["Acostado en la orilla", dejarEnOrilla]],
  };
  pasosGuia = conGas((L.datos.orden_guiame || L.pasos.map((p) => p.id)).map((id) => ({ ...todos[id], acciones: ACCIONES[id] || null })));
  // la pregunta de la altura habla del lugar elegido; cerca del nivel del mar no sale (ahí sí hierve cerca de 100)
  const altura = L.datos.tlamatini.predicciones.find((p) => p.id === "altura"), { nombre } = aqui();
  if (nombre) altura.pregunta = altura.pregunta.replace("La Ciudad de México está muy arriba", `${nombre} está arriba`);
  prepararMotores();
  pasosGuia = T.conPasos(pasosGuia);
  const predice = pasosGuia.find((p) => p.id === "predice_altura"), { hecho } = predice;
  predice.hecho = (s) => s.ebullicion >= 99 || hecho(s);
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
      if (RETO.temperaturas) { ponerAgua(200, RETO.temperaturas[0]); E.real = E.temperatura_del_bulbo = tBulbo = objetivoBulbo(); historia = []; }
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
  // al terminar el reto «columna» el termómetro vuelve a estar entero (se quedaba cortado: +4 °C en todo lo que seguía)
  new MutationObserver(() => { if ($("reto-reloj").hidden && E.columna_cortada) { E.columna_cortada = false; cambio(); } }).observe($("reto-reloj"), { attributes: true, attributeFilter: ["hidden"] });
}
function elegir(o) {
  E.respuesta = o;
  if (o === "se_queda_igual") guardarCurva();
  aviso(o === "se_queda_igual" ? "Así es: mientras hierve, el calor se usa en volver vapor el agua y la temperatura no sube." : "Mira tu tabla: los últimos puntos, ¿siguen subiendo?");
  cambio();
}
function ponerReto(i) {
  RETO = RETOS[i % RETOS.length]; RETO.i = i % RETOS.length;
  Object.assign(retoObj, {
    titulo: RETO.titulo, texto: `${RETO.texto} Debes cumplir: ${RETO.condiciones.map((c) => c.texto.toLowerCase()).join("; ")}.`,
    boton: `Empezar reto (${RETO.tiempo_s} s)`, limite: RETO.tiempo_s * 1000,
    fueraDeTiempo: "Se acabó el tiempo. Recuerda: bulbo dentro sin tocar el vaso, ojos a la altura de la punta y esperar a que la columna se detenga.",
    bien: { leer_tres: "Tres lecturas bien y con los ojos a nivel. Así se lee un termómetro.", hervir: `El agua hirvió a ${E.ebullicion >= 99.5 ? "cerca de 100" : `unos ${Math.round(E.ebullicion)}`} °C y la temperatura se quedó quieta aunque la flama seguía.`, columna: "Bien: con la columna cortada marca de más. Se revisa antes de medir." }[RETO.id] || "¡Logrado!",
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
    ponerAgua(200, RETO.temperaturas[E.lecturas_bien]); E.real = E.temperatura_del_bulbo = tBulbo = objetivoBulbo(); historia = []; E.ojos = 80;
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
  return { id: a.paso.id, control: a.control, texto: `Paso ${a.n} de ${a.de} · ${a.texto}` };
}
// Guíame (estándar §3, 10 dic): al cambiar de paso la cámara va a la vista de la pieza que hay que tocar (solo al cambiar:
// después el alumno gira como quiera) y la flecha cae sobre esa pieza (la caja de cerillos o el cerillo, no los dos)
const VISTA_PASO = { revisar: "estuche", sujetar: "estuche", agua: "completa", bajar: "completa", cerca: "completa", leer: "completa",
  cerillo: "mechero", boca: "mechero", gas: "mechero", azul: "mechero", apagar: "mechero", sacar: "completa", enfriar: "completa", guardado: "completa" };
let encuadreDe = "";
function encuadrarPaso() {
  const fuego = E.huele_a_gas || guiaActual?.control === "cerillo";      // cerrar la llave o traer otro cerillo: al mechero, en cualquier paso
  const clave = guiaActual ? `${E.modo}:${GUIAME.G.paso}:${fuego}` : "";
  if (clave === encuadreDe) return;
  encuadreDe = clave;
  // la ficha que abrió «revisar» se cierra al pasar al siguiente: en 360 px tapaba la llave del gas (10 dic)
  if (guiaActual && !REC.activo && !$("ficha").hidden) { $("ficha").hidden = true; RES?.quitar(); }
  const v = guiaActual && (fuego ? "mechero" : VISTA_PASO[guiaActual.id]);
  if (v && E.modo === "normal" && !REC.activo && (v !== vistaNormal || orbitado)) irA(v);
}
function mallasFlecha(g) {
  const ms = realces[g.control]?.mallas;
  if (!ms) return null;
  if (VISTA_PASO[g.id] === "estuche") {      // acostado en su estuche se señala la tapa azul: en medio, la flecha caía sobre la caja de cerillos, que está justo atrás (lo vio D)
    const tapa = ms.filter((m) => { for (let o = m; o; o = o.parent) if (o === partes.termometro_tapa) return true; return false; });
    return tapa.length ? tapa : ms;
  }
  if (g.control !== "cerillo") return ms;
  const nodo = g.id !== "cerillo" && E.cerillo !== "guardado" ? "mechero_cerillo" : "mechero_caja_cerillos";
  const unas = ms.filter((m) => m.userData.nodo === nodo);
  return unas.length ? unas : ms;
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
let gesto = null, GIROS = null;
// la llave y el collarín, con los mandos de Maitl del mechero (mechero/mandos.js). El collarín se gira por enfrente: su eje queda 45 px arriba de
// donde se toca, así que sirve igual jalarlo de lado que darle la vuelta en arco
function anguloLlave(ev) {
  const piv = partes.mechero_llave_palanca.getWorldPosition(new THREE.Vector3()), c = aPantalla(piv), donde = new THREE.Vector3();
  if (Math.hypot(ev.clientX - c.x, ev.clientY - c.y) < 12) return null;
  rayo(ev); return rc.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -piv.y), donde) ? THREE.MathUtils.radToDeg(Math.atan2(donde.z - piv.z, donde.x - piv.x)) : null;
}
const prepararMandos = () => { GIROS = crearMandos({ MQ: () => MQ, anguloLlave, centroCollarin: () => { const c = aPantalla(partes.mechero_collarin.getWorldPosition(new THREE.Vector3())); return { x: c.x, y: c.y - 45 }; } }); };
function sueltaMando(g) {
  if (g.mando) { g.mando.soltar(); MQ.asentarLlave(); }      // la llave casi cerrada cae a 0 (si no, «apagar» no se cumplía)
  if (g.mech) MQ.soltar();
  if (g.y !== undefined) CT.soltar("alto");
}
function conectarToques() {
  const el = renderer.domElement;
  el.addEventListener("pointerdown", (ev) => {
    if (CAM?.pasando()) return;                      // dos dedos, uno sobre una pieza: es un pellizco de la cámara (kit/camara.js), no un toque
    if (E.modo !== "normal" || gesto) return;
    const h = E.conocer ? null : bajoElDedo(ev);
    if (!h) { gesto = { conocer: true, x0: ev.clientX, y0: ev.clientY, id: ev.pointerId }; return; }
    gesto = { ...h, x0: ev.clientX, y0: ev.clientY, id: ev.pointerId, movio: false, ppm: h.control === "termo" ? pxPorMm() : 1, t0: performance.now() };
    // la palanca del gas, el collarín y el cerillo encendido se arrastran (quemador.js)
    if (h.control === "gas" || h.control === "aire") { gesto.mando = GIROS[h.control]; gesto.mando.tomar(ev); }
    else if (h.control === "cerillo") gesto.mech = MQ.empezar(h.control, ev);
    else if (h.control === "termo" && E.sujeto === "pinza") { gesto.y = ev.clientY; control("alto").tomar("alto"); }
    if (h.bulbo && inmersion() < 14 && !traslado) { E.dedo_en_bulbo = true; }
    controles.enabled = false;
    try { el.setPointerCapture(ev.pointerId); } catch { /* eventos sintéticos */ }
    cambio();
  });
  el.addEventListener("pointermove", (ev) => {
    if (!gesto || gesto.conocer || ev.pointerId !== gesto.id) return;
    if (!gesto.movio && Math.hypot(ev.clientX - gesto.x0, ev.clientY - gesto.y0) > 6) { gesto.movio = true; if (E.sujeto === "pinza") E.dedo_en_bulbo = false; }
    if (!gesto.movio) return;
    if (gesto.control === "termo" && E.sujeto === "pinza" && gesto.y !== undefined) { CT.empujar("alto", (gesto.y - ev.clientY) / gesto.ppm); gesto.y = ev.clientY; }
    if (gesto.mando) { gesto.mando.mover(ev); tocoAlgo(); }
    if (gesto.mech) { MQ.mover(ev); tocoAlgo(); }
  });
  const soltar = (ev) => {
    if (!gesto || ev.pointerId !== gesto.id) return;
    const g = gesto; gesto = null; controles.enabled = true;
    const tenia = E.dedo_en_bulbo; E.dedo_en_bulbo = false; cambio();
    sueltaMando(g);
    if (g.movio || Math.hypot(ev.clientX - g.x0, ev.clientY - g.y0) > 6) return;
    if (g.conocer) { const p = parteEn(ev); if (p && E.conocer) ficha(p); return; }
    if (tenia && performance.now() - g.t0 > 450) return;   // dedo sostenido en el bulbo: no era un toque
    const cg = GUIAME?.G.activa ? guiaActual?.control : null;       // en Guíame, tocar el termómetro hace lo que pide el paso
    if (g.control === "termo" && cg === "conocer" && !E.revisado) ficha("termometro_cuerpo");
    else if (g.control === "termo" && (cg === "mirar" || cg === "leer" || cg === "anotar") && E.sujeto === "pinza") abrirOcular();
    else if (g.control === "termo") sujetar();
    else if (g.control === "servir") servir();
    else if (MQ.tocarPieza(g.control)) tocoAlgo();
  };
  el.addEventListener("pointerup", soltar);
  el.addEventListener("pointercancel", (ev) => { if (gesto && ev.pointerId === gesto.id) { sueltaMando(gesto); gesto = null; E.dedo_en_bulbo = false; controles.enabled = true; cambio(); } });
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
  const r = CAMPO_EL.getBoundingClientRect(), dpr = CAL.dprCampo();
  const W = Math.round((r.width || 640) * dpr), H = Math.round((r.height || 440) * dpr);
  if (CAMPO_EL.width !== W || CAMPO_EL.height !== H) { CAMPO_EL.width = W; CAMPO_EL.height = H; }
  const s = estado();
  const px = W / (r.width || 640); geoCampo = dibujarLectura(cg, W, H, datosLectura(s), { px });
  geoCampo.dpr = px;
  $("ocular-info").textContent = `La columna marca ${s.lectura.toFixed(1)} grados. Tus ojos están ${textoOjos()}. ${E.anotaciones.length} lecturas en tu tabla; minuto ${Math.floor(E.minuto)}.`;
}
const textoOjos = () => (Math.abs(E.ojos) <= 5 ? "a la altura de la punta" : `${Math.abs(Math.round(E.ojos))} mm ${E.ojos > 0 ? "arriba" : "abajo"} de la punta`);
function conectarCampo() {                      // arrastrar arriba o abajo en el dibujo: mueve los ojos
  let g = null;
  CAMPO_EL.addEventListener("pointerdown", (ev) => {
    if (!geoCampo) return;
    g = { id: ev.pointerId, y: ev.clientY }; E.ojosMeta = null; control("ojos").tomar("ojos");
    try { CAMPO_EL.setPointerCapture(ev.pointerId); } catch { /* prueba */ }
  });
  CAMPO_EL.addEventListener("pointermove", (ev) => {
    if (!g || ev.pointerId !== g.id) return;
    CT.empujar("ojos", -(ev.clientY - g.y) * geoCampo.dpr / geoCampo.ojosPx); g.y = ev.clientY;
  });
  const fin = (ev) => { if (!g || ev.pointerId !== g.id) return; g = null; CT.soltar("ojos"); if (E.ojos !== 0 && Math.abs(E.ojos) <= 5) E.ojosMeta = 0; cambio(); };      // cerca basta: encaja a nivel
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
    boton("hielo", `${M.hielo.nombre} (200 mL)`, "Con flama: ¿cuánto sube mientras queda hielo?", false, () => llenar("hielo")),
  );
  $("cajon-cerrar").focus();
}
const REAL = { i: 0 };
function abrirFoto(v = true) {
  $("foto-tarjeta").hidden = !v;
  if (!v) return;
  const ms = L.resultado.muestras.filter((m) => m.temperatura_C != null), m = ms[REAL.i % ms.length], c = $("foto-lectura");
  dibujarLectura(c.getContext("2d"), c.width, c.height, { lectura: m.temperatura_C, ojos: 0 }, { tabla: false, px: c.width / (c.clientWidth || 320) });
  $("foto-pie").textContent = `${m.nombre}: ${m.temperatura_C} °C`;
  $("foto-nota").textContent = (m.nota && !m.verificar ? m.nota.charAt(0).toUpperCase() + m.nota.slice(1) + ". " : "") + L.resultado.lectura.como_se_lee;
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
/** escribe solo si cambió: volver a poner el mismo texto en cada cuadro obligaba a la página a acomodarse otra vez */
const escribe = (/** @type {string} */ id, /** @type {string} */ t) => { const e = $(id); if (e.textContent !== t) e.textContent = t; };
function sincronizarUI(s) {
  escribe("estado", `${textoDonde(s)} · marca\u00a0${s.lectura.toFixed(1)}\u00a0°C${s.calentando ? ` · min ${Math.floor(E.minuto)}` : ""}`);
  escribe("b-laminilla", `Vaso: ${Math.round(E.volumen_del_vaso)} mL${E.hielo > 0 ? " con hielo" : ""}`);
  escribe("t-altura-txt", s.toca === "fondo" ? "Toca el fondo" : s.inmersion_mm > 0 ? `${Math.round(s.inmersion_mm)} mm dentro` : "Fuera del agua");
  document.querySelector(".t-altura").hidden = E.sujeto !== "pinza" || E.modo !== "normal";
  escribe("v-ojos", Math.abs(E.ojos) <= 5 ? "a nivel" : `${Math.abs(Math.round(E.ojos))} mm ${E.ojos > 0 ? "arriba" : "abajo"}`);
  escribe("v-inmersion", s.toca === "fondo" ? "toca el fondo" : `${Math.round(s.inmersion_mm)} mm`);
  escribe("a-gas", E.llave > 45 ? "Gas: cerrar" : "Gas: abrir");
  escribe("a-aire", E.collarin > 30 ? "Aire: cerrar" : "Aire: abrir");
  $("a-acercar").disabled = E.cerillo !== "encendido_lejos";
  $("a-cerillo").disabled = E.cerillo !== "guardado" || E.encendido;
  escribe("o-anotar-txt", `Anotar (min ${Math.floor(E.minuto)})`);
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
  if (TLA?.cuadro(t)) sucio = true;                                             // cambio de nivel: entra en un cuadro sin dedo
  if (hirviendo()) S.suena("agua.hierve", { fuerza: 0.45 });   // la flama y el gas los lleva el mechero (quemador.js)
  if (MQ && $("respuesta").hidden) { if (MQ.paso(dt / 1000)) sucio = true; if (GIROS.paso(dt / 1000)) sucio = true; sincronizarMechero(); }
  CT.paso(dt / 1000);
  if (calentando() && !hirviendo() && E.temperatura_del_agua > 75 && Math.random() < dt / 600) S.suena("agua.chasquea", { fuerza: 0.5 });   // antes de hervir: chasquidos suaves
  if (viaje) {
    const k = Math.min(1, (t - viaje.t0) / viaje.dur), e = suave(k);
    camara.position.lerpVectors(viaje.p0, viaje.p1, e);
    const meta = new THREE.Vector3().lerpVectors(viaje.q0, viaje.q1, e);
    controles.target.copy(meta); camara.lookAt(meta);
    if (k >= 1) { viaje = null; quitarInercia(controles); }
    sucio = true;
  } else if (E.modo === "normal" && controles?.update()) sucio = true;
  // la cámara nunca baja de la mesa (mono de A, 17 dic: con dos y tres dedos llegó a quedar abajo de la mesa)
  if (camara.position.y < 0.01) { ponerCamara({ p: camara.position.clone().setY(0.01), t: controles.target }); sucio = true; }
  if (traslado || rodar) sucio = true;
  if (L && AGUA && fisica(dt, t)) sucio = true;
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
  if (E.modo === "normal" && vistaNormal === "columna" && !orbitado && !viaje) ponerCamara(poseVista("columna"));
  // la predicción y su comparación se leen en la tarjeta: desde la escala de cerca, regresa solo a la mesa
  if (E.modo === "ocular" && guiaActual && !guiaActual.control) { if (!tCerrar) tCerrar = t + 1800; else if (t >= tCerrar) cerrarOcular(); sucio = true; }
  else tCerrar = 0;
  for (const [c, r] of Object.entries(realces)) { const ver = E.modo === "normal" && guiaActual?.control === c; for (const m of r.mallas) m.visible = ver; }
  SENAL?.apuntar(E.modo === "normal" && guiaActual && !REC.activo ? mallasFlecha(guiaActual) : null);
  const sel = guiaActual && GUIA_HTML[E.modo === "ocular" ? "ocular" : "normal"][guiaActual.control], guiada = sel ? document.querySelector(sel) : null;
  document.querySelectorAll(".guiada").forEach((el) => { if (el !== guiada) el.classList.remove("guiada"); });
  guiada?.classList.add("guiada");
  escribe("o-pista-guia", guiaActual ? guiaActual.texto : pistaLectura(s));
  if (RES?.actual()) RES.material.uniforms.uGrosor.value = 0.0009 + 0.0005 * (0.5 + 0.5 * Math.sin(t / 260));
  uAtenuar.value = RES?.actual() && E.modo === "normal" ? 1 : 0;
  if (E.modo === "ocular") { try { pintarCampo(); } catch (err) { reportar(err, "pintar la lectura"); } vigia(); }
  else {
    camara.updateMatrixWorld();
    uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse);
    if (TLA?.nivel) TLA.dibujar(escena, camara); else renderer.render(escena, camara);
    verHervor(s);
    CAL.cuadro(t);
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
  TLA = crearPintor(new GLTFLoader().setMeshoptDecoder(MeshoptDecoder));
  TLA.eleccion = new URLSearchParams(location.search).get("calidad") === "deluxe" || ajuste("calidad") === "deluxe" ? "deluxe" : CAL.forzada ? (CAL.nivel === "ligera" ? "ligera" : "alta") : "auto";
  renderer.domElement.addEventListener("webglcontextlost", () => TLA.contextoPerdido());
  renderer.domElement.addEventListener("webglcontextrestored", () => { TLA.contextoDevuelto(); cambio(); });
  Promise.all([TLA.empezar(), datosPrevios]).then(([, datos]) => {
    L = datos;
    window.__termometro.L = L;
    FICHAS = L.datos.partes.map((p) => ({ key: p.id_ficha || p.nodo, nodo: p.nodo, f: [p.nombre, p.para_que, p.como, p.error], punto: p.punto }));
    TEMPS = { llave: L.resultado.muestras.find((m) => m.id === "ambiente").temperatura_C, tibia: L.resultado.muestras.find((m) => m.id === "tibia").temperatura_C, hielo: 0 };
    prepararModelos();
    prepararKit();
    rearmar();
    empezarDe(null);
    $("cargando").hidden = true;
    irA("completa", true);
    cambio();
    document.dispatchEvent(new Event("termometro-listo"));
    bienvenida({ clave: "termometro-bienvenida-v1", pieza: "el termómetro", alCerrar: misterio });
  }).catch(sinModelo);
  renderer.setAnimationLoop((t) => { try { cuadro(t); } catch (err) { registrarError(err); sucio = true; } });
}
function registrarError(err) { reportar(err, "termómetro"); }      // aviso en pantalla, una vez por error (kit/aviso-error.js)

// botones
$("empezar").addEventListener("click", iniciar);
document.querySelectorAll("#vistas button").forEach((b) => b.addEventListener("click", () => irA(b.dataset.vista)));
$("b-ocular").addEventListener("click", abrirOcular);
$("o-volver").addEventListener("click", cerrarOcular);
$("o-nivel").addEventListener("click", () => moverOjos(-E.ojos));
$("o-anotar").addEventListener("click", () => abrirRespuesta(true, "anotar"));
$("o-esperar").addEventListener("click", esperarMinuto);
// controles alternativos (cerrados): lo mismo que con la mano en el 3D
$("a-cerillo").addEventListener("click", () => { MQ?.encenderCerillo(); tocoAlgo(); });
$("a-acercar").addEventListener("click", () => { MQ?.acercarCerillo(); tocoAlgo(); });
$("a-gas").addEventListener("click", () => { MQ?.gas(); tocoAlgo(); });
$("a-aire").addEventListener("click", () => { MQ?.aire(); tocoAlgo(); });
$("a-servir").addEventListener("click", () => servir());
$("o-avisar").addEventListener("click", avisar);
$("o-verfoto").addEventListener("click", () => { REAL.i = 0; abrirFoto(); });
$("foto-otra").addEventListener("click", () => { REAL.i++; abrirFoto(); });
$("foto-cerrar").addEventListener("click", () => abrirFoto(false));
$("b-laminilla").addEventListener("click", () => abrirCajon());
$("cajon-cerrar").addEventListener("click", () => abrirCajon(false));
$("t-subir").addEventListener("click", () => moverAlto(E.alto + 5));
$("t-bajar").addEventListener("click", () => moverAlto(E.alto - 5));
document.querySelectorAll(".b-paso button").forEach((b) => b.addEventListener("click", () => {
  if (b.dataset.ojos) moverOjos(+b.dataset.ojos * 5); else moverAlto(E.alto + +b.dataset.alto * 5);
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
$("resumen-nueva").addEventListener("click", () => { sesion.reiniciar(); T.olvidar(); abrirResumen(true); });
$("aviso-cerrar").addEventListener("click", limpiarAvisos);
$("b-sonido").addEventListener("click", () => { const on = alternarSonido(); $("b-sonido").dataset.activo = String(on); $("b-sonido").setAttribute("aria-label", on ? "Silenciar" : "Activar sonido"); });
addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!$("respuesta").hidden) abrirRespuesta(false); else if (!$("cajon").hidden) abrirCajon(false); else if (!$("foto-tarjeta").hidden) abrirFoto(false); else if (E.modo === "ocular") cerrarOcular();
});

// solo para capturas y pruebas automáticas
window.__termometro = {
  // blindaje (pruebas): sonda de la vista 3D recién dibujada y si el campo debe verse en este momento
  tla: () => TLA, sonda3d: () => { TLA.dibujar(escena, camara); return vista3d(performance.now(), true).ultima; },
  campoDebe: () => vigia.debe(),
  E, estado, abrirOcular, cerrarOcular, sujetar, guardarEnEstuche, dejarEnOrilla, servir, llenar, mechero, moverAlto, moverOjos, esperarMinuto,
  responder, avisar, elegir, abrirGuia, abrirCajon, abrirFoto, abrirRespuesta, modoConocer, ficha, abrirRecorrido, irA, irParte, abrirResumen, aviso,
  tlamatini: () => T, cuaderno: () => C,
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
    if (que === "mechero") return this.puntoQue(aPantalla(partes.mechero_canon.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.06, 0))), (h) => h.control === "mechero");
    if (que === "caja") return this.puntoQue(aPantalla(partes.mechero_caja_cerillos.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.008, 0))), (h) => h.control === "cerillo");
    if (que === "cerillo") return this.puntoQue(aPantalla(MQ.cabezaMundo()), (h) => h.control === "cerillo");
    if (que === "palanca") return this.puntoQue(aPantalla(partes.mechero_llave_palanca.localToWorld(new THREE.Vector3(0.02, 0.004, 0))), (h) => h.control === "gas");
    if (que === "collarin") return this.puntoQue(aPantalla(partes.mechero_collarin.localToWorld(new THREE.Vector3(0, 0.01, 0))), (h) => h.control === "aire");
    if (que === "boca") return aPantalla(MQ.puntoBoca().clone());
    return null;
  },
  bajo: (x, y) => bajoElDedo({ clientX: x, clientY: y }),
  // ¿se ve lo que pide el paso? (pruebas, estándar §3): el punto de la pieza dentro del lienzo, que el dedo la agarre ahí,
  // sin botón encima, y la punta de la flecha sobre su silueta (con 40 px de holgura arriba)
  aLaVista() {
    const g = guiaActual;
    if (!g || E.modo !== "normal") return null;
    const ms = mallasFlecha(g); if (!ms) return null;
    const que = { servir: "vaso", gas: "palanca", aire: "collarin", cerillo: ms[0]?.userData.nodo === "mechero_cerillo" ? "cerillo" : "caja", bajar: g.id === "sacar" ? "termo" : "termo" }[g.control] || "termo";
    const p = this.pantalla(que); if (!p) return null;
    const dedo = { vaso: "servir", palanca: "gas", collarin: "aire", cerillo: "cerillo", caja: "cerillo" }[que] || "termo";
    const r = renderer.domElement.getBoundingClientRect(), h = bajoElDedo({ clientX: p.x, clientY: p.y });
    const dentro = p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom;
    const tocable = h?.control === dedo, libre = document.elementFromPoint(p.x, p.y) === renderer.domElement;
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
  maitl: () => ({ alto: CT.estado("alto"), ojos: CT.estado("ojos"), revisar: CT.revisar(), mechero: GIROS?.maitl() }),
  agua: () => AGUA.ver(), listo: () => !!GUIAME, cambio, sonido: sonidoActivo, mq: () => MQ,
  cam: () => camara.position.toArray().map((v) => +v.toFixed(5)),
  irPaso(k) { GUIAME.G.paso = k; GUIAME.G.marcados = k; cambio(); },
  camaraKit: () => CAM, ponerCam(p, t) { camara.position.set(...p); if (t) controles.target.set(...t); controles.update(); orbitado = true; cambio(); },
  objetivo: () => controles.target.toArray(), viajando: () => !!viaje, vista: () => vistaNormal,
  asentar() { E.real = E.temperatura_del_bulbo = tBulbo = objetivoBulbo(); historia = []; E.estable = true; cambio(); },
  pintarCampo, quieto: () => E.estable && !traslado && !rodar && !viaje && E.ojosMeta === null,
  medidas: () => ({ telaY, baseY, pisoVaso, liquidoTope, agua: aguaMm(), pinza: partes.soporte_pinza.getWorldPosition(new THREE.Vector3()).toArray() }),
};
if (CAPTURA && CAPTURA !== "frio") iniciar();            // «frio»: con la portada, como un arranque real
