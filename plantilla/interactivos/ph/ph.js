// Medir el pH de sustancias de casa, hecho con el kit (../kit/), como la balanza, el termómetro y la probeta. En la mesa:
// cinco frascos gotero atrás (gotero.glb: vinagre, limón, agua, agua con jabón y agua con bicarbonato), al frente el
// azulejo blanco donde va la tira, el envase de tiras, la carta de colores (tiras-ph.glb), el vaso chico con su gotero de
// plástico (para neutralizar) y el bote. Datos (partes, controles, Guíame, errores, preguntas y retos): ph.json, copia de
// plantilla/datos-instrumentos/ph.json, leído por ../kit/datos.js. Los pH salen de Ollin (mezclas.js).
//
// Se usa con la mano: tocar el envase saca una tira; tocar un frasco saca su gotero y lo pone sobre la tira (o sobre el
// vaso chico si no hay tira); tocar el gotero deja caer una gota (sostenerlo: gotas seguidas); la tira se colorea desde
// la gota. Tocar la tira abre la carta de cerca: se arrastra hasta el color más parecido y se anota ácido, neutro o
// básico. La tira usada se arrastra al bote. Para neutralizar: gotas de vinagre y de bicarbonato en el vaso chico
// (burbujas de CO₂) y se mide con el gotero de plástico hasta que la tira marque 7.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { crearCamara } from "../kit/camara.js";
import { crearSenal } from "../kit/senal.js";
import { bienvenida } from "../kit/bienvenida.js";
import { materialNPR, contorno, materialRealce, uSolVista, uAtenuar } from "../kit/npr.js";
import { alternarSonido, sonidoActivo, vibrar } from "../kit/sonido.js";
import { crearSonido } from "../kit/caquiztli.js";
const SON = crearSonido({ pieza: "ph" });
// la gota del gotero y la tira que sale del envase ya van por Caquiztli (antes, sonidos-piezas/sonidos.js)

import { cargarDatos } from "../kit/datos.js";
import { crearResaltado, llenarFicha } from "../kit/resaltado.js";
import { crearGuiame, crearTlamatini } from "../kit/guiame.js";
import { crearCuaderno } from "../kit/cuaderno.js";
import { crearPrueba, retoDeDatos } from "../kit/prueba.js";
import { crearSesion, filasResumen, llenarResumen, vigilarErrores } from "../kit/evidencia.js";
import { crearLiquido, materialMancha, mojar, pasoMancha, secarMancha } from "../kit/liquido.js";
import { conOrilla, orillaDe } from "../separacion/orilla.js";
import { indiceSustancias, colorDePH, mezclarColores } from "../kit/mezcla.js";
import { crearMezclas, phDeTira } from "./mezclas.js";
import { dibujarCarta, geometria, campoMasCercano, mezclarHex, NOMBRE_COLOR } from "./carta.js";
import { instalarAvisos, reportar } from "../kit/aviso-error.js";
import { vigilarNegro, vigilarVista3d } from "../kit/lienzo-seguro.js";
import { crearTlahcuilo } from "../kit/tlahcuilo.js";
import { leer as ajuste } from "../kit/ajustes.js";
import { conTintaLimpia } from "../separacion/tinta-deluxe.js";
import NIVELES from "./niveles.json" with { type: "json" };
import { crearCalidad, limitarTexturas, contornosChicos } from "../kit/calidad.js";
import { leerTacto } from "../kit/tacto.js";
import { crearControles, limitarVibracion, VIBRA } from "../kit/maitl-controles.js";
import datosTacto from "./tacto.json" with { type: "json" };
import { hojaEscala } from "./hoja.js";
instalarAvisos("ph");

const $ = (id) => document.getElementById(id);
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
const suave = (k) => k * k * (3 - 2 * k);
const CAPTURA = new URLSearchParams(location.search).get("captura");
const mesaPrevia = fetch(NIVELES.niveles.ligera.archivo).then((r) => { if (!r.ok) throw new Error("los modelos de la mesa"); return r.arrayBuffer(); });
const datosPrevios = cargarDatos("ph.json");
const sustanciasPrevias = fetch("sustancias.json").then((r) => r.json());
const cartaPrevia = fetch("tiras-ph.json").then((r) => r.json());

// ---------------------------------------------------------------- la mesa (metros; x a la derecha, z hacia el alumno)
const ORDEN = ["vinagre", "limon", "agua", "agua_jabonosa", "bicarbonato"];
const NOMBRE = { vinagre: "Vinagre", limon: "Limón", agua: "Agua", agua_jabonosa: "Agua con jabón", bicarbonato: "Bicarbonato", mezcla: "Vaso chico" };
const DEL = { vinagre: "el vinagre", limon: "el limón", agua: "el agua", agua_jabonosa: "el agua con jabón", bicarbonato: "el bicarbonato", mezcla: "la mezcla del vaso chico" };
const ROTULO = { vinagre: ["VINAGRE"], limon: ["JUGO DE", "LIMÓN"], agua: ["AGUA"], agua_jabonosa: ["AGUA CON", "JABÓN"], bicarbonato: ["AGUA CON", "BICARBO-", "NATO"] };
const GOTA = 0.05;                                   // mL (USP <1101>)
const FRASCO_X = [-0.1, -0.05, 0, 0.05, 0.1], FRASCO_Z = -0.06, FRASCO_ML = 20;
const AZ = { x: 0, z: 0.035, lado: 0.09, alto: 0.006 };            // azulejo blanco
const ENVASE = { x: 0.108, z: 0.03, r: 0.0125, alto: 0.07 };
const VASO = { x: -0.108, z: 0.068, r: 0.0125, alto: 0.04 };        // vaso chico
const BOTE = { x: -0.14, z: 0.12, r: 0.019, alto: 0.034 };          // a la orilla: no tapa el vaso chico
const CARTA = { x: 0.03, z: 0.125 };
const LECTURA_MAX = 30;                              // s

const E = {
  modo: "normal", conocer: false, tabla: {}, orden: [], fantasma: 0, escala: 0, gotas_desde_lectura: 0,
};
let PAGINA0 = null;
let L = null, S = {}, Q = null, CARTA_C = null;
const FR = {};                                       // por sustancia: { m, raiz, tapa, bulbo, gota, liq, contaminado, tinte, x }
const BURB = Array.from({ length: 36 }, () => ({ t0: 0, dur: 1, a: 0, r: 0, s: 1 })), ESPUMA = 26, M4 = new THREE.Matrix4();      // el burbujeo
const VC = { m: null, liq: null };                   // el vaso chico
const TIRA = { muestra: null, hex: null, hex2: null, mancha: false, tMojada: 0, gotas: 0 };

function estado() {
  const s = {};
  for (const k of Object.keys(L?.inicial || {})) if (k in E) s[k] = E[k];
  return L ? L.derivar(s) : s;
}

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
function poseVista(n) {
  const fija = (t, d, tam, cel) => { const tt = new THREE.Vector3(...t); return { p: tt.clone().addScaledVector(new THREE.Vector3(...d).normalize(), distPara(camara.aspect < 1 && cel || tam)), t: tt }; };
  if (n === "frascos") return fija([0, 0.045, -0.055], [0, 0.42, 1], 0.115, 0.105);
  if (n === "vaso") return fija([VASO.x + 0.004, 0.026, VASO.z], [0, 0.62, 1], 0.042, 0.036);
  if (n === "tira") return fija([0.01, 0.005, 0.06], [0, 1.25, 1], 0.085, 0.08);
  return fija([0, camara.aspect < 1 ? 0.012 : 0.02, 0.03], [0, 0.95, 1], 0.17, 0.142);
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

// ---------------------------------------------------------------- piezas
const partes = {}, tocables = [], zonas = [], realces = {}, apuntes = {};
let FICHAS = [], fichaActual = null;
let tiraNodo = null, matZona = null, matCuerpo = null, TIRA_LARGO = 0.07, ZONA_LARGO = 0.008;
let envase = null, tapaEnvase = null, bote = null, tirasBote = [], vaso = null, pipeta = null, gotaMalla = null, burbujas = null, charco = null;
const mat = (nombre, hex, tipo = "toon") => materialNPR({ name: nombre, userData: { cv_tipo: tipo, cv_hex: hex } });
function malla(geo, m, borde = 0.0006) { const x = new THREE.Mesh(geo, m); if (borde) contorno(x, borde); return x; }
const torno = (pts, seg = 28) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
const zonaToque = (geo, nombre, padre, pos) => { const z = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ visible: false })); if (pos) z.position.copy(pos); z.userData.nombre = nombre; padre.add(z); zonas.push(z); return z; };
function nombreDe(o) { while (o) { if (o.userData?.nombre) return o.userData.nombre; o = o.parent; } return null; }
// para tocar: solo los nombres de la mesa (las piezas internas del .glb del gotero se llaman gotero_frasco, gotero_bulbo…)
const TOCABLES = new Set(["tira", "envase", "envase_tapa", "pipeta", "carta", "vaso_chico", "bote", "azulejo"]);
const esDeLaMesa = (n) => TOCABLES.has(n) || ORDEN.some((id) => n === `frasco_${id}` || n === `gotero_${id}`);
function toqueDe(o) { while (o) { const n = o.userData?.nombre; if (n && esDeLaMesa(n)) return n; o = o.parent; } return null; }

