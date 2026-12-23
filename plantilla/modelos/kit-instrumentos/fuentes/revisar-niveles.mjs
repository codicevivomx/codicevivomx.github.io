// revisar-niveles (docs/tlahcuilo.md §3 y §7): ligera, alta y deluxe de un instrumento tienen los MISMOS nodos
// (nombre, padre, pivote y extras cv_*), sus materiales llevan los mismos extras que en deluxe (ligera y alta pueden
// tener menos: sin moleteado) y cada uno cabe en su presupuesto (KB del .glb y triángulos).
// Truena (código 1) si algo difiere.
//
//     node plantilla/modelos/kit-instrumentos/fuentes/revisar-niveles.mjs [<carpeta> <prefijo>]
//     (por omisión todos los de INSTRUMENTOS: microscopio, balanza, mechero, separación y estereoscopio)
// Si todavía no hay deluxe, se compara contra alta y lo dice.
//
// Nodos del esqueleto: los que empiezan con el nombre del instrumento («micro…» en el microscopio); las mallas sueltas
// pueden cambiar de nivel a nivel (es lo que cambia), los nodos no.
import { existsSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = resolve(import.meta.dirname, "..", "..", "..", "..");
// carpeta, prefijo de los .glb, prefijo de los nodos del esqueleto y KB propios (21 dic: el microscopio necesita 14 bits)
const INSTRUMENTOS = [["plantilla/modelos/microscopio", "microscopio", "micro", { ligera: 190, alta: 280 }], ["plantilla/modelos/balanza", "balanza", "balanza"], ["plantilla/modelos/mechero", "mechero", "mechero"], ["plantilla/modelos/separacion", "separacion", "separacion|embudo|soporte|vaso|capsula|tripie|agitador|pinzas"], ["plantilla/modelos/estereoscopio", "estereoscopio", "estereo"]];
const ARG = process.argv.slice(2);
// tlahcuilo.md §3: KB del paquete y triángulos por cuadro
const PRESUPUESTO = { ligera: [170, 60000], alta: [250, 120000], deluxe: [600, 250000] };

/** JSON del .glb (el primer bloque). */
export function leerGlb(ruta) {
  const b = readFileSync(ruta);
  if (b.readUInt32LE(0) !== 0x46546c67) throw new Error(`${ruta}: no es .glb`);
  const largo = b.readUInt32LE(12);
  return JSON.parse(b.subarray(20, 20 + largo).toString("utf8"));
}

/** nombre → «padre | pivote | extras» de los nodos del esqueleto (pivote redondeado a 1 µm y 1e-5). */
export function esqueleto(g, nodo = "micro") {
  const padre = {};
  (g.nodes || []).forEach((n, i) => (n.children || []).forEach((h) => { padre[h] = i; }));
  const r = (x) => (Math.abs(x) < 5e-7 ? 0 : Math.round(x * 1e6) / 1e6);
  const fuera = {};
  (g.nodes || []).forEach((n, i) => {
    if (!new RegExp(`^(${nodo})`).test(n.name || "")) return;
    const p = padre[i] === undefined ? "(raíz)" : g.nodes[padre[i]].name;
    const t = (n.translation || [0, 0, 0]).map(r), q = (n.rotation || [0, 0, 0, 1]).map((x) => r(x * 10) / 10),
      s = (n.scale || [1, 1, 1]).map(r);
    const ex = Object.entries(n.extras || {}).filter(([k]) => k.startsWith("cv_")).sort()
      .map(([k, v]) => `${k}=${JSON.stringify(v)}`).join(",");
    if (fuera[n.name]) throw new Error(`nodo repetido: ${n.name}`);
    fuera[n.name] = `${p} | t ${t} r ${q} s ${s} | ${ex}`;
  });
  return fuera;
}

/** material → sus extras cv_* (en texto). */
export function materiales(g) {
  return Object.fromEntries((g.materials || []).map((m) => [m.name, JSON.stringify(Object.entries(m.extras || {})
    .filter(([k]) => k.startsWith("cv_")).sort())]));
}

/** Triángulos de todas las mallas que cuelgan de algún nodo (cada instancia cuenta). */
export function triangulos(g) {
  const porMalla = (m) => (g.meshes[m].primitives || []).reduce((s, p) => {
    if (p.mode !== undefined && p.mode !== 4) return s;
    const a = p.indices !== undefined ? g.accessors[p.indices] : g.accessors[p.attributes.POSITION];
    return s + a.count / 3;
  }, 0);
  return (g.nodes || []).reduce((s, n) => s + (n.mesh !== undefined ? porMalla(n.mesh) : 0), 0);
}

function revisar(carpeta, prefijo, nodo, topes = {}) {
  console.log(`— ${prefijo}`);
  const malos = [], niveles = {}, mats = {};
  for (const nivel of Object.keys(PRESUPUESTO)) {
    const ruta = resolve(RAIZ, carpeta, `${prefijo}-${nivel}.glb`);
    if (nivel === "deluxe" && !existsSync(ruta)) { console.log("deluxe: todavía no existe; se compara contra alta"); continue; }
    const g = leerGlb(ruta), kb = statSync(ruta).size / 1024, tri = triangulos(g);
    niveles[nivel] = esqueleto(g, nodo);
    mats[nivel] = materiales(g);
    const maxKb = topes[nivel] ?? PRESUPUESTO[nivel][0], maxTri = PRESUPUESTO[nivel][1];
    console.log(`${nivel}: ${Object.keys(niveles[nivel]).length} nodos, ${Math.round(tri)} triángulos (≤ ${maxTri}), ` +
      `${kb.toFixed(0)} KB (≤ ${maxKb})`);
    if (kb > maxKb) malos.push(`${nivel}: ${kb.toFixed(0)} KB > ${maxKb}`);
    if (tri > maxTri) malos.push(`${nivel}: ${tri} triángulos > ${maxTri}`);
  }
  const tope = niveles.deluxe ? "deluxe" : "alta", ref = niveles[tope];
  for (const nivel of ["ligera", "alta"]) {
    const n = niveles[nivel];
    for (const k of Object.keys(ref)) {
      if (!(k in n)) malos.push(`${nivel}: falta el nodo ${k}`);
      else if (n[k] !== ref[k]) malos.push(`${nivel}: ${k} difiere\n    ${tope} ${ref[k]}\n    ${nivel} ${n[k]}`);
    }
    for (const k of Object.keys(n)) if (!(k in ref)) malos.push(`${nivel}: nodo ${k} que ${tope} no tiene`);
    for (const [m, ex] of Object.entries(mats[nivel])) {
      if (!(m in mats[tope])) malos.push(`${nivel}: material ${m} que ${tope} no tiene`);
      else if (ex !== mats[tope][m]) malos.push(`${nivel}: material ${m} con otros extras\n    ${tope} ${mats[tope][m]}\n    ${nivel} ${ex}`);
    }
  }
  if (!Object.keys(ref).length) malos.push(`${tope} sin nodos del esqueleto`);
  if (malos.length) {
    console.log("MAL:\n  " + malos.join("\n  "));
    return false;
  }
  console.log(`TODO BIEN: ${Object.keys(ref).length} nodos con el mismo padre, pivote y extras, y materiales con los mismos extras, en ${Object.keys(niveles).length} niveles`);
  return true;
}

// self-check del comparador: un pivote movido 2 µm se nota, 0.2 µm no
{
  const g = (x) => ({ nodes: [{ name: "microscopio", children: [1] }, { name: "micro_a", translation: [x, 0, 0] }] });
  const a = esqueleto(g(0.1)).micro_a, b = esqueleto(g(0.100002)).micro_a, c = esqueleto(g(0.1000002)).micro_a;
  if (a === b || a !== c) throw new Error("revisar-niveles: el comparador de pivotes no distingue 1 µm");
}
const DIRECTO = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);   // otras pruebas importan sus funciones
const lista = ARG.length ? [[ARG[0], ARG[1], ...(INSTRUMENTOS.find((i) => i[1] === ARG[1])?.slice(2) ?? [ARG[1]])]] : INSTRUMENTOS;
if (DIRECTO && !lista.map((i) => revisar(...i)).every(Boolean)) process.exit(1);
