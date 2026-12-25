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
  // el agua de la probeta: ondas, burbujas que suben y revientan, y gotas que brincan bajo el dedo
  agua: {
    fondo: ["#0f6fb0f2", "#04203ffa"], tension: 330, freno: 1.7,
    dibuja(c, E) {
      const { W, e, T } = E, y = (x, d = 0) => E.y + E.alto(x) * (1 - d * 0.4) + e * (4 * Math.sin(x / e * 0.014 + T * (1.1 - d * 0.3) + d * 2) + 2.4 * Math.sin(x / e * 0.037 - T * 1.7 + d * 4)) - d * 9 * e;
      c.fillStyle = "#6fd6ff30"; c.beginPath(); c.moveTo(0, E.y + 40 * e); for (let x = 0; x <= W + 8; x += 8) c.lineTo(x, y(x, 1)); c.lineTo(W, E.y + 40 * e); c.fill(); suelo(c, E, y, this.fondo);
      const g = c.createLinearGradient(0, E.y - 10 * e, 0, E.y + 70 * e); g.addColorStop(0, "#9be9ff80"); g.addColorStop(1, "#9be9ff00"); c.fillStyle = g; c.beginPath(); c.moveTo(0, E.y + 70 * e); for (let x = 0; x <= W + 8; x += 8) c.lineTo(x, y(x)); c.lineTo(W, E.y + 70 * e); c.fill();
      for (let i = 0; i < 34; i++) {      // sube cada vez más grande y bamboleándose; arriba deja un anillo
        const X = azar(i) * W, k = suave(E.calor(X) * 1.6), u = (T * (0.16 + 0.12 * azar(i + 40)) * (1 + k) + azar(i + 70)) % 1, R = (2.2 + 6 * azar(i + 20)) * e * (0.7 + 0.5 * u), x = X + Math.sin(u * 15 + i) * 6 * e, v = mezcla(E.y + 150 * e, y(x), Math.min(1, u / 0.86));
        if (u < 0.86) { c.globalAlpha = tope(u * 6) * mezcla(0.4, 1, tope(1 - (v - E.y) / (60 * e))); c.fillStyle = "#d9f6ff26"; c.strokeStyle = "#dff7ffc8"; c.lineWidth = 1.5 * e; c.beginPath(); c.arc(x, v + R, R, 0, TAU); c.fill(); c.stroke(); c.fillStyle = "#fff"; c.beginPath(); c.arc(x - R * 0.35, v + R * 0.65, R * 0.22, 0, TAU); c.fill(); }
        else { const q = (u - 0.86) / 0.14; c.globalAlpha = 1 - q; c.strokeStyle = "#f2fcff"; c.lineWidth = 2 * e; c.beginPath(); c.ellipse(x, v, R * (1 + 2.4 * q), R * 0.4 * (1 + 1.6 * q), 0, 0, TAU); c.stroke(); }
      }
      c.globalAlpha = 1; for (let i = 0; i < 40; i++) { const x = azar(i + 5) * W, k = suave(E.calor(x) * 1.8 - 0.25); if (k < 0.02) continue; const u = (T * (0.9 + 0.5 * azar(i + 11)) + azar(i + 90)) % 1, h = (34 + 60 * azar(i + 31)) * e * k; c.fillStyle = "#c9f3ff"; c.beginPath(); c.arc(x + (u - 0.5) * 34 * e * (azar(i + 3) - 0.5), y(x) - h * 4 * u * (1 - u), (1.6 + 2.2 * azar(i + 8)) * e * (1 - u * 0.4), 0, TAU); c.fill(); }
      c.strokeStyle = "#eafaff"; c.lineWidth = 2.6 * e; c.lineJoin = "round"; c.beginPath(); for (let x = -4; x <= W + 8; x += 6) c.lineTo(x, y(x)); c.stroke();
    },
  },
  // una greca escalonada de piedra pintada: cada pieza se hunde con el dedo y se enciende; adorno, no copia de un edificio
  greca: {
    fondo: ["#0f4c8cf0", "#061a38fa"], tension: 200, freno: 3.6,
    dibuja(c, E) {
      const { W, e, T } = E, m = 7 * e, ancho = 10 * m, n = Math.ceil(W / ancho) + 1, F = ["......####", "......#..#", ".....##..#", "....##.#.#", "...##..#.#", "..##.....#", ".##......#", "##########"], b = E.y + 2 * e; suelo(c, E, () => b, this.fondo, W);
      for (let i = 0; i < n; i++) {
        const x0 = i * ancho - ((n * ancho - W) / 2), cx = x0 + ancho / 2, k = suave(E.calor(tope(cx, 0, W)) * 1.6), v = b + E.alto(tope(cx, 0, W)) * 1.5, brilla = tope(0.16 + 0.84 * Math.max(k, suave(Math.sin(T * 0.9 - i * 0.42) * 3 - 2)));
        c.fillStyle = "#04122a"; c.fillRect(x0 + 0.5 * e, v - 8 * m + 5 * e, ancho - e, 8 * m); c.fillStyle = color([18, 78, 150], [28, 116, 205], brilla); c.fillRect(x0 + 0.5 * e, v - 8 * m, ancho - e, 8 * m); c.fillStyle = "#ffffff30"; c.fillRect(x0 + 0.5 * e, v - 8 * m, ancho - e, 1.6 * e);
        const f = new Path2D(); F.forEach((r, j) => { for (let q = 0; q < 10; q++) if (r[q] === "#") f.rect(x0 + q * m, v + (j - 8) * m, m + 0.4, m + 0.4); }); c.save(); c.shadowColor = "#ffcf4d"; c.shadowBlur = brilla > 0.3 ? 16 * e * brilla : 0; c.fillStyle = i % 2 ? color([176, 42, 44], [255, 92, 62], brilla) : color([206, 220, 236], [255, 246, 214], brilla); c.fill(f); c.restore();
      }
      c.fillStyle = "#d33a35"; c.fillRect(0, b + 6 * e, W, 5 * e); c.fillStyle = "#eef4fb"; c.fillRect(0, b + 13 * e, W, 2.4 * e);
      for (let i = 0; i < 16; i++) { const x = (azar(i) * W + T * (9 + 9 * azar(i + 4)) * e) % (W + 60 * e) - 30 * e, y = b + (34 + 84 * azar(i + 9)) * e, l = (18 + 26 * azar(i + 2)) * e; c.strokeStyle = "#8fd0ff"; c.globalAlpha = 0.16 + 0.12 * Math.sin(T * 1.6 + i); c.lineWidth = 2 * e; c.lineCap = "round"; c.beginPath(); c.moveTo(x, y); c.lineTo(x + l, y); c.stroke(); } c.globalAlpha = 1;
    },
  },
  // la orilla del canal: tule que se dobla y regresa, flores que flotan y peces abajo
  canal: {
    fondo: ["#0f7f6cec", "#04302ff8"], tension: 240, freno: 1.5,
    dibuja(c, E) {
      const { W, e, T } = E, y = (x) => E.y + E.alto(x) * 0.5 + e * (3 * Math.sin(x / e * 0.012 + T * 0.8) + 1.6 * Math.sin(x / e * 0.041 - T * 1.3));
      const mata = (i, n, fondo) => { const x = (i + azar(i + 40 * fondo)) / n * W, k = E.calor(x), l = (fondo ? 74 : 58) * (0.55 + 0.75 * azar(i + 7)) * e * (1 + 0.1 * k), d = (Math.sin(T * 0.9 + x / e * 0.012) * 7 + Math.sin(T * 2.3 + i) * 2 + (azar(i + 3) - 0.5) * 24) * e + E.lado(x) * 2.6 + Math.sin(T * 9 + i) * 5 * e * k, b = y(x) + 10 * e, px = x + d, py = b - l, w = (fondo ? 2.4 : 3.2) * e;
        c.fillStyle = fondo ? color([22, 122, 88], [52, 168, 96], azar(i + 11)) : color([70, 190, 78], [178, 236, 84], tope(azar(i + 11) * 0.8 + k * 0.4)); c.beginPath(); c.moveTo(x - w, b); c.quadraticCurveTo(x - w * 0.6, b - l * 0.55, px, py); c.quadraticCurveTo(x + w * 1.2, b - l * 0.5, x + w, b); c.fill();
        if (!fondo && i % 6 === 2) { const a = Math.atan2(px - x, l) * 1.35; c.save(); c.translate(px, py); c.rotate(a); c.fillStyle = "#a4552b"; c.beginPath(); c.roundRect(-3.4 * e, -6 * e, 6.8 * e, 24 * e, 3.4 * e); c.fill(); c.fillStyle = "#d98a4e"; c.beginPath(); c.roundRect(-1.9 * e, -3 * e, 2 * e, 16 * e, e); c.fill(); c.restore(); } };
      const n = Math.ceil(W / (9 * e)); for (let i = 0; i < n; i++) mata(i, n, 1); for (let i = 0; i < n; i++) mata(i, n, 0); suelo(c, E, y, this.fondo);
      for (let i = 0; i < 7; i++) { const s = azar(i) > 0.5 ? 1 : -1, u = (T * (0.018 + 0.02 * azar(i + 5)) + azar(i + 8)) % 1, x = mezcla(-40, W / e + 40, s > 0 ? u : 1 - u) * e, v = E.y + (48 + 70 * azar(i + 12)) * e + Math.sin(T + i) * 4 * e, col = Math.sin(T * 7 + i) * 4 * e; c.fillStyle = i % 3 ? "#7ff0c44d" : "#ffb45e73"; c.beginPath(); c.ellipse(x, v, 11 * e, 4.4 * e, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(x - s * 9 * e, v); c.lineTo(x - s * 19 * e, v - 5 * e + col); c.lineTo(x - s * 19 * e, v + 5 * e + col); c.fill(); }
      c.strokeStyle = "#c9ffe9"; c.lineWidth = 2.2 * e; c.beginPath(); for (let x = -4; x <= W + 8; x += 8) c.lineTo(x, y(x)); c.stroke();
      for (let i = 0, m = Math.max(4, Math.round(W / (95 * e))); i < m; i++) {      // una hoja redonda; en algunas, una flor que se abre con el dedo
        const x = ((i + 0.25 + 0.5 * azar(i + 21)) / m) * W, v = y(x) + 6 * e, k = suave(E.calor(x) * 1.5), a = E.lado(x) * 0.012; c.save(); c.translate(x, v); c.rotate(a); c.fillStyle = "#1f8f4c"; c.beginPath(); c.ellipse(0, 2 * e, 24 * e, 7.5 * e, 0, 0, TAU); c.fill(); c.fillStyle = "#58cf63"; c.beginPath(); c.ellipse(0, 0, 24 * e, 7 * e, 0, 0.12, TAU - 0.12); c.lineTo(0, 0); c.fill();
        if (i % 2 === 0) for (const [q, tinte] of [[1.25, "#ff6fb5"], [0.75, "#ffa9d6"], [0.28, "#fff0f8"]]) for (const l of [-1, 1]) { c.save(); c.translate(0, -2 * e); c.rotate(l * q * (0.62 + 0.38 * k)); c.fillStyle = tinte; c.beginPath(); c.ellipse(0, -10 * e, 4.6 * e, 11 * e, 0, 0, TAU); c.fill(); c.restore(); } c.restore();
      }
    },
  },
  // una fila de anticuerpos en guardia: los virus caen y ellos los atrapan
  vacunas: {
    fondo: ["#0b6f74f0", "#052a33fa"], tension: 300, freno: 2.2,
    dibuja(c, E) {
      const { W, e, T } = E, s = 34 * e, n = Math.ceil(W / s) + 1, y = (x) => E.y + 26 * e + E.alto(x) + 3 * e * Math.sin(x / e * 0.011 + T * 0.7), Vs = [], tocado = new Float32Array(n); suelo(c, E, y, this.fondo);
      for (let i = 0; i < Math.max(5, Math.round(W / (150 * e))); i++) {      // cada virus cae, queda atrapado, se encoge y vuelve a empezar en otro lugar
        const p = T * (0.13 + 0.05 * azar(i + 3)) + azar(i + 60), v = Math.floor(p), u = p - v, j = Math.floor(azar(i * 7 + v * 13) * (n - 1)), x = (j + 0.5) * s, cae = tope(u / 0.52), R = 13 * e * (1 - suave((u - 0.8) / 0.2)), alto = y(x) - 47 * e; if (u > 0.5) { const g = suave((u - 0.5) / 0.06) * (1 - suave((u - 0.86) / 0.14)); tocado[j] = Math.max(tocado[j], g); tocado[j + 1] = Math.max(tocado[j + 1], g); } Vs.push([x + Math.sin(u * 11 + i) * 13 * e * (1 - cae), mezcla(E.y - 170 * e, alto, cae * cae * (1.6 - 0.6 * cae)) + (u > 0.52 ? Math.sin((u - 0.52) * 90) * 4 * e * Math.exp(-(u - 0.52) * 22) : 0), R, T * 0.5 + i, tope(u * 9)]);
      }
      for (let i = 0; i < n; i++) {
        const x = i * s, b = y(x) + 6 * e, k = Math.max(suave(E.calor(x) * 1.4), tocado[i]), lado = tocado[i] ? (tocado[i - 1] > 0.02 ? -1 : 1) * tocado[i] * 0.2 : 0, a = lado + Math.sin(T * 1.1 + i * 0.7) * 0.05 + E.lado(x) * 0.012; c.save(); c.translate(x, b); c.rotate(a); c.lineCap = "round"; const abre = 0.62 - 0.12 * k;
        for (const [w, t1, t2] of [[11, "#04252c", "#04252c"], [7.4, color([214, 246, 250], [255, 255, 255], k), color([64, 214, 200], [255, 214, 92], k)]]) { c.lineWidth = w * e; c.strokeStyle = t1; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -24 * e); c.stroke(); c.strokeStyle = t2; for (const l of [-1, 1]) { c.beginPath(); c.moveTo(0, -24 * e); c.lineTo(l * Math.sin(abre) * 23 * e, -24 * e - Math.cos(abre) * 23 * e); c.stroke(); } } c.restore();
      }
      for (const [x, v, R, g, o] of Vs) { if (R < 0.6 * e) continue; c.globalAlpha = o; c.save(); c.translate(x, v); c.rotate(g); c.strokeStyle = "#ffd0a8"; c.lineWidth = 2.2 * e * R / (13 * e); for (let q = 0; q < 10; q++) { const a = q / 10 * TAU; c.beginPath(); c.moveTo(Math.cos(a) * R, Math.sin(a) * R); c.lineTo(Math.cos(a) * R * 1.38, Math.sin(a) * R * 1.38); c.stroke(); c.fillStyle = q % 2 ? "#ffd23f" : "#ff3d6e"; c.beginPath(); c.arc(Math.cos(a) * R * 1.45, Math.sin(a) * R * 1.45, R * 0.2, 0, TAU); c.fill(); } c.fillStyle = "#ff7a3d"; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fill(); c.rotate(-g); c.fillStyle = "#ffb27d"; c.beginPath(); c.arc(-R * 0.3, -R * 0.35, R * 0.34, 0, TAU); c.fill(); c.restore(); } c.globalAlpha = 1;
      for (let i = 0; i < 12; i++) { const x = (azar(i) * W + T * (4 + 7 * azar(i + 20)) * e) % (W + 60 * e) - 30 * e, v = E.y + (62 + 80 * azar(i + 60)) * e + 5 * e * Math.sin(T * 0.8 + i); c.fillStyle = "#6ff0e01c"; c.strokeStyle = "#a9fff438"; c.lineWidth = 1.4 * e; c.beginPath(); c.arc(x, v, (6 + 12 * azar(i + 40)) * e, 0, TAU); c.fill(); c.stroke(); }
    },
  },
};