function rotuloTextura(lineas) {                     // la etiqueta escrita del frasco
  const c = document.createElement("canvas"); c.width = 256; c.height = 200;
  const x = c.getContext("2d");
  x.fillStyle = "#f6f3ea"; x.fillRect(0, 0, 256, 200);
  x.fillStyle = "#1d2433"; x.textAlign = "center"; x.textBaseline = "middle";
  const px = lineas.length > 2 ? 46 : 54;
  x.font = `800 ${px}px system-ui, sans-serif`;
  lineas.forEach((l, i) => x.fillText(l, 128, 100 + (i - (lineas.length - 1) / 2) * px * 1.08, 236));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
function hacerEnvase() {                             // tubo de tiras: blanco, con tapa de color y una franja
  const g = new THREE.Group(); g.name = "envase"; g.userData.nombre = "envase";
  const cuerpo = malla(new THREE.CylinderGeometry(ENVASE.r, ENVASE.r, ENVASE.alto, 28), mat("envase_blanco", "F1EFE8"));
  cuerpo.position.y = ENVASE.alto / 2; g.add(cuerpo);
  const franja = malla(new THREE.CylinderGeometry(ENVASE.r + 0.0003, ENVASE.r + 0.0003, 0.012, 28, 1, true), mat("envase_franja", "6DB64A"), 0);
  franja.position.y = ENVASE.alto * 0.45; g.add(franja);
  const tapa = new THREE.Group(); tapa.userData.nombre = "envase_tapa";
  const t = malla(new THREE.CylinderGeometry(ENVASE.r + 0.0012, ENVASE.r + 0.0012, 0.012, 28), mat("envase_tapa", "E2554F")); t.position.y = 0.006; tapa.add(t);
  tapa.position.y = ENVASE.alto; g.add(tapa);
  zonaToque(new THREE.CylinderGeometry(0.019, 0.019, 0.018, 10), "envase_tapa", tapa, new THREE.Vector3(0, 0.006, 0));
  zonaToque(new THREE.CylinderGeometry(0.02, 0.02, ENVASE.alto + 0.02, 10), "envase", g, new THREE.Vector3(0, ENVASE.alto / 2, 0));
  g.position.set(ENVASE.x, 0, ENVASE.z);
  return { g, tapa };
}
function hacerBote() {
  const g = new THREE.Group(); g.name = "bote"; g.userData.nombre = "bote";
  const m = mat("bote", "8E9AA8");
  const pared = malla(new THREE.CylinderGeometry(BOTE.r, BOTE.r * 0.85, BOTE.alto, 28, 1, true), m); pared.position.y = BOTE.alto / 2;
  pared.material = pared.material.clone(); pared.material.side = THREE.DoubleSide; g.add(pared);
  const fondo = malla(new THREE.CircleGeometry(BOTE.r * 0.85, 28), mat("bote_fondo", "6F7B89"), 0); fondo.rotation.x = -Math.PI / 2; fondo.position.y = 0.001; g.add(fondo);
  zonaToque(new THREE.CylinderGeometry(BOTE.r * 1.15, BOTE.r * 1.15, BOTE.alto, 10), "bote", g, new THREE.Vector3(0, BOTE.alto / 2, 0));
  g.position.set(BOTE.x, 0, BOTE.z);
  return g;
}
function hacerVaso() {                               // vaso chico de vidrio (≈ 20 mL) y su líquido (interior cerrado: lo recorta el kit)
  const g = new THREE.Group(); g.name = "vaso_chico"; g.userData.nombre = "vaso_chico";
  const vidrio = new THREE.Mesh(torno([[0, 0], [VASO.r, 0], [VASO.r + 0.0004, VASO.alto], [VASO.r - 0.0011, VASO.alto], [VASO.r - 0.0013, 0.0016], [0, 0.0016]], 32), mat("vaso_chico_vidrio", "D6EAF7", "vidrio"));
  g.add(vidrio);
  const interior = new THREE.Mesh(torno([[0, 0.0017], [VASO.r - 0.0014, 0.0017], [VASO.r - 0.0012, VASO.alto - 0.0005], [0, VASO.alto - 0.0005]], 32));
  interior.name = "vaso_chico_liquido"; g.add(interior);
  zonaToque(new THREE.CylinderGeometry(VASO.r * 1.4, VASO.r * 1.4, VASO.alto, 10), "vaso_chico", g, new THREE.Vector3(0, VASO.alto / 2, 0));
  g.position.set(VASO.x, 0, VASO.z);
  return { g, interior };
}
function hacerPipeta() {                             // gotero de plástico de 3 mL (≈ 155 mm): origen en la punta
  const g = new THREE.Group(); g.name = "pipeta"; g.userData.nombre = "pipeta";
  const m = mat("pipeta_plastico", "EEF1F3");
  g.add(malla(torno([[0.0007, 0], [0.0011, 0], [0.0029, 0.014], [0.0029, 0.112], [0.0055, 0.118], [0.0075, 0.13], [0.0072, 0.145], [0.004, 0.152], [0, 0.153]]), m));
  for (let k = 1; k <= 3; k++) { const r = malla(new THREE.CylinderGeometry(0.00295, 0.00295, 0.0005, 16), mat("pipeta_raya", "7D8796"), 0); r.position.y = 0.03 + k * 0.012; g.add(r); }
  zonaToque(new THREE.CylinderGeometry(0.012, 0.012, 0.16, 10), "pipeta", g, new THREE.Vector3(0, 0.08, 0));
  return g;
}

// Tlahcuilo: los nodos existen desde el principio y la página trabaja con ellos; las mallas y los materiales los cuelga él, nivel por nivel.
// Aquí solo va lo que depende de las mallas de cada nivel. Lo que hace la página (envase, bote, vaso chico, gotero de plástico) va en «propios»
const propios = /** @type {any[]} */ ([]), delNivel = (o) => { for (; o; o = o.parent) if (o.userData.cvNivel) return o.userData.cvNivel; return null; };
const nodoDe = (o) => { for (; o; o = o.parent) if (o.name && partes[o.name] === o) return o.name; return ""; };
const realce = (/** @type {string} */ c) => (realces[c] ||= { material: materialRealce(), mallas: [], propias: [] });
function crearPintor(cargador) {
  // la zona y el papel de la tira cambian de color con la gota (kit: materialMancha); son los mismos en los tres niveles
  matZona = materialMancha(CARTA_C.papel_seco); matCuerpo = materialMancha(CARTA_C.papel_seco);
  const T = crearTlahcuilo({
    manifiesto: NIVELES, renderer: conTintaLimpia(renderer), escena, camara, calidad: CAL, previo: { ligera: mesaPrevia }, pedirCuadro: cambio,
    leer: (datos) => new Promise((ok, mal) => cargador.parse(datos, "", (g) => { limitarTexturas(g.scene, CAL.p.texturas); ok(g.scene); }, mal)),
    ocupado: () => !!gesto || !!viaje,
    grosor: (o, n) => (/_(liquido|gota|tira|zona)$/.test(n) ? 0 : 0.0006),
    cuerpoDe: (o) => { for (; o; o = o.parent) if (partes[o.name] === o) return o; return null; },
    sinJuntar: (o) => !delNivel(o) || /_(liquido|gota|tira|zona)$/.test(nodoDe(o)),
    alVestir(V) {
      Object.assign(V.datos, { tocables: [], realces: {}, etiquetas: {} });
      for (const o of V.mallas) {
        const n = nodoDe(o), tipo = o.material.userData?.tipo, id = n.match(/^frasco_(.+)_(frasco|liquido|tapa|bulbo|gota)$/)?.[1];
        if (/_(liquido|gota)$/.test(n)) { o.raycast = () => {}; if (n.endsWith("_liquido") && V.nivel !== "ligera") o.removeFromParent(); continue; }      // el líquido es uno solo: el de ligera
        if (/etiqueta$/.test(o.material.name)) V.datos.etiquetas[id] = o;
        if (/vidrio_ambar$/.test(o.material.name)) {                              // el ámbar se pinta encima, no tiñe lo de atrás: el lienzo es transparente y sobre la página se veía sin color
          const brillo = o.children.find((h) => h.material === o.material.userData.brillo); brillo?.removeFromParent();
          o.material = materialNPR({ name: "frasco_ambar", userData: { cv_tipo: "vidrio", cv_hex: String(o.material.userData.hex).replace("#", "") } });
        }
        if (V.nivel === "ligera" && tipo === "vidrio") for (const h of [...o.children]) if (h.userData.cvContorno) h.removeFromParent();      // a menos puntos, la silueta del vidrio salía en rayitas
        const zona = n === "tiras_ph_zona", tira = zona || n === "tiras_ph_tira"; if (tira) o.material = zona ? matZona : matCuerpo;
        V.datos.tocables.push(o);
        const c = tira ? "tira" : /etiqueta$/.test(o.material.name) ? "frasco_" + id : /_(tapa|bulbo)$/.test(n) && (tipo === "toon" || tipo === "metal") ? "gotero_" + id : "";
        if (c) { const r = contorno(o, 0.0015, realce(c).material); r.visible = false; r.renderOrder = 2; (V.datos.realces[c] ||= []).push(r); }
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
  for (const [c, r] of Object.entries(realces)) { for (const m of r.mallas) m.visible = false; r.mallas = [...(r.propias || []), ...(d.realces[c] || [])]; }
  const sel = RES?.actual()?.nombre; if (sel) { RES.quitar(); RES.seleccionar(sel); }
  // en deluxe la tinta se dibuja en pantalla para toda la escena: lo que hace la página guarda su contorno
  const conCasco = TLA.nivel !== "deluxe"; escena.traverse((o) => { if (o.userData.cvContorno && !delNivel(o) && !deRealce.has(o.material)) o.visible = conCasco; });
  if (conCasco) contornosChicos(escena, CAL.p.contornoMin);
  cambio();
}

function prepararModelos() {
  // la carta y la tira (la tira se suelta de su raíz para moverla por la mesa)
  const gT = partes.tiras_ph, carta = partes.tiras_ph_carta;
  gT.position.set(CARTA.x - carta.position.x, 0, CARTA.z - carta.position.z);
  gT.updateMatrixWorld(true);
  tiraNodo = partes.tiras_ph_tira; escena.attach(tiraNodo);
  tiraNodo.userData.nombre = "tira";
  carta.userData.nombre = "carta";
  // medidas de la tira: va desde su origen (la punta que se moja) hacia +x
  tiraNodo.rotation.set(0, 0, 0); tiraNodo.position.set(0, 0, 0); tiraNodo.updateMatrixWorld(true);
  const ct = new THREE.Box3().setFromObject(tiraNodo), cz = new THREE.Box3().setFromObject(partes.tiras_ph_zona);
  TIRA_LARGO = ct.max.x - ct.min.x; ZONA_LARGO = Math.max(0.004, cz.max.x - cz.min.x);
  zonaToque(new THREE.BoxGeometry(TIRA_LARGO + 0.012, 0.01, 0.026), "tira", tiraNodo, new THREE.Vector3((ct.min.x + ct.max.x) / 2, 0.004, 0));
  // los cinco frascos (el mismo gotero, cinco veces en el paquete), con su etiqueta escrita y su líquido
  ORDEN.forEach((id, i) => {
    const r = partes[`frasco_${id}`], p = Object.fromEntries(["frasco", "liquido", "tapa", "bulbo", "gota"].map((n) => [`gotero_${n}`, partes[`frasco_${id}_${n}`]]));
    p.gotero_liquido.traverse((o) => { if (o.isMesh && o.parent !== p.gotero_liquido) o.userData.suelta = true; }); { const m = /** @type {any[]} */ ([]); p.gotero_liquido.traverse((o) => { if (o.userData.suelta) m.push(o); }); if (m[0]) p.gotero_liquido.add(m[0]); }      // el líquido se queda en su nodo: el nivel no depende de la calidad
    r.position.set(FRASCO_X[i], 0, FRASCO_Z); r.userData.nombre = `frasco_${id}`; r.userData.id = id;
    p.gotero_tapa.userData.nombre = `gotero_${id}`; p.gotero_gota.visible = false;
    FR[id] = { m: Q.R[id], raiz: r, tapa: p.gotero_tapa, bulbo: p.gotero_bulbo, gota: p.gotero_gota, liquido: p.gotero_liquido, x: FRASCO_X[i], contaminado: false, tinte: null,
      tapa0: p.gotero_tapa.position.clone(), punta: -p.gotero_gota.position.y, nodos: p };
    zonaToque(new THREE.CylinderGeometry(0.021, 0.021, 0.085, 10), `frasco_${id}`, r, new THREE.Vector3(0, 0.0425, 0));
    zonaToque(new THREE.CylinderGeometry(0.011, 0.011, 0.05, 10), `gotero_${id}`, p.gotero_tapa, new THREE.Vector3(0, 0.012, 0));
  });
  // piezas que dibuja la página
  const az = malla(new THREE.BoxGeometry(AZ.lado, AZ.alto, AZ.lado), mat("azulejo", "FBFBF8"));
  az.position.set(AZ.x, AZ.alto / 2, AZ.z); az.userData.nombre = "azulejo"; escena.add(az);
  const mesa = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.002, 0.3), mat("mesa_ph", "C9CFD8"));
  mesa.position.set(0, -0.0011, 0.035); escena.add(mesa);
  ({ g: envase, tapa: tapaEnvase } = hacerEnvase()); escena.add(envase);
  bote = hacerBote(); escena.add(bote);
  const vv = hacerVaso(); vaso = vv.g; escena.add(vaso);
  pipeta = hacerPipeta(); escena.add(pipeta);
  gotaMalla = new THREE.Mesh(new THREE.SphereGeometry(0.0019, 12, 8), new THREE.MeshBasicMaterial({ color: "#6aa7d8" }));
  gotaMalla.visible = false; gotaMalla.raycast = () => {}; escena.add(gotaMalla);
  charco = new THREE.Mesh(new THREE.CircleGeometry(0.012, 24), new THREE.MeshBasicMaterial({ color: "#c9b46a", transparent: true, opacity: 0.45, depthWrite: false }));
  charco.rotation.x = -Math.PI / 2; charco.visible = false; charco.raycast = () => {}; escena.add(charco);
  // burbujas del vaso chico (CO₂)
  // claras por dentro y azules en la orilla: así se ven sobre el vaso claro
  burbujas = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0008, 14, 10), new THREE.ShaderMaterial({ transparent: true, depthWrite: false,
    vertexShader: "varying vec3 n, v; void main() { vec4 p = modelViewMatrix * instanceMatrix * vec4(position, 1.); n = normalMatrix * mat3(instanceMatrix) * normal; v = -p.xyz; gl_Position = projectionMatrix * p; }",
    fragmentShader: "varying vec3 n, v; void main() { vec3 N = normalize(n), V = normalize(v); float o = smoothstep(.35, .92, 1. - abs(dot(N, V))), b = smoothstep(.86, .97, dot(N, normalize(V + vec3(-.5, .7, .3)))); gl_FragColor = vec4(mix(vec3(.93, .98, 1.), vec3(.10, .36, .56), o) + b, mix(.42, .95, max(o, b))); }" }), BURB.length + ESPUMA);
  burbujas.count = 0; burbujas.raycast = () => {}; burbujas.renderOrder = 2; burbujas.frustumCulled = false;      // three mide una sola vez dónde están, cuando aún son cero, y ya no las dibujaba nunca
  vaso.add(burbujas);
  // materiales NPR del kit y contornos
  const mallas = [];
  for (const g of [envase, bote, vaso, pipeta]) g.traverse((o) => { if (o.isMesh && o.material?.visible !== false && !mallas.includes(o)) mallas.push(o); });
  for (const o of mallas) {
    if (o.parent?.isMesh && o.geometry === o.parent.geometry) continue;
    if (o === burbujas) continue;
    if (!o.material.isShaderMaterial && !o.material.userData?.tipo) o.material = materialNPR(o.material);
    const tipo = o.material.userData?.tipo;
    if (tipo === "liquido" || o.name === "vaso_chico_liquido") continue;
    propios.push(o);
    if (tipo === "toon" && !o.children.some((c) => c.isMesh && c.geometry === o.geometry)) contorno(o, 0.0006);
  }
  // etiquetas escritas
  for (const id of ORDEN) {
    const f = FR[id], alto = 0.024, yc = 0.0285, radio = 0.0168;               // sobre la etiqueta del modelo: radio 16.5 mm, de 12 a 42 mm de alto (con la tapa del gotero encima)
    const geo = new THREE.CylinderGeometry(radio, radio, alto, 24, 1, true, -0.62, 1.24);
    const r = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: rotuloTextura(ROTULO[id]), transparent: false }));
    r.position.set(0, yc, 0); r.rotation.y = 0; r.raycast = () => {};
    f.raiz.add(r); f.rotulo = r;
  }
  // líquidos: los frascos (con la tabla de gotero.json) y el vaso chico
  for (const id of ORDEN) {
    const f = FR[id];
    f.liq = conOrilla(crearLiquido(f.liquido, { tabla: L.datos.tabla_gotero || TABLA_GOTERO }), 4);
  }
  VC.liq = conOrilla(crearLiquido(vv.interior, {}));
  prepararRealces();
}
const TABLA_GOTERO = [[0, 0.0025], [5, 0.01074], [10, 0.01831], [15, 0.02588], [20, 0.03345], [25, 0.04102], [30, 0.04859]];

function prepararRealces() {
  const conContorno = (clave, raices, filtro = () => true) => {
    realce(clave);
    for (const raiz of raices) raiz.traverse((o) => {
      if (!o.isMesh || (o.parent?.isMesh && o.geometry === o.parent.geometry) || o.material?.visible === false) return;
      const t = o.material.userData?.tipo;
      if (t !== "toon" && t !== "metal" && t !== "mancha" || !filtro(o)) return;
      const c = contorno(o, 0.0015, realces[clave].material); c.visible = false; c.renderOrder = 2; realces[clave].propias.push(c);
    });
  };
  const marca = (padre, pos, tam = [0.02, 0.03, 0.02]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(...tam), new THREE.MeshBasicMaterial({ visible: false }));
    m.position.copy(pos); m.raycast = () => {};
    const porta = new THREE.Group(); porta.add(m); padre.add(porta);       // el kit sube al padre si es malla
    return m;
  };
  conContorno("envase", [envase], (o) => { let p = o; while (p && p !== tapaEnvase) p = p.parent; return !p; });
  conContorno("tapa", [tapaEnvase]); apuntes.tapa = [marca(tapaEnvase, new THREE.Vector3(0, 0.006, 0), [0.03, 0.012, 0.03])]; apuntes.envase = [marca(envase, new THREE.Vector3(0, ENVASE.alto * 0.6, 0))];
  apuntes.tira = [marca(tiraNodo, new THREE.Vector3(TIRA_LARGO * 0.55, 0.004, 0), [TIRA_LARGO * 0.6, 0.006, 0.012])];
  conContorno("pipeta", [pipeta]); apuntes.pipeta = [marca(pipeta, new THREE.Vector3(0, 0.13, 0))];
  conContorno("bote", [bote]);
  realce("vaso"); apuntes.vaso = [marca(vaso, new THREE.Vector3(0, VASO.alto * 0.6, 0))];
  for (const id of ORDEN) {
    const f = FR[id];
    apuntes[`frasco_${id}`] = [marca(f.raiz, new THREE.Vector3(0, 0.03, 0))];
    apuntes[`gotero_${id}`] = [marca(f.tapa, new THREE.Vector3(0, 0.03, 0), [0.015, 0.03, 0.015])];
  }
}

// ---------------------------------------------------------------- los goteros de los frascos
// pose: "cerrado" (en su frasco) · "fuera" (sobre la tira o el vaso) · "bajo" (la punta toca) · "otro" (en otro frasco)
const G = { id: null, pose: "cerrado", k: 1, de: null, a: null, t0: 0, dur: 450, activo: false, pend: 0, tSig: 0, tHold: 0, gota: null, sucio: null, otro: null };
const vT = new THREE.Vector3();
function puntoTira() {                               // centro de la zona que se moja, en el mundo
  tiraNodo.updateMatrixWorld(true);
  return tiraNodo.localToWorld(new THREE.Vector3(ZONA_LARGO * 0.5, 0.0004, 0));
}
const bocaVaso = () => new THREE.Vector3(VASO.x + 0.003, VASO.alto, VASO.z);
const sobreVaso = () => VC.liq?.nivel > 0 && VC.m.volumen > 0.004 ? VC.liq.nivel : 0.0017;
// posición local de la tapa (en su frasco) para que la punta quede en P (mundo)
function tapaPara(id, P) { const f = FR[id]; return new THREE.Vector3(P.x - f.x, P.y + f.punta, P.z - FRASCO_Z); }
function metaGotero(id, pose, sobre) {
  const f = FR[id];
  if (pose === "cerrado") return f.tapa0.clone();
  if (pose === "otro") { const o = FR[G.otro]; return new THREE.Vector3(o.x - f.x, f.tapa0.y + 0.006, 0); }
  const P = sobre === "la_tira" ? puntoTira() : bocaVaso();
  if (pose === "bajo") P.y = sobre === "la_tira" ? AZ.alto + 0.0012 : sobreVaso() - 0.004;
  else P.y += 0.022;
  return tapaPara(id, P);
}
function moverGotero(id, pose, sobre = E.gotero_sobre, dur = 450) {
  const f = FR[id];
  G.id = id; G.de = f.tapa.position.clone(); G.a = metaGotero(id, pose, sobre); G.pose = pose; G.k = 0; G.t0 = performance.now(); G.dur = dur;
  if (pose !== "cerrado") E.gotero_sobre = sobre;
  cambio();
}
// camino: sube derecho hasta sacar la pipeta, viaja arriba y baja (en coordenadas de su frasco)
function caminoGotero(de, a, k) {
  const alto = Math.max(de.y, a.y, 0.142);
  if (Math.abs(de.x - a.x) + Math.abs(de.z - a.z) < 0.002) return new THREE.Vector3().lerpVectors(de, a, suave(k));
  if (k < 0.3) { const e = suave(k / 0.3); return new THREE.Vector3(de.x, de.y + (alto - de.y) * e, de.z); }
  if (k < 0.72) { const e = suave((k - 0.3) / 0.42); return new THREE.Vector3(de.x + (a.x - de.x) * e, alto, de.z + (a.z - de.z) * e); }
  const e = suave((k - 0.72) / 0.28); return new THREE.Vector3(a.x, alto + (a.y - alto) * e, a.z);
}
const goteroQuieto = () => G.k >= 1;
const goteroListo = () => G.id && G.k >= 1 && G.pose === "fuera";

