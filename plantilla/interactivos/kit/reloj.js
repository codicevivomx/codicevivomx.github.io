// Reloj acelerado (pedido de C, termómetro 8 dic: «8 s = 1 min»): las esperas largas de una práctica (calentar,
// enfriar, que se asiente) corren más rápido y en pantalla se ven los minutos de la práctica, no los segundos reales.
// Avanza con el tiempo real de los cuadros (igual en un cel lento) y se puede pausar. ?reloj=<s por minuto> en el enlace
// lo cambia (pruebas: ?reloj=1 hace un minuto en 1 s).
//
//   import { crearReloj } from "../kit/reloj.js";
//   const R = crearReloj({ segPorMin: 8 });     // 8 s reales = 1 min de la práctica
//   // en cada cuadro: R.cuadro(dt)  (dt en ms reales) → minutos de la práctica que pasaron en este cuadro
//   R.minutos · R.texto() → «3:45» · R.pausar() · R.seguir() · R.reiniciar() · R.corriendo · R.factor (veces más rápido)
export function crearReloj({ segPorMin = 8, buscar = globalThis.location?.search || "" } = {}) {
  const pedido = +new URLSearchParams(buscar).get("reloj");
  const spm = pedido > 0 ? pedido : segPorMin;
  const R = {
    segPorMin: spm, factor: 60 / spm, minutos: 0, corriendo: true,
    cuadro(dt) {
      if (!R.corriendo || !(dt > 0)) return 0;
      const d = Math.min(dt, 250) / 1000 / spm;          // un cuadro trabado (pestaña oculta) no adelanta minutos de golpe
      R.minutos += d; return d;
    },
    texto(min = R.minutos) { const s = Math.floor(min * 60 + 1e-6); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; },
    pausar() { R.corriendo = false; }, seguir() { R.corriendo = true; }, reiniciar() { R.minutos = 0; },
    // cuántos segundos reales faltan para que pasen «min» minutos de la práctica (para avisos: «en 8 s verás…»)
    segundosReales(min) { return min * spm; },
  };
  return R;
}
