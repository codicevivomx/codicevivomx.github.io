// Los colores de la casa para los instrumentos (Gato, 25 dic 2026): cuerpo blanco frío y contorno gris azulado muy oscuro.
// Reemplaza al crema y al sepia. Solo cambian el cuerpo y el contorno: metal, madera, hule, cerillos, vidrio y mesa siguen con su color.
// La portada de la muestra no pasa por aquí: trae su propio perfil y su propia tinta (perfil.instrumento solo lo pone Tlahcuilo).
export const TINTA_FRIA = "#1B2433";
/** luz: 1.9 pide la luz sin amarillo (npr.js); sombra: cuánto baja cada canal del lado oscuro
 * @typedef {{ hex: string, sombra?: number[], plano?: boolean }} Pintura */
const SUAVE = [0.62, 0.67, 0.76], MARCADA = [0.5, 0.56, 0.68];      // la balanza es de barras delgadas: con la suave se perdía contra el fondo claro
const CUERPO = "F1F4F9", CANTO = "FBFCFE";
/** @type {[RegExp, Pintura][]} por el nombre del material en el modelo */
const PINTURAS = [
  [/^crema_toon$/, { hex: CUERPO, sombra: SUAVE }], [/^crema_gastado$/, { hex: CANTO, sombra: SUAVE }],
  [/(^|_)(arena_toon|gris_cuerpo)$/, { hex: CUERPO, sombra: MARCADA }], [/(^|_)(arena|gris_cuerpo)_gastado$/, { hex: CANTO, sombra: MARCADA }],
  [/^placa_blanca$/, { hex: "F2F4F8", sombra: SUAVE }],      // la placa del estereoscopio
  [/^etiqueta_aceite$/, { hex: CANTO, sombra: SUAVE }],
  [/^(esmerilado|muestra_porcelana)$/, { hex: "EEF2F7", sombra: SUAVE }],      // la etiqueta de la laminilla y el crisol de la balanza
  [/^grabado_marca$/, { hex: "2A3242", plano: true }],
  [/^balanza_tarjeta_fiel$/, { hex: "C6D5E8", sombra: MARCADA }],
];
/** @param {string} nombre @param {any} perfil @returns {Pintura | null} */
export function pintura(nombre, perfil) {
  if (perfil && !perfil.instrumento) return null;
  if (nombre === "crema_gastado" && perfil && !perfil.conCrema) return null;      // en el mechero ese material es la caja de cerillos
  return PINTURAS.find(([r]) => r.test(nombre))?.[1] || null;
}
/** Lo que cambia por su lugar y no por su material: la tarjeta donde se lee el fiel era blanca sobre el poste blanco; así lleva tono y contorno.
 * @param {string} nodo @param {any} m @returns {any} */
export const enSuLugar = (nodo, m) => (nodo === "balanza_escala_cero" && /(^|_)grabado_blanco$/.test(m.name) ? { name: "balanza_tarjeta_fiel", userData: { ...m.userData, cv_tipo: "toon", cv_parejo: 1 } } : m);
