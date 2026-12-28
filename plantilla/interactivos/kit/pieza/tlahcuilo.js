// Molde · Tlahcuilo: el dibujo. La pieza dice desde dónde se mira y qué parte del modelo sigue a qué número; los tres niveles los lleva el motor.
//   "cuerpo": { "camara": { "desde": [x, y, z], "mira": [x, y, z], "angulo": 30, "vertical": { "desde", "mira" } },
//               "mueve": [{ "nodo": "x_perilla", "con": "perilla_N", "gira": "y", "grados": -270, "de": [0, 4] },
//                         { "nodo": "x_aguja", "con": "lectura_N", "va": "y", "metros": -0.04, "de": [0, 4] }] }
//               { "nodo": "x_resorte", "con": "lectura_N", "estira": "y", "veces": 3.2, "de": [0, 5] }]: de su tamaño a ese número de veces
// Sin «de» se usa el recorrido del control. Los movimientos parten de como viene el modelo, o de como lo deja «coloca».
//   "coloca": [{ "nodo": "x_base", "en": [x, y, z], "gira_y": 90 }] · "oculta": ["x_tapa"] · "sombra": true (sobre la mesa) ·
//   "fondo": { "orilla": "#0a1220", "centro": "#8fa9c9", "mesa": { "color": "#…", "en": [x, z], "radio": 0.4 } }: una luz detrás del instrumento, en el
//   hueco que dejan los textos, para que sus rayas negras se lean aunque la interfaz sea oscura
//
// Un paso a la vez (kit/pieza/practica.js): en vez de «camara», «vistas». Cada paso dice la suya ("vista": "escala"), y también un renglón de «textos».
//   "vistas": { "mesa": { "caja": [[x0, y0, z0], [x1, y1, z1]], "hacia": [0, 0.3, 1] } }      lo que debe caber, en metros, y desde dónde se mira; "angulo": 8 la
//   ve de frente y de lejos, para leer una escala sin paralaje; "pc": { "caja", "hacia" } cambia lo que se ve en pantallas anchas
// La cámara viaja sola y lo encuadra en el hueco que dejan los textos y los botones: nada tapa nada, en ningún tamaño de pantalla.
//   "sigue": { "con": "marca_N", "metros": [0, -0.02, 0] }: la caja se corre con ese número (por unidad), para ver de cerca donde quedó la aguja
// Con la interfaz de «Ojos y manos» (kit/pieza/interfaz.js) basta con «camara»: de ella se toma hacia dónde se mira, y el encuadre lo saca del modelo.
//   "detalles": una parte del modelo, de cerca y en un círculo, con el modelo de verdad (kit/pieza/detalle.js)
// El alumno se acerca más con dos dedos (kit/pieza/lupa.js), en todas las vistas.
// shortcut: sin girar la mesa; cuando Gato lo pida, crearCamara de kit/camara.js entra aquí y sirve a todas
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { proteger } from "../aviso-error.js";
import { leer as leerAjuste } from "../ajustes.js";
import { crearCalidad } from "../calidad.js";
import { uSolVista } from "../npr.js";
import { crearTlahcuilo } from "../tlahcuilo.js";
import { silueta } from "../silueta.js";
import { crearDetalle } from "./detalle.js";
import { crearLupa } from "./lupa.js";

const NOMBRES = /** @type {Record<string, string>} */ ({ ligera: "Ligera", alta: "Alta", deluxe: "Deluxe" });
const SILUETA_MS = 120;
const CERCA_PX = 44;      // un dedo que no le atina a la malla toma el control más cercano, hasta esta distancia

const VIAJE_MS = 750, VIAJE_LARGO_MS = 1150, suave = (/** @type {number} */ k) => k * k * (3 - 2 * k);

