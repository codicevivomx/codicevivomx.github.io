// Kit · Ollin · módulo de mecánica 1.1.0: fuerzas (docs/ollin-fuerzas.md; diseño general en docs/motor.md §8.2 y §8.3).
// Sin three ni DOM. No usa Math.exp/log/pow ni trigonométricas: solo + − × ÷ y raíz cuadrada (docs/motor.md §3).
//   · Balanza de tres brazos: I θ″ + b θ′ + κ θ = τ, con τ = g × r × (carga − pesas + cero + temblor). El fiel oscila,
//     se frena y se detiene solo; si el desequilibrio es grande, el brazo descansa en su tope. Desde 1.1.0 la mano puede
//     darle un golpe (golpe_grados_s: se suma una vez a la velocidad) y hacerlo temblar (temblor_g: desequilibrio que
//     la página varía mientras dure la causa; no cuenta en desequilibrio_g).
//   · Dinamómetro: m x″ + b x′ + k x = F, con F = peso + jalón − empuje (nunca negativa: el gancho solo jala).
//   · Los dos son el mismo oscilador lineal y avanzan con su SOLUCIÓN EXACTA: la matriz de transición del paso se
//     calcula con serie de Taylor y cuadrados sucesivos (sumas y productos: los mismos bits en todo aparato). El método
//     no inventa ni pierde energía; la que se va es la del freno.
//   · Prensa de jeringas (Pascal): el líquido no se aplasta. La mano pone el émbolo chico y el grande sale de
//     conservar el volumen; la presión es la que hace falta para sostener la carga, igual en todo el líquido.
// Cada mecanismo es una entidad que declara su acción: M.balanza(id, …), M.dinamometro(id, …), M.prensa(id, …).
// Lo que no se da en una llamada se queda como estaba. La mesa empieza en reposo (cada mecanismo en su equilibrio).
import datos from "./datos/mecanica.json" with { type: "json" };

const G = datos.constantes.g_m_s2.valor, GRADO = 0.017453292519943295;       // m/s² · radianes por grado (π/180)
const BALANZA = 0, DINAMOMETRO = 1, PRENSA = 2, CLASES = ["balanza", "dinamometro", "prensa"];
// lo que pone la mano en cada mecanismo: [nombre con su unidad, factor a SI, mínimo]. El lugar en la lista es su casilla
/** @type {[string, number, number][][]} */
const ENTRADAS = [
  [["carga_g", 1e-3, 0], ["pesas_g", 1e-3, 0], ["cero_g", 1e-3, -Infinity], ["temblor_g", 1e-3, -Infinity]],
  [["colgado_g", 1e-3, 0], ["jalon_N", 1, 0], ["empuje_N", 1, 0], ["cero_mm", 1e-3, -Infinity]],
  [["carga_g", 1e-3, 0], ["chica_mL", 1e-6, 0]],
];
const FIJOS = ["d_chica_mm", "d_grande_mm", "capacidad_chica_mL", "capacidad_grande_mL", "agua_mL"];     // la prensa: se declaran antes del primer paso
const fin = (/** @type {number} */ v) => v - v === 0;
const num = (/** @type {any} */ v, /** @type {string} */ que, min = -Infinity) => {
  if (typeof v !== "number" || !fin(v)) throw new Error(`Ollin: ${que} debe ser un número (llegó ${v})`);
  if (v < min) throw new Error(`Ollin: ${que} no puede ser menor que ${min} (llegó ${v})`);
  return v;
};

/**
 * Matriz de transición de y″ + g y′ + w2 y = 0 en un paso dt: [y, v] → [P0 y + P1 v, P2 y + P3 v]. Es e^(B) con
 * B = [[0, dt], [−w2 dt, −g dt]]: se achica B a la mitad hasta que sea pequeña, serie de Taylor de 12 términos y se
 * eleva al cuadrado las mismas veces. Exportada para probarla contra la solución de libro.
 * @param {number} w2 @param {number} g @param {number} dt @param {Float64Array} P
 */
