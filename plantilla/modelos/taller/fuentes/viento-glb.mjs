// viento-glb.mjs — Mete la malla «viento_<paquete>» (sin cuantizar, con sus atributos propios) en un .glb ya
// comprimido con gltfpack (lote 2.10b). gltfpack 1.3.0 tira los atributos que no son estándar (_PIVOTE, _PESO,
// _PIEZA, _FASE) y, al cuantizar, mueve POSITION a otro espacio (nodo con escala): por eso la malla de viento se
// exporta aparte (rincon.py → fuentes/.viento/<nombre>-viento.glb) y aquí se agrega tal cual, en float, como hija
// del nodo raíz. Así _PIVOTE y POSITION quedan en el mismo espacio local.
//     node viento-glb.mjs <comprimido.glb> <viento.glb>
import fs from "node:fs";

function leer(ruta) {
  const b = fs.readFileSync(ruta);
  if (b.readUInt32LE(0) !== 0x46546c67) throw new Error(ruta + ": no es GLB");
  const nj = b.readUInt32LE(12);
  const json = JSON.parse(b.subarray(20, 20 + nj).toString("utf8"));
  let bin = Buffer.alloc(0);
  if (20 + nj < b.length) bin = b.subarray(20 + nj + 8, 20 + nj + 8 + b.readUInt32LE(20 + nj));
  return { json, bin };
}

function escribir(ruta, json, bin) {
  let j = Buffer.from(JSON.stringify(json), "utf8");
  j = Buffer.concat([j, Buffer.alloc((4 - (j.length % 4)) % 4, 0x20)]);
  const bb = Buffer.concat([bin, Buffer.alloc((4 - (bin.length % 4)) % 4, 0)]);
  const cab = Buffer.alloc(12);
  cab.writeUInt32LE(0x46546c67, 0); cab.writeUInt32LE(2, 4); cab.writeUInt32LE(12 + 8 + j.length + 8 + bb.length, 8);
  const cj = Buffer.alloc(8); cj.writeUInt32LE(j.length, 0); cj.writeUInt32LE(0x4e4f534a, 4);
  const cb = Buffer.alloc(8); cb.writeUInt32LE(bb.length, 0); cb.writeUInt32LE(0x004e4942, 4);
  fs.writeFileSync(ruta, Buffer.concat([cab, cj, j, cb, bb]));
}

const [rutaP, rutaV] = process.argv.slice(2);
const P = leer(rutaP), Vt = leer(rutaV);
const nodoV = Vt.json.nodes.find((n) => n.mesh !== undefined && /^viento_/.test(n.name));
if (!nodoV) throw new Error(rutaV + ": sin nodo viento_*");
if (P.json.nodes.some((n) => n.name === nodoV.name)) { console.log(rutaP + ": ya tiene " + nodoV.name); process.exit(0); }
// El buffer que vive en el GLB (sin uri y sin ser el «fallback» de meshopt).
const iBuf = P.json.buffers.findIndex((b) => b.uri === undefined && !(b.extensions || {}).EXT_meshopt_compression);
if (iBuf !== 0) throw new Error("se esperaba el buffer del GLB en el índice 0");
let bin = P.bin;
const COMP = { 5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4 }, N = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };
function copiar(iAcc, objetivo, uv = null) {
  const a = Vt.json.accessors[iAcc], v = Vt.json.bufferViews[a.bufferView];
  const tam = COMP[a.componentType] * N[a.type];
  const paso = v.byteStride || tam, ini = (v.byteOffset || 0) + (a.byteOffset || 0);
  const datos = Buffer.alloc(tam * a.count);
  for (let i = 0; i < a.count; i++) Vt.bin.copy(datos, i * tam, ini + i * paso, ini + i * paso + tam);
  if (uv) {   // la página aplica a TODAS las UV la corrección de gltfpack (uv · escala + desplazamiento): se deshace aquí
    for (let i = 0; i < a.count; i++) for (let k = 0; k < 2; k++) {
      const o = i * 8 + k * 4;
      datos.writeFloatLE((datos.readFloatLE(o) - uv.offset[k]) / uv.scale[k], o);
    }
  }
  bin = Buffer.concat([bin, Buffer.alloc((4 - (bin.length % 4)) % 4)]);
  P.json.bufferViews.push({ buffer: 0, byteOffset: bin.length, byteLength: datos.length, target: objetivo });
  bin = Buffer.concat([bin, datos]);
  const nuevo = { bufferView: P.json.bufferViews.length - 1, componentType: a.componentType, count: a.count, type: a.type };
  if (a.min) nuevo.min = a.min;
  if (a.max) nuevo.max = a.max;
  if (a.normalized) nuevo.normalized = true;
  P.json.accessors.push(nuevo);
  return P.json.accessors.length - 1;
}
const malla = Vt.json.meshes[nodoV.mesh];
// El mismo material que la malla del paquete (la página pone el suyo: paleta × luz horneada).
const raiz = P.json.nodes.find((n) => n.children && n.extras && n.extras.lightmap) || P.json.nodes[P.json.scenes[0].nodes[0]];
const mat = P.json.meshes.find((m) => m.primitives[0].material !== undefined)?.primitives[0].material;
const tt = P.json.materials?.[mat]?.pbrMetallicRoughness?.baseColorTexture?.extensions?.KHR_texture_transform;
const uvt = tt ? { offset: tt.offset ?? [0, 0], scale: tt.scale ?? [1, 1] } : null;
const prims = malla.primitives.map((p) => {
  const attributes = {};
  for (const [k, i] of Object.entries(p.attributes)) attributes[k] = copiar(i, 34962, k.startsWith("TEXCOORD_") ? uvt : null);
  const q = { attributes, indices: copiar(p.indices, 34963), mode: p.mode ?? 4 };
  if (mat !== undefined) q.material = mat;
  return q;
});
P.json.meshes.push({ name: malla.name || nodoV.name, primitives: prims });
P.json.nodes.push({ name: nodoV.name, mesh: P.json.meshes.length - 1 });
const iNodoV = P.json.nodes.length - 1;
(raiz.children = raiz.children || []).push(iNodoV);

