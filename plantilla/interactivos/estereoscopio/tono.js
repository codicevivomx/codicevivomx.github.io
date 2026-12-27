// El tono del instrumento, en un solo lugar: cuerpo blanco frío y contorno gris azulado muy oscuro (mismo tono que propone A para todas las piezas).
// El .glb conserva los colores con que se modeló; aquí se cambian al leerlo, antes de que Tlahcuilo los pinte.
export const TONO = { cuerpo: "F1F4F9", contorno: "#1B2433", placa: "#f2f4f8", sombra: [0.62, 0.67, 0.76] };
const FRIOS = /** @type {Record<string, string>} */ ({
  FFF4D6: TONO.cuerpo,        // cuerpo
  FFFAEE: "FBFCFE",           // cantos del cuerpo
  F4F1E8: "F2F4F8",           // cara blanca de la placa
  F1F0EA: "F2F4F8", CDBE98: "C3CAD6",      // grabados
});
/** @param {any} raiz la escena recién leída del .glb */
export function enfriar(raiz) {
  raiz.traverse((/** @type {any} */ o) => { const x = o.material?.userData; if (x && FRIOS[x.cv_hex]) x.cv_hex = FRIOS[x.cv_hex]; });
}
// La luz del kit es un poco amarilla (kit/npr.js: × 1.03, 1, 0.93). Se descuenta aquí para que el cuerpo iluminado salga del tono de arriba y no gris cálido.
const LUZ_KIT = [1.03, 1, 0.93];
/** @param {any} u los uniforms del material del cuerpo */
export function alFrio(u) {
  if (u.uColor.value.cvFrio) return; u.uColor.value.cvFrio = true;      // el material se comparte entre mallas: una sola vez
  const c = u.uColor.value; c.setRGB(Math.min(1, c.r / LUZ_KIT[0]), c.g / LUZ_KIT[1], Math.min(1, c.b / LUZ_KIT[2]));
  u.uSombra.value.fromArray(TONO.sombra.map((x, i) => x * LUZ_KIT[i])); u.uLuz.value = 1;
}
