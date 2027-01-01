// Regla 7 · lo que se lleva en la mano no atraviesa nada ni pasa por debajo de donde se va a poner. Corre DENTRO de la página (pantalla.mjs lo mete) y en node, con cajas (probar-comodidad.mjs).
// Se mira cuadro por cuadro: las ocho esquinas y el centro de lo que se lleva, de un cuadro al siguiente. No ve lo que pasa entre dos cuadros si algo brinca de lugar, ni un roce de menos de ROCE.
/** @param {any} THREE @param {{ escena: any, objeto: any, destino: any, omite?: (o: any) => boolean }} o */
export function vigila(THREE, { escena, objeto, destino, omite = () => false }) {
  const ROCE = 0.0015, ENCIMA = 0.0015, caja = new THREE.Box3(), otra = new THREE.Box3(), rayo = new THREE.Raycaster(), r = { cuadros: 0, bajo: 0, cruza: /** @type {Record<string, number>} */ ({}), donde: /** @type {Record<string, any[]>} */ ({}) };
  const dentro = (/** @type {any} */ o, /** @type {any} */ de) => { for (; o; o = o.parent) if (o === de) return true; return false; }, seVe = (/** @type {any} */ o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
  const nombre = (/** @type {any} */ o) => { for (; o && o !== escena; o = o.parent) if (o.name && !/^mesh_?\d*$/i.test(o.name)) return o.name; return ""; };
  /** @type {any[] | null} */ let antes = null, /** @type {any} */ arriba = null, /** @type {any[]} */ mallas = [], /** @type {Set<any>} */ estaba = new Set();
  /** la cara de arriba de un objeto: la altura donde tiene más superficie mirando hacia arriba, y hasta dónde llega. Lo que sobresale (una pinza, una perilla) no la sube ni la agranda */
  const cara = (/** @type {any} */ de) => { const H = new Map(), [a, b, c] = [0, 1, 2].map(() => new THREE.Vector3()), u = new THREE.Vector3(), v = new THREE.Vector3(), MM = 0.001;
    de.updateWorldMatrix?.(true, true); de.traverse((/** @type {any} */ o) => { const g = o.isMesh && seVe(o) && !omite(o) && o.geometry, p = g && g.attributes.position; if (!p) return; const n = g.index ? g.index.count : p.count;
      for (let i = 0; i < n; i += 3) { [a, b, c].forEach((q, k) => q.fromBufferAttribute(p, g.index ? g.index.getX(i + k) : i + k).applyMatrix4(o.matrixWorld)); u.subVectors(b, a).cross(v.subVectors(c, a)); const l = u.length(); if (!(l > 0) || u.y < l * 0.95) continue;
        const k = Math.round((a.y + b.y + c.y) / 3 / MM); let q = H.get(k); if (!q) H.set(k, q = { area: 0, y: 0, caja: new THREE.Box3() }); q.area += l / 2; q.y += (a.y + b.y + c.y) / 3 * l / 2; for (const w of [a, b, c]) q.caja.expandByPoint(w); } });
    const m = [...H.values()].sort((x, y) => y.area - x.area)[0]; return m ? { y: m.y / m.area, min: m.caja.min, max: m.caja.max } : null; };
  /** las esquinas son las del objeto y van con él: inclinado, las de su caja derecha quedan en el aire y «chocan» sin tocar nada */
  let suyas = /** @type {any[] | null} */ (null);
  const esquinas = () => { const B = new THREE.Box3(), q = new THREE.Box3(), de = objeto.matrixWorld.clone().invert(); objeto.traverse((/** @type {any} */ o) => { if (!o.isMesh || !o.geometry?.attributes.position) return; o.geometry.computeBoundingBox(); B.union(q.copy(o.geometry.boundingBox).applyMatrix4(de.clone().multiply(o.matrixWorld))); });
    const { min: a, max: b } = B, P = [B.getCenter(new THREE.Vector3())]; for (const x of [a.x, b.x]) for (const y of [a.y, b.y]) for (const z of [a.z, b.z]) P.push(new THREE.Vector3(x, y, z)); return P; };
  const puntos = () => { caja.setFromObject(objeto); suyas ??= esquinas(); return suyas.map((p) => p.clone().applyMatrix4(objeto.matrixWorld)); };
  return { r, cuadro() {
    escena.updateMatrixWorld?.(); const P = puntos(); if (caja.isEmpty()) return r; r.cuadros++;
    if (!antes) {      // lo que ya tocaba al empezar (su caja, su frasco) no cuenta: de ahí sale
      escena.traverse((/** @type {any} */ o) => { if (o.isMesh && o.geometry && !o.isSkinnedMesh && o.material?.side !== THREE.BackSide && !dentro(o, objeto) && !omite(o)) mallas.push(o); });
      for (const m of mallas) if (otra.setFromObject(m).intersectsBox(caja)) estaba.add(m); antes = P; return r; }
    if (destino) { arriba ??= cara(destino); const m = 0.002, L = arriba; if (L && caja.max.x > L.min.x + m && caja.min.x < L.max.x - m && caja.max.z > L.min.z + m && caja.min.z < L.max.z - m && caja.max.y < L.y - ENCIMA) r.bajo = Math.max(r.bajo, L.y - caja.min.y); }
    const vivas = mallas.filter((m) => !estaba.has(m) && seVe(m));
    P.forEach((p, i) => { const a = /** @type {any[]} */ (antes)[i], va = p.clone().sub(a), l = va.length(); if (l < 1e-6) return; rayo.set(a, va.divideScalar(l)); rayo.near = 0; rayo.far = l; const h = rayo.intersectObjects(vivas, false)[0]; if (h && l - h.distance > ROCE) { const n = nombre(h.object); if (l - h.distance > (r.cruza[n] || 0)) { r.cruza[n] = l - h.distance; r.donde[n] = [r.cuadros, ...[a, p].map((/** @type {any} */ q) => q.toArray().map((/** @type {number} */ x) => Math.round(x * 1000)).join(","))]; } } });
    antes = P; return r; } };
}
