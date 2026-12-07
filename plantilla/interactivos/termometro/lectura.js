// Termómetro · la lectura de cerca dibujada en 2D: la escala junto a la punta de la columna (con la paralaje según la
// altura de los ojos), la línea de la vista y, a la derecha, la tabla del alumno como gráfica (°C por minuto).
// La usan la página (canvas «campo») y la tarjeta «Lectura real» (canvas «foto-lectura»).

const tinta = "#1c2333", gris = "#525a6b", rojo = "#d4202a", coral = "#d9694f", papel = "#f4f1e8", anil = "#3e6fb0";
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));

// cuánto parece correrse la columna (°C) con los ojos a `ojos` mm de su punta: arriba se lee de más.
// Ilustrativo y exagerado (la real, con la columna 1.3 mm detrás de la escala, es ≈ 0.3 °C a 80 mm).
export const corrimiento = (ojos) => (ojos / 120) * 1.0;

// g: contexto · W, H en px · v: { lectura, ojos, cortada, estrellado, anotaciones: [{ m, t }], minuto, calentando }
// tabla: si se dibuja la gráfica a la derecha · devuelve la geometría (zona de la escala, px por °C) para los toques
export function dibujarLectura(g, W, H, v, { tabla = true } = {}) {
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = papel; g.fillRect(0, 0, W, H);
  const u = W / 640, Wl = tabla ? W * 0.52 : W;
  const centro = limitar(v.lectura, -4, 104), ppc = (H * 0.86) / 12, cy = H * 0.5;
  const y = (t) => cy - (t - centro) * ppc;
  const cx = Wl * (tabla ? 0.56 : 0.5), tw = Math.min(Wl * 0.42, 150 * u * (tabla ? 1 : 1.3));
  // el vástago: vidrio con fondo blanco
  g.save();
  g.beginPath(); g.roundRect(cx - tw / 2, -10, tw, H + 20, 10 * u); g.fillStyle = "#e6f1f8"; g.fill(); g.strokeStyle = "#9db6c8"; g.lineWidth = 1.5 * u; g.stroke();
  g.fillStyle = "#fbfaf6"; g.fillRect(cx - tw * 0.36, -10, tw * 0.72, H + 20);
  g.clip();
  // la escala: rayas cada 1 °C, medianas cada 5, largas y números cada 10
  g.strokeStyle = tinta; g.fillStyle = tinta; g.textAlign = "right"; g.textBaseline = "middle";
  g.font = `700 ${Math.round(17 * u)}px system-ui, sans-serif`;
  const x0 = cx - tw * 0.04;
  for (let t = Math.floor(centro - 8); t <= Math.ceil(centro + 8); t++) {
    if (t < -10 || t > 110) continue;
    const yy = y(t), largo = t % 10 === 0 ? 0.26 : t % 5 === 0 ? 0.18 : 0.11;
    g.lineWidth = (t % 10 === 0 ? 2.2 : 1.3) * u;
    g.beginPath(); g.moveTo(x0, yy); g.lineTo(x0 - tw * largo, yy); g.stroke();
    if (t % 10 === 0) g.fillText(String(t), x0 - tw * 0.3, yy);
  }
  // la columna roja (detrás de la escala): se ve corrida según los ojos
  const ver = v.lectura + corrimiento(v.ojos || 0), cw = Math.max(4 * u, tw * 0.07), colx = cx + tw * 0.09;
  g.fillStyle = rojo;
  if (v.cortada) {                                  // dos tramos con un hueco: la parte de arriba quedó separada
    g.fillRect(colx - cw / 2, y(ver - 5), cw, H);
    g.fillRect(colx - cw / 2, y(ver), cw, y(ver - 3.8) - y(ver));
  } else g.fillRect(colx - cw / 2, y(ver), cw, H);
  g.beginPath(); g.ellipse(colx, y(ver), cw / 2, cw * 0.35, 0, Math.PI, 0); g.fill();
  if (v.estrellado) {                                // grieta del choque térmico
    g.strokeStyle = "#5b6470"; g.lineWidth = 1.6 * u; g.beginPath();
    let px = cx - tw * 0.45, py = H * 0.72;
    g.moveTo(px, py);
    for (let k = 0; k < 7; k++) { px += tw * 0.13; py += (k % 2 ? -1 : 1) * 9 * u - 3 * u; g.lineTo(px, py); }
    g.stroke();
  }
  g.fillStyle = "rgba(255,255,255,.55)"; g.fillRect(cx + tw * 0.28, -10, tw * 0.05, H + 20);   // brillo del vidrio
  g.restore();
  // los ojos y la línea de la vista hacia la punta de la columna
  const ojos = v.ojos || 0, ey = limitar(y(v.lectura) - (ojos / 120) * H * 0.4, 18 * u, H - 18 * u), ex = Math.max(22 * u, cx - tw / 2 - 70 * u);
  g.strokeStyle = Math.abs(ojos) <= 5 ? "#2e8b57" : coral; g.lineWidth = 2 * u; g.setLineDash([7 * u, 6 * u]);
  g.beginPath(); g.moveTo(ex + 16 * u, ey); g.lineTo(colx + tw * 0.2, y(v.lectura) + (y(v.lectura) - ey) * (tw * 0.2 / Math.max(1, colx - ex))); g.stroke();
  g.setLineDash([]);
  g.fillStyle = "#fff"; g.strokeStyle = tinta; g.lineWidth = 1.6 * u;
  g.beginPath(); g.ellipse(ex, ey, 15 * u, 9 * u, 0, 0, Math.PI * 2); g.fill(); g.stroke();
  g.fillStyle = tinta; g.beginPath(); g.arc(ex + 4 * u, ey, 4.5 * u, 0, Math.PI * 2); g.fill();
  g.font = `600 ${Math.round(12 * u)}px system-ui, sans-serif`; g.textAlign = "left"; g.fillStyle = gris;
  g.fillText(Math.abs(ojos) <= 5 ? "a nivel" : ojos > 0 ? "arriba" : "abajo", ex - 15 * u, ey + 21 * u);
  const geo = { x0: 0, x1: Wl, ppc, ojosPx: (H * 0.4) / 120 };
  if (!tabla) return geo;
  // la tabla del alumno como gráfica
  const gx0 = Wl + 30 * u, gx1 = W - 14 * u, gy0 = H * 0.2, gy1 = H * 0.86;
  const ms = v.anotaciones || [], mMax = Math.max(10, Math.ceil((v.minuto || 0) + 1), ...ms.map((a) => a.m + 1));
  const X = (m) => gx0 + (gx1 - gx0) * (m / mMax), Y = (t) => gy1 - (gy1 - gy0) * (limitar(t, 0, 100) / 100);
  g.fillStyle = tinta; g.textAlign = "left"; g.font = `700 ${Math.round(14 * u)}px system-ui, sans-serif`;
  g.fillText("Tu tabla", gx0 - 22 * u, H * 0.07);
  g.font = `600 ${Math.round(11.5 * u)}px system-ui, sans-serif`; g.fillStyle = gris;
  g.fillText(`Minuto ${Math.floor(v.minuto || 0)}${v.calentando ? " · mechero encendido" : ""}`, gx0 - 22 * u, H * 0.13);
  g.strokeStyle = "#c8c4b8"; g.lineWidth = 1 * u; g.textAlign = "right";
  for (let t = 0; t <= 100; t += 20) { g.beginPath(); g.moveTo(gx0, Y(t)); g.lineTo(gx1, Y(t)); g.stroke(); g.fillText(String(t), gx0 - 5 * u, Y(t)); }
  g.textAlign = "center";
  for (let m = 0; m <= mMax; m += mMax > 12 ? 4 : 2) g.fillText(String(m), X(m), gy1 + 13 * u);
  g.fillText("min", (gx0 + gx1) / 2, gy1 + 27 * u);
  g.save(); g.translate(gx0 - 28 * u, (gy0 + gy1) / 2); g.rotate(-Math.PI / 2); g.fillText("°C", 0, 0); g.restore();
  if (ms.length) {
    g.strokeStyle = anil; g.lineWidth = 2 * u; g.beginPath();
    ms.forEach((a, k) => (k ? g.lineTo(X(a.m), Y(a.t)) : g.moveTo(X(a.m), Y(a.t)))); g.stroke();
    g.fillStyle = coral; g.strokeStyle = tinta; g.lineWidth = 1 * u;
    for (const a of ms) { g.beginPath(); g.arc(X(a.m), Y(a.t), 4.5 * u, 0, Math.PI * 2); g.fill(); g.stroke(); }
  } else {
    g.fillStyle = gris; g.fillText("Sin lecturas: toca «Anotar»", (gx0 + gx1) / 2, (gy0 + gy1) / 2);
  }
  return geo;
}
