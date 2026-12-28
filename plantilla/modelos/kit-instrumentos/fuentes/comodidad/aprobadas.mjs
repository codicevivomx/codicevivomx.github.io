// Regla 10: lo que Gato aprobó no se pierde. Lee docs/aprobadas-por-gato.json y busca cada parte donde dice que vive. Sin Chrome.
//   partes          aprobadas, con fecha y sus palabras: si una desaparece, «npm run revisar:piezas» y «npm run revisar:comodidad» fallan
//   por_confirmar   se busca igual, pero solo se avisa: Gato no la ha aprobado
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const FECHA = /^\d{4}-\d{2}-\d{2}$/;
export const leerAprobadas = (/** @type {string} */ repo) => { const f = join(repo, "docs", "aprobadas-por-gato.json"); return existsSync(f) ? JSON.parse(readFileSync(f, "utf8")) : {}; };

/** lo que falta de una parte @param {string} repo @param {any} p @returns {string[]} */
export function buscar(repo, p) {
  if (!Array.isArray(p.comprueba) || !p.comprueba.length) return ["no dice dónde vive («comprueba»)"];
  return p.comprueba.flatMap((/** @type {any} */ c) => {
    const f = join(repo, c.archivo || ""); if (!c.archivo || !existsSync(f)) return [`ya no está ${c.archivo}`];
    const t = c.dice?.length ? readFileSync(f, "utf8") : ""; return (c.dice || []).filter((/** @type {string} */ x) => !t.includes(x)).map((/** @type {string} */ x) => `${c.archivo} ya no trae «${x}»`);
  });
}

/** @param {string} repo carpeta del repositorio @param {any} [J] @returns {{ mal: { pieza: string, id: string, dice: string }[], avisos: { pieza: string, id: string, dice: string }[], sanas: number }} */
export function revisarAprobadas(repo, J = leerAprobadas(repo)) {
  const mal = /** @type {any[]} */ ([]), avisos = /** @type {any[]} */ ([]); let sanas = 0;
  for (const [id, p] of Object.entries(J.partes || {})) {
    const f = [...(!FECHA.test(p.fecha || "") || !String(p.dijo || "").trim() ? ["le falta la fecha o las palabras de Gato: sin eso no está aprobada"] : []), ...(p.pieza ? [] : ["no dice de qué pieza es"]), ...buscar(repo, p)];
    if (f.length) mal.push(...f.map((dice) => ({ pieza: p.pieza || "", id, dice: `«${p.que || id}», aprobado por Gato el ${p.fecha}: ${dice}` }))); else sanas++;
  }
  for (const [id, p] of Object.entries(J.por_confirmar || {})) avisos.push(...buscar(repo, p).map((dice) => ({ pieza: p.pieza || "", id, dice: `«${p.que || id}», por confirmar con Gato: ${dice.replace("ya no trae", "no trae")}` })));
  return { mal, avisos, sanas };
}