function sacarGotero(id, alterno = false) {           // tocar el frasco: su gotero sale (sobre la tira seca o el vaso)
  if (E.gotero_fuera !== "nada" && E.gotero_fuera !== id) {
    if (!alterno) { aviso(`Primero regresa el gotero ${DEL[E.gotero_fuera].replace(/^el /, "del ").replace(/^la /, "de la ")} a su frasco: toca ese frasco.`); return; }
    regresarGotero(E.gotero_fuera, true);
  }
  if (G.de && G.k < 1 && G.pose !== "cerrado") return;
  const sobre = E.tira === "seca" || (E.tira === "mojada" && TIRA.muestra && E.tira_de === id) ? "la_tira" : "el_vaso";
  E.gotero_fuera = id; SON.suena("gotero.asienta"); vibrar(6);
  moverGotero(id, "fuera", sobre);
}
function regresarGotero(id = G.id, rapido = false) {
  if (!id) return;
  const f = FR[id];
  if (G.sucio) {                                    // la punta tocó algo: se lo lleva al frasco
    Q.pasar("punta", id, 1); f.contaminado = true; f.tinte = G.sucio.tinte || f.tinte; G.sucio = null;
    contar();
  }
  if (rapido) { f.tapa.position.copy(f.tapa0); G.k = 1; G.pose = "cerrado"; G.de = null; G.id = null; }
  else moverGotero(id, "cerrado");
  G.activo = false; G.pend = 0; G.gota = null;
  E.gotero_fuera = "nada"; E.gotero_sobre = "nada"; E.punta_toco = false; E.gotero_cambiado = false;
  SON.suena("gotero.asienta"); cambio();
}
function goteroApretar(t = performance.now()) {      // dedo en el gotero: la gota empieza a formarse
  if (!goteroListo()) return;
  G.activo = true; G.pend = Math.max(G.pend, 1); G.tHold = t; G.tSig = t;
}
function goteroSoltar() { G.activo = false; cambio(); }
function goteroCancelar() { if (G.gota && G.gota.fase === "crece") { G.gota = null; FR[G.id].gota.visible = false; } G.activo = false; G.pend = 0; }
// Maitl (kit/maitl-controles.js, tacto.json). «punta»: cuánto le falta a la punta para tocar lo de abajo, en mm; baja con el dedo y el contacto
// es su tope. «carta»: el campo junto al que va la tira, con un clic en cada uno; el dedo y las flechas mueven el mismo.
const vibraMano = limitarVibracion(vibrar);
let calladaCarta = false;
const CT = crearControles(leerTacto(datosTacto).controles, {
  alCambiar(id) { if (id === "punta") cambio(); },
  alTope(id, lado) { if (id === "punta" && lado < 0) tocoLaPunta(); else if (id === "carta" && !calladaCarta) vibraMano(VIBRA.tope); },
  alMuesca(id) { if (id === "carta" && !calladaCarta) vibraMano(VIBRA.muesca); },
});
/** cuánto puede bajar la punta desde donde está (m) */
const recorridoPunta = () => metaGotero(G.id, "fuera", E.gotero_sobre).y - metaGotero(G.id, "bajo", E.gotero_sobre).y;
function tomarPunta() { const mm = recorridoPunta() * 1000; CT.limites("punta", 0, mm); CT.poner("punta", mm, { motivo: "reinicio" }); CT.tomar("punta"); }
/** cuánto ha bajado, en m; 0 si nadie la baja */
const bajada = () => (gesto?.modo === "bajar" ? recorridoPunta() - CT.valor("punta") / 1000 : 0);
/** px de pantalla por mm hacia arriba, donde está el gotero */
function pxPorMm() { const p = FR[G.id].tapa.getWorldPosition(new THREE.Vector3()), a = aPantalla(p), b = aPantalla(p.clone().setY(p.y + 0.02)); return Math.max(0.4, Math.hypot(a.x - b.x, a.y - b.y) / 20); }
function goteroBajar(v) {                            // arrastrar hacia abajo: la punta toca la tira o el líquido del vaso
  if (!goteroListo() && G.pose !== "bajo") return;
  if (v) { moverGotero(G.id, "bajo", E.gotero_sobre, 260); tocoLaPunta(); } else moverGotero(G.id, "fuera", E.gotero_sobre, 260);
}
function tocoLaPunta() {                             // se lleva un poco de lo que tocó
  E.punta_toco = true;
  const sobre = E.gotero_sobre;
  if (sobre === "el_vaso" && VC.m.volumen > 0) { Q.pasar("vaso", "punta", 0.1); G.sucio = { tinte: null }; }
  else if (sobre === "la_tira") { if (TIRA.muestra) Q.pasar("tira", "punta", 0.02); G.sucio = { tinte: TIRA.hex || CARTA_C.papel_seco }; mojarTira(E.gotero_fuera, 1); }
  vibrar(20);
}
function goteroEnOtro(otro) {                        // el gotero se metió en otro frasco: lo contamina
  const id = G.id, f = FR[otro];
  G.otro = otro; moverGotero(id, "otro", E.gotero_sobre, 500);
  setTimeout(() => {
    Q.pasar(id, otro, 0.3); f.contaminado = true; contar();
    E.gotero_cambiado = true; SON.suena("gotero.asienta"); cambio();
    setTimeout(() => { if (G.id === id && G.pose === "otro") { E.gotero_cambiado = false; moverGotero(id, "cerrado"); E.gotero_fuera = "nada"; E.gotero_sobre = "nada"; } }, 2600);
  }, 520);
}
function contar() { E.frascos_contaminados = ORDEN.filter((k) => FR[k].contaminado).length; }

// una gota que cae de la punta de un gotero (de frasco o de plástico) hasta la tira o el vaso
function soltarGota(origen, de, a, alLlegar, color) {
  G.gota = { fase: "cae", t0: performance.now(), de: de.clone(), a: a.clone(), dur: Math.max(160, 900 * Math.sqrt(Math.max(0.001, de.y - a.y))), alLlegar };
  gotaMalla.material.color.set("#" + mezclarHex(color || "8CC4EC", "4F86C6", 0.35));
}
function caeGota(id) {                               // del gotero de un frasco: a la tira o al vaso
  const f = FR[id];
  f.tapa.updateMatrixWorld(true);
  const de = f.gota.getWorldPosition(new THREE.Vector3());
  const sobre = E.gotero_sobre, a = sobre === "la_tira" ? puntoTira() : new THREE.Vector3(de.x, sobreVaso(), de.z);
  soltarGota(id, de, a, () => {
    if (sobre === "la_tira") { mojarTira(id, 1); SON.suena("gota.cae"); }
    else {
      Q.pasar(id, "vaso", GOTA);
      if (id === "vinagre") E.vaso_vinagre_gotas++;
      else if (id === "bicarbonato") { E.vaso_bicarbonato_gotas++; E.gotas_desde_lectura++; }
      SON.suena("gota.cae", { fuerza: 0.7 });
    }
    vibrar(4); E.respondio = false; cambio();
  }, colorDe(f.m));
}

// ---------------------------------------------------------------- la tira
// estado: ninguna (en el envase) → seca (en el azulejo) → mojada → anotada → al bote
const T = { pose: "envase", de: null, t0: 0, dur: 600, arr: null, a: null };
function poseTira(p) {
  if (p === "envase") return { p: new THREE.Vector3(ENVASE.x, ENVASE.alto - 0.01, ENVASE.z), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 2)) };
  if (p === "bote") return { p: new THREE.Vector3(BOTE.x - 0.02, 0.012 + tirasBote.length * 0.0006, BOTE.z), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.4, 0.15)) };
  return { p: new THREE.Vector3(AZ.x - TIRA_LARGO / 2, AZ.alto + 0.0003, AZ.z), q: new THREE.Quaternion() };
}
function moverTira(p, dur = 600, desde = null) {
  T.de = desde || { p: tiraNodo.position.clone(), q: tiraNodo.quaternion.clone() }; T.a = p; T.pose = p; T.t0 = performance.now(); T.dur = dur;
  cambio();
}
function nuevaTira() {                               // el envase: sale una tira nueva y se acuesta en el azulejo
  if (E.tira !== "ninguna") {
    aviso(E.tira === "seca" ? "Ya hay una tira nueva en el azulejo: ponle una gota." : "Primero tira la usada al bote: arrástrala hasta el bote, al frente a la izquierda.");
    return;
  }
  E.envase_cerrado = false; SON.suena("envase.abre");
  Object.assign(TIRA, { muestra: null, ph: null, hex: null, hex2: null, mancha: false, tMojada: 0, gotas: 0 }); Q.llenar("tira");
  Object.assign(E, { tira: "seca", tira_de: "nada", gotas_en_la_tira: 0, tiempo_mojada_s: 0, ph_de_la_tira: 0, posicion_en_la_carta: 0, sumergio: false, tira_reusada: false, zona_tocada: false, respondio: false, respuesta: "nada" });
  E.fantasma = 0; E.escala = 0;
  secarMancha(matZona); secarMancha(matCuerpo); pintarMancha(matZona, CARTA_C.papel_seco); pintarMancha(matCuerpo, CARTA_C.papel_seco);
  charco.visible = false;
  tiraNodo.visible = true;
  moverTira("azulejo", 650, poseTira("envase"));
  cambio();
}
function cerrarEnvase() { if (E.envase_cerrado) return; E.envase_cerrado = true; SON.suena("envase.cierra"); vibrar(6); cambio(); }
function pintarMancha(m, hex) { m.uniforms.uSeco.value.set("#" + hex); m.userData.hex = hex; }
// la gota cae en la tira: su color (el de la carta para su pH) avanza desde la punta; una segunda sustancia la mezcla
function mojarTira(id, n = 1) {
  if (E.tira === "ninguna") return;
  const de = id, ph = (id === "mezcla" ? VC.m : FR[id].m).ph();      // el papel toma el color de lo que le cae, en ese momento
  const hex = colorDePH(ph, CARTA_C);
  if (TIRA.muestra && E.tira_de !== de) {             // otra sustancia en una tira usada
    TIRA.hex2 = hex; E.tira_reusada = true; E.tiras_reusadas++;
    mojar(matZona, puntoTira(), mezclarHex(TIRA.hex, hex, 0.5), { radio: ZONA_LARGO * 1.3, dur: 1.2 });
  } else if (!TIRA.muestra) {
    TIRA.muestra = Q.R.tira; TIRA.ph = ph; TIRA.hex = hex; TIRA.tMojada = performance.now();
    E.tira_de = de; E.tira = "mojada";
    if (de === "mezcla") E.tiras_vaso++;
    mojar(matZona, puntoTira(), hex, { radio: ZONA_LARGO * 1.05, dur: 1.5 });
  }
  Q.pasar(id === "mezcla" ? "vaso" : id, "tira", n * GOTA);
  TIRA.gotas += n; E.gotas_en_la_tira = TIRA.gotas;
  if (TIRA.gotas > 3 && !E.tira_reusada) {           // chorro: se empapa, el color se corre por el papel y escurre
    mojar(matCuerpo, puntoTira(), hex, { radio: Math.min(TIRA_LARGO * 0.6, 0.006 * (TIRA.gotas - 2)), dur: 1.2 });
    charco.visible = true; charco.position.copy(puntoTira()).setY(AZ.alto + 0.0002); charco.position.z += 0.008;
    charco.material.color.set("#" + mezclarHex(hex, "FFFFFF", 0.4)); charco.scale.setScalar(0.6 + Math.min(1.4, TIRA.gotas * 0.12));
  }
  actualizarLecturaTira();
}
function actualizarLecturaTira() {
  E.ph_de_la_tira = !TIRA.muestra || E.tira_reusada || TIRA.gotas > 3 || TIRA.mancha ? 0 : phDeTira(TIRA.ph);
}
function tirarTira() {                               // al bote
  if (E.tira === "ninguna") return;
  if (E.modo === "ocular") cerrarCerca();
  moverTira("bote", 550);
  setTimeout(() => {
    // dentro del bote, recargada en la pared (asoma la punta de color)
    const s = new THREE.Mesh(new THREE.BoxGeometry(0.007, TIRA_LARGO * 0.8, 0.0004), mat("tira_usada", TIRA.hex || CARTA_C.papel_seco));
    const a = Math.random() * Math.PI * 2;
    s.position.set(BOTE.x + Math.cos(a) * BOTE.r * 0.35, TIRA_LARGO * 0.42, BOTE.z + Math.sin(a) * BOTE.r * 0.35);
    s.rotation.set(0, -a, -0.28); s.raycast = () => {}; escena.add(s); tirasBote.push(s);
    tiraNodo.visible = false;
  }, 560);
  Object.assign(E, { tira: "ninguna", tira_de: "nada", gotas_en_la_tira: 0, tiempo_mojada_s: 0, ph_de_la_tira: 0, posicion_en_la_carta: 0, sumergio: false, tira_reusada: false, zona_tocada: false, respondio: false });
  E.fantasma = 0; E.escala = 0; charco.visible = false;
  Object.assign(TIRA, { muestra: null, ph: null, hex: null, hex2: null, mancha: false, gotas: 0 }); Q.llenar("tira");
  if (G.id && E.gotero_sobre === "la_tira" && E.gotero_fuera !== "nada") moverGotero(G.id, "fuera", "el_vaso");
  SON.suena("tira.sale"); cambio();
}
function sumergirTira(id) {                          // la tira al frasco: el tinte se suelta y lo contamina
  const f = FR[id];
  T.pose = "frasco"; T.de = { p: tiraNodo.position.clone(), q: tiraNodo.quaternion.clone() };
  T.a = { p: new THREE.Vector3(f.x - 0.003, 0.02, FRASCO_Z), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -Math.PI / 2)) }; T.t0 = performance.now(); T.dur = 450;
  T.espera = true;
  setTimeout(() => {
    f.contaminado = true; f.tinte = TIRA.hex || "D98A3A"; contar();
    E.sumergio = true;
    if (TIRA.muestra && E.tira_de !== id) {           // ya traía otra: se mezclan, pero el error es sumergir (no se cuenta «reusar»)
      TIRA.hex2 = colorDePH(f.m.ph(), CARTA_C); mojar(matZona, puntoTira(), mezclarHex(TIRA.hex, TIRA.hex2, 0.5), { radio: ZONA_LARGO * 1.3, dur: 1.2 });
      actualizarLecturaTira();
    } else mojarTira(id, 2);
    SON.suena("tira.sumerge", { fuerza: 0.5 }); vibrar(25);
    setTimeout(() => { T.espera = false; moverTira("azulejo", 500); }, 700);
    cambio();
  }, 460);
}
function tocarZona(punto) {                          // el dedo tocó la punta que se moja: mancha naranja
  E.zona_tocada = true; TIRA.mancha = true;
  if (!TIRA.muestra) mojar(matZona, punto || puntoTira(), "E8852C", { radio: ZONA_LARGO * 0.6, dur: 0.8 });
  actualizarLecturaTira(); cambio();
}

// ---------------------------------------------------------------- el gotero de plástico del vaso chico
const P = { fase: "casa", t0: 0, dur: 0, de: null, a: null, cola: [] };
function posePipeta(p) {
  const casa = new THREE.Vector3(VASO.x - 0.004, 0.0035, VASO.z - 0.002), qCasa = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.12, 0, 0.16));
  if (p === "casa") return { p: casa, q: qCasa };
  if (p === "arriba") return { p: new THREE.Vector3(VASO.x, VASO.alto + 0.03, VASO.z), q: new THREE.Quaternion() };
  if (p === "carga") return { p: new THREE.Vector3(VASO.x, Math.max(0.0035, sobreVaso() - 0.006), VASO.z), q: new THREE.Quaternion() };
  const t = puntoTira(); t.y += 0.02;
  return { p: t, q: new THREE.Quaternion() };
}
function medirVaso() {                               // tocar el gotero de plástico: carga una gota del vaso y la pone en la tira
  if (P.fase !== "casa") return;
  if (VC.m.volumen < 0.04) { aviso("El vaso chico está vacío: primero pon gotas de vinagre (toca el frasco del vinagre)."); return; }
  if (E.tira === "ninguna") { aviso("Primero saca una tira nueva: toca el envase de tiras, al frente a la derecha."); return; }
  P.cola = ["arriba", "carga", "arriba", "tira", "gota", "arriba", "casa"]; sigPipeta();
}
function sigPipeta() {
  const sig = P.cola.shift();
  if (!sig) { P.fase = "casa"; cambio(); return; }
  if (sig === "gota") {
    pipeta.updateMatrixWorld(true);
    const de = pipeta.localToWorld(new THREE.Vector3(0, -0.001, 0));
    P.fase = "gota";
    soltarGota("pipeta", de, puntoTira(), () => { mojarTira("mezcla", 1); SON.suena("gota.cae"); vibrar(4); sigPipeta(); cambio(); }, colorDe(VC.m));
    return;
  }
  P.de = { p: pipeta.position.clone(), q: pipeta.quaternion.clone() }; P.a = posePipeta(sig); P.fase = sig; P.t0 = performance.now();
  P.dur = sig === "tira" ? 520 : sig === "casa" ? 420 : 300;
  if (sig === "carga") SON.suena("pipeta.carga", { fuerza: 0.3 });
  cambio();
}

