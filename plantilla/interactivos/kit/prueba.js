// Kit · «Ponte a prueba» (docs/estandar-instrumentos.md §6): preguntas rápidas con su explicación y un reto práctico
// con reloj. Nació en el microscopio. El instrumento da las preguntas, el texto del reto y qué hacer al empezar; revisa
// él mismo si el reto se cumplió (cada cuadro) y llama a terminarReto(ok, …), o usa revisar(s) con las condiciones
// compiladas del archivo de datos.
// Varios retos: `retos: [reto, …]` (p. ej. `L.retos.map((r) => retoDeDatos(r, {…}))`); se turnan: al lograr uno se ofrece
// el siguiente, y en la pantalla del reto «Otro reto» pasa al que sigue. `aplicar(arranque)` pone el estado inicial del
// reto (`arranque` del archivo) antes de `empezar(reto)`. `barajar: true` revuelve las opciones cada vez que se muestra
// una pregunta (`data-k` de cada botón sigue siendo el índice del archivo).
//
// Reto con respuesta escrita (pedido del carril C): si el reto trae `pide: { variable, etiqueta, unidad }` y la página
// pasa `campo: { alResponder(variable, valor, reto), contenedor? }`, al empezar el reto aparece una tarjeta con el
// texto del reto y el campo para escribir (`#kit-reto-campo`, en `.acciones` si no se da contenedor) y se quita al
// terminar. Su alto queda en `--reto-alto` (el reloj sube solo) y la cámara la descuenta del encuadre.
//
// HTML que espera (ids): el diálogo `prueba` con su `prueba-cuerpo`, y el reloj `reto-reloj` (clase «poco» al final).
import { mmss } from "./evidencia.js";
import { campoRespuesta } from "./respuesta.js";

const $ = (id) => document.getElementById(id);

export function botonP(texto, f, principal = false) {
  const b = document.createElement("button"); b.type = "button"; b.className = "boton" + (principal ? " principal" : ""); b.textContent = texto;
  b.addEventListener("click", f); return b;
}

