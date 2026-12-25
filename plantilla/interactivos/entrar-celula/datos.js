// «Entrar a la célula»: lo que se sabe y de dónde sale. Los contornos se trazaron a mano sobre la foto real (fotos/), por el
// centro de cada pared, en una vista de 1300 px; aquí se pasan a micrómetros. Todo lo que no tiene fuente dice «verificar».
export const FOTO = {
  archivos: { ligera: "fotos/campo-1024.webp", alta: "fotos/campo-1600.webp", deluxe: "fotos/campo-1600.webp" },
  centro: [651.65, 650.9], radio: 600.35,           // el círculo del ocular en la vista de 1300 px (ajuste por mínimos cuadrados)
  radioUm: 225,                                      // campo de 0.45 mm a 400×: 18 mm de ocular entre 40 — estimado, verificar
  orilla: 1.02,                                      // la foto recortada llega 2 % más allá del círculo
  credito: "Foto: Trương Minh Khải · CC BY 4.0",
};
export const PROFUNDO_UM = 46;                       // grosor de la célula, de arriba abajo — SUPUESTO: no hay fuente (Gato, 24 dic). No se le dice al alumno como dato

const CELULAS = {
  A: { color: 1, puntos: [195, 567, 225, 565, 255, 580, 300, 608, 350, 640, 400, 672, 440, 690, 465, 713, 490, 722, 512, 722, 517, 745, 540, 770, 575, 793, 605, 812, 618, 826, 605, 850, 597, 882, 570, 875, 540, 858, 480, 838, 440, 825, 420, 805, 380, 775, 330, 742, 280, 715, 235, 697, 205, 675, 183, 650, 170, 630, 175, 600] },
  B: { color: 1, puntos: [535, 655, 560, 660, 600, 680, 650, 705, 700, 735, 730, 765, 735, 790, 732, 835, 728, 848, 700, 842, 660, 828, 618, 826, 605, 812, 575, 793, 540, 770, 517, 745, 512, 722, 528, 700, 532, 675] },
  C: { color: 1.25, puntos: [730, 765, 760, 758, 815, 770, 825, 780, 830, 800, 860, 830, 920, 865, 985, 903, 978, 960, 972, 985, 950, 990, 910, 972, 880, 960, 848, 955, 820, 925, 770, 890, 735, 855, 728, 848, 732, 835, 735, 790] },
  D: { color: 1.15, puntos: [320, 452, 350, 458, 400, 485, 460, 515, 520, 530, 560, 555, 620, 585, 680, 620, 730, 650, 790, 690, 822, 715, 818, 745, 815, 770, 760, 758, 730, 765, 700, 735, 650, 705, 600, 680, 560, 660, 535, 655, 525, 648, 505, 637, 470, 635, 460, 620, 420, 590, 370, 555, 325, 522, 300, 492, 298, 480, 305, 462] },
  E: { color: 1, puntos: [618, 826, 660, 828, 700, 842, 728, 848, 735, 855, 770, 890, 820, 925, 848, 955, 845, 1018, 800, 1013, 770, 1008, 735, 1010, 715, 985, 680, 960, 640, 940, 605, 910, 597, 882, 605, 850] },
  F: { color: 0.08, puntos: [440, 835, 480, 838, 540, 858, 570, 875, 597, 882, 605, 910, 640, 940, 680, 960, 715, 985, 735, 1010, 725, 1040, 720, 1068, 690, 1062, 640, 1045, 580, 1010, 520, 985, 500, 965, 460, 930, 420, 895, 415, 885, 430, 870, 438, 850] },
  G: { color: 1.05, puntos: [60, 600, 100, 612, 150, 625, 170, 630, 183, 650, 205, 675, 235, 697, 280, 715, 330, 742, 380, 775, 420, 805, 440, 825, 438, 850, 430, 870, 415, 885, 380, 885, 330, 860, 270, 825, 210, 797, 185, 787, 140, 755, 90, 717, 58, 698] },
};
const K = FOTO.radioUm / FOTO.radio;
/** de la vista de 1300 px a micrómetros, con la y hacia arriba @param {number} x @param {number} y */
export const aUm = (x, y) => [(x - FOTO.centro[0]) * K, -(y - FOTO.centro[1]) * K];
/** @type {Record<string, { id: string, color: number, contorno: number[][] }>} */
export const celulas = Object.fromEntries(Object.entries(CELULAS).map(([id, c]) => {
  const p = [];
  for (let i = 0; i < c.puntos.length; i += 2) p.push(aUm(c.puntos[i], c.puntos[i + 1]));
  return [id, { id, color: c.color, contorno: p.reverse() }];      // con la y hacia arriba, el orden queda contra el reloj
}));
/** @param {number[][]} contorno @param {number} x @param {number} y */
export function dentroDe(contorno, x, y) {
  let d = false;
  for (let i = 0, j = contorno.length - 1; i < contorno.length; j = i++) {
    const [xi, yi] = contorno[i], [xj, yj] = contorno[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) d = !d;
  }
  return d;
}

// El color de la vacuola, medido en la foto: lo que deja pasar una célula morada entre lo que deja pasar una sin color. Con el
// fondo de arriba sale cuánto quita cada micrómetro de rojo, verde y azul (ley de Beer y Lambert).
export const ABSORBE = [0.0040, 0.0135, 0.0030];

export const FUENTES = [
  ["El campo", "Foto real a 400× de cebolla morada. Trương Minh Khải, Wikimedia Commons, CC BY 4.0. Recortada y reducida.", "https://commons.wikimedia.org/wiki/File:Plasmolysis_of_red_onion_(Allium_cepa)_cells.jpg"],
  ["El color está en la vacuola", "Collings (2019), Plants 8: 596.", "https://doi.org/10.3390/plants8120596"],
  ["La vacuola ocupa hasta 90 %", "BioNumbers 108542, de Nobel (2005).", "https://bionumbers.hms.harvard.edu/bionumber.aspx?id=108542"],
  ["El citoplasma en red, pegado a la membrana", "Reuzeau y otros (1997), Protoplasma 199: 173. Leído: el resumen. Aquí la red se dibuja más gruesa de lo que es.", "https://doi.org/10.1007/BF01294505"],
  ["Los cordones que la cruzan", "Oparka y otros (1990), Planta 180: 555. Leído: el resumen.", "https://doi.org/10.1007/BF02411454"],
  ["Los hilos entre membrana y pared", "Lang-Pauluzzi (2000), Journal of Microscopy 198: 188. Leído: el resumen.", "https://doi.org/10.1046/j.1365-2818.2000.00677.x"],
  ["El pepino con sal pierde agua", "Li, Rizzo y Yang (2021), The Expedition 11, trabajo de estudiantes de la Universidad de Columbia Británica: rebanadas de pepino 24 h en agua con distinta sal.", "https://ojs.library.ubc.ca/index.php/expedition/article/view/196119"],
  ["Las fibras cruzadas de la pared", "Zhang y otros (2016), The Plant Journal 85. Leído: el resumen.", "https://doi.org/10.1111/tpj.13102"],
];
