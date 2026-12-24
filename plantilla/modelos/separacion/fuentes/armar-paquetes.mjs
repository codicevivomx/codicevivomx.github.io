// armar-paquetes.mjs — Junta los modelos de cada instrumento en los dos paquetes por nivel que baja la página de separación:
//     mesa-{nivel}.glb    lo del arranque: balanza, probeta, dos vasos, embudo, soporte y agitador
//     fuego-{nivel}.glb   la segunda etapa: mechero, cápsula, tripié y pinzas
// No modela nada: copia los nodos de los .glb de plantilla/modelos/ y los vuelve a comprimir. El vaso entra dos veces
// (vasoA_…, vasoB_…) con la misma malla. Después de cambiar cualquiera de esos modelos:
//     node plantilla/modelos/separacion/fuentes/armar-paquetes.mjs
// Escribe también el esqueleto de los dos niveles.json y la huella de las fuentes (la suite avisa si los paquetes quedaron viejos).
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { revisar } from "../../kit-instrumentos/fuentes/revisar-manifiesto.mjs";

const MODELOS = resolve(import.meta.dirname, "..", ".."), PAGINA = resolve(MODELOS, "..", "interactivos", "separacion");
export const NIVELES = ["ligera", "alta", "deluxe"];
const sep = (id, como = id) => ({ de: (n) => `separacion/separacion-${n}.glb`, nodo: id, como });
export const PAQUETES = {
  mesa: { carpeta: PAGINA, piezas: [
    // la balanza trae frasco, espátula y vidrio de reloj; aquí los frascos son los de la página
    { de: (n) => `balanza/balanza-${n}.glb`, nodo: "balanza", sin: ["balanza_espatula", "balanza_frasco_sal", "balanza_vidrio_reloj"] },
    { de: () => "probeta/probeta.glb", nodo: "probeta" },
    sep("vaso", "vasoA"), sep("vaso", "vasoB"), sep("embudo"), sep("soporte"), sep("agitador")] },
  fuego: { carpeta: join(PAGINA, "fuego"), piezas: [
    { de: (n) => `mechero/mechero-${n}.glb`, nodo: "mechero" }, sep("capsula"), sep("tripie"), sep("pinzas")] },
};
/** La huella de los modelos de donde sale un paquete. */
export const huella = (paq, nivel) => {
  const h = createHash("sha256");
  for (const f of new Set(PAQUETES[paq].piezas.map((p) => p.de(nivel)))) h.update(readFileSync(join(MODELOS, f)));
  return h.digest("hex").slice(0, 16);
};

