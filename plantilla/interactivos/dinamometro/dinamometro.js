// Peso y masa con el dinamómetro y la balanza, hecho con el kit (../kit/), como la balanza, el termómetro, la probeta y
// el pH. En la mesa: el soporte (sin el anillo) con el dinamómetro colgado de su pinza, la balanza de tres brazos a la derecha
// y, al frente, los cilindros de aluminio, hierro y latón (el mismo cilindro con otro color). Todo llega en mesa-{nivel}.glb (Tlahcuilo) y una pesa de 100 g (la dibuja la página). Datos (partes, controles, Guíame, errores,
// preguntas y retos): peso-y-masa.json, copia de plantilla/datos-instrumentos/peso-y-masa.json, leído por ../kit/datos.js.
//
// Se usa con la mano: arrastrar un objeto al gancho lo cuelga (el resorte se estira y el disco oscila hasta quedarse
// quieto); arrastrarlo al platillo lo pone en la balanza; tocarlo lo regresa a la mesa. La tuerca negra de arriba se gira
// arrastrando de lado (ajuste de cero). El gancho se jala hacia abajo (más de 5 N: el resorte se estira de más). Las tres
// pesitas de la balanza se deslizan a lo largo de su brazo hasta que la aguja queda en la marca. Tocar el tubo o los
// brazos acerca la cámara para leer; en la balanza, una lupa muestra el brazo fino de cerca.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { crearCamara } from "../kit/camara.js";
import { llevarRotulo } from "../kit/rotulos-auto.js";
import { crearSenal } from "../kit/senal.js";
import { bienvenida } from "../kit/bienvenida.js";
import { materialNPR, contorno, materialRealce, uSolVista, uAtenuar } from "../kit/npr.js";
import { alternarSonido, sonidoActivo, vibrar } from "../kit/sonido.js";
import { crearSonido } from "../kit/caquiztli.js";
import { reflejarEnPagina, leer as leerAjuste } from "../kit/ajustes.js";
// 17 dic · Caquiztli: la pieza dice qué pasó y el motor elige el sonido (kit/sonidos/eventos.js)
const S = crearSonido({ pieza: "dinamometro" });
reflejarEnPagina();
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
import { vigilarNegro, vigilarVista3d } from "../kit/lienzo-seguro.js";
import { crearCalidad, contornosChicos } from "../kit/calidad.js";
instalarAvisos("dinamometro");

const $ = (id) => document.getElementById(id);
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
const suave = (k) => k * k * (3 - 2 * k);
const rad = THREE.MathUtils.degToRad;
const CAPTURA = new URLSearchParams(location.search).get("captura");
const mesaPrevia = fetch(niveles.niveles.ligera.archivo).then((r) => { if (!r.ok) throw new Error("modelo de la mesa"); return r.arrayBuffer(); });
const datosPrevios = cargarDatos("peso-y-masa.json");

// ---------------------------------------------------------------- la mesa (metros; x a la derecha, z hacia el alumno)
const OBJ = ["aluminio", "hierro", "laton", "pesa_100"];
const NOMBRE = { aluminio: "Aluminio", hierro: "Hierro", laton: "Latón", pesa_100: "Pesa de 100 g" }, CORTO = { aluminio: "Aluminio", hierro: "Hierro", laton: "Latón", pesa_100: "100 g" };
const DEL = { aluminio: "el aluminio", hierro: "el hierro", laton: "el latón", pesa_100: "la pesa de 100 g" };
const D = { x: -0.1, z: 0 };                        // eje del dinamómetro (y del anillo del soporte)
const PINZA_Y = 0.4, GANCHO_L = 0.016;               // la pinza baja a 40 cm; gancho de alambre de 16 mm
const B = { x: 0.1, z: -0.03, giro: Math.PI / 2 };    // la balanza girada: el platillo al frente (z ≈ 0.11) y los brazos hacia el fondo
const MESA_Z = 0.135, MESA_X = [-0.16, -0.12, -0.08, -0.04];
const M_POR_N = 0.02, GANCHO0 = 0.1 - 0.262;         // el gancho baja 20 mm por newton; punto más bajo sin carga (local al tubo)
const PESAS = { jinete_500: { nodo: "balanza_jinete_500g", max: 500, paso: 100 }, jinete_100: { nodo: "balanza_jinete_100g", max: 100, paso: 10 },
  jinete_10: { nodo: "balanza_jinete_10g", max: 10, paso: 0.1 } };

const E = { modo: "normal", conocer: false, tabla: {} };
let PAGINA0 = null;
let L = null, MASA = {};
const N = {};                                        // nodos de los .glb por nombre
const OB = {};                                       // por objeto: { g, alto, lugar: mesa|gancho|platillo, casa, anim }
let tubo = null, indicador = null, resorte = null, tuerca = null, brazo = null, soportePlatillo = null, platillo = null;
let IND0 = 0, CERO0 = 0, SOPP0 = 0.118, TUBO_Y = 0.262, SOLAPE = 0, PLATILLO_TOP = 0.16;

function estado() {
  const s = {};
  for (const k of Object.keys(L?.inicial || {})) if (k in E) s[k] = E[k];
  return L ? L.derivar(s) : s;
}

// Ollin: el resorte del dinamómetro y la balanza (fuerzas.js). Aquí solo se lee lo que calcula: el disco en newtons (con el
// cero corrido, si lo está) y la aguja en grados
const F = crearFuerzas({
  alTope(que, lado, rapidez) {
    if (que === "balanza") { const f = limitar(rapidez / 60, 0, 1); if (f > 0.1) S.suena("fiel.tope", { fuerza: f * 0.5 }); return; }
    if (lado < 1) return;
    S.suena("resorte.tope", { fuerza: limitar(0.35 + rapidez / 600, 0, 1) }); vibrar(25);
    if (E.jalon_N > 0) jaloDeMas = true;
  },
  alFallar: (err) => reportar(err, "ollin"),
});
const DISCO = { get x() { return F.dina().lectura_N; }, get v() { return F.dina().velocidad_mm_s; } };
const FIEL = { get x() { return F.balanza().angulo_grados; }, get v() { return F.balanza().velocidad_grados_s; } };
/** la mano cambió algo: se le dice a Ollin y se lee lo que contesta */
function alMundo() { F.mano(E); Object.assign(E, F.leer()); cambio(); }

// Maitl: la tuerca, el gancho que se jala y las tres pesitas (tacto.json). Un solo lugar cambia su valor: el dedo, los
// «Controles alternativos», las flechas y el reinicio pasan por CT
const TACTO = leerTacto(tactoDatos), vibraControl = limitarVibracion(vibrar);
const VARIABLE = { cero: "cero_mm", jalon: "jalon_N", jinete_500: "jinete_500", jinete_100: "jinete_100", jinete_10: "jinete_10" };
let armando = false;                                 // al empezar o reiniciar, la mesa se arma de una sola vez (empezarDe)
const CT = crearControles(Object.values(TACTO.controles), {
  alCambiar(id, v) {
    if (armando) return;
    E[VARIABLE[id]] = +v.toFixed(3);
    if (id === "cero" && E.deformado && Math.abs(E.cero_mm) < 0.25) E.deformado = false;
    alMundo();
  },
  alMuesca(id, p) {
    if (id === "cero") S.suena("tuerca.diente", { fuerza: 0.4 });
    else if (id !== "jinete_10") S.suena("pesa.encaja");
    else if (Math.round(p * 10) % 5 === 0) S.suena("pesa.diente", { fuerza: 0.15 });
    vibraControl(VIBRA.muesca);
  },
  alTope(id) { if (id !== "jalon") vibraControl(VIBRA.tope); },
});
const cede = (id) => CT.estado(id).cede;             // cuánto se dobla el control contra su tope (−1…1)

// ---------------------------------------------------------------- escena
// calidad automática (kit/calidad.js, estándar §16): en un cel débil baja la resolución del lienzo 3D y de la lectura de cerca,
// el suavizado, las texturas y el contorno de las piezas chicas; controles, física, sonidos, Guíame y errores son iguales en las tres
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
const SOL = new THREE.Vector3(-0.5, 0.78, 0.55).normalize();
let controles, CAM = null, SENAL = null, viaje = null, vistaNormal = "completa", orbitado = false, sucio = true;
const cambio = () => { sucio = true; };
let TLA = null;                                      // Tlahcuilo: el dibujo de la mesa en sus tres niveles (crearPintor)

function distPara(tam) {
  const vfov = THREE.MathUtils.degToRad(camara.fov), hfov = 2 * Math.atan(Math.tan(vfov / 2) * camara.aspect);
  return tam / Math.sin(Math.min(vfov, hfov) / 2) * (camara.aspect < 1 ? 0.72 : 1.04);
}
const yDisco = () => TUBO_Y + IND0 - M_POR_N * DISCO.x;
function poseVista(n) {
  const fija = (t, d, tam, cel) => { const tt = new THREE.Vector3(...t); return { p: tt.clone().addScaledVector(new THREE.Vector3(...d).normalize(), distPara(camara.aspect < 1 && cel || tam)), t: tt }; };
  if (n === "dinamometro") {                         // sin carga: de la tuerca al 0; con carga: el disco de cerca
    if (E.colgado === "nada" && E.jalon_N === 0) return fija([D.x, TUBO_Y + 0.028, D.z], [0, 0.06, 1], 0.06, 0.058);
    return fija([D.x, limitar(TUBO_Y + IND0 - M_POR_N * (estado().peso_N + E.cero_mm / 20) + 0.004, TUBO_Y - 0.1, TUBO_Y), D.z], [0, 0.04, 1], 0.036, 0.018);   // donde se va a detener. En celular, más cerca (era 0.034): a 390 no se distinguían el 3 y el 4, y el paso pide leerlos (26 dic)
  }
  if (n === "balanza") { const c = brazo ? brazo.localToWorld(new THREE.Vector3(0.15, 0.012, 0)) : new THREE.Vector3(B.x, 0.11, B.z); return fija(c.toArray(), [1, 0.42, 0.1], 0.12, 0.112); }   // de lado: las escalas miran a la derecha
  return fija([0, camara.aspect < 1 ? 0.25 : 0.17, 0.02], [0.18, 0.5, 1], 0.24, 0.225);
}
function ponerCamara(pose) { camara.position.copy(pose.p); if (controles) { controles.target.copy(pose.t); controles.update(); } camara.lookAt(pose.t); }
function viajar(pose, dur) { if (!dur) { ponerCamara(pose); viaje = null; return; } viaje = { t0: performance.now(), dur, p0: camara.position.clone(), p1: pose.p, q0: controles.target.clone(), q1: pose.t }; }
function irA(n, inmediato = false) {
  ajustar(); orbitado = false; vistaNormal = n; E.vista = n;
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

// ---------------------------------------------------------------- piezas
const partes = {}, tocables = [], zonas = [], realces = {}, apuntes = {};
let FICHAS = [], fichaActual = null;
const mat = (nombre, hex, tipo = "toon", gris = 0) => materialNPR({ name: nombre, userData: { cv_tipo: tipo, cv_hex: hex, cv_gris: gris } });
const zonaToque = (geo, nombre, padre, pos) => { const z = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ visible: false })); if (pos) z.position.copy(pos); z.userData.nombre = nombre; padre.add(z); zonas.push(z); return z; };
const TOCABLES = new Set(["cero", "tubo", "gancho", "brazo", "jinete_500", "jinete_100", "jinete_10", "platillo", ...OBJ.map((id) => `obj_${id}`)]);
function toqueDe(o) { while (o) { const n = o.userData?.nombre; if (n && TOCABLES.has(n)) return n; o = o.parent; } return null; }
// el latón va como «toon»: el metal del kit solo usa su gris (cv_gris) y no el color, y el cilindro dorado salía gris
const COLOR = { hierro: ["cil_hierro", "5E636D", 0.25, "metal"], laton: ["cil_laton", "C9A24A", 0.35, "toon"] };