export function crearOrilla(lienzo, { quieto = false } = {}) {
  const c = lienzo.getContext("2d"), N = 72, h = new Float32Array(N), v = new Float32Array(N), k = new Float32Array(N), AIRE = 190; let piel = null, meta = null, W = 1, H = 1, e = 1, arriba = 0, antes = 0, raf = 0, sola = 2.5, dedo = null;
  const lee = (A) => (x) => { const p = tope(x / W, 0, 0.9999) * (N - 1), i = p | 0; return mezcla(A[i], A[i + 1], p - i); }, E = { W, H, e, y: 0, T: 0, alto: lee(h), calor: lee(k), lado: (x) => (lee(h)(x + 12) - lee(h)(x - 12)) * 1.6 };
  function empuja(x, f, calor = 0) { const m = x / W * (N - 1), a = Math.max(2.2, 34 * e / (W / N)); for (let i = 0; i < N; i++) { const g = Math.exp(-((i - m) ** 2) / (2 * a * a)); v[i] += f * g; k[i] = Math.min(1, k[i] + calor * g); } }
  function paso(dt) { E.T += dt; const K = piel.tension; for (let r = 0; r < 2; r++) { const q = dt / 2; for (let i = 0; i < N; i++) v[i] += (K * ((h[i - 1] ?? h[i]) + (h[i + 1] ?? h[i]) - 2 * h[i]) - 16 * h[i] - piel.freno * v[i]) * q; for (let i = 0; i < N; i++) { h[i] = tope(h[i] + v[i] * q, -34 * e, 34 * e); } } for (let i = 0; i < N; i++) k[i] *= Math.exp(-dt * 0.9);
    sola -= dt; if (sola < 0) { sola = 4 + 4 * azar(E.T); empuja(W * (0.15 + 0.7 * azar(E.T + 3)), 120 * e, 0.55); } }      // sola también se mueve: invita a tocarla
  function pinta() { c.setTransform(lienzo.width / W, 0, 0, lienzo.height / H, 0, 0); c.clearRect(0, 0, W, H); piel.dibuja(c, E); }
  function cuadro(ms) { raf = requestAnimationFrame(cuadro); if (!piel || document.hidden) { antes = ms; return; } if (ms - antes < 29) return;      // es un adorno: 30 cuadros por segundo, pida lo que pida la pantalla
    const dt = Math.min((ms - antes) / 1000, 0.07); antes = ms; if (dt > 0) { paso(dt); pinta(); } }
  const yo = {
    /** arriba: a qué altura de la pantalla va el horizonte, en px · alto: hasta dónde llega (si no se dice, la pantalla) */
    medir(o) { arriba = o.arriba; e = o.e; const y = Math.max(0, arriba - AIRE * e), d = Math.min(devicePixelRatio || 1, matchMedia("(pointer: coarse)").matches ? 1.25 : 2, 1400 / innerWidth + 0.6);      // en un celular, con más se calienta y no se nota
       W = innerWidth; H = (o.alto || innerHeight) - y; Object.assign(E, { W, H, e, y: arriba - y }); lienzo.style.height = H + "px"; const w = Math.round(W * d), q = Math.round(H * d); if (lienzo.width !== w || lienzo.height !== q) { lienzo.width = w; lienzo.height = q; } if (piel) pinta(); },
    poner(n) { const nueva = PIELES[n]; if (nueva === meta) return; meta = nueva; if (!piel || quieto) { piel = nueva; pinta(); if (!quieto && !raf) raf = requestAnimationFrame(cuadro); return; } lienzo.classList.add("cambia"); setTimeout(() => { piel = meta; k.fill(0); lienzo.classList.remove("cambia"); empuja(W / 2, 150 * e, 0.4); }, 280); },
    toca(x, y, dy) { if (quieto || !piel) return; const cerca = tope(1.25 - Math.abs(y - arriba) / (170 * e)); if (!cerca) { dedo = null; return; } empuja(x, tope(dy, -14, 14) * 9 * e * cerca + (dedo == null ? 0 : tope(x - dedo, -20, 20) * 1.5 * e * cerca), 0.22 * cerca); dedo = x; },
    paso: (dt) => { paso(dt); pinta(); },
    /** mientras no se ve, no gasta */
    anda(si) { if (quieto || !piel || si === !!raf) return; if (si) { antes = performance.now(); raf = requestAnimationFrame(cuadro); } else { cancelAnimationFrame(raf); raf = 0; } },
  };
  return yo;
}
