// Vuelve a empacar un .glb ya comprimido sin tocar su forma: quita lo que ninguna malla usa (lo que deja cambiar-malla.mjs),
// junta todo en los mismos trozos y acorta los números del texto. Los puntos, normales e índices quedan bit por bit iguales.
// Usa la versión 1 de la compresión (KHR_meshopt_compression): la entiende el GLTFLoader de la página, pero un visor viejo no.
// Solo lo que venía en decimales (las mallas de ponerMalla) pasa a enteros de 14 bits en su propia caja, como las demás.
//   node compactar-glb.mjs archivo.glb …
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { abre, cierra, cuatro } from "./cambiar-malla.mjs";

const BITS = 14, EXT = "EXT_meshopt_compression", KHR = "KHR_meshopt_compression", TAM = { 5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4 }, N = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };
async function meshopt() {      // three solo trae el que descomprime
  const d = join(tmpdir(), "meshoptimizer-1.3.0"), f = join(d, "node_modules", "meshoptimizer", "index.js");
  if (!existsSync(f)) execFileSync(`npm i --silent --no-save --prefix "${d}" meshoptimizer@1.3.0`, { shell: true, stdio: "inherit" });
  const M = await import(pathToFileURL(f).href); await M.MeshoptDecoder.ready; await M.MeshoptEncoder.ready; return M;
}
/** el decimal más corto que da el mismo número de 32 bits @param {number} v */
const corto = (v) => { for (let p = 1; p < 10; p++) { const x = +v.toPrecision(p); if (Math.fround(x) === Math.fround(v)) return x; } return v; };

/** todo el texto con los números cortos, menos las notas de la pieza (extras) @param {any} v @returns {any} */
const acorta = (v) => (typeof v === "number" ? (Number.isInteger(v) ? v : corto(v)) : Array.isArray(v) ? v.map(acorta) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === "extras" ? x : acorta(x)])) : v);

