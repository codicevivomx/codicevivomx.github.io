// Muestras del estereoscópico: objetos enteros dibujados a escala (mm), vistos desde arriba. Cada muestra tiene capas a
// distintas alturas (la profundidad de foco del estereoscópico es de 2 mm a 20× y 0.8 mm a 40×: a 40× no enfoca todo a
// la vez) y dos acabados por capa:
//   «refleja»  — con la luz de arriba (incidente): colores, brillos y sombras de la superficie;
//   «trasluz» — con la luz de abajo (transmitida): lo opaco se ve negro (silueta) y lo delgado deja pasar luz verde.
// ctx llega en mm, con el origen en el centro de la muestra (x a la derecha, y hacia abajo).

function azar(semilla) {                      // mulberry32: siempre el mismo dibujo
  let a = semilla >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const TAU = Math.PI * 2;

// ---------------------------------------------------------------- hormiga roja cosechadora (Pogonomyrmex barbatus), obrera ≈ 6.5 mm
const HORMIGA = (() => {
  const r = azar(11);
  // patas: [x, y del origen en el tórax, ángulos de fémur, tibia y tarso, largos (mm)] (lado derecho; el izquierdo, espejo)
  const patas = [
    { o: [0.28, -1.15], a: [-0.55, -1.05, -1.35], l: [1.05, 1.0, 0.95] },
    { o: [0.3, -0.55], a: [0.15, 0.55, 0.75], l: [1.15, 1.1, 1.0] },
    { o: [0.28, 0.0], a: [0.75, 1.15, 1.35], l: [1.35, 1.35, 1.2] },
  ];
  const pelos = Array.from({ length: 70 }, () => {
    const enGaster = r() < 0.6, a = r() * TAU, k = Math.sqrt(r());
    return enGaster ? [Math.cos(a) * 0.85 * k, 2.1 + Math.sin(a) * 1.1 * k, a] : [Math.cos(a) * 0.55 * k, -2.25 + Math.sin(a) * 0.55 * k, a];
  });
  return { patas, pelos };
})();

function pataH(ctx, p, s, grosor) {
  let [x, y] = [p.o[0] * s, p.o[1]];
  ctx.beginPath(); ctx.moveTo(x, y);
  p.a.forEach((a, i) => { x += Math.cos(a) * p.l[i] * s; y += Math.sin(a) * p.l[i]; ctx.lineTo(x, y); });
  ctx.lineWidth = grosor; ctx.stroke();
  return [x, y];
}
function antenaH(ctx, s) {               // geniculada: escapo largo y funículo doblado, con maza al final
  ctx.beginPath();
  ctx.moveTo(0.22 * s, -2.75); ctx.lineTo(0.95 * s, -3.35); ctx.quadraticCurveTo(1.0 * s, -3.75, 0.7 * s, -4.3);
  ctx.lineWidth = 0.11; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0.66 * s, -4.36, 0.09, 0.16, 0.4 * s, 0, TAU); ctx.fill();
}
function hormiga(ctx, modo, capa) {
  ctx.lineCap = ctx.lineJoin = "round";
  const silueta = modo === "trasluz";
  if (capa === 0) {                                           // patas y antenas: a ras de la placa
    ctx.strokeStyle = ctx.fillStyle = silueta ? "#000" : "#8c3518";
    for (const s of [1, -1]) {
      for (const p of HORMIGA.patas) pataH(ctx, p, s, 0.13);
      antenaH(ctx, s);
    }
    if (!silueta) {                                           // brillo en las patas (la luz de arriba)
      ctx.strokeStyle = "rgba(255,190,150,.35)";
      for (const s of [1, -1]) for (const p of HORMIGA.patas) pataH(ctx, p, s, 0.035);
    }
    return;
  }
  // cuerpo: cabeza, tórax (mesosoma), pecíolo y pospecíolo (la «cintura») y gáster, ≈ 1.6 mm de alto
  const parte = (fn, c1, c2, cx, cy, rr) => {
    ctx.beginPath(); fn();
    if (silueta) { ctx.fillStyle = "#000"; ctx.fill(); return; }
    const g = ctx.createRadialGradient(cx - rr * 0.35, cy - rr * 0.4, rr * 0.1, cx, cy, rr * 1.15);
    g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fill();
  };
  parte(() => ctx.ellipse(0, 2.15, 0.92, 1.18, 0, 0, TAU), "#a8492a", "#5a1f0d", 0, 2.15, 1.1);            // gáster
  parte(() => ctx.ellipse(0, 0.95, 0.3, 0.26, 0, 0, TAU), "#b5522c", "#6a2410", 0, 0.95, 0.3);           // pospecíolo
  parte(() => ctx.ellipse(0, 0.55, 0.22, 0.24, 0, 0, TAU), "#b5522c", "#6a2410", 0, 0.55, 0.25);         // pecíolo
  parte(() => {                                                                                       // tórax
    ctx.moveTo(0, -1.55); ctx.bezierCurveTo(0.5, -1.5, 0.48, -0.75, 0.33, -0.45); ctx.bezierCurveTo(0.26, -0.1, 0.32, 0.2, 0.18, 0.38);
    ctx.lineTo(-0.18, 0.38); ctx.bezierCurveTo(-0.32, 0.2, -0.26, -0.1, -0.33, -0.45); ctx.bezierCurveTo(-0.48, -0.75, -0.5, -1.5, 0, -1.55);
  }, "#c45a30", "#76290f", 0, -0.6, 0.9);
  parte(() => {                                                                                       // cabeza (cuadrada) con mandíbulas
    ctx.moveTo(-0.62, -1.75); ctx.quadraticCurveTo(-0.72, -2.4, -0.55, -2.85); ctx.lineTo(0.55, -2.85);
    ctx.quadraticCurveTo(0.72, -2.4, 0.62, -1.75); ctx.quadraticCurveTo(0, -1.55, -0.62, -1.75);
  }, "#c45a30", "#6e260e", 0, -2.3, 0.75);
  ctx.strokeStyle = ctx.fillStyle = silueta ? "#000" : "#5a1f0d";
  for (const s of [1, -1]) {                                                                          // mandíbulas
    ctx.beginPath(); ctx.moveTo(0.42 * s, -2.82); ctx.quadraticCurveTo(0.45 * s, -3.15, 0.08 * s, -3.18); ctx.lineWidth = 0.12; ctx.stroke();
  }
  if (silueta) {                                                                                      // a trasluz se ven los pelos del borde
    ctx.strokeStyle = "#000"; ctx.lineWidth = 0.025;
    for (const [x, y, a] of HORMIGA.pelos) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * 0.22, y + Math.sin(a) * 0.22); ctx.stroke(); }
    return;
  }
  ctx.fillStyle = "#1b0d08";                                                                          // ojos compuestos
  for (const s of [1, -1]) { ctx.beginPath(); ctx.ellipse(0.6 * s, -2.25, 0.11, 0.17, 0, 0, TAU); ctx.fill(); }
  ctx.fillStyle = "rgba(255,255,255,.6)";
  for (const s of [1, -1]) { ctx.beginPath(); ctx.arc(0.58 * s, -2.31, 0.035, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = "rgba(60,20,8,.55)"; ctx.lineWidth = 0.02;                                         // rugosidad de la cabeza y el tórax
  for (let k = -5; k <= 5; k++) { ctx.beginPath(); ctx.moveTo(k * 0.1, -2.75); ctx.quadraticCurveTo(k * 0.12, -2.25, k * 0.09, -1.8); ctx.stroke(); }
  for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(k * 0.09, -1.45); ctx.lineTo(k * 0.07, -0.5); ctx.stroke(); }
  ctx.strokeStyle = "rgba(255,225,190,.55)"; ctx.lineWidth = 0.022;                                    // pelos dorados
  for (const [x, y, a] of HORMIGA.pelos) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * 0.18, y + Math.sin(a) * 0.18); ctx.stroke(); }
  ctx.fillStyle = "rgba(255,240,220,.5)";                                                              // brillo de la luz de arriba
  ctx.beginPath(); ctx.ellipse(-0.3, 1.75, 0.22, 0.4, -0.3, 0, TAU); ctx.fill();
}

