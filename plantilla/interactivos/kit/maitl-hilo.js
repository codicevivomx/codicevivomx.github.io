// Kit · Maitl: agarrar algo que cuelga de un hilo (24 dic, encargo de Gato para la probeta de E). Sirve con cualquier dibujo: 3D, SVG o
// un lienzo propio. Solo números (corre en node), más `conDedo` para la página. Medidas en metros; `y` es el centro del objeto.
//
// Qué siente el alumno (el tacto es el del prototipo de E, el que le gustó a Gato: 11 rad/s en el aire, 7 en el agua, péndulo de 12 cm):
//  · El objeto sigue a la mano con su peso, sin rebote. El hilo solo jala: si la mano baja más rápido de lo que cae, queda flojo.
//  · Lo que cuelga se mece al mover la mano de lado, y se va quedando quieto.
//  · Al tocar el agua se frena, se mece menos y pesa menos (kit/maitl-agua.js). Al salir, vuelve a pesar.
//  · Dentro del tubo no atraviesa el vidrio: topa. Sobre la boca, la mano lo centra; si no le atina, se queda en el borde.
//
// En una pieza con tacto.json, lo normal es declararlo como control: { "id": "hilo", "tipo": "cuelga", "min": 6.6, "max": 24.7,
// "masa_g": 24, "medio_cm": 2 } y usarlo con kit/maitl-controles.js (ahí todo va en cm). Suelto:
//   const H = crearHilo({ id: "piedra", masa_g: 24, volumen_ml: 9, medio_m: 0.02, radio_m: 0.0108,     // medio_m: del centro a su punta
//     y: 0.25, limites: { x: [-0.06, 0.06], y: [0.03, 0.26] },         // dónde empieza y hasta dónde llega
//     agua: (H) => nivel_m,                        // el nivel de ahora, o null si no hay. Puede depender de H.y (lo que ya desplazó)
//     bajo: (H) => fraccion,                       // o, en lugar de `agua`: qué parte está bajo el agua (Ollin, según su forma)
//     tubo: { x: 0, radio_m: 0.0129, boca_m: 0.224, fondo_m: 0 },      // opcional
//     fondo: "vaso",                               // opcional: qué hay en su punto más bajo (con `tubo`, el tubo). Sin él, ahí solo se acaba el recorrido
//     alContacto: (c, H) => {} });
//   H.arrastrar(dx, dy)  metros que avanzó el dedo · H.ladear(dx) solo lo mece · H.tomar() · H.soltar() (se queda colgado) · H.cortar() (cae)
//   H.paso(dt) → true mientras algo se mueva. A 30 y a 120 cuadros da lo mismo.
//   H.x, H.y, H.giro (radianes) · H.vx, H.vy (m/s) · H.mano → { x, y } la punta de arriba del hilo · H.flojo (0–1, la panza del hilo)
//   H.bajo (0–1 bajo el agua) · H.tension (0–1 de su peso en el aire) · H.poner({ x, y }) para reiniciar, sin avisos
//   conDedo(elemento, H, { metrosPorPx: () => m, cambio })  → el dedo, el mouse y las flechas del teclado. Regresa { quitar }
//
// alContacto(c) trae { que, quien, con, donde: { x, y, z }, rapidez (m/s), fuerza (0–1), masa_g, t }, igual en todo Maitl (kit/maitl-contacto.js).
// Aquí `que` es: "entra_agua", "hundido" (ya todo bajo el agua), "sale_agua", "topa" (el vidrio), "fondo" y "tensa" (el hilo flojo jaló).
import { crearFreno, sumergido } from "./maitl-agua.js";
import { contacto } from "./maitl-contacto.js";
const G = 9.81, H0 = 1 / 240, GIRO_TUBO = 0.07, GIRO_MAX = 0.6;          // m/s² · paso fijo · cuánto se ladea dentro del tubo y afuera (rad)
const limitar = (v, a, b) => Math.min(b, Math.max(a, v)), fin = (v) => typeof v === "number" && Number.isFinite(v);