function hacerPesa() {                               // pesa de 100 g de latón con argolla (≈ Ø 21 × 34 mm)
  const g = new THREE.Group(); g.name = "pesa_100";
  const m = materialNPR({ name: "pesa_laton_crudo", userData: { cv_tipo: "toon", cv_hex: "C9A24A" } });
  const cuerpo = new THREE.Mesh(new THREE.CylinderGeometry(0.0105, 0.0105, 0.034, 32), m); cuerpo.position.y = 0.017; g.add(cuerpo);
  const tapa = new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0105, 0.004, 32), m); tapa.position.y = 0.036; g.add(tapa);
  const cuello = new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.0022, 0.006, 12), mat("pesa_cuello", "C3C4C8", "metal", 0.55)); cuello.position.y = 0.041; g.add(cuello);
  const arg = new THREE.Mesh(new THREE.TorusGeometry(0.0045, 0.0011, 10, 28), mat("pesa_argolla", "C3C4C8", "metal", 0.55)); arg.position.y = 0.0485; g.add(arg);
  return g;
}
function hacerGancho() {                             // gancho de alambre: de la pinza a la argolla del dinamómetro
  const g = new THREE.Group(), m = mat("gancho_alambre", "C3C4C8", "metal", 0.55);
  const varilla = new THREE.Mesh(new THREE.CylinderGeometry(0.0011, 0.0011, GANCHO_L * 0.7, 10), m); varilla.position.y = -GANCHO_L * 0.35; g.add(varilla);
  const curva = new THREE.Mesh(new THREE.TorusGeometry(0.0035, 0.0011, 8, 20, Math.PI * 1.3), m);
  curva.position.set(0, -GANCHO_L * 0.7 - 0.0028, 0); curva.rotation.set(0, Math.PI / 2, Math.PI * 0.85); g.add(curva);
  return g;
}

// Tlahcuilo: los nodos existen desde el principio y la página trabaja con ellos (los mueve, les pone zonas de toque y marcas); las
// mallas y los materiales los cuelga él, nivel por nivel. Aquí va solo lo que depende de las mallas de cada nivel.
const delNivel = (o) => { for (; o; o = o.parent) if (o.userData.cvNivel) return true; return false; };
const dentroDe = (o, ns) => { for (; o; o = o.parent) if (ns.includes(o.name)) return true; return false; };
const REALCE = { cero: ["dinamometro_cero"], ver_dinamometro: ["dinamometro_tubo"], leer_dinamometro: ["dinamometro_indicador"], ...Object.fromEntries(OBJ.map((id) => [`obj_${id}`, [`cilindro_${id}`]])),
  ...Object.fromEntries(Object.entries(PESAS).map(([c, p]) => [c, [p.nodo]])) }, SIN_REALCE = ["dinamometro_indicador", "dinamometro_cero", "dinamometro_argolla"];
const PROPIAS = [];                                  // lo que dibuja la página: el gancho de alambre y la pesa de 100 g
function realzar(o, clave, lista) {
  const t = o.material.userData?.tipo;
  if (t !== "toon" && t !== "metal" && t !== "coral") return;
  if (clave === "leer_dinamometro" && t !== "coral") return;      // solo el disco: con su varilla, el rojo quedaba pegado a las rayas
  const c = contorno(o, 0.0015, realces[clave].material); c.visible = false; c.renderOrder = 2; lista.push(c);
}
function crearPintor(cargador) {
  for (const c of Object.keys(REALCE)) realces[c] = { material: materialRealce(), mallas: [], propias: [] };
  TLA = crearTlahcuilo({
    manifiesto: niveles, renderer: conTintaLimpia(renderer), escena, camara, calidad: CAL, previo: { ligera: mesaPrevia }, pedirCuadro: cambio,
    leer: (datos) => new Promise((ok, mal) => cargador.parse(datos, "", (g) => ok(g.scene), mal)),
    ocupado: () => !!gesto || !!viaje,               // no cambia de nivel con un dedo abajo
    grosor: () => 0.0006,
    rayasFinas: true,                                // en ligera se perdían rayas de las escalas, justo donde hay que leer (24 dic)
    cuerpoDe: (o) => { for (; o; o = o.parent) if (TLA.nodos[o.name] === o) return o; return null; },      // cada nodo se mueve aparte
    alArmar(V) {                                     // el hierro y el latón: el mismo cilindro con otro color
      for (const [id, [nombre, hex, gris, tipo]] of Object.entries(COLOR)) TLA_nodo(V, `cilindro_${id}`, (o) => {
        if (o.material.userData.cv_hex !== "C9CBD0") return;
        o.material = o.material.clone(); o.material.name = nombre; Object.assign(o.material.userData, { cv_hex: hex, cv_gris: gris, cv_tipo: tipo });
      });
    },
    alVestir(V) {
      // a la resolución de ligera, una raya de 0.6 mm mide menos de un pixel y sale cortada: ahí lleva el doble
      if (V.nivel === "ligera") for (const o of V.mallas) for (const h of o.children) if (h.userData.cvContorno) h.material.uniforms.uGrosor.value *= 2;
      V.datos.realces = {};
      for (const [c, ns] of Object.entries(REALCE)) for (const o of V.mallas) if (dentroDe(o, ns) && !(c === "ver_dinamometro" && dentroDe(o, SIN_REALCE))) realzar(o, c, V.datos.realces[c] ||= []);
    },
    alCambiar: rearmar,
  });
  // el enlace manda; si no trae calidad, la guardada en Ajustes (la calidad no conoce «deluxe»: su base es alta)
  TLA.eleccion = (new URLSearchParams(location.search).get("calidad") || leerAjuste("calidad")) === "deluxe" ? "deluxe" : CAL.forzada ? (CAL.nivel === "ligera" ? "ligera" : "alta") : "auto";
  renderer.domElement.addEventListener("webglcontextlost", () => TLA.contextoPerdido());
  renderer.domElement.addEventListener("webglcontextrestored", () => { TLA.contextoDevuelto(); cambio(); });
}
const TLA_nodo = (V, nombre, f) => V.percha(nombre).traverse((o) => { if (o.isMesh) f(o); });
// lo que se toca y lo que se realza, con las mallas del nivel que se ve
function rearmar() {
  const V = TLA.vestidos[TLA.nivel]; if (!V) return;
  tocables.length = 0; tocables.push(...V.mallas, ...PROPIAS);
  for (const [c, r] of Object.entries(realces)) r.mallas = [...(V.datos.realces[c] || []), ...(r.propias || [])];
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
  const gD = N.dinamometro, gB = N.balanza, gS = N.soporte;
  // el soporte: la pinza baja a PINZA_Y
  gS.position.set(D.x, 0, D.z);
  N.soporte_pinza.position.y = PINZA_Y;
  const gancho = hacerGancho(); gancho.position.set(D.x, PINZA_Y, D.z); escena.add(gancho);
  // el dinamómetro: la argolla cuelga del gancho de alambre
  tubo = N.dinamometro_tubo; indicador = N.dinamometro_indicador; resorte = N.dinamometro_resorte; tuerca = N.dinamometro_cero;
  gD.position.set(D.x, 0, D.z);
  gD.updateMatrixWorld(true);
  const bArg = new THREE.Box3().setFromObject(N.dinamometro_argolla);
  TUBO_Y = PINZA_Y - GANCHO_L - (bArg.max.y - tubo.position.y) + 0.002;
  tubo.position.y = TUBO_Y;
  IND0 = indicador.position.y; CERO0 = tuerca.position.y;
  // los objetos: los tres cilindros y la pesa
  const raices = { aluminio: N.cilindro_aluminio, hierro: N.cilindro_hierro, laton: N.cilindro_laton, pesa_100: hacerPesa() }, cil = raices.aluminio;
  for (const id of Object.keys(COLOR).concat("aluminio")) { raices[id].position.set(0, 0, 0); raices[id].updateMatrixWorld(true); }
  const bC = new THREE.Box3().setFromObject(cil);
  SOLAPE = bC.max.y - 0.0556;                        // colgado: base = punto bajo del gancho − 55.6 mm (dinamometro.json)
  OBJ.forEach((id, i) => {
    const g = raices[id]; g.userData.nombre = `obj_${id}`; g.userData.id = id;
    if (!g.parent) escena.add(g);
    g.updateMatrixWorld(true);
    const b = new THREE.Box3().setFromObject(g);
    OB[id] = { g, alto: b.max.y - g.position.y, lugar: "mesa", casa: new THREE.Vector3(MESA_X[i], 0, MESA_Z), anim: null };
    g.position.copy(OB[id].casa);
    zonaToque(new THREE.CylinderGeometry(0.019, 0.019, OB[id].alto - 0.012, 10), `obj_${id}`, g, new THREE.Vector3(0, (OB[id].alto - 0.012) / 2, 0));   // el cuerpo: se mueve
  });
  // la balanza
  gB.position.set(B.x, 0, B.z); gB.rotation.y = B.giro;
  brazo = N.balanza_brazo; soportePlatillo = N.balanza_soporte_platillo; platillo = N.balanza_platillo;
  SOPP0 = soportePlatillo.position.y;
  gB.updateMatrixWorld(true);
  PLATILLO_TOP = new THREE.Box3().setFromObject(platillo).max.y;
  // la mesa
  const mesa = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.002, 0.42), mat("mesa_pm", "C9CFD8"));
  mesa.position.set(0.08, -0.0011, 0.02); mesa.renderOrder = -10; mesa.material.depthWrite = false; escena.add(mesa);      // es el piso: se pinta primero y deluxe no le dibuja contorno
  // zonas de toque generosas (lo chico)
  zonaToque(new THREE.CylinderGeometry(0.016, 0.016, 0.022, 12), "cero", tuerca, new THREE.Vector3(0, 0.004, 0));
  zonaToque(new THREE.CylinderGeometry(0.02, 0.02, 0.15, 10), "tubo", tubo, new THREE.Vector3(0, -0.04, 0));
  zonaToque(new THREE.SphereGeometry(0.012, 12, 8), "gancho", indicador, new THREE.Vector3(0, GANCHO0 + 0.008, 0));   // el gancho (y la argolla de lo colgado): se jala
  for (const [c, p] of Object.entries(PESAS)) zonaToque(new THREE.BoxGeometry(0.016, 0.02, 0.014), c, N[p.nodo], new THREE.Vector3(0, 0.002, 0));
  zonaToque(new THREE.BoxGeometry(0.26, 0.035, 0.06), "brazo", brazo, new THREE.Vector3(0.15, 0.012, 0));
  // lo que dibuja la página: su contorno y, en la pesa, su realce
  for (const g of [gancho, OB.pesa_100.g]) g.traverse((o) => { if (o.isMesh && o.material?.visible !== false) PROPIAS.push(o); });
  for (const o of PROPIAS) contorno(o, 0.0006);
  for (const o of PROPIAS) if (dentroDe(o, ["pesa_100"])) realzar(o, "obj_pesa_100", realces.obj_pesa_100.propias);
  prepararRealces();
  rearmar();
}

function prepararRealces() {
  const marca = (padre, pos, tam = [0.02, 0.03, 0.02]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(...tam), new THREE.MeshBasicMaterial({ visible: false }));
    m.position.copy(pos); m.raycast = () => {};
    const porta = new THREE.Group(); porta.add(m); padre.add(porta);
    return m;
  };
  apuntes.cero = [marca(tuerca, new THREE.Vector3(0, 0.004, 0), [0.022, 0.012, 0.022])];
  apuntes.ver_dinamometro = [marca(tubo, new THREE.Vector3(0, -0.04, 0), [0.026, 0.12, 0.026])];
  apuntes.leer_dinamometro = [marca(indicador, new THREE.Vector3(0, 0.002, 0), [0.02, 0.004, 0.02])];   // de cerca, la flecha llega al disco por arriba: antes tapaba la escala que hay que leer
  for (const id of OBJ) { apuntes[`obj_${id}`] = [marca(OB[id].g, new THREE.Vector3(0, 0.03, 0), [0.026, 0.05, 0.026])]; }
  for (const [c, p] of Object.entries(PESAS)) { apuntes[c] = [marca(N[p.nodo], new THREE.Vector3(0, 0.002, 0), [0.014, 0.014, 0.012])]; }
  apuntes.ver_balanza = [marca(brazo, new THREE.Vector3(0.12, 0.012, 0), [0.2, 0.02, 0.05])];
}

