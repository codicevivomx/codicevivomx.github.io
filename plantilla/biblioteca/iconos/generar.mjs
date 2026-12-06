// generar.mjs — Dibuja las mini ilustraciones isométricas de las piezas de la Biblioteca (un SVG por pieza).
// Todas salen de la misma proyección (isométrica, 30°), la misma paleta (cuerpo crema, piezas oscuras, vidrio),
// el mismo contorno y la misma sombra, y se ajustan al mismo tamaño dentro de un lienzo de 96 × 96.
// El único color que cambia es el acento: el de la materia de la pieza.
//     node plantilla/biblioteca/iconos/generar.mjs
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
const MATERIA = { biologia: "#2f7d62", fisica: "#3d7ea6", quimica: "#b9791a" };
const TRAZO = "#2b2723", ANCHO = 1.3, LIENZO = 96, CABE = 76;
const CREMA = { t: "#f7edd3", l: "#ead9b0", r: "#d6c292" };
const OSCURO = { t: "#4b4e57", l: "#363940", r: "#25272c" };
const VIDRIO = { t: "#e6f3f6", l: "#c7dfe5", r: "#b0cfd7" };
const C30 = Math.cos(Math.PI / 6), RX = Math.SQRT2 * C30, RY = Math.SQRT2 * 0.5;   // un círculo del piso se ve como elipse RX × RY
const n = (v) => +v.toFixed(2);
const mezcla = (a, b, k) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");

// Pincel: junta las figuras de atrás hacia adelante. «e» es la escala y (ox, oy) el corrimiento del lienzo.
function pincel(acento, e, ox, oy) {
  const caja = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity }, sombras = [], figuras = [];
  const A = { t: mezcla(acento, "#ffffff", 0.22), l: acento, r: mezcla(acento, "#000000", 0.22) };
  const ve = (x, y) => { caja.x0 = Math.min(caja.x0, x); caja.x1 = Math.max(caja.x1, x); caja.y0 = Math.min(caja.y0, y); caja.y1 = Math.max(caja.y1, y); };
  const P = (x, y, z = 0) => [ox + (x - y) * C30 * e, oy + ((x + y) * 0.5 - z) * e];
  const cara = (pts, color, extra = "") => { const q = pts.map((p) => P(...p)); q.forEach((p) => ve(...p)); figuras.push(`<path d="M${q.map((p) => n(p[0]) + " " + n(p[1])).join("L")}Z" fill="${color}"${extra}/>`); };
  const I = {
    A, P, e, acento,
    sombra(cx, cy, r, z = 0) { const [x, y] = P(cx + 1.5, cy + 1.5, z); sombras.push(`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(r * RX * e)}" ry="${n(r * RY * e)}"/>`); },
    caja(x, y, z, w, d, h, c = CREMA) {
      cara([[x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z]], c.l);
      cara([[x + w, y, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x + w, y, z]], c.r);
      cara([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], c.t);
    },
    cara,
    disco(cx, cy, z, r, color, extra = "") { const [x, y] = P(cx, cy, z), rx = r * RX * e, ry = r * RY * e; ve(x - rx, y - ry); ve(x + rx, y + ry); figuras.push(`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${color}"${extra}/>`); },
    cilindro(cx, cy, z, r, h, c = CREMA, extra = "") {
      const [x0, y0] = P(cx, cy, z), [, y1] = P(cx, cy, z + h), rx = r * RX * e, ry = r * RY * e, g = c === CREMA ? "gc" : c === OSCURO ? "go" : c === VIDRIO ? "gv" : c === A ? "ga" : "gm";
      ve(x0 - rx, y1 - ry); ve(x0 + rx, y0 + ry);
      figuras.push(`<path d="M${n(x0 - rx)} ${n(y1)}V${n(y0)}A${n(rx)} ${n(ry)} 0 0 0 ${n(x0 + rx)} ${n(y0)}V${n(y1)}A${n(rx)} ${n(ry)} 0 0 0 ${n(x0 - rx)} ${n(y1)}Z" fill="url(#${g})"${extra}/>`);
      figuras.push(`<ellipse cx="${n(x0)}" cy="${n(y1)}" rx="${n(rx)}" ry="${n(ry)}" fill="${c.t}"${extra}/>`);
    },
    linea(a, b, color = TRAZO, ancho = ANCHO) { const p = P(...a), q = P(...b); ve(...p); ve(...q); figuras.push(`<path d="M${n(p[0])} ${n(p[1])}L${n(q[0])} ${n(q[1])}" stroke="${color}" stroke-width="${ancho}"/>`); },
    punto(a, r, color) { const p = P(...a); figuras.push(`<circle cx="${n(p[0])}" cy="${n(p[1])}" r="${n(r * e)}" fill="${color}"/>`); },
    trazo(d, color, extra = "") { figuras.push(`<path d="${d}" fill="${color}"${extra}/>`); },
    ve,
  };
  return { I, caja, sombras, figuras, A };
}

