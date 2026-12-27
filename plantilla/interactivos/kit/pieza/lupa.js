// Molde · la lupa: el alumno se acerca con dos dedos (o con la rueda, en PC) a lo que ya se está viendo. No gira ni cambia de paso: agranda un pedazo
// de la misma imagen, con todo su detalle, y lo que se dibuja encima (números, marcas) lo sigue porque sale de la misma cámara.
//   dos dedos: acercar y mover · un dedo sobre el dibujo, ya de cerca: mover · dos toques: acercar o regresar · al cambiar de vista regresa sola
// Con el segundo dedo se suelta lo que el primero hubiera tomado («pz-cancela»): acercarse nunca mueve una marca ni una pesa.
// La usa kit/pieza/tlahcuilo.js; aquí no se toca la cámara, solo se dice qué pedazo de la pantalla se ve: { k, x, y }.
const MAX = 5, CERCA = 2.4, DOBLE_MS = 320, DOBLE_PX = 28, VUELVE_MS = 420;
const limita = (/** @type {number} */ v, /** @type {number} */ a, /** @type {number} */ b) => Math.min(b, Math.max(a, v));

/** @param {{ app: HTMLElement, lienzo: HTMLElement, quieto: () => boolean, alCambiar: () => void }} o */
export function crearLupa({ app, lienzo, quieto, alCambiar }) {
  const dedos = /** @type {Map<number, { x: number, y: number }>} */ (new Map()), L = { k: 1, x: 0, y: 0 };
  /** @type {any} */ let par = null, uno = null, anima = null, toque = null;
  function fija(/** @type {number} */ k, /** @type {number} */ x, /** @type {number} */ y) {
    const w = lienzo.clientWidth, h = lienzo.clientHeight; L.k = limita(k, 1, MAX); if (L.k < 1.02) L.k = 1;
    L.x = limita(x, 0, w - w / L.k); L.y = limita(y, 0, h - h / L.k); alCambiar();
  }
  /** acerca dejando bajo el dedo lo que estaba bajo el dedo; (qx, qy): a dónde se movió ese punto */
  const acerca = (/** @type {number} */ k, /** @type {number} */ px, /** @type {number} */ py, de = { ...L }, qx = px, qy = py) => { const n = limita(k, 1, MAX); fija(n, de.x + px / de.k - qx / n, de.y + py / de.k - qy / n); };
  function ve(/** @type {{ k: number, x: number, y: number }} */ a) { if (quieto()) { anima = null; fija(a.k, a.x, a.y); } else { anima = { de: { ...L }, a, t0: performance.now() }; alCambiar(); } }
  const enLienzo = (/** @type {any} */ e) => { const r = lienzo.getBoundingClientRect(); return [e.x - r.left, e.y - r.top]; };
  const medio = () => { const [a, b] = [...dedos.values()].map(enLienzo); return { d: Math.max(20, Math.hypot(a[0] - b[0], a[1] - b[1])), x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 }; };

  app.addEventListener("pointerdown", (/** @type {PointerEvent} */ e) => {
    if (e.pointerType === "mouse" && e.button) return;
    dedos.set(e.pointerId, { x: e.clientX, y: e.clientY }); anima = null;
    if (dedos.size === 2) { dispatchEvent(new Event("pz-cancela")); uno = toque = null; par = { ...medio(), de: { ...L } }; e.stopPropagation(); return; }
    if (dedos.size > 2) { e.stopPropagation(); return; }
    if (!lienzo.contains(/** @type {Node} */ (e.target))) { toque = null; return; }
    const [x, y] = enLienzo({ x: e.clientX, y: e.clientY });
    if (toque && e.timeStamp - toque.t < DOBLE_MS && Math.hypot(x - toque.x, y - toque.y) < DOBLE_PX) { toque = null; ve(L.k > 1 ? { k: 1, x: 0, y: 0 } : { k: CERCA, x: limita(x - x / CERCA, 0, lienzo.clientWidth * (1 - 1 / CERCA)), y: limita(y - y / CERCA, 0, lienzo.clientHeight * (1 - 1 / CERCA)) }); return; }
    toque = { x, y, t: e.timeStamp }; if (L.k > 1) uno = { id: e.pointerId, x: e.clientX, y: e.clientY };
  }, true);
  app.addEventListener("pointermove", (/** @type {PointerEvent} */ e) => {
    if (!dedos.has(e.pointerId)) return; dedos.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (par && dedos.size === 2) { const m = medio(); acerca(par.de.k * m.d / par.d, par.x, par.y, par.de, m.x, m.y); e.stopPropagation(); }
    else if (uno?.id === e.pointerId) { fija(L.k, L.x - (e.clientX - uno.x) / L.k, L.y - (e.clientY - uno.y) / L.k); uno.x = e.clientX; uno.y = e.clientY; }
  }, true);
  const fuera = (/** @type {PointerEvent} */ e) => { dedos.delete(e.pointerId); if (dedos.size < 2) par = null; if (uno?.id === e.pointerId) uno = null; };
  for (const t of ["pointerup", "pointercancel"]) addEventListener(t, /** @type {any} */ (fuera), true);
  addEventListener("blur", () => { dedos.clear(); par = uno = null; });
  lienzo.addEventListener("wheel", (/** @type {WheelEvent} */ e) => { e.preventDefault(); anima = null; const [x, y] = enLienzo({ x: e.clientX, y: e.clientY }); acerca(L.k * Math.exp(-limita(e.deltaY, -120, 120) * 0.0022), x, y); }, { passive: false });

  return {
    L, get cerca() { return L.k > 1; }, get anima() { return !!anima; }, acerca,
    /** otra vista: lo de cerca ya no viene al caso */
    regresa() { par = uno = null; if (L.k > 1 || anima) ve({ k: 1, x: 0, y: 0 }); },
    /** el tamaño de la pantalla cambió: que no quede viendo fuera */
    ajusta() { if (L.k > 1) fija(L.k, L.x, L.y); },
    cuadro() { if (!anima) return; const u = Math.min(1, (performance.now() - anima.t0) / VUELVE_MS), s = u * u * (3 - 2 * u), { de, a } = anima; if (u >= 1) anima = null; fija(de.k + (a.k - de.k) * s, de.x + (a.x - de.x) * s, de.y + (a.y - de.y) * s); },
  };
}
