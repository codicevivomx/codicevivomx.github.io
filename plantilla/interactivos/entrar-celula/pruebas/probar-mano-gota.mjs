// La gota de «Entrar a la célula» en la mano de Maitl. En node, sin turno.
//   node plantilla/interactivos/entrar-celula/pruebas/probar-mano-gota.mjs
import { crearManoGota } from "../mano-gota.js";
let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const casa = [216, 860], arriba = [216, 190], dt = 1 / 60;
const nueva = () => { const av = /** @type {string[]} */ ([]); return { av, G: crearManoGota({ casa: () => casa, arriba: () => arriba, alLlegar: () => av.push("arriba"), alVolver: () => av.push("casa") }) }; };
const corre = (/** @type {any} */ G, /** @type {number} */ s) => { let peor = 0, a = G.ver(); for (let t = 0; t < s; t += dt) { G.paso(dt); const b = G.ver(); peor = Math.max(peor, Math.hypot(b.x - a.x, b.y - a.y)); a = b; } return peor; };
const junto = (/** @type {any} */ G, /** @type {number[]} */ p, tol = 2) => Math.hypot(G.ver().x - p[0], G.ver().y - p[1]) < tol;
{ const { G, av } = nueva(); ok(junto(G, casa) && !G.enMano, "empieza en su lugar"); G.sola(); const q = corre(G, 0.9); ok(junto(G, arriba) && av.join() === "arriba" && !G.enMano, `con el botón sube sola y avisa una vez (${av.join()})`); ok(q < 40, `sin brincos (${q.toFixed(0)} px en el cuadro más largo)`); ok(!G.tomar(), "ya arriba no se vuelve a tomar"); G.poner("casa"); ok(junto(G, casa) && G.donde === "casa", "y para la siguiente hay otra gota abajo"); }
{ const { G, av } = nueva(); G.tomar(); for (let i = 0; i <= 20; i++) { G.dedo(216 + i * 4, 860 - i * 25); corre(G, dt); } corre(G, 0.1); ok(junto(G, [296, 360], 4), `sigue al dedo (${G.ver().x.toFixed(0)}, ${G.ver().y.toFixed(0)})`); ok(G.dejar() === "arriba", "si subió bastante, al soltarla se va afuera"); corre(G, 0.9); ok(junto(G, arriba) && av.join() === "arriba", "y llega"); }
{ const { G, av } = nueva(); G.tomar(); G.dedo(230, 800); corre(G, 0.2); ok(G.dejar() === "casa", "si apenas la movió, regresa"); const q = corre(G, 0.9); ok(junto(G, casa) && av.join() === "casa" && q < 40, "por un camino, a su lugar"); G.sola(); corre(G, 0.9); ok(av.at(-1) === "arriba", "y se puede volver a llevar"); }
{ const { G, av } = nueva(); G.sola(); for (let i = 0; i < 20; i++) G.paso(1 / 8); ok(av.join() === "arriba", "a pocos cuadros por segundo también llega"); ok(!G.revisar().length, `Maitl no reporta nada raro ${G.revisar().join(" · ")}`); }
console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
