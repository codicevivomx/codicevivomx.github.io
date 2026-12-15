// Ollin · PROTOTIPO · térmico reducido (conducción, enfriamiento al aire, radiación, ebullición y evaporación).
// Cambios 1 y 2 de docs/revision-ollin.md:
//   - la casilla conservada es la ENTALPÍA H (J) de cada cuerpo y de cada contenido, con referencia en 0 °C (líquido);
//     la temperatura se deriva: T = T_ref + H / C, con C = C_fija + m_líquido × c;
//   - la red completa se resuelve con Euler implícito: (C/Δt + L) T_nueva = (C/Δt) T + fuentes. L es simétrica y
//     definida positiva: Cholesky denso (solo + − × ÷ y raíz cuadrada, idénticas en todos los navegadores);
//   - cada flujo G × (T_a − T_b)_nueva × Δt se asienta en el libro: lo que sale de uno entra al otro, exactamente;
//   - el contenido que hierve se resuelve fijo en T_eb; la entalpía que le sobra se va como vapor (m × (c ΔT + L_v)).
//     La meseta sale sola. La radiación va siempre encendida, linealizada con la temperatura del inicio del paso.
// Los números de las mesas son «de prueba» (mesas.js): aquí se mide costo y conservación, no se calibra nada.
export const T_REF = 273.15, SIGMA = 5.67e-8, LN10 = 2.302585092994046;
export const C_AGUA = 4186, LV_AGUA = 2256000;          // J/(kg·K), J/kg — OpenStax UP2 t. 1.3 y 1.4 (motor.md §1.4)
const ANT_A = 4.6543, ANT_B = 1435.264, ANT_C = -64.848; // Antoine del agua, 255.9–373 K (NIST WebBook: Stull, 1947), bar y K
export const M_MIN = 1e-6;                               // kg: por debajo, el contenido se da por seco con su asiento (R10)
export const T_MIN = 1, T_MAX = 5000;                    // K: rango válido declarado
export const LIBRO_E = 0, LIBRO_M = 1;
export const MOTIVOS = ["cuarentena", "contacto", "al aire", "radiación", "flama", "vapor", "residuo al secarse", "se secó", "verter"];
export const EV_HIERVE = 1, EV_DEJA_DE_HERVIR = 2, EV_SE_SECA = 3;
export const AC_FLAMA = 0, AC_CONTACTO = 1, AC_VERTER = 2, AC_ROMPER = 3, AC_LANZAR = 4;

