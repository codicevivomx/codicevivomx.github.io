// Qué hay en cada parte de la flama azul de un mechero, en radios de la boca (1 = 5.6 mm). Solo números, corre igual en node.
//
// De dónde sale cada cosa:
//  · Dentro del cono hay gas que todavía no arde y no alcanza a prender un cerillo; ahí se miden 300 a 350 °C, y 1500 °C en la
//    punta: Flinn Scientific (guía «Bunsen burner»). La Universidad Estatal de Arizona da 1200 °C en la punta. Ligas en LEEME.md.
//  · El cerillo atravesado con un alfiler sobre la boca, que prende al bajar el gas: la misma guía de Flinn.
//  · Alto del cono: un frente que avanza a paso fijo contra un gas que sube más rápido queda inclinado; sen α = paso / rapidez
//    (la relación con que se mide la rapidez de una llama en un mechero). RAPIDEZ es de dibujo: da los 25 mm de la llama del mechero de la página.
export const R = 0.95;                       // radio del cono en su base
const RAPIDEZ = 7.4;                         // rapidez del gas entre el paso de la llama, con la llave toda abierta
export const POTENCIA_MAX = 250;             // W con la llave abierta (Ollin, potencia_util_W)
export const CERILLO = { y: 1.05, ancho: 0.3, alto: 0.45 };   // centro y medios ejes de la cabeza

/** alto del cono interior con esa potencia (Ollin). @param {number} W */
export const altoCono = (W) => { const u = RAPIDEZ * W / POTENCIA_MAX; return R * Math.sqrt(Math.max(u * u - 1, 0.35)); };

/** ¿la cabeza del cerillo sigue toda dentro del cono? @param {number} alto */
export const cerilloDentro = (alto) => CERILLO.y + CERILLO.alto < alto;

const TARDA_S = 0.35;                        // de sensación: lo que tarda en prender cuando la pared la toca
/** calor acumulado de la cabeza, 0…1; en 1 prende. @param {number} calor @param {number} alto @param {number} dt */
export const calentar = (calor, alto, dt) => cerilloDentro(alto) ? Math.max(0, calor - dt / TARDA_S) : Math.min(1, calor + dt / TARDA_S);
