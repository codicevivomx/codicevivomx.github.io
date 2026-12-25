// Lo que el termómetro guarda en el cuaderno (kit/cuaderno.js): la columna como se leyó y la curva del alumno. Se dibujan aparte, sobre
// blanco y con letra grande, porque en el cuaderno se ven chicas.
import { contexto2d } from "../kit/lienzo-seguro.js";

const lienzo = (/** @type {number} */ w, /** @type {number} */ h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = /** @type {CanvasRenderingContext2D} */ (contexto2d(c)); g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h); g.lineCap = "round"; g.textBaseline = "middle"; return { c, g }; };
const letra = (/** @type {any} */ g, /** @type {string} */ t, /** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ px, color = "#0d1015", lado = "center") => { g.font = `700 ${px}px Inter, system-ui, sans-serif`; g.fillStyle = color; g.textAlign = lado; g.fillText(t, x, y); };

/** la escala alrededor de lo que marcó. @param {number} C */
export function hojaLectura(C) {
  const { c, g } = lienzo(720, 720), y = (/** @type {number} */ t) => 360 - (t - C) * 52;
  g.strokeStyle = "#1e2632"; for (let t = Math.ceil(C - 6); t <= C + 6; t++) { if (t < -10 || t > 110) continue; const diez = t % 10 === 0, cinco = t % 5 === 0; g.lineWidth = diez ? 7 : 4; g.beginPath(); g.moveTo(350, y(t)); g.lineTo(350 - (diez ? 90 : cinco ? 66 : 42), y(t)); g.stroke(); if (cinco) letra(g, String(t), 238, y(t), 44, "#0d1015", "right"); }
  g.fillStyle = "#d4202a"; g.fillRect(376, y(C), 26, 720); g.strokeStyle = "#5c6b80"; g.lineWidth = 6; for (const x of [150, 440]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 720); g.stroke(); }
  g.strokeStyle = "#0b7a4b"; g.lineWidth = 5; g.setLineDash([12, 12]); g.beginPath(); g.moveTo(410, 360); g.lineTo(500, 360); g.stroke(); letra(g, `${C.toFixed(1)} °C`, 512, 360, 48, "#0b5a3a", "left");
  return c;
}

/** la curva: minutos contra grados, y a cuánto hirvió. @param {{ m: number, t: number }[]} puntos @param {number} hierve */
export function hojaCurva(puntos, hierve) {
  const { c, g } = lienzo(1120, 820), m1 = Math.max(10, ...puntos.map((p) => p.m)), X = (/** @type {number} */ m) => 140 + 900 * m / m1, Y = (/** @type {number} */ t) => 700 - 600 * t / 100;
  g.strokeStyle = "#cfd6e2"; g.lineWidth = 3; for (let t = 0; t <= 100; t += 20) { g.beginPath(); g.moveTo(140, Y(t)); g.lineTo(1040, Y(t)); g.stroke(); letra(g, String(t), 120, Y(t), 36, "#1e2632", "right"); }
  for (let m = 0; m <= m1; m += m1 > 12 ? 4 : 2) letra(g, String(m), X(m), 738, 36, "#1e2632"); letra(g, "minutos", 590, 790, 36, "#1e2632"); letra(g, "°C", 76, 44, 38, "#1e2632");
  g.strokeStyle = "#0b7a4b"; g.lineWidth = 5; g.setLineDash([16, 14]); g.beginPath(); g.moveTo(140, Y(hierve)); g.lineTo(1040, Y(hierve)); g.stroke(); g.setLineDash([]); letra(g, "aquí hirvió", 160, Y(hierve) - 30, 38, "#0b5a3a", "left");
  g.strokeStyle = "#d4202a"; g.lineWidth = 8; g.beginPath(); puntos.forEach((p, i) => (i ? g.lineTo(X(p.m), Y(p.t)) : g.moveTo(X(p.m), Y(p.t)))); g.stroke();
  g.fillStyle = "#d4202a"; for (const p of puntos) { g.beginPath(); g.arc(X(p.m), Y(p.t), 13, 0, 7); g.fill(); }
  return c;
}
