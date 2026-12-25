// Kit · formas simples para los choques de Maitl y de la cámara (idea de Gato, 16 dic). Solo números: sin 3D ni DOM
// (corre igual en node). Cada cosa de la mesa declara su forma COMO DATO; nadie mide mallas para chocar.
//
//   forma: { tipo: "caja", ancho, alto, fondo, giro? }   // ancho en x, fondo en z (m); giro: grados sobre el eje vertical
//        | { tipo: "cilindro", radio, alto }         // de pie
//        | { tipo: "capsula", radio, alto }          // de pie, con las dos puntas redondas (un tubo de ensayo)
//   La forma va de pie sobre su base: ocupa de y a y + alto, centrada en (x, z).
//   Hueco (24 dic, etapa 3; caja o cilindro): hueco: { radio, piso? } | { ancho, fondo, piso? }. Lo que cabe entra por arriba
//   y se apoya en el piso (su grueso en m); sin piso es un hoyo que atraviesa. El hueco va centrado y gira con su figura.
//   Compuesta: una lista de figuras, cada una con `en: [x, y, z]` desde la base del objeto (un soporte = base + varilla).
//
//   solido(def)                       → la forma lista para chocar ({ id, tipo, x, y, z, hx, hz, r, alto, partes }) o null si el dato no sirve
//   cadaParte(s, x, y, z, fn)         → fn(figura) por cada figura simple de `s`, ya puesta en el mundo
//   acostada(s, rumbo)                → `s` tirada a lo largo: su base queda en (x, z) y se extiende hacia `rumbo` (radianes)
//   tocan(a, ax, ay, az, b)           → ¿`a` puesta en (ax, ay, az) se mete en `b`? (rozarse no cuenta). `b`: figura simple
//   sobreHuella(a, ax, az, b)         → ¿la huella de `a` (vista desde arriba) pisa la de `b`?
//   cabe(a, ax, az, b)                → ¿la huella de `a` cabe en el hueco de `b`?
//   apoyoEn(a, ax, ay, az, b)         → la altura a la que queda la base de `a` descansando en `b`, o −∞ si no lo pisa
//   bajoDe(a, ax, ay, az, b)          → lo más que puede subir la base de `a` sin topar con `b`, que está arriba, o +∞
//   sacarPunto(p, radio, solidos, pisoY) → mueve el punto p = [x, y, z] (una bolita de ese radio: la cámara) fuera de
//                                       todo sólido y arriba del piso; regresa true si lo movió
// Costo: sumas, restas y una raíz por pareja. Nada reserva memoria por cuadro.
const fin = (v) => typeof v === "number" && Number.isFinite(v);
export const CAJA = 0, CILINDRO = 1, CAPSULA = 2;
const TIPOS = { caja: CAJA, cilindro: CILINDRO, capsula: CAPSULA };
const EPS = 1e-6;                                   // m: rozarse no es chocar
const COMPUESTAS = new WeakMap();                   // lista de figuras → sus partes ya leídas (la página repite la misma lista)

function leerHueco(f, tipo) {
  const h = f.hueco; if (h === undefined || h === null) return undefined;
  if (tipo === CAPSULA || typeof h !== "object") return null;
  const piso = h.piso ?? 0; if (!fin(piso) || piso < 0 || piso >= f.alto) return null;
  const medio = tipo === CAJA ? Math.min(f.ancho, f.fondo) / 2 : f.radio;
  if (h.radio !== undefined) return fin(h.radio) && h.radio > 0 && h.radio < medio ? { r: h.radio, hx: 0, hz: 0, piso } : null;
  if (tipo !== CAJA || !(h.ancho > 0 && h.ancho < f.ancho && h.fondo > 0 && h.fondo < f.fondo)) return null;
  return { r: 0, hx: h.ancho / 2, hz: h.fondo / 2, piso };
}
const vacio = () => ({ id: null, tipo: 0, x: 0, y: 0, z: 0, hx: 0, hz: 0, r: 0, alto: 0, c: 1, s: 0, recta: true, hueco: null, dx: 0, dy: 0, dz: 0, partes: null, de: null });

