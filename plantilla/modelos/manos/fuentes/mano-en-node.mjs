// La mano de los personajes y las piezas, en node y sin Chrome: para buscar posturas (buscar-posturas.mjs) y medir cuánto se mete la piel (medir-posturas.mjs).
// Todo en metros. La malla es una mano izquierda; la derecha es la misma en espejo (kit/manos.js).
import { registerHooks } from "node:module";
import { readFileSync } from "node:fs";
export const PLANTILLA = new URL("../../../", import.meta.url), VENDOR = new URL("interactivos/microscopio-demo/vendor/", PLANTILLA);
registerHooks({ resolve: (s, c, sigue) => (s === "three" ? { url: new URL("three.module.min.js", VENDOR).href, shortCircuit: true } : s.startsWith("three/addons/") ? { url: new URL(s.slice(6), VENDOR).href, shortCircuit: true } : sigue(s, c)) });
globalThis.self ??= /** @type {any} */ (globalThis);
export const THREE = await import("three");
const { GLTFLoader } = await import("three/addons/loaders/GLTFLoader.js"), { MeshoptDecoder } = await import("three/addons/libs/meshopt_decoder.module.js");
export const DEDOS = ["indice", "medio", "anular", "menique", "pulgar"];

export async function cargar(/** @type {string | Buffer} */ ruta) {      // una ruta desde plantilla/, o el .glb ya leído
  const b = typeof ruta === "string" ? readFileSync(new URL(ruta, PLANTILLA)) : ruta, g = await new Promise((ok, mal) => new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), "", ok, mal));
  g.scene.updateMatrixWorld(true); return g.scene;
}

/** Los triángulos de unos nodos, en el mundo: [ax, ay, az, bx, …]. espejo: refleja en x (para medir una derecha como izquierda) */
export function triangulos(/** @type {any[]} */ nodos, espejo = false, salvo = /** @type {string[]} */ ([])) {
  const l = /** @type {number[]} */ ([]), v = new THREE.Vector3();
  for (const n of nodos) n.traverse((/** @type {any} */ m) => {
    if (!m.isMesh) return; for (let q = m; q; q = q.parent) if (salvo.includes(q.name)) return;
    const p = m.geometry.attributes.position, i = m.geometry.index;
    for (let t = 0; t < i.count; t += 3) for (const k of espejo ? [0, 2, 1] : [0, 1, 2]) { v.fromBufferAttribute(p, i.getX(t + k)).applyMatrix4(m.matrixWorld); l.push(espejo ? -v.x : v.x, v.y, v.z); }
  });
  return new Float64Array(l);
}
/** ¿El punto está dentro? Cruces con signo hacia x, y, z; ganan dos de tres (una pieza abierta de un lado no engaña) */
export function dentro(/** @type {Float64Array} */ T, /** @type {number[]} */ p) {
  let votos = 0;
  for (let e = 0; e < 3; e++) {
    const u = (e + 1) % 3, w = (e + 2) % 3, pu = p[u] + 1.3e-7, pw = p[w] + 2.1e-7; let n = 0;
    for (let t = 0; t < T.length; t += 9) {
      const au = T[t + u] - pu, bu = T[t + 3 + u] - pu, cu = T[t + 6 + u] - pu; if ((au > 0 && bu > 0 && cu > 0) || (au < 0 && bu < 0 && cu < 0)) continue;
      const aw = T[t + w] - pw, bw = T[t + 3 + w] - pw, cw = T[t + 6 + w] - pw; if ((aw > 0 && bw > 0 && cw > 0) || (aw < 0 && bw < 0 && cw < 0)) continue;
      const k1 = bu * cw - bw * cu, k2 = cu * aw - cw * au, k3 = au * bw - aw * bu; if (!((k1 > 0 && k2 > 0 && k3 > 0) || (k1 < 0 && k2 < 0 && k3 < 0))) continue;
      const s = k1 + k2 + k3; if ((k1 * T[t + e] + k2 * T[t + 3 + e] + k3 * T[t + 6 + e]) / s > p[e]) n += Math.sign(s);
    }
    if (n) votos++;
  }
  return votos > 1 && vueltas(T, p) > 0.5;
}
/** Cuántas veces lo envuelve la malla (ángulo sólido): confirma los cruces, porque a la malla ligera le quedan rendijas */
function vueltas(/** @type {Float64Array} */ T, /** @type {number[]} */ p) {
  let w = 0; for (let t = 0; t < T.length; t += 9) { const ax = T[t] - p[0], ay = T[t + 1] - p[1], az = T[t + 2] - p[2], bx = T[t + 3] - p[0], by = T[t + 4] - p[1], bz = T[t + 5] - p[2], cx = T[t + 6] - p[0], cy = T[t + 7] - p[1], cz = T[t + 8] - p[2], a = Math.hypot(ax, ay, az), b = Math.hypot(bx, by, bz), c = Math.hypot(cx, cy, cz); w += Math.atan2(ax * (by * cz - bz * cy) + ay * (bz * cx - bx * cz) + az * (bx * cy - by * cx), a * b * c + (ax * bx + ay * by + az * bz) * c + (bx * cx + by * cy + bz * cz) * a + (cx * ax + cy * ay + cz * az) * b); }
  return Math.abs(w) / (2 * Math.PI);
}
const tri = new THREE.Triangle(), c1 = new THREE.Vector3(), p1 = new THREE.Vector3();
export function distancia(/** @type {Float64Array} */ T, /** @type {number[]} */ p, tope = 0.03) {
  let d = tope; p1.fromArray(p);
  for (let t = 0; t < T.length; t += 9) {
    let lejos = false; for (let e = 0; e < 3 && !lejos; e++) lejos = Math.min(T[t + e], T[t + 3 + e], T[t + 6 + e]) - p[e] > d || p[e] - Math.max(T[t + e], T[t + 3 + e], T[t + 6 + e]) > d; if (lejos) continue;
    tri.a.set(T[t], T[t + 1], T[t + 2]); tri.b.set(T[t + 3], T[t + 4], T[t + 5]); tri.c.set(T[t + 6], T[t + 7], T[t + 8]); d = Math.min(d, tri.closestPointToPoint(p1, c1).distanceTo(p1));
  }
  return d;
}

