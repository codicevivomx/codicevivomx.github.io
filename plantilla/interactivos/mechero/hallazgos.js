// Los descubrimientos de una mesa 3D para el cuaderno (kit/cuaderno.js): los usan mechero y separación.
//   const hallar = crearHallazgos({ C, lienzo, alt, reglas: { id_de_la_coleccion: [(s) => ya, (s) => datos] } });
//   hallar(estado) justo después de pintar: el lienzo 3D se copia en ese mismo cuadro (Amatl lo leería después, ya en blanco).
import { contexto2d } from "../kit/lienzo-seguro.js";
/** @param {{ C: any, lienzo: HTMLCanvasElement, alt: string, reglas: Record<string, ((s: any) => any)[]> }} o */
export function crearHallazgos({ C, lienzo, alt, reglas }) {
  const hechos = new Set();
  return (/** @type {any} */ s) => {
    for (const [id, [ya, datos]] of Object.entries(reglas)) {
      if (hechos.has(id) || !ya(s)) continue;
      hechos.add(id);
      const k = Math.min(1, 1024 / Math.max(lienzo.width, lienzo.height)), c = document.createElement("canvas");
      c.width = Math.round(lienzo.width * k); c.height = Math.round(lienzo.height * k); contexto2d(c).drawImage(lienzo, 0, 0, c.width, c.height);
      C.hallazgo(id, { imagen: c, alt, datos: datos?.(s) || [] });
    }
  };
}
