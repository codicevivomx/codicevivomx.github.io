// Ollin · PROTOTIPO DE RENDIMIENTO (código de medición; no es el motor). docs/motor.md §11.3.
// Núcleo mínimo con los cambios 1 a 4 de docs/revision-ollin.md:
//   - libros de conservación: toda cantidad se mueve con mover(cuenta, cantidad); casillas y acumuladores en arreglos
//     fijos, con suma compensada (Neumaier); los motivos son números (R13, R15);
//   - el paso es una transacción: se calcula sobre una copia (doble búfer) y se confirma solo si pasa los invariantes;
//     si no, se descarta el paso ENTERO, se aísla al culpable con un asiento «salió por cuarentena» y se repite (E4);
//   - determinismo: tiempo = paso entero × Δt; las acciones de la mano llevan número de paso y entran al inicio de
//     ese paso; todo se recorre por índices; el estado se guarda con codificador propio; el freno del tiempo
//     acelerado se decide dentro del paso (R1, R2, R5, R6, R7).
// El núcleo no sabe física: no nombra temperatura ni energía. Sin DOM, sin three, sin relojes (el reloj se inyecta).
import { huellaBytes, hex8 } from "./mates.js";

export const EV_FALLA = 0;        // evento del núcleo: una entidad salió por cuarentena (o el módulo se apagó: entidad −1)

