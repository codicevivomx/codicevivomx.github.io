// Termómetro · la lectura de cerca dibujada en 2D: la escala junto a la punta de la columna (con la paralaje según la
// altura de los ojos), la línea de la vista y la tabla del alumno como gráfica (°C por minuto).
// La usan la página (canvas «campo») y la tarjeta «Lectura real» (canvas «foto-lectura»).
// Todo se mide en px de la pantalla (px = puntos del lienzo por px de CSS): ninguna letra baja de 13. Se acomoda sola: en una pantalla parada, la
// escala arriba y la gráfica abajo; en una ancha, lado a lado; si no cabe la gráfica, solo la escala y cuántas lecturas van.

const tinta = "#1c2333", gris = "#46536a", rojo = "#d4202a", coral = "#d9694f", fondo = "#f5f8fc", reja = "#cbd5e2", anil = "#2f62ad";
const limitar = (v, a, b) => Math.min(b, Math.max(a, v)), letra = (g, px, peso = 600) => { g.font = `${peso} ${Math.round(px)}px Inter, system-ui, sans-serif`; };

// cuánto parece correrse la columna (°C) con los ojos a `ojos` mm de su punta: arriba se lee de más.
// Ilustrativo y exagerado (la real, con la columna 1.3 mm detrás de la escala, es ≈ 0.3 °C a 80 mm).
export const corrimiento = (ojos) => (ojos / 120) * 1.0;

/** cómo se reparte el lugar: "apilado" | "lado" | "solo" (ancho y alto en px de CSS) */
export const reparto = (/** @type {number} */ ancho, /** @type {number} */ alto, tabla = true) => (!tabla ? "solo" : alto >= ancho * 1.05 && alto >= 380 ? "apilado" : ancho >= 480 ? "lado" : "solo");

