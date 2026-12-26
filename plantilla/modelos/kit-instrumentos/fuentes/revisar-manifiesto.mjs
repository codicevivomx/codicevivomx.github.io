// Tlahcuilo · revisor de niveles (docs/tlahcuilo.md §4 y §7): los niveles de una pieza comparten el mismo esqueleto.
//
//   node revisar-manifiesto.mjs                     revisa todos los niveles.json de plantilla/interactivos/*/
//   node revisar-manifiesto.mjs --escribir <pieza>  vuelve a sacar el esqueleto del .glb que el manifiesto nombra en «esqueleto.de»
//
// El esqueleto son los nodos con nombre de la pieza (prefijo del manifiesto, p. ej. «micro_») y su raíz, con padre y pivote.
// Falla si: el esqueleto del manifiesto no es el de su .glb; un paquete trae un nodo del esqueleto con otro pivote u otro
// padre; a un paquete le falta un nodo que no declara en «faltan»; declara uno que sí trae; o trae un nodo con el prefijo
// que no está en el esqueleto. Un paquete «provisional» (mientras llegan los de C) deja sus «faltan» como AVISO; uno
// definitivo no puede declarar ninguno.
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const TOL = 1e-4;
function leerGlb(ruta) {
  const b = readFileSync(ruta);
  if (b.readUInt32LE(0) !== 0x46546c67) throw new Error(`${ruta}: no es un .glb`);
  const j = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString("utf8"));
  const padre = {}; j.nodes.forEach((n, i) => (n.children || []).forEach((c) => (padre[c] = i)));
  let tri = 0; for (const m of j.meshes || []) for (const p of m.primitives) tri += (j.accessors[p.indices]?.count || 0) / 3;
  return { j, padre, tri: Math.round(tri), kb: Math.round(b.length / 1024) };
}
const r6 = (v) => v.map((x) => +x.toFixed(6));
function esqueletoDe(glb, prefijo) {
  const { j } = glb, es = (i) => i != null && new RegExp("^" + prefijo).test(j.nodes[i].name || "");
  const raices = j.scenes[j.scene || 0].nodes, nodos = [];
  const visita = (i, p) => {
    const n = j.nodes[i], propio = es(i) || (p == null && raices.includes(i) && (n.children || []).some((c) => tiene(c)));
    if (propio) {
      if (n.matrix) throw new Error(`el nodo «${n.name}» trae matriz en lugar de posición, giro y escala`);
      nodos.push({ n: n.name, p, ...(n.translation ? { t: r6(n.translation) } : {}), ...(n.rotation ? { r: r6(n.rotation) } : {}), ...(n.scale ? { s: r6(n.scale) } : {}) });
    } else if (tiene(i)) throw new Error(`el nodo «${n.name || i}» no es del esqueleto pero tiene nodos del esqueleto debajo`);
    for (const c of n.children || []) if (propio) visita(c, n.name);
  };
  const tiene = (i) => es(i) || (j.nodes[i].children || []).some(tiene);
  for (const i of raices) visita(i, null);
  return nodos;
}
const dif = (a = [], b = [], base) => Math.max(...base.map((d, k) => Math.abs((a[k] ?? d) - (b[k] ?? d))));
const igual = (a, b) => a.p === b.p && dif(a.t, b.t, [0, 0, 0]) < TOL && dif(a.s, b.s, [1, 1, 1]) < TOL && Math.min(dif(a.r, b.r, [0, 0, 0, 1]), dif(a.r, (b.r || [0, 0, 0, 1]).map((x) => -x), [0, 0, 0, 1])) < TOL;

