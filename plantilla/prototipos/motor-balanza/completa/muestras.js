// Las muestras de la balanza real (interactivos/balanza/muestras.js) con las formas de detalle. Mismo id, mismo lugar, misma masa y mismo «apoyo»: solo cambia
// cómo se ven. La sal es la del kit: ya está hecha grano por grano.
import * as THREE from "three";
import * as real from "../../../interactivos/balanza/muestras.js?original";
import { objeto } from "./hoy-objetos.js";
import { moneda, vidrioDeReloj, botella, piedra, crisol, brasaDelCrisol, pano, tapete } from "../formas/muestras.js";

const O = [0, 0], F = real.FORMAS, GRUESO = 0.0011;
const m = (mm, dentro, fuera, giro) => () => objeto((n, d) => moneda(n, O, mm / 1000, dentro, fuera, d, giro));
const mias = {
  moneda_10: m(28, "plata_moneda", "oro_moneda", 20), moneda_5: m(25.5, "oro_moneda", "plata_moneda", 48), moneda_2: m(23, "oro_moneda", "plata_moneda", 5), moneda_1: m(21, "oro_moneda", "plata_moneda", 70), moneda_50c: m(17, "plata_moneda", "plata_moneda", 33),
  piedra: () => objeto((n, d) => piedra(n, O, d)),
  botella_1l: () => { const g = objeto((n, d) => { botella(n, O, d); n.partes.at(-1).vid = [0.0402, 0.18]; }); return g; },
  vidrio_reloj: () => { const g = objeto((n, d) => { vidrioDeReloj(n, O, d, -GRUESO); n.partes.at(-1).vid = [0.0375, 0.006]; }); g.userData.fondo = GRUESO + 0.0003; return g; },      // su origen es la cara de arriba, donde descansa lo que se pone adentro
  crisol_caliente: () => { const g = new THREE.Group(); g.add(objeto(crisol), objeto(brasaDelCrisol)); return g; },      // [1] es lo encendido: la práctica lo apaga abajo de 525 °C
};
/* en celular, estas dos quedaban a menos de 2 cm de la orilla de la mesa real */
const adentro = { piedra: { casaCel: [-.04, .235] }, crisol_caliente: { casaCel: [.112, .205] } };
export const FORMAS = Object.fromEntries(Object.entries(F).map(([id, f]) => [id, { ...f, ...adentro[id], ...(mias[id] ? { hacer: () => mias[id]() } : {}) }]));
export const { texturaMancha, salQueQueda } = real;
export const hacerPano = () => objeto(pano), hacerTapete = () => objeto(tapete);
