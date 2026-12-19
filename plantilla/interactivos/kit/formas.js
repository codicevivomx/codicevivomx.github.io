// Kit · formas simples para los choques de Maitl y de la cámara (idea de Gato, 16 dic). Solo números: sin 3D ni DOM
// (corre igual en node). Cada cosa de la mesa declara su forma COMO DATO; nadie mide mallas para chocar.
//
//   forma: { tipo: "caja", ancho, alto, fondo }      // ancho en x, fondo en z (m); lados paralelos a los ejes
//        | { tipo: "cilindro", radio, alto }         // de pie
//        | { tipo: "capsula", radio, alto }          // de pie, con las dos puntas redondas (un tubo de ensayo)
//   La forma va de pie sobre su base: ocupa de y a y + alto, centrada en (x, z).
//
//   solido(def)                       → la forma lista para chocar ({ id, tipo, x, y, z, hx, hz, r, alto }) o null si el dato no sirve
//   tocan(a, ax, ay, az, b)           → ¿`a` puesta en (ax, ay, az) se mete en `b`? (rozarse no cuenta)
//   sobreHuella(a, ax, az, b)         → ¿la huella de `a` (vista desde arriba) pisa la de `b`?
//   sacarPunto(p, radio, solidos, pisoY) → mueve el punto p = [x, y, z] (una bolita de ese radio: la cámara) fuera de
//                                       todo sólido y arriba del piso; regresa true si lo movió
// Costo: sumas, restas y una raíz por pareja. Nada reserva memoria por cuadro.
const fin = (v) => typeof v === "number" && Number.isFinite(v);
export const CAJA = 0, CILINDRO = 1, CAPSULA = 2;
const TIPOS = { caja: CAJA, cilindro: CILINDRO, capsula: CAPSULA };
const EPS = 1e-6;                                   // m: rozarse no es chocar

/** La forma lista para chocar, o null si el dato no sirve (la página puede fallar: no debe tumbar a nadie).
 * @param {any} def { id, x, y, z, forma } o la forma sola (queda en el origen)
 * @param {any} [en] dónde escribirla (para no reservar memoria en cada cuadro) */
