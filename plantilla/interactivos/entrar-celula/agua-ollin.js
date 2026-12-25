// El agua de «Entrar a la célula» la lleva Ollin: la laminilla dice qué agua llega junto a la célula y la ósmosis, cuánta cruza su membrana.
// Aquí no hay cuentas propias: solo se traduce «cae una gota» y se lee cómo van. Sin DOM ni three, para probarlo en node.
// Una gota basta (decidido por Gato, 24 dic): del otro lado hay un papel nuevo que jala el agua.
import { crearMundo, DT_MS } from "../kit/ollin/nucleo.js";
import { laminilla } from "../kit/ollin/laminilla.js";
import { osmosis } from "../kit/ollin/osmosis.js";

const DT = DT_MS / 1000, L = laminilla.datos.liquidos, LLAVE = L.llave.solutos, SAL = L.sal.solutos;
export const RAPIDO = 2;                                         // el tiempo del agua va al doble del de Ollin
export const SITIO_MM = 4;                                       // a cuánto de la orilla del vidrio está esta célula

/** @param {{ V?: number, sal?: boolean }} [q] con qué volumen empieza y qué agua la rodea */
export function crearAgua({ V = 1, sal = false } = {}) {
  const M = crearMundo({ modulos: [laminilla, osmosis], calibracion: {}, semilla: 1 }), c0 = sal ? SAL : LLAVE;
  M.laminilla("vidrio", { montaje: "cebolla", agua: sal ? "sal" : "llave" }); M.membrana("celula", { tipo: "cebolla", volumen: Math.min(1, Math.max(0.25, V)), c_fuera: c0 });
  let falta = 0, a = { V, c: c0 }, b = a;                        // los dos últimos pasos de Ollin: entre uno y otro se dibuja a medio camino, sin saltitos
  const k = () => falta / DT, agua = {
    M, get V() { return a.V + (b.V - a.V) * k(); }, minimo: V,
    /** 0: agua de la llave · 1: agua con sal, junto a la célula */
    get salado() { return Math.min(1, Math.max(0, (a.c + (b.c - a.c) * k() - LLAVE) / (SAL - LLAVE))); },
    gota(/** @type {boolean} */ conSal) { M.papel_en("vidrio", "otro"); M.papel_en("vidrio", "pon"); M.gota_en("vidrio", conSal ? "sal" : "llave"); },
    paso(/** @type {number} */ dt) {
      for (falta += dt * RAPIDO; falta >= DT; falta -= DT) {
        const c = M.agua_en("vidrio", SITIO_MM); M.membrana("celula", { c_fuera: c }); M.darPasos(1);
        const v = M.ver("celula"); a = b; b = { V: v.volumen, c }; agua.minimo = v.volumen_min;
      }
    },
    ver: () => ({ ...M.ver("vidrio"), ...M.ver("celula") }),
  };
  return agua;
}
