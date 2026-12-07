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
