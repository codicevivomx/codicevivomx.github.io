// Cuánto se mete la piel en cada control del microscopio, en mm: node medir-posturas.mjs [id …]      (sin Chrome; unos segundos)
// Cada postura de interactivos/manos/posturas.json, con las dos manos, la malla alta y la ligera (de la mano y del microscopio) y la mano girada sobre el eje.
// Se miden los vértices de la piel y de las uñas, y además la mitad de cada orilla y el centro de cada triángulo. Sale con 1 si algo pasa de TOPE.
import { cargar, dentro, distancia, gira, mano, triangulos, THREE, DEDOS } from "./mano-en-node.mjs";
import { CONTROLES, ESCALA, PLATINA_MIN, alSoltar, platinaAbajo, sinPlatina } from "./controles.mjs";
const deQuien = (/** @type {any} */ H) => { let l = /** @type {any[]} */ (null); return () => { if (l) return l; const n = H.posar({}).length / 3, de = Object.fromEntries(["pulgar", "indice"].map((d) => [d, H.deDedo(d)])), q = (/** @type {number} */ k) => (de.pulgar.has(k) ? "pulgar" : de.indice.has(k) ? "indice" : null); l = [...Array.from({ length: n }, (_, k) => q(k)), ...H.medios.map((/** @type {number[]} */ m) => { const f = q(m[0]); return m.every((k) => q(k) === f) ? f : null; })]; return l; }; };
const { giroEn, MANO_PERSONAJE } = await import("../../../interactivos/manos/personaje.js"), { default: DATOS } = await import("../../../interactivos/manos/posturas.json", { with: { type: "json" } });
const VUELTAS = (process.env.VUELTAS || "-20,0,20").split(",").map((g) => +g / 57.3), TOPE = 0.8, ids = process.argv.slice(2).filter((a) => CONTROLES[a]), micros = /** @type {any} */ ({}); let mal = 0;
/** dónde queda la mano en el mundo. La izquierda va en espejo */
export function lugar(/** @type {string} */ id, /** @type {string} */ lado, vuelta = 0) {
  const C = CONTROLES[id], s = lado === "izq" ? -1 : 1, en = (/** @type {number[]} */ v) => [v[0] * s, v[1], v[2]], P = DATOS.posturas[id];
  return { centro: en(C.centro), q: giroEn(id, { eje: en(C.eje), desde: en(P.desde), lado, vuelta: vuelta * s }).toArray() };
}
for (const n of ["personaje", "personaje-ligera"]) { let suyas = /** @type {any} */ ({}); (await cargar(`interactivos/manos/${n}.glb`)).traverse((/** @type {any} */ o) => { if (o.userData.poses) suyas = o.userData.poses; }); for (const id in DATOS.posturas) if (suyas[id] || !suyas.girar) { console.log(`FALLA «${id}» ya es una postura de ${n}.glb: otro nombre`); mal++; } }
for (const nivel of ["alta", "ligera"]) {
  const H = /** @type {any} */ (await mano(nivel, { densa: true })), micro = (micros[nivel] = await cargar(`interactivos/microscopio-demo/microscopio-${nivel}.glb`)), N = (/** @type {string} */ n) => micro.getObjectByName(n), rev0 = N("micro_revolver").quaternion.clone(); H.dedos = deQuien(H); H.reposo = H.posar({}).slice();
  for (const id of ids.length ? ids : Object.keys(CONTROLES).filter((k) => !["molde", "modelo", "gotea", "hoja", "carro_izq"].some((x) => x in CONTROLES[k]))) for (const lado of ["izq", "der"]) {
    if ((id === "girar_grande" && lado === "der") || (id === "girar_grande_der" && lado === "izq")) { console.log(`—     ${id} ${lado} no se usa: la platina no es igual de los dos lados y cada mano lleva la suya`); continue; }
    if (id === "senalar" && lado === "izq") { console.log("—     senalar      izq no se usa: el interruptor está a la derecha y la izquierda tendría que entrar por detrás"); continue; }
    if (CONTROLES[id].uno && lado === "izq") { console.log(`—     ${id} izq no se usa: está a la derecha del instrumento`); continue; }
    const C = CONTROLES[id], S = H.posar(DATOS.posturas[id].giros), sg = lado === "izq" ? 1 : -1, p0 = MANO_PERSONAJE.puntos[id], piel = /** @type {number[][]} */ ([]); let peor = 0, donde = "", otro = 0, donde2 = "", toca = /** @type {Record<string, number>} */ ({});
    const v = (/** @type {number} */ k) => [S[k * 3], S[k * 3 + 1], S[k * 3 + 2]]; for (let k = 0; k < S.length / 3; k++) piel.push(v(k)); for (const l of H.medios) { const q = [0, 0, 0]; for (const k of l) for (let e = 0; e < 3; e++) q[e] += S[k * 3 + e] / l.length; piel.push(q); }
    const casos = /^girar_(grande|chico|perilla|carro)/.test(id) ? VUELTAS.map((g) => ({ g, r: 0 })) : id === "girar_orilla" ? [0, 0.52, 1.05].map((r) => ({ g: 0, r })) : [{ g: 0, r: 0 }];
    for (const { g, r } of casos) {
      N("micro_revolver").quaternion.copy(rev0).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), r)); micro.updateMatrixWorld(true);
      const L = lugar(id, lado, g), W = piel.map((p) => { const w = gira(L.q, [(p[0] - p0[0]) * sg * ESCALA, (p[1] - p0[1]) * ESCALA, (p[2] - p0[2]) * ESCALA]); return [w[0] + L.centro[0], w[1] + L.centro[1], w[2] + L.centro[2]]; });
      W.forEach((w, k) => { const d = ((C.viaja ? -PLATINA_MIN : 0) - w[1]) * 1000; if (d > otro && k < S.length / 3 && H.reposo[k * 3 + 1] > -0.022) { otro = d; donde2 = `la mesa, vuelta ${Math.round(g * 57.3)}°`; } });      // la palma y los dedos; el antebrazo sí sale de abajo
      const a = [0, 1, 2].map((e) => W.reduce((m, w) => Math.min(m, w[e]), 9)), b = [0, 1, 2].map((e) => W.reduce((m, w) => Math.max(m, w[e]), -9));
      for (const [que, nodos, salvo] of /** @type {[string, any, string[]][]} */ ([["control", C.control, C.salvo || []], ...C.resto.map((/** @type {string} */ n) => [n, [n], C.salvo_resto || []]), ...(C.viaja ? C.resto.filter((/** @type {string} */ n) => n !== "micro_platina").map((/** @type {string} */ n) => [`${n} con la platina abajo`, sinPlatina(triangulos([N(n)])), []]) : []), ...(id === "laminilla" ? alSoltar(N).map(([n, T]) => [n, T, []]) : []), ...(C.resto.includes("micro_platina") && !C.viaja ? [["platina abajo", ["micro_platina"], []]] : [])])) {
        const T = que === "platina abajo" ? platinaAbajo(triangulos(nodos.map(N))) : Array.isArray(nodos) ? triangulos(nodos.map(N), false, salvo) : nodos; if (!T.length) continue; const c = [0, 1, 2].map((e) => { let m = 9, x = -9; for (let t = e; t < T.length; t += 3) { m = Math.min(m, T[t]); x = Math.max(x, T[t]); } return [m, x]; }); if (que !== "control" && c.some(([m, x], e) => m > b[e] || x < a[e])) continue;
        if (id === "laminilla" && que === "control") { const D = H.dedos(), [mx, my, mz] = c; W.forEach((w, k) => { const f = D[k]; if (!f || w[0] < mx[0] || w[0] > mx[1] || w[1] < my[0] - 4e-4 || w[1] > my[1] + 4e-4) return; const d = (f === "pulgar" ? mz[1] - w[2] : w[2] - mz[0]) * 1000; if (d > peor) { peor = d; donde = f; } }); }      // mide 1.2 mm: por la distancia, un dedo que la cruzara parecería meterse 0.6. Se mide desde su canto
        else W.forEach((w) => { if (c.some(([m, x], e) => w[e] < m || w[e] > x)) return; if (!dentro(T, w)) return; const d = distancia(T, w) * 1000; if (que === "control") { if (d > peor) { peor = d; donde = `vuelta ${Math.round(g * 57.3)}°`; } } else if (d > otro) { otro = d; donde2 = `${que}, vuelta ${Math.round((g || r) * 57.3)}°`; } });
        if (que === "control" && !g && !r) for (const d of DEDOS) { let m = 0.03; for (let k = 0; k < S.length / 3; k += 1) { const t = cercaDe(H, S, k, d); if (t) m = Math.min(m, dentro(T, W[k]) ? 0 : distancia(T, W[k], m)); } if (m < 0.002) toca[d] = +(m * 1000).toFixed(1); }
      }
    }
    const bien = peor <= TOPE && otro <= TOPE; if (!bien) mal++;
    console.log(`${bien ? "ok   " : "FALLA"} ${id.padEnd(12)} ${lado} ${nivel.padEnd(6)} se mete ${peor.toFixed(2)} mm en el control${donde ? ` (${donde})` : ""} · ${otro.toFixed(2)} mm en lo demás${donde2 ? ` (${donde2})` : ""} · tocan: ${Object.entries(toca).map(([d, m]) => `${d} ${m}`).join(", ") || "ninguno"}`);
  }
}
function cercaDe(/** @type {any} */ H, /** @type {Float64Array} */ S, /** @type {number} */ k, /** @type {string} */ dedo) { H.punta ||= {}; const L = (H.punta[dedo] ||= H.deDedo(dedo)); return L.has(k); }
process.exitCode = mal ? 1 : 0;
