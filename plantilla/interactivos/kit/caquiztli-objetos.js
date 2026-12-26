// Kit · Caquiztli · los sonidos por objeto (Gato, 25 dic 2026). El evento dice qué objeto, contra qué, de qué tamaño y con
// qué fuerza; aquí se elige la toma y cómo suena. «material · acción» (caquiztli-nucleo.js) queda de respaldo.
// Sin DOM y sin contexto propio: las cuentas corren en node (revisar-objetos.mjs) y los grafos reciben el AudioContext.
/** @typedef {{ objeto: string, contra: string, tamano_cm?: number }} Pedido
 * @typedef {{ objeto: string, contra: string, tamano_cm: number, tomas: string[] }} Grupo */

const SR_VENTANA_S = 0.002, limitar = (/** @type {number} */ v, /** @type {number} */ a, /** @type {number} */ b) => Math.min(b, Math.max(a, v));

/** Segundo en que la señal llega por primera vez a esa parte de lo más fuerte. @param {Float32Array} d @param {number} sr @param {number} parte */
function llegaA(d, sr, parte) {
  const v = Math.max(1, Math.round(sr * SR_VENTANA_S)), n = Math.floor(d.length / v), e = new Float32Array(n); let pico = 0;
  for (let i = 0; i < n; i++) { let q = 0; for (let j = i * v; j < (i + 1) * v; j++) q += d[j] * d[j]; e[i] = Math.sqrt(q / v); pico = Math.max(pico, e[i]); }
  if (!(pico > 1e-5)) return 0;
  return e.findIndex((x) => x >= pico * parte) * v / sr;
}
/** En qué segundo está el golpe fuerte. Un roce flojo antes no cuenta: el alumno espera el golpe. */
export const golpeEn = (/** @type {Float32Array} */ d, /** @type {number} */ sr) => llegaA(d, sr, 0.8);
/** Desde dónde se toca: donde empieza a sonar, sin el silencio del archivo ni el relleno del MP3, y sin cortar el ataque. */
export const desdeDonde = (/** @type {Float32Array} */ d, /** @type {number} */ sr) => Math.max(0, llegaA(d, sr, 0.06) - 0.002);

/** El grupo de tomas de ese objeto contra eso, el de tamaño más parecido. null: no hay, y se usa «material · acción».
 * @param {Pedido} p @param {Record<string, Grupo>} grupos */
export function grupoPara(p, grupos) {
  let gana = null, menos = Infinity;
  for (const id of Object.keys(grupos).sort()) {
    const g = grupos[id]; if (g.objeto !== p.objeto || g.contra !== p.contra) continue;
    const dif = Math.abs(Math.log((p.tamano_cm || g.tamano_cm) / g.tamano_cm)); if (dif < menos) { gana = id; menos = dif; }
  }
  return gana;
}

/** Cuál toma sigue: nunca la misma dos veces seguidas. @param {() => number} [azar] */
export function crearTurnos(azar = Math.random) {
  /** @type {Record<string, number>} */ const antes = {};
  return (/** @type {string} */ id, /** @type {number} */ n) => {
    if (n < 2) return 0;
    let k = Math.floor(azar() * (id in antes ? n - 1 : n)); if (id in antes && k >= antes[id]) k++;
    return (antes[id] = Math.min(k, n - 1));
  };
}

/** Cómo suena según la fuerza (0…1) y el tamaño. Suave: apagado y más quedo; fuerte: brillante. Más chico que lo grabado: más agudo.
 * @param {number} fuerza @param {number} [razon] tamaño pedido ÷ tamaño grabado */
export function segunFuerza(fuerza, razon = 1) {
  const f = limitar(fuerza, 0, 1);
  return { corte_Hz: 700 * 25 ** f, gan: 0.3 + 0.7 * f ** 0.8, tono: limitar(razon ** -0.5, 0.7, 1.5) * (0.88 + 0.12 * f) };
}

/** Cuánto hay que subir una toma para que el filtro de un golpe suave le quite brillo y no volumen (hasta 12 veces): el vidrio casi solo tiene
 * agudos y sin esto un toque suave no se oía. @param {Float32Array} d @param {number} sr @param {number} corte_Hz */
