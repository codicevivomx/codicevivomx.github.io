// El círculo «de cerca» de las pesas: UNO SOLO (decisión de Gato, 28 dic). Empieza en la pesa que pide el paso, se pasa a la que toques y enseña su flecha con su número.
// Aquí vive a cuál pesa mira, desde dónde y qué dice su letrero. Quien pinta el círculo es cara.js; quien mueve la pesa, la pieza (Maitl). Los nombres y oficios salen de comodidad.json: no se escriben dos veces.
//   const X = crearPesas(P);  X.cual                        la pesa que enseña: "mover_500", "mover_100" o "mover_10"
//   X.cuadro(t, { agarrada, sigue, quieto })                → "otra" (cambió de pesa) · true (se está moviendo: pide otro cuadro) · false
//   X.vista() → { mira, desde, radio }                      la cámara del círculo · X.letrero(corto) → HTML · X.nombre()
//   X.linea(x0, y0, x1, y1) → [[x, y, x, y], …]             la línea del círculo a su pesa, cortada donde pasaría encima de otra pesa
import DATOS from "./pesar-datos.js";

/** cada regla, en metros desde el centro de la balanza. desde: del punto que se mira a los ojos. Las dos de atrás se miran desde más arriba: de frente, la pesa roja tapa su número cuando están juntas.
 *  radio: cuánto se ve alrededor. m: cuánto se aleja la pesa del centro antes de que el círculo la siga */
const REGLA = {
  mover_500: { id: "pesa_500", v: "jinete_500", max: 500, y: .1103, z: .0016, desde: [0, .2, .28], radio: .021, m: .0076, fila: 1 },
  mover_100: { id: "pesa_100", v: "jinete_100", max: 100, y: .1195, z: -.0172, desde: [0, .2, .28], radio: .021, m: .0076, fila: 0 },
  mover_10: { id: "pesa_10", v: "jinete_10", max: 10, y: .1035, z: .02, desde: [0, .0815, .33], radio: .0170, m: .0062, fila: 2 },
};
/** ms: el círculo se recorre de una pesa a otra; y lo que espera, ya sin dedo, antes de irse solo a la que sigue: primero se ve dónde quedó */
const PASA = 200, ESPERA = 700, suave = (k) => k * k * (3 - 2 * k), limita = (x, a, b) => Math.min(b, Math.max(a, x));
export const FILAS = Object.keys(REGLA), control = (c) => DATOS.controles[REGLA[c].id];
/** en qué brazo está, tal como lo dice el paso que la usa */ export const LUGAR = { mover_500: "En el brazo de en medio.", mover_100: DATOS.pasos.find((p) => p.usa.includes("pesa_100")).donde, mover_10: DATOS.pasos.find((p) => p.usa.includes("pesa_10")).donde };
/** los tres brazos, de atrás adelante, con la pesa que toca llena */
const dibujo = (c) => `<svg class="cual" viewBox="0 0 28 28" aria-hidden="true">${[0, 1, 2].map((i) => `<path d="M2.5 ${6 + 8 * i}h23"/>`).join("")}<rect x="8" y="${2 + 8 * REGLA[c].fila}" width="${c === "mover_10" ? 8 : 11}" height="8" rx="2"${c === "mover_10" ? ' class="roja"' : ""}/></svg>`;