export function crearTermico(mesa, expEn) {
  const cuerpos = mesa.cuerpos, n = cuerpos.length, nK = mesa.contactos.length;
  const Ta = mesa.ambiente.temperatura_K;
  const tmp = new Float64Array(1);
  const pv = (T) => { tmp[0] = LN10 * (ANT_A - ANT_B / (T + ANT_C)); expEn(tmp, 0); return tmp[0]; };      // solo al armar
  let Teb = 0; { let a = 250, b = 400; for (let i = 0; i < 60; i++) { const m = 0.5 * (a + b); if (pv(m) < mesa.ambiente.presion_bar) a = m; else b = m; } Teb = 0.5 * (a + b); }
  const pvAire = mesa.ambiente.humedad * pv(Ta), dTeb = Teb - T_REF;
  // parámetros de la mesa (no cambian en la práctica)
  const Cf = new Float64Array(n), cl = new Float64Array(n), Ga = new Float64Array(n), eA = new Float64Array(n), kA = new Float64Array(n);
  const liq = new Uint8Array(n), cont = new Int32Array(n), kDe = new Int32Array(nK), kA_ = new Int32Array(nK);
  // trabajo del paso: todo reservado aquí, nada dentro del paso
  const A = new Float64Array(n * n), b = new Float64Array(n), x = new Float64Array(n), T = new Float64Array(n), C = new Float64Array(n),
    Gr = new Float64Array(n), md = new Float64Array(n), act = new Uint8Array(n), fijo = new Uint8Array(n);
  let oP, oT, oHirv, oRacha, oEv, oG, iAmb, iFlama, casE, casM, oCam, oExt, oCuar, N;
  const cuK = new Int32Array(nK), cuAire = new Int32Array(n), cuRad = new Int32Array(n), cuFlama = new Int32Array(n), cuVapE = new Int32Array(n),
    cuVapM = new Int32Array(n), cuResE = new Int32Array(n), cuResM = new Int32Array(n), cuSeco = new Int32Array(n);
  const cuVerE = new Map(), cuVerM = new Map();

  const mod = {
    id: "termico", Teb, n,
    armar(ar) {
      N = ar.N; iAmb = n; iFlama = n + 1;
      oP = ar.campo(); oT = ar.campo(); oHirv = ar.campo(); oRacha = ar.campo(); oEv = ar.campo(); oG = ar.extras(nK);
      for (let i = 0; i < n; i++) {
        const c = cuerpos[i];
        Cf[i] = c.C; Ga[i] = c.G_aire; eA[i] = c.eA; liq[i] = c.liquido ? 1 : 0; cl[i] = c.liquido ? C_AGUA : 0; kA[i] = c.kA || 0;
        cont[i] = c.liquido ? cuerpos.findIndex((q) => q.id === c.contenedor) : -1;
        cuAire[i] = ar.cuenta(LIBRO_E, i, iAmb, 2); cuRad[i] = ar.cuenta(LIBRO_E, i, iAmb, 3); cuFlama[i] = ar.cuenta(LIBRO_E, iFlama, i, 4);
        if (liq[i]) {
          cuVapE[i] = ar.cuenta(LIBRO_E, i, iAmb, 5); cuVapM[i] = ar.cuenta(LIBRO_M, i, iAmb, 5);
          cuResE[i] = ar.cuenta(LIBRO_E, i, iAmb, 6); cuResM[i] = ar.cuenta(LIBRO_M, i, iAmb, 6);
          cuSeco[i] = ar.cuenta(LIBRO_E, i, cont[i], 7);
        }
      }
      for (let k = 0; k < nK; k++) {
        kDe[k] = cuerpos.findIndex((q) => q.id === mesa.contactos[k][0]); kA_[k] = cuerpos.findIndex((q) => q.id === mesa.contactos[k][1]);
        cuK[k] = ar.cuenta(LIBRO_E, kDe[k], kA_[k], 1);
      }
      for (let i = 0; i < n; i++) if (liq[i]) for (let j = 0; j < n; j++) if (liq[j] && j !== i) {
        cuVerE.set(i * n + j, ar.cuenta(LIBRO_E, i, j, 8)); cuVerM.set(i * n + j, ar.cuenta(LIBRO_M, i, j, 8));
      }
    },
    iniciar(ctx, e) {
      casE = ctx.oCas + LIBRO_E * N; casM = ctx.oCas + LIBRO_M * N; oCam = ctx.oCam; oExt = ctx.oExt; oCuar = ctx.oCuar;
      oP = oCam + oP * N; oT = oCam + oT * N; oHirv = oCam + oHirv * N; oRacha = oCam + oRacha * N; oEv = oCam + oEv * N; oG = oExt + oG;
      for (let i = 0; i < n; i++) {
        const c = cuerpos[i], m = c.liquido ? c.agua_kg : 0;
        e[casM + i] = m; e[casE + i] = (Cf[i] + m * cl[i]) * (c.T_K - T_REF); e[oT + i] = c.T_K;
      }
      for (let k = 0; k < nK; k++) e[oG + k] = mesa.contactos[k][2];
    },
    T: (e, i) => e[oT + i], potencia: (e, i) => e[oP + i], hierve: (e, i) => e[oEv + i] === 1,

    paso(ctx, e, dt) {
      const cq = ctx.colaCu, qq = ctx.colaQ, idt = 1 / dt; let nq = 0;
      // 1. capacidad y temperatura de cada nodo, derivadas de su entalpía y su composición
      for (let i = 0; i < n; i++) {
        act[i] = 0; md[i] = 0; Gr[i] = 0;
        if (e[oCuar + i]) continue;
        const m = liq[i] ? e[casM + i] : 0, c = Cf[i] + m * cl[i];
        C[i] = c;
        if (c !== c) { e[oT + i] = c; continue; }                 // dato roto: el invariante lo atrapa
        if (!(c > 0)) { e[oT + i] = e[oT + cont[i]]; continue; }  // contenido seco y sin sólidos: no es un nodo
        const t = T_REF + e[casE + i] / c;
        T[i] = t; act[i] = 1;
        Gr[i] = SIGMA * eA[i] * (t * t + Ta * Ta) * (t + Ta);     // radiación siempre encendida, linealizada (E5)
        if (liq[i] && m > 0) {
          if (!e[oHirv + i] && kA[i] > 0) { tmp[0] = LN10 * (ANT_A - ANT_B / (t + ANT_C)); expEn(tmp, 0); const d = kA[i] * (tmp[0] - pvAire); if (d > 0) md[i] = d; }   // evaporación sin hervir
        } else e[oHirv + i] = 0;
      }
      // 2. red completa, Euler implícito. Los nodos que hierven van fijos en T_eb; si otro llega a T_eb, se fija y se repite
      for (let pase = 0; pase < 3; pase++) {
        A.fill(0);
        for (let i = 0; i < n; i++) {
          fijo[i] = !act[i] || e[oHirv + i] ? 1 : 0;
          if (fijo[i]) { A[i * n + i] = 1; b[i] = e[oHirv + i] ? Teb : 0; }
          else { const g = Ga[i] + Gr[i]; A[i * n + i] = C[i] * idt + g; b[i] = C[i] * idt * T[i] + g * Ta + e[oP + i] - md[i] * LV_AGUA; }
        }
        for (let k = 0; k < nK; k++) {
          const g = e[oG + k]; if (g === 0) continue;
          const p = kDe[k], q = kA_[k]; if (!act[p] || !act[q]) continue;
          if (!fijo[p]) { A[p * n + p] += g; if (fijo[q]) b[p] += g * Teb; else A[p * n + q] -= g; }
          if (!fijo[q]) { A[q * n + q] += g; if (fijo[p]) b[q] += g * Teb; else A[q * n + p] -= g; }
        }
        for (let j = 0; j < n; j++) {                              // Cholesky: A = L Lᵀ (triángulo inferior)
          const jn = j * n; let d = A[jn + j];
          for (let k = 0; k < j; k++) { const l = A[jn + k]; d -= l * l; }
          d = Math.sqrt(d); A[jn + j] = d; const inv = 1 / d;
          for (let i = j + 1; i < n; i++) { const im = i * n; let s = A[im + j]; for (let k = 0; k < j; k++) s -= A[im + k] * A[jn + k]; A[im + j] = s * inv; }
        }
        for (let i = 0; i < n; i++) { const im = i * n; let s = b[i]; for (let k = 0; k < i; k++) s -= A[im + k] * x[k]; x[i] = s / A[im + i]; }
        for (let i = n - 1; i >= 0; i--) { let s = x[i]; for (let k = i + 1; k < n; k++) s -= A[k * n + i] * x[k]; x[i] = s / A[i * n + i]; }
        let cambio = false;
        for (let i = 0; i < n; i++) if (liq[i] && act[i] && !fijo[i] && e[casM + i] > 0 && x[i] > Teb) { e[oHirv + i] = 1; md[i] = 0; cambio = true; }
        if (!cambio) break;
      }
      // 3. asientos: cada flujo sale de la temperatura NUEVA y pasa por el libro
      for (let k = 0; k < nK; k++) {
        const g = e[oG + k]; if (g === 0) continue;
        const p = kDe[k], q = kA_[k]; if (!act[p] || !act[q]) continue;
        cq[nq] = cuK[k]; qq[nq++] = g * (x[p] - x[q]) * dt;
      }
      for (let i = 0; i < n; i++) {
        if (!act[i]) continue;
        const d = x[i] - Ta;
        cq[nq] = cuAire[i]; qq[nq++] = Ga[i] * d * dt; cq[nq] = cuRad[i]; qq[nq++] = Gr[i] * d * dt;
        const p = e[oP + i]; if (p !== 0) { cq[nq] = cuFlama[i]; qq[nq++] = p * dt; }
      }
      ctx.nCola[0] = nq; ctx.asentar(); nq = 0;
      // 4. vapor: lo que sobra de entalpía en el que hierve, o la evaporación de superficie. m y h llevan aquí la misma
      // cuenta que harán las casillas al asentar (misma resta, mismos bits)
      for (let i = 0; i < n; i++) {
        if (!(act[i] && liq[i])) continue;
        let m = e[casM + i], h = e[casE + i];
        if (m > 0) {
          let dm = 0, hv = 0;
          if (e[oHirv + i]) {
            const exceso = h - C[i] * dTeb;
            if (exceso > 0) { dm = exceso / LV_AGUA; hv = cl[i] * dTeb + LV_AGUA; } else e[oHirv + i] = 0;
          } else if (md[i] > 0) { dm = md[i] * dt; hv = cl[i] * (T[i] - T_REF) + LV_AGUA; }
          if (dm > 0) { if (dm > m) dm = m; const qe = dm * hv; cq[nq] = cuVapM[i]; qq[nq++] = dm; cq[nq] = cuVapE[i]; qq[nq++] = qe; m = m - dm; h = h - qe; }
          if (m < M_MIN) {                                      // casi seco: el residuo sale con su asiento (R10)
            if (m > 0) { const tl = T_REF + h / (Cf[i] + m * cl[i]), qe = m * cl[i] * (tl - T_REF); cq[nq] = cuResM[i]; qq[nq++] = m; cq[nq] = cuResE[i]; qq[nq++] = qe; h = h - qe; }
            if (Cf[i] === 0) { cq[nq] = cuSeco[i]; qq[nq++] = h; }  // sin sólidos: lo que quede de entalpía pasa al recipiente
            e[oHirv + i] = 0; ctx.emitir(EV_SE_SECA, i, true);
          }
        }
        // eventos de umbral con histéresis: 4 pasos seguidos para «hierve», 20 para «deja de hervir» (R4)
        const r = e[oRacha + i];
        if (e[oHirv + i]) { const q = r > 0 ? r + 1 : 1; e[oRacha + i] = q; if (!e[oEv + i] && q >= 4) { e[oEv + i] = 1; ctx.emitir(EV_HIERVE, i, true); } }
        else { const q = r < 0 ? r - 1 : -1; e[oRacha + i] = q; if (e[oEv + i] && q <= -20) { e[oEv + i] = 0; ctx.emitir(EV_DEJA_DE_HERVIR, i, false); } }
      }
      if (nq) { ctx.nCola[0] = nq; ctx.asentar(); }
      // 5. la temperatura que se lee es siempre la derivada de la entalpía confirmada
      for (let i = 0; i < n; i++) if (act[i]) { const c = Cf[i] + (liq[i] ? e[casM + i] * cl[i] : 0); e[oT + i] = c > 0 ? T_REF + e[casE + i] / c : e[oT + cont[i]]; }
    },
    // invariantes propios: temperatura finita y dentro del rango declarado
    revisar(ctx, e, malos) {
      let k = 0;
      for (let i = 0; i < n; i++) { if (e[oCuar + i]) continue; const t = e[oT + i]; if (!(t >= T_MIN && t <= T_MAX)) { if (!malos[i]) malos[i] = 1; k++; } }
      return k;
    },
    // ¿quién causó la falla? primero los datos de entrada rotos; si no, los que se salieron de rango
    culpables(ctx, e, malos, out) {
      let k = 0; const fin = (v) => v - v === 0;
      for (let i = 0; i < n; i++) { if (e[oCuar + i]) continue; if (!fin(Cf[i]) || !fin(Ga[i]) || !fin(eA[i]) || !fin(e[oP + i]) || Cf[i] < 0) out[k++] = i; }
      if (k) return k;
      for (let q = 0; q < nK; q++) if (!fin(e[oG + q]) || e[oG + q] < 0) { if (!e[oCuar + kDe[q]]) out[k++] = kDe[q]; }
      if (k) return k;
      // de los que se salieron de rango, solo el peor: los vecinos se salieron por su culpa. Si no basta, el paso se
      // repite y sale el siguiente (uno por intento, en orden fijo)
      let peor = -1, cuanto = 0;
      for (let i = 0; i < n; i++) { if (e[oCuar + i]) continue; const t = e[oT + i]; if (fin(t)) { const d = t < T_MIN ? T_MIN - t : t - T_MAX; if (d > cuanto) { cuanto = d; peor = i; } } }
      if (peor >= 0) out[k++] = peor;
      return k;
    },
    // lo que la mano puede hacer (la bitácora guarda tipo, a, b y v con su número de paso)
    acciones: [
      (ctx, e, a, b, v) => { e[oP + a] = v; },                                 // AC_FLAMA: watts que llegan al cuerpo a
      (ctx, e, a, b, v) => { e[oG + a] = v; },                                 // AC_CONTACTO: conductancia del contacto a (0 = levantado)
      (ctx, e, a, b, v) => {                                                   // AC_VERTER: v kg del contenido a al contenido b
        const m = e[casM + a]; if (!(m > 0)) return;
        const t = T_REF + e[casE + a] / (Cf[a] + m * cl[a]);
        ctx.mover(cuVerM.get(a * n + b), v); ctx.mover(cuVerE.get(a * n + b), ctx.movido[0] * cl[a] * (t - T_REF));
      },
      (ctx, e, a, b, v) => { Cf[a] = v; },                                     // AC_ROMPER (solo pruebas): estropea un dato de la mesa
      () => { throw new Error("falla provocada en el módulo"); },             // AC_LANZAR (solo pruebas)
    ],
  };
  return mod;
}
