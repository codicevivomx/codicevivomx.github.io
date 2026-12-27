// Lo que el pH guarda en el cuaderno (kit/cuaderno.js): la escala del 1 al 14 con lo que midió el alumno, cada cosa en su número.
// Sobre blanco y con letra grande, porque en el cuaderno se ve chica.
import { contexto2d } from "../kit/lienzo-seguro.js";

/** @param {Record<string, string>} colores los de la carta  @param {{ nombre: string, ph: number }[]} medidas */
export function hojaEscala(colores, medidas) {
  const c = document.createElement("canvas"); c.width = 1120; c.height = 820; const g = /** @type {CanvasRenderingContext2D} */ (contexto2d(c));
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 1120, 820); g.textBaseline = "middle"; g.lineJoin = "round";
  const letra = (/** @type {string} */ t, /** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ px, lado = "center") => { g.font = `700 ${px}px Inter, system-ui, sans-serif`; g.textAlign = /** @type {CanvasTextAlign} */ (lado); g.fillStyle = "#0d1015"; g.fillText(t, x, y); };
  const alto = 52, y = (/** @type {number} */ n) => 40 + (n - 1) * (alto + 4) + alto / 2;
  for (let n = 1; n <= 14; n++) { g.fillStyle = "#" + colores[String(n)]; g.fillRect(150, y(n) - alto / 2, 150, alto); letra(String(n), 120, y(n), 38, "right"); }
  letra("ácido", 1080, y(1), 34, "right"); letra("neutro", 1080, y(7), 34, "right"); letra("básico", 1080, y(14), 34, "right");
  const en = /** @type {Record<number, string[]>} */ ({}); for (const m of medidas) (en[m.ph] ||= []).push(m.nombre);
  for (const [n, nombres] of Object.entries(en)) { g.strokeStyle = "#0d1015"; g.lineWidth = 5; g.beginPath(); g.moveTo(304, y(+n)); g.lineTo(344, y(+n)); g.stroke(); letra(nombres.join(" y "), 360, y(+n), 40, "left"); }
  return c;
}
