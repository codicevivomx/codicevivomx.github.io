// Epidermis de cebolla teñida con lugol, DIBUJADA (no foto): «ladrillos» alargados en hileras, con pared celular
// marcada y un núcleo por célula, en un trozo de tejido de ~8 × 6 mm con orilla irregular (fuera de él solo hay vidrio).
// Todo en micrómetros. El campo visual depende del objetivo (número de campo 18 mm del ocular 10× → 4×: 4.5 mm,
// 10×: 1.8 mm, 40×: 0.45 mm, 100×: 0.18 mm). La imagen sale INVERTIDA, como en el microscopio: si la laminilla se
// mueve a la derecha, la imagen se va a la izquierda.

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

const RX = 4000, RY = 3000;       // µm: semiejes del trozo de tejido
const GIRO = (11 * Math.PI) / 180; // las hileras van un poco inclinadas
const CG = Math.cos(GIRO), SG = Math.sin(GIRO);

export function crearCelulas(semilla = 7) {
  const r = azar(semilla);
  const celulas = [];
  for (let y = -RY * 1.3; y < RY * 1.3;) {
    const alto = 52 + r() * 22;
    let x = -RX * 1.3 - r() * 300;
    while (x < RX * 1.3) {
      const largo = 170 + r() * 170;
      const cx = x + largo / 2, cy = y + alto / 2;
      const ang = Math.atan2(cy / RY, cx / RX);
      const orilla = 1 + 0.10 * Math.sin(ang * 5 + 1.3) + 0.06 * Math.sin(ang * 11 + 0.4);   // orilla rasgada
      if ((cx / RX) ** 2 + (cy / RY) ** 2 < orilla * orilla) {
        const j = () => (r() - 0.5) * 9;    // esquinas un poco chuecas (como el tejido real)
        celulas.push({
          pts: [[x + j(), y + j()], [x + largo + j(), y + j()], [x + largo + j(), y + alto + j()], [x + j(), y + alto + j()]],
          wx: cx * CG - cy * SG, wy: cx * SG + cy * CG,                 // centro ya girado (para recortar rápido)
          nx: x + largo * (0.25 + r() * 0.5), ny: y + alto * (0.3 + r() * 0.4),
          nr: 8 + r() * 3.5, tono: r(), gran: Array.from({ length: 5 }, () => [x + r() * largo, y + r() * alto, 0.8 + r() * 1.4]),
        });
      }
      x += largo;
    }
    y += alto;
  }
  return celulas;
}

// Campo de diámetro D px para un campo visual de `fov` µm, con la laminilla desplazada (dx, dy) µm por el carro.
export function dibujarCampo(ctx, D, celulas, fov, dx = 0, dy = 0) {
  const s = D / fov;                        // px por µm
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, D, D);
  const fondo = ctx.createRadialGradient(D / 2, D / 2, 0, D / 2, D / 2, D / 2);   // luz que atraviesa el vidrio
  fondo.addColorStop(0, "#fbf3dc");
  fondo.addColorStop(1, "#efe2bf");
  ctx.fillStyle = fondo;
  ctx.fillRect(0, 0, D, D);

  // imagen invertida: un punto p de la laminilla está en p + d; en pantalla sale en −(p + d)
  ctx.translate(D / 2, D / 2);
  ctx.scale(-s, -s);
  ctx.translate(dx, dy);
  ctx.rotate(GIRO);
  const lim = fov / 2 + 260;
  const pared = Math.max(2.6, 0.7 / s);
  const vis = celulas.filter((c) => Math.abs(c.wx + dx) < lim && Math.abs(c.wy + dy) < lim);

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
      for (const [gx, gy, gr] of c.gran) {
        ctx.beginPath();
        ctx.arc(gx, gy, gr, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();
  return vis.length;
}
