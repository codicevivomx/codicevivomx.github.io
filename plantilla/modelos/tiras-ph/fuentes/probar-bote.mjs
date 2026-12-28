// El bote del pH en otra mesa y con otra medida (interactivos/ph/bote.js): node probar-bote.mjs      sin Chrome
import assert from "node:assert/strict";
import { THREE } from "../../manos/fuentes/mano-en-node.mjs";
const { crearBote } = await import("../../../interactivos/ph/bote.js");
const caja = (/** @type {any} */ B) => new THREE.Box3().setFromObject(B.g), v = (/** @type {number[]} */ ...p) => new THREE.Vector3(...p);
const A = crearBote(); assert.ok(Math.abs(caja(A).min.y) < 1e-6 && Math.abs(A.boca().y - 0.034) < 1e-9, "sin medidas es el del pH y apoya en la mesa");
const B = crearBote({ r: 0.03, alto: 0.05, nombre: "bote_papel" }), mesa = new THREE.Group(); mesa.position.set(0.1, -0.0035, 0.2); mesa.rotation.y = 0.5; mesa.add(B.g); B.g.position.set(0.05, 0, 0.02);
const b = B.boca(); assert.ok(Math.abs(b.y - 0.0465) < 1e-9 && Math.abs(B.fondo() + 0.0025) < 1e-9, "la boca y el fondo siguen a la mesa");
assert.ok(B.encima(b) && B.encima(b.clone().add(v(0.029, 0.1, 0))) && !B.encima(b.clone().add(v(0.035, 0.1, 0))) && B.encima(b.clone().add(v(0.035, 0.1, 0)), 0.01), "sobre la boca, con y sin holgura");
assert.ok(!B.encima(b.clone().add(v(0, -0.02, 0))), "lo que pasa por abajo de la boca no cuenta"); assert.equal(B.zona.userData.nombre, "bote_papel"); assert.notEqual(A.g.children[0].material, B.g.children[0].material);
console.log("ok bote");
