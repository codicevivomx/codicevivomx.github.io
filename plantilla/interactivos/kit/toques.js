// Kit · toques: qué pieza agarra el dedo cuando hay varias, zona mínima de 40 px y piezas que nunca se pierden
// (pulido del 12 dic, el cel de Gato: en la prensa la jeringa chica se zafó y ya no se pudo tomar; el cerillo del
// mechero no se agarraba). Reglas (docs/estandar-instrumentos.md §12, «Toques»):
//   a) manda el dedo (Gato, 28 dic): gana la que se toca de verdad (su malla, sin nada delante) antes que una zona;
//      entre las tocadas, la MÁS CHICA en pantalla; a igual tamaño (±15 %), la MÁS CERCANA. La del PASO actual gana solo si hay
//      empate: el dedo también cayó sobre ella, o son dos zonas con el centro casi a la misma distancia del dedo;
//   b) toda pieza chica tiene una zona de toque de al menos 40 px en pantalla, pero esa zona no le quita el dedo a una
//      vecina que se tocó de verdad (solo cuenta si el dedo no cayó sobre otra pieza) y, entre dos zonas, gana el
//      centro más cercano al dedo;
//   c) ninguna pieza queda irrecuperable: una pieza tapada se agarra a través de lo que la tapa (cuenta como zona), y
//      crearRescate regresa a su lugar la que se salió de la mesa, se cayó o quedó fuera de vista.
//
//   const id = elegirToque({ camara, lienzo, x: ev.clientX, y: ev.clientY, paso: guia.control, piezas: [
//     { id: "embolo_chico", nodos: [nodo] },                    // lo que se ve de la pieza (con sus hijos)
//     { id: "llave", nodos: [nodo], zonas: [esferaInvisible] }, // zona propia en metros (opcional)
//   ], tapan: mallasDelInstrumento })?.id;
//   Quien ya tiene sus candidatos (el microscopio) usa solo ordenarToques(candidatos, paso).
import * as THREE from "three";

export const MIN_PX = 40;
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), v = new THREE.Vector3(), caja = new THREE.Box3(), esfera = new THREE.Sphere();
const visible = (o) => { for (let n = o; n; n = n.parent) if (!n.visible) return false; return true; };

// px de pantalla por metro a la distancia de un punto del mundo (0 si queda detrás de la cámara)
// Se mide proyectando dos puntos separados 1 cm a lo ancho de la cámara: así cuenta también el recorte de la vista
// (setViewOffset del marco de kit/camara.js), que la cuenta con el fov no veía (12 dic: en la mesa a 360 px las zonas
// chicas no recibían sus 40 px).
const v2 = new THREE.Vector3(), lado = new THREE.Vector3();
export function pxPorMetro(camara, lienzo, punto) {
  camara.updateMatrixWorld();
  if (v.copy(punto).applyMatrix4(camara.matrixWorldInverse).z >= 0) return 0;
  const r = lienzo.getBoundingClientRect();
  lado.setFromMatrixColumn(camara.matrixWorld, 0).normalize().multiplyScalar(0.01);
  v.copy(punto).project(camara); v2.copy(punto).add(lado).project(camara);
  return Math.hypot((v2.x - v.x) / 2 * r.width, (v2.y - v.y) / 2 * r.height) / 0.01;
}
// un punto del mundo en px de la ventana (null detrás de la cámara)
export function aPantalla(camara, lienzo, punto) {
  const r = lienzo.getBoundingClientRect(); v.copy(punto).project(camara);
  return v.z > 1 ? null : { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height };
}

// candidatos: [{ id, directo: bool, tamPx: radio en pantalla, dist: m a la cámara, distPx: del dedo a su centro }]
// → el que gana (o null). `paso`: id de la pieza del paso actual (o lista de ids): solo desempata.
// empate: el dedo cae a la vez sobre las dos piezas (la manguera y la palanca del mechero), o sus zonas quedan a lo mismo
const EMPATE_TAM = 0.15, EMPATE_PX = 6;
export function ordenarToques(candidatos, paso = null) {
  if (!candidatos.length) return null;
  const delPaso = (c) => (paso != null && (Array.isArray(paso) ? paso.includes(c.id) : c.id === paso) ? 0 : 1);
  const directos = candidatos.filter((c) => c.directo), suya = directos.filter((c) => !delPaso(c)), L = suya.length ? suya : directos.length ? directos : candidatos;
  // tocadas de verdad: la más chica y las casi iguales; zonas: la de centro más cercano al dedo y las que están casi a lo mismo
  const mide = (c) => (directos.length ? c.tamPx : c.distPx) ?? 0, menor = Math.min(...L.map(mide));
  const empatan = L.filter((c) => (directos.length ? mide(c) * (1 - EMPATE_TAM) <= menor : mide(c) <= menor + EMPATE_PX));
  const cerca = (c) => (directos.length ? c.dist : c.distPx) ?? 0;
  return empatan.sort((a, b) => delPaso(a) - delPaso(b) || cerca(a) - cerca(b))[0];
}

