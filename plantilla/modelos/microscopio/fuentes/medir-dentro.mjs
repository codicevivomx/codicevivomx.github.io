// ¿Alguna pieza de «Ver por dentro» atraviesa a otra, o al microscopio? Se mide en todo el recorrido, no solo en reposo. Sin Chrome ni Blender.
//     node plantilla/modelos/microscopio/fuentes/medir-dentro.mjs [ligera|alta|deluxe] [chico|platina|iris|revolver|resto]      un solo tramo: se pueden correr a la vez
// Cuenta triángulos que se cruzan entre piezas cerradas, y piezas que quedaron adentro de otra. También dice triángulos y peso por vista.
import { statSync } from "node:fs";
import { cargar, dentro, PLANTILLA, THREE, triangulos } from "../../manos/fuentes/mano-en-node.mjs";
import { colgar, mover } from "../../../interactivos/microscopio-demo/por-dentro-mueve.js";

const nivel = process.argv[2] || "ligera", ruta = `interactivos/microscopio-demo/por-dentro-${nivel}.glb`, G = await cargar(`interactivos/microscopio-demo/microscopio-${nivel}.glb`), D = await cargar(ruta), parte = (/** @type {string} */ n) => G.getObjectByName(n);
const vistas = /** @type {Record<string, number>} */ ({}), por = /** @type {Record<string, number>} */ ({}); for (const g of D.children) { let n = 0, m = 0; g.traverse((/** @type {any} */ o) => { if (o.isMesh) { n += o.geometry.index.count / 3; m++; } }); vistas[g.userData.cv_vista] = (vistas[g.userData.cv_vista] || 0) + n; por[g.name] = n; }
console.log(`${nivel}: ${Object.values(por).reduce((a, b) => a + b, 0)} triángulos, ${(statSync(new URL(ruta, PLANTILLA)).size / 1024).toFixed(0)} KB · por vista: ${Object.entries(vistas).map(([v, n]) => `${v} ${n}`).join(", ")}`);
const reposo = new Map(); G.traverse((/** @type {any} */ o) => reposo.set(o, [o.position.clone(), o.quaternion.clone()]));
const N = colgar(D, parte);

