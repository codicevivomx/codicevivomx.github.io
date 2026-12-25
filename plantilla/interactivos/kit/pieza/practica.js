// Molde · Tlamatini, un paso a la vez: arriba y en grande, sin panel de lista. Sale de la probeta que aprobó Gato (24 dic).
// Se usa en lugar de conTlamatini(). La página va con kit/pieza/practica.css y estos ganchos: #app #titulo #texto #opciones #sigue #sigue2 #aviso.
//
// "practica": "un_paso" · los pasos salen de "guia" y de "tlamatini"; quién acertó y el porqué los lleva el motor (crearTlamatini).
// Un paso: titulo, texto y «textos» según lo que pasa [{ si, titulo, texto }] · avanza con se_cumple + reposo_ms, o con «boton» ·
//   al_empezar { variable: valor } · al_<momento> { … } · «calma»: el momento ante el que la interfaz se aparta, una vez · boton_2: empezar otra vez ·
//   "vista": desde dónde se mira, de "cuerpo.vistas"; un renglón de «textos» puede cambiarla ·
//   boton_hace "guardar": la hoja del cuaderno (kit/pieza/hoja.js). Lo demás que traiga un paso (qué se puede jalar, dónde va una flecha) lo lee
//   quien dibuja, en P.motores.Tlamatini.v.
// Una predicción trae «predice» y «compara», que son pasos, y se contesta de una de dos formas:
//   "marca": "<variable>"   se deja puesta sobre el instrumento (kit/pieza/marca.js) y al final se compara sola; o "opciones": botones.
// Agrega al estado: «hecho_<paso>» y, ya comparada una predicción con marca, «salio_<id>», «lejos_<id>» (qué tan lejos quedó, redondeado a
//   «cada») y «arriba_<id>». Con opciones, «acerto_<id>».
// Leer la escala en un paso: "lee" (kit/pieza/lectura.js).
//
// "desvios": pasos que solo salen si algo pasó (no puso el cero, colgó de más). No cuentan en el camino de todos. Se llega a uno desde un paso:
//   "desvia": [{ "si": "colgado == pesa y topa", "ve_a": "quita_pesa", "reposo_ms": 1500 }]      mientras se está en ese paso
//   "al_salir": [{ "si": "abs(cero_mm) > 1", "ve_a": "quita" }]                                    al terminarlo, en vez del siguiente
// Un desvío termina con "ve_a": otro desvío, un paso de la guía (se repite desde ahí; lo que ya predijo se queda) o "regresa" (a donde estaba).
//
// Avisa a los demás conectores, si los tienen: alEntrar(v, id) antes de escribir el paso, dice(v, s) si quiere cambiar lo escrito, boton(v) si el botón es suyo, alPaso(v, id) al entrar a un paso, alTexto() cuando cambia lo escrito (el hueco para dibujar es otro).
import { compilar } from "../condicion.js";
import { crearTlamatini } from "../guiame.js";
import { hojaDe, redondo } from "./hoja.js";

const CALMA_MS = 3600, AVISO_MS = 2600;

