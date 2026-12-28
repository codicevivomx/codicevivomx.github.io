// La transparencia por zonas de la mano azul (kit/mano-zonas.js). En node, sin navegador ni turno. uso: node probar-mano-zonas.mjs
import { crearZonas, REGLA_ZONAS } from "../../../interactivos/kit/mano-zonas.js";
let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { if (!c) mal++; console.log(c ? "  ok " : "  MAL", t); };
const cosa = (/** @type {string} */ id, /** @type {number} */ tapa, mas = {}) => ({ id, tapa, a: [10, 10], b: [10, 90], r: 12, ...mas }), DT = 1 / 60;
/** @param {any} Z @param {(i: number) => any[]} f */
const corre = (Z, f, n = 90, o = {}) => { let r = null, brinco = 0; const W = /** @type {Record<string, number>} */ (Object.fromEntries(Z.lugares.map((/** @type {any} */ l) => [l.id, l.w]))); for (let i = 0; i < n; i++) { r = Z.paso(DT, f(i), o); for (const z of r.zonas) if (z.id) { brinco = Math.max(brinco, Math.abs(z.w - (W[z.id] || 0))); W[z.id] = z.w; } } return { ...r, brinco, de: (/** @type {string} */ id) => r.zonas.find((/** @type {any} */ z) => z.id === id)?.w || 0 }; };

console.log("== 1 · solo lo que estorba");
{
  const Z = crearZonas(), r = corre(Z, () => [cosa("escala", 0.4), cosa("lugar", 0), cosa("lleva", 1, { fuera: true })]);
  ok(r.de("escala") === 1 && r.de("lleva") === 1 && r.de("lugar") === 0, "se aclara lo tapado y lo demás no"); ok(r.toda === 0, "la mano completa se queda azul"); ok(r.brinco < 0.15, `sin brincos (${r.brinco.toFixed(2)} por cuadro, a lo más)`);
  const q = corre(Z, () => [cosa("escala", 0), cosa("lugar", 0), cosa("lleva", 1, { fuera: true })]); ok(q.de("escala") === 0 && q.de("lleva") === 1, "al quitarse de la escala, vuelve solo esa zona");
}
console.log("== 2 · completa");
{
  ok(corre(crearZonas(), () => [cosa("escala", 0)], 90, { leer: true }).toda === 1, "si el paso es de leer"); ok(corre(crearZonas(), () => [cosa("escala", 1), cosa("lugar", 0.9)]).toda === 1, "si tapa casi todo");
  ok(corre(crearZonas(), () => [cosa("escala", 1), cosa("lugar", 0.3), cosa("lleva", 1, { fuera: true }), cosa("dedo", 1, { fuera: true })]).toda === 0, "lo que lleva y el dedo no cuentan para eso");
}
console.log("== 3 · tres a lo más, por importancia");
{
  const Z = crearZonas(), L = ["dedo", "lleva", "lugar", "escala"]; corre(Z, () => L.slice(0, 3).reverse().map((x) => cosa(x, 0.6))); const r = corre(Z, () => [...L].reverse().map((x) => cosa(x, 0.6)), 180);
  ok(r.zonas.length === REGLA_ZONAS.max && r.de("escala") === 1 && r.de("dedo") === 0, "si llega algo más importante, se va la que menos importa"); ok(r.brinco < 0.15, `y el cambio es suave (${r.brinco.toFixed(2)})`);
}
console.log("== 4 · no parpadea");
{
  const Z = crearZonas(); let cambios = 0, antes = 0, sube = 0; for (let i = 0; i < 1200; i++) { const w = Z.paso(DT, [cosa("escala", 0.1 + 0.09 * Math.sin(i * 1.7))]).zonas.find((z) => z.id === "escala")?.w || 0, s = Math.sign(w - antes); if (s && s !== sube) { cambios++; sube = s; } antes = w; }
  ok(cambios <= 1, `temblando en la orilla (${cambios} cambios en 20 s)`); const f = [30, 60, 120].map((hz) => { const q = crearZonas(); let w = 0; for (let i = 0; i < hz * 0.2; i++) w = q.paso(1 / hz, [cosa("e", 1), cosa("o", 0), cosa("p", 0)]).zonas[0].w; return w; }); ok(Math.max(...f) - Math.min(...f) < 0.12, "igual a 30, 60 y 120 cuadros");
  corre(Z, () => [cosa("escala", 1)]); Z.reiniciar(); ok(Z.lugares.every((l) => !l.id && !l.w), "al irse la mano, empieza de cero");
}
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); process.exit(mal ? 1 : 0);
