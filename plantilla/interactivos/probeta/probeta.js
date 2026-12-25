// Probeta graduada de 100 mL, hecha con el kit (../kit/), como la balanza y el termómetro. En la mesa: la probeta
// (probeta.glb, PYREX 3022-100 sin marca) al centro, el vaso de precipitados de 250 mL con agua (vaso.glb) a la derecha,
// un gotero de plástico al frente, el sólido que se mide y una tina para vaciar a la izquierda (esos tres los dibuja la
// página). Datos (partes, controles, Guíame, cuidado, errores, preguntas y retos): probeta.json, copia de
// plantilla/datos-instrumentos/probeta.json, leído por ../kit/datos.js.
//
// Se usa como la de verdad: se vierte con el vaso (el primer segundo despacio, luego chorro), se termina gota a gota con
// el gotero (o se saca el agua de más metiéndolo), se lee lo más bajo del menisco con los ojos a su altura (la paralaje
// se dibuja en la lectura de cerca), y el volumen de un sólido se mide por lo que sube el agua al meterlo resbalando con
// la probeta inclinada. Las condiciones de pasos, errores y retos están en el archivo de datos y las evalúa el kit; aquí
// va la física, la mesa, los gestos, el dibujo de la lectura y los sonidos.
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
const SON = crearSonido({ pieza: "probeta" });
import { cargarDatos } from "../kit/datos.js";
import { crearResaltado, llenarFicha } from "../kit/resaltado.js";
import { crearGuiame, crearTlamatini } from "../kit/guiame.js";
import { crearCuaderno } from "../kit/cuaderno.js";
import { crearPrueba, retoDeDatos } from "../kit/prueba.js";
import { crearSesion, filasResumen, llenarResumen, vigilarErrores } from "../kit/evidencia.js";
import { crearLiquido, crearChorro, verter } from "../kit/liquido.js";
import { campoRespuesta, leerNumero } from "../kit/respuesta.js";
import { dibujarLectura, corrimiento, MM_POR_ML } from "./lectura.js";
import { instalarAvisos, reportar } from "../kit/aviso-error.js";
import { vigilarNegro, vigilarVista3d } from "../kit/lienzo-seguro.js";
import { crearCalidad, limitarTexturas, contornosChicos } from "../kit/calidad.js";
import { crearReposoNitido } from "../kit/reposo-nitido.js";
// estándar §14: contorno por pieza (cuerpo 1.1 mm, piezas 0.8 mm, las de menos de 2 cm 0.6 mm)
const _caja = new THREE.Box3(), _tam = new THREE.Vector3();
function grosorDe(o, propios) {
  for (let p = o; p; p = p.parent) if (p.name && propios[p.name]) return propios[p.name];
  _caja.setFromObject(o); _caja.getSize(_tam);
  return Math.max(_tam.x, _tam.y, _tam.z) < 0.02 ? 0.0006 : 0.0008;
}
instalarAvisos("probeta");

const $ = (id) => document.getElementById(id);
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
const suave = (k) => k * k * (3 - 2 * k);
const CAPTURA = new URLSearchParams(location.search).get("captura");
const MODELOS = ["probeta", "vaso"];
const modelosPrevios = MODELOS.map((n) => fetch(`${n}.glb`).then((r) => { if (!r.ok) throw new Error(`modelo ${n}`); return r.arrayBuffer(); }));
const datosPrevios = cargarDatos("probeta.json");

// ---------------------------------------------------------------- medidas (probeta.json → constantes y movimientos)
const GOTA = 0.05;                    // mL por gota (USP: 20 gotas por mL)
const DERRAME = 112;                  // mL: con más, el agua sale por el pico
const A_ML_MM = 1 / MM_POR_ML;        // mL por mm de altura en la probeta
const PIVOTE_X = -0.031;              // la arista de la base del lado del pico: ahí gira al inclinarla
const ESCALA_LIQ = 1.12;              // el interior del .glb mide 100 mL; se estira para que quepan 112
const VERTER_SUAVE = 2, VERTER_CHORRO = 8, SACAR = 0.5, FUGA = 0.8;   // mL/s
const VASO_CASA = new THREE.Vector3(0.125, 0, 0.02), VASO_GIRO = THREE.MathUtils.degToRad(62);
const TINA = { x: -0.25, z: 0.0, ancho: 0.2, fondo: 0.13, alto: 0.045 };
const GOTERO_CASA = new THREE.Vector3(-0.125, 0.0075, 0.13), SOLIDO_CASA = new THREE.Vector3(0.07, 0, 0.1);
// nivel del agua del vaso (vaso.json, nivel_por_volumen: mL → m sobre su base)
const TABLA_VASO = [[0, 0.0026], [25, 0.01084], [50, 0.01852], [75, 0.02619], [100, 0.03387], [125, 0.04154], [150, 0.04922], [175, 0.05689], [200, 0.06457], [225, 0.07224], [250, 0.07992], [275, 0.08747]];
const TABLA_PROBETA = [[0, 0.0122], [50, 0.0122 + 50 * 0.001913], [100, 0.0122 + 100 * 0.001913]];

const E = {
  agua: 0, solido: 0, sumergido: 0, solido_elegido: "piedra", ojos: 90, inclinacion: 0, protector: "puesto", rota: false, revisada: false,
  de_cerca: false, vertiendo: false, objetivo: 0, derramado: false, de_golpe: false, respuesta: "nada", respondio: false, pregunta: "nivel",
  vaso: 200, ojosMeta: null, orilla: 0, pistaGotero: 0, charco: false,
  modo: "normal", conocer: false,
};
const PAGINA0 = { ...E };
let L = null, SOLIDOS = {};

// el estado para las condiciones del archivo de datos: sus variables + las derivadas (nivel, ojos_a_nivel, cubierta…)
function estado() {
  const s = {};
  for (const k of Object.keys(L?.inicial || {})) if (k in E) s[k] = E[k];
  return L ? L.derivar(s) : s;
}
const nivel = () => E.agua + E.sumergido;
const dePie = () => E.inclinacion < 2;
// lo que el sólido queda bajo el agua: entero si el agua lo cubre; si no, solo hasta la superficie (como un prisma)
function calcSumergido() {
  const m = SOLIDOS[E.solido_elegido];
  if (!(E.solido > 0) || !m) return 0;
  const V = E.solido, a = V / m.alto;              // mL por mm del sólido
  if ((E.agua + V) / A_ML_MM >= m.alto) return V;
  return Math.min(V, a * (E.agua / (A_ML_MM - a)));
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
// ligera, con la vista quieta: el último cuadro se repite con más puntos para que se lea la escala (esta pieza no pasa por Tlahcuilo)
const REPOSO = crearReposoNitido({ renderer, pintar: (e, c) => renderer.render(e, c), ocupado: () => !!gesto || !!viaje, puede: () => CAL.nivel === "ligera" && !CAL.bajo && E.modo === "normal" });
REPOSO.prender();

function distPara(tam) {
  const vfov = THREE.MathUtils.degToRad(camara.fov), hfov = 2 * Math.atan(Math.tan(vfov / 2) * camara.aspect);
  return tam / Math.sin(Math.min(vfov, hfov) / 2) * (camara.aspect < 1 ? 0.72 : 1.04);
}
function poseVista(n) {
  const fija = (t, d, tam, cel) => { const tt = new THREE.Vector3(...t); return { p: tt.clone().addScaledVector(new THREE.Vector3(...d).normalize(), distPara(camara.aspect < 1 && cel || tam)), t: tt }; };
  if (n === "escala") { const y = probetaL ? limitar(probetaL.nivel, 0.03, 0.22) : 0.11; return fija([0, y, 0], [0.05, 0.06, 1], 0.06, 0.075); }
  if (n === "boca") return fija([-0.01, 0.235, 0], [0.25, 0.9, 1], 0.07);
  return fija([-0.04, camara.aspect < 1 ? 0.105 : 0.09, 0.05], [0.16, 0.3, 1], 0.22, 0.16);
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

// ---------------------------------------------------------------- la mesa
const partes = {}, tocables = [], zonas = [], realces = {}, apuntes = {};
// contorno de la guía por control (lo que se resalta en el 3D)
const REALCE = { revisar: ["probeta"], leer: ["probeta"], inclinar: ["probeta"], mirar: ["probeta"], protector: ["probeta_protector"], verter: ["vaso"], gotero: ["gotero"], meter_solido: ["solido"] };
let FICHAS = [], fichaActual = null;
let giro = null, raizP = null, raizV = null, probetaL = null, vasoL = null, chorroVaso = null, chorroProbeta = null;
let gotero = null, gotaMalla = null, tina = null, charco = null, grieta = null, protectorMesa = null;
const solidos = {};                         // piedra, canicas, tornillo: Group con userData.dentro(k) para acomodar
let bocaY = 0.25, vasoR = 0.035, vasoH = 0.095;

function nombreDe(o) { while (o) { if (o.userData?.nombre) return o.userData.nombre; if (o.name && partes[o.name]) return o.name; o = o.parent; } return null; }
function parteDe(o) { while (o) { if (FICHAS.some((f) => f.nodo === o.name)) return o.name; o = o.parent; } return null; }
function controlDeNombre(n) {
  if (!n) return null;
  if (n === "probeta_protector") return "protector";
  if (n.startsWith("probeta")) return "probeta";
  if (n.startsWith("vaso")) return "verter";
  if (n === "gotero") return "gotero";
  if (n === "solido") return "solido";
  return null;
}
const tipoDe = (o) => o.material?.userData?.tipo;
const mat = (nombre, hex, tipo = "toon") => materialNPR({ name: nombre, userData: { cv_tipo: tipo, cv_hex: hex } });
function malla(geo, m, borde = 0.0006) { const x = new THREE.Mesh(geo, m); if (borde) contorno(x, borde); return x; }
const torno = (pts, seg = 28) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);

function hacerGotero() {                       // gotero de plástico (pipeta de transferencia de 3 mL, ≈ 155 mm): origen en la punta
  const g = new THREE.Group(); g.name = "gotero"; g.userData.nombre = "gotero";
  const m = mat("gotero_plastico", "EEF1F3");
  g.add(malla(torno([[0.0007, 0], [0.0011, 0], [0.0029, 0.014], [0.0029, 0.112], [0.0055, 0.118], [0.0075, 0.13], [0.0072, 0.145], [0.004, 0.152], [0, 0.153]]), m));
  for (let k = 1; k <= 3; k++) { const r = malla(new THREE.CylinderGeometry(0.00295, 0.00295, 0.0005, 16), mat("gotero_raya", "7D8796"), 0); r.position.y = 0.03 + k * 0.012; g.add(r); }
  const z = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.16, 10), new THREE.MeshBasicMaterial({ visible: false }));
  z.position.y = 0.08; z.userData.nombre = "gotero"; g.add(z); zonas.push(z);
  return g;
}
function hacerPiedra() {                        // canto rodado de ≈ 2.2 × 2 × 4 cm (9 mL), el largo en y
  const geo = new THREE.IcosahedronGeometry(1, 2), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.07 * Math.sin(x * 7.1 + y * 3.3) + 0.05 * Math.cos(z * 6.2);
    p.setXYZ(i, x * 0.011 * k, (y + 1) * 0.0195 * k, z * 0.0098 * k);
  }
  geo.computeVertexNormals();
  const g = new THREE.Group(); g.add(malla(geo, mat("piedra", "8D8A84")));
  g.userData.acomodar = (dentro) => { g.children[0].rotation.set(0, 0, dentro ? 0.18 : 0); };
  g.userData.mesa = { rot: new THREE.Euler(0, 0.5, Math.PI / 2), y: 0.0108 };
  return g;
}
function hacerCanicas() {                       // 5 canicas de 16 mm: en la probeta, en zigzag (12.6 mm más arriba cada una)
  const g = new THREE.Group(), r = 0.008;
  const colores = ["7FB6A5", "6A9BD1", "D9A35A", "7FB6A5", "C77A8A"];
  for (let k = 0; k < 5; k++) g.add(malla(new THREE.SphereGeometry(r, 20, 14), mat(`canica_${k}`, colores[k], "toon")));
  // solo las 5 canicas: la zona invisible para el dedo se agrega después como 6.º hijo y con k = 5 quedaba en NaN (x sin
  // valor): el rayo «chocaba» con ella en cualquier punto y la cámara ya no giraba (mono, 20 dic)
  g.userData.acomodar = (dentro) => g.children.slice(0, 5).forEach((c, k) => {
    if (dentro) c.position.set((k % 2 ? 1 : -1) * 0.0049, r + k * 0.0126, 0);
    else c.position.set([-0.012, 0.004, 0.02, -0.004, 0.012][k], r, [0.006, -0.008, 0.004, 0.014, 0.018][k]);
  });
  g.userData.mesa = { rot: new THREE.Euler(0, 0, 0), y: 0 };
  return g;
}
function hacerTornillo() {                      // tornillo de acero de ≈ 4 mL: cuerda de 8 mm × 50 mm y cabeza hexagonal
  const g = new THREE.Group(), m = mat("tornillo", "9AA1AB", "metal");
  const c = malla(new THREE.CylinderGeometry(0.004, 0.004, 0.05, 16), m); c.position.y = 0.025;
  const h = malla(new THREE.CylinderGeometry(0.0075, 0.0075, 0.0055, 6), m); h.position.y = 0.0528;
  const t = new THREE.Group(); t.add(c, h); g.add(t);
  g.userData.acomodar = (dentro) => { t.rotation.set(0, 0, dentro ? 0.22 : 0); };
  g.userData.mesa = { rot: new THREE.Euler(0, -0.4, Math.PI / 2), y: 0.0075 };
  return g;
}
function hacerTina() {                          // tina de plástico para vaciar
  const g = new THREE.Group(); g.name = "tina"; g.userData.nombre = "tina";
  const m = mat("tina", "8E9AA8"), { ancho: a, fondo: f, alto: h } = TINA, e = 0.004;
  for (const [w, hh, d, x, y, z] of [[a, e, f, 0, e / 2, 0], [a, h, e, 0, h / 2, f / 2], [a, h, e, 0, h / 2, -f / 2], [e, h, f, a / 2, h / 2, 0], [e, h, f, -a / 2, h / 2, 0]]) {
    const b = malla(new THREE.BoxGeometry(w, hh, d), m); b.position.set(x, y, z); g.add(b);
  }
  g.position.set(TINA.x, 0, TINA.z);
  return g;
}