export function transicion(w2, g, dt, P) {
  let a = dt, b = -w2 * dt, c = -g * dt, s = 0, n = w2 * dt > g * dt ? w2 * dt : g * dt;
  if (dt > n) n = dt;
  while (n > 0.125) { n *= 0.5; a *= 0.5; b *= 0.5; c *= 0.5; s++; }
  let p0 = 1, p1 = 0, p2 = 0, p3 = 1;
  for (let j = 12; j >= 1; j--) {                                   // Horner: P = I + B P / j
    const q0 = a * p2 / j, q1 = a * p3 / j, q2 = (b * p0 + c * p2) / j, q3 = (b * p1 + c * p3) / j;
    p0 = 1 + q0; p1 = q1; p2 = q2; p3 = 1 + q3;
  }
  for (; s > 0; s--) { const q0 = p0 * p0 + p1 * p2, q1 = p1 * (p0 + p3), q2 = p2 * (p0 + p3), q3 = p3 * p3 + p1 * p2; p0 = q0; p1 = q1; p2 = q2; p3 = q3; }
  P[0] = p0; P[1] = p1; P[2] = p2; P[3] = p3;
}

// Fuerza (o torque) que carga al oscilador, en SI: su equilibrio es carga ÷ k
/** @param {any} m @param {Float64Array} e @param {number} i @param {any} d */
function carga(m, e, i, d) {
  if (d.tipo === BALANZA) return G * d.r * (e[m.oE[0] + i] - e[m.oE[1] + i] + e[m.oE[2] + i] + e[m.oE[3] + i]);
  const f = e[m.oE[0] + i] * G + e[m.oE[1] + i] - e[m.oE[2] + i];
  return f > 0 ? f : 0;                                              // más empuje que peso: el hilo se afloja, no empuja
}
// La prensa: el émbolo chico va donde lo pone la mano, hasta donde dejan las dos jeringas (el agua no se aplasta)
/** @param {any} m @param {Float64Array} e @param {number} i @param {any} d */
function acomodarPrensa(m, e, i, d) {
  const v = e[m.oE[1] + i], lo = d.agua - d.cap2 > 0 ? d.agua - d.cap2 : 0, hi = d.cap1 < d.agua ? d.cap1 : d.agua;
  e[m.oX + i] = v < lo ? lo : v > hi ? hi : v;
}

// «quieto» para quien mira (24 dic 2026): lo que hace la mano entra al estado hasta el paso siguiente; en ese rato el estado
// guardado sigue diciendo «quieto» con la lectura de ANTES. Aquí se compara también contra lo que la mano ya pidió (m.mano,
// m.golpe), con la misma tolerancia que usa el paso para dejar de estar quieto. Vive fuera del estado y de la huella.
// shortcut: tras M.cargar() m.mano se pone al día en el primer paso; si una pieza guarda en pausa, sincronizarla ahí.
/** @param {any} m @param {Float64Array} e @param {number} i @param {any} d */
function quietoYa(m, e, i, d) {
  if (e[m.oQ + i] !== 1 || m.golpe[i] !== 0) return false;
  const xeq = carga(m, m.mano, i, d) / d.k, meta = xeq > d.hi ? d.hi : xeq < d.lo ? d.lo : xeq, y = e[m.oX + i] - meta;
  return (y < 0 ? -y : y) <= 2 * d.tol;
}
/** @param {any} m @param {Float64Array} e @param {number} i */
function manoAlDia(m, e, i) { for (let j = 0; j < 4; j++) m.mano[m.oE[j] + i] = e[m.oE[j] + i]; m.golpe[i] = 0; }

