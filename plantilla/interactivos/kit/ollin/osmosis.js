// Ollin · módulo de ósmosis 1.0.0: el agua que cruza una membrana (docs/sub-simuladores.md §1 y §3; interfaz en docs/motor.md §0.2).
// Sin three ni DOM. Solo + − × ÷ (docs/motor.md §3). De B (24 dic); lo usan la célula vegetal y «Entrar a la célula».
//   · Membrana: dV/dt = k (n ÷ V − c). V es el volumen de lo que encierra la membrana, relativo al que tiene lleno (1); n, sus
//     solutos; c, los del agua de afuera. El agua va hacia donde hay más solutos. Con pared, V no pasa de 1: la pared la detiene.
//     Al encogerse, los mismos solutos caben en menos agua (n ÷ V sube) y el flujo se frena solo, hasta n ÷ V = c.
//   · Vacuola contráctil (células sin pared): el agua que entra, J = q (n − c), llena la vacuola; llena, se exprime en sistole_s y
//     empieza otra vez. Con más solutos afuera entra menos agua y late más espaciado; con c ≥ n deja de latir.
// Cada cuerpo es una entidad que declara su acción: M.membrana(id, { tipo, c_fuera }) y M.vacuola(id, { tipo, c_fuera }).
// Lo que no se da en una llamada se queda como estaba. La mano solo cambia el agua de afuera: c_fuera.
import datos from "./datos/osmosis.json" with { type: "json" };

const MEMBRANA = 0, VACUOLA = 1, CLASES = ["membrana", "vacuola"], TABLA = [datos.cuerpos, datos.vacuolas];
const LLENA = 0.999;                                                            // desde aquí se da por llena otra vez
// lo que se declara una vez, antes del primer paso: [nombre, de la tabla]
const FIJOS = [["permeabilidad_1_s", "solutos", "volumen_min", "despega_en"], ["solutos", "llenado_1_s", "sistole_s"]];
const fin = (/** @type {number} */ v) => v - v === 0;
const num = (/** @type {any} */ v, /** @type {string} */ que, min = 0, max = Infinity) => {
  if (typeof v !== "number" || !fin(v)) throw new Error(`Ollin: ${que} debe ser un número (llegó ${v})`);
  if (v < min || v > max) throw new Error(`Ollin: ${que} debe estar entre ${min} y ${max} (llegó ${v})`);
  return v;
};

/** @param {number} clase */
const accion = (clase) => ({
  /** @param {any} def @param {string} id @param {any} [q] */
  definir(def, id, q = {}) { if (!def.tiene(id)) def.entidad(id, { deposito: true, clase: CLASES[clase], props: q }); },
  /** @param {any} ctx @param {string} id @param {any} [q] */
  preparar(ctx, id, q = {}) {
    const i = ctx.indice(id), x = ctx.entidades[i];
    if (x.clase !== CLASES[clase]) throw new Error(`Ollin: «${id}» no es una ${CLASES[clase]}`);
    let c = -1;
    for (const k of Object.keys(q)) {
      if (k === "c_fuera") c = num(q[k], k);
      else if (k === "tipo" || k === "volumen" || k === "lleno" || k === "pared" || FIJOS[clase].includes(k)) { if (x.props[k] !== q[k]) throw new Error(`Ollin: ${k} de «${id}» se declara en la primera llamada y ya no cambia`); }
      else throw new Error(`Ollin: ${CLASES[clase]} no entiende «${k}»`);
    }
    return [i, c];
  },
  /** @param {any} ctx @param {Float64Array} e @param {number[]} v */
  aplicar(ctx, e, v) { if (v[1] >= 0) e[ctx.mio.oC + v[0]] = v[1]; },
});

