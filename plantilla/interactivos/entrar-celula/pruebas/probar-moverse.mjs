// El movimiento sin pantalla (node, sin turno): miles de empujones y toques al azar en todas las células moradas, llenas, a
// medio encoger, encogidas y mientras el volumen cambia. Nada debe cruzar una orilla y nadie debe quedarse atorado.
//   node plantilla/interactivos/entrar-celula/pruebas/probar-moverse.mjs [gestos por caso]
import { register } from "node:module";
const TRES = new URL("../../microscopio-demo/vendor/three.module.min.js", import.meta.url).href;
register("data:text/javascript," + encodeURIComponent(`export function resolve(s, c, n) { return s === "three" ? { url: ${JSON.stringify(TRES)}, shortCircuit: true } : n(s, c); }`));
const THREE = await import("three"), { celulas, dentroDe } = await import("../datos.js"), { crearCelula3D } = await import("../celula3d.js"), { crearMovimiento, MARGEN } = await import("../moverse.js");
const N = Number(process.argv[2] || 600); let mal = 0, r = 7; const az = () => (r = (r * 16807) % 2147483647) / 2147483647;
const revisa = (n, ok, d = "") => { if (!ok) mal++; console.log(`${ok ? "bien" : "MAL "} · ${n}${d !== "" ? " · " + d : ""}`); };
const dir = () => { const g = az() * 6.283, p = (az() - 0.5) * 2.7; return [g, p]; }, v = new THREE.Vector3();
for (const id of ["A", "B", "C", "D", "E", "G"]) {
  const c = crearCelula3D(celulas[id], { nivel: "ligera", vecinas: Object.values(celulas).filter((x) => x.id !== id).map((x) => ({ color: x.color, dentro: (a, b) => dentroDe(x.contorno, a, b) })) });
  for (const [caso, V0, dV, seco] of [["llena", 1, 0, false], ["a medias", 0.7, 0, false], ["encogida, en el hueco", 0.42, 0, true], ["encogida, adentro", 0.42, 0, false], ["el agua sale", 1, -0.12, false], ["el agua entra", 0.42, 0.12, true]]) {
    c.poner(V0); const M = crearMovimiento(c); M.en(M.centro(seco)); if (caso === "encogida, adentro") M.en(c.enEje(c.xMin + c.LARGO * 0.4, 0));
    let V = V0, va = 1, atorado = 0, afuera = 0, quietos = [0, 0], total = [0, 0], menor = 9, lejos = 0, pasa = 0;
    const corre = (s) => { let l = 0; for (let k = 0; k < s * 30; k++) { if (dV) { V += (dV * va) / 30; if (V < 0.42 || V > 1) { va = -va; V = Math.min(1, Math.max(0.42, V)); } c.poner(V); const f = M.fuera; M.membrana(); if (M.fuera !== f) pasa++; } l += M.paso(1 / 30); const p = M.pared(); menor = Math.min(menor, p); if (p < 0.6) afuera++; } return l; };
    for (let i = 0; i < N; i++) {
      const [yaw, pitch] = dir(); M.mira.yaw = yaw; M.mira.pitch = pitch; const toque = az() < 0.4 ? 1 : 0, de = M.ojo.clone(); total[toque]++;
      if (toque) M.toque(M.hacia(v).clone()); else M.pellizca(az() < 0.65 ? 3 : 1 / 3); corre(0.9); const l = de.distanceTo(M.ojo); lejos = Math.max(lejos, l);
      if (l < 1) { quietos[toque]++; let sale = false; for (const k of [3, 1 / 3]) { const e = M.ojo.clone(); M.pellizca(k); corre(0.9); if (e.distanceTo(M.ojo) > 1) { sale = true; break; } } if (!sale) atorado++; }
    }
    // y siempre se puede volver
    let tarda = 0; M.ve(M.centro(M.fuera), { que: "centro", mirar: null }); if (!dV) { for (; tarda < 9 && M.viaja; tarda += 0.1) corre(0.1); }
    const d = M.ojo.distanceTo(M.centro(M.fuera));
    revisa(`${id} · ${caso}`, !atorado && !afuera && !M.cruces && quietos[0] / total[0] < 0.03 && quietos[1] / total[1] < 0.06, `atorados ${atorado} · fuera ${afuera} · cruces ${M.cruces} · pellizcos quietos ${quietos[0]}/${total[0]} · toques quietos ${quietos[1]}/${total[1]} · pared a ${menor.toFixed(2)} µm${dV ? ` · la membrana pasó ${pasa}` : ` · regreso ${tarda.toFixed(1)} s, a ${d.toFixed(1)} µm`}`);
  }
}
// sin tocar nada mientras el agua sale: la membrana pasa sobre el ojo y la vista sigue de frente a la célula
for (const id of ["A", "B", "C", "D", "E", "G"]) {
  const c = crearCelula3D(celulas[id], { nivel: "ligera", vecinas: [] }); c.poner(1); const M = crearMovimiento(c); M.en(M.centro(false)); M.ve(M.centro(true), { v: 5, que: "paseo", espera: true }); let peor = 0;
  for (let k = 0; k < 30 * 14; k++) { c.poner(Math.max(0.43, 1 - k / 30 / 14)); M.membrana(); M.paso(1 / 30); peor = Math.max(peor, Math.abs(M.mira.yaw)); }
  revisa(`${id} · sin tocar nada, la vista no se voltea sola`, peor < 0.03, `${peor.toFixed(2)} rad · afuera ${M.fuera}`);
}
void MARGEN; console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