// ---------------------------------------------------------------- objetos: colgar, al platillo, a la mesa
const vA = new THREE.Vector3();
function puntoGancho() { return new THREE.Vector3(D.x, TUBO_Y + IND0 + GANCHO0 - M_POR_N * DISCO.x, D.z); }   // punto más bajo del gancho
function puntoPlatillo() { soportePlatillo.updateMatrixWorld(true); const p = platillo.getWorldPosition(new THREE.Vector3()); return p.setY(PLATILLO_TOP + (soportePlatillo.position.y - SOPP0)); }
function metaDe(id, lugar = OB[id].lugar) {
  const o = OB[id];
  if (lugar === "gancho") { const p = puntoGancho(); return p.setY(p.y - (o.alto - SOLAPE)); }
  if (lugar === "platillo") return puntoPlatillo();
  return o.casa.clone();
}
function ponerEn(id, lugar, { animar = true, sonido = true } = {}) {
  const o = OB[id];
  if (lugar === "gancho" && E.colgado !== "nada" && E.colgado !== id) return "Ya hay algo colgado del gancho: primero regrésalo a la mesa.";
  if (lugar === "platillo" && E.en_platillo !== "nada" && E.en_platillo !== id) return "El platillo ya tiene algo: primero regrésalo a la mesa.";
  const antes = o.lugar;
  if (antes === "gancho") { E.colgado = "nada"; E.masa_colgado_g = 0; E.respuesta_peso = null; }
  if (antes === "platillo") { E.en_platillo = "nada"; E.masa_platillo_g = 0; E.respuesta_masa = null; }
  o.lugar = lugar;
  if (lugar === "gancho") { E.colgado = id; E.masa_colgado_g = MASA[id]; E.respuesta_peso = null; }
  if (lugar === "platillo") { E.en_platillo = id; E.masa_platillo_g = MASA[id]; E.respuesta_masa = null; }
  if (!armando) alMundo();
  o.anim = animar ? { de: o.g.position.clone(), t0: performance.now(), dur: lugar === "mesa" ? 420 : 300 } : null;
  if (!animar) o.g.position.copy(metaDe(id));
  if (sonido) { if (lugar === "gancho") { S.suena("objeto.cuelga", { fuerza: 0.7 }); vibrar(20); } else if (lugar === "platillo") { S.suena("objeto.platillo"); vibrar(12); } else S.suena("objeto.mesa"); }
  // con el dinamómetro de cerca, la cámara sigue al disco
  if (vistaNormal === "dinamometro" && !orbitado && (antes === "gancho" || lugar === "gancho")) setTimeout(() => { if (vistaNormal === "dinamometro" && !orbitado) viajar(poseVista("dinamometro"), 700); }, 350);
  cambio();
  return true;
}
const aMesa = (id) => ponerEn(id, "mesa");
function todoAMesa() { for (const id of OBJ) if (OB[id].lugar !== "mesa") ponerEn(id, "mesa", { sonido: false }); S.suena("objeto.mesa"); }

// ---------------------------------------------------------------- tuerca, jalón y pesas de la balanza
const moverCero = (mm) => CT.poner("cero", mm);
let jaloDeMas = false;                               // Ollin avisó que el disco pegó en su tope con el dedo jalando
const jalar = (n) => CT.poner("jalon", n);
function soltarJalon() {
  CT.soltar("jalon");
  if (E.jalon_N === 0) return;
  CT.poner("jalon", 0, { motivo: "reinicio" });      // la mano soltó el gancho: el resorte regresa solo (Ollin)
  if (jaloDeMas) {                                   // el resorte quedó estirado: sin nada ya no regresa al 0
    jaloDeMas = false; E.deformado = true; CT.poner("cero", E.cero_mm + 1, { motivo: "reinicio" });
  }
  S.suena("resorte.suelta");   // regresa y oscila: el mismo sonido de estirarse (resorte.oscila del inventario)
  cambio();
}
function moverPesa(c, g, soltar = true) {             // «Controles alternativos», flechas y pruebas: a su muesca, de una vez
  const p = PESAS[c], antes = E[c];
  if (soltar) CT.soltar(c); else CT.tomar(c);        // sin soltar: el dedo la tiene entre dos muescas
  CT.poner(c, soltar ? Math.round(g / p.paso) * p.paso : g, { motivo: "reinicio" });
  if (E[c] !== antes) { S.suena(c === "jinete_10" ? "pesa.diente" : "pesa.encaja", c === "jinete_10" ? { fuerza: 0.15 } : {}); vibraControl(VIBRA.muesca); }
}

// ---------------------------------------------------------------- cada cuadro: lo que se mueve
function actualizarModelo(t, dt) {
  if (!tubo) return;
  CT.paso(Math.min(0.05, dt / 1000));                // Maitl: la muesca más cercana jala lo que se soltó
  F.cuadro(dt); Object.assign(E, F.leer());          // Ollin: el resorte y la balanza avanzan
  // el disco lleva el gancho; el resorte se estira con él
  indicador.position.y = IND0 - M_POR_N * DISCO.x;
  resorte.scale.y = Math.max(0.3, (0.0456 + M_POR_N * DISCO.x) / 0.0456);
  tuerca.rotation.y = -E.cero_mm * Math.PI * 2 - cede("cero") * 0.035;
  tuerca.position.y = CERO0;
  // la aguja de la balanza y el platillo
  brazo.rotation.z = rad(FIEL.x);
  soportePlatillo.position.y = SOPP0 - 0.075 * Math.sin(rad(FIEL.x));
  for (const [c, p] of Object.entries(PESAS)) {
    const n = N[p.nodo];
    n.position.x = 0.035 + 0.18 * (E[c] / p.max) + cede(c) * 0.0004;
    n.userData.y0 ??= n.position.y;
    n.position.y = n.userData.y0 + (gesto?.control === c && p.paso >= 10 ? 0.0013 : 0);
  }
  // los objetos: siguen al gancho o al platillo; si van en camino, llegan con un arco
  for (const id of OBJ) {
    const o = OB[id];
    if (gesto?.control === "obj" && gesto.id === id && gesto.modo === "mover") continue;
    const meta = metaDe(id);
    if (o.anim) {
      const k = Math.min(1, (t - o.anim.t0) / o.anim.dur), e = suave(k);
      o.g.position.lerpVectors(o.anim.de, meta, e); o.g.position.y += Math.sin(k * Math.PI) * 0.02;
      if (k >= 1) o.anim = null;
    } else o.g.position.copy(meta);
  }
}
function moviendose() {
  return !E.indicador_quieto || !E.fiel_quieto || OBJ.some((id) => OB[id].anim) || !!viaje || CT.ids.some((id) => cede(id) !== 0);
}

// ---------------------------------------------------------------- avisos, respuestas y errores (con consecuencia)
const AVISO_MS = 4500;
let tAviso = 0;
function aviso(t, ms = AVISO_MS) {
  $("aviso-texto").textContent = t; $("aviso").hidden = false;
  clearTimeout(tAviso); tAviso = setTimeout(limpiarAvisos, ms); sucio = true;
}
function limpiarAvisos() { $("aviso").hidden = true; sucio = true; }
let ERRORES = null, LECTURA = [];
const TEXTO_ERROR = {
  sobrecarga: () => "¡Tope! Jalaste más de 5 N: el disco pegó abajo y el resorte se estiró de más. Al soltarlo ya no regresa al 0: vuelve a ponerlo en cero con la tuerca de arriba.",
};
const TEXTO_LECTURA = {
  sin_cero: () => "Antes de colgar, el disco no estaba en el 0: tu lectura sale corrida. Regresa el objeto a la mesa y gira la tuerca negra de arriba hasta el 0.",
  escala_equivocada: (s) => `Ese número es de la escala de la derecha, la de gramos (${Math.round(s.lectura_g)} g). El peso se lee a la izquierda, en newtons.`,
  leer_moviendose: () => "El disco todavía sube y baja: espera a que se quede quieto para leer.",
  sin_equilibrio: (s) => `La aguja no está en la marca: ${s.desequilibrio > 0 ? "está arriba, falta mover pesitas a la derecha" : "está abajo, te pasaste: regresa una pesita"}.`,
  entre_muescas: () => "Una pesa grande quedó entre dos muescas: deslízala hasta que encaje en una.",
  fiel_moviendose: () => "La aguja todavía se mueve: espera a que se quede quieta en la marca.",
};
const ORDEN_LECTURA = ["sin_cero", "escala_equivocada", "leer_moviendose", "sin_equilibrio", "entre_muescas", "fiel_moviendose"];
function alEntrarError(e, s) { aviso(TEXTO_ERROR[e.id]?.(s) || e.consecuencia, 7000); vibrar(30); cambio(); }
const CONSECUENCIA = { cero: 0, escala: 0, jinetes: 0 };   // hasta cuándo se ve la consecuencia (ms)
const MARGEN_RETO_G = 10;                            // el del reto «la masa sin balanza» (peso-y-masa.json: ± 10 g)
const MARCA = { respuesta_peso: "respondio_peso", respuesta_masa: "respondio_masa" };

// la respuesta escrita (Guíame, un reto o la tabla): se revisa con los errores de lectura del archivo
function responder(variable, v) {
  if (!Number.isFinite(v)) return "Escribe el número, por ejemplo 0.65";
  const reto = !!PRUEBA?.reto.activo, marca = MARCA[variable];
  const s = L.derivar({ ...estado(), [variable]: v, ...(marca ? { [marca]: true } : {}) });
  const malos = marca ? ORDEN_LECTURA.map((id) => LECTURA.find((e) => e.id === id)).filter((e) => e && e.f(s)) : [];
  for (const e of malos) sesion.error(e.id);
  const real = variable === "respuesta_peso" ? s.peso_N : variable === "respuesta_masa" ? (reto && PRUEBA.actual().id === "masa_sin_balanza" ? s.masa_colgado_g : s.lectura_balanza) : 9.8;
  sesion.anotar("respuestas", { que: variable.replace("respuesta_", ""), v, real: +real.toFixed(3), dif: +(v - real).toFixed(3), obj: variable === "respuesta_masa" ? E.en_platillo : E.colgado, reto: reto ? PRUEBA.actual().id : null });
  const t = performance.now();
  if (malos.some((e) => e.id === "sin_cero")) CONSECUENCIA.cero = t + 8000;
  if (malos.some((e) => e.id === "escala_equivocada")) CONSECUENCIA.escala = t + 8000;
  if (malos.some((e) => ["sin_equilibrio", "entre_muescas"].includes(e.id))) CONSECUENCIA.jinetes = t + 8000;
  if (reto) {                                        // en un reto la respuesta es final: se revisa contra sus condiciones
    E[variable] = v;
    const ok = PRUEBA.revisar(estado(), { final: true });
    if (!ok && malos.length) setTimeout(() => aviso(TEXTO_LECTURA[malos[0].id](s), 6500), 50);
    mostrarCampoReto(); cambio(); return true;
  }
  if (malos.length) { vibrar(30); S.suena("error.avisa", { fuerza: 0.3 }); cambio(); return TEXTO_LECTURA[malos[0].id](s); }
  if (variable === "respuesta_peso") {
    if (E.colgado === "nada") return "Primero cuelga un objeto del gancho.";
    if (Math.abs(v - s.lectura_N) > 0.05 + 1e-9) { cambio(); return "No coincide: cuenta las rayitas desde el 0 de la escala de la izquierda; cada una vale 0.1 N."; }
    E.respuesta_peso = v; (E.tabla[E.colgado] ||= {}).peso = v; alCuaderno(E.colgado);
    aviso(`¡Bien! ${DEL[E.colgado].replace(/^./, (c) => c.toUpperCase())} pesa ${v} N.`, 3000);
  } else if (variable === "respuesta_masa") {
    if (E.en_platillo === "nada") return "Primero pon un objeto en el platillo.";
    if (Math.abs(v - s.lectura_balanza) > 0.2 + 1e-9) { cambio(); return "No coincide: suma lo que marca cada pesita (atrás de 10 en 10, en medio de 100 en 100 y la fina con la lupa)."; }
    E.respuesta_masa = v; (E.tabla[E.en_platillo] ||= {}).masa = v; alCuaderno(E.en_platillo);
    aviso(`¡Bien! La masa ${DEL[E.en_platillo].replace(/^el |^la /, (x) => (x === "el " ? "del " : "de la "))} es ${v} g.`, 3000);
  } else if (variable === "respuesta_razon") {
    if (v < 9.3 || v > 10.3) { cambio(); return "Revisa: divide el peso (N) entre la masa en kilogramos, por ejemplo 0.65 ÷ 0.0663."; }
    E.respuesta_razon = v;
    aviso(`¡Eso! Cada kilogramo pesa unos ${v} N: por eso 100 g pesan casi 1\u00a0N.`, 4000);
  }
  E.objetos_medidos = OBJ.filter((id) => E.tabla[id]?.peso != null && E.tabla[id]?.masa != null).length;
  S.suena("respuesta.bien"); vibrar(10);
  if (!$("tabla").hidden) abrirTabla(true);
  cambio();
  return true;
}

