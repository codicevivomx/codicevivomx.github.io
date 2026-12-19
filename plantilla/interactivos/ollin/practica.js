// Ollin · práctica de referencia: la misma mesa y las mismas acciones en node (probar-ollin.mjs) y en el navegador
// (esta página de prueba). Su huella tiene que salir idéntica, bit a bit, en todo aparato.
// Números de prueba: no son datos de ninguna pieza.
export const PASOS_PRACTICA = 8000;
/** @param {any} calibracion */
export function calibracionDePrueba(calibracion) {
  const c = structuredClone(calibracion);
  c.ambiente = { presion_kPa: 101.325, temperatura_C: 20, humedad: 0.4, corriente: 0 };
  Object.assign(c.termico, { h_aire_W_m2K: 8, emisividad: 0.9, k_e_kg_s_m2_Pa: 5e-8 });
  return c;
}
/** @param {{ crearMundo: Function, termico: any, calibracion: any }} d @param {any} [op] @param {any[]} [extra] */
export function mesaDePrueba(d, op = {}, extra = []) {
  const M = d.crearMundo({ modulos: [d.termico, ...extra], calibracion: calibracionDePrueba(d.calibracion), depurar: true, ...op });
  M.objeto("vaso", { material: "vidrio", masa_g: 100, area_aire_cm2: 150, capacidad_mL: 250, area_mojada_cm2: 80, area_superficie_cm2: 30 });
  M.objeto("capsula", { material: "vidrio", masa_g: 85, area_aire_cm2: 60, capacidad_mL: 100, area_mojada_cm2: 40, area_superficie_cm2: 30 });
  M.objeto("tela", { material: "hierro", masa_g: 40, area_aire_cm2: 200 });
  M.poner("vaso", { agua_g: 100, solido_g: { sal: 20 } }).poner("capsula", { agua_g: 30, disuelto_g: { sal: 5 } });
  M.contacto("tela", "capsula", { area_cm2: 20 }).fuente("tela", { potencia_W: 200 });
  return M;
}
export const PASOS_CON_ACCION = [100, 700, 1500, 2500, 3000, 4000, 6000];
/** Lo que hace la mano en el paso k. @param {any} M @param {number} k */
export function guionDePrueba(M, k) {
  if (k === 100) M.fuente("tela", { potencia_W: 250 });
  if (k === 700) M.verter("vaso", "capsula", { masa_g: 20 });
  if (k === 1500) M.agitar("vaso", 1);
  if (k === 2500) M.soltar("tela", "capsula");
  if (k === 3000) M.contacto("tela", "capsula", { area_cm2: 20 });
  if (k === 4000) M.ambiente({ altitud_m: 0 });
  if (k === 6000) M.fuente("tela", { potencia_W: 0 });
}
/** Corre la práctica completa y regresa su huella y el peor error de los libros. @param {{ crearMundo: Function, termico: any, calibracion: any }} d */
export function huellaDePractica(d) {
  const M = mesaDePrueba(d, { depurar: false });
  for (let k = 0; k < PASOS_PRACTICA; k++) { guionDePrueba(M, k); M.darPasos(1); }
  return { huella: M.huella(), pasos: M.paso, fallas: M.fallas, libros: Math.max(...M.auditar().map((/** @type {any} */ a) => a.relativo)) };
}
