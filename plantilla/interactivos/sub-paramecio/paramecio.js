// El paramecio del charco: ósmosis sin pared, vacuolas contráctiles, alimento y nado (sub-simulador «Paramecio»,
// carril B, 21 dic 2026). Diseño, partes y fuentes: docs/sub-simuladores.md §3. Sin dibujo ni DOM: se prueba con node.
//
// Agua: al paramecio le entra agua todo el tiempo porque adentro hay más solutos que afuera; no tiene pared que lo
// detenga. La saca con dos vacuolas contráctiles: los canales la juntan (diástole) y la vacuola la exprime por un poro
// (sístole). Aquí el agua que entra por segundo es J = k (n − c_fuera); cada vacuola se llena con J/2 y late al llenarse:
// en agua más diluida late más seguido; en agua con más solutos, el ciclo se alarga ([CV]: «In hyperosmotic
// environments, less water will be expelled and the contraction cycle will be longer»).
// Alimento: barre levadura con el surco oral; en el citostoma se forma una vacuola de alimento que da la vuelta por el
// cuerpo (ciclosis), se achica y se vacía por el poro anal ([P]).
// Nado: avanza girando sobre su eje; si topa, retrocede un momento y cambia de rumbo (reacción de evitación, [P]).
// En agua sola nada a su rapidez real, unos 949 µm/s ([N18], P. caudatum en agua libre): cruza el campo de 40× en medio
// segundo y no se le puede seguir. La metilcelulosa espesa el agua y lo frena ([S21]: en P. aurelia la rapidez baja al
// subir la viscosidad; [MC]: se usa para frenar protozoarios). Aquí, donde llegó la metilcelulosa, nada a «rapidez».
//
// MEDIDAS CON FUENTE: largo 170–330 µm, casi siempre 200–300 ([PC]); vacuola contráctil de 13 µm de diámetro en
// promedio ([CV]); rapidez en agua 948.9 ± 30.0 µm/s ([N18]).
// ESCALA DE PRUEBA (verificar; a la alumna no se le presenta como dato): todos los tiempos (segundos entre latidos,
// cada cuánto come, cuánto dura una vacuola de alimento), las concentraciones relativas y la rapidez ya frenado
// ([S21] mide hasta 0.5 % de metilcelulosa y en otra especie; la del salón es más espesa).
// SIMPLIFICACIÓN (verificar): la metilcelulosa que ya llegó a un lugar se queda ahí aunque después corra otra agua.
// Claves de las fuentes: docs/sub-simuladores.md.
import { PARAM as AGUA, crearPorta as portaBase, echarGota as gotaBase, pasoPorta, concentracionEn, N_TIRAS } from "../sub-celula-vegetal/comun/osmosis.js";

export const PARAM = {
  largo: 240, ancho: 64,        // µm ([PC]: 200–300 lo usual; el ancho sale de las fotos: verificar)
  radioVacuola: 6.5,            // µm ([CV]: 13 µm de diámetro en promedio)
  n: 0.5,                       // solutos de adentro (relativo) — verificar
  cCharco: 0.2, cDestilada: 0, cSal: 0.38,   // relativos; el agua con sal es «una pizca»: sigue más diluida que el paramecio — verificar
  periodoCharco: 8,             // s entre latidos de una vacuola en agua de charco — verificar (la fuente solo dice «varios segundos»)
  sistole: 0.35,                // s que tarda en vaciarse — verificar
  rapidezLibre: 949,            // µm/s en agua sola ([N18]: 948.9 ± 30.0 µm/s, P. caudatum)
  rapidez: 42,                  // µm/s ya frenado con metilcelulosa — verificar
  metilFrena: 0.25,             // con cuánta metilcelulosa (0‥1 del frasco) ya va frenado del todo — verificar
  comeCada: 2.6, duraAlimento: 46, maxAlimento: 9,   // s — verificar
  zonaX: 1500, zonaY: 1000,     // µm: la gota bajo el cubreobjetos donde andan (alrededor del centro)
};
const K = 1 / (PARAM.periodoCharco * (PARAM.n - PARAM.cCharco));   // con esto una vacuola late cada «periodoCharco» en agua de charco

export function azar(semilla) {                          // mulberry32
  let a = semilla >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let x = a; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
}

