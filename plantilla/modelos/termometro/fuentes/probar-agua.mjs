// probar-agua.mjs — el vaso del termómetro con el Ollin de verdad, sin navegador ni turno: calentar, hervir, evaporar, hielo y cambiar de vaso.
//   node plantilla/modelos/termometro/fuentes/probar-agua.mjs
const I = new URL("../../../interactivos/", import.meta.url), trae = (/** @type {string} */ f, o = {}) => import(new URL(f, I).href, o);
const { crearMundo } = await trae("kit/ollin/nucleo.js"), { termico } = await trae("kit/ollin/termico.js"), { crearAgua } = await trae("termometro/agua.js"), { ambienteDeAltitud } = await trae("kit/ollin/ambiente.js");
const calibracion = (await trae("kit/ollin/datos/calibracion.json", { with: { type: "json" } })).default, HIERVE = ambienteDeAltitud(2240).ebullicion_C;
let mal = 0; const anota = (/** @type {boolean} */ si, /** @type {string} */ q) => { console.log(si ? "ok   " : "MAL  ", q); if (!si) mal++; };
const OL = crearMundo({ modulos: [termico], calibracion, semilla: 1 }); OL.flama("mechero", { gas: "lp", llave_grados: 0, collarin_grados: 0, encendida: false });
const A = crearAgua(OL, { altitud_m: 2240, aire_C: 23, boca: () => [0, 0.149, 0] }); A.poner([0, 0.211, 0]);
const flama = (/** @type {boolean} */ si) => { OL.flama("mechero", { llave_grados: si ? 90 : 0, collarin_grados: 60, encendida: si, boca_m: [0, 0.149, 0] }); OL.darPasos(1); }, T = () => A.ver().temperatura_liquido_C;

A.llenar({ agua_g: 200, temperatura_C: 20 }); anota(Math.abs(T() - 20) < 0.05 && Math.round(A.ver().nivel_mL) === 200, `200 mL a 20 °C (${T().toFixed(2)} °C, ${A.ver().nivel_mL.toFixed(1)} mL)`);
flama(true); let min = 0; while (!A.ver().hierve && min < 20) { A.saltar(30); min += 0.5; } anota(min >= 4 && min <= 8, `hierve a los ${min} min`);
anota(Math.abs(T() - HIERVE) < 0.05, `y lo hace a ${T().toFixed(2)} °C, como dice el lugar (${HIERVE.toFixed(2)})`);
const n0 = A.ver().nivel_mL; A.saltar(180); anota(Math.abs(T() - HIERVE) < 0.05 && A.ver().nivel_mL < n0 - 5, `tres minutos después marca igual y el nivel bajó ${(n0 - A.ver().nivel_mL).toFixed(0)} mL`);
A.llenar({ agua_g: 200, temperatura_C: 23 }); anota(OL.ver("mechero").encendida && Math.abs(T() - 23) < 0.3, "otro vaso con la flama prendida: el agua es nueva y la flama sigue"); A.saltar(60); anota(T() > 33, `y esa flama lo calienta: ${T().toFixed(1)} °C al minuto`); flama(false);
for (const C of [17, 40, 83]) { A.llenar({ agua_g: 200, temperatura_C: C }); const a = T(); A.saltar(3); anota(Math.abs(a - C) < 0.1 && Math.abs(T() - a) < 0.2, `a ${C} °C, el vaso no le quita varios grados de golpe (${(T() - a).toFixed(2)} en 3 s)`); }
A.llenar({ agua_g: 100, hielo_g: 100, temperatura_C: 0 }); A.saltar(300); anota(T() < 0.5 && A.ver().hielo_g > 70, `hielo sin flama, 5 min: ${T().toFixed(2)} °C`);
const sube = (/** @type {number} */ mueve) => { A.llenar({ agua_g: 100, hielo_g: 100, temperatura_C: 0 }); flama(true); A.revolver(mueve); A.saltar(60); const t = T(); flama(false); return t; }, quieta = sube(0), movida = sube(1);
anota(quieta > 1 && quieta < 10 && movida < quieta - 1, `hielo con flama, 1 min: ${quieta.toFixed(1)} °C quieta y ${movida.toFixed(1)} °C si se mueve`);
A.llenar(); anota(A.ver().nivel_mL === 0, "vaciar deja el vaso vacío"); A.servir(50, 20); A.servir(50, 20); anota(Math.round(A.ver().nivel_mL) === 100, "dos toques sirven 100 mL");
console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