// ---------------------------------------------------------------- hoja: orilla del envés con pelos (tricomas) y nervaduras
const HOJA = (() => {
  const r = azar(23), venas = [], pelos = [];
  for (let k = -7; k <= 7; k++) {                  // nervaduras secundarias desde la central (y = 2 mm), hacia la orilla
    const x0 = k * 1.6 + r() * 0.4;
    venas.push([[x0, 2], [x0 + 1.4, -0.5 + r() * 0.4], [x0 + 2.2, -3 + r()]]);
  }
  for (let i = 0; i < 260; i++) {                  // pelos: más en las nervaduras y en la orilla
    const x = (r() - 0.5) * 26, y = -4.2 + r() * 10, a = -Math.PI / 2 + (r() - 0.5) * 1.6, l = 0.5 + r() * 1.1;
    pelos.push([x, y, a, l]);
  }
  return { venas, pelos };
})();
const orillaHoja = (x) => -4.4 + Math.sin(x * 0.9) * 0.35 + Math.sin(x * 2.3) * 0.12;     // borde dentado suave
function caminoHoja(ctx) {
  ctx.beginPath(); ctx.moveTo(-14, 14);
  for (let x = -14; x <= 14; x += 0.25) ctx.lineTo(x, orillaHoja(x));
  ctx.lineTo(14, 14); ctx.closePath();
}
function hoja(ctx, modo, capa) {
  const luz = modo === "trasluz";
  if (capa === 0) {                                // lámina, ≈ 0.2 mm de grueso
    caminoHoja(ctx);
    ctx.fillStyle = luz ? "#9fd45e" : "#4a7f2a"; ctx.fill();
    ctx.save(); caminoHoja(ctx); ctx.clip();
    if (!luz) {                                    // textura de la superficie: celdas poco marcadas
      ctx.fillStyle = "rgba(255,255,255,.05)";
      for (let i = 0; i < 400; i++) { const x = ((i * 37) % 280) / 10 - 14, y = ((i * 53) % 190) / 10 - 4.5; ctx.beginPath(); ctx.arc(x, y, 0.15, 0, TAU); ctx.fill(); }
    }
    ctx.strokeStyle = luz ? "rgba(40,80,20,.75)" : "rgba(170,210,110,.6)";      // nervaduras: claras por arriba, oscuras a trasluz
    ctx.lineWidth = 0.55; ctx.beginPath(); ctx.moveTo(-14, 2.2); ctx.quadraticCurveTo(0, 1.7, 14, 2.3); ctx.stroke();
    ctx.lineWidth = 0.22;
    for (const v of HOJA.venas) { ctx.beginPath(); ctx.moveTo(...v[0]); ctx.quadraticCurveTo(...v[1], ...v[2]); ctx.stroke(); }
    ctx.lineWidth = 0.06;                          // red fina de nervaduras (aréolas)
    for (let x = -14; x < 14; x += 0.9) for (let y = -4; y < 9; y += 0.9) {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 0.9, y + 0.15); ctx.lineTo(x + 0.75, y + 0.9); ctx.stroke();
    }
    ctx.restore();
    return;
  }
  // pelos: salen de la lámina hacia arriba (≈ 0.5 mm): los de la orilla se ven contra el fondo
  ctx.lineCap = "round";
  for (const [x, y, a, l] of HOJA.pelos) {
    const y0 = Math.max(y, orillaHoja(x) + 0.05);
    ctx.strokeStyle = luz ? "rgba(30,50,20,.8)" : "rgba(236,242,224,.85)";
    ctx.lineWidth = 0.05;
    ctx.beginPath(); ctx.moveTo(x, y0); ctx.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + 0.15, y0 + Math.sin(a) * l * 0.5, x + Math.cos(a) * l, y0 + Math.sin(a) * l); ctx.stroke();
  }
}