// Lote 2.10c: hijas del nodo de viento = tarjetas de follaje del kit. Llevan SU material (atlas WebP, alphaMode
// MASK, doble cara, extra «translucidez»), sus UV tal cual (el atlas no pasa por la corrección de gltfpack) y los
// mismos atributos de viento. La página busca el viento solo dentro del nodo viento_<paquete>: por eso van de hijas.
const copias = { materials: new Map(), textures: new Map(), images: new Map(), samplers: new Map() };
function bytes(iVista) {
  const v = Vt.json.bufferViews[iVista];
  const datos = Vt.bin.subarray(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength);
  bin = Buffer.concat([bin, Buffer.alloc((4 - (bin.length % 4)) % 4)]);
  P.json.bufferViews.push({ buffer: 0, byteOffset: bin.length, byteLength: datos.length });
  bin = Buffer.concat([bin, datos]);
  return P.json.bufferViews.length - 1;
}
function copia(tipo, i, hacer) {
  if (!copias[tipo].has(i)) {
    (P.json[tipo] = P.json[tipo] || []).push(hacer(Vt.json[tipo][i]));
    copias[tipo].set(i, P.json[tipo].length - 1);
  }
  return copias[tipo].get(i);
}
const imagen = (i) => copia("images", i, (im) => ({ ...im, bufferView: bytes(im.bufferView) }));
const muestreador = (i) => copia("samplers", i, (s) => ({ ...s }));
const textura = (i) => copia("textures", i, (t) => {
  const n = { ...t };
  if (t.source !== undefined) n.source = imagen(t.source);
  if (t.sampler !== undefined) n.sampler = muestreador(t.sampler);
  if (t.extensions?.EXT_texture_webp) n.extensions = { ...t.extensions, EXT_texture_webp: { source: imagen(t.extensions.EXT_texture_webp.source) } };
  return n;
});
const material = (i) => copia("materials", i, (m) => {
  const n = JSON.parse(JSON.stringify(m));
  const fijar = (info) => { if (info && info.index !== undefined) info.index = textura(info.index); };
  fijar(n.pbrMetallicRoughness?.baseColorTexture); fijar(n.pbrMetallicRoughness?.metallicRoughnessTexture);
  fijar(n.normalTexture); fijar(n.occlusionTexture); fijar(n.emissiveTexture);
  return n;
});
for (const iH of nodoV.children || []) {
  const h = Vt.json.nodes[iH];
  if (h.mesh === undefined) continue;
  const mh = Vt.json.meshes[h.mesh];
  const ph = mh.primitives.map((p) => {
    const attributes = {};
    for (const [k, i] of Object.entries(p.attributes)) attributes[k] = copiar(i, 34962, null);
    const q = { attributes, indices: copiar(p.indices, 34963), mode: p.mode ?? 4 };
    if (p.material !== undefined) q.material = material(p.material);
    return q;
  });
  P.json.meshes.push({ name: mh.name || h.name, primitives: ph });
  const nh = { name: h.name, mesh: P.json.meshes.length - 1 };
  for (const k of ["translation", "rotation", "scale", "matrix"]) if (h[k]) nh[k] = h[k];
  P.json.nodes.push(nh);
  (P.json.nodes[iNodoV].children = P.json.nodes[iNodoV].children || []).push(P.json.nodes.length - 1);
  console.log(`  + hija ${h.name} (${ph.length} primitiva/s, material ${Vt.json.materials?.[mh.primitives[0].material]?.name})`);
}
for (const k of ["extensionsUsed", "extensionsRequired"]) {
  const e = new Set([...(P.json[k] || []), ...((Vt.json[k] || []).filter((x) => x === "EXT_texture_webp" && copias.textures.size))]);
  if (k === "extensionsUsed")          // las de los materiales copiados (p. ej. KHR_materials_specular) se declaran
    for (const i of copias.materials.values()) for (const x of Object.keys(P.json.materials[i].extensions || {})) e.add(x);
  if (e.size) P.json[k] = [...e];
}
P.json.buffers[0].byteLength = bin.length;
escribir(rutaP, P.json, bin);
console.log(`${rutaP}: + ${nodoV.name} (${Object.keys(prims[0].attributes).join(", ")}; ${Vt.json.accessors[malla.primitives[0].attributes.POSITION].count} vértices) → ${fs.statSync(rutaP).size} B`);