/** Distancia con signo en una rejilla (rápida, para buscar): negativa adentro. caja en metros */
export function rejilla(/** @type {Float64Array} */ T, /** @type {number[]} */ a, /** @type {number[]} */ b, h = 0.0015) {
  const N = a.map((v, i) => Math.ceil((b[i] - v) / h) + 1), [nx, ny, nz] = N, D = new Float32Array(nx * ny * nz).fill(1), V = new Uint8Array(D.length), en = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ z) => x + nx * (y + ny * z), R = 3;
  for (let e = 0; e < 3; e++) {      // dentro o fuera, por columnas
    const u = (e + 1) % 3, w = (e + 2) % 3, cruces = Array.from({ length: N[u] * N[w] }, () => /** @type {number[][]} */ ([]));
    for (let t = 0; t < T.length; t += 9) {
      const U = [T[t + u], T[t + 3 + u], T[t + 6 + u]], W = [T[t + w], T[t + 3 + w], T[t + 6 + w]];
      for (let i = Math.max(0, Math.ceil((Math.min(...U) - a[u]) / h - 1e-3)); i < N[u] && a[u] + i * h <= Math.max(...U) + h; i++) for (let j = Math.max(0, Math.ceil((Math.min(...W) - a[w]) / h - 1e-3)); j < N[w] && a[w] + j * h <= Math.max(...W) + h; j++) {
        const pu = a[u] + i * h + 1.3e-7, pw = a[w] + j * h + 2.1e-7, k = [0, 1, 2].map((q) => { const m = (q + 1) % 3, n = (q + 2) % 3; return (U[m] - pu) * (W[n] - pw) - (W[m] - pw) * (U[n] - pu); }); if (!(k.every((v) => v > 0) || k.every((v) => v < 0))) continue;
        const s = k[0] + k[1] + k[2]; cruces[i + N[u] * j].push([(k[0] * T[t + e] + k[1] * T[t + 3 + e] + k[2] * T[t + 6 + e]) / s, Math.sign(s)]);
      }
    }
    for (let j = 0; j < N[w]; j++) for (let i = 0; i < N[u]; i++) { const L = cruces[i + N[u] * j]; if (!L.length) continue; for (let k = 0; k < N[e]; k++) { const x = a[e] + k * h; let n = 0; for (const [v, s] of L) if (v > x) n += s; if (n) { const q = [0, 0, 0]; q[e] = k; q[u] = i; q[w] = j; V[en(q[0], q[1], q[2])]++; } } }
  }
  for (let t = 0; t < T.length; t += 9) {      // cerca de la superficie, exacta
    tri.a.set(T[t], T[t + 1], T[t + 2]); tri.b.set(T[t + 3], T[t + 4], T[t + 5]); tri.c.set(T[t + 6], T[t + 7], T[t + 8]);
    const r = [0, 1, 2].map((e) => [Math.max(0, Math.floor((Math.min(T[t + e], T[t + 3 + e], T[t + 6 + e]) - a[e]) / h) - R), Math.min(N[e] - 1, Math.ceil((Math.max(T[t + e], T[t + 3 + e], T[t + 6 + e]) - a[e]) / h) + R)]);
    for (let z = r[2][0]; z <= r[2][1]; z++) for (let y = r[1][0]; y <= r[1][1]; y++) for (let x = r[0][0]; x <= r[0][1]; x++) { p1.set(a[0] + x * h, a[1] + y * h, a[2] + z * h); const d = tri.closestPointToPoint(p1, c1).distanceTo(p1), q = en(x, y, z); if (d < D[q]) D[q] = d; }
  }
  const paso = (/** @type {number} */ s) => { for (let z = s > 0 ? 0 : nz - 1; z >= 0 && z < nz; z += s) for (let y = s > 0 ? 0 : ny - 1; y >= 0 && y < ny; y += s) for (let x = s > 0 ? 0 : nx - 1; x >= 0 && x < nx; x += s) { const q = en(x, y, z); if (x - s >= 0 && x - s < nx) D[q] = Math.min(D[q], D[q - s] + h); if (y - s >= 0 && y - s < ny) D[q] = Math.min(D[q], D[q - s * nx] + h); if (z - s >= 0 && z - s < nz) D[q] = Math.min(D[q], D[q - s * nx * ny] + h); } };
  paso(1); paso(-1); for (let q = 0; q < D.length; q++) if (V[q] > 1) D[q] = -D[q];
  const X = nx, Y = nx * ny, k = 1 / h, [ax, ay, az] = a;      // sin arreglos: se llama millones de veces
  return (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ z) => {
    x = (x - ax) * k; y = (y - ay) * k; z = (z - az) * k; const i = Math.floor(x), j = Math.floor(y), l = Math.floor(z); if (i < 0 || j < 0 || l < 0 || i >= nx - 1 || j >= ny - 1 || l >= nz - 1) return 0.05;
    const u = x - i, v = y - j, w = z - l, q = i + X * j + Y * l, r = q + Y, p0 = D[q] + (D[q + 1] - D[q]) * u, p1 = D[q + X] + (D[q + X + 1] - D[q + X]) * u, p2 = D[r] + (D[r + 1] - D[r]) * u, p3 = D[r + X] + (D[r + X + 1] - D[r + X]) * u, m0 = p0 + (p1 - p0) * v; return m0 + (p2 + (p3 - p2) * v - m0) * w;
  };
}