export function crearHilo({ id = "hilo", masa_g = 50, volumen_ml, medio_m = 0.02, radio_m = 0.012, x = 0, y = 0.2, hilo_m = 0.12, agua = () => null, bajo = null, tubo = null,
  limites = { x: [-0.2, 0.2], y: [0, 0.4] }, sigue = { aire: 11, agua: 7 }, pendulo_m = 0.12, fondo = tubo ? "tubo" : null, alContacto } = /** @type {Record<string, any>} */ ({})) {
  for (const [k, v] of Object.entries({ masa_g, medio_m, radio_m, hilo_m, pendulo_m, "sigue.aire": sigue.aire, "sigue.agua": sigue.agua })) if (!fin(v) || !(v > 0)) throw new Error(`Maitl: el hilo pide ${k} mayor que cero (llegó ${v})`);
  if (tubo && !(tubo.radio_m > radio_m)) throw new Error("Maitl: lo que cuelga no cabe en su tubo (radio_m)");
  // el freno que se siente lo da `sigue`; el arrastre va sin exagerar, para no cambiar el tacto aprobado
  const F = crearFreno({ masa_g, volumen_ml, radio_m, exagera: 1 }), holgura = tubo ? tubo.radio_m - radio_m : 0, lx = [...(limites.x || [x, x])], ly = [...limites.y];
  let mx = x, my = y, top = x, vtop = 0, vg = 0, sobra = 0, colgado = true, hondo = false, quieto = 0, t = 0, estabaFlojo = 0, tope = 0, golpe = 0;
  const H = { id, x, y, vx: 0, vy: 0, giro: 0, flojo: 0, bajo: 0, tension: 1, mojado: false, tomado: false, get tope() { return tope; }, get golpe() { return golpe; }, get cortado() { return !colgado; },
    get mano() { return { x: top, y: colgado ? H.y + medio_m + hilo_m * (1 - 0.25 * H.flojo) : my + medio_m + hilo_m }; } };
  const llamar = (f, ...a) => { try { return f?.(...a); } catch (e) { console.warn("maitl:", e); return undefined; } };
  const avisa = (que, con, v, en = H.y - medio_m) => { if (alContacto) llamar(alContacto, contacto({ que, quien: id, con, x: H.x, y: en, z: 0, rapidez: v, masa_g, t }), H); };
  const enTubo = () => !!tubo && H.y - medio_m < tubo.boca_m;
  // hasta dónde puede bajar aquí: el fondo si está sobre la boca; el borde del tubo si no le atina
  const piso = () => { if (!tubo) return ly[0]; if (enTubo() || Math.abs(H.x - tubo.x) <= holgura + 1e-9) return Math.max(ly[0], (tubo.fondo_m ?? 0) + medio_m); return Math.abs(H.x - tubo.x) < tubo.radio_m + radio_m ? tubo.boca_m + medio_m : ly[0]; };
  // qué tanto lo centra la boca: 0 lejos o alto, 1 al llegar a ella
  const centra = () => (tubo && Math.abs(mx - tubo.x) < 2 * tubo.radio_m ? limitar((tubo.boca_m + 4 * medio_m - H.y) / (2 * medio_m), 0, 1) : 0);
  function pasito(dt) {
    t += dt; let u, n = null;
    if (bajo) u = limitar(+llamar(bajo, H) || 0, 0, 1); else { n = llamar(agua, H); u = sumergido(H.y - medio_m, 2 * medio_m, n); }
    const moja = Math.min(1, u * 4), w = sigue.aire + (sigue.agua - sigue.aire) * moja, cae = G * F.peso(u), v0 = H.vy, y0 = H.y; H.bajo = u;
    // de arriba abajo: la mano jala con un resorte sin rebote, pero un hilo no empuja: a lo más, lo deja caer
    let a = colgado ? w * w * (my - H.y) - 2 * w * H.vy : -Infinity; const suelto = a < -cae; if (suelto) a = -cae;
    const panza = colgado && suelto && my < H.y ? limitar((H.y - my) / hilo_m, 0, 1) : 0; H.flojo += (panza - H.flojo) * (1 - Math.exp(-dt / 0.05));
    if (panza) estabaFlojo = Math.max(estabaFlojo, panza); else if (estabaFlojo) { if (estabaFlojo > 0.2 && colgado) avisa("tensa", "hilo", v0, H.y + medio_m); estabaFlojo = 0; }
    H.tension = colgado ? limitar(F.carga(u, a), 0, 2) : 0;
    H.vy = F.frena(H.vy + a * dt, u, dt); H.y += H.vy * dt;
    const p = Math.min(piso(), y0), arriba = Math.max(ly[1], y0);                              // si le movieron un tope, la mano lo lleva: no brinca
    if (H.y <= p + 1e-9 || (H.y < p + 1e-4 && my <= p && H.vy > -0.02)) { H.y = p; if (tope !== -1) { golpe = Math.abs(H.vy); if (golpe > 0.02 && fondo) avisa("fondo", fondo, H.vy); } tope = -1; H.vy = Math.max(0, H.vy); } else if (H.y >= arriba - 1e-9 || (H.y > arriba - 1e-4 && my >= arriba && H.vy < 0.02)) { H.y = arriba; if (tope !== 1) golpe = Math.abs(H.vy); tope = 1; H.vy = Math.min(0, H.vy); } else if (H.y > p + 5e-4 && H.y < arriba - 5e-4) tope = 0;
    // de lado: la punta del hilo sigue a la mano y el objeto se mece debajo
    const c = centra(), quiere = tubo ? mx + (tubo.x - mx) * c : mx, at = w * w * (quiere - top) - 2 * w * vtop; vtop += at * dt; top += vtop * dt;
    const x0 = H.x, max = enTubo() ? GIRO_TUBO : GIRO_MAX;
    vg += (-(G / pendulo_m) * Math.sin(H.giro) - at / pendulo_m * Math.cos(H.giro) - (1.2 + 4.8 * moja) * vg) * dt; H.giro += vg * dt;
    if (Math.abs(H.giro) > max) { const lado = Math.sign(H.giro), v = vg * pendulo_m; H.giro = lado * max; if (vg * lado > 0) { if (enTubo() && Math.abs(v) > 0.015) avisa("topa", "tubo", v, H.y); vg *= -0.3; } }
    H.x = top + pendulo_m * Math.sin(H.giro); if (enTubo()) H.x = tubo.x + limitar(H.x - tubo.x, -holgura, holgura);
    H.vx = (H.x - x0) / dt;
    // el agua: entra, se hunde completo, sale (con holgura, para que una ola no lo repita)
    if (!H.mojado && u > 0) { H.mojado = true; avisa("entra_agua", "agua", v0); } else if (H.mojado && u <= 0 && (!fin(n) || H.y - medio_m > n + 1e-3)) { H.mojado = false; avisa("sale_agua", "agua", v0); }
    if (!hondo && u >= 0.999) { hondo = true; avisa("hundido", "agua", v0, H.y + medio_m); } else if (hondo && u < 0.9) hondo = false;
  }
  return Object.assign(H, {
    arrastrar(dx = 0, dy = 0) {
      if (!colgado || !fin(dx) || !fin(dy)) return;
      H.tomado = true; quieto = 0; const c = centra();
      mx = limitar(mx + dx * (1 - c), lx[0], lx[1]); if (c) H.ladear(dx * c);                  // ya en la boca, de lado solo se mece
      const p = piso(); my = limitar(my + dy, fondo || p > ly[0] ? p - 0.02 : p, ly[1]);        // la mano no se adelanta más de 2 cm a lo que la detiene
    },
    ladear(dx) { if (fin(dx)) { vg += dx * 50; quieto = 0; } },
    tomar() { if (!colgado) { colgado = true; my = H.y; mx = top = H.x; vtop = vg = 0; } H.tomado = true; quieto = 0; },
    soltar() { H.tomado = false; my = Math.max(my, ly[0]); }, cortar() { colgado = false; H.tomado = false; quieto = 0; },
    meta: () => ({ x: mx, y: my }), llevar(q) { if (fin(q?.y)) my = limitar(q.y, ly[0], ly[1]); if (fin(q?.x)) mx = limitar(q.x, lx[0], lx[1]); quieto = 0; },
    rango: () => ly, limites(a, b) { if (fin(a) && fin(b) && a < b) { ly[0] = a; ly[1] = b; my = limitar(my, a, b); quieto = 0; } },
    poner(q = {}) { colgado = true; my = H.y = q.y ?? y; mx = top = H.x = q.x ?? x; H.vx = H.vy = vtop = vg = H.giro = H.flojo = H.bajo = 0; H.tension = 1; H.mojado = hondo = H.tomado = false; quieto = sobra = estabaFlojo = tope = 0; },
    paso(dt) {
      if (!(dt > 0)) return quieto < 0.3; sobra = Math.min(sobra + dt, 0.25);
      while (sobra >= H0 - 1e-9) { pasito(H0); sobra -= H0; }
      const vivo = Math.abs(H.vy) > 5e-4 || Math.abs(vg) > 0.02 || Math.abs(vtop) > 5e-4 || Math.abs(H.giro) > 2e-3 || H.flojo > 0.01; quieto = vivo || H.tomado ? 0 : quieto + dt; return quieto < 0.3;
    } });
}

