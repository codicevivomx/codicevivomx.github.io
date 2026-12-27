// La carta de cerca (2D): la carta de colores en dos filas (1–7 y 8–14), cada campo con su número, y la tira que el
// alumno arrastra hasta el color que más se le parece. Debajo de cada fila hay un riel donde la tira se acomoda junto
// al campo (encaja en el más cercano); abajo, el lugar donde espera la tira al abrir.
// Consecuencias que se dibujan: la tira deslavada y corrida si pasó el tiempo, empapada (chorro), con dos colores
// (usada dos veces) o con la mancha del dedo; junto al campo correcto una tira fantasma («Aquí va») cuando se eligió un
// color lejano; la escala ácido / neutro / básico iluminada cuando se clasificó al revés.
// Nada depende solo del color: cada campo lleva su número y la info para lector dice junto a qué número está la tira.

export const NOMBRE_COLOR = { 1: "rojo", 2: "rojo", 3: "rojo anaranjado", 4: "naranja", 5: "amarillo anaranjado", 6: "amarillo", 7: "verde",
  8: "verde azulado", 9: "azul", 10: "azul", 11: "azul violeta", 12: "violeta", 13: "violeta", 14: "morado" };
const TINTA = "#1d2433", TINTA2 = "#5b6576", PAPEL_CARTA = "#f1f4f9", CORAL = "#e2554f", ANIL = "#3f51b5";

// lin/srgb para mezclar colores como luz (igual que el kit)
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const srgb = (c) => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);
export function mezclarHex(a, b, k) {
  const pa = parseInt(a, 16), pb = parseInt(b, 16);
  const ca = [(pa >> 16) & 255, (pa >> 8) & 255, pa & 255], cb = [(pb >> 16) & 255, (pb >> 8) & 255, pb & 255];
  return ca.map((x, i) => Math.round(srgb(lin(x / 255) * (1 - k) + lin(cb[i] / 255) * k) * 255).toString(16).padStart(2, "0")).join("").toUpperCase();
}

// geometría de la carta para un lienzo W × H (px del canvas)
export function geometria(W, H) {
  const m = Math.round(W * 0.045), anchoFila = W - 2 * m, fw = anchoFila / 7;
  // en el riel caben, uno debajo de otro: la tira, su letrero («Aquí va», «Elegiste») y el de ácido, neutro o básico. Si el lienzo es bajo, todo se achica parejo
  const n0 = Math.max(13, fw * 0.3), k = Math.min(1, H / (m * 1.5 + n0 * 9.7 + fw * 0.62 * 6.56));
  const fh = fw * 0.62 * k, num = Math.max(13, n0 * k), riel = fh * 1.33 + num * 2.3;
  const y1 = m + num * 1.6, y2 = y1 + fh + riel + num * 1.5;
  const filas = [y1, y2];
  const campos = [];
  for (let n = 1; n <= 14; n++) {
    const f = n <= 7 ? 0 : 1, i = (n - 1) % 7, x0 = m + i * fw;
    campos.push({ n, x0: x0 + fw * 0.06, x1: x0 + fw * 0.94, y0: filas[f], y1: filas[f] + fh, cx: x0 + fw / 2, rielY: filas[f] + fh });
  }
  const esperaY = y2 + fh + riel + num * 2;            // con lugar para la flecha de la guía
  return { m, fw, fh, num, riel, filas, campos, espera: { cx: W / 2, y: esperaY }, alto: H };
}

// dónde va la tira: junto a un campo (zona pegada abajo del campo) o en la espera (pos 0)
function lugarTira(g, pos) {
  const ancho = g.fw * 0.5;
  if (pos >= 1 && pos <= 14) { const c = g.campos[pos - 1]; return { x: c.cx - ancho / 2, y: c.rielY + g.fh * 0.08, ancho }; }
  return { x: g.espera.cx - ancho / 2, y: g.espera.y, ancho };
}

