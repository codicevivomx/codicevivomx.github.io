// El horizonte vivo de cada cartelera: de aquí para abajo va el letrero. Todas comparten el mismo campo de resortes (una cuerda de lado a lado
// que el dedo empuja) y cada tema lo viste con lo suyo: una membrana, llamas… Un tema nuevo es una «piel»: { fondo, tension, freno, dibuja }.
const TAU = Math.PI * 2, azar = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }, tope = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mezcla = (a, b, t) => a + (b - a) * t, suave = (t) => (t = tope(t), t * t * (3 - 2 * t));
const color = (a, b, t, o = 1) => `rgb(${a.map((v, i) => Math.round(mezcla(v, b[i], t))).join(" ")} / ${o})`;

/** El suelo: todo lo que queda bajo la línea f(x), con los dos colores del tema. */
function suelo(c, E, f, [a, b], paso = 8) { const g = c.createLinearGradient(0, E.y, 0, E.H); g.addColorStop(0, a); g.addColorStop(0.75, b); c.fillStyle = g; c.beginPath(); c.moveTo(0, E.H); for (let x = 0; x <= E.W + paso; x += paso) c.lineTo(x, f(x)); c.lineTo(E.W, E.H); c.fill(); }

export const PIELES = {
  // la membrana de la célula: dos capas de lípidos que ondulan y se hunden bajo el dedo; por los canales pasa el agua
  celula: {
    fondo: ["#4b1a63f2", "#1f0a2cf7"], tension: 420, freno: 2.6,
    dibuja(c, E) {
      const { W, e, T } = E, y = (x) => E.y + E.alto(x) + e * (5 * Math.sin(x / e * 0.013 + T * 0.7) + 3 * Math.sin(x / e * 0.031 - T * 1.1)), s = 12.5 * e, r = 5 * e, cada = 11; suelo(c, E, (x) => y(x) + 10 * e, this.fondo);
      for (let i = 0; i < 9; i++) { const x = ((azar(i) * W + T * (6 + 8 * azar(i + 20)) * e) % (W + 80 * e)) - 40 * e, R = (7 + 15 * azar(i + 40)) * e, v = E.y + (46 + 90 * azar(i + 60)) * e + 5 * e * Math.sin(T * 0.8 + i); c.fillStyle = "#d58cff22"; c.strokeStyle = "#f3c8ff3d"; c.lineWidth = 1.4 * e; c.beginPath(); c.arc(x, v, R, 0, TAU); c.fill(); c.stroke(); }
      const colas = new Path2D(), cabezas = [new Path2D(), new Path2D()], brillos = new Path2D(), canales = [], n = Math.ceil(W / s) + 1;
      for (let i = 0; i < n; i++) {
        const x = i * s, m = (y(x + 3) - y(x - 3)) / 6, k = Math.hypot(1, m), nx = -m / k, ny = 1 / k, v = y(x); if (i % cada === 5) { canales.push([x + s / 2, y(x + s / 2), Math.atan(m), i]); } if (i % cada === 5 || i % cada === 6) continue;
        for (const l of [-1, 1]) { const hx = x + nx * l * 13.5 * e, hy = v + ny * l * 13.5 * e; for (const d of [-2, 2]) { const q = Math.sin(T * 2.4 + i * 1.7 + d + l) * 1.1 * e; colas.moveTo(hx + d * e, hy - ny * l * r * 0.7); colas.quadraticCurveTo(hx + d * e - nx * l * 7 * e + q, hy - ny * l * 7 * e, x + d * e + nx * l * 1.5 * e, v + ny * l * 1.5 * e); } const p = cabezas[l > 0 ? 1 : 0]; p.moveTo(hx + r, hy); p.arc(hx, hy, r, 0, TAU); brillos.moveTo(hx - r * 0.1, hy - r * 0.36); brillos.arc(hx - r * 0.34, hy - r * 0.36, r * 0.28, 0, TAU); }
      }
      c.lineWidth = 1.7 * e; c.lineCap = "round"; c.strokeStyle = "#ffd3f4c4"; c.stroke(colas); c.fillStyle = "#ff8be6"; c.fill(cabezas[0]); c.fillStyle = "#b987ff"; c.fill(cabezas[1]); c.fillStyle = "#ffffffb8"; c.fill(brillos);
      for (const [x, v, a, i] of canales) {      // el canal se abre solo de vez en cuando, y de par en par bajo el dedo
        const abre = Math.max(suave(Math.sin(T * 0.6 + i) * 2 - 1), suave(E.calor(x) * 2)), w = (4.5 + 4.5 * abre) * e; c.save(); c.translate(x, v); c.rotate(a); c.fillStyle = "#2ec4e6"; c.strokeStyle = "#a8f3ff"; c.lineWidth = 1.5 * e;
        for (const l of [-1, 1]) { c.beginPath(); c.roundRect(l * w - (l < 0 ? 8.5 * e : 0), -21 * e, 8.5 * e, 42 * e, 4.2 * e); c.fill(); c.stroke(); }
        c.fillStyle = "#e6fbff"; for (let k = 0; k < 4; k++) { const u = (T * 0.42 + k / 4 + azar(i)) % 1; c.globalAlpha = abre * Math.sin(u * Math.PI); c.beginPath(); c.arc(Math.sin(u * 9 + k) * 2 * e, mezcla(-58, 58, u) * e, 2.7 * e, 0, TAU); c.fill(); } c.restore();
      }
    },
  },
  // una hilera de mecheros: azul si le entra aire; bajo el dedo le falta, y se pone amarilla, alta y humeante
  flama: {
    fondo: ["#0a1a44f2", "#050a19fa"], tension: 260, freno: 3.4,
    dibuja(c, E) {
      const { W, e, T } = E, s = 27 * e, n = Math.ceil(W / s) + 1, b = E.y + 8 * e; suelo(c, E, () => b, this.fondo, W);
      const g = c.createLinearGradient(0, b, 0, b + 90 * e); g.addColorStop(0, "#2f7dff66"); g.addColorStop(1, "#2f7dff00"); c.fillStyle = g; c.fillRect(0, b, W, 90 * e); c.globalCompositeOperation = "lighter";
      const lengua = (x, w, alto, ladea, tinte) => { const L = c.createLinearGradient(0, b, 0, b - alto); tinte.forEach(([p, q]) => L.addColorStop(p, q)); c.fillStyle = L; c.beginPath(); c.moveTo(x - w * 0.62, b); c.bezierCurveTo(x - w * 1.25, b - alto * 0.34, x - w * 0.5 + ladea * 0.5, b - alto * 0.68, x + ladea, b - alto); c.bezierCurveTo(x + w * 0.5 + ladea * 0.5, b - alto * 0.68, x + w * 1.25, b - alto * 0.34, x + w * 0.62, b); c.fill(); };
      for (let i = 0; i < n; i++) {
        const x = i * s, k = suave(E.calor(x) * 1.3), q = Math.sin(T * (6.1 + azar(i)) + i * 2.1) * 0.5 + Math.sin(T * (10.7 + 2 * azar(i + 9)) + i * 4.7) * 0.5, sopla = Math.sin(T * 0.7 + x / e * 0.006), alto = (54 + 12 * azar(i + 3) + (3 + 9 * k) * q + 44 * k) * e, ladea = (E.lado(x) * 0.5 + (4 + 9 * k) * sopla + (1.5 + 6 * k) * q) * e, w = (11 + 4 * k) * e;
        lengua(x, w * 1.15, alto * 1.18, ladea * 1.3, [[0, color([40, 90, 255], [255, 120, 20], k, 0.16)], [1, color([90, 70, 255], [255, 80, 10], k, 0)]]);
        lengua(x, w, alto, ladea, [[0, color([30, 84, 255], [70, 90, 255], k, 0.75)], [0.3, color([54, 116, 255], [255, 150, 30], k, 0.62 + 0.3 * k)], [0.72, color([92, 96, 255], [255, 186, 60], k, 0.3 + 0.5 * k)], [1, color([110, 90, 255], [255, 120, 20], k, 0)]]);
        lengua(x, w * 0.56, alto * mezcla(0.5, 0.62, k), ladea * 0.4, [[0, color([90, 200, 255], [120, 90, 60], k, 0.32)], [0.8, color([150, 240, 255], [255, 226, 130], k, 0.85)], [1, color([190, 250, 255], [255, 236, 160], k, 0.2)]]);
      }
      for (let i = 0; i < 46; i++) { const x = (azar(i) * 1.02) * W, k = suave(E.calor(x) * 1.6), u = (T * (0.28 + 0.3 * azar(i + 50)) + azar(i + 80)) % 1, o = Math.sin(u * Math.PI) * mezcla(0.1, 0.95, k); c.fillStyle = color([150, 225, 255], [255, 170, 60], k, o); c.beginPath(); c.arc(x + Math.sin(u * 7 + i) * 9 * e, b - (40 + 130 * u) * e, (1.1 + 0.9 * azar(i + 7)) * e, 0, TAU); c.fill(); }
      c.globalCompositeOperation = "source-over"; const t = c.createLinearGradient(0, b, 0, b + 7 * e); t.addColorStop(0, "#dff1ff"); t.addColorStop(1, "#5a76a8"); c.fillStyle = t; for (let i = 0; i < n; i++) { c.beginPath(); c.roundRect(i * s - 8 * e, b - 1 * e, 16 * e, 8 * e, 2.5 * e); c.fill(); }
    },
  },
};