// ---------------------------------------------------------------- Guíame, Conocer, prueba y evidencia (kit)
let GUIAME = null, RES = null, PRUEBA = null, sesion = null;
let guiaActual = null, tListo = 0, GUIAS_LISTAS = 0;
function base() {
  const { nota, ...usar } = L.datos.arranque_usar || {};
  return { ...PAGINA0, ...L.inicial, ...usar, modo: E.modo, conocer: E.conocer, vista: vistaNormal, tabla: {} };
}
function empezarDe(arr) {
  const { nota, ...a } = arr || {};
  for (const id of OBJ) { OB[id].lugar = "mesa"; OB[id].anim = null; OB[id].g.position.copy(OB[id].casa); }
  armando = true;
  Object.assign(E, base(), a, { colgado: "nada", en_platillo: "nada", masa_colgado_g: 0, masa_platillo_g: 0 });
  F.mesa(E);                                         // para saber dónde queda lo que ya estaba colgado o en el platillo
  if (a.colgado && a.colgado !== "nada") ponerEn(a.colgado, "gancho", { animar: false, sonido: false });
  if (a.en_platillo && a.en_platillo !== "nada") ponerEn(a.en_platillo, "platillo", { animar: false, sonido: false });
  jaloDeMas = false;
  for (const id of CT.ids) { CT.soltar(id); CT.poner(id, E[VARIABLE[id]], { motivo: "reinicio" }); }
  F.mesa(E); Object.assign(E, F.leer());             // cada cosa empieza quieta en su lugar
  armando = false;
  Object.assign(CONSECUENCIA, { cero: 0, escala: 0, jinetes: 0 });
  ERRORES?.reiniciar();
  mostrarCampoReto();
  cambio();
}
// la pesa que la guía señala: la grande primero, luego la de 10 en 10 y al final la fina
function pesaQueFalta(s) {
  if (s.en_platillo === "nada") return null;
  const m = s.masa_platillo_g;
  if (s.jinete_500 !== Math.round(s.jinete_500 / 100) * 100) return "jinete_500";
  if (s.jinete_100 !== Math.round(s.jinete_100 / 10) * 10) return "jinete_100";
  if (s.jinete_500 > m || m - s.jinete_500 >= 100) return "jinete_500";
  const resto = m - s.jinete_500;
  if (s.jinete_100 > resto + 1e-6 || resto - s.jinete_100 >= 10) return "jinete_100";
  if (!s.en_equilibrio) return "jinete_10";
  return null;
}
function controlDinamico(id, s) {
  const fuera = (no) => (s.colgado !== "nada" && s.colgado !== no ? `obj_${s.colgado}` : s.en_platillo !== "nada" && s.en_platillo !== no ? `obj_${s.en_platillo}` : null);
  if (CONSECUENCIA.cero > performance.now() && !s.cero_ok) return s.colgado !== "nada" ? `obj_${s.colgado}` : "cero";
  if (id === "cero") return s.colgado !== "nada" ? `obj_${s.colgado}` : s.en_platillo !== "nada" ? null : "cero";
  if (id === "colgar") return fuera("aluminio") || "obj_aluminio";
  if (id === "al_platillo") return "obj_aluminio";
  if (id === "equilibrar") return pesaQueFalta(s) || null;
  if (id === "leer_masa" || id === "masa_laton") return pesaQueFalta(s) || "ver_balanza";
  if (id === "equilibrar2") return pesaQueFalta(s) || null;
  if (id === "al_platillo2") return "obj_laton";
  if (id === "regresar" || id === "quitar") return s.en_platillo !== "nada" ? `obj_${s.en_platillo}` : s.colgado !== "nada" ? `obj_${s.colgado}` : null;
  if (id === "colgar_laton") return s.colgado === "laton" ? (s.en_platillo !== "nada" ? `obj_${s.en_platillo}` : null) : fuera("laton") || "obj_laton";
  if (id === "guardar") return s.colgado !== "nada" ? `obj_${s.colgado}` : s.en_platillo !== "nada" ? `obj_${s.en_platillo}` : ["jinete_500", "jinete_100", "jinete_10"].find((c) => s[c] > 0) || null;
  return null;
}
const DINAMICOS = new Set(["cero", "colgar", "al_platillo", "equilibrar", "leer_masa", "regresar", "colgar_laton", "al_platillo2", "equilibrar2", "masa_laton", "quitar", "guardar"]);
// Guíame (estándar §3, 10 dic): al cambiar de paso la cámara va a la vista donde se ve la pieza que hay que tocar (solo al
// cambiar: después el alumno gira como quiera). Los de arrastrar, con la mesa completa; poner el cero, la tuerca de cerca;
// equilibrar y regresar las pesitas al 0, los brazos de lado (con la lupa); los de tocar el tubo o los brazos, desde la mesa
const VISTA_PASO = { cero_cerca: "completa", cero: "dinamometro", colgar: "completa", ver_cerca: "completa", al_platillo: "completa",
  equilibrar: "balanza", cerca_balanza: "completa", regresar: "completa", colgar_laton: "completa", ver_cerca2: "completa",
  al_platillo2: "completa", equilibrar2: "balanza", cerca_balanza2: "completa", quitar: "completa", guardar: "balanza" };
