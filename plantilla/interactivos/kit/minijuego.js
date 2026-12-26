// Kit · Tlamatini, minijuegos (docs/minijuegos.md): un juego de 20 a 60 segundos que explica UNA idea, dentro de cualquier pieza.
// El simulador se queda quieto donde estaba y el alumno regresa ahí mismo. Sin puntos, intentos ni calificación.
//
//   crearPieza({ …, motores: [ …, conMinijuegos({ "agua-se-aparta": () => import("./mini/agua-se-aparta.js") })] });     va al final; se baja al tocar
//   "minijuegos": [{ "id": "agua-se-aparta", "invita": "¿Por qué subió menos?", "idea": "El agua se aparta según lo que ocupa el objeto.",
//                    "pasos": ["compara_nivel"], "cuando": "dif > 1" }]
//
// Se invita en sus «pasos» si se cumple «cuando», si falló dos veces ahí (P.mini.fallo()) o si lleva 25 s sin avanzar. Sin «pasos»,
// solo por «cuando». Nunca se abre solo. Lugares: [data-minijuego], junto al texto del paso, recibe la invitación (una a la vez);
// [data-minijuegos], dentro de «¿Por qué?», los tiene siempre todos.
//
// El juego: export function montar(caja, { terminar, quieto, calidad, momento }) { …; return { cerrar() {} }; }
//   terminar(): la idea ya se vio (no lo cierra) · quieto: «reducir movimiento» · momento({ que, fuerza }): suena y vibra como en la pieza
//   cerrar(): suelta el lienzo, los sonidos y los avisos. No lee ni cambia el estado del simulador.
//
// P.mini.abrir(id) → promesa de { termino } · P.mini.fallo() · P.mini.cerrar(). Estilos: kit/minijuego.css.
import { reportar } from "./aviso-error.js";
import { movimientoReducido } from "./ajustes.js";
import { compilar } from "./condicion.js";
import { vibrar } from "./sonido.js";

const ATORADO_MS = 25000, FALLOS = 2;