// preguntas: [[pregunta, opciones, índice de la correcta, explicación], …] (o el formato del archivo de datos: aPreguntas)
// reto: { titulo, texto, boton, limite (ms), aviso, empezar(reto), alEmpezar(reto), bien (texto o función(ms)), fueraDeTiempo,
//   arranque?, condiciones?: [{ texto, f }] } · retos: varios de esos (en lugar de reto)
//   Sin reloj: un reto sin `limite` (o con 0) no muestra el reloj, nunca termina «fuera de tiempo» y al lograrlo no dice
//   cuánto tardó; la evidencia guarda igual los ms. Las preguntas nunca llevan reloj.
// sesion: la de evidencia.js · abrirResumen(): abre el resumen de la sesión · perfecto: texto con todo bien
/** @param {Record<string, any>} opciones */
export function crearPrueba({ preguntas, reto: uno, retos: varios, sesion, abrirResumen, perfecto, repaso, vibrar = () => {}, aplicar, barajar = false, campo = null }) {
  const P = { i: 0, aciertos: 0 };
  const R = { activo: false, t0: 0, reloj: 0, i: 0 };
  const retos = varios?.length ? varios : uno ? [uno] : [];
  const actual = () => retos[R.i];
  const reto = new Proxy(/** @type {Record<string, any>} */ ({}), { get: (_, k) => actual()?.[k] });       // el reto de ahora (los textos pueden cambiar)

  function abrir(v = true, vista = "preguntas") {
    $("prueba").hidden = !v;
    if (!v) return;
    if (vista === "preguntas") { P.i = 0; P.aciertos = 0; mostrarPregunta(); }
    $("prueba-cerrar").focus();
  }
  function mostrarPregunta() {
    const [q, ops, ok, exp] = preguntas[P.i], c = $("prueba-cuerpo");
    const num = document.createElement("p"); num.className = "prueba-num"; num.textContent = `Pregunta ${P.i + 1} de ${preguntas.length}`;
    const pq = document.createElement("p"); pq.className = "prueba-pregunta"; pq.textContent = q; pq.id = "prueba-q";
    const lista = document.createElement("div"); lista.className = "prueba-ops"; lista.setAttribute("role", "group"); lista.setAttribute("aria-labelledby", "prueba-q");
    const explica = document.createElement("p"); explica.className = "prueba-explica"; explica.hidden = true;
    const botones = document.createElement("div"); botones.className = "prueba-botones";
    const orden = ops.map((_, k) => k);
    if (barajar) for (let j = orden.length - 1; j > 0; j--) { const r = Math.floor(Math.random() * (j + 1)); [orden[j], orden[r]] = [orden[r], orden[j]]; }
    orden.forEach((k) => {
      const t = ops[k];
      const b = document.createElement("button"); b.type = "button"; b.className = "prueba-op"; b.textContent = t; b.dataset.k = String(k);
      b.addEventListener("click", () => {
        const bien = k === ok;
        if (bien) P.aciertos++;
        sesion?.pregunta(bien);
        lista.querySelectorAll("button").forEach((x) => { x.disabled = true; if (+x.dataset.k === ok) x.dataset.estado = "bien"; });
        if (!bien) b.dataset.estado = "mal";
        explica.textContent = (bien ? "¡Correcto! " : `No: es «${ops[ok]}». `) + exp;
        explica.hidden = false;
        const ultima = P.i === preguntas.length - 1;
        botones.replaceChildren(botonP(ultima ? "Ver resultado" : "Siguiente", () => { if (ultima) mostrarFin(); else { P.i++; mostrarPregunta(); } }, true));
        botones.querySelector("button").focus();
      });
      lista.appendChild(b);
    });
    botones.append(botonP("Saltar al reto", mostrarReto));
    if (P.i === 0 && abrirResumen) botones.append(botonP("Resumen de la sesión", () => { abrir(false); abrirResumen(true); }));
    c.replaceChildren(num, pq, lista, explica, botones);
  }
  function mostrarFin() {
    sesion?.examen(P.aciertos, preguntas.length);
    const r = document.createElement("p"); r.className = "prueba-resultado"; r.textContent = `${P.aciertos} de ${preguntas.length} bien`;
    const t = document.createElement("p"); t.className = "prueba-explica";
    t.textContent = P.aciertos === preguntas.length ? perfecto : repaso;
    const b = document.createElement("div"); b.className = "prueba-botones";
    b.append(botonP("Reto práctico", mostrarReto, true), botonP("Repetir preguntas", () => abrir(true)));
    $("prueba-cuerpo").replaceChildren(r, t, b);
  }
  function mostrarReto() {
    const p = document.createElement("p"); p.className = "prueba-pregunta"; p.textContent = reto.titulo;
    const t = document.createElement("p"); t.className = "prueba-explica"; t.textContent = reto.texto;
    const b = document.createElement("div"); b.className = "prueba-botones";
    b.append(botonP(reto.boton, empezarReto, true));
    const hijos = [p, t, b];
    if (retos.length > 1) {
      const n = document.createElement("p"); n.className = "prueba-num"; n.textContent = `Reto ${R.i + 1} de ${retos.length}`;
      hijos.unshift(n);
      b.append(botonP("Otro reto", () => { irReto(R.i + 1); mostrarReto(); }));
    }
    $("prueba-cuerpo").replaceChildren(...hijos);
  }
  let tarjeta = null, vigia = null;
  const raiz = document.documentElement;
  function quitarCampo() { vigia?.disconnect(); vigia = null; tarjeta?.remove(); tarjeta = null; raiz.style.removeProperty("--reto-alto"); }
  function ponerCampo() {
    quitarCampo();
    const r = actual(), pide = r?.pide;
    if (!campo || !pide) return;
    tarjeta = document.createElement("section"); tarjeta.id = "kit-reto-campo"; tarjeta.className = "kit-reto-campo"; tarjeta.setAttribute("aria-label", "Respuesta del reto");
    const t = document.createElement("p"); t.className = "paso-texto"; t.textContent = r.datos?.texto || r.texto;
    const caja = document.createElement("div"); caja.className = "kit-reto-respuesta";
    caja.append(campoRespuesta({ etiqueta: pide.etiqueta, unidad: pide.unidad, opciones: pide.opciones, boton: pide.boton || "Listo" }, (v) => campo.alResponder(pide.variable, v, r)));
    tarjeta.append(t, caja);
    (campo.contenedor || document.querySelector(".acciones") || document.body).prepend(tarjeta);
    const medir = () => { if (tarjeta) raiz.style.setProperty("--reto-alto", `${tarjeta.offsetHeight + 10}px`); };
    medir();
    if (typeof ResizeObserver === "function") { vigia = new ResizeObserver(medir); vigia.observe(tarjeta); }
  }
  function irReto(i) { if (!R.activo && retos.length) R.i = ((i % retos.length) + retos.length) % retos.length; return actual(); }
  function empezarReto() {
    abrir(false);
    if (aplicar && actual().arranque) aplicar({ ...actual().arranque });
    actual().empezar?.(actual());
    Object.assign(R, { activo: true, t0: performance.now() });
    clearInterval(R.reloj);
    const conReloj = reto.limite > 0;
    $("reto-reloj").hidden = !conReloj;
    if (conReloj) R.reloj = setInterval(() => {                      // el reloj corre aunque no se mueva nada
      const quedan = reto.limite - (performance.now() - R.t0);
      $("reto-reloj").textContent = `Reto · ${mmss(Math.max(0, quedan))}`;
      $("reto-reloj").classList.toggle("poco", quedan < 20000);
      if (quedan <= 0) terminarReto(false, reto.fueraDeTiempo, "tiempo");
    }, 250);
    ponerCampo();
    actual().alEmpezar?.(actual());
  }
  // condiciones del reto (las de leerDatos, con f): todas → logrado. final: si falta alguna, termina sin lograrlo
  // («Faltó: …»). Devuelve true (logrado), false (faltó, terminado) o null (sigue).
  function revisar(s, { final = false } = {}) {
    if (!R.activo) return null;
    const falta = (actual().condiciones || []).find((c) => c.f && !c.f(s));
    if (!falta) { terminarReto(true); return true; }
    if (final) { terminarReto(false, `Faltó: ${falta.texto.charAt(0).toLowerCase()}${falta.texto.slice(1)}.`, "condicion"); return false; }
    return null;
  }
  // ok · motivo: texto si no se logró · clave: lo que guarda la evidencia («logrado», «tiempo», «rota»…)
  function terminarReto(ok, motivo = "", clave = ok ? "logrado" : "tiempo") {
    if (!R.activo) return;
    const ms = performance.now() - R.t0;
    R.activo = false;
    clearInterval(R.reloj);
    $("reto-reloj").hidden = true;
    quitarCampo();
    const r0 = actual();
    sesion?.reto({ ok, ms: Math.round(ms), motivo: clave, ...(r0.id ? { reto: r0.id } : {}) });
    const r = document.createElement("p"); r.className = "prueba-resultado"; r.textContent = ok ? (r0.limite > 0 ? `¡Lo lograste en ${mmss(ms)}!` : "¡Lo lograste!") : "Esta vez no";
    const t = document.createElement("p"); t.className = "prueba-explica";
    t.textContent = ok ? (typeof r0.bien === "function" ? r0.bien(ms) : r0.bien) : motivo;
    const b = document.createElement("div"); b.className = "prueba-botones";
    if (ok && retos.length > 1) b.append(botonP("Siguiente reto", () => { irReto(R.i + 1); mostrarReto(); }, true), botonP("Repetir reto", empezarReto));
    else b.append(botonP("Repetir reto", empezarReto, true));
    b.append(botonP("Cerrar", () => abrir(false)));
    if (sesion && abrirResumen) b.append(botonP("Resumen de la sesión", () => { abrir(false); abrirResumen(true); }));
    $("prueba-cuerpo").replaceChildren(r, t, b);
    $("prueba").hidden = false;
    b.querySelector("button").focus();
    if (ok) vibrar(30);
  }
  return { abrir, mostrarReto, empezarReto, terminarReto, revisar, irReto, actual, retos, reto: R, estado: P, campo: () => tarjeta };
}

// un reto del archivo de datos (L.retos[i], con condiciones compiladas) en la forma de crearPrueba; extras: lo de la
// página (empezar, alEmpezar, bien, fueraDeTiempo…). El texto lista lo que se debe cumplir.
export function retoDeDatos(r, extras = {}) {
  const lista = (r.condiciones || []).map((c) => c.texto.charAt(0).toLowerCase() + c.texto.slice(1)).join("; ");
  return {
    id: r.id, titulo: r.titulo || "Reto", texto: lista ? `${r.texto} Debes cumplir: ${lista}.` : r.texto,
    boton: r.tiempo_s > 0 ? `Empezar reto (${r.tiempo_s} s)` : "Empezar reto", limite: (r.tiempo_s || 0) * 1000, arranque: r.arranque || {}, condiciones: r.condiciones || [], pide: r.pide || null,
    bien: "¡Reto logrado!", fueraDeTiempo: "Se acabó el tiempo.", datos: r, ...extras,
  };
}
