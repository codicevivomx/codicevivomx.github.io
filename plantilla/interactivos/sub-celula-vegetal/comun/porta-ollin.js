// El agua bajo el cubreobjetos, vista desde la práctica: traduce lo que hace la mano (gota, papel) al módulo de la laminilla de
// Ollin y lo que él calcula a lo que se dibuja. Lo usan la célula vegetal y el paramecio. Sin cuentas propias y sin DOM.
// Volúmenes en µL. Se pone una gota y se puede agregar otra: cuánto alcanza lo dice Ollin, no este archivo.
import datos from "../../kit/ollin/datos/laminilla.json" with { type: "json" };

export const GOTA_UL = datos.gota_ul.valor;
export const ANCHO_MM = datos.montajes.cebolla.lado_mm.valor;

/** @param {any} M el mundo de Ollin (con el módulo de la laminilla antes del de ósmosis) @param {{ montaje: string, agua: string, empuja: string }} q */
export function crearPortaOllin(M, { montaje, agua, empuja }) {
  const ID = "laminilla";
  M.laminilla(ID, { montaje, agua });
  const p = {
    charco: 0, gotas: 0, corre: 0, papel: { puesto: false, mojado: 0 },   // corre: mm/s mientras el papel jala
    gota(/** @type {string} */ que) { M.gota_en(ID, que); },
    ponPapel(/** @type {boolean} */ si) { if (si === p.papel.puesto) return; p.papel.puesto = si; M.papel_en(ID, si ? "pon" : "quita"); },
    otraTira() { M.papel_en(ID, "otro"); p.papel.puesto = false; p.papel.mojado = 0; },
    /** después de dar pasos: lo que se dibuja */
    leer() { const v = M.ver(ID); p.charco = v.charco_ul; p.gotas = v.gotas; p.corre = v.corre_mm_s; p.papel.mojado = v.papel_mojado; },
    /** cuánto hay a tantos µm del centro del cubreobjetos */
    en: (/** @type {number} */ xUm, sustancia = "solutos") => M.agua_en(ID, ANCHO_MM / 2 + xUm / 1000, sustancia),
    frente: () => M.frente_en(ID, empuja),
    /** 0‥1 para el charco dibujado: cuatro gotas lo llenan */
    tamano: () => Math.min(1, Math.sqrt(p.charco / (4 * GOTA_UL))),
  };
  return p;
}