/** @param {Buffer} archivo · devuelve el .glb nuevo */
export async function compactar(archivo) {
  const { MeshoptDecoder: D, MeshoptEncoder: E } = await meshopt(), { j, bin } = abre(archivo);
  if (j.images || j.skins || j.animations) throw new Error("solo sabe de mallas sin textura, piel ni animación");
  for (const v of [...j.bufferViews, ...j.buffers]) if (v.extensions?.[KHR]) { v.extensions[EXT] = v.extensions[KHR]; delete v.extensions[KHR]; }
  const crudos = j.bufferViews.map((/** @type {any} */ v) => {      // sin deshacer el filtro: así las normales salen idénticas
    const c = v.extensions?.[EXT]; if (!c) throw new Error("trae trozos sin comprimir"); const b = new Uint8Array(c.count * c.byteStride);
    D.decodeGltfBuffer(b, c.count, c.byteStride, bin.subarray(c.byteOffset || 0, (c.byteOffset || 0) + c.byteLength), c.mode, "NONE"); return b;
  });
  /** @type {Record<string, any>} */
  const G = {}, mapa = new Map(), acc = /** @type {any[]} */ ([]);
  const mete = (/** @type {string} */ k, /** @type {any} */ dato, /** @type {any} */ a, /** @type {any} */ forma) => { const g = (G[k] ||= { ...forma, l: [], n: 0 }), { bufferView: _, byteOffset: __, ...resto } = a; acc.push({ bufferView: k, ...(g.n ? { byteOffset: g.n } : {}), ...resto }); g.l.push(dato); g.n += dato.length; return acc.length - 1; };
  const pasa = (/** @type {number} */ i, /** @type {string} */ que) => {
    if (mapa.has(i)) return mapa.get(i); const a = j.accessors[i], v = j.bufferViews[a.bufferView], c = v.extensions[EXT], paso = c.byteStride;
    const b = crudos[a.bufferView].subarray(a.byteOffset || 0, (a.byteOffset || 0) + a.count * paso);
    const r = mete(`${que}/${paso}/${c.mode}/${c.filter || ""}`, b, a, { paso, modo: c.mode, filtro: c.filter, target: v.target, lee: v.byteStride }); mapa.set(i, r); return r;
  };
  const enteros = (/** @type {number} */ m, /** @type {any} */ p) => {      // posiciones en decimales → enteros con la escala en el nodo
    const a = j.accessors[p.attributes.POSITION], c = j.bufferViews[a.bufferView].extensions[EXT], b = new Uint8Array(c.count * c.byteStride); D.decodeGltfBuffer(b, c.count, c.byteStride, bin.subarray(c.byteOffset || 0, (c.byteOffset || 0) + c.byteLength), c.mode, c.filter);
    const P = new Float32Array(b.buffer, a.byteOffset || 0, a.count * 3), q = new Uint16Array(a.count * 4), lo = [9e9, 9e9, 9e9], hi = [-9e9, -9e9, -9e9]; P.forEach((x, i) => { lo[i % 3] = Math.min(lo[i % 3], x); hi[i % 3] = Math.max(hi[i % 3], x); });
    const e = Math.max(...hi.map((x, k) => x - lo[k])) / (2 ** BITS - 1); for (let i = 0; i < a.count; i++) for (let k = 0; k < 3; k++) q[i * 4 + k] = Math.round((P[i * 3 + k] - lo[k]) / e);
    for (const x of j.nodes.filter((/** @type {any} */ y) => y.mesh === m)) { if (x.name && x.children || x.translation || x.scale || x.rotation || x.matrix) throw new Error(`«${x.name}»: su nodo ya trae movimiento`); x.translation = lo; x.scale = [e, e, e]; }
    return mete("POSITION/8/ATTRIBUTES/", new Uint8Array(q.buffer), { componentType: 5123, count: a.count, type: "VEC3", min: [0, 0, 0], max: hi.map((x, k) => Math.round((x - lo[k]) / e)) }, { paso: 8, modo: "ATTRIBUTES", target: 34962, lee: 8 });
  };
  j.meshes.forEach((/** @type {any} */ m, /** @type {number} */ k) => m.primitives.forEach((/** @type {any} */ p) => {
    const nuevo = /** @type {Record<string, number>} */ ({}); for (const [q, i] of Object.entries(p.attributes)) nuevo[q] = q === "POSITION" && j.accessors[i].componentType === 5126 ? (() => { if (m.primitives.length > 1) throw new Error("malla en decimales con varios materiales"); return enteros(k, p); })() : pasa(/** @type {number} */ (i), q);
    p.attributes = nuevo; for (const t of p.targets || []) for (const q in t) t[q] = pasa(t[q], "forma"); p.indices = pasa(p.indices, "idx");
  }));
  const vistas = /** @type {any[]} */ ([]), trozos = /** @type {Buffer[]} */ ([]), num = /** @type {Record<string, number>} */ ({}); let en = 0, falso = 0;
  for (const [k, g] of Object.entries(G)) {
    const b = new Uint8Array(g.n), count = g.n / g.paso; let o = 0; for (const x of g.l) { b.set(x, o); o += x.length; }
    const z = Buffer.from(E.encodeGltfBuffer(b, count, g.paso, g.modo, 1)), t = cuatro(z); num[k] = vistas.length;
    vistas.push({ buffer: 1, ...(falso ? { byteOffset: falso } : {}), byteLength: g.n, ...(g.lee ? { byteStride: g.lee } : {}), target: g.target, extensions: { [KHR]: { buffer: 0, ...(en ? { byteOffset: en } : {}), byteLength: z.length, byteStride: g.paso, mode: g.modo, ...(g.filtro ? { filter: g.filtro } : {}), count } } });
    trozos.push(t); en += t.length; falso += g.n + (4 - g.n % 4) % 4;
  }
  for (const a of acc) { a.bufferView = num[a.bufferView]; if (TAM[/** @type {keyof typeof TAM} */ (a.componentType)] * N[/** @type {keyof typeof N} */ (a.type)] > 16) throw new Error("tipo raro"); }
  j.accessors = acc; j.bufferViews = vistas; j.buffers = [{ byteLength: en }, { byteLength: falso, extensions: { [KHR]: { fallback: true } } }];
  for (const l of ["extensionsUsed", "extensionsRequired"]) j[l] = [...j[l].filter((/** @type {string} */ x) => x !== EXT && x !== KHR), KHR];
  const limpio = acorta(j);
  return cierra(limpio, Buffer.concat(trozos));
}

