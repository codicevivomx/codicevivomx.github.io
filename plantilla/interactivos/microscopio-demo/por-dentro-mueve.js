// Cómo se mueven las piezas de por-dentro-{ligera,alta,deluxe}.glb. Las usa la página y el medidor (modelos/microscopio/fuentes/medir-dentro.mjs): un solo lugar.
// Lo demás se mueve solo, porque cuelga de su parte (extras.cv_cuelga_de).
const VUELTA_CHICO = 0.0002, HOJA = { mayor: 9.2, menor: 1.4, perno: 13.8 };      // m por vuelta · mm: abertura más grande, más chica y distancia del perno al eje

/** pone cada grupo en la parte de la que cuelga @param {any} escena la del .glb @param {(n: string) => any} parte @returns {Record<string, any>} las piezas por nombre */
export function colgar(escena, parte) {
  const N = /** @type {Record<string, any>} */ ({}); escena.traverse((/** @type {any} */ o) => { if (o.name.startsWith("dentro_")) N[o.name] = o; });
  for (const o of Object.values(N)) if (o.userData.cv_cuelga_de) { const p = parte(o.userData.cv_cuelga_de); if (!p) throw new Error(`por dentro: falta ${o.userData.cv_cuelga_de}`); p.add(o); }
  return N;
}
/** giro de una hoja del iris (rad) con el diafragma en d, de 0 (cerrado) a 1 (abierto) */
export const giroHoja = (/** @type {number} */ d) => -2 * Math.asin((HOJA.mayor - HOJA.menor) * (1 - d) / (2 * HOJA.perno));
/** cuánto se abre la lámina del clic (rad). rev: E.revVis; encaja en los enteros */
export function giroLamina(/** @type {number[]} */ tabla, /** @type {number} */ rev) { const g = Math.abs(rev - Math.round(rev)) * 90, i = Math.min(tabla.length - 2, Math.floor(g)); return tabla[i] + (tabla[i + 1] - tabla[i]) * (g - i); }

/** @param {Record<string, any>} N lo que dio colgar() @param {{ micro: number, diafragma: number, rev: number, luz: boolean, resorte40?: number, resorte100?: number }} E micro en m; resorte: mm que se mete la punta */
export function mover(N, E) {
  const f = E.micro / VUELTA_CHICO * 2 * Math.PI, h = giroHoja(E.diafragma);
  N.dentro_chico_giro.rotation.x = f; N.dentro_chico_engrane.rotation.x = -f * 49 / 46; N.dentro_chico_corona_sale.rotation.x = f / 50;
  for (let i = 0; i < 10; i++) N[`dentro_iris_hoja_${i}`].rotation.set(0, h + i * Math.PI / 5, 0);      // los tres ejes: con solo y, las de atrás quedan volteadas
  N.dentro_clic_lamina.rotation.y = giroLamina(N.dentro_clic_lamina.userData.cv_giro, E.rev);
  N.dentro_interruptor_hoja.rotation.y = E.luz ? -0.28 : 0;
  for (const [n, q] of /** @type {[string, number][]} */ ([["40x", E.resorte40 || 0], ["100x", E.resorte100 || 0]])) { const r = N[`dentro_resorte_${n}`]; r.scale.y = 1 - q / r.userData.cv_largo_mm; }
}