export function revisar(dir, { escribir = false, registro = console.log } = {}) {
  const ruta = join(dir, "niveles.json"), M = JSON.parse(readFileSync(ruta, "utf8"));
  const prefijo = M.esqueleto.prefijo, de = leerGlb(join(dir, M.esqueleto.de)), real = esqueletoDe(de, prefijo);
  const mal = [], avisos = [];
  if (escribir) {
    M.esqueleto.nodos = real;
    const txt = JSON.stringify(M, null, 2).replace(/\{\n\s+"n": [^}]*?\}/g, (s) => s.replace(/\n\s+/g, " ")).replace(/\[\n\s+(-?[\d.e-]+,\n\s+)*-?[\d.e-]+\n\s+\]/g, (s) => s.replace(/\n\s+/g, " ").replace("[ ", "[").replace(" ]", "]"));
    writeFileSync(ruta, txt + "\n");
    registro(`${ruta}: esqueleto de ${M.esqueleto.de} escrito (${real.length} nodos)`);
  } else {
    const a = new Map(M.esqueleto.nodos.map((n) => [n.n, n])), b = new Map(real.map((n) => [n.n, n]));
    for (const [n, d] of b) if (!a.has(n)) mal.push(`el esqueleto del manifiesto no tiene «${n}», que sí está en ${M.esqueleto.de}`); else if (!igual(a.get(n), d)) mal.push(`«${n}»: el pivote o el padre del manifiesto no es el de ${M.esqueleto.de}`);
    for (const n of a.keys()) if (!b.has(n)) mal.push(`el esqueleto del manifiesto tiene «${n}», que no está en ${M.esqueleto.de}`);
  }
  const E = new Map(real.map((n) => [n.n, n])), medidas = {};
  for (const [nivel, paq] of Object.entries(M.niveles)) {
    const archivo = join(dir, paq.archivo);
    if (!existsSync(archivo)) { mal.push(`${nivel}: no existe ${paq.archivo}`); continue; }
    const g = leerGlb(archivo), P = new Map(esqueletoDe(g, prefijo).map((n) => [n.n, n]));
    medidas[nivel] = { archivo: paq.archivo, kb: g.kb, triangulos: g.tri };
    const faltan = [...E.keys()].filter((n) => !P.has(n)), declarados = new Set(paq.faltan || []);
    for (const [n, d] of P) if (!E.has(n)) mal.push(`${nivel}: trae «${n}», que no está en el esqueleto`); else if (!igual(d, E.get(n))) mal.push(`${nivel}: «${n}» tiene otro pivote u otro padre que el esqueleto`);
    for (const n of faltan) if (!declarados.has(n)) mal.push(`${nivel}: falta «${n}» y el manifiesto no lo declara`);
    for (const n of declarados) if (P.has(n)) mal.push(`${nivel}: declara que falta «${n}», pero el paquete sí lo trae`);
    if (faltan.length && declarados.size) {
      if (paq.provisional) avisos.push(`${nivel}: faltan ${faltan.length} nodos hasta los paquetes definitivos (${faltan.join(", ")})`);
      else mal.push(`${nivel}: el paquete es definitivo y le faltan ${faltan.length} nodos (${faltan.join(", ")})`);
    }
    const tope = M.topes?.[nivel];
    if (tope) {
      if (g.kb > tope.kb) (paq.provisional || tope.pendiente ? avisos : mal).push(`${nivel}: ${g.kb} KB, tope ${tope.kb}`);
      if (g.tri > tope.triangulos) (paq.provisional || tope.pendiente ? avisos : mal).push(`${nivel}: ${g.tri} triángulos, tope ${tope.triangulos}`);
    }
  }
  return { mal, avisos, medidas, nodos: real.length };
}

if (process.argv[1]?.replace(/\\/g, "/").endsWith("revisar-manifiesto.mjs")) {
  const i = process.argv.indexOf("--escribir");
  const piezas = i > 0 ? [process.argv[i + 1]] : readdirSync(RAIZ).filter((d) => existsSync(join(RAIZ, d, "niveles.json")));
  let fallas = 0;
  for (const p of piezas) {
    // una pieza que dibuja sin modelos (el agua de la probeta) no tiene esqueleto; solo se acepta si tampoco nombra un .glb
    const crudo = readFileSync(join(RAIZ, p, "niveles.json"), "utf8");
    if (!JSON.parse(crudo).esqueleto && !crudo.includes(".glb")) { console.log(`${p}: sin modelos, nada que comparar`); continue; }
    const r = revisar(join(RAIZ, p), { escribir: i > 0 });
    console.log(`${p}: ${r.nodos} nodos en el esqueleto · ` + Object.entries(r.medidas).map(([n, m]) => `${n} ${m.archivo} ${m.kb} KB ${m.triangulos} triángulos`).join(" · "));
    for (const a of r.avisos) console.log("  AVISO " + a);
    for (const m of r.mal) console.log("  MAL " + m);
    fallas += r.mal.length;
  }
  console.log(fallas ? `${fallas} MAL` : `revisar:manifiesto · ${piezas.length} pieza(s) · TODO BIEN`);
  process.exit(fallas ? 1 : 0);
}
