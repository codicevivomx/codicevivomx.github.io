// Ollin · módulo de acidez 1.0.0: el pH de una mezcla y el CO₂ que burbujea (docs/motor.md §8.1; interfaz en §0.2).
// Sin three ni DOM. Dentro del paso solo + − × ÷ y raíz (docs/motor.md §3). De E (24 dic); lo usa la práctica del pH.
//   · Cada recipiente lleva dos cosas en los libros del núcleo, y nadie más las lleva: los mL de cada sustancia y los moles de carbono
//     disuelto. El sodio y los ácidos débiles salen de los mL por su concentración: no se guardan otra vez.
//   · pH: balance de cargas  [H⁺] + [Na⁺] = [OH⁻] + Σ C Ka ÷ (Ka + [H⁺]) + C_carbono (α₁ + 2 α₂), por bisección sobre el pH, de 0 a 14 y
//     52 vueltas fijas. El punto medio del pH es la raíz de h₁ × h₂: así no hace falta 10^x.
//   · CO₂: lo que pasa de lo que el agua guarda disuelto sale al aire, y el pH sube con él.
// M.mezcla(id, { vinagre_mL: 20 }) declara el recipiente y le pone; otra vez, le agrega · M.pasar(de, a, { mL }) una gota o un chorro, con todo lo que
// lleva en proporción · M.tirar(id, { mL }) o entero · M.ver(id) → { volumen_mL, ph, mL: { … }, carbono_mol, burbujas_mol_s, burbujea }.
import datos from "./datos/acidez.json" with { type: "json" };
import { expPropia } from "./mates.js";

const SUST = Object.keys(datos.sustancias), NS = SUST.length, LN10 = 2.302585092994046, VUELTAS = 52;
const { kw, ka1, ka2 } = datos.agua_y_carbonico, CO2_MAX = datos.co2.disuelto_max_mol_L.valor, TAU_S = datos.co2.tau_s.valor;
const V_MIN = 1e-9;                                                            // mL: con menos, el recipiente está vacío
const fin = (/** @type {number} */ v) => v - v === 0;
const noNeg = (/** @type {any} */ v, /** @type {string} */ que) => { if (typeof v !== "number" || !fin(v) || v < 0) throw new Error(`Ollin: ${que} debe ser un número de 0 en adelante (llegó ${v})`); return v; };

/** Deja en m.h los [H⁺] (mol/L) del recipiente i, o 0 si está vacío. @param {any} m @param {Float64Array} e @param {number} i */
function resolver(m, e, i) {
  let V = 0; for (let s = 0; s < NS; s++) V += e[m.vol[s] + i];
  m.h[0] = 0; m.V[0] = V; if (!(V > V_MIN)) return;
  let na = 0; for (let s = 0; s < NS; s++) na += m.na[s] * e[m.vol[s] + i];
  na /= V; const cc = e[m.car + i] * 1e3 / V;                                  // mol/L (los mL, a litros)
  let alto = 1, bajo = 1e-14;                                                  // pH 0 y pH 14
  for (let k = 0; k < VUELTAS; k++) {
    const h = Math.sqrt(alto * bajo), a = h * h, b = ka1.valor * h, c = ka1.valor * ka2.valor;
    let f = h + na - kw.valor / h - cc * (b + 2 * c) / (a + b + c);            // cargas + menos cargas −: crece con h
    for (let s = 0; s < NS; s++) if (m.Ka[s] > 0) f -= m.debil[s] * e[m.vol[s] + i] / V * m.Ka[s] / (m.Ka[s] + h);
    if (f > 0) alto = h; else bajo = h;
  }
  m.h[0] = Math.sqrt(alto * bajo);
}
/** @param {any} ctx @param {Float64Array} e @param {number} i */
function anotarPH(ctx, e, i) { const m = ctx.mio, h = m.h[0]; if (!(h > 0)) { e[m.oPh + i] = -1; return; } ctx.mat[0] = h; ctx.lnEn(ctx.mat, 0); const p = -ctx.mat[0] / LN10; e[m.oPh + i] = p > 0 ? p : 0; }
/** Mueve `mL` de lo que hay en i, en proporción. @param {any} ctx @param {Float64Array} e @param {number} i @param {number} mL @param {Int32Array} cuV @param {number} base @param {number} cuC */
function repartir(ctx, e, i, mL, cuV, base, cuC) {
  const m = ctx.mio; let V = 0; for (let s = 0; s < NS; s++) V += e[m.vol[s] + i];
  if (!(V > 0) || !(mL > 0)) return;
  const f = mL >= V ? 1 : mL / V;
  for (let s = 0; s < NS; s++) { const q = e[m.vol[s] + i] * f; if (q > 0) ctx.mover(cuV[base + s], q); }
  const c = e[m.car + i] * f; if (c > 0) ctx.mover(cuC, c);
}

