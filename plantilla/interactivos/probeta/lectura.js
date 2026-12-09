// Probeta · la lectura de cerca dibujada en 2D: el tramo de la probeta alrededor del agua, con la escala en la pared de
// enfrente (patrón de ISO 384: larga cada 10 mL con número, media cada 5, corta cada 1), el menisco, la línea de tus ojos
// y el gotero arriba del agua. La paralaje sale de la geometría: la escala está 12.9 mm delante del centro del menisco y
// los ojos a 150 mm, así que con los ojos `ojos` mm arriba la curva parece `ojos × 12.9 / (150 × 1.913)` mL más arriba
// (la misma fórmula que `lectura_aparente` en probeta.json). La usan la página (canvas «campo») y «Lectura real».

const tinta = "#1c2333", gris = "#525a6b", coral = "#d9694f", verde = "#2e8b57", papel = "#f4f1e8";
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
export const MM_POR_ML = 1.913, RADIO_MM = 12.9, DIST_MM = 150, SUBIDA_MM = 2.5, CAPILAR_MM = 2.7;
export const corrimiento = (ojos) => (ojos * RADIO_MM) / (DIST_MM * MM_POR_ML);   // mL que parece subir la curva

// g: contexto · W, H en px · v: { nivel, ojos, inclinacion, rota, solido_mm (alto del sólido), solido_tipo,
//   gotero: { y (0 arriba … 1 dentro del agua), gota (0–1 o null), guia }, orilla (marca la orilla y lo más bajo) }
// devuelve la geometría para los toques: { ojosPx, gotero: { x0, x1, y0, y1 } } (px del canvas)
export function dibujarLectura(g, W, H, v, { gotero = true } = {}) {
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = papel; g.fillRect(0, 0, W, H);
  const u = Math.min(W / 640, H / 440);
  const cx = W * 0.5, R = 108 * u, pared = 11 * u, ppmm = R / RADIO_MM, ppml = ppmm * MM_POR_ML;
  const nivel = Math.max(0, v.nivel || 0), centro = limitar(nivel, 9, 104), cy = H * 0.58;
  const Y = (mL) => cy - (mL - centro) * ppml;                      // altura en pantalla de la raya de `mL`
  const ap = nivel + corrimiento(v.ojos || 0);                        // dónde parece estar lo más bajo de la curva
  const ys = Y(ap), hm = SUBIDA_MM * ppmm, lc = CAPILAR_MM * ppmm;
  const incl = (v.inclinacion || 0) * Math.PI / 180;
  // superficie vista de lado: plana en medio, sube junto al vidrio; inclinada si la probeta lo está
  const sup = (x) => ys - hm * Math.exp(-(R - Math.abs(x - cx)) / lc) + (x - cx) * Math.tan(Math.min(incl, 1.2));
  // el vidrio
  g.fillStyle = "#c9d8e3"; g.fillRect(cx - R - pared, -4, 2 * (R + pared), H + 8);
  g.fillStyle = "#e3edf4"; g.fillRect(cx - R, -4, 2 * R, H + 8);
  // el sólido en el fondo (si se alcanza a ver)
  if (v.solido_mm > 0) {
    const yTope = Y(v.solido_mm / MM_POR_ML), yBase = Y(0);
    if (yTope < H) {
      g.fillStyle = v.solido_tipo === "canicas" ? "#7fb6a5" : v.solido_tipo === "tornillo" ? "#9aa1ab" : "#8d8a84";
      g.beginPath(); g.roundRect(cx - R * 0.78, yTope, R * 1.56, Math.max(4, yBase - yTope + 20 * u), 26 * u); g.fill();
      g.strokeStyle = "rgba(28,35,51,.45)"; g.lineWidth = 1.5 * u; g.stroke();
    }
  }
  // el agua: debajo de la superficie
  if (nivel > 0.02) {
    g.beginPath(); g.moveTo(cx - R, H + 4);
    for (let x = cx - R; x <= cx + R + 0.5; x += 3 * u) g.lineTo(x, sup(x));
    g.lineTo(cx + R, H + 4); g.closePath();
    g.fillStyle = "rgba(120,178,226,.62)"; g.fill();
    // la superficie vista desde arriba o desde abajo: una elipse que se ve más gruesa cuanto más lejos del nivel
    const b = Math.min(R * 0.5, (R * Math.abs(v.ojos || 0)) / DIST_MM);
    if (b > 2 * u && incl < 0.03) {
      g.beginPath(); g.ellipse(cx, ys - hm * 0.35, R * 0.97, b, 0, 0, Math.PI * 2);
      g.fillStyle = v.ojos > 0 ? "rgba(200,226,246,.75)" : "rgba(80,140,200,.45)"; g.fill();
    }
    // el menisco: la línea oscura de la curva
    g.beginPath();
    for (let x = cx - R; x <= cx + R + 0.5; x += 2 * u) (x === cx - R ? g.moveTo(x, sup(x)) : g.lineTo(x, sup(x)));
    g.strokeStyle = "#2f6ea8"; g.lineWidth = 3.2 * u; g.stroke();
  }
  // la escala (pared de enfrente): blanca con borde oscuro para que se vea sobre el vidrio y sobre el agua
  g.textAlign = "left"; g.textBaseline = "middle"; g.font = `700 ${Math.round(19 * u)}px system-ui, sans-serif`;
  for (let mL = Math.max(10, Math.floor(centro - 16)); mL <= Math.min(100, Math.ceil(centro + 16)); mL++) {
    const y = Y(mL); if (y < -10 || y > H + 10) continue;
    const media = mL % 10 === 0 ? 0.62 : mL % 5 === 0 ? 0.42 : 0.26;
    g.lineCap = "round";
    g.strokeStyle = "rgba(28,35,51,.55)"; g.lineWidth = (mL % 10 === 0 ? 5.4 : 4) * u;
    g.beginPath(); g.moveTo(cx - R * media, y); g.lineTo(cx + R * media, y); g.stroke();
    g.strokeStyle = "#fbfaf5"; g.lineWidth = (mL % 10 === 0 ? 3.2 : 2.2) * u;
    g.beginPath(); g.moveTo(cx - R * media, y); g.lineTo(cx + R * media, y); g.stroke();
    if (mL % 10 === 0) {
      g.lineWidth = 4 * u; g.strokeStyle = "rgba(28,35,51,.6)"; g.strokeText(String(mL), cx + R * 0.68, y);
      g.fillStyle = "#fbfaf5"; g.fillText(String(mL), cx + R * 0.68, y);
    }
  }
  // una grieta si se estrelló
  if (v.rota) {
    g.strokeStyle = "#39404d"; g.lineWidth = 2 * u; g.beginPath();
    let px = cx - R * 0.9, py = H * 0.9; g.moveTo(px, py);
    for (let k = 0; k < 8; k++) { px += R * 0.24; py -= (k % 2 ? 26 : 8) * u; g.lineTo(px, py); }
    g.stroke();
  }
  // brillo del vidrio
  g.fillStyle = "rgba(255,255,255,.5)"; g.fillRect(cx + R * 0.82, -4, 6 * u, H + 8);
  // leíste en la orilla: dos líneas, lo que leíste y lo correcto
  if (v.orilla && nivel > 0) {
    const raya = (y, color, texto, abajo) => {
      g.strokeStyle = color; g.lineWidth = 2.5 * u; g.setLineDash([9 * u, 6 * u]);
      g.beginPath(); g.moveTo(cx - R - 40 * u, y); g.lineTo(cx + R + 30 * u, y); g.stroke(); g.setLineDash([]);
      g.font = `700 ${Math.round(14 * u)}px system-ui, sans-serif`; g.textAlign = "right"; g.fillStyle = color;
      g.fillText(texto, cx - R - 46 * u, y + (abajo ? 9 : -9) * u);
    };
    raya(sup(cx - R + 1), coral, "Leíste aquí (orilla)", false);
    raya(sup(cx), verde, "Aquí se lee (lo más bajo)", true);
  }
  // el gotero: entra desde arriba, en medio del tubo
  const geo = { ojosPx: (H * 0.4) / 120, gotero: null };
  if (gotero && v.gotero) {
    const punta = limitar(v.gotero.y >= 1 ? ys + 34 * u : ys - 70 * u, 26 * u, H - 20 * u), w = 13 * u;
    g.fillStyle = "rgba(250,250,250,.92)"; g.strokeStyle = "#7d8796"; g.lineWidth = 1.6 * u;
    g.beginPath(); g.moveTo(cx - w / 2, -4); g.lineTo(cx - w / 2, punta - 20 * u); g.lineTo(cx - 2.5 * u, punta); g.lineTo(cx + 2.5 * u, punta);
    g.lineTo(cx + w / 2, punta - 20 * u); g.lineTo(cx + w / 2, -4); g.closePath(); g.fill(); g.stroke();
    if (v.gotero.y >= 1) { g.fillStyle = "rgba(120,178,226,.8)"; g.fillRect(cx - w / 2 + 2 * u, Math.min(ys, punta - 22 * u), w - 4 * u, punta - 22 * u - Math.min(ys, punta - 22 * u)); }
    if (v.gotero.gota != null && v.gotero.y < 1) {
      const k = v.gotero.gota, gy = punta + 6 * u + (ys - punta - 6 * u) * k * k;
      g.fillStyle = "#5a9fd6"; g.beginPath(); g.ellipse(cx, gy, 4.5 * u, 6 * u, 0, 0, Math.PI * 2); g.fill();
    }
    g.font = `700 ${Math.round(13 * u)}px system-ui, sans-serif`; g.textAlign = "left"; g.fillStyle = gris;
    g.fillText("Gotero", cx + w / 2 + 8 * u, Math.max(16 * u, punta - 40 * u));
    if (v.gotero.guia) {                              // Guíame: una flecha que señala el gotero
      const fx = cx + w / 2 + 34 * u, fy = Math.max(30 * u, punta - 70 * u);
      g.strokeStyle = coral; g.lineWidth = 4 * u; g.lineCap = "round";
      g.beginPath(); g.moveTo(fx + 30 * u, fy - 24 * u); g.lineTo(fx, fy); g.moveTo(fx, fy); g.lineTo(fx + 14 * u, fy - 1 * u); g.moveTo(fx, fy); g.lineTo(fx + 2 * u, fy - 14 * u); g.stroke();
    }
    geo.gotero = { x0: cx - 46 * u, x1: cx + 46 * u, y0: 0, y1: punta + 12 * u };
  }
  // los ojos y la línea de la vista hacia lo más bajo de la curva
  const ojos = v.ojos || 0, yReal = Y(nivel), ey = limitar(yReal - ojos * geo.ojosPx, 18 * u, H - 18 * u), ex = Math.max(26 * u, cx - R - pared - 92 * u);
  g.strokeStyle = Math.abs(ojos) <= 5 ? verde : coral; g.lineWidth = 2.2 * u; g.setLineDash([7 * u, 6 * u]);
  g.beginPath(); g.moveTo(ex + 18 * u, ey); g.lineTo(cx, ys); g.stroke(); g.setLineDash([]);
  g.fillStyle = "#fff"; g.strokeStyle = tinta; g.lineWidth = 1.6 * u;
  g.beginPath(); g.ellipse(ex, ey, 16 * u, 9.5 * u, 0, 0, Math.PI * 2); g.fill(); g.stroke();
  g.fillStyle = tinta; g.beginPath(); g.arc(ex + 4 * u, ey, 4.8 * u, 0, Math.PI * 2); g.fill();
  g.font = `700 ${Math.round(13 * u)}px system-ui, sans-serif`; g.textAlign = "center"; g.fillStyle = Math.abs(ojos) <= 5 ? verde : gris;
  if (!v.orilla) {                               // con las dos líneas de la orilla, el ojo va sin texto (no se enciman)
    g.fillText("Tus ojos", ex, ey - 20 * u);
    g.fillText(Math.abs(ojos) <= 5 ? "a nivel" : ojos > 0 ? "arriba" : "abajo", ex, ey + 22 * u);
  }
  return geo;
}
