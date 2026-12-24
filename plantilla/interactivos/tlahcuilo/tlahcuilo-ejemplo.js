// Tlahcuilo · ejemplo mínimo (docs/receta-conectar-pieza.md §3): todo lo que una página necesita para mostrar un modelo en
// sus tres niveles. Usa los paquetes del microscopio, que ya están en el repo; una pieza nueva cambia el manifiesto y la base.
// La barra mueve un nodo del esqueleto: al cambiar de nivel la platina se queda donde estaba, porque el nivel solo cambia
// lo que se ve.
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { crearCalidad } from "../kit/calidad.js";
import { crearCamara } from "../kit/camara.js";
import { uSolVista } from "../kit/npr.js";
import { crearTlahcuilo, VERSION } from "../kit/tlahcuilo.js";
import manifiesto from "../microscopio-demo/niveles.json" with { type: "json" };

const $ = (/** @type {string} */ id) => /** @type {any} */ (document.getElementById(id));
const NOMBRE = /** @type {Record<string, string>} */ ({ ligera: "Ligera", alta: "Alta", deluxe: "Deluxe" });

// 1 · la escena de siempre
const CAL = crearCalidad({ alCambiar: () => ajustar() });
const renderer = new THREE.WebGLRenderer({ antialias: CAL.p.antialias, alpha: true });
const escena = new THREE.Scene(), camara = new THREE.PerspectiveCamera(30, 1, 0.005, 10);
const controles = new OrbitControls(camara, renderer.domElement);
const SOL = new THREE.Vector3(-0.5, 0.78, 0.55).normalize();
function ponerCamara() { camara.position.set(0.55, 0.42, 0.75); controles.target.set(0, 0.16, 0); controles.update(); }
ponerCamara();
$("lienzo").append(renderer.domElement);
function ajustar() {
  const c = $("lienzo"), w = c.clientWidth, h = c.clientHeight;
  renderer.setPixelRatio(CAL.dpr()); renderer.setSize(w, h); camara.aspect = w / h; camara.updateProjectionMatrix();
}
new ResizeObserver(ajustar).observe($("lienzo"));

// 2 · Tlahcuilo: el manifiesto dice qué baja cada nivel; la página solo dice cómo se lee un .glb
const T = crearTlahcuilo({
  manifiesto, base: "../microscopio-demo/", renderer, escena, camara, calidad: CAL, sol: SOL,
  leer: (datos) => new Promise((ok, mal) => new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parse(datos, "", (g) => ok(g.scene), mal)),
  calca: (_, nodo) => nodo === "micro_laminilla",                       // lo que no lleva tinta de pantalla en deluxe
  alCambiar: () => pintar(),
});

// la cámara del kit: topes, acercamiento y rescate; la página solo dice qué hay en la escena y cuál es la vista completa
const mallas = () => { const m = /** @type {any[]} */ ([]); escena.traverseVisible((o) => { if (/** @type {any} */ (o).isMesh) m.push(o); }); return m; };
const CAM = crearCamara({ camara, controles, lienzo: renderer.domElement, mallas, lejos: () => 1.1, volver: ponerCamara });

// 3 · el estado vive en la página y se escribe en los nodos del esqueleto, que son los mismos en todos los niveles
const platina = T.nodos.micro_platina, CERO = platina.position.y;
const mover = () => { platina.position.y = CERO + Number($("platina").value); };
$("platina").addEventListener("input", mover); mover();
if (T.nodos.micro_funda) T.nodos.micro_funda.visible = false;   // puesta, la funda transparente se ve como un halo blanco; el microscopio también la guarda

// 4 · el selector
function pintar() {
  for (const b of document.querySelectorAll("#niveles button")) b.setAttribute("aria-pressed", String(/** @type {HTMLElement} */ (b).dataset.nivel === T.eleccion));
  $("estado").textContent = `Versión ${VERSION} · se ve en ${NOMBRE[T.nivel || "ligera"]}`;
}
$("niveles").addEventListener("click", (/** @type {any} */ e) => { const n = e.target.dataset?.nivel; if (n) { T.elegir(n).then(pintar, pintar); pintar(); } });

// 5 · empezar y un ciclo: cuadro() atiende los cambios de nivel y dibujar() pinta
T.empezar().then(pintar, () => { $("estado").textContent = "No se pudo cargar el modelo. Revisa tu conexión y vuelve a abrir la página."; });
renderer.setAnimationLoop((t) => {
  CAM.revisar(t); controles.update(); T.cuadro(t);
  uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse);
  T.dibujar(escena, camara); CAL.cuadro(t);
});
/** @type {any} */ (window).__ejemplo = { T, VERSION };                 // para la prueba
