// Cuántos puntos se pintan, según lo que aguante el equipo. Mira el cuadro de en medio de cada medio segundo: un tropiezo suelto no cuenta.
// Baja de golpe a lo que calcula que sí alcanza. Si luego va sobrado (se atoró solo al abrir), vuelve a subir; si subir lo atora, ya no insiste.
/** @param {number} tope puntos por px con que arranca */
export function crearNitidez(tope) {
  const n = { escala: tope, pasos: 44 }; let tiempos = /** @type {number[]} */ ([]), suma = 0, buenos = 0, subio = false, fijo = false;
  /** @param {number} ms lo que tardó el cuadro @returns {boolean} true si cambió */
  const cuadro = (ms) => {
    tiempos.push(ms); suma += ms; if (suma < 500 || tiempos.length < 3) return false;
    const m = tiempos.sort((a, b) => a - b)[tiempos.length >> 1], meta = n.escala > 1 ? 25 : 34; tiempos = []; suma = 0;
    if (m > meta) { buenos = 0; fijo = subio; if (n.escala <= 0.4) return false; n.escala = Math.max(0.4, n.escala * Math.min(0.85, Math.max(0.4, Math.sqrt(meta * 0.9 / m)))); n.pasos = 28; return true; }
    if (fijo || n.escala >= tope || m > 18 || ++buenos < 3) return false;
    buenos = 0; subio = true; n.escala = Math.min(tope, n.escala * 1.6); n.pasos = n.escala >= 1 ? 44 : 28; return true;
  };
  return Object.assign(n, { cuadro });
}