/** El dedo, el mouse y las flechas del teclado sobre `el`. El elemento conserva el dedo aunque se salga de él.
 * @param {HTMLElement} el @param {any} H @param {{ metrosPorPx: () => number, cambio?: () => void, paso_m?: number, activo?: () => boolean, alSoltar?: () => void }} o */
export function conDedo(el, H, { metrosPorPx, cambio = () => {}, paso_m = 0.01, activo = () => true, alSoltar = () => {} }) {
  /** @type {{ id: number, x: number, y: number } | null} */ let p = null;
  const abajo = (e) => { if (p || !activo() || e.pointerType === "mouse" && e.button) return; p = { id: e.pointerId, x: e.clientX, y: e.clientY }; try { el.setPointerCapture(e.pointerId); } catch { /* puntero sintético */ } H.tomar(); cambio(); };
  const mueve = (e) => { if (!p || e.pointerId !== p.id) return; const k = metrosPorPx(); H.arrastrar((e.clientX - p.x) * k, (p.y - e.clientY) * k); p.x = e.clientX; p.y = e.clientY; cambio(); };
  const arriba = (e) => { if (!p || e.pointerId !== p.id) return; p = null; H.soltar(); alSoltar(); cambio(); };
  const tecla = (e) => { const d = { ArrowUp: [0, 1], ArrowDown: [0, -1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], PageUp: [0, 4], PageDown: [0, -4] }[e.key]; if (!d || !activo()) return; e.preventDefault(); if (H.cortado) H.tomar(); H.arrastrar(d[0] * paso_m, d[1] * paso_m); H.soltar(); cambio(); };
  /** @type {[string, any][]} */ const EV = [["pointerdown", abajo], ["pointermove", mueve], ["pointerup", arriba], ["pointercancel", arriba], ["lostpointercapture", arriba], ["keydown", tecla]];
  for (const [t, f] of EV) el.addEventListener(t, f); el.style.touchAction = "none";
  // en una parte de un SVG, touch-action no hace nada: la página se movía y el teléfono le quitaba el dedo a la pieza
  const quieta = (/** @type {any} */ e) => { if (activo()) e.preventDefault(); }; el.addEventListener("touchstart", quieta, { passive: false });
  return { quitar() { for (const [t, f] of EV) el.removeEventListener(t, f); el.removeEventListener("touchstart", quieta); } };
}