// Tlamatini (misterio y predicciones) y Amatl (cuaderno): docs/amatl-tlamatini.md
let T = null, C = null;
function prepararMotores() {
  C = crearCuaderno({ datos: L.datos, boton: $("resumen-cuaderno"), aviso: (t) => { if ($("aviso").hidden) aviso(t, 3000); } });   // no tapa un aviso de la práctica
  hallar = crearHallazgos({ C, lienzo: renderer.domElement, alt: "La mesa con el dinamómetro, la balanza y los cilindros", reglas: {
    mismo_tamano: [(s) => s.tabla.aluminio?.peso != null && s.tabla.laton?.peso != null, (s) => [["Aluminio", `${s.tabla.aluminio.peso} N`], ["Latón", `${s.tabla.laton.peso} N`]]],
    casi_diez: [(s) => s.respuesta_razon != null, (s) => [["Peso ÷ masa", `${s.respuesta_razon} N por kilogramo`]]],
    limite: [(s) => s.sobrecarga, () => [["Qué pasó", "El disco pegó en el tope: la escala llega a 5 N"]]],
  } });
  T = crearTlamatini(L.datos.tlamatini, { derivar: L.derivar, recordar: "dinamometro", cambio,
    alGuardar: (r) => C.guardar({ tipo: "medicion", titulo: r.pregunta, datos: [["Predijiste", r.predijiste], ["Pasó", r.paso ?? "no se alcanzó a ver"]] }) });
}
// Amatl: lo que midió bien y lo que descubrió van solos a su cuaderno
let hallar = (_s) => {};
const guardadas = {};                                // por objeto, lo último que se guardó: no se repite la misma medición
function alCuaderno(id) {
  const f = E.tabla[id]; if (f?.peso == null || f?.masa == null) return;
  const clave = `${f.peso}|${f.masa}`; if (guardadas[id] === clave) return;
  guardadas[id] = clave;
  C.guardar({ tipo: "medicion", titulo: `Peso y masa: ${NOMBRE[id].toLowerCase()}`, datos: [["Peso", `${f.peso} N`], ["Masa", `${f.masa} g`], ["Peso ÷ masa", `${(f.peso / (f.masa / 1000)).toFixed(1)} N por kilogramo`]] });
}
const misterio = () => T.misterio({ alInvestigar: () => abrirGuia(true) });
function prepararKit() {
  LECTURA = L.errores.filter((e) => e.al_responder && e.f);
  const contados = L.errores.filter((e) => e.f && e.cuenta).map((e) => e.id);
  sesion = crearSesion("dinamometro-sesion-v1", contados);
  window.__sesion = sesion;
  ERRORES = vigilarErrores(L.errores.filter((e) => !e.al_responder), { sesion, alEntrar: alEntrarError });
  for (const p of L.guiame) {
    const fijo = p.control;
    p.control = DINAMICOS.has(p.id) ? (s) => controlDinamico(p.id, s) : () => (CONSECUENCIA.cero > performance.now() ? controlDinamico("cero", estado()) : fijo);
  }
  let pasoAntes = -1;
  prepararMotores();
  L.guiame = T.conPasos(L.guiame);
  GUIAME = crearGuiame({
    pasos: L.guiame, sesion, arranque: L.arranqueGuia, aplicar: (a) => empezarDe(a),
    responder: (variable, v) => responder(variable, v),
    listo: "Mediste como en el laboratorio: el dinamómetro en cero, el peso en newtons, la masa en la balanza y todo de vuelta en cero. Cada 100 g pesan casi 1\u00a0N.",
    alListo: () => { if (!tListo) { GUIAS_LISTAS++; tListo = setTimeout(() => { tListo = 0; if (GUIAME.G.paso >= L.guiame.length) abrirGuia(false); }, AVISO_MS); } },
    alCambiarPaso: (k) => {
      if (k === pasoAntes) return;
      pasoAntes = k;
      const v = VISTA_PASO[L.guiame[k]?.id];
      if (v && (v !== vistaNormal || orbitado)) setTimeout(() => { if (GUIAME.G.paso === k && E.modo === "normal" && !REC.activo) irA(v); }, 600);
    },
  });
  GUIAME.llenarLista();
  RES = crearResaltado({ partes, parteDe, parteEn, camara, lienzo: renderer.domElement, escena: $("escena"), zonaLibre,
    titulo: () => fichaActual?.f[0] || "", activo: () => E.modo === "normal", cambio, grosor: 0.0009 });
  const BIEN = {
    peso_hierro: (ms) => `Pusiste el cero antes de medir y el hierro pesa ${E.respuesta_peso} N (${Math.round(ms / 1000)}\u00a0s).`,
    masa_sin_balanza: (ms) => `${E.respuesta_masa} g sin balanza: el peso ÷ 9.8 da los kilogramos (${Math.round(ms / 1000)}\u00a0s).`,
  };
  const retos = L.retos.filter((r) => r.condiciones.length && r.condiciones.every((c) => c.f)).map((r) => retoDeDatos(r, {
    empezar: () => { if (GUIAME.G.activa) abrirGuia(false); irA("completa"); cambio(); },
    // si el reto pide escribir, su tarjeta ya trae el texto: el aviso lo repetía y en cel tapaba la tuerca del cero 4.5 s
    alEmpezar: (x) => { if (!x.datos.pide) aviso(`¡Reto! ${x.datos.texto}`); mostrarCampoReto(); cambio(); },
    bien: BIEN[r.id] || "¡Reto logrado!",
    fueraDeTiempo: "Se acabó el tiempo. Recuerda: cero antes de colgar, disco quieto y la escala de la izquierda (N).",
  }));
  PRUEBA = crearPrueba({
    preguntas: L.preguntas, retos, sesion, abrirResumen, vibrar, barajar: true, aplicar: (a) => empezarDe(a),
    perfecto: "¡Perfecto! Ahora demuéstralo en la mesa.", repaso: "Repasa con «Conocer» o sigue con el reto práctico.",
  });
}
let retoCampoDe = null;
function mostrarCampoReto() {                        // en un reto: la tarjeta con el campo para escribir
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
function abrirResumen(v = true) {
  $("resumen").hidden = !v;
  if (!v) return;
  const d = sesion.datos(), rs = d.respuestas || [];
  const filas = filasResumen(d, L.resumenErrores.filter(([id]) => L.errores.some((e) => e.id === id && e.f)), L.preguntas.length);
  const bien = (q, tol) => rs.filter((x) => x.que === q && Math.abs(x.dif) <= (x.reto === "masa_sin_balanza" ? MARGEN_RETO_G : tol)).length;
  filas.push(["Pesos escritos / bien", rs.some((x) => x.que === "peso") ? `${rs.filter((x) => x.que === "peso").length} / ${bien("peso", 0.05)}` : "—"]);
  filas.push(["Masas escritas / bien", rs.some((x) => x.que === "masa") ? `${rs.filter((x) => x.que === "masa").length} / ${bien("masa", 0.2)}` : "—"]);
  llenarResumen($("resumen-lista"), filas);
  $("resumen-ok").focus();
}
function abrirGuia(v = true) {
  if (v && E.conocer) modoConocer(false);              // un panel a la vez (11 dic, Gato): Guíame cierra «Conocer»
  clearTimeout(tListo); tListo = 0;
  limpiarAvisos();
  GUIAME.reiniciar(v);
  $("pasos").hidden = !v;
  $("b-guia").setAttribute("aria-pressed", String(v));
  if (v) { $("ficha").hidden = true; $("pista").hidden = true; RES.quitar(); irA("completa"); }
  else $("pista").hidden = false;
  cambio();
}
function guiaDelPaso(s) {
  const a = GUIAME.actual(s);
  if (!a) return null;
  return { control: a.control, id: a.paso.id, texto: `Paso ${a.n} de ${a.de} · ${a.texto}` };
}
// Conocer: las copias del cilindro y la pesa comparten la ficha del cilindro; las tres pesitas, la de 100 g
let ultimoToque = null;
const ALIAS = { balanza_jinete_500g: "balanza_jinete_100g", balanza_jinete_10g: "balanza_jinete_100g", balanza_soporte_platillo: "balanza_platillo",
  balanza_tornillo_cero: "balanza_brazo", balanza_escala_cero: "balanza_fiel", soporte_pinza_mariposa: "soporte_pinza", soporte_varilla: "soporte_pinza", soporte_base: "soporte_pinza",
  dinamometro_argolla: "dinamometro_tubo" };
const esFicha = (n) => FICHAS.some((f) => f.nodo === n);
function parteDe(o) { while (o) { const n = ALIAS[o.name] || o.name; if (esFicha(n)) return n; if (o.userData?.id) return "dinamometro_cilindro"; o = o.parent; } return null; }
function parteEn(ev) {
  rayo(ev);
  const h = rc.intersectObjects([...tocables, ...zonas], false).find((x) => visibleDe(x.object));
  if (!h) return null;
  let o = h.object, n = null;
  while (o && !n) {
    if (o.userData?.id) n = "dinamometro_cilindro";
    else if (esFicha(ALIAS[o.name] || o.name)) n = ALIAS[o.name] || o.name;
    else if (o.userData?.nombre === "gancho") n = "dinamometro_indicador";
    else if (o.userData?.nombre === "cero") n = "dinamometro_cero";
    else if (/^jinete_/.test(o.userData?.nombre || "")) n = "balanza_jinete_100g";
    if (!n) o = o.parent;
  }
  if (!n) return null;
  ultimoToque = h.object;
  return n;
}
function apuntarParte(n) {                           // el objeto que se tocó (o el aluminio) para la ficha del cilindro
  if (n !== "dinamometro_cilindro") { partes[n] = N[n]; return; }
  let o = ultimoToque, id = null; while (o && !id) { id = o.userData?.id; o = o.parent; }
  partes[n] = OB[id || "aluminio"].g;
}
function ficha(n, f = FICHAS.find((x) => x.nodo === n)) {
  if (E.modo !== "normal" || !f) return;
  fichaActual = f;
  apuntarParte(f.nodo);
  llenarFicha(f.f);
  $("pista").hidden = true; $("conocer-banda").hidden = true;   // la ficha abierta ya dice qué hacer: la banda vuelve al cerrarla
  RES.quitar(); RES.seleccionar(f.nodo);
  $("etiqueta").textContent = f.f[0];
}
function modoConocer(v = !E.conocer) {
  if (v && GUIAME.G.activa) abrirGuia(false);          // un panel a la vez: «Conocer» cierra Guíame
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
  ultimoToque = null;
  ficha(f.nodo, f);
  $("rec-num").textContent = `${REC.i + 1} de ${FICHAS.length}`;
  $("rec-ant").disabled = REC.i === 0; $("rec-sig").disabled = REC.i === FICHAS.length - 1;
  const caja = RES.caja(), c = caja.getCenter(new THREE.Vector3()), tam = Math.min(0.2, caja.getSize(new THREE.Vector3()).length());
  orbitado = false;
  viajar({ p: c.clone().addScaledVector(new THREE.Vector3(0.35, 0.45, 1.1).normalize(), Math.max(distPara(Math.max(tam * 0.55, 0.025)) * 1.35, 0.12)), t: c }, 900);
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
  let abajo = zc.left > r.left + r.width / 2 || zc.height === 0 ? r.height : Math.min(r.height, zc.top - r.top - 8);
  if (!LUPA_EL.hidden) abajo = Math.min(abajo, LUPA_EL.getBoundingClientRect().top - r.top - 8);
  return { r, arriba: arriba > r.height * 0.6 ? 0 : arriba, abajo: Math.max(abajo, arriba + 60) };
}

// ---------------------------------------------------------------- la lupa del brazo de 10 g (en la vista de la balanza)
const LUPA_EL = document.createElement("canvas");
// vigías (kit/lienzo-seguro.js): la lupa de la balanza es un dibujo sobre fondo claro y la vista 3D siempre tiene la mesa; si alguna
// queda en negro o vacía, se avisa en pantalla (una vez)
const vigia = vigilarNegro({ nombre: "la lupa de la balanza", lienzo: () => LUPA_EL,
  debeVerse: () => !LUPA_EL.hidden && LUPA_EL.getBoundingClientRect().width > 0, detalle: () => `lado ${LUPA_EL.width}×${LUPA_EL.height}` });
const vista3d = vigilarVista3d({ nombre: "la vista 3D de el dinamómetro", lienzo: () => renderer.domElement, debeVerse: () => $("cargando").hidden });
LUPA_EL.id = "lupa"; LUPA_EL.className = "lupa"; LUPA_EL.hidden = true; LUPA_EL.tabIndex = 0;
LUPA_EL.setAttribute("aria-label", "Lupa del brazo de adelante de la balanza: cada raya es 0.1 g. Arrastra de lado para mover la pesita fina; con las flechas ← → se mueve 0.1 g");
const tinta = "#1c2333", metal = "#d9d7d0", coral = "#d9694f";
let geoLupa = null;
function pintarLupa() {
  const r = LUPA_EL.getBoundingClientRect(), dpr = CAL.dprCampo();
  const W = Math.round((r.width || 360) * dpr), H = Math.round((r.height || 74) * dpr);
  if (LUPA_EL.width !== W || LUPA_EL.height !== H) { LUPA_EL.width = W; LUPA_EL.height = H; }
  const g = LUPA_EL.getContext("2d"), u = H / 74;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const ly = H * 0.62, lh = H * 0.62, lx0 = 6 * u, lx1 = W - 6 * u, c0 = limitar(E.jinete_10, 0.5, 9.5), ppg = (lx1 - lx0) / 1.2;
  geoLupa = { ppg: ppg / dpr };
  g.save();
  g.beginPath(); g.roundRect(lx0, ly - lh / 2, lx1 - lx0, lh, 10 * u); g.fillStyle = metal; g.fill(); g.strokeStyle = tinta; g.lineWidth = 1.6 * u; g.stroke(); g.clip();
  g.fillStyle = tinta; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `700 ${Math.round(14 * u)}px system-ui, sans-serif`;
  for (let k = Math.max(0, Math.ceil((c0 - 0.6) * 10 - 1e-9)); k <= Math.min(100, Math.floor((c0 + 0.6) * 10 + 1e-9)); k++) {
    const x = lx0 + (k / 10 - (c0 - 0.6)) * ppg, grande = k % 10 === 0, medio = k % 5 === 0;
    g.lineWidth = (grande ? 2.2 : 1.2) * u;
    g.beginPath(); g.moveTo(x, ly + lh / 2); g.lineTo(x, ly + lh / 2 - lh * (grande ? 0.38 : medio ? 0.32 : 0.24)); g.stroke();
    if (grande) g.fillText(String(k / 10), x, ly - lh * 0.09);
  }
  const x = lx0 + (E.jinete_10 - (c0 - 0.6)) * ppg;
  g.fillStyle = coral; g.beginPath(); g.moveTo(x - 6 * u, ly - lh / 2); g.lineTo(x + 6 * u, ly - lh / 2); g.lineTo(x, ly - lh / 2 + 9 * u); g.closePath(); g.fill(); g.stroke();
  g.restore();
  g.font = `700 ${Math.round(11 * u)}px system-ui, sans-serif`; g.fillStyle = "#3d4558"; g.textAlign = "left"; g.textBaseline = "alphabetic";
  g.fillText("Lupa del brazo de adelante: cada raya es 0.1 g", lx0 + 2 * u, 12 * u);
}
function conectarLupa() {
  let arr = null;
  LUPA_EL.addEventListener("pointerdown", (ev) => { arr = { x: ev.clientX, pid: ev.pointerId }; CT.tomar("jinete_10"); try { LUPA_EL.setPointerCapture(ev.pointerId); } catch { /* sintéticos */ } });
  LUPA_EL.addEventListener("pointermove", (ev) => { if (!arr || ev.pointerId !== arr.pid) return; CT.empujar("jinete_10", (arr.x - ev.clientX) / geoLupa.ppg); arr.x = ev.clientX; });
  const fin = (ev) => { if (arr && ev.pointerId === arr.pid) { arr = null; CT.soltar("jinete_10"); cambio(); } };
  LUPA_EL.addEventListener("pointerup", fin); LUPA_EL.addEventListener("pointercancel", fin);
  LUPA_EL.addEventListener("keydown", (e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); moverPesa("jinete_10", E.jinete_10 + (e.key === "ArrowRight" ? 0.1 : -0.1)); } });
}