/** La forma lista para chocar, o null si el dato no sirve (la página puede fallar: no debe tumbar a nadie).
 * @param {any} def { id, x, y, z, forma } o la forma sola (queda en el origen)
 * @param {any} [en] dónde escribirla (para no reservar memoria en cada cuadro) */
export function solido(def, en) {
  const f = def && def.forma ? def.forma : def;
  if (en && f && en.f0 === f && en.f0alto === f.alto) {                    // la misma forma de la vez pasada: solo cambia dónde está
    en.id = def.id ?? null; en.de = def; en.x = fin(def.x) ? def.x : 0; en.y = fin(def.y) ? def.y : 0; en.z = fin(def.z) ? def.z : 0;
    if (en.partes) for (const p of en.partes) { p.id = en.id; p.de = def; }
    return en;
  }
  if (en) en.f0 = null;
  if (Array.isArray(f)) return compuesta(def, f, en);
  const tipo = f ? TIPOS[f.tipo] : undefined;
  if (tipo === undefined || !fin(f.alto) || !(f.alto > 0)) return null;
  let hx, hz, r;
  if (tipo === CAJA) { if (!fin(f.ancho) || !fin(f.fondo) || !(f.ancho > 0) || !(f.fondo > 0)) return null; hx = f.ancho / 2; hz = f.fondo / 2; r = Math.hypot(hx, hz); }
  else { if (!fin(f.radio) || !(f.radio > 0)) return null; r = hx = hz = f.radio; }
  const hueco = f.hueco === undefined ? undefined : leerHueco(f, tipo); if (hueco === null) return null;
  if (f.giro !== undefined && !fin(f.giro)) return null;
  const s = en || vacio(), g = (f.giro || 0) * Math.PI / 180;
  s.hx = hx; s.hz = hz; s.r = r; s.hueco = hueco || null; s.partes = null; s.dx = s.dy = s.dz = 0;
  s.c = g ? Math.cos(g) : 1; s.s = g ? Math.sin(g) : 0; s.recta = !g || tipo !== CAJA;
  s.id = def.id ?? null; s.tipo = tipo; s.alto = f.alto; s.de = def;
  s.x = fin(def.x) ? def.x : 0; s.y = fin(def.y) ? def.y : 0; s.z = fin(def.z) ? def.z : 0;
  if (en) { s.f0 = f; s.f0alto = f.alto; }
  return s;
}
function leerPartes(lista) {
  const L = [];
  for (const f of lista) {
    const p = f && !Array.isArray(f) ? solido({ forma: f }) : null, en = f?.en ?? [0, 0, 0]; if (!p || !Array.isArray(en) || en.length !== 3 || !en.every(fin) || en[1] < 0) return null;
    p.dx = en[0]; p.dy = en[1]; p.dz = en[2]; L.push(p);
  }
  return L.length ? L : null;
}
function compuesta(def, lista, en) {
  let P = COMPUESTAS.get(lista); if (P === undefined) { P = leerPartes(lista); COMPUESTAS.set(lista, P); }
  if (!P) return null;
  const s = en || vacio();
  s.id = def.id ?? null; s.tipo = -1; s.hueco = null; s.c = 1; s.s = 0; s.recta = true; s.de = def; s.dx = s.dy = s.dz = 0;
  s.partes = P.map((p) => ({ ...p, id: s.id, de: def }));        // propias: así dos objetos con la misma lista no se pisan
  medirPartes(s); if (en) { s.f0 = lista; s.f0alto = undefined; }
  s.x = fin(def.x) ? def.x : 0; s.y = fin(def.y) ? def.y : 0; s.z = fin(def.z) ? def.z : 0;
  return s;
}
function medirPartes(s) {
  s.alto = 0; s.r = 0;
  for (const p of s.partes) { s.alto = Math.max(s.alto, p.dy + p.alto); s.r = Math.max(s.r, Math.hypot(p.dx, p.dz) + p.r); }
  s.hx = s.hz = s.r;
}
/** `s` tirada a lo largo: una caja de su alto por su grueso. La base se queda en (x, z) y el cuerpo va hacia `rumbo` */
export function acostada(s, rumbo) {
  const g = s.partes ? Math.max(...s.partes.map((p) => Math.max(Math.abs(p.dx), Math.abs(p.dz)) + (p.tipo === CAJA ? Math.min(p.hx, p.hz) : p.r))) : s.tipo === CAJA ? Math.min(s.hx, s.hz) : s.r;
  const a = vacio(), p = vacio();
  Object.assign(p, { id: s.id, tipo: CAJA, hx: s.alto / 2, hz: g, r: Math.hypot(s.alto / 2, g), alto: 2 * g, de: s.de });
  Object.assign(a, { id: s.id, tipo: -1, de: s.de, partes: [p] });
  return girarAcostada(a, rumbo);
}
export function girarAcostada(a, rumbo) {
  const p = a.partes[0]; p.c = Math.cos(rumbo); p.s = Math.sin(rumbo); p.recta = Math.abs(p.s) < 1e-9 || Math.abs(p.c) < 1e-9 && Math.abs(p.hx - p.hz) < 1e-9;
  p.dx = p.c * p.hx; p.dz = -p.s * p.hx; medirPartes(a);
  return a;
}
/** `a` y `b` como un solo cuerpo, con la base de `b` en (dx, dy, dz) desde la de `a` (lo que carga una herramienta). La base sigue
 * siendo la de `a`: lo que `b` tenga más abajo no cuenta */
