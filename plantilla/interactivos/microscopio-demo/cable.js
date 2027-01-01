// El cable no se ve a través de la mano. La mano es translúcida, y el cable que pasa por detrás se leía como una raya oscura sobre el puño (28 dic).
// Es la misma malla con los mismos materiales, solo que su parte se dibuja después de la mano: donde ella está enfrente, lo tapa. Nada se mueve ni cambia de forma.
import * as THREE from "three";

const DESPUES = 22;      // la mano va en 19 y 20 (manos/personaje.js)
/** @param {any[]} mallas las del nivel que se ve, con sus juntas y contornos @returns {any[]} las del cable */
export function separaCable(mallas) {
  const a = new THREE.Vector3(), b = new THREE.Vector3(), hechas = new Map(), suyas = /** @type {any[]} */ ([]);
  const esCable = (/** @type {THREE.Vector3} */ p) => p.z > -0.2835 && (p.z < -0.2 || p.y < 0.02 && p.z < -0.108 && (p.z < -0.13 || Math.abs(p.x - 0.034) < 0.007));      // el que sube y la clavija también; la caja del contacto no: en deluxe perdería el contorno y la sombra
  for (const o of mallas) {
    if (o.userData.cable || o.material.visible === false) continue;
    const g = o.geometry, p = g?.attributes.position; if (!p || !g.index) continue; o.updateWorldMatrix(true, false);
    if (!hechas.has(g.index)) {      // la junta y su contorno usan los mismos triángulos: se reparten una vez
      const de = [], queda = [], n = g.index.count;
      for (let i = 0; i < n; i += 3) { const t = [g.index.getX(i), g.index.getX(i + 1), g.index.getX(i + 2)]; a.set(0, 0, 0); for (const j of t) a.add(b.fromBufferAttribute(p, j).applyMatrix4(o.matrixWorld)); (esCable(a.divideScalar(3)) ? de : queda).push(...t); }
      const indice = (/** @type {number[]} */ l) => new THREE.BufferAttribute(p.count > 65535 ? new Uint32Array(l) : new Uint16Array(l), 1);
      hechas.set(g.index, de.length ? { de: indice(de), queda: queda.length ? indice(queda) : null } : null);
    }
    const r = hechas.get(g.index); if (!r) continue;
    let c = o;
    if (r.queda) { const suya = new THREE.BufferGeometry(); for (const q of Object.keys(g.attributes)) suya.setAttribute(q, g.attributes[q]); suya.setIndex(r.de); suya.boundingSphere = g.boundingSphere?.clone() ?? null; c = new THREE.Mesh(suya, o.material); c.raycast = () => {}; Object.assign(c.userData, o.userData); c.name = `${o.name}_cable`; c.position.copy(o.position); c.quaternion.copy(o.quaternion); c.scale.copy(o.scale); (o.parent || o).add(c); g.setIndex(r.queda); }
    const m = o.material.clone(); if (o.material.uniforms) m.uniforms = o.material.uniforms; m.transparent = true; c.material = m; c.renderOrder = DESPUES; c.userData.cable = true; suyas.push(c);
  }
  return suyas;
}