export function solido(def, en) {
  const f = def && def.forma ? def.forma : def, tipo = f ? TIPOS[f.tipo] : undefined;
  if (tipo === undefined || !fin(f.alto) || !(f.alto > 0)) return null;
  const s = en || { id: null, tipo: 0, x: 0, y: 0, z: 0, hx: 0, hz: 0, r: 0, alto: 0, de: null };
  if (tipo === CAJA) { if (!fin(f.ancho) || !fin(f.fondo) || !(f.ancho > 0) || !(f.fondo > 0)) return null; s.hx = f.ancho / 2; s.hz = f.fondo / 2; s.r = Math.hypot(s.hx, s.hz); }
  else { if (!fin(f.radio) || !(f.radio > 0)) return null; s.r = f.radio; s.hx = s.hz = f.radio; }
  s.id = def.id ?? null; s.tipo = tipo; s.alto = f.alto; s.de = def;
  s.x = fin(def.x) ? def.x : 0; s.y = fin(def.y) ? def.y : 0; s.z = fin(def.z) ? def.z : 0;
  return s;
}
// el radio de una cápsula en la franja de alturas [t0, t1] medidas desde su base: en las puntas es más delgada
function radioEn(s, t0, t1) {
  if (s.tipo !== CAPSULA) return s.r;
  const r = Math.min(s.r, s.alto / 2);
  if (t1 >= r && t0 <= s.alto - r) return s.r;        // la franja toca la parte recta
  const d = t1 < r ? r - t1 : t0 - (s.alto - r);      // toda en una punta: lo más ancho de la franja
  return d >= r ? 0 : Math.sqrt(r * r - d * d) * (s.r / r);
}
// huellas (vistas desde arriba) con los radios ra y rb ya resueltos
function huellas(a, ax, az, ra, b, rb) {
  const dx = ax - b.x, dz = az - b.z;
  if (a.tipo !== CAJA && b.tipo !== CAJA) { const R = ra + rb - EPS; return R > 0 && dx * dx + dz * dz < R * R; }
  if (a.tipo === CAJA && b.tipo === CAJA) return Math.abs(dx) < a.hx + b.hx - EPS && Math.abs(dz) < a.hz + b.hz - EPS;
  // círculo contra rectángulo: el punto del rectángulo más cercano al centro del círculo
  const hx = a.tipo === CAJA ? a.hx : b.hx, hz = a.tipo === CAJA ? a.hz : b.hz, r = (a.tipo === CAJA ? rb : ra) - EPS;
  const qx = Math.abs(dx) - hx, qz = Math.abs(dz) - hz, px = qx > 0 ? qx : 0, pz = qz > 0 ? qz : 0;
  return r > 0 && px * px + pz * pz < r * r;
}
/** ¿La huella de `a` puesta en (ax, az) pisa la de `b`? (a lo ancho completo: sin adelgazar las puntas) */
export function sobreHuella(a, ax, az, b) { return huellas(a, ax, az, a.r, b, b.r); }
/** ¿`a` puesta con su base en (ax, ay, az) se mete en `b`? */
export function tocan(a, ax, ay, az, b) {
  const y0 = Math.max(ay, b.y), y1 = Math.min(ay + a.alto, b.y + b.alto);
  if (!(y1 - y0 > EPS)) return false;                 // una está arriba de la otra
  // caja o cilindro: su huella vale en toda la altura; cápsula: en la franja que comparten
  return huellas(a, ax, az, radioEn(a, y0 - ay, y1 - ay), b, radioEn(b, y0 - b.y, y1 - b.y));
}
/**
 * Saca un punto (con un radio: la cámara) de todo sólido y lo deja arriba del piso. Por cada sólido que lo contiene,
 * lo empuja por el camino más corto: arriba, abajo o de lado. Regresa true si lo movió.
 * @param {number[]} p [x, y, z], se corrige ahí mismo @param {number} radio @param {any[]} solidos @param {number} pisoY
 */
export function sacarPunto(p, radio, solidos, pisoY) {
  let movio = false;
  if (fin(pisoY) && p[1] < pisoY + radio) { p[1] = pisoY + radio; movio = true; }
  for (let vuelta = 0; vuelta < 2; vuelta++) {
    let alguno = false;
    for (let i = 0; i < solidos.length; i++) {
      const s = solidos[i]; if (!s) continue;
      const arriba = s.y + s.alto + radio - p[1], abajo = p[1] - (s.y - radio);
      if (!(arriba > EPS) || !(abajo > EPS)) continue;
      const dx = p[0] - s.x, dz = p[2] - s.z;
      let lado, nx = 0, nz = 0;                       // cuánto falta para salir de lado, y hacia dónde
      if (s.tipo === CAJA) {
        const fx = s.hx + radio - Math.abs(dx), fz = s.hz + radio - Math.abs(dz);
        if (!(fx > EPS) || !(fz > EPS)) continue;
        if (fx < fz) { lado = fx; nx = dx < 0 ? -1 : 1; } else { lado = fz; nz = dz < 0 ? -1 : 1; }
      } else {
        const d = Math.sqrt(dx * dx + dz * dz); lado = s.r + radio - d;
        if (!(lado > EPS)) continue;
        if (d > 1e-9) { nx = dx / d; nz = dz / d; } else nx = 1;
      }
      // por abajo solo si cabe entre el sólido y el piso
      const cabeAbajo = !fin(pisoY) || s.y - radio >= pisoY + radio;
      if (arriba <= lado && (arriba <= abajo || !cabeAbajo)) p[1] += arriba;
      else if (cabeAbajo && abajo < lado && abajo < arriba) p[1] -= abajo;
      else { p[0] += nx * lado; p[2] += nz * lado; }
      alguno = movio = true;
    }
    if (!alguno) break;
  }
  return movio;
}