/** @param {number} tipo */
const accion = (tipo) => ({
  /** @param {any} def @param {string} id @param {any} [q] */
  definir(def, id, q = {}) { if (!def.tiene(id)) def.entidad(id, { deposito: true, clase: CLASES[tipo], props: q }); },
  /** @param {any} ctx @param {string} id @param {any} [q] */
  preparar(ctx, id, q = {}) {
    const i = ctx.indice(id), x = ctx.entidades[i], ent = ENTRADAS[tipo];
    if (x.clase !== CLASES[tipo]) throw new Error(`Ollin: «${id}» no es ${tipo === BALANZA ? "una balanza" : tipo === DINAMOMETRO ? "un dinamómetro" : "una prensa"}`);
    const v = [i, 0, ...ent.map(() => 0), 0];                          // v[1]: qué entradas vienen (un bit por casilla); al final, el golpe
    for (const k of Object.keys(q)) {
      const j = ent.findIndex((c) => c[0] === k);
      if (j >= 0) { v[1] |= 1 << j; v[2 + j] = num(q[k], k, ent[j][2]) * ent[j][1]; }
      else if (tipo === BALANZA && k === "golpe_grados_s") v[v.length - 1] = num(q[k], k) * GRADO;
      else if (tipo === PRENSA && FIJOS.includes(k)) { if (JSON.stringify(x.props[k]) !== JSON.stringify(q[k])) throw new Error(`Ollin: ${k} de «${id}» se declara completo en la primera llamada y ya no cambia`); }
      else throw new Error(`Ollin: ${CLASES[tipo]} no entiende «${k}»`);
    }
    const m = ctx.mio; if (m.mano) { for (let j = 0; j < ent.length; j++) if (v[1] & (1 << j)) m.mano[m.oE[j] + i] = v[2 + j]; m.golpe[i] += v[v.length - 1]; }
    return v;
  },
  /** @param {any} ctx @param {Float64Array} e @param {number[]} v */
  aplicar(ctx, e, v) {
    const m = ctx.mio, i = v[0];
    for (let j = 0; j < v.length - 3; j++) if (v[1] & (1 << j)) e[m.oE[j] + i] = v[2 + j];
    e[m.oV + i] += v[v.length - 1];                                    // el golpe: el paso siguiente lo ve (y saca «se_mueve»)
    if (tipo === PRENSA) acomodarPrensa(m, e, i, m.de[i]);
  },
});