// ---------------------------------------------------------------- toques en el 3D
const rc = new THREE.Raycaster(), pt = new THREE.Vector2();
function rayo(ev) {
  const r = renderer.domElement.getBoundingClientRect();
  pt.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
  rc.setFromCamera(pt, camara);
}
function visibleDe(o) { for (; o; o = o.parent) if (!o.visible) return false; return true; }
function bajoElDedo(ev) {
  rayo(ev);
  for (const h of rc.intersectObjects([...tocables, ...zonas], false)) {
    if (!visibleDe(h.object)) continue;
    const n = toqueDe(h.object);
    if (!n) continue;
    if (n.startsWith("obj_")) return { control: "obj", id: n.slice(4), punto: h.point };
    return { control: n, punto: h.point };
  }
  return null;
}
function aPantalla(v) {
  const r = renderer.domElement.getBoundingClientRect(), q = v.clone().project(camara);
  return { x: r.left + (q.x + 1) / 2 * r.width, y: r.top + (1 - q.y) / 2 * r.height };
}
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function pxPorMetro(p) {                              // cuántos px mide 1 m a esa profundidad
  const a = aPantalla(p), b = aPantalla(p.clone().add(new THREE.Vector3(0, 0.01, 0)));
  return Math.max(1, dist(a, b) * 100);
}
let gesto = null;
const plano = new THREE.Plane(), pArr = new THREE.Vector3();
function planoFrente(p) {                             // plano vertical por p, de frente a la cámara
  const n = camara.position.clone().sub(p).setY(0).normalize();
  plano.setFromNormalAndCoplanarPoint(n, p);
}
function gramosBajo(c, ev) {                           // en qué gramo de su brazo está el dedo
  const n = N[PESAS[c].nodo]; n.updateMatrixWorld(true);
  plano.setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 0, 1).applyQuaternion(brazo.getWorldQuaternion(new THREE.Quaternion())), n.getWorldPosition(new THREE.Vector3()));
  rayo(ev);
  return rc.ray.intersectPlane(plano, pArr) ? (brazo.worldToLocal(pArr.clone()).x - 0.035) / 0.18 * PESAS[c].max : null;
}
function conectarToques() {
  const el = renderer.domElement;
  el.addEventListener("pointerdown", (ev) => {
    if (CAM?.pasando()) return;   // kit/camara.js: dos dedos sobre una pieza son un pellizco de la cámara (24 dic)
    if (E.modo !== "normal" || gesto) return;
    const h = E.conocer ? null : bajoElDedo(ev);
    if (!h) { gesto = { conocer: true, x0: ev.clientX, y0: ev.clientY, pid: ev.pointerId }; return; }
    gesto = { ...h, x0: ev.clientX, y0: ev.clientY, movio: false, t0: performance.now(), pid: ev.pointerId, x: ev.clientX };
    if (h.control === "cero" || h.control.startsWith("jinete_")) CT.tomar(h.control);
    if (h.control.startsWith("jinete_")) gesto.g = gramosBajo(h.control, ev);
    controles.enabled = false;
    try { el.setPointerCapture(ev.pointerId); } catch { /* eventos sintéticos */ }
    cambio();
  });
  el.addEventListener("pointermove", (ev) => {
    if (!gesto || gesto.conocer || ev.pointerId !== gesto.pid) return;
    const dx = ev.clientX - gesto.x0, dy = ev.clientY - gesto.y0;
    if (!gesto.movio && Math.hypot(dx, dy) > 8) {
      gesto.movio = true;
      // M13: con algo colgado, la zona del gancho tapa la argolla: hacia un lado o arriba se lleva el objeto; hacia abajo se jala
      if (gesto.control === "gancho" && E.colgado !== "nada" && dy < Math.abs(dx)) { gesto.control = "obj"; gesto.id = E.colgado; }
      if (gesto.control === "obj") {
        const o = OB[gesto.id];
        gesto.modo = "mover";
        if (gesto.modo === "mover") { o.anim = null; planoFrente(o.g.position.clone()); rayo(ev); rc.ray.intersectPlane(plano, pArr); gesto.desfase = o.g.position.clone().sub(pArr); gesto.de = o.lugar; }
      }
      if (gesto.control === "gancho") gesto.modo = "jalar";
      if (gesto.modo === "jalar") { gesto.ppm = pxPorMetro(puntoGancho()); CT.tomar("jalon"); }
    }
    if (!gesto.movio) return;
    if (gesto.control === "cero") { CT.empujar("cero", (gesto.x - ev.clientX) / 45); gesto.x = ev.clientX; }
    else if (gesto.modo === "jalar") CT.empujar("jalon", Math.max(0, dy) / gesto.ppm / M_POR_N - CT.valor("jalon"));
    else if (gesto.control === "obj" && gesto.modo === "mover") {
      rayo(ev);
      if (rc.ray.intersectPlane(plano, pArr)) { const o = OB[gesto.id]; o.g.position.copy(pArr.add(gesto.desfase)); o.g.position.y = Math.max(0, o.g.position.y); cambio(); }
    } else if (gesto.control.startsWith("jinete_")) {
      const g = gramosBajo(gesto.control, ev);
      if (g !== null && gesto.g !== null) CT.empujar(gesto.control, g - gesto.g);
      gesto.g = g ?? gesto.g;
    }
  });
  const soltar = (ev) => {
    if (!gesto || ev.pointerId !== gesto.pid) return;
    const g = gesto; gesto = null; controles.enabled = true;
    if (g.modo === "jalar") { soltarJalon(); return; }
    if (g.control === "obj" && g.modo === "mover") { soltarObjeto(g.id, ev.clientX, ev.clientY); return; }
    if (g.control === "cero" || g.control?.startsWith("jinete_")) CT.soltar(g.control);      // la muesca más cercana la jala (Maitl)
    cambio();
    if (g.movio || Math.hypot(ev.clientX - g.x0, ev.clientY - g.y0) > 8) return;
    if (g.conocer) { const p = parteEn(ev); if (p && E.conocer) ficha(p); return; }
    tocar(g);
  };
  el.addEventListener("pointerup", soltar);
  el.addEventListener("pointercancel", (ev) => {      // un gesto cancelado (pellizco) no es un toque: suelta la pieza sin tocarla
    if (!gesto || ev.pointerId !== gesto.pid) return;
    if (gesto.movio) { soltar(ev); return; }
    const c = gesto.control; gesto = null; controles.enabled = true;
    if (c === "cero" || c?.startsWith("jinete_")) CT.soltar(c);
    cambio();
  });
}
function soltarObjeto(id, x, y) {                    // ¿dónde soltó el objeto que arrastraba?
  const o = OB[id], p = { x, y }, pc = aPantalla(o.g.position.clone().setY(o.g.position.y + o.alto));
  const g = aPantalla(puntoGancho()), pl = aPantalla(puntoPlatillo());
  const rG = Math.max(46, pxPorMetro(puntoGancho()) * 0.03), rP = Math.max(54, pxPorMetro(puntoPlatillo()) * 0.075);
  let r = null;
  if ((dist(p, g) < rG || dist(pc, g) < rG) && o.lugar !== "gancho") r = ponerEn(id, "gancho");
  else if (dist(p, pl) < rP && o.lugar !== "platillo") r = ponerEn(id, "platillo");
  else if (o.lugar === "mesa" || (dist(p, g) >= rG && dist(p, pl) >= rP)) r = ponerEn(id, o.lugar === "gancho" && dist(p, g) < rG ? "gancho" : o.lugar === "platillo" && dist(p, pl) < rP ? "platillo" : "mesa");
  else r = ponerEn(id, o.lugar);
  if (typeof r === "string") { aviso(r, 3500); ponerEn(id, o.lugar === "mesa" ? "mesa" : o.lugar, { sonido: false }); }
}
function tocar(g) {                                   // un toque (sin arrastrar) sobre una pieza
  if (g.control === "obj") {
    const o = OB[g.id];
    if (o.lugar !== "mesa") aMesa(g.id);
    else aviso(`Arrastra ${DEL[g.id]} hasta el gancho del dinamómetro o hasta el platillo de la balanza.`, 3500);
  } else if (g.control === "tubo") irA("dinamometro");
  else if (g.control === "brazo" || g.control.startsWith("jinete_")) irA("balanza");
  else if (g.control === "cero") aviso("La tuerca se gira: arrastra el dedo de lado sobre ella.", 3000);
  else if (g.control === "gancho") aviso(E.colgado === "nada" ? "Arrastra un objeto hasta aquí para colgarlo, o jala el gancho hacia abajo." : "Jala el gancho hacia abajo para sentir el resorte; para descolgar, toca el objeto.", 3000);
}

// ---------------------------------------------------------------- tabla de resultados y material
function abrirTabla(v = true) {
  $("tabla").hidden = !v;
  if (!v) return;
  const c = (t) => { const td = document.createElement("td"); td.textContent = t; return td; };
  $("tabla-filas").replaceChildren(...OBJ.map((id) => {
    const f = E.tabla[id] || {}, tr = document.createElement("tr"); tr.dataset.objeto = id;
    const razon = f.peso != null && f.masa ? (f.peso / (f.masa / 1000)).toFixed(1) : null;
    tr.append(c(NOMBRE[id]), c(f.peso != null ? `${f.peso} N` : "—"), c(f.masa != null ? `${f.masa} g` : "—"), c(razon ? `${razon} N/kg` : "—"));
    return tr;
  }));
  const n = E.objetos_medidos;
  $("tabla-nota").textContent = n === 0 ? "Cuelga un objeto, lee su peso y pésalo en la balanza: aquí se anota. Si no estás en Guíame, escríbelo aquí abajo." : n < 2 ? "Mide otro objeto: ¿el que tiene más masa pesa más?" : "Mira la última columna: siempre da casi lo mismo (9.8). Peso = masa (kg) × 9.8.";
  // la gráfica: peso contra masa, con la recta de 9.8 N/kg
  const pts = OBJ.map((id) => E.tabla[id]).filter((f) => f?.peso != null && f?.masa != null);
  const W = 300, H = 170, x0 = 38, y0 = 140, sx = (W - x0 - 12) / 250, sy = (y0 - 14) / 2.5;
  const ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg"); svg.setAttribute("viewBox", `0 -14 ${W} ${H + 14}`);
  const el = (t, a, txt) => { const e = document.createElementNS(ns, t); for (const [k, v] of Object.entries(a)) e.setAttribute(k, v); if (txt) e.textContent = txt; svg.append(e); return e; };
  el("line", { x1: x0, y1: y0, x2: W - 8, y2: y0, stroke: "#1c2333" }); el("line", { x1: x0, y1: y0, x2: x0, y2: 8, stroke: "#1c2333" });
  for (let m = 0; m <= 250; m += 50) el("text", { x: x0 + m * sx, y: y0 + 14, "text-anchor": "middle" }, String(m));
  for (let p = 0; p <= 2.5; p += 0.5) el("text", { x: x0 - 6, y: y0 - p * sy + 4, "text-anchor": "end" }, String(p));
  el("text", { x: W - 8, y: y0 + 28, "text-anchor": "end" }, "masa (g)"); el("text", { x: 4, y: -3 }, "peso (N)");
  if (pts.length) el("line", { x1: x0, y1: y0, x2: x0 + 250 * sx, y2: y0 - 2.45 * sy, stroke: "#d9694f", "stroke-dasharray": "4 3" });
  for (const f of pts) el("circle", { cx: x0 + f.masa * sx, cy: y0 - f.peso * sy, r: 4.5, fill: "#3b4a8c" });
  $("tabla-grafica").replaceChildren(svg);
  // fuera de Guíame: anotar aquí
  const viejo = $("tabla-anotar"); if (viejo) viejo.remove();
  if (!GUIAME?.G.activa && !PRUEBA?.reto.activo) {
    const caja = document.createElement("div"); caja.id = "tabla-anotar"; caja.className = "tabla-anotar";
    if (E.colgado !== "nada") caja.append(campoRespuesta({ etiqueta: `Peso ${DEL[E.colgado].replace(/^el /, "del ").replace(/^la /, "de la ")}`, unidad: "N", boton: "Anotar" }, (x) => responder("respuesta_peso", x)));
    if (E.en_platillo !== "nada") caja.append(campoRespuesta({ etiqueta: `Masa ${DEL[E.en_platillo].replace(/^el /, "del ").replace(/^la /, "de la ")}`, unidad: "g", boton: "Anotar" }, (x) => responder("respuesta_masa", x)));
    if (caja.children.length) $("tabla-nota").after(caja);
  }
}
function abrirCajon(v = true) {
  $("cajon").hidden = !v;
  if (!v) return;
  const boton = (id, nombre, nota, f) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "laminilla"; b.dataset.accion = id;
    const t = document.createElement("strong"); t.textContent = nombre;
    const d = document.createElement("span"); d.className = "laminilla-ve"; d.textContent = nota;
    b.append(t, d);
    b.addEventListener("click", () => { const r = f(); if (typeof r === "string") aviso(r, 3500); abrirCajon(false); });
    return b;
  };
  $("cajon-lista").replaceChildren(
    ...OBJ.map((id) => boton(`colgar-${id}`, `Colgar: ${NOMBRE[id].toLowerCase()}`, "Del gancho del dinamómetro.", () => ponerEn(id, "gancho"))),
    ...OBJ.map((id) => boton(`platillo-${id}`, `Al platillo: ${NOMBRE[id].toLowerCase()}`, "En el centro del platillo.", () => ponerEn(id, "platillo"))),
    boton("mesa", "Todo a la mesa", "Descuelga y vacía el platillo.", todoAMesa),
    boton("cero-mas", "Tuerca: bajar el disco", "Gira la tuerca 0.2 mm.", () => moverCero(E.cero_mm + 0.2)),
    boton("cero-menos", "Tuerca: subir el disco", "Gira la tuerca 0.2 mm.", () => moverCero(E.cero_mm - 0.2)),
    boton("jalar", "Jalar el gancho 1 N", "Y soltar.", () => { jalar(1); setTimeout(soltarJalon, 700); }),
    ...[["jinete_500", "500 g", 100], ["jinete_100", "100 g", 10], ["jinete_10", "10 g", 0.1]].flatMap(([c, nom, paso]) => [
      boton(`${c}-mas`, `Pesa de ${nom}: →`, `Una muesca (${paso} g) a la derecha.`, () => moverPesa(c, E[c] + paso)),
      boton(`${c}-menos`, `Pesa de ${nom}: ←`, `Una muesca (${paso} g) a la izquierda.`, () => moverPesa(c, E[c] - paso)),
    ]),
  );
  $("cajon-cerrar").focus();
}