/** La mano lista para posar. posar(giros): puntos de la piel [x, y, z, …] en el sistema de la mano; giros: hueso → cuaternión [x, y, z, w] */
export async function mano(/** @type {string} */ nivel, { piezas = ["mano", "unas"], densa = false } = {}) {
  const e = await cargar(`interactivos/manos/personaje${nivel === "ligera" ? "-ligera" : ""}.glb`), huesos = /** @type {any} */ ({}); let P = /** @type {number[]} */ ([]), J = /** @type {number[]} */ ([]), W = /** @type {number[]} */ ([]), I = /** @type {number[]} */ ([]), nombres = /** @type {string[]} */ ([]), extras = /** @type {any} */ ({});
  e.traverse((/** @type {any} */ m) => {
    if (m.userData.poses) extras = m.userData; if (!m.isSkinnedMesh) return; const n = m.material.name || m.name; nombres = m.skeleton.bones.map((/** @type {any} */ b) => b.name); for (const b of m.skeleton.bones) huesos[b.name] = { en: b.position.toArray(), padre: b.parent?.isBone ? b.parent.name : null };
    if (!piezas.includes(n)) return; const g = m.geometry, b0 = P.length / 3, a = g.attributes, v = new THREE.Vector3(); for (const i of g.index.array) I.push(b0 + i);
    for (let k = 0; k < a.position.count; k++) { v.fromBufferAttribute(a.position, k).applyMatrix4(m.bindMatrix); P.push(v.x, v.y, v.z); for (let q = 0; q < 4; q++) { J.push(a.skinIndex.getComponent(k, q)); W.push(a.skinWeight.getComponent(k, q)); } }
  });
  if (densa) { const nP = P, vistos = new Map(), J0 = J, W0 = W; const mete = (/** @type {number[]} */ l) => { const k = [...l].sort((x, y) => x - y).join(); if (vistos.has(k)) return; vistos.set(k, l); }; for (let t = 0; t < I.length; t += 3) { const [a, b, c] = I.slice(t, t + 3); mete([a, b]); mete([b, c]); mete([c, a]); mete([a, b, c]); } return { ...hacer(nP, J0, W0), medios: [...vistos.values()], extras, indices: I, huesos }; }
  return { ...hacer(P, J, W), medios: /** @type {number[][]} */ ([]), extras, indices: I, huesos };
  function hacer(/** @type {number[]} */ P, /** @type {number[]} */ J, /** @type {number[]} */ W) {
    const orden = nombres.slice().sort((a, b) => prof(a) - prof(b)), rep = /** @type {any} */ ({}); function prof(/** @type {string} */ n) { let d = 0; for (let q = huesos[n]; q.padre; q = huesos[q.padre]) d++; return d; }
    for (const n of orden) { const h = huesos[n]; rep[n] = h.padre ? h.en.map((/** @type {number} */ v, /** @type {number} */ i) => v + rep[h.padre][i]) : h.en; }
    const M = new Float64Array(nombres.length * 12), S = new Float64Array(P.length);
    return { reposo: rep, dominante: (/** @type {number} */ k) => { let m = 0; for (let i = 1; i < 4; i++) if (W[k * 4 + i] > W[k * 4 + m]) m = i; return nombres[J[k * 4 + m]]; }, deDedo: (/** @type {string} */ d) => { const h = nombres.indexOf(d + "3"), l = new Set(); for (let k = 0; k < J.length; k += 4) for (let i = 0; i < 4; i++) if (J[k + i] === h && W[k + i] > 0.5) l.add(k / 4); return l; }, posar(/** @type {Record<string, number[]>} */ giros) {
      const Q = /** @type {any} */ ({}), O = /** @type {any} */ ({});
      for (const n of orden) {
        const h = huesos[n]; Q[n] = giros[n] || (h.padre ? Q[h.padre] : [0, 0, 0, 1]); O[n] = h.padre ? gira(Q[h.padre], h.en).map((v, i) => v + O[h.padre][i]) : h.en;
        const [x, y, z, w] = Q[n], r = rep[n], m = [1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w), 2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w), 2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)], b = nombres.indexOf(n) * 12;
        for (let f = 0; f < 3; f++) { M[b + f * 4] = m[f * 3]; M[b + f * 4 + 1] = m[f * 3 + 1]; M[b + f * 4 + 2] = m[f * 3 + 2]; M[b + f * 4 + 3] = O[n][f] - m[f * 3] * r[0] - m[f * 3 + 1] * r[1] - m[f * 3 + 2] * r[2]; }
      }
      for (let k = 0, q = 0; k < P.length; k += 3, q += 4) { let X = 0, Y = 0, Z = 0; for (let i = 0; i < 4; i++) { const w = W[q + i]; if (!w) continue; const b = J[q + i] * 12, x = P[k], y = P[k + 1], z = P[k + 2]; X += w * (M[b] * x + M[b + 1] * y + M[b + 2] * z + M[b + 3]); Y += w * (M[b + 4] * x + M[b + 5] * y + M[b + 6] * z + M[b + 7]); Z += w * (M[b + 8] * x + M[b + 9] * y + M[b + 10] * z + M[b + 11]); } S[k] = X; S[k + 1] = Y; S[k + 2] = Z; }
      return S;
    }, origenes: rep };
  }
}
export const gira = (/** @type {number[]} */ [x, y, z, w], /** @type {number[]} */ v) => { const t = [2 * (y * v[2] - z * v[1]), 2 * (z * v[0] - x * v[2]), 2 * (x * v[1] - y * v[0])]; return [v[0] + w * t[0] + y * t[2] - z * t[1], v[1] + w * t[1] + z * t[0] - x * t[2], v[2] + w * t[2] + x * t[1] - y * t[0]]; };
