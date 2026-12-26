// juntar-paquetes.mjs — Junta los modelos de una mesa en un paquete por nivel para Tlahcuilo (docs/tlahcuilo.md §4). No modela nada:
// copia los nodos de los .glb de plantilla/modelos/ y los vuelve a comprimir. Sirve a cualquier pieza con varios modelos:
//
//   import { armarPaquete } from "../../kit-instrumentos/fuentes/juntar-paquetes.mjs";
//   armarPaquete({ carpeta: PAGINA, nombre: "mesa", piezas: [
//     { de: (nivel) => `balanza/balanza-${nivel}.glb`, nodo: "balanza", sin: ["balanza_espatula"], aligera: MENOS },
//     { de: () => "dinamometro/dinamometro.glb", nodo: "dinamometro_cilindro", como: "cilindro_laton" } ] });
//
//   nodo: el que se copia, con lo que cuelga de él · como: con qué nombre entra (el mismo modelo puede entrar varias veces y comparte
//   su malla) · sin: lo que no se copia · aligera: opciones de gltfpack por nivel · exacto: nodos que se copian del modelo sin aligerar.
// Escribe {nombre}-{nivel}.glb, y en niveles.json el esqueleto y la huella de las fuentes (para que la suite avise si quedaron viejos).
// La función salió de separacion/fuentes/armar-paquetes.mjs (24 dic).
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { revisar } from "./revisar-manifiesto.mjs";

const MODELOS = resolve(import.meta.dirname, "..", "..");
export const NIVELES = ["ligera", "alta", "deluxe"];
// menos triángulos en ligera, sin moverse más de dos milésimas del tamaño del modelo y sin tocar las orillas (cifras y letras)
export const MENOS = { ligera: ["-si", "0.4", "-se", "0.002", "-slb"] };

/** La huella de los modelos de donde sale un paquete. */
export function huellaDe(piezas, nivel) {
  const h = createHash("sha256");
  for (const f of new Set(piezas.map((p) => p.de(nivel)))) h.update(readFileSync(join(MODELOS, f)));
  return h.digest("hex").slice(0, 16);
}
function leer(ruta) {
  const b = readFileSync(ruta), n = b.readUInt32LE(12);
  return { j: JSON.parse(b.subarray(20, 20 + n).toString("utf8")), bin: b.subarray(28 + n, 28 + n + b.readUInt32LE(20 + n)) };
}
const empacar = (de, a, mas = []) => execFileSync("npx", ["--yes", "gltfpack@1.3.0", "-i", de, "-o", a, "-cc", "-kn", "-km", "-ke", "-vn", "10", ...mas], { shell: true, stdio: "ignore" });

