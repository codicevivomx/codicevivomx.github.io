// Ollin · PROTOTIPO · pruebas y medidas, iguales en node y en el navegador (medir.mjs y medir.html las llaman).
import { crearMundo, EV_FALLA } from "./nucleo.js";
import { crearTermico, MOTIVOS, LIBRO_E, LIBRO_M, T_REF, C_AGUA, LV_AGUA, AC_FLAMA, AC_VERTER, AC_ROMPER, AC_LANZAR, EV_HIERVE, EV_SE_SECA } from "./termico.js";
import { mesaSeparacion, bitacoraSeparacion, mesaLibre, bitacoraLibre } from "./mesas.js";
import { expPropia, expEn, expNativaEn, huellaF64 } from "./mates.js";

export function mundo(mesa, bitacora, op = {}) {
  const mod = crearTermico(mesa, op.exp || expEn);
  const entidades = [...mesa.cuerpos.map((c) => ({ id: c.id })), { id: "ambiente", deposito: true }, { id: "flama", deposito: true }, { id: "cuarentena", deposito: true }];
  const M = crearMundo({ entidades, libros: [{ id: "energia_J" }, { id: "masa_agua_kg", noNegativo: true }], motivos: MOTIVOS, modulo: mod, ...op });
  if (bitacora) M.programar(bitacora);
  M.mod = mod; return M;
}
const separacion = (op) => mundo(mesaSeparacion(), bitacoraSeparacion(), op);
const PASOS = 100000;

// --- 1. conservación de energía y de masa en 100 000 pasos
export function conservacion() {
  const M = separacion(); let peorE = 0, peorM = 0;
  for (let k = 0; k < PASOS / 1000; k++) { M.darPasos(1000); const a = M.auditar(); if (a[0].relativo > peorE) peorE = a[0].relativo; if (a[1].relativo > peorM) peorM = a[1].relativo; }
  const fin = M.auditar(), simple = M.auditar(undefined, false);
  const S = separacion({ compensar: false }); S.darPasos(PASOS); const sin = S.auditar();
  return {
    pasos: M.paso, eventos: M.eventos, fallas: M.fallas,
    energia: { error_J: fin[0].error, escala_J: fin[0].escala, relativo: fin[0].relativo, peor_relativo: peorE },
    masa: { error_kg: fin[1].error, escala_kg: fin[1].escala, relativo: fin[1].relativo, peor_relativo: peorM },
    sin_compensar: { energia_relativo: sin[0].relativo, masa_relativo: sin[1].relativo, solo_casillas_energia: simple[0].relativo },
    final: { capsula_K: M.mod.T(M.estado, 4), agua_capsula_kg: M.casilla(LIBRO_M, 5), agua_vaso_kg: M.casilla(LIBRO_M, 7), al_ambiente_kg: M.casilla(LIBRO_M, 12) },
  };
}

// --- 2. determinismo: misma huella con 1 paso por cuadro, con 200, con cuadros irregulares y tras guardar y cargar
export function determinismo(exp) {
  const op = exp ? { exp } : {};
  const A = separacion(op); A.factor = 1; while (A.paso < PASOS) A.cuadro(50);
  const B = separacion(op); B.factor = 40; while (B.paso < PASOS) B.cuadro(250);
  let s = 7; const az = () => { s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff; return s / 0x80000000; };
  const C = separacion(op); C.factor = 13; while (C.paso < PASOS) { C.cuadro(4 + 60 * az()); if (C.paso > PASOS) break; }
  const C2 = separacion(op); C2.darPasos(C.paso);                       // C pudo pasarse unos pasos: se compara en su mismo paso
  const D = separacion(op); D.darPasos(37123); const txt = D.guardar();
  const D2 = separacion(op); D2.cargar(txt); const idaVuelta = D2.huella() === D.huella(); D2.darPasos(PASOS - 37123);
  const h = A.huella();
  return { huella: h, uno_por_cuadro: h, doscientos_por_cuadro: B.huella(), cuadros_irregulares: C.huella() === C2.huella(),
    guardar_y_cargar: idaVuelta && D2.huella() === h, bytes_guardado: txt.length, igual: B.huella() === h && C.huella() === C2.huella() && idaVuelta && D2.huella() === h };
}

