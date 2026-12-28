// ¿Choca el antebrazo con el microscopio si entra más en diagonal? Sin Blender ni Chrome:  node medir-brazo.mjs [id]
// Prueba lugares del hombro en la pantalla (hacia adentro, −1.7) y mide la manga y el puño contra todo el microscopio. Tope: 0.8 mm. La mesa no cuenta: el brazo sale de abajo.
import { THREE, cargar, distancia, dentro, gira, mano, triangulos } from "./mano-en-node.mjs";
import { CONTROLES, ESCALA } from "./controles.mjs";
const { giroEn, MANO_PERSONAJE } = await import("../../../interactivos/manos/personaje.js"), { default: DATOS } = await import("../../../interactivos/manos/posturas.json", { with: { type: "json" } });
const TOPE_MUNECA = 0.95, PARTES = ["micro_brazo", "micro_base", "micro_platina", "micro_guia_platina", "micro_tornillo_macro", "micro_tornillo_micro", "micro_interruptor"];
const id = process.argv[2] || "girar_grande", C = CONTROLES[id], s = C.lado === "izq" ? -1 : 1, en = (/** @type {number[]} */ v) => new THREE.Vector3(v[0] * s, v[1], v[2]), P = DATOS.posturas[id];
const micro = await cargar("interactivos/microscopio-demo/microscopio-alta.glb"), H = /** @type {any} */ (await mano("alta", { piezas: ["puno", "manga_bata"] }));
const cam = new THREE.PerspectiveCamera(46, 433 / 872, 0.01, 5); cam.position.copy(en(C.ojos[0])); cam.lookAt(en(C.ojos[1])); cam.updateMatrixWorld(true); cam.updateProjectionMatrix();
const centro = en(C.centro), q = giroEn(id, { eje: en(C.eje).toArray(), desde: en(P.desde).toArray(), lado: C.lado }), sg = -s, p0 = MANO_PERSONAJE.puntos[id];
const aMundo = (/** @type {number[]} */ p) => new THREE.Vector3((p[0] - p0[0]) * sg * ESCALA, (p[1] - p0[1]) * ESCALA, (p[2] - p0[2]) * ESCALA).applyQuaternion(q).add(centro), pant = (/** @type {any} */ v) => { const w = v.clone().project(cam); return [(w.x + 1) * 216.5, (1 - w.y) * 436]; };
const T = PARTES.map((n) => { const t = triangulos([micro.getObjectByName(n)]), c = [0, 1, 2].map((e) => { let m = 9, x = -9; for (let i = e; i < t.length; i += 3) { m = Math.min(m, t[i]); x = Math.max(x, t[i]); } return [m, x]; }); return { n, t, c }; }).filter((x) => x.t.length);
for (const [mult, corre] of [[0.6, -0.3], [0.6, 0], [0.6, 0.3], [0.6, 0.6], [0.6, 0.9]]) for (const y of [-1.7]) {
  const z = new THREE.Vector3(0, 0, centro.clone().applyMatrix4(cam.matrixWorldInverse).z * 0.62).applyMatrix4(cam.projectionMatrix).z, h = new THREE.Vector3(centro.clone().project(cam).x * mult - corre * s, y, z).unproject(cam);
  const muneca = aMundo(H.origenes.antebrazo), d = h.clone().sub(muneca).applyQuaternion(q.clone().invert()); d.x *= sg; d.normalize(); const dobla = Math.acos(-d.y); if (dobla > TOPE_MUNECA) { const l = new THREE.Vector3(d.x, 0, d.z).normalize(); d.set(l.x * Math.sin(TOPE_MUNECA), -Math.cos(TOPE_MUNECA), l.z * Math.sin(TOPE_MUNECA)); }
  const S = H.posar({ ...P.giros, antebrazo: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), d).toArray() }); let peor = 0, donde = "";
  for (let k = 0; k < S.length; k += 3) { const w = aMundo([S[k], S[k + 1], S[k + 2]]).toArray(); for (const { n, t, c } of T) { if (c.some(([m, x], e) => w[e] < m || w[e] > x) || !dentro(t, w)) continue; const m = distancia(t, w) * 1000; if (m > peor) { peor = m; donde = n; } } }
  const a = pant(muneca), b = pant(muneca.clone().add(new THREE.Vector3(d.x * sg, d.y, d.z).applyQuaternion(q).multiplyScalar(0.12)));
  console.log(`${peor <= 0.8 ? "ok   " : "FALLA"} hombro x ${mult}·x ${corre >= 0 ? "+" : ""}${corre} · muñeca doblada ${Math.round(Math.min(dobla, TOPE_MUNECA) * 57.3)}°${dobla > TOPE_MUNECA ? ` (pedía ${Math.round(dobla * 57.3)}°)` : ""} · en pantalla ${a.map(Math.round)} → ${b.map(Math.round)} (${Math.round(Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3)}° bajo la horizontal) · se mete ${peor.toFixed(2)} mm ${donde}`);
}
