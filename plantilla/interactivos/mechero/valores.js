// Lo que el quemador comparte con las páginas que lo usan y no necesita el resto de su código (separación lo lee al abrir).
export const CALOR = { quema: 49, aviso: 44 };   // la piel se quema desde 49 °C; desde 44 °C ya se siente caliente y se avisa
export const TIBIO = "Todavía se siente caliente: espera a que se enfríe un poco más.";
// la mano al girar la llave o el collarín (0 a 90°): gira la muñeca; el brazo solo se mece 45° y nunca entra por arriba
export const giroMuneca = (grados) => (grados / 2 - 22.5) * Math.PI / 180;
export const LLAVE_0 = 8;           // ° de la palanca sin gas (verificar con la llave de la escuela)
// s que arde un cerillo. CALIBRACIÓN: no hay fuente firme (23 dic); da tiempo de hacerlo bien. Al alumno solo se le dice «unos segundos»
export const VIDA_CERILLO = 18;
// lo que se dice con gas sin flama: lo mismo que contenido/por-que/mechero.json («huele_a_gas»)
export const GAS = {
  huele: "Huele a gas: avisa a tu maestro. No prendas ni apagues nada. Cierra la llave si es seguro, y sal si sigue oliendo.",
  ventila: "La llave ya está cerrada, pero todavía hay gas. Espera a que se ventile y no prendas nada.",
  listo: "Ya se ventiló. Empieza otra vez: primero el cerillo encendido y luego el gas.",
};
const REENCIENDE = "La flama se apagó. Enciende otra vez: cerillo encendido a la boca del tubo y luego el gas.";
// Guíame con gas (mechero, separación y termómetro): si salió gas sin flama, con cualquier apertura, ningún paso avanza hasta
// cerrar y ventilar. Entre «gas» y «apagar» se necesita flama: si se apagó, el paso pide otro cerillo.
export function conGas(pasos) {
  const de = pasos.findIndex((p) => p.id === "gas"), a = pasos.findIndex((p) => /(^|_)apagar$/.test(p.id));
  return pasos.map((p, k) => {
    const sinFlama = (s) => k > de && k < a && p.control && !p.pide && !s.encendido;
    const de0 = (x, s) => (typeof x === "function" ? x(s) : x);
    return { ...p, hecho: (s) => { const h = p.hecho(s); return h && !s.huele_a_gas; },   // primero hecho(): los «durante N s» llevan su cuenta ahí
      texto: (s) => (s.huele_a_gas ? (s.llave > 0 ? GAS.huele : GAS.ventila) : sinFlama(s) ? REENCIENDE : de0(p.texto, s)),
      control: (s) => (s.huele_a_gas ? (s.llave > 0 ? "gas" : null) : (p.id === "gas" && !s.encendido) || sinFlama(s) ? (s.cerillo === "encendido_en_la_boca" ? "gas" : "cerillo") : de0(p.control, s)) };
  });
}
export const INICIAL = { llave: 0, collarin: 0, cerillo: "guardado", encendido: false, gas_suelto_s: 0, tipo_de_flama: "apagada",
  tubo_caliente: false, llamarada: false, huele_a_gas: false, cerillo_consumido: false, flama_calada: false, flama_sopla: false, quemadura: false };