/** @type {import("./nucleo.js").Modulo} */
export const acidez = {
  id: "acidez", version: "1.0.0", interfaz: 1, requiere: [],
  libros: {
    acidez_volumen: { unidad: "mL", porSustancia: SUST, noNegativa: true },
    acidez_carbono: { unidad: "mol", noNegativa: true },
  },
  campos: {
    aci_ph: { unidad: "pH (−1: vacío)", inicial: -1, min: -1, max: 14.0001 },   // derivado: nadie lo escribe desde fuera
    aci_co2: { unidad: "mol/s", inicial: 0, min: 0, max: 1 },
    aci_burbujea: { unidad: "0/1", inicial: 0, min: 0, max: 1 },
  },
  subpasos: 1,
  datos,
  eventos: { burbujea: { umbral: true, entra: "hay 2 % más CO₂ disuelto del que el agua guarda", sale: "queda menos de 0.5 % de más", evento_salida: "deja_de_burbujear" } },
  limites: [
    { que: "Los ácidos del vinagre, del limón y del jabón llevan una Ka «efectiva»: un ajuste para que cada uno, solo, dé el pH de la tabla", deja_de_valer: "se quiere la curva exacta de una neutralización", hace: "la curva sube un poco antes que la real" },
    { que: "Todo está a 25 °C y las mezclas son ideales (sin actividades); mezclar no calienta", deja_de_valer: "soluciones concentradas o calientes", hace: "usa las constantes de 25 °C" },
    { que: "El CO₂ de más sale con un solo tiempo, igual en una gota que en un vaso", deja_de_valer: "se quiere la rapidez real de las burbujas", hace: "es una escala para que se vea" },
    { que: "Los volúmenes se suman y solo se mezcla lo que está en la tabla", deja_de_valer: "alcohol con agua, o una sustancia que no está", hace: "una sustancia sin renglón no se puede poner" },
  ],

  armar(ctx) {
    const N = ctx.N, ents = ctx.entidades, iEst = ctx.indice("estante"), iAmb = ctx.indice("ambiente"), f64 = (/** @type {number} */ n) => new Float64Array(n);
    const m = ctx.mio = /** @type {any} */ ({ todos: [], es: new Uint8Array(N), h: f64(1), V: f64(1), vol: new Int32Array(NS), car: 0, Ka: f64(NS), debil: f64(NS), na: f64(NS), carb: f64(NS),
      cuPon: new Int32Array(N * NS), cuPonC: new Int32Array(N), cuTir: new Int32Array(N * NS), cuTirC: new Int32Array(N), cuGas: new Int32Array(N), cuPas: new Int32Array(N * N * NS), cuPasC: new Int32Array(N * N) });
    for (let s = 0; s < NS; s++) {
      const x = /** @type {any} */ (datos.sustancias)[SUST[s]], C = x.concentracion_mol_L.valor;      // mol/L = mmol por mL ÷ 1000 mL: el volumen se cancela en resolver()
      if (x.tipo === "acido" || x.tipo === "sal") {
        const h = expPropia(-x.ph.valor * LN10), oh = kw.valor / h; m.debil[s] = C;
        m.Ka[s] = x.tipo === "sal" ? C * h / (oh - h) - h : h * (h - oh) / (C - h + oh);                // la que hace que, sola, dé su pH
        if (!(m.Ka[s] > 0)) throw new Error(`Ollin: con esa concentración, «${SUST[s]}» no puede dar pH ${x.ph.valor}`);
      }
      if (x.tipo === "sal" || x.tipo === "bicarbonato") m.na[s] = C;
      if (x.tipo === "bicarbonato") m.carb[s] = C * 1e-3;                                               // mol de carbono por mL
    }
    m.sale = 1 - expPropia(-ctx.dtS / TAU_S);
    m.cPh = ctx.campo("aci_ph"); m.cCo = ctx.campo("aci_co2"); m.cBu = ctx.campo("aci_burbujea"); m.evE = ctx.evento("burbujea"); m.evS = ctx.evento("deja_de_burbujear");
    for (let i = 0; i < N; i++) if (ents[i].clase === "mezcla") { m.todos.push(i); m.es[i] = 1; }
    for (const i of m.todos) {
      for (let s = 0; s < NS; s++) { const L = `acidez_volumen:${SUST[s]}`; m.cuPon[i * NS + s] = ctx.cuenta(L, iEst, 0, i, 0, "poner"); m.cuTir[i * NS + s] = ctx.cuenta(L, i, 0, iAmb, 0, "tirar"); }
      m.cuPonC[i] = ctx.cuenta("acidez_carbono", iEst, 0, i, 0, "poner"); m.cuTirC[i] = ctx.cuenta("acidez_carbono", i, 0, iAmb, 0, "tirar"); m.cuGas[i] = ctx.cuenta("acidez_carbono", i, 0, iAmb, 0, "burbujas de CO₂");
      for (const j of m.todos) if (j !== i) { for (let s = 0; s < NS; s++) m.cuPas[(i * N + j) * NS + s] = ctx.cuenta(`acidez_volumen:${SUST[s]}`, i, 0, j, 0, "pasar"); m.cuPasC[i * N + j] = ctx.cuenta("acidez_carbono", i, 0, j, 0, "pasar"); }
    }
  },
  iniciar(ctx) {
    const m = ctx.mio, N = ctx.N; for (let s = 0; s < NS; s++) m.vol[s] = ctx.casilla(`acidez_volumen:${SUST[s]}`, 0); m.car = ctx.casilla("acidez_carbono", 0);
    m.oPh = ctx.oCam + m.cPh * N; m.oCo = ctx.oCam + m.cCo * N; m.oBu = ctx.oCam + m.cBu * N;
  },
  derivar(ctx, e) { const m = ctx.mio; for (const i of m.todos) { resolver(m, e, i); anotarPH(ctx, e, i); } },

  paso(ctx, e, dt) {
    const m = ctx.mio;
    for (let k = 0; k < m.todos.length; k++) {
      const i = m.todos[k]; if (e[ctx.oCuar + i]) continue;
      resolver(m, e, i); let sale = 0, razon = 0;
      if (m.h[0] > 0 && e[m.car + i] > 0) {
        const h = m.h[0], V = m.V[0], a = h * h, b = ka1.valor * h, co2 = e[m.car + i] * 1e3 / V * a / (a + b + ka1.valor * ka2.valor);
        razon = co2 / CO2_MAX;
        if (co2 > CO2_MAX) { ctx.mover(m.cuGas[i], (co2 - CO2_MAX) * V * 1e-3 * m.sale); sale = ctx.movido[0]; resolver(m, e, i); }
      }
      anotarPH(ctx, e, i); e[m.oCo + i] = sale / dt;
      const antes = e[m.oBu + i];
      if (!antes && razon > 1.02) { e[m.oBu + i] = 1; ctx.emitir(m.evE, i, razon); } else if (antes && !(razon > 1.005)) { e[m.oBu + i] = 0; ctx.emitir(m.evS, i, e[m.oPh + i]); }
    }
  },

  vista(ctx, e, i, o) {
    const m = ctx.mio; if (!m.es[i]) return o;
    o.mL ||= {}; let V = 0; for (let s = 0; s < NS; s++) { const q = e[m.vol[s] + i]; o.mL[SUST[s]] = q; V += q; }
    o.volumen_mL = V; o.ph = e[m.oPh + i] < 0 ? null : e[m.oPh + i]; o.carbono_mol = e[m.car + i]; o.burbujas_mol_s = e[m.oCo + i]; o.burbujea = e[m.oBu + i] === 1;
    return o;
  },
  planos(ctx, plano) { const m = ctx.mio; for (const i of m.todos) { const id = ctx.entidades[i].id; plano(`${id}_ph`, (e) => e[m.oPh + i]); plano(`${id}_burbujea`, (e) => e[m.oBu + i] === 1); } },
  invariantes(ctx, e, malos) {      // el carbono que hay nunca pasa del que trajo el bicarbonato; el sodio y los volúmenes los cuida su libro
    const m = ctx.mio; let n = 0;
    for (let k = 0; k < m.todos.length; k++) { const i = m.todos[k]; if (e[ctx.oCuar + i]) continue; let tope = 0; for (let s = 0; s < NS; s++) tope += m.carb[s] * e[m.vol[s] + i]; if (!(e[m.car + i] <= tope * (1 + 1e-9) + 1e-15)) { malos[i] = 1; n++; } }
    return n;
  },

  acciones: {
    mezcla: {
      definir(def, id) { if (!def.tiene(id)) def.entidad(id, { clase: "mezcla" }); },
      preparar(ctx, id, q = {}) {
        const i = ctx.indice(id), v = [i]; if (ctx.entidades[i].clase !== "mezcla") throw new Error(`Ollin: «${id}» no es un recipiente de mezclas`);
        for (const k of Object.keys(q)) if (!SUST.some((s) => k === `${s}_mL`)) throw new Error(`Ollin: mezcla no entiende «${k}» (se puede: ${SUST.map((s) => `${s}_mL`).join(", ")})`);
        for (const s of SUST) v.push(q[`${s}_mL`] === undefined ? 0 : noNeg(q[`${s}_mL`], `${s}_mL`)); return v;
      },
      aplicar(ctx, e, v) { const m = ctx.mio, i = v[0]; for (let s = 0; s < NS; s++) if (v[1 + s] > 0) { ctx.mover(m.cuPon[i * NS + s], v[1 + s]); if (m.carb[s] > 0) ctx.mover(m.cuPonC[i], v[1 + s] * m.carb[s]); } },
    },
    pasar: {
      preparar(ctx, deId, aId, q = {}) { const m = ctx.mio, i = ctx.indice(deId), j = ctx.indice(aId); if (!m.es[i] || !m.es[j] || i === j) throw new Error(`Ollin: pasar necesita dos recipientes de mezclas distintos («${deId}» → «${aId}»)`); return [i, j, noNeg(q.mL, "mL")]; },
      aplicar(ctx, e, v) { const m = ctx.mio, p = v[0] * ctx.N + v[1]; repartir(ctx, e, v[0], v[2], m.cuPas, p * NS, m.cuPasC[p]); },
    },
    tirar: {
      preparar(ctx, id, q = {}) { const i = ctx.indice(id); if (!ctx.mio.es[i]) throw new Error(`Ollin: «${id}» no es un recipiente de mezclas`); return [i, q.mL === undefined ? 1e12 : noNeg(q.mL, "mL")]; },
      aplicar(ctx, e, v) { const m = ctx.mio; repartir(ctx, e, v[0], v[1], m.cuTir, v[0] * NS, m.cuTirC[v[0]]); },
    },
  },
};