// ---------------------------------------------------------------- semillas de chía (Salvia hispanica): ≈ 2 × 1.3 mm, jaspeadas
const CHIA = (() => {
  const r = azar(37), semillas = [];
  const fijas = [[0, 0, 0.4], [2.6, -1.2, 1.9], [-2.4, 0.9, 2.6], [1.0, 2.5, 1.1], [-1.2, -2.6, 0.2]];   // la del centro, para enfocar
  for (const [x, y, a] of fijas) semillas.push({ x, y, a, l: 1.9 + r() * 0.2, w: 1.25 + r() * 0.12 });
  while (semillas.length < 26) {
    const x = (r() - 0.5) * 16, y = (r() - 0.5) * 12;
    if (semillas.some((s) => Math.hypot(s.x - x, s.y - y) < 2.3)) continue;
    semillas.push({ x, y, a: r() * TAU, l: 1.85 + r() * 0.3, w: 1.2 + r() * 0.15 });
  }
  for (const s of semillas) {                      // manchas del jaspeado: café oscuro, gris y blanco
    s.manchas = Array.from({ length: 16 }, () => [(r() - 0.5) * s.l, (r() - 0.5) * s.w, 0.08 + r() * 0.28, 0.05 + r() * 0.12, r() * TAU,
      r() < 0.45 ? "#2a211b" : r() < 0.6 ? "#d9d2c4" : "#5b5047"]);
  }
  return semillas;
})();
function chia(ctx, modo) {
  for (const s of CHIA) {
    ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.a);
    if (modo === "trasluz") { ctx.beginPath(); ctx.ellipse(0, 0, s.l / 2, s.w / 2, 0, 0, TAU); ctx.fillStyle = "#000"; ctx.fill(); ctx.restore(); continue; }
    ctx.beginPath(); ctx.ellipse(0.12, 0.16, s.l / 2, s.w / 2, 0, 0, TAU); ctx.fillStyle = "rgba(0,0,0,.25)"; ctx.fill();   // sombra en la placa
    ctx.beginPath(); ctx.ellipse(0, 0, s.l / 2, s.w / 2, 0, 0, TAU);
    ctx.fillStyle = "#7c7066"; ctx.fill();
    ctx.save(); ctx.clip();
    for (const [x, y, rx, ry, a, c] of s.manchas) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, a, 0, TAU); ctx.fillStyle = c; ctx.fill(); }
    const g = ctx.createRadialGradient(-s.l * 0.18, -s.w * 0.2, 0.05, 0, 0, s.l / 2);
    g.addColorStop(0, "rgba(255,255,255,.38)"); g.addColorStop(0.5, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(0,0,0,.35)");
    ctx.fillStyle = g; ctx.fillRect(-s.l, -s.w, s.l * 2, s.w * 2);
    ctx.restore();
    ctx.beginPath(); ctx.ellipse(s.l / 2 - 0.12, 0, 0.09, 0.14, 0, 0, TAU); ctx.fillStyle = "#e8e0cf"; ctx.fill();   // hilo (donde se unía a la planta)
    ctx.restore();
  }
}

