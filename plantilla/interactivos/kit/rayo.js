// Kit · qué toca el dedo, sin revisar todo el modelo. Da lo mismo que raycaster.intersectObjects(mallas, false), en el mismo orden, con { distance, point, object, faceIndex }.
// three compara el rayo con cada triángulo de cada malla; un toque busca hasta en 48 puntos (kit/camara.js, «cerca») y en un celular sencillo tardaba 0.15 s (Gato, 1 ene).
// Aquí cada malla se parte una vez en bloques de triángulos seguidos, cada uno con su caja: solo se revisan los bloques que el rayo cruza.
//   import { crearQueToca } from "./rayo.js";   const toca = crearQueToca();   const h = toca(raycaster, mallas)[0];
import * as THREE from "three";

const BLOQUE = 64;
export function crearQueToca() {
  const hechos = new WeakMap(), inv = new THREE.Matrix4(), ray = new THREE.Ray(), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), p = new THREE.Vector3(), esfera = new THREE.Sphere();
  const suyo = (/** @type {any} */ g, /** @type {number} */ k) => (g.index ? g.index.getX(k) : k);
  function bloques(/** @type {any} */ g) {
    const pos = g.attributes.position, n = (g.index ? g.index.count : pos.count) / 3, ya = hechos.get(g); if (ya && ya.pos === pos && ya.version === pos.version && ya.n === n) return ya;
    const cajas = []; for (let t = 0; t < n; t += BLOQUE) { const q = new THREE.Box3(), hasta = Math.min(n, t + BLOQUE); for (let k = t * 3; k < hasta * 3; k++) q.expandByPoint(a.fromBufferAttribute(pos, suyo(g, k))); cajas.push({ q, de: t, a: hasta }); }
    const r = { pos, version: pos.version, n, cajas }; hechos.set(g, r); return r;
  }
  /** lo que three resuelve de otra manera (piel, copias, varias pinturas, trozos, un rayo propio), que lo haga three */
  const simple = (/** @type {any} */ o) => o.isMesh && o.raycast === THREE.Mesh.prototype.raycast && !o.isSkinnedMesh && !o.isInstancedMesh && !o.isBatchedMesh && !Array.isArray(o.material) && !o.morphTargetInfluences?.length && o.geometry.attributes.position && o.geometry.drawRange.count === Infinity;
  return function toca(/** @type {any} */ R, /** @type {any[]} */ mallas) {
    const sale = /** @type {any[]} */ ([]);
    for (const o of mallas) {
      if (!o.layers.test(R.layers)) continue; if (!simple(o)) { o.raycast(R, sale); continue; }
      const g = o.geometry, m = o.material; if (!m) continue; if (!g.boundingSphere) g.computeBoundingSphere();
      if (!R.ray.intersectsSphere(esfera.copy(g.boundingSphere).applyMatrix4(o.matrixWorld))) continue;
      ray.copy(R.ray).applyMatrix4(inv.copy(o.matrixWorld).invert()); const pos = g.attributes.position;
      for (const { q, de, a: hasta } of bloques(g).cajas) {
        if (!ray.intersectsBox(q)) continue;
        for (let t = de; t < hasta; t++) {
          a.fromBufferAttribute(pos, suyo(g, t * 3)); b.fromBufferAttribute(pos, suyo(g, t * 3 + 1)); c.fromBufferAttribute(pos, suyo(g, t * 3 + 2));
          const h = m.side === THREE.BackSide ? ray.intersectTriangle(c, b, a, true, p) : ray.intersectTriangle(a, b, c, m.side === THREE.FrontSide, p); if (!h) continue;
          const point = p.clone().applyMatrix4(o.matrixWorld), distance = R.ray.origin.distanceTo(point); if (distance < R.near || distance > R.far) continue;
          sale.push({ distance, point, object: o, faceIndex: t });
        }
      }
    }
    return sale.sort((x, y) => x.distance - y.distance);
  };
}
