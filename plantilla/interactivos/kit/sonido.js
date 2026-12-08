// Sonidos del microscopio, sintetizados con Web Audio (sin archivos). Arrancan apagados: el AudioContext se crea la
// primera vez que se toca el botón de sonido (los navegadores solo dejan sonar después de un toque).
// Ninguna información depende solo del sonido: cada sonido acompaña algo que también se ve (movimiento o aviso).
let ctx = null, maestro = null, ruido = null, zumbido = null, activo = false, luzPrendida = false;

export const sonidoActivo = () => activo;

export function alternarSonido() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    maestro = ctx.createGain();
    maestro.gain.value = 0;
    maestro.connect(ctx.destination);
    const n = ctx.sampleRate, b = ctx.createBuffer(1, n, n), d = b.getChannelData(0);    // 1 s de ruido blanco
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    ruido = b;
  }
  activo = !activo;
  if (activo) ctx.resume?.();
  maestro.gain.setTargetAtTime(activo ? 0.9 : 0, ctx.currentTime, 0.015);
  actualizarZumbido();
  return activo;
}

function anotar(nombre) { (window.__sonidos ||= []).push(nombre); }   // para las pruebas

// golpe de ruido filtrado: base de clics, trinquetes y vidrio
function golpe(t, { f = 2000, q = 3, dur = 0.03, gan = 0.4, tipo = "bandpass" } = {}) {
  const s = ctx.createBufferSource(), fil = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = ruido;
  fil.type = tipo; fil.frequency.value = f; fil.Q.value = q;
  g.gain.setValueAtTime(gan, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(fil).connect(g).connect(maestro);
  s.start(t, Math.random() * 0.5, dur + 0.02);
}
// tono que se apaga: cuerpo del clic y timbre del vidrio
function tono(t, { f = 800, dur = 0.06, gan = 0.2, forma = "sine" } = {}) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = forma; o.frequency.value = f;
  g.gain.setValueAtTime(gan, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(maestro);
  o.start(t); o.stop(t + dur + 0.02);
}
const listo = () => activo && ctx && ctx.state !== "closed";

export const sonar = {
  revolver() {                 // clic del resorte al encajar el objetivo
    if (!listo()) return; anotar("revolver");
    const t = ctx.currentTime;
    golpe(t, { f: 2600, q: 5, dur: 0.025, gan: 0.55 });
    tono(t, { f: 950, dur: 0.045, gan: 0.18, forma: "triangle" });
    golpe(t + 0.035, { f: 3400, q: 6, dur: 0.015, gan: 0.2 });
  },
  trinquete(fuerza = 0.5) {    // un diente del tornillo (más fuerte si se gira rápido)
    if (!listo()) return; anotar("trinquete");
    const t = ctx.currentTime;
    golpe(t, { f: 3200 + Math.random() * 600, q: 7, dur: 0.012, gan: 0.06 + 0.14 * Math.min(1, fuerza) });
  },
  interruptor() {              // clic del interruptor de balancín
    if (!listo()) return; anotar("interruptor");
    const t = ctx.currentTime;
    golpe(t, { f: 1800, q: 2, dur: 0.02, gan: 0.5 });
    tono(t, { f: 180, dur: 0.05, gan: 0.25 });
    golpe(t + 0.012, { f: 4200, q: 4, dur: 0.012, gan: 0.2 });
  },
  pinza() {                    // la pinza de resorte regresa y golpea la mordaza: clic metálico
    if (!listo()) return; anotar("pinza");
    const t = ctx.currentTime;
    golpe(t, { f: 3000, q: 4, dur: 0.02, gan: 0.5 });
    tono(t, { f: 1250, dur: 0.07, gan: 0.12, forma: "triangle" });
    golpe(t + 0.02, { f: 5200, q: 5, dur: 0.01, gan: 0.15 });
  },
  vidrio() {                   // laminilla de vidrio que se apoya sobre la platina de metal
    if (!listo()) return; anotar("vidrio");
    const t = ctx.currentTime;
    golpe(t, { f: 5200, q: 3, dur: 0.02, gan: 0.25, tipo: "highpass" });
    for (const [f, g, d] of [[2390, 0.07, 0.35], [3710, 0.05, 0.25], [5230, 0.035, 0.18], [6890, 0.02, 0.12]]) tono(t + 0.003, { f, dur: d, gan: g });
    golpe(t + 0.06, { f: 4600, q: 6, dur: 0.012, gan: 0.08 });       // un segundo toquecito al asentarse
  },
  crujido() {                  // el objetivo de 40× toca la laminilla: el vidrio cruje
    if (!listo()) return; anotar("crujido");
    const t = ctx.currentTime;
    for (let k = 0; k < 14; k++) {
      const dt = 0.02 * k + Math.random() * 0.025;
      golpe(t + dt, { f: 2500 + Math.random() * 4000, q: 1.5, dur: 0.01 + Math.random() * 0.02, gan: 0.15 + Math.random() * 0.3, tipo: "highpass" });
    }
    tono(t, { f: 3100, dur: 0.2, gan: 0.04 });
    tono(t + 0.05, { f: 4700, dur: 0.15, gan: 0.03 });
  },
  // ---- balanza y recipientes (kit v2)
  pesa() {                     // la pesa corrediza cae en su muesca: clic metálico corto y grave
    if (!listo()) return; anotar("pesa");
    const t = ctx.currentTime;
    golpe(t, { f: 1500, q: 4, dur: 0.018, gan: 0.45 });
    tono(t, { f: 620, dur: 0.05, gan: 0.14, forma: "triangle" });
  },
  tope(fuerza = 0.6) {         // el fiel (o un brazo) golpea su tope: golpe sordo
    if (!listo()) return; anotar("tope");
    const t = ctx.currentTime;
    golpe(t, { f: 700, q: 1.2, dur: 0.04, gan: 0.25 + 0.35 * Math.min(1, fuerza), tipo: "lowpass" });
    tono(t, { f: 140, dur: 0.07, gan: 0.2 * Math.min(1, fuerza) });
  },
  gota(alto = 0.5) {           // una gota que cae en líquido (alto: 0 grave/gorda, 1 aguda/chica)
    if (!listo()) return; anotar("gota");
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(), f = 900 + 900 * alto;
    o.type = "sine";
    o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 2.2, t + 0.05);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
    o.connect(g).connect(maestro); o.start(t); o.stop(t + 0.09);
  },
  verter(fuerza = 0.5) {       // chorro que cae: un pedazo de ruido de agua (la página lo llama cada ~0.12 s mientras sale)
    if (!listo()) return; anotar("verter");
    const t = ctx.currentTime, k = Math.min(1, fuerza);
    golpe(t, { f: 600 + 500 * k, q: 0.8, dur: 0.16, gan: 0.05 + 0.12 * k, tipo: "bandpass" });
    if (Math.random() < 0.35) this.gota(0.2 + Math.random() * 0.5);
  },
  hervor() {                   // burbujas al evaporar (la página lo llama cada ~0.3 s mientras hierve)
    if (!listo()) return; anotar("hervor");
    const t = ctx.currentTime;
    for (let k = 0; k < 3; k++) golpe(t + Math.random() * 0.25, { f: 300 + Math.random() * 500, q: 3, dur: 0.03, gan: 0.12, tipo: "bandpass" });
  },
  vertido() {                  // derrame en la mesa: salpicadura
    if (!listo()) return; anotar("vertido");
    const t = ctx.currentTime;
    golpe(t, { f: 2200, q: 0.6, dur: 0.25, gan: 0.25, tipo: "highpass" });
  },
};

