// formas.mjs — Las 3 opciones del ícono de pestaña de Amoxtli, como SVG plano (caja de 32, sin degradados).
// Cada trazo es una «pluma»: una barra recta con la punta cortada en diagonal.
export const TINTA = "#111318", GRANA = "#A8323E", JADE = "#2f7d62", ANIL = "#2B3F73";
const P = (pts, color) => `<polygon points="${pts}" fill="${color}"/>`;
const IZQ = "13,4.5 17.6,4.5 8.6,27.5 4,27.5";          // pata izquierda, de la base a la punta
const DER = "16.7,10.4 19,4.5 28,27.5 23.4,27.5";        // pata derecha: su punta se corta paralela a la izquierda
const TRAV = "13.5,18.5 18.5,18.5 20,22.5 12,22.5";            // travesaño: cortado paralelo a las dos patas, sin tocarlas
const A = (c1, c2) => P(IZQ, c1) + P(DER, c2) + P(TRAV, c2);
const pluma = (giro, color, alto = 7) => `<polygon transform="rotate(${giro} 16 32)" points="13.5,${alto + 4} 18.5,${alto} 18.5,23 13.5,23" fill="${color}"/>`;
const svg = (fondo, dentro) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="${fondo}"/>${dentro}</svg>`;
export const OPCIONES = [
  { id: 1, nombre: "A de plumas, grana y tinta sobre blanco", svg: svg("#fff", A(GRANA, TINTA)) },
  { id: 2, nombre: "A de plumas, blanca sobre grana", svg: svg(GRANA, A("#fff", "#fff")) },
  { id: 3, nombre: "Tres plumas en abanico (jade, grana, añil)", svg: svg("#fff", pluma(-28, JADE) + pluma(28, ANIL) + pluma(0, GRANA, 4.5)) },
];

// ── A con estela de plumas (base: opción 2) ─────────────────────────────────────────────────────────────────────
// La A se encoge y se recarga a la izquierda; a su derecha salen plumas paralelas a la pata derecha, con el mismo
// corte diagonal, cada vez más cortas y delgadas. Cada pluma: d = separación de la pata, w = ancho, y1–y2 = alto.
const K = 9 / 23;                                             // inclinación de las patas de la A
const estela = (s, plumas) => {
  const tx = 2.5 - 4 * s, ty = 16 - 16 * s, X0 = tx + 28 * s, Y0 = ty + 27.5 * s, n = (v) => +v.toFixed(2);
  const xr = (y) => X0 - K * (Y0 - y);                        // borde derecho de la pata derecha, a la altura y
  const pl = ({ d, w, y1, y2, color = "#fff" }) => P([[xr(y2) + d, y2], [xr(y2) + d + w, y2], [xr(y1) + d + w, y1], [xr(y1 + w * 1.28) + d, y1 + w * 1.28]].map(([x, y]) => `${n(x)},${n(y)}`).join(" "), color);
  return svg(GRANA, `<g transform="translate(${n(tx)} ${n(ty)}) scale(${s})">${A("#fff", "#fff")}</g>` + plumas.map(pl).join(""));
};
// Por tamaño: a 16 px solo 1–2 plumas cortas y la A más grande; a 32 px o más, la estela completa.
export const ESTELAS = [
  { id: "corta", nombre: "Estela corta (3 plumas; 1 a 16 px)",
    chico: estela(0.84, [{ d: 2, w: 2.6, y1: 10, y2: 19 }]),
    completo: estela(0.8, [{ d: 1.9, w: 2.6, y1: 9, y2: 22 }, { d: 5.9, w: 2, y1: 11.5, y2: 19.5 }, { d: 9, w: 1.5, y1: 13.5, y2: 17.5 }]) },
  { id: "larga", nombre: "Estela larga (5 plumas, una en añil; 2 a 16 px)",
    chico: estela(0.8, [{ d: 2, w: 2.4, y1: 10, y2: 19.5 }, { d: 6.2, w: 2, y1: 12, y2: 17.5 }]),
    completo: estela(0.7, [{ d: 1.7, w: 2.3, y1: 9, y2: 22 }, { d: 4.9, w: 1.9, y1: 10.5, y2: 20.5, color: ANIL }, { d: 7.7, w: 1.6, y1: 12, y2: 19 }, { d: 10.1, w: 1.3, y1: 13.2, y2: 17.8 }, { d: 12.1, w: 1, y1: 14.2, y2: 16.8 }]) },
];

// ── A con barbas de pluma (en uso) ──────────────────────────────────────────────────────────────────────────────
// La A blanca sobre grana, en una sola pieza. La pata derecha, de la mitad hacia abajo, se abre en barbas: tiras
// que nacen de la misma pata y se van hacia abajo y a la derecha, cada una más corta y delgada. Nada flota suelto:
// cada barba empieza dentro de la pata. Pies y puntas con el mismo corte (horizontal) de la A.
// Barba: e = altura donde se despega, w = ancho, m = inclinación (mayor = más abierta), b = altura donde termina.
const barbas = (resto, lista, margen = 3.2) => {
  const xL = (y) => 14.4 + K * (y - 4.5), xR = (y) => xL(y) + 4.6, [b1, ...otras] = lista;
  const polis = [
    [[13, 4.5], [17.6, 4.5], [8.6, 27.5], [4, 27.5]],                                                  // pata izquierda
    [[11.2, 18.5], [20.5, 18.5], [22, 22.5], [9.6, 22.5]],                                             // barra, metida en las dos patas
    [[14.4, 4.5], [19, 4.5], [xR(b1.e), b1.e], [xL(b1.e) + resto, b1.e], [xL(27.5) + resto, 27.5], [xL(27.5), 27.5]],  // pata derecha: entera hasta e, luego solo su lado izquierdo
  ];
  const tira = (x0, y0, w, m, b, t) => [[x0 + m * (t - y0), t], [x0 + m * (t - y0) + w, t], [x0 + m * (b - y0) + w, b], [x0 + m * (b - y0), b]];
  polis.push(tira(xL(b1.e) + resto, b1.e, 4.6 - resto, b1.m, b1.b, b1.e - 3));                         // 1.ª barba: el lado derecho de la pata, que se abre
  for (const o of otras) polis.push(tira(xR(o.e), o.e, o.w, o.m, o.b, o.e - o.w / (o.m - K)));          // las demás se despegan más arriba
  const xs = polis.flat().map((p) => p[0]), x1 = Math.min(...xs), x2 = Math.max(...xs), s = Math.min((32 - 2 * margen) / (x2 - x1), 1), n = (v) => +v.toFixed(2);
  const tx = 16 - s * (x1 + x2) / 2, ty = 16 - s * 16;
  return svg(GRANA, `<g fill="#fff" transform="translate(${n(tx)} ${n(ty)}) scale(${n(s)})">${polis.map((p) => `<polygon points="${p.map(([x, y]) => `${n(x)},${n(y)}`).join(" ")}"/>`).join("")}</g>`);
};
export const BARBAS = {
  nombre: "A con barbas de pluma",
  chico: barbas(2.6, [{ e: 17, m: 0.8, b: 27.5 }, { e: 13.5, w: 2.4, m: 1.0, b: 23 }], 2),             // 16 px: 2 barbas gruesas
  completo: barbas(2.6, [{ e: 18.5, m: 0.75, b: 27 }, { e: 16, w: 2.1, m: 0.95, b: 24.5 }, { e: 13, w: 2, m: 1.3, b: 20.5 }]),
};

// ── A con ala (en uso) ──────────────────────────────────────────────────────────────────────────────────────────
// A blanca sobre grana, de una pieza, con patas de curvatura ligera. La pata derecha es el cañón de un ala: por su
// lado exterior le salen plumas redondeadas (lóbulos de punta redonda, como en el dibujo de Gato), paradas hacia
// afuera y pegadas al trazo, que crecen de arriba hacia abajo y se enciman un poco. Un filete grana separa cada pluma; el nervio solo va en la versión grande.
// plumas: n = cuántas, t1–t2 = tramo de la pata (0 punta, 1 pie), l1–l2 = largo, w1–w2 = ancho, a1–a2 = caída en grados.
const ala = ({ n: N, t1, t2, l1, l2, w1, w2, a1 = 14, a2 = 26, filete, nervio = 0, margen = 3 }) => {
  const r = (v) => +v.toFixed(2), mez = (a, b, f) => a + (b - a) * f;
  const EXT = [[19, 4.5], [24.5, 15], [28, 27.5]];                                    // borde exterior de la pata derecha (curva)
  const enCurva = (t) => [0, 1].map((i) => (1 - t) ** 2 * EXT[0][i] + 2 * t * (1 - t) * EXT[1][i] + t * t * EXT[2][i]);
  const izq = `M13,4.5 L17.6,4.5 Q12.2,15 8.6,27.5 L4,27.5 Q7.5,15 13,4.5 Z`;
  const der = `M14.4,4.5 L19,4.5 Q24.5,15 28,27.5 L23.4,27.5 Q19.9,15 14.4,4.5 Z`;
  const barra = `M10.6,18.5 L21.4,18.5 L22.6,22.5 L9.4,22.5 Z`;
  const plumas = [], xs = [4, 28];
  for (let i = N - 1; i >= 0; i--) {                                                  // de abajo hacia arriba: cada pluma monta sobre la de abajo
    const f = N === 1 ? 1 : i / (N - 1), [bx, by] = enCurva(mez(t1, t2, f)), L = mez(l1, l2, f), W = mez(w1, w2, f), g = mez(a1, a2, f) * Math.PI / 180;
    const c = Math.cos(g), s = Math.sin(g), x0 = bx - 1, p = (u, v) => `${r(x0 + u * c - v * s)},${r(by + u * s + v * c)}`;
    plumas.push(`<path d="M${p(-1.2, -W / 2)} L${p(L * 0.2, -W / 2)} C${p(L * 0.72, -W / 2)} ${p(L, -W * 0.34)} ${p(L, 0)} C${p(L, W * 0.34)} ${p(L * 0.72, W / 2)} ${p(L * 0.2, W / 2)} L${p(-1.2, W / 2)} Z" fill="#fff" stroke="${GRANA}" stroke-width="${filete}" stroke-linejoin="round"/>`
      + (nervio ? `<path d="M${p(0.6, 0)} L${p(L * 0.78, 0)}" fill="none" stroke="${GRANA}" stroke-width="${nervio}" stroke-linecap="round"/>` : ""));
    xs.push(x0 + L * c + W * 0.2);
  }
  const x1 = Math.min(...xs), x2 = Math.max(...xs), e = Math.min((32 - 2 * margen) / (x2 - x1), 1), tx = 16 - e * (x1 + x2) / 2, ty = 16 - e * 16;
  return svg(GRANA, `<g transform="translate(${r(tx)} ${r(ty)}) scale(${r(e)})">${plumas.join("")}<path d="${izq} ${barra} ${der}" fill="#fff"/></g>`);
};
export const ALA = {
  nombre: "A con ala",
  chico: ala({ n: 3, t1: 0.22, t2: 0.84, l1: 4.5, l2: 10, w1: 5.4, w2: 6.6, filete: 1.4, margen: 1.6 }),                        // 16 px
  medio: ala({ n: 4, t1: 0.16, t2: 0.86, l1: 3.4, l2: 10, w1: 4.6, w2: 5.6, filete: 0.9 }),                                      // 32 px
  completo: ala({ n: 5, t1: 0.13, t2: 0.88, l1: 2.8, l2: 10, w1: 3.8, w2: 4.8, filete: 0.5, nervio: 0.28 }),                     // 180 px y SVG
};

// ── A-quetzal (en uso) ──────────────────────────────────────────────────────────────────────────────────────────
// Según el dibujo de Gato: la pata izquierda es un trazo recto y sólido; la derecha no existe como línea, la forman
// plumas largas de cola de quetzal que nacen todas de la punta de la A y se curvan hacia afuera y abajo, en abanico.
// La que hace de pata baja hasta el pie; las demás se despegan cada vez más arriba y son más cortas. Una barra corta
// une la pata izquierda con esa primera pluma. Todo es una sola silueta, de trazo grueso que adelgaza poco. Sin color.
// v3: la cola es un mechón. Todas las plumas siguen el mismo arco (nacen de la punta, suben y caen hacia afuera y
// abajo, como una fuente), pegadas y casi paralelas: la pluma i va desplazada i·d hacia el lado de afuera del arco.
// La de adentro (la de abajo) es la más larga y hace de pata derecha; hacia afuera son cada vez más cortas.
// largos = fracción del arco que recorre cada pluma; rizos = tamaño del rizo de las primeras (las demás, punta fina).
const NACE = [15.05, 6.9];                                             // el mechón nace aquí: sale de la punta de la pata izquierda
const quetzal = ({ largos, rizos = [], d, w, L = 33, afina = 0.6, pata, barra, margen = 2.4 }) => (fondo, tinta) => {
  const r = (v) => +v.toFixed(2), polis = [], rad = Math.PI / 180, N = 110;
  const base = []; { let [x, y] = NACE;                                // el arco: sube, dobla en el hombro y cae casi recto
    for (let k = 0; k <= N; k++) { const s = L * k / N, fi = 160 - 136 * (1 - Math.exp(-((s / 7) ** 1.6))) - 0.1 * s; base.push([x, y, fi, s]); x += Math.sin(fi * rad) * L / N; y += Math.cos(fi * rad) * L / N; } }
  const eje = (i) => {                                                 // puntos [x, y, grosor] del centro de la pluma i
    const fin = largos[i] * L, pts = []; let ult;
    for (const [x, y, fi, s] of base) {
      if (s > fin) break;
      const o = i * d * (0.45 + 0.55 * Math.min(s / 8, 1)), u = s / fin, g = w * (1 + (afina - 1) * u) * (rizos[i] ? 1 : Math.min(1, (1 - u) / 0.16 + 0.12));
      pts.push([x + Math.cos(fi * rad) * o, y - Math.sin(fi * rad) * o, g]); ult = fi;
    }
    if (rizos[i]) { let [x, y] = pts.at(-1), fi = ult; const T = 1.7 * Math.PI, q0 = 0.08;        // rizo hacia afuera, donde ya no hay plumas
      for (let q = q0; q <= T; q += q0) { const rr = rizos[i] * Math.exp(-0.3 * q); fi += q0 / rad; x += Math.sin(fi * rad) * rr * q0; y += Math.cos(fi * rad) * rr * q0; pts.push([x, y, w * afina * (1 - 0.4 * q / T)]); } }
    return pts;
  };
  const cinta = (pts) => {
    const un = [], otro = []; let nx = 0, ny = 0;
    pts.forEach(([x, y, g], k) => {
      const p = pts[Math.max(k - 1, 0)], s = pts[Math.min(k + 1, pts.length - 1)], l = Math.hypot(s[0] - p[0], s[1] - p[1]);
      nx = -(s[1] - p[1]) / l; ny = (s[0] - p[0]) / l;
      un.push([x + nx * g / 2, y + ny * g / 2]); otro.unshift([x - nx * g / 2, y - ny * g / 2]);
    });
    const [px, py, g] = pts.at(-1), punta = [];
    for (let k = 1; k < 6; k++) { const q = Math.PI * k / 6, h = g / 2; punta.push([px + h * (nx * Math.cos(q) + ny * Math.sin(q)), py + h * (ny * Math.cos(q) - nx * Math.sin(q))]); }
    return [...un, ...punta, ...otro];
  };
  const ejes = largos.map((_, i) => eje(i)), [yb1, yb2] = barra;
  let xb = 0; for (const [x, y] of ejes[0].slice(0, N * largos[0])) if (y <= (yb1 + yb2) / 2) xb = x;                          // la barra llega hasta la primera pluma
  const xp = (y) => 12.4 - (y - 4.5) * 8.8 / 23;                                                                               // borde exterior de la pata izquierda
  polis.push([[xp(5.4), 5.4], [xp(5.4) + pata, 5.4], [3.6 + pata, 27.5], [3.6, 27.5]]);                                         // pata izquierda; su punta se continúa en el mechón
  polis.push([[xp(yb1) + pata - 1, yb1], [xb, yb1], [xb + 0.4, yb2], [xp(yb2) + pata - 1, yb2]]);                              // barra
  for (const e of ejes) polis.push(cinta(e));
  const xs = polis.flat().map((p) => p[0]), ys = polis.flat().map((p) => p[1]), x1 = Math.min(...xs), x2 = Math.max(...xs), y1 = Math.min(...ys), y2 = Math.max(...ys);
  const e = Math.min((32 - 2 * margen) / (x2 - x1), (32 - 2 * margen) / (y2 - y1)), tx = 16 - e * (x1 + x2) / 2, ty = 16 - e * (y1 + y2) / 2;
  return svg(fondo, `<g fill="${tinta}" transform="translate(${r(tx)} ${r(ty)}) scale(${r(e)})">${polis.map((p) => `<polygon points="${p.map(([x, y]) => `${r(x)},${r(y)}`).join(" ")}"/>`).join("")}</g>`);
};
const Q_COMPLETO = quetzal({ d: 0.8, w: 0.69, pata: 3.4, barra: [18, 20.6], rizos: [2.2, 1.7, 1.3],                           // 180 px y SVG: 10 plumas
  largos: [1, 0.82, 0.66, 0.58, 0.52, 0.47, 0.43, 0.39, 0.36, 0.33] });
const Q_MEDIO = quetzal({ d: 2.3, w: 1.8, pata: 3.8, barra: [18, 20.8], rizos: [2.4], largos: [1, 0.7, 0.46] });              // 32 px: 3 plumas
const Q_CHICO = quetzal({ d: 0, w: 4.4, afina: 0.75, pata: 4.6, barra: [17.6, 21], margen: 1.4, largos: [1] });               // 16 px: la A con un solo trazo de cola
export const QUETZAL = [
  { id: "oscuro", nombre: "A-quetzal blanca sobre tinta", chico: Q_CHICO(TINTA, "#fff"), medio: Q_MEDIO(TINTA, "#fff"), completo: Q_COMPLETO(TINTA, "#fff") },
  { id: "claro", nombre: "A-quetzal en tinta sobre blanco", chico: Q_CHICO("#fff", TINTA), medio: Q_MEDIO("#fff", TINTA), completo: Q_COMPLETO("#fff", TINTA) },
];
