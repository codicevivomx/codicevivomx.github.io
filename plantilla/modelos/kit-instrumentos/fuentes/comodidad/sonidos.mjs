// Regla 10 · cada objeto, su sonido (11 dic; se perdió el 17 y regresó el 27). El banco dice de qué objeto es cada grabación («origen»). Si ese objeto ya tiene la suya y suena la de otro, falla.
// Si nadie ha grabado la suya, no es falla: se avisa cuáles prestan, para que Gato los oiga. Si un sonido se parece o gusta, no se puede saber aquí.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { elegir } from "../../../../interactivos/kit/caquiztli-nucleo.js";
import { BANCO } from "../../../../interactivos/kit/sonidos/banco.js";
import { EVENTOS } from "../../../../interactivos/kit/sonidos/eventos.js";
import { VETOS } from "../../../../interactivos/kit/sonidos/vetos.js";

const base = (/** @type {string} */ x) => x.replace(/-(molde|modelo|demo)$/, "");
/** @param {Record<string, string>} eventos los de la pieza, «pieza/cosa.hecho» @param {{ archivo: string, origen: string }[]} banco @param {Record<string, any>} suenan lo que eligió Caquiztli */
export function ajenos(eventos, banco, suenan) {
  const de = Object.fromEntries(banco.map((b) => [b.archivo, b.origen])), mal = /** @type {string[]} */ ([]), presta = /** @type {string[]} */ ([]);
  for (const e of Object.keys(eventos)) { const [pieza, resto] = e.split("/"), cosa = `${base(pieza)}/${resto.split(".")[0]}`, o = de[suenan[e]?.archivo]; if (!o || o === cosa) continue; if (banco.some((b) => b.origen === cosa)) mal.push(`«${resto}» suena a ${o.replace("/", ", ")}`); else if (o.split("/")[0] !== base(pieza)) presta.push(`«${resto}» de ${o.replace("/", ", ")}`); }
  return { mal, presta };
}
/** @param {{ id: string, dir: string }} o @returns {{ regla: number, dice: string, ver?: boolean }[]} */
export function revisar({ id, dir }) {
  const E = /** @type {Record<string, string>} */ ({}), P = new Set([id]); for (const f of readdirSync(dir)) if (f.endsWith(".js")) for (const m of readFileSync(join(dir, f), "utf8").matchAll(/crearSonido\(\{\s*pieza:\s*"([\w-]+)"/g)) P.add(m[1]);
  for (const [e, d] of Object.entries(EVENTOS)) if (P.has(e.split("/")[0])) E[e] = d; const f = join(dir, `${id}.json`); if (existsSync(f)) for (const [k, d] of Object.entries(JSON.parse(readFileSync(f, "utf8")).sonidos?.eventos || {})) E[`${id}/${k}`] = /** @type {string} */ (d);
  if (!Object.keys(E).length) return []; const { mal, presta } = ajenos(E, BANCO, elegir(E, BANCO, VETOS));
  return [...(mal.length ? [{ regla: 10, dice: `tienen su grabación y suena la de otro objeto: ${mal.join(", ")}` }] : []), ...(presta.length ? [{ regla: 10, ver: true, dice: `sin grabación propia, suenan prestados: ${presta.join(", ")}` }] : [])];
}