// ---------------------------------------------------------------- el agua bajo el cubreobjetos (la misma de la célula) y la levadura
export const LIQUIDOS = { metil: { c: PARAM.cCharco, lev: 0, met: 1 }, levadura: { c: PARAM.cCharco, lev: 1, met: 0 }, sal: { c: PARAM.cSal, lev: 0, met: 0 }, destilada: { c: PARAM.cDestilada, lev: 0, met: 0 } };
export function crearPorta() {
  const p = portaBase();
  p.c.fill(PARAM.cCharco); p.cCharco = PARAM.cCharco;
  p.lev = new Float32Array(N_TIRAS); p.levCharco = 0;     // levadura teñida: 0 nada · 1 como sale del frasco
  p.met = new Float32Array(N_TIRAS); p.metCharco = 0;     // metilcelulosa: 0 nada · 1 como sale del frasco
  return p;
}
export function echarGota(p, tipo) {
  const L = LIQUIDOS[tipo], v = AGUA.gota;
  p.levCharco = (p.levCharco * p.charco + L.lev * v) / (p.charco + v);
  p.metCharco = (p.metCharco * p.charco + L.met * v) / (p.charco + v);
  gotaBase(p, L.c);
}
export function pasoAgua(p, dt) {
  const q = pasoPorta(p, dt);
  if (q > 0) {                                            // la levadura va con el agua
    const f = Math.min(1, q * dt), l = p.lev;
    for (let i = l.length - 1; i > 0; i--) l[i] += f * (l[i - 1] - l[i]);
    l[0] += f * (p.levCharco - l[0]);
    const m = p.met;                                      // la metilcelulosa también, pero la que ya llegó se queda (simplificación)
    for (let i = m.length - 1; i > 0; i--) m[i] = Math.max(m[i], m[i] + f * (m[i - 1] - m[i]));
    m[0] = Math.max(m[0], m[0] + f * (p.metCharco - m[0]));
  }
  return q;
}
const tira = (xUm) => AGUA.anchoMm / 2 + xUm / 1000;     // µm desde el centro del cubreobjetos → mm desde su orilla izquierda
export const salEn = (p, xUm) => concentracionEn(p, tira(xUm));
export function metilEn(p, xUm) { const i = Math.max(0, Math.min(N_TIRAS - 1, Math.floor(tira(xUm) / AGUA.tiraMm))); return p.met[i]; }
export function levaduraEn(p, xUm) { const i = Math.max(0, Math.min(N_TIRAS - 1, Math.floor(tira(xUm) / AGUA.tiraMm))); return p.lev[i]; }

// ---------------------------------------------------------------- un paramecio
export function crearParamecio(r, x, y) {
  return {
    x, y, ang: r() * 6.283, v: 0.8 + 0.4 * r(), frenado: 0,   // v: cada uno nada un poco distinto (× la rapidez del agua donde está)
    giro: r() * 6.283, vGiro: 1.1 + r() * 0.6,
    modo: "nada", hasta: 0, vira: (r() - 0.5) * 0.3, ruido: r() * 100, largo: PARAM.largo * (0.88 + 0.24 * r()),
    vac: [{ lleno: r() * 0.5, sistole: 0 }, { lleno: 0.5 + r() * 0.4, sistole: 0 }],   // adelante y atrás, desfasadas
    latidos: 0, ultimoLatido: null, periodo: null,        // de la vacuola de adelante (la que se cuenta)
    alimento: [], comio: 0, proxima: 0, come: false, t: 0,
  };
}