// ---------------------------------------------------------------- color de una mezcla (para el líquido y la gota)
function colorDe(m) { return mezclarColores(Object.entries(m.mL).map(([k, v]) => [S[k]?.color || "8CC4EC", v])) || "8CC4EC"; }
function aparienciaDe(m, tinte) {
  const v = m.volumen; if (!(v > 0)) return { color: "8CC4EC", opacidad: 0.55 };
  let color = colorDe(m);
  if (tinte) color = mezclarHex(color, tinte, 0.55);
  const op = Object.entries(m.mL).reduce((a, [k, x]) => a + (S[k]?.opacidad ?? 0.55) * x, 0) / v;
  return { color, opacidad: Math.min(0.85, op + 0.12) };
}

// ---------------------------------------------------------------- cada cuadro: lo que se mueve
let tSonido = 0, tBurbuja = 0, tEspuma = 0, tReaccion = 0, espuma = 0, vivas = 0, cercaVaso = false, mirado = false, tCerca = 0, tSuelta = 0;
const alTocar = new THREE.Vector3();
SON.seguir("mezcla.burbujea", () => (performance.now() - tBurbuja < 300 ? 0.6 : 0));   // efervescencia: suena mientras se ven burbujas
function actualizarModelo(t, dt) {
  if (!tiraNodo) return;
  const h = dt / 1000;
  // los goteros: el que está fuera sigue su camino; el bulbo se aprieta mientras gotea
  for (const id of ORDEN) {
    const f = FR[id];
    if (G.id === id && G.de && G.k <= 1) {
      G.k = Math.min(1, (t - G.t0) / G.dur);
      f.tapa.position.copy(caminoGotero(G.de, G.a, G.k));
      if (G.pose === "fuera" && G.k >= 1) { f.tapa.position.copy(metaGotero(id, "fuera", E.gotero_sobre)); f.tapa.position.y -= bajada(); }      // la tira se movió, o el dedo lo baja
      if (G.k >= 1 && G.pose === "cerrado") { G.de = null; G.id = null; }
    }
    const aprieta = G.id === id && G.gota?.fase === "crece" ? 1 - 0.4 * Math.sin(Math.min(1, (t - G.gota.t0) / 140) * Math.PI) : 1;
    f.bulbo.scale.set(aprieta, 1, aprieta);
    f.liq.volumen = f.m.volumen; f.liq.actualizar();
    f.liq.pintar(aparienciaDe(f.m, f.tinte));
  }
  // la gota que se forma y cae
  const g = G.gota;
  if (g?.fase === "crece") {
    const f = FR[G.id]; f.gota.visible = true;
    const k = Math.min(1, (t - g.t0) / 140); f.gota.scale.setScalar(0.3 + 0.7 * k);
    if (k >= 1) { f.gota.visible = false; caeGota(G.id); }
  } else if (G.id) FR[G.id].gota.visible = false;
  if (G.gota?.fase === "cae") {
    const k = Math.min(1, (t - G.gota.t0) / G.gota.dur);
    gotaMalla.visible = true; gotaMalla.position.lerpVectors(G.gota.de, G.gota.a, k * k);
    if (k >= 1) { const fin = G.gota.alLlegar; G.gota = null; gotaMalla.visible = false; fin?.(); }
  }
  // la tira: sale del envase, va al bote, a un frasco, o se arrastra
  if (!T.arr && T.de) {
    const k = Math.min(1, (t - T.t0) / T.dur), e = suave(k), a = typeof T.a === "string" ? poseTira(T.a) : T.a;
    tiraNodo.position.lerpVectors(T.de.p, a.p, e); tiraNodo.position.y += Math.sin(k * Math.PI) * 0.03;
    tiraNodo.quaternion.slerpQuaternions(T.de.q, a.q, e);
    if (k >= 1) T.de = null;
  }
  tiraNodo.visible = E.tira !== "ninguna" || (T.pose === "bote" && !!T.de) || REC.activo;
  if (pasoMancha(matZona, h) | pasoMancha(matCuerpo, h)) sucio = true;
  // la tira se deslava después de 30 s
  if (TIRA.muestra && E.tiempo_mojada_s > LECTURA_MAX) {
    const k = Math.min(0.55, (E.tiempo_mojada_s - LECTURA_MAX) / 40);
    matZona.uniforms.uMojado.value.set("#" + mezclarHex(TIRA.hex2 ? mezclarHex(TIRA.hex, TIRA.hex2, 0.5) : TIRA.hex, "F4F1E6", k));
  }
  // el envase: tapa puesta o a un lado
  if (E.envase_cerrado) { tapaEnvase.position.set(0, ENVASE.alto, 0); tapaEnvase.rotation.set(0, 0, 0); }
  else { tapaEnvase.position.set(0.027, 0.012, 0.006); tapaEnvase.rotation.set(Math.PI, 0, 0); }       // boca abajo, junto al tubo
  // el gotero de plástico
  if (P.de && P.fase !== "gota") {
    const k = Math.min(1, (t - P.t0) / P.dur), e = suave(k);
    pipeta.position.lerpVectors(P.de.p, P.a.p, e); pipeta.quaternion.slerpQuaternions(P.de.q, P.a.q, e);
    if (k >= 1) { P.de = null; sigPipeta(); }
  } else if (P.fase === "casa" && !P.de) { const c = posePipeta("casa"); pipeta.position.copy(c.p); pipeta.quaternion.copy(c.q); }
  // el vaso chico: nivel, color y burbujas de CO₂
  VC.liq.volumen = VC.m.volumen; VC.liq.actualizar(); VC.liq.pintar(aparienciaDe(VC.m));
  burbujear(t);
}

// el burbujeo: cuántas nacen lo dice Ollin (CO₂ que sale por segundo). Cada una nace chica abajo, crece al subir y se deshace en la superficie;
// las que quedan arriba hacen una espuma que se va yendo. Nadie desaparece a medio camino
function burbujear(t) {
  const n = Math.min(BURB.length, Math.round(VC.m.burbujas * 5.5e6)), dt = Math.min(0.1, Math.max(0, (t - tEspuma) / 1000)); tEspuma = t; espuma += (n / BURB.length - espuma) * (1 - Math.exp(-dt / (n / BURB.length > espuma ? 0.7 : 1.6)));
  vivas = 0; const sup = Math.max(0.003, sobreVaso()), pon = (i, x, y, z, s) => { M4.makeScale(s, s, s).setPosition(x, y, z); burbujas.setMatrixAt(i, M4); };
  BURB.forEach((b, i) => {
    if (b.t0 && t >= b.t0 + b.dur) b.t0 = 0;
    if (!b.t0 && i < n) Object.assign(b, { t0: t + Math.random() * 450, dur: 750 + Math.random() * 600, a: Math.random() * 6.283, r: 0.0086 * Math.sqrt(Math.random()), s: 0.75 + 0.75 * Math.random() });
    const k = b.t0 ? (t - b.t0) / b.dur : -1; if (k <= 0) { pon(i, 0, 0, 0, 0); return; }
    vivas++; pon(i, Math.cos(b.a + k * 0.7) * b.r, 0.0018 + (sup - 0.0022) * Math.pow(k, 1.4), Math.sin(b.a + k * 0.7) * b.r, b.s * (0.35 + 0.65 * k) * Math.min(1, k * 6) * Math.min(1, (1 - k) * 12));
  });
  for (let j = 0; j < ESPUMA; j++) { const a = j * 2.39996, r = 0.0094 * Math.sqrt((j * 0.618) % 1), s = limitar(espuma * ESPUMA * 1.3 - j, 0, 1); pon(BURB.length + j, Math.cos(a) * r, sup + 0.0002, Math.sin(a) * r, s * (0.7 + 0.35 * ((j * 0.37) % 1))); }
  const hay = vivas > 0 || espuma > 0.02; burbujas.count = hay ? BURB.length + ESPUMA : 0; if (!hay) { espuma = 0; return; }
  burbujas.instanceMatrix.needsUpdate = true; sucio = true; if (vivas) tBurbuja = performance.now();
}
/** ¿la cámara sigue donde la puso esa vista? */
const enVista = (/** @type {string} */ n) => vistaNormal === n && !orbitado;
/** mientras hay reacción la cámara se acerca al vaso, si el alumno estaba viendo toda la mesa; al terminar, regresa */
function mirarVaso(t) {
  const hay = VC.m.burbujas * 5.5e6 > 3; if (hay) tReaccion = t; else mirado = false;
  if (hay && !cercaVaso && !mirado && enVista("completa") && E.modo === "normal" && !REC.activo) { cercaVaso = true; tCerca = t; irA("vaso"); return; }
  if (G.activo || G.gota) tSuelta = t;
  // solo un vistazo: lo que sigue (regresar el gotero, otra tira) está fuera de esta vista. Sin Guíame se esperaba a que acabara la reacción: 9 s (25 dic)
  if (cercaVaso && !G.activo && !G.gota && (t - tReaccion > 2200 || t - Math.max(tCerca, guiaActual ? 0 : tSuelta) > 2800)) { cercaVaso = false; mirado = hay; if (enVista("vaso")) irA("completa"); }
}

// ---------------------------------------------------------------- física: tiempo de la tira, gotas seguidas, CO₂
/** qué se alcanza a ver del reloj de la tira: los segundos hasta 30; luego el color que se va, 8 veces por segundo; a los 70 s ya no cambia */
const pasoTira = (/** @type {number} */ s) => (s <= LECTURA_MAX ? Math.floor(s) : Math.floor(Math.min(s, LECTURA_MAX + 40) * 8));
function fisica(dt, t) {
  let mueve = false;
  if (TIRA.muestra && E.tira !== "ninguna") { const antes = E.tiempo_mojada_s; E.tiempo_mojada_s = (t - TIRA.tMojada) / 1000; mueve = pasoTira(antes) !== pasoTira(E.tiempo_mojada_s); }
  // gotas: una con un toque; con el dedo encima, cada vez más seguidas
  if (goteroListo() && !G.gota && (G.pend > 0 || (G.activo && t >= G.tSig))) {
    if (G.pend > 0) G.pend--;
    const ritmo = Math.max(100, 330 - 230 * Math.min(1, (t - G.tHold) / 2000));
    G.tSig = t + ritmo;
    G.gota = { fase: "crece", t0: t };
  }
  if (G.gota || (G.de && G.k < 1) || G.activo) mueve = true;
  // el CO₂ del vaso chico
  Q.cuadro(dt); mirarVaso(t); if (VC.m.burbujas > 0) mueve = true;
  if (T.de || T.arr || P.fase !== "casa" || viaje) mueve = true;
  if (E.fantasma && t > E.fantasmaHasta) { E.fantasma = 0; mueve = true; }
  if (E.escala && t > E.escalaHasta) { E.escala = 0; mueve = true; }
  return mueve;
}

// ---------------------------------------------------------------- avisos y errores (con consecuencia)
const AVISO_MS = 4500;
let tAviso = 0;
function aviso(t, ms = AVISO_MS) {
  const el = E.modo === "ocular" ? $("o-aviso") : $("aviso");
  if (E.modo === "ocular") el.textContent = t; else $("aviso-texto").textContent = t;
  el.hidden = false;
  clearTimeout(tAviso); tAviso = setTimeout(limpiarAvisos, ms);
}
function limpiarAvisos() { $("aviso").hidden = true; $("o-aviso").hidden = true; }
let ERRORES = null, LECTURA = [];
const TEXTO_ERROR = {
  sumergir: () => "¡Metiste la tira al frasco! El tinte se soltó y el líquido quedó pintado: ese frasco ya no sirve. Pide frascos nuevos en «Material».",
  reusar: () => "Esa tira ya tenía otra sustancia: los dos colores se mezclaron y no coinciden con ningún campo. Tírala al bote y usa una nueva.",
  chorro: () => "¡Chorro! La tira se empapó y el color se corrió por el papel: ya no se puede leer. Un solo toque al gotero es una gota.",
  dedos: () => "Tocaste con el dedo la punta que se moja: quedó una mancha naranja. Esa tira ya no sirve; tómala de la punta seca.",
  tocar_con_la_punta: () => "La punta del gotero tocó lo de abajo: se lleva esa sustancia a su frasco. Deja caer la gota desde arriba.",
  gotero_cambiado: () => "Ese gotero no es de ese frasco: las dos sustancias se mezclaron y ese frasco ya marca otro pH. Cada gotero a su frasco.",
};
const TEXTO_LECTURA = {
  leer_tarde: () => "Pasaron más de 30 segundos: el color se deslavó y se corrió. Esa lectura no vale: usa una tira nueva y compara enseguida.",
  color_equivocado: () => "Ese color no es el de tu tira: mira las dos lado a lado. Busca el campo que más se parece.",
  clasificar_mal: (s) => `Tu tira marca ${s.ph_de_la_tira}: ${s.ph_de_la_tira < 7 ? "menos de 7 es ácido" : s.ph_de_la_tira > 7 ? "más de 7 es básico" : "el 7 es neutro"}. Mira la escala iluminada.`,
};
const ORDEN_LECTURA = ["leer_tarde", "color_equivocado", "clasificar_mal"];
function alEntrarError(e, s) { aviso(TEXTO_ERROR[e.id]?.(s) || e.consecuencia, 6500); vibrar(30); SON.suena("error.avisa", { fuerza: 0.4 }); cambio(); }

// anotar en la carta de cerca: ácido, neutro o básico (con el número del campo donde quedó la tira)
function anotar(clas) {
  if (E.tira === "ninguna" || !TIRA.muestra) return "Primero moja una tira con una gota.";
  if (E.tira === "anotada") return "Esta tira ya está anotada. Tírala al bote y usa una nueva para la siguiente.";
  if (!(E.posicion_en_la_carta >= 1)) return "Primero arrastra la tira junto al color que más se le parece.";
  const reto = !!PRUEBA?.reto.activo, s = L.derivar({ ...estado(), respuesta: clas, respondio: true });
  if (s.ph_de_la_tira === 0) { SON.suena("error.avisa", { fuerza: 0.4 }); return TIRA.mancha ? "La tira tiene la mancha del dedo: no se puede leer. Usa una nueva." : E.tira_reusada ? "La tira tiene dos sustancias: no coincide con ningún campo. Usa una nueva." : "La tira está empapada y corrida: no se puede leer. Usa una nueva con una sola gota."; }
  const malos = ORDEN_LECTURA.map((id) => LECTURA.find((e) => e.id === id)).filter((e) => e && e.f(s));
  for (const e of malos) sesion.error(e.id);
  const real = TIRA.ph;
  sesion.anotar("lecturas", { sustancia: E.tira_de, leido: E.posicion_en_la_carta, real: +real.toFixed(2), dif: E.posicion_en_la_carta - phDeTira(real), clas, reto: reto ? PRUEBA.actual().id : null });
  if (malos.some((e) => e.id === "color_equivocado")) { E.fantasma = s.ph_de_la_tira; E.fantasmaHasta = performance.now() + 9000; }
  if (malos.some((e) => e.id === "clasificar_mal")) { E.escala = 1; E.escalaHasta = performance.now() + 7000; }
  if (malos.length) { vibrar(30); SON.suena("error.avisa", { fuerza: 0.4 }); cambio(); return TEXTO_LECTURA[malos[0].id](s); }
  if (E.posicion_en_la_carta !== s.ph_de_la_tira) { cambio(); return "Casi: compara con los campos de junto, ¿cuál se parece más?"; }
  // anotada
  E.respuesta = clas; E.respondio = true; E.tira = "anotada";
  const fila = { ph: E.posicion_en_la_carta, clas, contaminado: E.tira_de !== "mezcla" && FR[E.tira_de]?.contaminado };
  if (E.tira_de === "mezcla") { E.lectura_vaso = fila.ph; E.gotas_desde_lectura = 0; E.tabla.mezcla = { ...fila, bic: E.vaso_bicarbonato_gotas }; }
  else { E.tabla[E.tira_de] = fila; E[`medido_${E.tira_de}`] = true; E.sustancias_medidas = ORDEN.filter((k) => E[`medido_${k}`]).length; }
  const nombreClas = { acido: "ácido", neutro: "neutro", basico: "básico" }[clas];
  aviso(E.tira_de === "mezcla" ? (fila.ph === 7 ? `¡Marca 7: neutralizaste el vinagre! (${E.vaso_bicarbonato_gotas} gotas de bicarbonato)` : `Anotado: la mezcla marca ${fila.ph}, ${nombreClas}. ${fila.ph < 7 ? "Agrega más bicarbonato." : ""}`)
    : `Anotado: ${DEL[E.tira_de]} marca ${fila.ph}, ${nombreClas}.`, 3500);
  SON.suena("tabla.anota"); vibrar(10);
  if (E.tira_de === "mezcla" && fila.ph === 7) hallaNeutro();
  if (reto) {
    const id = PRUEBA.actual().id;
    if (id === "neutralizar" && fila.ph >= 7 && E.tira_de === "mezcla") PRUEBA.revisar(estado(), { final: true });
  }
  cambio();
  return true;
}

