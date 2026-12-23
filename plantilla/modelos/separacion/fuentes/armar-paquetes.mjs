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
// en ligera cada pieza lleva menos triángulos que en su propia página: aquí son once y se ven más chicas (hasta 60 % menos, sin
// moverse más de dos milésimas del tamaño del modelo). Las orillas no se mueven (-slb): si no, las cifras y letras se deforman. El
// agua se copia del modelo original: de su forma sale el volumen.
const MENOS = { ligera: ["-si", "0.4", "-se", "0.002", "-slb"] }, AGUA = /_(liquido|menisco|gota)$/;
const sep = (id, como = id) => ({ de: (n) => `separacion/separacion-${n}.glb`, nodo: id, como, aligera: MENOS });
export const PAQUETES = {
  mesa: { carpeta: PAGINA, piezas: [
    // la balanza trae frasco, espátula y vidrio de reloj; aquí los frascos son los de la página
    { de: (n) => `balanza/balanza-${n}.glb`, nodo: "balanza", aligera: MENOS, sin: ["balanza_espatula", "balanza_frasco_sal", "balanza_vidrio_reloj"] },
    { de: () => "probeta/probeta.glb", nodo: "probeta", aligera: MENOS },
    sep("vaso", "vasoA"), sep("vaso", "vasoB"), sep("embudo"), sep("soporte"), sep("agitador")] },
  fuego: { carpeta: join(PAGINA, "fuego"), piezas: [
    { de: (n) => `mechero/mechero-${n}.glb`, nodo: "mechero", aligera: { ligera: MENOS.ligera.with(3, "0.004") } }, sep("capsula"), sep("tripie"), sep("pinzas")] },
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
const empacar = (de, a, mas = []) => execFileSync("npx", ["--yes", "gltfpack@1.3.0", "-i", de, "-o", a, "-cc", "-kn", "-km", "-ke", "-vn", "10", ...mas], { shell: true, stdio: "inherit" });
// un solo .glb con los datos de todos (buffers, vistas, accesores… con sus índices corridos) y solo los nodos pedidos
function juntar(paq, nivel, tmp) {
  const G = { asset: { version: "2.0" }, scene: 0, scenes: [{ nodes: [] }], nodes: [], meshes: [], materials: [], accessors: [], bufferViews: [], buffers: [], extensionsUsed: [], extensionsRequired: [] };
  const bins = [], base = new Map(); let largo = 0;
  for (const { de, nodo, como = nodo, sin = [], aligera = {} } of PAQUETES[paq].piezas) {
    const f = de(nivel), original = join(MODELOS, f);
    const meter = (clave, ruta) => {
      if (base.has(clave)) return base.get(clave);
      const { j, bin } = leer(ruta), d = { j, v: G.bufferViews.length, a: G.accessors.length, m: G.materials.length, k: G.meshes.length, en: largo };
      if (j.textures || j.skins || j.animations) throw new Error(`${f}: trae texturas, huesos o animación y esto no los copia`);
      base.set(clave, d); bins.push(bin); largo += bin.length;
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
      return d;
    };
    const O = meter(f, original);
    if (aligera[nivel] && !base.has(f + "-")) { const menos = join(tmp, nodo + ".glb"); empacar(original, menos, aligera[nivel]); meter(f + "-", menos); }
    const { j } = base.get(aligera[nivel] ? f + "-" : f), i0 = j.nodes.findIndex((n) => n.name === nodo);
    if (i0 < 0) throw new Error(`${f}: no trae el nodo «${nodo}»`);
    const M = base.get(aligera[nivel] ? f + "-" : f);
    const copiar = (i, { j, k }) => {
      const n = structuredClone(j.nodes[i]), aqui = G.nodes.push(n) - 1;
      if (n.name?.startsWith(nodo)) n.name = como + n.name.slice(nodo.length);
      if (n.mesh !== undefined) n.mesh += k;
      const hijos = (n.children || []).filter((h) => !sin.includes(j.nodes[h].name)).map((h) => {
        const nombre = j.nodes[h].name, D = !nombre ? { j, k } : AGUA.test(nombre) ? O : M;       // sin nombre: es la malla de este nodo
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

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const tmp = mkdtempSync(join(tmpdir(), "separacion-"));
  for (const [paq, { carpeta }] of Object.entries(PAQUETES)) {
    for (const n of NIVELES) {
      const crudo = join(tmp, `${paq}-${n}.glb`); writeFileSync(crudo, juntar(paq, n, tmp));
      empacar(crudo, join(carpeta, `${paq}-${n}.glb`));
    }
    const ruta = join(carpeta, "niveles.json"), M = JSON.parse(readFileSync(ruta, "utf8"));
    M.huellas = Object.fromEntries(NIVELES.map((n) => [n, huella(paq, n)])); writeFileSync(ruta, JSON.stringify(M));
    revisar(carpeta, { escribir: true });
    const r = revisar(carpeta); console.log(paq, r.nodos, "nodos", JSON.stringify(r.medidas), r.mal.length ? "\n  MAL " + r.mal.join("\n  MAL ") : "TODO BIEN");
    if (r.mal.length) process.exitCode = 1;
  }
  rmSync(tmp, { recursive: true });
}