// los candidatos bajo el dedo. piezas: [{ id, nodos: [Object3D], zonas?: [Mesh], activa?: false para saltarla }]
// tapan: mallas que estorban la vista (el cuerpo del instrumento); una pieza detrás de ellas cuenta como zona, no directa
export function candidatosDe({ camara, lienzo, x, y, piezas, tapan = [], minPx = MIN_PX }) {
  const r = lienzo.getBoundingClientRect();
  ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
  camara.updateMatrixWorld(); ray.setFromCamera(ndc, camara);
  const muro = tapan.length ? ray.intersectObjects(tapan, false).find((h) => visible(h.object))?.distance ?? Infinity : Infinity;
  const out = [];
  for (const p of piezas) {
    if (p.activa === false) continue;
    const nodos = (p.nodos || []).filter(visible);
    if (!nodos.length && !(p.zonas || []).length) continue;
    caja.makeEmpty(); for (const n of nodos) caja.expandByObject(n);
    for (const z of p.zonas || []) caja.expandByObject(z);
    if (caja.isEmpty()) continue;
    caja.getBoundingSphere(esfera);
    const c = aPantalla(camara, lienzo, esfera.center); if (!c) continue;
    const tamPx = esfera.radius * pxPorMetro(camara, lienzo, esfera.center), distPx = Math.hypot(x - c.x, y - c.y);
    const hit = nodos.length ? ray.intersectObjects(nodos, true).find((h) => visible(h.object)) : null;
    const zona = (p.zonas || []).length ? ray.intersectObjects(p.zonas, false)[0] : null;
    const propia = hit && tapan.includes(hit.object);   // la pieza es parte de lo que tapa: no se tapa a sí misma
    if (hit) out.push({ id: p.id, directo: propia || hit.distance <= muro + 1e-5, tamPx, dist: hit.distance, distPx, punto: hit.point });
    else if (zona) out.push({ id: p.id, directo: false, tamPx, dist: zona.distance, distPx, punto: zona.point });
    else if (distPx <= Math.max(minPx / 2, 0)) { if (tamPx < minPx / 2) out.push({ id: p.id, directo: false, tamPx, dist: esfera.center.distanceTo(camara.position), distPx, punto: esfera.center.clone() }); }
  }
  return out;
}
export function elegirToque(o) { return ordenarToques(candidatosDe(o), o.paso ?? null); }

// ¿se puede agarrar esta pieza desde la cámara actual? (pruebas y rescate): busca un punto de pantalla donde
// elegirToque la devuelva. → { x, y } o null
export function dondeTocar({ camara, lienzo, piezas, id, tapan = [], paso = null }) {
  const p = piezas.find((q) => q.id === id); if (!p) return null;
  caja.makeEmpty(); for (const n of [...(p.nodos || []), ...(p.zonas || [])]) caja.expandByObject(n);
  if (caja.isEmpty()) return null;
  const r = lienzo.getBoundingClientRect(), min = caja.min.clone(), max = caja.max.clone();
  for (const [fx, fy, fz] of [[0.5, 0.5, 0.5], [0.5, 0.8, 0.5], [0.5, 0.2, 0.5], [0.2, 0.5, 0.5], [0.8, 0.5, 0.5], [0.5, 0.5, 0.2], [0.5, 0.5, 0.8], [0.2, 0.8, 0.2], [0.8, 0.2, 0.8], [0.5, 1, 0.5], [0.5, 0, 0.5]]) {
    const q = aPantalla(camara, lienzo, new THREE.Vector3(min.x + (max.x - min.x) * fx, min.y + (max.y - min.y) * fy, min.z + (max.z - min.z) * fz));
    if (!q || q.x < r.left || q.x > r.right || q.y < r.top || q.y > r.bottom) continue;
    if (elegirToque({ camara, lienzo, x: q.x, y: q.y, piezas, tapan, paso })?.id === id) return q;
  }
  return null;
}

// ninguna pieza suelta se pierde. piezas(): [{ id, nodo, casa: Vector3 | () => Vector3 (posición local de regreso) }]
// limites: Box3 del mundo (la mesa y el aire sobre ella) · ocupada(id): la tiene el dedo o va en animación (no se toca)
// Si el centro de una pieza lleva `espera` ms fuera de los límites, o fuera de la pantalla con la cámara quieta en la
// vista completa (`enVistaCompleta()`), regresa a su casa y se avisa (alRescatar(pieza, motivo)).
// R.revisar(t) en cada cuadro (revisa cada `cada` ms) · R.rescatar(id) a mano · R.rescates
/** @param {Record<string, any>} opciones */
export function crearRescate({ piezas, limites, camara = null, lienzo = null, enVistaCompleta = () => false, ocupada = () => false, alRescatar, cada = 400, espera = 1500 }) {
  const desde = new Map(), w = new THREE.Vector3();
  let tRev = -1e9;
  const R = {
    rescates: 0,
    rescatar(id, motivo = "a mano") {
      const p = piezas().find((q) => q.id === id); if (!p) return false;
      const casa = typeof p.casa === "function" ? p.casa() : p.casa;
      p.nodo.position.copy(casa); p.nodo.updateMatrixWorld(true);
      desde.delete(id); R.rescates++; alRescatar?.(p, motivo);
      return true;
    },
    fuera(p) {                                         // motivo por el que la pieza está perdida, o ""
      caja.setFromObject(p.nodo); if (caja.isEmpty()) return "";
      caja.getCenter(w);
      const L = typeof limites === "function" ? limites() : limites;
      if (L && !L.containsPoint(w)) return w.y < L.min.y ? "se cayó" : "se salió de la mesa";
      if (camara && lienzo && enVistaCompleta()) {
        const q = aPantalla(camara, lienzo, w), r = lienzo.getBoundingClientRect();
        if (!q || q.x < r.left || q.x > r.right || q.y < r.top || q.y > r.bottom) return "quedó fuera de vista";
      }
      return "";
    },
    revisar(t = performance.now()) {
      if (t - tRev < cada) return;
      tRev = t;
      for (const p of piezas()) {
        if (ocupada(p.id)) { desde.delete(p.id); continue; }
        const m = R.fuera(p);
        if (!m) { desde.delete(p.id); continue; }
        if (!desde.has(p.id)) desde.set(p.id, t);
        else if (t - desde.get(p.id) >= espera) R.rescatar(p.id, m);
      }
    },
  };
  return R;
}
