// El cable no se ve a través de la mano. La mano es translúcida, y el cable que pasa por detrás se leía como una raya oscura sobre el puño (28 dic).
// Es la misma malla con los mismos materiales, solo que su parte se dibuja después de la mano: donde ella está enfrente, lo tapa. Nada se mueve ni cambia de forma.
import * as THREE from "three";
import { contornoTinta } from "../kit/npr.js";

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

// La caja del contacto no se ve en la portada: detrás del ocular parecía un bloque gris suelto (Gato, 1 ene). Aparece con un difuminado cuando la cabeza se levanta.
// Son los mismos triángulos, apartados en su propia malla. Con k = 1 se dibuja exactamente como siempre, con su contorno y su tinta; solo a medias usa materiales prestados.
const esCaja = (/** @type {THREE.Vector3} */ p) => p.z < -0.2826;      // de la placa hacia atrás (cable-enchufado.mjs); la clavija y el cable quedan afuera
/** @param {any} escena */
export function crearCaja(escena) {
  let k = 1; const juegos = /** @type {{ partes: any[], luces: any[], perfil: any }[]} */ ([]);
  /** @param {any[]} mallas @returns {any[]} las apartadas */
  function aparta(mallas) {
    const a = new THREE.Vector3(), b = new THREE.Vector3(), hechas = new Map(), suyas = /** @type {any[]} */ ([]);
    for (const o of mallas) {
      if (o.userData.caja || o.material.visible === false) continue;
      const g = o.geometry, p = g?.attributes.position; if (!p || !g.index) continue; o.updateWorldMatrix(true, false);
      if (!hechas.has(g.index)) {      // la junta y su contorno usan los mismos triángulos: se reparten una vez
        const de = [], queda = [], n = g.index.count;
        for (let i = 0; i < n; i += 3) { const t = [g.index.getX(i), g.index.getX(i + 1), g.index.getX(i + 2)]; a.set(0, 0, 0); for (const j of t) a.add(b.fromBufferAttribute(p, j).applyMatrix4(o.matrixWorld)); (esCaja(a.divideScalar(3)) ? de : queda).push(...t); }
        const indice = (/** @type {number[]} */ l) => new THREE.BufferAttribute(p.count > 65535 ? new Uint32Array(l) : new Uint16Array(l), 1), r = de.length ? { de: indice(de), queda: queda.length ? indice(queda) : null } : null;
        hechas.set(g.index, r); if (r?.queda) hechas.set(r.queda, { de: r.de, queda: r.queda });      // dos mallas con la misma geometría
      }
      const r = hechas.get(g.index); if (!r) continue;
      let c = o;
      if (r.queda) { const suya = new THREE.BufferGeometry(); for (const q of Object.keys(g.attributes)) suya.setAttribute(q, g.attributes[q]); suya.setIndex(r.de); c = hermana(o, suya, o.material, `${o.name}_caja`); Object.assign(c.userData, o.userData); c.renderOrder = o.renderOrder; g.setIndex(r.queda); }
      c.userData.caja = true; suyas.push(c);
    }
    return suyas;
  }
  function hermana(/** @type {any} */ o, /** @type {any} */ g, /** @type {any} */ m, /** @type {string} */ nombre) { const c = new THREE.Mesh(g, m); c.raycast = () => {}; c.name = nombre; c.frustumCulled = false; c.position.copy(o.position); c.quaternion.copy(o.quaternion); c.scale.copy(o.scale); (o.parent || o).add(c); return c; }
  const copia = (/** @type {any} */ m, /** @type {Record<string, any>} */ con) => { const c = m.clone(); if (m.uniforms) c.uniforms = m.uniforms; return Object.assign(c, con); };
  const MEDIAS = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.ConstantAlphaFactor, blendDst: THREE.OneMinusConstantAlphaFactor };
  /** a medias: primero solo su profundidad (así no se ve una cara a través de otra) y luego su color y su contorno, los dos con la misma fuerza */
  function presta(/** @type {any} */ J) {
    if (J.medias) return J.medias; const hondo = [], color = [], orilla = [];
    for (const o of J.partes) {
      const casco = !!o.userData.cvContorno, c = hermana(o, o.geometry, copia(o.material, MEDIAS), `${o.name}_medias`); c.renderOrder = -7; (casco ? orilla : color).push(c); if (casco) continue;
      const h = hermana(o, o.geometry, copia(o.material, { colorWrite: false, depthWrite: true, transparent: true }), `${o.name}_hondo`); h.renderOrder = -8; hondo.push(h);
      if (J.perfil?.tintaPantalla && o.material.isShaderMaterial) { const t = contornoTinta(o, 0.0006, J.perfil); t.removeFromParent(); const l = hermana(o, o.geometry, copia(t.material, MEDIAS), `${o.name}_orilla`); l.renderOrder = -7; orilla.push(l); }      // en deluxe la tinta sale de la profundidad y no sabe de medias: mientras, un contorno
    }
    return (J.medias = [...hondo, ...color, ...orilla]);
  }
  function aplica(/** @type {any} */ J) {
    const a = k > 0 && k < 1; for (const o of J.partes) o.visible = k >= 1;
    if (a) for (const o of presta(J)) { o.visible = true; o.material.blendAlpha = k; } else if (J.medias) { for (const o of J.medias) { o.removeFromParent(); o.material.dispose(); } J.medias = null; }
    return a ? [...J.luces, ...J.medias] : J.luces;
  }
  const C = {
    get k() { return k; },
    /** al vestir un nivel: aparta su caja @param {any[]} mallas @param {{ luces: any[], perfil: any }} o @returns {any[]} lo que apartó */
    viste(mallas, { luces, perfil }) { const J = { partes: aparta(mallas), luces, perfil }; juegos.unshift(J); escena.userData.trasTinta = aplica(J); return J.partes; },
    /** el mismo nivel, otra vez a la vista */ vuelve(/** @type {any[]} */ partes) { const i = juegos.findIndex((J) => J.partes === partes); if (i < 0) return; juegos.unshift(...juegos.splice(i, 1)); escena.userData.trasTinta = aplica(juegos[0]); },
    /** 0: no está · 1: como siempre @param {number} n */
    pon(n) { k = Math.max(0, Math.min(1, n)); juegos.forEach((J, i) => { const l = aplica(J); if (!i) escena.userData.trasTinta = l; }); },
  };
  return C;
}