// ---------------------------------------------------------------- Guíame, Conocer, prueba y evidencia (kit)
let GUIAME = null, RES = null, PRUEBA = null, sesion = null;
let guiaActual = null, tListo = 0, tCerrar = 0;
const PASOS_CERCA = new Set(["comparar", "anotar", "comparar2", "jabon_anotar", "comparar3", "leer_vaso", "hasta_7"]);
const COMPARAR = new Set(["comparar", "comparar2", "comparar3"]);
function base() {
  const { nota, ...usar } = L.datos.arranque_usar || {};
  return { ...PAGINA0, ...L.inicial, ...usar, modo: E.modo, conocer: E.conocer, tabla: {}, orden: [], fantasma: 0, escala: 0, gotas_desde_lectura: 0 };
}
function empezarDe(arr) {
  const { nota, frascos_nuevos, ...a } = arr || {};
  if (E.modo === "ocular") cerrarCerca();
  Object.assign(E, base(), a);
  for (const id of ORDEN) { const f = FR[id]; Q.llenar(id, id, FRASCO_ML); f.contaminado = false; f.tinte = null; f.tapa.position.copy(f.tapa0); f.gota.visible = false; f.bulbo.scale.set(1, 1, 1); }
  Object.assign(G, { id: null, pose: "cerrado", k: 1, de: null, activo: false, pend: 0, gota: null, sucio: null, otro: null });
  Q.llenar("vaso", "vinagre", (E.vaso_vinagre_gotas || 0) * GOTA); Q.llenar("punta");
  Object.assign(TIRA, { muestra: null, ph: null, hex: null, hex2: null, mancha: false, tMojada: 0, gotas: 0 }); Q.llenar("tira");
  secarMancha(matZona); secarMancha(matCuerpo); pintarMancha(matZona, CARTA_C.papel_seco); pintarMancha(matCuerpo, CARTA_C.papel_seco);
  T.de = null; T.arr = null; T.espera = false; T.pose = "envase"; tiraNodo.visible = false; charco.visible = false;
  for (const s of tirasBote) escena.remove(s); tirasBote.length = 0;
  Object.assign(P, { fase: "casa", de: null, cola: [] });
  gotaMalla.visible = false;
  contar(); ERRORES?.reiniciar();
  cambio();
}
// el control que señala la guía en los pasos de varias acciones (según cómo va el alumno)
function controlDinamico(id, s) {
  const fuera = s.gotero_fuera;
  const regresar = (que) => (fuera !== "nada" && fuera !== que ? `frasco_${fuera}` : null);
  const tiraLista = (de) => (s.tira === "ninguna" ? "envase" : s.tira === "seca" ? null : s.tira_de !== de || s.tira === "anotada" ? "tira" : null);
  if (id === "jabon") {
    if (regresar("agua_jabonosa")) return regresar("agua_jabonosa");
    const t = tiraLista("agua_jabonosa"); if (t && !(s.tira === "mojada" && s.tira_de === "agua_jabonosa")) return t;
    if (s.tira === "mojada" && s.tira_de === "agua_jabonosa") return fuera === "agua_jabonosa" ? "frasco_agua_jabonosa" : "tira";
    return fuera === "agua_jabonosa" ? "gotero" : "frasco_agua_jabonosa";
  }
  if (id === "vinagre_al_vaso") {
    if (s.tira !== "ninguna") return "tira";
    if (regresar("vinagre")) return regresar("vinagre");
    return fuera === "vinagre" ? (s.gotero_sobre === "el_vaso" ? "gotero" : "frasco_vinagre") : "frasco_vinagre";
  }
  if (id === "bicarbonato_al_vaso") {
    if (regresar("bicarbonato")) return regresar("bicarbonato");
    return fuera === "bicarbonato" ? "gotero" : "frasco_bicarbonato";
  }
  if (id === "medir_vaso") {
    if (fuera !== "nada") return `frasco_${fuera}`;
    if (s.tira === "ninguna") return "envase";
    if (s.tira !== "seca") return "tira";
    return "pipeta";
  }
  if (id === "hasta_7") {
    if (fuera !== "nada" && fuera !== "bicarbonato") return `frasco_${fuera}`;
    if (fuera === "bicarbonato") return E.gotas_desde_lectura < 3 ? "gotero" : "frasco_bicarbonato";
    if (s.tira === "anotada" || (s.tira === "mojada" && s.tira_de !== "mezcla")) return "tira";
    if (s.tira === "ninguna") return E.gotas_desde_lectura === 0 ? "frasco_bicarbonato" : "envase";
    if (s.tira === "seca") return "pipeta";
    return "tira";
  }
  if (id === "limpiar") {
    if (s.tira !== "ninguna") return "tira";
    if (fuera !== "nada") return `frasco_${fuera}`;
    return "tapa";
  }
  if (id === "anotar" || id === "jabon_anotar" || id === "leer_vaso") return "tira";
  return null;
}
// «Hasta que marque 7» se repite: el texto pide solo lo que sigue (estándar §3: un paso, una acción), lo mismo que señala
// la flecha (controlDinamico)
function textoHasta7(s) {
  const fuera = s.gotero_fuera;
  if (s.lectura_vaso === 7) return "¡Marca 7! La mezcla quedó neutra.";
  if (fuera !== "nada" && fuera !== "bicarbonato") return "Toca el frasco del gotero que quedó fuera para regresarlo.";
  if (fuera === "bicarbonato") return E.gotas_desde_lectura < 3 ? "Aún no marca 7: mantén el dedo en la perilla del gotero para echar unas gotas más de bicarbonato al vaso." : "Toca el frasco del bicarbonato para regresar su gotero.";
  if (s.tira === "mojada" && s.tira_de === "mezcla" && !s.lectura_valida) return repetirMedida("mezcla", s)[0];
  if (s.tira === "anotada" || (s.tira === "mojada" && s.tira_de !== "mezcla")) return "Aún no marca 7: arrastra la tira usada al bote.";
  if (s.tira === "ninguna") return E.gotas_desde_lectura === 0 ? "Toca el frasco del bicarbonato: su gotero queda sobre el vaso chico." : "Toca el envase de tiras: sale una tira nueva para medir otra vez.";
  if (s.tira === "seca") return "Toca el gotero de plástico, junto al vaso chico: una gota de la mezcla en la tira.";
  if (!s.de_cerca) return "Toca la tira para verla de cerca, junto a la carta.";
  if (s.posicion_en_la_carta !== s.ph_de_la_tira) return "Arrastra la tira junto al color de la carta que más se le parece.";
  return "Toca tu respuesta abajo de la carta para anotarla.";
}
// Si pasan los 30 s mientras compara o anota, esa tira ya no sirve y el paso no se podía cumplir: la guía seguía pidiendo
// arrastrarla. Se repite la medida, una acción a la vez → [texto, control], o null si el paso va como siempre
const MIDE = { comparar: "vinagre", anotar: "vinagre", comparar2: "agua_jabonosa", jabon_anotar: "agua_jabonosa", comparar3: "mezcla", leer_vaso: "mezcla" };
function repetirMedida(de, s) {
  const fuera = s.gotero_fuera, frasco = { vinagre: "del vinagre", agua_jabonosa: "del agua con jabón" }[de];
  if (s.tira === "mojada" && s.tira_de === de && s.lectura_valida) {
    if (s.de_cerca) return null;
    return fuera !== "nada" ? ["Toca el frasco del gotero que quedó fuera para regresarlo.", `frasco_${fuera}`] : ["Toca la tira para verla de cerca, junto a la carta.", "tira"];
  }
  if (s.tira === "ninguna") return ["Toca el envase de tiras: sale una tira nueva.", "envase"];
  if (s.tira !== "seca") return [s.de_cerca ? "Pasaron más de 30 segundos y el color se corrió. Toca «Volver a la mesa» para usar una tira nueva." : "El color de esta tira ya se corrió: arrástrala al bote.", "tira"];
  if (de === "mezcla") return ["Toca el gotero de plástico, junto al vaso chico: una gota de la mezcla en la tira.", "pipeta"];
  return fuera === de ? ["Toca una vez la perilla negra del gotero: cae una sola gota en la tira.", "gotero"] : [`Toca el frasco ${frasco}: su gotero queda sobre la tira.`, `frasco_${de}`];
}
const resolver = (c, s) => (c === "gotero" ? (s.gotero_fuera !== "nada" ? `gotero_${s.gotero_fuera}` : null) : c);
// Tlamatini (misterio y predicciones) y Amatl (cuaderno): docs/amatl-tlamatini.md
let TL = null, C = null;
// en las capturas de la prueba no se guarda solo: su aviso taparía los que ella revisa. «&cuaderno=1» lo prende
const GUARDA = !CAPTURA || new URLSearchParams(location.search).has("cuaderno"), hallados = new Set();
function hallar(id, extra) { if (!GUARDA || !C || hallados.has(id)) return; hallados.add(id); C.hallazgo(id, extra()); }
const gotas = (/** @type {number} */ n) => `${n} ${n === 1 ? "gota" : "gotas"}`;
/** la foto del vaso chico: el cuaderno la recorta alrededor de él; va justo después de pintar, en el mismo cuadro */
function fotoVaso() {
  const l = renderer.domElement, r = l.getBoundingClientRect(), p = aPantalla(new THREE.Vector3(VASO.x, VASO.alto * 0.6, VASO.z)), q = aPantalla(new THREE.Vector3(VASO.x + 0.045, VASO.alto * 0.6, VASO.z));
  return { imagen: l, centro: [(p.x - r.left) / r.width, (p.y - r.top) / r.height], lado: Math.hypot(p.x - q.x, p.y - q.y) * 2 / Math.min(r.width, r.height) };
}
const medidas = () => ORDEN.filter((id) => E.tabla[id]).map((id) => ({ nombre: NOMBRE[id], ph: E.tabla[id].ph }));
const hallaEscala = () => hallar("escala_en_orden", () => ({ imagen: hojaEscala(CARTA_C.colores, medidas()), alt: "La escala del 1 al 14 con las cinco sustancias en su número", datos: medidas().sort((a, b) => a.ph - b.ph).map((m) => [m.nombre, `pH ${m.ph}`]) }));
const hallaNeutro = () => hallar("vinagre_neutro", () => ({ imagen: hojaEscala(CARTA_C.colores, [...medidas(), { nombre: "Vaso chico", ph: 7 }]), alt: "La escala del 1 al 14 con el vaso chico en el 7", datos: [["Vinagre", gotas(E.vaso_vinagre_gotas)], ["Bicarbonato", gotas(E.vaso_bicarbonato_gotas)], ["Vaso chico", "pH 7"]] }));
const hallaBurbujas = () => hallar("burbujas", () => ({ ...fotoVaso(), alt: "El vaso chico con burbujas", datos: [["Vinagre", gotas(E.vaso_vinagre_gotas)], ["Bicarbonato", gotas(E.vaso_bicarbonato_gotas)]] }));
function prepararMotores() {
  C = crearCuaderno({ datos: L.datos, boton: $("resumen-cuaderno"), aviso: (t) => { if ($("aviso").hidden) aviso(t, 3000); } });   // no tapa un aviso de la práctica
  TL = crearTlamatini(L.datos.tlamatini, { derivar: L.derivar, recordar: "ph", cambio,
    alGuardar: (r) => C.guardar({ tipo: "medicion", titulo: r.pregunta, datos: [["Predijiste", r.predijiste], ["Pasó", r.paso ?? "no se alcanzó a ver"]] }) });
}
const misterio = () => TL.misterio({ alInvestigar: () => abrirGuia(true) });
function prepararKit() {
  LECTURA = L.errores.filter((e) => e.al_responder && e.f);
  const contados = L.errores.filter((e) => e.f && e.cuenta).map((e) => e.id);
  sesion = crearSesion("ph-sesion-v1", contados);
  window.__sesion = sesion;
  ERRORES = vigilarErrores(L.errores.filter((e) => !e.al_responder), { sesion, alEntrar: alEntrarError });
  for (const p of L.guiame) {
    const fijo = p.control;
    if (["hasta_7", "limpiar", "anotar", "jabon_anotar", "leer_vaso"].includes(p.id)) p.control = (s) => controlDinamico(p.id, s);
    else p.control = () => fijo;
    if (p.id === "hasta_7") p.texto = textoHasta7;
    const de = MIDE[p.id];
    if (de) { const texto = p.texto, control = p.control; p.texto = (s) => repetirMedida(de, s)?.[0] ?? texto; p.control = (s) => repetirMedida(de, s)?.[1] ?? control(s); }
  }
  prepararMotores();
  L.guiame = TL.conPasos(L.guiame);
  GUIAME = crearGuiame({
    pasos: L.guiame, sesion, arranque: L.arranqueGuia, aplicar: (a) => empezarDe(a),
    listo: "Mediste como en el laboratorio: una tira nueva para cada sustancia, una sola gota y comparando enseguida. Y neutralizaste el vinagre con bicarbonato.",
    alListo: () => { if (!tListo) tListo = setTimeout(() => { tListo = 0; if (GUIAME.G.paso >= L.guiame.length) abrirGuia(false); }, AVISO_MS); },
  });
  GUIAME.llenarLista();
  RES = crearResaltado({ partes, parteDe, parteEn, camara, lienzo: renderer.domElement, escena: $("escena"), zonaLibre,
    titulo: () => fichaActual?.f[0] || "", activo: () => E.modo === "normal", cambio, grosor: 0.0009 });
  const BIEN = {
    cinco: (ms) => `Las cinco medidas y en orden: limón, vinagre, agua, bicarbonato y jabón (${Math.round(ms / 1000)} s).`,
    neutralizar: (ms) => `El vinagre quedó neutro: el bicarbonato se llevó su acidez y salió CO₂ en burbujas (${Math.round(ms / 1000)} s).`,
  };
  const retos = L.retos.filter((r) => r.condiciones.length && r.condiciones.every((c) => c.f)).map((r) => retoDeDatos(r, {
    empezar: () => { if (GUIAME.G.activa) abrirGuia(false); if (E.modo === "ocular") cerrarCerca(); irA("completa"); cambio(); },
    alEmpezar: (x) => { aviso(`¡Reto! ${x.datos.texto}`); cambio(); },
    bien: BIEN[r.id] || "¡Reto logrado!",
    fueraDeTiempo: "Se acabó el tiempo. Recuerda: una tira nueva para cada medida, una sola gota y comparar enseguida.",
  }));
  PRUEBA = crearPrueba({
    preguntas: L.preguntas, retos, sesion, abrirResumen, vibrar, barajar: true, aplicar: (a) => empezarDe(a),
    perfecto: "¡Perfecto! Ahora demuéstralo en la mesa.", repaso: "Repasa con «Conocer» o sigue con el reto práctico.",
  });
}
function abrirResumen(v = true) {
  $("resumen").hidden = !v;
  if (!v) return;
  const d = sesion.datos(), ls = d.lecturas || [];
  const filas = filasResumen(d, L.resumenErrores.filter(([id]) => L.errores.some((e) => e.id === id && e.f)), L.preguntas.length);
  filas.push(["Lecturas anotadas / bien al primer intento", ls.length ? `${ls.length} / ${ls.filter((x) => x.dif === 0).length}` : "—"]);
  llenarResumen($("resumen-lista"), filas);
  $("resumen-ok").focus();
}
function abrirGuia(v = true) {
  clearTimeout(tListo); tListo = 0;
  limpiarAvisos();
  if (v && E.modo === "ocular") cerrarCerca();
  GUIAME.reiniciar(v);
  $("pasos").hidden = !v;
  $("b-guia").setAttribute("aria-pressed", String(v));
  if (v) { $("ficha").hidden = true; $("pista").hidden = true; RES.quitar(); if (E.modo === "normal") irA("completa"); }
  else $("pista").hidden = false;
  cambio();
}
function guiaDelPaso(s) {
  const a = GUIAME.actual(s);
  if (!a) return null;
  return { control: resolver(a.control, s), id: a.paso.id, texto: `Paso ${a.n} de ${a.de} · ${a.texto}` };
}
// Guíame (estándar §3, 10 dic): al cambiar de paso, si el alumno giró la cámara, regresa a la vista donde se ve la pieza
// del paso (toda la mesa cabe en «completa»); después gira como quiera
let encuadreDe = "";
function encuadrarPaso() {
  const clave = guiaActual ? `${E.modo}:${GUIAME.G.paso}` : "";
  if (clave === encuadreDe) return;
  encuadreDe = clave;
  if (guiaActual && E.modo === "normal" && !REC.activo && (vistaNormal !== "completa" || orbitado)) irA("completa");
}
// Conocer: las cinco copias del frasco comparten nombres; la ficha resalta la que se tocó
let ultimoToque = null;
const FICHA_DE = { tira: "tiras_ph_tira", carta: "tiras_ph_carta" };
/** la ficha de una malla: con Tlahcuilo cada frasco tiene su propio nombre (frasco_agua_frasco) y todos comparten ficha */
function parteDe(o) {
  for (; o; o = o.parent) {
    const u = o.userData?.nombre || "", n = /^frasco_/.test(u) ? "gotero_frasco" : /^gotero_/.test(u) ? "gotero_tapa" : FICHA_DE[u] || u;
    for (const x of [o.name, n]) if (x && FICHAS.some((f) => f.nodo === x)) return x;
  }
  return null;
}
function parteEn(ev) {
  rayo(ev);
  const h = rc.intersectObjects([...tocables, ...zonas], false).find((x) => visibleDe(x.object)), n = h && parteDe(h.object);
  if (!n) return null;
  ultimoToque = h.object;
  return n;
}
function apuntarParte(n) {                           // la raíz que resalta Conocer para esa ficha
  if (n === "gotero_frasco" || n === "gotero_tapa") {
    let o = ultimoToque, id = null; while (o && !id) { id = o.userData?.id || (/^gotero_(.+)$/.exec(o.userData?.nombre || "")?.[1]); o = o.parent; }
    const f = FR[id && FR[id] ? id : "vinagre"];
    partes[n] = n === "gotero_frasco" ? f.nodos.gotero_frasco : f.tapa;
  } else if (n === "envase") partes.envase = envase;
  else if (n === "vaso_chico") partes.vaso_chico = vaso;
  else if (n === "bote") partes.bote = bote;
}
function ficha(n, f = FICHAS.find((x) => x.nodo === n)) {
  if (E.modo !== "normal" || !f) return;
  fichaActual = f;
  apuntarParte(f.nodo);
  llenarFicha(f.f);
  $("pista").hidden = true;
  RES.quitar(); RES.seleccionar(f.nodo);
  $("etiqueta").textContent = f.f[0];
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
  if (f.nodo === "tiras_ph_tira" || f.nodo === "tiras_ph_zona") { if (E.tira === "ninguna") { tiraNodo.visible = true; T.pose = "azulejo"; const p = poseTira("azulejo"); tiraNodo.position.copy(p.p); tiraNodo.quaternion.copy(p.q); tiraNodo.updateMatrixWorld(true); } }      // la caja se mide enseguida: sin esto, donde estaba antes
  ultimoToque = null;
  ficha(f.nodo, f);
  $("rec-num").textContent = `${REC.i + 1} de ${FICHAS.length}`;
  $("rec-ant").disabled = REC.i === 0; $("rec-sig").disabled = REC.i === FICHAS.length - 1;
  const caja = RES.caja(), c = caja.getCenter(new THREE.Vector3()), tam = Math.min(0.12, caja.getSize(new THREE.Vector3()).length());
  orbitado = false;
  viajar({ p: c.clone().addScaledVector(new THREE.Vector3(0.35, 0.55, 1.1).normalize(), Math.max(distPara(Math.max(tam * 0.55, 0.025)) * 1.35, 0.11)), t: c }, 900);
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
  if (E.tira === "ninguna") tiraNodo.visible = false;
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
const visibleDe = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
// lo que hay bajo el dedo: { control, id, nombre, punto }
function bajoElDedo(ev) {
  rayo(ev);
  for (const h of rc.intersectObjects([...tocables, ...zonas], false)) {
    if (!visibleDe(h.object)) continue;
    const n = toqueDe(h.object);
    if (!n) continue;
    let m;
    if ((m = /^gotero_(.+)$/.exec(n))) return E.gotero_fuera === m[1] ? { control: "gotero", id: m[1], punto: h.point } : { control: "frasco", id: m[1], punto: h.point };
    if ((m = /^frasco_(.+)$/.exec(n))) return { control: "frasco", id: m[1], punto: h.point };
    if (n === "tira" && E.tira !== "ninguna") return { control: "tira", punto: h.point };
    if (n === "envase_tapa") return { control: E.envase_cerrado ? "envase" : "tapa", punto: h.point };
    if (n === "envase" || n === "pipeta" || n === "carta") return { control: n, punto: h.point };
    if (n === "vaso_chico") return { control: "vaso", punto: h.point };
    if (n === "bote" || n === "azulejo") return null;
  }
  return null;
}
function aPantalla(v) {
  const r = renderer.domElement.getBoundingClientRect(), q = v.clone().project(camara);
  return { x: r.left + (q.x + 1) / 2 * r.width, y: r.top + (1 - q.y) / 2 * r.height };
}
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function frascoCerca(x, y, r = 42) {                 // el frasco cuya boca está más cerca del dedo (px)
  let mejor = null, dm = r;
  for (const id of ORDEN) { const d = Math.min(dist({ x, y }, aPantalla(new THREE.Vector3(FR[id].x, 0.08, FRASCO_Z))), dist({ x, y }, aPantalla(new THREE.Vector3(FR[id].x, 0.04, FRASCO_Z)))); if (d < dm) { dm = d; mejor = id; } }
  return mejor;
}
let gesto = null;
const plano = new THREE.Plane(), pArr = new THREE.Vector3();
function conectarToques() {
  const el = renderer.domElement;
  el.addEventListener("pointerdown", (ev) => {
    if (CAM?.pasando()) return;                           // kit/camara.js: dos dedos sobre una pieza son un pellizco de la cámara (24 dic)
    if (E.modo !== "normal" || gesto) return;
    const h = E.conocer ? null : bajoElDedo(ev);
    if (!h) { gesto = { conocer: true, x0: ev.clientX, y0: ev.clientY, pid: ev.pointerId }; return; }
    gesto = { ...h, x0: ev.clientX, y0: ev.clientY, movio: false, t0: performance.now(), pid: ev.pointerId };
    if (h.control === "gotero") goteroApretar();
    if (h.control === "tira" && !T.de) {
      tiraNodo.updateMatrixWorld(true);
      const local = tiraNodo.worldToLocal(h.punto.clone());
      gesto.zona = local.x < ZONA_LARGO * 1.6;
    }
    controles.enabled = false;
    try { el.setPointerCapture(ev.pointerId); } catch { /* eventos sintéticos */ }
    cambio();
  });
  el.addEventListener("pointermove", (ev) => {
    if (!gesto || gesto.conocer || ev.pointerId !== gesto.pid) return;
    const dx = ev.clientX - gesto.x0, dy = ev.clientY - gesto.y0;
    if (!gesto.movio && Math.hypot(dx, dy) > 9) {
      gesto.movio = true;
      if (gesto.control === "gotero") {
        goteroCancelar();
        gesto.modo = dy > 0 && Math.abs(dy) > 1.4 * Math.abs(dx) ? "bajar" : "mover";
        if (gesto.modo === "bajar") { tomarPunta(); gesto.y = gesto.y0; }
        else { plano.set(new THREE.Vector3(0, 1, 0), -0.1); G.de = null; }
      }
      if (gesto.control === "tira" && E.tira !== "ninguna" && !T.de) {
        if (gesto.zona) { tocarZona(gesto.punto); }
        plano.set(new THREE.Vector3(0, 1, 0), -0.025); T.arr = true;
      }
    }
    if (!gesto.movio) return;
    if (gesto.control === "gotero" && gesto.modo === "bajar") { CT.empujar("punta", (gesto.y - ev.clientY) / pxPorMm()); gesto.y = ev.clientY; cambio(); }
    else if (gesto.control === "gotero" && gesto.modo === "mover") {
      rayo(ev); if (rc.ray.intersectPlane(plano, pArr)) { const f = FR[gesto.id]; f.tapa.position.copy(tapaPara(gesto.id, pArr.clone().setY(0.1))); cambio(); }
    } else if (gesto.control === "tira" && T.arr) {
      rayo(ev); if (rc.ray.intersectPlane(plano, pArr)) { tiraNodo.position.set(pArr.x - TIRA_LARGO * 0.5, 0.025, pArr.z); tiraNodo.quaternion.identity(); cambio(); }
    }
  });
  const soltar = (ev) => {
    if (!gesto || ev.pointerId !== gesto.pid) return;
    const g = gesto; gesto = null; controles.enabled = true;
    if (g.control === "gotero") {
      if (g.modo === "bajar") { CT.soltar("punta"); if (G.id) moverGotero(G.id, "fuera", E.gotero_sobre, 260); cambio(); return; }
      if (g.modo === "mover") { soltarGotero(ev.clientX, ev.clientY); cambio(); return; }
      goteroSoltar();
    }
    if (g.control === "tira" && T.arr) { T.arr = null; soltarTira(ev.clientX, ev.clientY, g.zona); cambio(); return; }
    cambio();
    if (g.movio || Math.hypot(ev.clientX - g.x0, ev.clientY - g.y0) > 9) return;
    if (g.conocer) { const p = parteEn(ev); if (p && E.conocer) ficha(p); return; }
    tocar(g);
  };
  el.addEventListener("pointerup", soltar);
  el.addEventListener("pointercancel", (ev) => { if (gesto && ev.pointerId === gesto.pid) { gesto.movio = true; soltar(ev); } });   // un gesto cancelado (pellizco) no es un toque
}
function tocar(g) {                                   // un toque (sin arrastrar) sobre una pieza
  if (g.control === "frasco") { if (E.gotero_fuera === g.id) regresarGotero(g.id); else if (G.de && G.id && G.pose === "otro") return; else sacarGotero(g.id); }
  else if (g.control === "envase") nuevaTira();
  else if (g.control === "tapa") cerrarEnvase();
  else if (g.control === "pipeta") medirVaso();
  else if (g.control === "tira" || g.control === "carta") {
    if (E.tira === "mojada" || E.tira === "anotada") abrirCerca();
    else aviso(E.tira === "seca" ? "La tira todavía está seca: toca un frasco para sacar su gotero y ponle una gota." : "Primero saca una tira: toca el envase de tiras, al frente a la derecha.");
  } else if (g.control === "vaso") aviso(textoVaso());
}
function soltarGotero(x, y) {                         // ¿dónde soltó el gotero que arrastraba?
  const id = G.id; if (!id) return;
  const otro = frascoCerca(x, y);
  if (otro === id) { regresarGotero(id); return; }
  if (otro) { goteroEnOtro(otro); return; }
  if (E.tira !== "ninguna" && dist({ x, y }, aPantalla(puntoTira())) < 60) { moverGotero(id, "fuera", "la_tira", 300); return; }
  if (dist({ x, y }, aPantalla(bocaVaso())) < 55) { moverGotero(id, "fuera", "el_vaso", 300); return; }
  moverGotero(id, "fuera", E.gotero_sobre, 300);
  aviso("Suelta el gotero sobre la tira, sobre el vaso chico o en su frasco.", 2500);
}
function soltarTira(x, y, porLaZona = false) {                           // ¿dónde soltó la tira?
  const b = aPantalla(new THREE.Vector3(BOTE.x, BOTE.alto, BOTE.z));
  if (dist({ x, y }, b) < 58) { tirarTira(); return; }
  const f = frascoCerca(x, y, 38);
  if (f) { sumergirTira(f); return; }
  moverTira("azulejo", 350);
  if (!porLaZona && (E.tira === "mojada" || E.tira === "anotada")) aviso("Para tirarla, suéltala sobre el bote, al frente a la izquierda.", 2500);   // por la zona: queda el aviso de los dedos
}
const textoVaso = () => (VC.m.volumen < 0.01 ? "El vaso chico está vacío." : `Vaso chico: ${E.vaso_vinagre_gotas} gotas de vinagre y ${E.vaso_bicarbonato_gotas} de bicarbonato${VC.m.burbujas > 0 ? " (todavía hace burbujas)" : ""}.`);

// ---------------------------------------------------------------- la carta de cerca (2D)
const CAMPO_EL = $("campo"), cg = CAMPO_EL.getContext("2d");
// vigías (kit/lienzo-seguro.js): la carta de colores de cerca es un dibujo sobre fondo claro y la vista 3D siempre tiene la mesa; si alguna
// queda en negro o vacía, se avisa en pantalla (una vez)
const vigia = vigilarNegro({ nombre: "la carta de colores de cerca", lienzo: () => CAMPO_EL,
  debeVerse: () => E.modo === "ocular" && CAMPO_EL.getBoundingClientRect().width > 0, detalle: () => `lado ${CAMPO_EL.width}×${CAMPO_EL.height}` });
const vista3d = vigilarVista3d({ nombre: "la vista 3D de el pH", lienzo: () => renderer.domElement, debeVerse: () => $("cargando").hidden });
let geoCarta = null, arrastreCarta = null, tAbrio = 0;
function datosCarta(t) {
  const hex = TIRA.hex2 ? TIRA.hex : TIRA.hex;
  return {
    colores: CARTA_C.colores, papel: CARTA_C.papel_seco, pos: E.posicion_en_la_carta, arrastre: arrastreCarta, fantasma: E.fantasma, escala: !!E.escala,
    tira: { hex, hex2: TIRA.hex2, corrido: TIRA.gotas > 3 ? 1 : E.tiempo_mojada_s > LECTURA_MAX ? Math.min(1, (E.tiempo_mojada_s - LECTURA_MAX) / 30) : 0,
      deslavado: E.tiempo_mojada_s > LECTURA_MAX ? (E.tiempo_mojada_s - LECTURA_MAX) / 40 : 0, mancha: TIRA.mancha, seca: !TIRA.muestra },
    guia: !!guiaActual && (COMPARAR.has(guiaActual.id) || (PASOS_CERCA.has(guiaActual.id) && E.posicion_en_la_carta === 0)), segundos: TIRA.muestra ? E.tiempo_mojada_s : null, t,
  };
}
function pintarCarta(t) {
  const r = CAMPO_EL.getBoundingClientRect(), dpr = CAL.dprCampo();
  const W = Math.round((r.width || 640) * dpr), H = Math.round((r.height || 440) * dpr);
  if (CAMPO_EL.width !== W || CAMPO_EL.height !== H) { CAMPO_EL.width = W; CAMPO_EL.height = H; }
  geoCarta = dibujarCarta(cg, W, H, datosCarta(t));
  geoCarta.dpr = W / (r.width || 640);
  const p = E.posicion_en_la_carta;
  $("ocular-info").textContent = p >= 1 ? `La tira de ${DEL[E.tira_de] || "la sustancia"} está junto al ${p} (${NOMBRE_COLOR[p]}).` : `La tira de ${DEL[E.tira_de] || "la sustancia"} está abajo de la carta: arrástrala junto a un color.`;
}
function conectarCarta() {
  const enCanvas = (ev) => { const r = CAMPO_EL.getBoundingClientRect(); return { x: (ev.clientX - r.left) * geoCarta.dpr, y: (ev.clientY - r.top) * geoCarta.dpr }; };
  let g = null;
  CAMPO_EL.addEventListener("pointerdown", (ev) => {
    if (!geoCarta || E.tira === "ninguna") return;
    const p = enCanvas(ev), tr = geoCarta.tira;
    g = { id: ev.pointerId, x0: ev.clientX, y0: ev.clientY, tira: p.x >= tr.x0 && p.x <= tr.x1 && p.y >= tr.y0 && p.y <= tr.y1, movio: false };
    try { CAMPO_EL.setPointerCapture(ev.pointerId); } catch { /* prueba */ }
  });
  CAMPO_EL.addEventListener("pointermove", (ev) => {
    if (!g || ev.pointerId !== g.id) return;
    if (!g.movio && Math.hypot(ev.clientX - g.x0, ev.clientY - g.y0) > 6) g.movio = true;
    if (g.movio && g.tira && E.tira !== "anotada") { arrastreCarta = enCanvas(ev); const n = campoMasCercano(geoCarta, arrastreCarta.x, arrastreCarta.y); if (n >= 1) moverCarta(n); cambio(); }
  });
  const fin = (ev) => {
    if (!g || ev.pointerId !== g.id) return;
    const p = enCanvas(ev);
    if (E.tira !== "anotada" && ((g.movio && g.tira) || !g.movio)) {
      const n = campoMasCercano(geoCarta, p.x, p.y);
      if (g.movio || n >= 1) ponerEnCarta(n);
    }
    arrastreCarta = null; g = null; cambio();
  };
  CAMPO_EL.addEventListener("pointerup", fin); CAMPO_EL.addEventListener("pointercancel", fin);
  CAMPO_EL.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); const va = e.key === "ArrowRight" ? 1 : -1; if (E.posicion_en_la_carta) moverCarta(E.posicion_en_la_carta + va); else moverCarta(va > 0 ? 1 : 14); ponerEnCarta(Math.round(CT.valor("carta"))); }
  });
}
/** la tira pasa junto al campo n: un clic, aunque salte de una fila a la otra */
function moverCarta(n) {
  const de = Math.round(CT.valor("carta")); if (Math.abs(n - de) > 1) { calladaCarta = true; CT.poner("carta", n < de ? n + 1 : n - 1, { motivo: "reinicio" }); calladaCarta = false; }
  CT.poner("carta", n);
}
function ponerEnCarta(n) {
  if (E.tira === "anotada" || n === E.posicion_en_la_carta) return;
  E.posicion_en_la_carta = n; E.respondio = false; E.fantasma = 0;
  if (n >= 1) SON.suena("carta.marca", { fuerza: 0.6 });
  cambio();
}
function abrirCerca() {
  if (E.modo === "ocular") return;
  if (!(E.tira === "mojada" || E.tira === "anotada")) { aviso("Primero moja una tira con una gota."); return; }
  tAbrio = performance.now();
  E.modo = "ocular"; E.de_cerca = true; limpiarAvisos();
  if (E.conocer) modoConocer(false);
  RES?.quitar();
  $("escena").hidden = true; $("ocular").hidden = false;
  cambio();
}
function cerrarCerca() {
  if (E.modo !== "ocular") return;
  E.modo = "normal"; E.de_cerca = false; limpiarAvisos(); tCerrar = 0;
  $("ocular").hidden = true; $("escena").hidden = false;
  ajustar(); cambio();
}
function anotarBoton(clas) {
  const r = anotar(clas);
  if (typeof r === "string") { $("o-aviso").textContent = r; $("o-aviso").hidden = false; clearTimeout(tAviso); tAviso = setTimeout(limpiarAvisos, 6500); }
}