// d: { colores, papel, tira: { hex, hex2?, corrido, deslavado, mancha, seca }, pos, arrastre: {x,y}|null, fantasma: n|0,
//      escala: bool, guia: bool, segundos, t }
export function dibujarCarta(ctx, W, H, d) {
  const g = geometria(W, H);
  ctx.fillStyle = "#dfe6ee"; ctx.fillRect(0, 0, W, H);      // el mismo fondo de .t-campo: transparente, revisar-lectura lo tomaba por negro
  // la carta: blanco frío (el de kit/pintura.js) con borde
  ctx.fillStyle = PAPEL_CARTA; redondo(ctx, g.m * 0.4, g.m * 0.4, W - g.m * 0.8, g.filas[1] + g.fh + g.riel + g.num * 0.6 - g.m * 0.4, 14); ctx.fill();
  ctx.strokeStyle = "rgba(29,36,51,.18)"; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
  for (const c of g.campos) {
    ctx.fillStyle = "#" + d.colores[String(c.n)];
    redondo(ctx, c.x0, c.y0, c.x1 - c.x0, c.y1 - c.y0, 4); ctx.fill();
    ctx.fillStyle = TINTA; ctx.font = `700 ${Math.round(g.num)}px system-ui, sans-serif`;
    ctx.fillText(String(c.n), c.cx, c.y0 - g.num * 0.35);
  }
  // ácido / neutro / básico: bajo cada fila, en el riel (letra chica, no estorba a la tira)
  const banda = (n0, n1, texto, fila, resalta) => {
    const a = g.campos[n0 - 1], b = g.campos[n1 - 1], y = g.filas[fila] + g.fh + g.riel - g.num * 0.25;
    ctx.strokeStyle = resalta ? CORAL : "rgba(29,36,51,.35)"; ctx.lineWidth = resalta ? 3 : 1.2;
    ctx.beginPath(); ctx.moveTo(a.x0 + 2, y - g.num * 0.9); ctx.lineTo(a.x0 + 2, y - g.num * 0.6); ctx.lineTo(b.x1 - 2, y - g.num * 0.6); ctx.lineTo(b.x1 - 2, y - g.num * 0.9); ctx.stroke();
    ctx.fillStyle = resalta ? CORAL : TINTA2; ctx.font = `${resalta ? 800 : 600} ${Math.round(g.num * 0.92)}px system-ui, sans-serif`;
    ctx.fillText(texto, (a.x0 + b.x1) / 2, y + g.num * 0.25);
  };
  banda(1, 6, "ácido (menos de 7)", 0, d.escala);
  banda(7, 7, "neutro", 0, d.escala);
  banda(8, 14, "básico (más de 7)", 1, d.escala);
  // el campo donde está la tira: marco (no color)
  if (d.pos >= 1 && !d.arrastre) {
    const c = g.campos[d.pos - 1];
    ctx.strokeStyle = TINTA; ctx.lineWidth = 3; redondo(ctx, c.x0 - 3, c.y0 - 3, c.x1 - c.x0 + 6, c.y1 - c.y0 + 6, 6); ctx.stroke();
  }
  // tira fantasma junto al campo que le toca (consecuencia de elegir un color lejano)
  if (d.fantasma >= 1) {
    const l = lugarTira(g, d.fantasma);
    ctx.save(); ctx.globalAlpha = 0.9; dibujarTira(ctx, l.x, l.y, l.ancho, g.fh * 1.25, d.tira, d.papel, true); ctx.restore();
    etiqueta(ctx, "Aquí va", l.x + l.ancho / 2, l.y + g.fh * 1.25 + g.num * 0.9, g.num * 0.92, ANIL);
    if (d.pos >= 1 && !d.arrastre) { const k = lugarTira(g, d.pos); etiqueta(ctx, "Elegiste", k.x + k.ancho / 2, k.y + g.fh * 1.25 + g.num * 0.9, g.num * 0.92, CORAL); }
  }
  // la tira (o arrastrándose con el dedo)
  let l = lugarTira(g, d.pos);
  if (d.arrastre) l = { ...l, x: d.arrastre.x - l.ancho / 2, y: d.arrastre.y - g.fh * 0.3 };
  const largo = d.pos >= 1 && !d.arrastre ? g.fh * 1.25 : g.fh * 1.9;
  dibujarTira(ctx, l.x, l.y, l.ancho, largo, d.tira, d.papel, false);
  if (d.pos === 0 && !d.arrastre) {
    ctx.fillStyle = TINTA; ctx.font = `600 ${Math.round(g.num * 0.92)}px system-ui, sans-serif`; ctx.textAlign = "left";
    ctx.fillText("Tu tira: arrástrala", l.x + l.ancho + g.num * 0.6, l.y + g.num * 0.9);
    ctx.fillText("junto a su color", l.x + l.ancho + g.num * 0.6, l.y + g.num * 2);
    ctx.textAlign = "center";
  }
  // guía: flecha que late sobre la tira
  if (d.guia && !d.arrastre) {
    const k = 0.5 + 0.5 * Math.sin((d.t || 0) / 220), x = l.x + l.ancho / 2, y = l.y - g.num * (0.4 + 0.35 * k);
    ctx.fillStyle = CORAL; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - g.num * 0.6, y - g.num * 0.9); ctx.lineTo(x + g.num * 0.6, y - g.num * 0.9); ctx.closePath(); ctx.fill();
  }
  // reloj de la tira mojada
  if (d.segundos != null && !d.tira.seca) {
    const tarde = d.segundos > 30;
    ctx.textAlign = "right"; ctx.fillStyle = tarde ? CORAL : TINTA; ctx.font = `${tarde ? 800 : 600} ${Math.round(g.num * 0.92)}px system-ui, sans-serif`;
    ctx.textBaseline = "bottom";   // abajo a la derecha, junto a la espera de la tira: no tapa los números
    ctx.fillText(tarde ? "Más de 30 s: ya se corrió" : `Mojada hace ${Math.floor(d.segundos)} s`, W - g.m, H - g.m * 0.5);
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "center";
  }
  const tiraR = { x0: l.x - g.fw * 0.25, x1: l.x + l.ancho + g.fw * 0.25, y0: l.y - g.fh * 0.3, y1: l.y + largo + g.fh * 0.2 };
  return { ...g, tira: tiraR };
}

