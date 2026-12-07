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
