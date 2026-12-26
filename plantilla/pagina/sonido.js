// Pops sintetizados: no se baja ningún archivo. Apagado hasta que la persona lo prende.
const ESCALA = [0, 2, 4, 7, 9];               // pentatónica: caiga como caiga, suena afinado
export function crearPop() {
  let ctx = null, sale = null, activo = false, n = 0;
  const envolvente = (g, t, pico, dura) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(pico, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + dura); };
  function soplo(t, dura, filtro, frec, pico, destino) {
    const b = ctx.createBuffer(1, ctx.sampleRate * dura, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = b; f.type = filtro; f.frequency.value = frec; envolvente(g, t, pico, dura); s.connect(f).connect(g).connect(destino); s.start(t);
  }
  return {
    get activo() { return activo; },
    activar(si) {
      activo = si; if (!si) { ctx?.suspend(); return; }
      if (!ctx) { ctx = new AudioContext(); sale = ctx.createGain(); sale.gain.value = 0.5; sale.connect(ctx.destination); }
      ctx.resume();
    },
    /** lo que no se ve tampoco suena: al taparse la portada, el audio descansa sin que se apague el botón */
    duerme(si) { if (ctx && activo) si ? ctx.suspend() : ctx.resume(); },
    /** masa: lo pesado suena grave y largo; lo ligero, agudo y corto. */
    sonar(masa, grupo = 0, tapado = false) {
      if (!activo) return;
      const t = ctx.currentTime, dura = 0.08 + 0.12 * masa, tono = (170 + 470 * (1 - masa)) * 2 ** (ESCALA[n++ % 5] / 24 + grupo / 24);
      const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = tapado ? 420 : 9000; f.connect(sale);
      const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(tono * 0.7, t); o.frequency.exponentialRampToValueAtTime(tono * 1.9, t + 0.025); o.frequency.exponentialRampToValueAtTime(tono, t + dura);
      envolvente(g, t, 0.5, dura); o.connect(g).connect(f); o.start(t); o.stop(t + dura + 0.02);
      soplo(t, 0.03, "bandpass", 1800 + 2200 * (1 - masa), 0.35, f);
    },
    /** Piedra que se asienta: un golpe grave y sordo, sin globo. Es solo de la maqueta de Historia. */
    piedra(masa) {
      if (!activo) return; const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(), f = 118 - 46 * masa;
      o.type = "triangle"; o.frequency.setValueAtTime(f * 1.5, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.05); envolvente(g, t, 0.55, 0.2 + 0.1 * masa); o.connect(g).connect(sale); o.start(t); o.stop(t + 0.35);
      soplo(t, 0.09, "lowpass", 620, 0.4, sale); soplo(t + 0.03, 0.22, "bandpass", 1500, 0.05, sale);
    },
    tela() { if (activo) { soplo(ctx.currentTime, 0.5, "bandpass", 900, 0.25, sale); soplo(ctx.currentTime + 0.12, 0.4, "highpass", 2500, 0.08, sale); } },
  };
}
