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