function leer(ruta) {
  const b = readFileSync(ruta), n = b.readUInt32LE(12);
  return { j: JSON.parse(b.subarray(20, 20 + n).toString("utf8")), bin: b.subarray(28 + n, 28 + n + b.readUInt32LE(20 + n)) };
}
// un solo .glb con los datos de todos (buffers, vistas, accesores… con sus índices corridos) y solo los nodos pedidos
function juntar(paq, nivel) {
  const G = { asset: { version: "2.0" }, scene: 0, scenes: [{ nodes: [] }], nodes: [], meshes: [], materials: [], accessors: [], bufferViews: [], buffers: [], extensionsUsed: [], extensionsRequired: [] };
  const bins = [], base = new Map(); let largo = 0;
  for (const { de, nodo, como = nodo, sin = [] } of PAQUETES[paq].piezas) {
    const f = de(nivel);
    if (!base.has(f)) {
      const { j, bin } = leer(join(MODELOS, f)), d = { j, v: G.bufferViews.length, a: G.accessors.length, m: G.materials.length, k: G.meshes.length, en: largo };
      if (j.textures || j.skins || j.animations) throw new Error(`${f}: trae texturas, huesos o animación y esto no los copia`);
      base.set(f, d); bins.push(bin); largo += bin.length;
      // buffer 0: los datos; buffer 1: el de respaldo de meshopt (sin datos), corrido por archivo
      const resp = d.r = (G.buffers[1]?.byteLength || 0);
      if (j.buffers[1]) G.buffers[1] = { byteLength: resp + j.buffers[1].byteLength, extensions: { EXT_meshopt_compression: { fallback: true } } };
      for (const v of j.bufferViews) {
        const c = structuredClone(v), x = c.extensions?.EXT_meshopt_compression;
        c.byteOffset = (c.byteOffset || 0) + (c.buffer ? resp : d.en);
        if (x) x.byteOffset = (x.byteOffset || 0) + d.en;
        G.bufferViews.push(c);
      }
      for (const a of j.accessors) G.accessors.push({ ...a, bufferView: a.bufferView + d.v });
      // el nombre del material es su llave en la página: el mismo nombre con otra pintura se pintaría como el primero
      for (const m of j.materials) G.materials.push({ ...m, name: `${paq === "fuego" ? "f_" : ""}${f.split("/")[0]}_${m.name}` });
      for (const m of j.meshes) G.meshes.push({ ...m, primitives: m.primitives.map((p) => ({ ...p, indices: p.indices + d.a, material: p.material + d.m, attributes: Object.fromEntries(Object.entries(p.attributes).map(([k, i]) => [k, i + d.a])) })) });
      for (const k of ["extensionsUsed", "extensionsRequired"]) G[k] = [...new Set([...G[k], ...(j[k] || [])])];
    }
    const { j, k } = base.get(f), i0 = j.nodes.findIndex((n) => n.name === nodo);
    if (i0 < 0) throw new Error(`${f}: no trae el nodo «${nodo}»`);
    const copiar = (i) => {
      const n = structuredClone(j.nodes[i]), aqui = G.nodes.push(n) - 1;
      if (n.name?.startsWith(nodo)) n.name = como + n.name.slice(nodo.length);
      if (n.mesh !== undefined) n.mesh += k;
      const hijos = (n.children || []).filter((h) => !sin.includes(j.nodes[h].name)).map(copiar);
      if (hijos.length) n.children = hijos; else delete n.children;
      return aqui;
    };
    G.scenes[0].nodes.push(copiar(i0));
  }
  G.buffers[0] = { byteLength: largo };
  const js = Buffer.from(JSON.stringify(G)), txt = Buffer.concat([js, Buffer.alloc((4 - js.length % 4) % 4, 32)]), bin = Buffer.concat([...bins, Buffer.alloc((4 - largo % 4) % 4)]);
  const cab = Buffer.alloc(20), c2 = Buffer.alloc(8);
  [0x46546c67, 2, 28 + txt.length + bin.length, txt.length, 0x4e4f534a].forEach((v, i) => cab.writeUInt32LE(v, i * 4)); c2.writeUInt32LE(bin.length, 0); c2.writeUInt32LE(0x004e4942, 4);
  return Buffer.concat([cab, txt, c2, bin]);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const tmp = mkdtempSync(join(tmpdir(), "separacion-"));
  for (const [paq, { carpeta }] of Object.entries(PAQUETES)) {
    for (const n of NIVELES) {
      const crudo = join(tmp, `${paq}-${n}.glb`); writeFileSync(crudo, juntar(paq, n));
      execFileSync("npx", ["--yes", "gltfpack@1.3.0", "-i", crudo, "-o", join(carpeta, `${paq}-${n}.glb`), "-cc", "-kn", "-km", "-ke", "-vn", "10"], { shell: true, stdio: "inherit" });
    }
    const ruta = join(carpeta, "niveles.json"), M = JSON.parse(readFileSync(ruta, "utf8"));
    M.huellas = Object.fromEntries(NIVELES.map((n) => [n, huella(paq, n)])); writeFileSync(ruta, JSON.stringify(M));
    revisar(carpeta, { escribir: true });
    const r = revisar(carpeta); console.log(paq, r.nodos, "nodos", JSON.stringify(r.medidas), r.mal.length ? "\n  MAL " + r.mal.join("\n  MAL ") : "TODO BIEN");
    if (r.mal.length) process.exitCode = 1;
  }
  rmSync(tmp, { recursive: true });
}