// ---------------------------------------------------------------- rótulos (nombres de los objetos y la escala iluminada)
const ROTULOS = [];
function prepararRotulos() {
  for (const id of OBJ) { const el = document.createElement("span"); el.className = "rotulo"; el.textContent = CORTO[id]; $("rotulos").append(el); ROTULOS.push({ el, id }); }
  const esc = document.createElement("span"); esc.className = "rotulo escala"; esc.textContent = "Newtons (N) →"; $("rotulos").append(esc); ROTULOS.push({ el: esc, id: "escala" });
  /** @type {any} */ ($("rotulos")).__cuerpos = () => [cajaEnPantalla(N.balanza)];      // un nombre corrido hasta la balanza parecía lo que marcaba (paso 11, a 360; lo vio G)
}
/** lo que ocupa un aparato en la ventana, por las esquinas de la caja de cada malla @param {any} o */
function cajaEnPantalla(o) {
  const r = renderer.domElement.getBoundingClientRect(), c = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity }, v = new THREE.Vector3();
  o.traverse((/** @type {any} */ m) => {
    if (!m.isMesh) return; if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox;
    for (let i = 0; i < 8; i++) {
      v.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).applyMatrix4(m.matrixWorld).project(camara); if (v.z >= 1) continue;
      const x = r.left + (v.x + 1) / 2 * r.width, y = r.top + (1 - v.y) / 2 * r.height; c.x0 = Math.min(c.x0, x); c.x1 = Math.max(c.x1, x); c.y0 = Math.min(c.y0, y); c.y1 = Math.max(c.y1, y);
    }
  });
  return c;
}
/** ¿el objeto se ve de verdad? Con la mesa girada puede quedar fuera de cuadro o detrás de la balanza, y su nombre señalaba otra cosa (lo vio G, 25 dic).
 *  Un rayo a su centro, a lo más cinco veces por segundo y solo si la cámara o los objetos cambiaron */
const A_LA_VISTA = { clave: "", t: -1e9, si: {} }, alCentro = new THREE.Vector3();
function aLaVista(t) {
  const clave = [...camara.position.toArray(), ...camara.quaternion.toArray()].map((n) => n.toFixed(4)).join() + OBJ.map((id) => OB[id].lugar + !!OB[id].anim).join();
  if (clave === A_LA_VISTA.clave || t - A_LA_VISTA.t < 200) return A_LA_VISTA.si;
  A_LA_VISTA.clave = clave; A_LA_VISTA.t = t;
  for (const id of OBJ) {
    OB[id].g.getWorldPosition(alCentro).y += OB[id].alto * 0.45; const q = alCentro.project(camara);
    A_LA_VISTA.si[id] = false; if (q.z >= 1 || Math.abs(q.x) > 0.8 || Math.abs(q.y) > 0.97) continue;      // pegado a la orilla casi no se ve, y su nombre caía sobre la balanza
    pt.set(q.x, q.y); rc.setFromCamera(pt, camara); const h = rc.intersectObjects(tocables, false).find((x) => visibleDe(x.object));
    A_LA_VISTA.si[id] = !!h && toqueDe(h.object) === `obj_${id}`;
  }
  return A_LA_VISTA.si;
}
function colocarRotulos(t) {
  const r = renderer.domElement.getBoundingClientRect(), b = $("escena").getBoundingClientRect();
  const ver = E.modo === "normal" && !REC.activo, vista = ver && orbitado ? aLaVista(t) : null;
  for (const x of ROTULOS) {
    let p = null;
    if (x.id === "escala") { if (CONSECUENCIA.escala > t) p = new THREE.Vector3(D.x - 0.016, yDisco(), D.z + 0.012); }
    else if (OB[x.id].lugar === "mesa" && !OB[x.id].anim && !(gesto?.id === x.id && gesto.modo === "mover")) p = OB[x.id].casa.clone().setZ(MESA_Z + 0.016);
    const q = p?.clone().project(camara);
    const dentro = q && q.z < 1 && Math.abs(q.x) < 1.05 && Math.abs(q.y) < 1.05;
    x.el.hidden = !ver || !dentro || (x.id !== "escala" && (vista ? !vista[x.id] : vistaNormal !== "completa"));
    if (!x.el.hidden) {
      const px = r.left - b.left + (q.x + 1) / 2 * r.width, py = r.top - b.top + (1 - q.y) / 2 * r.height;
      x.x = px; x.y = py;
      if (x.id === "escala") llevarRotulo(x.el, px, py, "translate(-100%, -50%)");
    }
  }
  // 12 dic (revisión a 360 px): «Aluminio» y «Latón» se encimaban. Los nombres se acomodan de arriba abajo: cada uno se queda
  // dentro del lienzo y baja lo necesario para no tapar a los ya puestos (como en pH y la prensa; mientras llega el del kit)
  const puestos = [];
  for (const x of ROTULOS.filter((k) => !k.el.hidden && k.id !== "escala").sort((p, q) => p.y - q.y || p.x - q.x)) {
    const w = x.el.offsetWidth || 60, h = x.el.offsetHeight || 16;
    let cx = Math.min(Math.max(x.x, w / 2 + 4), b.width - w / 2 - 4), y = x.y;
    if (Math.abs(cx - x.x) > 12) { x.el.hidden = true; continue; }   // su objeto casi no se ve: el nombre quedaba en la orilla, sobre otra cosa
    const choque = () => puestos.find((p) => Math.abs(p.cx - cx) < (p.w + w) / 2 + 3 && y < p.y + p.h + 2 && y + h > p.y - 2);
    if (x.id === "pesa_100" && choque()) { cx = Math.min(x.x + 10 + w / 2, b.width - w / 2 - 4); y = x.y - h; }   // la última de la fila: su nombre cabe a la derecha
    for (let k = 0; k < 8; k++) { const choca = choque(); if (!choca) break; y = choca.y + choca.h + 3; }
    puestos.push({ cx, y, w, h });
    llevarRotulo(x.el, cx, y);
    // si cae sobre un botón o el aviso, kit/rotulos-auto.js lo mueve a un lugar libre; se esconde solo si no hay ninguno (Gato, 25 dic)
  }
}

// ---------------------------------------------------------------- UI y ciclo
function textoEstado(s) {
  if (!NOMBRE[s.colgado] && s.colgado !== "nada") return "Cargando…";
  const g = s.colgado === "nada" ? "Gancho vacío" : `Colgado: ${NOMBRE[s.colgado].toLowerCase()}`;
  const p = s.en_platillo === "nada" ? "platillo vacío" : `en el platillo: ${NOMBRE[s.en_platillo].toLowerCase()}`;
  return `${g} · ${p}`;
}
let tAnt = 0;
function cuadro(t) {
  const dt = Math.min(100, t - (tAnt || t)); tAnt = t;
  if (CAM && E.modo === "normal") CAM.revisar(t);
  if (viaje) {
    const k = Math.min(1, (t - viaje.t0) / viaje.dur), e = suave(k);
    camara.position.lerpVectors(viaje.p0, viaje.p1, e);
    const meta = new THREE.Vector3().lerpVectors(viaje.q0, viaje.q1, e);
    controles.target.copy(meta); camara.lookAt(meta);
    if (k >= 1) viaje = null;
    sucio = true;
  } else if (E.modo === "normal" && controles?.update()) sucio = true;
  // la cámara nunca baja de la mesa (mono de A, 17 dic: con dos y tres dedos llegó a quedar abajo de la mesa)
  if (camara.position.y < 0.01) { ponerCamara({ p: camara.position.clone().setY(0.01), t: controles.target }); sucio = true; }
  if (TLA?.cuadro(t)) sucio = true;                  // cambio de nivel: entra en un cuadro sin dedo
  if (L && (moviendose() || CONSECUENCIA.escala > t || CONSECUENCIA.cero > t || CONSECUENCIA.jinetes > t)) sucio = true;
  if (!sucio) return;
  sucio = false;
  actualizarModelo(t, dt);
  if (GUIAME) {
    const s = estado();
    ERRORES.revisar(s);
    GUIAME.evaluar(s);
    guiaActual = GUIAME.G.activa ? guiaDelPaso(s) : null;
    if (!GUIAME.G.activa && !PRUEBA.reto.activo) {     // fuera de Guíame, las consecuencias también señalan
      if (CONSECUENCIA.cero > t && !s.cero_ok) guiaActual = { control: controlDinamico("cero", s) };
      else if (CONSECUENCIA.jinetes > t) guiaActual = { control: pesaQueFalta(s) };
    }
  }
  const s = estado();
  $("estado").textContent = textoEstado(s);
  const control = E.modo === "normal" ? guiaActual?.control : null;
  const senal = control === "ver_dinamometro" && vistaNormal === "dinamometro" ? "leer_dinamometro" : control;      // de cerca se lee el disco: el contorno del resorte tapaba el 0 y sus rayas
  for (const [c, r] of Object.entries(realces)) { const ver = senal === c; for (const m of r.mallas) m.visible = ver; }
  SENAL?.apuntar(control && !REC.activo ? apuntes[senal] || realces[senal]?.mallas : null, { lado: senal === "leer_dinamometro" ? "izquierda" : "arriba" });      // al leer entra de lado: de arriba tapaba el resorte y las rayas (aprobado por Gato el 25 dic)
  if (RES?.actual()) RES.material.uniforms.uGrosor.value = 0.0009 + 0.0005 * (0.5 + 0.5 * Math.sin(t / 260));
  uAtenuar.value = RES?.actual() && E.modo === "normal" ? 1 : 0;
  const lupa = vistaNormal === "balanza" && !REC.activo && E.modo === "normal";
  if (LUPA_EL.hidden === lupa) { LUPA_EL.hidden = !lupa; $("escena").classList.toggle("con-lupa", lupa); }
  if (lupa) { try { pintarLupa(); } catch (err) { reportar(err, "pintar la lupa"); } vigia(); }
  pintarEscena();
  if (E.modo === "normal") hallar({ ...s, tabla: E.tabla });
  CAL.cuadro(t);
  vista3d(t);
  SENAL?.colocar();
  RES?.colocar();
  colocarRotulos(t);
  if (RES?.actual()) sucio = true;
}

// ---------------------------------------------------------------- arranque
let iniciado = false;
function iniciar() {
  if (iniciado) return;
  iniciado = true;
  $("b-sonido").hidden = false; $("portada").hidden = true; $("escena").hidden = false; ponerFondo();
  $("lienzo").appendChild(renderer.domElement);
  $("escena").append(LUPA_EL);
  ajustar();
  new ResizeObserver(() => { ajustar(); CAM?.limites(); if (E.modo === "normal" && !orbitado && !viaje) ponerCamara(poseVista(vistaNormal)); pintarEscena(); }).observe($("lienzo"));      // aquí mismo: el cuadro de esta vuelta ya se había dibujado
  controles = new OrbitControls(camara, renderer.domElement);
  Object.assign(controles, { enableDamping: true, enablePan: false, minDistance: 0.07, maxDistance: 3, maxPolarAngle: 1.45, rotateSpeed: 0.8 });
  controles.addEventListener("start", () => { orbitado = true; });
  SENAL = crearSenal({ contenedor: $("escena"), camara, lienzo: renderer.domElement });
  CAM = crearCamara({ camara, controles, lienzo: renderer.domElement, mallas: () => tocables, volver: () => irA("completa"),
    lejos: () => { const p = poseVista("completa"); return p.p.distanceTo(p.t); },
    marco: true, cambio, activo: () => E.modo === "normal" && !viaje && !gesto, libre: (ev) => !bajoElDedo(ev) && !(E.conocer && parteEn(ev)) });
  irA("completa", true);
  conectarToques(); conectarLupa();
  const sinModelo = (e) => { $("cargando").textContent = "No se pudo cargar la mesa."; registrarError(e); };
  crearPintor(new GLTFLoader().setMeshoptDecoder(MeshoptDecoder));
  Promise.all([TLA.empezar(), datosPrevios]).then(([, datos]) => {
    L = datos;
    window.__dinamometro.L = L;
    MASA = Object.fromEntries(L.datos.constantes.objetos.map((o) => [o.id, o.masa_g]));
    PAGINA0 = { ...E };
    FICHAS = L.datos.partes.map((p) => ({ key: p.nodo, nodo: p.nodo, f: [p.nombre, p.para_que, p.como, p.error] }));
    prepararModelos();
    prepararRotulos();
    prepararKit();
    empezarDe(null);
    $("cargando").hidden = true;
    irA("completa", true);
    cambio();
    document.dispatchEvent(new Event("dinamometro-listo"));
    bienvenida({ clave: "dinamometro-bienvenida-v1", tarjetas: [
      { dibujo: "girar", titulo: "Gíralo y acércate", texto: "Arrastra con un dedo para darle la vuelta a la mesa. Con dos dedos la acercas o la alejas. Si te pierdes, toca dos veces o «Ver todo»." },
      { dibujo: "mover", titulo: "Se usa con tu mano", texto: "Arrastra un cilindro hasta el gancho del dinamómetro o hasta el platillo de la balanza. Toca el tubo para leerlo de cerca." },
      { dibujo: "guia", titulo: "¿Primera vez? Toca «Guíame»", texto: "Te dice qué pieza tocar, paso a paso, y una flecha te la señala." },
    ], alCerrar: misterio });
  }).catch(sinModelo);
  renderer.setAnimationLoop((t) => { try { cuadro(t); } catch (err) { registrarError(err); sucio = true; } });
}
function registrarError(err) { reportar(err, "dinamometro"); }      // aviso en pantalla, una vez por error (kit/aviso-error.js)