// un solo .glb con los datos de todos (buffers, vistas, accesores… con sus índices corridos) y solo los nodos pedidos
function juntar(piezas, nivel, tmp) {
  const G = { asset: { version: "2.0" }, scene: 0, scenes: [{ nodes: [] }], nodes: [], meshes: [], materials: [], accessors: [], bufferViews: [], buffers: [], extensionsUsed: [], extensionsRequired: [] };
  const bins = [], base = new Map(); let largo = 0;
  const meter = (clave, ruta, f) => {
    if (base.has(clave)) return base.get(clave);
    const { j, bin } = leer(ruta), d = { j, v: G.bufferViews.length, a: G.accessors.length, m: G.materials.length, k: G.meshes.length, en: largo };
    if (j.textures || j.skins || j.animations) throw new Error(`${f}: trae texturas, huesos o animación y esto no los copia`);
    base.set(clave, d); bins.push(bin); largo += bin.length;
    // buffer 0: los datos; buffer 1: el de respaldo de meshopt (sin datos), corrido por archivo
    const resp = G.buffers[1]?.byteLength || 0;
    if (j.buffers[1]) G.buffers[1] = { byteLength: resp + j.buffers[1].byteLength, extensions: { EXT_meshopt_compression: { fallback: true } } };
    for (const v of j.bufferViews) {
      const c = structuredClone(v), x = c.extensions?.EXT_meshopt_compression;
      c.byteOffset = (c.byteOffset || 0) + (c.buffer ? resp : d.en);
      if (x) x.byteOffset = (x.byteOffset || 0) + d.en;
      G.bufferViews.push(c);
    }
    for (const a of j.accessors) G.accessors.push({ ...a, bufferView: a.bufferView + d.v });
    // el nombre del material es su llave en la página: el mismo nombre con otra pintura se pintaría como el primero
    for (const m of j.materials) G.materials.push({ ...m, name: `${f.split("/")[0]}_${m.name}` });
    for (const m of j.meshes) G.meshes.push({ ...m, primitives: m.primitives.map((p) => ({ ...p, indices: p.indices + d.a, material: p.material + d.m, attributes: Object.fromEntries(Object.entries(p.attributes).map(([k, i]) => [k, i + d.a])) })) });
    for (const k of ["extensionsUsed", "extensionsRequired"]) G[k] = [...new Set([...G[k], ...(j[k] || [])])];
    return d;
  };
  for (const { de, nodo, como = nodo, sin = [], exacto = null, aligera = {} } of piezas) {
    const f = de(nivel), original = join(MODELOS, f), menos = aligera[nivel];
    let M;
    if (menos) { const r = join(tmp, `${f.replace(/\W/g, "_")}.glb`); if (!base.has(f + "-")) empacar(original, r, menos); M = meter(f + "-", r, f); } else M = meter(f, original, f);
    const O = exacto ? meter(f, original, f) : M, i0 = M.j.nodes.findIndex((n) => n.name === nodo);
    if (i0 < 0) throw new Error(`${f}: no trae el nodo «${nodo}»`);
    const copiar = (i, { j, k }) => {
      const n = structuredClone(j.nodes[i]), aqui = G.nodes.push(n) - 1;
      if (n.name?.startsWith(nodo)) n.name = como + n.name.slice(nodo.length);
      if (n.mesh !== undefined) n.mesh += k;
      const hijos = (n.children || []).filter((h) => !sin.includes(j.nodes[h].name)).map((h) => {
        const nombre = j.nodes[h].name, D = !nombre ? { j, k } : exacto?.test(nombre) ? O : M;       // sin nombre: es la malla de este nodo
        return copiar(nombre ? D.j.nodes.findIndex((x) => x.name === nombre) : h, D);
      });
      if (hijos.length) n.children = hijos; else delete n.children;
      return aqui;
    };
    G.scenes[0].nodes.push(copiar(i0, M));
  }
  G.buffers[0] = { byteLength: largo };
  const js = Buffer.from(JSON.stringify(G)), txt = Buffer.concat([js, Buffer.alloc((4 - js.length % 4) % 4, 32)]), bin = Buffer.concat([...bins, Buffer.alloc((4 - largo % 4) % 4)]);
  const cab = Buffer.alloc(20), c2 = Buffer.alloc(8);
  [0x46546c67, 2, 28 + txt.length + bin.length, txt.length, 0x4e4f534a].forEach((v, i) => cab.writeUInt32LE(v, i * 4)); c2.writeUInt32LE(bin.length, 0); c2.writeUInt32LE(0x004e4942, 4);
  return Buffer.concat([cab, txt, c2, bin]);
}

/** Arma los tres niveles y deja al día niveles.json (que ya existe en la carpeta). Regresa si todo quedó bien. */
export function armarPaquete({ carpeta, nombre, piezas }) {
  const tmp = mkdtempSync(join(tmpdir(), `${nombre}-`));
  try {
    for (const n of NIVELES) { const crudo = join(tmp, `crudo-${n}.glb`); writeFileSync(crudo, juntar(piezas, n, tmp)); empacar(crudo, join(carpeta, `${nombre}-${n}.glb`)); }
  } finally { rmSync(tmp, { recursive: true }); }
  const ruta = join(carpeta, "niveles.json"), M = JSON.parse(readFileSync(ruta, "utf8"));
  M.huellas = Object.fromEntries(NIVELES.map((n) => [n, huellaDe(piezas, n)])); writeFileSync(ruta, JSON.stringify(M));
  revisar(carpeta, { escribir: true });
  const r = revisar(carpeta);
  console.log(nombre, r.nodos, "nodos", JSON.stringify(r.medidas), r.mal.length ? "\n  MAL " + r.mal.join("\n  MAL ") : "TODO BIEN");
  return !r.mal.length;
}
