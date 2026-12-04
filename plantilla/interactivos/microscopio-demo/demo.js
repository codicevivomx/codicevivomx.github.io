// Demo del microscopio (piloto escolar). Modelo: microscopio.glb (laboratorio, aprobado 3 dic), nodos «micro_*» con
// el pivote en su eje (glTF: Y arriba, el frente del aparato hacia +Z). Render ilustrado (NPR) del taller hecho aquí:
// 3 tonos con sombra de color, metal en bandas con brillo dibujado, contorno de color en lo tocable, grabados planos.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { crearCelulas, dibujarCampo } from "./celulas.js";

const $ = (id) => document.getElementById(id);

// ---------------------------------------------------------------- fichas (docs/microscopio-tutorial.md)
const FICHAS = {
  micro_ocular: ["Ocular (10×)", "Amplía la imagen que forma el objetivo. Por aquí se mira."],
  micro_tubo: ["Tubo", "Lleva la imagen del objetivo hasta el ocular."],
  micro_revolver: ["Revólver", "Cambia de objetivo: gíralo hasta que haga clic. Tócalo para girarlo."],
  micro_objetivo_4x: ["Objetivo 4×", "Primera ampliación. Aumento total = ocular × objetivo = 10 × 4 = 40×."],
  micro_objetivo_10x: ["Objetivo 10×", "Primera ampliación. Aumento total = 10 × 10 = 100×."],
  micro_objetivo_40x: ["Objetivo 40×", "Primera ampliación. Aumento total = 10 × 40 = 400×. Enfoca solo con el micrométrico."],
  micro_objetivo_100x: ["Objetivo 100×", "Aumento total 1000×. Se usa con aceite de inmersión (nivel prepa)."],
  micro_platina: ["Platina", "Sostiene la laminilla. Sube y baja con los tornillos de enfoque."],
  micro_pinza: ["Pinza", "Sujeta la laminilla en el carro para que no se mueva."],
  micro_laminilla: ["Laminilla", "Vidrio delgado donde va la muestra; se pone sobre el orificio de la platina."],
  micro_carro: ["Carro", "Mueve la laminilla con sus perillas. La imagen se mueve al revés."],
  micro_carro_perilla_x: ["Perilla del carro (X)", "Mueve la laminilla a la izquierda y a la derecha."],
  micro_carro_perilla_y: ["Perilla del carro (Y)", "Mueve la laminilla hacia adelante y hacia atrás."],
  micro_condensador: ["Condensador", "Concentra la luz en la muestra."],
  micro_diafragma_palanca: ["Diafragma", "Su palanca regula cuánta luz pasa y el contraste."],
  micro_tornillo_macro: ["Tornillo macrométrico", "Enfoque grueso: sube y baja la platina. Arrástralo hacia arriba o abajo."],
  micro_tornillo_micro: ["Tornillo micrométrico", "Enfoque fino: afina la imagen. Úsalo al mirar por el ocular."],
  micro_luz_led: ["Fuente de luz LED", "Ilumina la muestra desde abajo."],
  micro_interruptor: ["Interruptor", "Prende y apaga la luz. Tócalo."],
  micro_perilla_luz: ["Perilla de intensidad", "Regula qué tan fuerte es la luz. Empieza siempre bajita."],
  micro_brazo: ["Brazo", "Une la base con la cabeza. Por aquí se carga, con la otra mano bajo la base."],
  micro_base: ["Base", "Sostiene todo el microscopio y guarda la fuente de luz."],
};

// objetivos en el orden del revólver (k × 90° alrededor de su eje); el piloto usa 4× → 10× → 40×
const OBJ = [
  { clave: "4x", aum: 4, fov: 4500, max: 0.015, tol: 0.0005 },
  { clave: "10x", aum: 10, fov: 1800, max: 0.006, tol: 0.00018 },
  { clave: "40x", aum: 40, fov: 450, max: 0.0006, tol: 0.00004 },
];
const PLATINA_Y = 0.12, PLATINA_MIN = -0.02;

const E = { luz: false, obj: 0, giros: 0, platina: -0.01, micro: 0, ocular: false };

