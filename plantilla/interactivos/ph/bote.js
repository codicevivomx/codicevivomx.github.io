// El bote de la mesa del pH, para usarlo igual en otra mesa (27 dic). Se dibuja con código: no baja ningún archivo.
//   import { crearBote } from "../ph/bote.js";
//   const BOTE = crearBote({ r: 0.03, alto: 0.05 });  BOTE.g.position.set(x, 0, z);  escena.add(BOTE.g);      apoya en y = 0; medidas en metros (las de siempre: el del pH)
//   BOTE.zona            malla invisible y más ancha, con userData.nombre: se mete a la lista de lo que se toca
//   BOTE.boca()          el centro de la boca, en el mundo: a dónde llega lo que se tira
//   BOTE.encima(p, 0.01) ¿p (mundo) está sobre la boca?, con un centímetro de holgura
//   BOTE.fondo()         a qué altura queda, en el mundo, lo que ya cayó
import * as THREE from "three";
import { materialNPR, contorno } from "../kit/npr.js";

export function crearBote({ r = 0.019, alto = 0.034, nombre = "bote", color = "8E9AA8", colorFondo = "6F7B89", borde = 0.0006 } = {}) {
  const g = new THREE.Group(); g.name = nombre; g.userData.nombre = nombre;
  const mat = (/** @type {string} */ n, /** @type {string} */ hex) => materialNPR(/** @type {any} */ ({ name: n, userData: { cv_tipo: "toon", cv_hex: hex } }));
  const pared = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.85, alto, 28, 1, true), mat("bote", color)); contorno(pared, borde); pared.position.y = alto / 2;
  pared.material = pared.material.clone(); pared.material.side = THREE.DoubleSide; g.add(pared);
  const fondo = new THREE.Mesh(new THREE.CircleGeometry(r * 0.85, 28), mat("bote_fondo", colorFondo)); fondo.rotation.x = -Math.PI / 2; fondo.position.y = 0.001; g.add(fondo);
  const zona = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.15, r * 1.15, alto, 10), new THREE.MeshBasicMaterial({ visible: false })); zona.position.y = alto / 2; zona.userData.nombre = nombre; g.add(zona);
  const v = new THREE.Vector3(), en = (/** @type {number} */ y) => { g.updateWorldMatrix(true, false); return new THREE.Vector3(0, y, 0).applyMatrix4(g.matrixWorld); };
  return { g, zona, r, alto, boca: () => en(alto), fondo: () => en(0.001).y, encima(/** @type {any} */ p, holgura = 0) { g.updateWorldMatrix(true, false); g.worldToLocal(v.copy(p)); return Math.hypot(v.x, v.z) <= r + holgura && v.y >= alto - 0.002; } };
}