export function juntas(a, b, dx, dy, dz) {
  const s = vacio(), de = (q, x, y, z) => (q.partes || [q]).map((p) => ({ ...p, partes: null, dx: x + (q.partes ? p.dx : 0), dy: y + (q.partes ? p.dy : 0), dz: z + (q.partes ? p.dz : 0) }));
  const P = de(b, dx, dy, dz).filter((p) => p.dy + p.alto > 1e-3).map((p) => (p.dy < 0 ? { ...p, alto: p.alto + p.dy, dy: 0 } : p));
  Object.assign(s, { id: a.id, tipo: -1, de: a.de, partes: [...de(a, 0, 0, 0), ...P].map((p) => ({ ...p, id: a.id, de: a.de })) });
  medirPartes(s); return s;
}
/** Cada figura simple de `s` puesta en el mundo con la base de `s` en (x, y, z) */
export function cadaParte(s, x, y, z, fn) {
  if (!s.partes) { s.x = x; s.y = y; s.z = z; fn(s); return; }
  for (let i = 0; i < s.partes.length; i++) { const p = s.partes[i]; p.x = x + p.dx; p.y = y + p.dy; p.z = z + p.dz; fn(p); }
}
// el radio de una cápsula en la franja de alturas [t0, t1] medidas desde su base: en las puntas es más delgada
function radioEn(s, t0, t1) {
  if (s.tipo !== CAPSULA) return s.r;
  const r = Math.min(s.r, s.alto / 2);
  if (t1 >= r && t0 <= s.alto - r) return s.r;        // la franja toca la parte recta
  const d = t1 < r ? r - t1 : t0 - (s.alto - r);      // toda en una punta: lo más ancho de la franja
  return d >= r ? 0 : Math.sqrt(r * r - d * d) * (s.r / r);
}
// un punto del mundo en el sistema de una caja girada (three: rotation.y = giro → x local apunta a (c, −s))
const lx = (b, dx, dz) => dx * b.c - dz * b.s, lz = (b, dx, dz) => dx * b.s + dz * b.c;
// dos cajas, al menos una girada: hay un eje que las separa, o se pisan
function cajas(a, dx, dz, b) {
  const c = Math.abs(a.c * b.c + a.s * b.s), s = Math.abs(a.s * b.c - a.c * b.s);          // el giro entre las dos
  return Math.abs(lx(b, dx, dz)) < b.hx + a.hx * c + a.hz * s - EPS && Math.abs(lz(b, dx, dz)) < b.hz + a.hx * s + a.hz * c - EPS
    && Math.abs(lx(a, dx, dz)) < a.hx + b.hx * c + b.hz * s - EPS && Math.abs(lz(a, dx, dz)) < a.hz + b.hx * s + b.hz * c - EPS;
}
// huellas (vistas desde arriba) con los radios ra y rb ya resueltos
function huellas(a, ax, az, ra, b, rb) {
  const dx = ax - b.x, dz = az - b.z, R0 = a.r + b.r;
  if (dx * dx + dz * dz >= R0 * R0) return false;     // lejos: ni siquiera sus círculos se tocan
  if (a.tipo !== CAJA && b.tipo !== CAJA) { const R = ra + rb - EPS; return R > 0 && dx * dx + dz * dz < R * R; }
  if (a.tipo === CAJA && b.tipo === CAJA) return a.recta && b.recta && a.c === 1 && b.c === 1 ? Math.abs(dx) < a.hx + b.hx - EPS && Math.abs(dz) < a.hz + b.hz - EPS : cajas(a, dx, dz, b);
  // círculo contra rectángulo: el punto del rectángulo más cercano al centro del círculo
  const k = a.tipo === CAJA ? a : b, r = (a.tipo === CAJA ? rb : ra) - EPS;
  const qx = Math.abs(lx(k, dx, dz)) - k.hx, qz = Math.abs(lz(k, dx, dz)) - k.hz, px = qx > 0 ? qx : 0, pz = qz > 0 ? qz : 0;
  return r > 0 && px * px + pz * pz < r * r;
}
// ¿la huella de una figura simple cabe en el hueco de b?
function cabeUna(a, ax, az, ra, b) {
  const h = b.hueco, dx = ax - b.x, dz = az - b.z;
  if (a.tipo !== CAJA) {
    if (h.r) return Math.sqrt(dx * dx + dz * dz) + ra <= h.r + EPS;
    return Math.abs(lx(b, dx, dz)) + ra <= h.hx + EPS && Math.abs(lz(b, dx, dz)) + ra <= h.hz + EPS;
  }
  for (let i = 0; i < 4; i++) {                       // las cuatro esquinas de la caja
    const ex = i & 1 ? a.hx : -a.hx, ez = i & 2 ? a.hz : -a.hz, px = dx + ex * a.c + ez * a.s, pz = dz - ex * a.s + ez * a.c;
    if (h.r ? px * px + pz * pz > (h.r + EPS) * (h.r + EPS) : Math.abs(lx(b, px, pz)) > h.hx + EPS || Math.abs(lz(b, px, pz)) > h.hz + EPS) return false;
  }
  return true;
}
/** ¿La huella de `a` puesta en (ax, az) pisa la de `b`? (a lo ancho completo: sin adelgazar las puntas) */
export function sobreHuella(a, ax, az, b) {
  if (!a.partes) return huellas(a, ax, az, a.r, b, b.r);
  for (const p of a.partes) if (huellas(p, ax + p.dx, az + p.dz, p.r, b, b.r)) return true;
  return false;
}
/** ¿Toda la huella de `a` cabe en el hueco de `b`? */
export function cabe(a, ax, az, b) {
  if (!b.hueco) return false;
  if (!a.partes) return cabeUna(a, ax, az, a.r, b);
  for (const p of a.partes) if (!cabeUna(p, ax + p.dx, az + p.dz, p.r, b)) return false;
  return true;
}
function tocaUna(a, ax, ay, az, b) {
  const y0 = Math.max(ay, b.y), y1 = Math.min(ay + a.alto, b.y + b.alto);
  if (!(y1 - y0 > EPS)) return false;                 // una está arriba de la otra
  // caja o cilindro: su huella vale en toda la altura; cápsula: en la franja que comparten
  const ra = radioEn(a, y0 - ay, y1 - ay);
  if (!huellas(a, ax, az, ra, b, radioEn(b, y0 - b.y, y1 - b.y))) return false;
  // `a` es el recipiente y b está adentro: solo choca con su piso y su pared
  if (a.hueco && b.y >= ay + a.hueco.piso - EPS) { a.x = ax; a.z = az; if (cabeUna(b, b.x, b.z, b.r, a)) return false; }
  // con hueco solo estorban el piso y la pared
  return !b.hueco || (b.hueco.piso > 0 && b.y + b.hueco.piso - y0 > EPS) || !cabeUna(a, ax, az, ra, b);
}
/** ¿`a` puesta con su base en (ax, ay, az) se mete en `b`? */
export function tocan(a, ax, ay, az, b) {
  if (!a.partes) return tocaUna(a, ax, ay, az, b);
  for (let i = 0; i < a.partes.length; i++) { const p = a.partes[i]; if (tocaUna(p, ax + p.dx, ay + p.dy, az + p.dz, b)) return true; }
  return false;
}
// dónde descansa una figura simple en b: su tapa, o el piso del hueco si cabe en él
function descanso(a, ax, ay, az, b) {
  if (!huellas(a, ax, az, a.r, b, b.r)) return -Infinity;
  const t = b.hueco && cabeUna(a, ax, az, a.r, b) ? (b.hueco.piso > 0 ? b.y + b.hueco.piso : -Infinity) : b.y + b.alto;
  return t <= ay + EPS ? t : -Infinity;
}
/** La altura a la que queda la base de `a` descansando en `b`, o −∞ (no lo pisa, o `b` queda más arriba) */
export function apoyoEn(a, ax, ay, az, b) {
  if (!a.partes) return descanso(a, ax, ay, az, b);
  let t = -Infinity;
  for (let i = 0; i < a.partes.length; i++) { const p = a.partes[i], d = descanso(p, ax + p.dx, ay + p.dy, az + p.dz, b) - p.dy; if (d > t) t = d; }
  return t;
}
/** Hasta dónde puede subir la base de `a` antes de topar con `b` por abajo, o +∞ si no está encima */
export function bajoDe(a, ax, ay, az, b) {
  if (!a.partes) return b.y >= ay + a.alto - EPS && huellas(a, ax, az, a.r, b, b.r) && !(b.hueco && !b.hueco.piso && cabeUna(a, ax, az, a.r, b)) ? b.y - a.alto : Infinity;
  let t = Infinity;
  for (let i = 0; i < a.partes.length; i++) { const p = a.partes[i], d = bajoDe(p, ax + p.dx, ay + p.dy, az + p.dz, b) - p.dy; if (d < t) t = d; }
  return t;
}
/** El punto de la huella de `b` más cercano a (x, z), escrito en `en` = [x, z]; regresa la distancia (0: está encima) */
export function masCerca(b, x, z, en) {
  const dx = x - b.x, dz = z - b.z;
  if (b.tipo !== CAJA) { const d = Math.sqrt(dx * dx + dz * dz), k = d > b.r ? b.r / d : 1; en[0] = b.x + dx * k; en[1] = b.z + dz * k; return Math.max(0, d - b.r); }
  const u = Math.min(b.hx, Math.max(-b.hx, lx(b, dx, dz))), v = Math.min(b.hz, Math.max(-b.hz, lz(b, dx, dz)));
  en[0] = b.x + u * b.c + v * b.s; en[1] = b.z - u * b.s + v * b.c;
  return Math.hypot(x - en[0], z - en[1]);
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
      let dx = p[0] - s.x, dz = p[2] - s.z;
      if (!s.recta) { const u = lx(s, dx, dz); dz = lz(s, dx, dz); dx = u; }          // caja girada: se mide en su sistema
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
      else if (s.recta) { p[0] += nx * lado; p[2] += nz * lado; }
      else { p[0] += (nx * s.c + nz * s.s) * lado; p[2] += (nz * s.c - nx * s.s) * lado; }
      alguno = movio = true;
    }
    if (!alguno) break;
  }
  return movio;
}