// dt en s; c: solutos del agua junto a él; lev: levadura junto a él (0‥1); met: metilcelulosa junto a él (0‥1).
// Regresa true si la vacuola de adelante latió. deOllin: el agua que entra y las vacuolas ya las llevó el módulo de ósmosis de Ollin
// (la práctica las copia en p.vac); aquí solo quedan la comida y el nado.
export function pasoParamecio(p, c, lev, dt, r, met = 0, deOllin = false) {
  p.t += dt;
  p.frenado = Math.min(1, met / PARAM.metilFrena);        // 0 nada libre · 1 frenado del todo
  const rapidez = p.v * (PARAM.rapidezLibre + (PARAM.rapidez - PARAM.rapidezLibre) * p.frenado);
  let latio = false;
  const J = Math.max(0, K * (PARAM.n - c));               // agua que entra por segundo, medida en «vacuolas llenas» de cada una
  for (let i = 0; i < 2 && !deOllin; i++) {
    const v = p.vac[i];
    if (v.sistole > 0) { v.sistole = Math.max(0, v.sistole - dt / PARAM.sistole); if (v.sistole === 0) v.lleno = 0; continue; }
    v.lleno += J * dt;
    if (v.lleno >= 1) {
      v.lleno = 1; v.sistole = 1;
      if (i === 0) { latio = true; p.latidos++; if (p.ultimoLatido != null) p.periodo = p.t - p.ultimoLatido; p.ultimoLatido = p.t; }
    }
  }
  // alimento
  p.come = lev > 0.12;
  if (p.come && p.t >= p.proxima && p.alimento.length < PARAM.maxAlimento) {
    p.alimento.push({ q: 0, r: 5 + r() * 2.2, giro: r() * 6.283 }); p.comio++; p.proxima = p.t + PARAM.comeCada * (0.8 + 0.5 * r());
  }
  for (let i = p.alimento.length - 1; i >= 0; i--) { const a = p.alimento[i]; a.q += dt / PARAM.duraAlimento; if (a.q >= 1) p.alimento.splice(i, 1); }
  // nado
  p.giro += p.vGiro * dt;
  if (p.modo === "atras") {
    p.x -= Math.cos(p.ang) * rapidez * 0.7 * dt; p.y -= Math.sin(p.ang) * rapidez * 0.7 * dt;
    if (p.t >= p.hasta) { p.modo = "nada"; p.ang += (r() < 0.5 ? -1 : 1) * (1 + r() * 1.3); }
  } else {
    const paso = rapidez * (p.come ? 0.3 : 1) * dt;       // comiendo va despacio
    p.vira += (r() - 0.5) * 1.6 * dt - p.vira * 0.5 * dt; // rumbo que vaga
    p.ang += p.vira * dt + 0.22 * Math.sin(p.giro) * dt;  // el vaivén de la espiral
    p.x += Math.cos(p.ang) * paso; p.y += Math.sin(p.ang) * paso;
    const fuera = Math.abs(p.x) > PARAM.zonaX || Math.abs(p.y) > PARAM.zonaY;
    if (fuera && Math.cos(p.ang) * p.x + Math.sin(p.ang) * p.y > 0) { p.modo = "atras"; p.hasta = p.t + 0.7 + r() * 0.5; }   // topó con la orilla de la gota
  }
  return latio;
}
export const latidosPorMinuto = (p) => (p.periodo ? 60 / p.periodo : null);

// Forma: medio ancho (0‥1) según s, de 0 (punta roma de atrás) a 1 (frente redondo). Lo más ancho queda atrás de la mitad.
const PERFIL = [[0, 0], [0.03, 0.2], [0.12, 0.55], [0.26, 0.88], [0.4, 1], [0.58, 0.93], [0.78, 0.78], [0.92, 0.57], [0.98, 0.3], [1, 0]];
export function medioAncho(s) {
  if (s <= 0 || s >= 1) return 0;
  let i = 1; while (PERFIL[i][0] < s) i++;
  const [s0, w0] = PERFIL[i - 1], [s1, w1] = PERFIL[i], u = (s - s0) / (s1 - s0);
  return w0 + (w1 - w0) * (u * u * (3 - 2 * u));
}
// Dónde va cada parte, en el marco del cuerpo: u a lo largo (−0.5 atrás ‥ 0.5 adelante, en largos) y w a lo ancho (en medios anchos).
export const PARTES = {
  vacAdelante: { u: 0.27, w: -0.1 }, vacAtras: { u: -0.3, w: 0.05 },
  macro: { u: -0.04, w: -0.36, a: 0.1, b: 0.4 }, micro: { u: 0.07, w: -0.2, r: 3.2 },
  citostoma: { u: -0.05, w: 0.42 }, surcoDesde: { u: 0.42, w: 0.92 }, poroAnal: { u: -0.27, w: 0.86 },
};
// vacuola de alimento a lo largo de su vuelta: q = 0 nace en el citostoma, q = 1 llega al poro anal
export function lugarAlimento(q) {
  const a = 0.35 - q * 5.4;                               // casi una vuelta, hacia atrás primero
  const s = 1 - Math.max(0, q - 0.75) * 2.2;              // al final se achica
  return { u: -0.02 + 0.3 * Math.cos(a + 2.2) * (0.75 + 0.25 * Math.sin(q * 9)), w: 0.46 * Math.sin(a + 2.2), s };
}