function dibuja(pinta, acento) {
  const prueba = pincel(acento, 1, 0, 0); pinta(prueba.I);
  const c = prueba.caja, e = Math.min(CABE / (c.x1 - c.x0), CABE / (c.y1 - c.y0));
  const fin = pincel(acento, e, LIENZO / 2 - ((c.x0 + c.x1) / 2) * e, LIENZO / 2 - 1 - ((c.y0 + c.y1) / 2) * e); pinta(fin.I);
  const grad = (id, a, b) => `<linearGradient id="${id}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${LIENZO} ${LIENZO}" width="${LIENZO}" height="${LIENZO}">
<defs>${grad("gc", "#f3e6c4", "#d2bd8c")}${grad("go", "#50535c", "#232529")}${grad("gm", "#e6e9ec", "#9da3ad")}${grad("gv", "#e9f5f7", "#a9cad3")}<linearGradient id="ga"><stop offset="0" stop-color="${fin.A.t}"/><stop offset=".5" stop-color="${fin.A.l}"/><stop offset="1" stop-color="${fin.A.r}"/></linearGradient><filter id="s" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="1.6"/></filter></defs>
<g fill="#111318" fill-opacity=".16" filter="url(#s)">${fin.sombras.join("")}</g>
<g stroke="${TRAZO}" stroke-width="${ANCHO}" stroke-linejoin="round" stroke-linecap="round">
${fin.figuras.join("\n")}
</g>
</svg>
`;
}
const METAL = { t: "#eef0f2", l: "#c9ced4", r: "#a9afb8" };
// marcas alrededor de una carátula (círculo del piso a la altura z)
const marcas = (I, cx, cy, z, r0, r1, cuantas, color, ancho = 1) => { for (let k = 0; k < cuantas; k++) { const t = (k / cuantas) * Math.PI * 2; I.linea([cx + r0 * Math.cos(t), cy + r0 * Math.sin(t), z], [cx + r1 * Math.cos(t), cy + r1 * Math.sin(t), z], color, ancho); } };

