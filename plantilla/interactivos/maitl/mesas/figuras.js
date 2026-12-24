// De la forma declarada en tacto.json a sus mallas: lo que se dibuja es lo mismo que choca (kit/formas.js).
import * as THREE from "three";
const contornoCaja = (a, f) => new THREE.Shape([[-a, -f], [a, -f], [a, f], [-a, f]].map(([x, y]) => new THREE.Vector2(x, y)));
/** @param {any} forma una figura o una lista @param {any} material @returns {any[]} mallas con la base en y = 0 */
export function mallasDe(forma, material) {
  return (Array.isArray(forma) ? forma : [forma]).map((f) => {
    const m = new THREE.Mesh(geometria(f), material); if (f.giro) m.rotation.y = f.giro * Math.PI / 180;
    if (f.en) m.position.set(f.en[0], f.en[1], f.en[2]);
    return m;
  });
}
function geometria(f) {
  const h = f.hueco, piso = h?.piso || 0;
  if (f.tipo === "capsula") { const r = Math.min(f.radio, f.alto / 2); return new THREE.CapsuleGeometry(r, Math.max(1e-5, f.alto - 2 * r), 8, 24).translate(0, f.alto / 2, 0); }
  if (f.tipo === "cilindro") {
    if (!h) return new THREE.CylinderGeometry(f.radio, f.radio, f.alto, 40).translate(0, f.alto / 2, 0);
    const P = [[piso ? 0 : h.radio, 0], [f.radio, 0], [f.radio, f.alto], [h.radio, f.alto], [h.radio, piso], [piso ? 0 : h.radio, piso]];
    return new THREE.LatheGeometry(P.map(([x, y]) => new THREE.Vector2(x, y)), 40);
  }
  if (!h) return new THREE.BoxGeometry(f.ancho, f.alto, f.fondo).translate(0, f.alto / 2, 0);
  // caja con hueco: la pared es su contorno con el hoyo y, si tiene piso, la tapa de abajo
  const s = contornoCaja(f.ancho / 2, f.fondo / 2);
  s.holes.push(h.radio ? new THREE.Path().absarc(0, 0, h.radio, 0, Math.PI * 2, true) : new THREE.Path(contornoCaja(h.ancho / 2, h.fondo / 2).getPoints().reverse()));
  const pared = new THREE.ExtrudeGeometry(s, { depth: f.alto, bevelEnabled: false, curveSegments: 24 }).rotateX(-Math.PI / 2);
  if (!piso) return pared;
  const tapa = new THREE.ExtrudeGeometry(contornoCaja(f.ancho / 2, f.fondo / 2), { depth: piso, bevelEnabled: false }).rotateX(-Math.PI / 2);
  return unir(pared, tapa);
}
function unir(a, b) {
  const g = new THREE.BufferGeometry();
  for (const n of ["position", "normal"]) { const p = a.attributes[n].array, q = b.attributes[n].array, r = new Float32Array(p.length + q.length); r.set(p); r.set(q, p.length); g.setAttribute(n, new THREE.BufferAttribute(r, 3)); }
  return g;
}