function prepararModelos(gs) {
  const [gP, gV] = gs;
  for (const g of gs) g.traverse((o) => { if (/^(probeta|vaso)/.test(o.name)) partes[o.name] = o; });
  raizP = partes.probeta; raizV = gV;
  for (const c of Object.keys(REALCE)) realces[c] = { material: materialRealce(), mallas: [] };
  // la probeta gira sobre la arista de su base del lado del pico
  giro = new THREE.Group(); giro.position.set(PIVOTE_X, 0, 0); escena.add(giro);
  gP.position.x = -PIVOTE_X; giro.add(gP);
  gV.position.copy(VASO_CASA); escena.add(gV);
  for (const n of ["vaso_arena", "vaso_sal"]) if (partes[n]) partes[n].visible = false;
  // la mesa, la tina, el gotero y los sólidos (los dibuja la página)
  const mesa = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.002, 0.5), mat("mesa_p", "C9CFD8"));
  mesa.position.set(-0.06, -0.0011, 0.03); escena.add(mesa);
  tina = hacerTina(); escena.add(tina);
  gotero = hacerGotero(); escena.add(gotero);
  gotaMalla = new THREE.Mesh(new THREE.SphereGeometry(0.0018, 10, 8), new THREE.MeshBasicMaterial({ color: "#5a9fd6" }));
  gotaMalla.visible = false; gotaMalla.raycast = () => {}; escena.add(gotaMalla);
  solidos.piedra = hacerPiedra(); solidos.canicas = hacerCanicas(); solidos.tornillo = hacerTornillo();
  for (const [id, g] of Object.entries(solidos)) {
    g.name = `solido_${id}`; g.userData.nombre = "solido";
    const z = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 8), new THREE.MeshBasicMaterial({ visible: false }));
    z.position.y = 0.012; z.userData.nombre = "solido"; g.add(z); zonas.push(z); g.userData.zona = z;
    escena.add(g);
  }
  charco = new THREE.Mesh(new THREE.CircleGeometry(0.06, 36), new THREE.MeshBasicMaterial({ color: "#9cc8e8", transparent: true, opacity: 0.55, depthWrite: false }));
  charco.rotation.x = -Math.PI / 2; charco.position.set(-0.045, 0.0004, 0.05); charco.scale.set(1, 0.7, 1); charco.visible = false; escena.add(charco);
  // materiales (NPR del kit) y contornos; el agua la pone el kit (liquido.js)
  const mallas = [];
  for (const g of [...gs, gotero, tina, ...Object.values(solidos)]) g.traverse((o) => { if (o.isMesh && o.material.visible !== false) mallas.push(o); });
  for (const o of mallas) {
    if (o.parent?.isMesh && o.geometry === o.parent.geometry) continue;      // contornos
    const nombre = nombreDe(o);
    if (gs.some((g) => { let p = o; while (p) { if (p === g) return true; p = p.parent; } return false; })) o.material = materialNPR(o.material);
    const tipo = tipoDe(o);
    if (tipo === "liquido") {
      if (nombre === "probeta_menisco") { o.material.transparent = true; o.material.depthWrite = false; o.material.uniforms.uOpacidad.value = 0.7; o.renderOrder = 1; o.raycast = () => {}; }
      continue;
    }
    // auditoría de A: el vidrio casi no se veía en el celular; un poco más de cuerpo (sin contorno: se vería a través)
    if (tipo === "vidrio" && o.material.uniforms?.uOpacidad) o.material.uniforms.uOpacidad.value = 0.42;
    tocables.push(o);
    if (gs.includes(o.parent) || /^(probeta|vaso)/.test(nombre || "")) { if (tipo === "toon" || tipo === "metal" || tipo === "coral") contorno(o, grosorDe(o, {})); }
    for (const [c, ns] of Object.entries(REALCE)) {
      if (tipo === "vidrio" || !ns.some((n) => { let p = o; while (p) { if (p.name === n || p.userData?.nombre === n || (n === "solido" && p.userData?.nombre === "solido")) return true; p = p.parent; } return false; })) continue;
      if (c === "meter_solido" || c === "gotero" || c === "verter") { /* se agregan abajo para que sigan a su objeto */ }
      const r = contorno(o, 0.0017, realces[c].material); r.visible = false; r.renderOrder = 2; realces[c].mallas.push(r);
    }
  }
  // el protector cuando está quitado: en la mesa, junto a la probeta (copia con los materiales ya puestos)
  protectorMesa = partes.probeta_protector.clone(); protectorMesa.name = "probeta_protector"; escena.add(protectorMesa);
  protectorMesa.position.set(-0.085, 0, 0.085); protectorMesa.rotation.set(0, 0, 0);
  protectorMesa.updateMatrixWorld(true);
  protectorMesa.position.y -= new THREE.Box3().setFromObject(protectorMesa).min.y;
  protectorMesa.traverse((o) => { if (o.isMesh && !(o.parent?.isMesh && o.geometry === o.parent.geometry)) tocables.push(o); });
  protectorMesa.visible = false;
  // el vaso es de vidrio: su contorno de guía va en el agua y la escala no sirve; se usa una caja de alambre a su medida
  gV.updateMatrixWorld(true);
  const cajaV = new THREE.Box3().setFromObject(partes.vaso_cuerpo);
  vasoR = (cajaV.max.x - cajaV.min.x) / 2; vasoH = cajaV.max.y - cajaV.min.y;
  const aro = new THREE.Mesh(new THREE.CylinderGeometry(vasoR * 1.02, vasoR * 1.02, vasoH, 32, 1, true), new THREE.MeshBasicMaterial({ visible: false }));
  aro.position.set(0, vasoH / 2, 0); aro.userData.nombre = "vaso_cuerpo"; gV.add(aro); zonas.push(aro); realces.verter.mallas.push(aro);
  // la probeta: zona de toque gruesa (el tubo mide 29 mm) y su caja para la flecha
  raizP.updateMatrixWorld(true);
  bocaY = new THREE.Box3().setFromObject(partes.probeta_cuerpo).max.y;
  const zp = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, bocaY, 12), new THREE.MeshBasicMaterial({ visible: false }));
  zp.position.y = bocaY / 2; zp.userData.nombre = "probeta_cuerpo"; raizP.add(zp); zonas.push(zp);
  for (const c of ["revisar", "leer", "inclinar", "mirar"]) if (!realces[c].mallas.length) realces[c].mallas.push(zp);
  // la flecha de la guía apunta a la parte alta del tubo (no arriba del anillo): en cel la tarjeta de Guíame la taparía
  const marca = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.03, 0.02), new THREE.MeshBasicMaterial({ visible: false }));
  marca.position.y = bocaY * 0.62; marca.raycast = () => {};
  const porta = new THREE.Group(); porta.add(marca); raizP.add(porta);   // el kit sube al padre si es malla (la raíz lo es)
  for (const c of ["revisar", "leer", "inclinar", "mirar"]) apuntes[c] = [marca];
  // grieta (si se estrella) y el protector cuando está quitado (en la mesa)
  grieta = new THREE.Mesh(new THREE.BoxGeometry(0.0006, 0.03, 0.0006), new THREE.MeshBasicMaterial({ color: "#39404d" }));
  grieta.position.set(0.004, 0.022, 0.0147); grieta.rotation.z = 0.5; grieta.visible = false; raizP.add(grieta);
  // el agua: la probeta (interior estirado a 112 mL) y el vaso, recortadas por el kit; dos chorros
  partes.probeta_liquido.scale.y = ESCALA_LIQ;
  raizP.updateMatrixWorld(true);
  probetaL = crearLiquido(partes.probeta_liquido, { tabla: TABLA_PROBETA });
  vasoL = crearLiquido(partes.vaso_liquido, { tabla: TABLA_VASO });
  chorroVaso = crearChorro(escena); chorroProbeta = crearChorro(escena);
}

