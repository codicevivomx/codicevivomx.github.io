// Kit · los rótulos de las piezas no se enciman (pulido del 12 dic, el cel de Gato: en el pH se amontonaban Vinagre,
// Limón, Agua, Agua con jabón y Bicarbonato). Se instala solo (lo importan guiame.js y resaltado.js) y acomoda los
// rótulos que la pieza ya pinta con la carcasa común: <span class="rotulo"> dentro de `#rotulos`, colocados por la
// pieza con left/top en cada cuadro. La pieza no cambia nada: el kit los corre con la propiedad `translate` (que se
// suma a su lugar) a un segundo o tercer renglón y, si aun así chocan, esconde todos menos el de la pieza TOCADA (el
// rótulo más cercano al último toque, por 4 s) y los que la pieza marque con la clase `elegida` o `del-paso`.
// Si a un rótulo le toca encima de un botón, de la ayuda o de la flecha del paso, primero se mueve a un lugar libre junto a su objeto; se esconde solo
// si no hay ninguno, y entonces sale al tocar el objeto. El del objeto del paso (el que señala la flecha) y el tocado nunca se esconden (Gato, 25 dic).
// Una pieza nueva puede usar mejor kit/etiquetas.js (crearEtiquetas), que hace lo mismo desde el principio.
// `?rotulos=no` lo apaga (pruebas). window.__rotulos: { vistos, corridos, escondidos, fallas } de la última pasada; «fallas», para las
// pruebas: lo que se quedó más de medio segundo encima de algo, o escondido siendo del paso.
import { acomodar, buscarLugar, trasBarrera } from "./acomodo.js";

let puesto = false;
/** Lleva un nombre a su lugar (en pixeles de su caja) sin que el navegador reacomode la página: con «left» y «top» costaba 8 de los 24 ms de cada
 *  cuadro al girar la mesa, con el procesador frenado 6 veces (26 dic). «ancla»: su «transform» de siempre @param {any} el @param {number} x @param {number} y */
