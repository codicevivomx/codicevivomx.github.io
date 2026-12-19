// Sostener para verter (pedido de C, probeta 8 dic): mientras el dedo se queda sobre el recipiente, se inclina poco a
// poco; al llegar a la inclinación vierte; al soltar, regresa. Como en la vida real: no hay botón «Verter» (§15); el
// botón equivalente vive en «Controles alternativos» y se sostiene igual (Espacio o Enter apretados, o el dedo).
//
//   import { crearSostener } from "../kit/sostener.js";
//   const S = crearSostener({
//     lienzo,                                   // donde cae el dedo (canvas 3D o un elemento 2D)
//     toca: (e) => parteEn(e) === "vaso",       // si el dedo cayó en el recipiente (sin él, todo el lienzo cuenta)
//     boton: $("o-verter"),                     // opcional: el de «Controles alternativos», se sostiene igual
//     subir: 450, bajar: 450,                   // ms para inclinarse del todo y para regresar
//     puede: () => E.vaso > 0 && dePie(),       // si hoy se puede (vacío o acostado no se inclina)
//     alCambiar: (sostenido) => { controles.enabled = !sostenido; },
//   });
//   // en cada cuadro: const k = S.cuadro(dt)  → 0…1 (inclinación suave) · S.vertiendo → true con k = 1 y sostenido
//   S.soltar() (al cambiar de vista o reiniciar) · S.quitar()
export function crearSostener({ lienzo, toca = () => true, boton = null, subir = 450, bajar = 450, puede = () => true, alCambiar } = /** @type {Record<string, any>} */ ({})) {
  const S = { sostenido: false, k: 0, vertiendo: false, desde: null, cuadro, soltar, quitar };
  let dedo = null;
  const poner = (v, desde) => {
    if (S.sostenido === v) return;
    S.sostenido = v; S.desde = v ? desde : null;
    try { alCambiar?.(v, S); } catch (err) { console.warn("sostener:", err); }
  };
  const abajo = (e) => {
    if (dedo !== null || !toca(e)) return;
    dedo = e.pointerId; poner(true, "dedo");
    try { lienzo.setPointerCapture?.(e.pointerId); } catch {}
    e.stopImmediatePropagation?.();                       // que la cámara no gire mientras se sostiene
  };
  const arriba = (e) => { if (e.pointerId !== dedo) return; dedo = null; poner(false); };
  // botón alternativo: dedo o teclado (Espacio / Enter apretados)
  const bAbajo = (e) => { e.preventDefault(); poner(true, "boton"); };
  const bArriba = () => { if (S.desde === "boton") poner(false); };
  const tecla = (e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); poner(true, "teclado"); } };
  const teclaArriba = (e) => { if ((e.key === " " || e.key === "Enter") && S.desde === "teclado") poner(false); };
  lienzo?.addEventListener("pointerdown", abajo, true);
  for (const t of ["pointerup", "pointercancel", "lostpointercapture"]) lienzo?.addEventListener(t, arriba, true);
  if (boton) {
    boton.addEventListener("pointerdown", bAbajo);
    for (const t of ["pointerup", "pointercancel", "pointerleave"]) boton.addEventListener(t, bArriba);
    boton.addEventListener("keydown", tecla); boton.addEventListener("keyup", teclaArriba); boton.addEventListener("blur", bArriba);
    boton.addEventListener("click", (e) => e.preventDefault());   // el clic suelto no vierte: hay que sostener
  }
  function cuadro(dt = 16) {
    const va = S.sostenido && puede();
    S.k = Math.max(0, Math.min(1, S.k + (va ? dt / subir : -dt / bajar)));
    S.vertiendo = va && S.k >= 1;
    return S.k;
  }
  function soltar() { dedo = null; poner(false); }
  function quitar() {
    lienzo?.removeEventListener("pointerdown", abajo, true);
    for (const t of ["pointerup", "pointercancel", "lostpointercapture"]) lienzo?.removeEventListener(t, arriba, true);
  }
  return S;
}
