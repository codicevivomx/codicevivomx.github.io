// probar-liquido.mjs — el líquido de un vaso que se inclina varias veces en el mismo cuadro (kit/liquido.js), sin Chrome: su capacidad y su nivel
// salen de cómo está el vaso AHORA, también si la pieza dejó fija la malla (matrixAutoUpdate = false).
import { registerHooks } from "node:module";
const V = new URL("../../../interactivos/microscopio-demo/vendor/", import.meta.url);
registerHooks({ resolve: (q, c, sigue) => (q === "three" ? { url: new URL("three.module.min.js", V).href, shortCircuit: true } : q.startsWith("three/addons/") ? { url: new URL("addons/" + q.slice(13), V).href, shortCircuit: true } : sigue(q, c)) });
const THREE = await import("three"), { crearLiquido } = await import("../../../interactivos/kit/liquido.js");
let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
/** un vaso de 2 cm de radio y 6 de alto (75.4 mL), girado a esos ángulos sin que nadie lo pinte */
function prueba(/** @type {boolean} */ fija) {
  const vaso = new THREE.Object3D(), g = new THREE.CylinderGeometry(0.02, 0.02, 0.06, 48).toNonIndexed(); g.translate(0, 0.03, 0);
  const malla = new THREE.Mesh(g); malla.name = "vaso_liquido"; vaso.add(malla); vaso.updateMatrixWorld(true);
  const L = crearLiquido(malla, {}); L.volumen = 30; if (fija) { malla.updateMatrix(); malla.matrixAutoUpdate = false; }
  return [0, 0.4, 0.8, 1.2, 1.5].map((a) => { vaso.rotation.z = a; L.actualizar(); return { a, cap: L.cap, nivel: L.nivel }; });
}
const libre = prueba(false), fija = prueba(true), lista = (/** @type {any[]} */ r) => r.map((x) => x.cap.toFixed(1)).join(", ");
console.log(`     capacidad en mL a 0, 0.4, 0.8, 1.2 y 1.5 rad · libre: ${lista(libre)} · fija: ${lista(fija)}`);
ok(Math.abs(libre[0].cap - 75.4) < 0.6, `derecho le cabe lo que mide (${libre[0].cap.toFixed(1)} de 75.4 mL)`); ok(libre.every((x, i) => !i || x.cap < libre[i - 1].cap), "mientras más inclinado, menos le cabe");
ok(libre.every((x, i) => Math.abs(x.cap - fija[i].cap) < 1e-6 && Math.abs(x.nivel - fija[i].nivel) < 1e-9), "con la malla fija da lo mismo que libre");
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); process.exit(mal ? 1 : 0);
