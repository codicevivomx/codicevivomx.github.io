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