export function llevarRotulo(el, x, y, ancla = "translate(-50%, 2px)") {
  const t = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) ${ancla}`; if (el.__lugar === t) return;
  if (!el.__lugar) { el.style.left = "0"; el.style.top = "0"; } el.__lugar = t; el.style.transform = t;
}
export function instalarRotulos({ cada = 120 } = {}) {
  if (puesto || typeof document === "undefined" || /[?&]rotulos=no\b/.test(location.search)) return;
  puesto = true;
  const estilo = document.createElement("style");
  estilo.textContent = ".rotulo.kit-encimado { visibility: hidden !important; }";
  document.head.append(estilo);
  let toque = null, tAnt = 0;
  addEventListener("pointerdown", (e) => { toque = { x: e.clientX, y: e.clientY, t: performance.now() }; }, true);
  const R = (window.__rotulos = { vistos: 0, corridos: 0, escondidos: 0, fallas: /** @type {string[]} */ ([]) }), DESDE = new Map();
  const falla = (/** @type {string} */ que, /** @type {boolean} */ si, /** @type {number} */ t) => { if (!si) DESDE.delete(que); else if (!DESDE.has(que)) DESDE.set(que, t); else if (t - DESDE.get(que) > 500 && !R.fallas.includes(que)) R.fallas.push(que); };
  function pasada(t) {
    requestAnimationFrame(pasada);
    if (t - tAnt < cada) return;
    tAnt = t;
    const cont = document.getElementById("rotulos");
    if (!cont || cont.hidden || !cont.getClientRects().length) return;
    const z = cont.getBoundingClientRect(), cajas = [], els = new Map();
    let k = 0;
    for (const el of /** @type {NodeListOf<HTMLElement>} */ (cont.querySelectorAll(".rotulo"))) {
      if (el.hidden || el.style.display === "none") { el.classList.remove("kit-encimado"); continue; }
      const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
      const dx = /** @type {any} */ (el).__kx || 0, dy = /** @type {any} */ (el).__ky || 0, id = "r" + k++;       // su lugar propio: sin lo que el kit ya lo corrió
      cajas.push({ id, x: r.left - dx + r.width / 2, y: r.top - dy, w: r.width, h: r.height });
      els.set(id, el);
    }
    R.vistos = cajas.length; R.corridos = 0; R.escondidos = 0;
    if (!cajas.length) return;
    // la ayuda de abajo («Peso y masa» a 360, 25 dic). No entra al primer acomodo: ahí un choque los quita todos
    const p = document.getElementById("pista"), rp = p?.textContent.trim() && p.checkVisibility({ visibilityProperty: true, opacityProperty: true }) ? p.getBoundingClientRect() : null;
    // y la flecha del paso, igual: el nombre que le queda debajo se cortaba («Ag▾a» en el pH, en PC). La que viaja no: pasaría escondiéndolos
    const s = document.querySelector(".kit-senal:not([hidden]):not([data-viaja])"), rs = s?.getBoundingClientRect();
    // y los botones de abajo («Bote» quedaba encima de «Ver la carta» en el pH, a 412; lo vio E): cuenta cada botón, no toda la franja
    const bs = [...document.querySelectorAll(".acciones > *")].filter((b) => b.checkVisibility({ visibilityProperty: true, opacityProperty: true })).map((b) => b.getBoundingClientRect());
    // y lo que sale por un rato: el aviso, la tarjeta del reto y los controles alternativos (antes cada pieza escondía sus nombres por su cuenta)
    const ratos = ["aviso", "reto-campo", "alternativos", "lupa"].map((i) => document.getElementById(i)).filter((b) => b?.checkVisibility({ visibilityProperty: true, opacityProperty: true })).map((b) => b?.getBoundingClientRect());
    const tapan = [rp, rs, ...bs, ...ratos].filter((q) => q?.width && q.height);
    const caja = /** @type {any} */ (s)?.__caja, estorbos = tapan.map((q) => ({ x0: q.left, y0: q.top, x1: q.right, y1: q.bottom })), barreras = [rp, ...bs, ...ratos].filter((q) => q?.width && q.height).map((q) => ({ x0: q.left, y0: q.top, x1: q.right, y1: q.bottom })), primero = [], paso = [];
    if (caja) {                                            // el del objeto del paso: el que está pegado a lo que señala la flecha
      let mejor = null, d0 = 40;
      for (const c of cajas) { const d = Math.hypot(Math.max(0, caja.left - c.x - c.w / 2, c.x - c.w / 2 - caja.right), Math.max(0, caja.top - c.y - c.h, c.y - caja.bottom)) + 0.1 * Math.abs(c.x - (caja.left + caja.right) / 2); if (d < d0) { d0 = d; mejor = c.id; } }
      if (mejor) paso.push(mejor);
    }
    for (const c of cajas) if (els.get(c.id).matches(".elegida, .del-paso, [data-elegida]")) primero.push(c.id);
    for (const id of paso) if (!primero.includes(id)) primero.push(id);
    if (toque && t - toque.t < 4000) {                     // la pieza tocada: el rótulo más cercano al dedo (≤ 90 px)
      let mejor = null, d0 = 90;
      for (const c of cajas) { const d = Math.hypot(c.x - toque.x, c.y - 20 - toque.y); if (d < d0) { d0 = d; mejor = c.id; } }
      if (mejor && !primero.includes(mejor)) primero.push(mejor);
    }
    // su lugar; si choca, uno, dos o tres renglones más abajo (nunca hacia arriba: ahí está la pieza)
    const lug = acomodar(cajas, { zona: { x0: z.left + 2, y0: z.top, x1: z.right - 2, y1: z.bottom }, primero, margen: 2,
      lugares: (c) => [0, 1, 2, 3].map((n) => ({ x: c.x - c.w / 2, y: c.y + n * (c.h + 3) })) });
    const zona = { x0: z.left + 2, y0: z.top, x1: z.right - 2, y1: z.bottom }, enCaja = (c, l) => ({ x0: l.x, y0: l.y, x1: l.x + c.w, y1: l.y + c.h });
    const encima = (b) => estorbos.some((q) => b.x0 < q.x1 && b.x1 > q.x0 && b.y0 < q.y1 && b.y1 > q.y0), puestos = new Map();
    for (const c of cajas) if (lug[c.id] && !encima(enCaja(c, lug[c.id])) && !trasBarrera(c, enCaja(c, lug[c.id]), barreras)) puestos.set(c.id, lug[c.id]);
    // los que quedaron encima de algo: primero los que mandan; cada uno, al lugar libre más a la mano junto a su objeto
    // «#rotulos».__cuerpos = () => [{ x0, y0, x1, y1 }], en pixeles de la ventana: los aparatos sobre los que un nombre movido parecería suyo («100 g» en la balanza)
    const cuerpos = /** @type {any} */ (cont).__cuerpos?.() || [];
    for (const c of cajas.filter((x) => lug[x.id] && !puestos.has(x.id)).sort((a, b) => Number(primero.includes(b.id)) - Number(primero.includes(a.id)))) {
      const el = els.get(c.id), o = buscarLugar(c, { estorbos: [...estorbos, ...cuerpos], barreras, ocupadas: cajas.filter((x) => puestos.has(x.id)).map((x) => enCaja(x, puestos.get(x.id))), otras: cajas.filter((x) => x !== c).map((x) => ({ x: x.x, y: x.y + x.h / 2 })), zona, antes: el.__kx || el.__ky ? { dx: el.__kx || 0, dy: el.__ky || 0 } : null, fuerza: primero.includes(c.id) });
      if (o) puestos.set(c.id, { x: c.x - c.w / 2 + o.dx, y: c.y + o.dy });
    }
    for (const c of cajas) {
      const el = els.get(c.id), l = puestos.get(c.id);
      el.classList.toggle("kit-encimado", !l); falla(`«${el.textContent}» encima de un botón, la ayuda o la flecha`, !!l && encima(enCaja(c, l)), t); falla(`escondido el nombre del paso: «${el.textContent}»`, !l && paso.includes(c.id), t);
      if (!l) { R.escondidos++; continue; }
      const dx = Math.round(l.x - (c.x - c.w / 2)), dy = Math.round(l.y - c.y);
      if (dx || dy) R.corridos++;
      if (dx !== (el.__kx || 0) || dy !== (el.__ky || 0)) { el.__kx = dx; el.__ky = dy; el.style.translate = dx || dy ? `${dx}px ${dy}px` : ""; }
    }
  }
  requestAnimationFrame(pasada);
}
instalarRotulos();
