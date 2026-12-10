// Sonidos del mechero (carril C): gas, cerillo, encendido y collarín, CC0 (sonidos/creditos.json).
// El kit (kit/sonido.js) solo carga su propia biblioteca y no se toca desde aquí; estos suenan por su lado, pero
// obedecen al mismo botón de sonido (sonidoActivo) y al mismo volumen (volumenActual), con la misma salida suave:
// agudos −8 dB desde 2.5 kHz, paso bajo de 5 kHz y compresor. Igualados por su volumen medido, como los del kit.
// Si un archivo falta o el navegador no lo lee, no suena (todo lo que suena también se ve).
import { sonidoActivo, volumenActual } from "../kit/sonido.js";

const BASE = new URL("./sonidos/", import.meta.url);
const ARCHIVOS = ["gas", "cerillo", "encendido", "collarin"];
const RMS_META = 0.2;
let ctx = null, salida = null, pedidas = false;
const muestras = {}, iguala = {}, ultimo = {}, bucles = {};
const curva = (v) => v * v * 1.1;

function medirIgualacion(buf) {
  const d = buf.getChannelData(0), v = Math.max(1, Math.round(buf.sampleRate * 0.03));
  let max = 0;
  for (let i = 0; i + v <= d.length; i += v >> 1) { let q = 0; for (let j = i; j < i + v; j++) q += d[j] * d[j]; max = Math.max(max, Math.sqrt(q / v)); }
  return max > 1e-4 ? Math.min(4, RMS_META / max) : 1;
}
// el contexto nace la primera vez que se pide un sonido con el sonido prendido (ya hubo un toque: el botón de sonido)
function listo() {
  if (!sonidoActivo()) return false;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    const repisa = ctx.createBiquadFilter(), bajo = ctx.createBiquadFilter(), comp = ctx.createDynamicsCompressor();
    repisa.type = "highshelf"; repisa.frequency.value = 2500; repisa.gain.value = -8;
    bajo.type = "lowpass"; bajo.frequency.value = 5000; bajo.Q.value = 0.6;
    comp.threshold.value = -20; comp.knee.value = 10; comp.ratio.value = 8; comp.attack.value = 0.002; comp.release.value = 0.2;
    salida = ctx.createGain();
    repisa.connect(bajo).connect(comp).connect(salida).connect(ctx.destination);
    salida.entrada = repisa;
  }
  if (ctx.state === "suspended") ctx.resume?.();
  salida.gain.setTargetAtTime(curva(volumenActual()), ctx.currentTime, 0.03);
  if (!pedidas) {
    pedidas = true;
    for (const n of ARCHIVOS) fetch(new URL(n + ".mp3", BASE)).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject()))
      .then((b) => new Promise((ok, no) => ctx.decodeAudioData(b, ok, no)))
      .then((buf) => { muestras[n] = buf; iguala[n] = medirIgualacion(buf); (window.__sonidosMechero ||= []).push(n); })
      .catch(() => { /* sin archivo: no suena */ });
  }
  return true;
}
const anotar = (n) => (window.__sonidos ||= []).push("mechero:" + n);

// una vez: gan (volumen), tono (velocidad); cada sonido espera `ms` antes de repetirse
export function tocar(n, { gan = 1, tono = 1, ms = 120 } = {}) {
  const t0 = performance.now();
  if (t0 - (ultimo[n] ?? -1e9) < ms) return;
  ultimo[n] = t0;
  anotar(n);
  if (!listo() || !muestras[n]) return;
  const f = ctx.createBufferSource(), g = ctx.createGain();
  f.buffer = muestras[n]; f.playbackRate.value = tono;
  g.gain.value = gan * (iguala[n] || 1);
  f.connect(g).connect(salida.entrada);
  f.start();
}
// bucle: bucle("gas", true, 0.5) lo prende o le cambia el volumen; bucle("gas", false) lo apaga
export function bucle(n, on, vol = 1) {
  const b = (bucles[n] ||= { on: false, vol: 1, nodo: null });
  b.on = !!on; b.vol = vol;
  const quiere = b.on && sonidoActivo() && listo() && muestras[n];
  if (quiere && !b.nodo) {
    const f = ctx.createBufferSource(), g = ctx.createGain(), buf = muestras[n];
    f.buffer = buf; f.loop = true; f.loopStart = 0.15; f.loopEnd = Math.max(0.3, buf.duration - 0.15);
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    f.connect(g).connect(salida.entrada); f.start(0, 0.15);
    b.nodo = { f, g };
    anotar("bucle:" + n);
  }
  if (b.nodo) {
    if (quiere) b.nodo.g.gain.setTargetAtTime(Math.max(0.0001, b.vol * 0.6 * (iguala[n] || 1)), ctx.currentTime, 0.12);
    else { const { f, g } = b.nodo; b.nodo = null; g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08); f.stop(ctx.currentTime + 0.5); }
  }
}
export const sonando = (n) => !!bucles[n]?.nodo;
