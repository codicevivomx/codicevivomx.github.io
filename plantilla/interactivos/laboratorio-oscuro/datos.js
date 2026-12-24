// Los datos de la muestra y la cuenta que decide qué se ve. Sin three: se prueba en node.
export const LUZ = { verde: "#00ff48", roja: "#ff0a08", azul: "#1030ff", blanca: "#fff6e8" };
// verificar con un libro de Física: los líquidos son colores de pantalla, no medidas de un colorante real
export const LIQUIDO = { izquierda: { nombre: "verde", color: "#16c95c" }, medio: { nombre: "rojo", color: "#e60808" }, derecha: { nombre: "amarillo", color: "#ffc400" } };
const lineal = (h) => [1, 3, 5].map((i) => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
/** Qué tan claro se ve un líquido con una luz, de 0 a 1 (luminancia de lo que regresa). */
export function claridad(liquido, luz) { const a = lineal(liquido), b = lineal(luz); return 0.2126 * a[0] * b[0] + 0.7152 * a[1] * b[1] + 0.0722 * a[2] * b[2]; }
// el porqué: OpenStax, College Physics, 26.3 (un objeto de un color con luz de otro se ve negro) y SEP, Aprende en Casa, secundaria 2.º, «¿Por qué vemos el color?»
export const TEXTOS = {
  busca: { titulo: "Aquí hay tres matraces. Búscalos.", texto: "Toca la mesa: ahí se prende la lámpara." },
  pregunta: { titulo: "¿De qué color es el líquido de en medio?", opciones: ["Negro", "Rojo", "Así no se puede saber"] },
  comprueba: { titulo: "Compruébalo", texto: ["Se ve negro, sí. ¿Lo será?", "¿Rojo? Con esta luz no se nota.", "¿Qué haría falta para saberlo?"], boton: "Cambiar a luz blanca" },
  porque: { titulo: "¡Era rojo!", dijiste: ["Dijiste negro: así se ve con luz verde.", "Dijiste rojo: ¡le atinaste!", "Tenías razón: con luz verde no se podía saber."], texto: "Ves un líquido por la luz que llega de él a tus ojos. El rojo casi no deja pasar ni regresa luz verde: por eso se veía negro.", modelo: "Es un modelo: la pantalla mezcla solo rojo, verde y azul." },
  libre: { titulo: "Prueba otra luz", texto: "¿Con cuál luz desaparece el verde?", dice: { verde: "Con luz verde desaparece el rojo. El verde y el amarillo se parecen.", roja: "¡Esa es! Con luz roja desaparece el verde. El rojo y el amarillo se parecen.", azul: "Con luz azul los tres se ven oscuros.", blanca: "Con luz blanca se ven los tres colores." } },
};
