// Regla 7 · lo que se lleva en la mano no atraviesa nada ni pasa por debajo de donde se va a poner. Corre DENTRO de la página (pantalla.mjs lo mete) y en node, con cajas (probar-comodidad.mjs).
// Se mira cuadro por cuadro: las ocho esquinas y el centro de lo que se lleva, de un cuadro al siguiente. No ve lo que pasa entre dos cuadros si algo brinca de lugar, ni un roce de menos de ROCE.
/** @param {any} THREE @param {{ escena: any, objeto: any, destino: any, omite?: (o: any) => boolean }} o */
export function vigila(THREE, { escena, objeto, destino, omite = () => false }) {
  const ROCE = 0.0015, ENCIMA = 0.0015, caja = new THREE.Box3(), lugar = new THREE.Box3(), otra = new THREE.Box3(), rayo = new THREE.Raycaster(), r = { cuadros: 0, bajo: 0, cruza: /** @type {Record<string, number>} */ ({}) };
  const dentro = (/** @type {any} */ o, /** @type {any} */ de) => { for (; o; o = o.parent) if (o === de) return true; return false; }, seVe = (/** @type {any} */ o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
  const nombre = (/** @type {any} */ o) => { for (; o && o !== escena; o = o.parent) if (o.name) return o.name; return ""; };
  /** @type {any[] | null} */ let antes = null, /** @type {any[]} */ mallas = [], /** @type {Set<any>} */ estaba = new Set();
  const puntos = () => { caja.setFromObject(objeto); const { min: a, max: b } = caja, P = [caja.getCenter(new THREE.Vector3())]; for (const x of [a.x, b.x]) for (const y of [a.y, b.y]) for (const z of [a.z, b.z]) P.push(new THREE.Vector3(x, y, z)); return P; };
  return { r, cuadro() {
    escena.updateMatrixWorld?.(); const P = puntos(); if (caja.isEmpty()) return r; r.cuadros++;
    if (!antes) {      // lo que ya tocaba al empezar (su caja, su frasco) no cuenta: de ahí sale
      escena.traverse((/** @type {any} */ o) => { if (o.isMesh && o.geometry && !o.isSkinnedMesh && o.material?.side !== THREE.BackSide && !dentro(o, objeto) && !omite(o)) mallas.push(o); });
      for (const m of mallas) if (otra.setFromObject(m).intersectsBox(caja)) estaba.add(m); antes = P; return r; }
    if (destino) { lugar.setFromObject(destino); const m = 0.002, encima = caja.max.x > lugar.min.x + m && caja.min.x < lugar.max.x - m && caja.max.z > lugar.min.z + m && caja.min.z < lugar.max.z - m; if (encima && caja.max.y < lugar.max.y - ENCIMA) r.bajo = Math.max(r.bajo, lugar.max.y - caja.min.y); }
    const vivas = mallas.filter((m) => !estaba.has(m) && seVe(m));
    P.forEach((p, i) => { const a = /** @type {any[]} */ (antes)[i], va = p.clone().sub(a), l = va.length(); if (l < 1e-6) return; rayo.set(a, va.divideScalar(l)); rayo.near = 0; rayo.far = l; const h = rayo.intersectObjects(vivas, false)[0]; if (h && l - h.distance > ROCE) { const n = nombre(h.object); r.cruza[n] = Math.max(r.cruza[n] || 0, l - h.distance); } });
    antes = P; return r; } };
}
