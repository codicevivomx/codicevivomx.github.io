// Los controles donde se prueban las posturas: qué se toma, hacia dónde sale su eje, con qué ojos se ve (cuadros de Diseño, 27 dic) y qué hay alrededor.
// lado: la mano que le toca. La otra se prueba en espejo cuando el control existe de los dos lados (tornillos) o es parejo (revólver, laminilla).
import { cargar, triangulos, THREE } from "./mano-en-node.mjs";
const OBJ = ["micro_objetivo_4x", "micro_objetivo_10x", "micro_objetivo_40x", "micro_objetivo_100x"], CUERPO = ["micro_brazo", "micro_base", "micro_platina", "micro_guia_platina", "micro_tubo", "micro_ocular"], c = Math.cos(Math.PI / 12), s = Math.sin(Math.PI / 12);
export const CONTROLES = /** @type {Record<string, any>} */ ({
  girar: { nombre: "Tornillo grande", control: ["micro_tornillo_macro"], resto: ["micro_tornillo_micro", ...CUERPO], lado: "izq", centro: [0.0265, 0.075, -0.076], eje: [1, 0, 0], ojos: [[0.42, 0.20, 0.36], [-0.018, 0.186, 0.016]] },
  girar_chico: { nombre: "Tornillo chico", control: ["micro_tornillo_micro"], resto: ["micro_tornillo_macro", ...CUERPO], lado: "der", centro: [0.0342, 0.075, -0.076], eje: [1, 0, 0], ojos: [[0, 0.481, 0.346], [0, 0.08, -0.03]] },
  girar_orilla: { nombre: "Revólver", control: ["micro_revolver"], salvo: OBJ, resto: [...OBJ, ...CUERPO], lado: "der", centro: [0, 0.171118 + 0.006 * c, -0.018353 + 0.006 * s], eje: [0, c, s], ojos: [[-0.15, 0.31, 0.52], [0.012, 0.172, 0]] },
  senalar: { nombre: "Interruptor", control: ["micro_interruptor"], resto: ["micro_perilla_luz", ...CUERPO], lado: "der", centro: [0.0705, 0.016, -0.045], eje: [1, 0, 0], ojos: [[0.36, 0.37, 0.54], [0.03, 0.165, 0]] },
  laminilla: { nombre: "Laminilla", control: ["micro_laminilla_vidrio"], resto: [], lado: "der", centro: [0.0375, 0.1208, 0], eje: [1, 0, 0], ojos: [[0.15, 0.42, 0.60], [0.072, 0.15, 0.05]] },
});
/** La platina recorre 2 cm: hay que librarla también hasta abajo (PLATINA_MIN del microscopio) */
export const PLATINA_MIN = -0.02, platinaAbajo = (/** @type {Float64Array} */ T) => T.map((v, i) => (i % 3 === 1 ? v + PLATINA_MIN : v));
const micros = /** @type {any} */ ({});
/** Los triángulos del control y de lo que lo rodea, en «canónico»: como si la mano fuera siempre izquierda (la malla) y su control estuviera en −x. Una derecha es el mundo en espejo */
export async function escena(/** @type {string} */ id, nivel = "alta", mano = CONTROLES[id].lado) {
  const C = CONTROLES[id], m = (micros[nivel] ||= await cargar(`interactivos/microscopio-demo/microscopio-${nivel}.glb`)), N = (/** @type {string} */ n) => m.getObjectByName(n);

  const resto = C.resto.length ? [triangulos(C.resto.map(N), mano === "der")] : []; if (C.resto.includes("micro_platina")) resto.push(platinaAbajo(triangulos([N("micro_platina")], mano === "der")));
  if (id === "girar") resto.push(platinaAbajo(triangulos([N("micro_platina")], mano !== "der")), triangulos([N("micro_base")], mano !== "der"));      // de un lado estorban las perillas del carro y el interruptor: la postura sirve para los dos
  return { C, control: triangulos(C.control.map(N), mano === "der", C.salvo), resto: Float64Array.from(resto.flatMap((l) => [...l])) };
}
/** Los números de CONTROLES vienen con el control a la derecha del alumno (+x): a canónico */
export const canon = (/** @type {number[]} */ v) => [-v[0], v[1], v[2]];
export { THREE };
