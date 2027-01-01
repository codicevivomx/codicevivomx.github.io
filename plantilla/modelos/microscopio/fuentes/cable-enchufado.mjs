// El cable del microscopio, enchufado: la misma clavija, metida en un contacto que está en la mesa (Gato eligió la b el 28 dic). El microscopio no cambia.
//   node cable-enchufado.mjs [carpeta]       → microscopio-{ligera,alta,deluxe}.glb (sin carpeta, en modelos/microscopio) y cuánto pesa cada uno. Parte de los de la práctica, que todavía traen la clavija suelta.
//   Sale con 1 si algo pasa del tope de niveles.json o si lo que no es cable se movió.
// Las fotos: foto-cable.mjs. Medidas en mm: x, y hacia arriba, z hacia el alumno; la mesa está en y = −3.5 y acaba en z = −330 (microscopio-demo/mesa.js).
// CON FUENTE: la placa, 116 × 76 (ficha de un contacto Truper, leída solo en el buscador). La clavija es la del modelo (patas a 12.7).
// ESTIMADO, «verificar»: el fondo de la caja (40), el tamaño y la separación de las dos caras (34 × 29, a 39), las ranuras, el hoyo de la tierra, el gris de la caja y el camino del cable.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { cargar, THREE } from "../../manos/fuentes/mano-en-node.mjs";
import { compactar } from "../../kit-instrumentos/fuentes/compactar-glb.mjs";
import { abre, cierra, ponerMalla } from "../../kit-instrumentos/fuentes/cambiar-malla.mjs";