export function crearMundo(def) {
  const { entidades, libros, modulo, dtMs = 50, transaccion = true, auditarCada = 20, compensar = true, reloj = null } = def;
  const N = entidades.length, NL = libros.length, dtS = dtMs / 1000;
  const esDeposito = new Uint8Array(N); let nCuerpos = 0;
  for (let i = 0; i < N; i++) { esDeposito[i] = entidades[i].deposito ? 1 : 0; if (!esDeposito[i]) nCuerpos++; }
  const iCuarentena = entidades.findIndex((x) => x.id === "cuarentena");

  // --- cuentas: una por (libro, de, a, motivo); se registran al armar, nunca dentro del paso
  const cDe = [], cA = [], cLibro = [], cMotivo = [], cRecorta = [];
  const cuenta = (libro, de, a, motivo) => {
    cDe.push(libro * N + de); cA.push(libro * N + a); cLibro.push(libro); cMotivo.push(motivo);
    cRecorta.push(libros[libro].noNegativo && !esDeposito[de] ? 1 : 0);
    return cDe.length - 1;
  };
  let nCampos = 0, nExtras = 0;
  const armado = {
    N, NL, nCuerpos, dtS, esDeposito, cuenta,
    campo: () => nCampos++,                 // un valor por entidad, dentro de la transacción
    extras: (n) => { const o = nExtras; nExtras += n; return o; },   // valores sueltos del módulo, dentro de la transacción
  };
  modulo.armar(armado);
  const cuCuar = [];                        // asiento de cuarentena: por libro y entidad
  for (let l = 0; l < NL; l++) for (let i = 0; i < N; i++) cuCuar.push(esDeposito[i] ? -1 : cuenta(l, i, iCuarentena, 0));
  const NC = cDe.length, uDe = Int32Array.from(cDe), uA = Int32Array.from(cA), uRec = Uint8Array.from(cRecorta);

  // --- estado: un solo Float64Array por búfer (confirmado E y de trabajo W)
  const oCas = 0, oComp = NL * N, oAcu = 2 * NL * N, oAcuC = oAcu + NC, oCuar = oAcuC + NC, oCam = oCuar + N,
    oExt = oCam + nCampos * N, TAM = oExt + nExtras;
  let E = new Float64Array(TAM), W = transaccion ? new Float64Array(TAM) : E;
  const EVCAP = 4096, evE = new Int32Array(EVCAP * 3); let nEv = 0, nEvW = 0;
  let pasoN = 0, iBit = 0, iBitW = 0, frenoW = false, apagado = false, fallas = 0, descartes = 0;
  const bitacora = [];
  const malos = new Uint8Array(N), culp = new Int32Array(N);
  const tot0 = new Float64Array(NL), esc0 = new Float64Array(NL);

  const movido = new Float64Array(1);
  function mover(cu, q) {
    const e = W, i = uDe[cu], j = uA[cu];
    if (uRec[cu] && q > e[i]) q = e[i] > 0 ? e[i] : 0;      // nunca deja una casilla en negativo (y lo que movió se devuelve)
    let s = e[i], x = -q, t = s + x;
    if (compensar) e[i + oComp] += (s < 0 ? -s : s) >= (q < 0 ? -q : q) ? (s - t) + x : (x - t) + s;
    e[i] = t;
    s = e[j]; t = s + q;
    if (compensar) e[j + oComp] += (s < 0 ? -s : s) >= (q < 0 ? -q : q) ? (s - t) + q : (q - t) + s;
    e[j] = t;
    const k = oAcu + cu; s = e[k]; t = s + q;
    if (compensar) e[k + NC] += (s < 0 ? -s : s) >= (q < 0 ? -q : q) ? (s - t) + q : (q - t) + s;
    e[k] = t;
    movido[0] = q;            // lo que de verdad se movió. No se devuelve: una función que devuelve un decimal reserva memoria
  }
  // Cola de asientos. Dentro del paso ningún decimal cruza una llamada (en V8, pasar o devolver un decimal a una función
  // que no quedó integrada reserva memoria): el módulo escribe cuenta y cantidad en estos arreglos y llama asentar().
  const colaCu = new Int32Array(8192), colaQ = new Float64Array(8192), nCola = new Int32Array(1);
  function asentar() {
    const e = W, m = nCola[0];
    for (let c = 0; c < m; c++) {
      const cu = colaCu[c], i = uDe[cu], j = uA[cu]; let q = colaQ[c];
      if (uRec[cu] && q > e[i]) q = e[i] > 0 ? e[i] : 0;
      let s = e[i], x = -q, t = s + x;
      if (compensar) e[i + oComp] += (s < 0 ? -s : s) >= (q < 0 ? -q : q) ? (s - t) + x : (x - t) + s;
      e[i] = t;
      s = e[j]; t = s + q;
      if (compensar) e[j + oComp] += (s < 0 ? -s : s) >= (q < 0 ? -q : q) ? (s - t) + q : (q - t) + s;
      e[j] = t;
      const k = oAcu + cu; s = e[k]; t = s + q;
      if (compensar) e[k + NC] += (s < 0 ? -s : s) >= (q < 0 ? -q : q) ? (s - t) + q : (q - t) + s;
      e[k] = t;
    }
    nCola[0] = 0;
  }
  function emitir(tipo, ent, atencion) {
    if (nEvW < EVCAP) { const k = nEvW * 3; evE[k] = pasoN; evE[k + 1] = tipo; evE[k + 2] = ent; nEvW++; }
    if (atencion) frenoW = true;
  }
  const ctx = { N, NL, nCuerpos, dtS, esDeposito, oCas, oCam, oExt, oCuar, mover, movido, colaCu, colaQ, nCola, asentar, emitir, get paso() { return pasoN; } };

  // --- auditoría de los libros: la suma de todas las casillas de cada libro no cambia nunca
  const res = new Float64Array(2);          // resultados de total() y escala(): no se devuelven decimales
  function total(e, l, conComp) {
    let s = 0, c = 0;
    for (let i = 0; i < N; i++) {
      let x = e[oCas + l * N + i], t = s + x; c += (s < 0 ? -s : s) >= (x < 0 ? -x : x) ? (s - t) + x : (x - t) + s; s = t;
      if (conComp) { x = e[oComp + l * N + i]; t = s + x; c += (s < 0 ? -s : s) >= (x < 0 ? -x : x) ? (s - t) + x : (x - t) + s; s = t; }
    }
    res[0] = s + c;
  }
  function escala(e, l) {            // lo guardado al inicio o lo que ha entrado desde los depósitos, lo que sea mayor
    let ent = 0;
    for (let cu = 0; cu < NC; cu++) if (cLibro[cu] === l && esDeposito[uDe[cu] - l * N] && e[oAcu + cu] > 0) ent += e[oAcu + cu];
    res[1] = ent > esc0[l] ? ent : esc0[l];
  }
  function auditar(e = E, conComp = compensar) {
    const r = [];
    for (let l = 0; l < NL; l++) { total(e, l, conComp); escala(e, l); const err = res[0] - tot0[l], esc = res[1]; r.push({ libro: libros[l].id, error: err, escala: esc, relativo: Math.abs(err) / esc }); }
    return r;
  }
  function librosCuadran(e) {
    for (let l = 0; l < NL; l++) { total(e, l, compensar); escala(e, l); const err = res[0] - tot0[l]; if (!((err < 0 ? -err : err) <= 1e-9 * res[1])) return false; }
    return true;
  }
  // --- invariantes de cada paso (los «del cel»): casillas finitas, nada negativo, y lo que revise el módulo
  function revisar(e) {
    let n = 0;
    for (let i = 0; i < N; i++) {
      malos[i] = 0;
      if (esDeposito[i] || e[oCuar + i]) continue;
      for (let l = 0; l < NL; l++) { const v = e[oCas + l * N + i]; if (v - v !== 0 || (libros[l].noNegativo && v < 0)) { malos[i] = 1; } }
      if (malos[i]) n++;
    }
    return n + modulo.revisar(ctx, e, malos) === 0;
  }

  function aplicarAcciones() {
    while (iBitW < bitacora.length && bitacora[iBitW].paso <= pasoN) { const a = bitacora[iBitW++]; modulo.acciones[a.tipo](ctx, W, a.a, a.b, a.v); }
  }
  function confirmar() { if (transaccion) { const t = E; E = W; W = t; } nEv = nEvW; iBit = iBitW; }

  function paso() {
    if (apagado) { pasoN++; return; }
    for (let intento = 0; intento <= nCuerpos; intento++) {
      if (transaccion) W.set(E);
      nEvW = nEv; iBitW = iBit; frenoW = false;
      let ok = false, lanzo = false;
      try {
        aplicarAcciones();
        modulo.paso(ctx, W, dtS);
        ok = revisar(W);
        if (ok && (pasoN + 1) % auditarCada === 0) ok = librosCuadran(W);
      } catch (err) { lanzo = true; }
      if (ok) { confirmar(); pasoN++; return; }
      descartes++;
      // el paso entero se descarta; se busca al culpable sobre la copia fallida
      let nC = 0;
      if (!lanzo) {
        nC = modulo.culpables(ctx, W, malos, culp);
        if (nC === 0) for (let i = 0; i < N; i++) if (malos[i]) culp[nC++] = i;
      }
      if (transaccion) W.set(E);
      nEvW = nEv; iBitW = iBit;
      if (nC === 0 || !transaccion) {           // nadie a quien aislar (o el módulo lanzó): se apaga el módulo, la pieza sigue
        apagado = true; emitir(EV_FALLA, -1, true); nEv = nEvW; fallas++; pasoN++; return;
      }
      for (let k = 0; k < nC; k++) {            // asiento explícito: lo que tenía sale a «cuarentena» y el balance sigue cerrando
        const x = culp[k];
        for (let l = 0; l < NL; l++) mover(cuCuar[l * N + x], W[oCas + l * N + x]);
        W[oCuar + x] = 1; emitir(EV_FALLA, x, true); fallas++;
      }
      const t = E; E = W; W = t; nEv = nEvW;    // se confirma solo la cuarentena; las acciones del paso se repiten
    }
    apagado = true; pasoN++;
  }

  // --- tiempo: acumulador, aceleración y freno
  let acum = 0, meta = -1;
  const M = {
    factor: 1, presupuestoMs: Infinity, pausado: false,
    get paso() { return pasoN; }, get t_s() { return pasoN * dtMs / 1000; },        // tiempo entero × Δt (R2)
    get fallas() { return fallas; }, get descartes() { return descartes; }, get apagado() { return apagado; },
    get estado() { return E; }, get eventos() { return nEv; }, ctx, N, NC, TAM, dtMs,
    evento(k) { return { paso: evE[k * 3], tipo: evE[k * 3 + 1], entidad: evE[k * 3 + 2] }; },
    enCuarentena: (i) => E[oCuar + i] === 1,
    casilla: (l, i) => E[oCas + l * N + i],
    darPasos(n) { for (let k = 0; k < n; k++) paso(); },
    adelantar(s) { meta = pasoN + Math.round(s * 1000 / dtMs); },
    cuadro(msReales) {
      if (M.pausado) return 0;
      if (msReales > 250) msReales = 250;                       // un cuadro trabado no adelanta de golpe
      acum += msReales * M.factor;
      const tope = 250 * M.factor; if (acum > tope) acum = tope;   // si no alcanza, cámara lenta: nunca se saltan pasos (R17)
      let n = 0; const t0 = M.presupuestoMs < Infinity ? reloj() : 0;
      while (acum >= dtMs) {
        if (meta >= 0 && pasoN >= meta) { meta = -1; M.factor = 1; acum = 0; break; }
        paso(); acum -= dtMs; n++;
        if (frenoW && M.factor > 1) { meta = -1; M.factor = 1; acum = 0; break; }   // el freno es parte del paso (R7)
        if (M.presupuestoMs < Infinity && (n & 7) === 0 && reloj() - t0 > M.presupuestoMs) break;
      }
      return n;
    },
    // acción de la mano: se anota con el número del paso en que entra (R1)
    accion(tipo, a, b, v) { bitacora.push({ paso: pasoN, tipo, a, b, v }); },
    programar(lista) { for (const x of lista) bitacora.push(x); bitacora.sort((p, q) => p.paso - q.paso); },
    auditar,
    huella() {
      let [a, b] = huellaBytes(new Uint8Array(E.buffer, E.byteOffset, E.byteLength));
      [a, b] = huellaBytes(new Uint8Array(evE.buffer, 0, nEv * 12), a, b);
      [a, b] = huellaBytes(Uint8Array.of(pasoN & 255, (pasoN >>> 8) & 255, (pasoN >>> 16) & 255, pasoN >>> 24, apagado ? 1 : 0), a, b);
      return hex8(a) + hex8(b);
    },
    // codificador propio: los 8 bytes de cada número en hexadecimal (JSON.stringify pierde NaN, ±infinito y −0) (R6)
    guardar() {
      const u = new Uint8Array(E.buffer, E.byteOffset, E.byteLength); let h = "";
      for (let i = 0; i < u.length; i++) h += (u[i] < 16 ? "0" : "") + u[i].toString(16);
      return JSON.stringify({ ollin: "prototipo", v: 1, tam: TAM, paso: pasoN, iBit, apagado, fallas, nEv, ev: Array.from(evE.subarray(0, nEv * 3)), estado: h });
    },
    cargar(txt) {
      const o = JSON.parse(txt);
      if (o.v !== 1 || o.tam !== TAM) throw new Error("estado de otra versión: la práctica empieza de cero");
      const u = new Uint8Array(E.buffer, E.byteOffset, E.byteLength);
      for (let i = 0; i < u.length; i++) u[i] = parseInt(o.estado.substr(i * 2, 2), 16);
      pasoN = o.paso; iBit = o.iBit; apagado = o.apagado; fallas = o.fallas; nEv = o.nEv; evE.set(o.ev); acum = 0; meta = -1;
    },
  };
  modulo.iniciar(ctx, E);
  for (let l = 0; l < NL; l++) { total(E, l, false); tot0[l] = res[0]; let a = 0; for (let i = 0; i < N; i++) { const v = E[oCas + l * N + i]; a += v < 0 ? -v : v; } esc0[l] = a; }
  return M;
}