// ---------------------------------------------------------------- moneda (21 mm, como la de $1): relieve, rayones y polvo
const MONEDA = (() => {
  const r = azar(41), rayones = [], polvo = [];
  for (let i = 0; i < 90; i++) { const a = r() * TAU, k = Math.sqrt(r()) * 9.5, l = 0.4 + r() * 3; rayones.push([Math.cos(a) * k, Math.sin(a) * k, r() * TAU, l, 0.012 + r() * 0.03]); }
  for (let i = 0; i < 60; i++) { const a = r() * TAU, k = Math.sqrt(r()) * 10; polvo.push([Math.cos(a) * k, Math.sin(a) * k, 0.03 + r() * 0.08]); }
  return { rayones, polvo, R: 10.5 };
})();
function relieve(ctx, dibujar) {                    // luz de arriba a la izquierda: brillo arriba-izquierda, sombra abajo-derecha
  ctx.save(); ctx.translate(0.07, 0.07); ctx.fillStyle = ctx.strokeStyle = "rgba(60,38,10,.75)"; dibujar(); ctx.restore();
  ctx.save(); ctx.translate(-0.05, -0.05); ctx.fillStyle = ctx.strokeStyle = "rgba(255,240,200,.85)"; dibujar(); ctx.restore();
  ctx.fillStyle = ctx.strokeStyle = "#b8904f"; dibujar();
}
function moneda(ctx, modo) {
  const R = MONEDA.R;
  if (modo === "trasluz") { ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fillStyle = "#000"; ctx.fill(); return; }
  const g = ctx.createRadialGradient(-4, -5, 1, 0, 0, R);
  g.addColorStop(0, "#d9b679"); g.addColorStop(0.7, "#a9813f"); g.addColorStop(1, "#7a5a26");
  ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fillStyle = g; ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.clip();
  relieve(ctx, () => { ctx.lineWidth = 0.55; ctx.beginPath(); ctx.arc(0, 0, R - 0.45, 0, TAU); ctx.stroke(); });          // canto
  relieve(ctx, () => { for (let k = 0; k < 72; k++) { const a = k / 72 * TAU; ctx.beginPath(); ctx.arc(Math.cos(a) * 8.9, Math.sin(a) * 8.9, 0.16, 0, TAU); ctx.fill(); } });   // gráfila de puntos
  relieve(ctx, () => {                                                                                                   // el número y el signo
    ctx.font = "bold 8.5px Georgia, serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("1", 0.9, -0.2);
    ctx.font = "bold 4.2px Georgia, serif"; ctx.fillText("$", -2.6, -1.6);
    ctx.font = "bold 1.5px Georgia, serif"; ctx.fillText("2023", 0, 5.6);
  });
  ctx.lineCap = "round";
  for (const [x, y, a, l, w] of MONEDA.rayones) {                                                                       // rayones del uso
    ctx.strokeStyle = "rgba(255,245,215,.35)"; ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); ctx.stroke();
  }
  for (const [x, y, rr] of MONEDA.polvo) { ctx.beginPath(); ctx.arc(x, y, rr, 0, TAU); ctx.fillStyle = "rgba(70,55,35,.6)"; ctx.fill(); }
  ctx.restore();
  ctx.beginPath(); ctx.arc(0.25, 0.3, R, 0, TAU); ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.lineWidth = 0.3; ctx.stroke();   // sombra en la placa
}

