// kit/dedos.js — en el 3D, dos dedos son de la cámara (acercar o alejar), nunca de un tornillo (11 dic, el cel de Gato).
//
// La pieza decide en pointerdown, en fase de captura y antes que OrbitControls, si el dedo agarra un control. Si agarró
// uno, OrbitControls no vio bajar ese dedo (estaba apagado). Cuando llega un segundo dedo:
//   1. la pieza suelta el control (y, si apenas empezaba, lo regresa a como estaba: el pellizco no lo mueve);
//   2. D.pasarAOrbita(gesto) le entrega a OrbitControls el primer dedo donde está ahora, y el segundo le llega solo:
//      los dos dedos acercan o alejan como en cualquier 3D.
// Y si ya hay un dedo girando la vista, el que llega después no agarra nada aunque caiga en una perilla (D.otros).
//
//   const D = crearDedos(renderer.domElement);
//   el.addEventListener("pointerdown", (ev) => { if (D.reenviando()) return; if (D.otros(ev)) …; }, { capture: true });
export function crearDedos(el) {
  const dedos = new Set();
  let reenviando = false;
  el.addEventListener("pointerdown", (ev) => {
    if (reenviando) return;
    if (ev.isPrimary) dedos.clear();          // el primer dedo: no hay otro abajo (un dedo perdido no se queda contado)
    dedos.add(ev.pointerId);
  }, true);
  const fuera = (ev) => dedos.delete(ev.pointerId);
  // en la ventana: el dedo puede levantarse fuera del lienzo o con la captura en otro lado
  addEventListener("pointerup", fuera, true);
  addEventListener("pointercancel", fuera, true);
  return {
    reenviando: () => reenviando,
    otros: (ev) => [...dedos].some((id) => id !== ev.pointerId),
    // gesto: { id, x, y } del dedo que tenía el control, con su última posición
    pasarAOrbita({ id, x, y }, tipo = "touch") {
      reenviando = true;
      try {
        el.dispatchEvent(new PointerEvent("pointerdown", { pointerId: id, pointerType: tipo, isPrimary: true, clientX: x, clientY: y,
          button: 0, buttons: 1, bubbles: true, cancelable: true }));
      } catch { /* sin PointerEvent: los dos dedos solo dejan de mover el control */ }
      finally { reenviando = false; }
    },
  };
}
// lo que un gesto en un control pudo mover: se toma al agarrarlo y se repone si un segundo dedo llega pronto
export function foto(E, claves) { return Object.fromEntries(claves.map((k) => [k, E[k]])); }
