// La balanza para viaje-mano.mjs: la piedra, de la mesa al platillo y de regreso. Es la segunda pieza: comprueba que la prueba no depende del microscopio.
const B = "__balanza", donde = (V, id) => V.j(`${B}.agarre().objetos.find((q) => q.id === "${id}")`);
/** en la escena las muestras no traen nombre, pero sí cuál son */
const NOMBRA = `for (const s of __viaje.escenas) s.traverse((o) => { if (o.userData.muestra) o.name = o.userData.muestra; })`;
/** el dedo corrige en cada paso hasta que la cosa queda sobre (x, z), como en captura-balanza.mjs */
async function lleva(V, id, x, z) {
  await V.hasta(`!${B}.viajando()`); await V.corre(300); let p = await V.j(`${B}.pantallaMuestra("${id}")`); await V.dedo([0, 4, 8, 12, 16].map((d) => ({ x: p.x + d, y: p.y }))); p = { x: p.x + 16, y: p.y };
  if (!(await V.j(`${B}.agarre().mano`))) throw new Error(`no se dejó tomar ${id}: ${await V.ev(`JSON.stringify([${B}.nodoEn(${p.x - 16}, ${p.y}), ${B}.E.modo, ${B}.agarre().mano])`)}`);
  await V.corre(400);
  for (let k = 0; k < 60; k++) { const o = await donde(V, id), a = await V.j(`${B}.pantallaDe([${o.x}, ${o.y}, ${o.z}])`), b = await V.j(`${B}.pantallaDe([${x}, ${o.y}, ${z}])`), d = Math.hypot(b.x - a.x, b.y - a.y); if (d < 3) break; const k1 = Math.min(0.7, 18 / d); p = { x: p.x + (b.x - a.x) * k1, y: p.y + (b.y - a.y) * k1 }; await V.A.puntero("mover", p.x, p.y); await V.corre(50); }
  await V.alza(p); await V.corre(200); const s = await V.j(`(() => { const r = document.querySelector(".maitl-soltar").getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`); await V.toca(s); await V.corre(900);
}
export default {
  url: "balanza/index.html?captura=1&calidad=alta", listo: "!!window.__balanza && __balanza.listo()", mesa: 0, lleva: { piedra: /piedra/ },
  guiones: { piedra: { async hace(/** @type {any} */ V) { await V.corre(1200); await V.ev(NOMBRA); V.fase("la ida"); await V.foto("0"); await lleva(V, "piedra", -0.14, 0); await V.foto("1-en-el-platillo"); V.fase("el regreso"); await V.corre(1500); await lleva(V, "piedra", 0.16, 0.235); await V.foto("2-en-la-mesa"); } } },
};
