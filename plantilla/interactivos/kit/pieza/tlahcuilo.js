// Molde · Tlahcuilo: el dibujo. La pieza dice desde dónde se mira y qué parte del modelo sigue a qué número; los tres niveles los lleva el motor.
//   "cuerpo": { "camara": { "desde": [x, y, z], "mira": [x, y, z], "angulo": 30, "vertical": { "desde", "mira" } },
//               "mueve": [{ "nodo": "x_perilla", "con": "perilla_N", "gira": "y", "grados": -270, "de": [0, 4] },
//                         { "nodo": "x_aguja", "con": "lectura_N", "va": "y", "metros": -0.04, "de": [0, 4] }] }
// Sin «de» se usa el recorrido del control. Los movimientos parten de como viene el modelo.
// shortcut: cámara fija, sin órbita ni zoom; cuando una pieza lo pida, crearCamara de kit/camara.js entra aquí y sirve a todas
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { proteger } from "../aviso-error.js";
import { crearCalidad } from "../calidad.js";
import { uSolVista } from "../npr.js";
import { crearTlahcuilo } from "../tlahcuilo.js";

const NOMBRES = /** @type {Record<string, string>} */ ({ ligera: "Ligera", alta: "Alta", deluxe: "Deluxe" });
const CERCA_PX = 44;      // un dedo que no le atina a la malla toma el control más cercano, hasta esta distancia