// ---------------------------------------------------------------- lo que se mueve en cada cuadro
let vasoK = 0, sostenVaso = false, tVerter = 0, tSonido = 0;
const G = { pose: "casa", k: 1, de: null, t0: 0, activo: false, pendientes: 0, tSig: 0, tHold: 0, sacando: false, cayendo: null, tSuelto: 0 };   // el gotero
let animSolido = null;                          // { tipo: "resbala" | "cae" | "sale" | "casa", t0, dur, de }
const qA = new THREE.Quaternion(), qB = new THREE.Quaternion(), vA = new THREE.Vector3(), vB = new THREE.Vector3();

function poseGotero(p) {
  const sup = probetaL && E.agua + E.sumergido > 0.05 ? probetaL.nivel : 0.0122;
  if (p === "arriba") return { p: vA.set(0.003, bocaY + 0.012, 0).clone(), q: qA.identity().clone() };
  if (p === "dentro") return { p: vA.set(0.003, Math.max(0.022, sup - 0.012), 0).clone(), q: qA.identity().clone() };
  return { p: GOTERO_CASA.clone(), q: qA.setFromEuler(new THREE.Euler(0, 0, -Math.PI / 2)).clone() };
}
function moverGotero(p) {
  if (G.pose === p) return;
  G.de = { p: gotero.position.clone(), q: gotero.quaternion.clone() }; G.pose = p; G.k = 0; G.t0 = performance.now();
}
const goteroListo = () => G.k >= 1 && G.pose !== "casa";
function poseSolidoDentro(k = 1) {               // en la probeta: abajo, recargado en la pared; k < 1: todavía bajando
  raizP.updateMatrixWorld(true);
  const p = raizP.localToWorld(new THREE.Vector3(0, 0.0125 + (1 - k) * (bocaY - 0.06), 0));
  return { p, q: raizP.getWorldQuaternion(new THREE.Quaternion()) };
}
function actualizarModelo(t, dt) {
  if (!giro) return;
  // la probeta: girada sobre la arista de la base; de 60° a 100° la mano la levanta sobre la tina
  const th = THREE.MathUtils.degToRad(E.inclinacion);
  giro.rotation.z = th;
  giro.position.y = 0.15 * suave(limitar((E.inclinacion - 60) / 40, 0, 1));
  partes.probeta_protector.visible = E.protector === "puesto";
  protectorMesa.visible = E.protector !== "puesto";
  grieta.visible = E.rota;
  charco.visible = E.charco;
  // el vaso: sube junto a la boca y se inclina mientras el dedo esté en él
  vasoK = limitar(vasoK + (sostenVaso && E.vaso > 0 && dePie() ? 1 : -1) * dt / 450, 0, 1);
  const kv = suave(vasoK), lab = new THREE.Vector3(-vasoR, vasoH, 0);
  const rot = new THREE.Euler(0, 0, VASO_GIRO), labG = lab.clone().applyEuler(rot);
  const destino = new THREE.Vector3(0.002 - labG.x, bocaY + 0.03 - labG.y, 0);
  raizV.position.lerpVectors(VASO_CASA, destino, kv);
  raizV.position.y += Math.sin(vasoK * Math.PI) * 0.02;
  raizV.rotation.set(0, 0, VASO_GIRO * kv);
  vasoL.volumen = E.vaso; vasoL.actualizar();
  // el agua de la probeta (con el sólido dentro sube): la recorta el kit
  giro.updateMatrixWorld(true);
  probetaL.volumen = Math.min(DERRAME, nivel()); probetaL.actualizar();
  const sup = probetaL.nivel;
  partes.probeta_menisco.visible = dePie() && nivel() > 0.05;
  partes.probeta_menisco.position.y = 0.012 + 0.001913 * Math.min(DERRAME, nivel());
  // chorro del vaso: de su labio a la superficie del agua (o al fondo)
  if (E.vertiendo) {
    raizV.updateMatrixWorld(true);
    const p0 = raizV.localToWorld(lab.clone()), fin = Math.max(0.0125, nivel() > 0.05 ? sup : 0.0125);
    chorroVaso.mostrar([p0, new THREE.Vector3(p0.x * 0.5 + 0.001, p0.y - 0.008, 0), new THREE.Vector3(0.002, p0.y - 0.03, 0), new THREE.Vector3(0.002, fin, 0)],
      tVerterSeg() < 1 ? 0.0011 : 0.0019);
  } else chorroVaso.ocultar();
  // al inclinar: lo que rebasa la boca sale por el pico (si cae en la tina, bien; si no, a la mesa)
  if (!dePie() && probetaL.exceso() > 0.01) {
    const r = verter(probetaL, [], dt / 1000, { chorro: chorroProbeta, piso: 0 });
    if (r.salio > 0) {
      E.agua = Math.max(0, E.agua - r.salio);

      const enTina = r.fin && Math.abs(r.fin.x - TINA.x) < TINA.ancho / 2 && Math.abs(r.fin.z - TINA.z) < TINA.fondo / 2;
      if (!enTina) { E.derramado = true; E.charco = true; }
      if (t - tSonido > 120) { SON.suena("agua.vierte", { fuerza: 0.6 }); tSonido = t; }
    }
  } else chorroProbeta.ocultar();
  // el gotero
  if (G.k < 1) G.k = Math.min(1, (t - G.t0) / 320);
  const pg = poseGotero(G.pose), e = suave(G.k);
  if (G.de) { gotero.position.lerpVectors(G.de.p, pg.p, e); gotero.quaternion.slerpQuaternions(G.de.q, pg.q, e); }
  else { gotero.position.copy(pg.p); gotero.quaternion.copy(pg.q); }
  if (G.pose !== "casa") { gotero.position.y += Math.sin(G.k * Math.PI) * 0.03; }
  gotaMalla.visible = !!G.cayendo && E.modo === "normal";
  if (G.cayendo) { const k = G.cayendo.k; gotaMalla.position.set(0.003, G.cayendo.y0 + (G.cayendo.y1 - G.cayendo.y0) * k * k, 0); }
  // los sólidos: el elegido en la mesa o dentro de la probeta; los otros, guardados
  for (const [id, g] of Object.entries(solidos)) {
    const elegido = id === E.solido_elegido;
    g.visible = elegido;
    g.userData.zona.visible = elegido && !(E.solido > 0);
    if (!elegido) continue;
    if (arrastre) continue;
    const dentro = E.solido > 0 && (!animSolido || animSolido.tipo !== "sale");
    g.userData.acomodar(dentro && (!animSolido || animSolido.tipo !== "casa"));
    let k = animSolido ? Math.min(1, (t - animSolido.t0) / animSolido.dur) : 1;
    if (dentro) {
      const meta = poseSolidoDentro(animSolido ? (animSolido.tipo === "cae" ? k * k : suave(k)) : 1);
      if (animSolido && k < 0.15 && animSolido.de) g.position.lerpVectors(animSolido.de, meta.p, k / 0.15); else g.position.copy(meta.p);
      g.quaternion.copy(meta.q);
    } else if (animSolido?.tipo === "sale") {        // resbala por la boca y cae a la tina
      const de = animSolido.de, a = new THREE.Vector3(TINA.x, 0.006, TINA.z);
      g.position.lerpVectors(de, a, suave(k)); g.position.y += Math.sin(k * Math.PI) * 0.03;
    } else {
      const m = g.userData.mesa;
      const casa = SOLIDO_CASA.clone().setY(m.y);
      if (animSolido?.tipo === "casa") { g.position.lerpVectors(animSolido.de, casa, suave(k)); g.position.y += Math.sin(k * Math.PI) * 0.05; }
      else g.position.copy(casa);
      g.quaternion.setFromEuler(m.rot);
    }
    if (animSolido && k >= 1) {
      const fin = animSolido.tipo; animSolido = null;
      if (fin === "sale") animSolido = { tipo: "casa", t0: t + 500, dur: 700, de: g.position.clone() };
      if (fin === "resbala" || fin === "cae") SON.suena("gota.cae", { fuerza: 0.15 });
    }
  }
}
const tVerterSeg = () => (performance.now() - tVerter) / 1000;