const DEMO = new URL("../../../interactivos/microscopio-demo/", import.meta.url), MESA = -3.5, ORILLA = -330, R = 2;
const CAJA = { x: -60, ancho: 116, alto: 76, frente: -285, fondo: 40 }, CARA = 2, SEPARA = 19.5, TOMA = [CAJA.x + SEPARA, MESA + CAJA.alto / 2, CAJA.frente + CARA];      // TOMA: donde entra la clavija
const GRIS = { name: "contacto_gris", pbrMetallicRoughness: { baseColorFactor: [0.584, 0.604, 0.644, 1], metallicFactor: 0 }, extras: { cv_tipo: "toon", cv_hex: "C9CCD2", cv_gris: 0, cv_grano: 0.25, cv_temblor: 0.015 } };      // claro y mate, cerca del color de la pared: que no jale la vista
const TOPES = JSON.parse(readFileSync(new URL("niveles.json", DEMO), "utf8")).topes;
const FIN = new THREE.Vector3(-10, -1.4, -340.2), VA = new THREE.Vector3(0.243, 0, -0.970).normalize();      // la clavija del modelo: donde acaba el cable y hacia dónde mira (armar-deluxe.py)
const nueva = () => ({ p: /** @type {number[]} */ ([]), n: /** @type {number[]} */ ([]), i: /** @type {number[]} */ ([]) });
/** cara plana convexa, en mm; `N` dice hacia dónde mira */
function cara(M, v, N) { const b = M.p.length / 3, a = new THREE.Vector3(...v[1]).sub(new THREE.Vector3(...v[0])), c = new THREE.Vector3(...v[2]).sub(new THREE.Vector3(...v[0])), al = a.cross(c).dot(new THREE.Vector3(...N)) < 0; for (const q of v) { M.p.push(...q.map((x) => x / 1000)); M.n.push(...N); } for (let k = 1; k + 1 < v.length; k++) M.i.push(b, ...(al ? [b + k + 1, b + k] : [b + k, b + k + 1])); }
/** rectángulo de esquinas redondas en x, y */
const placa = (x, y, w, h, r, n = 4) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].flatMap(([a, b], q) => Array.from({ length: n + 1 }, (_, k) => { const t = (q + k / n) * Math.PI / 2; return [x + a * (w / 2 - r) + r * Math.cos(t), y + b * (h / 2 - r) + r * Math.sin(t)]; }));
const chico = (P, x, y, m, w, h) => P.map(([a, b]) => [x + (a - x) * (1 - 2 * m / w), y + (b - y) * (1 - 2 * m / h)]);
/** la placa con grueso: de z0 a z1 (al frente), con la orilla matada */
function bloque(M, x, y, w, h, r, z0, z1, mata) {
  const P = placa(x, y, w, h, r), Q = chico(P, x, y, mata, w, h);
  P.forEach((a, k) => { const b = P[(k + 1) % P.length], c = Q[k], d = Q[(k + 1) % P.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 1e-6) return; const N = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; cara(M, [[...a, z0], [...b, z0], [...b, z1 - mata], [...a, z1 - mata]], [...N, 0]); cara(M, [[...a, z1 - mata], [...b, z1 - mata], [...d, z1], [...c, z1]], [N[0] * 0.707, N[1] * 0.707, 0.707]); });
  cara(M, Q.map((q) => [...q, z1]), [0, 0, 1]); if (z1 - z0 > 10) cara(M, P.map((q) => [...q, z0]), [0, 0, -1]);
}
/** el cable: un tubo por una curva, en mm */
function tubo(M, curva, partes, lados) {
  const b = M.p.length / 3, F = curva.computeFrenetFrames(partes, false), o = new THREE.Vector3();
  for (let k = 0; k <= partes; k++) { const c = curva.getPointAt(k / partes); for (let l = 0; l < lados; l++) { const t = l / lados * 2 * Math.PI; o.copy(F.normals[k]).multiplyScalar(Math.cos(t)).addScaledVector(F.binormals[k], Math.sin(t)); M.p.push(...c.clone().addScaledVector(o, R).divideScalar(1000).toArray()); M.n.push(...o.toArray()); } }
  for (let k = 0; k < partes; k++) for (let l = 0; l < lados; l++) { const a = b + k * lados + l, c = b + k * lados + (l + 1) % lados; M.i.push(a, c, a + lados, c, c + lados, a + lados); }
}
/** los triángulos de un nodo con cierto material, en el mundo (m) */
function saca(raiz, nodo, material, si = (/** @type {number[]} */ _) => true, mueve = (/** @type {any} */ p, /** @type {any} */ _n) => p) {
  const M = nueva(), v = new THREE.Vector3(), n = new THREE.Vector3();
  raiz.getObjectByName(nodo).traverse((m) => { if (!m.isMesh || m.material.name !== material) return; const g = m.geometry, N = new THREE.Matrix3().getNormalMatrix(m.matrixWorld), ya = new Map();
    for (let t = 0; t < g.index.count; t += 3) { const I = [0, 1, 2].map((k) => g.index.getX(t + k)), c = [0, 0, 0]; for (const i of I) { v.fromBufferAttribute(g.attributes.position, i).applyMatrix4(m.matrixWorld); c[0] += v.x / 3; c[1] += v.y / 3; c[2] += v.z / 3; } if (!si(c)) continue;
      for (const i of I) { if (!ya.has(i)) { ya.set(i, M.p.length / 3); v.fromBufferAttribute(g.attributes.position, i).applyMatrix4(m.matrixWorld); n.fromBufferAttribute(g.attributes.normal, i).applyMatrix3(N).normalize(); mueve(v, n); M.p.push(...v.toArray()); M.n.push(...n.toArray()); } M.i.push(ya.get(i)); } } });
  return M;
}
const esCable = (c, z = -0.13) => c[1] < 0.02 && c[2] < -0.108 && (c[2] < -0.13 || Math.abs(c[0] - 0.034) < 0.007) && c[2] < z;
/** el centro del cable donde cruza el plano z (mm) */
function centro(M, z) { const s = [0, 0]; let n = 0; for (let t = 0; t < M.i.length; t += 3) for (let k = 0; k < 3; k++) { const a = M.i[t + k] * 3, b = M.i[t + (k + 1) % 3] * 3, za = M.p[a + 2] * 1000 - z, zb = M.p[b + 2] * 1000 - z; if (za * zb >= 0) continue; const f = za / (za - zb), l = 1; s[0] += (M.p[a] + (M.p[b] - M.p[a]) * f) * 1000 * l; s[1] += (M.p[a + 1] + (M.p[b + 1] - M.p[a + 1]) * f) * 1000 * l; n += l; } return new THREE.Vector3(s[0] / n, s[1] / n, z); }