// ---------------------------------------------------------------- tabla de resultados, orden y material
function abrirTabla(v = true) {
  $("tabla").hidden = !v;
  if (!v) return;
  const filas = [...ORDEN, "mezcla"].map((id) => {
    const f = E.tabla[id];
    const tr = document.createElement("tr");
    const c = (t) => { const td = document.createElement("td"); td.textContent = t; return td; };
    tr.append(c(id === "mezcla" ? (f ? `Vaso chico (vinagre + ${f.bic} gotas de bicarbonato)` : "Vaso chico (mezcla)") : NOMBRE[id]), c(f ? String(f.ph) : "—"), c(f ? { acido: "ácido", neutro: "neutro", basico: "básico" }[f.clas] : "—"));
    if (f?.contaminado) tr.classList.add("contaminada");
    tr.dataset.sustancia = id;
    return tr;
  });
  $("tabla-filas").replaceChildren(...filas);
  // la escala del 1 al 14 con lo medido en su lugar
  const esc = $("tabla-escala"); esc.replaceChildren();
  for (let n = 1; n <= 14; n++) {
    const d = document.createElement("div"); d.className = "esc-campo"; d.style.setProperty("--c", "#" + CARTA_C.colores[String(n)]);
    const num = document.createElement("b"); num.textContent = String(n); d.append(num);
    for (const id of [...ORDEN, "mezcla"]) if (E.tabla[id]?.ph === n) { const s = document.createElement("small"); s.textContent = id === "mezcla" ? "Vaso" : NOMBRE[id].replace("Agua con ", ""); d.append(s); }
    esc.append(d);
  }
  // ordenar
  const ord = $("tabla-orden"); ord.replaceChildren();
  for (const id of ORDEN) {
    const b = document.createElement("button"); b.type = "button"; b.className = "boton"; b.dataset.sustancia = id;
    const i = E.orden.indexOf(id);
    b.textContent = i >= 0 ? `${i + 1}. ${NOMBRE[id]}` : NOMBRE[id];
    b.setAttribute("aria-pressed", String(i >= 0));
    b.disabled = !E.tabla[id];
    b.addEventListener("click", () => ordenar(id));
    ord.append(b);
  }
  $("tabla-orden-nota").textContent = E.sustancias_medidas < 5 ? `Mide y anota las cinco para ordenarlas (llevas ${E.sustancias_medidas}).` : E.orden.length < 5 ? "Toca las sustancias de la más ácida a la más básica." : E.orden_correcto ? "¡Orden correcto!" : "Revisa el orden: del número más chico al más grande.";
}
function ordenar(id) {
  if (E.orden.includes(id) || E.sustancias_medidas < 5) return;
  E.orden.push(id);
  if (E.orden.length === 5) {
    const bien = [...ORDEN].sort((a, b) => S[a].ph - S[b].ph);
    E.orden_correcto = E.orden.every((x, i) => x === bien[i]);
    sesion.anotar("orden", { bien: E.orden_correcto, orden: [...E.orden] });
    if (E.orden_correcto) hallaEscala();
    if (PRUEBA?.reto.activo && PRUEBA.actual().id === "cinco") { abrirTabla(false); PRUEBA.revisar(estado(), { final: true }); cambio(); return; }
  }
  abrirTabla(true); cambio();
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
    b.addEventListener("click", () => { f(); abrirCajon(false); });
    return b;
  };
  const destino = () => (E.tira === "seca" || E.tira === "mojada" ? "en la tira" : "en el vaso chico");
  $("cajon-lista").replaceChildren(
    boton("tira", "Tira nueva", E.tira === "ninguna" ? "Sale del envase al azulejo." : "Primero tira la que está en el azulejo.", nuevaTira),
    ...ORDEN.map((id) => boton(`gota-${id}`, `Una gota de ${NOMBRE[id].toLowerCase()}`, destino(), () => unaGotaDe(id))),
    boton("gota-vaso", "Una gota del vaso chico", "En la tira, con el gotero de plástico.", medirVaso),
    boton("tirar", "Tirar la tira al bote", "Cada sustancia lleva una tira nueva.", tirarTira),
    boton("cerrar", "Cerrar el envase de tiras", E.envase_cerrado ? "Ya está cerrado." : "Que no les entre humedad.", cerrarEnvase),
    boton("frascos", "Frascos nuevos", E.frascos_contaminados ? `${E.frascos_contaminados} contaminado(s): avisa a tu maestra o maestro.` : "Los cinco, limpios y llenos.", () => { for (const id of ORDEN) { Q.llenar(id, id, FRASCO_ML); FR[id].contaminado = false; FR[id].tinte = null; } contar(); SON.suena("frascos.repone"); cambio(); }),
    boton("lavar", "Lavar el vaso chico", "Lo deja vacío y limpio.", () => { Q.llenar("vaso"); E.vaso_vinagre_gotas = 0; E.vaso_bicarbonato_gotas = 0; E.gotas_desde_lectura = 0; SON.suena("vaso.lava", { fuerza: 0.6 }); cambio(); }),
  );
  $("cajon-cerrar").focus();
}
function unaGotaDe(id) {                              // controles alternativos: el gotero sale, deja una gota y regresa
  if (E.gotero_fuera !== id) sacarGotero(id, true);
  const regresa = () => { if (G.pend > 0 || G.gota) { setTimeout(regresa, 80); return; } if (E.gotero_fuera === id) regresarGotero(id); };
  const intento = () => { if (!goteroListo()) { setTimeout(intento, 80); return; } G.pend = 1; G.activo = false; G.tHold = performance.now(); setTimeout(regresa, 120); };
  intento();
}