export function crearOrilla(lienzo, { quieto = false } = {}) {
  const c = lienzo.getContext("2d"), N = 72, h = new Float32Array(N), v = new Float32Array(N), k = new Float32Array(N), AIRE = 190; let piel = null, W = 1, H = 1, e = 1, arriba = 0, antes = 0, raf = 0, sola = 2.5, dedo = null;
  const lee = (A) => (x) => { const p = tope(x / W, 0, 0.9999) * (N - 1), i = p | 0; return mezcla(A[i], A[i + 1], p - i); }, E = { W, H, e, y: 0, T: 0, alto: lee(h), calor: lee(k), lado: (x) => (lee(h)(x + 12) - lee(h)(x - 12)) * 1.6 };
  function empuja(x, f, calor = 0) { const m = x / W * (N - 1), a = Math.max(2.2, 34 * e / (W / N)); for (let i = 0; i < N; i++) { const g = Math.exp(-((i - m) ** 2) / (2 * a * a)); v[i] += f * g; k[i] = Math.min(1, k[i] + calor * g); } }
  function paso(dt) { E.T += dt; const K = piel.tension; for (let r = 0; r < 2; r++) { const q = dt / 2; for (let i = 0; i < N; i++) v[i] += (K * ((h[i - 1] ?? h[i]) + (h[i + 1] ?? h[i]) - 2 * h[i]) - 16 * h[i] - piel.freno * v[i]) * q; for (let i = 0; i < N; i++) { h[i] = tope(h[i] + v[i] * q, -34 * e, 34 * e); } } for (let i = 0; i < N; i++) k[i] *= Math.exp(-dt * 0.9);
    sola -= dt; if (sola < 0) { sola = 4 + 4 * azar(E.T); empuja(W * (0.15 + 0.7 * azar(E.T + 3)), 120 * e, 0.55); } }      // sola también se mueve: invita a tocarla
  function pinta() { c.setTransform(lienzo.width / W, 0, 0, lienzo.height / H, 0, 0); c.clearRect(0, 0, W, H); piel.dibuja(c, E); }
  function cuadro(ms) { raf = requestAnimationFrame(cuadro); if (!piel || document.hidden) { antes = ms; return; } const dt = Math.min((ms - antes) / 1000, 0.05); antes = ms; if (dt > 0) { paso(dt); pinta(); } }
  const yo = {
    /** arriba: a qué altura de la pantalla va el horizonte, en px */
    medir(o) { arriba = o.arriba; e = o.e; const y = Math.max(0, arriba - AIRE * e), d = Math.min(devicePixelRatio || 1, 2, 1400 / innerWidth + 0.6); W = innerWidth; H = innerHeight - y; Object.assign(E, { W, H, e, y: arriba - y }); lienzo.style.height = H + "px"; const w = Math.round(W * d), q = Math.round(H * d); if (lienzo.width !== w || lienzo.height !== q) { lienzo.width = w; lienzo.height = q; } if (piel) pinta(); },
    poner(n) { const nueva = PIELES[n]; if (nueva === piel) return; if (!piel || quieto) { piel = nueva; pinta(); if (!quieto && !raf) raf = requestAnimationFrame(cuadro); return; } lienzo.classList.add("cambia"); setTimeout(() => { piel = nueva; k.fill(0); lienzo.classList.remove("cambia"); empuja(W / 2, 150 * e, 0.4); }, 280); },
    toca(x, y, dy) { if (quieto || !piel) return; const cerca = tope(1.25 - Math.abs(y - arriba) / (170 * e)); if (!cerca) { dedo = null; return; } empuja(x, tope(dy, -14, 14) * 9 * e * cerca + (dedo == null ? 0 : tope(x - dedo, -20, 20) * 1.5 * e * cerca), 0.22 * cerca); dedo = x; },
    paso: (dt) => { paso(dt); pinta(); },
  };
  return yo;
}