/** las mallas nuevas, por material */
async function mallas(nivel) {
  const g = await cargar(`interactivos/microscopio-demo/microscopio-${nivel}.glb`), fino = nivel !== "ligera";
  const M = saca(g, "Mesh_0", "hule_toon", (c) => !esCable(c, -0.137)), todo = saca(await cargar("interactivos/microscopio-demo/microscopio-alta.glb"), "Mesh_0", "hule_toon", (c) => esCable(c));
  // la clavija de hoy, sin sus patas (ya están adentro), girada para entrar en la placa acostada
  const gira = new THREE.Quaternion().setFromUnitVectors(VA, new THREE.Vector3(0, 0, -1)).premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, -1), Math.PI / 2)), fin = new THREE.Vector3(TOMA[0], TOMA[1], TOMA[2] + 33);
  const eje = FIN.clone().setY(0.25);      // el cuerpo de la clavija va de −3.5 a 7.5 y su alivio al centro del cable: entra derecho si se toma del centro de los dos
  const C = saca(g, "clavija", "hule_toon", undefined, (p, n) => { p.multiplyScalar(1000).sub(eje).applyQuaternion(gira).add(fin).divideScalar(1000); n.applyQuaternion(gira); }), b = M.p.length / 3; M.p.push(...C.p); M.n.push(...C.n); M.i.push(...C.i.map((x) => x + b));
  const llega = new THREE.Vector3(FIN.x, FIN.y, FIN.z).sub(eje).applyQuaternion(gira).add(fin), y = MESA + R;
  const curva = new THREE.CatmullRomCurve3([centro(todo, -133), centro(todo, -138), new THREE.Vector3(18, y, -153), new THREE.Vector3(-6, y, -168), new THREE.Vector3(-26, y + 0.4, -184), new THREE.Vector3(-37, y + 10, -205), new THREE.Vector3(llega.x, llega.y - 4, -230), llega.clone().add(new THREE.Vector3(0, 0, 8)), llega], false, "centripetal");
  tubo(M, curva, fino ? 44 : 22, fino ? 8 : 5);
  const caja = nueva(), caras = nueva(), negro = nueva(), yC = TOMA[1];
  bloque(caja, CAJA.x, yC, CAJA.ancho, CAJA.alto, 6, CAJA.frente - CAJA.fondo, CAJA.frente, 2);
  for (const s of [-1, 1]) {
    const x = CAJA.x + s * SEPARA, z = TOMA[2] + 0.15; bloque(caras, x, yC, 34, 29, 9, CAJA.frente, TOMA[2], 0.8);
    if (s < 0) for (const [q, h] of [[1, 8], [-1, 6.5]]) cara(negro, [[x - h / 2 - 1, yC + q * 6.35 - 1, z], [x + h / 2 - 1, yC + q * 6.35 - 1, z], [x + h / 2 - 1, yC + q * 6.35 + 1, z], [x - h / 2 - 1, yC + q * 6.35 + 1, z]], [0, 0, 1]);
    cara(negro, Array.from({ length: fino ? 12 : 8 }, (_, k, n = fino ? 12 : 8) => [x + s * 11.5 + 2.4 * Math.cos(k / n * 2 * Math.PI), yC + 2.4 * Math.sin(k / n * 2 * Math.PI), z]), [0, 0, 1]);      // la tierra
  }
  return { hule_toon: M, contacto_gris: caja, crema_toon: caras, grabado_negro: negro };
}
/** cada triángulo de lo que no es cable, por material y en el mundo, para comparar antes y después */
function quietos(raiz) {
  const L = /** @type {Record<string, number[][]>} */ ({}), v = new THREE.Vector3();
  raiz.traverse((m) => { if (!m.isMesh || m.parent?.name === "clavija" || m.name === "clavija") return; const g = m.geometry, l = (L[m.material.name] ||= []);
    for (let t = 0; t < g.index.count; t += 3) { const q = [0, 1, 2].flatMap((k) => v.fromBufferAttribute(g.attributes.position, g.index.getX(t + k)).applyMatrix4(m.matrixWorld).toArray()), c = [0, 1, 2].map((e) => (q[e] + q[e + 3] + q[e + 6]) / 3); if (!(c[2] < -0.2) && !(m.material.name === "hule_toon" && esCable(c, -0.13))) l.push(q); } });
  return L;
}
/** lo que se separan dos triángulos, aunque empiecen en otra punta */
const lejos = (/** @type {number[]} */ a, /** @type {number[]} */ b) => Math.min(...[0, 3, 6].map((g) => a.reduce((d, n, e) => Math.max(d, Math.abs(n - b[(e + g) % 9])), 0)));
async function arma(nivel, carpeta) {
  const de = readFileSync(fileURLToPath(new URL(`microscopio-${nivel}.glb`, DEMO))), a = join(carpeta, `microscopio-${nivel}.glb`), { j, bin } = abre(de), suelto = j.nodes.findIndex((x) => x.name === "clavija"); if (suelto < 0) throw new Error(`el microscopio ${nivel} de la práctica ya no trae la clavija suelta: ya está enchufado`);
  const L = await mallas(nivel), base = j.nodes.find((x) => x.name === "micro_base"), M0 = j.meshes[j.nodes[j.nodes.find((x) => x.name === "Mesh_0").children[0]].mesh], hule = j.materials.findIndex((m) => m.name === "hule_toon"); j.materials.push(GRIS);
  const molde = M0.primitives.find((p) => p.material === hule); M0.primitives = M0.primitives.filter((p) => p !== molde); base.children = base.children.filter((k) => k !== suelto);
  for (const m of Object.keys(L)) { j.meshes.push({ primitives: [{ ...molde, attributes: { ...molde.attributes }, material: j.materials.findIndex((x) => x.name === m) }] }); j.nodes.push({ name: `cable_${m}`, mesh: j.meshes.length - 1 }); base.children.push(j.nodes.length - 1); }
  const hijo = j.nodes[suelto].children[0], q = j.nodes[hijo].mesh; j.nodes[suelto].children = undefined; delete j.nodes[hijo].mesh; j.meshes[q] = { primitives: [] };
  mkdirSync(carpeta, { recursive: true }); writeFileSync(a, cierra(j, bin)); for (const [m, k] of Object.entries(L)) await ponerMalla(a, `cable_${m}`, k);
  const sale = await compactar(readFileSync(a)); writeFileSync(a, sale);
  const [x, y] = await Promise.all([cargar(de), cargar(sale)]), A = quietos(x), B = quietos(y); let mueve = 0, cambia = "";
  for (const m of new Set([...Object.keys(A), ...Object.keys(B)])) { const p = A[m] || [], s = B[m] || []; if (p.length !== s.length) cambia += ` ${m} ${p.length} → ${s.length}`; else p.forEach((t, k) => { mueve = Math.max(mueve, Math.min(lejos(t, s[k]), m === "hule_toon" ? s.reduce((d, u) => Math.min(d, lejos(t, u)), 9) : 9) * 1000); }); }      // el hule se vuelve a armar y sale en otro orden
  const kb = sale.length / 1024, bien = kb <= TOPES[nivel].kb && !cambia && mueve < 0.05; if (!bien) process.exitCode = 1;
  return `${bien ? "ok   " : "FALLA"} ${nivel.padEnd(7)} ${(de.length / 1024).toFixed(1)} → ${kb.toFixed(1)} KB, tope ${TOPES[nivel].kb} · lo que no es cable se mueve ${mueve.toFixed(3)} mm${cambia ? ` · CAMBIA${cambia}` : ""}`;
}
const carpeta = resolve(process.argv[2] || fileURLToPath(new URL("..", import.meta.url)));
for (const n of ["ligera", "alta", "deluxe"]) console.log(await arma(n, carpeta));
