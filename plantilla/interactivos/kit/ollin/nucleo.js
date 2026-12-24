// Kit · Ollin · núcleo del motor de física (docs/motor.md, versión 3). Sin three, sin DOM, sin relojes: corre en node.
// El núcleo NO sabe física (regla N1): no importa módulos ni nombra magnitudes. Da siete servicios, iguales para todos:
//   tiempo     paso fijo contado con enteros (t = paso × Δt), acumulador, aceleración con freno dentro del paso, pausa;
//   estado     entidades y casillas en un Float64Array por búfer; se recorre por índice, nunca por llaves;
//   semilla    el único azar, guardado en el estado;
//   eventos    cola con el número de paso; los lee quien se apunta con M.cuando;
//   libros     toda cantidad conservada se mueve con un asiento (cuenta = de, a, motivo); sumas compensadas (Neumaier);
//   transacción  cada paso se calcula sobre una copia (doble búfer) y se confirma solo si pasa los invariantes. Si no,
//              se descarta el paso ENTERO, el culpable sale por «cuarentena» con asiento explícito y el paso se repite;
//   guardar    codificador propio (los 8 bytes de cada número) + bitácora de acciones con su número de paso.
// Regla de costo (§11.3): dentro del paso no se reserva memoria y ningún decimal cruza una llamada (cola de asientos
// y funciones matemáticas que leen y escriben en arreglos).
//
//   const M = crearMundo({ modulos: [termico], calibracion, semilla: 1 });      // API 1.0 de piezas: docs/motor.md §4
//   M.objeto(id, props) · M.<acción del módulo>(…) · M.cuadro(ms) · M.adelantar(s) · M.ver(id) · M.estado() · M.cuando(ev, id, fn)
// Límite de la versión 1.0: los objetos se declaran antes del primer paso (la mesa «se arma» una vez). Contactos,
// contenidos, flamas y posiciones sí cambian después.
import { expEn, lnEn, potenciaEn, huellaBytes, hex8 } from "./mates.js";

export const API = "1.0", NUCLEO = "1.0.0", INTERFAZ = 1, DT_MS = 50;
const ORDEN = ["mecanica", "fluidos", "electricidad", "quimica", "termico", "optica"];       // §0.3; los demás van antes, en el orden dado
const DEPOSITOS = ["ambiente", "estante", "cuarentena"];
const EVCAP = 8192;

/**
 * Interfaz núcleo–módulo, versión 1 (docs/motor.md §0.2).
 * @typedef {object} Modulo
 * @property {string} id
 * @property {string} version
 * @property {number} interfaz
 * @property {string[]} [requiere]
 * @property {Record<string, { unidad: string, partes?: string[], noNegativa?: boolean, porSustancia?: string[] }>} [libros]
 * @property {Record<string, { unidad: string, inicial?: number, min?: number, max?: number, lectura?: string }>} [campos]
 * @property {Record<string, object>} [derivadas]
 * @property {number} [subpasos]
 * @property {Record<string, any>} [datos]
 * @property {Record<string, { definir?: (def: any, ...args: any[]) => void, preparar: (ctx: any, ...args: any[]) => number[], aplicar: (ctx: any, e: Float64Array, v: number[]) => void }>} [acciones]
 * @property {Record<string, { umbral?: boolean, atencion?: boolean, entra?: string, sale?: string, evento_salida?: string, causa?: (ctx: any, e: Float64Array, i: number, dato: number) => any, causa_salida?: (ctx: any, e: Float64Array, i: number, dato: number) => any }>} [eventos]
 * @property {(def: any) => void} [entidades]
 * @property {(ctx: any) => void} armar
 * @property {(ctx: any, e: Float64Array) => void} [iniciar]
 * @property {(ctx: any, e: Float64Array) => void} [derivar]
 * @property {(ctx: any, e: Float64Array, dt: number) => void} paso
 * @property {(ctx: any, e: Float64Array, i: number, o: any) => any} [vista]
 * @property {(ctx: any, plano: (nombre: string, leer: (e: Float64Array) => any) => void) => void} [planos]
 * @property {(ctx: any, e: Float64Array, malos: Uint8Array) => number} [invariantes]
 * @property {(ctx: any, e: Float64Array, malos: Uint8Array, out: Int32Array) => number} [culpables]
 * @property {Record<string, (ctx: any, e: Float64Array, ...args: any[]) => any>} [consultas]
 * @property {{ que: string, deja_de_valer: string, hace: string }[]} [limites]
 */

/**
 * @param {{ modulos: Modulo[], calibracion: any, semilla?: number, depurar?: boolean, auditarCada?: number, reloj?: (() => number) | null, transaccion?: boolean, compensar?: boolean, dtMs?: number }} op
 */