// zumbido muy bajo del LED mientras está prendido (y el sonido activo)
export function luzLED(prendida) { luzPrendida = prendida; actualizarZumbido(); }
function actualizarZumbido() {
  if (!ctx) return;
  const quiere = activo && luzPrendida;
  if (quiere && !zumbido) {
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), fil = ctx.createBiquadFilter(), g = ctx.createGain();
    o.type = "sawtooth"; o.frequency.value = 120;
    o2.type = "sine"; o2.frequency.value = 240;
    fil.type = "lowpass"; fil.frequency.value = 420;
    g.gain.setValueAtTime(0, ctx.currentTime);
    g.gain.linearRampToValueAtTime(0.012, ctx.currentTime + 0.3);
    o.connect(fil); o2.connect(fil); fil.connect(g).connect(maestro);
    o.start(); o2.start();
    zumbido = { o, o2, g };
    anotar("zumbido");
  } else if (!quiere && zumbido) {
    const z = zumbido, t = ctx.currentTime;
    zumbido = null;
    z.g.gain.setTargetAtTime(0, t, 0.05);
    z.o.stop(t + 0.3); z.o2.stop(t + 0.3);
  }
}
export const zumbando = () => !!zumbido;

// vibración corta (si el aparato la tiene); nunca truena
export function vibrar(ms = 10) {
  (window.__vibraciones ||= []).push(ms);
  try { navigator.vibrate?.(ms); } catch { /* sin vibración */ }
}