export const conPractica = () => (/** @type {any} */ P) => {
  const D = P.datos, PR = D.tlamatini?.predicciones || [], app = P.$("app"), problemas = /** @type {string[]} */ ([]);
  const T = crearTlamatini(D.tlamatini || {}, { derivar: P.L.derivar });
  const avisar = (/** @type {string} */ que, /** @type {any[]} */ ...a) => { for (const c of Object.values(P.motores)) /** @type {any} */ (c)[que]?.(...a); };
  /** el primero que tenga algo que decir */
  const pregunta = (/** @type {string} */ que, /** @type {any[]} */ ...a) => { for (const c of Object.values(P.motores)) { const r = /** @type {any} */ (c)[que]?.(...a); if (r) return r; } return null; };
  const entiende = (/** @type {string} */ t, /** @type {string} */ donde) => { const f = compilar(t); if (!f) problemas.push(`${donde}: no se entiende «${t}»`); return f; };
  const lee = (/** @type {any} */ v, /** @type {string} */ id) => ({ ...v, f: v.se_cumple ? entiende(v.se_cumple, id) : null, textos: (v.textos || []).map((/** @type {any} */ x) => ({ ...x, f: entiende(x.si, id) })), ...Object.fromEntries(["desvia", "al_salir"].map((k) => [k, (v[k] || []).map((/** @type {any} */ x) => ({ ...x, f: entiende(x.si, id), desde: 0 }))])) });

  const hechos = new Set(), salio = /** @type {Record<string, any>} */ ({});
  const GUIA = Object.fromEntries((D.guia || []).map((/** @type {any} */ g) => [g.id, lee(g, g.id)]));
  const LISTA = T.conPasos((D.guia || []).map((/** @type {any} */ g) => ({ id: g.id, hecho: () => hechos.has(g.id) }))).map((/** @type {any} */ x) => {
    const p = x.tlamatini && PR.find((/** @type {any} */ q) => x.id === `${x.tlamatini}_${q.id}`);
    if (!p) return { motor: x, id: x.id, p: null, v: GUIA[x.id] };
    if (!p[x.tlamatini]) problemas.push(`predicción ${p.id}: falta «${x.tlamatini}», lo que dice ese paso`);
    return { motor: x, id: x.id, p, v: { ...lee(p[x.tlamatini] || {}, x.id), marca: x.tlamatini === "predice" ? p.marca : undefined, opciones: x.tlamatini === "predice" ? p.opciones?.map((/** @type {any} */ o) => o.texto) : undefined } };
  });
  const GUIADOS = LISTA.length; for (const d of D.desvios || []) LISTA.push({ motor: { id: d.id }, id: d.id, p: null, v: lee(d, d.id) });
  const FORMULA = Object.fromEntries(PR.filter((/** @type {any} */ p) => p.marca).map((/** @type {any} */ p) => [p.id, entiende(p.resultado, `predicción ${p.id}`)]));

  let i = 0, desde = 0, dicho = "", huboCalma = false, guardado = false, reloj = 0, vista = "", vuelve = 0;
  const actual = () => LISTA[i], pon = (/** @type {any} */ o) => { for (const [k, v] of Object.entries(o || {})) P.poner(k, v); };

  function escribir(/** @type {any} */ s) {
    const v = actual().v, x = pregunta("dice", v, s) || v.textos.find((/** @type {any} */ q) => q.f?.(s)) || {}; vista = x.vista || v.vista || "";
    const titulo = P.llenar(x.titulo || v.titulo || "", s), texto = P.llenar(x.texto || v.texto || "", s), nombre = x.boton ?? v.boton ?? "", todo = [titulo, texto, i, guardado, nombre].join("|");
    if (todo === dicho) return;
    dicho = todo; P.$("titulo").textContent = titulo; P.$("texto").textContent = texto;
    const a = P.$("sigue"), b = P.$("sigue2"), ya = guardado && v.boton_hace === "guardar";
    a.hidden = !nombre; a.textContent = ya ? "Guardado" : nombre; a.disabled = ya; b.hidden = !v.boton_2; b.textContent = v.boton_2 || "";
    app.dataset.paso = actual().id; avisar("alTexto");
  }
  function opciones() {
    const caja = P.$("opciones"); if (!caja) return;
    const o = actual().v.opciones || []; caja.hidden = !o.length;
    caja.replaceChildren(...o.map((/** @type {string} */ t) => { const b = document.createElement("button"); b.type = "button"; b.textContent = t; b.addEventListener("click", () => responder(t)); return b; }));
  }
  function entra(/** @type {number} */ n) {
    i = n; desde = 0; const { v, motor, p } = actual(); for (const x of v.desvia) x.desde = 0;
    pon(v.al_empezar); avisar("alEntrar", v, actual().id);
    if (motor.tlamatini === "compara") {                                  // se compara aquí y una sola vez: lo que se mueva después ya no cambia lo que pasó
      const s = P.estado(); motor.hecho(s);
      if (p.marca) { const cada = p.cada || 1, r = +FORMULA[p.id]?.(s); salio[`salio_${p.id}`] = r; salio[`lejos_${p.id}`] = Math.abs(redondo(r, cada) - redondo(s[p.marca], cada)); salio[`arriba_${p.id}`] = redondo(s[p.marca], cada) > redondo(r, cada); }
      else salio[`acerto_${p.id}`] = T.resultado(p.id)?.coincide === true;
    }
    opciones(); escribir(P.estado()); avisar("alPaso", v, actual().id);
  }
  /** a otro paso por su nombre. Hacia atrás en la guía: lo de ahí en adelante se vuelve a hacer @param {string} id */
  function irA(id) {
    if (i < GUIADOS) vuelve = i;
    const n = id === "regresa" ? vuelve : LISTA.findIndex((x) => x.id === id); if (n < 0) return;
    if (n < GUIADOS && id !== "regresa") for (const x of LISTA.slice(n, GUIADOS)) hechos.delete(x.id);
    entra(n);
  }
  function sigue() {
    const a = actual(), s = P.estado(), otro = a.v.al_salir.find((/** @type {any} */ x) => x.f?.(s)); hechos.add(a.id);
    if (otro || a.v.ve_a) { irA((otro || a.v).ve_a); return; }
    if (i >= GUIADOS - 1) return;
    let n = i + 1; while (n < GUIADOS - 1 && LISTA[n].motor.tlamatini === "predice" && T.prediccion(LISTA[n].p.id) !== null) hechos.add(LISTA[n++].id);      // lo que ya dijo no se le pregunta otra vez
    entra(n);
  }
  /** @param {any} valor */
  function responder(valor) { const a = actual(); if (a.motor.tlamatini !== "predice") return false; a.motor.responder(null, valor); sigue(); return true; }
  function otraVez() { hechos.clear(); T.olvidar(); for (const k of Object.keys(salio)) delete salio[k]; huboCalma = guardado = false; dicho = ""; i = 0; P.reiniciar(); entra(0); }

  async function guardar() {
    const C = P.motores.Amatl?.C; if (!C || guardado) return;
    guardado = true; escribir(P.estado());                                // se ve al tocar; si no se pudo, el botón regresa
    if (!(await C.guardar(hojaDe(P, T)))) { guardado = false; escribir(P.estado()); }
  }
  P.$("sigue").addEventListener("click", () => { const v = actual().v; if (v.boton_hace === "guardar") guardar(); else if (!pregunta("boton", v)) sigue(); });
  P.$("sigue2").addEventListener("click", otraVez);

  // el aviso: se ve un rato y se va. «Guardado» no tapa nada: lo dice el botón del cuaderno, que se pone verde
  const nota = P.$("aviso");
  if (nota) new MutationObserver(() => {
    if (!nota.textContent) return;
    const libro = /** @type {HTMLElement | null} */ (nota.textContent.startsWith("Guardado") ? document.querySelector("#barra .cv-amatl-boton") : null);
    clearTimeout(reloj);
    if (libro) { libro.dataset.guardo = "si"; reloj = window.setTimeout(() => { delete libro.dataset.guardo; nota.textContent = ""; }, 1800); return; }
    nota.dataset.ver = "si"; reloj = window.setTimeout(() => { delete nota.dataset.ver; reloj = window.setTimeout(() => { nota.textContent = ""; }, 300); }, AVISO_MS);
  }).observe(nota, { childList: true });

  return {
    nombre: "Tlamatini", T, LISTA, GUIADOS, responder, sigue, irA, guardar, otraVez,
    get v() { return actual().v; }, get id() { return actual().id; }, /** desde dónde se mira (cuerpo.vistas) */ get vista() { return vista; }, get prediccion() { return actual().p; },
    pasoActual: () => actual().v.titulo, pasoId: () => actual().id, urge: () => true,
    /** una ayuda corta en el lugar del texto; el siguiente cambio del paso la quita @param {string} t */
    pista(t) { P.$("texto").textContent = t; avisar("alTexto"); },
    estado() { const s = { ...salio }; for (const x of LISTA) s["hecho_" + x.id] = hechos.has(x.id); return s; },
    momento(/** @type {any} */ m) {
      const v = actual().v; pon(v["al_" + m.que]);
      if (v.calma === m.que && !huboCalma) { huboCalma = true; app.dataset.calma = "si"; window.setTimeout(() => { delete app.dataset.calma; }, CALMA_MS); }      // antes de la sorpresa; el dedo sigue mandando
    },
    evaluar(/** @type {any} */ s) {
      const { v } = actual(); escribir(s); const t = performance.now();
      for (const x of v.desvia) { if (!x.f?.(s)) { x.desde = 0; continue; } x.desde ||= t; if (t - x.desde >= (x.reposo_ms || 0)) { irA(x.ve_a); return; } }
      if (!v.f) return;
      if (!v.f(s)) { desde = 0; return; }
      desde ||= t; if (t - desde >= (v.reposo_ms || 0)) sigue();
    },
    abre() { app.dataset.listo = "si"; entra(0); },
    revisar: () => [...problemas, ...T.faltan, ...T.sinEntender].map((x) => `Tlamatini: ${x}`),
  };
};