/** @type {import("./nucleo.js").Modulo} */
export const osmosis = {
  id: "osmosis", version: "1.0.0", interfaz: 1, requiere: [],
  campos: {
    osm_v: { unidad: "relativo (1 = lleno)", inicial: 1 },                      // volumen que encierra la membrana · llenado de la vacuola
    osm_c: { unidad: "relativa", inicial: 0 },                                  // solutos del agua de afuera
    osm_flujo: { unidad: "1/s", inicial: 0 },                                   // positivo: entra agua
    osm_min: { unidad: "relativo", inicial: 1 },                                // lo más encogido que ha estado · avance de la sístole (1 → 0)
    osm_paso: { unidad: "0/1/2", inicial: 0 },                                  // 0 pegada · 1 despegada · 2 llena otra vez  ·  en la vacuola: latidos
    osm_t: { unidad: "s", inicial: 0 }, osm_periodo: { unidad: "s", inicial: 0 },   // desde el último latido · entre los dos últimos
  },
  subpasos: 1,
  datos,
  eventos: {
    se_despega: { umbral: true, entra: "V baja de despega_en", sale: "V regresa a 0.999: la membrana toca otra vez la pared", evento_salida: "se_llena" },
    late: { },
  },
  limites: [
    { que: "Volumen y concentración relativos; la rapidez es una escala de prueba", deja_de_valer: "se quieren minutos o molaridades reales", hace: "se ve en segundos; la pieza lo dice: «acelerado»" },
    { que: "Los solutos no cruzan la membrana", deja_de_valer: "solutos que sí pasan (glicerol, urea) o mucho tiempo en la sal", hace: "no hay desplasmólisis sola" },
    { que: "La pared no cede: V se detiene en 1 y la presión de turgencia no se calcula", deja_de_valer: "se quiere la presión o la elasticidad de la pared", hace: "V = 1" },
    { que: "Agua de afuera bien mezclada junto a la membrana", deja_de_valer: "importa la capa quieta que la rodea", hace: "usa una sola concentración por cuerpo" },
    { que: "Sin pared, el volumen de la célula no cambia: todo lo que entra lo saca la vacuola", deja_de_valer: "vacuola tapada o agua destilada por mucho tiempo (se hincha y revienta)", hace: "no se simula" },
  ],

  armar(ctx) {
    const N = ctx.N, ents = ctx.entidades, m = ctx.mio = /** @type {any} */ ({ de: new Array(N).fill(null), todos: [] });
    for (const k of ["v", "c", "flujo", "min", "paso", "t", "periodo"]) m["c_" + k] = ctx.campo("osm_" + k);
    m.ev = { despega: ctx.evento("se_despega"), llena: ctx.evento("se_llena"), late: ctx.evento("late") };
    for (let i = 0; i < N; i++) {
      const clase = CLASES.indexOf(ents[i].clase); if (clase < 0) continue;
      const p = ents[i].props, fila = p.tipo === undefined ? null : /** @type {any} */ (TABLA[clase])[p.tipo];
      if (p.tipo !== undefined && !fila) throw new Error(`Ollin: no hay «${p.tipo}» en la tabla de ${CLASES[clase]} (datos/osmosis.json)`);
      const d = m.de[i] = /** @type {any} */ ({ clase });
      for (const k of FIJOS[clase]) { const v = p[k] ?? fila?.[k]?.valor; if (v === undefined) throw new Error(`Ollin: falta un dato: ${ents[i].id}.${k}`); d[k] = num(v, `${ents[i].id}.${k}`); if (!(d[k] > 0)) throw new Error(`Ollin: ${ents[i].id}.${k} debe ser mayor que cero`); }
      if (p.c_fuera === undefined) throw new Error(`Ollin: falta un dato: ${ents[i].id}.c_fuera`);
      if (clase === MEMBRANA) { if ((p.pared ?? fila?.pared) !== true) throw new Error(`Ollin: «${ents[i].id}» no tiene pared; sin pared se declara su vacuola contráctil: M.vacuola()`); d.v0 = num(p.volumen ?? 1, `${ents[i].id}.volumen`, d.volumen_min, 1); }
      else d.v0 = num(p.lleno ?? 0, `${ents[i].id}.lleno`, 0, 1);
      m.todos.push(i);
    }
  },
  iniciar(ctx) {
    const m = ctx.mio, o = (/** @type {string} */ k) => ctx.oCam + m["c_" + k] * ctx.N;
    m.oV = o("v"); m.oC = o("c"); m.oF = o("flujo"); m.oM = o("min"); m.oP = o("paso"); m.oT = o("t"); m.oR = o("periodo");
  },
  derivar(ctx, e) { const m = ctx.mio; for (const i of m.todos) { const d = m.de[i]; e[m.oV + i] = d.v0; e[m.oM + i] = d.clase === MEMBRANA ? d.v0 : 0; e[m.oP + i] = d.clase === MEMBRANA && d.v0 < d.despega_en ? 1 : 0; } },

  paso(ctx, e, dt) {
    const m = ctx.mio;
    for (let k = 0; k < m.todos.length; k++) {
      const i = m.todos[k], d = m.de[i], c = e[m.oC + i], v = e[m.oV + i]; if (e[ctx.oCuar + i]) continue;
      if (d.clase === MEMBRANA) {
        // punto medio: el doble de dt da lo mismo a la tercera cifra (la prueba lo compara contra la solución exacta)
        const f = (/** @type {number} */ x) => d.permeabilidad_1_s * (d.solutos / x - c), tope = (/** @type {number} */ x) => (x > 1 ? 1 : x < d.volumen_min ? d.volumen_min : x);
        const n = tope(v + dt * f(tope(v + dt * 0.5 * f(v))));
        e[m.oV + i] = n; e[m.oF + i] = (n - v) / dt; if (n < e[m.oM + i]) e[m.oM + i] = n;
        const p = e[m.oP + i];
        if (p !== 1 && n < d.despega_en) { e[m.oP + i] = 1; ctx.emitir(m.ev.despega, i, n); } else if (p === 1 && n >= LLENA) { e[m.oP + i] = 2; ctx.emitir(m.ev.llena, i, n); }
        continue;
      }
      e[m.oT + i] += dt;
      const s = e[m.oM + i];
      if (s > 0) { const q = s - dt / d.sistole_s; e[m.oM + i] = q > 0 ? q : 0; if (q <= 0) e[m.oV + i] = 0; e[m.oF + i] = 0; continue; }
      const J = d.solutos > c ? d.llenado_1_s * (d.solutos - c) : 0, n = v + J * dt; e[m.oF + i] = J;
      if (n < 1) { e[m.oV + i] = n; continue; }
      e[m.oV + i] = 1; e[m.oM + i] = 1; if (e[m.oP + i] > 0) e[m.oR + i] = e[m.oT + i]; e[m.oT + i] = 0; e[m.oP + i] += 1; ctx.emitir(m.ev.late, i, e[m.oP + i]);
    }
  },

  vista(ctx, e, i, o) {
    const m = ctx.mio, d = m.de[i]; if (!d) return o;
    const v = e[m.oV + i], p = e[m.oP + i]; o.c_fuera = e[m.oC + i]; o.flujo_1_s = e[m.oF + i];
    if (d.clase === MEMBRANA) { o.volumen = v; o.volumen_min = e[m.oM + i]; o.c_dentro = d.solutos / v; o.sale = o.flujo_1_s < 0; o.despegada = p > 0; o.recuperada = p === 2; }
    else { const s = e[m.oM + i]; o.lleno = s > 0 ? s : v; o.sistole = s; o.latidos = p; o.periodo_s = e[m.oR + i] || null; o.por_minuto = o.periodo_s ? 60 / o.periodo_s : null; }
    return o;
  },
  // nombres planos para el Guíame y Tlamatini
  planos(ctx, plano) {
    const m = ctx.mio;
    for (const i of m.todos) {
      const id = ctx.entidades[i].id;
      if (m.de[i].clase === MEMBRANA) {
        plano(`${id}_volumen`, (e) => e[m.oV + i]); plano(`${id}_volumen_min`, (e) => e[m.oM + i]);
        plano(`${id}_despegada`, (e) => e[m.oP + i] > 0); plano(`${id}_recuperada`, (e) => e[m.oP + i] === 2);
      } else { plano(`${id}_latidos`, (e) => e[m.oP + i]); plano(`${id}_por_minuto`, (e) => (e[m.oR + i] > 0 ? 60 / e[m.oR + i] : 0)); }
    }
  },
  invariantes(ctx, e, malos) {
    const m = ctx.mio; let n = 0;
    for (let k = 0; k < m.todos.length; k++) { const i = m.todos[k], v = e[m.oV + i]; if (!e[ctx.oCuar + i] && !(fin(v) && v >= 0 && v <= 1 && fin(e[m.oC + i]))) { malos[i] = 1; n++; } }
    return n;
  },
  acciones: { membrana: accion(MEMBRANA), vacuola: accion(VACUOLA) },
};