// ---------------------------------------------------------------- rótulos de las piezas (nombres sobre la mesa)
const ROTULOS = [];
function prepararRotulos() {
  const cima = new THREE.Box3().setFromObject(FR.limon.bulbo).max.y;
  // 25 dic: el 2.º y el 4.º van arriba de su frasco; abajo no caben los cinco y tapaban el color de la tira y la escala
  const lista = [...ORDEN.map((id, i) => [NOMBRE[id], i % 2 ? new THREE.Vector3(FR[id].x, cima, FRASCO_Z) : new THREE.Vector3(FR[id].x, 0, FRASCO_Z + 0.026), i % 2 === 1]), ["Vaso chico", new THREE.Vector3(VASO.x, 0, VASO.z + 0.021)],
    ["Tiras", new THREE.Vector3(ENVASE.x, 0, ENVASE.z + 0.022)], ["Bote", new THREE.Vector3(BOTE.x, 0, BOTE.z + 0.03)]];
  for (const [t, p, arriba] of lista) {
    const el = document.createElement("span"); el.className = "rotulo"; el.textContent = t; el.setAttribute("aria-hidden", "true");
    $("rotulos").append(el); ROTULOS.push({ el, p, arriba });
  }
}
function colocarRotulos() {
  const r = renderer.domElement.getBoundingClientRect(), b = $("escena").getBoundingClientRect();
  const ver = E.modo === "normal" && !REC.activo;
  ORDEN.forEach((id, i) => {                         // el ámbar no deja ver el tinte: el nombre avisa que se contaminó
    const x = ROTULOS[i], c = !!FR[id]?.contaminado; if (!x) return;
    if (x.c !== c) { x.c = c; x.el.classList.toggle("contaminado", c); x.el.textContent = c ? `${NOMBRE[id]} · contaminado` : NOMBRE[id]; }
  });
  for (const x of ROTULOS) {
    const q = x.p.clone().project(camara);
    const dentro = q.z < 1 && Math.abs(q.x) < 1.05 && Math.abs(q.y) < 1.05;
    if (x.el.hidden === (ver && dentro)) x.el.hidden = !x.el.hidden;
    if (!x.el.hidden) { x.x = r.left - b.left + (q.x + 1) / 2 * r.width; x.y = r.top - b.top + (1 - q.y) / 2 * r.height; }
  }
  // 11 dic (Gato): en el cel los nombres se encimaban (Vinagre, Limón, Agua, Agua con jabón, Bicarbonato, Tiras). Se acomodan
  // de arriba abajo: cada uno se queda dentro del lienzo y baja lo necesario para no tapar a los ya puestos (como en la prensa;
  // mientras llega el acomodador del kit)
  const puestos = [], vistos = ROTULOS.filter((k) => !k.el.hidden).sort((p, q) => p.y - q.y || p.x - q.x);
  for (const x of vistos) { x.w = x.el.offsetWidth || 60; x.h = x.el.offsetHeight || 16; }      // primero se miden todos y luego se mueven: alternar acomodaba la página una vez por nombre
  for (const x of vistos) {
    const { w, h } = x;
    let cx = Math.min(Math.max(x.x, w / 2 + 4), b.width - w / 2 - 4), y = x.arriba ? x.y - h - 6 : x.y;
    for (let k = 0; k < 8; k++) { const choca = puestos.find((p) => Math.abs(p.cx - cx) < (p.w + w) / 2 + 3 && y < p.y + p.h + 2 && y + h > p.y - 2); if (!choca) break; y = x.arriba ? choca.y - h - 3 : choca.y + choca.h + 3; }
    puestos.push({ cx, y, w, h });
    const lugar = `${cx}|${y}`; if (x.lugar !== lugar) { x.lugar = lugar; x.el.style.left = `${cx}px`; x.el.style.top = `${y}px`; }
  }
}

