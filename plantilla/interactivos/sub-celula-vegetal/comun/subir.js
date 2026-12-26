// Sube la página al ocular cuando sale la tarjeta que compara la predicción: con «Con botones» abierto la página queda
// recorrida y la tarjeta explicaría algo que no se ve. Reglas (Gato, 25 dic 2026): solo si el ocular no se ve; una vez por
// comparación; suave; nunca con el dedo en la pantalla ni mientras la página se mueve; si la mueve el alumno, se detiene.
//   const SUBE = crearSubida({ ocular, tarjeta, sinAnimar: () => ajustes.movimientoReducido() });
//   SUBE.pide();                      // acaba de salir una comparación
const CALMA_MS = 300, DURA_MS = 650, AIRE = 8;

/** @param {{ ocular: HTMLElement, tarjeta: HTMLElement, sinAnimar: () => boolean }} o */
export function crearSubida({ ocular, tarjeta, sinAnimar }) {
  const pagina = /** @type {HTMLElement} */ (document.scrollingElement || document.documentElement);
  let dedo = false, gestoViejo = false, movio = -1e9, rueda = -1e9, va = 0, mia = -1, estado = "quieta";
  const deja = (/** @type {string} */ por) => { if (va) cancelAnimationFrame(va); va = 0; mia = -1; estado = por; };

  /** a dónde: el ocular entero en lo que la tarjeta deja libre. null: ya se ve */
  function meta() {
    const o = ocular.getBoundingClientRect(), libre = tarjeta.getBoundingClientRect().top;
    if (tarjeta.hidden || (o.top >= 0 && o.bottom <= libre)) return null;
    const y = pagina.scrollTop + o.top - Math.max(AIRE, (libre - o.height) / 2), tope = pagina.scrollHeight - pagina.clientHeight;
    const a = Math.round(Math.max(0, Math.min(tope, y))); return Math.abs(a - pagina.scrollTop) < 2 ? null : a;
  }
  function espera() {
    va = 0; if (tarjeta.hidden) return deja("sin tarjeta");
    if (dedo || performance.now() - movio < CALMA_MS) { va = requestAnimationFrame(espera); return; }
    const a = meta(); if (a === null) return deja("ya se veía");
    const de = pagina.scrollTop, t0 = performance.now(); gestoViejo = false;
    if (sinAnimar()) { mia = a; pagina.scrollTo({ top: a, behavior: "instant" }); estado = "llegó"; return; }
    estado = "subiendo";
    const paso = () => {
      const x = Math.min(1, (performance.now() - t0) / DURA_MS), s = x * x * x * (x * (6 * x - 15) + 10);   // empieza y termina con calma
      mia = Math.round(de + (a - de) * s); pagina.scrollTo({ top: mia, behavior: "instant" });
      if (x < 1 && !tarjeta.hidden) va = requestAnimationFrame(paso); else { va = 0; estado = "llegó"; }
    };
    va = requestAnimationFrame(paso);
  }

  // el alumno manda: tocar o mover detiene la subida. Un gesto que ya venía de antes de la tarjeta solo la hace esperar
  const op = { passive: true, capture: true };
  const alumno = () => { if (va && !gestoViejo) deja("la movió el alumno"); };
  addEventListener("touchstart", () => { dedo = true; if (estado === "subiendo") deja("la tocó el alumno"); }, op);
  addEventListener("touchmove", alumno, op);
  for (const ev of ["touchend", "touchcancel"]) addEventListener(ev, (e) => { dedo = /** @type {TouchEvent} */ (e).touches.length > 0; if (!dedo) { gestoViejo = false; movio = Math.max(movio, performance.now() - CALMA_MS / 2); } }, op);
  addEventListener("pointerdown", (e) => { if (e.pointerType !== "touch") { dedo = true; if (estado === "subiendo") deja("la tocó el alumno"); } }, op);
  for (const ev of ["pointerup", "pointercancel"]) addEventListener(ev, (e) => { if (/** @type {PointerEvent} */ (e).pointerType !== "touch") dedo = false; }, op);
  addEventListener("wheel", () => { const t = performance.now(), sigue = gestoViejo && t - rueda < CALMA_MS; rueda = t; if (!sigue) { gestoViejo = false; alumno(); } }, op);
  addEventListener("keydown", (e) => { if (/^(Arrow(Up|Down)|Page|Home|End| )/.test(e.key)) { gestoViejo = false; alumno(); } }, op);
  addEventListener("scroll", () => { if (Math.abs(pagina.scrollTop - mia) > 2) movio = performance.now(); }, op);

  return {
    pide() { deja("esperando"); movio = performance.now();      // primero termina de salir la tarjeta (y, en cel chico con letra grande, de irse el título)
      gestoViejo = dedo || performance.now() - rueda < CALMA_MS; va = requestAnimationFrame(espera); },
    estado: () => estado,
  };
}