/** @param {any} manifiesto */
export const conTlahcuilo = (manifiesto) => (/** @type {any} */ P) => {
  const lienzo = P.$("lienzo"), { camara: CAM, mueve = [] } = P.datos.cuerpo;
  let sucio = true, pintado = false, ancho = 0, alto = 0;
  /** @type {any} */ let TLA = null;
  const CAL = crearCalidad({ alCambiar: (/** @type {any} */ _p, /** @type {any} */ Q) => { renderer.setPixelRatio(Q.dpr()); medir(); TLA?.alCambiarCalidad(Q.nivel, Q.historia.at(-1)?.razon || "calidad"); repintar(); } });
  const renderer = new THREE.WebGLRenderer({ antialias: CAL.p.antialias, alpha: true });
  renderer.setPixelRatio(CAL.dpr()); renderer.setClearColor(0x000000, 0);
  const escena = new THREE.Scene(), camara = new THREE.PerspectiveCamera(CAM.angulo || 30, 1, 0.005, 10);
  const SOL = new THREE.Vector3(-0.5, 0.78, 0.55).normalize();         // como el laboratorio: arriba, adelante e izquierda
  // la pose de la cámara se escribe solo aquí (revisar:duenos, C2)
  function ponerCamara() {
    const c = camara.aspect < 1 && CAM.vertical ? CAM.vertical : CAM;
    camara.position.fromArray(c.desde); camara.lookAt(new THREE.Vector3().fromArray(c.mira)); camara.updateMatrixWorld();
  }
  function medir() {
    const w = lienzo.clientWidth, h = lienzo.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false); camara.aspect = w / h; camara.updateProjectionMatrix(); ponerCamara(); sucio = true;
  }
  // cambiar el tamaño borra el lienzo: se vuelve a pintar ahí mismo, aunque la pieza esté en pausa, para que ningún cuadro salga vacío
  function repintar() { if (pintado) TLA.dibujar(); }
  function alMedir() { if (lienzo.clientWidth === ancho && lienzo.clientHeight === alto) return; ancho = lienzo.clientWidth; alto = lienzo.clientHeight; medir(); repintar(); }
  lienzo.appendChild(renderer.domElement);
  const deQueNodo = (/** @type {any} */ o) => { for (; o; o = o.parent) if (TLA.nodos[o.name] === o) return o; return null; };      // cada nodo del esqueleto se mueve aparte
  TLA = crearTlahcuilo({
    manifiesto, renderer, escena, camara, calidad: CAL, pedirCuadro: () => { sucio = true; },
    leer: (/** @type {ArrayBuffer} */ datos) => new Promise((ok, mal) => new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parse(datos, "", (/** @type {any} */ g) => ok(g.scene), mal)),      // los paquetes de Blender vienen con meshopt
    ocupado: () => !!P.motores?.Maitl?.ocupado(),                      // no cambia de nivel con un dedo abajo
    cuerpoDe: deQueNodo,
    alCambiar() { marcarNivel(); sucio = true; },
  });

  // lo que se mueve: por nombre del esqueleto, nunca por índice
  const MUEVE = mueve.filter((/** @type {any} */ m) => TLA.nodos[m.nodo] || (P.problemas.push(`cuerpo.mueve: el modelo no tiene «${m.nodo}»`), false)).map((/** @type {any} */ m) => {
    const n = TLA.nodos[m.nodo], eje = m.gira || m.va; return { ...m, n, eje, base: (m.gira ? n.rotation : n.position)[eje], tope: m.gira ? m.grados * Math.PI / 180 : m.metros };
  });
  function mover(/** @type {any} */ s) {
    for (const m of MUEVE) {
      const c = P.motores.Maitl?.tacto.controles[m.con], v = (P.datos.variables || []).find((/** @type {any} */ x) => x.id === m.con);
      const [a, b] = m.de || [c?.min ?? v?.min ?? 0, c?.max ?? v?.max ?? 1], f = (Number(s[m.con]) - a) / (b - a || 1);
      if (Number.isFinite(f)) (m.gira ? m.n.rotation : m.n.position)[m.eje] = m.base + f * m.tope;
    }
    sucio = true;
  }

  const sel = P.$("nivel-sel");
  function marcarNivel() {
    for (const b of sel ? sel.querySelectorAll("button[data-nivel]") : []) { b.setAttribute("aria-pressed", String(b.dataset.nivel === TLA.eleccion)); b.classList.toggle("en-uso", b.dataset.nivel === TLA.nivel); }
    if (P.$("nivel-estado")) P.$("nivel-estado").textContent = TLA.esperando ? `Cargando ${NOMBRES[TLA.esperando].toLowerCase()}…` : NOMBRES[TLA.nivel] || "";
  }
  sel?.addEventListener("click", proteger((/** @type {any} */ e) => {
    const b = e.target.closest("button[data-nivel]"); if (b) { TLA.elegir(b.dataset.nivel).then(marcarNivel, marcarNivel); marcarNivel(); }
  }, "elegir el nivel"));
  new ResizeObserver(proteger(alMedir, "medir")).observe(lienzo);
  medir();

  const rayo = new THREE.Raycaster(), punto = new THREE.Vector3();
  /** dónde se ve un nodo, en píxeles de la ventana (centro de lo que tiene colgado) */
  function enPantalla(/** @type {string} */ nodo) {
    const n = TLA.nodos[nodo]; if (!n) return null;
    const r = lienzo.getBoundingClientRect(), caja = new THREE.Box3().setFromObject(n); (caja.isEmpty() ? n.getWorldPosition(punto) : caja.getCenter(punto)); punto.project(camara);
    return { x: r.left + (punto.x + 1) / 2 * r.width, y: r.top + (1 - punto.y) / 2 * r.height };
  }
  /** cuál de esos nodos está bajo el dedo; si ninguno, el más cercano */
  function queToca(/** @type {number} */ x, /** @type {number} */ y, /** @type {string[]} */ nodos) {
    const r = lienzo.getBoundingClientRect();
    rayo.setFromCamera(new THREE.Vector2((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2), camara);
    for (const h of rayo.intersectObjects(escena.children, true)) for (let o = /** @type {any} */ (h.object); o; o = o.parent) if (nodos.includes(o.name) && TLA.nodos[o.name] === o) return o.name;
    const cerca = nodos.map((n) => { const p = enPantalla(n); return { n, d: p ? Math.hypot(p.x - x, p.y - y) : Infinity }; }).sort((a, b) => a.d - b.d)[0];
    return cerca && cerca.d <= CERCA_PX ? cerca.n : null;
  }

  return {
    nombre: "Tlahcuilo", TLA, CAL, vista: { queToca, enPantalla }, evaluar: mover,
    momento() { sucio = true; },                                       // lo que se ve de un momento (olas, salpicadura) lo dibuja la pieza; aquí solo se pide el cuadro
    listo: TLA.empezar().then(marcarNivel),
    dibujar(/** @type {number} */ t) {
      if (TLA.cuadro(t)) { sucio = true; if (!TLA.cambiando) marcarNivel(); }
      if (!sucio) return;
      sucio = false; uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse);
      TLA.dibujar(); pintado = true; CAL.cuadro(t);
    },
  };
};