// g: contexto · W, H en px · v: { lectura, ojos, cortada, estrellado, anotaciones: [{ m, t }], minuto, calentando }
// tabla: si se dibuja la gráfica · px: puntos del lienzo por px de CSS · devuelve la geometría (zona de la escala, px por °C) para los toques
export function dibujarLectura(g, W, H, v, { tabla = true, px = 1 } = {}) {
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = fondo; g.fillRect(0, 0, W, H);
  const modo = reparto(W / px, H / px, tabla), Wl = modo === "lado" ? W * 0.48 : W, Hl = modo === "apilado" ? H * 0.57 : H;
  const ancho = W / px, u = px * (modo === "lado" && ancho >= 860 ? ancho / 560 : limitar(Math.min(Wl / px / 330, Hl / px / 250), 1, 1.6));          // en pantallas grandes todo crece un poco; en el proyector, hasta que la letra más chica mida 24
  const centro = limitar(v.lectura, -4, 104), ppc = (Hl * 0.9) / 11, cy = Hl * 0.5, y = (t) => cy - (t - centro) * ppc;
  const tw = Math.min(Wl * 0.44, 170 * u), cx = Wl * 0.6;
  g.save(); g.beginPath(); g.rect(0, 0, Wl, Hl); g.clip();
  // el vástago: vidrio con fondo blanco
  g.save();
  g.beginPath(); g.roundRect(cx - tw / 2, -12 * u, tw, Hl + 24 * u, 10 * u); g.fillStyle = "#dcebf6"; g.fill(); g.strokeStyle = "#8fabc0"; g.lineWidth = 1.5 * u; g.stroke();
  g.fillStyle = "#ffffff"; g.fillRect(cx - tw * 0.38, 0, tw * 0.76, Hl);
  g.clip();
  // la escala: rayas cada 1 °C, medianas cada 5, largas y números cada 10
  g.strokeStyle = tinta; g.fillStyle = tinta; g.textAlign = "right"; g.textBaseline = "middle"; letra(g, 22 * u, 750);
  const x0 = cx - tw * 0.02;
  for (let t = Math.floor(centro - 7); t <= Math.ceil(centro + 7); t++) {
    if (t < -10 || t > 110) continue;
    const yy = y(t), largo = t % 10 === 0 ? 0.16 : t % 5 === 0 ? 0.13 : 0.09;
    g.lineWidth = (t % 10 === 0 ? 3 : t % 5 === 0 ? 2.4 : 1.8) * u;
    g.beginPath(); g.moveTo(x0, yy); g.lineTo(x0 - tw * largo, yy); g.stroke();
    if (t % 10 === 0) g.fillText(String(t), x0 - tw * 0.185, yy + u);
  }
  // la columna roja (detrás de la escala): se ve corrida según los ojos
  const ver = v.lectura + corrimiento(v.ojos || 0), cw = Math.max(7 * u, tw * 0.075), colx = cx + tw * 0.1;
  g.fillStyle = rojo;
  if (v.cortada) {                                  // dos tramos con un hueco: la parte de arriba quedó separada
    g.fillRect(colx - cw / 2, y(ver - 5), cw, Hl);
    g.fillRect(colx - cw / 2, y(ver), cw, y(ver - 3.8) - y(ver));
  } else g.fillRect(colx - cw / 2, y(ver), cw, Hl);
  g.beginPath(); g.ellipse(colx, y(ver), cw / 2, cw * 0.35, 0, Math.PI, 0); g.fill();
  if (v.estrellado) {                                // grieta del choque térmico
    g.strokeStyle = "#5b6470"; g.lineWidth = 2 * u; g.beginPath();
    let gx = cx - tw * 0.45, gy = Hl * 0.72;
    g.moveTo(gx, gy);
    for (let k = 0; k < 7; k++) { gx += tw * 0.13; gy += (k % 2 ? -1 : 1) * 9 * u - 3 * u; g.lineTo(gx, gy); }
    g.stroke();
  }
  g.fillStyle = "rgba(255,255,255,.55)"; g.fillRect(cx + tw * 0.3, 0, tw * 0.05, Hl);   // brillo del vidrio
  g.restore();
  // los ojos y la línea de la vista hacia la punta de la columna
  const ojos = v.ojos || 0, nivel = Math.abs(ojos) <= 5, ey = limitar(y(v.lectura) - (ojos / 120) * Hl * 0.4, 20 * u, Hl - 40 * u), ex = Math.max(34 * u, (cx - tw / 2) * 0.42);
  g.strokeStyle = nivel ? "#1f8a55" : coral; g.lineWidth = 2.6 * u; g.setLineDash([8 * u, 6 * u]);
  g.beginPath(); g.moveTo(ex + 22 * u, ey); g.lineTo(colx + tw * 0.2, y(v.lectura) + (y(v.lectura) - ey) * (tw * 0.2 / Math.max(1, colx - ex))); g.stroke();
  g.setLineDash([]);
  letra(g, 22 * u, 750); g.textAlign = "right"; g.textBaseline = "middle"; g.fillStyle = tinta; g.strokeStyle = "#ffffff"; g.lineWidth = 7 * u; g.lineJoin = "round";      // el número, encima de la línea de la vista
  for (let t = Math.ceil((centro - 7) / 10) * 10; t <= centro + 7; t += 10) if (t >= 0 && t <= 100) { g.strokeText(String(t), x0 - tw * 0.185, y(t) + u); g.fillText(String(t), x0 - tw * 0.185, y(t) + u); }
  g.fillStyle = "#fff"; g.strokeStyle = tinta; g.lineWidth = 2 * u;
  g.beginPath(); g.ellipse(ex, ey, 20 * u, 12 * u, 0, 0, Math.PI * 2); g.fill(); g.stroke();
  g.fillStyle = tinta; g.beginPath(); g.arc(ex + 5 * u, ey, 6 * u, 0, Math.PI * 2); g.fill();
  letra(g, 15 * u, 700); g.textAlign = "center"; g.fillStyle = nivel ? "#17704a" : "#a8432b";
  g.fillText(nivel ? "a nivel" : ojos > 0 ? "arriba" : "abajo", ex, ey + 27 * u);
  g.restore();
  const geo = { x0: 0, x1: Wl, ppc, ojosPx: (Hl * 0.4) / 120, modo }, ms = v.anotaciones || [], minuto = `Minuto ${Math.floor(v.minuto || 0)}`;
  if (!tabla) return geo;
  if (modo === "solo") {                             // no cabe la gráfica legible: cuántas lecturas van; la tabla completa está en el montaje
    g.textAlign = "left"; g.textBaseline = "alphabetic"; letra(g, 14 * u); g.fillStyle = gris; g.fillText(minuto, 12 * u, Hl - 30 * u); g.fillText(`${ms.length} ${ms.length === 1 ? "lectura" : "lecturas"}`, 12 * u, Hl - 12 * u);
    return geo;
  }
  // la tabla del alumno como gráfica
  const X0 = modo === "lado" ? Wl : 0, Y0 = modo === "lado" ? 0 : Hl, gx0 = X0 + 46 * u, gx1 = W - 18 * u, gy0 = Y0 + 48 * u, gy1 = H - 40 * u;
  const mMax = Math.max(10, Math.ceil((v.minuto || 0) + 1), ...ms.map((a) => a.m + 1));
  const X = (m) => gx0 + (gx1 - gx0) * (m / mMax), Y = (t) => gy1 - (gy1 - gy0) * (limitar(t, 0, 100) / 100);
  g.textBaseline = "middle"; g.fillStyle = tinta; g.textAlign = "left"; letra(g, 16 * u, 750); g.fillText("Tu tabla", X0 + 14 * u, Y0 + 20 * u);
  letra(g, 14 * u); g.fillStyle = gris; g.textAlign = "right"; g.fillText(minuto + (v.calentando ? " · con flama" : ""), gx1, Y0 + 20 * u);
  g.strokeStyle = reja; g.lineWidth = 1.2 * px; letra(g, 13 * u);
  const cada = (gy1 - gy0) / 5 >= 17 * u ? 20 : 50;
  for (let t = 0; t <= 100; t += cada) { g.beginPath(); g.moveTo(gx0, Y(t)); g.lineTo(gx1, Y(t)); g.stroke(); g.fillText(String(t), gx0 - 7 * u, Y(t)); }
  g.textAlign = "center"; const salto = [2, 5, 10, 20, 50].find((s) => (gx1 - gx0) * s / mMax >= 30 * u) || 100;
  for (let m = 0; m <= mMax; m += salto) g.fillText(String(m), X(m), gy1 + 13 * u);
  g.fillText("minutos", (gx0 + gx1) / 2, gy1 + 29 * u);
  g.textAlign = "left"; g.fillText("°C", X0 + 14 * u, gy1 + 29 * u);
  if (ms.length) {
    g.strokeStyle = anil; g.lineWidth = 3 * u; g.beginPath();
    ms.forEach((a, k) => (k ? g.lineTo(X(a.m), Y(a.t)) : g.moveTo(X(a.m), Y(a.t)))); g.stroke();
    g.fillStyle = coral; g.strokeStyle = tinta; g.lineWidth = 1.4 * u;
    for (const a of ms) { g.beginPath(); g.arc(X(a.m), Y(a.t), 5.5 * u, 0, Math.PI * 2); g.fill(); g.stroke(); }
  } else {
    letra(g, 14 * u); g.fillStyle = gris; g.textAlign = "center"; const x = (gx0 + gx1) / 2, yy = (Y(cada === 20 ? 40 : 50) + Y(cada === 20 ? 60 : 0)) / 2, w = g.measureText("Toca «Anotar» y aquí sale tu curva").width;
    g.fillStyle = fondo; g.fillRect(x - w / 2 - 6 * u, yy - 11 * u, w + 12 * u, 22 * u); g.fillStyle = gris; g.fillText("Toca «Anotar» y aquí sale tu curva", x, yy);
  }
  return geo;
}