// --- 3. cuarentena sin romper vecinos
export function cuarentena() {
  const casos = [
    ["potencia NaN en el termómetro", { paso: 5000, tipo: AC_FLAMA, a: 11, b: 0, v: NaN }, 11],
    ["1e12 W en el agitador (se sale de rango)", { paso: 5000, tipo: AC_FLAMA, a: 8, b: 0, v: 1e12 }, 8],
    ["capacidad NaN en el papel", { paso: 5000, tipo: AC_ROMPER, a: 10, b: 0, v: NaN }, 10],
  ];
  const ref = separacion(); ref.darPasos(20000);
  const r = [];
  for (const [nombre, falla, quien] of casos) {
    const M = mundo(mesaSeparacion(), [...bitacoraSeparacion(), falla]); let lanzo = false;
    try { M.darPasos(20000); } catch { lanzo = true; }
    const a = M.auditar(); let aislados = 0, finitos = true, difMax = 0;
    for (let i = 0; i < 12; i++) { if (M.enCuarentena(i)) aislados++; else { const t = M.mod.T(M.estado, i); if (!(t > 200 && t < 2000)) finitos = false; const d = Math.abs(t - ref.mod.T(ref.estado, i)); if (d > difMax) difMax = d; } }
    let avisos = 0; for (let k = 0; k < M.eventos; k++) if (M.evento(k).tipo === EV_FALLA) avisos++;
    r.push({ caso: nombre, lanzo, aislados, aislado_correcto: M.enCuarentena(quien), avisos, vecinos_finitos: finitos, pasos: M.paso, apagado: M.apagado,
      energia_relativo: a[0].relativo, masa_relativo: a[1].relativo, vecinos_cambio_max_K: difMax,
      pasa: !lanzo && aislados === 1 && M.enCuarentena(quien) && avisos === 1 && finitos && M.paso === 20000 && !M.apagado && a[0].relativo <= 1e-9 && a[1].relativo <= 1e-9 });
  }
  { // el módulo lanza un error: se apaga, la página no se entera con una excepción y los libros siguen cuadrando
    const M = mundo(mesaSeparacion(), [...bitacoraSeparacion(), { paso: 5000, tipo: AC_LANZAR, a: 0, b: 0, v: 0 }]); let lanzo = false;
    try { M.darPasos(20000); } catch { lanzo = true; }
    const a = M.auditar();
    r.push({ caso: "el módulo lanza un error", lanzo, apagado: M.apagado, pasos: M.paso, energia_relativo: a[0].relativo, masa_relativo: a[1].relativo,
      pasa: !lanzo && M.apagado && M.paso === 20000 && a[0].relativo <= 1e-9 && a[1].relativo <= 1e-9 });
  }
  return r;
}

// --- 4. cuentas a mano (comprueban que el integrador nuevo hace lo que dice el documento)
export function cuentasAMano() {
  const amb = { temperatura_K: 293.15, presion_bar: 1.01325, humedad: 0.4 }, r = [];
  const nodo = (id, C, T_K, G_aire = 0) => ({ id, C, G_aire, eA: 0, T_K });
  const agua = (id, contenedor, kg, T_K) => ({ id, liquido: true, contenedor, agua_kg: kg, C: 0, G_aire: 0, eA: 0, kA: 0, T_K });
  { // E1 caso 1: vidrio 16.8 J/K a 100 °C con 41.86 J/K a 20 °C, G = 6 W/K, 10 s
    const M = mundo({ ambiente: amb, cuerpos: [nodo("a", 16.8, 373.15), nodo("b", 41.86, 293.15)], contactos: [["a", "b", 6]] });
    M.darPasos(200); const Ta = M.mod.T(M.estado, 0) - T_REF, Tb = M.mod.T(M.estado, 1) - T_REF, eq = (16.8 * 100 + 41.86 * 20) / 58.66;
    const Cr = 16.8 * 41.86 / 58.66, d = 80 * Math.exp(-6 * 10 / Cr), xa = eq + d * 41.86 / 58.66, xb = eq - d * 16.8 / 58.66;
    r.push({ prueba: "dos cuerpos, 10 s (E1)", sale: [Ta, Tb], exacto: [xa, xb], error_energia_J: M.auditar()[0].error, pasa: Math.abs(Ta - xa) < 0.05 && Math.abs(Tb - xb) < 0.05 && Math.abs(M.auditar()[0].error) < 1e-9 });
  }
  { // E1 caso 2 (rígido): cobre 7.7 J/K a 127 °C y agua 209.3 J/K a 27 °C, G = 3900 W/K, un paso
    const M = mundo({ ambiente: amb, cuerpos: [nodo("cu", 7.7, 400.15), nodo("ag", 209.3, 300.15)], contactos: [["cu", "ag", 3900]] });
    M.darPasos(1); const sube = M.mod.T(M.estado, 1) - 300.15;
    r.push({ prueba: "lámina de cobre y agua, un paso (E1, R8)", sale: sube, exacto: 100 * 7.7 / 217, error_energia_J: M.auditar()[0].error, pasa: sube > 3.3 && sube < 3.56 && Math.abs(M.auditar()[0].error) < 1e-9 });
  }
  { // §5.1 y §5.2: 10 g de agua con 250 W, sin pérdidas: llega a hervir y se seca
    const M = mundo({ ambiente: amb, cuerpos: [nodo("tubo", 16.8, 293.15), agua("liq", "tubo", 0.010, 293.15)], contactos: [] }, [{ paso: 0, tipo: AC_FLAMA, a: 1, b: 0, v: 250 }]);
    const Teb = M.mod.Teb, tH = 0.010 * C_AGUA * (Teb - 293.15) / 250, tS = tH + 0.010 * LV_AGUA / 250;
    M.darPasos(4000); let pH = -1, pS = -1; for (let k = 0; k < M.eventos; k++) { const e = M.evento(k); if (e.tipo === EV_HIERVE && pH < 0) pH = e.paso; if (e.tipo === EV_SE_SECA) pS = e.paso; }
    // «hierve» se emite con 4 pasos de histéresis: 0.2 s después de llegar a T_eb
    r.push({ prueba: "10 g de agua a 250 W: hierve y se seca (§5.1, §5.2)", sale_s: [pH * 0.05, pS * 0.05], a_mano_s: [tH, tS], Teb_K: Teb,
      pasa: Math.abs(pH * 0.05 - tH) <= 0.25 + 0.001 * tH && Math.abs(pS * 0.05 - tS) <= 0.05 + 0.001 * tS && Math.abs(M.casilla(LIBRO_M, 2) - 0.010) < 1e-15 });
  }
  { // §5.5: enfriamiento de Newton, τ = 240 s, de 100 °C con aire a 20 °C
    const M = mundo({ ambiente: amb, cuerpos: [nodo("v", 240, 373.15, 1)], contactos: [] }); M.darPasos(4800);
    const T = M.mod.T(M.estado, 0) - T_REF, ex = 20 + 80 * Math.exp(-1);
    r.push({ prueba: "enfriamiento de Newton a los 240 s (§5.5)", sale: T, exacto: ex, pasa: Math.abs(T - ex) < 0.001 * ex });
  }
  { // §5.7: 100 g a 80 °C + 100 g a 20 °C
    const M = mundo({ ambiente: amb, cuerpos: [nodo("v1", 1e-9, 293.15), agua("a", "v1", 0.1, 353.15), nodo("v2", 1e-9, 293.15), agua("b", "v2", 0.1, 293.15)], contactos: [] },
      [{ paso: 0, tipo: AC_VERTER, a: 1, b: 3, v: 0.1 }]);
    M.darPasos(2); const T = M.mod.T(M.estado, 3) - T_REF;
    r.push({ prueba: "mezclar 100 g a 80 °C con 100 g a 20 °C (§5.7)", sale: T, exacto: 50, pasa: Math.abs(T - 50) < 1e-9 });
  }
  return r;
}

