// Kit · Ollin · módulo de materia 0.1.0 (PROTOTIPO; docs/ollin-materia.md, parte B). Sin three ni DOM; solo + − × ÷, raíz
// y las funciones propias del núcleo. Nada de partículas: unos pocos números por recipiente.
//   · UNA SOLA CUENTA: la masa es la del libro «masa» del térmico. Este módulo no guarda gramos: lee las casillas del
//     contenido de cada recipiente y, cuando algo se derrama, lo asienta en ese mismo libro (con su energía).
//   · Oleaje: la superficie es un plano que se inclina. Un oscilador amortiguado por eje, empujado por la aceleración
//     del recipiente: θ″ + 2ζω θ′ + ω² θ = −ω² a ÷ g, con ω² = (k₁ g ÷ R) × tanh(k₁ h ÷ R) (primer modo de un cilindro).
//     Avanza con la solución exacta de mecanica.js (transicion). Si la orilla alta rebasa el borde, lo que sobra se derrama.
//   · Remolino: el líquido gira (rad/s); sube hacia el giro del agitador y se frena solo. Hundimiento = ω² R² ÷ 2g.
//   · Arena por tamaño: tres clases; cada una se asienta con su velocidad de caída ÷ altura del líquido, y el remolino
//     la vuelve a levantar si la orilla gira más rápido que «levanta_veces» × esa velocidad.
//   · Pila: lo sólido que no está en suspensión forma un cono con el ángulo de reposo (se calcula al leerlo).
// Lo que NO hace todavía (parte B, segunda etapa): chorro, goteo, salpicadura, espátula y el área del charco.
// Un recipiente es de este módulo si declara radio_interior_mm (además de lo que pide el térmico): también alto_mm y
// derrama_en (el id del recipiente que recibe lo derramado: la mesa).
import { transicion } from "./mecanica.js";
import { potenciaPropia } from "./mates.js";
import termo from "./datos/termico.json" with { type: "json" };
import { capacidad, sensible } from "./termico.js";
import mec from "./datos/mecanica.json" with { type: "json" };

const G = mec.constantes.g_m_s2.valor, T_REF = 273.15, PI = 3.141592653589793, GRADO = PI / 180;
const K1 = 1.8412;                         // primera raíz de la derivada de J₁ (1.8411…): datos/materia.json, fórmula oleaje_frecuencia
const SUST = Object.keys(termo.sustancias), NS = SUST.length, LIQ = 0, SOL = 2, NK = 3;       // NK: clases de arena
const PARTES_G = ["liquido_g", "disuelto_g", "solido_g"];
const fin = (/** @type {number} */ v) => v - v === 0;
const num = (/** @type {any} */ v, /** @type {string} */ que) => { if (typeof v !== "number" || !fin(v)) throw new Error(`Ollin: ${que} debe ser un número (llegó ${v})`); return v; };
const pos = (/** @type {any} */ v, /** @type {string} */ que) => { if (!(num(v, que) > 0)) throw new Error(`Ollin: ${que} debe ser mayor que cero (llegó ${v})`); return v; };
// tangente con serie (ángulos de reposo, menores de 60°): seno y coseno de Taylor, solo sumas y productos
const tan = (/** @type {number} */ x) => { let s = x, c = 1, ts = x, tc = 1; for (let k = 1; k < 12; k++) { tc *= -x * x / ((2 * k - 1) * (2 * k)); c += tc; ts *= -x * x / ((2 * k) * (2 * k + 1)); s += ts; } return s / c; };

// Volumen de líquido (m³) y, de paso, cuánta arena y sal sólida hay (kg) en el contenido c. Deja en m.tmp: [arena, sal sólida]
/** @param {any} m @param {Float64Array} e @param {number} c */
function volumen(m, e, c) {
  let v = 0;
  for (let s = 0; s < NS; s++) { const kg = e[m.casM[s * 3 + LIQ] + c]; if (kg > 0) v += kg / m.rho[s]; }
  return v;
}
// ω² del primer modo con el líquido a la altura h
/** @param {any} ctx @param {number} R @param {number} h */
function omega2(ctx, R, h) {
  ctx.mat[0] = -2 * K1 * h / R; ctx.expEn(ctx.mat, 0);
  return K1 * G / R * (1 - ctx.mat[0]) / (1 + ctx.mat[0]);
}

