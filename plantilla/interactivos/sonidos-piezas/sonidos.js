// Sonidos propios de las piezas del carril C: cada objeto con el suyo, CC0 (creditos.json en esta carpeta).
// Mismo trato que tenía mechero/sonidos.js (ya borrado, 14 dic): el kit (kit/sonido.js) no se toca; estos suenan por su lado pero obedecen
// al mismo botón de sonido (sonidoActivo) y al mismo volumen (volumenActual), con la misma salida suave: agudos
// −8 dB desde 2.5 kHz, paso bajo de 5 kHz y compresor. Igualados por su volumen medido.
// Cada pieza pide solo los suyos: preparar(["embolo", "burbuja"]). Si un archivo falta o el navegador no lo lee,
// no suena (todo lo que suena también se ve).
import { sonidoActivo, volumenActual } from "../kit/sonido.js";

const BASE = new URL("./", import.meta.url);
const RMS_META = 0.2;
let ctx = null, salida = null;
const pedidas = new Set(), lista = new Set(), muestras = {}, iguala = {}, ultimo = {};
const curva = (v) => v * v * 1.1;

function medirIgualacion(buf) {
  const d = buf.getChannelData(0), v = Math.max(1, Math.round(buf.sampleRate * 0.03));
  let max = 0;
  for (let i = 0; i + v <= d.length; i += v >> 1) { let q = 0; for (let j = i; j < i + v; j++) q += d[j] * d[j]; max = Math.max(max, Math.sqrt(q / v)); }
  return max > 1e-4 ? Math.min(4, RMS_META / max) : 1;
}
function pedir() {
  for (const n of lista) {
    if (pedidas.has(n)) continue;
    pedidas.add(n);
    fetch(new URL(n + ".mp3", BASE)).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject()))
      .then((b) => new Promise((ok, no) => ctx.decodeAudioData(b, ok, no)))
      .then((buf) => { muestras[n] = buf; iguala[n] = medirIgualacion(buf); (window.__sonidosPiezas ||= []).push(n); })
      .catch(() => { /* sin archivo: no suena */ });
  }
}
// el contexto nace la primera vez que se pide un sonido con el sonido prendido (ya hubo un toque)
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
  pedir();
  return true;
}
// la pieza dice cuáles usa; se descargan al primer toque con sonido (no pesan en el arranque)
export function preparar(nombres) {
  for (const n of nombres) lista.add(n);
  const alTocar = () => { if (listo()) removeEventListener("pointerdown", alTocar, true); };
  addEventListener("pointerdown", alTocar, true);
}
// una vez: gan (volumen), tono (velocidad); cada sonido espera `ms` antes de repetirse
export function tocar(n, { gan = 1, tono = 1, ms = 120 } = {}) {
  const t0 = performance.now();
  if (t0 - (ultimo[n] ?? -1e9) < ms) return;
  ultimo[n] = t0;
  (window.__sonidos ||= []).push("pieza:" + n);
  lista.add(n);
  if (!listo() || !muestras[n]) return;
  const f = ctx.createBufferSource(), g = ctx.createGain();
  f.buffer = muestras[n]; f.playbackRate.value = tono;
  g.gain.value = gan * (iguala[n] || 1);
  f.connect(g).connect(salida.entrada);
  f.start();
}
