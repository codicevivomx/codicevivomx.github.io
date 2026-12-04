// Epidermis de cebolla teñida con lugol, DIBUJADA (no foto): «ladrillos» alargados en hileras, con pared celular
// marcada y un núcleo por célula. Todo en micrómetros; el campo visual depende del objetivo
// (número de campo 18 mm del ocular 10× → 4×: 4.5 mm, 10×: 1.8 mm, 40×: 0.45 mm).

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

const RADIO_MUESTRA = 3200;        // µm: tejido generado alrededor del centro
const GIRO = (11 * Math.PI) / 180; // las hileras van un poco inclinadas

export function crearCelulas(semilla = 7) {
  const r = azar(semilla);
  const celulas = [];
  for (let y = -RADIO_MUESTRA; y < RADIO_MUESTRA;) {
    const alto = 52 + r() * 22;
    let x = -RADIO_MUESTRA - r() * 300;
    while (x < RADIO_MUESTRA) {
      const largo = 170 + r() * 170;
      const j = () => (r() - 0.5) * 9;    // esquinas un poco chuecas (hecho a mano, como el tejido real)
      const pts = [[x + j(), y + j()], [x + largo + j(), y + j()], [x + largo + j(), y + alto + j()], [x + j(), y + alto + j()]];
      celulas.push({
        pts, cx: x + largo / 2, cy: y + alto / 2,
        nx: x + largo * (0.25 + r() * 0.5), ny: y + alto * (0.3 + r() * 0.4),
        nr: 8 + r() * 3.5, tono: r(), gran: Array.from({ length: 5 }, () => [x + r() * largo, y + r() * alto, 0.8 + r() * 1.4]),
      });
      x += largo;
    }
    y += alto;
  }
  return celulas;
}

// Dibuja el campo (círculo de diámetro D px) para un campo visual de `fov` µm. `brillo` 0-1 (intensidad de luz).
export function dibujarCampo(ctx, D, celulas, fov, brillo = 1) {
  const s = D / fov;                        // px por µm
  ctx.save();
  ctx.clearRect(0, 0, D, D);
  ctx.beginPath();
  ctx.arc(D / 2, D / 2, D / 2, 0, Math.PI * 2);
  ctx.clip();
  // fondo: luz que atraviesa la capa (amarillo del lugol)
  const fondo = ctx.createRadialGradient(D / 2, D / 2, 0, D / 2, D / 2, D / 2);
  fondo.addColorStop(0, "#f7e7b8");
  fondo.addColorStop(1, "#e9cf8f");
  ctx.fillStyle = fondo;
  ctx.fillRect(0, 0, D, D);

  ctx.translate(D / 2, D / 2);
  ctx.scale(s, s);
  ctx.rotate(GIRO);
  const lim = fov / 2 + 400;
  const pared = Math.max(2.6, 0.7 / s);    // µm (al menos ~0.7 px)
  const vis = celulas.filter((c) => Math.abs(c.cx) < lim && Math.abs(c.cy) < lim);

  // pared celular: contorno café de cada «ladrillo»
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#8a5a2b";
  ctx.lineWidth = pared;
  for (const c of vis) {
    ctx.beginPath();
    c.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = `hsl(${40 + c.tono * 6}, ${62 + c.tono * 10}%, ${76 - c.tono * 7}%)`;
    ctx.fill();
    ctx.stroke();
  }
  // núcleo: café oscuro con halo, y nucléolo (solo se distingue con 40×)
  for (const c of vis) {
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
      ctx.fillStyle = "rgba(150, 95, 40, .45)";       // granulitos del citoplasma
      for (const [gx, gy, gr] of c.gran) {
        ctx.beginPath();
        ctx.arc(gx, gy, gr, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();
  if (brillo < 1) {                          // menos luz → más oscuro
    ctx.fillStyle = `rgba(0,0,0,${(1 - brillo) * 0.85})`;
    ctx.fillRect(0, 0, D, D);
  }
}