/** @type {import("./nucleo.js").Modulo} */
export const mecanica = {
  id: "mecanica", version: "1.1.1", interfaz: 1, requiere: [],
  campos: {
    mec_x: { unidad: "rad · m · m³", inicial: 0 },          // ángulo del brazo · alargamiento del resorte · agua en la jeringa chica
    mec_v: { unidad: "rad/s · m/s", inicial: 0 },
    mec_quieto: { unidad: "0/1", inicial: 1 }, mec_racha: { unidad: "pasos", inicial: 0 }, mec_tope: { unidad: "−1/0/1", inicial: 0 },
    mec_e0: { unidad: "SI", inicial: 0 }, mec_e1: { unidad: "SI", inicial: 0 }, mec_e2: { unidad: "SI", inicial: 0 }, mec_e3: { unidad: "SI", inicial: 0 },   // lo que pone la mano (ENTRADAS)
  },
  subpasos: 1,
  datos,
  eventos: {
    se_aquieta: { umbral: true, entra: "mecanica.quieto_s seguidos a menos de la tolerancia del equilibrio (o descansando en un tope)", sale: "se aleja más del doble de la tolerancia", evento_salida: "se_mueve",
      causa: (ctx, e, i) => causaBalanza(ctx, e, i, false) },      // por ahora solo la balanza declara causas (docs/ollin-materia.md, parte D)
    tope: { umbral: true, entra: "el brazo o el indicador llega a su tope (dato: +1 arriba o estirado, −1 abajo o encogido)", sale: "se separa del tope", evento_salida: "deja_el_tope",
      causa: (ctx, e, i) => causaBalanza(ctx, e, i, true) },
  },
  limites: [
    { que: "Brazo e indicador con un grado de libertad y ángulos chicos (oscilador lineal)", deja_de_valer: "golpes, balanza desnivelada o cargada de lado, dinamómetro inclinado", hace: "no se simula: la pieza lo trata como error de uso" },
    { que: "El tope detiene sin rebote, al final del paso", deja_de_valer: "importa el instante exacto del golpe (menos de 50 ms)", hace: "el brazo queda en el tope con velocidad cero; se separa solo cuando el equilibrio vuelve a quedar dentro" },
    { que: "La inercia del brazo es la del brazo vacío más la carga en el platillo", deja_de_valer: "se quiere el cambio de periodo al correr los jinetes", hace: "la inercia de los jinetes va dentro de inercia_kg_m2 (calibración)" },
    { que: "Sensibilidad, inercia y freno de calibración", deja_de_valer: "se quiere la balanza o el dinamómetro de la escuela", hace: "valores de prueba, «calibrar» (docs/motor.md §10, MEC1 y MEC2)" },
    { que: "Resorte lineal hasta su tope", deja_de_valer: "sobrecarga que deforma el resorte", hace: "el indicador se detiene en el tope (evento «tope»); no hay daño" },
    { que: "El calor del freno no entra al libro de energía", deja_de_valer: "se quiere el balance completo de energía", hace: "son microjoules; se declara (docs/ollin-fuerzas.md, «Decisiones»)" },
    { que: "Prensa sin fricción, sin aire atrapado y con respuesta instantánea", deja_de_valer: "émbolos reales (≈ 5 N de fricción, «verificar»), burbuja en la manguera, manguera larga", hace: "no se simula; la fuerza del dedo es la ideal de Pascal" },
    { que: "Prensa con los dos émbolos a la misma altura", deja_de_valer: "desnivel entre jeringas: 5 cm de agua son 0.49 kPa", hace: "no se suma ρ g h; llegará con el módulo de fluidos" },
  ],

  armar(ctx) {
    const N = ctx.N, ents = ctx.entidades;
    /** @type {Record<string, any>} */
    const m = ctx.mio = { de: /** @type {any[]} */ (new Array(N).fill(null)), osc: /** @type {number[]} */ ([]), todos: /** @type {number[]} */ ([]), P: new Float64Array(4), pasosQuieto: 0 };
    for (const k of ["quieto", "racha", "tope"]) m["c_" + k] = ctx.campo("mec_" + k);
    m.cE = [0, 1, 2, 3].map((j) => ctx.campo("mec_e" + j)); m.cX = ctx.campo("mec_x"); m.cV = ctx.campo("mec_v");
    m.evs = {}; for (const k of ["se_aquieta", "se_mueve", "tope", "deja_el_tope"]) m.evs[k] = ctx.evento(k);
    const pos = (/** @type {string} */ ruta) => { const v = num(ctx.cal(ruta), ruta); if (!(v > 0)) throw new Error(`Ollin: ${ruta} debe ser mayor que cero (llegó ${v})`); return v; };
    for (let i = 0; i < N; i++) {
      const tipo = CLASES.indexOf(ents[i].clase); if (tipo < 0) continue;
      m.todos.push(i);
      if (tipo === BALANZA) {
        const c = "mecanica.balanza.", r = pos(c + "brazo_platillo_m"), hi = pos(c + "tope_grados") * GRADO, sens = pos(c + "sensibilidad_grados_g") * GRADO * 1e3;      // rad por kg
        m.de[i] = { tipo, r, k: G * r / sens, m0: pos(c + "inercia_kg_m2"), r2: r * r, b: num(ctx.cal(c + "freno_N_m_s"), c + "freno_N_m_s", 0), lo: -hi, hi, tol: pos(c + "quieto_g") * 1e-3 * sens, raya: pos(c + "en_cero_g") * 1e-3 * sens };
      } else if (tipo === DINAMOMETRO) {
        const c = "mecanica.dinamometro.", k = pos(c + "resorte_N_m");
        m.de[i] = { tipo, k, m0: pos(c + "masa_movil_g") * 1e-3, r2: 1, b: num(ctx.cal(c + "freno_kg_s"), c + "freno_kg_s", 0), lo: num(ctx.cal(c + "tope_arriba_mm"), c + "tope_arriba_mm") * 1e-3, hi: pos(c + "tope_abajo_mm") * 1e-3, tol: pos(c + "quieto_N") / k };
      } else {
        const p = ents[i].props, dato = (/** @type {string} */ k) => { if (p[k] === undefined) throw new Error(`Ollin: falta un dato: ${ents[i].id}.${k}`); const v = num(p[k], `${ents[i].id}.${k}`); if (!(v > 0)) throw new Error(`Ollin: ${ents[i].id}.${k} debe ser mayor que cero (llegó ${v})`); return v; };
        const area = (/** @type {number} */ d_mm) => 0.7853981633974483 * d_mm * d_mm * 1e-6;                     // π d² ÷ 4, en m²
        const d = m.de[i] = { tipo, a1: area(dato("d_chica_mm")), a2: area(dato("d_grande_mm")), cap1: dato("capacidad_chica_mL") * 1e-6, cap2: dato("capacidad_grande_mL") * 1e-6, agua: dato("agua_mL") * 1e-6 };
        if (d.agua > d.cap1 + d.cap2) throw new Error(`Ollin: a «${ents[i].id}» no le cabe tanta agua (agua_mL es más que las dos jeringas juntas)`);
      }
      if (tipo !== PRENSA) m.osc.push(i);
    }
    if (m.osc.length) m.pasosQuieto = Math.round(pos("mecanica.quieto_s") / ctx.dtS) || 1;
  },
  iniciar(ctx) {
    const m = ctx.mio, N = ctx.N;
    m.oX = ctx.oCam + m.cX * N; m.oV = ctx.oCam + m.cV * N; m.oQ = ctx.oCam + m.c_quieto * N; m.oR = ctx.oCam + m.c_racha * N; m.oT = ctx.oCam + m.c_tope * N;
    m.oE = m.cE.map((/** @type {number} */ c) => ctx.oCam + c * N);
    m.mano = new Float64Array(m.oE[3] + N); m.golpe = new Float64Array(N);
  },
  // la mesa empieza en reposo: cada oscilador en su equilibrio (o en su tope) y la prensa donde la dejó la mano
  derivar(ctx, e) {
    const m = ctx.mio;
    for (const i of m.todos) {
      const d = m.de[i];
      if (d.tipo === PRENSA) { acomodarPrensa(m, e, i, d); continue; }
      manoAlDia(m, e, i);
      const x = carga(m, e, i, d) / d.k, tope = x > d.hi ? 1 : x < d.lo ? -1 : 0;
      e[m.oX + i] = tope > 0 ? d.hi : tope < 0 ? d.lo : x; e[m.oV + i] = 0; e[m.oT + i] = tope; e[m.oQ + i] = 1; e[m.oR + i] = m.pasosQuieto;
    }
  },

  paso(ctx, e, dt) {
    const m = ctx.mio, P = m.P, osc = m.osc;
    for (let n = 0; n < osc.length; n++) {
      const i = osc[n], d = m.de[i]; manoAlDia(m, e, i); if (e[ctx.oCuar + i]) continue;
      const xeq = carga(m, e, i, d) / d.k, M = d.m0 + d.r2 * e[m.oE[0] + i], w2 = d.k / M;
      transicion(w2, d.b / M, dt, P);
      let y = e[m.oX + i] - xeq, v = e[m.oV + i], x = xeq + P[0] * y + P[1] * v, tope = 0;
      v = P[2] * y + P[3] * v;
      if (x > d.hi) { x = d.hi; v = 0; tope = 1; } else if (x < d.lo) { x = d.lo; v = 0; tope = -1; }
      e[m.oX + i] = x; e[m.oV + i] = v;
      const antes = e[m.oT + i];
      if (tope !== antes) { e[m.oT + i] = tope; ctx.emitir(tope ? m.evs.tope : m.evs.deja_el_tope, i, tope || antes); }
      // quieto, con histéresis: entra tras quieto_s seguidos cerca del equilibrio; sale al alejarse el doble
      y = x - xeq; if (y < 0) y = -y; if (v < 0) v = -v;
      const q = e[m.oQ + i], tol = d.tol * (q ? 2 : 1);
      if (tope !== 0 || (y <= tol && v <= tol * Math.sqrt(w2))) {
        const r = e[m.oR + i] + 1; e[m.oR + i] = r;
        if (!q && r >= m.pasosQuieto) { e[m.oQ + i] = 1; ctx.emitir(m.evs.se_aquieta, i, x); }
      } else { e[m.oR + i] = 0; if (q) { e[m.oQ + i] = 0; ctx.emitir(m.evs.se_mueve, i, x); } }
    }
  },

  // lo que se ve: unidades de laboratorio, dichas en el nombre
  vista(ctx, e, i, o) {
    const m = ctx.mio, d = m.de[i]; if (!d) return o;
    const x = e[m.oX + i], E = m.oE;
    if (d.tipo === PRENSA) {
      const v2 = d.agua - x, peso = e[E[0] + i] * G, flota = v2 > 0, p = flota ? peso / d.a2 : 0;
      o.chica_mL = x * 1e6; o.grande_mL = v2 * 1e6; o.embolo_chico_mm = x / d.a1 * 1e3; o.embolo_grande_mm = v2 / d.a2 * 1e3;
      o.carga_g = e[E[0] + i] * 1e3; o.fuerza_carga_N = peso; o.presion_kPa = p * 1e-3; o.fuerza_dedo_N = p * d.a1; o.ventaja = d.a2 / d.a1;
      o.asentada = !flota;                                             // el émbolo grande llegó al fondo: la carga ya no descansa en el agua
      return o;
    }
    o.quieto = quietoYa(m, e, i, d); o.tope = e[m.oT + i];
    if (d.tipo === BALANZA) {
      const dm = e[E[0] + i] - e[E[1] + i] + e[E[2] + i];
      o.angulo_grados = x / GRADO; o.velocidad_grados_s = e[m.oV + i] / GRADO; o.carga_g = e[E[0] + i] * 1e3; o.pesas_g = e[E[1] + i] * 1e3; o.cero_g = e[E[2] + i] * 1e3;
      o.desequilibrio_g = dm * 1e3; o.torque_mN_m = G * d.r * dm * 1e3; o.temblor_g = e[E[3] + i] * 1e3;
      o.en_cero = o.quieto && o.tope === 0 && (x < 0 ? -x : x) <= d.raya;       // el fiel quieto sobre la raya: ya se puede leer
    } else {
      const f = d.k * (x + e[E[3] + i]);
      o.alargamiento_mm = x * 1e3; o.velocidad_mm_s = e[m.oV + i] * 1e3; o.lectura_N = f; o.lectura_g = f / G * 1e3;
      o.fuerza_N = carga(m, e, i, d); o.colgado_g = e[E[0] + i] * 1e3; o.cero_mm = e[E[3] + i] * 1e3;
    }
    return o;
  },

  // nombres planos para el Guíame: se crean una vez
  planos(ctx, plano) {
    const m = ctx.mio;
    for (const i of m.todos) {
      const id = ctx.entidades[i].id, d = m.de[i];
      if (d.tipo === PRENSA) {
        plano(`${id}_chica_mL`, (e) => e[m.oX + i] * 1e6); plano(`${id}_grande_mL`, (e) => (d.agua - e[m.oX + i]) * 1e6);
        plano(`${id}_presion_kPa`, (e) => (d.agua - e[m.oX + i] > 0 ? e[m.oE[0] + i] * G / d.a2 * 1e-3 : 0));
        continue;
      }
      plano(`${id}_quieto`, (e) => quietoYa(m, e, i, d)); plano(`${id}_tope`, (e) => e[m.oT + i]);
      if (d.tipo === BALANZA) {
        plano(`${id}_angulo`, (e) => e[m.oX + i] / GRADO); plano(`${id}_desequilibrio_g`, (e) => (e[m.oE[0] + i] - e[m.oE[1] + i] + e[m.oE[2] + i]) * 1e3);
        plano(`${id}_en_cero`, (e) => quietoYa(m, e, i, d) && e[m.oT + i] === 0 && (e[m.oX + i] < 0 ? -e[m.oX + i] : e[m.oX + i]) <= d.raya);
      } else plano(`${id}_lectura_N`, (e) => d.k * (e[m.oX + i] + e[m.oE[3] + i]));
    }
  },

  invariantes(ctx, e, malos) {
    const m = ctx.mio; let n = 0;
    for (let k = 0; k < m.todos.length; k++) { const i = m.todos[k]; if (!e[ctx.oCuar + i] && !(fin(e[m.oX + i]) && fin(e[m.oV + i]))) { malos[i] = 1; n++; } }
    return n;
  },

  acciones: { balanza: accion(BALANZA), dinamometro: accion(DINAMOMETRO), prensa: accion(PRENSA) },
};

