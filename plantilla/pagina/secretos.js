// Lo que guardan las mantas del salón: herramientas que todavía no están listas (docs/siguientes-piezas.md y el catálogo) y se asoman al tocarlas. La maqueta de Historia viene de la portada (templo.js).
// Las formas son sencillas a propósito: de cada una solo asoma una parte.
import * as THREE from "three";
import { crearManta } from "./manta.js";
import { caja, palo, torno, V } from "./formas.js";
import { PISO, ALTA } from "./cuarto.js";

const NEGRO = "#2f3947", METAL = "#b9c6d3", BLANCO = "#f4f8fc";
const SECRETOS = [
  { id: "telescopio", zona: "izq", en: [-1.36, PISO, -0.42], giro: 0.22,      // apuntado alto: así su silueta sale por encima de quien está enfrente
    formas: () => [palo(V(-0.13, 0.99, 0), V(0.09, 1.4, 0), 0.042, BLANCO, 12), palo(V(0.075, 1.372, 0), V(0.145, 1.503, 0), 0.054, "#3f6fd0", 12), palo(V(-0.165, 0.925, 0), V(-0.125, 1.0, 0), 0.022, NEGRO, 8), palo(V(-0.17, 1.06, 0.02), V(-0.09, 1.21, 0.02), 0.013, NEGRO, 6), caja(-0.02, 1.02, 0, 0.07, 0.11, 0.07, NEGRO),
      ...[0, 2.1, 4.2].flatMap((a) => { const p = V(0.3 * Math.cos(a + 0.5), 0.01, 0.3 * Math.sin(a + 0.5)); return [palo(V(-0.02, 1, 0), p, 0.015, METAL, 5), caja(p.x, 0.012, p.z, 0.04, 0.024, 0.04, NEGRO)]; })],
    manta: { color: "#7a5be0", lado: 0.98, fondo: 0.9, alto: 1.55, x: 0.04, cuerpos: [[-0.13, 0, 0.055, 0.05, 1.08], [-0.05, 0, 0.055, 0.05, 1.23], [0.02, 0, 0.055, 0.05, 1.37], [0.115, 0, 0.085, 0.062, 1.525]] } },
  { id: "calorimetro", zona: "estante", en: [0.5, ALTA, -0.25], giro: -0.3,
    formas: () => [torno([[0, 0], [0.078, 0], [0.08, 0.01], [0.08, 0.17], [0, 0.17]], METAL, 0, 0, 0, 16), torno([[0, 0.17], [0.088, 0.17], [0.088, 0.196], [0, 0.2]], NEGRO, 0, 0, 0, 16), palo(V(0.03, 0.2, 0.01), V(0.03, 0.29, 0.01), 0.005, METAL, 6), torno([[0, 0], [0.012, 0.002], [0.012, 0.024], [0, 0.028]], "#d8323f", 0.03, 0.285, 0.01, 10), palo(V(-0.035, 0.19, 0), V(-0.035, 0.27, 0), 0.006, BLANCO, 6)],
    manta: { color: "#ef6a4a", lado: 0.48, alto: 0.33, cuerpos: [[0, 0, 0.072, 0.072, 0.2], [0, 0, 0.045, 0.02, 0.285], [0.03, 0.01, 0.016, 0.016, 0.318]] } },
];

/** arma: de cuarto.js. Devuelve las piezas con su manta; cada una se simula sola hasta quedarse quieta. */
export function crearSecretos({ zonas, arma, tinta }) {
  return SECRETOS.map((D, i) => {
    const Z = zonas[D.zona], caja3 = new THREE.Group(), formas = D.formas(); caja3.position.set(...D.en); caja3.rotation.y = D.giro; Z.grupo.add(caja3);
    const pieza = arma(caja3, formas, D.zona), manta = crearManta({ n: 18, ...D.manta, giro: 0, radio: 0, adelante: 0.01, piso: [-99, -98], tinta, luz: Z.luz, cuerpos: D.manta.cuerpos.map(([x, z, ax, az, alto]) => ({ x, z, ax, az, alto, escala: 1 })) });
    manta.tope = 0.012; manta.lejos = true; caja3.add(manta.grupo); caja3.updateWorldMatrix(true, true);      // siempre se ve de lejos: basta la malla gruesa
    const b = new THREE.Box3().setFromObject(pieza);
    return { id: D.id, especial: !!D.especial, pieza, manta, caja: b, avanzar(dt) { if (manta.lista) { manta.grupo.visible = false; return; } manta.cuadro(dt, { fuerza: 0.25, semilla: 40 + i }, !manta.alzada && manta.puesta); } };
  });
}
