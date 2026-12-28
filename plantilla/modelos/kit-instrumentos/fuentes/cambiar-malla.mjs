// Cambia una sola malla dentro de un .glb ya comprimido, sin Blender y sin tocar lo demás:
//   await ponerMalla(archivo, "micro_pinon", { p, n, i })                      p, n, i: posiciones (m), normales e índices, en el sistema de ese nodo
//   await ponerMalla(archivo, "manga_bata", { p, n, i, t, j, w, huesos })      con piel: t (uv), j (índice en `huesos`) y w (0 a 255), y los nombres de los huesos
// La malla nueva se comprime aparte (gltfpack, sin simplificar) y se pega al final; la de antes se queda en el archivo sin usarse (comparte trozo con las demás); compactar-glb.mjs la quita.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const abre = (b) => { const n = b.readUInt32LE(12); return { j: JSON.parse(b.subarray(20, 20 + n).toString()), bin: b.subarray(28 + n, 28 + n + b.readUInt32LE(20 + n)) }; };
export const cuatro = (b, c = 0) => Buffer.concat([b, Buffer.alloc((4 - b.length % 4) % 4, c)]);
export function cierra(j, bin) { const J = cuatro(Buffer.from(JSON.stringify(j)), 32), B = cuatro(bin), c = Buffer.alloc(20), d = Buffer.alloc(8); c.writeUInt32LE(0x46546c67, 0); c.writeUInt32LE(2, 4); c.writeUInt32LE(28 + J.length + B.length, 8); c.writeUInt32LE(J.length, 12); c.writeUInt32LE(0x4e4f534a, 16); d.writeUInt32LE(B.length, 0); d.writeUInt32LE(0x004e4942, 4); return Buffer.concat([c, J, d, B]); }

/** un .glb con una sola malla, comprimido igual que los demás */
function suelta({ p, n, i, t, j, w, huesos }) {
  const trozos = [], vistas = [], acc = []; let en = 0;
  const mete = (a, comp, tipo, k, objetivo, extra = {}) => { const b = Buffer.from(a.buffer, a.byteOffset, a.byteLength); vistas.push({ buffer: 0, byteOffset: en, byteLength: b.length, ...(objetivo ? { target: objetivo } : {}) }); acc.push({ bufferView: vistas.length - 1, componentType: comp, count: a.length / k, type: tipo, ...extra }); const c = cuatro(b); trozos.push(c); en += c.length; return acc.length - 1; };
  const lim = (f) => [0, 1, 2].map((e) => p.reduce((m, v, k) => (k % 3 === e ? f(m, v) : m), f(9, -9) === 9 ? -9 : 9)), A = { POSITION: mete(new Float32Array(p), 5126, "VEC3", 3, 34962, { min: lim(Math.min), max: lim(Math.max) }), NORMAL: mete(new Float32Array(n), 5126, "VEC3", 3, 34962) };
  if (t) A.TEXCOORD_0 = mete(new Float32Array(t), 5126, "VEC2", 2, 34962); if (j) { A.JOINTS_0 = mete(new Uint8Array(j), 5121, "VEC4", 4, 34962); A.WEIGHTS_0 = mete(new Uint8Array(w), 5121, "VEC4", 4, 34962, { normalized: true }); }
  const indices = mete(new Uint32Array(i), 5125, "SCALAR", 1, 34963), nodes = [{ name: "suelta", mesh: 0, ...(j ? { skin: 0 } : {}) }, ...(j ? huesos.map((name) => ({ name })) : [])];
  const J = { asset: { version: "2.0" }, scene: 0, scenes: [{ nodes: nodes.map((_, k) => k) }], nodes, materials: [{ name: "suelta" }], meshes: [{ primitives: [{ attributes: A, indices, material: 0 }] }], ...(j ? { skins: [{ joints: huesos.map((_, k) => k + 1) }] } : {}), accessors: acc, bufferViews: vistas, buffers: [{ byteLength: en }] };
  const d = mkdtempSync(join(tmpdir(), "malla-")), a = join(d, "a.glb"), b = join(d, "b.glb"); writeFileSync(a, cierra(J, Buffer.concat(trozos)));
  execFileSync(`npx --yes gltfpack@1.3.0 -i "${a}" -o "${b}" -cc -kn -km -vpf ${t ? "-vtf" : ""}`, { shell: true, stdio: ["ignore", "ignore", "inherit"] }); return abre(readFileSync(b));
}