// la tira: zona de color arriba (pegada al campo) y papel seco abajo
function dibujarTira(ctx, x, y, ancho, largo, t, papel, fantasma) {
  const zona = Math.min(largo * 0.45, ancho * 1.3);
  ctx.fillStyle = "#" + (t.deslavado ? mezclarHex(papel, "F4F1E6", 0.35) : papel);
  ctx.fillRect(x, y, ancho, largo);
  let hex = t.hex || papel;
  if (t.deslavado) hex = mezclarHex(hex, "F4F1E6", Math.min(0.55, t.deslavado));
  if (t.hex2) {                                              // dos sustancias: mitad y mitad, sin coincidir con la carta
    ctx.fillStyle = "#" + hex; ctx.fillRect(x, y, ancho / 2, zona);
    ctx.fillStyle = "#" + t.hex2; ctx.fillRect(x + ancho / 2, y, ancho / 2, zona);
    ctx.fillStyle = "#" + mezclarHex(hex, t.hex2, 0.5); ctx.fillRect(x + ancho * 0.3, y, ancho * 0.4, zona);
  } else { ctx.fillStyle = "#" + hex; ctx.fillRect(x, y, ancho, zona); }
  if (t.corrido) {                                           // el color baja por el papel (empapada o tarde)
    const gr = ctx.createLinearGradient(0, y + zona, 0, y + zona + largo * 0.5 * Math.min(1, t.corrido));
    gr.addColorStop(0, "#" + hex); gr.addColorStop(1, "#" + papel);
    ctx.fillStyle = gr; ctx.fillRect(x, y + zona, ancho, largo * 0.5 * Math.min(1, t.corrido));
  }
  if (t.mancha) { ctx.fillStyle = "#E8852C"; ctx.beginPath(); ctx.ellipse(x + ancho * 0.55, y + zona * 0.55, ancho * 0.32, zona * 0.3, 0.4, 0, Math.PI * 2); ctx.fill(); }
  ctx.lineWidth = fantasma ? 2 : 1.4; ctx.strokeStyle = fantasma ? ANIL : "rgba(29,36,51,.55)";
  if (fantasma) ctx.setLineDash([5, 4]);
  ctx.strokeRect(x, y, ancho, largo); ctx.setLineDash([]);
}
function etiqueta(ctx, t, x, y, px, color) { ctx.fillStyle = color; ctx.font = `800 ${Math.round(px)}px system-ui, sans-serif`; ctx.fillText(t, x, y); }
function redondo(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

// el campo más cercano a un punto (px del canvas); 0 si cae en la espera, abajo de la carta
export function campoMasCercano(g, x, y) {
  if (y > g.filas[1] + g.fh + g.riel + g.num * 0.6) return 0;
  let mejor = 0, dm = Infinity;
  for (const c of g.campos) { const d = Math.hypot(x - c.cx, (y - (c.y0 + c.y1) / 2) * 0.8); if (d < dm) { dm = d; mejor = c.n; } }
  return mejor;
}
