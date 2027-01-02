// probar-rayo.mjs — kit/rayo.js encuentra lo mismo que three, en el mismo orden y con el mismo punto. Sin Chrome:  node probar-rayo.mjs
import { register } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const KIT = join(dirname(fileURLToPath(import.meta.url)), "../../../interactivos"), TRES = pathToFileURL(join(KIT, "microscopio-demo/vendor/three.module.min.js")).href;
register("data:text/javascript," + encodeURIComponent(`export const resolve = (s, c, n) => (s === "three" ? { url: ${JSON.stringify(TRES)}, shortCircuit: true } : n(s, c));`));
const THREE = await import(TRES), { crearQueToca } = await import(pathToFileURL(join(KIT, "kit/rayo.js")).href);
let a = 7; const azar = () => ((a = (Math.imul(a, 1664525) + 1013904223) >>> 0) / 4294967296), M = [];
const LADOS = [THREE.FrontSide, THREE.BackSide, THREE.DoubleSide], G = [new THREE.TorusKnotGeometry(0.3, 0.1, 200, 24), new THREE.SphereGeometry(0.4, 60, 40), new THREE.BoxGeometry(0.5, 0.2, 0.6), new THREE.CylinderGeometry(0.1, 0.3, 0.7, 80).toNonIndexed()];
for (let k = 0; k < 24; k++) { const m = new THREE.Mesh(G[k % 4], new THREE.MeshBasicMaterial({ side: LADOS[k % 3] })); m.position.set(azar() * 2 - 1, azar() * 2 - 1, azar() * 2 - 1); m.rotation.set(azar() * 6, azar() * 6, azar() * 6); m.scale.set(0.5 + azar(), 0.5 + azar(), 0.5 + azar()); M.push(m); }
M[5].raycast = () => {}; const copias = new THREE.InstancedMesh(G[2], new THREE.MeshBasicMaterial(), 3); for (let k = 0; k < 3; k++) copias.setMatrixAt(k, new THREE.Matrix4().setPosition(k - 1, 0.5, 0)); M.push(copias); for (const m of M) m.updateMatrixWorld(true);
const R = new THREE.Raycaster(), toca = crearQueToca(), rayos = []; for (let k = 0; k < 4000; k++) { const o = new THREE.Vector3(azar() - 0.5, azar() - 0.5, azar() - 0.5).normalize().multiplyScalar(4); rayos.push([o, new THREE.Vector3(azar() * 2 - 1, azar() * 2 - 1, azar() * 2 - 1).sub(o).normalize()]); }
let mal = 0, n = 0; const ms = [0, 0];
for (const [o, d] of rayos) { R.set(o, d); let t = performance.now(); const x = R.intersectObjects(M, false); ms[0] += performance.now() - t; t = performance.now(); const y = toca(R, M); ms[1] += performance.now() - t; n += x.length; if (x.length !== y.length || x.some((h, i) => Math.abs(h.distance - y[i].distance) > 1e-9 || h.point.distanceTo(y[i].point) > 1e-9 || (h.object !== y[i].object && Math.abs(h.distance - (y[i + 1] ?? y[i - 1] ?? y[i]).distance) > 1e-9))) mal++; }
console.log(`  ${mal || !n ? "MAL" : "ok "} ${rayos.length} rayos, ${n} choques: ${mal} distintos de three · ${Math.round(ms[0])} ms con three, ${Math.round(ms[1])} ms por bloques`); process.exit(mal || !n ? 1 : 0);
