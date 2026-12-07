// Kit · «Ponte a prueba» (docs/estandar-instrumentos.md §6): preguntas rápidas con su explicación y un reto práctico
// con reloj. Nació en el microscopio. El instrumento da las preguntas, el texto del reto y qué hacer al empezar; revisa
// él mismo si el reto se cumplió (cada cuadro) y llama a terminarReto(ok, …).
//
// HTML que espera (ids): el diálogo `prueba` con su `prueba-cuerpo`, y el reloj `reto-reloj` (clase «poco» al final).
import { mmss } from "./evidencia.js";

const $ = (id) => document.getElementById(id);

export function botonP(texto, f, principal = false) {
  const b = document.createElement("button"); b.type = "button"; b.className = "boton" + (principal ? " principal" : ""); b.textContent = texto;
  b.addEventListener("click", f); return b;
}

// preguntas: [[pregunta, opciones, índice de la correcta, explicación], …] (o el formato del archivo de datos: aPreguntas)
// reto: { titulo, texto, boton, limite (ms), aviso, empezar(), bien(ms) → texto, fueraDeTiempo }
// sesion: la de evidencia.js · abrirResumen(): abre el resumen de la sesión · perfecto: texto con todo bien
export function crearPrueba({ preguntas, reto, sesion, abrirResumen, perfecto, repaso, vibrar = () => {} }) {
  const P = { i: 0, aciertos: 0 };
  const R = { activo: false, t0: 0, reloj: 0 };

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
    ops.forEach((t, k) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "prueba-op"; b.textContent = t; b.dataset.k = String(k);
      b.addEventListener("click", () => {
        const bien = k === ok;
        if (bien) P.aciertos++;
        sesion?.pregunta(bien);
        lista.querySelectorAll("button").forEach((x, j) => { x.disabled = true; if (j === ok) x.dataset.estado = "bien"; });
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
    $("prueba-cuerpo").replaceChildren(p, t, b);
  }
  function empezarReto() {
    abrir(false);
    reto.empezar();
    Object.assign(R, { activo: true, t0: performance.now() });
    $("reto-reloj").hidden = false;
    clearInterval(R.reloj);
    R.reloj = setInterval(() => {                      // el reloj corre aunque no se mueva nada
      const quedan = reto.limite - (performance.now() - R.t0);
      $("reto-reloj").textContent = `Reto · ${mmss(Math.max(0, quedan))}`;
      $("reto-reloj").classList.toggle("poco", quedan < 20000);
      if (quedan <= 0) terminarReto(false, reto.fueraDeTiempo, "tiempo");
    }, 250);
    reto.alEmpezar?.();
  }
  // ok · motivo: texto si no se logró · clave: lo que guarda la evidencia («logrado», «tiempo», «rota»…)
  function terminarReto(ok, motivo = "", clave = ok ? "logrado" : "tiempo") {
    if (!R.activo) return;
    const ms = performance.now() - R.t0;
    R.activo = false;
    clearInterval(R.reloj);
    $("reto-reloj").hidden = true;
    sesion?.reto({ ok, ms: Math.round(ms), motivo: clave });
    const r = document.createElement("p"); r.className = "prueba-resultado"; r.textContent = ok ? `¡Lo lograste en ${mmss(ms)}!` : "Esta vez no";
    const t = document.createElement("p"); t.className = "prueba-explica";
    t.textContent = ok ? reto.bien : motivo;
    const b = document.createElement("div"); b.className = "prueba-botones";
    b.append(botonP("Repetir reto", empezarReto, true), botonP("Cerrar", () => abrir(false)));
    if (sesion && abrirResumen) b.append(botonP("Resumen de la sesión", () => { abrir(false); abrirResumen(true); }));
    $("prueba-cuerpo").replaceChildren(r, t, b);
    $("prueba").hidden = false;
    b.querySelector("button").focus();
    if (ok) vibrar(30);
  }
  return { abrir, mostrarReto, empezarReto, terminarReto, reto: R, estado: P };
}
