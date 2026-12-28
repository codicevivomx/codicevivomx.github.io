// Los controles donde se prueban las posturas: qué se toma, hacia dónde sale su eje, con qué ojos se ve (cuadros de Diseño, 27 dic) y qué hay alrededor.
// lado: la mano que le toca. La otra se prueba en espejo cuando el control existe de los dos lados (tornillos) o es parejo (revólver, laminilla).
import { cargar, triangulos, THREE } from "./mano-en-node.mjs";
import { hacerGlb } from "../../kit-instrumentos/fuentes/pieza-nueva.mjs";
const OBJ = ["micro_objetivo_4x", "micro_objetivo_10x", "micro_objetivo_40x", "micro_objetivo_100x"], CUERPO = ["micro_brazo", "micro_base", "micro_platina", "micro_guia_platina", "micro_tubo", "micro_ocular"], c = Math.cos(Math.PI / 12), s = Math.sin(Math.PI / 12);
/** La hoja de papel de lentes, que no viene en el .glb: la misma forma que le da microscopio-demo/objetos.js. alto(x, z): su altura en ese punto. grueso: para buscar se engorda, porque la rejilla no ve algo de medio milímetro */
export const HOJA = { ancho: 0.05, fondo: 0.044, alto: (/** @type {number} */ x, /** @type {number} */ z) => { const k = x / 0.05 + 0.5; return 0.0006 + 0.0034 * k * k * (0.6 + 0.4 * z / 0.044) + 0.0004 * Math.sin(k * 9); } };
export function ponerHoja(/** @type {any} */ m, /** @type {{ en: number[], gira?: number[], grueso?: number }} */ { en, gira = [1, 0, 0, 0], grueso = 0.0006 }) {
  const g = new THREE.BoxGeometry(HOJA.ancho, grueso, HOJA.fondo, 10, 1, 8), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + HOJA.alto(p.getX(i), p.getZ(i)));
  const h = new THREE.Mesh(g, new THREE.MeshBasicMaterial()); h.name = "hoja_papel"; h.position.fromArray(en); h.quaternion.setFromAxisAngle(new THREE.Vector3(gira[0], gira[1], gira[2]), gira[3]); m.add(h); m.updateMatrixWorld(true); return h;
}
const FIJO = ["micro_brazo", "micro_base", "micro_guia_platina", "micro_tornillo_macro", "micro_tornillo_micro"], CARRO = { lado: "der", uno: true, viaja: true, eje: [0, -1, 0], ojos: [[0.36, 0.30, 0.50], [0.03, 0.10, 0]] };
export const CONTROLES = /** @type {Record<string, any>} */ ({
  girar_grande: { nombre: "Tornillo grande", control: ["micro_tornillo_macro"], resto: ["micro_tornillo_micro", ...CUERPO], lado: "izq", centro: [0.0265, 0.075, -0.076], eje: [1, 0, 0], ojos: [[0.42, 0.20, 0.36], [-0.018, 0.186, 0.016]] },
  // el grande con el ojo en el ocular (28 dic, noche): el carro corrido hasta la izquierda pasa por donde iba la mano
  girar_grande_ocular: { nombre: "Tornillo grande, mirando por el ocular", carro_izq: true, control: ["micro_tornillo_macro"], resto: ["micro_tornillo_micro", ...CUERPO], lado: "izq", uno: true, centro: [0.0265, 0.075, -0.076], eje: [1, 0, 0], ojos: [[0, 0.481, 0.346], [0, 0.08, -0.03]] },
  // el mismo tornillo del otro lado, para zurdos: la platina no es igual de los dos lados y la postura de la izquierda choca
  girar_grande_der: { nombre: "Tornillo grande, mano derecha", control: ["micro_tornillo_macro"], resto: ["micro_tornillo_micro", ...CUERPO], lado: "der", centro: [0.0265, 0.075, -0.076], eje: [1, 0, 0], ojos: [[0.42, 0.20, 0.36], [-0.018, 0.186, 0.016]] },
  girar_chico: { nombre: "Tornillo chico", control: ["micro_tornillo_micro"], resto: ["micro_tornillo_macro", ...CUERPO], lado: "der", centro: [0.0342, 0.075, -0.076], eje: [1, 0, 0], ojos: [[0, 0.481, 0.346], [0, 0.08, -0.03]] },
  girar_orilla: { nombre: "Revólver", control: ["micro_revolver"], salvo: OBJ, resto: [...OBJ, ...CUERPO], lado: "der", centro: [0, 0.171118 + 0.006 * c, -0.018353 + 0.006 * s], eje: [0, c, s], ojos: [[-0.15, 0.31, 0.52], [0.012, 0.172, 0]] },
  senalar: { nombre: "Interruptor", control: ["micro_interruptor"], resto: ["micro_perilla_luz", ...CUERPO], lado: "der", centro: [0.0705, 0.016, -0.045], eje: [1, 0, 0], ojos: [[0.36, 0.37, 0.54], [0.03, 0.165, 0]] },
  laminilla: { nombre: "Laminilla", uno: true, control: ["micro_laminilla_vidrio"], resto: [], lado: "der", centro: [0.0375, 0.1208, 0], eje: [1, 0, 0], ojos: [[0.15, 0.42, 0.60], [0.072, 0.15, 0.05]] },
  // 28 dic (oficio de cada mano): lo que se usaba sin medir. salvo_resto: lo que cuelga de un nodo de alrededor y no cuenta · viaja: va con la platina; con ella hasta abajo, lo demás y la mesa quedan 2 cm más cerca
  girar_perilla: { nombre: "Perilla de la luz", control: ["micro_perilla_luz"], resto: ["micro_interruptor", ...CUERPO], lado: "der", uno: true, centro: [0.0705, 0.016, 0.045], eje: [1, 0, 0], ojos: [[0.36, 0.37, 0.54], [0.03, 0.165, 0]] },
  girar_carro_y: { nombre: "Perilla de arriba del carro (adelante y atrás)", control: ["micro_carro_perilla_y"], ...CARRO, resto: ["micro_platina", ...FIJO], salvo_resto: ["micro_carro_perilla_y"], centro: [0.0705, 0.094, -0.022] },
  girar_carro_x: { nombre: "Perilla de abajo del carro (a los lados)", control: ["micro_carro_perilla_x"], ...CARRO, resto: ["micro_platina", ...FIJO], salvo_resto: ["micro_carro_perilla_x"], centro: [0.0705, 0.083, -0.022] },
  // el gancho del dinamómetro: alambre de 2.4 mm doblado en un ojo de 14. Al jalarlo baja 10 cm con la mano
  jalar: { nombre: "Gancho que se jala hacia abajo", modelo: "interactivos/dinamometro/dinamometro.glb", control: ["dinamometro_indicador"], resto: ["dinamometro_tubo"], salvo_resto: ["dinamometro_indicador"], lado: "der", centro: [0, 0.1074, 0], eje: [0, -1, 0], ojos: [[0.12, 0.2, 0.6], [0, 0.13, 0]] },
  // el gotero del aceite, recargado sobre la muestra, que es donde hay menos lugar: abajo la platina y al lado los objetivos. El frasco está a la izquierda y lo toma esa mano
  gotero: { nombre: "Goma del gotero", control: ["micro_aceite_gotero"], gotea: true, resto: ["micro_aceite_tapa", "micro_platina", "micro_revolver", "micro_brazo", "micro_tubo"], lado: "izq", uno: true, centro: [0.04525, 0.15698, 0.02834], eje: [0.7418, 0.5817, 0.3335], ojos: [[0, 0.48, 0.66], [0, 0.195, 0.02]] },
  // el papel, apoyado en la lente del ocular a 45°: se pellizca por la orilla derecha y la mano llega de abajo
  hoja: { nombre: "Papel para lentes", hoja: { en: [0, 0.3258, 0.1022], gira: [1, 0, 0, Math.PI / 4], grueso: 0.0016 }, control: ["hoja_papel"], resto: ["micro_ocular", "micro_tubo"], lado: "der", uno: true, centro: [0.021, 0.3277, 0.1041], eje: [1, 0, 0], ojos: [[0, 0.48, 0.66], [0, 0.195, 0.02]] },
  // la perilla con la que nace toda pieza nueva (pieza-nueva.mjs): acostada sobre su base, mira hacia arriba. molde: su modelo no es el microscopio
  girar_arriba: { nombre: "Perilla sobre una mesa", molde: true, control: ["m_perilla"], resto: ["m_base"], lado: "der", centro: [0, 0.031, 0], eje: [0, 1, 0], ojos: [[0.26, 0.30, 0.42], [0, 0.02, 0]] },
});
/** La platina recorre 2 cm: hay que librarla también hasta abajo (PLATINA_MIN del microscopio) */
export const PLATINA_MIN = -0.02, platinaAbajo = (/** @type {Float64Array} */ T) => T.map((v, i) => (i % 3 === 1 ? v + PLATINA_MIN : v));
/** Lo mismo, visto desde algo que viaja con ella: lo que no se mueve sube 2 cm */
export const sinPlatina = (/** @type {Float64Array} */ T) => T.map((v, i) => (i % 3 === 1 ? v - PLATINA_MIN : v));
/** La mano se usa a 17.6 cm (Diseño, 27 dic; LARGO_M en kit/pieza/mano-personaje.js) y la malla mide MIDE_M: los dedos se acomodan a ese tamaño */
export const ESCALA = 0.176 / 0.1545;
/** Al soltar la laminilla: platina hasta abajo (2 cm) y el vidrio 17 mm arriba de ella. En vez de bajar la mano 3 mm, se sube lo demás */
export const alSoltar = (/** @type {(n: string) => any} */ N, espejo = false) => { const alza = (/** @type {Float64Array} */ T, /** @type {number} */ d) => T.map((v, i) => (i % 3 === 1 ? v + d : v)); return [["platina al soltar", alza(triangulos([N("micro_platina")], espejo), PLATINA_MIN + 0.003)], ["objetivos al soltar", alza(triangulos(["micro_revolver", ...OBJ.slice(0, 2), "micro_brazo"].map(N), espejo), 0.003)]]; };
/** El de 100× sobre la muestra: un cuarto de vuelta desde el de 4×, que es como viene el modelo */
const girarRevolver = (/** @type {(n: string) => any} */ N, /** @type {number} */ g) => { const n = N("micro_revolver"); n.rotateOnWorldAxis(new THREE.Vector3(0, c, s), g); n.updateMatrixWorld(true); return n; };
/** El gotero con la punta sobre la muestra, recargado 54° como lo pone microscopio-demo/objetos.js, y su tapa con él */
const recargar = (/** @type {(n: string) => any} */ N) => { const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0.45, 0, 1).normalize(), 0.95), g = N("micro_aceite_gotero"), t = N("micro_aceite_tapa"); g.position.copy(new THREE.Vector3(0, 0.05, 0).applyQuaternion(q)).add(new THREE.Vector3(0, 0.1215, 0.008)).sub(g.parent.getWorldPosition(new THREE.Vector3())); t.position.copy(new THREE.Vector3(0, -0.0115, 0).applyQuaternion(q)).add(g.position); for (const n of [g, t]) { n.quaternion.copy(q); n.updateMatrixWorld(true); } };
const micros = /** @type {any} */ ({});
/** Los triángulos del control y de lo que lo rodea, en «canónico»: como si la mano fuera siempre izquierda (la malla) y su control estuviera en −x. Una derecha es el mundo en espejo */
export async function escena(/** @type {string} */ id, nivel = "alta", mano = CONTROLES[id].lado) {
  const C = CONTROLES[id], m = (micros[C.modelo || (C.molde ? "molde" : nivel)] ||= await cargar(C.modelo || (C.molde ? hacerGlb("m", 48) : `interactivos/microscopio-demo/microscopio-${nivel}.glb`))), N = (/** @type {string} */ n) => m.getObjectByName(n); if (C.hoja && !N("hoja_papel")) ponerHoja(m, C.hoja);

  const cien = /** @type {any[]} */ ([]); if (C.gotea) { cien.push(triangulos([girarRevolver(N, Math.PI / 2)], mano === "der")); girarRevolver(N, -Math.PI / 2); recargar(N); }
  const resto = C.resto.length ? [triangulos(C.resto.map(N), mano === "der", C.salvo_resto)] : []; if (C.viaja) resto.push(sinPlatina(triangulos(C.resto.filter((/** @type {string} */ n) => n !== "micro_platina").map(N), mano === "der"))); else if (C.resto.includes("micro_platina")) resto.push(platinaAbajo(triangulos([N("micro_platina")], mano === "der")));
  if (C.carro_izq) for (const z of [-0.015, 0, 0.015]) for (const y of [PLATINA_MIN, 0, 0.004]) resto.push(triangulos([N("micro_carro")], mano === "der").map((v, i) => v + [mano === "der" ? 0.025 : -0.025, y, z][i % 3]));
  resto.push(...cien); if (id === "laminilla") resto.push(...alSoltar(N, mano === "der").map(([, T]) => /** @type {any} */ (T)));
  const k = 1 / ESCALA, chico = (/** @type {number[]} */ v) => v.map((x) => x * k);      // en vez de agrandar la mano, se achica lo demás
  return { C: { ...C, centro: chico(C.centro), ojos: C.ojos.map(chico) }, control: triangulos(C.control.map(N), mano === "der", C.salvo).map((x) => x * k), resto: Float64Array.from(resto.flatMap((l) => [...l]), (x) => x * k) };
}
/** Los números de CONTROLES vienen con el control a la derecha del alumno (+x): a canónico */
export const canon = (/** @type {number[]} */ v) => [-v[0], v[1], v[2]];
export { THREE };