// ---------------------------------------------------------------- UI y ciclo
/** escribe solo si cambió: volver a poner el mismo texto en cada cuadro obligaba a la página a acomodarse otra vez */
const escribe = (/** @type {string} */ id, /** @type {string} */ t) => { const e = $(id); if (e.textContent !== t) e.textContent = t; };
function textoEstado(s) {
  const t = { ninguna: "Sin tira", seca: "Tira nueva, seca", mojada: `Tira con ${DEL[s.tira_de] || "una gota"}`, anotada: "Tira anotada" }[s.tira];
  const g = NOMBRE[s.gotero_fuera] ? ` · gotero de ${NOMBRE[s.gotero_fuera].toLowerCase()} fuera` : "";
  return `${t}${g}`;
}
function pistaCerca(s) {
  if (E.tira === "anotada") return "Anotada. Vuelve a la mesa y arrastra la tira al bote.";
  if (!(s.posicion_en_la_carta >= 1)) return "Arrastra la tira junto al color de la carta que más se le parece.";
  return `Tu tira está junto al ${s.posicion_en_la_carta}. ¿Es ácido, neutro o básico? Toca tu respuesta.`;
}
let tAnt = 0;
function cuadro(t) {
  const dt = Math.min(100, t - (tAnt || t)); tAnt = t;
  if (CAM && E.modo === "normal") CAM.revisar(t);
  if (TLA?.cuadro(t)) sucio = true;                                             // cambio de nivel: entra en un cuadro sin dedo
  if (viaje) {
    const k = Math.min(1, (t - viaje.t0) / viaje.dur), e = suave(k);
    camara.position.lerpVectors(viaje.p0, viaje.p1, e);
    const meta = new THREE.Vector3().lerpVectors(viaje.q0, viaje.q1, e);
    controles.target.copy(meta); camara.lookAt(meta);
    if (k >= 1) { viaje = null; if (alTocar.lengthSq()) alTocar.copy(camara.position); }
    sucio = true;
  } else if (E.modo === "normal" && controles?.update()) sucio = true;
  if (L && fisica(dt, t)) sucio = true;
  if (!sucio) return;
  sucio = false;
  if (GUIAME) {
    const s = estado();
    ERRORES.revisar(s);
    GUIAME.evaluar(s);
    guiaActual = GUIAME.G.activa ? guiaDelPaso(s) : null;
    encuadrarPaso();
  }
  const s = estado();
  escribe("estado", textoEstado(s));
  actualizarModelo(t, dt);
  // en la carta de cerca, un paso que se hace en la mesa regresa solo a la mesa
  const enMesa = guiaActual && !(PASOS_CERCA.has(guiaActual.id) && E.tira === "mojada");
  if (E.modo === "ocular" && enMesa) { if (!tCerrar) tCerrar = t + 1800; else if (t >= tCerrar) cerrarCerca(); sucio = true; }
  else tCerrar = 0;
  const control = E.modo === "normal" ? guiaActual?.control : null;
  for (const [c, r] of Object.entries(realces)) { const ver = control === c; for (const m of r.mallas) m.visible = ver; }
  SENAL?.apuntar(control && !REC.activo ? apuntes[control] || realces[control]?.mallas : null);
  document.querySelectorAll(".guiada").forEach((el) => el.classList.remove("guiada"));
  if (E.modo === "ocular" && guiaActual && PASOS_CERCA.has(guiaActual.id) && E.posicion_en_la_carta >= 1 && E.tira === "mojada") document.querySelectorAll(".o-anotar").forEach((b) => b.classList.add("guiada"));
  escribe("o-pista-guia", guiaActual ? guiaActual.texto : pistaCerca(s));
  if (RES?.actual()) RES.material.uniforms.uGrosor.value = 0.0009 + 0.0005 * (0.5 + 0.5 * Math.sin(t / 260));
  uAtenuar.value = RES?.actual() && E.modo === "normal" ? 1 : 0;
  if (E.modo === "ocular") { try { pintarCarta(t); } catch (err) { reportar(err, "pintar la carta"); } vigia(); if (datosCarta(t).guia && !arrastreCarta) sucio = true; }      // solo la flecha que late
  else {
    camara.updateMatrixWorld();
    uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse);
    if (TLA?.nivel) TLA.dibujar(escena, camara); else renderer.render(escena, camara);
    if (vivas > 9 && !viaje && E.vaso_vinagre_gotas > 0) hallaBurbujas();       // con limón también burbujea, pero el descubrimiento habla del vinagre
    CAL.cuadro(t);
    vista3d(t);
    SENAL?.colocar();
    RES?.colocar();
    colocarRotulos();
    if (RES?.actual()) sucio = true;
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
  Object.assign(controles, { enableDamping: true, enablePan: false, minDistance: 0.08, maxDistance: 2.4, maxPolarAngle: 1.45, rotateSpeed: 0.8 });
  // tocar una pieza no es mover la cámara: cuenta solo si, con el dedo puesto, se movió y no fue un viaje
  controles.addEventListener("start", () => { alTocar.copy(camara.position); }); controles.addEventListener("end", () => { alTocar.set(0, 0, 0); });
  controles.addEventListener("change", () => { if (!viaje && alTocar.lengthSq() && camara.position.distanceTo(alTocar) > 0.004) orbitado = true; });
  SENAL = crearSenal({ contenedor: $("escena"), camara, lienzo: renderer.domElement });
  CAM = crearCamara({ camara, controles, lienzo: renderer.domElement, mallas: () => tocables, volver: () => irA("completa"),
    lejos: () => Math.max(...["completa", "frascos"].map((n) => { const p = poseVista(n); return p.p.distanceTo(p.t); })),
    marco: true, cambio, activo: () => E.modo === "normal" && !viaje && !gesto, libre: (ev) => !bajoElDedo(ev) && !(E.conocer && parteEn(ev)) });
  irA("completa", true);
  conectarToques(); conectarCarta();
  const sinModelo = (e) => { $("cargando").textContent = "No se pudo cargar la mesa."; registrarError(e); };
  Promise.all([datosPrevios, sustanciasPrevias, cartaPrevia]).then(([datos, sus, tiras]) => {
    L = datos; S = indiceSustancias(sus); Q = crearMezclas(ORDEN); for (const id of ORDEN) Q.llenar(id, id, FRASCO_ML); CARTA_C = tiras.carta_de_colores;
    window.__ph.L = L;
    PAGINA0 = { ...E };
    FICHAS = L.datos.partes.map((p) => ({ key: p.nodo, nodo: p.nodo, f: [p.nombre, p.para_que, p.como, p.error] }));
    VC.m = Q.R.vaso;
    TLA = crearPintor(new GLTFLoader().setMeshoptDecoder(MeshoptDecoder));
    TLA.eleccion = new URLSearchParams(location.search).get("calidad") === "deluxe" || ajuste("calidad") === "deluxe" ? "deluxe" : CAL.forzada ? (CAL.nivel === "ligera" ? "ligera" : "alta") : "auto";
    renderer.domElement.addEventListener("webglcontextlost", () => TLA.contextoPerdido());
    renderer.domElement.addEventListener("webglcontextrestored", () => { TLA.contextoDevuelto(); cambio(); });
    return TLA.empezar().then(() => {
      prepararModelos();
      prepararRotulos();
      prepararKit();
      rearmar();
      empezarDe(null);
      $("cargando").hidden = true;
      irA("completa", true);
      cambio();
      document.dispatchEvent(new Event("ph-listo"));
      bienvenida({ clave: "ph-bienvenida-v1", tarjetas: [
        { dibujo: "girar", titulo: "Gíralo y acércate", texto: "Arrastra con un dedo para darle la vuelta a la mesa. Con dos dedos la acercas o la alejas. Si te pierdes, toca dos veces o «Ver todo»." },
        { dibujo: "mover", titulo: "Se usa con tu mano", texto: "Toca el envase blanco para sacar una tira. Toca un frasco para sacar su gotero y tócalo para dejar caer una gota." },
        { dibujo: "guia", titulo: "¿Primera vez? Toca «Guíame»", texto: "Te dice qué pieza tocar, paso a paso, y una flecha te la señala." },
      ], alCerrar: misterio });
    });
  }).catch(sinModelo);
  renderer.setAnimationLoop((t) => { try { cuadro(t); } catch (err) { registrarError(err); sucio = true; } });
}
function registrarError(err) { reportar(err, "ph"); }      // aviso en pantalla, una vez por error (kit/aviso-error.js)

// botones
$("empezar").addEventListener("click", iniciar);
document.querySelectorAll("#vistas button").forEach((b) => b.addEventListener("click", () => irA(b.dataset.vista)));
$("b-ocular").addEventListener("click", abrirCerca);
$("o-volver").addEventListener("click", cerrarCerca);
// al abrir la carta con un toque en la tira, el clic que el navegador manda después del dedo caería en el botón que
// quedó debajo (p. ej. «Ácido»): se ignoran los clics del primer instante
$("ocular").addEventListener("click", (e) => { if (performance.now() - tAbrio < 450) { e.stopPropagation(); e.preventDefault(); } }, true);
document.querySelectorAll(".o-anotar").forEach((b) => b.addEventListener("click", () => anotarBoton(b.dataset.clas)));
$("b-tabla").addEventListener("click", () => abrirTabla(true));
$("tabla-cerrar").addEventListener("click", () => abrirTabla(false));
$("tabla-borrar").addEventListener("click", () => { E.orden = []; E.orden_correcto = false; abrirTabla(true); cambio(); });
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
$("ficha-cerrar").addEventListener("click", () => { if (REC.activo) salirRecorrido(); else { $("ficha").hidden = true; RES.quitar(); } });
$("b-prueba").addEventListener("click", () => PRUEBA?.abrir(true));
$("prueba-cerrar").addEventListener("click", () => PRUEBA?.abrir(false));
$("resumen-ok").addEventListener("click", () => abrirResumen(false));
$("resumen-cerrar").addEventListener("click", () => abrirResumen(false));
$("resumen-nueva").addEventListener("click", () => { sesion.reiniciar(); TL.olvidar(); abrirResumen(true); });
$("aviso-cerrar").addEventListener("click", limpiarAvisos);
$("b-sonido").addEventListener("click", () => { const on = alternarSonido(); $("b-sonido").dataset.activo = String(on); $("b-sonido").setAttribute("aria-label", on ? "Silenciar" : "Activar sonido"); });
addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!$("tabla").hidden) abrirTabla(false); else if (!$("cajon").hidden) abrirCajon(false); else if (E.modo === "ocular") cerrarCerca();
});

// solo para capturas y pruebas automáticas
window.__ph = {
  vasoCerca: () => ({ vista: vistaNormal, orbitado, cercaVaso, viaje: !!viaje, vivas, espuma: +espuma.toFixed(2), burbujas: burbujas.count }), tla: () => TLA, sonda3d: () => { TLA.dibujar(escena, camara); return vista3d(performance.now(), true).ultima; },
  campoDebe: () => vigia.debe(),
  E, G, T, P, TIRA, FR, VC, estado, empezarDe, abrirCerca, cerrarCerca, anotar, nuevaTira, tirarTira, sacarGotero, regresarGotero, medirVaso, unaGotaDe, ponerEnCarta,
  abrirGuia, abrirTabla, abrirCajon, modoConocer, ficha, abrirRecorrido, irA, irParte, abrirResumen, aviso, ordenar,
  tlamatini: () => TL, cuaderno: () => C,
  guia: () => ({ activa: GUIAME?.G.activa, paso: GUIAME?.G.paso, de: L?.guiame.length, id: L?.guiame[GUIAME?.G.paso]?.id || null, control: guiaActual?.control || null }),
  prueba: () => PRUEBA, reto: () => PRUEBA?.actual()?.id, sesion: () => JSON.parse(JSON.stringify(sesion.datos())), seleccion: () => RES?.actual()?.nombre || null,
  elegida: () => {                                // Conocer: ¿la pieza se marcó, quedó a la vista y su letrero cabe?
    const s = RES?.actual(), r = renderer.domElement.getBoundingClientRect(), e = $("etiqueta").getBoundingClientRect(); if (!s) return null;
    const p = RES.caja().getCenter(new THREE.Vector3()).project(camara), x = (p.x + 1) / 2 * r.width, y = (1 - p.y) / 2 * r.height;
    return { nombre: s.nombre, viaje: !!viaje, mallas: s.base.length, centro: [Math.round(x), Math.round(y)], ala: x > 0 && x < r.width && y > 0 && y < r.height, letrero: [e.left, e.right].map(Math.round), cabe: e.width > 0 && e.left >= 0 && e.right <= innerWidth };
  },
  fichas: () => FICHAS.length,
  ph: (id) => (id === "mezcla" ? VC.m.ph() : FR[id].m.ph()),
  puntoQue(p, sirve) {                            // un punto cerca de p donde el dedo sí agarra lo que se busca
    for (let r = 0; r <= 60; r += 3) for (let a = 0; a < (r ? 12 : 1); a++) {
      const x = Math.round(p.x + r * Math.cos(a * Math.PI / 6)), y = Math.round(p.y + r * Math.sin(a * Math.PI / 6));
      if (document.elementFromPoint(x, y) !== renderer.domElement) continue;
      const h = bajoElDedo({ clientX: x, clientY: y });
      if (h && sirve(h)) return { x, y };
    }
    return null;
  },
  // centro en pantalla de lo que se toca: frasco:<id>, gotero, envase, tira, zona, pipeta, vaso, bote, carta
  pantalla(que) {
    camara.updateMatrixWorld(); escena.updateMatrixWorld(true);
    const [q, id] = que.split(":");
    if (q === "frasco") return this.puntoQue(aPantalla(new THREE.Vector3(FR[id].x, 0.035, FRASCO_Z)), (h) => h.control === "frasco" && h.id === id);
    if (q === "gotero") { const f = FR[E.gotero_fuera]; return f && this.puntoQue(aPantalla(f.bulbo.getWorldPosition(new THREE.Vector3())), (h) => h.control === "gotero"); }
    if (q === "envase") return this.puntoQue(aPantalla(new THREE.Vector3(ENVASE.x, ENVASE.alto * 0.5, ENVASE.z)), (h) => h.control === "envase");
    if (q === "tira") return this.puntoQue(aPantalla(tiraNodo.localToWorld(new THREE.Vector3(TIRA_LARGO * 0.7, 0.002, 0))), (h) => h.control === "tira");
    if (q === "zona") return this.puntoQue(aPantalla(tiraNodo.localToWorld(new THREE.Vector3(ZONA_LARGO * 0.4, 0.002, 0))), (h) => h.control === "tira");
    if (q === "pipeta") { pipeta.updateMatrixWorld(true); return this.puntoQue(aPantalla(pipeta.localToWorld(new THREE.Vector3(0, 0.12, 0))), (h) => h.control === "pipeta"); }
    if (q === "tapa") { tapaEnvase.updateMatrixWorld(true); return this.puntoQue(aPantalla(tapaEnvase.localToWorld(new THREE.Vector3(0, 0.006, 0))), (h) => h.control === "tapa"); }
    if (q === "vaso") return aPantalla(bocaVaso());
    if (q === "bote") return aPantalla(new THREE.Vector3(BOTE.x, BOTE.alto, BOTE.z));
    if (q === "boca") return aPantalla(new THREE.Vector3(FR[id].x, 0.08, FRASCO_Z));
    if (q === "punto_tira") return aPantalla(puntoTira());
    return null;
  },
  // ¿se ve lo que pide el paso? (pruebas, estándar §3): el punto de la pieza dentro del lienzo, que el dedo la agarre ahí,
  // sin botón encima, y la punta de la flecha sobre su silueta (con 40 px de holgura arriba)
  aLaVista() {
    const c = E.modo === "normal" ? guiaActual?.control : null;
    if (!c) return null;
    let m = /^(frasco|gotero)_(.+)$/.exec(c);
    const que = m ? (m[1] === "frasco" ? `frasco:${m[2]}` : "gotero") : c;
    const sirve = (h) => (m ? (m[1] === "frasco" ? h.control === "frasco" && h.id === m[2] : h.control === "gotero") : h.control === c);
    const p = this.pantalla(que);
    if (!p) return { id: guiaActual.id, c, dentro: false, tocable: false, libre: false, flecha: null };
    const r = renderer.domElement.getBoundingClientRect(), h = bajoElDedo({ clientX: p.x, clientY: p.y });
    const dentro = p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom;
    const tocable = !!h && sirve(h), libre = document.elementFromPoint(p.x, p.y) === renderer.domElement;
    const caja = new THREE.Box3();
    for (const o of realces[c]?.mallas?.length ? realces[c].mallas : apuntes[c] || []) caja.expandByObject(o);
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    const q = new THREE.Vector3();
    camara.updateMatrixWorld();
    if (!caja.isEmpty()) for (let i = 0; i < 8; i++) {
      q.set(i & 1 ? caja.max.x : caja.min.x, i & 2 ? caja.max.y : caja.min.y, i & 4 ? caja.max.z : caja.min.z).project(camara);
      const sx = r.left + (q.x + 1) / 2 * r.width, sy = r.top + (1 - q.y) / 2 * r.height;
      x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy);
    }
    const f = SENAL?.el && !SENAL.el.hidden ? SENAL.el.getBoundingClientRect() : null;
    const punta = f && { x: f.left + f.width / 2, y: f.bottom };
    const flecha = punta ? punta.x >= x0 - 12 && punta.x <= x1 + 12 && punta.y >= y0 - 40 && punta.y <= y1 : null;
    return { id: guiaActual.id, c, dentro, tocable, libre, flecha, punta: punta && [Math.round(punta.x), Math.round(punta.y)], pieza: [x0, y0, x1, y1].map(Math.round), x: Math.round(p.x), y: Math.round(p.y) };
  },
  // un campo de la carta de cerca (px de pantalla) y la tira
  pantallaCarta(n) {
    if (!geoCarta) return null;
    const r = CAMPO_EL.getBoundingClientRect(), k = geoCarta.dpr;
    if (n === "tira") { const t = geoCarta.tira; return { x: r.left + (t.x0 + t.x1) / 2 / k, y: r.top + (t.y0 + (t.y1 - t.y0) * 0.35) / k }; }
    const c = geoCarta.campos[n - 1]; return { x: r.left + c.cx / k, y: r.top + (c.rielY + geoCarta.fh * 0.5) / k };
  },
  bajo: (x, y) => bajoElDedo({ clientX: x, clientY: y }),
  mundo: () => Q.mundo, maitl: () => ({ carta: CT.estado("carta"), punta: CT.estado("punta"), revisar: CT.revisar() }),
  listo: () => !!GUIAME, cambio, sonido: sonidoActivo,
  cam: () => camara.position.toArray().map((v) => +v.toFixed(5)),
  irPaso(k) { GUIAME.G.paso = k; GUIAME.G.marcados = k; cambio(); },
  camaraKit: () => CAM, ponerCam(p, t) { camara.position.set(...p); if (t) controles.target.set(...t); controles.update(); orbitado = true; cambio(); },
  objetivo: () => controles.target.toArray(), viajando: () => !!viaje, vista: () => vistaNormal,
  quieto: () => !viaje && !cercaVaso && !G.gota && G.k >= 1 && !T.de && !T.espera && P.fase === "casa",
  orilla: () => orillaDe([...ORDEN.map((id) => FR[id].liq), VC.liq]),
  // la raya del nivel de un frasco en pantalla: su orilla de atrás, que asoma arriba de la etiqueta
  nivelEn(id) { camara.updateMatrixWorld(); const r = 0.0155, a = Math.PI - 0.55; return aPantalla(new THREE.Vector3(FR[id].x + r * Math.sin(a), FR[id].liq.nivel, FRASCO_Z + r * Math.cos(a))); },
  medidas: () => ({ TIRA_LARGO, ZONA_LARGO, vaso: VC.liq?.total, frasco: FR.agua?.liq.total }),
};
if (CAPTURA && CAPTURA !== "frio") iniciar();            // «frio»: con la portada, como un arranque real
