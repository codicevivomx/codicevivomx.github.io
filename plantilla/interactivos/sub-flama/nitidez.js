// Cuántos puntos se pintan, según lo que aguante el equipo. Mira el cuadro de en medio de cada medio segundo: un tropiezo suelto no cuenta.
// Calcula de una vez lo que sí alcanza y llega ahí poco a poco, en unos cuadros, para que no se vea un salto. Si luego va sobrado
// (se atoró solo al abrir), vuelve a subir; si subir lo atora, ya no insiste.
/** @param {number} tope puntos por px a lo más @param {number} [inicio] con cuántos arranca */
export function crearNitidez(tope, inicio = tope) {
  const n = { escala: inicio }; let meta = inicio, tiempos = /** @type {number[]} */ ([]), suma = 0, buenos = 0, subio = false, fijo = false;
  /** @param {number} ms lo que tardó el cuadro @returns {boolean} true si cambió: hay que ajustar el lienzo ANTES de pintar */
  const cuadro = (ms) => {
    if (n.escala !== meta) { const r = meta / n.escala; n.escala = Math.abs(r - 1) < 0.05 ? meta : n.escala * r ** 0.3; tiempos = []; suma = 0; return true; }
    tiempos.push(ms); suma += ms; if (suma < 500 || tiempos.length < 3) return false;
    const m = tiempos.sort((a, b) => a - b)[tiempos.length >> 1], justo = n.escala > 1 ? 25 : 30; tiempos = []; suma = 0;
    if (m > justo) { buenos = 0; fijo = subio; meta = Math.max(0.42, n.escala * Math.min(0.85, Math.max(0.4, Math.sqrt(justo * 0.9 / m)))); return false; }
    if (fijo || n.escala >= tope || m > 18 || ++buenos < 3) return false;
    buenos = 0; subio = true; meta = Math.min(tope, n.escala * 1.6); return false;
  };
  return Object.assign(n, { cuadro });
}
