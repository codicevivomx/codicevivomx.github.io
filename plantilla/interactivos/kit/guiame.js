// Kit · «Guíame» (docs/estandar-instrumentos.md §3 y §4): pasos numerados que se marcan solos al cumplirse, en orden;
// la guía (contorno + flecha) apunta al control del paso actual. Nació en el microscopio.
//
// Cada paso: { titulo, corto?, texto, control (id o función del estado), sentido?(s), hecho(s), acciones?: [[texto, f]] }
// HTML que espera (ids): `pasos` (la caja), `paso-num`, `paso-texto`, `paso-acciones`, `pasos-lista` (un <li> por paso),
// y en cel `pasos-barra-txt`, `pasos-relleno`, `pasos-pastilla`.

const $ = (id) => document.getElementById(id);

// pasos · sesion (evidencia.js) · listo: texto al terminar · alListo(): se llama mientras está terminada (el instrumento
// decide cuándo cerrar la caja)
// alCambiarPaso(paso): paso nuevo (p. ej. para regresar la tarjeta arriba)
export function crearGuiame({ pasos, sesion, listo, alListo, alCambiarPaso }) {
  const G = { activa: false, paso: 0, marcados: 0, usado: {} };

  function reiniciar(v) {
    G.activa = v; G.paso = 0; G.marcados = 0; G.usado = {};
  }
  // s: el estado que reciben las funciones hecho() del instrumento
  function evaluar(s) {
    if (!G.activa) return;
    while (G.paso < pasos.length && pasos[G.paso].hecho(s)) G.paso++;     // se marcan solos, en orden
    const n = Math.min(G.paso + 1, pasos.length), fin = G.paso >= pasos.length;
    $("paso-num").textContent = fin ? "¡Listo!" : `Paso ${n} de ${pasos.length}`;
    if (fin) alListo?.();                     // en cada evaluación: el instrumento decide (p. ej. un solo temporizador)
    $("paso-texto").textContent = fin ? listo : pasos[G.paso].texto;
    const acc = fin ? null : pasos[G.paso].acciones, caja = $("paso-acciones");
    if (caja.dataset.paso !== String(fin ? -1 : G.paso)) {          // botones del paso: solo al cambiar de paso
      caja.dataset.paso = String(fin ? -1 : G.paso);
      caja.replaceChildren(...(acc || []).map(([t, f]) => { const b = document.createElement("button"); b.type = "button"; b.className = "boton"; b.textContent = t; b.addEventListener("click", f); return b; }));
      caja.hidden = !acc;
    }
    if (G.paso > G.marcados) { sesion?.pasos(G.paso - G.marcados); G.marcados = G.paso; }
    $("pasos-barra-txt").textContent = `${n}/${pasos.length}`;                    // cel: barra de progreso y pastilla
    $("pasos-relleno").style.width = `${(Math.min(G.paso, pasos.length) / pasos.length) * 100}%`;
    $("pasos-pastilla").textContent = fin ? "¡Listo!" : `Paso ${n} · ${pasos[G.paso].titulo}`;
    alCambiarPaso?.(G.paso);
    document.querySelectorAll("#pasos-lista li").forEach((li, k) => {
      li.dataset.estado = k < G.paso ? "hecho" : k === G.paso ? "actual" : "";
      li.setAttribute("aria-label", `${k + 1}. ${pasos[k].titulo}${k < G.paso ? " (hecho)" : ""}`);
    });
  }
  // el control que la guía resalta ahora y hacia dónde moverlo (null al terminar)
  function actual(s) {
    const p = pasos[G.paso];
    if (!p) return null;
    return { paso: p, n: G.paso + 1, de: pasos.length, control: typeof p.control === "function" ? p.control(s) : p.control, sentido: p.sentido?.(s) ?? 0 };
  }
  // la lista de pasos (con su número corto en cel)
  function llenarLista(ol = $("pasos-lista")) {
    ol.replaceChildren(...pasos.map((p, k) => {
      const li = document.createElement("li"); li.textContent = p.titulo; li.dataset.corto = p.corto || p.titulo; li.dataset.k = String(k); return li;
    }));
  }
  return { G, reiniciar, evaluar, actual, llenarLista, pasos };
}