// botones
$("empezar").addEventListener("click", iniciar);
document.querySelectorAll("#vistas button").forEach((b) => b.addEventListener("click", () => irA(b.dataset.vista)));
$("b-ocular").addEventListener("click", () => irA(E.colgado === "nada" && E.en_platillo !== "nada" ? "balanza" : vistaNormal === "dinamometro" ? "balanza" : "dinamometro"));
$("b-tabla").addEventListener("click", () => abrirTabla(true));
$("tabla-cerrar").addEventListener("click", () => abrirTabla(false));
$("b-laminilla").addEventListener("click", () => abrirCajon());
$("cajon-cerrar").addEventListener("click", () => abrirCajon(false));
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
$("ficha-cerrar").addEventListener("click", () => { if (REC.activo) salirRecorrido(); else { $("ficha").hidden = true; RES.quitar(); $("conocer-banda").hidden = !E.conocer; } });
$("b-prueba").addEventListener("click", () => PRUEBA?.abrir(true));
$("prueba-cerrar").addEventListener("click", () => { PRUEBA?.abrir(false); mostrarCampoReto(); });
$("resumen-ok").addEventListener("click", () => abrirResumen(false));
$("resumen-cerrar").addEventListener("click", () => abrirResumen(false));
$("resumen-nueva").addEventListener("click", () => { sesion.reiniciar(); T.olvidar(); abrirResumen(true); });
$("aviso-cerrar").addEventListener("click", limpiarAvisos);
$("b-sonido").addEventListener("click", () => { const on = alternarSonido(); $("b-sonido").dataset.activo = String(on); $("b-sonido").setAttribute("aria-label", on ? "Silenciar" : "Activar sonido"); });
addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!$("tabla").hidden) abrirTabla(false); else if (!$("cajon").hidden) abrirCajon(false);
});
// el reto termina (logrado o no) desde la prueba: la tarjeta del campo se va
new MutationObserver(() => mostrarCampoReto()).observe($("reto-reloj"), { attributes: true, attributeFilter: ["hidden"] });

// solo para capturas y pruebas automáticas
window.__dinamometro = {
  sonda3d: () => { renderer.render(escena, camara); return vista3d(performance.now(), true).ultima; },
  info: () => ({ tri: renderer.info.render.triangles, llamadas: renderer.info.render.calls }),
  campoDebe: () => vigia.debe(),
  E, OB, DISCO, FIEL, estado, empezarDe, ponerEn, aMesa, todoAMesa, moverCero, jalar, soltarJalon, moverPesa, responder,
  abrirGuia, abrirTabla, abrirCajon, modoConocer, ficha, abrirRecorrido, irA, irParte, abrirResumen, aviso,
  tlamatini: () => T, cuaderno: () => C, ollin: () => F.mundo(), tla: () => TLA, maitl: () => ({ estados: Object.fromEntries(CT.ids.map((id) => [id, CT.estado(id)])), revisar: CT.revisar() }),
  guia: () => ({ activa: GUIAME?.G.activa, paso: GUIAME?.G.paso, de: L?.guiame.length, id: L?.guiame[GUIAME?.G.paso]?.id || null, control: guiaActual?.control || null }),
  prueba: () => PRUEBA, reto: () => PRUEBA?.actual()?.id, sesion: () => JSON.parse(JSON.stringify(sesion.datos())), seleccion: () => RES?.actual()?.nombre || null,
  fichas: () => FICHAS.length, vista: () => vistaNormal, guiasListas: () => GUIAS_LISTAS, viajando: () => !!viaje,
  quieto: () => !viaje && E.indicador_quieto && E.fiel_quieto && !OBJ.some((id) => OB[id].anim) && !gesto,
  puntoQue(p, sirve) {                            // un punto cerca de p donde el dedo sí agarra lo que se busca
    for (let r = 0; r <= 60; r += 3) for (let a = 0; a < (r ? 12 : 1); a++) {
      const x = Math.round(p.x + r * Math.cos(a * Math.PI / 6)), y = Math.round(p.y + r * Math.sin(a * Math.PI / 6));
      if (document.elementFromPoint(x, y) !== renderer.domElement) continue;
      const h = bajoElDedo({ clientX: x, clientY: y });
      if (h && sirve(h)) return { x, y };
    }
    return null;
  },
  // centro en pantalla de lo que se toca: obj:<id>, cero, tubo, gancho, jinete_500|100|10, brazo, platillo, punto_gancho
  pantalla(que) {
    camara.updateMatrixWorld(); escena.updateMatrixWorld(true);
    const [q, id] = que.split(":");
    if (q === "obj") { const o = OB[id]; return this.puntoQue(aPantalla(o.g.position.clone().setY(o.g.position.y + o.alto * 0.45)), (h) => h.control === "obj" && h.id === id); }
    if (q === "cero") return this.puntoQue(aPantalla(tuerca.getWorldPosition(new THREE.Vector3())), (h) => h.control === "cero");
    if (q === "tubo") return this.puntoQue(aPantalla(tubo.localToWorld(new THREE.Vector3(0, -0.06, 0))), (h) => h.control === "tubo");
    if (q === "gancho") return this.puntoQue(aPantalla(puntoGancho().add(new THREE.Vector3(0, 0.008, 0))), (h) => h.control === "gancho");
    if (q.startsWith("jinete_")) return this.puntoQue(aPantalla(N[PESAS[q].nodo].getWorldPosition(new THREE.Vector3())), (h) => h.control === q);
    if (q === "brazo") return this.puntoQue(aPantalla(brazo.localToWorld(new THREE.Vector3(0.1, 0.012, 0.022))), (h) => h.control === "brazo");
    if (q === "platillo") return aPantalla(puntoPlatillo());
    if (q === "punto_gancho") return aPantalla(puntoGancho());
    if (q === "pesa_g") { const c = id; const n = N[PESAS[c].nodo]; return aPantalla(brazo.localToWorld(new THREE.Vector3(0.035 + 0.18 * (E[c] / PESAS[c].max), n.position.y, n.position.z))); }
    if (q === "pesa_en") { const [c, g] = id.split("="); const n = N[PESAS[c].nodo]; return aPantalla(brazo.localToWorld(new THREE.Vector3(0.035 + 0.18 * (+g / PESAS[c].max), n.position.y, n.position.z))); }
    return null;
  },
  lupa: () => (LUPA_EL.hidden ? null : { r: LUPA_EL.getBoundingClientRect().toJSON(), ppg: geoLupa?.ppg }),
  bajo: (x, y) => bajoElDedo({ clientX: x, clientY: y }),
  // ¿se ve lo que pide el paso? (pruebas, estándar §3): el punto de la pieza dentro del lienzo, que el dedo la agarre ahí,
  // sin botón encima, y la punta de la flecha sobre su silueta (con 40 px de holgura arriba)
  aLaVista() {
    const c = E.modo === "normal" ? guiaActual?.control : null;
    if (!c) return null;
    const id = c.startsWith("obj_") ? c.slice(4) : null;
    const que = id ? `obj:${id}` : { ver_dinamometro: "tubo", ver_balanza: "brazo" }[c] || c;
    const pieza = id ? OB[id].g : { ver_dinamometro: tubo, ver_balanza: brazo, cero: tuerca }[c] || (PESAS[c] && N[PESAS[c].nodo]);
    if (!pieza) return null;
    const p = this.pantalla(que);
    const r = renderer.domElement.getBoundingClientRect();
    if (!p) return { id: guiaActual.id, c, dentro: false, tocable: false, libre: false, flecha: null };
    const h = bajoElDedo({ clientX: p.x, clientY: p.y });
    const dentro = p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom;
    const tocable = !!h && (id ? h.control === "obj" && h.id === id : h.control === ({ ver_dinamometro: "tubo", ver_balanza: "brazo" }[c] || c));
    const libre = document.elementFromPoint(p.x, p.y) === renderer.domElement;
    const caja = new THREE.Box3().setFromObject(pieza), q = new THREE.Vector3();
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    camara.updateMatrixWorld();
    for (let i = 0; i < 8; i++) {
      q.set(i & 1 ? caja.max.x : caja.min.x, i & 2 ? caja.max.y : caja.min.y, i & 4 ? caja.max.z : caja.min.z).project(camara);
      const sx = r.left + (q.x + 1) / 2 * r.width, sy = r.top + (1 - q.y) / 2 * r.height;
      x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy);
    }
    const f = SENAL?.el && !SENAL.el.hidden ? SENAL.el.getBoundingClientRect() : null;
    const deLado = f && Math.abs(parseFloat(SENAL.el.style.getPropertyValue("--giro")) + 90) < 1;      // de lado, la punta es su orilla derecha, menos los 10 px que sobran en su dibujo
    const punta = f && (deLado ? { x: f.right - 10, y: f.top + f.height / 2 } : { x: f.left + f.width / 2, y: f.bottom });
    const flecha = !punta ? null : deLado ? punta.x >= x0 - 40 && punta.x <= x0 && punta.y >= y0 - 14 && punta.y <= y1 + 14 : punta.x >= x0 - 12 && punta.x <= x1 + 12 && punta.y >= y0 - 40 && punta.y <= y1;
    return { id: guiaActual.id, c, dentro, tocable, libre, flecha, punta: punta && [Math.round(punta.x), Math.round(punta.y)], pieza: [x0, y0, x1, y1].map(Math.round), x: Math.round(p.x), y: Math.round(p.y) };
  },
  // la orilla izquierda del tubo a la altura del disco, en pixeles de la página (0.0133 m: el radio de sus tapas en el modelo; la caja del grupo cuenta también lo que cuelga del gancho)
  pxPorN() { const c = new THREE.Vector3(), en = (/** @type {number} */ N) => { tubo.localToWorld(c.set(0, IND0 - M_POR_N * N, 0)).project(camara); return -c.y / 2 * renderer.domElement.getBoundingClientRect().height; }; return en(1) - en(0); },      // cuántos pixeles de la página mide 1 N de la escala
  bordeTubo() { const c = indicador.getWorldPosition(new THREE.Vector3()), r = renderer.domElement.getBoundingClientRect(); c.addScaledVector(new THREE.Vector3().setFromMatrixColumn(camara.matrixWorld, 0), -0.0133 * tubo.getWorldScale(new THREE.Vector3()).x).project(camara); return Math.round(r.left + (c.x + 1) / 2 * r.width); },
  listo: () => !!GUIAME, cambio, sonido: sonidoActivo,
  cam: () => camara.position.toArray().map((v) => +v.toFixed(5)),
  irPaso(k) { GUIAME.G.paso = k; GUIAME.G.marcados = k; cambio(); },
  camaraKit: () => CAM, ponerCam(p, t) { camara.position.set(...p); if (t) controles.target.set(...t); controles.update(); orbitado = true; cambio(); },
  objetivo: () => controles.target.toArray(),
};
if (CAPTURA && CAPTURA !== "frio") iniciar();            // «frio»: con la portada, como un arranque real