const PIEZAS = {
  "microscopio-estereoscopico": ["biologia", (I) => {
    I.sombra(16, 14, 19);
    I.caja(0, 0, 0, 32, 28, 5);                                   // base
    I.disco(21, 14, 5, 8.2, OSCURO.t); I.disco(21, 14, 5, 6.4, "#fbf7ea");   // platina con su placa clara
    I.disco(21.4, 14.2, 5, 2.7, I.A.l); I.linea([19.6, 14.2, 5], [23.2, 14.2, 5], I.A.r, 1);   // la hoja que se observa
    I.caja(3, 11, 5, 6, 6, 30);                                   // columna
    I.punto([6, 17, 15], 2.3, I.A.l);                             // perilla de enfoque
    I.cilindro(18, 14, 18.5, 3.6, 5.5, OSCURO);                   // objetivo
    I.caja(7, 7, 24, 17, 14, 9);                                  // cabeza
    I.cilindro(13, 10.5, 33, 2.5, 6, OSCURO); I.cilindro(13, 17.5, 33, 2.5, 6, OSCURO);   // dos oculares
  }],
  "laminillas-nuevas": ["biologia", (I) => {
    I.sombra(17, 12, 19);
    I.caja(0, 0, 0, 34, 24, 5);                                   // charola
    const lam = (x, y, z) => { I.caja(x, y, z, 24, 8, 1.2, VIDRIO); I.cara([[x, y, z + 1.2], [x + 6, y, z + 1.2], [x + 6, y + 8, z + 1.2], [x, y + 8, z + 1.2]], "#fbf7ea"); I.disco(x + 15, y + 4, z + 1.2, 2.5, I.A.l); };
    lam(3, 2.5, 5); lam(7, 13.5, 5); lam(6, 8, 6.2);              // tres laminillas con su etiqueta y su muestra
  }],
  cronometro: ["fisica", (I) => {
    I.sombra(14, 14, 15);
    I.cilindro(3.2, 3.2, 1.5, 2.6, 3.4, I.A);                     // corona (el botón de arranque)
    I.cilindro(9.5, 0.8, 1.8, 1.7, 2.4, OSCURO);                  // botón de vuelta
    I.cilindro(14, 14, 0, 13, 6.5);                               // caja
    I.disco(14, 14, 6.5, 10.6, "#fffdf6");                        // carátula
    marcas(I, 14, 14, 6.5, 8.4, 9.8, 12, TRAZO, 1);
    I.linea([14, 14, 6.5], [14 - 4.2, 14 + 1.6, 6.5], TRAZO, 1.5);
    I.linea([14, 14, 6.5], [14 + 3, 14 - 7, 6.5], I.A.l, 2.2);    // la manecilla
    I.punto([14, 14, 6.5], 1.1, I.A.r);
  }],
  altimetro: ["fisica", (I) => {
    I.sombra(14, 14, 18);
    I.caja(9, -9, 1, 10, 9, 2.4, OSCURO);                         // correa (atrás)
    I.caja(0, 0, 0, 28, 28, 7);                                   // caja
    I.caja(9, 28, 1, 10, 9, 2.4, OSCURO);                         // correa (adelante)
    I.cilindro(14, 14, 7, 11.6, 1.6, OSCURO);                     // bisel
    I.disco(14, 14, 8.6, 9.8, "#2c2f36");                         // carátula oscura
    marcas(I, 14, 14, 8.6, 7.4, 9, 10, "#f7edd3", 1);
    I.linea([14, 14, 8.6], [14 - 5.6, 14 - 3.4, 8.6], I.A.t, 2.2);   // la aguja
    I.punto([14, 14, 8.6], 1.2, "#f7edd3");
  }],
  "caida-libre": ["fisica", (I) => {
    const { P, e, A } = I, R = 15, zR = 30, alto = 15;
    I.sombra(0, 0, 6, -2);
    I.caja(-3.5, -3.5, 0, 7, 7, 8);                               // la carga
    const [cx, cy] = P(0, 0, zR), rx = R * RX * e, ry = R * RY * e, [, ya] = P(0, 0, zR + alto), [tx, ty] = P(0, 0, 8);
    const borde = (t) => [cx + rx * Math.cos(t), cy + ry * Math.sin(t)];
    for (const t of [0, 0.25, 0.5, 0.75, 1]) { const [bx, by] = borde(t * Math.PI); I.trazo(`M${n(bx)} ${n(by)}L${n(tx)} ${n(ty)}`, "none", ` stroke-width="1"`); }   // cuerdas
    I.ve(cx - rx, ya); I.ve(cx + rx, cy + ry);
    const k = alto * e;
    I.trazo(`M${n(cx - rx)} ${n(cy)}C${n(cx - rx)} ${n(cy - k * 0.75)} ${n(cx - rx * 0.55)} ${n(ya)} ${n(cx)} ${n(ya)}C${n(cx + rx * 0.55)} ${n(ya)} ${n(cx + rx)} ${n(cy - k * 0.75)} ${n(cx + rx)} ${n(cy)}A${n(rx)} ${n(ry)} 0 0 1 ${n(cx - rx)} ${n(cy)}Z`, "url(#gc)");   // campana
    for (const [t0, t1] of [[0.14, 0.36], [0.64, 0.86]]) {                                             // dos gajos del color de la materia
      const a = borde(t0 * Math.PI), b = borde(t1 * Math.PI), c = (p) => [cx + (p[0] - cx) * 0.92, ya + (p[1] - ya) * 0.3];
      I.trazo(`M${n(cx)} ${n(ya)}Q${c(a).map(n).join(" ")} ${a.map(n).join(" ")}A${n(rx)} ${n(ry)} 0 0 1 ${b.map(n).join(" ")}Q${c(b).map(n).join(" ")} ${n(cx)} ${n(ya)}Z`, A.l);
    }
  }],
  balanza: ["quimica", (I) => {
    I.sombra(15, 13, 19);
    I.caja(0, 0, 0, 30, 26, 8);                                   // cuerpo
    I.cara([[4, 26, 6.2], [19, 26, 6.2], [19, 26, 2], [4, 26, 2]], "#2c2f36");          // pantalla
    I.cara([[6, 26, 5], [15, 26, 5], [15, 26, 3.2], [6, 26, 3.2]], I.A.t, ` stroke="none"`);   // la lectura
    I.punto([22.5, 26, 4.1], 1, OSCURO.l); I.punto([26, 26, 4.1], 1, OSCURO.l);          // botones
    I.cilindro(15, 12, 8, 2.6, 2, METAL);                         // vástago
    I.cilindro(15, 12, 10, 11, 1.2, METAL);                       // platillo
    I.cilindro(15, 12, 11.2, 3.4, 4.2, I.A); I.cilindro(15, 12, 15.4, 1.4, 1.6, I.A);   // la pesa
  }],
  probeta: ["quimica", (I) => {
    const { P, e } = I;
    I.sombra(0, 0, 10);
    I.cilindro(0, 0, 0, 9, 2.6);                                  // base
    I.cilindro(0, 0, 2.6, 4.7, 38, VIDRIO, ` fill-opacity=".45"`);   // el tubo de vidrio
    I.cilindro(0, 0, 3.2, 3.7, 19, I.A, ` stroke-width="1"`);        // el líquido
    for (let z = 8; z <= 36; z += 4) { const [x, y] = P(0, 0, z), l = (z % 8 ? 2.2 : 3.4) * e; I.trazo(`M${n(x + 0.8 * e)} ${n(y + 3.1 * e)}h${n(l)}`, "none", ` stroke-width="1"`); }   // graduación
  }],
  mechero: ["quimica", (I) => {
    const { P, e, A } = I;
    I.sombra(0, 0, 11);
    I.cilindro(0, 0, 0, 10, 3);                                   // base
    I.caja(-1.6, 8, 0.6, 3.2, 7, 2.6, OSCURO);                    // entrada del gas
    I.cilindro(0, 0, 3, 4.3, 5, OSCURO);                          // collarín (paso del aire)
    I.cilindro(0, 0, 8, 3, 22);                                   // cañón
    const [x, y] = P(0, 0, 30), f = (a, h, c) => I.trazo(`M${n(x - a * e)} ${n(y)}C${n(x - a * 1.5 * e)} ${n(y - h * 0.42 * e)} ${n(x - a * 0.2 * e)} ${n(y - h * 0.6 * e)} ${n(x)} ${n(y - h * e)}C${n(x + a * 0.2 * e)} ${n(y - h * 0.6 * e)} ${n(x + a * 1.5 * e)} ${n(y - h * 0.42 * e)} ${n(x + a * e)} ${n(y)}A${n(a * e)} ${n(a * 0.5 * e)} 0 0 1 ${n(x - a * e)} ${n(y)}Z`, c);
    I.ve(x, y - 16 * e);
    f(3, 16, A.l); I.trazo("", "none"); f(1.5, 8.5, mezcla(I.acento, "#ffffff", 0.62));   // la flama
  }],
};

for (const [id, [materia, pinta]] of Object.entries(PIEZAS)) {
  writeFileSync(join(AQUI, id + ".svg"), dibuja(pinta, MATERIA[materia]).replace(/\n<path d="" fill="none"\/>/g, ""));
  console.log("  " + id + ".svg");
}
