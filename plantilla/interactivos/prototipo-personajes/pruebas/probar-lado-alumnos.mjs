// Las manos de los alumnos por fuera no salen de crearManos: ¿cada una es del lado de su brazo? Sin Chrome: node <este archivo>
// En una mano, (meñique→índice) × (muñeca→dedos) sale por la palma si es derecha y por el dorso si es izquierda; la palma está del lado hacia donde se sale el pulgar.
import { readFileSync } from "node:fs"; import assert from "node:assert";
const b = readFileSync(new URL("../alumnos.glb", import.meta.url)), J = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12))), P = {};
const gira = ([x, y, z, w], [i, j, k]) => { const t = [2 * (y * k - z * j), 2 * (z * i - x * k), 2 * (x * j - y * i)]; return [i + w * t[0] + y * t[2] - z * t[1], j + w * t[1] + z * t[0] - x * t[2], k + w * t[2] + x * t[1] - y * t[0]]; };
const por = (a, c) => [a[3] * c[0] + a[0] * c[3] + a[1] * c[2] - a[2] * c[1], a[3] * c[1] - a[0] * c[2] + a[1] * c[3] + a[2] * c[0], a[3] * c[2] + a[0] * c[1] - a[1] * c[0] + a[2] * c[3], a[3] * c[3] - a[0] * c[0] - a[1] * c[1] - a[2] * c[2]];
const anda = (i, p, q) => { const o = J.nodes[i], t = gira(q, o.translation || [0, 0, 0]), n = p.map((v, k) => v + t[k]); P[o.name] = n; for (const h of o.children || []) anda(h, n, por(q, o.rotation || [0, 0, 0, 1])); };
for (const i of J.scenes[0].nodes) anda(i, [0, 0, 0], [0, 0, 0, 1]);
const resta = (a, c) => a.map((v, k) => v - c[k]), cruz = (a, c) => [a[1] * c[2] - a[2] * c[1], a[2] * c[0] - a[0] * c[2], a[0] * c[1] - a[1] * c[0]], punto = (a, c) => a[0] * c[0] + a[1] * c[1] + a[2] * c[2];
const cual = (Q, l) => punto(cruz(resta(Q["ind1_" + l], Q["men1_" + l]), resta(Q["med1_" + l], Q["mano_" + l])), resta(Q["pul2_" + l], Q["mano_" + l])) > 0 ? "derecha" : "izquierda";
const espejo = Object.fromEntries(Object.entries(P).map(([n, [x, y, z]]) => [n, [-x, y, z]]));
assert(P.mano_i[0] > 0 && P.mano_d[0] < 0, "los brazos cambiaron de lado: el alumno mira a +Z y su izquierda está en +X");
assert.equal(cual(P, "i"), "izquierda"); assert.equal(cual(P, "d"), "derecha"); assert.equal(cual(espejo, "i"), "derecha");      // el espejo confirma que la cuenta sí distingue
console.log("Todo bien: la derecha del alumno es derecha y la izquierda, izquierda");