/**
 * Causa de «tope» y «se_aquieta» en la balanza (22 dic 2026): solo datos, con los números de ese paso.
 * cabe_g = tope_grados ÷ sensibilidad_grados_g: el desequilibrio más grande que el fiel marca sin llegar al tope.
 * @param {any} ctx @param {Float64Array} e @param {number} i @param {boolean} esTope
 */
function causaBalanza(ctx, e, i, esTope) {
  const m = ctx.mio, d = m.de[i]; if (!d || d.tipo !== BALANZA) return null;
  const carga_g = e[m.oE[0] + i] * 1e3, pesas_g = e[m.oE[1] + i] * 1e3, cero_g = e[m.oE[2] + i] * 1e3, dm = carga_g - pesas_g + cero_g;
  const cabe_g = d.hi * d.k / (G * d.r) * 1e3, x = e[m.oX + i], tope = e[m.oT + i], enCero = tope === 0 && (x < 0 ? -x : x) <= d.raya;
  const datos = { carga_g, pesas_g, cero_g, desequilibrio_g: dm, cabe_g, angulo_grados: x / GRADO, tope, en_cero: enCero ? 1 : 0 };
  // lo que la mano puede cambiar: las pesas, hasta igualar la carga (más el ajuste del cero)
  const cambia = enCero ? [] : [{ que: "pesas_g", hacia: dm > 0 ? "mas" : "menos", hasta: carga_g + cero_g }];
  const fuera = (dm < 0 ? -dm : dm) > cabe_g;
  if (esTope) return fuera ? { causa: "desequilibrio_mayor_que_el_tope", datos, regla: "abs(desequilibrio_g) > cabe_g", que_lo_cambiaria: cambia }
    : { causa: "la_oscilacion_llego_al_tope", datos, regla: "abs(angulo_grados) llega al tope con abs(desequilibrio_g) <= cabe_g", que_lo_cambiaria: cambia };
  return tope !== 0 ? { causa: "descansa_en_un_tope", datos, regla: "tope != 0", que_lo_cambiaria: cambia }
    : { causa: "el_freno_lo_detuvo", datos, regla: "quieto mecanica.quieto_s seguidos cerca del equilibrio", que_lo_cambiaria: cambia };
}