// --- 5. ¿Math.exp da lo mismo que la exponencial propia? ¿y lo mismo en todos los motores?
export function exponencial() {
  const n = 200001, propia = new Float64Array(n), nativa = new Float64Array(n); let distintos = 0, peor = 0;
  for (let i = 0; i < n; i++) {
    const x = -40 + 80 * i / (n - 1); propia[i] = expPropia(x); nativa[i] = Math.exp(x);
    if (propia[i] !== nativa[i]) { distintos++; const d = Math.abs(propia[i] - nativa[i]) / nativa[i]; if (d > peor) peor = d; }
  }
  return { puntos: n, distintos_de_Math_exp: distintos, peor_diferencia_relativa: peor, huella_propia: huellaF64(propia), huella_Math_exp: huellaF64(nativa) };
}

// --- 6. costo por paso. ahora() en ms. Bloques de pasos seguidos (lo que hace un cuadro con el tiempo acelerado)
export function costo(ahora, { mesa = "a", bloques = 200, porBloque = 500, ...op } = {}) {
  const hacer = () => mesa === "a" ? separacion(op) : mundo(mesaLibre(), bitacoraLibre(), op);
  { const C = hacer(); C.darPasos(20000); }                                // calentar el compilador
  const M = hacer(), us = new Float64Array(bloques);
  for (let k = 0; k < bloques; k++) { const t0 = ahora(); M.darPasos(porBloque); us[k] = (ahora() - t0) * 1000 / porBloque; }
  const o = Array.from(us).sort((a, b) => a - b);
  return { mesa, pasos: bloques * porBloque, por_bloque: porBloque, mediana_us: o[bloques >> 1], p95_us: o[Math.floor(bloques * 0.95)], max_us: o[bloques - 1],
    bloque_mas_lento_ms: o[bloques - 1] * porBloque / 1000, huella: M.huella() };
}

export function todo(ahora, { rapido = false } = {}) {
  const r = { motor: "", pruebas: {}, costo: {} };
  r.pruebas.cuentas = cuentasAMano();
  r.pruebas.conservacion = conservacion();
  r.pruebas.determinismo = determinismo();
  r.pruebas.determinismo_con_Math_exp = determinismo(expNativaEn).huella;
  r.pruebas.cuarentena = cuarentena();
  r.pruebas.exponencial = exponencial();
  r.costo.a = costo(ahora, { mesa: "a" });
  r.costo.a_depuracion = costo(ahora, { mesa: "a", auditarCada: 1 });
  r.costo.a_sin_transaccion = costo(ahora, { mesa: "a", transaccion: false });
  r.costo.a_sin_auditoria = costo(ahora, { mesa: "a", auditarCada: 1e9 });
  r.costo.a_sin_compensar = costo(ahora, { mesa: "a", compensar: false });
  if (!rapido) r.costo.b = costo(ahora, { mesa: "b", bloques: 100, porBloque: 200 });
  return r;
}
