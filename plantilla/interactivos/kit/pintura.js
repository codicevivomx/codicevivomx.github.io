// PRUEBA para que Gato elija (25 dic 2026): con ?pintura=fria el cuerpo crema pasa a blanco frío y el contorno café a gris azulado muy oscuro.
// Sin el parámetro nada cambia. La luz, el encuadre y los materiales reales (latón, madera, hule, vidrio) son los mismos en las dos.
// Referencia: el microscopio de «Entrar a la célula» (aparato.js: 0xf1f4f9).
export const FRIA = new URLSearchParams(globalThis.location?.search || "").get("pintura") === "fria";
export const BLANCO = "F1F4F9", TINTA_FRIA = "#1B2433";
const FRIOS = /** @type {Record<string, string>} */ ({
  FFF4D6: BLANCO, E3D3B0: BLANCO,                       // cuerpo del microscopio y de la balanza
  FFFAEE: "FBFCFE", F2E9D3: "FBFCFE",                   // etiquetas y carátulas
  E9E7E0: "E4E7EC", F1F0EA: "F2F4F8", CDBE98: "C3CAD6", "4A3524": "2A3242",      // grabados
});
export const pintado = (/** @type {string} */ hex) => (FRIA ? FRIOS[hex] || hex : hex);