export function crearPesas(P) {
  let cual = "mover_10", tocada = null, antes = null, desde = 0, sigueA = null, de = null, t0 = 0; const centro = { mover_500: .003, mover_100: .003, mover_10: .003 }, CAJA = {};
  const x = (c) => P.LARGO * P.E[REGLA[c].v] / REGLA[c].max, meta = (c) => { const R = REGLA[c], v = x(c); if (v < centro[c] - R.m) centro[c] = v + R.m; else if (v > centro[c] + R.m) centro[c] = v - R.m; centro[c] = limita(centro[c], .003, .178); return [centro[c] - .03, R.y, R.z, ...R.desde, R.radio]; };
  let hoy = meta(cual), dijo = hoy.join();
  const V = new P.THREE.Vector3(), nodo = (c) => P.partes[P.PESAS[c].nodo];
  /** la caja de una pesa en la pantalla: [izquierda, arriba, derecha, abajo] */
  function caja(c) { const o = nodo(c), m = CAJA[c] ??= (() => { const b = new P.THREE.Box3().setFromObject(o), p = o.getWorldPosition(new P.THREE.Vector3()); return [b.min.sub(p), b.max.sub(p)]; })(), p = o.getWorldPosition(new P.THREE.Vector3()); let a = 1e9, b = 1e9, d = -1e9, e = -1e9; for (const i of [0, 1]) for (const j of [0, 1]) for (const k of [0, 1]) { const q = P.aPantalla(V.set(p.x + m[i].x, p.y + m[j].y, p.z + m[k].z)); a = Math.min(a, q.x); d = Math.max(d, q.x); b = Math.min(b, q.y); e = Math.max(e, q.y); } return [a, b, d, e]; }
  function a(c, t) { if (c === cual) return false; de = hoy; t0 = t; cual = c; return true; }
  return {
    get cual() { return cual; }, get control() { return REGLA[cual].id; }, caja, max: () => REGLA[cual].max, radio: () => REGLA[cual].radio,
    /** al abrir: directo a la que toca, sin recorrido */ pon(sigue) { if (sigue && sigue !== antes) tocada = null; cual = tocada ?? sigue ?? cual; antes = sigue ?? antes; de = null; sigueA = null; hoy = meta(cual); dijo = hoy.join(); },
    /** @param {number} t @param {{ agarrada: string | null, sigue: string | null, sueltas: boolean, quieto: boolean }} o agarrada: la que trae el dedo · sigue: la que pide el paso, o null si ya está en equilibrio · sueltas: no hay dedo · quieto: con «menos movimiento» no hay recorrido */
    cuadro(t, { agarrada, sigue, sueltas, quieto }) {
      let otra = false; if (agarrada) { tocada = agarrada; sigueA = null; otra = a(agarrada, t); }
      else if (sueltas && sigue && sigue !== antes) { if (sigueA !== sigue) { sigueA = sigue; desde = t; } else if (t - desde >= ESPERA) { antes = sigue; sigueA = tocada = null; otra = a(sigue, t); } }      // lo que tocaste ya quedó: a la que sigue
      if (quieto) de = null; const m = meta(cual), k = de ? Math.min(1, (t - t0) / PASA) : 1; hoy = k < 1 ? m.map((v, i) => de[i] + (v - de[i]) * suave(k)) : m; if (k >= 1) de = null;
      const d = hoy.map((v) => v.toFixed(5)).join(), cambio = d !== dijo; dijo = d; return { otra, cambio, sigue: !!de || !!sigueA };
    },
    vista: () => ({ mira: hoy.slice(0, 3), desde: hoy.slice(3, 6), radio: hoy[6] }), nombre: () => control(cual).nombre, hace: () => control(cual).oficio.hace,
    letrero: () => `${dibujo(cual)}<span><b>${control(cual).oficio.hace}</b><small>${control(cual).nombre}</small></span>`,
    /** de la pesa al círculo, sin pasar encima de las otras dos: ahí la línea se corta, como si fuera por atrás */
    linea(x1, y1, r) {
      const K = caja(cual), x0 = (K[0] + K[2]) / 2, y0 = K[3] + 1, d = Math.hypot(x1 - x0, y1 - y0) || 1, fin = 1 - r / d, O = FILAS.filter((c) => c !== cual).map(caja).map(([a, b, c, e]) => [a - 2, b - 2, c + 2, e + 2]), L = []; let ini = null;
      for (let i = 0; i <= 48; i++) { const k = fin * i / 48, x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k, dentro = O.some((o) => x > o[0] && x < o[2] && y > o[1] && y < o[3]); if (!dentro && !ini) ini = [x, y]; if (ini && (dentro || i === 48)) { L.push([...ini, x, y]); ini = null; } }
      return L;
    },
  };
}

/** la perilla del cero mide unos 14 px en un celular: quien la toca desliza el dedo encima, no da la vuelta alrededor. Si el dedo empieza en ella, cuentan las dos cosas: subir o bajar la hace rodar, como la de
 *  verdad, y darle la vuelta la gira igual que siempre. Se separan solas: alrededor el dedo no se acerca ni se aleja del centro, y al rodarla solo se aleja. Si empieza afuera, se gira alrededor como antes.
 *  Va en «angulo» de crearGiro (kit/gestos.js). centro(): en px · radio(): la mitad de la perilla, en px. Regresa grados */
export function rueda(centro, radio, R = 14) {
  let g = null; const GR = 180 / Math.PI, f = (ev) => {
    const c = centro(), dx = ev.clientX - c.x, dy = ev.clientY - c.y, l = Math.hypot(dx, dy); if (!g) { const r = Math.max(R, radio()); g = { encima: l < r, r, x: ev.clientX, y: ev.clientY, suma: 0 }; } if (!g.encima) return l < R ? null : Math.atan2(dy, dx) * GR;
    const px = g.x - c.x, py = g.y - c.y, p = Math.hypot(px, py); let d; if (l < R || p < R) d = (ev.clientY - g.y) / g.r; else { d = Math.atan2(px * dy - py * dx, px * dx + py * dy) + (l - p) * dy / l / g.r; }
    g.x = ev.clientX; g.y = ev.clientY; return (g.suma += limita(d * GR, -29, 29)); };      // crearGiro no deja pasar más de 30° por movimiento
  f.empieza = () => { g = null; }; return f;
}