// ---------------------------------------------------------------- render
const contenedor = $("lienzo");
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setClearColor(0xf6eedc, 1);
const escena = new THREE.Scene();
const camara = new THREE.PerspectiveCamera(30, 1, 0.01, 10);
const OBJETIVO_CAM = new THREE.Vector3(0, 0.13, 0);
const DIR_INICIAL = new THREE.Vector3(1, 0.95, 1).normalize();       // 3/4 del taller
const SOL = new THREE.Vector3(-0.5, 0.78, 0.55).normalize();          // como el laboratorio: arriba, adelante e izquierda (costado derecho en sombra)
let controles;

const VS = /* glsl */ `
varying vec3 vN; varying vec3 vV;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;
const FS = /* glsl */ `
uniform vec3 uColor, uSol, uSombra; uniform float uLuz, uMetal, uGris, uOpacidad;
varying vec3 vN; varying vec3 vV;
void main() {
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  vec3 v = normalize(vV);
  float l = dot(n, uSol) * 0.5 + 0.5;
  vec3 c;
  if (uMetal > 0.5) {               // metal pintado: casi sin medio tono, brillo blanco dibujado y banda oscura
    float g = uGris;
    vec3 s = vec3(g * 0.30, g * 0.32, g * 0.44), m = vec3(g, g, g * 1.04), h = min(vec3(1.0), vec3(g * 1.6, g * 1.6, g * 1.58));
    c = mix(mix(s, m, smoothstep(0.36, 0.40, l)), h, smoothstep(0.74, 0.78, l));
    float e = max(dot(reflect(-uSol, n), v), 0.0);
    float alto = smoothstep(0.955, 0.965, e), cerca = smoothstep(0.86, 0.875, e);
    c = mix(c, vec3(0.008, 0.008, 0.014), cerca * (1.0 - alto));
    c = mix(c, vec3(1.0), alto);
  } else {                          // toon: sombra de color (más azul), luz cálida
    vec3 s = uColor * uSombra;
    vec3 h = min(uColor * uLuz * vec3(1.03, 1.0, 0.93), vec3(1.0));
    c = mix(mix(s, uColor, smoothstep(0.26, 0.31, l)), h, smoothstep(0.63, 0.68, l));
  }
  float rasante = 1.0 - max(dot(n, v), 0.0);                       // luz de borde del lado del sol
  c = mix(c, min(c * 1.25 + vec3(0.08, 0.05, 0.0), vec3(1.0)), smoothstep(0.62, 0.7, rasante) * smoothstep(0.55, 0.65, l) * 0.55);
  gl_FragColor = vec4(c, uOpacidad);
  #include <colorspace_fragment>
}`;
const VS_CONTORNO = /* glsl */ `
uniform float uGrosor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  mv.xyz += normalize(normalMatrix * normal) * uGrosor;
  gl_Position = projectionMatrix * mv;
}`;
const FS_CONTORNO = /* glsl */ `
uniform vec3 uColor;
void main() { gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
}`;

const uSolVista = { value: new THREE.Vector3() };
const cache = new Map();
let matLed;
const LED_ON = new THREE.Color("#fff3c4"), LED_OFF = new THREE.Color("#c9c2ae");

function oscuro(hex) {
  const c = new THREE.Color("#" + hex), h = {};
  c.getHSL(h, THREE.SRGBColorSpace);
  return new THREE.Color().setHSL(h.h, Math.min(1, h.s * 0.9 + 0.08), h.l * 0.24, THREE.SRGBColorSpace);
}

function materialNPR(m) {
  const x = m.userData || {};
  const tipo = x.cv_tipo || "toon", hex = x.cv_hex || "888888";
  if (cache.has(m.name)) return cache.get(m.name);
  let nuevo;
  if (tipo === "plano" || tipo === "led") {
    nuevo = new THREE.MeshBasicMaterial({ color: "#" + hex });
    if (tipo === "led") { matLed = nuevo; nuevo.color.copy(LED_OFF); }
  } else {
    const negro = hex === "2B2D33", crema = hex === "FFF4D6";
    nuevo = new THREE.ShaderMaterial({
      vertexShader: VS, fragmentShader: FS,
      uniforms: {
        uColor: { value: new THREE.Color("#" + hex) }, uSol: uSolVista,
        uSombra: { value: new THREE.Vector3(...(tipo === "coral" ? [0.78, 0.78, 0.78] : crema ? [0.7, 0.66, 0.74] : negro ? [0.62, 0.64, 0.82] : [0.5, 0.53, 0.72])) },
        uLuz: { value: negro ? 1.45 : crema ? 1.0 : 1.12 }, uMetal: { value: tipo === "metal" ? 1 : 0 }, uGris: { value: x.cv_gris || 0 },
        uOpacidad: { value: tipo === "vidrio" ? 0.32 : 1 },
      },
      transparent: tipo === "vidrio", depthWrite: tipo !== "vidrio", side: THREE.DoubleSide,
    });
  }
  nuevo.userData.tipo = tipo;
  nuevo.userData.hex = hex;
  cache.set(m.name, nuevo);
  return nuevo;
}

const GROSOR = { micro_base: 0.0011, micro_brazo: 0.0011, micro_platina: 0.001, micro_tubo: 0.0009, micro_tornillo_macro: 0.0009 };
const SIN_CONTORNO = new Set(["micro_laminilla"]);

const partes = {};          // nombre → nodo
const tocables = [];        // mallas para el raycast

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
    if (nombre && !SIN_CONTORNO.has(nombre) && (tipo === "toon" || tipo === "metal" || tipo === "coral")) {
      const hull = new THREE.Mesh(o.geometry, new THREE.ShaderMaterial({
        vertexShader: VS_CONTORNO, fragmentShader: FS_CONTORNO, side: THREE.BackSide,
        uniforms: { uGrosor: { value: GROSOR[nombre] || 0.0008 }, uColor: { value: oscuro(o.material.userData.hex) } },
      }));
      hull.raycast = () => {};
      o.add(hull);
    }
  }
  partes.revolver0 = partes.micro_revolver.quaternion.clone();
  actualizarModelo(true);
}

// ---------------------------------------------------------------- estado → modelo
let anguloRev = 0;
function actualizarModelo(inmediato = false) {
  const p = partes.micro_platina;
  if (!p) return;
  p.position.y = PLATINA_Y + E.platina;
  partes.micro_tornillo_macro.rotation.x = (E.platina / 0.01) * Math.PI * 2;
  partes.micro_tornillo_micro.rotation.x = ((E.platina + E.micro) / 0.0002) * Math.PI * 0.2;
  partes.micro_interruptor.rotation.y = E.luz ? -0.28 : 0;
  if (matLed) matLed.color.copy(E.luz ? LED_ON : LED_OFF);
  brillo.visible = E.luz;
  if (inmediato) anguloRev = -E.giros * Math.PI / 2;
}

const brillo = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo(), color: 0xfff1c0, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.85 }));
brillo.scale.set(0.07, 0.07, 1);
brillo.position.set(0, 0.04, 0);
function halo() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d"), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, "rgba(255,255,255,1)");
  r.addColorStop(0.35, "rgba(255,240,190,.55)");
  r.addColorStop(1, "rgba(255,240,190,0)");
  g.fillStyle = r;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ---------------------------------------------------------------- acciones
function textoEstado() {
  const o = OBJ[E.obj];
  $("estado").textContent = `Objetivo ${o.aum}× · ${E.luz ? "luz prendida" : "luz apagada"}`;
  for (const id of ["b-luz", "o-luz"]) {
    $(id).textContent = E.luz ? "Apagar luz" : "Prender luz";
    $(id).setAttribute("aria-pressed", String(E.luz));
  }
  $("ocular-info").textContent = `Objetivo ${o.aum}× · aumento total ${o.aum * 10}×`;
  $("r-macro").max = String(OBJ[E.obj].max);
  $("r-macro").value = String(E.platina);
  $("r-micro").value = String(E.micro);
}

let temporizadorAviso;
function aviso(t) {
  const a = $("aviso");
  a.textContent = t;
  a.hidden = false;
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => (a.hidden = true), 3200);
}

function ficha(nombre) {
  const f = FICHAS[nombre];
  if (!f) return;
  $("ficha-titulo").textContent = f[0];
  $("ficha-texto").textContent = f[1];
  $("ficha").hidden = false;
  $("pista").hidden = true;
}

function luz(v = !E.luz) {
  E.luz = v;
  actualizarModelo();
  textoEstado();
  pintarOcular();
}

function girarRevolver() {
  // 4× → 10× → 40× → (pasa por el 100×) → 4×
  const sig = (E.obj + 1) % OBJ.length;
  E.giros += sig === 0 ? 2 : 1;
  E.obj = sig;
  const max = OBJ[E.obj].max;
  if (E.platina + E.micro > max) {
    E.platina = Math.min(E.platina, max - E.micro);
    aviso(`¡Cuidado! Con el ${OBJ[E.obj].aum}× la platina debe bajar un poco para no chocar.`);
  }
  actualizarModelo();
  textoEstado();
  pintarOcular();
}

function moverPlatina(y) {
  const max = OBJ[E.obj].max;
  if (y + E.micro > max + 1e-9 && E.obj === 2) aviso("¡Alto! Con el 40× usa solo el micrométrico: el objetivo casi toca la laminilla.");
  E.platina = Math.min(Math.max(y, PLATINA_MIN), max - Math.max(E.micro, 0));
  actualizarModelo();
  pintarOcular();
}

// ---------------------------------------------------------------- toques: ficha, revólver, interruptor, macro
const ray = new THREE.Raycaster(), puntero = new THREE.Vector2();
let arrastre = null;

function tocado(ev) {
  const r = renderer.domElement.getBoundingClientRect();
  puntero.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(puntero, camara);
  const h = ray.intersectObjects(tocables, false)[0];
  return h ? parteDe(h.object) : null;
}

function conectarToques() {
  const el = renderer.domElement;
  el.addEventListener("pointerdown", (ev) => {
    const p = tocado(ev);
    arrastre = { x: ev.clientX, y: ev.clientY, t: performance.now(), parte: p, platina: E.platina, movio: false };
    if (p === "micro_tornillo_macro") {
      controles.enabled = false;              // este listener va en captura: corre antes que OrbitControls
      el.setPointerCapture(ev.pointerId);
    }
  }, { capture: true });
  el.addEventListener("pointermove", (ev) => {
    if (!arrastre) return;
    const dy = ev.clientY - arrastre.y;
    if (Math.abs(dy) + Math.abs(ev.clientX - arrastre.x) > 8) arrastre.movio = true;
    if (arrastre.parte === "micro_tornillo_macro") moverPlatina(arrastre.platina - dy * 0.00006);   // 100 px ≈ 6 mm
  });
  const soltar = (ev) => {
    if (!arrastre) return;
    const a = arrastre;
    arrastre = null;
    controles.enabled = true;
    if (a.movio && a.parte === "micro_tornillo_macro") { ficha("micro_tornillo_macro"); return; }
    if (a.movio || performance.now() - a.t > 600) return;
    if (!a.parte) { $("ficha").hidden = true; return; }
    if (a.parte === "micro_revolver" || a.parte.startsWith("micro_objetivo")) {
      if (a.parte === "micro_revolver") girarRevolver();
      ficha(a.parte === "micro_revolver" ? "micro_revolver" : a.parte);
    } else if (a.parte === "micro_interruptor") {
      luz();
      ficha("micro_interruptor");
    } else ficha(a.parte);
  };
  el.addEventListener("pointerup", soltar);
  el.addEventListener("pointercancel", () => { arrastre = null; controles.enabled = true; });
}

// ---------------------------------------------------------------- vista por el ocular
const celulas = crearCelulas(7);
const lienzoCampo = $("campo"), ctxCampo = lienzoCampo.getContext("2d");
let objPintado = -1;

function pintarOcular() {
  if (!E.ocular) return;
  const o = OBJ[E.obj];
  const D = lienzoCampo.width;
  if (objPintado !== E.obj) {                 // el dibujo solo cambia con el aumento
    dibujarCampo(ctxCampo, D, celulas, o.fov, 1);
    objPintado = E.obj;
  }
  const d = Math.abs(E.platina + E.micro);    // distancia al plano de foco (m); nítido en 0 (objetivos parfocales)
  const px = lienzoCampo.getBoundingClientRect().width || 300;
  const blur = Math.min(d / o.tol, 30) * px / 300;
  lienzoCampo.style.filter = `blur(${blur.toFixed(2)}px)`;
  // muy lejos del foco: solo se ve luz pareja (la muestra se «lava»)
  lienzoCampo.style.opacity = String(Math.max(0.12, Math.exp(-d / (o.tol * 14))));
  $("velo").style.opacity = E.luz ? "0" : "1";
  $("ocular-pista").textContent = !E.luz ? "Está oscuro: prende la luz." : blur < 0.6 ? "¡Enfocado! Así se ven las células de cebolla con lugol."
    : d > o.tol * 8 ? "Borroso: mueve la platina con el macrométrico." : "Casi: afina con el micrométrico.";
}

function abrirOcular(v) {
  E.ocular = v;
  $("ocular").hidden = !v;
  $("escena").hidden = v;
  textoEstado();
  if (v) { objPintado = -1; pintarOcular(); }
}

// ---------------------------------------------------------------- arranque
function ajustar() {
  const w = contenedor.clientWidth, h = contenedor.clientHeight;
  renderer.setSize(w, h);
  camara.aspect = w / h;
  const vfov = THREE.MathUtils.degToRad(camara.fov);
  const hfov = 2 * Math.atan(Math.tan(vfov / 2) * camara.aspect);
  const R = 0.2;
  const dist = R / Math.sin(Math.min(vfov, hfov) / 2) * (camara.aspect < 1 ? 0.72 : 1.04);
  if (!ajustar.hecho) {
    camara.position.copy(OBJETIVO_CAM).addScaledVector(DIR_INICIAL, dist);
    ajustar.hecho = true;
  }
  camara.updateProjectionMatrix();
}

function iniciar() {
  $("portada").hidden = true;
  $("escena").hidden = false;
  contenedor.appendChild(renderer.domElement);
  ajustar();
  addEventListener("resize", ajustar);
  controles = new OrbitControls(camara, renderer.domElement);
  controles.target.copy(OBJETIVO_CAM);
  Object.assign(controles, { enableDamping: true, enablePan: false, minDistance: 0.3, maxDistance: 1.6, maxPolarAngle: 1.5, rotateSpeed: 0.8 });
  conectarToques();

  const cargador = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  cargador.load("microscopio.glb", (g) => {
    escena.add(g.scene);
    prepararModelo(g.scene);
    partes.micro_luz_led.add(brillo);
    brillo.position.set(0, 0.006, 0);
    $("cargando").hidden = true;
    textoEstado();
    document.dispatchEvent(new Event("microscopio-listo"));
  }, undefined, () => ($("cargando").textContent = "No se pudo cargar el microscopio."));

  renderer.setAnimationLoop(() => {
    controles.update();
    uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse);
    if (partes.micro_revolver) {                // el revólver gira suave hasta su posición
      const meta = -E.giros * Math.PI / 2;
      anguloRev += (meta - anguloRev) * 0.18;
      partes.micro_revolver.quaternion.copy(partes.revolver0).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), anguloRev));
    }
    renderer.render(escena, camara);
  });
}

$("empezar").addEventListener("click", iniciar);
$("ficha-cerrar").addEventListener("click", () => ($("ficha").hidden = true));
for (const id of ["b-luz", "o-luz"]) $(id).addEventListener("click", () => luz());
for (const id of ["b-revolver", "o-revolver"]) $(id).addEventListener("click", () => { girarRevolver(); if (id === "b-revolver") ficha("micro_objetivo_" + OBJ[E.obj].clave); });
$("b-ocular").addEventListener("click", () => abrirOcular(true));
$("o-volver").addEventListener("click", () => abrirOcular(false));
$("r-macro").addEventListener("input", (e) => moverPlatina(parseFloat(e.target.value)));
$("r-micro").addEventListener("input", (e) => {
  E.micro = parseFloat(e.target.value);
  if (E.platina + E.micro > OBJ[E.obj].max) { E.micro = OBJ[E.obj].max - E.platina; e.target.value = String(E.micro); }
  actualizarModelo();
  pintarOcular();
});

// Solo para capturas de prueba: ?captura=inicio|ficha|ocular|ocular-borroso (arranca sin la portada)
const captura = new URLSearchParams(location.search).get("captura");
if (captura) {
  // para la prueba automática: dónde cae cada parte en pantalla y el estado
  window.__demo = {
    E,
    pantalla(nombre, dx = 0, dy = 0) {
      const v = (dx || dy ? partes[nombre].localToWorld(new THREE.Vector3(dx, dy, 0)) : new THREE.Box3().setFromObject(partes[nombre]).getCenter(new THREE.Vector3())).project(camara);
      const r = renderer.domElement.getBoundingClientRect();
      return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height };
    },
    platinaY: () => partes.micro_platina.position.y,
    parteEn: (x, y) => tocado({ clientX: x, clientY: y }),
  };
  document.addEventListener("microscopio-listo", () => {
    if (captura === "ficha") { luz(true); ficha("micro_revolver"); }
    if (captura.startsWith("ocular")) {
      luz(true);
      girarRevolver();
      E.platina = captura === "ocular" ? 0 : -0.0006;
      actualizarModelo();
      abrirOcular(true);
    }
  });
  iniciar();
}
