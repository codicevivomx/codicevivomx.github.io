// Amatl en esta pieza: la hoja que se guarda en el cuaderno. Dos probetas dibujadas con sus números, la liga de cada predicción y la resta.
export const distancia = (liga, nivel) => { const d = Math.round(nivel) - Math.round(liga); return d === 0 ? "le atiné" : `${Math.abs(d)} mL ${d > 0 ? "abajo" : "arriba"}`; };
export function hojaDelCuaderno(s, D) {
  const W = 1120, H = 820, c = document.createElement("canvas"); c.width = W; c.height = H; const g = /** @type {CanvasRenderingContext2D} */ (c.getContext("2d"));
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, W, H); g.lineCap = "round"; g.textBaseline = "middle";
  const y = (mL) => 640 - (mL - 42) * 20, linea = (x0, y0, x1, y1, color, ancho) => { g.strokeStyle = color; g.lineWidth = ancho; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
  const letra = (t, x, yy, px, color = "#0d1015", peso = 700, al = "center") => { g.font = `${peso} ${px}px Inter, system-ui, sans-serif`; g.fillStyle = color; g.textAlign = /** @type {CanvasTextAlign} */ (al); g.fillText(t, x, yy); };
  [["t1", "Piedra, 24 g", 300], ["t2", "Tornillo, 31 g", 840]].forEach(([id, nombre, x]) => {
    const n = s["nivel_" + id], liga = s["liga_" + id], a = 88; x = Number(x);
    g.fillStyle = "#bfe6fb"; g.fillRect(x - a, y(n), 2 * a, 680 - y(n)); linea(x - a, y(n), x + a, y(n), "#0b6ea8", 5);
    for (let m = 44; m <= 70; m++) { const diez = m % 10 === 0; linea(x - a, y(m), x - a + (diez ? 58 : m % 5 === 0 ? 40 : 24), y(m), "#1e2632", diez ? 5 : 3); if (diez) letra(String(m), x - a + 92, y(m), 34); }
    linea(x + a, 60, x + a, 680, "#5c6b80", 6); g.beginPath(); g.moveTo(x - a, 680); g.lineTo(x - a, 122); g.quadraticCurveTo(x - a, 84, x - a - 24, 62); g.stroke(); linea(x - a, 680, x + a, 680, "#5c6b80", 6);
    linea(x + a + 22, y(50), x + a + 22, y(n), "#0b6ea8", 6); linea(x + a + 10, y(50), x + a + 22, y(50), "#0b6ea8", 6); linea(x + a + 10, y(n), x + a + 22, y(n), "#0b6ea8", 6);
    letra(`${Math.round(n - 50)} mL`, x + a + 36, y((50 + n) / 2), 34, "#0b5a8a", 800, "left");
    linea(x - a - 14, y(liga), x + a + 14, y(liga), "#e07a00", 10); letra(`Yo creía ${Math.round(liga)}`, x - a - 26, Math.max(26, y(liga) - 20), 32, "#9c4f00", 800, "right"); letra(distancia(liga, n), x - a - 26, Math.max(26, y(liga) - 20) + 38, 28, "#9c4f00", 700, "right");
    letra(String(nombre), x, 724, 34); letra(`${Math.round(n)} − 50 = ${Math.round(n - 50)} mL`, x, 772, 36, "#0b5a8a", 800);
  });
  return c;
}
