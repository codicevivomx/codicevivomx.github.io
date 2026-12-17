// Kit · «Guíame» (docs/estandar-instrumentos.md §3 y §4): pasos numerados que se marcan solos al cumplirse, en orden;
// la guía (contorno + flecha) apunta al control del paso actual. Nació en el microscopio.
//
// Cada paso: { titulo, corto?, texto (o texto(s): cambia con el estado, p. ej. no pedir lo ya hecho), control (id o función del estado), sentido?(s), hecho(s), acciones?: [[texto, f]],
// pide?: { variable, unidad, etiqueta, opciones? } } (los de leerDatos ya traen todo menos acciones).
// Si la página da `responder`, un paso con `pide` muestra un campo para escribir el número (respuesta.js); al responder
// se llama responder(variable, valor, paso): la página pone el valor en su estado y devuelve true, o un texto si no lo
// acepta (se muestra bajo el campo).
// HTML que espera (ids): `pasos` (la caja), `paso-num`, `paso-texto`, `paso-acciones`, `pasos-lista` (un <li> por paso),
// y en cel `pasos-barra-txt`, `pasos-relleno`, `pasos-pastilla`.
import { campoRespuesta } from "./respuesta.js";
import "./paneles.js";                             // un panel a la vez en el cel (se instala solo)
import "./rotulos-auto.js";                        // los rótulos de las piezas no se enciman (se instala solo)

const $ = (id) => document.getElementById(id);
export const textoDe = (p, s) => (typeof p?.texto === "function" ? p.texto(s) : p?.texto ?? "");

// pasos · sesion (evidencia.js) · listo: texto al terminar · alListo(): se llama mientras está terminada (el instrumento
// decide cuándo cerrar la caja)
// alCambiarPaso(paso): paso nuevo (p. ej. para regresar la tarjeta arriba)
// arranque + aplicar(arranque): el estado con que empieza Guíame (L.arranqueGuia); se aplica en reiniciar(true)
export function crearGuiame({ pasos, sesion, listo, alListo, alCambiarPaso, responder, arranque, aplicar }) {
  const G = { activa: false, paso: 0, marcados: 0, usado: {} };

  function reiniciar(v) {
    G.activa = v; G.paso = 0; G.marcados = 0; G.usado = {};
    const caja = $("paso-acciones"); if (caja) caja.dataset.paso = "";            // vuelve a poner botones y campo
    if (v && aplicar) aplicar({ ...(arranque || {}) });
  }
  // s: el estado que reciben las funciones hecho() del instrumento
  function evaluar(s) {
    if (!G.activa) return;
    while (G.paso < pasos.length && pasos[G.paso].hecho(s)) G.paso++;     // se marcan solos, en orden
    const n = Math.min(G.paso + 1, pasos.length), fin = G.paso >= pasos.length;
    $("paso-num").textContent = fin ? "¡Listo!" : `Paso ${n} de ${pasos.length}`;
    if (fin) alListo?.();                     // en cada evaluación: el instrumento decide (p. ej. un solo temporizador)
    $("paso-texto").textContent = fin ? listo : textoDe(pasos[G.paso], s);
    const p = fin ? null : pasos[G.paso], acc = p?.acciones, caja = $("paso-acciones");
    if (caja.dataset.paso !== String(fin ? -1 : G.paso)) {          // botones y campo del paso: solo al cambiar de paso
      caja.dataset.paso = String(fin ? -1 : G.paso);
      const hijos = (acc || []).map(([t, f]) => { const b = document.createElement("button"); b.type = "button"; b.className = "boton"; b.textContent = t; b.addEventListener("click", f); return b; });
      if (p?.pide && responder) hijos.push(campoRespuesta(p.pide, (v) => responder(p.pide.variable, v, p)));
      caja.replaceChildren(...hijos);
      caja.hidden = !hijos.length;
    }
    if (G.paso > G.marcados) { sesion?.pasos(G.paso - G.marcados); G.marcados = G.paso; }
    $("pasos-barra-txt").textContent = `${n}/${pasos.length}`;                    // cel: barra de progreso y pastilla
    $("pasos-relleno").style.width = `${(Math.min(G.paso, pasos.length) / pasos.length) * 100}%`;
    $("pasos-pastilla").textContent = fin ? "¡Listo!" : `Paso ${n} · ${pasos[G.paso].titulo}`;
    alCambiarPaso?.(G.paso);
    document.querySelectorAll("#pasos-lista li").forEach((li, k) => {
      /** @type {HTMLElement} */ (li).dataset.estado = k < G.paso ? "hecho" : k === G.paso ? "actual" : "";
      li.setAttribute("aria-label", `${k + 1}. ${pasos[k].titulo}${k < G.paso ? " (hecho)" : ""}`);
    });
  }
  // el control que la guía resalta ahora y hacia dónde moverlo (null al terminar)
  function actual(s) {
    const p = pasos[G.paso];
    if (!p) return null;
    return { paso: p, n: G.paso + 1, de: pasos.length, texto: textoDe(p, s), control: typeof p.control === "function" ? p.control(s) : p.control, sentido: p.sentido?.(s) ?? 0,
      cadaCuadro: !!p.cadaCuadro };
  }
  // la lista de pasos (con su número corto en cel)
  function llenarLista(ol = $("pasos-lista")) {
    ol.replaceChildren(...pasos.map((p, k) => {
      const li = document.createElement("li"); li.textContent = p.titulo; li.dataset.corto = p.corto || p.titulo; li.dataset.k = String(k); return li;
    }));
  }
  return { G, reiniciar, evaluar, actual, llenarLista, pasos };
}
