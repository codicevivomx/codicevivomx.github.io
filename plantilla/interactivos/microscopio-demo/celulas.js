// Cajón de laminillas: muestras DIBUJADAS en canvas (no fotos), con datos de docs/microscopio-tutorial.md.
// Todo en micrómetros. El campo visual depende del objetivo (número de campo 18 mm del ocular 10× → 4×: 4.5 mm,
// 10×: 1.8 mm, 40×: 0.45 mm, 100×: 0.18 mm). Cada muestra ocupa un trozo de ~8 × 6 mm con orilla irregular (fuera de
// él solo hay vidrio). La imagen sale INVERTIDA, como en el microscopio: si la laminilla se mueve a la derecha, la
// imagen se va a la izquierda.
//   - cebolla: epidermis teñida con lugol — «ladrillos» en hileras, pared celular gruesa, núcleo café.
//   - mejilla: mucosa con azul de metileno — células planas irregulares, sueltas, núcleo azul, SIN pared celular.
//   - hoja: epidermis del envés, sin tinción — células onduladas tipo rompecabezas y estomas (dos células oclusivas).

function azar(semilla) {          // mulberry32: mismo dibujo siempre
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const RX = 4000, RY = 3000;       // µm: semiejes del trozo de muestra
export const TEJIDO = { rx: RX, ry: RY };
function dentro(cx, cy, fase = 1.3) {   // orilla rasgada
  const ang = Math.atan2(cy / RY, cx / RX);
  const orilla = 1 + 0.10 * Math.sin(ang * 5 + fase) + 0.06 * Math.sin(ang * 11 + 0.4);
  return (cx / RX) ** 2 + (cy / RY) ** 2 < orilla * orilla;
}
function girado(x, y, giro) { return [x * Math.cos(giro) - y * Math.sin(giro), x * Math.sin(giro) + y * Math.cos(giro)]; }

// ---------------------------------------------------------------- epidermis de cebolla (lugol)
function crearCebolla(r) {
  const GIRO = (11 * Math.PI) / 180, celulas = [];
  for (let y = -RY * 1.3; y < RY * 1.3;) {
    const alto = 52 + r() * 22;
    let x = -RX * 1.3 - r() * 300;
    while (x < RX * 1.3) {
      const largo = 170 + r() * 170;
      const cx = x + largo / 2, cy = y + alto / 2;
      if (dentro(cx, cy)) {
        const j = () => (r() - 0.5) * 9;    // esquinas un poco chuecas (como el tejido real)
        const [wx, wy] = girado(cx, cy, GIRO);
        celulas.push({
          pts: [[x + j(), y + j()], [x + largo + j(), y + j()], [x + largo + j(), y + alto + j()], [x + j(), y + alto + j()]],
          wx, wy, nx: x + largo * (0.25 + r() * 0.5), ny: y + alto * (0.3 + r() * 0.4),
          nr: 8 + r() * 3.5, tono: r(), gran: Array.from({ length: 5 }, () => [x + r() * largo, y + r() * alto, 0.8 + r() * 1.4]),
        });
      }
      x += largo;
    }
    y += alto;
  }
  return { giro: GIRO, celulas };
}
function pintarCebolla(ctx, s, vis) {
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#8a5a2b";
  ctx.lineWidth = Math.max(2.6, 0.7 / s);
  for (const c of vis) {
    ctx.beginPath();
    c.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = `hsl(${40 + c.tono * 6}, ${62 + c.tono * 10}%, ${76 - c.tono * 7}%)`;
    ctx.fill();
    ctx.stroke();
  }
  for (const c of vis) {                    // núcleo; nucléolo y granulitos solo con aumento alto
    ctx.beginPath();
    ctx.ellipse(c.nx, c.ny, c.nr * 1.25, c.nr, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#9b6326";
    ctx.fill();
    if (s > 0.3) {
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = "#6e4318";
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(c.nx + c.nr * 0.25, c.ny - c.nr * 0.15, c.nr * 0.32, 0, Math.PI * 2);
      ctx.fillStyle = "#5a3412";
      ctx.fill();
      ctx.fillStyle = "rgba(150, 95, 40, .45)";
      for (const [gx, gy, gr] of c.gran) { ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.fill(); }
    }
  }
}

// ---------------------------------------------------------------- mucosa de la mejilla (azul de metileno)
// Células escamosas planas de 50-80 µm, de contorno irregular (polígono suave), sueltas en grupitos o solas, que a
// veces se enciman; membrana delgada (sin pared celular) y núcleo pequeño, ovalado, azul oscuro. Algunos pliegues.
function crearMejilla(r) {
  const celulas = [];
  const grupos = 160;                 // muchos grupitos: siempre hay células cerca del centro del campo
  for (let g = 0; g < grupos; g++) {
    let gx, gy;
    do { gx = (r() * 2 - 1) * RX; gy = (r() * 2 - 1) * RY; } while (!dentro(gx, gy, 0.6));
    const n = 4 + Math.floor(r() * 30), radioG = 80 + r() * 260;
    for (let k = 0; k < n; k++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * radioG;
      const cx = gx + Math.cos(a) * d, cy = gy + Math.sin(a) * d;
      const R = 24 + r() * 16, lados = 9, giro = r() * Math.PI;
      const pts = Array.from({ length: lados }, (_, i) => {
        const t = giro + (i / lados) * Math.PI * 2, rr = R * (0.72 + r() * 0.42);
        return [cx + Math.cos(t) * rr * 1.08, cy + Math.sin(t) * rr * 0.9];
      });
      celulas.push({
        pts, wx: cx, wy: cy, nx: cx + (r() - 0.5) * R * 0.5, ny: cy + (r() - 0.5) * R * 0.5, nr: 4 + r() * 1.8, ng: r() * Math.PI,
        tono: r(), pliegue: r() < 0.35 ? [cx + (r() - 0.5) * R, cy + (r() - 0.5) * R, r() * Math.PI, R * (0.5 + r() * 0.5)] : null,
        gran: Array.from({ length: 6 }, () => [cx + (r() - 0.5) * R * 1.3, cy + (r() - 0.5) * R * 1.1, 0.5 + r() * 0.9]),
      });
    }
  }
  // bacterias de la boca: puntitos muy chicos sobre y entre las células (se distinguen solo con 40×)
  const bacterias = Array.from({ length: 2600 }, () => { let x, y; do { x = (r() * 2 - 1) * RX; y = (r() * 2 - 1) * RY; } while (!dentro(x, y, 0.6)); return [x, y]; });
  return { giro: 0, celulas, bacterias };
}
function curvaSuave(ctx, pts) {     // contorno suave por los puntos medios (sin esquinas)
  const n = pts.length, m = (i) => [(pts[i % n][0] + pts[(i + 1) % n][0]) / 2, (pts[i % n][1] + pts[(i + 1) % n][1]) / 2];
  ctx.beginPath();
  ctx.moveTo(...m(0));
  for (let i = 1; i <= n; i++) ctx.quadraticCurveTo(pts[i % n][0], pts[i % n][1], ...m(i));
  ctx.closePath();
}
function pintarMejilla(ctx, s, vis, extra, lim, dx, dy) {
  ctx.lineJoin = "round";
  for (const c of vis) {
    curvaSuave(ctx, c.pts);
    ctx.fillStyle = `hsla(${206 + c.tono * 12}, ${55 + c.tono * 15}%, ${80 - c.tono * 8}%, .72)`;
    ctx.fill();
    ctx.strokeStyle = "rgba(40, 80, 150, .55)";           // membrana: delgada (no hay pared celular)
    ctx.lineWidth = Math.max(0.9, 0.5 / s);
    ctx.stroke();
    if (c.pliegue && s > 0.08) {
      const [px, py, a, L] = c.pliegue;
      ctx.beginPath();
      ctx.moveTo(px - Math.cos(a) * L / 2, py - Math.sin(a) * L / 2);
      ctx.quadraticCurveTo(px + Math.sin(a) * 4, py - Math.cos(a) * 4, px + Math.cos(a) * L / 2, py + Math.sin(a) * L / 2);
      ctx.strokeStyle = "rgba(40, 80, 150, .35)";
      ctx.stroke();
    }
  }
  for (const c of vis) {
    ctx.beginPath();
    ctx.ellipse(c.nx, c.ny, c.nr * 1.3, c.nr, c.ng, 0, Math.PI * 2);
    ctx.fillStyle = "#24427e";
    ctx.fill();
    if (s > 0.3) {
      ctx.fillStyle = "rgba(36, 66, 126, .35)";
      for (const [gx, gy, gr] of c.gran) { ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.fill(); }
    }
  }
  if (s > 0.3) {
    ctx.fillStyle = "rgba(25, 45, 100, .7)";
    for (const [x, y] of extra.bacterias) {
      if (Math.abs(x + dx) < lim && Math.abs(y + dy) < lim) { ctx.beginPath(); ctx.arc(x, y, 0.7, 0, Math.PI * 2); ctx.fill(); }
    }
  }
}

// ---------------------------------------------------------------- epidermis de hoja, envés (sin tinción)
// Malla de vértices con temblor (~48 µm): cada celda es una célula; sus paredes se dibujan onduladas (rompecabezas).
// En algunos vértices hay un estoma: dos células oclusivas en forma de frijol alrededor de un poro (ostiolo) y con
// cloroplastos (las demás células de la epidermis casi no tienen).
function crearHoja(r) {
  const P = 48, GIRO = (-23 * Math.PI) / 180;
  const nx = Math.ceil((RX * 2.6) / P), ny = Math.ceil((RY * 2.6) / P);
  const v = [];
  for (let j = 0; j <= ny; j++) {
    v.push([]);
    for (let i = 0; i <= nx; i++) v[j].push([-RX * 1.3 + i * P + (r() - 0.5) * P * 0.5, -RY * 1.3 + j * P + (r() - 0.5) * P * 0.5]);
  }
  const celulas = [], estomas = [];
  for (let j = 0; j < ny; j++) {
    for (let i = 0; i < nx; i++) {
      const q = [v[j][i], v[j][i + 1], v[j + 1][i + 1], v[j + 1][i]];
      const ids = [j * (nx + 1) + i, j * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i];
      const cx = (q[0][0] + q[2][0]) / 2, cy = (q[0][1] + q[2][1]) / 2;
      if (!dentro(cx, cy, 2.1)) continue;
      const [wx, wy] = girado(cx, cy, GIRO);
      // cada pared con su propia onda (2-3 lóbulos), definida por sus dos vértices: idéntica desde las dos células vecinas
      const ondas = [0, 1, 2, 3].map((k) => {
        const a = Math.min(ids[k], ids[(k + 1) % 4]), b = Math.max(ids[k], ids[(k + 1) % 4]), sem = (a * 7349 + b * 9157) % 997;
        return { n: 2 + (sem % 2), a: 4 + (sem % 5), adelante: ids[k] < ids[(k + 1) % 4] };
      });
      celulas.push({ q, wx, wy, ondas, tono: r() });
      if (r() < 0.11) {
        const [ex, ey] = q[2];
        const [ewx, ewy] = girado(ex, ey, GIRO);
        estomas.push({ x: ex, y: ey, wx: ewx, wy: ewy, ang: r() * Math.PI, abierto: 0.25 + r() * 0.75, clo: Array.from({ length: 10 }, () => [r(), r()]) });
      }
    }
  }
  return { giro: GIRO, celulas, estomas };
}
function pared(ctx, a, b, onda, ondulada) {
  if (!ondulada) { ctx.lineTo(b[0], b[1]); return; }
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), pasos = 10;
  const sg = onda.adelante ? 1 : -1, nxp = (-dy / L) * sg, nyp = (dx / L) * sg;   // normal y parámetro en el sentido canónico de la pared
  for (let k = 1; k <= pasos; k++) {
    const t = k / pasos, tc = onda.adelante ? t : 1 - t, o = Math.sin(tc * Math.PI * onda.n) * onda.a;
    ctx.lineTo(a[0] + dx * t + nxp * o, a[1] + dy * t + nyp * o);
  }
}
function pintarHoja(ctx, s, vis, extra, lim, dx, dy) {
  const ondulada = s > 0.12;               // con 4× las ondas no se distinguen: paredes rectas (más rápido)
  ctx.lineJoin = "round";
  ctx.lineWidth = Math.max(1.6, 0.6 / s);
  ctx.strokeStyle = "rgba(92, 112, 72, .85)";
  for (const c of vis) {
    ctx.beginPath();
    ctx.moveTo(c.q[0][0], c.q[0][1]);
    for (let k = 0; k < 4; k++) pared(ctx, c.q[k], c.q[(k + 1) % 4], c.ondas[k], ondulada);
    ctx.closePath();
    ctx.fillStyle = `hsl(${78 + c.tono * 14}, ${22 + c.tono * 10}%, ${86 - c.tono * 5}%)`;
    ctx.fill();
    ctx.stroke();
  }
  const ver = extra.estomas.filter((e) => Math.abs(e.wx + dx) < lim && Math.abs(e.wy + dy) < lim);
  for (const e of ver) {                   // dos células oclusivas (frijoles) y el poro entre ellas
    ctx.save();
    ctx.translate(e.x, e.y);
    ctx.rotate(e.ang);
    const L = 15, A = 11, poro = 1.2 + 3.2 * e.abierto;
    for (const lado of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(0, lado * (A / 2 + poro / 2) * 0.9, L, A / 2 + 1.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = "hsl(98, 38%, 62%)";
      ctx.fill();
      ctx.strokeStyle = "rgba(60, 90, 45, .95)";
      ctx.lineWidth = Math.max(1.4, 0.6 / s);
      ctx.stroke();
      if (s > 0.3) {                       // cloroplastos
        ctx.fillStyle = "hsl(110, 45%, 38%)";
        for (const [u, w] of e.clo) {
          ctx.beginPath();
          ctx.arc((u - 0.5) * L * 1.3, lado * (A / 2 + poro / 2) * 0.9 + (w - 0.5) * A * 0.6, 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.beginPath();                       // ostiolo (poro)
    ctx.ellipse(0, 0, L * 0.62, poro / 2, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(40, 52, 30, .85)";
    ctx.fill();
    ctx.restore();
  }
  return ver.length;
}

// ---------------------------------------------------------------- cajón: datos de cada muestra
export const MUESTRAS = {
  cebolla: {
    nombre: "Epidermis de cebolla", corto: "Cebolla", tincion: "Lugol (yodo)", fondo: ["#fbf3dc", "#efe2bf"], crear: crearCebolla, pintar: pintarCebolla,
    ve: ["Una capa delgada, como papel, con líneas finas.", "Células rectangulares tipo ladrillo, en hileras.", "Pared celular gruesa y núcleo café con nucléolo."],
  },
  mejilla: {
    nombre: "Mucosa de la mejilla", corto: "Mejilla", tincion: "Azul de metileno", fondo: ["#f5f7fb", "#e3e9f2"], crear: crearMejilla, pintar: pintarMejilla,
    ve: ["Casi nada: puntitos azules sueltos. Sube a 10×.", "Células planas sueltas, como manchitas azules irregulares.",
      "Núcleo azul oscuro y membrana delgada: no tienen pared celular (compáralas con la cebolla)."],
  },
  hoja: {
    nombre: "Epidermis de hoja (envés)", corto: "Hoja", tincion: "Sin tinción", fondo: ["#f7f8ef", "#e6ead6"], crear: crearHoja, pintar: pintarHoja,
    ve: ["Superficie verde pálido con una textura fina.", "Células onduladas tipo rompecabezas y estomas repartidos.",
      "Estoma: dos células oclusivas en forma de frijol, abiertas o cerradas."],
  },
};
const hechas = {};
export function muestra(id) {             // se genera una sola vez (misma semilla: siempre el mismo dibujo)
  if (!hechas[id]) hechas[id] = { id, ...MUESTRAS[id], ...MUESTRAS[id].crear(azar({ cebolla: 7, mejilla: 21, hoja: 33 }[id])) };
  return hechas[id];
}

// Campo de diámetro D px para un campo visual de `fov` µm, con la laminilla desplazada (dx, dy) µm por el carro.
// Devuelve cuántas células (o estructuras) quedan cerca del campo: 0 = solo vidrio.
export function dibujarCampo(ctx, D, m, fov, dx = 0, dy = 0) {
  const s = D / fov;                        // px por µm
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, D, D);
  const fondo = ctx.createRadialGradient(D / 2, D / 2, 0, D / 2, D / 2, D / 2);   // luz que atraviesa el vidrio
  fondo.addColorStop(0, m.fondo[0]);
  fondo.addColorStop(1, m.fondo[1]);
  ctx.fillStyle = fondo;
  ctx.fillRect(0, 0, D, D);
  // imagen invertida: un punto p de la laminilla está en p + d; en pantalla sale en −(p + d)
  ctx.translate(D / 2, D / 2);
  ctx.scale(-s, -s);
  ctx.translate(dx, dy);
  ctx.rotate(m.giro);
  const lim = fov / 2 + 260;
  const vis = m.celulas.filter((c) => Math.abs(c.wx + dx) < lim && Math.abs(c.wy + dy) < lim);
  m.pintar(ctx, s, vis, m, lim, dx, dy);
  ctx.restore();
  return vis.length;
}