export function repone(d, sr, corte_Hz) {
  const an = 2 * Math.PI * Math.min(corte_Hz, sr * 0.45) / sr, c = Math.cos(an), al = Math.sin(an) / 1.4, a0 = 1 + al, b0 = (1 - c) / 2 / a0, a1 = -2 * c / a0, a2 = (1 - al) / a0; let antes = 0, luego = 0; const m = [0, 0, 0, 0, 0, 0];
  for (const x of d) { antes += x * x; const y = b0 * (x + 2 * m[0] + m[1]) - a1 * m[2] - a2 * m[3], z = b0 * (y + 2 * m[2] + m[3]) - a1 * m[4] - a2 * m[5]; m[1] = m[0]; m[0] = x; m[3] = m[2]; m[2] = y; m[5] = m[4]; m[4] = z; luego += z * z; }
  return luego > 0 ? Math.min(12, Math.sqrt(antes / luego)) : 1;
}

/** La nota del aire que queda arriba del agua: un tubo cerrado abajo suena a un cuarto de onda (c / 4L, con la corrección de la boca).
 * Sube conforme se llena. @param {number} aire_cm @param {number} radio_cm */
export const notaDelAire = (aire_cm, radio_cm) => 34300 / (4 * (Math.max(1, aire_cm) + 0.61 * radio_cm));

/** Qué archivos suenan para dos objetos distintos. @param {Record<string, Grupo>} grupos @returns {string[]} */
export function compartidos(grupos) {
  /** @type {Record<string, Set<string>>} */ const de = {};
  for (const g of Object.values(grupos)) for (const t of g.tomas) (de[t] ||= new Set()).add(`${g.objeto} contra ${g.contra}`);
  return Object.entries(de).filter(([, s]) => s.size > 1).map(([t, s]) => `«${t}» suena para ${[...s].join(" y para ")}`);
}

// ---------------------------------------------------------------- los grafos (Web Audio); ctx puede ser OfflineAudioContext
/** Un golpe: la toma desde su golpe, con el filtro de su fuerza. @param {BaseAudioContext} ctx @param {AudioNode} a @param {AudioBuffer} buf
 * @param {{ gan: number, corte_Hz: number, tono: number, desde: number, cuando?: number }} o */
export function tocarGolpe(ctx, a, buf, { gan, corte_Hz, tono, desde, cuando = 0 }) {
  const f = ctx.createBufferSource(), g = ctx.createGain(), fil = [0, 1].map(() => { const x = ctx.createBiquadFilter(); x.type = "lowpass"; x.Q.value = -3; x.frequency.value = Math.min(corte_Hz, ctx.sampleRate * 0.45); return x; });
  f.buffer = buf; f.playbackRate.value = tono; g.gain.value = gan;
  f.connect(fil[0]).connect(fil[1]).connect(g).connect(a); f.start(ctx.currentTime + cuando, desde);
  return f;
}
/** El chorro: agua grabada que pasa por el aire de la probeta. sigue(caudal 0…1, aire_cm): el caudal da volumen y brillo; el aire, la nota.
 * @param {BaseAudioContext} ctx @param {AudioNode} a @param {AudioBuffer} buf @param {{ gan: number, radio_cm: number }} o */
export function crearChorro(ctx, a, buf, { gan, radio_cm }) {
  const f = ctx.createBufferSource(), sale = ctx.createGain(), seco = ctx.createBiquadFilter(), gs = ctx.createGain(); let suena = 0;
  f.buffer = buf; f.loop = true; sale.gain.value = 0; seco.type = "lowpass"; seco.frequency.value = 1200; gs.gain.value = 0.17;
  f.connect(seco).connect(gs).connect(sale); sale.connect(a);
  const ecos = [[1, 4], [3, 0.45], [5, 0.18]]      /* la nota manda; sus ecos solo le dan color */
    .map(([k, g]) => { const b = ctx.createBiquadFilter(), v = ctx.createGain(); b.type = "bandpass"; b.Q.value = 7; v.gain.value = g; f.connect(b).connect(v).connect(sale); return { k, b }; });
  f.start(0, 0);
  return {
    sigue(/** @type {number} */ caudal, /** @type {number} */ aire_cm, /** @type {number} */ t = ctx.currentTime) {
      const q = limitar(caudal, 0, 1), n = notaDelAire(aire_cm, radio_cm); suena = q;
      sale.gain.setTargetAtTime(q > 0.01 ? gan * (0.25 + 0.75 * Math.sqrt(q)) : 0, t, q > 0.01 ? 0.05 : 0.07);
      seco.frequency.setTargetAtTime(900 + 5200 * q, t, 0.05);
      for (const e of ecos) e.b.frequency.setTargetAtTime(Math.min(e.k * n, ctx.sampleRate * 0.45), t, 0.04);
    },
    get suena() { return suena; },
    para() { sale.gain.setTargetAtTime(0, ctx.currentTime, 0.06); f.stop(ctx.currentTime + 0.4); },
  };
}
