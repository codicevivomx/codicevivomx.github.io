// Kit · acomodo de cajas que no deben encimarse (rótulos, etiquetas). Sin DOM ni three: solo números.
// cajas: [{ id, x, y (px del ancla: centro a lo ancho, orilla de arriba), w, h }] · primero: ids que mandan (la pieza
// tocada, la del paso): se colocan antes y nunca se esconden · zona: { x0, y0, x1, y1 } donde pueden ir
// lugares(c) → [{ x, y }] (esquina de arriba a la izquierda) en orden de preferencia; por defecto: abajo del ancla,
// arriba, abajo en un segundo renglón y arriba en un segundo renglón.
// → { [id]: { x, y, lugar } | null }. Si aun con los lugares alternos dos chocan, se devuelven solo las que mandan
// (regla de Gato, 12 dic: «si chocan, se muestra solo la de la pieza tocada o la del paso»).
const choca = (a, b, m) => a.x0 < b.x1 + m && a.x1 > b.x0 - m && a.y0 < b.y1 + m && a.y1 > b.y0 - m;
export function acomodar(cajas, { zona, primero = [], sep = 4, margen = 3, lugares = null } = /** @type {Record<string, any>} */ ({})) {
  const Z = zona || { x0: -Infinity, y0: -Infinity, x1: Infinity, y1: Infinity };
  const manda = (c) => primero.includes(c.id);
  const orden = [...cajas].sort((a, b) => (manda(b) - manda(a)) || a.x - b.x || a.y - b.y);
  const porDefecto = (c) => [c.y + sep, c.y - sep - c.h, c.y + sep + c.h + 2, c.y - sep - 2 * c.h - 2].map((y) => ({ x: c.x - c.w / 2, y }));
  const opciones = (c) => (lugares || porDefecto)(c).map((o, lugar) => {
    const x = Math.min(Math.max(o.x, Z.x0), Math.max(Z.x0, Z.x1 - c.w));
    return { x, y: o.y, lugar, x0: x, y0: o.y, x1: x + c.w, y1: o.y + c.h };
  });
  const puestas = [], out = {};
  let choque = false;
  for (const c of orden) {
    const ops = opciones(c), dentro = ops.filter((o) => o.y0 >= Z.y0 && o.y1 <= Z.y1);
    const libre = (dentro.length ? dentro : ops).find((o) => puestas.every((p) => !choca(o, p, margen)));
    if (libre) { puestas.push(libre); out[c.id] = { x: libre.x, y: libre.y, lugar: libre.lugar }; }
    else if (manda(c)) { const o = dentro[0] || ops[0]; puestas.push(o); out[c.id] = { x: o.x, y: o.y, lugar: o.lugar }; choque = true; }
    else { out[c.id] = null; choque = true; }
  }
  if (choque) for (const c of cajas) if (!manda(c)) out[c.id] = null;
  return out;
}

/** ¿el nombre quedaría al otro lado de la ayuda, un aviso o los botones? Ahí ya no está junto a su objeto («Latón» entre la ayuda y los botones, a 360 × 640)
 *  @param {any} c su lugar propio · @param {any} b la caja donde iría · @param {any[]} barreras */
export const trasBarrera = (c, b, barreras) => barreras.some((q) => q.y0 > c.y - 3 * (c.h + 3) - 8 && b.y0 >= q.y0 && b.x0 < q.x1 && b.x1 > q.x0);
/**
 * Un lugar libre junto a su objeto para el rótulo que quedó encima de algo (un botón, la ayuda, la flecha del paso). Gato, 25 dic: primero se mueve; se
 * esconde solo si no hay lugar, y nunca el de lo que el paso pide usar ni el de lo que se acaba de tocar («fuerza»: busca más lejos y siempre da uno).
 * c: { x (centro), y (orilla de arriba), w, h }, su lugar propio · estorbos y ocupadas: [{ x0, y0, x1, y1 }] · otras: centros [{ x, y }] de los demás
 * rótulos: nunca queda más cerca del objeto de otro que del suyo · antes: { dx, dy } de la vez pasada, para que no brinque de un lado a otro
 * → { dx, dy } o null
 */
export function buscarLugar(c, { estorbos = [], ocupadas = [], otras = [], barreras = [], zona, antes = null, fuerza = false }) {
  const x0 = c.x - c.w / 2, cy = c.y + c.h / 2, toca = (b, L, m) => L.some((q) => choca(b, q, m));
  const sirve = ({ dx, dy }, conDueno = true) => {
    const b = { x0: x0 + dx, y0: c.y + dy, x1: x0 + dx + c.w, y1: c.y + dy + c.h };
    if (b.x0 < zona.x0 || b.x1 > zona.x1 || b.y0 < zona.y0 || b.y1 > zona.y1 || toca(b, estorbos, 2) || toca(b, ocupadas, 2) || trasBarrera(c, b, barreras)) return false;
    return !conDueno || otras.every((o) => Math.hypot(c.x + dx - o.x, cy + dy - o.y) > Math.hypot(dx, dy));
  };
  const r = c.h + 3, lado = c.w / 2 + 14, junto = [[0, 0], [0, 1], [0, 2], [1, 0], [-1, 0], [1, -1], [-1, -1], [0, -1], [1, 1], [-1, 1]].map(([n, m]) => ({ dx: n * lado, dy: m * r }));
  // no más de un renglón arriba: a dos, «100 g» quedaba al pie de la balanza y parecía lo que marcaba («Peso y masa», paso 11 a 360; lo vio G)
  const cerca = [junto[0], ...(antes && (fuerza || (Math.abs(antes.dx) <= lado + 1 && antes.dy >= -r - 1)) ? [antes] : []), ...junto.slice(1)].find((o) => sirve(o)); if (cerca || !fuerza) return cerca || null;
  // el que no se puede esconder: en vueltas cada vez más grandes; primero sin acercarse a otro objeto y, si ni así, donde quepa
  for (const conDueno of [true, false]) for (let d = r; d < 420; d += 12) for (let k = 0; k < 16; k++) { const g = Math.PI / 2 - k * Math.PI / 8, o = { dx: Math.cos(g) * d, dy: Math.sin(g) * d }; if (sirve(o, conDueno)) return o; }
  return { dx: 0, dy: 0 };
}
