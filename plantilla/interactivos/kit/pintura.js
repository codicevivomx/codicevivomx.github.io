// Los colores de la casa para los instrumentos (Gato, 25 dic 2026): cuerpo blanco frío y contorno gris azulado muy oscuro.
// Reemplaza al crema y al sepia. Cambian el cuerpo, el contorno, los brazos de la balanza y el metal del
// mechero y su llave (gris apenas frío, sin beige; sigue siendo metal). Madera, hule, cerillos, vidrio y mesa siguen con su color.
// La portada de la muestra no pasa por aquí: trae su propio perfil y su propia tinta (perfil.instrumento solo lo pone Tlahcuilo).
import { suave } from "./pintura-suave.js";
export const TINTA_FRIA = "#1B2433";
/** luz: 1.9 pide la luz sin amarillo (npr.js); sombra: cuánto baja cada canal del lado oscuro
 * @typedef {{ hex: string, sombra?: number[], plano?: boolean }} Pintura */
const SUAVE = [0.62, 0.67, 0.76], MARCADA = [0.5, 0.56, 0.68];      // la balanza es de barras delgadas: con la suave se perdía contra el fondo claro
const IGUAL = [1, 1, 1];      // el mismo tono en luz y en sombra: la tarjeta del fiel es chica y se lee, no se modela
const METAL = [0.66, 0.69, 0.74];      // la sombra de siempre es muy azul y sobre un gris neutro se leía morada
const CUERPO = "F1F4F9", CANTO = "FBFCFE";
/** @type {[RegExp, Pintura][]} por el nombre del material en el modelo; con o sin el nombre de la pieza delante (balanza_aluminio_mate) */
const PINTURAS = [
  [/^crema_toon$/, { hex: CUERPO, sombra: SUAVE }], [/^crema_gastado$/, { hex: CANTO, sombra: SUAVE }],
  [/(^|_)(arena_toon|gris_cuerpo)$/, { hex: CUERPO, sombra: MARCADA }], [/(^|_)(arena|gris_cuerpo)_gastado$/, { hex: CANTO, sombra: MARCADA }],
  [/(^|_)placa_blanca$/, { hex: "F2F4F8", sombra: SUAVE }],      // la placa del estereoscopio
  [/(^|_)aluminio_mate$/, { hex: CUERPO, sombra: MARCADA }],      // los tres brazos con números de la balanza
  [/(^|_)zinc_niquelado$/, { hex: "CDD1D6", sombra: METAL }], [/(^|_)collarin_(niquelado|moleteado)$/, { hex: "BCBFC4", sombra: METAL }],      // base, llave del gas y collarín: el mismo metal
  [/(^|_)aluminio_tubo$/, { hex: "CBCED2", sombra: METAL }], [/(^|_)acero_neutro$/, { hex: "999B9F", sombra: METAL }],
  [/^etiqueta_aceite$/, { hex: CANTO, sombra: SUAVE }],
  [/^(esmerilado|muestra_porcelana)$/, { hex: "EEF2F7", sombra: SUAVE }],      // la etiqueta de la laminilla y el crisol de la balanza
  [/^grabado_marca$/, { hex: "2A3242", plano: true }],
  [/^balanza_tarjeta_fiel$/, { hex: CUERPO, sombra: IGUAL }],
];
/** Con la pintura suave (kit/pintura-suave.js) cambian estos: los colores de Diseño @type {[RegExp, Pintura][]} */
const SUAVES = [[/^crema_toon$/, { hex: "EEF2F7" }], [/^crema_gastado$/, { hex: "E3E9F0" }], [/^metal_pintado$/, { hex: "DFE6EE" }], [/^metal_pintado_moleteado$/, { hex: "CFD8E2" }], [/negro_(mate|gastado)/, { hex: "2A313D" }],  [/(^|_)bastidor_oscuro$/, { hex: "AEADB3" }], [/^grabado_marca$/, { hex: "24344F", plano: true }]];
/** @param {string} nombre @param {any} perfil @returns {Pintura | null} */
export function pintura(nombre, perfil) {
  if (perfil && !perfil.instrumento) return null;
  if (nombre === "grabado_blanco" && !perfil) return { hex: "CFDCEC", plano: true };      // la balanza sin Tlahcuilo: ahí no se sabe el lugar, y la tarjeta del fiel salía crema
  if (nombre === "crema_gastado" && perfil && !perfil.conCrema) return null;      // en el mechero ese material es la caja de cerillos
  return (suave() && SUAVES.find(([r]) => r.test(nombre))?.[1]) || PINTURAS.find(([r]) => r.test(nombre))?.[1] || null;
}
/** El grosor del contorno de una parte (metros) en ligera y alta. La balanza va más marcada: en celular se perdía contra el fondo (Gato, 25 dic).
 * En ligera hay un punto por pixel y sus brazos, más delgados que un punto, salían punteados: de ahí el mínimo. En deluxe la tinta va en pantalla
 * y esto no se usa. De cerca lo limita TOPE_TINTA (npr.js). @param {string} nodo @param {number} g @param {string} nivel */
export const marcarContorno = (nodo, g, nivel) => (!/^balanza_/.test(nodo) ? g : nivel === "ligera" ? Math.max(g * 1.8, 0.0022) : g * 1.8);
/** Placas planas pegadas a otra pieza, por el nombre de su material: el contorno de siempre queda enterrado en esa pieza. Llevan un marco de tinta
 * de este ancho (metros), como el de las rayas impresas. En deluxe no: ahí la tinta en pantalla sí las rodea. @type {Record<string, number>} */
export const MARCO = { balanza_tarjeta_fiel: 0.0005 };
/** Lo que cambia por su lugar y no por su material: la tarjeta donde se lee el fiel era blanca sobre el poste blanco. Sigue blanca, sin sombra, y la
 * separa su contorno (coordinador, 26 dic: con tono azulado se leía como la sombra del poste).
 * @param {string} nodo @param {any} m @returns {any} */
export const enSuLugar = (nodo, m) => (nodo === "balanza_escala_cero" && /(^|_)grabado_blanco$/.test(m.name) ? { name: "balanza_tarjeta_fiel", userData: { ...m.userData, cv_tipo: "toon", cv_parejo: 0 } } : m);