/** @param {Record<string, () => Promise<any>>} archivos cómo se baja cada juego, por su id */
export const conMinijuegos = (archivos) => (/** @type {any} */ P) => {
  const CLAVE = `cv-tlamatini:mini:${P.id}`;                           // con ese principio, «Terminar clase» también lo borra
  const LISTA = (P.datos.minijuegos || []).map((/** @type {any} */ m) => { const f = m.cuando ? compilar(m.cuando) : null; if (m.cuando && !f) P.problemas.push(`minijuegos: no se entiende «${m.cuando}»`); return { ...m, f }; });
  const vistos = new Set((() => { try { const v = JSON.parse(localStorage.getItem(CLAVE) || "[]"); return Array.isArray(v) ? v : []; } catch { return []; } })());
  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify([...vistos])); } catch { /* sin almacén: vale hasta recargar */ } };
  let paso = "", fallos = 0, enPaso = 0;
  /** @type {any} */ let abierto = null;

  const boton = (/** @type {any} */ m) => {
    const b = document.createElement("button"); b.type = "button"; b.className = "boton cv-mini-invita"; b.dataset.mini = m.id; b.addEventListener("click", () => { abrir(m.id, b); }); rotular(b, m); return b;
  };
  function rotular(/** @type {HTMLElement} */ b, /** @type {any} */ m) { const t = vistos.has(m.id) ? "Verlo otra vez" : m.invita; if (b.textContent !== t) { b.textContent = t; b.setAttribute("aria-label", vistos.has(m.id) ? `Verlo otra vez: ${m.invita}` : m.invita); } }
  /** la invitación que toca en este momento: una, o ninguna */
  function invitar(/** @type {any} */ s) {
    const lugar = document.querySelector("[data-minijuego]"); if (!lugar) return;
    const puesto = /** @type {HTMLElement | null} */ (lugar.querySelector("[data-mini]")), atorado = fallos >= FALLOS || enPaso >= ATORADO_MS;
    const toca = LISTA.find((/** @type {any} */ m) => (m.pasos ? m.pasos.includes(paso) && (atorado || m.f?.(s)) : m.f?.(s)) && (!vistos.has(m.id) || puesto?.dataset.mini === m.id));
    if ((toca?.id || "") === (puesto?.dataset.mini || "")) return;
    if (puesto && puesto === document.activeElement) return;           // no se quita el botón que el alumno tiene enfocado
    lugar.replaceChildren(...(toca ? [boton(toca)] : []));
  }

  async function abrir(/** @type {string} */ id, /** @type {HTMLElement | null} */ desde = /** @type {any} */ (document.activeElement)) {
    const m = LISTA.find((/** @type {any} */ x) => x.id === id), traer = archivos[id];
    if (!m || !traer) { reportar(new Error(`no hay minijuego «${id}»`), "abrir un minijuego"); return { termino: false }; }
    if (abierto) return { termino: false };
    const quieto = movimientoReducido(), d = document.createElement("dialog"), r = desde?.getBoundingClientRect?.();
    d.className = "cv-mini"; d.setAttribute("aria-label", m.invita); d.innerHTML = '<div class="cv-mini-caja"></div><button type="button" class="cv-mini-volver"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.5 5.5 6 12l6.5 6.5"/><circle cx="17.5" cy="12" r="1.55" fill="currentColor" stroke="none"/></svg><span>Volver</span></button>';
    const caja = /** @type {HTMLElement} */ (d.firstElementChild), volver = /** @type {HTMLButtonElement} */ (d.lastElementChild);
    d.style.setProperty("--mx", `${r ? r.x + r.width / 2 : innerWidth / 2}px`); d.style.setProperty("--my", `${r ? r.y + r.height / 2 : innerHeight / 2}px`); d.classList.toggle("crece", !quieto);
    /** @type {any} */ let juego = null, resuelve = (/** @type {any} */ _r) => {}, termino = false, fin = false;
    const promesa = new Promise((ok) => { resuelve = ok; });
    P.pausar();                                                        // primero se detiene todo: lo que sigue ya no existe para la pieza
    document.body.append(d); d.showModal(); volver.focus();
    history.pushState({ cvMini: id }, "");                             // «atrás» del celular hace lo mismo que «Volver»

    function cerrar(/** @type {boolean} */ porAtras = false) {
      if (fin) return; fin = true; abierto = null;
      removeEventListener("popstate", atras);
      try { juego?.cerrar?.(); } catch (e) { reportar(/** @type {any} */ (e), "cerrar un minijuego"); }
      d.close(); d.remove(); if (!porAtras && history.state?.cvMini === id) history.back();
      vistos.add(id); guardar(); fallos = 0; enPaso = 0;
      for (const b of /** @type {NodeListOf<HTMLElement>} */ (document.querySelectorAll(`[data-mini="${id}"]`))) rotular(b, m);
      P.seguir(); if (desde?.isConnected) desde.focus();
      resuelve({ termino });
    }
    const atras = () => cerrar(true);
    addEventListener("popstate", atras); abierto = { id, cerrar: () => cerrar() };
    volver.addEventListener("click", () => cerrar());
    d.addEventListener("cancel", (e) => { e.preventDefault(); cerrar(); });      // Escape
    d.addEventListener("keydown", (e) => e.stopPropagation());                   // las teclas del juego no mueven la pieza

    const terminar = () => {
      if (termino || fin) return; termino = true; volver.classList.add("listo");
      const C = P.motores.Amatl?.C, cual = `mini-${id}`;                 // la idea en una frase, una sola vez: verlo de nuevo no le cambia la fecha
      C?.paginas().then((/** @type {any[]} */ ps) => ps.some((p) => p.hallazgo === cual) || C.guardar({ tipo: "hallazgo", titulo: m.idea, hallazgo: cual, datos: [] }));
    };
    // la pieza está en pausa y no oye momentos: aquí se responden con sus mismos datos
    const momento = (/** @type {any} */ { que, fuerza = 0.5 }) => { const x = P.datos.momentos?.[que], f = Math.min(1, Math.max(0, fuerza)); if (x?.suena) P.motores.Caquiztli?.S.suena(x.suena, { fuerza: Math.max(0.08, f) }); if (x?.vibra && f > 0.1) vibrar(Math.round(x.vibra * (0.4 + 0.6 * f))); };
    try {
      const { montar } = await traer(); if (fin) return promesa;       // salió antes de que bajara
      juego = await montar(caja, { terminar, quieto, calidad: P.motores.Tlahcuilo?.CAL?.nivel ?? "ligera", momento });
      if (fin) juego?.cerrar?.();
    } catch (e) { volver.classList.add("listo"); caja.textContent = "No se pudo abrir. Toca «Volver» y sigue donde ibas."; reportar(/** @type {any} */ (e), "abrir un minijuego"); }
    return promesa;
  }

  P.mini = { abrir, cerrar: () => abierto?.cerrar(), get abierto() { return abierto?.id ?? null; }, /** el alumno no acertó en este paso */ fallo() { fallos++; P.cambio(true); } };
  if (history.state?.cvMini) history.replaceState(null, "");           // recargó con un juego abierto: ese paso de «atrás» ya no es de nadie
  return {
    nombre: "minijuegos",
    conectar() { for (const c of document.querySelectorAll("[data-minijuegos]")) c.append(...LISTA.map(boton)); },
    paso(/** @type {number} */ ms) { const antes = enPaso; enPaso += Math.min(ms, 250); if (antes < ATORADO_MS && enPaso >= ATORADO_MS) invitar(P.estado()); },
    evaluar(/** @type {any} */ s) { const p = P.motores.Tlamatini?.pasoId?.() ?? ""; if (p !== paso) { paso = p; fallos = 0; enPaso = 0; } invitar(s); },
    revisar: () => [...LISTA.filter((/** @type {any} */ m) => !archivos[m.id]).map((/** @type {any} */ m) => `minijuegos: «${m.id}» no dice de dónde se baja`),
      ...(LISTA.length && !document.querySelector("[data-minijuego], [data-minijuegos]") ? ["minijuegos: la página no tiene dónde poner la invitación ([data-minijuego])"] : [])],
  };
};