// ---------------------------------------------------------------- catálogo
// capas: altura (mm sobre la placa) de lo que enfoca cada capa · alto: lo más alto (el objetivo choca si baja más)
// limite: hasta dónde se puede correr la muestra con la mano (mm) · opaca: con la luz de abajo se ve negra
export const MUESTRAS = {
  hormiga: { nombre: "Hormiga roja cosechadora", corto: "Hormiga", opaca: true, alto: 1.6, limite: 4.5, capas: [0.3, 1.35], pintar: hormiga,
    ve: ["Toda la hormiga: cabeza, tórax, cintura y gáster, con sus 6 patas y las antenas dobladas (acodadas).", "La cabeza o el gáster: ojos compuestos, mandíbulas, pelos dorados; las patas quedan fuera de foco."],
    luz: "arriba", placa: "blanca" },
  hoja: { nombre: "Hoja con pelos (envés)", corto: "Hoja", opaca: false, alto: 0.6, limite: 8, capas: [0.12, 0.55], pintar: hoja,
    ve: ["La orilla de la hoja, la red de nervaduras y muchos pelos.", "Los pelos uno por uno, de pie sobre la hoja; la nervadura de abajo queda borrosa."],
    luz: "abajo", placa: "cristal" },
  chia: { nombre: "Semillas de chía", corto: "Chía", opaca: true, alto: 0.9, limite: 6, capas: [0.85], pintar: chia,
    ve: ["Varias semillas ovaladas, jaspeadas de café, gris y blanco.", "Una semilla: el jaspeado y el puntito claro de un extremo (el hilo)."],
    luz: "arriba", placa: "blanca" },
  moneda: { nombre: "Moneda (de cerca)", corto: "Moneda", opaca: true, alto: 1.9, limite: 8, capas: [1.9], pintar: moneda,
    ve: ["El número en relieve, la gráfila de puntos y los rayones del uso.", "Los rayones y el polvo entre el relieve; a 40× solo cabe parte del número."],
    luz: "arriba", placa: "negra" },
};

// dibuja la capa k de la muestra (ctx ya en mm, con el origen en el centro de la muestra)
export function pintarCapa(ctx, id, modo, k) {
  const m = MUESTRAS[id];
  if (id === "hormiga" || id === "hoja") m.pintar(ctx, modo, k);
  else m.pintar(ctx, modo);
}