// lo que sí debe pasar por otra pieza, con su razón. Lo demás que se cruce es falla
const PASA = [[/^dentro_chico_(eje|collar)$/, /^micro_tornillo_(macro|micro)$/, "el eje une las dos perillas: pasa por el centro de las dos"]];
// del modelo de hoy, lo que «Ver por dentro» esconde porque estas piezas lo sustituyen, y lo que no está puesto
const FUERA = /^(micro_iris|micro_objetivo_\d+x_resorte|micro_laminilla.*|micro_aceite.*|micro_caja.*|micro_funda|micro_papel.*|cable.*|clavija|frasco.*|funda.*|caja.*|papel.*)$/;
const dueno = (/** @type {any} */ o) => { for (; o; o = o.parent) if (/^(micro_|dentro_|tope|anillo|vernier|cable|clavija|frasco|funda|caja|papel)/.test(o.name)) return o; return null; };
const P = /** @type {any[]} */ ([]); for (const r of [G]) r.traverse((/** @type {any} */ o) => { if (!o.isMesh) return; const d = dueno(o); if (!d || FUERA.test(d.name) || /lente|filtro/.test(o.material.name)) return; let p = P.find((x) => x.o === d); if (!p) P.push((p = { o: d, n: d.name, mia: d.name.startsWith("dentro_"), M: [] })); p.M.push(o); });
const v = new THREE.Vector3(), caja = (/** @type {Float32Array} */ T, i = 0, f = T.length) => { const b = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (; i < f; i += 3) for (let e = 0; e < 3; e++) { if (T[i + e] < b[e]) b[e] = T[i + e]; if (T[i + e] > b[e + 3]) b[e + 3] = T[i + e]; } return b; }, toca = (/** @type {number[]} */ a, /** @type {number[]} */ b) => a[0] <= b[3] && b[0] <= a[3] && a[1] <= b[4] && b[1] <= a[4] && a[2] <= b[5] && b[2] <= a[5];
/** los triángulos de la pieza donde está ahora, en mm. Solo se rehace si se movió */
function pon(/** @type {any} */ p) { const c = p.M.map((/** @type {any} */ m) => m.matrixWorld.elements.join()).join(); if (c === p.c) return; p.c = c; const l = p.M.reduce((/** @type {number} */ n, /** @type {any} */ m) => n + m.geometry.index.count, 0), T = new Float32Array(l * 3); let k = 0; for (const m of p.M) { const q = m.geometry.attributes.position, i = m.geometry.index; for (let t = 0; t < i.count; t++) { v.fromBufferAttribute(q, i.getX(t)).applyMatrix4(m.matrixWorld); T[k++] = v.x * 1000; T[k++] = v.y * 1000; T[k++] = v.z * 1000; } } p.T = T; p.b = caja(T); p.v = (p.v || 0) + 1; p.C = null; }
const cajas = (/** @type {any} */ p) => (p.C ??= Array.from({ length: p.T.length / 9 }, (_, i) => caja(p.T, i * 9, i * 9 + 9)));
/** ¿el segmento a-b cruza el triángulo? */
function cruza(/** @type {Float32Array} */ A, /** @type {number} */ a, /** @type {number} */ b, /** @type {Float32Array} */ B, /** @type {number} */ t) {
  const dx = A[b] - A[a], dy = A[b + 1] - A[a + 1], dz = A[b + 2] - A[a + 2], ux = B[t + 3] - B[t], uy = B[t + 4] - B[t + 1], uz = B[t + 5] - B[t + 2], wx = B[t + 6] - B[t], wy = B[t + 7] - B[t + 1], wz = B[t + 8] - B[t + 2];
  const px = dy * wz - dz * wy, py = dz * wx - dx * wz, pz = dx * wy - dy * wx, d = ux * px + uy * py + uz * pz; if (Math.abs(d) < 1e-12) return false;
  const sx = A[a] - B[t], sy = A[a + 1] - B[t + 1], sz = A[a + 2] - B[t + 2], m = (sx * px + sy * py + sz * pz) / d; if (m < 0 || m > 1) return false; const qx = sy * uz - sz * uy, qy = sz * ux - sx * uz, qz = sx * uy - sy * ux, n = (dx * qx + dy * qy + dz * qz) / d; if (n < 0 || m + n > 1) return false; const s = (wx * qx + wy * qy + wz * qz) / d; return s >= 0 && s <= 1;
}
/** sin cruzarse, una pieza no puede quedar adentro de otra a medio camino: basta verlo una vez por par */
const vistas1 = new Set(); function adentro(/** @type {string} */ k, /** @type {any} */ a, /** @type {any} */ b, /** @type {string} */ paso) { if (vistas1.has(k)) return; vistas1.add(k); if (dentro(a.T, [b.T[0], b.T[1], b.T[2]]) || dentro(b.T, [a.T[0], a.T[1], a.T[2]])) fallas.set(a.n + " × " + b.n, { n: -1, paso, z: "", v: 1 }); }
const visto = new Map(), fallas = new Map(), permitidas = new Map();
function revisa(/** @type {string} */ paso) {
  G.updateMatrixWorld(true); P.forEach(pon);
  for (let i = 0; i < P.length; i++) for (let j = 0; j < P.length; j++) { const a = P[i], b = P[j]; if (i === j || !a.mia || (b.mia && j < i) || !toca(a.b, b.b)) continue; const k = i + "-" + j, s = a.v + "/" + b.v; if (visto.get(k) === s) continue; visto.set(k, s);
    const ca = cajas(a), cb = cajas(b), ra = [], rb = []; for (let t = 0; t < ca.length; t++) if (toca(ca[t], b.b)) ra.push(t); for (let t = 0; t < cb.length; t++) if (toca(cb[t], a.b)) rb.push(t); if (!ra.length || !rb.length) { if (b.mia) adentro(k, a, b, paso); continue; }
    // se barre por el eje en que los triángulos son más angostos contra lo que ocupan
    const X = [0, 1, 2].map((e) => { let w = 0, lo = 1e9, hi = -1e9; for (const t of rb) { w += cb[t][e + 3] - cb[t][e]; lo = Math.min(lo, cb[t][e]); hi = Math.max(hi, cb[t][e + 3]); } return w / (hi - lo + 1e-6); }).reduce((m, x, e, l) => (x < l[m] ? e : m), 0); rb.sort((x, y) => cb[x][X] - cb[y][X]); ra.sort((x, y) => ca[x][X] - ca[y][X]);
    let n = 0, ini = 0; const ancho = rb.reduce((m, t) => Math.max(m, cb[t][X + 3] - cb[t][X]), 0), z = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9];
    for (const t of ra) { while (ini < rb.length && cb[rb[ini]][X] < ca[t][X] - ancho) ini++; for (let q = ini; q < rb.length && cb[rb[q]][X] <= ca[t][X + 3]; q++) { const u = rb[q]; if (!toca(ca[t], cb[u])) continue; const x = t * 9, y = u * 9; if ([0, 3, 6].some((e) => cruza(a.T, x + e, x + (e + 3) % 9, b.T, y) || cruza(b.T, y + e, y + (e + 3) % 9, a.T, x))) { n++; for (let e = 0; e < 3; e++) { z[e] = Math.min(z[e], Math.max(ca[t][e], cb[u][e])); z[e + 3] = Math.max(z[e + 3], Math.min(ca[t][e + 3], cb[u][e + 3])); } } } }
    if (!n) { if (b.mia) adentro(k, a, b, paso); continue; } const ok = PASA.find(([x, y]) => /** @type {RegExp} */ (x).test(a.n) && /** @type {RegExp} */ (y).test(b.n)), R = ok ? permitidas : fallas, q = R.get(a.n + " × " + b.n); if (!q) R.set(a.n + " × " + b.n, { n, paso, z: z.map((x) => x.toFixed(1)).join(" "), v: 1, razon: ok?.[2] }); else { q.v++; if (n > q.n) Object.assign(q, { n, paso, z: z.map((x) => x.toFixed(1)).join(" ") }); } }
}
// ---- el recorrido, con la misma cuenta que demo.js
const E = { micro: 0, platina: 0, diafragma: 0.5, rev: 0, luz: false, intensidad: 0.3, resorte40: 0, resorte100: 0, condensador: 0 }, inicial = { ...E }, Y = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion();
const tramo = process.argv[3]; let va = "reposo", pasos = 0; function prueba(/** @type {any} */ cambio, /** @type {string} */ nombre) {
  if (tramo && va !== "reposo" && va !== tramo) return;
  Object.assign(E, inicial, cambio); const de = (/** @type {string} */ n) => /** @type {any[]} */ (reposo.get(parte(n)));
  parte("micro_platina").position.y = 0.12 + E.platina + E.micro; parte("micro_tornillo_macro").rotation.x = E.platina / 0.01 * 2 * Math.PI; parte("micro_tornillo_micro").rotation.x = E.micro / 0.0002 * 2 * Math.PI; parte("micro_pinon").rotation.x = (E.platina + E.micro) / 0.01 * 2 * Math.PI;
  parte("micro_revolver").quaternion.copy(de("micro_revolver")[1]).multiply(q.setFromAxisAngle(Y, -E.rev * Math.PI / 2)); parte("micro_diafragma_palanca").rotation.y = (E.diafragma - 0.5) * 1.1; parte("micro_perilla_luz").rotation.x = -E.intensidad * Math.PI * 1.6; parte("micro_interruptor").rotation.y = E.luz ? -0.28 : 0;
  parte("micro_condensador").position.y = de("micro_condensador")[0].y + E.condensador;
  for (const [n, mm] of /** @type {[string, number][]} */ ([["40x", E.resorte40], ["100x", E.resorte100]])) { const o = parte(`micro_objetivo_${n}_punta`), r = N[`dentro_resorte_${n}`]; o.position.copy(reposo.get(o)[0]).add(v.set(0, mm / 1000, 0).applyQuaternion(r.quaternion)); }
  mover(N, E); revisa(nombre); pasos++;
}
// el medidor se prueba a sí mismo: con una lente corrida 0.3 mm tiene que verla chocar con su aro
{ const o = N.dentro_condensador_lente_1; o.position.z -= 0.0003; prueba({}, "ensayo"); if (![...fallas.keys()].some((k) => /condensador_lente_1/.test(k) && /condensador_aro_1/.test(k))) { console.log("MAL: el medidor no ve un choque puesto a propósito"); process.exit(1); } o.position.z += 0.0003; fallas.clear(); permitidas.clear(); pasos = 0; }
prueba({}, "reposo"); va = "chico";
for (let i = 0; i <= 120; i++) prueba({ micro: i / 120 * 0.0002 }, `tornillo chico ${(i * 3)}°`);
for (let i = 0; i <= 50; i += 2) prueba({ micro: i * 0.0002 / 50 * 7.3 }, `tornillo chico, vuelta ${(i / 50 * 7.3).toFixed(1)}`);
va = "platina"; for (let i = 0; i <= 24; i++) prueba({ platina: 0.004 - i * 0.001 }, `platina ${4 - i} mm`);
for (let i = 0; i <= 15; i += 3) prueba({ condensador: -i / 1000 }, `condensador −${i} mm`);
va = "iris"; for (let i = 0; i <= 40; i++) prueba({ diafragma: i / 40 }, `diafragma ${(i / 40).toFixed(2)}`);
va = "revolver"; for (let i = 0; i <= 180; i++) prueba({ rev: i / 45 }, `revólver ${i * 2}°`);
va = "resto"; for (let i = 0; i <= 8; i++) prueba({ resorte40: i / 4, resorte100: i / 4 }, `punta ${i / 4} mm`);
for (let i = 0; i <= 12; i++) prueba({ intensidad: i / 12, luz: i > 0 }, `perilla de la luz ${(i / 12).toFixed(2)}`);
console.log(`${pasos} posiciones, ${P.filter((p) => p.mia).length} piezas contra ellas mismas y ${P.filter((p) => !p.mia).length} del microscopio`);
for (const [k, q] of permitidas) console.log(`  a propósito: ${k} (${q.razon})`);
for (const [k, q] of fallas) console.log(`  ATRAVIESA ${k}: ${q.n < 0 ? "una adentro de la otra" : q.n + " cruces"}, en ${q.v} posiciones; peor en «${q.paso}» [${q.z}]`);
console.log(fallas.size ? `MAL: ${fallas.size} pares` : "ok: nada atraviesa nada"); if (fallas.size) process.exit(1);