export function crearMundo(op) {
  const { calibracion, semilla = 1, depurar = false, auditarCada = 20, reloj = null, transaccion = true, compensar = true } = op;
  if (!calibracion || typeof calibracion !== "object") throw new Error("Ollin: falta la calibración (no hay valores por omisión, docs/motor.md §1.3)");
  const lugarOrden = (/** @type {Modulo} */ m) => ORDEN.indexOf(m.id);
  /** @type {Modulo[]} */
  const modulos = [...op.modulos].sort((a, b) => lugarOrden(a) - lugarOrden(b));
  const NM = modulos.length;
  for (let m = 0; m < NM; m++) {
    const mod = modulos[m];
    if (mod.interfaz !== INTERFAZ) throw new Error(`Ollin: el módulo «${mod.id}» usa la interfaz ${mod.interfaz} y este núcleo la ${INTERFAZ}`);
    for (const r of mod.requiere || []) { const k = modulos.findIndex((q) => q.id === r); if (k < 0 || k > m) throw new Error(`Ollin: «${mod.id}» requiere el módulo «${r}» antes que él`); }
  }
  const dtMs = op.dtMs || DT_MS, dtS = dtMs / 1000;       // otro que no sea 50: la prueba de convergencia (§5.8), y mundos solo de mecánica o fluidos, que avanzan con su solución exacta

  // ---------------------------------------------------------------- definición (antes de armar)
  /** @type {{ id: string, deposito: boolean, clase: string, props: any, de: number }[]} */
  const ents = [];
  /** @type {Map<string, number>} */
  const iDe = new Map();
  /** @type {[number, string, any[]][]} */
  const pendientes = [];
  let armado = false;
  /** @param {string} id @param {{ deposito?: boolean, clase?: string, props?: any, de?: number }} [o] */
  function entidad(id, o = {}) {
    if (armado) throw new Error(`Ollin: la mesa ya está armada; «${id}» se declara antes del primer paso`);
    if (typeof id !== "string" || !id) throw new Error("Ollin: una entidad necesita un id de texto");
    if (iDe.has(id)) throw new Error(`Ollin: ya hay una entidad «${id}»`);
    iDe.set(id, ents.length); ents.push({ id, deposito: !!o.deposito, clase: o.clase || "objeto", props: o.props || {}, de: o.de ?? -1 });
    return ents.length - 1;
  }
  /** @param {string} id @returns {number} */
  const indice = (id) => { const i = iDe.get(id); if (i === undefined) throw new Error(`Ollin: no hay ninguna entidad «${id}»`); return i; };

  // ---------------------------------------------------------------- lo que se arma una vez
  let N = 0, NL = 0, NC = 0, TAM = 0, nCuerpos = 0;
  let E = new Float64Array(0), W = E, S = E;
  /** @type {{ id: string, unidad: string, noNegativa: boolean, partes: string[], base: number, mod: number }[]} */
  const libros = [];
  /** @type {number[]} */ const cDe = [];
  /** @type {number[]} */ const cA = [];
  /** @type {number[]} */ const cLibro = [];
  /** @type {number[]} */ const cMotivo = [];
  /** @type {number[]} */ const cRec = [];
  /** @type {string[]} */
  const motivos = ["cuarentena"];
  /** @type {{ nombre: string, mod: number, o: number, min: number, max: number, inicial: number, unidad: string }[]} */
  const campos = [];
  let nExtras = 0, NCAS = 0;
  let uDe = new Int32Array(0), uA = uDe, uRec = new Uint8Array(0), cuCuar = uDe, esDeposito = uRec;
  let oComp = 0, oAcu = 0, oCuar = 0, oCam = 0, oExt = 0, oAzar = 0, iCuarentena = 0;
  const evE = new Int32Array(EVCAP * 3), evD = new Float64Array(EVCAP); let nEv = 0, nEvW = 0, evVistos = 0, evPerdidos = 0;
  /** @type {{ nombre: string, mod: number, atencion: boolean, causa?: Function | null }[]} */
  const eventos = [{ nombre: "ollin_falla", mod: -1, atencion: true }];
  let pasoN = 0, iBit = 0, iBitW = 0, frenoW = false, fallas = 0, descartes = 0;
  const apagados = new Uint8Array(NM);
  /** @type {{ paso: number, mod: number, acc: string, v: number[] }[]} */
  const bitacora = [];
  /** @type {{ mod: number, acc: string, v: number[] }[]} */
  const iniciales = [];
  let malos = new Uint8Array(0), culp = new Int32Array(0), tot0 = new Float64Array(0), esc0 = tot0;
  /** @type {any[]} */
  const ctxs = [];
  /** @type {{ paso: number, modulo: string, invariante: string, entidad: string | null }[]} */
  const reportes = [];
  let ultimoInvariante = "";

  const movido = new Float64Array(1), res = new Float64Array(2), mat = new Float64Array(4);
  const colaCu = new Int32Array(16384), colaQ = new Float64Array(16384), nCola = new Int32Array(1);
  /** @param {Float64Array} e @param {number} cu @param {number} q */
  function asiento(e, cu, q) {
    const i = uDe[cu], j = uA[cu];
    if (uRec[cu] && q > e[i]) q = e[i] > 0 ? e[i] : 0;      // nunca deja en negativo una casilla que no puede serlo
    let s = e[i], x = -q, t = s + x;
    if (compensar) e[i + oComp] += (s < 0 ? -s : s) >= (q < 0 ? -q : q) ? (s - t) + x : (x - t) + s;
    e[i] = t;
    s = e[j]; t = s + q;
    if (compensar) e[j + oComp] += (s < 0 ? -s : s) >= (q < 0 ? -q : q) ? (s - t) + q : (q - t) + s;
    e[j] = t;
    const k = oAcu + cu; s = e[k]; t = s + q;
    if (compensar) e[k + NC] += (s < 0 ? -s : s) >= (q < 0 ? -q : q) ? (s - t) + q : (q - t) + s;
    e[k] = t;
    movido[0] = q;
  }
  /** Un asiento suelto; lo que de verdad se movió queda en movido[0]. @param {number} cu @param {number} q */
  function mover(cu, q) { asiento(W, cu, q); }
  function asentar() { const m = nCola[0]; for (let c = 0; c < m; c++) asiento(W, colaCu[c], colaQ[c]); nCola[0] = 0; }
  /** @param {number} tipo @param {number} ent @param {number} [dato] */
  function emitir(tipo, ent, dato) {
    if (nEvW < EVCAP) { const k = nEvW * 3; evE[k] = pasoN; evE[k + 1] = tipo; evE[k + 2] = ent; evD[nEvW] = dato === undefined ? 0 : dato; nEvW++; } else evPerdidos++;
    if (eventos[tipo].atencion) frenoW = true;
  }
  // el azar de la semilla (mulberry32): su estado es una casilla del mundo. Deja el número (0 a 1) en mat[0]
  function azar() {
    const a = (W[oAzar] + 0x6D2B79F5) >>> 0; W[oAzar] = a;
    let t = Math.imul(a ^ (a >>> 15), a | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    mat[0] = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  function armar() {
    if (armado) return;
    for (const d of DEPOSITOS) entidad(d, { deposito: true, clase: "deposito" });
    const def = { entidad, indice, entidades: ents, calibracion, tiene: (/** @type {string} */ id) => iDe.has(id) };
    for (const mod of modulos) mod.entidades?.(def);
    armado = true;
    N = ents.length; esDeposito = new Uint8Array(N);
    for (let i = 0; i < N; i++) { esDeposito[i] = ents[i].deposito ? 1 : 0; if (!esDeposito[i]) nCuerpos++; }
    iCuarentena = indice("cuarentena");
    // libros: cada uno con sus partes (una casilla por parte y entidad)
    for (let m = 0; m < NM; m++) for (const [id, l] of Object.entries(modulos[m].libros || {})) {
      for (const nombre of l.porSustancia || [id]) {
        const lid = l.porSustancia ? `${id}:${nombre}` : id;
        if (libros.some((q) => q.id === lid)) continue;                       // un libro común lo declara el primero que lo nombra
        const partes = l.partes || [""];
        libros.push({ id: lid, unidad: l.unidad, noNegativa: !!l.noNegativa, partes, base: NCAS, mod: m }); NCAS += partes.length * N;
      }
    }
    NL = libros.length;
    for (let m = 0; m < NM; m++) {
      const mod = modulos[m];
      for (const [nombre, c] of Object.entries(mod.campos || {})) {
        if (campos.some((q) => q.nombre === nombre)) throw new Error(`Ollin: el campo «${nombre}» ya tiene dueño (regla N2)`);
        campos.push({ nombre, mod: m, o: campos.length, min: c.min ?? -Infinity, max: c.max ?? Infinity, inicial: c.inicial ?? 0, unidad: c.unidad });
      }
      for (const [nombre, ev] of Object.entries(mod.eventos || {})) {
        eventos.push({ nombre, mod: m, atencion: !!ev.atencion, causa: ev.causa || null });
        if (ev.evento_salida) eventos.push({ nombre: ev.evento_salida, mod: m, atencion: false, causa: ev.causa_salida || null });
      }
    }
    const libroDe = (/** @type {string} */ id) => { const l = libros.findIndex((q) => q.id === id); if (l < 0) throw new Error(`Ollin: no hay libro «${id}»`); return l; };
    const parteDe = (/** @type {number} */ l, /** @type {string | number} */ p) => { if (typeof p === "number") return p; const k = libros[l].partes.indexOf(p || ""); if (k < 0) throw new Error(`Ollin: el libro «${libros[l].id}» no tiene la parte «${p}»`); return k; };
    const motivoDe = (/** @type {string} */ t) => { let k = motivos.indexOf(t); if (k < 0) { k = motivos.length; motivos.push(t); } return k; };
    /**
     * Una cuenta por (libro, de, parte → a, parte, motivo); se registran al armar, nunca dentro del paso.
     * @param {string | number} libro @param {number} de @param {string | number} parteA @param {number} a @param {string | number} parteB @param {string} motivo
     */
    function cuenta(libro, de, parteA, a, parteB, motivo) {
      const l = typeof libro === "number" ? libro : libroDe(libro), L = libros[l];
      cDe.push(L.base + parteDe(l, parteA) * N + de); cA.push(L.base + parteDe(l, parteB) * N + a); cLibro.push(l); cMotivo.push(motivoDe(motivo));
      cRec.push(L.noNegativa && !esDeposito[de] ? 1 : 0);
      return cDe.length - 1;
    }
    const evDe = (/** @type {string} */ nombre) => { const k = eventos.findIndex((q) => q.nombre === nombre); if (k < 0) throw new Error(`Ollin: no hay evento «${nombre}»`); return k; };
    for (let m = 0; m < NM; m++) {
      const mod = modulos[m];
      /** @type {Record<string, any>} */
      const tabla = mod.datos || {};
      const valorDe = (/** @type {any} */ v) => (v && typeof v === "object" && "valor" in v ? v.valor : v);
      const ctx = {
        N, dtS, dtMs, esDeposito, entidades: ents, indice, calibracion, mio: /** @type {any} */ (null), modulo: mod.id,
        libro: libroDe, cuenta, evento: evDe,
        casilla: (/** @type {string} */ libro, /** @type {string | number} */ parte) => { const l = libroDe(libro); return libros[l].base + parteDe(l, parte) * N; },       // base: + índice de la entidad
        campo: (/** @type {string} */ nombre) => { const c = campos.find((q) => q.nombre === nombre); if (!c) throw new Error(`Ollin: no hay campo «${nombre}»`); return c.o; },   // desplazamiento: ctx.oCam + o × N + entidad
        extras: (/** @type {number} */ n) => { const o = nExtras; nExtras += n; return o; },                                                                                   // valores sueltos del módulo, dentro de la transacción: ctx.oExt + o
        // un dato de la tabla del módulo: sin él la mesa no se arma (§11.2, punto 7). Un «verificar» sin valor cuenta como faltante
        dato(/** @type {string} */ grupo, /** @type {string} */ id, /** @type {string} */ prop) { const x = valorDe(tabla[grupo]?.[id]?.[prop]); if (x === undefined || x === null) throw new Error(`Ollin: falta un dato: ${id}.${prop} (tabla de «${mod.id}», grupo ${grupo})`); return x; },
        datoSi(/** @type {string} */ grupo, /** @type {string} */ id, /** @type {string} */ prop) { const x = valorDe(tabla[grupo]?.[id]?.[prop]); return x === undefined ? null : x; },
        cal(/** @type {string} */ ruta) { let v = calibracion; for (const k of ruta.split(".")) v = v?.[k]; const x = valorDe(v); if (x === undefined || x === null) throw new Error(`Ollin: falta en la calibración: ${ruta}`); return x; },
        mover, movido, colaCu, colaQ, nCola, asentar, emitir, azar, mat, expEn, lnEn, potenciaEn,
        oCas: 0, oCam: 0, oExt: 0, oCuar: 0, get paso() { return pasoN; },
      };
      ctxs.push(ctx); mod.armar(ctx);
    }
    cuCuar = new Int32Array(NCAS).fill(-1);
    for (let l = 0; l < NL; l++) for (let p = 0; p < libros[l].partes.length; p++) for (let i = 0; i < N; i++) if (!esDeposito[i]) cuCuar[libros[l].base + p * N + i] = cuenta(l, i, p, iCuarentena, 0, "cuarentena");
    NC = cDe.length; uDe = Int32Array.from(cDe); uA = Int32Array.from(cA); uRec = Uint8Array.from(cRec);
    oComp = NCAS; oAcu = 2 * NCAS; oCuar = oAcu + 2 * NC; oCam = oCuar + N; oExt = oCam + campos.length * N; oAzar = oExt + nExtras; TAM = oAzar + 1;
    E = new Float64Array(TAM); W = transaccion ? new Float64Array(TAM) : E; S = depurar ? new Float64Array(TAM) : E;
    malos = new Uint8Array(N); culp = new Int32Array(N); tot0 = new Float64Array(NL); esc0 = new Float64Array(NL);
    for (const c of campos) for (let i = 0; i < N; i++) E[oCam + c.o * N + i] = c.inicial;
    E[oAzar] = semilla >>> 0;
    for (let m = 0; m < NM; m++) { const ctx = ctxs[m]; ctx.oCam = oCam; ctx.oExt = oExt; ctx.oCuar = oCuar; modulos[m].iniciar?.(ctx, E); }
    // lo que la mano hizo antes de armar entra al estado inicial (no a la bitácora: es parte de «cómo empezó la mesa»)
    const guardaW = W; W = E;
    for (const [m, acc, args] of pendientes) { const a = /** @type {any} */ (modulos[m].acciones)[acc]; const v = a.preparar(ctxs[m], ...args); iniciales.push({ mod: m, acc, v: Array.from(v) }); a.aplicar(ctxs[m], E, v); }
    for (let m = 0; m < NM; m++) modulos[m].derivar?.(ctxs[m], E);
    W = guardaW; nEv = nEvW; pendientes.length = 0;
    // el punto de partida de los libros: lo que hay al armar la mesa (los asientos de las acciones iniciales ya están)
    for (let l = 0; l < NL; l++) { total(E, l, compensar); tot0[l] = res[0]; let a = 0; const L = libros[l]; for (let i = 0; i < L.partes.length * N; i++) { const v = E[L.base + i]; if (!esDeposito[i % N]) a += v < 0 ? -v : v; } esc0[l] = a; }
    if (!revisar(E, true) || !librosCuadran(E)) throw new Error(`Ollin: la mesa no pasa los invariantes al armarse (${ultimoInvariante})`);
    armarPlanos();
  }

  // ---------------------------------------------------------------- auditoría: la suma de todas las casillas de un libro no cambia nunca
  /** @param {Float64Array} e @param {number} l @param {boolean} conComp */
  function total(e, l, conComp) {
    const L = libros[l], n = L.partes.length * N; let s = 0, c = 0;
    for (let i = 0; i < n; i++) {
      let x = e[L.base + i], t = s + x; c += (s < 0 ? -s : s) >= (x < 0 ? -x : x) ? (s - t) + x : (x - t) + s; s = t;
      if (conComp) { x = e[oComp + L.base + i]; t = s + x; c += (s < 0 ? -s : s) >= (x < 0 ? -x : x) ? (s - t) + x : (x - t) + s; s = t; }
    }
    res[0] = s + c;
  }
  /** Lo guardado al inicio o lo que ha entrado desde los depósitos, lo que sea mayor. @param {Float64Array} e @param {number} l */
  function escala(e, l) {
    let ent = 0;
    for (let cu = 0; cu < NC; cu++) if (cLibro[cu] === l && esDeposito[uDe[cu] % N] && e[oAcu + cu] > 0) ent += e[oAcu + cu];
    res[1] = ent > esc0[l] ? ent : esc0[l];
  }
  function auditar(e = E, conComp = compensar) {
    armar(); const r = [];
    for (let l = 0; l < NL; l++) { total(e, l, conComp); escala(e, l); const err = res[0] - tot0[l], esc = res[1]; r.push({ libro: libros[l].id, unidad: libros[l].unidad, error: err, escala: esc, relativo: esc > 0 ? Math.abs(err) / esc : Math.abs(err) }); }
    return r;
  }
  /** @param {Float64Array} e */
  function librosCuadran(e) {
    for (let l = 0; l < NL; l++) { total(e, l, compensar); escala(e, l); const err = res[0] - tot0[l]; if (!((err < 0 ? -err : err) <= 1e-9 * res[1])) { ultimoInvariante = `el libro «${libros[l].id}» no cuadra`; return false; } }
    return true;
  }
  /**
   * Invariantes (§11.1). Siempre: casillas finitas y nada negativo. Completo (depuración, o cada `auditarCada` pasos):
   * además cada campo dentro del rango que declaró su módulo. Y los invariantes propios de cada módulo.
   * @param {Float64Array} e @param {boolean} completo
   */
  function revisar(e, completo) {
    let n = 0;
    for (let i = 0; i < N; i++) {
      malos[i] = 0;
      if (esDeposito[i] || e[oCuar + i]) continue;
      for (let l = 0; l < NL; l++) { const L = libros[l]; for (let p = 0; p < L.partes.length; p++) { const v = e[L.base + p * N + i]; if (v - v !== 0 || (L.noNegativa && v < 0)) { malos[i] = 1; ultimoInvariante = `«${ents[i].id}»: ${L.id} no es un número válido`; } } }
      if (completo) for (let c = 0; c < campos.length; c++) { const v = e[oCam + c * N + i]; if (!(v >= campos[c].min && v <= campos[c].max)) { malos[i] = 1; ultimoInvariante = `«${ents[i].id}»: ${campos[c].nombre} fuera de rango`; } }
      if (malos[i]) n++;
    }
    for (let m = 0; m < NM; m++) { const inv = modulos[m].invariantes; if (!apagados[m] && inv) { const k = inv(ctxs[m], e, malos); if (k) { n += k; ultimoInvariante = `invariante de «${modulos[m].id}»`; } } }
    return n === 0;
  }
  /** Regla N2 (solo en depuración): después del paso de un módulo, ningún campo ajeno cambió. @param {number} m */
  function campoAjeno(m) {
    for (let c = 0; c < campos.length; c++) { if (campos[c].mod === m) continue; const o = oCam + c * N; for (let i = 0; i < N; i++) if (W[o + i] !== S[o + i] && !(W[o + i] !== W[o + i] && S[o + i] !== S[o + i])) return campos[c].nombre; }
    return null;
  }

  function aplicarAcciones() {
    while (iBitW < bitacora.length && bitacora[iBitW].paso <= pasoN) { const a = bitacora[iBitW++]; if (a.acc !== "__nula" && !apagados[a.mod]) /** @type {any} */ (modulos[a.mod].acciones)[a.acc].aplicar(ctxs[a.mod], W, a.v); }
  }
  function confirmar() { if (transaccion) { const t = E; E = W; W = t; } nEv = nEvW; iBit = iBitW; }
  /** @param {string} invariante @param {number} i @param {number} m */
  function reportar(invariante, i, m) { reportes.push({ paso: pasoN, modulo: m >= 0 ? modulos[m].id : "", invariante, entidad: i >= 0 ? ents[i].id : null }); }

  function paso() {
    const completo = depurar || (pasoN + 1) % auditarCada === 0;
    for (let intento = 0; intento <= nCuerpos + NM + 8; intento++) {
      if (transaccion) W.set(E);
      nEvW = nEv; iBitW = iBit; frenoW = false;
      let ok = false, lanzo = -1, enAccion = true; /** @type {string | null} */ let ajeno = null;
      try {
        aplicarAcciones(); enAccion = false;
        for (let m = 0; m < NM && !ajeno; m++) {
          if (apagados[m]) continue;
          lanzo = m;
          if (depurar) S.set(W);
          const mod = modulos[m], sub = mod.subpasos || 1;
          for (let k = 0; k < sub; k++) mod.paso(ctxs[m], W, dtS / sub);
          if (depurar) { ajeno = campoAjeno(m); if (ajeno) { ultimoInvariante = `«${mod.id}» escribió en una casilla ajena: ${ajeno} (regla N2)`; break; } }
          lanzo = -1;
        }
        if (!ajeno && lanzo < 0) { ok = revisar(W, completo); if (ok && completo) ok = librosCuadran(W); }
      } catch (err) { ultimoInvariante = `«${enAccion ? "una acción de la mano" : modulos[lanzo].id}» lanzó: ${err instanceof Error ? err.message : err}`; if (enAccion) lanzo = -2; }
      if (ok) { confirmar(); pasoN++; return; }
      descartes++;
      // el paso entero se descarta (la copia se tira). Un módulo que lanzó o escribió donde no debe se apaga
      if (lanzo >= 0) { if (transaccion) W.set(E); nEvW = nEv; apagados[lanzo] = 1; emitir(0, -1, lanzo); reportar(ultimoInvariante, -1, lanzo); fallas++; nEv = nEvW; continue; }
      if (lanzo === -2) {                        // falló una acción de la mano: esa acción se anula (queda el renglón en reportes) y el paso se repite
        const mala = iBitW - 1; if (transaccion) W.set(E);
        nEvW = nEv; reportar(ultimoInvariante, -1, -1); fallas++;
        if (mala >= iBit && mala < bitacora.length) bitacora[mala] = { paso: bitacora[mala].paso, mod: bitacora[mala].mod, acc: "__nula", v: [] };
        emitir(0, -1, -1); nEv = nEvW; continue;
      }
      let nC = 0;
      for (let m = 0; m < NM && nC === 0; m++) { const f = modulos[m].culpables; if (!apagados[m] && f) nC = f(ctxs[m], W, malos, culp); }
      if (nC === 0) for (let i = 0; i < N; i++) if (malos[i]) culp[nC++] = i;
      if (transaccion) W.set(E);
      nEvW = nEv; iBitW = iBit;
      if (nC === 0 || !transaccion) {           // nadie a quien aislar: se apagan los módulos, la pieza sigue
        for (let m = 0; m < NM; m++) apagados[m] = 1;
        emitir(0, -1, -1); reportar(ultimoInvariante, -1, -1); nEv = nEvW; fallas++; pasoN++; return;
      }
      let roto = false;
      for (let k = 0; k < nC; k++) {            // asiento explícito: lo que tenía sale a «cuarentena» y el balance sigue cerrando
        const x = culp[k];
        for (let c = x; c < NCAS; c += N) if (cuCuar[c] >= 0) { const v = W[c]; if (v - v === 0) asiento(W, cuCuar[c], v); else { W[c] = 0; roto = true; } }
        W[oCuar + x] = 1; emitir(0, x, 0); reportar(ultimoInvariante, x, -1); fallas++;
      }
      if (roto || !librosLimpios(W)) reanclar(W);
      const t = E; E = W; W = t; nEv = nEvW;    // se confirma solo la cuarentena; las acciones del paso se repiten
    }
    for (let m = 0; m < NM; m++) apagados[m] = 1;
    pasoN++;
  }
  // Un número roto (NaN) en una casilla conservada no puede «salir» por un asiento. Esa casilla se pone en cero y el libro
  // se vuelve a anclar con lo que quedó; el renglón queda a la vista en M.reportes (lo roto no se conserva: se declara).
  /** @param {Float64Array} e */
  function librosLimpios(e) { for (let c = 0; c < 2 * NCAS + 2 * NC; c++) if (e[c] - e[c] !== 0) return false; return true; }
  /** @param {Float64Array} e */
  function reanclar(e) {
    for (let c = 0; c < 2 * NCAS + 2 * NC; c++) if (e[c] - e[c] !== 0) e[c] = 0;
    for (let l = 0; l < NL; l++) { total(e, l, compensar); tot0[l] = res[0]; }
    reportes.push({ paso: pasoN, modulo: "", invariante: "un libro tenía un número roto: se volvió a anclar", entidad: null });
  }

  // ---------------------------------------------------------------- eventos hacia la página (fuera de la transacción)
  /** @type {Map<string, Function[]>} */
  const oyentes = new Map();
  function repartir() {
    for (; evVistos < nEv; evVistos++) {
      const k = evVistos * 3, nombre = eventos[evE[k + 1]].nombre, ent = evE[k + 2], id = ent >= 0 ? ents[ent].id : "";
      for (const clave of [`${nombre}|${id}`, `${nombre}|*`]) { const l = oyentes.get(clave); if (l) for (const fn of l) { try { fn({ evento: nombre, id, paso: evE[k], dato: evD[evVistos] }); } catch (err) { console.warn("ollin: falló quien escuchaba", nombre, err); } } }
    }
  }

  // ---------------------------------------------------------------- vista plana para el Guíame: siempre el mismo objeto
  /** @type {Record<string, any>} */
  const plano = { __t: 0 };
  /** @type {[string, (e: Float64Array) => any][]} */
  const lectores = [];
  let planoPaso = -1;
  function armarPlanos() { for (let m = 0; m < NM; m++) modulos[m].planos?.(ctxs[m], (nombre, leer) => { lectores.push([nombre, leer]); plano[nombre] = leer(E); }); }
  /** @type {Map<string, any>} */
  const vistas = new Map();

  // ---------------------------------------------------------------- historiales y balance (§9), fuera del paso
  /** @type {Map<string, { cada: number, leer: (e: Float64Array) => any, t: number[], v: number[], sig: number }>} */
  const seguidos = new Map();
  /** @type {Map<string, { paso: number, acu: Float64Array }>} */
  const marcas = new Map();
  function muestrear() { for (const s of seguidos.values()) if (pasoN >= s.sig) { s.t.push(pasoN * dtMs / 1000); s.v.push(+s.leer(E)); s.sig = pasoN + s.cada; } }

  let acum = 0, meta = -1;
  // Causas (22 dic 2026, carril D; docs/ollin-materia.md, parte D): por qué salió cada evento, con los números del paso
  // en que salió. El módulo las declara (eventos.<nombre>.causa); aquí se piden al terminar ese paso y se guarda la
  // última de cada pareja evento–objeto. Van FUERA del estado y de la huella, como los historiales: no sobreviven a cargar().
  /** @type {Map<string, any>} */
  const causas = new Map(); let evCausa = 0;
  function anotarCausas() {
    if (evCausa > nEv) evCausa = nEv;
    for (; evCausa < nEv; evCausa++) {
      const k = evCausa * 3, ev = eventos[evE[k + 1]]; if (!ev.causa) continue;
      const ent = evE[k + 2], id = ent >= 0 ? ents[ent].id : ""; let c = null;
      try { c = ev.causa(ctxs[ev.mod], E, ent, evD[evCausa]); } catch (err) { console.warn(`Ollin: la causa de «${ev.nombre}» lanzó:`, err); }
      if (!c) continue;
      const r = Object.freeze({ evento: ev.nombre, id, paso: evE[k], t_s: evE[k] * dtMs / 1000, ...c });
      causas.delete(`${ev.nombre}|${id}`); causas.set(`${ev.nombre}|${id}`, r); causas.set(`${ev.nombre}|*`, r);
      if (causas.size > 512) for (const viejo of causas.keys()) { causas.delete(viejo); break; }
    }
  }
  function unPaso() { paso(); anotarCausas(); if (seguidos.size) muestrear(); }
  /** @type {Record<string, any>} */
  const M = {
    factor: 1, presupuestoMs: Infinity, pausado: false,
    get paso() { return pasoN; }, get t_s() { return pasoN * dtMs / 1000; },
    get fallas() { return fallas; }, get descartes() { return descartes; }, get armado() { return armado; },
    get eventosPerdidos() { return evPerdidos; }, get adelantando() { return meta >= 0; },
    dtMs, reportes,
    get version() {
      return { api: API, nucleo: NUCLEO, interfaz: INTERFAZ, modulos: Object.fromEntries(modulos.map((m) => [m.id, m.version])),
        datos: Object.fromEntries(modulos.filter((m) => m.datos).map((m) => [m.id, `${m.datos?.version} (${m.datos?.fecha})`])), calibracion: calibracion.version || "sin versión" };
    },
    armar() { armar(); return M; },
    /** Declara un objeto de la mesa (antes del primer paso). Los módulos leen sus propiedades al armar. */
    objeto(/** @type {string} */ id, /** @type {any} */ props = {}) { entidad(id, { props, clase: props.clase || "objeto" }); return M; },
    apagado: (/** @type {string} */ id) => apagados[modulos.findIndex((q) => q.id === id)] === 1,
    enCuarentena(/** @type {string} */ id) { armar(); return E[oCuar + indice(id)] === 1; },
    darPasos(/** @type {number} */ n) { armar(); for (let k = 0; k < n; k++) unPaso(); repartir(); },
    /** Tiempo acelerado: pone una meta de pasos; se frena solo si un evento pide atención (§3). */
    adelantar(/** @type {number} */ s, factor = 64) { armar(); meta = pasoN + Math.round(s * 1000 / dtMs); M.factor = factor; },
    pausar(si = true) { M.pausado = si; },
    cuadro(/** @type {number} */ msReales) {
      armar();
      if (M.pausado || !(msReales > 0)) return 0;
      if (msReales > 250) msReales = 250;                       // un cuadro trabado no adelanta de golpe
      acum += msReales * M.factor;
      const tope = 250 * M.factor; if (acum > tope) acum = tope;   // si no alcanza, cámara lenta: nunca se saltan pasos
      let n = 0; const t0 = M.presupuestoMs < Infinity && reloj ? reloj() : 0;
      while (acum >= dtMs) {
        if (meta >= 0 && pasoN >= meta) { meta = -1; M.factor = 1; acum = 0; break; }
        unPaso(); acum -= dtMs; n++;
        if (frenoW && M.factor > 1) { meta = -1; M.factor = 1; acum = 0; break; }   // el freno es parte del paso
        if (M.presupuestoMs < Infinity && reloj && (n & 7) === 0 && reloj() - t0 > M.presupuestoMs) break;
      }
      if (n) repartir();
      return n;
    },
    /** Lo que se ve de una entidad: SIEMPRE el mismo objeto por id, actualizado al pedirlo. */
    ver(/** @type {string} */ id) {
      armar(); const i = indice(id);
      let o = vistas.get(id); if (!o) { o = { id, en_cuarentena: false }; vistas.set(id, o); }
      o.en_cuarentena = E[oCuar + i] === 1;
      for (let m = 0; m < NM; m++) modulos[m].vista?.(ctxs[m], E, i, o);
      return o;
    },
    /** Vista plana para el Guíame: siempre el mismo objeto; no se crea nada por cuadro. `__t` = ms del mundo. */
    estado() {
      armar();
      if (planoPaso !== pasoN) { planoPaso = pasoN; plano.__t = pasoN * dtMs; for (let k = 0; k < lectores.length; k++) plano[lectores[k][0]] = lectores[k][1](E); }
      return plano;
    },
    /** fn({ evento, id, paso, dato }) una vez por ocurrencia. id "*" = cualquiera. Regresa la función para dejar de oír. */
    cuando(/** @type {string} */ evento, /** @type {any} */ id, /** @type {Function} */ fn) {
      if (typeof id === "function") { fn = id; id = "*"; }
      const clave = `${evento}|${id}`; let l = oyentes.get(clave); if (!l) { l = []; oyentes.set(clave, l); }
      l.push(fn); const lista = l;
      return () => { const k = lista.indexOf(fn); if (k >= 0) lista.splice(k, 1); };
    },
    /**
     * Por qué ocurrió un evento: { evento, id, paso, t_s, causa, datos, regla, que_lo_cambiaria }, con los números del paso
     * en que ocurrió. Solo datos: los textos son de Tlamatini. `evento` puede ser el objeto que entrega M.cuando. Sin id,
     * la última de ese evento en cualquier objeto. null si no ha ocurrido o si el evento no declara causa.
     */
    porque(/** @type {any} */ evento, /** @type {string} */ id) {
      if (evento && typeof evento === "object") { id = evento.id; evento = evento.evento; }
      return causas.get(`${evento}|${id === undefined ? "*" : id}`) ?? null;
    },
    eventos() { const r = []; for (let k = 0; k < nEv; k++) r.push({ paso: evE[k * 3], evento: eventos[evE[k * 3 + 1]].nombre, id: evE[k * 3 + 2] >= 0 ? ents[evE[k * 3 + 2]].id : "", dato: evD[k] }); return r; },
    auditar,
    seguir(/** @type {string} */ casilla, { cada_s = 1 } = {}) {
      armar(); const l = lectores.find((q) => q[0] === casilla); if (!l) throw new Error(`Ollin: no hay casilla «${casilla}» en M.estado()`);
      if (!seguidos.has(casilla)) seguidos.set(casilla, { cada: Math.max(1, Math.round(cada_s * 1000 / dtMs)), leer: l[1], t: [], v: [], sig: pasoN });
      muestrear();
    },
    historial(/** @type {string} */ casilla) { const s = seguidos.get(casilla); return s ? { t_s: s.t, valor: s.v } : null; },
    marcar(/** @type {string} */ nombre) { armar(); marcas.set(nombre, { paso: pasoN, acu: E.slice(oAcu, oAcu + 2 * NC) }); },
    /** Quién le dio qué a `id` y por qué, desde una marca (o desde el inicio). Cantidades en la unidad guardada (SI). */
    balance(/** @type {string} */ id, /** @type {{ desde?: string }} */ { desde } = {}) {
      armar(); const i = indice(id), m0 = desde ? marcas.get(desde) : null, r = [];
      if (desde && !m0) throw new Error(`Ollin: no hay ninguna marca «${desde}»`);
      for (let cu = 0; cu < NC; cu++) {
        const de = uDe[cu] % N, a = uA[cu] % N; if (de !== i && a !== i) continue;
        const q = (E[oAcu + cu] + E[oAcu + NC + cu]) - (m0 ? m0.acu[cu] + m0.acu[NC + cu] : 0); if (q === 0) continue;
        r.push({ libro: libros[cLibro[cu]].id, unidad: libros[cLibro[cu]].unidad, de: ents[de].id, a: ents[a].id, motivo: motivos[cMotivo[cu]], cantidad: q });
      }
      return r;
    },
    huella() {
      armar();
      let [a, b] = huellaBytes(new Uint8Array(E.buffer, E.byteOffset, E.byteLength));
      [a, b] = huellaBytes(new Uint8Array(evE.buffer, 0, nEv * 12), a, b);
      [a, b] = huellaBytes(Uint8Array.of(pasoN & 255, (pasoN >>> 8) & 255, (pasoN >>> 16) & 255, pasoN >>> 24, ...apagados), a, b);
      return hex8(a) + hex8(b);
    },
    // codificador propio: los 8 bytes de cada número en hexadecimal (JSON.stringify pierde NaN, ±infinito y −0)
    guardar() {
      armar();
      const u = new Uint8Array(E.buffer, E.byteOffset, E.byteLength); let h = "";
      for (let i = 0; i < u.length; i++) h += (u[i] < 16 ? "0" : "") + u[i].toString(16);
      return JSON.stringify({ ollin: M.version, tam: TAM, paso: pasoN, iBit, apagados: Array.from(apagados), fallas, nEv, ev: Array.from(evE.subarray(0, nEv * 3)), evd: Array.from(evD.subarray(0, nEv)),
        semilla, iniciales, bitacora, tot0: Array.from(tot0), estado: h });
    },
    cargar(/** @type {string} */ txt) {
      armar();
      const o = JSON.parse(txt);
      if (JSON.stringify(o.ollin) !== JSON.stringify(M.version) || o.tam !== TAM) throw new Error("Ollin: estado guardado de otra versión o de otra mesa: la práctica empieza de cero");
      const u = new Uint8Array(E.buffer, E.byteOffset, E.byteLength);
      for (let i = 0; i < u.length; i++) u[i] = parseInt(o.estado.substr(i * 2, 2), 16);
      pasoN = o.paso; iBit = o.iBit; apagados.set(o.apagados); fallas = o.fallas; nEv = o.nEv; evE.set(o.ev); evD.set(o.evd); evVistos = nEv; evCausa = nEv; causas.clear(); acum = 0; meta = -1; M.factor = 1;
      bitacora.length = 0; for (const a of o.bitacora) bitacora.push(a); tot0.set(o.tot0); planoPaso = -1;
    },
    /** Reporte reproducible (§11.2): versiones, semilla, estado inicial, bitácora con números de paso y lo que falló. Sin datos personales. */
    reporte() { armar(); return { ollin: M.version, semilla, paso: pasoN, iniciales, bitacora: bitacora.slice(), fallas: reportes.slice(), huella: M.huella() }; },
    bitacora: () => bitacora.slice(),
    // para el inspector y las pruebas (solo lectura)
    interno() { armar(); return { E, N, NL, NC, TAM, libros, campos, ents, motivos, oCam, oExt, oCuar, oAcu, ctxs, modulos }; },
  };
  // Las acciones de la mano las aporta cada módulo (§4). Antes de armar definen la mesa; después entran a la bitácora con
  // el número del paso y se ejecutan al inicio de ese paso, dentro de la transacción.
  for (let m = 0; m < NM; m++) for (const [nombre, acc] of Object.entries(modulos[m].acciones || {})) {
    if (nombre in M) throw new Error(`Ollin: la acción «${nombre}» de «${modulos[m].id}» choca con el núcleo o con otro módulo`);
    M[nombre] = (/** @type {any[]} */ ...args) => {
      if (!armado) { acc.definir?.({ entidad, indice, entidades: ents, tiene: (/** @type {string} */ id) => iDe.has(id) }, ...args); pendientes.push([m, nombre, args]); return M; }
      const v = acc.preparar(ctxs[m], ...args);                 // valida y pasa a números; si los datos están mal, lanza aquí, hacia la página
      bitacora.push({ paso: pasoN, mod: m, acc: nombre, v: Array.from(v) }); planoPaso = -1;      // M.estado() se vuelve a leer: la mano acaba de pedir algo
      return M;
    };
  }
  // Las consultas son preguntas de solo lectura que no caben en M.ver(id) (la masa en la balanza, el peligro en un punto).
  for (let m = 0; m < NM; m++) for (const [nombre, fn] of Object.entries(modulos[m].consultas || {})) {
    if (nombre in M) throw new Error(`Ollin: la consulta «${nombre}» de «${modulos[m].id}» choca con el núcleo o con otro módulo`);
    M[nombre] = (/** @type {any[]} */ ...args) => { armar(); return fn(ctxs[m], E, ...args); };
  }
  return M;
}
