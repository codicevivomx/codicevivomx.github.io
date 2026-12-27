// Kit · transparencia por zonas (27 dic, encargo de Gato): la mano no se aclara toda, solo la parte que estorba. Aquí se decide QUÉ zonas y
// cuánto; las pinta el material de la mano. Solo números, sin 3D ni DOM (corre igual en node). La usa kit/pieza/mano-personaje.js.
//
//   const Z = crearZonas();                       hasta tres a la vez
//   Z.paso(dt, [{ id, tapa, a: [x, y], b: [x, y], r }], { leer }) → { zonas: [{ a, b, r, w }], toda }
//     cosas: lo que hay que ver, de la más importante a la menos · tapa: qué fracción le tapa la mano (tapado() de kit/mano-clara.js)
//     a, b, r: su silueta en la pantalla, como cápsula, en px · fuera: no cuenta para «tapa casi todo» (lo que lleva, el dedo)
//     w: 0 azul · 1 aclarada. toda: 0…1, la mano completa: solo si el paso es de leer o si tapa casi todo lo que hay que ver
//
// No parpadea: cada zona tiene su propia curva (crearClaridad) y su lugar fijo mientras dura; si no cabe otra, espera a que una se vaya.
import { crearClaridad } from "./mano-clara.js";

export const REGLA_ZONAS = { max: 3, enciende: 0.15, apaga: 0.05, minimo_s: 0.25, entra_s: 0.24, sale_s: 0.42, casi_todo: 0.85, vuelve: 0.6 };

/** @param {Partial<typeof REGLA_ZONAS>} [r] */
export function crearZonas(r = {}) {
  const R = { ...REGLA_ZONAS, ...r }, regla = { enciende: R.enciende, apaga: R.apaga, minimo_s: R.minimo_s, entra_s: R.entra_s, sale_s: R.sale_s };
  const lugares = Array.from({ length: R.max }, () => ({ id: "", c: crearClaridad(regla), a: [0, 0], b: [0, 0], r: 0, w: 0 })), completa = crearClaridad({ ...regla, enciende: 0.5, apaga: 0.4 });
  return {
    lugares, reiniciar() { for (const l of lugares) { l.id = ""; l.w = 0; l.c.reiniciar(); } completa.reiniciar(); },
    /** @param {number} dt @param {{ id: string, tapa: number, a: number[], b: number[], r: number, fuera?: boolean }[]} cosas @param {{ leer?: boolean }} [o] */
    paso(dt, cosas, { leer = false } = {}) {
      const espera = cosas.findIndex((c) => c.tapa >= R.enciende && !lugares.some((l) => l.id === c.id)), llenas = lugares.every((l) => l.id);
      // algo más importante espera y no hay lugar: la menos importante de las que están se va, con su curva
      const rango = (/** @type {string} */ id) => { const i = cosas.findIndex((c) => c.id === id); return i < 0 ? Infinity : i; };
      const seVa = espera >= 0 && llenas ? lugares.reduce((m, l) => (rango(l.id) > rango(m.id) ? l : m)) : null;
      for (const l of lugares) {
        if (!l.id) continue; const c = cosas.find((q) => q.id === l.id);
        if (c) { l.a = c.a; l.b = c.b; l.r = c.r; }
        l.w = l.c.paso(dt, c && !(l === seVa && rango(l.id) > espera) ? c.tapa : 0); if (!l.w && !l.c.clara && (!c || c.tapa < R.enciende || l === seVa)) { l.id = ""; l.c.reiniciar(); }
      }
      for (const c of cosas) { if (c.tapa < R.enciende || lugares.some((l) => l.id === c.id)) continue; const l = lugares.find((q) => !q.id); if (!l) break; Object.assign(l, { id: c.id, a: c.a, b: c.b, r: c.r }); l.w = l.c.paso(dt, c.tapa); }
      const mira = cosas.filter((c) => !c.fuera), media = mira.reduce((s, c) => s + c.tapa, 0) / (mira.length || 1);
      const toda = completa.paso(dt, leer || media >= (completa.clara ? R.vuelve : R.casi_todo) ? 1 : 0);
      return { zonas: lugares, toda };
    },
  };
}