/** @type {import("./nucleo.js").Modulo} */
export const materia = {
  id: "materia", version: "0.1.0", interfaz: 1, requiere: [],      // necesita al térmico (su libro de masa), pero corre ANTES que él en el paso: el núcleo ordena así a los módulos que no conoce, y «requiere» pide lo contrario
  campos: {
    mat_ola_x: { unidad: "rad", inicial: 0 }, mat_ola_vx: { unidad: "rad/s", inicial: 0 }, mat_ola_z: { unidad: "rad", inicial: 0 }, mat_ola_vz: { unidad: "rad/s", inicial: 0 },
    mat_acel_x: { unidad: "m/s²", inicial: 0 }, mat_acel_z: { unidad: "m/s²", inicial: 0 },                    // lo que pone la mano (Maitl)
    mat_giro: { unidad: "rad/s", inicial: 0 }, mat_agitador: { unidad: "rad/s", inicial: 0 },
    mat_susp0: { unidad: "0–1", inicial: 0 }, mat_susp1: { unidad: "0–1", inicial: 0 }, mat_susp2: { unidad: "0–1", inicial: 0 },
    mat_movido: { unidad: "0/1", inicial: 0 }, mat_racha: { unidad: "pasos", inicial: 0 }, mat_turbio: { unidad: "0/1", inicial: 0 }, mat_derramando: { unidad: "0/1", inicial: 0 },
    mat_derramado_kg: { unidad: "kg", inicial: 0 }, mat_derrame_por: { unidad: "0 oleaje · 1 lleno", inicial: 0 },
    mat_derrame_cresta: { unidad: "m (cuánto subía la orilla al empezar a derramar; para la causa)", inicial: 0 },
  },
  subpasos: 1,
  eventos: {
    oleaje: { umbral: true, entra: "la orilla del líquido sube más de materia.oleaje.calma_mm", sale: "materia.quieto_s seguidos por debajo", evento_salida: "se_calma" },      // sin causa todavía: falta guardar qué lo movió (golpe o empujón)
    derrame: { umbral: true, atencion: true, entra: "la orilla alta rebasa el borde, o hay más líquido del que cabe (dato: gramos que salieron en ese paso)", sale: "un paso sin derramar",
      // causas: solo datos, con los números del paso (docs/ollin-materia.md, parte D). libre_mm y liquido_mL son los de ANTES de derramar
      causa(ctx, e, i, dato) {
        const m = ctx.mio, d = m.de[i]; if (!d) return null;
        const V = volumen(m, e, d.c) + dato * 1e-3 / m.rho[0], libre = d.H - V / d.area, cabe = d.area * d.H, lleno = e[m.o[16] + i] === 1, orilla = e[m.o[17] + i];       // dato: gramos que salieron (como agua, para el volumen)
        return lleno
          ? { causa: "mas_de_lo_que_cabe", datos: { liquido_mL: V * 1e6, cabe_mL: cabe * 1e6, salio_g: dato }, regla: "liquido_mL > cabe_mL", que_lo_cambiaria: [{ que: "liquido_mL", hacia: "menos", hasta: cabe * 1e6 }] }
          : { causa: "oleaje", datos: { orilla_mm: orilla * 1e3, libre_mm: libre * 1e3, liquido_mL: V * 1e6, cabe_mL: cabe * 1e6, salio_g: dato }, regla: "orilla_mm > libre_mm",
            que_lo_cambiaria: [{ que: "liquido_mL", hacia: "menos", hasta: orilla < d.H ? (d.H - orilla) * d.area * 1e6 : 0 }, { que: "orilla_mm", hacia: "menos", hasta: libre * 1e3 }] };
      } },
    turbio: { umbral: true, entra: "más de materia.suspension.turbio_entra de la arena está en suspensión", sale: "queda menos de turbio_sale", evento_salida: "se_aclara",
      causa(ctx, e, i, dato) {
        const m = ctx.mio, d = m.de[i]; if (!d) return null;
        return { causa: "el_remolino_levanta_la_arena", datos: { suspendido: dato, umbral: m.turIn, giro_rad_s: e[m.o[6] + i], orilla_m_s: e[m.o[6] + i] * d.R, levanta_la_fina_m_s: m.levV * m.clases[0].caida, arena_g: e[m.casM[m.iArena * 3 + SOL] + d.c] * 1e3 },
          regla: "orilla_m_s > levanta_la_fina_m_s y suspendido > umbral", que_lo_cambiaria: [{ que: "giro_rad_s", hacia: "menos", hasta: m.levV * m.clases[0].caida / d.R }] };
      },
      causa_salida(ctx, e, i, dato) {
        const m = ctx.mio, d = m.de[i]; if (!d) return null;
        return { causa: "la_arena_se_asento", datos: { suspendido: dato, umbral: m.turOut, giro_rad_s: e[m.o[6] + i], nivel_mm: volumen(m, e, d.c) / d.area * 1e3, caida_de_la_fina_m_s: m.clases[0].caida },
          regla: "suspendido < umbral", que_lo_cambiaria: [{ que: "giro_rad_s", hacia: "mas", hasta: m.levV * m.clases[0].caida / d.R }] };
      } },
  },
  limites: [
    { que: "La superficie es un plano que se inclina (primer modo de un cilindro)", deja_de_valer: "olas de más de un modo, recipientes que no son cilindros, inclinaciones de más de inclinacion_max_grados", hace: "se recorta la inclinación; la forma fina de la ola no se simula" },
    { que: "El freno del oleaje y del remolino son de calibración", deja_de_valer: "se quiere el tiempo real en que se calma", hace: "valores de prueba, «verificar»" },
    { que: "El remolino gira como cuerpo rígido", deja_de_valer: "siempre: en uno real el centro gira más rápido", hace: "el hundimiento es ω² R² ÷ 2g; es una aproximación declarada" },
    { que: "El volumen derramado usa una aproximación de la cuña sobre el borde (error menor de 1 %)", deja_de_valer: "—", hace: "la masa se conserva exacta: lo que sale es lo que se asienta" },
    { que: "Arena en tres clases con velocidad de caída fija", deja_de_valer: "granos de otro tamaño, líquido que no es agua, mucha arena (se estorban)", hace: "valores de prueba, «verificar»" },
    { que: "La pila es un cono con un solo ángulo de reposo", deja_de_valer: "bajo el agua, arena mojada, mezclas", hace: "se usa el ángulo en seco del material que más hay" },
    { que: "Lo derramado se lleva líquido y disuelto, no arena", deja_de_valer: "se voltea el vaso", hace: "la arena se queda; verter sólidos llegará con el chorro" },
  ],

  armar(ctx) {
    const N = ctx.N, ents = ctx.entidades;
    /** @type {Record<string, any>} */
    const m = ctx.mio = { de: /** @type {any[]} */ (new Array(N).fill(null)), todos: /** @type {number[]} */ ([]), P: new Float64Array(4), casM: new Int32Array(NS * 3), casE: 0, Lf: termo.sustancias.agua.calor_fusion.valor, rho: new Float64Array(NS), cl: new Float64Array(NS), cs: new Float64Array(NS), vis: new Float64Array(NK) };
    for (let s = 0; s < NS; s++) {
      const d = /** @type {any} */ (termo.sustancias)[SUST[s]];
      m.rho[s] = d.densidad_kg_m3?.valor ?? NaN; m.cl[s] = d.c_liquido?.valor ?? NaN; m.cs[s] = d.c_solido?.valor ?? NaN;
    }
    m.iArena = SUST.indexOf("arena"); m.iSal = SUST.indexOf("sal");
    const c = (/** @type {string} */ r) => ctx.cal("materia." + r);
    m.zeta = pos(c("oleaje.freno"), "materia.oleaje.freno"); m.calma = pos(c("oleaje.calma_mm"), "materia.oleaje.calma_mm") * 1e-3; m.max = pos(c("oleaje.inclinacion_max_grados"), "materia.oleaje.inclinacion_max_grados") * GRADO;
    m.sube = pos(c("remolino.sube_s"), "materia.remolino.sube_s"); m.frena = pos(c("remolino.frena_s"), "materia.remolino.frena_s"); m.pleno = pos(c("remolino.giro_pleno_rad_s"), "materia.remolino.giro_pleno_rad_s");
    m.levV = pos(c("suspension.levanta_veces"), "materia.suspension.levanta_veces"); m.levS = pos(c("suspension.levanta_s"), "materia.suspension.levanta_s");
    m.turIn = pos(c("suspension.turbio_entra"), "materia.suspension.turbio_entra"); m.turOut = pos(c("suspension.turbio_sale"), "materia.suspension.turbio_sale");
    const clases = c("arena.clases"); if (!Array.isArray(clases) || clases.length !== NK) throw new Error(`Ollin: materia.arena.clases debe traer ${NK} clases`);
    m.clases = clases.map((/** @type {any} */ k, /** @type {number} */ j) => ({ nombre: String(k.nombre), grano_mm: pos(k.grano_mm, `materia.arena.clases[${j}].grano_mm`), fraccion: pos(k.fraccion, `materia.arena.clases[${j}].fraccion`), caida: pos(k.caida_m_s, `materia.arena.clases[${j}].caida_m_s`) }));
    let suma = 0; for (const k of m.clases) suma += k.fraccion; if (suma < 0.999 || suma > 1.001) throw new Error(`Ollin: las fracciones de materia.arena.clases deben sumar 1 (suman ${suma})`);
    m.granel = { arena: { rho: pos(c("granel.arena.densidad_kg_m3"), "materia.granel.arena.densidad_kg_m3"), tan: tan(pos(c("granel.arena.reposo_grados"), "materia.granel.arena.reposo_grados") * GRADO) },
      sal: { rho: pos(c("granel.sal.densidad_kg_m3"), "materia.granel.sal.densidad_kg_m3"), tan: tan(pos(c("granel.sal.reposo_grados"), "materia.granel.sal.reposo_grados") * GRADO) } };
    m.pasosQuieto = Math.round(pos(c("quieto_s"), "materia.quieto_s") / ctx.dtS) || 1;
    try { m.casE = ctx.casilla("energia", 0); } catch { throw new Error("Ollin: «materia» necesita el módulo «termico» en la misma mesa (usa su libro de masa)"); }
    for (let s = 0; s < NS; s++) for (let p = 0; p < 3; p++) m.casM[s * 3 + p] = ctx.casilla(`masa:${SUST[s]}`, p);
    m.cT = ctx.campo("temperatura_K");
    m.cE = ["ola_x", "ola_vx", "ola_z", "ola_vz", "acel_x", "acel_z", "giro", "agitador", "susp0", "susp1", "susp2", "movido", "racha", "turbio", "derramando", "derramado_kg", "derrame_por", "derrame_cresta"].map((k) => ctx.campo("mat_" + k));
    m.evs = {}; for (const k of ["oleaje", "se_calma", "derrame", "turbio", "se_aclara"]) m.evs[k] = ctx.evento(k);
    const contenido = (/** @type {string} */ id) => { try { return ctx.indice(`${id}:contenido`); } catch { throw new Error(`Ollin: «${id}» no es un recipiente (le falta capacidad_mL)`); } };
    for (let i = 0; i < N; i++) {
      const x = ents[i], p = x.props;
      if (x.deposito || x.clase !== "objeto" || p.radio_interior_mm === undefined) continue;
      const dato = (/** @type {string} */ k) => { if (p[k] === undefined) throw new Error(`Ollin: falta un dato: ${x.id}.${k}`); return pos(p[k], `${x.id}.${k}`); };
      const R = dato("radio_interior_mm") * 1e-3, H = dato("alto_mm") * 1e-3;
      if (typeof p.derrama_en !== "string") throw new Error(`Ollin: falta un dato: ${x.id}.derrama_en (a dónde cae lo que se derrama)`);
      const c0 = contenido(x.id), c1 = contenido(p.derrama_en);
      const cu = new Int32Array(NS * 2);
      for (let s = 0; s < NS; s++) for (let q = 0; q < 2; q++) cu[s * 2 + q] = ctx.cuenta(`masa:${SUST[s]}`, c0, q, c1, q, "derrame");
      m.de[i] = { R, H, area: PI * R * R, c: c0, cu, cuE: ctx.cuenta("energia", c0, 0, c1, 0, "derrame"), a: ctx.indice(p.derrama_en) };
      m.todos.push(i);
    }
    // «pasar» (la cuenta única de kit/mezcla.js): entre dos contenidos cualesquiera, por sustancia y parte, con su energía
    m.conts = []; for (let i = 0; i < N; i++) if (ents[i].id.endsWith(":contenido")) m.conts.push(i);
    m.cuPas = new Map();
    for (const a of m.conts) for (const b of m.conts) {
      if (a === b) continue;
      const cu = new Int32Array(NS * 3 + 1);
      for (let s = 0; s < NS; s++) for (let p = 0; p < 3; p++) cu[s * 3 + p] = ctx.cuenta(`masa:${SUST[s]}`, a, p, b, p, "pasar");
      cu[NS * 3] = ctx.cuenta("energia", a, 0, b, 0, "pasar");
      m.cuPas.set(a * N + b, cu);
    }
  },
  iniciar(ctx) { const m = ctx.mio; m.o = m.cE.map((/** @type {number} */ c) => ctx.oCam + c * ctx.N); m.oT = ctx.oCam + m.cT * ctx.N; },

  paso(ctx, e, dt) {
    const m = ctx.mio, P = m.P, o = m.o, [oX, oVX, oZ, oVZ, oAX, oAZ, oG, oAg, oS0, , , oMov, oRac, oTur, oDer, oDerKg, oPor, oCre] = o;
    for (let n = 0; n < m.todos.length; n++) {
      const i = m.todos[n], d = m.de[i], c = d.c; if (e[ctx.oCuar + i] || e[ctx.oCuar + c]) continue;
      let V = volumen(m, e, c);
      if (!(V > 1e-9)) { e[oX + i] = e[oVX + i] = e[oZ + i] = e[oVZ + i] = e[oG + i] = 0; for (let k = 0; k < NK; k++) e[oS0 + k * ctx.N + i] = 0; continue; }
      let h = V / d.area;
      // 1 · oleaje
      const w2 = omega2(ctx, d.R, h < d.H ? h : d.H);
      transicion(w2, 2 * m.zeta * Math.sqrt(w2), dt, P);
      for (let eje = 0; eje < 2; eje++) {
        const ox = eje ? oZ : oX, ov = eje ? oVZ : oVX, xeq = -e[(eje ? oAZ : oAX) + i] / G, y = e[ox + i] - xeq, v = e[ov + i];
        let x = xeq + P[0] * y + P[1] * v, w = P[2] * y + P[3] * v;
        if (x > m.max) { x = m.max; w = 0; } else if (x < -m.max) { x = -m.max; w = 0; }
        e[ox + i] = x; e[ov + i] = w;
      }
      // 2 · derrame: la orilla alta (R × inclinación) contra lo que falta para el borde; o más líquido del que cabe
      const tx = e[oX + i], tz = e[oZ + i], inc = Math.sqrt(tx * tx + tz * tz), A = d.R * inc, libre = d.H - h; let sale = 0, por = 0;
      if (libre < 0) { sale = -libre * d.area; por = 1; h = d.H; }
      if (A > 0 && A > (libre > 0 ? libre : 0)) {
        const k = libre > 0 ? libre / A : 0, u = 1 - k;
        sale += d.R * d.R * A * u * u * Math.sqrt(u) * (0.6667 + 0.0876 * k);       // cuña sobre el borde (aprox. < 1 %)
        if (!e[oDer + i]) e[oCre + i] = A;
        const r = (libre > 0 ? libre : 0) / A; e[oX + i] = tx * r; e[oZ + i] = tz * r;   // la cresta que salió ya no está
      }
      if (sale > 0) {
        const f = sale >= V ? 1 : sale / V, dT = e[m.oT + c] - T_REF; let q = 0, kg = 0;
        for (let s = 0; s < NS; s++) for (let p = 0; p < 2; p++) { const hay = e[m.casM[s * 3 + p] + c] * f; if (hay > 0) { ctx.mover(d.cu[s * 2 + p], hay); kg += ctx.movido[0]; q += ctx.movido[0] * (p === LIQ ? m.cl[s] : m.cs[s]) * dT; } }
        ctx.mover(d.cuE, q);
        e[oDerKg + i] += kg; e[oPor + i] = por;
        if (!e[oDer + i]) { e[oDer + i] = 1; ctx.emitir(m.evs.derrame, i, kg * 1e3); }
        V -= sale; if (V < 0) V = 0; h = V / d.area;
      } else e[oDer + i] = 0;
      // 3 · quieto o no (con histéresis, como el fiel de la balanza)
      const vx = e[oVX + i], vz = e[oVZ + i], vel = d.R * Math.sqrt(vx * vx + vz * vz), amp = d.R * Math.sqrt(e[oX + i] * e[oX + i] + e[oZ + i] * e[oZ + i]);
      const mov = e[oMov + i], tol = m.calma * (mov ? 1 : 2);
      if (amp <= tol && vel <= tol * Math.sqrt(w2)) { const r = e[oRac + i] + 1; e[oRac + i] = r; if (mov && r >= m.pasosQuieto) { e[oMov + i] = 0; ctx.emitir(m.evs.se_calma, i, 0); } }
      else { e[oRac + i] = 0; if (!mov) { e[oMov + i] = 1; ctx.emitir(m.evs.oleaje, i, amp * 1e3); } }
      // 4 · remolino: sube hacia el agitador, se frena solo (pasos implícitos: nunca se pasan)
      const ag = e[oAg + i], g0 = e[oG + i], g1 = ag > g0 ? (g0 + ag * dt / m.sube) / (1 + dt / m.sube) : (g0 + ag * dt / m.frena) / (1 + dt / m.frena);
      e[oG + i] = g1 < 1e-6 ? 0 : g1;
      // 5 · arena por tamaño: se asienta con su velocidad de caída; el remolino la levanta
      const arena = e[m.casM[m.iArena * 3 + SOL] + c], orilla = e[oG + i] * d.R; let susp = 0;
      for (let k = 0; k < NK; k++) {
        const oS = oS0 + k * ctx.N + i, cl = m.clases[k]; let s = e[oS];
        if (!(arena > 0) || !(h > 0)) s = 0;
        else if (orilla > m.levV * cl.caida) s = (s + dt / m.levS) / (1 + dt / m.levS);
        else { s = s / (1 + cl.caida * dt / h); if (s < 1e-6) s = 0; }
        e[oS] = s; susp += s * cl.fraccion;
      }
      const tur = e[oTur + i];
      if (!tur && susp > m.turIn) { e[oTur + i] = 1; ctx.emitir(m.evs.turbio, i, susp); } else if (tur && susp < m.turOut) { e[oTur + i] = 0; ctx.emitir(m.evs.se_aclara, i, susp); }
    }
  },

  vista(ctx, e, i, o) {
    const m = ctx.mio, d = m.de[i]; if (!d) return o;
    const c = d.c, q = m.o, V = volumen(m, e, c), h = V / d.area, giro = e[q[6] + i], N = ctx.N;
    const arena = e[m.casM[m.iArena * 3 + SOL] + c], sal = e[m.casM[m.iSal * 3 + SOL] + c];
    let susp = 0; const cls = o.suspendido_por_clase || (o.suspendido_por_clase = [0, 0, 0]);
    for (let k = 0; k < NK; k++) { cls[k] = e[q[8] + k * N + i]; susp += cls[k] * m.clases[k].fraccion; }
    o.liquido_mL = V * 1e6; o.nivel_mm = h * 1e3; o.margen_mm = (d.H - h) * 1e3;
    o.superficie_grados_x = e[q[0] + i] / GRADO; o.superficie_grados_z = e[q[2] + i] / GRADO;
    o.ola_mm = d.R * Math.sqrt(e[q[0] + i] * e[q[0] + i] + e[q[2] + i] * e[q[2] + i]) * 1e3; o.en_calma = e[q[11] + i] === 0;
    o.giro_rad_s = giro; o.hundimiento_mm = giro * giro * d.R * d.R / (2 * G) * 1e3; o.agita = giro >= m.pleno ? 1 : giro / m.pleno;
    o.arena_suspendida_g = arena * susp * 1e3; o.arena_asentada_g = arena * (1 - susp) * 1e3; o.suspendido = susp; o.turbio = e[q[13] + i] === 1;
    o.turbidez_g_L = V > 0 ? arena * susp / V : 0;
    // la pila: sal sin disolver + arena asentada, como cono con el ángulo de reposo del que más hay; si no cabe, capa pareja con copete
    const mA = arena * (1 - susp), gr = mA >= sal ? m.granel.arena : m.granel.sal, vol = mA / m.granel.arena.rho + sal / m.granel.sal.rho;
    const pila = o.pila || (o.pila = { g: 0, radio_mm: 0, alto_mm: 0 });
    pila.g = (mA + sal) * 1e3;
    if (!(vol > 0)) { pila.radio_mm = 0; pila.alto_mm = 0; }
    else {
      const r = potenciaPropia(3 * vol / (PI * gr.tan), 1 / 3);
      if (r <= d.R) { pila.radio_mm = r * 1e3; pila.alto_mm = r * gr.tan * 1e3; }
      else { const cono = PI * d.R * d.R * d.R * gr.tan / 3; pila.radio_mm = d.R * 1e3; pila.alto_mm = ((vol - cono) / d.area + d.R * gr.tan) * 1e3; }
    }
    o.derramado_g = e[q[15] + i] * 1e3; o.derramando = e[q[14] + i] === 1;
    return o;
  },

  planos(ctx, plano) {
    const m = ctx.mio;
    for (const i of m.todos) {
      const id = ctx.entidades[i].id, d = m.de[i];
      plano(`${id}_en_calma`, (e) => e[m.o[11] + i] === 0); plano(`${id}_turbio`, (e) => e[m.o[13] + i] === 1);
      plano(`${id}_giro_rad_s`, (e) => e[m.o[6] + i]); plano(`${id}_derramado_g`, (e) => e[m.o[15] + i] * 1e3);
      plano(`${id}_liquido_mL`, (e) => volumen(m, e, d.c) * 1e6);
    }
  },

  invariantes(ctx, e, malos) {
    const m = ctx.mio; let n = 0;
    for (let k = 0; k < m.todos.length; k++) { const i = m.todos[k]; if (e[ctx.oCuar + i]) continue; let ok = true; for (let j = 0; j < m.o.length; j++) if (!fin(e[m.o[j] + i])) ok = false; if (!ok) { malos[i] = 1; n++; } }
    return n;
  },

  acciones: {
    /** M.sacudir("vaso", { acel_x_m_s2, acel_z_m_s2, golpe_x_m_s, golpe_z_m_s }) — cómo mueve la mano el recipiente. La aceleración se queda hasta que se cambie; el golpe (un cambio brusco de velocidad) cuenta una vez */
    sacudir: {
      preparar(ctx, id, q = {}) {
        const i = ctx.indice(id); if (!ctx.mio.de[i]) throw new Error(`Ollin: «${id}» no es un recipiente de materia (le falta radio_interior_mm)`);
        const v = [i, 0, 0, 0, 0, 0], K = ["acel_x_m_s2", "acel_z_m_s2", "golpe_x_m_s", "golpe_z_m_s"];
        for (const k of Object.keys(q)) { const j = K.indexOf(k); if (j < 0) throw new Error(`Ollin: sacudir no entiende «${k}»`); v[1] |= 1 << j; v[2 + j] = num(q[k], k); }
        return v;
      },
      aplicar(ctx, e, v) {
        const m = ctx.mio, i = v[0], d = m.de[i];
        if (v[1] & 1) e[m.o[4] + i] = v[2];
        if (v[1] & 2) e[m.o[5] + i] = v[3];
        if (v[1] & 12) {
          const V = volumen(m, e, d.c); if (!(V > 1e-9)) return;
          const h = V / d.area, w2 = omega2(ctx, d.R, h < d.H ? h : d.H);
          e[m.o[1] + i] -= w2 * v[4] / G; e[m.o[3] + i] -= w2 * v[5] / G;
        }
      },
    },
    /** M.revolver("vaso", { giro_rad_s }) — qué tan rápido da vueltas el agitador dentro del líquido (0 = quieto o fuera) */
    revolver: {
      preparar(ctx, id, q = {}) {
        const i = ctx.indice(id); if (!ctx.mio.de[i]) throw new Error(`Ollin: «${id}» no es un recipiente de materia (le falta radio_interior_mm)`);
        const g = num(q.giro_rad_s, "giro_rad_s"); if (g < 0) throw new Error(`Ollin: giro_rad_s no puede ser negativo (llegó ${g})`);
        return [i, g];
      },
      aplicar(ctx, e, v) { e[ctx.mio.o[7] + v[0]] = v[1]; },
    },
    /** M.pasar("vaso", "papel", { liquido_g: { agua }, disuelto_g: { sal }, solido_g: { arena, sal } }) — cantidades exactas de un contenido a otro (verter, filtrar, perder); la energía viaja con la masa. Nunca saca más de lo que hay. La usa kit/mezcla.js */
    pasar: {
      preparar(ctx, deId, aId, q = {}) {
        const m = ctx.mio, cont = (/** @type {string} */ id) => { try { return ctx.indice(`${id}:contenido`); } catch { throw new Error(`Ollin: «${id}» no es un recipiente (le falta capacidad_mL)`); } };
        const a = cont(deId), b = cont(aId); if (a === b) throw new Error(`Ollin: pasar necesita dos recipientes distintos («${deId}» → «${aId}»)`);
        const v = new Array(2 + NS * 3).fill(0); v[0] = a; v[1] = b;
        for (const k of Object.keys(q)) {
          const p = PARTES_G.indexOf(k); if (p < 0) throw new Error(`Ollin: pasar no entiende «${k}»`);
          for (const [sust, g] of Object.entries(q[k] || {})) {
            const s = SUST.indexOf(sust); if (s < 0) throw new Error(`Ollin: «${sust}» no está en la tabla de sustancias: esta mezcla no se simula`);
            if (sust === "agua" && p === SOL) throw new Error("Ollin: el hielo no se pasa de un recipiente a otro: se funde donde está (o sale con derramar)");
            if (num(g, `${k}.${sust}`) < 0) throw new Error(`Ollin: ${k}.${sust} no puede ser negativo (llegó ${g})`);
            if (g > 0 && !fin(p === LIQ ? m.cl[s] : m.cs[s])) throw new Error(`Ollin: falta un dato: ${sust}.${p === LIQ ? "c_liquido" : "c_solido"} (no se puede pasar como ${k})`);
            v[2 + s * 3 + p] += g * 1e-3;
          }
        }
        return v;
      },
      aplicar(ctx, e, v) {
        // la temperatura sale de la energía que el contenido tiene AHORA (como en verter): con varias órdenes en un paso, el campo de
        // temperatura va atrasado y dejaba energía sin masa (el mono de la prueba lo encontró)
        const m = ctx.mio, a = v[0], cu = m.cuPas.get(a * ctx.N + v[1]), cap = capacidad(m, e, a); let q = 0;
        const dT = cap > 0 ? sensible(m, e, a) / cap : 0;
        for (let k = 0; k < NS * 3; k++) { const kg = v[2 + k]; if (kg > 0) { ctx.mover(cu[k], kg); q += ctx.movido[0] * (k % 3 === LIQ ? m.cl[(k / 3) | 0] : m.cs[(k / 3) | 0]) * dT; } }
        ctx.mover(cu[NS * 3], q);
      },
    },
    /** M.levantar("vaso", { fraccion }) — un meneo deja al menos esa fracción de la arena en suspensión (kit/mezcla.js: agitar) */
    levantar: {
      preparar(ctx, id, q = {}) {
        const i = ctx.indice(id); if (!ctx.mio.de[i]) throw new Error(`Ollin: «${id}» no es un recipiente de materia (le falta radio_interior_mm)`);
        const f = num(q.fraccion, "fraccion"); if (f < 0 || f > 1) throw new Error(`Ollin: fraccion debe estar entre 0 y 1 (llegó ${f})`);
        return [i, f];
      },
      aplicar(ctx, e, v) { const m = ctx.mio; for (let k = 0; k < NK; k++) { const o = m.o[8] + k * ctx.N + v[0]; if (e[o] < v[1]) e[o] = v[1]; } },
    },
  },
};