/** @param {URL | string} archivo @param {string} nodo @param {any} malla */
export async function ponerMalla(archivo, nodo, malla) {
  const ruta = archivo instanceof URL ? fileURLToPath(archivo) : archivo, antes = readFileSync(ruta), { j: D, bin } = abre(antes), { j: S, bin: extra } = suelta(malla);
  const k = D.nodes.findIndex((x) => x.name === nodo); if (k < 0) throw new Error(`${ruta}: no hay «${nodo}»`);
  let m = k; while (D.nodes[m].mesh === undefined) { const h = D.nodes[m].children || []; if (h.length !== 1) throw new Error(`«${nodo}» tiene más de una malla`); m = h[0]; }
  for (let q = k; q !== m; q = D.nodes[q].children[0]) if (q !== k) for (const c of ["matrix", "translation", "rotation", "scale"]) delete D.nodes[q][c];      // entre el nodo y su malla ya no hay movimientos: la nueva viene en su sistema
  if (m !== k) for (const c of ["matrix", "translation", "rotation", "scale"]) delete D.nodes[m][c];
  const usos = D.nodes.filter((x) => x.mesh === D.nodes[m].mesh).length, vieja = D.meshes[D.nodes[m].mesh]; if (usos > 1 || vieja.primitives.length > 1) throw new Error(`«${nodo}»: la malla se comparte o trae varios materiales`);
  if (malla.huesos) { const o = D.skins[D.nodes[m].skin].joints.map((q) => D.nodes[q].name), s = S.skins[0].joints.map((q) => S.nodes[q].name); if (o.join() !== s.join()) throw new Error("los huesos no vienen en el mismo orden"); }
  // los trozos nuevos, al final; en los comprimidos, `buffer` es el de respaldo, que no viaja
  const base = cuatro(bin), v0 = D.bufferViews.length, a0 = D.accessors.length, falso = D.buffers.findIndex((b) => Object.values(b.extensions || {}).some((e) => e.fallback)), corre = falso >= 0 ? D.buffers[falso].byteLength : 0;
  for (const l of ["extensionsUsed", "extensionsRequired"]) if (falso >= 0 && !D[l].includes("EXT_meshopt_compression")) D[l].push("EXT_meshopt_compression");      // sobre uno ya compactado
  for (const v of S.bufferViews) { const c = v.extensions?.EXT_meshopt_compression; if (c) { c.buffer = 0; c.byteOffset = (c.byteOffset || 0) + base.length; v.buffer = falso; v.byteOffset = (v.byteOffset || 0) + corre; } else { v.buffer = 0; v.byteOffset = (v.byteOffset || 0) + base.length; } D.bufferViews.push(v); }
  if (falso >= 0) D.buffers[falso].byteLength += S.buffers.find((b) => b.extensions)?.byteLength || 0; D.buffers[0].byteLength = base.length + extra.length;
  for (const a of S.accessors) { if (a.bufferView !== undefined) a.bufferView += v0; D.accessors.push(a); }
  const P = S.meshes[0].primitives[0]; vieja.primitives[0].attributes = Object.fromEntries(Object.entries(P.attributes).map(([q, a]) => [q, a + a0])); vieja.primitives[0].indices = P.indices + a0;
  const sal = cierra(D, Buffer.concat([base, extra])); writeFileSync(ruta, sal);
  return `${ruta.split(/[\\/]/).slice(-3).join("/")} · ${nodo}: ${(antes.length / 1024).toFixed(0)} → ${(sal.length / 1024).toFixed(0)} KB`;
}

/** cambia de lugar un nodo con nombre, sin tocar su malla: node -e "import('./cambiar-malla.mjs').then((m) => m.moverNodo(archivo, 'micro_aceite', [x, y, z]))" @param {string} ruta @param {string} nodo @param {number[]} t metros, en el sistema de su padre */
export function moverNodo(ruta, nodo, t) { const { j, bin } = abre(readFileSync(ruta)), L = j.nodes.filter((/** @type {any} */ x) => x.name === nodo); if (L.length !== 1) throw new Error(`${ruta}: hay ${L.length} «${nodo}»`); L[0].translation = t; writeFileSync(ruta, cierra(j, bin)); }