// ---------------------------------------------------------------- física: verter, gotas, fugas
function fisica(dt, t) {
  const h = dt / 1000, antes = E.agua;
  let mueve = false;
  if (E.ojosMeta !== null) {                       // los ojos bajan solos a nivel (consecuencia de la paralaje)
    const d = E.ojosMeta - E.ojos, paso = 160 * h;
    E.ojos = Math.abs(d) <= paso ? E.ojosMeta : E.ojos + Math.sign(d) * paso;
    if (E.ojos === E.ojosMeta) E.ojosMeta = null;
    mueve = true;
  }
  if (!$("respuesta").hidden) return mueve;       // el reloj y el agua se detienen mientras escribe
  // el vaso vierte cuando ya llegó a la boca: el primer segundo despacio, luego chorro
  const vertia = E.vertiendo;
  E.vertiendo = sostenVaso && vasoK >= 1 && E.vaso > 0 && dePie();
  if (E.vertiendo && !vertia) tVerter = performance.now();
  if (vertia && !E.vertiendo && E.vaso <= 0) aviso("El vaso se quedó sin agua: llénalo otra vez en «Material».");
  if (E.vertiendo) {
    const q = Math.min(E.vaso, (tVerterSeg() < 1 ? VERTER_SUAVE : VERTER_CHORRO) * h);
    E.agua += q; E.vaso -= q;
    if (t - tSonido > 120) { SON.suena("agua.vierte", { fuerza: tVerterSeg() < 1 ? 0.3 : 0.8 }); tSonido = t; }
  }
  if (sostenVaso || (vasoK > 0 && vasoK < 1)) mueve = true;
  // el gotero: gotas mientras el dedo siga (cada vez más seguidas), una sola con un toque; o saca agua
  if (G.k < 1) mueve = true;
  if (goteroListo() && G.pose === "arriba" && !G.cayendo && (G.pendientes > 0 || (G.activo && t >= G.tSig))) {
    if (G.pendientes > 0) G.pendientes--;
    const ritmo = Math.max(100, 330 - 230 * Math.min(1, (t - G.tHold) / 2000));
    G.tSig = t + ritmo;
    const fondo = nivel() > 0.05 ? probetaL.nivel : 0.0125;
    G.cayendo = { t0: t, k: 0, y0: bocaY + 0.01, y1: fondo, dur: Math.min(380, 140 + 1400 * Math.sqrt(Math.max(0, bocaY - fondo) * 0.01)) };
  }
  if (G.cayendo) {
    G.cayendo.k = Math.min(1, (t - G.cayendo.t0) / G.cayendo.dur);
    if (G.cayendo.k >= 1) { G.cayendo = null; E.agua += GOTA; SON.suena("gota.cae", { fuerza: 0.6 }); vibrar(4); tocoAlgo(); }
    mueve = true;
  }
  if (G.sacando && goteroListo() && G.pose === "dentro" && E.agua > 0) { E.agua = Math.max(0, E.agua - SACAR * h); mueve = true; }
  if (!G.activo && !G.sacando && !G.cayendo && !G.pendientes && G.pose !== "casa" && t - G.tSuelto > 1500) moverGotero("casa");
  if (G.pose !== "casa") mueve = true;
  // derrame con la probeta de pie: pasa de 112 mL y sale por el pico a la mesa
  E.sumergido = calcSumergido();
  if (dePie() && nivel() > DERRAME) {
    E.agua = Math.max(0, DERRAME - E.sumergido); E.sumergido = calcSumergido();
    if (!E.derramado) { SON.suena("agua.derrama"); vibrar(30); }
    E.derramado = true; E.charco = true;
  }
  // estrellada: el agua se sale poco a poco
  if (E.rota && E.agua > 0) { E.agua = Math.max(0, E.agua - FUGA * h); mueve = true; }
  // el sólido sale al vaciarla boca abajo
  if (E.solido > 0 && E.inclinacion > 95 && !animSolido) {
    const g = solidos[E.solido_elegido];
    E.solido = 0; E.de_golpe = false; E.sumergido = 0;
    animSolido = { tipo: "sale", t0: t, dur: 600, de: g.position.clone() };
    SON.suena("solido.sale");
  }
  if (animSolido) mueve = true;
  // vacía, de pie y fuera de un reto: la mesa se seca
  if (E.charco && dePie() && E.agua < 0.1 && !PRUEBA?.reto.activo) { E.charco = false; E.derramado = false; }
  if (Math.abs(E.agua - antes) > 1e-6) { E.respondio = false; mueve = true; }
  return mueve || !dePie() || E.orilla > t || E.pistaGotero > t;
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

let ERRORES = null, LECTURA = [];
const TEXTO_ERROR = {
  se_paso: (s) => `Te pasaste de la raya de ${s.objetivo}: el agua quedó arriba. Saca el agua de más con el gotero: arrástralo hacia abajo, dentro de la probeta.`,
  derrame: () => "¡Se derramó! Pasó de 112 mL y el agua salió por el pico a la mesa. Arriba de 100 ya no hay rayas: vacíala y empieza con menos.",
  solido_de_golpe: () => "¡Cayó de golpe! Salpicó agua y el golpe estrelló el fondo: el agua se sale. Inclina la probeta para que el sólido resbale.",
  no_cubre: () => "El sólido asoma sobre el agua: lo que subió el nivel es menos que su volumen. Necesitas más agua desde el principio.",
};
const TEXTO_LECTURA = {
  inclinada: () => "La probeta está inclinada: el agua toca dos rayas distintas. Tócala para ponerla de pie y vuelve a leer.",
  paralaje: (s) => `Leíste con los ojos ${s.ojos > 0 ? "arriba" : "abajo"} del agua: la raya parece otra. Mira cómo cambia al bajar a nivel y vuelve a leer.`,
  contestar_pasado: (s) => `El agua quedó arriba de la raya de ${s.objetivo}: así no vale. Saca el agua de más con el gotero hasta la raya.`,
  orilla_del_menisco: () => "Leíste en la orilla de la curva, donde el agua se sube por el vidrio. Se lee en lo más bajo: mira las dos líneas.",
};
const ORDEN_LECTURA = ["inclinada", "paralaje", "contestar_pasado", "orilla_del_menisco"];
function alEntrarError(e, s) {
  aviso(TEXTO_ERROR[e.id]?.(s) || e.consecuencia, 6000); vibrar(30);
  if (e.id === "se_paso") E.pistaGotero = performance.now() + 7000;
  cambio();
}

// ---------------------------------------------------------------- reglas (lo que la mano cambia)
function tocoAlgo() { E.respondio = false; cambio(); }
function inclinar(grados) {
  const v = Math.round(limitar(grados, 0, 110) * 10) / 10;
  if (v === E.inclinacion) return;
  if (Math.floor(v / 15) !== Math.floor(E.inclinacion / 15)) SON.suena("probeta.inclina", { fuerza: 0.4 });
  E.inclinacion = v < 2 ? 0 : v; tocoAlgo();
}
function ponerDePie() { if (E.inclinacion > 0) { E.inclinacion = 0; SON.suena("probeta.asienta"); vibrar(10); tocoAlgo(); } }
function revisar() {
  E.revisada = true; tocoAlgo();
  aviso(E.rota ? "Está estrellada: no la uses. Pide otra en «Material» y avisa a tu maestra o maestro." : "Revisada: el vidrio está entero, sin grietas ni despostilladas.");
}
function protector() {
  E.protector = E.protector === "puesto" ? "quitado" : "puesto"; SON.suena("protector.cambia"); tocoAlgo();
  if (E.protector === "quitado") aviso("Sin el anillo de plástico, si la probeta se cae pega el vidrio. Tócalo para regresarlo.");
}
function sostenerVaso(v) {
  if (v && !dePie()) { aviso("Ponla de pie para verter: toca la probeta."); return; }
  if (v && E.vaso <= 0) { aviso("El vaso ya no tiene agua: llénalo en «Material»."); return; }
  if (v && E.rota) { aviso("Está estrellada: el agua se sale. Pide otra probeta en «Material»."); return; }
  sostenVaso = v; cambio();
}
function verterYa(mL) {                            // controles alternativos: el vaso sirve de una vez
  if (!dePie()) { aviso("Ponla de pie para verter."); return; }
  const q = Math.min(E.vaso, mL); E.agua += q; E.vaso -= q; SON.suena("agua.vierte", { fuerza: 0.6 }); tocoAlgo();
}
function goteroEmpezar(t = performance.now()) {    // dedo en el gotero: va a la boca y suelta gotas
  if (!dePie()) { aviso("Ponla de pie para agregar gotas."); return false; }
  G.activo = true; G.pendientes = Math.max(G.pendientes, 1); G.tHold = t; G.tSig = t + 330; G.sacando = false;
  moverGotero("arriba"); cambio(); return true;
}
function goteroSacar(v) {                          // gotero dentro del agua: saca mientras el dedo siga abajo
  if (v && !dePie()) return;
  G.sacando = v; if (v) { G.activo = false; G.pendientes = 0; moverGotero("dentro"); } else { G.tSuelto = performance.now(); moverGotero("arriba"); }
  cambio();
}
function goteroSoltar() { G.activo = false; G.tSuelto = performance.now(); if (G.sacando) goteroSacar(false); cambio(); }
function unaGota(signo) {                          // controles alternativos
  if (signo > 0) { if (goteroEmpezar()) G.activo = false; }
  else { E.agua = Math.max(0, E.agua - GOTA); SON.suena("gota.cae", { fuerza: 0.8 }); tocoAlgo(); }
  G.tSuelto = performance.now();
}
function meterSolido(de = null) {                  // el sólido llega a la boca: resbala si está inclinada; si no, cae de golpe
  if (E.solido > 0 || animSolido) return;
  const m = SOLIDOS[E.solido_elegido], g = solidos[E.solido_elegido];
  const golpe = E.inclinacion < 20;
  E.solido = m.volumen; E.sumergido = calcSumergido();
  animSolido = { tipo: golpe ? "cae" : "resbala", t0: performance.now(), dur: golpe ? 260 : 1100, de: de || g.position.clone() };
  if (golpe) {
    E.de_golpe = true;
    E.agua = Math.max(0, E.agua - Math.min(2, E.agua));        // salpica
    if (E.solido_elegido !== "canicas") { E.rota = true; setTimeout(() => SON.suena("probeta.rompe"), 230); }
    SON.suena("solido.golpea"); vibrar(40);
  } else { SON.suena("solido.resbala", { fuerza: 0.5 }); aviso("Resbaló por la pared, despacio. Ahora ponla de pie para leer.", 3000); }
  tocoAlgo();
}
function moverOjos(d) { E.ojosMeta = null; E.ojos = limitar(Math.round((E.ojos + d) * 10) / 10, -120, 120); tocoAlgo(); }

// la respuesta escrita (Guíame, la lectura de cerca o la barra): se revisa con los errores de lectura del archivo
function responder(texto) {
  const v = typeof texto === "number" ? texto : leerNumero(texto);
  if (!Number.isFinite(v)) return "Escribe el número en mililitros, por ejemplo 37";
  const reto = !!PRUEBA?.reto.activo, s = L.derivar({ ...estado(), respuesta: v, respondio: true });
  const malos = ORDEN_LECTURA.map((id) => LECTURA.find((e) => e.id === id)).filter((e) => e && e.f(s));
  for (const e of malos) sesion.error(e.id);
  const correcto = E.pregunta === "volumen" ? s.volumen_del_solido : s.nivel;
  sesion.anotar("respuestas", { dif: +(v - correcto).toFixed(2), ojos: Math.round(E.ojos), pregunta: E.pregunta, reto: reto ? PRUEBA.actual().id : null });
  // consecuencias: los ojos bajan solos, las dos líneas en la curva, la flecha al gotero
  if (malos.some((e) => e.id === "paralaje")) { E.ojosMeta = 0; SON.suena("error.avisa", { fuerza: 0.4 }); }
  if (malos.some((e) => e.id === "orilla_del_menisco")) E.orilla = performance.now() + 8000;
  if (malos.some((e) => e.id === "contestar_pasado")) E.pistaGotero = performance.now() + 7000;
  if (reto) {                                      // en un reto la respuesta es final: se revisa contra sus condiciones
    E.respuesta = v; abrirRespuesta(false);
    const ok = PRUEBA.revisar({ ...estado(), respuesta: v }, { final: true });
    if (!ok && malos.length) aviso(TEXTO_LECTURA[malos[0].id](s), 6000);
    cambio(); return true;
  }
  if (malos.length) { vibrar(30); cambio(); return TEXTO_LECTURA[malos[0].id](s); }
  E.respuesta = v; E.respondio = true;
  const tol = E.pregunta === "volumen" ? 1 : 0.5;
  if (Math.abs(v - correcto) > tol) {
    cambio();
    return E.pregunta === "volumen" ? "No coincide: lee el nivel nuevo con los ojos a nivel y réstale el de antes." : "No coincide: busca el número de abajo y cuenta las rayas hasta lo más bajo de la curva.";
  }
  aviso(E.pregunta === "volumen" ? `¡Bien! El sólido mide ${v} mL: lo que subió el agua.` : `¡Bien! Marca ${v} mL.`, 3000);
  abrirRespuesta(false); cambio();
  return true;
}
function abrirRespuesta(v = true) {
  $("respuesta").hidden = !v;
  if (!v) { cambio(); return; }
  $("respuesta-titulo").textContent = E.pregunta === "volumen" ? "¿Cuánto subió el agua?" : "¿Cuánto marca?";
  $("respuesta-sub").textContent = E.pregunta === "volumen" ? "Nivel con el sólido menos nivel sin él, en mililitros. El reloj se detiene mientras escribes." : "Escríbelo en mililitros. El reloj se detiene mientras escribes.";
  $("respuesta-nota").hidden = true; $("respuesta-valor").value = "";
  if (!CAPTURA) $("respuesta-valor").focus();
}

// ---------------------------------------------------------------- Guíame, Conocer, prueba y evidencia (kit)
let GUIAME = null, RES = null, PRUEBA = null, sesion = null;
let guiaActual = null, tListo = 0, pasoVisto = -1, tCerrar = 0;
const CONTROLES_3D = new Set(["verter", "inclinar", "meter_solido", "revisar", "protector"]);
const GUIA_HTML = { normal: {}, ocular: { mirar: ".b-paso[data-control=mirar]" } };
function base() {                                  // estado de partida: variables del archivo + lo de la página
  const { nota, ...usar } = L.datos.arranque_usar || {};
  return { ...PAGINA0, ...L.inicial, ...usar, modo: E.modo, conocer: E.conocer };
}
function empezarDe(arr) {
  const { nota, ...a } = arr || {};
  Object.assign(E, base(), a);
  sostenVaso = false; vasoK = 0; animSolido = null; arrastre = null;
  Object.assign(G, { pose: "casa", k: 1, de: null, activo: false, pendientes: 0, sacando: false, cayendo: null });
  E.sumergido = calcSumergido();
  ERRORES?.reiniciar();
  cambio();
}
// Tlamatini (misterio y predicciones) y Amatl (cuaderno): docs/amatl-tlamatini.md
let T = null, C = null;
function prepararMotores() {
  C = crearCuaderno({ datos: L.datos, boton: $("resumen-cuaderno"), aviso: (t) => { if ($("aviso").hidden) aviso(t, 3000); } });   // no tapa un aviso de la práctica
  T = crearTlamatini(L.datos.tlamatini, { derivar: L.derivar, recordar: "probeta", cambio,
    alGuardar: (r) => C.guardar({ tipo: "medicion", titulo: r.pregunta, datos: [["Predijiste", r.predijiste], ["Pasó", r.paso ?? "no se alcanzó a ver"]] }) });
}
const misterio = () => T.misterio({ alInvestigar: () => abrirGuia(true) });
function prepararKit() {
  LECTURA = L.errores.filter((e) => e.al_responder && e.f);
  const contados = L.errores.filter((e) => e.f && e.cuenta).map((e) => e.id);
  sesion = crearSesion("probeta-sesion-v1", contados);
  window.__sesion = sesion;
  ERRORES = vigilarErrores(L.errores.filter((e) => !e.al_responder), { sesion, alEntrar: alEntrarError });
  prepararMotores();
  L.guiame = T.conPasos(L.guiame);
  GUIAME = crearGuiame({
    pasos: L.guiame, sesion, arranque: L.arranqueGuia, aplicar: (a) => empezarDe(a),
    responder: (variable, v) => responder(v),
    listo: "Mediste como en el laboratorio: 50 mL con los ojos a nivel, el volumen de la piedra por desplazamiento y la probeta vacía, de pie y protegida.",
    alListo: () => { if (!tListo) tListo = setTimeout(() => { tListo = 0; if (GUIAME.G.paso >= L.guiame.length) abrirGuia(false); }, AVISO_MS); },
  });
  GUIAME.llenarLista();
  RES = crearResaltado({ partes, parteDe, parteEn, camara, lienzo: renderer.domElement, escena: $("escena"), zonaLibre,
    titulo: () => fichaActual?.f[0] || "", activo: () => E.modo === "normal", cambio, grosor: 0.0009 });
  const BIEN = {
    justo_37: "37 mL justos: vertiste despacio, terminaste gota a gota y leíste con los ojos a nivel.",
    piedra: (ms) => `Lo que subió el agua es el volumen de la piedra. Resbaló por la pared y la probeta quedó entera (${Math.round(ms / 1000)} s).`,
  };
  const retos = L.retos.filter((r) => !r.usa && r.condiciones.length && r.condiciones.every((c) => c.f)).map((r) => retoDeDatos(r, {
    empezar: () => { if (GUIAME.G.activa) abrirGuia(false); if (E.modo === "ocular") cerrarOcular(); irA("completa"); cambio(); },
    alEmpezar: (x) => { aviso(`¡Reto! ${x.datos.texto}`); cambio(); },
    bien: BIEN[r.id] || "¡Reto logrado!",
    fueraDeTiempo: "Se acabó el tiempo. Recuerda: vierte despacio, termina con el gotero y lee lo más bajo de la curva con los ojos a nivel.",
  }));
  PRUEBA = crearPrueba({
    preguntas: L.preguntas, retos, sesion, abrirResumen, vibrar, barajar: true, aplicar: (a) => empezarDe(a),
    perfecto: "¡Perfecto! Ahora demuéstralo con la probeta.", repaso: "Repasa con «Conocer» o sigue con el reto práctico.",
  });
}
function abrirResumen(v = true) {
  $("resumen").hidden = !v;
  if (!v) return;
  const d = sesion.datos(), rs = (d.respuestas || []);
  const filas = filasResumen(d, L.resumenErrores.filter(([id]) => L.errores.some((e) => e.id === id && e.f)), L.preguntas.length);
  filas.push(["Lecturas escritas / diferencia media", rs.length ? `${rs.length} / ${(rs.reduce((a, r) => a + Math.abs(r.dif), 0) / rs.length).toFixed(1)} mL` : "—"]);
  llenarResumen($("resumen-lista"), filas);
  $("resumen-ok").focus();
}
function abrirGuia(v = true) {
  clearTimeout(tListo); tListo = 0;
  limpiarAvisos();
  if (v && E.modo === "ocular") cerrarOcular();
  GUIAME.reiniciar(v);                             // con v: aplica arranque_guia (probeta vacía, 50 mL pedidos)
  $("pasos").hidden = !v;
  $("b-guia").setAttribute("aria-pressed", String(v));
  if (v) { $("ficha").hidden = true; $("pista").hidden = true; RES.quitar(); if (E.modo === "normal") irA("completa"); }
  else { $("pista").hidden = false; E.objetivo = 0; }
  pasoVisto = -1;
  cambio();
}
function guiaDelPaso(s) {
  const a = GUIAME.actual(s);
  if (!a) return null;
  return { control: a.control, id: a.paso.id, pide: a.paso.pide, cadaCuadro: a.cadaCuadro, texto: `Paso ${a.n} de ${a.de} · ${a.texto}` };
}
// Guíame (estándar §3, 10 dic): al cambiar de paso, si el alumno giró la cámara, regresa a la vista donde se ve la pieza
// del paso (todo el montaje cabe en «completa»); después gira como quiera
let encuadreDe = "";
function encuadrarPaso() {
  const clave = guiaActual ? `${E.modo}:${GUIAME.G.paso}` : "";
  if (clave === encuadreDe) return;
  encuadreDe = clave;
  if (guiaActual && E.modo === "normal" && !REC.activo && (vistaNormal !== "completa" || orbitado)) irA("completa");
}
function ficha(n, f = FICHAS.find((x) => x.nodo === n)) {
  if (E.modo !== "normal" || !f) return;
  fichaActual = f;
  llenarFicha(f.f);
  $("pista").hidden = true;
  RES.seleccionar(f.nodo);
  $("etiqueta").textContent = f.f[0];
  if (f.nodo === "probeta_cuerpo") { E.revisada = true; cambio(); }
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
  if (f.punto) { raizP.updateMatrixWorld(true); c = new THREE.Vector3(...f.punto).applyMatrix4(raizP.matrixWorld); tam = 0.05; }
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
const visibleDe = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
function parteEn(ev) {
  rayo(ev);
  const h = rc.intersectObjects([...tocables, ...zonas], false).find((x) => visibleDe(x.object));
  if (!h) return null;
  const n = h.object.userData.nombre;
  return n && FICHAS.some((f) => f.nodo === n) ? n : parteDe(h.object);
}
// lo que hay bajo el dedo: { control, nombre } (lo primero visible con control; la tina y la mesa no hacen nada)
function bajoElDedo(ev) {
  rayo(ev);
  for (const h of rc.intersectObjects([...tocables, ...zonas], false)) {
    if (!visibleDe(h.object)) continue;
    const nombre = nombreDe(h.object);
    let control = controlDeNombre(nombre);
    if (control === "solido" && E.solido > 0) control = "probeta";        // ya está dentro: es la probeta
    return control ? { control, nombre } : null;
  }
  return null;
}
function aPantalla(v) {
  const r = renderer.domElement.getBoundingClientRect(), q = v.clone().project(camara);
  return { x: r.left + (q.x + 1) / 2 * r.width, y: r.top + (1 - q.y) / 2 * r.height };
}
let gesto = null, arrastre = null;
const planoArrastre = new THREE.Plane(), pArr = new THREE.Vector3();
function conectarToques() {
  const el = renderer.domElement;
  el.addEventListener("pointerdown", (ev) => {
    if (CAM?.pasando()) return;                           // kit/camara.js: dos dedos sobre una pieza son un pellizco de la cámara (24 dic)
    if (E.modo !== "normal" || gesto) return;
    const h = E.conocer ? null : bajoElDedo(ev);
    if (!h) { gesto = { conocer: true, x0: ev.clientX, y0: ev.clientY, id: ev.pointerId }; return; }
    const t = performance.now();
    gesto = { ...h, x0: ev.clientX, y0: ev.clientY, id: ev.pointerId, movio: false, t0: t, th0: E.inclinacion };
    if (h.control === "probeta") {
      giro.updateMatrixWorld(true);
      gesto.P = aPantalla(giro.localToWorld(new THREE.Vector3(0, 0, 0)));
      gesto.a0 = Math.atan2(gesto.P.x - ev.clientX, gesto.P.y - ev.clientY);
      gesto.lejos = Math.hypot(gesto.P.x - ev.clientX, gesto.P.y - ev.clientY) > 40;
    }
    if (h.control === "verter") sostenerVaso(true);
    if (h.control === "gotero") goteroEmpezar(t);
    controles.enabled = false;
    try { el.setPointerCapture(ev.pointerId); } catch { /* eventos sintéticos */ }
    cambio();
  });
  el.addEventListener("pointermove", (ev) => {
    if (!gesto || gesto.conocer || ev.pointerId !== gesto.id) return;
    const dx = ev.clientX - gesto.x0, dy = ev.clientY - gesto.y0;
    if (!gesto.movio && Math.hypot(dx, dy) > 8) {
      gesto.movio = true;
      if (gesto.control === "solido" && !(E.solido > 0)) {
        const g = solidos[E.solido_elegido];
        planoArrastre.setFromNormalAndCoplanarPoint(camara.getWorldDirection(new THREE.Vector3()).negate(), g.position.clone().setY(g.position.y + 0.02));
        arrastre = { id: E.solido_elegido };
      }
    }
    if (!gesto.movio) return;
    if (gesto.control === "probeta") {
      const a = Math.atan2(gesto.P.x - ev.clientX, gesto.P.y - ev.clientY);
      inclinar(gesto.lejos ? gesto.th0 + THREE.MathUtils.radToDeg(a - gesto.a0) : gesto.th0 - dx * 0.5);
    } else if (gesto.control === "gotero" && dy > 25 && !G.sacando) goteroSacar(true);
    else if (arrastre) { rayo(ev); if (rc.ray.intersectPlane(planoArrastre, pArr)) { solidos[arrastre.id].position.copy(pArr).setY(Math.max(0.004, pArr.y)); cambio(); } }
  });
  const soltar = (ev) => {
    if (!gesto || ev.pointerId !== gesto.id) return;
    const g = gesto; gesto = null; controles.enabled = E.modo !== "ocular";
    if (g.control === "verter") sostenerVaso(false);
    if (g.control === "gotero") goteroSoltar();
    if (arrastre) {                                // ¿lo soltó en la boca de la probeta?
      const id = arrastre.id, pos = solidos[id].position.clone(); arrastre = null;
      giro.updateMatrixWorld(true);
      const boca = aPantalla(raizP.localToWorld(new THREE.Vector3(0, bocaY, 0)));
      const r = Math.max(46, Math.hypot(aPantalla(raizP.localToWorld(new THREE.Vector3(0.03, bocaY, 0))).x - boca.x, 1) * 1.6);
      if (Math.hypot(ev.clientX - boca.x, ev.clientY - boca.y) < r) meterSolido(pos);
      else { animSolido = { tipo: "casa", t0: performance.now(), dur: 450, de: pos }; aviso("Suéltalo en la boca de la probeta, arriba del tubo.", 2500); }
      cambio(); return;
    }
    cambio();
    if (g.movio || Math.hypot(ev.clientX - g.x0, ev.clientY - g.y0) > 8) return;
    if (g.conocer) { const p = parteEn(ev); if (p && E.conocer) ficha(p); return; }
    const cg = GUIAME?.G.activa ? guiaActual?.control : null;
    if (g.control === "probeta") {
      if (cg === "revisar" && !E.revisada) revisar();
      else if (!dePie()) ponerDePie();
      else abrirOcular();
    } else if (g.control === "protector") protector();
    else if (g.control === "solido") aviso("Arrástralo hasta la boca de la probeta. Antes, inclina la probeta: arrastra su boca hacia la izquierda.", 4000);
  };
  el.addEventListener("pointerup", soltar);
  el.addEventListener("pointercancel", (ev) => { if (gesto && ev.pointerId === gesto.id) { gesto.movio = true; soltar(ev); } });   // un gesto cancelado (pellizco) no es un toque
}

// ---------------------------------------------------------------- lectura de cerca (2D)
const CAMPO_EL = $("campo"), cg = CAMPO_EL.getContext("2d");
// vigías (kit/lienzo-seguro.js): la lectura de cerca de la probeta es un dibujo sobre fondo claro y la vista 3D siempre tiene la mesa; si alguna
// queda en negro o vacía, se avisa en pantalla (una vez)
const vigia = vigilarNegro({ nombre: "la lectura de cerca de la probeta", lienzo: () => CAMPO_EL,
  debeVerse: () => E.modo === "ocular" && CAMPO_EL.getBoundingClientRect().width > 0, detalle: () => `lado ${CAMPO_EL.width}×${CAMPO_EL.height}` });
const vista3d = vigilarVista3d({ nombre: "la vista 3D de la probeta", lienzo: () => renderer.domElement, debeVerse: () => $("cargando").hidden });
let geoCampo = null;
function datosLectura(s) {
  const m = SOLIDOS[E.solido_elegido];
  return {
    nivel: s.nivel, ojos: E.ojos, inclinacion: E.inclinacion, rota: E.rota, solido_mm: E.solido > 0 ? m.alto : 0, solido_tipo: E.solido_elegido,
    gotero: { y: G.sacando ? 1 : 0, gota: G.cayendo ? G.cayendo.k : null, guia: guiaActual?.control === "gotero" || E.pistaGotero > performance.now() },
    orilla: E.orilla > performance.now(),
  };
}
function pintarCampo() {
  const r = CAMPO_EL.getBoundingClientRect(), dpr = CAL.dprCampo();
  const W = Math.round((r.width || 640) * dpr), H = Math.round((r.height || 440) * dpr);
  if (CAMPO_EL.width !== W || CAMPO_EL.height !== H) { CAMPO_EL.width = W; CAMPO_EL.height = H; }
  const s = estado();
  geoCampo = dibujarLectura(cg, W, H, datosLectura(s));
  geoCampo.dpr = W / (r.width || 640);
  $("ocular-info").textContent = s.nivel > 0.05
    ? `Lo más bajo de la curva parece tocar ${(s.nivel + corrimiento(E.ojos)).toFixed(1)} mililitros. Tus ojos están ${textoOjos()}.`
    : `La probeta está vacía. Tus ojos están ${textoOjos()}.`;
}
const textoOjos = () => (Math.abs(E.ojos) <= 5 ? "a la altura del agua" : `${Math.abs(Math.round(E.ojos))} mm ${E.ojos > 0 ? "arriba" : "abajo"} del agua`);
function enGotero(ev) {
  const g = geoCampo?.gotero; if (!g) return false;
  const r = CAMPO_EL.getBoundingClientRect(), x = (ev.clientX - r.left) * geoCampo.dpr, y = (ev.clientY - r.top) * geoCampo.dpr;
  return x >= g.x0 && x <= g.x1 && y >= g.y0 && y <= g.y1;
}
function conectarCampo() {                      // arrastrar arriba o abajo en el dibujo: mueve los ojos; el gotero: gotas o sacar
  let g = null;
  CAMPO_EL.addEventListener("pointerdown", (ev) => {
    if (!geoCampo) return;
    g = { id: ev.pointerId, y: ev.clientY, y0: ev.clientY, gotero: enGotero(ev) };
    if (g.gotero) goteroEmpezar();
    try { CAMPO_EL.setPointerCapture(ev.pointerId); } catch { /* prueba */ }
  });
  CAMPO_EL.addEventListener("pointermove", (ev) => {
    if (!g || ev.pointerId !== g.id) return;
    if (g.gotero) { if (ev.clientY - g.y0 > 25 * (geoCampo.dpr > 1.5 ? 1 : 1) && !G.sacando) goteroSacar(true); return; }
    const d = -(ev.clientY - g.y) * geoCampo.dpr / geoCampo.ojosPx; g.y = ev.clientY;
    moverOjos(d);
  });
  const fin = (ev) => { if (!g || ev.pointerId !== g.id) return; if (g.gotero) goteroSoltar(); else { E.ojos = Math.round(E.ojos); cambio(); } g = null; };
  CAMPO_EL.addEventListener("pointerup", fin); CAMPO_EL.addEventListener("pointercancel", fin);
}
let oCampo = null, tAbrioOcular = 0;
function abrirOcular() {
  if (E.modo === "ocular") return;
  tAbrioOcular = performance.now();
  E.modo = "ocular"; E.de_cerca = true; limpiarAvisos(); pasoVisto = -1;
  if (E.conocer) modoConocer(false);
  RES?.quitar();
  $("escena").hidden = true; $("ocular").hidden = false;
  if (controles) controles.enabled = false;         // con el lienzo oculto (0 × 0) un giro de dos dedos a medias dividía entre cero: cámara en NaN
  cambio();
}
function cerrarOcular() {
  if (E.modo !== "ocular") return;
  E.modo = "normal"; E.de_cerca = false; limpiarAvisos(); tCerrar = 0;
  $("ocular").hidden = true; $("escena").hidden = false; if (controles) controles.enabled = true;
  ajustar(); cambio();
}
// en la lectura de cerca la tarjeta de Guíame no se ve: el campo para escribir del paso va bajo la pista
function campoOcular(gd) {
  const id = gd?.pide ? gd.id : null;
  if (oCampo.dataset.paso === String(id)) return;
  oCampo.dataset.paso = String(id);
  oCampo.replaceChildren(...(id ? [campoRespuesta(gd.pide, (v) => responder(v))] : []));
  oCampo.hidden = !id;
}

// ---------------------------------------------------------------- material y lectura real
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
  const elegir = (id) => () => { if (E.solido > 0) { aviso("Primero vacía la probeta: el sólido está dentro."); return; } E.solido_elegido = id; tocoAlgo(); };
  $("cajon-lista").replaceChildren(
    ...["piedra", "canicas", "tornillo"].map((id) => boton(id, SOLIDOS[id].nombre, `${SOLIDOS[id].nota_corta}`, E.solido_elegido === id, elegir(id))),
    boton("vaso", "Llenar el vaso (200 mL)", `Ahora tiene ${Math.round(E.vaso)} mL.`, false, () => { E.vaso = 200; SON.suena("agua.vierte", { fuerza: 0.6 }); tocoAlgo(); }),
    boton("otra", "Otra probeta", E.rota ? "Esta se estrelló: avisa a tu maestra o maestro y usa otra." : "Vacía, de pie y revisada.", false,
      () => { Object.assign(E, { agua: 0, solido: 0, sumergido: 0, rota: false, inclinacion: 0, derramado: false, charco: false, de_golpe: false, protector: "puesto" }); animSolido = null; SON.suena("probeta.asienta"); tocoAlgo(); }),
  );
  $("cajon-cerrar").focus();
}
const REAL = { i: 0 };
function abrirFoto(v = true) {
  $("foto-tarjeta").hidden = !v;
  if (!v) return;
  const ls = L.resultado.lecturas_reales.filter((x) => x.nivel_mL != null), m = ls[REAL.i % ls.length], c = $("foto-lectura");
  const nv = m.con_solido_mL ?? m.nivel_mL;
  dibujarLectura(c.getContext("2d"), c.width, c.height, { nivel: nv, ojos: 0 }, { gotero: false });
  $("foto-pie").textContent = m.con_solido_mL != null ? `Con el sólido: ${m.con_solido_mL} mL (antes ${m.nivel_mL} mL)` : `${m.nivel_mL} mL`;
  $("foto-nota").textContent = (m.nota ? m.nota.charAt(0).toUpperCase() + m.nota.slice(1) + ". " : "") + L.resultado.lectura.como_se_lee;
  $("foto-otra").textContent = `Otra lectura (${(REAL.i % ls.length) + 1}/${ls.length})`;
}

// ---------------------------------------------------------------- UI y ciclo
function textoDonde(s) {
  if (E.rota) return "Estrellada";
  const pos = dePie() ? "de pie" : E.inclinacion > 90 ? "boca abajo" : "inclinada";
  if (s.nivel < 0.05) return `Vacía · ${pos}`;
  return `Con agua${E.solido > 0 ? ` y ${SOLIDOS[E.solido_elegido].corto}` : ""} · ${pos}`;
}
function sincronizarUI(s) {
  $("estado").textContent = textoDonde(s);
  $("v-ojos").textContent = Math.abs(E.ojos) <= 5 ? "a nivel" : `${Math.abs(Math.round(E.ojos))} mm ${E.ojos > 0 ? "arriba" : "abajo"}`;
}
function pistaLectura(s) {
  if (!dePie()) return "La probeta está inclinada: vuelve a la mesa y tócala para ponerla de pie.";
  if (s.nivel < 0.05) return "Está vacía: vuelve a la mesa y mantén el dedo en el vaso para verter.";
  if (!s.ojos_a_nivel) return "Pon los ojos a la altura del agua: arrastra hacia abajo o arriba sobre el dibujo.";
  return "Ojos a nivel: lee la raya que toca lo más bajo de la curva. Toca el gotero para una gota; arrástralo hacia abajo para sacar.";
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
  if (L && fisica(dt, t)) sucio = true;
  if (guiaActual?.cadaCuadro) sucio = true;
  if (!sucio) return;
  sucio = false;
  if (GUIAME) {
    if (GUIAME.G.activa) {                         // la guía decide qué se pide escribir y hasta cuándo vale «50 mL»
      const id = L.guiame[GUIAME.G.paso]?.id;
      E.pregunta = id === "leer2" ? "volumen" : "nivel";
      if (GUIAME.G.paso > L.guiame.findIndex((p) => p.id === "leer")) E.objetivo = 0;
    }
    const s = estado();
    ERRORES.revisar(s);
    GUIAME.evaluar(s);
    guiaActual = GUIAME.G.activa ? guiaDelPaso(s) : null;
    encuadrarPaso();
  }
  const s = estado();
  sincronizarUI(s);
  actualizarModelo(t, dt);
  if (E.modo === "normal" && vistaNormal === "escala" && !orbitado && !viaje) ponerCamara(poseVista("escala"));
  // en la lectura de cerca, un paso que se hace en la mesa (verter, inclinar, la piedra) o que se lee en la tarjeta regresa solo a la mesa
  if (E.modo === "ocular" && guiaActual && (CONTROLES_3D.has(guiaActual.control) || !guiaActual.control)) { if (!tCerrar) tCerrar = t + 1800; else if (t >= tCerrar) cerrarOcular(); sucio = true; }
  else tCerrar = 0;
  const pista = E.pistaGotero > t ? "gotero" : null;
  const control = guiaActual?.control || pista;
  for (const [c, r] of Object.entries(realces)) { const ver = E.modo === "normal" && control === c; for (const m of r.mallas) m.visible = ver && m.material.visible !== false; }
  SENAL?.apuntar(E.modo === "normal" && control && realces[control] && !REC.activo ? apuntes[control] || realces[control].mallas : null);
  document.querySelectorAll(".guiada").forEach((el) => el.classList.remove("guiada"));
  const sel = guiaActual && GUIA_HTML[E.modo === "ocular" ? "ocular" : "normal"][guiaActual.control];
  if (sel) document.querySelector(sel)?.classList.add("guiada");
  $("o-pista-guia").textContent = guiaActual ? guiaActual.texto : pistaLectura(s);
  if (oCampo) campoOcular(E.modo === "ocular" && guiaActual?.control ? guiaActual : null);
  // en la mesa, el campo para escribir de un paso que se lee de cerca no se muestra (la tarjeta crece y tapa la mesa en cel)
  if (guiaActual) $("paso-acciones").hidden = !!guiaActual.pide && E.modo === "normal" && !$("paso-acciones").querySelector("button:not([type=submit])");
  if (RES?.actual()) RES.material.uniforms.uGrosor.value = 0.0009 + 0.0005 * (0.5 + 0.5 * Math.sin(t / 260));
  uAtenuar.value = RES?.actual() && E.modo === "normal" ? 1 : 0;
  if (E.modo === "ocular") { try { pintarCampo(); } catch (err) { reportar(err, "pintar la lectura"); } vigia(); }
  else {
    camara.updateMatrixWorld();
    uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse);
    REPOSO.antes(); renderer.render(escena, camara); REPOSO.despues(escena, camara);
    CAL.cuadro(t);
    vista3d(t);
    SENAL?.colocar();
    RES?.colocar();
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
  Object.assign(controles, { enableDamping: true, enablePan: false, minDistance: 0.08, maxDistance: 2.4, maxPolarAngle: 1.52, rotateSpeed: 0.8 });
  controles.addEventListener("start", () => { orbitado = true; });
  SENAL = crearSenal({ contenedor: $("escena"), camara, lienzo: renderer.domElement });
  CAM = crearCamara({ camara, controles, lienzo: renderer.domElement, mallas: () => tocables, volver: () => irA("completa"),
    lejos: () => Math.max(...["completa", "boca"].map((n) => { const p = poseVista(n); return p.p.distanceTo(p.t); })),
    marco: true, cambio, activo: () => E.modo === "normal" && !viaje && !gesto, libre: (ev) => !bajoElDedo(ev) && !(E.conocer && parteEn(ev)) });
  oCampo = document.createElement("div"); oCampo.id = "o-campo"; oCampo.className = "o-campo"; oCampo.hidden = true;
  $("ocular-pista").after(oCampo);
  irA("completa", true);
  conectarToques(); conectarCampo();
  const sinModelo = (e) => { $("cargando").textContent = "No se pudo cargar la mesa."; registrarError(e); };
  Promise.all([Promise.all(modelosPrevios), datosPrevios]).then(([bufs, datos]) => {
    L = datos;
    window.__probeta.L = L;
    FICHAS = L.datos.partes.map((p) => ({ key: p.id_ficha || p.nodo, nodo: p.nodo, f: [p.nombre, p.para_que, p.como, p.error], punto: p.punto }));
    const corto = { piedra: "la piedra", canicas: "las canicas", tornillo: "el tornillo" };
    const nota = { piedra: "Cabe por la boca: 2 × 2 × 4 cm.", canicas: "Cinco, una sobre otra: luego divides entre 5.", tornillo: "De acero: chico y pesado." };
    SOLIDOS = Object.fromEntries(L.resultado.muestras.filter((m) => m.alto_en_la_probeta_mm).map((m) => [m.id, { ...m, volumen: m.volumen_mL, alto: m.alto_en_la_probeta_mm, corto: corto[m.id] || m.nombre, nota_corta: nota[m.id] || "" }]));
    const cargador = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    return Promise.all(bufs.map((b) => new Promise((ok, mal) => cargador.parse(b, "", (g) => ok(g.scene), mal)))).then((gs) => {
      prepararModelos(gs);
      prepararKit();
      empezarDe(null);
      $("cargando").hidden = true;
      irA("completa", true);
      cambio();
      aclararVaso();
      limitarTexturas(escena, CAL.p.texturas);
      if (CAL.p.contornoMin > 0) contornosChicos(escena, CAL.p.contornoMin);   // calidad ligera: piezas chicas sin contorno
      document.dispatchEvent(new Event("probeta-listo"));
      bienvenida({ clave: "probeta-bienvenida-v1", tarjetas: [
        { dibujo: "girar", titulo: "Gíralo y acércate", texto: "Arrastra con un dedo para darle la vuelta. Con dos dedos lo acercas o lo alejas. Si te pierdes, toca dos veces o «Ver todo»." },
        { dibujo: "mover", titulo: "Se usa con tu mano", texto: "Deja el dedo sobre el vaso con agua: se inclina y vierte en la probeta. Arrastra la boca de la probeta para inclinarla." },
        { dibujo: "guia", titulo: "¿Primera vez? Toca «Guíame»", texto: "Te dice qué pieza tocar, paso a paso, y una flecha te la señala." },
      ], alCerrar: misterio });
    });
  }).catch(sinModelo);
  renderer.setAnimationLoop((t) => { try { cuadro(t); } catch (err) { registrarError(err); sucio = true; } });
}
// el vaso de precipitados, transparente hasta el borde (docs/fidelidad.md: arriba del agua se veía blanco lechoso). El
// kit da 0.32 a todo vidrio (la probeta, 0.42) y el material es uno por nombre: con las dos paredes encimadas daba ~0.5
// de blanco. El vaso lleva su propio material, más claro, que sigue compartiendo la luz y el atenuado del kit.
const OPACIDAD_VASO = 0.14;
function aclararVaso() {
  escena.traverse((o) => {
    if (!o.isMesh || o.material?.userData?.tipo !== "vidrio" || o.userData.cvVasoClaro || !o.material.uniforms?.uOpacidad) return;
    let p = o; while (p && !/^vaso/.test(p.name || "")) p = p.parent;
    if (!p) return;
    const m = o.material.clone();
    m.uniforms = { ...o.material.uniforms, uOpacidad: { value: OPACIDAD_VASO } }; m.userData = { ...o.material.userData };
    o.material = m; o.userData.cvVasoClaro = true;
  });
}
function registrarError(err) { reportar(err, "probeta"); }      // aviso en pantalla, una vez por error (kit/aviso-error.js)

// botones
$("empezar").addEventListener("click", iniciar);
document.querySelectorAll("#vistas button").forEach((b) => b.addEventListener("click", () => irA(b.dataset.vista)));
$("b-ocular").addEventListener("click", abrirOcular);
$("o-volver").addEventListener("click", cerrarOcular);
// al abrir la escala con un toque en la probeta, el clic que el navegador manda después del dedo caería en el botón que
// quedó debajo (p. ej. «Lectura real»): se ignoran los clics del primer instante
$("ocular").addEventListener("click", (e) => { if (performance.now() - tAbrioOcular < 450) { e.stopPropagation(); e.preventDefault(); } }, true);
$("o-nivel").addEventListener("click", () => { E.ojosMeta = null; E.ojos = 0; tocoAlgo(); });
$("o-verter10").addEventListener("click", () => verterYa(10));
$("o-verter1").addEventListener("click", () => verterYa(1));
$("o-verfoto").addEventListener("click", () => { REAL.i = 0; abrirFoto(); });
$("foto-otra").addEventListener("click", () => { REAL.i++; abrirFoto(); });
$("foto-cerrar").addEventListener("click", () => abrirFoto(false));
$("b-laminilla").addEventListener("click", () => abrirCajon());
$("cajon-cerrar").addEventListener("click", () => abrirCajon(false));
document.querySelectorAll(".b-paso button").forEach((b) => b.addEventListener("click", () => {
  if (b.dataset.ojos) moverOjos(+b.dataset.ojos * 5); else if (b.dataset.gota) unaGota(+b.dataset.gota);
}));
document.querySelector(".b-paso[data-control=mirar]").addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); moverOjos(e.key === "ArrowUp" ? 5 : -5); }
});
$("b-responder").addEventListener("click", () => abrirRespuesta(true));
$("o-responder").addEventListener("click", () => abrirRespuesta(true));
$("respuesta-cerrar").addEventListener("click", () => abrirRespuesta(false));
$("respuesta-forma").addEventListener("submit", (e) => {
  e.preventDefault();
  const r = responder($("respuesta-valor").value);
  if (typeof r === "string") { $("respuesta-nota").textContent = r; $("respuesta-nota").hidden = false; }
});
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
window.__probeta = {
  reposo: REPOSO, dibujar: () => { REPOSO.antes(); renderer.render(escena, camara); REPOSO.despues(escena, camara); },
  sonda3d: () => { renderer.render(escena, camara); return vista3d(performance.now(), true).ultima; },
  campoDebe: () => vigia.debe(),
  E, G, estado, abrirOcular, cerrarOcular, inclinar, ponerDePie, revisar, protector, sostenerVaso, verterYa, goteroEmpezar, goteroSacar, goteroSoltar,
  unaGota, meterSolido, moverOjos, responder, abrirGuia, abrirCajon, abrirFoto, abrirRespuesta, modoConocer, ficha, abrirRecorrido, irA, irParte, abrirResumen, aviso,
  tlamatini: () => T, cuaderno: () => C,
  guia: () => ({ activa: GUIAME?.G.activa, paso: GUIAME?.G.paso, de: L?.guiame.length, id: L?.guiame[GUIAME?.G.paso]?.id || null, control: guiaActual?.control || null }),
  prueba: () => PRUEBA, reto: () => PRUEBA?.actual()?.id, sesion: () => JSON.parse(JSON.stringify(sesion.datos())), seleccion: () => RES?.actual()?.nombre || null,
  fichas: () => FICHAS.length,
  puntoQue(p, sirve) {                            // un punto cerca de p donde el dedo sí agarra lo que se busca
    for (let r = 0; r <= 70; r += 4) for (let a = 0; a < (r ? 12 : 1); a++) {
      const x = Math.round(p.x + r * Math.cos(a * Math.PI / 6)), y = Math.round(p.y + r * Math.sin(a * Math.PI / 6));
      if (document.elementFromPoint(x, y) !== renderer.domElement) continue;
      const h = bajoElDedo({ clientX: x, clientY: y });
      if (h && sirve(h)) return { x, y };
    }
    return p;
  },
  // centro en pantalla de lo que se toca: probeta (arriba, cerca de la boca), vaso, gotero, solido, boca
  pantalla(que) {
    camara.updateMatrixWorld(); giro.updateMatrixWorld(true); escena.updateMatrixWorld(true);
    if (que === "probeta") return this.puntoQue(aPantalla(raizP.localToWorld(new THREE.Vector3(0, bocaY * 0.8, 0))), (h) => h.control === "probeta");
    if (que === "base") return this.puntoQue(aPantalla(raizP.localToWorld(new THREE.Vector3(0, 0.03, 0))), (h) => h.control === "probeta");
    if (que === "boca") return aPantalla(raizP.localToWorld(new THREE.Vector3(0, bocaY, 0)));
    if (que === "vaso") return this.puntoQue(aPantalla(raizV.localToWorld(new THREE.Vector3(0, vasoH * 0.5, 0))), (h) => h.control === "verter");
    if (que === "gotero") return this.puntoQue(aPantalla(gotero.localToWorld(new THREE.Vector3(0, 0.12, 0))), (h) => h.control === "gotero");
    if (que === "solido") return this.puntoQue(aPantalla(solidos[E.solido_elegido].localToWorld(new THREE.Vector3(0, 0.01, 0))), (h) => h.control === "solido");
    if (que === "protector") return this.puntoQue(aPantalla(partes.probeta_protector.getWorldPosition(new THREE.Vector3())), (h) => h.control === "protector");
    return null;
  },
  // el gotero en el dibujo de la lectura de cerca (px de pantalla)
  pantallaGoteroCampo() { const g = geoCampo?.gotero; if (!g) return null; const r = CAMPO_EL.getBoundingClientRect(); return { x: r.left + (g.x0 + g.x1) / 2 / geoCampo.dpr, y: r.top + (g.y1 - 40) / geoCampo.dpr }; },
  bajo: (x, y) => bajoElDedo({ clientX: x, clientY: y }),
  // ¿se ve lo que pide el paso? (pruebas, estándar §3): el punto de la pieza dentro del lienzo, que el dedo la agarre ahí,
  // sin botón encima, y la punta de la flecha sobre su silueta (con 40 px de holgura arriba)
  aLaVista() {
    const g = guiaActual, c = g?.control;
    if (!g || E.modo !== "normal" || !realces[c]) return null;
    const que = { verter: "vaso", meter_solido: "solido", protector: "protector", gotero: "gotero" }[c] || (g.id === "de_pie" || g.id === "guardar" ? "base" : "probeta");
    const dedo = { vaso: "verter", solido: "solido", protector: "protector", gotero: "gotero" }[que] || "probeta";
    const p = this.pantalla(que); if (!p) return null;
    const r = renderer.domElement.getBoundingClientRect(), h = bajoElDedo({ clientX: p.x, clientY: p.y });
    const dentro = p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom;
    const tocable = h?.control === dedo, libre = document.elementFromPoint(p.x, p.y) === renderer.domElement;
    // la silueta: la pieza entera (no la marca invisible de la flecha)
    const caja = new THREE.Box3();
    for (const m of realces[c].mallas) caja.expandByObject(m);
    if (c === "revisar" || c === "leer" || c === "inclinar" || c === "mirar") caja.expandByObject(partes.probeta_cuerpo);
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    const q = new THREE.Vector3();
    camara.updateMatrixWorld();
    for (let i = 0; i < 8; i++) {
      q.set(i & 1 ? caja.max.x : caja.min.x, i & 2 ? caja.max.y : caja.min.y, i & 4 ? caja.max.z : caja.min.z).project(camara);
      const sx = r.left + (q.x + 1) / 2 * r.width, sy = r.top + (1 - q.y) / 2 * r.height;
      x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy);
    }
    const f = SENAL?.el && !SENAL.el.hidden ? SENAL.el.getBoundingClientRect() : null;
    const punta = f && { x: f.left + f.width / 2, y: f.bottom };
    const flecha = punta ? punta.x >= x0 - 12 && punta.x <= x1 + 12 && punta.y >= y0 - 40 && punta.y <= y1 : null;
    return { id: g.id, c, dentro, tocable, libre, flecha, punta: punta && [Math.round(punta.x), Math.round(punta.y)], pieza: [x0, y0, x1, y1].map(Math.round), x: Math.round(p.x), y: Math.round(p.y) };
  },
  listo: () => !!GUIAME, cambio, sonido: sonidoActivo,
  cam: () => camara.position.toArray().map((v) => +v.toFixed(5)),
  irPaso(k) { GUIAME.G.paso = k; GUIAME.G.marcados = k; cambio(); },
  camaraKit: () => CAM, ponerCam(p, t) { camara.position.set(...p); if (t) controles.target.set(...t); controles.update(); orbitado = true; cambio(); },
  objetivo: () => controles.target.toArray(), viajando: () => !!viaje, vista: () => vistaNormal,
  pintarCampo, quieto: () => !viaje && !G.cayendo && !animSolido && G.k >= 1 && vasoK === 0 && E.ojosMeta === null,
  medidas: () => ({ bocaY, vasoR, vasoH, nivelY: probetaL?.nivel, capacidad: probetaL?.capacidad(), total: probetaL?.total, calibracion: probetaL?.calibracion }),
};
if (CAPTURA && CAPTURA !== "frio") iniciar();            // «frio»: con la portada, como un arranque real
