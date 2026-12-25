// La mano se hace transparente sola: la regla (kit/mano-clara.js). En node, sin navegador ni semáforo. uso: node probar-mano-clara.mjs
import { crearClaridad, entreSegmentos, tapado } from "../../../interactivos/kit/mano-clara.js";
let mal = 0; const ok = (c, t) => { if (!c) mal++; console.log(c ? "  ok " : "  MAL", t); };
const OJO = [0, 0.3, 0.6], AGUA = { x: 0, y: 0.1, z: 0, radio: 0.02 }, ESCALA = { de: [0, 0.02, 0.015], a: [0, 0.2, 0.015], radio: 0.01, lee: true };
// una mano de cinco dedos y palma, con la punta del índice en p y la muñeca hacia abajo y a la derecha
const mano = (p) => [0, 1, 2, 3, 4].map((i) => ({ a: [p[0] + 0.02 * i, p[1], p[2]], b: [p[0] + 0.02 * i + 0.03, p[1] - 0.08, p[2] + 0.04], r: 0.009 })).concat({ a: [p[0] + 0.05, p[1] - 0.09, p[2] + 0.05], b: [p[0] + 0.09, p[1] - 0.15, p[2] + 0.08], r: 0.03 });
const medio = (k) => OJO.map((v, i) => v + ([AGUA.x, AGUA.y, AGUA.z][i] - v) * k);

console.log("== 1 · cuándo estorba");
{
  const s = entreSegmentos([0, 0, 0], [1, 0, 0], [0.25, 1, -1], [0.25, 1, 1]); ok(Math.abs(s.d - 1) < 1e-12 && Math.abs(s.s - 0.25) < 1e-12, "distancia entre dos segmentos");
  ok(tapado(OJO, AGUA, mano(medio(0.7).map((v, i) => v + [-0.02, 0.03, 0][i]))) > 0.4, "entre los ojos y el agua: estorba"); ok(tapado(OJO, AGUA, mano([0.12, 0.1, 0.05])) === 0, "a un lado: no");
  ok(tapado(OJO, AGUA, mano([0, 0.08, -0.08])) === 0, "detrás del agua: no"); ok(tapado(OJO, AGUA, []) === 0 && tapado(OJO, { x: NaN, y: 0, z: 0 }, mano(medio(0.7))) === 0, "sin mano, o con un dato que no sirve, no hace nada");
  const t = tapado(OJO, ESCALA, mano([-0.03, 0.12, 0.05])); ok(t > 0.05 && t < 1, `de una escala dice cuánto tapa (${t.toFixed(2)})`);
}
console.log("== 2 · suave y sin parpadeo");
{
  const C = crearClaridad(); let brinco = 0, a = 0; for (let i = 0; i < 60; i++) { const v = C.paso(1 / 60, 0.6); brinco = Math.max(brinco, v - a); a = v; } ok(a === 1 && brinco < 0.15, `se aclara sin brincos (${brinco.toFixed(2)} por cuadro, a lo más)`);
  for (let i = 0; i < 60; i++) C.paso(1 / 60, 0); ok(C.valor === 0 && C.cambios === 2, "al quitarse, vuelve"); const Q = crearClaridad(); for (let i = 0; i < 600; i++) Q.paso(1 / 60, 0.15 + 0.14 * Math.sin(i * 1.7)); ok(Q.cambios <= 1, `temblando en la orilla no parpadea (${Q.cambios} cambios en 10 s)`);
  const X = crearClaridad(); for (let i = 0; i < 600; i++) X.paso(1 / 60, i % 2 ? 1 : 0); ok(X.cambios <= 1, `aunque entre y salga en cada cuadro (${X.cambios} cambios en 10 s)`);
  const L = crearClaridad(); for (let i = 0; i < 30; i++) L.paso(1 / 60, 0.1, { lee: true }); const N = crearClaridad(); for (let i = 0; i < 30; i++) N.paso(1 / 60, 0.1); ok(L.valor === 1 && N.valor === 0, "leyendo una escala basta con tapar un poco");
  const P = crearClaridad(); for (let i = 0; i < 60; i++) P.paso(1 / 60, 1); let n = 0; while (P.paso(1 / 60, 1, { peligro: true }) > 0) n++; ok(n <= 6, `en peligro deja de ser transparente en ${n + 1} cuadros`); for (let i = 0; i < 60; i++) P.paso(1 / 60, 1, { peligro: true }); ok(P.valor === 0, "y se queda sólida mientras dure");
  const f = [30, 60, 120].map((hz) => { const q = crearClaridad(); for (let i = 0; i < hz * 0.2; i++) q.paso(1 / hz, 1); return q.valor; }); ok(Math.max(...f) - Math.min(...f) < 0.12, "igual a 30, 60 y 120 cuadros");
}
{ const M = mano(medio(0.7)), t = performance.now(); for (let i = 0; i < 2000; i++) { tapado(OJO, AGUA, M); tapado(OJO, ESCALA, M); } const ms = (performance.now() - t) / 2000; ok(ms < 0.1, `cuesta ${(ms * 1000).toFixed(0)} µs por cuadro`); }
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); process.exit(mal ? 1 : 0);