/** lo más que se movió un punto entre los dos archivos, en mm; falla si cambió un índice, una normal o un nodo @param {Buffer} a @param {Buffer} b */
export async function comparar(a, b) {
  const { MeshoptDecoder: D } = await meshopt(), lee = (/** @type {Buffer} */ f) => { const { j, bin } = abre(f), v = j.bufferViews.map((/** @type {any} */ x) => { const c = x.extensions[KHR] || x.extensions[EXT], o = new Uint8Array(c.count * c.byteStride); D.decodeGltfBuffer(o, c.count, c.byteStride, bin.subarray(c.byteOffset || 0, (c.byteOffset || 0) + c.byteLength), c.mode, c.filter); return { o, paso: c.byteStride }; });
    return { j, dato: (/** @type {number} */ i) => { const q = j.accessors[i], { o, paso } = v[q.bufferView], T = /** @type {any} */ ({ 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array })[q.componentType], n = N[/** @type {keyof typeof N} */ (q.type)], r = []; for (let k = 0; k < q.count; k++) r.push(...new T(o.buffer, (q.byteOffset || 0) + k * paso, n)); return r; } }; };
  const A = lee(a), B = lee(b), de = (/** @type {any} */ L, /** @type {number} */ m) => L.j.nodes.find((/** @type {any} */ x) => x.mesh === m), sin = (/** @type {any} */ x) => JSON.stringify({ n: x.name, h: x.children, m: x.mesh, r: x.rotation?.map(Math.fround), e: x.extras, ...(x.name ? { t: x.translation?.map(Math.fround), s: x.scale?.map(Math.fround) } : {}) }); let peor = 0;
  if (A.j.nodes.length !== B.j.nodes.length || A.j.meshes.length !== B.j.meshes.length) throw new Error("cambió el número de partes");
  A.j.nodes.forEach((/** @type {any} */ x, /** @type {number} */ i) => { if (sin(x) !== sin(B.j.nodes[i])) throw new Error(`cambió el nodo ${x.name || i}`); });
  A.j.meshes.forEach((/** @type {any} */ m, /** @type {number} */ k) => m.primitives.forEach((/** @type {any} */ p, /** @type {number} */ q) => {
    const P = B.j.meshes[k].primitives[q], x = de(A, k), y = de(B, k), a0 = A.dato(p.attributes.POSITION), b0 = B.dato(P.attributes.POSITION);
    if (A.dato(p.indices).join() !== B.dato(P.indices).join() || A.dato(p.attributes.NORMAL).join() !== B.dato(P.attributes.NORMAL).join() || p.material !== P.material || a0.length !== b0.length) throw new Error(`cambió la malla ${k}`);
    (p.targets || []).forEach((/** @type {any} */ t, /** @type {number} */ i) => { for (const n in t) if (A.dato(t[n]).join() !== B.dato(P.targets[i][n]).join()) throw new Error(`cambió la forma de la malla ${k}`); });
    for (let i = 0; i < a0.length; i++) { const e = i % 3; peor = Math.max(peor, 1000 * Math.abs(a0[i] * (x.scale?.[e] ?? 1) + (x.translation?.[e] ?? 0) - b0[i] * (y.scale?.[e] ?? 1) - (y.translation?.[e] ?? 0))); }
  }));
  return peor;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) for (const f of process.argv.slice(2)) { const a = readFileSync(f), b = await compactar(a), mm = await comparar(a, b); if (mm > 0.005) throw new Error(`${f}: un punto se movió ${mm} mm`); if (b.length < a.length) writeFileSync(f, b); console.log(`${f}: ${a.length} → ${b.length} bytes (${(b.length / 1024).toFixed(1)} KB)${b.length < a.length ? ` · lo más que se movió un punto: ${(mm * 1000).toFixed(2)} milésimas de mm` : " · ya estaba compacto, no se tocó"}`); }