/** @param {any} manifiesto @param {{ alArmar?: (V: any) => void }} [o] alArmar: para tocar los materiales de un nivel antes de vestirlo */
export const conTlahcuilo = (manifiesto, { alArmar } = {}) => (/** @type {any} */ P) => {
  const lienzo = P.$("lienzo"), { camara: CAM = {}, mueve = [], coloca = [], oculta = [], fondo = null } = P.datos.cuerpo, AUTO = !P.datos.cuerpo.vistas && P.$("app")?.dataset.interfaz === "ojos-y-manos", VISTAS = P.datos.cuerpo.vistas || (AUTO ? { todo: {} } : null);
  let sucio = true, pintado = false, ancho = 0, alto = 0;
  /** @type {any} */ let TLA = null; const DETALLES = /** @type {any[]} */ ([]);
  const CAL = crearCalidad({ alCambiar: (/** @type {any} */ _p, /** @type {any} */ Q) => { renderer.setPixelRatio(Q.dpr()); medir(); TLA?.alCambiarCalidad(Q.nivel, Q.historia.at(-1)?.razon || "calidad"); repintar(); } });
  const renderer = new THREE.WebGLRenderer({ antialias: CAL.p.antialias, alpha: true });
  renderer.setPixelRatio(CAL.dpr()); renderer.setClearColor(0x000000, 0);
  const escena = new THREE.Scene(), camara = new THREE.PerspectiveCamera(CAM.angulo || 30, 1, 0.005, 10);
  const SOL = new THREE.Vector3(-0.5, 0.78, 0.55).normalize();         // como el laboratorio: arriba, adelante e izquierda
  if (fondo) renderer.setClearColor(new THREE.Color(fondo.orilla), 1);      // el vidrio tiñe lo que ya está pintado detrás: sin fondo salía blanco
  /** @type {any} */ let luz = null;
  if (fondo?.centro) {
    luz = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { uO: { value: new THREE.Color(fondo.orilla) }, uC: { value: new THREE.Color(fondo.centro) }, uM: { value: new THREE.Vector4(0, 0, 1, 1) } },
      vertexShader: "varying vec2 v; void main() { v = position.xy; gl_Position = vec4(position.xy, 1.0, 1.0); }",
      fragmentShader: "varying vec2 v; uniform vec3 uO, uC; uniform vec4 uM; void main() { float r = length((v - uM.xy) / uM.zw); gl_FragColor = vec4(mix(uC, uO, smoothstep(0.0, 1.0, r)), 1.0);\n#include <colorspace_fragment>\n }" }));
    luz.name = "cv_fondo"; luz.frustumCulled = false; luz.renderOrder = -40; luz.raycast = () => {}; escena.add(luz);
  }
  if (fondo?.mesa) {                                                   // la mesa: un redondel que se pierde en el fondo, sin orilla
    const c = document.createElement("canvas"); c.width = c.height = 256; const g = /** @type {CanvasRenderingContext2D} */ (c.getContext("2d")), G = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    G.addColorStop(0, "#fff"); G.addColorStop(0.55, "#fffc"); G.addColorStop(1, "#fff0"); g.fillStyle = G; g.fillRect(0, 0, 256, 256);
    const m = new THREE.Mesh(new THREE.CircleGeometry(fondo.mesa.radio, 64), new THREE.MeshBasicMaterial({ color: fondo.mesa.color, map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
    m.name = "cv_mesa"; m.rotation.x = -Math.PI / 2; m.position.set(fondo.mesa.en[0], -0.0012, fondo.mesa.en[1]); m.renderOrder = -30; m.raycast = () => {}; escena.add(m);
  }
  // la vista de un paso: qué caja debe caber, en qué hueco de la pantalla. «pose» es donde está la cámara; «meta», a dónde va
  /** @type {any} */ let pose = null, meta = null, viaje = null, nombreVista = "";
  const quieto = () => document.documentElement.dataset.movimientoReducido === "si" || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const LUPA = VISTAS && crearLupa({ app: P.$("app"), lienzo, quieto, alCambiar() { ponerCamara(); sucio = true; } });
  /** lo que dejan libre los textos y los botones, en px del lienzo */
  function hueco() {
    if (P.motores.interfaz) return P.motores.interfaz.hueco();
    const W = lienzo.clientWidth, H = lienzo.clientHeight, r = (/** @type {string} */ x) => { const e = P.$(x); return e && !e.hidden && e.offsetHeight ? e.getBoundingClientRect() : null; }, d = r("dice");
    if (W >= 900) { const x = (d ? d.right : 0) + 44; return { x, y: 76, w: W - x - 24, h: H - 100 }; }
    const abajo = Math.min(H - 14, ...["opciones", "lector", "soltar", "sigue", "sigue2", "cargando"].map((x) => { const q = r(x); return q ? q.top - 12 : H; })), y = (d ? d.bottom - 14 : 0);
    return { x: 14, y, w: W - 28, h: Math.max(120, abajo - y) };
  }
  function buscaPose(/** @type {any} */ v0) {
    const v = v0.pc && lienzo.clientWidth >= 900 ? { ...v0, ...v0.pc } : v0, angulo = v.angulo || CAM.angulo || 30, z = hueco(), [a, b] = v.caja.map((/** @type {number[]} */ x) => new THREE.Vector3(...x)), hacia = new THREE.Vector3(...v.hacia).normalize(), centro = a.clone().add(b).multiplyScalar(0.5), corre = v.sigue && new THREE.Vector3(...v.sigue.metros).multiplyScalar(Number(P.estado()[v.sigue.con]) || 0);
    const lado = new THREE.Vector3(0, 1, 0).cross(hacia).normalize(), arriba = hacia.clone().cross(lado), ty = Math.tan(angulo * Math.PI / 360), tx = ty * z.w / z.h; let d = 0;
    for (let k = 0; k < 8; k++) { const p = new THREE.Vector3(k & 1 ? a.x : b.x, k & 2 ? a.y : b.y, k & 4 ? a.z : b.z).sub(centro), f = p.dot(hacia); d = Math.max(d, f + Math.abs(p.dot(lado)) / tx, f + Math.abs(p.dot(arriba)) / ty); }
    if (corre) centro.add(corre);
    return { centro, hacia, angulo, cabe: d * ty, z };
  }
  // el tamaño cambia por igual a cada paso (×, no +) y el centro va con él: se acerca derecho a lo que hay que ver, sin jalón al final
  const entre = (/** @type {any} */ a, /** @type {any} */ b, /** @type {number} */ k, cabe = a.cabe * (b.cabe / a.cabe) ** k, u = Math.abs(Math.log(b.cabe / a.cabe)) > 0.05 ? (cabe - a.cabe) / (b.cabe - a.cabe) : k) => ({ centro: a.centro.clone().lerp(b.centro, u), hacia: a.hacia.clone().lerp(b.hacia, k).normalize(), angulo: a.angulo + (b.angulo - a.angulo) * k, cabe, z: Object.fromEntries(Object.keys(b.z).map((x) => [x, a.z[x] + (b.z[x] - a.z[x]) * k])) });
  /** va a la vista que pide el paso; si solo cambió el hueco, se reacomoda igual de suave */
  function mirar(deUna = false) {
    const v = VISTAS && (VISTAS[P.motores.Tlamatini?.vista] || Object.values(VISTAS)[0]); if (!v?.caja || !lienzo.clientWidth) return;
    const nueva = buscaPose(v), otra = (P.motores.Tlamatini?.vista || "") !== nombreVista;
    if (meta && !otra && !deUna && ["x", "y", "w", "h"].every((k) => Math.abs(nueva.z[k] - meta.z[k]) < 1)) return;      // cambió el texto, no el lugar que deja
    meta = nueva; nombreVista = P.motores.Tlamatini?.vista || "";
    if (otra) LUPA?.regresa();
    if (!pose || deUna || quieto()) { pose = meta; viaje = null; ponerCamara(); } else viaje = { de: pose, t0: performance.now(), ms: Math.abs(Math.log(meta.cabe / pose.cabe)) > 0.9 ? VIAJE_LARGO_MS : VIAJE_MS, otra: otra || !!viaje?.otra };
    sucio = true;
  }
  /** sin «vistas»: todo el modelo, en cualquier punto de su recorrido, visto desde donde dice «camara» */
  function encuadraSolo() {
    const caja = new THREE.Box3(), una = new THREE.Box3(), E = P.estado();
    for (const f of [0, 1]) { mover(Object.fromEntries(MUEVE.map((/** @type {any} */ m) => [m.con, recorrido(m)[f]]))); escena.updateMatrixWorld(true); for (const o of mallasA()) caja.union(una.setFromObject(o)); }
    mover(E); if (caja.isEmpty()) return; caja.expandByScalar(caja.getSize(new THREE.Vector3()).length() * 0.02); const de = (/** @type {any} */ c) => c.desde.map((/** @type {number} */ x, /** @type {number} */ k) => x - c.mira[k]);
    Object.assign(VISTAS.todo, { caja: [caja.min.toArray(), caja.max.toArray()], hacia: de(CAM.vertical || CAM), pc: { hacia: de(CAM) } });
  }
  /** las mallas del instrumento que se ven: ni el fondo, ni la mesa, ni la mano */
  function mallasA() { const r = /** @type {any[]} */ ([]); escena.traverseVisible((/** @type {any} */ o) => { if (o.isMesh && !o.isInstancedMesh && o.geometry?.attributes.position && !o.userData.cvLuz && deQueNodo(o)) r.push(o); }); return r; }
  // la pose de la cámara se escribe solo aquí (revisar:duenos, C2)
  function ponerCamara() {
    if (VISTAS) {
      if (!pose) return;
      const { centro, hacia, angulo, cabe, z } = pose, d = cabe / Math.tan(angulo * Math.PI / 360), W = lienzo.clientWidth, H = lienzo.clientHeight, { k, x, y } = LUPA ? LUPA.L : { k: 1, x: 0, y: 0 }; camara.fov = angulo; camara.setViewOffset(z.w, z.h, x - z.x, y - z.y, W / k, H / k);      // se encuadra en el hueco y se pinta la pantalla entera
      camara.position.copy(centro).addScaledVector(hacia, d); camara.lookAt(centro); camara.updateMatrixWorld();
      if (luz) luz.material.uniforms.uM.value.set((z.x + z.w / 2 - x) * k / W * 2 - 1, 1 - (z.y + z.h / 2 - y) * k / H * 2, Math.max(z.w, 0.8 * z.h) * k / W * 1.15, z.h * k / H * 1.05);
      return;
    }
    const c = camara.aspect < 1 && CAM.vertical ? CAM.vertical : CAM;
    camara.position.fromArray(c.desde); camara.lookAt(new THREE.Vector3().fromArray(c.mira)); camara.updateMatrixWorld();
  }
  function medir() {
    const w = lienzo.clientWidth, h = lienzo.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false); if (VISTAS) { mirar(true); LUPA?.ajusta(); sucio = true; return; }
    camara.aspect = w / h; camara.updateProjectionMatrix(); ponerCamara(); sucio = true;
  }
  // cambiar el tamaño borra el lienzo: se vuelve a pintar ahí mismo, aunque la pieza esté en pausa, para que ningún cuadro salga vacío
  function repintar() { if (pintado) pinta(); }
  function pinta() { uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse); TLA.dibujar(); for (const x of DETALLES) x.pinta(); }
  function alMedir() { if (lienzo.clientWidth === ancho && lienzo.clientHeight === alto) return; ancho = lienzo.clientWidth; alto = lienzo.clientHeight; medir(); repintar(); }
  lienzo.appendChild(renderer.domElement);
  const deQueNodo = (/** @type {any} */ o) => { for (; o; o = o.parent) if (TLA.nodos[o.name] === o) return o; return null; };      // cada nodo del esqueleto se mueve aparte
  TLA = crearTlahcuilo({
    manifiesto, renderer, escena, camara, calidad: CAL, pedirCuadro: () => { sucio = true; },
    leer: (/** @type {ArrayBuffer} */ datos) => new Promise((ok, mal) => new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parse(datos, "", (/** @type {any} */ g) => ok(g.scene), mal)),      // los paquetes de Blender vienen con meshopt
    ocupado: () => !!(P.motores?.Maitl?.ocupado() || P.motores?.mano?.ocupado()),      // no cambia de nivel con un dedo abajo ni con algo en la mano
    cuerpoDe: deQueNodo, ...(alArmar ? { alArmar } : {}), ...(P.datos.cuerpo.sombra ? { sol: SOL } : {}),
    alCambiar() { marcarNivel(); sucio = true; },
  });
  // lo que se eligió en el enlace o en Ajustes; sin esto, quien elegía Deluxe se quedaba en Alta
  TLA.eleccion = (new URLSearchParams(location.search).get("calidad") || leerAjuste("calidad")) === "deluxe" && manifiesto.niveles.deluxe ? "deluxe" : CAL.forzada ? (CAL.nivel === "ligera" ? "ligera" : "alta") : "auto";
  // el celular le quitó la tarjeta gráfica (al cambiar de app) y se la devolvió: el lienzo regresa vacío y, en reposo, nadie más pediría pintarlo
  renderer.domElement.addEventListener("webglcontextlost", () => TLA.contextoPerdido());
  renderer.domElement.addEventListener("webglcontextrestored", () => { TLA.contextoDevuelto(); sucio = true; });

  for (const [id, d] of Object.entries(/** @type {Record<string, any>} */ (P.datos.cuerpo.detalles || {}))) { if (!TLA.nodos[d.solo]) P.problemas.push(`cuerpo.detalles.${id}: el modelo no tiene «${d.solo}»`); DETALLES.push(crearDetalle({ id, d, renderer, escena, TLA, sol: SOL })); }

  // lo que se mueve: por nombre del esqueleto, nunca por índice
  for (const c of coloca) { const n = TLA.nodos[c.nodo]; if (!n) { P.problemas.push(`cuerpo.coloca: el modelo no tiene «${c.nodo}»`); continue; } if (c.en) n.position.fromArray(c.en); if (c.gira_y) n.rotation.y = c.gira_y * Math.PI / 180; }
  for (const x of oculta) if (TLA.nodos[x]) TLA.nodos[x].visible = false; else P.problemas.push(`cuerpo.oculta: el modelo no tiene «${x}»`);
  const MUEVE = mueve.filter((/** @type {any} */ m) => TLA.nodos[m.nodo] || (P.problemas.push(`cuerpo.mueve: el modelo no tiene «${m.nodo}»`), false)).map((/** @type {any} */ m) => {
    const n = TLA.nodos[m.nodo], que = m.gira ? n.rotation : m.estira ? n.scale : n.position, eje = m.gira || m.estira || m.va; return { ...m, que, eje, base: que[eje], tope: m.gira ? m.grados * Math.PI / 180 : m.estira ? que[eje] * (m.veces - 1) : m.metros };
  });
  /** de dónde a dónde va lo que lo mueve */
  function recorrido(/** @type {any} */ m) { const c = P.motores.Maitl?.tacto.controles[m.con], v = (P.datos.variables || []).find((/** @type {any} */ x) => x.id === m.con); return m.de || [c?.min ?? v?.min ?? 0, c?.max ?? v?.max ?? 1]; }
  function mover(/** @type {any} */ s) {
    for (const m of MUEVE) {
      const [a, b] = recorrido(m), f = (Number(s[m.con]) - a) / (b - a || 1);
      if (Number.isFinite(f)) m.que[m.eje] = m.base + f * m.tope;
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
  function enPantalla(/** @type {string} */ nodo, /** @type {number[] | null} */ en = null) {
    const n = TLA.nodos[nodo]; if (!n) return null;
    const r = lienzo.getBoundingClientRect(), caja = new THREE.Box3().setFromObject(n); (en ? n.localToWorld(punto.fromArray(en)) : caja.isEmpty() ? n.getWorldPosition(punto) : caja.getCenter(punto)); punto.project(camara);
    return { x: r.left + (punto.x + 1) / 2 * r.width, y: r.top + (1 - punto.y) / 2 * r.height };
  }
  /** lo que se desliza: cuántos píxeles, y hacia dónde, se mueve en la pantalla por cada unidad de lo que lo mueve. null: ese nodo no se desliza */
  function porUnidad(/** @type {string} */ nodo) {
    const m = MUEVE.find((/** @type {any} */ x) => x.nodo === nodo && x.va), n = m && TLA.nodos[nodo]; if (!n?.parent) return null; const [a, b] = recorrido(m), r = lienzo.getBoundingClientRect();
    const q = [0, m.tope].map((d) => { const p = n.position.clone(); p[m.eje] += d; n.parent.localToWorld(p).project(camara); return [p.x * r.width / 2, -p.y * r.height / 2]; }); return [0, 1].map((i) => (q[1][i] - q[0][i]) / (b - a || 1));
  }
  /** la orilla de un nodo en la pantalla, para señalarlo. Se calcula al cambiar la vista o el nodo, no en cada cuadro; mientras la cámara viaja, no hay @type {{ que: string, clave: string, d: string, t: number }} */
  let ULTIMA = { que: "", clave: "", d: "", t: 0 };
  function siluetaDe(/** @type {string} */ nodo) {
    const n = TLA.nodos[nodo]; if (!n || !pintado || viaje || LUPA?.anima) return null;
    const clave = [...camara.matrixWorld.elements, ...camara.projectionMatrix.elements, ...n.matrixWorld.elements].map((x) => x.toFixed(4)).join() + TLA.nivel, t = performance.now();
    if (ULTIMA.que === nodo && (ULTIMA.clave === clave || t - ULTIMA.t < SILUETA_MS)) return ULTIMA.d || null;
    const suya = (/** @type {any} */ o) => { for (; o; o = o.parent) if (o === n) return true; return false; };
    ULTIMA = { que: nodo, clave, t, d: silueta({ renderer, camara, lienzo, mallas: mallasA().map((malla) => ({ malla, suya: suya(malla) })) }) }; return ULTIMA.d || null;
  }
  /** cuál de esos nodos está bajo el dedo; si ninguno, el más cercano a su centro o a donde se toma: puntos[nodo], medido desde el nodo */
  function queToca(/** @type {number} */ x, /** @type {number} */ y, /** @type {string[]} */ nodos, /** @type {Record<string, number[]>} */ puntos = {}) {
    const r = lienzo.getBoundingClientRect();
    rayo.setFromCamera(new THREE.Vector2((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2), camara);
    for (const h of rayo.intersectObjects(escena.children, true)) for (let o = /** @type {any} */ (h.object); o; o = o.parent) if (nodos.includes(o.name) && TLA.nodos[o.name] === o) return o.name;
    const cerca = nodos.map((n) => { const d = [enPantalla(n), puntos[n] ? enPantalla(n, puntos[n]) : null].map((p) => (p ? Math.hypot(p.x - x, p.y - y) : Infinity)); return { n, d: Math.min(...d) }; }).sort((a, b) => a.d - b.d)[0];
    return cerca && cerca.d <= CERCA_PX ? cerca.n : null;
  }

  return {
    nombre: "Tlahcuilo", TLA, CAL, escena, camara, vista: { queToca, enPantalla, porUnidad, silueta: siluetaDe }, evaluar(/** @type {any} */ s, nuevo = true) { if (nuevo) mover(s); if (VISTAS && (P.motores.Tlamatini?.vista || "") !== nombreVista) mirar(); },
    alPaso() { mirar(); }, alTexto() { if (pose) mirar(); }, pedir() { sucio = true; }, /** va a otra vista: nada que tocar todavía. Si solo se reacomoda, se puede seguir tocando */ get viajando() { return !!viaje?.otra; }, get moviendo() { return !!viaje || !!LUPA?.anima; }, LUPA, get sucio() { return sucio; }, hueco,
    DETALLES, /** el círculo de cerca de los datos ("detalles"); «donde» dice en qué lugar va @param {string} id @param {() => any} donde */
    detalle(id, donde) { const x = DETALLES.find((y) => y.id === id) || null; x?.en(donde); return x; },
    /** un punto del mundo, en px de la ventana */
    px(/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ z) { const r = lienzo.getBoundingClientRect(); punto.set(x, y, z).project(camara); return [r.left + (punto.x + 1) / 2 * r.width, r.top + (1 - punto.y) / 2 * r.height]; },
    momento() { sucio = true; },                                       // lo que se ve de un momento (olas, salpicadura) lo dibuja la pieza; aquí solo se pide el cuadro
    listo: TLA.empezar().then(() => { marcarNivel(); if (AUTO) encuadraSolo(); }), /** se acomoda ya, sin viaje: al abrir */ acomoda() { mirar(true); },
    dibujar(/** @type {number} */ t) {
      if (TLA.cuadro(t)) { sucio = true; if (!TLA.cambiando) marcarNivel(); }
      if (viaje) { const k = Math.min(1, (performance.now() - viaje.t0) / viaje.ms); pose = k < 1 ? entre(viaje.de, meta, suave(k)) : meta; if (k >= 1) viaje = null; ponerCamara(); sucio = true; }
      LUPA?.cuadro();
      for (const x of DETALLES) if (x.cambio()) sucio = true;
      if (!sucio) return;
      sucio = false; pinta(); pintado = true; CAL.cuadro(t);
    },
  };
};
