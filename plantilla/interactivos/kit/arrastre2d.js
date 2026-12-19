// Kit · arrastre en 2D (pedido del carril C): mover con el dedo algo que la página dibuja en un lienzo 2D o en una caja
// de la página (la tira sobre la carta de colores, la gota sobre la laminilla, una etiqueta a su lugar) y soltarlo sobre
// un destino. El kit lleva el gesto; la página dibuja. Las medidas van en pixeles de CSS desde la esquina del elemento.
//
//   const A = crearArrastre2D({ lienzo: $("carta"),
//     objetos: () => [{ id: "tira", x, y, radio: 18 }],                  // dónde están AHORA (o { ancho, alto } en lugar de radio)
//     destinos: () => [{ id: "ph_7", x, y, radio: 20, acepta?: (obj) => bool }],
//     alMover: (obj, p, destino) => { POS[obj.id] = p; pintar(); },     // p: { x, y } del objeto; destino bajo él o null
//     alSoltar: (obj, destino, { de, en }) => …,                        // false o texto = no se pudo: regresa a `de`
//     alTocar: (obj) => …, alTomar: (obj) => …, activo: () => true });
//   A.arrastrando() · A.poner("tira", "ph_7") (controles alternativos y pruebas) · A.objetoEn(x, y) · A.quitar()
// El toque nunca mide menos de `minimo` px de radio (22: un dedo), aunque el dibujo sea más chico.
export function crearArrastre2D({ lienzo, objetos, destinos = () => [], alTomar, alMover, alSoltar, alTocar, activo = () => true, minimo = 22, umbral = 6 }) {
  const objs = () => (typeof objetos === "function" ? objetos() : objetos), dests = () => (typeof destinos === "function" ? destinos() : destinos) || [];
  const local = (e) => { const r = lienzo.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  // distancia al borde de la figura (0 si está dentro); las cajas se miden desde su centro
  const lejos = (o, p, extra = 0) => (o.ancho ? Math.max(Math.abs(p.x - o.x) - o.ancho / 2, Math.abs(p.y - o.y) - o.alto / 2, 0) : Math.max(0, Math.hypot(p.x - o.x, p.y - o.y) - (o.radio || 0))) - extra;
  function cercano(lista, p, /** @type {(o: any) => any} */ filtro = () => true) {
    let mejor = null, d0 = Infinity;
    for (const o of lista) {
      if (!filtro(o)) continue;
      const tope = Math.max(0, minimo - (o.ancho ? Math.min(o.ancho, o.alto) / 2 : o.radio || 0)), d = lejos(o, p);
      if (d <= tope && d < d0) { d0 = d; mejor = o; }
    }
    return mejor;
  }
  const objetoEn = (x, y) => cercano(objs(), { x, y });
  const destinoEn = (x, y, o = null) => cercano(dests(), { x, y }, (d) => !o || !d.acepta || d.acepta(o));
  let g = null;
  if (!lienzo.style.touchAction) lienzo.style.touchAction = "none";
  function terminar(o, d, de, en) {
    const r = alSoltar?.(o, d || null, { de, en });
    if (r === false || typeof r === "string") alMover?.(o, de, null);
    return r;
  }
  function abajo(e) {
    if (g || !activo()) return;
    const p = local(e), o = objetoEn(p.x, p.y);
    if (!o) return;
    g = { o, pid: e.pointerId, p0: p, de: { x: o.x, y: o.y }, dx: o.x - p.x, dy: o.y - p.y, movio: false, sobre: null, en: { x: o.x, y: o.y } };
    try { lienzo.setPointerCapture(e.pointerId); } catch { /* punteros sintéticos */ }
    e.preventDefault?.();
  }
  function mover(e) {
    if (!g || e.pointerId !== g.pid) return;
    const p = local(e);
    if (!g.movio) { if (Math.hypot(p.x - g.p0.x, p.y - g.p0.y) < umbral) return; g.movio = true; alTomar?.(g.o); }
    g.en = { x: p.x + g.dx, y: p.y + g.dy };
    g.sobre = destinoEn(g.en.x, g.en.y, g.o) || destinoEn(p.x, p.y, g.o);
    alMover?.(g.o, g.en, g.sobre);
  }
  function arriba(e) {
    if (!g || e.pointerId !== g.pid) return;
    const x = g; g = null;
    if (!x.movio) { alTocar?.(x.o, e); return; }
    terminar(x.o, e.type === "pointercancel" ? null : x.sobre, x.de, x.en);
  }
  const EVS = [["pointerdown", abajo], ["pointermove", mover], ["pointerup", arriba], ["pointercancel", arriba]];
  for (const [t, f] of EVS) lienzo.addEventListener(t, f);
  return {
    arrastrando: () => !!g?.movio, tomado: () => g?.o.id || null, sobre: () => g?.sobre?.id || null, objetoEn, destinoEn,
    poner(idObjeto, idDestino) {
      const o = objs().find((x) => x.id === idObjeto), d = idDestino == null ? null : dests().find((x) => x.id === idDestino);
      if (!o || (idDestino != null && !d) || (d?.acepta && !d.acepta(o))) return false;
      const de = { x: o.x, y: o.y }, en = d ? { x: d.x, y: d.y } : de;
      if (d) alMover?.(o, en, d);
      return terminar(o, d, de, en);
    },
    quitar() { for (const [t, f] of EVS) lienzo.removeEventListener(t, f); },
  };
}
